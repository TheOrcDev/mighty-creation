# Mighty Creation: the plan

Status: reviewed and revised, 2026-12-23, waiting for OrcDev's approval. No game code exists yet. This document is the source of truth for builders; section 13 says what to build first.

Contents: [1 The game](#1-the-game) · [2 Playing it](#2-playing-it) · [3 The island](#3-the-island) · [4 Getting unstuck](#4-getting-unstuck) · [5 Oddities](#5-oddities-the-ai-made-layer) · [6 Art](#6-art-direction) · [7 Sound](#7-sound) · [8 Architecture and data](#8-architecture-and-data) · [9 Stack](#9-stack) · [10 Performance budget](#10-performance-budget) · [11 Saves](#11-saves) · [12 Costs](#12-costs-accounts-and-money) · [13 Roadmap](#13-roadmap) · [14 Slice recipes](#14-the-vertical-slice-recipes) · [15 Core tree](#15-the-core-tree) · [16 Risks and open choices](#16-risks-and-open-choices)

## 1. The game

You hold two chunky things above a small dark island and smash them together. If they make something new, it bursts out, drops onto the island, and the island changes for good. You begin with Water, Earth, Air and Fire on a bare rock before sunrise. You end with forests, a city, a dragon asleep on a volcano, and a rocket leaving to start another island.

Four rules make this its own game. When a decision is unclear, choose what serves them.

1. **The island is the collection.** There is no book, list or gallery of icons. To see what you have made, look at the island.
2. **Some discoveries switch on a law of the world.** Before Sun it is always twilight. Before Wind nothing sways. Before Ocean the island stands in fog. Before Time there is no night. Music gives the soundtrack its melody.
3. **Nothing you made is ever erased.** Things grow and get neighbours, but one of every discovery stays visible forever.
4. **The island asks for things.** Hints are small scenes in the world, called wishes, not a hint button in a menu.

**Size:** 4 elements, 127 discoveries, 216 working pairs, all made by hand. AI-made extras (Oddities) sit beside this set and never inside it.

**Not in version 1:** accounts, multiplayer, purchases, ads, app-store builds, translation, free building on the main island.

**Original work rule:** recipes, names, hints and models are written for this game. Do not consult or copy another game's recipe list, text or art. Common-sense pairs (earth and water make mud) will overlap with the genre; that is fine.

## 2. Playing it

### Where crafting happens

**Decision: in the air directly above the island, in the same view.** Held objects float on a plane between the camera and the island, so the thing you make falls straight into the place it changes.

Rejected: a separate altar or table (you would look at the table, not the world, and need a camera cut for each reveal); crafting on the ground (objects are too small on a phone, and hide behind trees and houses).

### Reaching 100+ items on a phone: the Ring

A floating stone ring circles the island. Its near edge fills the bottom quarter of the screen and carries your discoveries as real 3D objects that wobble and knock together. It stays fixed to the camera, so it is always under your thumb.

- The Ring shows **one family at a time**. Swipe to spin it. Tokens are at least 64 CSS px wide, so five fit across a 390 px phone. **Each visible token has its name under it**, because nobody can tell Dream from Story by shape alone.
- Below the tokens, twelve stones in two rows of six choose the family. Each is at least 58 x 48 px and faces the camera flat. They are Recent, Oddities and the ten families: Water, Stone, Sky, Fire, Green, Creatures, Folk and Ideas, Materials, Machines, Town. The largest holds 16 items and each family loops, so any item is at most one tap and two swipes away. The recipe check fails if a family passes 16. On a laptop the stones sit in one row.
- The four elements lead their own families (Water, Stone, Sky, Fire). Recent holds the last ten things you picked up or made, and is open by default after a new discovery.
- **Resting items.** When everything an item can still make has been found, it settles into a sleeping pose at the end of its family. In simulation this cuts the crafting set from 104 items to about 34 late in the game.
- **You can also take things from the island.** Press and hold any placed thing for 250 ms and a copy lifts into your hand. A short tap only pokes it.

Rejected: a scrolling side list (the 2D game again), and island-only picking (you cannot pick up Wind, and houses hide each other).

### Controls

| Action | Phone | Laptop |
| --- | --- | --- |
| Quick clash | Tap one token, tap another: they fly together | Click, click |
| Hand clash | Drag a token up, let go and it hovers; drag another into it. Two thumbs work too | Same, with the mouse |
| Put back | Flick down to the Ring | Flick down, or Esc |
| Look around | One-finger drag on empty space; pinch to zoom | Drag; wheel |
| Find an item | Family stone, swipe | Type its name: the Ring spins to it, Enter picks it up |

Up to four things can hover at once. A dragged object rides 48 px above the finger so the finger never hides it. The camera turns 70 degrees either way, not all the way round, so the composition always works.

A **plain list mode** in settings gives the same game as ordinary buttons for keyboards and screen readers. `prefers-reduced-motion` turns off shake, hit-stop and camera travel.

### The clash

Outcome depends only on the pair. Speed only changes the size of the effects. A clash fires when two held objects come within 0.15 units, or when one is let go within 1.2 units of another (a magnet closes the gap).

| Time | New discovery |
| --- | --- |
| 0 ms | Contact. Everything freezes for 60 ms; both objects squash |
| 60 ms | Sparks and chips in both materials' colours, a two-material impact sound, a 6 px shake |
| 250 ms | The pieces are sucked into a bright point |
| 700 ms | The new object pops out at 125% size and settles. Its name appears. **You can already pick up something else** |
| 1.4 s | It throws itself at the island. The camera leans toward the landing spot only if it is off screen |
| 2.0 s | It lands and the change grows out from that point for about 1.2 s |

If you make several quickly, the landings queue and play at double speed.

| What happened | What the player sees |
| --- | --- |
| Already known | Under 0.5 s: a small copy pops, and its original on the island hops and glows. No name banner |
| Makes nothing | The objects bounce apart with a dull knock and a dust puff, and stay in the air. From then on, holding one dims the other, so no one repeats a dud |
| Waiting on live AI (milestone 7 only) | The two circle each other in a swirl. You can keep playing; the answer drops in when it is ready. After 6 s it becomes a normal bounce and the pair is not marked as a dud |

## 3. The island

### How things get their place

**Decision: an authored map for everything with a location, and rules for everything there is a lot of.** Buildings and landforms have one reserved spot each. Trees, grass, rocks, flowers and people are scattered by rule from the save's random seed, so two islands share a layout but differ in detail, house colours and faces. When starting a new island the player can shake it to reroll those before the first clash.

Rejected: rules only (100+ objects without composition become a junk pile); player placement (it slows every discovery to a chore, and a phone finger is a poor building tool). The Oddity islets in section 5 are the place for free arranging.

**Every discovery is one of seven kinds of change:**

| Kind | Meaning | Count |
| --- | --- | --- |
| terrain | Raises, floods or recolours the ground | 16 |
| site | Builds one thing on its reserved spot | 42 |
| scatter | Adds many small things by rule | 9 |
| evolve | Turns part of a place into its next stage | 3 |
| dress | Adds a detail to things already there, now and later | 11 |
| life | Adds something that moves | 23 |
| law | Changes how the whole world behaves | 23 |

**Things with no body** (steam, energy, time, music, love, dream) are laws. They change what everything else does, and their reveal shows it at once: Stars forces a six-second dusk, Energy sends a ripple through the grass. A law must be visible or audible within 1.5 s with the camera where it is.

**Every discovery has a part that needs nothing else.** Order is free, so Gold may come before there is a roof to gild; it still shows as a seam at the mine. A test walks 500 random orders and fails if any discovery changes nothing when it is made.

### Land

The island is made of plates that rise out of the sea. **A plate rises when the first discovery that needs it is made.** There is no level or counter, so land never appears empty.

One unit is about one stride of a peg-person; a house is 1.7 units wide. +z faces the camera. Positions are starting values, to be tuned in milestone 3. A script has checked this layout: plates overlap by less than 2 units, all join up, and every building fits with a quarter of its own width clear around it.

| Plate | Centre x, z | Radius | Holds |
| --- | --- | --- | --- |
| Home | 0, 0 | 10 | Mud, Magma, Steam, Sand, Hill, Lake, Stone, Glass, Lightning, Sprout, Flower, Brick, Folk, House, River, Turtle, Hearth, Dream, Bridge, Paint, Book, Garden, Feast |
| Grove | -14, 1.5 | 5.5 | Tree, Marsh, Frog |
| Crag | 0.5, -15.5 | 6.5 | Volcano, Geyser, Dragon |
| Village green | 13, 10.5 | 8 | Bee, Dog, Cat, Family, Love, Story, Tools, Wheel, Cloth, Bread, Village, Market, Festival |
| Long beach | -7, 13 | 6 | Salt, Clay, Boat, Pottery |
| Uptown | 15.5, -4.5 | 6.5 | Bell, Clock, Library, Theatre, Town |
| Deepwood | -23, -4.5 | 7 | Forest, Mushroom, Deer, Wolf, Timber, Paper |
| High crag | -13, -14.5 | 8 | Mountain, Snow, Ice, Aurora, Waterfall, Cave, Crystal, Fossil, Tower, Lens, Observatory, Radio |
| Meadow | 27.5, 3.5 | 7.5 | Desert, Cactus, Sheep, Horse, Cart, Kite, Farm, Grain, Orchard, Honey, Mill |
| Works slope | 13.5, -17 | 7 | Coal, Kiln, Ore, Metal, Gold, Electricity, Engine, Factory, Robot |
| Harbour point | -19, 12 | 6.3 | Harbour, Lighthouse |
| City shelf | 25, -23 | 7 | City, Skyscraper |
| Far field | 27, -9.5 | 6 | Greenhouse, Sunfield |
| Far point | 35, -18 | 5 | Rocket |

Low things go in front and tall things at the back, so nothing hides behind anything important.

### Growing without breaking what is there

- **The world is a pure function of what you have found.** `planWorld(found, seed)` returns the whole island. Order does not matter. A returning player's island is rebuilt by calling it once, with no replay.
- **Live growth is the difference between two plans.** After a discovery the game calls `planWorld` again, compares, and animates only what changed.
- **Scatter never reshuffles.** Every possible tree has a fixed position and rank from the seed. More trees means going further down the list. A new building only removes the trees standing on its own spot, and they shrink away.
- **An effect that mentions something you do not have yet waits.** If Paint comes before the village, it paints the one house. New houses arrive painted.
- **Something always stays** (core discoveries; Oddities rotate). When the village becomes a town, the first house keeps its original form. Two checks guard this: `planWorld` with any one discovery removed must give a different plan (all 127), and for everything with a body, a picture at a frozen moment must differ too.

### Staying readable

- At most five tall landmarks (2.8 units or more) per plate. The current layout peaks at four.
- A phone held upright shows about 45 units across at its widest and pans for the rest; there, every tall landmark is at least 24 px high and recognisable by outline. A laptop or a phone on its side shows the whole island, about 70 units.
- Moving things are capped: 24 people and 30 animals on a phone, twice that on a laptop.
- Detail follows distance: grass, flowers and small props fade out at the widest zoom.
- On a phone the normal view frames the plate being worked on.

### The end

New World sends a rocket over the horizon, and a small bare rock rises there under its own dawn. It takes at least 11 steps in a row to reach. After it the island stays open to finish and wander.

## 4. Getting unstuck

This is the genre's main failure. In 600 simulated playthroughs, a random pair works 100% of the time at the start, 6% after 20 discoveries and about 1% after 60. Even with resting items out of the way it is only 3 to 4% for most of the game. Guessing cannot carry the game, so help is part of the design, free, and needs no AI.

- **Wishes.** Up to three spots on the island show something missing: a dry hollow, a person staring at the bare sky, an empty jetty. Each wish is for something you can make right now.
- **Tap a wish** for one line of text. Tap again and one ingredient hops on the Ring. Tap a third time and the second hops too.
- **A gentle nudge.** After five duds in a row, or 90 seconds without a discovery, the nearest wish calls out by itself. Once you hold something, tokens in a family that still has a partner for it glimmer.
- **Common sense counts.** 74 results have more than one recipe, and everything that gates a large part of the tree has several or is a pair of basic things. Playtests from milestone 2 log every dud pair and every wish used. A pair three testers try should become a recipe; an item most testers needed a wish for gets another one.

In simulation at least one hand-made discovery is always open until the last one is found, and usually nine to nineteen are.

## 5. Oddities: the AI-made layer

**Decision: make the AI combos in advance and ship them as a file.** Live AI is a later, separate choice.

The 131 core items form 8,646 pairs, of which 216 are recipes. The other 8,430 are few enough to go through in advance. Builders use the Claude and Gemini subscriptions OrcDev already has to pick the **3,000 or so pairs that suggest something** (35%) and give them about **600 Oddities** (a tea volcano, a cloud with shoes). No Oddity answers more than six pairs. The rest stay honest duds, which dim and so help the player narrow things down. Covering nearly everything would put 13 unrelated pairs on each Oddity, and players would see the filler.

This gives instant answers, offline play, no moderation risk while playing, and no running cost. The whole file is about 100 KB before compression.

- **They cannot touch the core tree.** Core recipes are looked up first. An Oddity is never a core item, never has a core item's name or a synonym of one, and never counts toward progress. The build fails if one does.
- **They feel different.** A discovery gets the full reveal and a place on the island. An Oddity gets a short, silly one.
- **They have their own place.** Small islets drift round the main island and hold 24 at a time. You can pick up, throw and rearrange things there. The rest wait in a crate on the largest islet; shake it and it swaps in others. The Oddities stone on the Ring shows the newest 16, and list mode shows them all.
- **In the shipped file, an Oddity is a toy, not an ingredient.** Clashing one makes a comic bounce.
- **Review.** One model writes, the other reviews against a checklist (funny or apt, kind, no real people or brands, no politics, religion or gore, name under 24 characters), then OrcDev skims pictures of all 600 on one page.

**How they get a 3D form:** no mesh is ever generated. An Oddity is a short recipe of parts from the same kit that builds the core models: up to six parts from a fixed list, colours from the palette, one motion, one particle effect. The schema makes anything else impossible.

```ts
type Oddity = {
  id: number; name: string; line: string;          // line: up to 80 characters
  form: { part: PartId; color: PaletteId; at: SlotId; scale: 0.5 | 0.75 | 1 | 1.5 }[]; // 1 to 6
  motion: 'still' | 'bob' | 'spin' | 'hop' | 'sway' | 'orbit';
  fx: 'none' | 'steam' | 'spark' | 'drip' | 'glow' | 'petals';
};
```

**Live AI (milestone 7, only if OrcDev asks for it).** It would add Oddity plus anything. The player sends two item ids, never text. A Vercel function checks a shared store, then calls Claude Haiku 5.5 with the schema above, filters the result, and saves it for everyone. Limits: one step beyond the shipped set (live-made Oddities cannot be combined again), 20 new pairs per player per day, and a daily spending cap. When it is off, slow, over budget or refuses, the player sees the ordinary bounce. A report button hides an item at once, and one setting turns the feature off.

## 6. Art direction

**Decision: a faceted low-poly toy diorama.** Chunky shapes with bevelled edges, flat colour, warm low sun from the left, cool shade, one soft shadow. It should look like something you want to pick up.

Rejected: voxels (they read as another famous game, and small outlines blur together at phone size); smooth clay (pleasant, but needs denser meshes and softer shading, and small things lose their edges).

- **Every model is built in code from one parts kit** of about 40 pieces: bevelled box, cylinder, cone, blob, roof, ball and so on. A model is a list of parts, positions and palette colours.
- **Nothing has a skeleton.** People are pegs: a cone body, a ball head, two dots for eyes, a hat. They hop. Animals bob. This is a style, and it also removes rigging, animation files and their cost.
- One 32-colour palette, stored as vertex colours with a slight darkening toward the base. One shared material, no textures.
- Eyes and other tiny balls use 8 triangles, small balls 20, large ones 80; bevels have one step.
- Limits: 3 to 12 parts and up to 600 triangles per ordinary model; up to 1,500 for ten hero models (volcano rim, dragon, whale, rocket, city tower and so on).
- Same colour, same meaning everywhere: orange is hot, cream is lived in, brass is a machine, violet is strange.
- Four lighting states: first twilight (violet, lit only by embers), day, dusk, night with lit windows.
- Almost no interface: a settings gear, names under the Ring's tokens and the name of what you just made, in one rounded open-licence font shipped with the game.

**Why not downloaded models.** Free sets (Kenney, Quaternius, KayKit) cover most of the list and their licence (CC0) allows it, but they differ in proportion and bevel, which recolouring does not fix. They also could not build Oddities. A scratch test settled it: 16 models written as part lists produced a full island that already holds together as one style, at about 80,000 triangles once small parts are kept coarse.
- **What that test did not cover is animals.** So the three hardest, dragon, whale and horse, are built in milestone 2, long before the rest. If OrcDev turns one down twice, all 13 or so animals come from CC0 packs (Quaternius first), flattened and recoloured to the palette by a script and credited in `docs/CREDITS.md`. People, buildings, props and Oddities stay code-built either way.

## 7. Sound

- **Clash sounds are layered.** Each item has one of nine materials (stone, wood, water, metal, glass, soft, fire, air, spirit) with three samples each. A clash plays both materials plus a thump, with pitch shifted by up to 8% and volume by speed.
- **The score grows with the island.** One slow piece in one scale, played by the game from short notes. Each family adds a voice when its first item is found. Music adds the melody. No recorded soundtrack is needed.
- **Every discovery plays three notes** that fit whatever is playing.
- Quiet place sounds (waves, birds, forge) follow the camera.
- Sound starts on the first touch. Set `navigator.audioSession.type = 'playback'` where it exists, so an iPhone's silent switch does not mute the game. A mute button is always in reach.
- Samples: Kenney's CC0 audio packs (no account), plus sounds synthesised in code.

## 8. Architecture and data

The rules know nothing about 3D. The 3D code never decides a result.

```
src/
  game/      pure TypeScript, no Three.js, no DOM: catalog, resolve(), wishes, planWorld(), save code
  forms/     parts kit, palette, buildForm(): part list to geometry (core items and Oddities)
  world/     terrain, plates, scatter, moving things, laws, and the director that animates plan changes
  hand/      input, the Ring, held objects, clash detection, Rapier
  fx/ audio/ particles, shake, hit-stop; material layers and the score
  ui/        React over the canvas: name plate, settings, plain list mode, wish text
  main.ts    renderer, frame loop, quality control
content/     items.ts, wishes.ts, sites.ts, oddities.json
tools/       check-recipes, contact-sheet (pictures of every model), bench
```

One turn: `hand` reports a pair, `game.resolve` returns an outcome, the store saves it, `planWorld` gives the new plan, the `director` plays the difference. React reads the store and never runs per frame.

```ts
type Item = {
  id: number;                 // permanent, never reused: saves depend on it
  key: string; name: string; family: Family; material: Material;
  recipes: [ItemKey, ItemKey][];
  form: FormSpec;             // how it looks in the hand
  effect: Effect[];           // what it does to the island
  wish: string;               // one line, asked for by the island
};
type Effect =
  | { kind: 'terrain'; layer: LayerId; plate: PlateId }
  | { kind: 'site'; site: SiteId; form: FormId; plate: PlateId }
  | { kind: 'scatter'; form: FormId; plate: PlateId; count: number }
  | { kind: 'evolve'; group: GroupId; stage: number; keep: SiteId }
  | { kind: 'dress'; tag: Tag; detail: DetailId }
  | { kind: 'life'; actor: ActorId; count: number; home: PlateId | 'sea' | 'sky' }
  | { kind: 'law'; law: LawId };

type Outcome =
  | { type: 'new'; item: ItemKey } | { type: 'known'; item: ItemKey }
  | { type: 'oddity'; id: number; isNew: boolean } | { type: 'nothing' } | { type: 'pending' };
```

**Terrain** is one height function: the base plates plus a sum of layers (hill, lake, volcano, river), each with a strength from 0 to 1. Growing means moving one strength while everything standing on the ground follows it.

**Drawing.** Repeated things use one instanced mesh per model. Finished buildings are merged into one mesh per plate, and only the building being built is separate. Wind sway and water run in the shader. The shadow map (1024 on phones, 2048 on laptops) is redrawn when something static changes, and once the sun has moved half a degree, which is about 1.5 times a second during the day cycle. People, animals and clouds use a soft blob shadow on the ground. Grass, flowers and pebbles cast none, and swaying plants keep a still shadow.

**Physics** covers only what is in the hand, the debris and the falling result: at most 40 bodies, on a simplified copy of the terrain. Nothing standing on the island is a physics body.

**Checks on every push:** types, lint, unit tests for `game/`, the recipe check (every item reachable, no pair with two results, no family over 16, every effect present, every wish written), the layout check, the order and "something always stays" tests, and a browser run that plays the slice from start to finish and records the performance counters.

## 9. Stack

| Part | Choice | Why, and what was rejected |
| --- | --- | --- |
| 3D | **Three.js r188**, WebGL 2 renderer | Largest body of examples, and OrcDev's strongest earlier scenes use it. The WebGPU renderer is ready, but we draw under 100 batches and need nothing it adds; it is 73 KB larger compressed and would mean testing two graphics paths on every phone. Custom shaders stay in one folder so a later move is small. Babylon.js and PlayCanvas are good but heavier, with less for us to reuse |
| React for the 3D scene | **No.** Plain Three.js | React Three Fiber suits scenes described as components. Here the island is computed as a plan and changed by one director, and everything in the hand updates each frame. React would be a second owner of the same objects. |
| Interface | **React 19** over the canvas | Settings, wish text and list mode are ordinary UI, and OrcDev knows it |
| Build | **Vite 8**, TypeScript | One canvas and no server pages. Next.js adds routing and server rendering that a game cannot use |
| Physics | **Rapier 0.21** (`@dimforge/rapier3d-simd`) | The clash is the heart of the game, and real tumbling and bouncing carry it. Measured download: **836 KB** with Brotli, loaded while the opening scene shows. Avoid the `-compat` build (1.18 MB). Avoid `@react-three/rapier`, which pins an older version. `cannon-es` is small, but its last commit was in January 2024. Its size is 42% of the download limit, so it has to earn it: milestone 1 also builds a small hand-written version behind the same interface, and OrcDev tries both unlabelled |
| State | **Zustand** | One small store that plain code and React can both read |
| Sound | **Web Audio directly** | We need exact timing, pitch and layering. Howler's last release was in 2023 |
| Tests | Vitest, Playwright | Standard with Vite |
| Hosting | **Vercel** | OrcDev already uses it, and the game is static files. Cloudflare Workers would add unlimited free traffic and a free database but needs a new account. Move there if monthly traffic passes the Vercel plan; nothing in the code depends on the host |

Pin exact versions. Three.js and Rapier upgrades happen between milestones, not during them.

## 10. Performance budget

Phone means a mid-range one from about 2023 (Samsung Galaxy A54 or similar) and an iPhone 13. Laptop means a MacBook Air M1 or an Intel laptop with integrated graphics.

| Measure | Phone | Laptop | How it is measured |
| --- | --- | --- | --- |
| Frame rate, full island, idle | 60 fps median, 1% low at least 40 | 60 fps, 1% low at least 55 | `?bench` on the real device |
| Worst frame in a clash and growth | 33 ms | 20 ms | `?bench` |
| Draw calls, shadows included | 90 | 160 | `renderer.info`, automatic on every push |
| Triangles drawn, shadows included | 350,000 | 900,000 | Same |
| Pixel ratio | 1.5, may drop to 1 | 2, may drop to 1 | Quality control log in `?bench` |
| Memory, JavaScript heap | 150 MB | 250 MB | Chrome remote debugging, after 20 minutes |
| Download before first clash | 2 MB | 2 MB | Playwright network log on every push |
| Whole game | 6 MB | 6 MB | Same |
| First frame / first grab | 2.5 s / 5 s | 1.5 s / 3 s | Playwright throttled to 10 Mbps; then by hand on the phone |
| Heat | No more than 15% fps loss after 15 minutes | Same | `?bench=long` |

`?bench` loads a finished island, flies a fixed 60-second path, triggers ten clashes and shows one pass/fail screen that can be screenshotted. An automated browser on a desktop cannot stand in for a phone's frame rate, so **each milestone needs one run on a real phone, including a mid-range Android**. If OrcDev does not have one, borrow one before milestone 2 closes.

When frames run long, reduce in this order: pixel ratio, shadow size, grass and flowers, number of moving things. Never remove a discovery. Bloom is laptop only; phones fake glow with sprites.

For scale, the scratch test's full island first drew 389,000 triangles with shadows, over the phone limit. With the detail and shadow rules in sections 6 and 8 the same view, looking the same, drew **159,000 triangles in 49 batches**. It uses only 16 of the models, so builders should treat 200,000 at milestone 3 as the warning line.

## 11. Saves

- Saved in the browser (`localStorage`) after every discovery: found items, tried pairs, Oddities, seed, settings. Under 10 KB.
- **An island fits in a link.** Because the world depends only on what was found, a version byte, the seed and one bit per item come to 21 bytes: 28 characters. Adding Oddities makes about 130. "Copy my island" gives a link that opens a view-only visit, with a button to continue it as your own.
- The link is also the backup. Safari deletes a site's stored data after seven days without a visit unless it is on the home screen, so the game offers the link at 10 discoveries and again at 50.
- Item ids are permanent. New items may be added; none is renumbered. An old save opens in a new version with everything it had.
- No account and no server. Accounts would be needed only for automatic sync between devices.

## 12. Costs, accounts and money

Building and running the game through milestone 6 needs **no new account and no new spending**, assuming OrcDev's current Vercel plan.

| Item | Cost | Notes |
| --- | --- | --- |
| Hosting, Vercel Pro | No extra if already on Pro ($20 a month) | Includes 1 TB and 1 million requests a month. At 4 MB and 15 files a first visit, that is about 66,000 first visits; requests run out first. The next step is $20 a month for 10 million |
| Hosting, Vercel free plan | $0 | 100 GB, about 25,000 first visits a month; the site can be paused above that. Its terms allow only personal, non-commercial use |
| Models, sounds, font | $0 | Built in code, CC0, or open licence |
| Oddities file | $0 | Written with subscriptions OrcDev already has |
| Automatic checks | $0 expected | GitHub Actions on a private repo, within the minutes included in OrcDev's plan (not checked). Checks can also run on Warchief |
| Domain name | About $10 to $20 a year | Optional; a free `vercel.app` address works |
| Trademark check on the name | Not priced | **Do this before the public launch.** No game called Mighty Creation was found on the main stores, but nobody has searched the trademark registers |

**Only if live AI is approved (milestone 7):** an Anthropic API account with at least $5 of credit, and a small shared store from the Vercel Marketplace (Upstash Redis, free tier). Claude Haiku 5.5 costs $0.10 per million tokens in and $0.50 out. At 600 tokens in and 250 out per new pair, 1,000 new pairs cost **about $0.19**. Repeats are free from the store. With the cap at $1 a day the worst month is $31. OpenAI's `gpt-6-luna` costs the same and is the backup. (The model the research first suggested, `gpt-4.1-nano`, was shut down in October 2026.)

Prices checked 2026-12-23.

## 13. Roadmap

Each milestone ends with something OrcDev can play. Do not start the next until every exit line passes. Code is reviewed by the other model, never the one that wrote it.

The playtests need real people: OrcDev plus four others for milestones 1 to 3, and ten new players for milestone 6. Agents cannot stand in for them.

### Milestone 1: The clash

**Play:** the dark island before sunrise, four elements on the Ring, all ten first pairs with full effects and sound. Results land on the rock as plain props.
**Build:** project setup and checks, renderer and quality control, parts kit, the Ring, hand and Rapier, clash timeline, sound layers.
**Riskiest assumption:** that this feels great on a phone, and that the Ring works with 100+ items. A test mode fills the Ring with all 131 names on simple shapes, with at least 16 abstract ones (Dream, Story, Peace, Energy) drawn properly, so the second question is answered now.

Exit:
- [ ] OrcDev plays it on a phone and wants to keep clashing things. If not, stay here.
- [ ] With 131 tokens, five people who have not seen it each find six named items on a phone: median 5 s or less, none over 12 s.
- [ ] OrcDev tries Rapier and the hand-written physics unlabelled on a phone. Rapier stays only if it is clearly better.
- [ ] Outcome never depends on speed or angle: 1,000 scripted clashes, no mismatch.
- [ ] Download before first clash is under 2 MB; phone frame-rate limits pass.

### Milestone 2: The vertical slice

**Play:** all 23 discoveries of section 14 with their real effects, from twilight rock to a house by the lake with three people outside. Saves, the island link, wishes, and the first growing score.
**Build:** `planWorld`, director, terrain, plates Home, Crag and Grove, scatter, first laws, wishes, saves. Off the island: dragon, whale and horse as an art test.
**Riskiest assumption:** that watching the island grow is reward enough to keep going.

Exit:
- [ ] Five new players, no instructions: at least four find 15 or more, and at least three find all 23 within 25 minutes.
- [ ] At least four of them, asked what they made, answer by pointing at the island.
- [ ] Every order gives the same island: 500 random orders, identical plans.
- [ ] Reload rebuilds the island in under 1 s, identical.
- [ ] Phone budget passes at slice scale; the art matches the approved direction in OrcDev's judgement.
- [ ] OrcDev accepts the dragon, whale and horse, or the animals move to CC0 packs.
- [ ] **OrcDev decides whether to continue.**

### Milestone 3: The whole island in grey

**Play:** a slider from 0 to 127 discoveries. Every plate, site and moving thing is present as a plain grey-box stand-in, with final sizes and positions.
**Build:** all plates and sites, caps, detail-by-distance, merging, `?bench`.
**Riskiest assumption:** that 127 discoveries stay readable and fast. Testing it before the art is made keeps a bad answer cheap.

Exit:
- [ ] The full phone and laptop budgets pass on real devices.
- [ ] Nothing overlaps: script check on every site at every stage, over 200 random orders.
- [ ] Shown the full island on a phone, five people each name at least 12 of 15 landmarks from outline.
- [ ] The "something always stays" test passes for all 127.

### Milestone 4: The complete hand-made game

**Play:** everything, start to finish, with no AI anywhere.
**Build:** in three playable batches: nature and creatures; village, farm and crafts; machines, city, sky and the ending. Each batch includes models, effects, wishes and sound.
**Riskiest assumption:** that code-built models stay charming 127 times over. Every batch ships a contact sheet for approval, and the hardest shapes were settled in milestone 2.

Exit:
- [ ] All 127 found by a scripted player and by at least two people.
- [ ] No tester is stuck for more than 3 minutes with wishes available.
- [ ] OrcDev approves the contact sheet; anything rejected twice uses the CC0 fallback.
- [ ] Budgets pass.

### Milestone 5: Oddities

**Play:** about a third of the pairs that did nothing now make something silly, which piles up on the drifting islets.
**Build:** the generator and its checks, about 600 Oddities, the islets, the crate.
**Riskiest assumption:** that AI-made things are funny, not filler. Make and judge 40 before making 600.

Exit:
- [ ] At least 30 of the first 40 are kept by OrcDev.
- [ ] No clash with a core name or synonym; about 3,000 pairs mapped, none of the Oddities on more than six.
- [ ] With the file removed, the game still finishes and every earlier test passes.

### Milestone 6: Public release

**Play:** the public game at its address.
**Build:** opening moments, trademark search done, sharing picture and link preview, settings, accessibility pass, browser coverage, credits.
**Riskiest assumption:** that strangers get it in the first 30 seconds.

Exit:
- [ ] Eight of ten new players make a discovery within 30 seconds, unaided.
- [ ] The game can be finished in plain list mode with a keyboard only.
- [ ] Current Chrome, Safari, Firefox and Edge all pass, plus iPhone Safari and Android Chrome.
- [ ] OrcDev approves the release.

### Milestone 7: Live AI (optional, separate approval)

**Play:** Oddities combine with everything.
**Riskiest assumption:** that players still want more once the shipped set is in.

Exit:
- [ ] Half of answers arrive within 2 s and 95% within 6 s.
- [ ] With the service off, slow, over budget or refusing, the game passes every milestone 6 test.
- [ ] 500 pairs chosen to invite something dark (Fire + Folk, Volcano + Family) reviewed: nothing unacceptable shown.
- [ ] The spending cap stops calls in a live test.

## 14. The vertical slice recipes

23 discoveries from 40 working pairs, five steps deep. All ten ways to pair the four elements work, so a new player's first clashes cannot fail. New land rises twice: Crag for Volcano, Grove for Tree. A slice pair is one whose two ingredients and result are all in this table; section 15 lists a few more pairs for the same results, which need later items.

| # | Discovery | Pairs | Exactly what changes on the island | Its wish |
| --- | --- | --- | --- | --- |
| 1 | Mud | Water + Earth | Bare rock within 6 units of the centre turns to glossy brown ground. Bubbles pop in it now and then | "The rock is too hard to dig." |
| 2 | Magma | Earth + Fire; Stone + Fire | Five glowing cracks open along the back ridge and light the rock around them. Embers rise | "Something under the ridge wants out." |
| 3 | Cloud | Air + Water; Steam + Air | Three fat clouds form over the ridge. After Sun they cast shadows; after Wind they drift | "The sky has nothing in it." |
| 4 | Steam | Fire + Water; Lake + Fire | Four shore vents puff in turn, about every 5 s | "The shore is holding its breath." |
| 5 | Wind | Air + Air | Stillness ends: fog streams, clouds move, and all plants sway from now on | "Nothing here ever moves." |
| 6 | Spark | Fire + Air; Stone + Stone | Twenty small lights wander the island and gather round whatever you hold | "It is very dark over here." |
| 7 | Sand | Earth + Air; Stone + Wind | A pale beach 2 units wide forms along the front edge, with two dunes | "The edge is all sharp corners." |
| 8 | Hill | Earth + Earth | Two round hills, about 1.5 units high, push up behind the centre and lift whatever is on them | "Everything here is so flat." |
| 9 | Lake | Water + Water | The hollow in the centre fills from below, 5 units across, and reflects the sky | "This hollow looks thirsty." |
| 10 | Sun | Fire + Fire | Twilight ends. A chunky sun rises over 4 s, colours warm, real shadows begin | "It has been almost morning for a long time." |
| 11 | Ocean | Lake + Water; Lake + Rain | The fog drains away over the horizon and blue water rolls in, with foam at the shore | "What is under all this fog?" |
| 12 | Stone | Magma + Water; Magma + Wind | Twelve boulders and slabs drop in around the lake, ridge and beach, each with a thud | "There is nothing to sit on." |
| 13 | Volcano | Hill + Magma | **Crag rises.** The ridge heaves into a cone 5 units high with a lava lake. It smokes, and burps sparks every minute | "The ridge is rumbling." |
| 14 | Glass | Sand + Fire | Thirty bright pebbles glitter round a glass arch, 1 unit high, on the beach. Every later house has shining windows | "The beach would like to sparkle." |
| 15 | Rain | Cloud + Water; Cloud + Cloud | A shower crosses at once, then every few minutes. Ground darkens, the lake shows rings, puddles stay for a while | "The clouds look heavy." |
| 16 | Lightning | Cloud + Spark | A bolt strikes the highest point now, then about every two minutes, with a flash and a late rumble | "That cloud is grumbling." |
| 17 | Sprout | Rain + Mud; Rain + Earth | A wave of green runs outward from the lake: about 260 grass tufts on all soft ground | "The mud is waiting for something." |
| 18 | Flower | Sprout + Water; Sprout + Rain; Sprout + Wind | Drifts of about 130 flowers open in the grass, in three colours chosen by this island's seed | "The grass could use some colour." |
| 19 | Tree | Sprout + Sun; Sprout + Earth | **Grove rises.** Twelve round trees pop up one by one on the left, each with a bounce and a note | "No shade anywhere." |
| 20 | Life | Lightning + Lake; Lightning + Water; Lightning + Ocean; Lightning + Mud | A soft pulse crosses the island. The lake ripples from below, bushes rustle, eyes blink in dark places | "The lake feels lonely." |
| 21 | Brick | Mud + Fire; Mud + Sun | A stack of bricks and a half-laid path appear beside the lake | "Mud is no good for walls." |
| 22 | Folk | Life + Mud; Life + Earth | Three peg-people climb out of the mud, shake themselves clean, wander, and wave when tapped | "Footprints, but no feet." |
| 23 | House | Brick + Folk | The people carry the bricks over, and a red-roofed house builds itself by the lake. The chimney smokes, and the windows shine once Glass is found | "They have nowhere to sleep." |

## 15. The core tree

127 discoveries, 216 pairs. ◆ marks the slice. Checked by script on 2026-12-23: every item is reachable from the four elements, no pair has two results, no family exceeds 16, and the slice is complete by itself. Milestone 1 turns these tables into `content/items.ts` and moves the check into the repo; after that the code is the source of truth.

Item wording here describes the usual case. An effect that refers to something not yet found leaves that part out until it is. "The Vale" means Home and the Village green together; "the Works" is the Works slope.

**Water** (9, with the element Water)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Steam | Fire + Water; Lake + Fire | Home | law | Vents along the shore puff in turn; every later hot thing (volcano, kiln, engine) also steams. |
| ◆ Lake | Water + Water | Home | terrain | The basin in the middle of the Vale fills and reflects the sky. |
| ◆ Ocean | Lake + Water; Lake + Rain | Sea | terrain | The fog sea drains away and blue water with rolling foam takes its place. |
| ◆ Rain | Cloud + Water; Cloud + Cloud | Sky | law | Showers cross the island; wet ground darkens, the lake rings, puddles stay for a while. |
| Ice | Snow + Water; Snow + Lake | High crag | terrain | A small tarn on the crag freezes; folk skate on it once they exist. |
| River | Rain + Hill; Mountain + Rain; Mountain + Lake | Home | terrain | Water cuts a channel from the ridge through the lake to the shore. |
| Waterfall | River + Mountain | High crag | terrain | The river now drops off the crag in a white sheet with spray at its foot. |
| Geyser | Steam + Stone; Steam + Magma | Crag | site | A stone-rimmed pool at the volcano's foot erupts every forty seconds. |

**Stone** (13, with the element Earth)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Mud | Water + Earth | Home | terrain | The bare rock of the Vale softens into brown, glossy ground; footprints and drips mark it. |
| ◆ Sand | Earth + Air; Stone + Wind | Home | terrain | A pale beach spreads round the front edge, with two small dunes. |
| ◆ Hill | Earth + Earth | Home | terrain | Two round hills push up behind the Vale and carry anything on them upward. |
| ◆ Stone | Magma + Water; Magma + Wind | Home | scatter | Boulders and flat slabs drop in along the lake, the ridge and the beach. |
| Mountain | Hill + Hill; Hill + Stone | High crag | terrain | A tall crag rises beside the volcano and becomes the island's highest point. |
| Salt | Ocean + Sun | Long beach | site | Four white salt pans dry in a row behind the beach. |
| Desert | Sand + Sun | Meadow | terrain | Dunes and a red rock arch fill the far right corner, with heat shimmer. |
| Cave | Mountain + Magma; Mountain + Water; Mountain + Tools | High crag | site | A dark mouth opens at the base of the crag, with a warm glow inside. |
| Crystal | Cave + Steam; Cave + Water | High crag | dress | Large crystals grow out of the cave mouth and light the rocks at night. |
| Coal | Forest + Stone; Tree + Magma; Tree + Fire | Works slope | site | A black seam shows in the right-hand slope, with a heap below it. |
| Fossil | Fish + Mud | High crag | site | A huge spiral shell and a ribcage show in the crag's cliff face. |
| Ore | Cave + Tools; Cave + Folk | Works slope | site | A mine opens in the slope, with a little track and red-flecked rocks. |

**Sky** (11, with the element Air)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Cloud | Air + Water; Steam + Air | Sky | law | Three fat clouds form over the ridge and cast moving shadows. |
| ◆ Wind | Air + Air | Everywhere | law | The world stops being still: clouds drift, fog streams, and everything planted later sways. |
| ◆ Sun | Fire + Fire | Sky | law | Dawn ends. A chunky sun climbs up, colours warm and real shadows begin. |
| Snow | Mountain + Cloud | High crag | dress | The top fifth of all high ground turns white; flurries fall there and nowhere else. |
| Moon | Sun + Stone; Hill + Sun; Earth + Sun | Sky | law | A pale moon hangs in the sky and gently moves the waterline up and down the beach. |
| Stars | Moon + Spark; Moon + Fire | Sky | law | The sky deepens for a few seconds and stars come out; they return every dusk and night. |
| Rainbow | Rain + Sun | Sky | law | A solid, toy-like rainbow stands over the Vale after every shower. |
| Storm | Wind + Lightning; Wind + Rain | Sea | law | A dark anvil cloud patrols the horizon, with rough water under it. |
| Aurora | Stars + Ice | High crag | law | Green and pink ribbons hang over the high ground, faint by day and bright by night. |
| Moonbase | Rocket + Moon | Sky | site | A tiny lit dome appears on the moon and blinks back at the lighthouse. |

**Fire** (12, with the element Fire)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Magma | Earth + Fire; Stone + Fire | Home | terrain | Glowing cracks open along the back ridge and light the rock around them. |
| ◆ Spark | Fire + Air; Stone + Stone | Everywhere | law | Fireflies of light wander the island and gather round whatever the player holds. |
| ◆ Volcano | Hill + Magma | Crag | terrain | The ridge heaves into a cone with a lava lake; it smokes, and burps sparks every minute. |
| ◆ Lightning | Cloud + Spark; Cloud + Energy | Home | law | Now and then a cloud flashes and a bolt strikes the highest point. |
| Hearth | Fire + Folk | Home | site | A fire ring with log seats becomes the place where folk gather at dusk. |
| Kiln | Brick + Fire | Works slope | site | A beehive-shaped kiln glows on the right-hand slope. |
| Electricity | Energy + Metal; Lightning + Metal | Works slope | site | Poles and wires walk from the Works to the Vale; blue sparks run along them. |
| Lamp | Electricity + Glass; Fire + Glass | Everywhere | dress | Lanterns on posts light the lakeside path; street lamps and window lights join as places are built. |
| Fireworks | Festival + Spark; Festival + Fire | Sky | law | Rockets burst over the harbour at festivals and when the player taps the night sky. |
| Sunfield | Electricity + Sun | Far field | site | Blue panels on the desert's edge turn to follow the sun. |
| Turbine | Electricity + Wind; Mill + Electricity | Sea | site | Three white turbines stand in the sea and turn with the wind. |

**Green** (14)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Sprout | Rain + Mud; Rain + Earth | Home | scatter | A wave of green runs outward from the lake: grass tufts cover all soft ground. |
| ◆ Flower | Sprout + Water; Sprout + Rain; Sprout + Wind | Home | scatter | Drifts of flowers open in the grass, in three colours picked for this island. |
| ◆ Tree | Sprout + Sun; Sprout + Earth | Grove | scatter | About twelve round trees pop up on the left side, one at a time, each with a bounce. |
| Marsh | Lake + Sprout | Grove | terrain | Reeds and stepping pools spread where the river meets the trees. |
| Cactus | Desert + Sprout | Meadow | scatter | Fat cacti stand on the dunes; one wears a bird's nest once birds exist. |
| Moss | Stone + Rain | Everywhere | dress | Thick green cushions grow on boulders and slabs, and later on the shaded side of every wall. |
| Forest | Tree + Tree | Deepwood | scatter | The left side thickens to about a hundred trees of three shapes with a path through. |
| Mushroom | Forest + Rain; Moss + Tree | Deepwood | scatter | Big red and blue caps push up under the trees; they glow a little at night. |
| Farm | Folk + Sprout; Tools + Sprout; Tools + Earth | Meadow | site | A red barn and four striped plots are laid out on the right-hand plain. |
| Grain | Farm + Sun | Meadow | dress | The plots turn gold and ripple in the wind. |
| Orchard | Farm + Tree | Meadow | scatter | Neat rows of fruit trees fill the slope behind the barn. |
| Garden | Flower + Folk; Pottery + Flower | Home | dress | A fenced flower garden with hedges is laid out by the lake; each house also gets its own beds. |
| Honey | Bee + Tree | Meadow | site | Pastel beehives line up beside the orchard. |
| Greenhouse | Garden + Glass | Far field | site | A glass house full of giant plants glows at night. |

**Creatures** (15)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Life | Lightning + Lake; Lightning + Ocean; Lightning + Water; Lightning + Mud | Everywhere | law | A soft pulse crosses the island: water ripples from below, bushes rustle, eyes blink in the dark. |
| Bird | Life + Air; Life + Wind | Sky | life | A small flock circles, lands on the highest thing in view and scatters when tapped. |
| Fish | Life + Ocean; Life + River | Sea | life | Fish shadows move through the water and one leaps every few seconds. |
| Turtle | Life + Stone | Home | life | Two mossy turtles cross the beach, very slowly, all day. |
| Frog | Life + Marsh; Fish + Marsh | Grove | life | Frogs hop between the marsh pools and croak in time with the music. |
| Deer | Life + Forest; Life + Tree | Deepwood | life | A family of deer steps out of the forest and grazes at its edge. |
| Bee | Life + Flower | Village green | life | Bees loop from flower to flower; flower drifts slowly get denser. |
| Dragon | Life + Volcano | Crag | life | A chubby dragon hatches in the crater, naps on the rim and flies one lap a day. |
| Reef | Fish + Stone | Sea | terrain | Coral in bright lumps shows through the shallows off the front shore. |
| Whale | Fish + Hill; Fish + Mountain | Sea | life | A whale as long as a street surfaces, blows and dives beyond the reef. |
| Wolf | Deer + Moon; Life + Moon | Deepwood | life | Two wolves watch from the far left edge and howl at moonrise. |
| Sheep | Deer + Cloud; Life + Farm | Meadow | life | Cloud-shaped sheep drift over the right-hand meadow in one lazy flock. |
| Horse | Deer + Wind; Deer + Farm | Meadow | life | Three horses race the wind along the meadow. |
| Dog | Wolf + Folk; Wolf + Hearth | Village green | life | A dog follows one of the folk everywhere and chases thrown debris. |
| Cat | Fish + House; Life + House | Village green | life | A cat sleeps on the warmest roof and ignores being tapped. |

**Folk and Ideas** (16)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Folk | Life + Mud; Life + Earth; Life + Clay | Home | life | Three peg-people climb out of the mud, shake themselves clean, wander, and wave when tapped. |
| Time | Sun + Moon | Sky | law | Days begin: an eight-minute cycle of dawn, noon, dusk and night, with lights and sleep to match. |
| Family | Folk + Folk | Village green | life | A second household arrives, with children half the usual size who play tag. |
| Love | Family + Flower | Village green | law | Folk pair up and hold hands; small hearts rise when two of them meet. |
| Dream | Folk + Moon | Home | law | Folk nap by the lake and give off bubbles that show things this island has not made yet: living hints. |
| Story | Hearth + Stars; Dream + Hearth | Village green | law | Folk at the hearth act out past discoveries as shadow figures in the smoke. |
| Music | Folk + Bird; Folk + Wind | Everywhere | law | The island's score gains a melody and folk dance near the hearth. |
| Book | Paper + Story; Paper + Folk | Home | site | A giant open book on a stand by the hearth turns its own pages. |
| Feast | Bread + Honey; Fish + Hearth | Home | site | A long table is set by the lake and the whole village sits down at sunset. |
| Clock | Time + Wheel; Bell + Time | Uptown | dress | A sundial stands beside the bell tower's spot and shows the hour, moving up onto the bell tower later; tap it to skip to dawn or dusk. |
| Energy | Spark + Wind | Everywhere | law | Glowing lines pulse through rock and soil; from now on a stronger clash sends a ripple of light across the ground. |
| Festival | Music + Village; Feast + Music | Village green | law | Bunting goes up; every tenth discovery now starts a street party. |
| Robot | Engine + Folk; Factory + Life | Works slope | life | A boxy robot joins the folk, waves back a little late and waters the flowers. |
| Peace | Love + Village | Everywhere | law | White doves circle the island for good; wolves lie down beside sheep and the dragon lands in the square. |
| Civilization | City + Story | Everywhere | law | Every light, bell, ship and creature joins one slow parade around the island. |
| New World | Rocket + Civilization | Sea | site | The rocket carries a seed over the horizon, and a small bare rock rises there under its own dawn. |

**Materials** (11)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Glass | Sand + Fire | Home | scatter | Sea-glass pebbles glitter round a knee-high glass arch on the beach; every house built later has shining windows. |
| ◆ Brick | Mud + Fire; Mud + Sun; Clay + Sun | Home | site | A neat brick stack and a half-laid garden path appear beside the lake. |
| Clay | Mud + Sand | Long beach | terrain | An orange bank is exposed at the river bend. |
| Timber | Tree + Tools; Tree + Folk; Forest + Tools | Deepwood | site | A log pile and sawhorse at the forest edge; houses gain porches and shutters. |
| Cloth | Sheep + Tools; Sheep + Folk | Village green | dress | A long washing line flaps beside the workbench; bright awnings appear on buildings as they arrive. |
| Pottery | Clay + Fire; Clay + Kiln | Long beach | dress | A row of big pots stands behind the beach; smaller ones, planted with flowers, appear at every door. |
| Paint | Flower + Clay; Rainbow + Clay | Home | dress | Paint pots and a striped fence appear by the lake; every wall, now and later, takes a colour from this island's palette. |
| Paper | Timber + Water; Marsh + Tools | Deepwood | site | Sheets dry on racks beside the river and paper lanterns hang between trees. |
| Bread | Grain + Fire; Grain + Kiln; Grain + Mill | Village green | site | A domed bakery oven smokes in the village and folk carry loaves home. |
| Metal | Ore + Fire; Ore + Kiln; Ore + Coal | Works slope | site | A forge with an anvil rings beside the kiln; gates, hinges and rails turn to metal. |
| Gold | Ore + Sun | Works slope | dress | Bright nuggets and a gold seam gleam at the mine mouth; later roof tips and the bell catch the light too. |

**Machines** (14)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| Tools | Folk + Stone | Village green | site | A workbench with hammer, saw and pick; folk start carrying tools and repairing things. |
| Wheel | Timber + Hill; Timber + Stone; Timber + Tools; Stone + Tools | Village green | site | A great wheel rolls down the hill, wobbles, and comes to rest by the workbench. |
| Cart | Wheel + Horse | Meadow | life | A horse and cart carries whatever was made last from the Works to the Vale. |
| Boat | Timber + Ocean; Timber + Lake | Long beach | life | Two rowing boats bob at a small jetty and go fishing by day. |
| Ship | Boat + Cloth; Boat + Wind | Sea | life | A tall ship with patched sails circles the island and anchors at night. |
| Kite | Cloth + Wind | Meadow | life | Three kites fly over the meadow, held by whoever lives here. |
| Bell | Metal + Wind; Metal + Music | Uptown | site | A bell tower at the edge of the village rings at dawn and on every discovery from now on. |
| Lens | Glass + Glass; Crystal + Glass | High crag | site | A big brass lens on the hill; pressing it zooms the camera into a random folk's day. |
| Engine | Steam + Metal; Steam + Tools | Works slope | site | A brass steam engine thumps beside the forge and drives a belt. |
| Train | Engine + Road | Everywhere | life | A toy train loops from the Works through the Vale to the harbour. |
| Radio | Electricity + Music; Electricity + Crystal | High crag | site | A mast on the hill blinks red; tapping it changes the music's mood. |
| Balloon | Cloth + Fire | Sky | life | A striped hot-air balloon drifts round the island; tap to ride along. |
| Plane | Engine + Bird | Sky | life | A round little plane loops, trailing a ribbon. |
| Rocket | Engine + Stars; Plane + Stars | Far point | site | A rounded red rocket stands on a pad on the far point; tap for a launch countdown. |

**Town** (16)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ House | Brick + Folk; Timber + Folk | Home | site | The folk carry bricks from the stack and a house builds itself on the lakeside, with a smoking chimney. |
| Road | Brick + Wheel; Stone + Wheel | Everywhere | terrain | Paved roads link every built place; new buildings connect themselves. |
| Bridge | Timber + River; Stone + River | Home | site | A humpback bridge crosses the river and folk begin to use both banks. |
| Village | House + House; Family + House | Village green | evolve | The first house gains five neighbours round a square; the first stays as it was built. |
| Tower | Brick + Hill | High crag | site | A lone watchtower stands on the hill with a flag. |
| Mill | House + Wind | Meadow | site | A windmill turns on the rise above the plots, faster in a storm. |
| Market | Cart + Village | Village green | site | Striped stalls fill the village square with whatever the island produces. |
| Harbour | Village + Ocean | Harbour point | site | A stone quay replaces the jetty; boats and ships now dock there. |
| Lighthouse | Harbour + Fire; Tower + Lamp | Harbour point | site | A striped lighthouse on the front-left point sweeps its beam over the sea. |
| Observatory | Lens + Stars | High crag | site | A domed observatory opens on the crag and draws lines between the stars. |
| Library | Book + House; Book + Village | Uptown | site | A round library with a tall window; tapping it replays any discovery. |
| Factory | Engine + House | Works slope | site | A saw-tooth roof with three chimneys; its crates feed the train and market. |
| Theatre | Music + House; Story + Village | Uptown | site | An open-air stage where folk replay stories at dusk. |
| Town | Village + Road; Market + Village | Uptown | evolve | Two- and three-storey houses rise along the roads; the old village stays as its centre. |
| City | Town + Electricity; Factory + Town | City shelf | evolve | New land rises behind the Works and fills with towers that step up toward the back. |
| Skyscraper | City + Glass | City shelf | site | One glass tower rises over the city, with clouds reflected in it. |

## 16. Risks and open choices

| Risk | Early test | If it fails |
| --- | --- | --- |
| The clash is not fun enough | Milestone 1, OrcDev on a phone | Stay and tune; nothing else matters until it is |
| The Ring is slow with 100+ items | Milestone 1, all 131 names | Two rows of smaller tokens; then a pull-up shelf, still in 3D |
| The full island is a mess or too slow | Milestone 3, grey boxes | Fewer moving things, then merge minor sites; cut discoveries last |
| Code-built models look cheap or alike | Milestone 2, dragon, whale and horse | Animals from CC0 packs, recoloured to the palette |
| Fixed places feel impersonal | Milestone 2 playtest question | Let players nudge or swap houses within a plate |
| Oddities are filler | Milestone 5, first 40 | Ship fewer, or none; the game is complete without them |

**For OrcDev to decide:**

1. Approve this plan, or ask for changes.
2. Art direction. Recommended: faceted low-poly toy diorama.
3. AI combos. Recommended: ship the prepared Oddities, and decide on live AI after release.
4. Placement. Recommended: things find their own place on the island, with free arranging on the islets only.
