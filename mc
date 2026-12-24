#!/bin/bash
# The one shell script here: it fetches the pinned compiler, then hands over to Blood.
#   ./mc setup    download and verify the tools (runs by itself when needed)
#   ./mc test     tests, natively                 ./mc check   everything CI checks
#   ./mc web      build dist/                     ./mc serve   build and serve it on this machine
#   ./mc selftest try it in a real Chrome         ./mc publish put dist/ on the branch `site` (CI does this)
#   ./mc engines  try it in Firefox and in WebKit, Safari's engine, where docs/ENGINES.md put them
#   ./mc blood …  the pinned compiler with the right settings
set -euo pipefail
ROOT=$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)
# shellcheck source=tools/versions.env
source "$ROOT/tools/versions.env"
KEEP=${MC_TOOLS:-$HOME/.local/share/mighty-creation/toolchain}
BLOOD_DIR=$KEEP/blood-$BLOOD_VERSION
LLD_DIR=$KEEP/lld-$LLD_VERSION

fetch() { # url sha256 file
  echo "fetching $(basename "$1")" >&2
  curl -fsSL --retry 3 -o "$3" "$1"
  echo "$2  $3" | sha256sum -c --quiet || { echo "checksum mismatch: $1" >&2; exit 1; }
}

setup() {
  mkdir -p "$KEEP"
  local tmp; tmp=$(mktemp -d "$KEEP/new.XXXXXX")
  if [ ! -x "$BLOOD_DIR/blood" ]; then
    fetch "$BLOOD_URL" "$BLOOD_SHA256" "$tmp/blood.tgz"
    mkdir "$tmp/blood"; tar -xzf "$tmp/blood.tgz" -C "$tmp/blood"
    mv -T "$tmp/blood" "$BLOOD_DIR" 2>/dev/null || [ -x "$BLOOD_DIR/blood" ]
  fi
  if ! find_lld && [ ! -x "$LLD_DIR/bin/lld" ]; then
    ldconfig -p | grep -q "libLLVM.so.${LLD_VERSION%.*}" || { echo "install the linker: sudo apt install lld-$CLANG_V" >&2; exit 1; }
    fetch "$LLD_URL" "$LLD_SHA256" "$tmp/lld.tzst"
    mkdir "$tmp/lld"; tar --zstd -xf "$tmp/lld.tzst" -C "$tmp/lld"
    mv -T "$tmp/lld/usr" "$LLD_DIR" 2>/dev/null || [ -x "$LLD_DIR/bin/lld" ]
  fi
  rm -rf "$tmp"
}

find_clang() { # newest Clang, or the one CI names in BLOOD_CC
  local c
  for c in ${BLOOD_CC:-} clang clang-24 clang-23 clang-22 clang-21 clang-20 clang-19; do
    command -v "$c" >/dev/null || continue
    CLANG_V=$("$c" -dumpversion | cut -d. -f1)
    [ "$CLANG_V" -ge "$CLANG_MIN" ] && { CLANG=$(command -v "$c"); return 0; }
  done
  echo "Blood needs Clang $CLANG_MIN or newer (apt install clang-22 lld-22)" >&2; exit 1
}

find_lld() { # a system linker of the same version as Clang
  local suffix
  for suffix in "-$CLANG_V" ""; do
    if command -v "wasm-ld$suffix" >/dev/null && command -v "ld.lld$suffix" >/dev/null; then
      WASM_LD=$(command -v "wasm-ld$suffix"); ELF_LD=$(command -v "ld.lld$suffix"); return 0
    fi
  done
  return 1
}

env_ready() {
  find_clang
  if [ ! -x "$BLOOD_DIR/blood" ] || { ! find_lld && [ ! -x "$LLD_DIR/bin/lld" ]; }; then setup; fi
  # Blood 0.0.19 cannot link native tests with GNU ld, so `ld.lld` goes on PATH under its plain name.
  # The game's file goes through a `wasm-ld` of our own:
  # It keeps the names of its functions, against Blood's `--strip-all`: `tools/split.blood` finds by them what
  # moves to the second file, and by the linker's notes (`--emit-relocs`) which tables go along. Then it
  # takes both out, and the padding the linker leaves with them.
  # A small function is copied into its callers only where that makes the file smaller. What runs for
  # every corner of a model says `@inline(always)` in Blood, as `forms.turned` does.
  # Loops keep one counter instead of one for every list they walk, and equal ends of branches are
  # written once. Both also run a little faster in Chrome.
  local bin=$KEEP/bin-$BLOOD_VERSION-$CLANG_V-short-5
  if [ ! -x "$bin/wasm-ld" ]; then
    local keep='for x do shift; [ "$x" = --strip-all ] || set -- "$@" "$x"; done'
    local new; new=$(mktemp -d "$KEEP/bin.XXXXXX")
    if find_lld; then
      printf '#!/bin/sh\n%s\nexec "%s" "$@" --strip-debug --emit-relocs --mllvm=-inline-threshold=0 --mllvm=-disable-lsr --mllvm=-tail-merge-size=1\n' "$keep" "$WASM_LD" > "$new/wasm-ld"
      ln -s "$ELF_LD" "$new/ld.lld"; chmod +x "$new/wasm-ld"
    else
      for x in "wasm-ld --strip-debug --emit-relocs --mllvm=-inline-threshold=0 --mllvm=-disable-lsr --mllvm=-tail-merge-size=1" ld.lld; do
        printf '#!/bin/sh\n%s\nLD_LIBRARY_PATH="%s/lib" exec "%s/bin/%s" "$@"%s\n' "$keep" "$LLD_DIR" "$LLD_DIR" "${x%% *}" "${x#"${x%% *}"}" > "$new/${x%% *}"
        chmod +x "$new/${x%% *}"
      done
    fi
    chmod 755 "$new"; mv -T "$new" "$bin" 2>/dev/null || rm -rf "$new"
  fi
  export PATH="$bin:$BLOOD_DIR:$PATH" BLOOD_CC="$CLANG" BLOOD_WASM_LD="$bin/wasm-ld" BLOOD_TOOLCHAIN="$BLOOD_VERSION"
  # A new machine, or a changed package.lock, needs Blood's own packages fetched once.
  local lock; lock=$KEEP/packages-$(sha256sum < "$ROOT/package.lock" | cut -c1-16)
  if [ ! -e "$lock" ]; then blood pkg fetch >&2 && touch "$lock"; fi
}

cmd=${1:-help}; [ $# -gt 0 ] && shift
cd "$ROOT"
case $cmd in
  setup) find_clang; setup; env_ready; blood --version; echo "clang $CLANG_V, $(wasm-ld --version)" ;;
  blood) env_ready; exec blood "$@" ;;
  test) env_ready; exec blood test "$@" ;;
  publish) # dist/ becomes one new commit on the branch `site`; needs a finished `./mc check`
    # The repository is private, and Vercel only serves commits by someone in its team, so the
    # commit keeps the author of the source it was built from.
    export GIT_AUTHOR_NAME GIT_AUTHOR_EMAIL GIT_COMMITTER_NAME GIT_COMMITTER_EMAIL GIT_INDEX_FILE
    GIT_AUTHOR_NAME=$(git log -1 --format=%an); GIT_AUTHOR_EMAIL=$(git log -1 --format=%ae)
    GIT_COMMITTER_NAME=$GIT_AUTHOR_NAME; GIT_COMMITTER_EMAIL=$GIT_AUTHOR_EMAIL
    GIT_INDEX_FILE=$(mktemp -u)
    git --work-tree=dist add --force --all .
    tree=$(git write-tree); rm -f "$GIT_INDEX_FILE"
    parent=()
    if git fetch -q origin site 2>/dev/null; then
      [ "$(git rev-parse FETCH_HEAD^{tree})" = "$tree" ] && { echo "site already shows this"; exit 0; }
      parent=(-p "$(git rev-parse FETCH_HEAD)")
    fi
    commit=$(git commit-tree "$tree" "${parent[@]}" -m "Build of $(git rev-parse --short HEAD)")
    git push origin "$commit:refs/heads/site" ;;
  web|sizes|check|check-debug|check-release|check-web|serve|pack|selftest|engines) env_ready; exec blood run tools -- "$cmd" "$@" ;;
  *) sed -n '2,8p' "$0" | sed 's/^# \{0,1\}//' ;;
esac
