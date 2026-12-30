#!/usr/bin/env python3
"""Optional sync between this computer and the Android app: one progress file in your own Google Drive. Off until set up.

    python3 drive_sync.py --setup     # opens Google's sign-in page once, then puts your progress file in Drive
    python3 drive_sync.py --status
    python3 drive_sync.py --off       # stops syncing here; the file stays in your Drive

It uses rclone, limited to the files it created itself ("drive.file"), so it can't see the rest of your Drive.
serve_app.py hands the file to the page, which combines it with the progress here (mergeStates in engine.js). Afterwards
Sync uploads the saved progress after each change, but only over a version the page has already combined. If the phone
wrote in between, the page combines again first, so neither device overwrites the other.

rclone's shared Google sign-in will be heavily rate limited from 1 April 2027. If syncing starts to fail then, make your own
client id (https://rclone.org/drive/#making-your-own-client-id) and run --setup --client-id ID --client-secret SECRET. Google
ties files to the client id that made them, so that creates a new file, which has to be picked once more on the phone.
"""
import argparse
import hashlib
import json
import shutil
import subprocess
import sys
import threading

import local_tools

CONFIG = local_tools.DATA / "rclone.conf"  # holds the Google sign-in; separate from your own rclone settings
PROGRESS = local_tools.DATA / "progress.json"
FOLDER, NAME = "Deutschheft", "deutschheft-progress.json"
REMOTE = f"drive:{FOLDER}/{NAME}"
NOT_FOUND = (3, 4)  # rclone's exit codes for a missing folder and a missing file


def enabled():
    return CONFIG.is_file() and shutil.which("rclone") is not None


def rclone(*args, config=None, data=None):
    """Run rclone and return its output, or None when the file isn't there. Raises OSError when Drive can't be reached."""
    cmd = ["rclone", "--config", str(config or CONFIG), "--contimeout", "8s", "--timeout", "15s", "--retries", "1", "--low-level-retries", "2", *args]
    try:
        done = subprocess.run(cmd, input=data, stdin=subprocess.DEVNULL if data is None else None, capture_output=True, timeout=45)
    except subprocess.TimeoutExpired as e:
        raise OSError("Google Drive didn't answer in time") from e
    if done.returncode in NOT_FOUND:
        return None
    if done.returncode:
        raise OSError((done.stderr.decode(errors="replace").strip() or "rclone failed").splitlines()[-1])
    return done.stdout


def md5(data):
    return hashlib.md5(data).hexdigest()


class Sync:
    RETRY_SECONDS = 60

    def __init__(self):
        self.lock = threading.Lock()
        self.timer = None
        self.seen = None  # md5 of the Drive version the page has combined; "" when there is no file yet; None before the first look

    def pull(self):
        """The file in Drive as bytes, or None if there isn't one yet."""
        with self.lock:
            data = rclone("cat", REMOTE)
            self.seen = md5(data) if data else ""
            return data or None

    def remote_md5(self):
        out = rclone("lsjson", "--stat", "--hash", "--hash-type", "md5", REMOTE)
        info = json.loads(out) if out else None
        return info["Hashes"]["md5"] if info else ""

    def push(self):
        """Upload the saved progress unless Drive holds something the page hasn't combined yet. True if Drive is up to date."""
        with self.lock:
            data = PROGRESS.read_bytes()
            if self.seen is None or self.remote_md5() != self.seen:
                return False
            if md5(data) != self.seen:
                rclone("rcat", REMOTE, data=data)  # replaces the content of the same Drive file, which the phone keeps a link to
                self.seen = md5(data)
            return True

    def schedule(self, seconds=4):
        if not enabled():
            return
        if self.timer:
            self.timer.cancel()
        self.timer = threading.Timer(seconds, self._push_later)
        self.timer.daemon = True
        self.timer.start()

    def _push_later(self):
        try:
            self.push()
        except (OSError, ValueError, KeyError) as e:
            print(f"Deutschheft sync: {e}", file=sys.stderr)
            self.schedule(self.RETRY_SECONDS)  # probably offline


def setup(client_id=None, client_secret=None):
    if not shutil.which("rclone"):
        sys.exit("Sync needs rclone. Install it with: sudo apt install rclone")
    local_tools.DATA.mkdir(parents=True, exist_ok=True)
    new = CONFIG.with_name("rclone.conf.new")
    new.unlink(missing_ok=True)
    new.touch(mode=0o600)
    own = [f"client_id={client_id}", f"client_secret={client_secret}"] if client_id else []
    print("Opening Google's sign-in page in your browser. Sign in with the account your phone uses and allow access.", flush=True)
    done = subprocess.run(["rclone", "--config", str(new), "config", "create", "drive", "drive", "scope=drive.file", *own], stdout=subprocess.DEVNULL)
    if done.returncode or "token" not in new.read_text():
        new.unlink(missing_ok=True)
        sys.exit("Google sign-in wasn't finished. Nothing was changed; run this again to retry.")
    new.chmod(0o600)
    new.replace(CONFIG)
    sync = Sync()
    if sync.pull() is None and PROGRESS.is_file():
        sync.push()
    print(f'Sync is on. The file is in your Google Drive: {FOLDER}/{NAME}\n'
          'On the phone, open Deutschheft → Progress → Your data → "Choose the sync file…" and pick it from Google Drive.')


def main():
    ap = argparse.ArgumentParser(description="Sync progress with the Android app through your Google Drive.")
    group = ap.add_mutually_exclusive_group(required=True)
    group.add_argument("--setup", action="store_true")
    group.add_argument("--status", action="store_true")
    group.add_argument("--off", action="store_true")
    ap.add_argument("--client-id")
    ap.add_argument("--client-secret")
    args = ap.parse_args()
    if bool(args.client_id) != bool(args.client_secret):
        ap.error("--client-id and --client-secret go together")
    if args.setup:
        setup(args.client_id, args.client_secret)
    elif args.off:
        CONFIG.unlink(missing_ok=True)
        print("Sync is off on this computer. The file is still in your Drive.")
    elif not enabled():
        print("Sync is off. Turn it on with: python3 drive_sync.py --setup")
    else:
        data = Sync().pull()
        same = data is not None and PROGRESS.is_file() and md5(data) == md5(PROGRESS.read_bytes())
        print("Sync is on.", "No file in Drive yet." if data is None else "Drive and this computer are the same." if same else
              "Drive has a different version; it is combined the next time you open Deutschheft here.")


if __name__ == "__main__":
    main()
