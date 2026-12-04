#!/usr/bin/env bash
# gen-index.sh - regenerate llms.txt and skills.json at repo root
# from the catalog skill folders actually present.
set -u

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

python3 - "$REPO_ROOT" <<'PYEOF'
import json
import os
import re
import sys

root = sys.argv[1]
SKIP_DIRS = {".git", "scripts", "<Aside>"}

fm_name_re = re.compile(r"^name:\s*(?:\"([^\"]+)\"|'([^']+)'|(\S.*?))\s*$")
fm_desc_re = re.compile(r"^description:\s*(?:\"([^\"]+)\"|'([^']+)'|(\S.*?))\s*$")

def unq(m):
    for g in m.groups():
        if g is not None:
            return g.strip()
    return ""

def clean(text):
    # strip em dashes, en dashes, and quotation marks from generated prose
    text = text.replace("—", "-").replace("–", "-")
    text = text.replace(chr(34), "")
    text = re.sub(r"(?<![A-Za-z])\u0027|\u0027(?![A-Za-z])", "", text)
    return text

skills = []
for name in sorted(os.listdir(root)):
    path = os.path.join(root, name)
    if not os.path.isdir(path):
        continue
    if name in SKIP_DIRS or name.startswith(".git"):
        continue
    skill_md = os.path.join(path, "SKILL.md")
    if not os.path.isfile(skill_md):
        continue
    fm_name = name
    fm_desc = ""
    with open(skill_md, "r", encoding="utf-8", errors="replace") as f:
        head = [f.readline() for _ in range(40)]
    for line in head:
        line = line.rstrip("\n")
        m = fm_name_re.match(line)
        if m:
            fm_name = unq(m)
        m = fm_desc_re.match(line)
        if m:
            fm_desc = unq(m)
    install = "curl -fsSL https://raw.githubusercontent.com/anthonycho-ux/aside-skills/main/install.sh | sh -s -- " + name
    skills.append({
        "name": fm_name,
        "folder": name,
        "description": clean(fm_desc),
        "path": name + "/SKILL.md",
        "install": install,
    })

# ---------- skills.json ----------
skills_json = {
    "repo": "aside-skills",
    "count": len(skills),
    "skills": skills,
}
with open(os.path.join(root, "skills.json"), "w", encoding="utf-8") as f:
    json.dump(skills_json, f, indent=2, ensure_ascii=False)
    f.write("\n")

# ---------- llms.txt ----------
lines = []
lines.append("# aside-skills")
lines.append("")
lines.append("Catalog of reusable agent skills. Each skill lives in one folder")
lines.append("at the repo root with a SKILL.md entry point plus reference and")
lines.append("asset files.")
lines.append("")
lines.append("## Skills")
lines.append("")
for s in skills:
    desc = s["description"] or "No description."
    lines.append("- [%s](%s): %s" % (s["name"], s["path"], desc))
    lines.append("  Install: `%s`" % s["install"])
lines.append("")
with open(os.path.join(root, "llms.txt"), "w", encoding="utf-8") as f:
    f.write("\n".join(lines))

print("wrote llms.txt and skills.json with %d skills" % len(skills))
for s in skills:
    print("  - %s" % s["name"])
PYEOF
