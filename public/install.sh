#!/bin/sh
# Install Murmur in one line:
#
#   curl -fsSL https://usemurmur.live/install.sh | sh
#
# Mac (macOS 14+, Apple silicon): downloads Murmur.dmg from the latest release of
# https://github.com/shubhamsWEB/murmur-app, checks it against SHA256SUMS.txt from the same release, checks that the app
# in it is signed with Murmur's Developer ID and notarized by Apple, copies Murmur.app to /Applications (or
# ~/Applications when /Applications isn't writable) and opens it. A Murmur that is running is quit first and opened again
# after.
# Windows: prints the PowerShell one-liner (install.ps1 does the same checks there).
#
# A checksum that is missing or doesn't match, or an app that isn't signed and notarized, stops the script before
# anything is installed. It never uses sudo, and it changes nothing outside the app it installs.
#
# Optional settings (environment):
#   MURMUR_INSTALL_DIR   where Murmur.app goes
#   MURMUR_NO_OPEN=1     don't open Murmur when done
#   MURMUR_RELEASE_URL   fetch the release files from here instead (mirrors, tests)
#   MURMUR_OS, MURMUR_ARCH   override uname (tests)
#
# Adapted from Freefall's installer (docs/install.sh, MIT, Copyright (c) 2026 Freefall contributors;
# scripts/licenses/freefall-LICENSE.txt).
set -eu

REPO='shubhamsWEB/murmur-app'
BUNDLE_ID='com.copico.Murmur'
DMG_NAME=Murmur.dmg
SUMS_NAME=SHA256SUMS.txt
PS1_URL='https://usemurmur.live/install.ps1'

TMP=""
MNT=""
STAGE=""

say() { printf '%s\n' "$*"; }
fail() {
  printf 'error: %s\n' "$*" >&2
  exit 1
}

cleanup() {
  if [ -n "$MNT" ]; then
    hdiutil detach -quiet "$MNT" >/dev/null 2>&1 || hdiutil detach -force -quiet "$MNT" >/dev/null 2>&1 || true
  fi
  if [ -n "$STAGE" ]; then rm -rf "$STAGE"; fi
  if [ -n "$TMP" ]; then rm -rf "$TMP"; fi
}

release_base() {
  if [ -n "${MURMUR_RELEASE_URL:-}" ]; then
    BASE=${MURMUR_RELEASE_URL%/}
    return
  fi
  BASE="https://github.com/$REPO/releases/latest/download"
}

# fetch <url> <file>: HTTPS only (file:// for a local mirror), redirects HTTPS only.
fetch() {
  curl -fsSL --proto '=https,file' --proto-redir '=https' --retry 2 -o "$2" "$1" \
    || fail "couldn't download $1. Check your internet connection and try again."
}

sha256_of() {
  if command -v shasum >/dev/null 2>&1; then
    shasum -a 256 "$1" | awk '{print $1}'
  elif command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$1" | awk '{print $1}'
  else
    echo "none"
  fi
}

# verify <file> <name>: the file's SHA-256 must equal the line for <name> in SHA256SUMS.txt.
verify() {
  expected=$(awk -v n="$2" '{ f = $2; sub(/^\*/, "", f); if (f == n) { print tolower($1); exit } }' "$TMP/$SUMS_NAME")
  [ -n "$expected" ] || fail "$2 isn't listed in $SUMS_NAME; nothing was installed"
  case "$expected" in
    *[!0-9a-f]*) fail "$SUMS_NAME has a malformed line for $2; nothing was installed" ;;
  esac
  [ "${#expected}" -eq 64 ] || fail "$SUMS_NAME has a malformed line for $2; nothing was installed"
  actual=$(sha256_of "$1")
  [ "$actual" != "none" ] || fail "need shasum or sha256sum to check the download; nothing was installed"
  [ "$actual" = "$expected" ] || fail "checksum mismatch for $2 (expected $expected, got $actual); nothing was installed"
  say "Checksum OK ($2)"
}

download_checked() {
  TMP=$(mktemp -d "${TMPDIR:-/tmp}/murmur-install.XXXXXX")
  say "Downloading $1"
  fetch "$BASE/$SUMS_NAME" "$TMP/$SUMS_NAME"
  fetch "$BASE/$1" "$TMP/$1"
  verify "$TMP/$1" "$1"
}

# The app must be signed (Murmur's Developer ID, hardened runtime) and accepted by Gatekeeper (notarized).
check_signature() {
  codesign --verify --deep --strict "$1" >/dev/null 2>&1 || fail "Murmur.app in $DMG_NAME isn't validly signed; nothing was installed"
  id=$(defaults read "$1/Contents/Info" CFBundleIdentifier 2>/dev/null || echo "")
  [ "$id" = "$BUNDLE_ID" ] || fail "the app in $DMG_NAME isn't Murmur ($id); nothing was installed"
  spctl --assess --type execute "$1" >/dev/null 2>&1 || fail "macOS doesn't accept Murmur.app (not notarized); nothing was installed"
  say "Signature OK (Developer ID, notarized)"
}

install_macos() {
  ver=$(sw_vers -productVersion 2>/dev/null || echo 0)
  major=${ver%%.*}
  [ "$major" -ge 14 ] 2>/dev/null || fail "Murmur needs macOS 14 or newer (this Mac has $ver)."
  # Apple silicon even from a Terminal running under Rosetta (where uname says x86_64).
  arch=${MURMUR_ARCH:-}
  if [ -z "$arch" ]; then
    if [ "$(sysctl -n hw.optional.arm64 2>/dev/null || echo 0)" = 1 ]; then arch=arm64; else arch=$(uname -m); fi
  fi
  [ "$arch" = arm64 ] || fail "Murmur needs a Mac with Apple silicon (this Mac is $arch)."
  command -v hdiutil >/dev/null 2>&1 || fail "hdiutil not found"

  if [ -n "${MURMUR_INSTALL_DIR:-}" ]; then
    DEST=$MURMUR_INSTALL_DIR
  elif [ -w /Applications ]; then
    DEST=/Applications
  else
    DEST="$HOME/Applications"
    say "/Applications isn't writable for this user, installing to $DEST"
  fi

  download_checked "$DMG_NAME"

  MNT="$TMP/mnt"
  mkdir "$MNT"
  hdiutil attach -nobrowse -readonly -noautoopen -quiet -mountpoint "$MNT" "$TMP/$DMG_NAME" \
    || fail "couldn't open $DMG_NAME"
  [ -d "$MNT/Murmur.app" ] || fail "Murmur.app isn't in $DMG_NAME"
  check_signature "$MNT/Murmur.app"

  mkdir -p "$DEST" || fail "can't create $DEST"
  [ -w "$DEST" ] || fail "can't write to $DEST"
  STAGE="$DEST/.Murmur.app.installing"
  rm -rf "$STAGE"
  ditto "$MNT/Murmur.app" "$STAGE" || fail "couldn't copy Murmur.app to $DEST"
  hdiutil detach -quiet "$MNT" >/dev/null 2>&1 || hdiutil detach -force -quiet "$MNT" >/dev/null 2>&1 || true
  MNT=""

  # A Murmur that's running is asked to quit (as its menu does), so the new one opens cleanly. Not when installing
  # somewhere of your own (MURMUR_INSTALL_DIR): that one may not be the Murmur you use.
  was_running=0
  if [ -z "${MURMUR_INSTALL_DIR:-}" ] && { pgrep -x MurmurApp >/dev/null 2>&1 || pgrep -x Murmur >/dev/null 2>&1; }; then
    was_running=1
    osascript -e "tell application id \"$BUNDLE_ID\" to quit" >/dev/null 2>&1 || true
    i=0
    while { pgrep -x MurmurApp >/dev/null 2>&1 || pgrep -x Murmur >/dev/null 2>&1; } && [ "$i" -lt 20 ]; do
      sleep 0.5
      i=$((i + 1))
    done
  fi

  if [ -e "$DEST/Murmur.app" ]; then
    rm -rf "$DEST/Murmur.app" || fail "couldn't replace $DEST/Murmur.app"
  fi
  mv "$STAGE" "$DEST/Murmur.app" || fail "couldn't move Murmur.app into $DEST"
  STAGE=""
  say "Installed $DEST/Murmur.app"

  if [ "${MURMUR_NO_OPEN:-0}" != 1 ] || [ "$was_running" = 1 ]; then
    open "$DEST/Murmur.app" || say "Open it from $DEST."
  fi
}

main() {
  trap cleanup EXIT
  trap 'exit 130' INT TERM
  command -v curl >/dev/null 2>&1 || fail "curl not found"
  release_base
  os=${MURMUR_OS:-$(uname -s)}
  case "$os" in
    Darwin | darwin) install_macos ;;
    MINGW* | MSYS* | CYGWIN* | Windows* | windows)
      say "On Windows, run this in PowerShell (it checks the download the same way):"
      say "  irm $PS1_URL | iex"
      ;;
    Linux | linux) fail "there's no Murmur for Linux to download yet. Murmur is for Macs with Apple silicon and Windows." ;;
    *) fail "there's no Murmur for $os. Murmur is for Macs with Apple silicon and Windows." ;;
  esac
}

# Everything runs from here, so a download cut short by the network runs nothing.
main "$@"
