#!/usr/bin/env python3
"""Pre-generate the speech of an online voice for the whole course, so it plays instantly and offline.

    python3 pregenerate_speech.py [--voice edge:seraphina] [--rate 0.95] [--limit N] [--texts texts.json]

The texts come from tools/speech_texts.js (needs Node). They are sent to Microsoft in a few dozen large requests of about
4 KB each, the same size the edge-tts library uses for long texts, not one request per sentence. Each request holds
many texts as separate paragraphs; the audio is cut apart at the pauses between them and checked (a batch that doesn't split into
exactly its texts is split in half and retried). Requests are sequential with a pause between them, and the script
stops after repeated failures. It can be stopped and rerun: what is already on disk is skipped.
Only the chosen speed is covered (0.95 is the app's "Natural"); other speeds are generated live as before.
"""
import argparse
import asyncio
import json
import os
import pathlib
import random
import re
import subprocess
import sys
import tempfile
import time
from xml.sax.saxutils import escape

import local_tools

SEPARATOR = "\n\n"  # the service reads plain text only (no SSML), and leaves about a second of silence between paragraphs
SILENCE_MIN = 0.7  # seconds of silence that separate two texts; pauses inside a sentence are much shorter
MAX_BYTES = 3600  # of SSML text per request; edge-tts itself splits long texts at 4096
MAX_FAILURES = 3


def reexec_in_voice_env():
    if local_tools.VOICE_PYTHON.is_file() and pathlib.Path(sys.prefix) != local_tools.VOICE_PYTHON.parent.parent:
        python = str(local_tools.VOICE_PYTHON)
        os.execv(python, [python, str(pathlib.Path(__file__).resolve()), *sys.argv[1:]])


def load_texts(path):
    if path:
        return json.loads(pathlib.Path(path).read_text(encoding="utf-8"))
    root = pathlib.Path(__file__).resolve().parent
    out = subprocess.run(["node", str(root / "tools" / "speech_texts.js")], check=True, capture_output=True, text=True).stdout
    return json.loads(out)


def sentences(text):
    """A text that holds several sentences is requested sentence by sentence: the service leaves the same pause
    inside a text as between texts, so those pauses can't be told apart. The clips are joined again afterwards."""
    return re.split(r"(?<=[.!?…])\s+(?=\S)", text.strip()) or [text]


def batches(texts):
    """Groups of texts, each group small enough for one request. Items are (text, [sentences])."""
    batch, size = [], 0
    for text in texts:
        parts = sentences(text)
        add = sum(len(escape(p).encode()) + len(SEPARATOR) for p in parts)
        if batch and size + add > MAX_BYTES:
            yield batch
            batch, size = [], 0
        batch.append((text, parts))
        size += add
    if batch:
        yield batch


async def request(voice_name, rate_str, texts):
    import edge_tts

    communicate = edge_tts.Communicate("x", voice_name, rate=rate_str)
    communicate.texts = [escape(SEPARATOR.join(part for _, parts in texts for part in parts))]  # one request with many texts
    data = b"".join([c["data"] async for c in communicate.stream() if c["type"] == "audio"])
    if not data:
        raise RuntimeError("no audio")
    return data


def duration(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def speech_spans(path):
    """(start, end) of each stretch of speech, split at silences of SILENCE_MIN seconds or more."""
    log = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", f"silencedetect=noise=-35dB:d={SILENCE_MIN}", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    silences = []
    start = None
    for line in log.splitlines():
        m = re.search(r"silence_start: (-?[\d.]+)", line)
        if m:
            start = max(0.0, float(m.group(1)))
        m = re.search(r"silence_end: ([\d.]+)", line)
        if m and start is not None:
            silences.append((start, float(m.group(1))))
            start = None
    if start is not None:
        silences.append((start, duration(path)))
    total = duration(path)
    spans, pos = [], 0.0
    for a, b in silences:
        if a - pos > 0.12:
            spans.append((pos, a))
        pos = b
    if total - pos > 0.12:
        spans.append((pos, total))
    return spans, total


def cut(path, spans, total, outputs):
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(path)]
    for (a, b), out in zip(spans, outputs):
        cmd += ["-ss", f"{max(0.0, a - 0.08):.3f}", "-to", f"{min(total, b + 0.15):.3f}", "-c:a", "libmp3lame", "-b:a", "48k", "-ar", "24000", "-ac", "1", str(out)]
    subprocess.run(cmd, check=True)


def join_clips(tmp, clips, out):
    """Concatenate mp3 clips with a short pause between them."""
    silence = tmp / "pause.mp3"
    if not silence.exists():
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.35",
                        "-c:a", "libmp3lame", "-b:a", "48k", str(silence)], check=True)
    listing = tmp / "join.txt"
    names = []
    for i, clip in enumerate(clips):
        if i:
            names.append(silence)
        names.append(clip)
    listing.write_text("".join(f"file '{n}'\n" for n in names))
    subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(listing), "-c", "copy", str(out)], check=True)


def store_batch(voice_id, rate, texts, audio):
    """Cut the batch audio into one clip per sentence, join them into one clip per text and save them.
    False if the audio doesn't split into exactly the expected sentences."""
    count = sum(len(parts) for _, parts in texts)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = pathlib.Path(tmp)
        whole = tmp / "batch.mp3"
        whole.write_bytes(audio)
        spans, total = speech_spans(whole)
        if len(spans) != count:
            return False
        outputs = [tmp / f"{i}.mp3" for i in range(count)]
        cut(whole, spans, total, outputs)
        i = 0
        for n, (text, parts) in enumerate(texts):
            clips = outputs[i:i + len(parts)]
            i += len(parts)
            if len(clips) == 1:
                data = clips[0].read_bytes()
            else:
                joined = tmp / f"text{n}.mp3"
                join_clips(tmp, clips, joined)
                data = joined.read_bytes()
            local_tools.save_speech(voice_id, rate, text, data)
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--voice", default="edge:seraphina", choices=list(local_tools.EDGE_VOICES))
    ap.add_argument("--rate", type=float, default=0.95)
    ap.add_argument("--limit", type=int, default=0, help="only the first N texts that are still missing (for a trial)")
    ap.add_argument("--texts", help="JSON list of texts instead of running tools/speech_texts.js")
    args = ap.parse_args()
    reexec_in_voice_env()
    try:
        import edge_tts  # noqa: F401
    except ImportError:
        sys.exit("edge-tts is not installed. Run python3 local_tools.py first.")
    voice_name, rate_str = local_tools.EDGE_VOICES[args.voice][1], local_tools.edge_rate(args.rate)

    texts = load_texts(args.texts)
    missing = [t for t in texts if not local_tools.speech_cache_file(args.voice, args.rate, t).is_file()]
    print(f"{len(texts)} texts, {len(texts) - len(missing)} already saved.", flush=True)
    if args.limit:
        missing = missing[:args.limit]
    queue = list(batches(missing))
    print(f"{len(missing)} to do in about {len(queue)} requests.", flush=True)

    failures = done = 0
    requests = 0
    while queue:
        texts_now = queue.pop(0)
        try:
            requests += 1
            audio = asyncio.run(asyncio.wait_for(request(voice_name, rate_str, texts_now), 90))
            ok = store_batch(args.voice, args.rate, texts_now, audio)
        except Exception as e:
            failures += 1
            print(f"request failed ({type(e).__name__}: {e}); {failures}/{MAX_FAILURES}", flush=True)
            if failures >= MAX_FAILURES:
                sys.exit("Stopping after repeated failures. Rerun later; finished clips are kept.")
            queue.insert(0, texts_now)
            time.sleep(15 * failures)
            continue
        failures = 0
        if ok:
            done += len(texts_now)
            print(f"{done}/{len(missing)} saved ({requests} requests)", flush=True)
        elif len(texts_now) > 1:  # the pauses didn't line up: retry as two smaller batches
            half = len(texts_now) // 2
            queue[:0] = [texts_now[:half], texts_now[half:]]
            print(f"a batch of {len(texts_now)} didn't split cleanly; retrying as two", flush=True)
        else:
            print(f"skipped (unclear audio): {texts_now[0][0]!r}", flush=True)
        time.sleep(random.uniform(4, 8))
    print(f"Done: {done} clips saved in {local_tools.SPEECH_CACHE / args.voice.replace(':', '-')}")


if __name__ == "__main__":
    main()
