# Working on Mighty Creation

The whole game is written in **Blood**. The plan is `docs/PLAN.md`: read section 8 (how the pieces fit) and section 9 (engine, tools, faults) before your first change, and the sections about your part.

```sh
./mc test          # tests, in under a second
./mc check         # everything must pass before a push to main
./mc engines       # the self-test in Firefox and in Safari's engine, on Warchief; after a change to the loader, wire/ or a shader
./mc serve         # build and open http://localhost:8080 (add --lan to try it on a phone)
./mc blood …       # the pinned compiler, for example ./mc blood map --sig 'math.*'
```

`./mc` downloads and verifies the pinned compiler and linker by itself. It needs Clang 19 or newer and nothing else. Never install or call another Blood.

## Rules that do not bend

1. **Blood only.** The exceptions are `web/loader.js`, `web/index.html`, `web/style.css`, the shader text inside Blood files, `./mc`, and the CI file. No other language, no packages from outside Blood's own repository without OrcDev's approval.
2. **The loader knows nothing about the game.** It stays under 24 KB. Only thread A changes it.
3. **Stay in your folder.** If you need something elsewhere, ask its owner.
4. **Small slices, straight to `main`.** See "The loop".
5. **Do not change recipes, needs or the design.** Those are decided in `docs/PLAN.md`.

| Folder | What | Owner |
| --- | --- | --- |
| `wire/`, `stage/`, `app/`, `tools/`, `web/`, `faults/`, `mc`, `.github/` | Contract with the loader, shared words, the joined game, checks, loader | A, Ground |
| `content/`, `game/` | Tables and pure rules | B, Rules |
| `forms/`, `draw/` | Parts kit, meshes, light, camera, picking | C, Engine |
| `hand/` | Gestures, held objects, physics, the clash (D); the Ring | D, Hand and Ring |
| `wishes/` | The Hint button, and the limit of help: a clue and one ingredient. Nothing that is not found yet is ever shown on the island (OrcDev, 2026-12-23) | What people do |
| `sound/`, `page/`, `web/page.css` | Sounds and score; labels, settings and plain list mode | E, Sound and page |
| `world/` | Land, homes and everything that grows on it (World, Engine); people acting, boats, the homes' small things in `need_*.blood` (Rules) |  World, Rules |
| `asks/` | What the island asks for: its patience, the Charm | A, Asks |
| `turning/` | The Keystone in the player's fingers, the clock and camera of a Turning (`stage/turning.blood` has the beats), the era's name, the lantern night. Joined in `app/turning.blood` | Turnings |

## How the game talks to the browser

Read `wire/ops.blood`; it is the whole contract. Every frame the loader calls `mc_frame` with what happened, and the game answers with one list of records: draw this, play that, show this text, save these bytes. The game never calls JavaScript.

## How the packages meet

They never call each other. Each keeps one value, `app` holds them all, and once a frame `app` calls them in this order. **These are the calls to build. Keep the names and the order of arguments;** ask thread A before changing one.

```blood
// D, hand: everything the fingers touch
pub fn hand.Hand.new(seed: u32) -> Hand
pub fn hand.Hand.set_ring(mut h: Hand, family: u8, items: [u8])            // family 0-9 as in content, 10 Recent, 11 Oddities; app answers each Happening.Family with this. Before the Ring exists they rest along the bottom of hand space
pub fn hand.Hand.touched(mut h: Hand, e: wire.Event, view: stage.View)     // pointers and wheel
pub fn hand.Hand.take(mut h: Hand, item: u8)                               // from a key or plain list mode
pub fn hand.Hand.rest(mut h: Hand, item: u8, place: math.Vec3)             // let an item hover at a spot in hand space (first light, tests)
pub fn hand.Hand.looked(h: Hand) -> stage.Look                             // how fingers on empty space moved the view this frame
pub fn hand.Hand.step(mut h: Hand, seconds: f32, view: stage.View, ground: stage.Ground, mut told: Vec<stage.Happening>)
pub fn hand.Hand.answer(mut h: Hand, made: Option<u8>, first: bool)        // right after a Clash: what the rules said
pub fn hand.Hand.things(h: Hand, view: stage.View, mut things: Vec<stage.Thing>)
pub fn hand.Hand.labels(h: Hand, view: stage.View, mut labels: Vec<stage.Label>)
pub fn hand.Hand.shake(h: Hand) -> f32                                     // camera shake now, in units

// C, draw: the picture
pub fn draw.Scene.new(flags: u32) -> Scene                                 // wire.FLAG_*
pub fn draw.Scene.look(mut s: Scene, seconds: f32, width: f32, height: f32, look: stage.Look, shake: f32) -> stage.View
pub fn draw.Scene.screen(mut s: Scene, pixel_ratio: f32)                   // the screen's real sharpness, on every IN_SIZE
pub fn draw.Scene.told(mut s: Scene, told: [stage.Happening])              // sparks, dust, light
pub fn draw.Scene.draw(mut s: Scene, mut out: wire.Out, view: stage.View, things: [stage.Thing], seconds: f32)
pub fn draw.Scene.lost(mut s: Scene)                                       // send every program, mesh and batch again
pub fn draw.Scene.pace(mut s: Scene, frame_ms: f32)                        // lower or raise the quality

// Neon, world: the island (first the full-size test island for ?bench)
pub fn world.World.test_island(people: u32) -> World                       // 120 on a touch screen, 240 elsewhere
pub fn world.World.step(mut w: World, seconds: f32)
pub fn world.World.scenery(w: World) -> view stage.Scenery                 // land and everything that stands still
pub fn world.World.things(w: World, mut things: Vec<stage.Thing>)          // what moves: people, boats, clouds
pub fn world.World.heard(w: World, mut heard: Vec<stage.Heard>)            // what of it makes a sound by itself, and where: `world/heard.blood`
pub fn world.World.ground(w: World) -> stage.Ground
pub fn world.World.bench_gaze(seconds: f32) -> stage.Gaze                  // the fixed 60-second flight
pub fn draw.Scene.scenery(mut s: Scene, scenery: stage.Scenery)            // draw: keep it on the chip until its version changes
pub fn draw.Scene.gaze(mut s: Scene, gaze: Option<stage.Gaze>)             // draw: fly there; .None gives the view back to the player

// E, sound and page
pub fn sound.Sound.new(seed: u32) -> Sound
pub fn sound.Sound.step(mut s: Sound, mut out: wire.Out, told: [stage.Happening], view: stage.View, seconds: f32)  // `view` gives left and right
pub fn sound.Sound.pace(mut s: Sound, frame_ms: f32)                       // how long the last frame really took: slower screens make more samples in each
pub fn sound.Sound.sky(mut s: Sound, sky: stage.Sky)                       // before `step`: the hour and the weather, for birds, crickets, surf, rain and thunder
pub fn sound.Sound.mood(mut s: Sound, mood: u8)                            // before `step`: what the radio is tuned to, 0 to 3
pub fn sound.Sound.town(mut s: Sound, heard: [stage.Heard], view: stage.View)   // before `step`: what drives, sails and swings now
pub fn sound.Sound.ready(mut s: Sound)                                     // the browser allows sound from now on
pub fn sound.Sound.mute(mut s: Sound, on: bool)
pub fn page.Page.new(flags: u32) -> Page
pub fn page.Page.touched(mut p: Page, e: wire.Event, mut asked: Vec<stage.Command>)              // clicks and keys
pub fn page.Page.step(mut p: Page, mut out: wire.Out, told: [stage.Happening], labels: [stage.Label], seconds: f32)
pub fn page.Page.picture_due(p: Page) -> Option<u64>                       // a still picture "My combinations" needs: an item, or PICTURE_ODDITY and an Oddity's number
pub fn page.Page.draw_picture(mut p: Page, which: u64, corners: [wire.Vertex])   // app answers with the model's corners
pub fn page.Page.beside_charm(mut p: Page, charm_ends: f32)                // where the Charm ends when it stands in the counter's corner, so the counter steps to its right; else 0

// B, content and game: used by everyone, know nobody
pub fn content.item_count() -> u64
pub fn content.name(item: u8) -> str
pub fn content.family(item: u8) -> u8              pub fn content.family_name(family: u8) -> str
pub fn content.material(item: u8) -> u8            // 0 stone, 1 wood, 2 water, 3 metal, 4 glass, 5 soft, 6 fire, 7 air, 8 spirit
pub fn game.resolve(a: u8, b: u8) -> Option<u8>
```

One frame in `app`:

1. Every event, of every kind, goes to `hand.touched` and `page.touched`; each takes what it needs (flags, hidden, size too). Commands from the page are carried out.
2. `view = draw.look(..)` with what `hand.looked` says, then `hand.step(..)`, which adds to the list `told`.
3. For each `Clash`, `app` asks `game.resolve`, remembers the discovery, saves it, and calls `hand.answer`.
4. `draw.told`, then `hand.things` and `draw.draw`.
5. `sound.step` and `page.step`, with the same list.

Shared words live in `stage/`: `View` (where we look from; `edges`, what a notch and a home bar cover; and **hand space**, which is fixed to the camera and is where held things live), `Thing` (what to draw), `Label`, `Ground`, `Happening`, `Command`. Read its three short files first. If a word is missing, ask for it.

`?bench` is joined by `app`: it opens the test island, flies `bench_gaze`, times every frame and writes the verdict with OUT_REPORT. `?names` opens the "can you find it?" test; `hand` owns that test as a plain value and `app` shows its text.

Until the others are in, test against the words: `hand` can be tested with a made-up `View.looking(..)`, `draw` with made-up things, `sound` and `page` with made-up happenings.

Also:

- **Write records only into the `wire.Out` you are handed.**
- Freeze and slow motion belong to `hand`. The others get real seconds.
- Tests run natively: feed it, then read `wire.records(out.words)`. See `app/app_tests.blood`.

`app/opening.blood` holds the first minute and what steps back when nothing is touched: it decides `stage.Hush` for `page.hush`, `ring.sinks_to`, and `camera.free_goal`. A test that needs a new island without its opening starts with `past_opening()`.

`app/game.blood` shows how all of it is joined, and `app/app_tests.blood` how to play the whole game in a test.

| You write | With |
| --- | --- |
| A mesh | `out.begin_mesh(id)`, `out.vertex(..)` for each corner, `out.end()` |
| Many copies of it | `out.begin_batch(batch, mesh)`, `out.instance(..)` each, `out.end()` |
| A picture | `OUT_UNIFORMS`, then `out.pass`, `out.state`, `out.draw(program, batch)` |
| A sound | `OUT_SAMPLE` once, then `out.play(..)` |
| Words on screen | `OUT_LABEL_TEXT` when they change, `out.label_at(..)` when they move |
| Page text | `OUT_REGION` with HTML made from our own tables, never from a player |

Ids are yours to number, so packages never collide: meshes, batches and programs belong to `draw`; samples 0 to 127 and voices 1 to 15 to `sound`; label slots 0 to 81 (the Ring's names and letters) and 82 to 85 (names in the air) to `page`. Plain list mode later gets a `page.Facts` value from `app`; thread E defines it.

Send meshes and programs once. Send them again when `app` tells you the graphics were lost.

## Reading before writing

Blood had its first release in December 2026, so **what you remember about it is probably wrong**. Read, in this order (each is one page):

```sh
./mc blood guide language     ./mc blood guide ownership     ./mc blood guide traps
./mc blood guide testing      ./mc blood guide style         ./mc blood guide std
```

Then look up every function before you use it:

```sh
./mc blood map --sig 'std.f32.*'        # names and exact signatures
./mc blood show --docs math.Quat.slerp  # what it promises
```

Geometry comes from the package `math` (right-handed, column-major). Use `perspective_rh_no` and `orthographic_rh_no`: WebGL wants depth from -1 to 1.

## The loop

1. Write the test first where you can. Say what should happen in its name.
2. Edit, then `./mc test`. It reruns only what your change can reach.
3. Look at it: `./mc serve`, in Chrome at 390 x 844 and at laptop size, beside the approved toy-diorama picture (look A in `docs/`). If it looks plain, flat, empty or stiff, it is not done. Movement, light and small surprises count as much as correctness.
4. Commit, bring the newest `main` into it (`git fetch && git merge origin/main`), and run `./mc check`.
5. When it passes, push straight to `main`: `git push origin HEAD:main`. No pull request. If the push is refused, `main` has moved: go back to step 4. Never force-push.
6. GitHub checks every push to `main` and publishes it. If that fails, whoever pushed fixes or reverts it before anything else. See it with `gh run list --workflow publish.yml`.

Whoever needs a new word in `stage/` or `wire/` adds it in its own small push and tells the others.

A slice works on its own, leaves the game running, and is worth having even if the next one never comes. If it is bigger than a day's reading for someone else, split it. If `main` breaks, whoever broke it fixes or reverts it before anything else.

Fix the first error first; later ones often follow from it. The compiler's hints are good: read them to the end.

## Three faults that give wrong answers without an error

The pinned compiler gets these wrong, in tests and in the browser alike. `faults/faults_tests.blood` proves it. Search your own changes for them before you merge.

| Never write | What really happens | Write instead |
| --- | --- | --- |
| `f(p, g(mut p))` | `f` sees `p` **after** `g` changed it | `let old = p.n` (or a copy) on its own line first |
| `f(mut if yes { a } else { b })` | The change is made to a copy and lost | An ordinary `if`, with one call in each branch |
| `let r = rows[i]` then `r.n = 9` | The change is made to a copy and lost | `rows[i].n = 9`, or `for r in mut rows { r.n = 9 }` |

Three more, seen in Blood's own issue list: test decimals with `std.f32.is_finite` before comparing them (#1770); do not let a closure use a value that a later argument changes (#1765); give a decimal its type on the left, `let x: f32 = 0.1` (#535).

If something looks impossible, suspect the compiler: cut it down to the smallest file that shows it, add it to `faults/`, tell thread A, and write around it with a comment naming it. Do not spend more than a day.

## Things that surprise people

- `let` is already changeable. There is no `let mut`.
- No `;` between struct fields. No `/* */`. No `+` on text: write `"$a$b"` or `"${n + 1}"`.
- A block of text starts with `"""` and a new line. `$` inserts a value there too.
- Closures cannot be stored in a variable or a field. Write a small `fn`.
- A name bound by a pattern (`.Some(x)`) is a copy. To change what is inside, use a plain field, or put the value back.
- `./mc blood check` does not see everything the builder sees. `./mc check` builds too.
- `test` and `region` are keywords; do not use them as names.
- A `mut` argument must be a place: put `out[0..n]` in a variable first.
- `loop` needs a `break`. For ever is `while true`.
- Numbers do not convert by themselves: `x.to_f32()`, `i.to_u64()`. Lengths and indexes are `u64`.
- Whole numbers stop the game when they overflow. That is wanted. Only hashes and random numbers are marked `@overflow(wrap)`.
- `v[i]` stops the game when `i` is too big. Use `v.get_view(i)` when it may be.
- `Vec.get` and `Map.get` copy. Borrow with `v[i]` or `get_view`.

## What makes a model good here

Look at the home (`HOMESTEAD`), the lighthouse and the trees in `forms/scenery.blood` first; build with the pieces in `forms/building.blood`.

- **Players see it from above, about 26 screen dots to a unit on a phone.** Spend triangles on what shows there: the roof, the edge of the roof, the outline, the front. A thing smaller than 0.08 units is not seen: mark it `fine` or leave it out.
- **A building starts at the ground and is put together:** stones at the foot (`.Masonry`), a wall (`.Wall`: two or three shades, darker under the roof), a gable, a roof of `.Tiles` or `.Thatch` that reaches over the wall, then a chimney. Windows are `.Window` (`tip` is the colour of the shutters; the panes light up at night by themselves), doors are `.Door`, 0.75 to 0.85 tall, with their step.
- **Nothing is quite straight or quite the same:** a chimney off the middle, one window without shutters, a lean of one or two degrees. Two neighbours never look alike: other roof colour (`coat`), other height, or another form.
- **One colour leads, one answers, one small thing shines.** The roof leads. Same colour, same meaning (section 6 of the plan).
- **The far version keeps the outline and the colours** and has about a third of the triangles. It also throws the shadow.
- **Homes come in families.** `forms.look_of(form, slot)` gives neighbours different models of the same time. Whatever hangs on a home (a lamp, a sign, flowers) asks `forms.home_fit(form)` where its door, its window and its roof are; a new home model needs a line there, and a test measures it.
- **Limits:** 900 triangles near, 700 far, a landmark 1,500. All that stands still is baked together, so more kinds cost no draw calls; anything that moves costs one for each kind.
- **Compare with the old one in the game, at playing distance.** If you cannot see the difference there, spend the triangles elsewhere.
- The big one on the island and the one on the Ring must be the same thing at a glance.

Numbers for new models: `forms/buildings.blood` 320 to 359 (homes, city), `forms/shops.blood` 360 to 399, `forms/details.blood` 400 to 419, `forms/plants.blood` 420 to 439, `forms/traffic.blood` 440 to 459, `forms/harbour_rail.blood` 460 to 479, `forms/finds.blood` 480 to 579 (the finds from item 140 on: `content.shape(item)` says which, never `item.to_u16()`). For the ages after Stars: 580 to 599 their finds, 600 to 619 and 680 to 699 landmarks, 620 to 679 homes and what drives, sails and flies, 700 to 739 Turnings, clothes and old towns, 740 to 779 plants and ground. Nothing may go beyond 799: the land's meshes begin at 800.

## Writing it well

- **Small `Copy` structs in a flat `Vec`** for anything touched every frame. Size it once at the start. A test in `app` fails if playing takes any memory; write one like it for your package.
- **Lists grow through `stage/lists.blood`,** because a `push` written out at every place is a hundred bytes of the first download each time: `stage.put(..)` for an upright thing, `stage.put_turned(..)` for one that leans, `stage.set(..)` and `stage.set_turned(..)` for what stands still, `stage.tell(..)`, `stage.hears(..)`, and `stage.add(..)` for any other list (`content.add` in `game/`).
- **Code a new player does not need can wait for the second file:** `tools/later.blood` lists such functions and says what each needs: `@inline(never)`, one single call that asks `g.second` first, something sensible while the answer is no, and a game in `app/again.blood` that plays it. What only such a function calls, and the tables and texts only it reads, go along by themselves, so put new tables where only later code reads them. Ask thread A before you add one. The build stops when a rule is broken. What only Clouds, Moons and Suns need goes into the third file in the same way: the list `MUCH_LATER`, the question `g.third` (`w.has_third` in `world`), and for a model `forms.comes_third`.
- `stage.power`, `stage.tangent` and `stage.arcsine` instead of `std.f32.pow`, `tan` and `asin`: the exact ones bring 5 KB of tables. In the same way `content.number(n)` instead of `$n` for a whole number in a text, and `[u8]` for saves and links: `std.text.from_utf8` and the library's numbers cost 2 KB.
- Notes on a shader stand above its text, not in it: players download what is inside.
- `pub` on what other packages use, `priv` or nothing on the rest. Names are whole words.
- A `///` line above every public thing: what it is for, and its units. World units, seconds, radians, CSS pixels.
- Numbers that shape the feel (springs, timings, sizes) are named constants at the top of their file, so OrcDev can ask for "a bit heavier".
- Rules (`game/`) use whole numbers only: no `f32`, no time, no randomness except the seed.
- Works on a phone means: two fingers, a finger that is taken away (`IN_CANCEL`), a pause of a minute, a lost graphics context, reduced motion, a notch and a home bar (`view.edges`). `docs/ENGINES.md` has the list for a real iPhone.

## Upgrading Blood

Only thread A, only between milestones. Change `toolchain` in `workspace.blood` and the version, address and checksum in `tools/versions.env`; read the release's `UPGRADE.md`; run `./mc blood pkg update` and `./mc check`; compare sizes and pictures; bring `web/third-party-notices.txt` in line with the release's `LICENSE` and `THIRD-PARTY-NOTICES.md`, for the parts that are compiled in. If the splitter stops at something new, teach it in `tools/split.blood`, or set `MOVES_CODE` to `false` first. If a test in `faults/` now fails, the fault is fixed: remove it there and here.
