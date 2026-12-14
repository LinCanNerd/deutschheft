"""Optional desktop voice and proofreader; setup downloads, runtime stays local."""
import io
import json
import os
import pathlib
import shutil
import subprocess
import sys
import tempfile
import threading
import urllib.request
import wave
import zipfile

DATA = pathlib.Path(os.environ.get("XDG_DATA_HOME") or pathlib.Path.home() / ".local/share") / "deutschheft"
VOICE = DATA / "voices" / "de_DE-thorsten-medium.onnx"
VOICE_PYTHON = DATA / "piper" / "bin" / "python"
VOICE_BASE = "https://huggingface.co/rhasspy/piper-voices/resolve/375a0fe641dea077c2a47b4e9a056d6da521eed3/de/de_DE/thorsten/medium/"
LT_VERSION = "6.6"
LT_JAR = DATA / f"LanguageTool-{LT_VERSION}" / "languagetool-commandline.jar"


def voice_installed():
    return VOICE_PYTHON.is_file() and VOICE.is_file() and VOICE.with_suffix(".onnx.json").is_file()


def proofreader_installed():
    return LT_JAR.is_file() and shutil.which("java") is not None


def download(url, dest):
    dest.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": "curl/8.5.0"})
    with urllib.request.urlopen(request, timeout=30) as src, dest.open("wb") as out:
        shutil.copyfileobj(src, out)


def setup():
    DATA.mkdir(parents=True, exist_ok=True)
    if not voice_installed():
        uv = shutil.which("uv")
        if uv:
            subprocess.run([uv, "venv", "--python", sys.executable, str(VOICE_PYTHON.parent.parent)], check=True)
            pip = [uv, "pip", "install", "--python", str(VOICE_PYTHON)]
        else:
            subprocess.run([sys.executable, "-m", "venv", str(VOICE_PYTHON.parent.parent)], check=True)
            pip = [str(VOICE_PYTHON), "-m", "pip", "install"]
        subprocess.run(pip + ["piper-tts==1.9.1"], check=True)
        with tempfile.TemporaryDirectory(dir=DATA) as stage:
            root = pathlib.Path(stage)
            for name in (VOICE.name, VOICE.name + ".json", "MODEL_CARD"):
                download(VOICE_BASE + name, root / name)
            VOICE.parent.mkdir(exist_ok=True)
            for path in root.iterdir():
                path.replace(VOICE.parent / path.name)
    print("Offline voice: Piper · Thorsten (German).")
    if not shutil.which("java"):
        print("Offline writing feedback needs Java. Install a Java runtime and rerun setup to add it.")
        return
    if not proofreader_installed():
        print("Downloading the offline German proofreader (LanguageTool)…", flush=True)
        with tempfile.TemporaryDirectory(dir=DATA) as stage:
            root = pathlib.Path(stage)
            archive = root / "proofreader.zip"
            download(f"https://languagetool.org/download/LanguageTool-{LT_VERSION}.zip?download=1", archive)
            with zipfile.ZipFile(archive) as z:
                z.extractall(root)
            (root / LT_JAR.parent.name).rename(LT_JAR.parent)
    print("Offline writing feedback: LanguageTool.")


_voice = None
voice_lock = threading.Lock()
proofreader_lock = threading.Lock()


def synthesize(text, rate):
    from piper_tts import PiperVoice, SynthesisConfig

    global _voice
    if _voice is None:
        import onnxruntime
        from piper_tts.config import PiperConfig

        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = 2
        options.add_session_config_entry("session.intra_op.allow_spinning", "0")
        session = onnxruntime.InferenceSession(str(VOICE), sess_options=options, providers=["CPUExecutionProvider"])
        config = PiperConfig.from_dict(json.loads(VOICE.with_suffix(".onnx.json").read_text(encoding="utf-8")))
        _voice = PiperVoice(session=session, config=config)
    output = io.BytesIO()
    with wave.open(output, "wb") as wav:
        _voice.synthesize_wav(text, wav, syn_config=SynthesisConfig(length_scale=1 / rate))
    return output.getvalue()


def proofread(text):
    return subprocess.run(
        ["java", "-Xmx384m", "-jar", str(LT_JAR), "--language", "de-DE", "--clean-overlapping", "--json", "-"],
        input=text + "\n", encoding="utf-8", capture_output=True, check=True, timeout=40,
    ).stdout


if __name__ == "__main__":
    setup()
