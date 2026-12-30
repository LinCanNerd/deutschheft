#!/usr/bin/env python3
"""Build dist/deutschheft.apk, the offline Android app: the same web app as ./app inside a small wrapper (./android).

    python3 build_apk.py --setup     # once: downloads Google's Android build tools and a Java compiler (about 130 MB)
    python3 build_apk.py             # → dist/deutschheft.apk
    adb install -r dist/deutschheft.apk     # or copy the file to the phone and open it

The natural voice clips saved by the desktop app (~/.local/share/deutschheft/speech, see pregenerate_speech.py) are packed
into the APK, so they play offline; text without a clip is read by the phone's own German voice. --no-speech leaves them out.

The APK is signed with a key made on the first build and kept outside this folder. Android only installs an update over the
old app, keeping your progress, when both are signed with the same key, so don't delete it. The APK holds Microsoft's
voice audio for your own use: don't publish it.
"""
import argparse
import hashlib
import os
import pathlib
import secrets
import shutil
import subprocess
import sys
import time
import urllib.request
import zipfile
from concurrent.futures import ThreadPoolExecutor

import build_app
import local_tools

ROOT = pathlib.Path(__file__).resolve().parent
WORK = ROOT / "build" / "android"
APK = ROOT / "dist" / "deutschheft.apk"
SDK = pathlib.Path(os.environ.get("ANDROID_HOME") or pathlib.Path.home() / "Android" / "Sdk")
PLATFORM = SDK / "platforms" / "android-35"
TOOLS = SDK / "build-tools" / "35.0.1"
ECJ = local_tools.DATA / "android" / "ecj-3.45.0.jar"  # Eclipse's Java compiler: runs on a plain Java runtime
KEY = local_tools.DATA / "android" / "signing-key.p12"
KEY_PASSWORD = KEY.with_suffix(".password")
SPEECH = local_tools.SPEECH_CACHE / "edge-seraphina"
MIN_SDK, TARGET_SDK = "26", "34"
GOOGLE = "https://dl.google.com/android/repository/"
DOWNLOADS = [  # (where it ends up, url, sha1 published next to the download)
    (PLATFORM, GOOGLE + "platform-35_r02.zip", "0bb560a90a7a2cbd0dd8348224d518b638fe7949"),
    (TOOLS, GOOGLE + "build-tools_r35.0.1_linux.zip", "e009a9b188cfeb1d2b4c318ab5cb4f1ddc368861"),
    (ECJ, "https://repo1.maven.org/maven2/org/eclipse/jdt/ecj/3.45.0/ecj-3.45.0.jar", "b8700f7acd0931d0f9b0b8822f47dcbb205272ce"),
]


def run(*cmd):
    subprocess.run([str(c) for c in cmd], check=True)


def setup():
    print("Using these tools means accepting Google's Android SDK licence: https://developer.android.com/studio/terms")
    for dest, url, sha1 in DOWNLOADS:
        if dest.exists():
            continue
        print(f"Downloading {url.rsplit('/', 1)[1]}…", flush=True)
        dest.parent.mkdir(parents=True, exist_ok=True)
        part = dest.with_name(dest.name + ".part")
        with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "curl/8.5.0"}), timeout=60) as src, part.open("wb") as f:
            shutil.copyfileobj(src, f)
        if hashlib.sha1(part.read_bytes()).hexdigest() != sha1:
            part.unlink()
            sys.exit(f"{url} doesn't match its checksum. Nothing was installed from it.")
        if dest is ECJ:
            part.replace(dest)
            continue
        stage = dest.with_name(dest.name + ".unpack")
        shutil.rmtree(stage, ignore_errors=True)
        run("unzip", "-q", part, "-d", stage)  # keeps the executable bits, unlike zipfile
        next(stage.iterdir()).rename(dest)
        stage.rmdir()
        part.unlink()
    print("Android build tools are ready.")


def signing_key():
    if not KEY.is_file():
        KEY.parent.mkdir(parents=True, exist_ok=True)
        KEY_PASSWORD.touch(mode=0o600)
        KEY_PASSWORD.write_text(secrets.token_urlsafe(24))
        run("keytool", "-genkeypair", "-keystore", KEY, "-storetype", "PKCS12", "-storepass:file", KEY_PASSWORD, "-alias", "deutschheft",
            "-keyalg", "RSA", "-keysize", "3072", "-validity", "20000", "-dname", "CN=Deutschheft")
        KEY.chmod(0o600)
        print(f"Made a signing key: {KEY}. Keep it, updates need the same one.")
    return KEY


def add_speech(apk):
    """Put the saved clips into the APK as they are (MP3 doesn't compress further). Returns how many there are."""
    clips = sorted(SPEECH.glob("*.mp3")) if SPEECH.is_dir() else []
    with ThreadPoolExecutor(8) as pool:  # thousands of small files: reading several at once saves most of the wait
        for clip, data in zip(clips, pool.map(pathlib.Path.read_bytes, clips)):
            apk.writestr(zipfile.ZipInfo(f"assets/speech/{clip.name}", (2020, 1, 1, 0, 0, 0)), data)
    return len(clips)


def compile_java(classes, generated):
    sources = [*(ROOT / "android" / "src").rglob("*.java"), *generated.rglob("*.java")]
    javac = shutil.which("javac")
    compiler = [javac, "-Xlint:-options"] if javac else ["java", "-jar", ECJ, "-warn:none"]
    # Java 8 level, so the compiler takes the standard classes from Android instead of from this computer's Java
    run(*compiler, "-source", "8", "-target", "8", "-encoding", "UTF-8", "-bootclasspath", f"{PLATFORM / 'android.jar'}{os.pathsep}{TOOLS / 'core-lambda-stubs.jar'}", "-d", classes, *sources)


def main():
    ap = argparse.ArgumentParser(description="Build the offline Android app.")
    ap.add_argument("--setup", action="store_true", help="download the build tools, then stop")
    ap.add_argument("--no-speech", action="store_true", help="leave out the saved voice clips (small APK)")
    ap.add_argument("--debug", action="store_true", help="let Chrome's developer tools inspect the app; written to deutschheft-debug.apk")
    args = ap.parse_args()
    if args.setup:
        setup()
        return
    if not (PLATFORM.is_dir() and TOOLS.is_dir() and (shutil.which("javac") or ECJ.is_file())):
        sys.exit("The Android build tools are missing. Run: python3 build_apk.py --setup")

    shutil.rmtree(WORK, ignore_errors=True)
    assets, res, generated, classes = (WORK / d for d in ("assets", "res", "gen", "classes"))
    for d in (generated, classes, APK.parent):
        d.mkdir(parents=True, exist_ok=True)
    build_app.main(assets, "Deutschheft")
    (assets / "sw.js").unlink()  # only the browser version needs it
    shutil.copytree(ROOT / "android" / "res", res)
    (res / "drawable-nodpi").mkdir()
    shutil.copy(ROOT / "assets" / "icons" / "icon-maskable-512.png", res / "drawable-nodpi" / "icon_art.png")

    now = time.time()
    run(TOOLS / "aapt2", "compile", "--dir", res, "-o", WORK / "res.zip")
    run(TOOLS / "aapt2", "link", "-o", WORK / "base.apk", "-I", PLATFORM / "android.jar", "--manifest", ROOT / "android" / "AndroidManifest.xml",
        "-A", assets, "--java", generated, "--min-sdk-version", MIN_SDK, "--target-sdk-version", TARGET_SDK,
        "--version-code", int(now // 60), "--version-name", time.strftime("%Y.%m.%d", time.localtime(now)),
        *(["--debug-mode"] if args.debug else []), WORK / "res.zip")
    compile_java(classes, generated)
    run(TOOLS / "d8", "--release", "--lib", PLATFORM / "android.jar", "--min-api", MIN_SDK, "--output", WORK, *classes.rglob("*.class"))
    with zipfile.ZipFile(WORK / "base.apk", "a", zipfile.ZIP_DEFLATED) as z:
        z.write(WORK / "classes.dex", "classes.dex")
        clips = 0 if args.no_speech else add_speech(z)
    out = APK.with_name("deutschheft-debug.apk") if args.debug else APK
    run(TOOLS / "zipalign", "-f", "4", WORK / "base.apk", WORK / "aligned.apk")
    run(TOOLS / "apksigner", "sign", "--ks", signing_key(), "--ks-pass", f"file:{KEY_PASSWORD}", "--v4-signing-enabled", "false",
        "--out", out, WORK / "aligned.apk")
    shutil.rmtree(WORK)
    print(f"Built {out} ({out.stat().st_size / 1e6:.0f} MB, {clips} voice clips).")


if __name__ == "__main__":
    main()
