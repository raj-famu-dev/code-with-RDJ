#!/usr/bin/env python3
"""Compile-check every source file in the repository.

Run from the repository root:  python3 .github/scripts/verify_all.py
Exit code 0 means everything compiled; otherwise failures are listed.
Java is compiled per folder (then per file if the folder will not build as one),
C and C++ are syntax-checked with strict warnings, Python is byte-compiled.
"""
import os, subprocess, sys, tempfile

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SKIP = {".git", "node_modules", "__pycache__", "build", "out", "target"}

def files(ext):
    found = []
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = sorted(d for d in dn if d not in SKIP)
        found += [os.path.join(dp, f) for f in sorted(fn) if f.endswith(ext)]
    return found

def run(cmd, cwd=None):
    r = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    return r.returncode == 0, (r.stderr or r.stdout).strip()

rel = lambda p: os.path.relpath(p, ROOT)
failures, counts = [], {}

# ---- Java: per folder, falling back to per file
by_dir = {}
for f in files(".java"):
    by_dir.setdefault(os.path.dirname(f), []).append(f)
n = 0
with tempfile.TemporaryDirectory() as out:
    for d, fs in by_dir.items():
        ok, _ = run(["javac", "-proc:none", "-d", out] + fs)
        if not ok:
            for f in fs:
                ok, msg = run(["javac", "-proc:none", "-d", out, f])
                if not ok:
                    failures.append((rel(f), msg.splitlines()[0] if msg else "javac failed"))
        n += len(fs)
counts["Java"] = n

# ---- C
cs = files(".c")
for f in cs:
    ok, msg = run(["gcc", "-std=c17", "-Wall", "-Wextra", "-Wpedantic", "-fsyntax-only", "-I", os.path.dirname(f), f])
    if not ok:
        failures.append((rel(f), msg.splitlines()[0] if msg else "gcc failed"))
counts["C"] = len(cs)

# ---- C++
cpps = files(".cpp")
for f in cpps:
    ok, msg = run(["g++", "-std=c++20", "-Wall", "-Wextra", "-fsyntax-only", "-I", os.path.dirname(f), f])
    if not ok:
        failures.append((rel(f), msg.splitlines()[0] if msg else "g++ failed"))
counts["C++"] = len(cpps)

# ---- Python
pys = files(".py")
for f in pys:
    try:
        with open(f, encoding="utf-8") as fh:
            compile(fh.read(), f, "exec")
    except SyntaxError as e:
        failures.append((rel(f), f"line {e.lineno}: {e.msg}"))
counts["Python"] = len(pys)

print("Checked:", ", ".join(f"{v} {k}" for k, v in counts.items()))
if failures:
    print(f"\n{len(failures)} problem(s):")
    for f, m in failures:
        print(f"  {f}: {m}")
    sys.exit(1)
print("All source files compile.")
