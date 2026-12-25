<p align="center">
  <a href="https://mighty-creation.vercel.app"><img src="web/og.jpg" width="100%" alt="The words Mighty Creation in big stone letters, standing over a toy town with small houses, trees, a volcano and people on the paths"></a>
</p>

# Mighty Creation

Smash two things together and grow a living toy island.

### [Play it in your browser](https://mighty-creation.vercel.app)

On a phone or a computer. Free, no account, nothing to install. Open source, and written in [Blood](https://github.com/anomalyco/blood).

<p align="center">
  <img src="docs/pictures/start.jpg" width="49%" alt="The start: a bare dark rock in a violet sea before sunrise, with Water, Earth, Air and Fire on a ring of stones below it">
  <img src="docs/pictures/smash.jpg" width="49%" alt="A smash: a volcano and a house meet in a bright flash above a small green island">
  <img src="docs/pictures/town.jpg" width="49%" alt="Later: a busy town with a railway, a beach, half-timbered houses and a home for 300 people">
  <img src="docs/pictures/walk.jpg" width="49%" alt="A walk through the town: a small person seen from behind in a street with tall houses, a tree and a parked car">
</p>

## How it plays

You begin with Water, Earth, Air and Fire on a bare rock before sunrise. Take two things and smash them
together. If they make something new, it drops onto the island and changes it for good: rain falls, trees
grow, people come ashore. Soon the people need food, warmth and more, and that gives you a reason for the
next idea. When the island is full, a new era begins, with new land, new homes and new wishes.

- 255 things to have: the 4 you start with and 251 to discover, from 452 pairs that work
- 40 odd little toys for pairs that make no sense
- Ten eras, and in the end up to 1,600 people who live, work and celebrate on the island
- Walk through your own town, sit on a bench, take a ride
- A plain list instead of the 3D picture, for playing with a keyboard or a screen reader
- Your island is kept in your browser, and one link holds all your finds

A warning before you read on: the files in `content/` and `docs/` give away every pair.

## Written in Blood

[Blood](https://github.com/anomalyco/blood) is a young open source language. The rules of the game, the 3D engine, the
physics, every model, every sound, the music and the build tools are written in it. There are no recordings,
no image textures and no game engine from elsewhere. The only library is Blood's own, with a package for the
geometry. The game compiles to WebAssembly.

What is not Blood:

- `web/loader.js`, under 24 KB of JavaScript. A browser starts WebAssembly only from JavaScript, and
  WebAssembly cannot reach the graphics, the sound, the touch screen or the storage by itself. The loader tells
  the game what happened and carries out the list of orders that the game answers with. It knows nothing about
  the game, and a check makes sure of that.
- One HTML page and two style sheets
- The shaders, written in GLSL, the language of the graphics chip. Their text stands inside the Blood files.
- The shell script `mc`, the logo and the icons, and the settings for GitHub and Vercel

## Run it

You need Linux on x86-64, Git, `curl`, and Clang 19 or newer with the linker LLD of the same version.

- Ubuntu 26.04: `sudo apt install clang-22 lld-22`
- Arch Linux: `sudo pacman -S clang`. If the linker is missing, `mc` downloads it.

The script `mc` also downloads the right version of Blood, about 125 MB, and checks it.

```sh
git clone https://github.com/TheOrcDev/mighty-creation.git
cd mighty-creation
./mc serve          # build it, then open http://localhost:8080
./mc serve --lan    # the same, and also for a phone in the same network
```

## Test and build it

```sh
./mc test           # all tests, without a browser
./mc test game      # only the tests of one folder
./mc web            # build the game into dist/
./mc sizes          # build it and show how large it is
./mc selftest       # play it in a real Chrome or Chromium
./mc check          # everything that must pass before a push
./mc engines        # try it in Firefox and in Safari's engine, see docs/ENGINES.md
./mc blood guide language    # a page of the language's own handbook
```

`./mc check` runs all tests twice, plain and optimised, looks at the code style, builds the game twice to see
that both are the same byte for byte, measures the sizes and plays the game in Chrome. That takes several
minutes, even on a strong computer.

## Where things are

| Folder | What is in it |
| --- | --- |
| `content/` | Tables: things, pairs, needs, eras, land |
| `game/` | The rules. Whole numbers only, no clock |
| `world/` | The island: land, homes, people, animals, traffic, weather |
| `forms/`, `extra/` | The models, built from simple parts. `extra/` holds what is loaded later |
| `draw/` | Camera, light, shadows, particles, shaders |
| `hand/` | Fingers, held things, physics, the smash, the ring of things at the bottom |
| `asks/`, `wishes/` | What the island asks for, and the Hint button |
| `turning/` | How a new era begins |
| `missions/` | The Festival: what people wish for, and its big evening |
| `kitchen/` | The kitchen: what stands on the counter, throwing it into pan, pot or oven or onto the board, and what becomes of it |
| `sound/`, `page/` | Sounds and music. Names, settings and the plain list |
| `stage/`, `wire/` | Words the folders share, and the contract with the loader |
| `app/` | Joins all of it, and tests the whole game |
| `tools/` | Build, checks and the small web server |
| `faults/` | Known faults of the compiler, kept as tests |
| `web/`, `art/` | The page, its styles, the loader and the icons. The logo |
| `docs/` | [The plan](docs/PLAN.md), [the later finds](docs/MORE.md), [other browsers](docs/ENGINES.md) |

Before your first change read [AGENTS.md](AGENTS.md): how work is done here, and what surprises people about
Blood.

## Limits

Tests and checks fail when one of these is broken.

| | Phone | Computer |
| --- | --- | --- |
| Draw calls in one picture | 120 | 200 |
| Triangles in one picture, shadows included | 350,000 | 900,000 |
| First download, compressed | 512,000 bytes | the same |
| The whole game, compressed | 870,000 bytes | the same |

On 25 December 2026 our check counted 481,642 bytes for the first download and 862,972 for the whole game. It
packs the files itself; a web server may pack them a little better or worse. What a new player does not need at
once comes in two more files after the start. The Festival's own file, at most 35,000 bytes, is not in that sum: only
islands that have found the Festival load it. Nor is the kitchen's, at most 100,000 bytes: it comes when somebody goes
in, after the Festival's, because the files come in order.

## How it is published

Every push to `main` starts the checks on GitHub. Only when all of them pass is the finished game put on the
branch `site`, as one commit named after the commit it was built from. Vercel serves that branch as it is and
builds nothing; `main` itself is never served. A build can also be published by hand, after the same checks.

## Licence

[MIT](LICENSE). It covers everything here: code, models, sounds and logo.
Parts of Blood's library are compiled into the game. They keep their own licences: see
[web/third-party-notices.txt](web/third-party-notices.txt), which is also published with the game.
