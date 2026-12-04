#!/bin/sh
# install.sh - install a skill from the aside-skills repo into the user skills tree.
#
# Usage:
#   ./install.sh <skill-name> [--force] [--dest DIR]
#   curl -fsSL https://raw.githubusercontent.com/anthonycho-ux/aside-skills/main/install.sh | sh -s -- <skill-name>
#
# When run inside a repo checkout the local copy of the skill is used.
# When piped through curl there is no checkout, so the repo tarball is
# downloaded and extracted into a temp directory as a fallback.

set -eu

REPO_TARBALL="https://codeload.github.com/anthonycho-ux/aside-skills/tar.gz/refs/heads/main"
DEFAULT_DEST="$HOME/.aside/u/0/skills/user"

err() {
  printf '%s\n' "error: $*" >&2
  exit 1
}

usage() {
  printf '%s\n' "usage: install.sh <skill-name> [--force] [--dest DIR]" >&2
  exit 2
}

SKILL=""
FORCE=0
DEST_ROOT="$DEFAULT_DEST"

while [ $# -gt 0 ]; do
  case "$1" in
    --force)
      FORCE=1
      shift
      ;;
    --dest)
      [ $# -ge 2 ] || usage
      DEST_ROOT="$2"
      shift 2
      ;;
    --dest=*)
      DEST_ROOT="${1#--dest=}"
      shift
      ;;
    -*)
      printf '%s\n' "error: unknown option: $1" >&2
      usage
      ;;
    *)
      [ -z "$SKILL" ] || err "only one skill name may be given"
      SKILL="$1"
      shift
      ;;
  esac
done

[ -n "$SKILL" ] || usage

# Reject path traversal and anything that is not a plain folder name.
case "$SKILL" in
  *[!A-Za-z0-9._-]*)
    err "invalid skill name: $SKILL (allowed characters: letters, digits, dot, dash, underscore)"
    ;;
  .|..|.*..*)
    err "invalid skill name: $SKILL (path traversal is not allowed)"
    ;;
esac

# Locate the source tree. Prefer a repo checkout next to this script when it
# exists. Otherwise fall back to downloading the tarball.
SCRIPT_DIR=""
if [ -n "${BASH_SOURCE:-}" ]; then
  SCRIPT_DIR=$(CDPATH='' cd -- "$(dirname -- "$BASH_SOURCE")" 2>/dev/null && pwd) || SCRIPT_DIR=""
elif [ -n "$0" ] && [ "$0" != "sh" ] && [ "$0" != "bash" ] && [ -e "$0" ]; then
  SCRIPT_DIR=$(CDPATH='' cd -- "$(dirname -- "$0")" 2>/dev/null && pwd) || SCRIPT_DIR=""
fi

TMPDIR_WORK=""
cleanup() {
  if [ -n "$TMPDIR_WORK" ] && [ -d "$TMPDIR_WORK" ]; then
    rm -rf "$TMPDIR_WORK"
  fi
}
trap cleanup EXIT INT TERM

SRC_BASE=""
if [ -n "$SCRIPT_DIR" ] && [ -d "$SCRIPT_DIR/$SKILL" ]; then
  SRC_BASE="$SCRIPT_DIR"
  printf '%s\n' "using local repo copy: $SRC_BASE/$SKILL"
else
  command -v curl >/dev/null 2>&1 || err "curl is required for remote install but was not found"
  TMPDIR_WORK=$(mktemp -d "${TMPDIR:-/tmp}/aside-skills.XXXXXX") || err "could not create temp directory"
  printf '%s\n' "local skill not found; downloading repo tarball..."
  curl -fsSL "$REPO_TARBALL" -o "$TMPDIR_WORK/repo.tar.gz" || err "failed to download $REPO_TARBALL"
  tar -xzf "$TMPDIR_WORK/repo.tar.gz" -C "$TMPDIR_WORK" || err "failed to extract repo tarball"
  # The tarball extracts into a single top level folder like aside-skills-main.
  SRC_BASE=$(find "$TMPDIR_WORK" -mindepth 1 -maxdepth 1 -type d -name 'aside-skills-*' | head -n 1)
  [ -n "$SRC_BASE" ] || err "could not locate extracted repo tree in temp directory"
fi

SRC="$SRC_BASE/$SKILL"

# Validate the skill: folder must exist and contain SKILL.md.
[ -d "$SRC" ] || err "skill not found in repo: $SKILL"
[ -f "$SRC/SKILL.md" ] || err "invalid skill: $SKILL has no SKILL.md"

DEST="$DEST_ROOT/$SKILL"

if [ -e "$DEST" ]; then
  if [ "$FORCE" -eq 1 ]; then
    rm -rf "$DEST" || err "could not remove existing destination: $DEST"
    printf '%s\n' "replacing existing skill at $DEST"
  else
    err "destination already exists: $DEST (use --force to overwrite)"
  fi
fi

mkdir -p "$DEST_ROOT" || err "could not create destination root: $DEST_ROOT"
cp -R "$SRC" "$DEST" || err "copy failed: $SRC -> $DEST"

printf '%s\n' "installed $SKILL -> $DEST"
