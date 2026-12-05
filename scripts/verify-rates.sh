#!/bin/sh
# Verify that every source link in the canadian-corporate-tax skill still
# resolves, and capture Last-Modified where the server reports it.
#
# Known limitation: URLs containing commas (some laws-lois regulation paths like
# C.R.C.,_c._945) extract as truncated prefixes and will report false 404s.
# Verify those by hand; the source link in the reference file is the truth.
#
# Usage:   ./verify-rates.sh [skill-dir]
# Exit 0:  all links resolve.  Exit 1:  at least one link failed.
#
# This checks reachability of the evidence chain, not the values themselves.
# Value comparison is done at use time by the skill method (verify-at-use,
# see canadian-corporate-tax/SKILL.md) and at publish time by a human pass.

set -u

SKILL_DIR="${1:-canadian-corporate-tax}"
SKILL_DIR="${SKILL_DIR%/}"
if [ ! -d "$SKILL_DIR" ]; then
  echo "skill dir not found: $SKILL_DIR" >&2
  exit 1
fi

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

find "$SKILL_DIR" -type f -name '*.md' -print0 |
  xargs -0 grep -hoE 'https://[^ )>,]+' 2>/dev/null |
  sed -e "s/[;.)]*$//"
  sort -u > "$TMP/urls.txt"

total=$(wc -l < "$TMP/urls.txt" | tr -d ' ')
if [ "$total" -eq 0 ]; then
  echo "no URLs found in $SKILL_DIR"
  exit 0
fi

check_one() {
  url="$1"
  hdr=$(curl -sL -o /dev/null -D - --max-time 10 "$url" 2>/dev/null | tr -d '\r')
  code=$(printf '%s\n' "$hdr" | grep -m1 -oE '^[0-9]{3}')
  lm=$(printf '%s\n' "$hdr" | grep -i '^last-modified:' | cut -d' ' -f2-)
  case "$code" in
    200|301|302)
      if [ -n "$lm" ]; then
        printf 'OK   %s %s (last-modified: %s)\n' "$code" "$url" "$lm"
      else
        printf 'OK   %s %s\n' "$code" "$url"
      fi
      ;;
    *) printf 'FAIL %s %s\n' "${code:-none}" "$url" ;;
  esac
}
export -f check_one

xargs -P 8 -I{} sh -c 'check_one "$@"' _ {} < "$TMP/urls.txt" > "$TMP/results.txt"

sort -o "$TMP/results.txt" "$TMP/results.txt"
fail=$(grep -c '^FAIL' "$TMP/results.txt" || true)
ok=$(grep -c '^OK' "$TMP/results.txt" || true)
cat "$TMP/results.txt"
echo "----"
echo "checked $((ok + fail)) of $total URLs, $ok ok, $fail failed"
[ "$fail" -eq 0 ] && exit 0 || exit 1
