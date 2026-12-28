# Other browsers, and a real iPhone

An iPhone uses Safari's engine, WebKit, in every browser. The game was built in Chrome, so this page
says how to try it in WebKit and Firefox, and what only a phone in the hand can tell.

## `./mc engines`

It builds the game and opens the self-test page in Firefox and in WebKit: starting, coming back after
a crash, coming back after the graphics were lost, and playing eight games with the second file linked
in. The `sum` of each game must be the one Chrome writes. It takes a few seconds after the build. It is
not part of `./mc check`, because the two are 700 MB; run it after changing `web/loader.js`, `wire/`
or a shader. A machine without them says so and fails.

**This is not Safari on an iPhone.** It is the same engine, built for Linux and drawing without a
graphics chip. It finds what the engine refuses or does differently, and says nothing about speed.

Warchief has both. For another Linux machine, in the folder `~/.local/share/mighty-creation/engines`
(or `MC_ENGINES`), nothing of it installed on the system:

1. In an empty folder: `npm install playwright`, then `PLAYWRIGHT_BROWSERS_PATH=$PWD/browsers npx playwright install firefox webkit`.
2. Copy `browsers/firefox-*` to `engines/parts/firefox` and `browsers/webkit-*` to `engines/parts/webkit`.
3. Playwright builds WebKit for Ubuntu. Elsewhere it lacks libraries: take `libicudata`, `libicui18n`,
   `libicuuc` (`.so.74`, package `libicu74`) and `libxml2.so.2` (package `libxml2`) out of Ubuntu
   24.04's packages into `engines/parts/webkit/minibrowser-wpe/sys/lib`. For sound it needs
   `libgstautodetect.so` from GStreamer's good plugins, in `engines/parts/sound`.
4. Firefox gives no WebGL 2 without a screen, so it gets one nobody sees: the program `Xvfb`,
   on a free number from 120 on. Never let `Xvfb` choose the number itself: it takes `:0` from the desktop.
5. Put these two programs beside `parts`, and make them executable.

`engines/firefox`:

```sh
#!/bin/bash
# firefox <profile folder> <address>: opens one page in Firefox on a screen nobody sees.
here=$(dirname "$(readlink -f "$0")"); mkdir -p "$1"
echo 'user_pref("webgl.force-enabled", true); user_pref("media.volume_scale", "0.0"); user_pref("media.autoplay.default", 0); user_pref("browser.shell.checkDefaultBrowser", false); user_pref("datareporting.policy.dataSubmissionEnabled", false); user_pref("app.update.enabled", false); user_pref("browser.aboutwelcome.enabled", false);' > "$1/user.js"
exec 3<&0
# A screen number of our own from 120 on, never chosen by Xvfb: `-displayfd` takes :0 away from the desktop.
# When a run is cut off, its lock and socket stay behind; `screens/` says which are ours, and the next run clears them.
mkdir -p "$here/screens"
for n in $(seq 120 199); do
  old=$(cat "$here/screens/$n" 2>/dev/null)
  if [ -n "$old" ] && [ "$(tr -d ' ' < /tmp/.X$n-lock 2>/dev/null)" = "$old" ] && ! kill -0 "$old" 2>/dev/null; then
    rm -f /tmp/.X$n-lock /tmp/.X11-unix/X$n
  fi
  [ -e /tmp/.X$n-lock ] || [ -e /tmp/.X11-unix/X$n ] && continue
  Xvfb :$n -nolisten tcp -screen 0 500x1000x24 >/dev/null 2>&1 3<&- & screen=$!
  for _ in $(seq 100); do [ -S /tmp/.X11-unix/X$n ] && break; kill -0 $screen 2>/dev/null || break; sleep 0.1; done
  [ "$(tr -d ' ' < /tmp/.X$n-lock 2>/dev/null)" = "$screen" ] && { echo $screen > "$here/screens/$n"; break; }
  kill $screen 2>/dev/null; screen=
done
[ -n "$screen" ] || { echo "no free screen from 120 to 199" >&2; exit 1; }
DISPLAY=:$n "$here/parts/firefox/firefox/firefox" --no-remote --profile "$1" "$2" 3<&- & browser=$!
# Whoever started this holds our input open. When they let go, or are gone, everything stops.
(cat <&3 >/dev/null; kill $browser $screen 2>/dev/null) &
trap 'kill $browser $screen 2>/dev/null' EXIT TERM INT
wait $browser
```

`engines/webkit`:

```sh
#!/bin/bash
# webkit <profile folder> <address>: opens one page in WebKit, Safari's engine, without a window.
here=$(dirname "$(readlink -f "$0")"); mkdir -p "$1"
export GST_PLUGIN_PATH=$here/parts/sound GST_REGISTRY=$1/sounds.reg WEBKIT_FORCE_COMPLEX_TEXT=1
# Never heard: no real way out for the sound, which runs all the same.
export GST_PLUGIN_FEATURE_RANK=pulsesink:NONE,pipewiresink:NONE,alsasink:NONE,jackaudiosink:NONE,osssink:NONE,oss4sink:NONE,openalsink:NONE
exec "$here/parts/webkit/minibrowser-wpe/MiniBrowser" --headless --user-data-dir="$1" "$2"
```

## What the game does for an iPhone

| What happens | What the game does |
| --- | --- |
| The address bar slides away or comes back | The loader measures the page itself, not the window, and says so with `IN_SIZE`; the camera keeps the island in the picture |
| The phone is turned | The same, and the camera shows what it would have shown if opened that way |
| A notch, round corners, the home bar | `IN_EDGES` tells how much they cover; `View.edges` keeps stones, letters, the Charm and held things out of it |
| Two quick taps, a long press | No zooming, no selecting of text, no grey flash |
| A finger slides in from the edge | The loader takes the touch, so that Safari does not go back a page |
| Sound | Starts when the first finger leaves the glass. The silent switch does not silence it, as decided in the plan |
| The tab is put away and its graphics are taken | They are sent again. If the phone never gives them back, the page opens again by itself after three seconds, with the save |
| No storage (private mode, blocked) | The game plays, and says that it cannot keep the island |

## What only a real iPhone can tell

Five minutes with a phone, in Safari. Each line says what should happen.

1. **Open the page.** The opening runs smoothly and the first touch brings sound.
2. **Flip the silent switch.** Sound goes on. If music from another app was playing, it stops.
3. **Scroll bar and address bar.** Tap the page so the bar shrinks and grows: the family stones stay whole and reachable above it.
4. **Turn the phone both ways.** Nothing hides under the notch or the home bar, and the island fills the picture.
5. **Tap a token twice quickly; press one long.** The page never zooms and nothing gets selected.
6. **Drag a token in from the very left edge.** Safari stays on the page.
7. **Lock the phone for a minute, then open it.** Picture and sound come back. The same after a call.
8. **Open ten heavy tabs, then come back.** The island is as it was.
9. **Play for ten minutes.** It stays smooth and the phone does not get hot.
10. **Share → Add to Home Screen, and open it from there.** The counter stands clear of the clock. This copy has a save of its own: bring the island over with its link.
