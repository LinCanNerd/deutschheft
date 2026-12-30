"""Optional desktop voice and proofreader; setup downloads, runtime stays local."""
import hashlib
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
VOICE_DIR = DATA / "voices"
VOICE_PYTHON = DATA / "piper" / "bin" / "python"
VOICE_BASE = "https://huggingface.co/rhasspy/piper-voices/resolve/375a0fe641dea077c2a47b4e9a056d6da521eed3/de/de_DE/"
# id -> (label, speaker/quality). The first one is the automatic choice; the others are optional extras.
VOICES = {
    "thorsten": ("Thorsten · male, clear", "thorsten/medium"),
    "thorsten-high": ("Thorsten HD · male, highest quality", "thorsten/high"),
    "kerstin": ("Kerstin · female", "kerstin/low"),
    "ramona": ("Ramona · female", "ramona/low"),
    "eva": ("Eva · female", "eva_k/x_low"),
    "karlsson": ("Karlsson · male, deeper", "karlsson/low"),
}
DEFAULT_VOICE = "thorsten"
# Optional online neural voices (Microsoft Edge read-aloud). Only used when chosen; the text leaves this computer.
EDGE_VOICES = {
    "edge:seraphina": ("Seraphina · female, most natural", "de-DE-SeraphinaMultilingualNeural"),
    "edge:florian": ("Florian · male, most natural", "de-DE-FlorianMultilingualNeural"),
    "edge:katja": ("Katja · female", "de-DE-KatjaNeural"),
    "edge:amala": ("Amala · female", "de-DE-AmalaNeural"),
    "edge:conrad": ("Conrad · male", "de-DE-ConradNeural"),
    "edge:killian": ("Killian · male", "de-DE-KillianNeural"),
}


def voice_file(voice_id):
    speaker, quality = VOICES[voice_id][1].split("/")
    return VOICE_DIR / f"de_DE-{speaker}-{quality}.onnx"


def voice_files_exist(voice_id):
    path = voice_file(voice_id)
    return path.is_file() and path.with_suffix(".onnx.json").is_file()


def installed_voices():
    """Ids of the downloaded Piper voices, default first."""
    if not VOICE_PYTHON.is_file():
        return []
    return [v for v in VOICES if voice_files_exist(v)]
LT_VERSION = "6.6"
LT_JAR = DATA / f"LanguageTool-{LT_VERSION}" / "languagetool-commandline.jar"


def online_voices():
    """Ids of the online voices; they need the edge-tts package inside the voice environment."""
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        return []
    return list(EDGE_VOICES)


def voice_installed():
    return bool(installed_voices())


def proofreader_installed():
    return LT_JAR.is_file() and shutil.which("java") is not None


def download(url, dest):
    dest.parent.mkdir(parents=True, exist_ok=True)
    request = urllib.request.Request(url, headers={"User-Agent": "curl/8.5.0"})
    with urllib.request.urlopen(request, timeout=30) as src, dest.open("wb") as out:
        shutil.copyfileobj(src, out)


def setup():
    DATA.mkdir(parents=True, exist_ok=True)
    if not VOICE_PYTHON.is_file():
        uv = shutil.which("uv")
        if uv:
            subprocess.run([uv, "venv", "--python", sys.executable, str(VOICE_PYTHON.parent.parent)], check=True)
            pip = [uv, "pip", "install", "--python", str(VOICE_PYTHON)]
        else:
            subprocess.run([sys.executable, "-m", "venv", str(VOICE_PYTHON.parent.parent)], check=True)
            pip = [str(VOICE_PYTHON), "-m", "pip", "install"]
        subprocess.run(pip + ["piper-tts==1.9.1"], check=True)
    if subprocess.run([str(VOICE_PYTHON), "-c", "import edge_tts"], capture_output=True).returncode:
        print("Adding the optional online neural voices (edge-tts)…", flush=True)
        uv = shutil.which("uv")
        pip = [uv, "pip", "install", "--python", str(VOICE_PYTHON)] if uv else [str(VOICE_PYTHON), "-m", "pip", "install"]
        if subprocess.run(pip + ["edge-tts==7.4.2"]).returncode:
            print("Could not install edge-tts; the offline voices still work.")
    for voice_id, (label, location) in VOICES.items():
        if voice_files_exist(voice_id):
            continue
        print(f"Downloading voice: {label}…", flush=True)
        path = voice_file(voice_id)
        with tempfile.TemporaryDirectory(dir=DATA) as stage:
            root = pathlib.Path(stage)
            for name in (path.name, path.name + ".json"):
                download(f"{VOICE_BASE}{location}/{name}", root / name)
            VOICE_DIR.mkdir(exist_ok=True)
            for item in root.iterdir():
                item.replace(VOICE_DIR / item.name)
    print("Offline voices: Piper · " + ", ".join(v[0].split(" ·")[0] for v in VOICES.values()) + " (German).")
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


_voices = {}  # loaded Piper models; the most recently used ones stay in memory
VOICES_LOADED = 2
voice_lock = threading.Lock()
proofreader_lock = threading.Lock()
edge_lock = threading.Lock()


def load_voice(voice_id):
    voice = _voices.pop(voice_id, None)
    if voice is None:
        import onnxruntime
        from piper_tts import PiperVoice
        from piper_tts.config import PiperConfig

        options = onnxruntime.SessionOptions()
        options.intra_op_num_threads = 2
        options.add_session_config_entry("session.intra_op.allow_spinning", "0")
        path = voice_file(voice_id)
        session = onnxruntime.InferenceSession(str(path), sess_options=options, providers=["CPUExecutionProvider"])
        config = PiperConfig.from_dict(json.loads(path.with_suffix(".onnx.json").read_text(encoding="utf-8")))
        voice = PiperVoice(session=session, config=config)
        while len(_voices) >= VOICES_LOADED:
            _voices.pop(next(iter(_voices)))
    _voices[voice_id] = voice
    return voice


def synthesize(text, rate, voice_id=DEFAULT_VOICE):
    from piper_tts import SynthesisConfig

    if voice_id not in VOICES or not voice_files_exist(voice_id):
        voice_id = installed_voices()[0]
    voice = load_voice(voice_id)
    output = io.BytesIO()
    with wave.open(output, "wb") as wav:
        voice.synthesize_wav(text, wav, syn_config=SynthesisConfig(length_scale=1 / rate))
    return output.getvalue()


SPEECH_CACHE = DATA / "speech"  # online speech kept on disk: heard once, instant (and offline) afterwards


def edge_rate(rate):
    return f"{round((rate - 1) * 100):+d}%"


def speech_cache_file(voice_id, rate, text):
    key = hashlib.sha1(f"{edge_rate(rate)}\n{text}".encode()).hexdigest()
    return SPEECH_CACHE / voice_id.replace(":", "-") / f"{key}.mp3"


def save_speech(voice_id, rate, text, audio):
    path = speech_cache_file(voice_id, rate, text)
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_bytes(audio)
    tmp.replace(path)


def synthesize_edge(text, rate, voice_id):
    import asyncio

    import edge_tts

    cached = speech_cache_file(voice_id, rate, text)
    if cached.is_file():
        return cached.read_bytes()

    async def run():
        communicate = edge_tts.Communicate(text, EDGE_VOICES[voice_id][1], rate=edge_rate(rate))
        return b"".join([chunk["data"] async for chunk in communicate.stream() if chunk["type"] == "audio"])

    audio = asyncio.run(asyncio.wait_for(run(), 20))
    if not audio:
        raise RuntimeError("no audio")
    save_speech(voice_id, rate, text, audio)
    return audio


def proofread(text):
    return subprocess.run(
        ["java", "-Xmx384m", "-jar", str(LT_JAR), "--language", "de-DE", "--clean-overlapping", "--json", "-"],
        input=text + "\n", encoding="utf-8", capture_output=True, check=True, timeout=40,
    ).stdout


if __name__ == "__main__":
    setup()
