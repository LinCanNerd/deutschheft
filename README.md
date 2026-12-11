# Deutschheft

A German course from A1 to B1 with spaced-repetition cards, grammar drills that explain every answer, an article trainer and weak-spot tracking.

The path has one section per level, and each section is a row of units:

| Section | Units | What it covers |
| --- | --- | --- |
| **A1** Anfänger | 1–13 | sein and haben, present tense, gender and plural, accusative and dative, modal verbs, questions, the Perfekt |
| **A2** Grundlagen | 14–22 | two-way prepositions, weil / dass / wenn, dative objects, adjective endings, comparison, reflexive verbs, polite and indirect questions, the future |
| **B1** Mittelstufe | 23–31 | Präteritum and Plusquamperfekt, relative clauses, genitive, Konjunktiv II, passive, zu + infinitive, obwohl and two-part connectors, da- and wo-compounds |

Every unit opens with a lesson that explains the grammar, then feeds its words and grammar skills into the daily practice. The **Artikel** tab is a flash-card trainer with just the nouns: pick der, die or das, and the card turns over with the rule behind the article. Nouns you miss come back more often.

The same sources run in two places:

- **Claude version**: https://claude.ai/artifact/BFzYLpAtdphhvZ32DZzzzD. Progress is saved to your Claude account. The "Ask Claude" buttons and the writing coach work here.
- **Desktop app**: works offline and saves everything on this computer. The Claude features aren't available offline.

## Desktop app (Linux)

As a Debian/Ubuntu package:

```sh
./build_deb.sh [version]                              # → dist/deutschheft_<version>_all.deb
sudo apt install ./dist/deutschheft_1.0.0_all.deb     # adds the `deutschheft` command and a launcher entry
sudo apt remove deutschheft
```

Or, without root, from this folder:

```sh
./install_app.sh            # builds ./app and adds "Deutschheft" to your app launcher
./install_app.sh --uninstall
```

Pick one. Both serve the app at the same address, so they share your progress. A home-folder launcher hides the package's launcher entry, so run `./install_app.sh --uninstall` after installing the package.

By default `./install_app.sh` makes the launcher open the **Claude version** in its own window, so it loads your account progress every time. That needs internet and Chrome signed in to claude.ai. Run `./install_app.sh --offline` to have it open the local copy instead, as described below.

The offline launcher (`deutschheft.sh`) starts `serve_app.py`, a tiny local server on `127.0.0.1:47613` that quits after a minute idle. It then opens the app in a Chrome app window. The app also keeps an offline copy of itself (service worker), so it still opens if the server isn't running. Keep the port as it is: Chrome stores your progress per address.

### Where your progress lives

- **In the app**: Chrome keeps it in your browser profile (for `127.0.0.1:47613`), and the app asks Chrome to keep it persistent.
- **In a save file (recommended)**: go to *Progress → Your data → Choose a save file…*. The app rewrites that JSON file after every answer. At start-up it combines the file with its own progress, so a file in a synced folder lets you use the app on more than one computer. Chrome may ask you to reconnect the file after a restart.
- **Backup files**: *Download backup file* / *Load backup file…* move your progress between the desktop app and the Claude version. Loading one offers **Combine both** (each card keeps its most recent review, XP from both sides is added up) or **Replace**, so you can study in both places without losing anything.

### Phone or other devices

`app/` is a complete offline web app (manifest and service worker). Host the folder on any HTTPS static host, such as GitHub Pages, and use "Install app" or "Add to Home Screen" in the browser. Progress then lives on that device.

## Changing the content

| File | What's in it |
| --- | --- |
| `content.js` | Level A1 (units 1–13): vocabulary, gender rules, grammar skills, lessons, sentence banks, writing tasks. Also the list of levels and the registries the other levels add to |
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
