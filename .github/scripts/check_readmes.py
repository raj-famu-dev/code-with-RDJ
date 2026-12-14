#!/usr/bin/env python3
"""Check every README and Markdown file in the repository.

Run from the repository root:  python3 .github/scripts/check_readmes.py
Exit code 0 means everything passed; otherwise the problems are listed.

Checks
  1. Every README.md has the shared header (rdj:topbar) and footer (rdj:footer) blocks.
  2. Every relative link, image and anchor in every .md file points at something that exists.
     External (http/https) links are not fetched. Code spans and fenced code are ignored.
"""
import collections
import glob
import os
import re
import sys
import urllib.parse

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
os.chdir(ROOT)

MD_LINK = re.compile(r'!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\)')
HTML_REF = re.compile(r'(?:href|src)="([^"]+)"')
GITHUB_BUILTIN_ANCHORS = {"readme"}  # GitHub adds id="readme" to the rendered README

problems = []


def read(path):
    with open(path, encoding="utf-8") as fh:
        return fh.read()


def slug(heading):
    heading = re.sub(r"<[^>]+>", "", heading)
    heading = re.sub(r"!?\[([^\]]*)\]\([^)]*\)", r"\1", heading)
    heading = re.sub(r"[`*_~]", "", heading.strip().lower())
    heading = re.sub(r"[^\w\- ]", "", heading, flags=re.U)
    return heading.replace(" ", "-")


_anchor_cache = {}


def anchors(path):
    if path not in _anchor_cache:
        found, seen, in_code = set(), collections.Counter(), False
        for line in read(path).splitlines():
            if line.lstrip().startswith("```"):
                in_code = not in_code
                continue
            if in_code:
                continue
            m = re.match(r"#{1,6}\s+(.*)", line)
            if m:
                s = slug(m.group(1))
                n = seen[s]
                seen[s] += 1
                found.add(s if n == 0 else f"{s}-{n}")
            found.update(re.findall(r'<a\s+(?:name|id)="([^"]+)"', line))
        _anchor_cache[path] = found
    return _anchor_cache[path]


skip_dirs = {".git", "node_modules"}
md_files = []
for dirpath, dirnames, filenames in os.walk("."):
    dirnames[:] = sorted(d for d in dirnames if d not in skip_dirs)
    md_files += [os.path.normpath(os.path.join(dirpath, f)) for f in sorted(filenames) if f.endswith(".md")]

# 1. shared header and footer
readmes = [f for f in md_files if os.path.basename(f) == "README.md"]
for f in readmes:
    text = read(f)
    for name in ("topbar", "footer"):
        if f"<!-- rdj:{name}:start -->" not in text or f"<!-- rdj:{name}:end -->" not in text:
            problems.append(f"{f}: missing the shared rdj:{name} block")

# 2. relative links, images and anchors
total = 0
for f in md_files:
    text = re.sub(r"```.*?```", "", read(f), flags=re.S)
    text = re.sub(r"`[^`\n]*`", "", text)
    for m in list(MD_LINK.finditer(text)) + list(HTML_REF.finditer(text)):
        url = m.group(1).strip()
        total += 1
        if url.startswith(("http://", "https://", "mailto:", "tel:", "data:")):
            continue
        path, _, frag = url.partition("#")
        path = urllib.parse.unquote(path)
        target = f if not path else os.path.normpath(os.path.join(os.path.dirname(f), path))
        if not os.path.exists(target):
            problems.append(f"{f}: broken link -> {url}")
            continue
        if frag and os.path.isfile(target) and target.endswith(".md"):
            wanted = urllib.parse.unquote(frag).lower()
            if wanted not in GITHUB_BUILTIN_ANCHORS and wanted not in anchors(target):
                problems.append(f"{f}: missing anchor -> {url}")

print(f"Checked {len(readmes)} READMEs, {len(md_files)} Markdown files, {total} links")
if problems:
    print(f"\n{len(problems)} problem(s):")
    for p in problems:
        print(f"  {p}")
    sys.exit(1)
print("All READMEs have the shared header and footer, and every relative link resolves.")
