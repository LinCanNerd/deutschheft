#!/usr/bin/env python3
"""Write index.html as a complete document, the form the Claude artifact has to be published in.

index.html is kept in the artifact's body format (no <html>/<head>), which is what the page looks like once the
artifact host has served it. Publishing wants a whole document, so this puts the host's skeleton back around it:

    python3 tools/artifact_page.py /some/folder     # writes /some/folder/index.html

Publish that file as index.html together with the script files it loads, unchanged, from this folder.
"""
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
src = (ROOT / "index.html").read_text()
head, body = src.split('<div id="app">', 1)
scripts = re.findall(r'<script src="([^"]+)"></script>', body)
out = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else ".").resolve()
if out == ROOT:
    sys.exit("Choose a folder other than the project folder, or index.html would be overwritten.")
out.mkdir(parents=True, exist_ok=True)
page = ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        + head.strip() + '\n</head>\n<body>\n<div id="app">' + body.strip() + '\n</body>\n</html>\n')
(out / "index.html").write_text(page)
print(f"Wrote {out / 'index.html'}. Publish it with: {', '.join(scripts)}")
