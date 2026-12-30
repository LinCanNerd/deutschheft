#!/usr/bin/env python3
"""Serve ./app on http://127.0.0.1:47613 for the Deutschheft launcher.

The app caches itself with a service worker, so it also opens when this server isn't running. Serving it at launch
lets the first start work and lets a rebuilt app replace the cached copy. Keep the port fixed: the browser stores
your progress per address. The static-only server quits when idle; installed speech and writing tools keep it available.

With --daemon the command returns as soon as the port is listening (or already served) and keeps serving in the
background, so a launcher can open the browser right after it.
"""
import functools
import http.server
import json
import os
import pathlib
import sys
import threading
import time

import drive_sync
import local_tools

PORT = 47613
HOST = f"127.0.0.1:{PORT}"
APP = pathlib.Path(__file__).resolve().parent / "app"
PROGRESS = drive_sync.PROGRESS  # a second copy of your progress, kept next to the optional tools
PROGRESS_MAX = 8 * 1024 * 1024
IDLE_SECONDS = 60
last_request = time.time()
sync = drive_sync.Sync()  # optional: the same progress on your phone, through your Google Drive
audio_cache = {}  # recent speech, so saying the same thing again is instant


class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def do_GET(self):
        global last_request
        last_request = time.time()
        if self.path == "/api/tools":
            self.reply("application/json", json.dumps({
                "voice": local_tools.voice_installed(),
                "voices": [{"id": v, "label": local_tools.VOICES[v][0]} for v in local_tools.installed_voices()],
                "online": [{"id": v, "label": local_tools.EDGE_VOICES[v][0]} for v in local_tools.online_voices()],
                "proofreader": local_tools.proofreader_installed(),
                "sync": drive_sync.enabled(),
            }).encode())
            return
        if self.path == "/api/progress":
            if self.headers.get("Host") != HOST:
                self.send_error(403)
                return
            try:
                data = PROGRESS.read_bytes()
            except OSError:
                self.send_error(404)
                return
            self.reply("application/json", data)
            return
        if self.path == "/api/sync":
            if self.headers.get("Host") != HOST or not drive_sync.enabled():
                self.send_error(403 if drive_sync.enabled() else 404)
                return
            try:
                data = sync.pull()
            except OSError as e:
                print(f"Deutschheft sync: {e}", file=sys.stderr)
                self.send_error(503)
                return
            if data is None:
                self.send_response(204)
                self.end_headers()
            else:
                self.reply("application/json", data)
            return
        super().do_GET()

    def do_PUT(self):
        """Keep a copy of the progress outside the browser profile, so it survives a different profile or address."""
        global last_request
        if self.path != "/api/progress" or self.headers.get("Host") != HOST or self.headers.get("Origin") != f"http://{HOST}":
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= PROGRESS_MAX:
                self.send_error(413)
                return
            self.connection.settimeout(10)
            body = self.rfile.read(length)
            data = json.loads(body)
            if not isinstance(data, dict) or not isinstance(data.get("prof"), dict) or not isinstance(data.get("cards"), dict):
                raise ValueError("not a progress file")
        except (ValueError, TypeError, TimeoutError, OverflowError):
            self.send_error(400)
            return
        last_request = time.time()
        try:
            PROGRESS.parent.mkdir(parents=True, exist_ok=True)
            tmp = PROGRESS.with_suffix(".tmp")
            tmp.write_bytes(body)
            if PROGRESS.exists():
                os.replace(PROGRESS, PROGRESS.with_suffix(".bak"))
            os.replace(tmp, PROGRESS)
        except OSError:
            self.send_error(500)
            return
        sync.schedule()
        self.send_response(204)
        self.end_headers()

    def reply(self, content_type, data):
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_POST(self):
        global last_request
        if self.headers.get("Host") != HOST or self.headers.get("Origin") != f"http://{HOST}":
            self.send_error(403)
            return
        if self.headers.get_content_type() != "application/json":
            self.send_error(415)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 16384:
                self.send_error(413)
                return
            self.connection.settimeout(10)
            body = json.loads(self.rfile.read(length))
            text = body.get("text") if isinstance(body, dict) else None
            if not isinstance(text, str) or not text.strip() or len(text) > 3000:
                raise ValueError("invalid text")
            text.encode("utf-8")
            rate = float(body.get("rate", 0.95))
            if not 0.65 <= rate <= 1.25:
                raise ValueError("invalid rate")
            voice = body.get("voice", local_tools.DEFAULT_VOICE)
            if not isinstance(voice, str):
                raise ValueError("invalid voice")
        except (ValueError, TypeError, TimeoutError, OverflowError):
            self.send_error(400)
            return
        last_request = time.time()
        if self.path == "/api/speech" and voice in local_tools.online_voices():
            lock, content_type = local_tools.edge_lock, "audio/mpeg"
            generate = lambda: local_tools.synthesize_edge(text, rate, voice)
        elif self.path == "/api/speech" and local_tools.voice_installed():
            lock, content_type = local_tools.voice_lock, "audio/wav"
            generate = lambda: local_tools.synthesize(text, rate, voice)
        elif self.path == "/api/proofread" and local_tools.proofreader_installed():
            lock, content_type = local_tools.proofreader_lock, "application/json"
            generate = lambda: local_tools.proofread(text).encode()
        else:
            self.send_error(404)
            return
        if not lock.acquire(timeout=4):
            self.send_error(503)
            return
        try:
            key = (self.path, text, rate, voice)
            output = audio_cache.get(key) if self.path == "/api/speech" else None
            if output is None:
                output = generate()
                if self.path == "/api/speech":
                    audio_cache[key] = output
                    while len(audio_cache) > 100:
                        audio_cache.pop(next(iter(audio_cache)))
        except Exception as e:
            print(f"Deutschheft {self.path}: {type(e).__name__}", file=sys.stderr)
            self.send_error(503)
            return
        finally:
            lock.release()
        self.reply(content_type, output)


def detach():
    """Fork; the parent exits so the caller continues, the child keeps serving without a terminal."""
    if os.fork():
        os._exit(0)
    os.setsid()
    devnull = os.open(os.devnull, os.O_RDWR)
    for fd in (0, 1, 2):
        os.dup2(devnull, fd)


def main():
    if local_tools.voice_installed() and pathlib.Path(sys.prefix) != local_tools.VOICE_PYTHON.parent.parent:
        python = str(local_tools.VOICE_PYTHON)
        os.execv(python, [python, str(pathlib.Path(__file__).resolve()), *sys.argv[1:]])
    try:
        server = http.server.ThreadingHTTPServer(("127.0.0.1", PORT), functools.partial(Handler, directory=str(APP)))
    except OSError:
        return  # already running from an earlier launch
    if "--daemon" in sys.argv:
        detach()  # the socket is already listening, so the browser can connect immediately
    if local_tools.voice_installed() or local_tools.proofreader_installed() or drive_sync.enabled():
        server.serve_forever()
        return
    threading.Thread(target=server.serve_forever, daemon=True).start()
    while time.time() - last_request < IDLE_SECONDS:
        time.sleep(5)
    server.shutdown()


if __name__ == "__main__":
    main()
