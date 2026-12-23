# Working on Mighty Creation

The whole game is written in **Blood**. The plan is `docs/PLAN.md`: read section 8 (how the pieces fit) and section 9 (engine, tools, faults) before your first change, and the sections about your part.

```sh
./mc test          # tests, in under a second
./mc check         # everything a pull request must pass
./mc serve         # build and open http://localhost:8080 (add --lan to try it on a phone)
./mc blood …       # the pinned compiler, for example ./mc blood map --sig 'math.*'
```

`./mc` downloads and verifies the pinned compiler and linker by itself. It needs Clang 19 or newer and nothing else. Never install or call another Blood.

## Rules that do not bend

1. **Blood only.** The exceptions are `web/loader.js`, `web/index.html`, `web/style.css`, the shader text inside Blood files, `./mc`, and the CI file. No other language, no packages from outside Blood's own repository without OrcDev's approval.
2. **The loader knows nothing about the game.** It stays under 24 KB. Only thread A changes it.
3. **Stay in your folder.** If you need something elsewhere, ask its owner.
4. **Never merge to `main`.** Branch from `milestone-1`, open a pull request into `milestone-1`, and let the other model review it.
5. **Do not change recipes, needs or the design.** Those are decided in `docs/PLAN.md`.

| Folder | What | Owner |
| --- | --- | --- |
| `wire/`, `app/`, `tools/`, `web/`, `faults/`, `mc`, `.github/` | Contract with the loader, the joined game, checks, loader | A, Ground |
| `content/`, `game/` | Tables and pure rules | B, Rules |
| `forms/`, `draw/` | Parts kit, meshes, light, camera, picking | C, Engine |
| `hand/` | Gestures, held objects, physics, the Ring, the clash | D, Hand |
| `sound/`, `page/` | Sounds and score; labels and plain list mode | E, Sound and page |
| `world/` | Terrain, crowd, director | Milestone 2 |

## How the game talks to the browser

Read `wire/ops.blood`; it is the whole contract. Every frame the loader calls `mc_frame` with what happened, and the game answers with one list of records: draw this, play that, show this text, save these bytes. The game never calls JavaScript.

So your package should look like this:

- It keeps a value (`hand.Hand`, `draw.Scene` …) that `app` stores and passes to you.
- It takes events or facts in, and **writes records into a `wire.Out` it is handed**.
- It knows nothing about the other packages that do the same. `app` joins them.
- Its tests run natively: feed it events, then read `wire.records(out.words)`. See `app/app_tests.blood`.

`app/toy.blood` is a small complete example: a mesh, a shadow, a label, a sound, touch. It goes away when the real packages arrive.

| You write | With |
| --- | --- |
| A mesh | `out.begin_mesh(id)`, `out.vertex(..)` for each corner, `out.end()` |
| Many copies of it | `out.begin_batch(batch, mesh)`, `out.instance(..)` each, `out.end()` |
| A picture | `OUT_UNIFORMS`, then `out.pass`, `out.state`, `out.draw(program, batch)` |
| A sound | `OUT_SAMPLE` once, then `out.play(..)` |
| Words on screen | `OUT_LABEL_TEXT` when they change, `out.label_at(..)` when they move |
| Page text | `OUT_REGION` with HTML made from our own tables, never from a player |

Ids are yours to number, inside your range, so packages never collide: meshes, batches and programs belong to `draw`; samples and voices to `sound`; label slots 0 to 7 to the Ring's names and 8 to 11 to everything else, all through `page`.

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
3. Before a pull request: `./mc check`. It runs check, lint, tests in both builds, the web build and the size limits.
4. Look at it: `./mc serve`. If it can be seen or felt, a passing test is not enough.
5. In the pull request say what you built, what you checked, and what you did not.

Fix the first error first; later ones often follow from it. The compiler's hints are good: read them to the end.

## Three faults that give wrong answers without an error

The pinned compiler gets these wrong, in tests and in the browser alike. `faults/faults_tests.blood` proves it. Reviewers look for them in every pull request.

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
- A `mut` argument must be a place: put `out[0..n]` in a variable first.
- `loop` needs a `break`. For ever is `while true`.
- Numbers do not convert by themselves: `x.to_f32()`, `i.to_u64()`. Lengths and indexes are `u64`.
- Whole numbers stop the game when they overflow. That is wanted. Only hashes and random numbers are marked `@overflow(wrap)`.
- `v[i]` stops the game when `i` is too big. Use `v.get_view(i)` when it may be.
- `Vec.get` and `Map.get` copy. Borrow with `v[i]` or `get_view`.

## Writing it well

- **Small `Copy` structs in a flat `Vec`** for anything touched every frame. Size it once at the start. A test in `app` fails if playing takes any memory; write one like it for your package.
- `pub` on what other packages use, `priv` or nothing on the rest. Names are whole words.
- A `///` line above every public thing: what it is for, and its units. World units, seconds, radians, CSS pixels.
- Numbers that shape the feel (springs, timings, sizes) are named constants at the top of their file, so OrcDev can ask for "a bit heavier".
- Rules (`game/`) use whole numbers only: no `f32`, no time, no randomness except the seed.
- Works on a phone means: two fingers, a finger that is taken away (`IN_CANCEL`), a pause of a minute, a lost graphics context, reduced motion.

## Upgrading Blood

Only thread A, only between milestones. Change `toolchain` in `workspace.blood` and the version, address and checksum in `tools/versions.env`; read the release's `UPGRADE.md`; run `./mc blood pkg update` and `./mc check`; compare sizes and pictures. If a test in `faults/` now fails, the fault is fixed: remove it there and here.
