#!/usr/bin/env bash
# check.sh - validate aside-skills repo structure and scan for secrets.
# Exits zero only if all validation passes.
set -u

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

python3 - "$REPO_ROOT" <<'PYEOF'
import os
import re
import sys

root = sys.argv[1]
violations = []  # list of (file, line, detail)

SKIP_DIRS = {".git", "scripts", "<Aside>"}

# ---------- structural validation ----------
entries = sorted(os.listdir(root))
skill_dirs = []
for name in entries:
    path = os.path.join(root, name)
    if not os.path.isdir(path):
        continue
    if name in SKIP_DIRS or name.startswith(".git"):
        continue
    skill_dirs.append(name)

fm_name_re = re.compile(r"^name:\s*(?:\"([^\"]+)\"|'([^']+)'|(\S.*?))\s*$")
fm_desc_re = re.compile(r"^description:\s*(?:\"([^\"]+)\"|'([^']+)'|(\S.*?))\s*$")

def unq(m):
    for g in m.groups():
        if g is not None:
            return g.strip()
    return ""

for d in skill_dirs:
    dpath = os.path.join(root, d)
    skill_md = os.path.join(dpath, "SKILL.md")
    rel = os.path.relpath(skill_md, root)
    if not os.path.isfile(skill_md):
        violations.append((os.path.relpath(dpath, root), 0,
                           "missing SKILL.md"))
        continue
    try:
        with open(skill_md, "r", encoding="utf-8", errors="replace") as f:
            head = [f.readline() for _ in range(40)]
    except OSError as e:
        violations.append((rel, 0, "unreadable SKILL.md: %s" % e))
        continue
    found_name = None
    found_desc = None
    for i, line in enumerate(head, 1):
        line = line.rstrip("\n")
        if found_name is None:
            m = fm_name_re.match(line)
            if m:
                found_name = unq(m)
        if found_desc is None:
            m = fm_desc_re.match(line)
            if m:
                found_desc = unq(m)
    if not found_name:
        violations.append((rel, 0,
                           "SKILL.md missing frontmatter 'name' in first 40 lines"))
    elif found_name != d:
        violations.append((rel, 0,
                           "folder/name mismatch: folder '%s' vs name '%s'" % (d, found_name)))
    if not found_desc:
        violations.append((rel, 0,
                           "SKILL.md missing frontmatter 'description' in first 40 lines"))

# ---------- node_modules / agent state dirs inside catalog skills ----------
for d in skill_dirs:
    dpath = os.path.join(root, d)
    for dirpath, dirnames, _files in os.walk(dpath):
        for bad in ("node_modules", ".letta", ".gjc"):
            if bad in dirnames:
                rel = os.path.relpath(os.path.join(dirpath, bad), root)
                violations.append((rel, 0,
                                   "forbidden directory '%s' inside catalog skill" % bad))
                dirnames.remove(bad)

# ---------- secret scan over all files outside .git ----------
secret_re = re.compile(
    r"(?i)(api[_ -]?key|token|bearer|password|secret)"
    r"(?:\s*[:=]\s*|\s+)"
    r"([\"']?)"
    r"((?!REDACTED\b)[A-Za-z0-9_\-+/=.]{16,})"
    r"\2"
)

def is_binary(path):
    try:
        with open(path, "rb") as f:
            chunk = f.read(8192)
        return b"\x00" in chunk
    except OSError:
        return True

for dirpath, dirnames, filenames in os.walk(root):
    dirnames[:] = [x for x in dirnames if x != ".git"]
    for fn in filenames:
        path = os.path.join(dirpath, fn)
        rel = os.path.relpath(path, root)
        if is_binary(path):
            continue
        try:
            with open(path, "r", encoding="utf-8", errors="replace") as f:
                for i, line in enumerate(f, 1):
                    for m in secret_re.finditer(line):
                        val = m.group(3)
                        if val.upper() == "REDACTED":
                            continue
                        violations.append((rel, i,
                                           "likely secret (%s literal; value suppressed)"
                                           % m.group(1).lower()))
        except OSError:
            pass

# ---------- report ----------
for f, line, detail in violations:
    print("VIOLATION %s:%d %s" % (f, line, detail))

if violations:
    print("FAIL %d violation(s)" % len(violations))
    sys.exit(1)
print("PASS zero violations")
sys.exit(0)
PYEOF
