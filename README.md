# Deutschheft

A German course from A1 to B1 with spaced-repetition cards, grammar drills that explain every answer, an article trainer and weak-spot tracking.

The path follows Alex through München, from meeting the neighbours in Haidhausen to helping run a repair café:

| Section | Units | What it covers |
| --- | --- | --- |
| **A1** Arriving in München | 1–13 | Say *Servus*, order at the Viktualienmarkt, find the Ostbahnhof and make plans by the Isar. |
| **A2** Making München home | 14–22 | Move into a flat near Wiener Platz, talk about a weekend in Regensburg and get to know the neighbourhood. |
| **B1** Getting involved in München | 23–31 | Tell a story, write a flyer for the Haidhausen repair café, debate opening hours and write to the landlord. |

**Today** shows the next chapter and what you'll be able to say in the scene. Read the lesson, practise its words and grammar, then try the scene aloud with an optional model answer. There is no daily limit on new cards: once you've met all of a chapter's cards, you can go straight on to the next chapter, with or without reading its lesson first. Explore or switch chapters from **Path** without losing earlier progress.

**Spaced review** is separate from the story. It brings back due cards and weak spots from across the course, and introduces your personal cards. The **Artikel** tab is a flash-card trainer with just the nouns: pick der, die or das, and the card turns over with the rule behind the article. Nouns you miss come back more often.

The same sources run in two places:

- **Claude version**: https://claude.ai/artifact/BFzYLpAtdphhvZ32DZzzzD. Progress is saved to your Claude account. The "Ask Claude" buttons and the writing coach work here.
- **Desktop app (default)**: no account required. The course and progress stay on this computer. The optional local tools add German neural speech and spelling and grammar suggestions without sending your text anywhere.

## Desktop app (Linux)

As a Debian/Ubuntu package:

```sh
./build_deb.sh [version]                              # → dist/deutschheft_<version>_all.deb
sudo apt install ./dist/deutschheft_1.0.0_all.deb     # adds the `deutschheft` command and a launcher entry
sudo apt remove deutschheft
```

Or, without root, from this folder:

```sh
./install_app.sh            # builds ./app and adds the "Deutschheft (Local)" launcher
./install_app.sh --with-tools # also installs the offline voice and writing checker
./install_app.sh --uninstall
```

Pick one. Both serve the app at the same address, so they share your progress. A home-folder launcher hides the package's launcher entry, so run `./install_app.sh --uninstall` after installing the package.

The launcher opens the local app in its own window. `--offline` is still accepted; use `--claude` only if you explicitly want the hosted version. To move existing hosted progress over once, download a backup from **Progress → Your data** there, then load it in the local app. The two versions don't share browser storage.

The launcher starts `serve_app.py` on `127.0.0.1:47613`. Keep this address: Chrome stores your progress per address. The service worker keeps an offline copy of the course. With the optional tools installed, the local server stays running so speech and writing feedback remain available while you study.

The optional tools are downloaded once by `--with-tools` (or `python3 local_tools.py`, also provided with the Debian package under `/usr/share/deutschheft/`). They are stored under `${XDG_DATA_HOME:-$HOME/.local/share}/deutschheft`. Piper's **Thorsten** voice is the automatic choice. Thorsten HD, Kerstin, Ramona, Eva and Karlsson are installed too (about 380 MB of voices in total); pick one in **Progress → Settings → German voice**. The same list has optional **online neural voices** (Seraphina, Florian, Katja, Amala, Conrad, Killian via Microsoft's read-aloud service, installed as `edge-tts`). They sound much more natural, but the text being read is sent to Microsoft, so they are only used when you choose one, and the app falls back to the offline voice when there is no connection. Speech from an online voice is saved in `~/.local/share/deutschheft/speech`, so each sentence is only fetched once. `python3 pregenerate_speech.py [--voice edge:seraphina]` fills that folder for the whole course ahead of time (needs Node and ffmpeg): it sends about 70 requests of roughly 4 KB each, with many sentences per request, pauses between requests and a stop after repeated failures. It can be stopped and rerun. It covers the "Natural" speed only. LanguageTool needs Java and provides on-device writing suggestions rather than Claude's conversational feedback. If the tools aren't installed, you can still use installed German system voices and save writing to the local journal.

### Where your progress lives

- **In the app**: Chrome keeps it in your browser profile (for `127.0.0.1:47613`), and the app asks Chrome to keep it persistent.
- **In a save file (recommended)**: go to *Progress → Your data → Choose a save file…*. The app rewrites that JSON file after every answer. At start-up it combines the file with its own progress, so a file in a synced folder lets you use the app on more than one computer. Chrome may ask you to reconnect the file after a restart.
- **Backup files**: *Download backup file* / *Load backup file…* move your progress between the desktop app and the Claude version. Loading one offers **Combine both** (each card keeps its most recent review, XP from both sides is added up) or **Replace**, so you can study in both places without losing anything.

## Android app

A real app for your phone that works fully offline. It only uses the internet to download new words, lessons and fixes from this repo's GitHub release; your progress stays on the phone.

```sh
python3 build_apk.py --setup            # once: Android build tools and a Java compiler, about 130 MB (needs Java and unzip)
python3 build_apk.py                    # → dist/deutschheft.apk
adb install -r dist/deutschheft.apk     # or copy the file to the phone and open it there
```

- **Voice**: the natural voice clips saved on this computer (`~/.local/share/deutschheft/speech`) are packed into the app. Text without a clip is read by the phone's own German voice. To cover more of the course, run `python3 pregenerate_speech.py` first (it sends the texts to Microsoft), then build again. `--no-speech` makes a small APK without clips.
- **Progress**: stays on the phone unless you turn on the sync below. Without it, move progress with **Progress → Your data**: save a backup file on one side, load it on the other and choose **Combine both**.
- **Updates**: after committing and pushing, run `python3 publish_update.py`. It puts the web files, signed with the app's key, on the GitHub release `phone-update`. The phone looks for it when you open the app online, and uses it the next time you open the app (or right away with **Progress → Check for updates**). If an update doesn't start, the app goes back to the files it was installed with.
- **New APK**: only needed for changes in `android/` or new voice clips. Build again and install over the old app; your progress stays. This only works with the same signing key, which is made on the first build and kept in `~/.local/share/deutschheft/android/`. Keep a copy of that folder.
- **Don't publish the APK**: it contains Microsoft's voice audio, meant for your own use.

`android/` holds the wrapper: one activity that shows the web app and connects it to the phone's voice, files and Back button. The phone layout is in `index.html` (`max-width: 640px`), so phone browsers get it too.

### Keep the phone and the laptop in sync

Both can share one progress file in your own Google Drive. It's off until you set it up:

```sh
sudo apt install rclone
python3 drive_sync.py --setup      # opens Google's sign-in page once; --status and --off do what they say
```

Then on the phone: **Progress → Your data → Choose the sync file…**, open Google Drive in the file picker and pick `Deutschheft/deutschheft-progress.json`.

Each side combines the file with its own progress before writing, so neither overwrites the other, and studying offline is fine: it catches up at the next connection. They sync when the app opens, when you come back to it, while you study and when you leave. If you study on both on the same day *before* they have synced, only the higher XP of that day counts; your card reviews are all kept. **Reset all progress** resets both.

The laptop uses `rclone` and can only see the file it created, not the rest of your Drive. On the phone, Android's Google Drive app does the transfer. `drive_sync.py` explains what to do if rclone's shared Google sign-in gets too slow after 1 April 2027.

### Other devices

`app/` is a complete offline web app (manifest and service worker). Host the folder on any HTTPS static host, such as GitHub Pages, and use "Install app" or "Add to Home Screen" in the browser. Progress then lives on that device.

## Changing the content

| File | What's in it |
| --- | --- |
| `content.js` | Level A1 (units 1–13): vocabulary, gender rules, grammar skills, lessons, sentence banks, writing tasks. Also the story scenes and speaking tasks (`CHAPTERS`) for all levels, and the registries the other levels add to |
| `content-a2.js`, `content-b1.js` | Levels A2 (units 14–22) and B1 (units 23–31), in the same format |
| `engine.js` | Conjugation, plurals, numbers and time, answer checking, scheduling, exercise generators, the article trainer's deck and scoring |
| `app.js` | Interface, storage, sessions, Claude features |
| `index.html` | Styles and the page shell, in the artifact format (no `<html>`/`<head>`) |

The formats for vocabulary and for the hand-written drills (`BANK`, `FORMS`, `ORDER`) are described in a comment near the end of `content.js`; Unit 14 in `content-a2.js` is a complete example. Unit numbers run on across the levels, and a card's id comes from its German text, so renaming a word resets its progress.

After editing content, check it:

```sh
node tools/check.js               # broken references, plus thousands of generated exercises checked against their own answers
node tools/check.js --samples weil   # also print some exercises for one grammar point
```

Then run `./install_app.sh` (or `python3 build_app.py`) to rebuild `app/`, and republish the artifact for the Claude version. `python3 tools/artifact_page.py <folder>` writes `index.html` as the complete document that publishing needs.
