#!/usr/bin/env python3
"""Send the current web files to the Android app, which downloads them by itself. A new APK isn't needed.

    python3 publish_update.py             # after committing and pushing
    python3 publish_update.py --build F   # only write the update to the file F, for testing

It puts one signed file, update.bin, on the GitHub release "phone-update" (the format is in WebUpdate.java). The release is public, so
it holds only what the repo already has: no voice clips and no progress. New clips, and changes in ./android, still need build_apk.py.
"""
import argparse
import io
import pathlib
import re
import struct
import subprocess
import sys
import tempfile
import time
import zipfile

import build_app
from build_apk import KEY, KEY_PASSWORD, ROOT

TAG = "phone-update"
NOTES = "Newest web files for the Deutschheft Android app, which downloads them by itself. Made by publish_update.py; nothing to install here."


def output(*cmd, data=None):
    return subprocess.run([str(c) for c in cmd], input=data, stdout=subprocess.PIPE, check=True).stdout


def build(version):
    main_activity = next((ROOT / "android" / "src").rglob("MainActivity.java")).read_text()
    level = int(re.search(r"WRAPPER_LEVEL = (\d+);", main_activity).group(1))
    with tempfile.TemporaryDirectory() as tmp:
        web = pathlib.Path(tmp) / "web"
        build_app.main(web, "Deutschheft")
        (web / "sw.js").unlink()  # only the browser version needs it
        packed = io.BytesIO()
        with zipfile.ZipFile(packed, "w", zipfile.ZIP_DEFLATED) as z:
            for f in sorted(p for p in web.rglob("*") if p.is_file()):
                z.write(f, f.relative_to(web).as_posix())
        signed = pathlib.Path(tmp) / "signed"
        signed.write_bytes(struct.pack(">QI", version, level) + packed.getvalue())
        key = output("openssl", "pkcs12", "-in", KEY, "-passin", f"file:{KEY_PASSWORD}", "-nocerts", "-nodes")
        signature = output("openssl", "dgst", "-sha256", "-sign", "/dev/stdin", signed, data=key)
        return struct.pack(">H", len(signature)) + signature + signed.read_bytes()


def main():
    ap = argparse.ArgumentParser(description="Send the current web files to the Android app.")
    ap.add_argument("--build", metavar="FILE", type=pathlib.Path, help="write the update to FILE and stop")
    args = ap.parse_args()
    if not KEY.is_file():
        sys.exit("There is no signing key yet. Build the app first: python3 build_apk.py")
    subprocess.run(["node", ROOT / "tools" / "check.js", "--quiet"], check=True)
    version = int(time.time() // 60)
    if args.build:
        args.build.write_bytes(build(version))
        return

    git = ("git", "-C", ROOT)
    if output(*git, "status", "--porcelain") or output(*git, "rev-parse", "HEAD") != output(*git, "rev-parse", "@{upstream}"):
        sys.exit("Commit and push first, so the phone gets what's on GitHub.")
    commit = output(*git, "rev-parse", "HEAD").decode().strip()
    with tempfile.TemporaryDirectory() as tmp:
        update = pathlib.Path(tmp) / "update.bin"
        update.write_bytes(build(version))
        if subprocess.run(["gh", "release", "view", TAG], cwd=ROOT, capture_output=True).returncode:
            subprocess.run(["gh", "release", "create", TAG, "--target", commit, "--title", "Phone update", "--notes", NOTES, "--prerelease"], cwd=ROOT, check=True)
        subprocess.run(["gh", "release", "upload", TAG, update, "--clobber"], cwd=ROOT, check=True)
        print(f"Sent version {version} ({update.stat().st_size / 1e3:.0f} kB, commit {commit[:7]}). Phones get it the next time the app is opened online.")


if __name__ == "__main__":
    main()
