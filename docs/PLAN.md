# Mighty Creation: the plan

Status: approved by OrcDev on 2026-12-23, written 100% in Blood. The game is public and grows with every push to `main`. This document is the source of truth for builders; section 9 says how we build and section 13 says in which order it was planned. The finds after the first 140 items are in `docs/MORE.md`.

Contents: [1 The game](#1-the-game) · [2 Playing it](#2-playing-it) · [3 The island](#3-the-island) · [4 What the island asks for](#4-what-the-island-asks-for) · [5 Oddities](#5-oddities-the-ai-made-layer) · [6 Art](#6-art-direction) · [7 Sound](#7-sound) · [8 Architecture and data](#8-architecture-and-data) · [9 Engine, tools and building in Blood](#9-engine-tools-and-building-in-blood) · [10 Performance budget](#10-performance-budget) · [11 Saves](#11-saves) · [12 Costs](#12-costs-accounts-and-money) · [13 Roadmap](#13-roadmap) · [14 Slice recipes](#14-the-vertical-slice-recipes) · [15 Core tree](#15-the-core-tree) · [16 Risks and open choices](#16-risks-and-open-choices)

## 1. The game

You hold two chunky things above a small dark island and smash them together. If they make something new, it bursts out, drops onto the island, and the island changes for good. You begin with Water, Earth, Air and Fire on a bare rock before sunrise. You end with forests, a city, a dragon asleep on a volcano and three hundred people, and then the island goes on growing: a town on the sea, hills under glass, islands in the clouds, a moon with gardens, and a golden ring round it all for sixteen hundred.

**The loop:**

1. Combining makes land and homes. New land rises from the sea when something needs it.
2. Homes bring people. You see them arrive by boat, move in and walk about.
3. More people outgrow what the island has: food first, then warmth, water, cleanliness, culture and more. The next boats wait out at sea, and one small object shows what is short.
4. That shortage is your reason to combine. Invent the farm, and people pour in until the farm is too small. When the island is full it turns to a new era, with new land, new homes and new needs.

Four rules make this its own game. When a decision is unclear, choose what serves them.

1. **The island is the collection.** There is no book, list or gallery of icons. To see what you have made, look at the island.
2. **Some discoveries switch on a law of the world.** Before Sun it is always twilight. Before Wind nothing sways. Before Ocean the island stands in fog. Before Time there is no night. Music gives the soundtrack its melody.
3. **Nothing you made is ever erased, and nothing ever gets worse.** Things grow and get neighbours, but one of every discovery stays visible forever. People never leave, starve or fall ill for good.
4. **The island asks for things.** Hints are small scenes in the world: a dry hollow, a person holding an empty bowl. There is no hint button in a menu and no row of meters.

**Size (since 2026-12-24):** 255 things to have: the 4 elements and 251 discoveries, from 452 working pairs, all made by hand. 12 needs that keep growing across ten eras, and up to 1,600 people. 40 AI-made extras (Oddities) sit beside this set and never inside it. The first plan had 136 discoveries, 251 pairs, 9 needs and five eras; sections 14 and 15 are that tree. The 100 finds after it are in `docs/MORE.md`, the last 15 under "The five ages after Stars" in section 4. Where a number here and one in `content/` differ, `content/` is right.

**Not in version 1:** accounts, multiplayer, purchases, ads, app-store builds, translation, free building on the main island.

**Original work rule:** recipes, names, hints and models are written for this game. Do not consult or copy another game's recipe list, text or art. Common-sense pairs (earth and water make mud) will overlap with the genre; that is fine.

## 2. Playing it

### The first minute

A new player sees, without a word to read: the bare rock in the dark sea, far off; the light coming up a little while the camera glides in; MIGHTY CREATION falling into place in stone letters, and crumbling; then the Ring, and Air, Earth, Fire and Water dropping onto it one after another. All four lie there 4.4 seconds after the first picture. **Any touch or key skips the rest and already counts:** a finger on a token takes it.

- **The invitation.** Until something is found, and only while the hands are empty, two neighbours on the Ring hop together, twice in every 4.6 seconds. Each time it is another pair, so it shows what to do and is no hint at what to make. (Until 2026-12-23 pale likenesses of them met in the air.)
- **The first find.** The island goes darker while the two melt together, the camera comes closer, and where the new thing lands a wave of light runs over the whole rock. Only then does the counter appear, with its bump. The Hint button waits for it too, or for 25 seconds without a find.
- **It never plays again** for anyone with a save or a link. They see their island at once: the camera eases back a little, and the people turn round, wave and hop. A new island from the settings has the elements dropping in, without the title.
- With reduced motion nothing flies or falls: and the title fades in and out.

### When nobody touches anything

After 12 seconds the counter and the buttons step back to about half strength, and after 40 the Ring sinks until only the tips of its tokens look out, the Charm slides aside and the island comes down into the free room. Any touch, movement of the mouse or key brings everything back in under half a second. Nothing steps back while something is held, a message shows or the settings are open, and never in the plain list. The buttons never step back for players who asked for more contrast.

### Where crafting happens

**Decision: in the air directly above the island, in the same view.** Held objects float on a plane between the camera and the island, so the thing you make falls straight into the place it changes.

Rejected: a separate altar or table (you would look at the table, not the world, and need a camera cut for each reveal); crafting on the ground (objects are too small on a phone, and hide behind trees and houses).

### Reaching 100+ items on a phone: the Ring

A floating stone ring circles the island. Its near edge fills the bottom quarter of the screen and carries your discoveries as real 3D objects that wobble and knock together. It stays fixed to the camera, so it is always under your thumb.

- The Ring shows **everything found, or one family at a time**. Swipe to spin it. Tokens are at least 64 CSS px wide, so five fit across a 390 px phone. **Each visible token has its name under it**, because nobody can tell Dream from Story by shape alone.
- Below the tokens, twelve stones in two rows of six choose the family. They come up with the seventh thing found: before that everything is in sight anyway. Each is at least 58 x 48 px and faces the camera flat. They are Recent, All and the ten families: Water, Stone, Sky, Fire, Green, Creatures, Folk and Ideas, Materials, Machines, Town. The largest holds 16 items and each family loops, so any item is at most one tap and two swipes away. The recipe check fails if a family passes 16. On a laptop the stones sit in one row. In a window under 560 px high, as a phone held sideways, stones, tokens and corner buttons are smaller, so the island keeps more than half of the picture. The Ring stands on a soft shade of its own, so whatever lies behind it stays quiet.
- **Recent is the first stone, and what the Ring shows when the game opens and after Reset** (OrcDev, 2026-12-24). It holds everything found, in the order it was found: the four elements, then the rest from the oldest to the newest. A new find joins at the end and the Ring glides there. It goes round, so the newest is one flick to the left of the elements, and an empty place marks where it begins. Finds from before 2026-12-25 have no order in the save; they stand after the elements in the order of the item table. As soon as one row is not enough it has two rows of smaller tokens, except in a window under 560 px high: about 12 items are in sight on a phone and 26 to 38 on a desktop. A flick glides further too, and quick ones the same way add up, so three reach any of 252 things. Once it is three screens long a row of dots stands under the tokens: those of what is in sight are lit, like a scroll bar, and a finger slides along them from the first finds to the newest.
- **All is the second stone**: the same things from A to Z, so whoever knows a name knows which way to swipe. With 24 items or more a line of first letters stands under the tokens: tap or slide along it, and the Ring turns to what begins with that letter. A discovery made while All is open appears there, and the Ring turns to it. Plain list mode has the same Recent, first and open, and the same All.
- The four elements lead their own families (Water, Stone, Sky, Fire). A discovery made while a family is open opens Recent.
- The Ring is never quite still. A new thing hops into its place, a hint makes its token hop, and now and then one hops for no reason (not with reduced motion).
- A family with nothing in it yet shows a question mark on a darker stone: there is something to find, but not what.
- **Resting items.** When everything an item can still make has been found, it stands a little smaller and quite still, at the end of its family, but upright and lit, so that it is known at a glance (OrcDev, 2026-12-24). In simulation this cuts the crafting set from 114 items to about 34 late in the game. Once all 136 discoveries are made, every token is at its full size again.
- **The Charm** sits on the Ring's left shoulder: one small object that shows what the island is shortest of, and how many people live there (section 4).
- **You can also take things from the island.** Press and hold any placed thing for 250 ms and a copy lifts into your hand. A short tap only pokes it.

Rejected: a scrolling side list (the 2D game again), and island-only picking (you cannot pick up Wind, and houses hide each other).

### Controls

| Action | Phone | Laptop |
| --- | --- | --- |
| Quick clash | Tap one token, tap another: they fly together | Click, click |
| Hand clash | Drag a token up, let go and it hovers; drag another into it. Two thumbs work too | Same, with the mouse |
| Put back | Flick down to the Ring, or tap Reset (shown while items are out) | Flick down, click Reset, or Esc |
| Put one back | Double-tap it in the air: only that one goes, the other stays. The first tap still acts at once: with two waiting it draws the thing back for 0.3 s before they slam, so the second comes in time. On the Ring every tap takes, so two taps there use a thing twice | Double-click it, or Backspace for the last one taken, also in the plain list |
| Look around | One-finger drag on empty space; pinch to zoom | Drag; wheel |
| See the whole island | Pinch right out | Wheel out, or Home |
| Come closer | Pinch, or tap twice on the spot | Wheel, pinch on the trackpad, or double-click the spot |
| Begin a new era | Lift the glowing Keystone, then smash it down. Two taps also work | Same, with the mouse. With the keyboard, Tab to its button when it is ready |
| Find an item | Family stone, swipe | Type its name: the Ring spins to it, Enter picks it up. Or the arrow keys: left and right along the Ring, up and down for the family |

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
| Makes nothing | The objects bounce apart with a dull knock and a dust puff, shake their heads for a moment (not with reduced motion), and stay in the air. From then on, holding one dims the other, so no one repeats a dud. As soon as a third thing is picked, in whatever way, the two fly home as after a double tap and the third waits alone (OrcDev, 2026-12-25). Two that made an Oddity do the same. One that a finger holds stays. Whoever picks a third while two are still on their way to each other, or in the moment they meet, gets it beside them: nobody else meets those two, and it waits for the one after it |
| Waiting on live AI (milestone 7 only) | The two circle each other in a swirl. You can keep playing; the answer drops in when it is ready. After 6 s it becomes a normal bounce and the pair is not marked as a dud |

## 3. The island

### How things get their place

**Decision: an authored map for everything with a location, and rules for everything there is a lot of.** Buildings, homes and landforms have one reserved spot each. Trees, grass, rocks, flowers and people are scattered by rule from the save's random seed, so two islands share a layout but differ in detail, house colours and faces. When starting a new island the player can shake it to reroll those before the first clash.

Rejected: rules only (100+ objects without composition become a junk pile); player placement (it slows every discovery to a chore, and a phone finger is a poor building tool). The Oddity islets in section 5 are the place for free arranging.

**Every discovery is one of seven kinds of change:**

| Kind | Meaning | Count |
| --- | --- | --- |
| terrain | Raises, floods or recolours the ground | 16 |
| site | Builds one thing on its reserved spot | 50 |
| scatter | Adds many small things by rule | 9 |
| evolve | Turns part of a place into its next stage | 3 |
| dress | Adds a detail to things already there, now and later | 12 |
| life | Adds something that moves | 23 |
| law | Changes how the whole world behaves | 23 |

**Things with no body** (steam, energy, time, music, love, dream) are laws. They change what everything else does, and their reveal shows it at once: Stars forces a six-second dusk, Energy sends a ripple through the grass. A law must be visible or audible within 1.5 s with the camera where it is.

**Every discovery has a part that needs nothing else.** Order is free, so Gold may come before there is a roof to gild; it still shows as a seam at the mine. A test walks 500 random orders and fails if any discovery changes nothing when it is made.

### An island that keeps getting bigger

The island is made of plates that rise out of the sea and join up. Three things raise land, and nothing else does:

- **A discovery that needs room.** Volcano raises Crag, Farm raises Meadow. If the new land would stand apart from the rest, the land between rises with it, so the island is always one piece.
- **A new era.** Four plates are home quarters. No discovery needs them; only a new era raises them, so every Turning is certain to bring land.
- **An age after Stars.** Its home quarters rise as always. Beside them rises the land its three finds stand on, or that land comes earlier, with the first of them: a recipe works in any era.
- **Open country, with an era.** Nine plates have no homes and no finds: beaches, a lake, woods and fields, where people spend their time. Each rises with its era as soon as the plate it joins stands, and never raises another. They bring no beds, so eras, people and supplies are what they were without them (`country_era` in `content/plates.blood`; the 1,000 worked-out islands prove it).

This is how big it gets for a player who follows the shortages about half the time (middle of 300 simulated games):

| Moment | Discoveries | Land compared with the start | Of it open country | People |
| --- | --- | --- | --- | --- |
| Start | 0 | 1 x | - | 0 |
| First people | 7 | 1.1 x | - | 3 |
| Second era, Clay | 15 | 4.5 x | 1 x | 25 |
| Third era, Bells | 28 | 11 x | 4 x | 70 |
| Fourth era, Brass | 59 | 17 x | 6 x | 131 |
| Fifth era, Stars | 84 | 21 x | 7 x | 210 |
| Everything found, before the ages after Stars | 136 | 23 x | 7 x | 300 |
| With the four plates of `docs/MORE.md` | later updates | 27 x | 7 x | set by the update |

The start is 19 x 19 units; with everything found the island is 117 across and 106 deep. The rows between are rounded: the first four plates of open country depend on which others stand.

Sizes are measured along the shoreline, including the rounded joins between plates; the bare plate circles alone add up to 21 times the start. One unit is about one stride of a peg-person; a house is 1.7 units wide. +z faces the camera. Positions are starting values, to be tuned in milestone 3. A script has checked them: no two plates overlap by more than 2 units, each touches the one it is joined to, and every building and home fits with clear space around it.

| Plate | Centre x, z | Radius | Joined to | Raised by | Holds |
| --- | --- | --- | --- | --- | --- |
| Home | 0, 0 | 10 | - | There from the start | Mud, Magma, Steam, Sand, Hill, Lake, Stone, Glass, Lightning, Sprout, Flower, Brick, Folk, House, River, Turtle, Hearth, Dream, Bridge, Paint, Book, Garden, Feast, Statue |
| Crag | -2.5, -16.5 | 7.5 | Home | Its first discovery | Volcano, Geyser, Dragon |
| Grove | -16, -1 | 7 | Home | Its first discovery | Tree, Marsh, Frog, Herbs, School |
| Long beach | -11.5, 11.5 | 7 | Home | Its first discovery | Salt, Clay, Boat, Pottery, Soap, Bath |
| Village green | 15, 10 | 9 | Home | Its first discovery | Bee, Dog, Cat, Family, Love, Story, Tools, Wheel, Cloth, Bread, Village, Market, Festival, Well, Canal |
| Meadow | 16.5, -7 | 9 | Home | Its first discovery | Sheep, Horse, Cart, Kite, Farm, Grain, Orchard, Honey, Mill |
| Low cottages | 1.5, 16.5 | 7.5 | Home | **The Clay era** | 7 homes |
| High crag | -17.5, -19.5 | 9 | Crag | Its first discovery | Mountain, Snow, Ice, Aurora, Waterfall, Cave, Crystal, Fossil, Tower, Lens, Observatory, Radio |
| Deepwood | -30.5, -5.5 | 9 | Grove | Its first discovery | Forest, Mushroom, Deer, Wolf, Timber, Paper |
| Works slope | 10, -24 | 8.5 | Crag | Its first discovery | Coal, Kiln, Ore, Metal, Gold, Electricity, Engine, Factory, Robot |
| Harbour point | -24.5, 16.5 | 8 | Long beach | Its first discovery | Harbour, Lighthouse, Hospital |
| Uptown | 33, 9 | 9.5 | Village green | Its first discovery | Bell, Clock, Library, Theatre, Town |
| Dunes | 32.5, -9 | 8 | Meadow | Its first discovery | Desert, Cactus |
| Bell quarter | 12.5, 27.5 | 9 | Low cottages | **The Bells era** | 9 homes |
| Brass terraces | 30, 27 | 9.5 | Bell quarter | **The Brass era** | 11 homes |
| Star gardens | -34, -25.5 | 10 | High crag | **The Stars era** | 9 homes |
| City shelf | 28, -30 | 11 | Works slope | Its first discovery | City, Skyscraper, Park |
| Far field | 46.5, -3.5 | 7.5 | Dunes | Its first discovery | Greenhouse, Sunfield |
| Far point | 44.5, -26 | 7 | City shelf | Its first discovery | Rocket |
| Sandy bay | -8, 27.5 | 8.5 | Low cottages | The Clay era | The beach: bathing, towels, sand castles |
| Fisher shore | -13.5, 43 | 8.5 | Sandy bay | The Bells era | A green headland: fishing, small boats |
| Quiet lake | -48, -6 | 10 | Deepwood | The Clay era | A lake with reeds, paths, ducks |
| Old forest | -51, -24 | 8.5 | Quiet lake | The Brass era | Tall trees, a camp, deer |
| High meadow | -15, -36.5 | 9 | High crag | The Bells era | Grazing and a view, behind the mountain |
| East fields | 49, 10 | 8 | Uptown | The Brass era | Fields, hay, a pond |
| Green shore | 21.3, 40.5 | 7.5 | Bell quarter | The Bells era | A lawn by the sea for picnics |
| South sands | 38.5, 42.2 | 8.3 | Brass terraces | The Brass era | A second beach, dunes, tents |
| Cape | 28.4, 53.1 | 7.5 | Green shore | The Stars era | The tip that boats go round |
| Station side | 47, 27.5 | 9 | Brass terraces | Only finds of `docs/MORE.md` | Station, Mall, Museum, Hotel ... |
| Power hill | 4.5, -40 | 9 | Works slope | Only finds of `docs/MORE.md` | Power plant, Quarry, Water tower ... |
| Airfield | -40.5, 17 | 9 | Harbour point | Only finds of `docs/MORE.md` | Airport, Stadium |
| Promenade | 2, 40 | 9 | Bell quarter | Only finds of `docs/MORE.md` | Pier, Pool, Funfair, Cinema ... |

Cart tracks lead onto every beach, round the lake and over the fields, so people and carts get there; the last four plates have their first streets ready.

Nothing tall stands on Sandy bay, Fisher shore, Green shore, South sands and Cape: the towns are behind them. The water in front of the quay, between Harbour point and Fisher shore, stays open for ships.

Low things go in front and tall things at the back, so nothing hides behind anything important.

**A rising, as a moment (about 4 s).** The new thing falls into the sea off the shore. The water there darkens and bulges, and there is a low rumble. The camera eases back until the whole island and the new spot are in view. Land heaves up with water pouring off it and the beach stretches across to meet it. People run to the new shore. Then the new thing pops up in its place and grass runs over the fresh ground. You can keep crafting throughout, and touching the view takes the camera back. When several plates rise together they come up in one movement.

**Land of the five ages after Stars** (OrcDev, 2026-12-24: "make island even more magnificent and bigger when we go to new eras"). Each is clearly bigger than the last and has one landmark that can be seen from anywhere. Where exactly it lies is in `content/plates.blood`.

| Plate | Name | Holds | Raised by |
| --- | --- | --- | --- |
| 32 to 34 | Lagoon town, net islets, gate islets | 14 stilt houses on boardwalks round a lagoon, the sea gate | **The Tides era** |
| 35 | Atoll | Atoll | Its find |
| 36, 38 | Glass hill, orchid terraces | 16 glass houses on terraces, the garden tower | **The Glass era** |
| 37 | Fern hill | Monorail, Sky Garden | The Glass era, or its first find |
| 39 | Biodome isle | Biodome | Its find |
| 40 to 43 | Cloud town, orchard cloud, mill cloud, sky steps | 16 round white houses on floating islands | **The Clouds era** |
| 44 | Sky island | Sky Island | Its find |
| 45 | Castle cloud | Cloud Castle | The Clouds era, or its find |
| 46, 49 | Launch coast, tranquil shore | 18 domes and rocket towers on the coast | **The Moons era** |
| 47 | Crater shore | Space Lift | The Moons era, or its find |
| 48 | The Moon | Moon Garden, low in the sky beside the island | The Moons era, or its find |
| 51 to 53, 55 to 57 | Golden ring | 24 golden terraces, far out, round everything | **The Suns era** |
| 50, 54 | Golden ring, behind and in front | World Tree, Mighty Creation | The Suns era, or its find |

The other new finds need no land: Submarine and Sea Dome are in the sea, Airship, Space Station and Little Sun in the sky.

A home quarter holds no find and no find raises one, so every Turning is certain to bring land. The landmarks of Tides and Glass come with the Turning. Those of Clouds, Moons and Suns are finds (Cloud Castle, Space Lift, World Tree): the Turning brings the giant sight they belong to and a modest beginning on it (a gate and first walls, the lift's base with its cable, a young tree), which is named nowhere and never a sign that something is missing. The find makes it the giant.

**Room for later updates.** Which plates stand is one 64-bit number, so there may be 64 of them (32 until 2026-12-24). An item id is one byte and 255 means none, so with 255 items the collection is full: later updates bring land, homes and life, not finds.

**What a bigger island must not break:**

| Concern | Answer |
| --- | --- |
| Places already there | A plate or spot never moves or shrinks. The one exception was 2026-12-23, when homes and buildings moved to real streets. New content gets new plates or free lots |
| Old saves | A save stores what was found and the era, not where things are. A test opens every saved example from every earlier version and fails if anything moved, disappeared, or if fewer people live there |
| The hand | Crafting floats in front of the camera, not over a fixed spot, so its size and feel never change |
| The camera | Two views. The **working view** follows what you last changed: 70 units across on a laptop; on a phone 31 with up to 30 people, moving out slowly to 45 with 120. While the whole island is about that small, it shows the whole island instead. On a phone it lies over the homes and always keeps the Keystone and the newest find in the picture, with the mountains and towers in the picture and the front shore behind the Ring. Pinch out for the **whole-island view**, which fits the island at any size. Zooming goes before everything else: it begins with what is seen now, stops whatever the camera was about to do, and what a tap would say waits 0.35 s and is not said when a second touch, a zoom or a drag follows. While somebody zooms or drags, and 1.5 s after, nothing says anything by itself. Only the Charm, the sign over people who are short, an Oddity and the Hint button answer a tap with a sentence |
| A phone screen | Working view first. In the whole-island view, people become dots and districts read by shape and colour: tents, thatch, blue roofs, brick, white towers |
| Things landing far away | The camera glides there in 0.6 s, and only when the spot is off screen |
| Speed | Cost follows what is in view. Plates out of view are skipped, and distant ones use a simpler version (section 10) |

### The people

**One rule sets the number: people keep arriving until the scarcest thing runs out.** Every need has a supply, counted in how many people it can serve. The island holds as many people as its smallest supply allows, up to what the current era can hold (section 4).

`people = the smallest of: rooms, food, warmth, water ... for the needs of this era, and the era's limit`

- **Rooms come from homes and land.** A lean-to sleeps 6. House adds 5. Once House is found, every plate raised by a discovery gets a homestead for 4. Village adds 24, Town 36, City 60, Skyscraper 24. The four era quarters add 21, 36, 55 and 63.
- **So a growing island always outgrows something.** More homes mean more mouths; a farm that fed the village cannot feed the town.
- **The number only rises.** Supplies never shrink, and an era can only turn when the island is full. In 2,800 simulated games the number never fell once. The finished island holds 300 people in 74 homes and towers.

**How many are drawn.** Up to 240 on a laptop and 120 on a phone. Until the fourth era that is everyone who lives there. After that a phone draws the people nearest the camera first, and lit windows stand for the rest. A person is a small toy figure with a face, hair or a hat, arms, legs and the clothes of the era (OrcDev, 2026-12-23): up to 600 triangles close up and at most 200 far away, drawn in four batches, and one more for the rods, spades and balls of those who use them. So 120 people cost about 20,000 triangles on a phone. The vertex shader swings the limbs and dyes skin, hair and clothes, so no two look alike. They throw a soft blob, not a real shadow.

**What they do.** Each person has a home and a place they go: the farm, the well, the school, the forge, the bench by the lake. They hop there, stay a while, meet someone, and go home. Farmers wear a basket, children trail behind, somebody always jumps when you look at them. After Time is found they wake at dawn, gather at dusk, and most go indoors at night while windows light up. New places are visited within seconds of appearing.

**How you see growth:** boats unload newcomers with bundles; dark windows light one by one; grass wears into paths between homes; queues, crowds and washing lines get longer; footsteps and chatter grow in the sound mix; each quarter keeps the look of its era, so the island reads like tree rings, from thatch by the lake to white towers at the edge.

### The town

Decided by OrcDev on 2026-12-23: more detail in everything, and towns as in a city builder. Houses stand **along streets**, not alone on a lawn. The look stays the toy diorama; what becomes real is the layout, the proportions and the detail. For this, homes and buildings moved **once**, on 2026-12-23. Since then a place never moves again.

**The map is authored**, in `content/town.blood`: corners, streets between them, and lots along the streets. All 74 homes and every landmark on land stand beside a street and look at it (`yaw` in `HOME_SLOTS` and `SITE_SPOTS`). A script drew the map; tests check that all streets hang together and that nothing stands on a street or on something else.

| Quarter | Streets | Feels like | Fills up between |
| --- | --- | --- | --- |
| Home | Lanes round the lake, one to every neighbour | The old village: crooked, open, lots of green | 12 and 110 people |
| Village green | A main street and lanes round the green and the market | A market village | 18 and 120 |
| Low cottages | Bent lanes, deep gardens | Cosy cottages | 24 and 100 |
| Uptown | An avenue and four streets: two rows of blocks | The market town, with inns and shops | 62 and 220 |
| Bell quarter | Four crossing streets, houses wall to wall | An old town in timber | 66 and 190 |
| Brass terraces | An avenue and three streets | Brick terraces | 126 and 270 |
| City shelf | A grid of seven streets, the park in one block | Downtown: the tallest in the middle, lower toward the camera | 90 and 300 |
| Star gardens | An avenue in a ring round a green | White towers in gardens | 205 and 300 |
| Works slope, Harbour point | A works road, a quay road | Warehouses and yards | 34 and 210 |
| All others | One lane through, a few lots with much room | Hamlets, farms, woods | 18 and 300 |

**Streets.** A street is there as soon as both its plates have risen and people live on the island. Its place never changes, only its surface:

| Surface | From | Looks like |
| --- | --- | --- |
| Path | Embers | A trodden strip with ragged edges |
| Dirt | Clay | A lane with two wheel ruts |
| Cobbles | Bells, or as soon as Road is found | Round stones, a gutter |
| Paved | Brass, with Road | Kerbs, and pavements on both sides |
| Marked | Stars, with Road | Smooth and wide, with lines and zebra crossings |

Each quarter keeps the character of its time: Low cottages and the country lanes stop at cobbles, Village green and Bell quarter at paved.

| Kind | Whole width | Carriageway | Traffic |
| --- | --- | --- | --- |
| Lane | 1.0 | 0.66 | One cart; the other waits |
| Street | 1.6 | 1.06 | Two ways |
| Avenue | 2.0 | 1.32 | Two ways, and trams |

**Lots.** A lot has a kind, a front (`yaw`), a size, the most storeys it may have, and `from_people`: the building goes up when so many people live here. People never leave, so a building never disappears either. Lots fill from the middle of each quarter outward, so every town has a dense heart and thins out into fields. Cottage, row house, shop, inn, workshop, warehouse, office and garden are nobody's home: they change no supply. A new building rises on its lot in a small scaffold, with dust. A phone leaves the 30 lots marked `spare` empty, draws streets without their smallest lines, and gives houses simpler shadows. Ten lots (`KEPT_LOTS`) stay gardens, free for finds that may come (docs/MORE.md).

**How it reads from the normal camera.** Each quarter has a lead colour for its roofs: Uptown red and orange, Bell quarter blue, Brass terraces green copper and brick, City shelf light with roof gardens; Home and Low cottages have only small houses. Houses on the camera's side of a street are low (`floors: 1`), so the street shows as a line. Each dense quarter has a green or two in its middle (`SQUARES`). Where a town meets the beach a low sea wall with a walk and steps closes it (`world/seawall.blood`), once it has cobbled streets; along the railway the track's own edge does that.

**The railway and the harbour** (`content/railway.blood`). One round track of 300 units runs along the outer edge of the towns, past Works slope, Meadow, Uptown, Brass terraces, Bell quarter, Harbour point and Star gardens. Its rails lie at one height: just above the ground on land, on a viaduct over water. It meets only two streets, on the level. Five stations stand beside it, a siding leads behind the Factory, and the quay with two piers lies on the front shore of Harbour point. Nothing grows or stands on its bed, `RoadNet.on_road` sees to that.

**What nothing may stand on:** a street over its whole width plus 0.1, the three free circles of the Home ground, the Keystone and the place in front of it, and the three free places in front of the lake. Lots are kept low where something behind them must stay in view.

**Who builds what**

| Files | What | Who |
| --- | --- | --- |
| `content/town.blood`, `world/roads.blood`, `world/town.blood` | The map, the street surface, what stands on which lot, a building going up | Town plan (Opus) |
| `forms/buildings.blood` | Homes, row houses, offices, towers | Models (Opus) |
| `forms/shops.blood`, `forms/traffic.blood`, and the vehicles on the streets | Shops, inn, workshops, warehouses; carts, trams, trains, ships, quays | Traffic (Neon) |
| `world/details.blood`, `world/terrain.blood` | Lamps, poles, pipes, canals, fences, hedges, benches, stalls, street trees, fields, yards | Ground and details (Neon) |
| `world/crowd.blood`, `world/people.blood` | People on pavements, at crossings, in queues and squares | People (Opus) |

**What the others ask the map.** `World.roads` answers: `on_road(plate, x, z, room)`; `open[i]`, whether street `i` of `content.STREETS` is there; `surface(i)`; and `road(i)`, its two ends with the half widths of carriageway and pavement. Streets meet only at corners, so `STREETS` and `CORNERS` are also the graph for finding a way. Drive on the right, a quarter of the carriageway from its middle. Street furniture goes on the outer 0.1 of the pavement, never on a corner.

### Growing without breaking what is there

- **The world is a pure function.** `game.plan(found, era, seed)` returns the whole island: land, homes, people and supplies. Order does not matter. A returning player's island is rebuilt by calling it once, with no replay.
- **Live growth is the difference between two plans.** After a discovery the game calls `game.plan` again, compares, and animates only what changed.
- **Scatter never reshuffles.** Every possible tree has a fixed position and rank from the seed. More trees means going further down the list. A new building only removes the trees standing on its own spot, and they shrink away.
- **An effect that mentions something you do not have yet waits.** If Paint comes before the village, it paints the one house. New houses arrive painted.
- **Something always stays** (core discoveries; Oddities rotate). When the village becomes a town, the first house keeps its original form. Two checks guard this: `game.plan` with any one discovery removed must give a different plan (all 136), and for everything with a body, a picture at a frozen moment must differ too.

### Staying readable

- At most five tall landmarks (2.8 units or more) per plate, counting a cluster of towers as one. The current layout peaks at four.
- In a phone's working view every tall landmark is at least 24 px high and recognisable by outline.
- People as drawn above; animals are capped at 30 on a phone and 60 on a laptop.
- Detail follows distance: grass, flowers and small props fade out in the whole-island view.

### Walk through your city

OrcDev, 2026-12-23: "drop in and go into 3D mode through our city as a person to walk around and look around". Decided the same day: seen **from behind**; you come down by **dragging a little person onto the island, or by a tap**; and it is your own little person, with a red scarf.

- **It is a visit, not a mode with a goal.** Nothing can be made, lost or collected down there, nothing is saved, and it ends with one press (the arrow, or Esc). The view from above is then as it was.
- **The little person waits on the right shoulder of the Ring**, across from the Charm, as soon as people live on the island, and waves now and then. They are away while something is held, an era turns, land rises, the settings are open, and in the plain list.
- **Meanwhile** the Ring, the counter, the Hint button and the Charm leave, and nobody asks for anything. Traffic, trains, weather and the hours go on. Somebody else's island can be walked too.
- **Moving:** arrow keys or W, A, S, D, with Shift to run; on a phone the left thumb is a stick and the right one looks round; a tap on the ground is a way to go. The camera comes round behind by itself, unless the player just looked round.
- **Nobody gets stuck.** One slides along walls, and cannot go into the sea or up a cliff. Without any way out one hops back onto the street.
- **The sun and the moon hang where their light comes from** while one is down there; from above they keep their place on the screen.
- **For less motion** the picture melts instead of flying.
- **Nothing that is not found yet can be seen from down there either:** the walk shows only what stands on the island.
- **Cost:** the limits of section 10 hold in every street. `app/walking_tests.blood` walks a sample of them on each push.

| Step | What it adds |
| --- | --- |
| 1 | Down, walk, look, back |
| 2 | Drag the little person over the island; an umbrella on the way down and up |
| 3 | People greet and step aside, vehicles stop, the bridge can be crossed, and whatever stands before the player is cut away round them; the camera keeps beside the houses, never under their eaves |
| 4 | Real walls, trunks and posts instead of circles, and large finds as far as they really reach at hip height; the town heard from where one stands |
| 5 | Benches to sit on, also in the shelters, by a tap or a button: the camera takes the side where no wall and no crown fills the picture, and keeps the bench's own view as far as it can; and the eye button: a look through one's own eyes and a picture of it, without any buttons in it, which a phone shares and a laptop saves (`OUT_PICTURE`) |
| 6 | Rides. The balloon comes down to a meadow near the town when one waits there, and takes one round; on the train one sits on the roof of the coach and gets off at any station (`world/rides.blood`). The tram and the bus take one along from any stop. In the lands of the new ages (`world/far_rides.blood`, `world/last_rides.blood`): the boats of the lagoon, the Monorail, an airship from the cloud town to the gate of the castle and home, the Space Lift up to the moon, and a golden glider from town to town on the ring. Each comes when one waits where it stops |

**Roofs in the colours of the ages** (25 December 2026). From Tides on about a third of the painted roofs of the old towns take the colour of the newest age: turquoise, living green, pale sky, silver violet, gold. A phone leaves out most of what an age puts on roofs, and from above this is what one sees there. It costs no triangle; `paint_roofs` in `world/age_dress.blood` changes only the colour, so no house rises again.

**At arm's length** (24 December 2026) houses and people show more: curtains, blinds and flowers in the windows, goods and a hanging sign at a shop, a lamp and a number at a door, ivy, an old painted sign or a back door on the bare end of a row, frames and an entrance on the glass towers, and on old fronts something of the newest age. Phone boxes, post boxes, traffic lights, stops, lamps, benches and kiosks show what one expects there (`forms/close_things.blood`). So do six large buildings (`forms/close_finds.blood`): a curtain and a painted scene in the theatre, a sign and glass doors at the hotel. Trees, bushes and hedges get leaves from the facets of their own model and in its colours (`forms/close_leaves.blood`), so a new tree has them by itself. People near the eye have brows, a smile, a collar, hands and laced shoes. `forms/close_up.blood` and `forms/close_face.blood` make it in code from the house's own line and its place, so two houses of one model differ and always look the same again. `draw/close_up.blood` puts the nearest houses into one mesh (11,000 triangles at most on a touch screen, 38,000 on a laptop) and makes it anew after a few steps. The houses of the lands after Stars get the same in the style of each land (`forms/close_lands.blood`): one short list says where their walls, windows and doors are. Walls and cliffs of the land show their stones, read off the ground itself (`draw/close_ground.blood`), so they fit any shape. In the same way ears, leaves and flowers grow out of the folded rows on the fields of the golden ring (`draw/close_rows.blood`). It exists only during a walk, so from above it costs nothing.

It is joined in `app/walking.blood`; `world/walking.blood` knows where one can go and `world/walls.blood` what stands in the way; `stage.Street` is the camera down there.

### The end

New World sends a rocket over the horizon, and a small bare rock rises there under its own dawn. It takes at least 10 steps in a row to reach. After it the island stays open to finish and wander.

Since the ages after Stars the game has two more endings, and they may come in either order:

- **The greatest night.** When Suns is full, the last smash brings night: the signs of all ten eras light up one after another, rockets run round the coast, everything bursts at once, and golden light runs both ways round the ring until it meets.
- **The very last find, 255 of 255.** The view rises until the whole world is in it, golden light runs once more from the sun square to the World Tree, two harps go with it, and the words say "That is everything there is." If Mighty Creation is that find, the view first goes to its square, where it rises.

Then the island is calm: the Hint button is gone, the Keystone asks for nothing, and the lanterns rise every night.

## 4. What the island asks for

Aimless guessing is this genre's main failure. In 600 simulated playthroughs, a random pair works 100% of the time at the start, 7% after 20 discoveries and under 2% after 60. Even with resting items out of the way it is only 3 to 5% for most of the game. So there is always something to aim at: shortages among the people, and a clue from the Hint button. Both are free and need no AI.

### Shortages

**What we take from city builders.** In Caesar III and Pharaoh a house improves step by step as water, food, worship, entertainment and washing reach it. In Anno 1800 each supply you add makes room for more people, and a full house can move up a class. ([Caesar III housing](https://www.teoalida.com/games/caesar3/), [Pharaoh housing](https://strategywiki.org/wiki/Pharaoh/Housing), [Anno 1800 population](https://anno1800.fandom.com/wiki/Population)) We keep the pressure: growth outruns supply, and the shortage tells you what to invent next. We leave out routes, money, workers, stock piles, menus, and houses that slip back.

**A supply is a size, not a store.** A farm feeds 20 more people, for good. Nothing is eaten up and no clock runs. When the island outgrows its food, the next boats wait offshore until you find something better. Nobody goes hungry, falls ill or leaves.

There are nine needs up to Stars, and three more after it. Each starts in one era and keeps coming back as the island grows.

| Need | From | Alone | What answers it | The scene | Floating sign | Every home gets |
| --- | --- | --- | --- | --- | --- | --- |
| **Food** | Embers | 3 | Farm 20, Feast 15, Boat 16, Grain 22, Honey 15, Orchard 27, Bread 38, Harbour 48, Market 52, Greenhouse 75 | Hop round a giant empty bowl that rocks | Empty bowl | Basket |
| **Homes** | Embers | 6 | House 5, Village 24, Town 36, City 60, Skyscraper 24; a homestead for 4 on each new plate | Lie in rows on the grass, hats slid over their faces | Roof with nothing under it | Shutters |
| **Warmth** | Embers | 9 | Hearth 16, Cloth 21, Coal 21, Kiln 18, Lamp 30, Electricity 71, Sunfield 63, Turbine 63 | Pack tight together and tremble, puffing blue | Cold grey ember | Smoking chimney |
| **Water** | Clay | 25 | Well 21, River 23, Pottery 21, Waterfall 36, Mill 42, Canal 57, Engine 74, Ice 33 | Queue from the lake with buckets on their heads, spilling | Upturned bucket with one drop | Water jar |
| **Cleanliness** | Clay | 40 | Soap 22, Bath 34, Herbs 23, Geyser 26, Hospital 67, Park 72, Robot 64 | A few are splashed brown and circled by flies; everyone hops away from them | Muddy hat with flies | Washing line |
| **Culture** | Bells | 70 | Music 27, Story 23, Paint 17, Statue 23, Bell 24, Theatre 51, Festival 53, Fireworks 47 | Sit in a ring round an empty stage, sway out of time, stop | Silent grey drum | Painted door |
| **Carrying** | Bells | 74 | Wheel 19, Horse 22, Bridge 23, Cart 29, Road 52, Ship 46, Train 78 | One wobbles under a crate three times its size and tips over | Giant crate | Little barrow |
| **Learning** | Brass | 131 | Paper 19, Book 28, Library 46, School 44, Observatory 37, Radio 44 | Stack blocks into a tower that falls down, again and again | Toppling blocks | Books in the window |
| **Wonder** | Stars | 210 | Aurora 21, Dragon 23, Rocket 37, Moonbase 33, Peace 38, Civilization 44 | Everyone stands dead still, tilted back, looking up | Unlit star | Small telescope |
| **Animals** | Tides | 330 | Old finds that fly, swim or purr (Cat, Dog, Owl, Seal, Whale ...) 20 each, Atoll 60 | Somebody walks an empty lead round an empty kennel, two kneel and stroke the air, the others call | A paw print | Kennel with a dog that looks out |
| **Greenery** | Glass | 480 | Old finds that grow (Flower, Tree, Forest, Palm ...) 22 each, Biodome 50, Sky Garden 50 | They water a bare pot, kneel, wait and shake their heads | A cracked, bare pot | Window box |
| **Travel** | Moons | 940 | Plane, Balloon, Airport, Station, Tent ... 24 each, Space Lift 80 | They sit on their suitcases, wave at the sky and sit down again | A shut suitcase | Suitcase at the door |

Each number is how many more people that discovery serves. "Alone" is how many manage before you find anything. Every new era also brings 10 more to each need already running, because newcomers bring provisions. Homes are the exception: a new era brings those as a whole quarter.

**An example, from one simulated game.** Food ran short at 3, 55, 140, 155, 171, 229 and 281 people. In between, other things were scarcer: homes at 6, warmth at 35, water at 25, culture at 70 and learning at 131.

**What people call them.** The list, the headlines and the sentences use the same plain word for a need everywhere: Food, Beds, Warmth, Water, A wash, Fun, Help with carrying, Lessons, Wonders, Animals, Plants, Trips (`content/needs.blood`). The names in the table are for us.

**Why nine, and why only three more.** Each sends the player to a different part of the recipe tree, and each has a scene that cannot be mistaken for another. An earlier draft had eighteen. "Plenty" was food again, "Health" and "Fresh air" looked like cleanliness, and "Power" like warmth, so they were merged. Left out: crime, war and fire (they punish), money and taxes (a spreadsheet), and religion (section 5 keeps it out of the game).

### Seeing how the island is doing

**The Charm: one small object that always shows the scarcest thing.** It sits on the left shoulder of the Ring, about 56 px across, in every view. It is a real 3D thing, and it changes: an empty bowl when food is short, a dry bucket when water is, a cold ember for warmth. The number of people is carved under it, and a bar under the number shows how many of those the era has room for that is.

- It **fills up** with room to grow. Just after a good harvest the bowl is heaped. As boats arrive it empties, and at the limit it is bare and rocks gently. So one glance answers "how are we doing, and what is running out?"
- **Tap it** and the camera glides to the people who are short, with a headline, a bar and one plain sentence: "**Food for 33 of 60.** Your Farm helps, but 27 still wait at sea. What else feeds us?"
- When the island is full and ready for a new era, it turns into a small glowing copy of the Keystone.
- Only ever one object. There is no row of meters. Plain list mode shows every supply as text: "Food for 33 and no more", "Water for 46", "Warmth for 35".

**In the world:**

1. **Boats wait offshore**, one to three of them, flying the missing thing as a flag. They are the people who would live here if they could.
2. **People act it out.** Two or three small groups play the scene in the table, one of them always in view. They have arms and legs, so a scene shows what is missing with the whole body: holding out an empty bowl, shivering with arms round themselves, carrying a load on the head; and they hop, tilt, lie down, tremble, spin and crowd together.
3. **One big floating object** hangs over the nearest group, at least 40 px high, because a person is only about 11 px tall in a phone's working view. It is the same object as the Charm. Close up "46/60" stands under it in stone digits: how many have enough, of how many. When a find helps, the sign comes back for a moment and the number runs up to what there is now, green once everybody has enough.
4. **Every home shows it.** Each need gives every home one small thing: a basket, a chimney, a water jar, a washing line. When that need is short, the basket stands empty.

**One at a time.** Only the scarcest thing is ever acted out. After each arrival the island takes a breath: nobody asks for anything until you have made two more discoveries or a minute has passed. If a shortage is ignored for eight discoveries, the acting stops and only the Charm and the boats remain.

**It points without telling.** Hungry people hop around an empty bowl beside rows scratched in bare ground. Tap them for a line of text ("We eat berries every day. Something that grows or makes food would help."). Tap again and one ingredient hops on the Ring. When the answer is more than one step away, the help is always for a step you can make right now.

**Answering one is a small celebration (about 3 s, crafting never stops).** The new thing is carried from door to door on somebody's head, and each home brightens as it passes. The boats race in and people jump off. The Charm fills as far as the answer goes, and a sentence says how far that is ("Water for 100 of 120. The River brings water for 23 more."), or that it is done ("Water for all 120!"). A find that helps something less short is told in the same words, without the celebration, so that nothing seems to go unnoticed. Newcomers bring news, so the next wish starts with its first ingredient already showing. Once in a while two things are equally short; then the boat stays and simply changes its flag.

### People come first, and early

- **They arrive by discovery 16 at the latest.** Most players make them sooner: Folk is three steps from the elements (Lake + Sun makes Life, Life + Mud makes Folk). If 15 discoveries pass without them, a raft drifts out of the fog with three people on it, and Folk counts as found.
- **Nothing people build can come before people.** Before them you can make 58 things, all of them nature: weather, mountains, forest, animals. Wells, towers, lamps, pottery and boats all need a person somewhere in their recipe. The recipe check fails if one does not.

### Eras

There are ten, after a wordless opening with no people at all. The first five are the game as it was planned; the five after Stars follow below. **An era ends when the island is full**, which means every supply has caught up with it.

| Era | Full at | Looks like | Homes | New needs | Land and homes the next Turning brings |
| --- | --- | --- | --- | --- | --- |
| **Embers** | 15 | Mud, firelight, bare ground | One lean-to, then the first house and homesteads | Food, Homes, Warmth | Low cottages: 7 round clay huts at the front |
| **Clay** | 60 | Thatch, pots, gardens, dirt paths | Clay huts | Water, Cleanliness | Bell quarter: 9 tall timber houses |
| **Bells** | 120 | Blue tile roofs, squares, banners, lanterns | Timber houses | Culture, Carrying | Brass terraces: 11 brick homes |
| **Brass** | 200 | Brick, chimneys, lamps, engines, warm haze | Brick terraces | Learning | Star gardens: 9 white towers at the back |
| **Stars** | 300 | Roof gardens, glass, clean light | Towers with trees on top | Wonder | The lantern night, below, then the lagoon |

#### The five ages after Stars

OrcDev played to the end on 2026-12-24 and said: "ages are finishing too early, I finished everything in like 90/240 something like that. make new ages / eras". So five follow.

| Era | Full at | Its land | Homes and beds | New need | Its three finds |
| --- | --- | --- | --- | --- | --- |
| **Tides** | 450 | A town on the sea, in a turquoise lagoon | 14 stilt houses, 8 each | Animals | Submarine, Atoll, Sea Dome |
| **Glass** | 650 | Terraced green hills under glass domes | 16 glass houses, 10 each | Greenery | Monorail, Biodome, Sky Garden |
| **Clouds** | 900 | Islands floating above the sea, with waterfalls | 16 round white houses, 13 each | - | Airship, Sky Island, Cloud Castle |
| **Moons** | 1,200 | A spaceport, and a small moon beside the island | 18 domes and towers, 14 each | Travel | Space Lift, Space Station, Moon Garden |
| **Suns** | 1,600 | A golden ring of land and gardens round everything | 24 terraces, 14 each | - | Little Sun, World Tree, Mighty Creation |

- **One age is published at a time, and only when it is complete.** `content.LAST_ERA` is the newest one anybody can reach.
- **Every find helps.** About 80 finds that answered nothing until Stars answer a need from a certain age on (`Serve.from_era`), and from Tides on every answer serves more in every age (`content.reach`). Numbers up to Stars are what they always were.
- **A shortage leads to the finds of the age first,** when one of them is within three steps. Without that, somebody who follows the shortages would find the Submarine long after Tides.
- **The new finds build on each other**, each age's on those of the age before, and each has two or three pairs. No era opens or closes any of them.
- **Ages never pass in a row.** The stone needs five finds to warm up again, or fewer when little is left: what was left at the Turning, shared out over the ages still to come. So nobody can be locked out either.
- **The lantern night stays the end of Stars.** After it the stone turns to Tides without warming up again. The end of the newest age has a bigger celebration of its own, and a later age can always follow it.

Discoveries at the moment each age begins, middle of 150 simulated games (`content` numbers of 2026-12-24):

| Player | Tides | Glass | Clouds | Moons | Suns | Suns full, of 251 |
| --- | --- | --- | --- | --- | --- | --- |
| Follows every shortage | 104 | 129 | 154 | 177 | 198 | 217 |
| Follows about half | 134 | 163 | 184 | 202 | 213 | 223 |
| Follows one in four | 160 | 186 | 202 | 218 | 227 | 234 |
| Combines at random | 215 | 224 | 234 | 239 | 244 | 249 |
| Avoids every answer | 209 | 223 | 233 | 240 | 245 | 249 |

In all of them everybody finds everything, 1,600 people come, their number never falls, and every Turning brings at least ten. An island that has Stars full and 100 finds turns at once and then needs about 25, 25, 23, 21 and 19 finds; one with 200 stays five finds in each age; one with everything found stays three, which are the three of the age.

**The Keystone** is a standing stone by the lake that rises with the first people. Three gems are set in it. They light one after another as the island fills: a third, two thirds, full.

**The Turning: how a new era begins.** This is meant to be the best moment in the game, and it uses the game's own verb.

When the third gem lights, the Keystone hums, its cracks glow, and people gather round it. Nothing else happens until you want it to; it will wait forever. Lift the stone off the island like anything else. It is heavy, and the light dims a little while you hold it. Then **smash it down on the island.**

| Time | What happens |
| --- | --- |
| 0 s | Impact. A longer freeze than any clash, a deep bell note, the whole island jumps |
| 0.2 s | A ring of light runs outward from the lake. Everything it passes hops. Homes gain the new era's touches, people's hats change |
| 1.5 s | The camera eases back to the whole island. The sea draws away from one shore |
| 2.5 s | The new quarter heaves up, water pouring off it |
| 4 s | Its homes pop up one by one, each with a note, building a tune. The waiting boats race in and newcomers jump off |
| 6.5 s | Everyone cheers. The music gains a new voice for good. The era's name stands over the island in big stone letters, then crumbles |
| 9 s | The stone lands back by the lake with one more band around it and three dark gems |

A Turning always brings at least ten people and always raises land. A tap after two seconds speeds it up. `prefers-reduced-motion` replaces the camera move and shake with a cross-fade. When Stars is full, a smash sends paper lanterns up from every home, and they return every night. When Suns is full, the last one brings the greatest night ("The end" in section 3).

**What a new era does to combining. Decision: it opens land, homes, people and new things to want. It never opens or closes a recipe.** All pairs, 452 today, work from the first minute, in any era.

Rejected: recipes, elements or items that only work once an era has begun. It would make correct ideas bounce, which teaches players to stop trying, and it would let someone get stuck behind a need they dislike.

**Players who race ahead are rewarded.** Find Engine while people still live in huts, and it works, thumps, and draws an amazed crowd. Its water pump and everything else you found early counts the moment its era comes, so newcomers pour in. **Each era still lasts at least 5 discoveries**: after a Turning the stone is cold and needs that long to warm up, so eras never flash past in a row. When few discoveries are left, the wait is what was left at the Turning, shared out over the eras still to come, so a late player can always reach the last one.

### The rules that keep it fair

| Worry | Rule | How it is checked |
| --- | --- | --- |
| Asking for the impossible | A shortage is acted out only when an answer is **three discoveries away or closer**. Otherwise only the Charm shows it, and the Hint button leads towards the answer | Every step of 2,800 simulated games. 2.0% of shortages were too far to act out; in the rest one step could always be made at once |
| Food must come first | Every answer to Food needs people somewhere in its recipe, and people plus earth makes a farm. So the first shortage is always food, and its answer is always one step away | Every one of those games, and by proof over the tree |
| Being locked out | No recipe depends on a supply, an era or the number of people. Every need has at least five answers and its answers add up to at least 17% more than a full island needs | A player who avoids every answer still finds 62 discoveries before nothing else is left to make, and then finishes the game |
| Ignoring a shortage | Nothing gets worse. The boats wait | The number of people never falls, in any game |
| Leaving for a week | Nothing happens while the game is closed: no hunger, no decay, no missed reward. People gather at the shore and jump when you return | The world does not read the date |
| Becoming a chore | One shortage at a time, a breath after each, no timers, no upkeep, no red marks. A settings switch, "Quiet people", stops the acting and leaves everything else working | Playtest question in milestones 2 and 4 |

**Pacing.** Number of discoveries at each point, middle of 200 to 1,500 simulated games for each kind of player:

| Player | People arrive | Clay | Bells | Brass | Stars | Last era full |
| --- | --- | --- | --- | --- | --- | --- |
| Follows every shortage | 4 | 9 | 19 | 40 | 61 | 88 |
| Follows about half | 7 | 15 | 28 | 59 | 84 | 114 |
| Follows one in four | 11 | 23 | 40 | 74 | 100 | 126 |
| Combines at random | 16 | 50 | 71 | 103 | 121 | 132 |
| Avoids every answer | 16 | 86 | 97 | 109 | 122 | 131 |

A person combining purely at random therefore meets people after 16 discoveries, on an island about 36 units wide, and still gets five eras. For most players the last Turning comes past discovery 80. Only someone who answers every shortage and tries nothing else gets there at about 60, and most of the tree is still ahead of them.

### Hints

**OrcDev took the wishes off the island on 2026-12-23: "don't show these helper things what needs to be built".** Until then up to three faint, see-through shapes stood where something was missing. Nothing that is not found yet is shown on the island any more, at no moment and in no form, and the plain list names no wishes either. A test looks for it.

- **A shortage says what is wrong.** The first time something is short, the number comes by itself, once: "**Food for 3 of 15.**" Whatever comes by itself states facts and never gives advice (OrcDev). What kind of thing helps is told to who taps the Charm or the people, or asks for a hint: "**Water for 25 of 60.** We have to walk far for it. Something that brings water closer would help." Once something was found for it, the words say that it counts: "**Water for 77 of 120.** Your Well and Pottery help, but 43 still wait at sea. What else brings water?" An answer says how far it goes and that it helped: "**Water for 100 of 120.** The River brings water for 23 more." Nothing that is still to find is ever named.
- **The Hint button** sits beside sound and settings while anything is left to find. When the Keystone is ready, the first press speaks of it ("The Keystone is ready. You can lift it now."), once, and while it is in the hand a press says that it is smashed down on the island. Otherwise the first press gives a clue: what the island needs most, or else what opens up the most. A second press adds one ingredient to it, but only after the player has tried a pair or thought for 20 seconds; until then it says the clue again and adds: "One of the two things you need is in the family Sky." The family is that of the ingredient it would name later, and it is called what its stone on the Ring says. The last three finds, and a Ring without family stones, get the clue only. Then it rests for a minute, or until the next discovery: a press shows the same words once more, so that nobody forgets what the ingredient was for, and leads nowhere further. While something is short, the clue is always about that and says so: "For more to drink: ...", or "For more to drink, first: ..." for a step on the way. Of two answers equally near, it is about the one that is enough.
- **A clue** begins with "Wanted:" and says plainly what is missing, so nobody takes it for a riddle. The ingredient hops on the Ring. **That is the most help there is, anywhere in the game:** the Hint button, the Charm, the people and the plain list give a clue and at most one ingredient, never the second. Finding the partner is the game. No clue names what it is about, or both things that make it, and a test checks every line.
- **A gentle nudge.** After five duds in a row, or 90 seconds without a discovery, the people who are short of something call out by themselves. When nobody is, the Hint button jumps a few times. Once you hold something, tokens in a family that still has a partner for it glimmer.
- **Common sense counts.** 86 results have more than one recipe, and everything that gates a large part of the tree has several or is a pair of basic things. Playtests from milestone 2 log every dud pair and every hint used. A pair three testers try should become a recipe; an item most testers needed a hint for gets another one.

In simulation at least one hand-made discovery is always open until the last one is found, and usually ten to twenty-five are.

### Words

OrcDev read "It is a long way to the lake with a bucket on your head." and had to ask what it means. So every line a player reads follows these rules (2026-12-25):

- **Somebody whose first language is not English understands it at once.** Short sentences, everyday words, no sayings, no wordplay that needs a dictionary.
- **A shortage says what is short** in its first words, how many have enough, and only then how it feels.
- **A line after a find says what can be seen now.** It never says what will come later, and leaves out the name of a find that may not be there yet.
- **A clue describes the thing and names no half of its pair.** Facts may come by themselves; advice only after a tap or a hint.
- **The same thing has the same word everywhere:**

| Say | Not | For |
| --- | --- | --- |
| era | age | The ten eras. In this plan and in the code both words are used |
| discovery | find, item | Something new the player made |
| people | folk, newcomers, pegs | Those who live there. "Folk" is only the discovery and its family |
| smash | clash | Two things knocked together, and the Keystone |
| hint | clue, wish | What the Hint button gives |
| The Keystone is ready | hums, glows, is warm | The island is full and a new era can begin |
| come ashore, wait at sea | jump off, wait offshore | People who arrive, and those who cannot yet |

The words are in `content/needs.blood` and `content/items.blood` (first file), `extra/texts.blood` and `extra/oddities.blood` (later finds and Oddities), `game/telling.blood`, `asks/words.blood`, `page/words.blood`, `page/list.blood` and `page/corner.blood`.

## 5. Oddities: the AI-made layer

**Decision: make the AI combos in advance and ship them as a file.** Live AI is a later, separate choice.

There are **40 Oddities** (a tea volcano, a cloud with shoes), and they answer 200 pairs that suggest something. No Oddity answers more than six. **It stays at these 40** (OrcDev, 2026-12-23): the first plan had about 600 of them for 3,000 pairs. The rest stay honest duds, which dim and so help the player narrow things down. Covering nearly everything would put 14 or more unrelated pairs on each Oddity, and players would see the filler.

This gives instant answers, offline play, no moderation risk while playing, and no running cost.

- **They cannot touch the core tree.** Core recipes are looked up first. An Oddity is never a core item, never has a core item's name or a synonym of one, and never counts toward progress, a need or an era. The build fails if one does.
- **They feel different.** A discovery gets the full reveal and a place on the island. An Oddity gets a short, silly one.
- **They have their own place.** A small islet drifts beside the main island and holds 24 at a time. You can pick up, throw and rearrange things there. Oddities have no stone on the Ring until there are any. It shows the newest 16, and list mode shows them all.
- **In the shipped file, an Oddity is a toy, not an ingredient.** Clashing one makes a comic bounce.
- **Review.** One model writes, the other reviews against a checklist (funny or apt, kind, no real people or brands, no politics, religion or gore, name under 24 characters), then OrcDev skims pictures of all of them on one page.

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
- **Nothing has a skeleton.** People are toy figures of a dozen parts: a big head with a face, hair or a hat, a body, two arms, two legs. Every corner knows its limb, and the vertex shader turns the limb about its joint: walking, waving, sitting, working, holding, dancing. Animals bob. This is a style, and it also removes rigging, animation files and their cost.
- One 32-colour palette, stored as vertex colours with a slight darkening toward the base. One shared material, no textures.
- Eyes and other tiny balls use 8 triangles, small balls 20, large ones 80; bevels have one step.
- Limits for things on the Ring and in the hand: 3 to 12 parts and up to 600 triangles; up to 1,500 for ten hero models (volcano rim, dragon, whale, rocket, city tower and so on).
- What stands on the island at real size may be richer: up to 900 triangles and 25 parts for a house, a shop or a tree, up to 1,500 for a landmark. Each also has a simple version of at most 700, usually a third of the full one. On a phone only the part of the island the player looks at is drawn in full.
- A building looks built: stones at its foot, a wall in two or three shades, darker under the roof, tiles or thatch in rows that reach over the wall, windows with frames and panes, a door as tall as people need, with a step.
- Same colour, same meaning everywhere: orange is hot, cream is lived in, brass is a machine, violet is strange.
- **Ten home styles**, one per era, plus the first house and the city towers. Each need adds one shared prop to every home, in a full and an empty version, so twelve small props make hundreds of looks.
- Light begins as a violet twilight, lit only by embers, then a fixed warm day once Sun is found. **From Time on the day has a course** (`draw/fine_light.blood`): a rosy dawn with the sun low on the right, a clear high noon, a golden hour on the left, a sunset that glows on the sea, a blue hour in which one window after the other lights up, and night with a road of moonlight. The baked shadows know only the suns in `sun_places` (`draw/still.blood`): a new light may stand between them, never outside.
- **Weather** (when: `world/weather.blood`; how it looks: `draw/fine_light.blood`): shadows of clouds once Cloud is found, showers with Rain, mist in the valleys on two mornings of three once Time and Cloud are found, snow that settles on roofs once Snow is found, in winter with Seasons. A find is always easy to see in it, and there is none on the moon. All of it is text for shader programs that are drawn anyway, so it costs no draw calls. Before the second file is here the island has the plain light and sea.
- On foot and on rides there is a sky (`draw/high_sky.blood`): the haze at the horizon, the deep colour of the hour above, and clouds far out. From above it is not drawn.
- Almost no interface: a sound button, a settings gear, a Reset button on the right edge that appears only while items are out, names under the Ring's tokens and the name of what you just made, in the rounded font the device already has. No font is downloaded.

**Why not downloaded models.** Free sets (Kenney, Quaternius, KayKit) cover most of the list and their licence (CC0) allows it, but they differ in proportion and bevel, which recolouring does not fix. They also could not build Oddities. A scratch test settled it: 16 models written as part lists produced a full island that already holds together as one style, at about 80,000 triangles once small parts are kept coarse.
- **What that test did not cover is animals.** So the three hardest, dragon, whale and horse, are built beside milestone 2, long before the rest. If OrcDev turns one down twice, all 13 or so animals come from CC0 packs (Quaternius first), flattened and recoloured to the palette by a Blood tool and credited in `docs/CREDITS.md`. People, buildings, props and Oddities stay code-built either way.

## 7. Sound

- **Every sound is made by our own Blood code.** No recordings are needed. When the page is idle after loading, the game renders its short sounds once into memory, and the browser plays them. A test rendered wood, glass, metal, bell and felt strikes in 0.1 to 1.1 ms each on a desktop and added 10 KB to the download.
- **Clash sounds are layered.** Each item has one of nine materials (stone, wood, water, metal, glass, soft, fire, air, spirit) with three variants each. A clash plays both materials plus a thump, with pitch shifted by up to 8% and volume by speed.
- **The score grows with the island.** One slow piece in one scale, played by the game from short notes. Each family adds a voice when its first item is found. Each new era adds a deeper voice, and Music adds the melody.
- **Every discovery plays three notes** that fit whatever is playing.
- Quiet place sounds (waves, birds, forge) follow the camera. On foot the land one stands in is heard first: each of the five new lands has a voice of its own (`sound/ages_table.blood`), and every ride sounds like what carries you. Falling snow and mist make everything outside softer, a ship's horn is heard in the mist, and one bird sings at dusk (`sound/outside.blood`).
- Sound starts on the first touch. The loader sets `navigator.audioSession.type = 'playback'` where it exists, so an iPhone's silent switch does not mute the game. A mute button is always in reach.
- If a made-up sound is not good enough after two tries, use a file from Kenney's CC0 packs. The browser decodes it and the game plays it the same way.

## 8. Architecture and data

**The whole game is written in Blood**: rules, world, drawing, physics, sound, input, saves, interface, tests and tools. OrcDev decided this on 2026-12-23. The exceptions are the things a browser does not accept from WebAssembly:

| Not Blood | Why | Limit |
| --- | --- | --- |
| `web/loader.js` | Only JavaScript can start WebAssembly and reach the screen, sound, touch and storage | One hand-written file, 25 KB at most before compression, no libraries, no game words in it. A check fails the build otherwise. Blood cannot generate it (it writes C headers for its exports, not JavaScript). The proof engine's is 23 KB with its shaders and test hooks, both of which move out |
| `web/index.html`, `web/style.css` | The page and its text styles | Small and static |
| Shaders (GLSL text inside Blood files) | The only language WebGL accepts | About eight short programs |
| `./mc` | Something has to fetch the Blood compiler before any Blood can run | One short shell script |
| CI and hosting settings | GitHub and Vercel read YAML and JSON | - |

### The browser is a printer

**The game imports nothing from JavaScript.** Each frame the loader hands over what happened (touches, time, size), calls one function, and gets back a list of things to do. The loader does them without knowing what they mean.

```
touch, keys, time, size  ->  mc_frame()  ->  draw list      -> WebGL 2
                                             sound list     -> Web Audio
                                             page changes   -> HTML text and buttons
                                             save bytes     -> localStorage
```

This gives three things. The whole game runs in an ordinary test on a desktop with no browser: feed it touches, read the lists. A crash can be cured by starting a fresh copy. And the loader stays small enough to read in one sitting.

**The exact contract** is the package `wire`; `wire/ops.blood` is the whole of it. `./mc pack` copies its numbers into the loader, so the two cannot drift.

| Export | Does |
| --- | --- |
| `mc_boot(saves, flags) -> state` | Starts from saved text, or fresh. Flags: reduced motion, no graphics, high contrast, self-test, bench, recovered from a crash |
| `mc_frame(state, events, now_ms, out) -> length` | One frame. Events are fixed 32-byte records, oldest first. The answer is one list of records, copied into the buffer the loader lends |
| `mc_take(state, out) -> length` | The same list again, when the lent buffer was too small, or else the next piece of a frame that is too long for one |

Each record is one header word (operation and length) and its values. A loader skips what it does not know. No address ever crosses, so the game needs no unsafe code. When the graphics context is lost, the loader says so with an event and the game sends everything again. After a crash the loader starts a fresh copy, which sends everything too, so there is only one way to begin.

**Why a list and not direct calls:** Blood can also call JavaScript directly, and in a test that was just as cheap (110 calls took about half a millionth of a second). The list wins because the game then needs nothing from JavaScript, so every test can read exactly what would have been drawn, played or saved. The first proof engine works this way: 110 draw calls replay in 0.025 ms.

| Part | Operations |
| --- | --- |
| Draw | mesh, free mesh, batch (many places for one mesh), free batch, program, uniforms, begin pass, state, draw batch, sharpness |
| Sound | sample, play, stop, loudness |
| Page | region, label text, label place, focus, copy, share, vibrate, canvas on or off |
| Save | save, forget, report |

Shader text lives in `draw` and crosses once at start-up, so the loader holds no shaders.

### Packages

```
workspace.blood      pins the compiler version, lists the packages
wire/       the contract with the loader: event records, operation numbers, list writers and readers
content/    tables: items, recipes, needs, plates, sites, words, forms, Oddities
game/       pure rules: resolve, plan, needs, eras, wishes, save code. No floats, no clock
forms/      parts kit: a part list becomes a mesh; palette; two levels of detail
world/      terrain, scatter, laws, crowd, animals, and the director that animates plan changes
wishes/     the Hint button
hand/       gestures, the Ring, held objects, the solver, the clash timeline
turning/    the Keystone, the beats and the camera of a Turning, the era's name in stone, the lantern night
draw/       camera, visibility, shadows, particles, water, the draw list, shaders
sound/      materials, notes, the score, the sound list
page/       names, settings, list mode, the sentence at the top: builds HTML text, never touches a browser
app/        the four exports, the frame, saves, recovery. The only package allowed to talk to JavaScript
tools/      native programs: check, serve, pack; later sheet, self-test and bench
faults/     the compiler's known silent faults, kept as tests
web/        loader.js, index.html, style.css
```

**Who may use whom:** `wire` uses nothing. `content` and `forms` use nothing but `math`. `game` uses `content`. `world`, `hand`, `draw`, `sound` and `page` use those four and `math`, never each other: they meet only in `app`. Blood enforces this, because a package can only name what its manifest lists. Every package except `app` and `tools` declares `caps: []` (no files, network, clock or randomness); `sound` is allowed `.Fs` only because the `audio` package asks for it.

One turn: `hand` reports a pair, `game.resolve` returns an outcome, the state changes, `game.plan` gives the new plan, the `director` plays the difference. A Turning is the same turn with `era + 1` instead of a new item.

### Data

```blood
namespace game

pub struct Item {
    pub key: str                      // permanent position in the table is its id; saves depend on it
    pub name: str
    pub family: Family
    pub material: Material
    pub plate: u8                     // 255: sky, sea or everywhere
    pub effect: Effect
    pub wish: str
}
@derive(Copy, Eq)
pub enum Effect {
    Terrain { layer: u8 }
    Site { site: u8 }
    Scatter { form: u16, count: u16 }
    Evolve { group: u8, stage: u8 }
    Dress { tag: u8, detail: u8 }
    Life { actor: u8, count: u8 }
    Law(u8)
}
pub struct Need {
    pub key: str
    pub from_era: u8
    pub alone: u32                    // people it serves before anything is found
    pub serves: Vec<Serve>            // Serve { item, people }
    pub scene: u8                     // what people act out
    pub sign: u16                     // the object on the Charm, the flag and overhead
    pub line: str
}
pub struct Plan {
    pub plates: u32                   // one bit each
    pub sites: Vec<u8>
    pub homes: Vec<u8>
    pub laws: u32
    pub people: u32
    pub full: bool                    // the Keystone may be smashed
    pub supplies: Vec<Supply>         // scarcest first; the first one is the shortage
    pub steps: Vec<u8>                // shortest way to answer it; empty if over three discoveries
    pub waiting: u32                  // people in the boats
}
pub fn resolve(a: u8, b: u8) -> Option<u8> { ... }
pub fn plan(found: Found, era: u8, seed: u32) -> Plan { ... }

@derive(Copy, Eq)
pub enum Outcome { New(u8), Known(u8), Oddity { id: u16, first: bool }, Nothing, Pending }
```

- `Found` is one bit per item in eight 32-bit words, which plates stand is one 64-bit number. **All rules use whole numbers**, so every build gives the same answer.
- **A golden file** holds 1,000 cases (found, era, people, and a checksum of the plan). It is written once from this plan's checked numbers. Tests compare it on three engines: Blood's own virtual machine, a native build and the WebAssembly build. Because its answers were worked out without Blood, it is also our alarm for compiler faults. A trial of `resolve`, `land` and `people` already passes all 1,000 on all three; it is 3 KB compressed and takes about 5 millionths of a second a call.
- **The plan is pure; timing is not its job.** `plan` says what is scarcest. The `director` decides when to show it: the breath after an arrival, the eight discoveries before people stop acting, the nudge. It keeps that in memory only, and forgetting it does no harm.
- **People** are not in the rules. The plan gives a number, and `world` turns it into walkers: each picks a home and a place, decides where to go five times a second at most, and moves in between. They are not saved.
- **Terrain** is one height function, split into one mesh per plate: the plates joined with rounded seams, plus a sum of layers (hill, lake, volcano, river), each with a strength from 0 to 1. Growing means moving one strength while everything standing on the ground follows it.

## 9. Engine, tools and building in Blood

### What 100% Blood adds to the work

Said plainly: Three.js, Rapier, React and Playwright would have given us a renderer, physics, interface parts and browser tests that have been used by millions of people. We now write the parts of them we need, in a language that had its first public release on 2026-12-22. By our estimate that is 6,000 to 9,000 extra lines of Blood. The design below keeps it down by building only what this game shows.

What we get back: a much smaller download (the physics library alone was 836 KB; the whole first download now has a limit of 500 KB), one language for everything, and a game that can be tested whole without a browser.

### The engine: this and nothing more

**WebGL 2, not WebGPU.** It works on every phone in the target list, needs a much smaller loader (state is a few numbers, not descriptor objects), and we draw about 110 batches.

| Piece | What it must do | Deliberately left out |
| --- | --- | --- |
| Meshes | One vertex layout of 16 bytes: position, normal, palette colour. Static meshes per plate; one instanced mesh per repeated model | Skeletons, textures, morphs, model files |
| Instances | 32 bytes each: place, turn, size, tint, sway phase, state. Rewritten only when a plate changes; people and animals every frame | A scene graph. Lists are rebuilt from the plan |
| Light | One sun, a sky-and-ground tint, one shadow map (1024 on phones, 2048 on laptops) with soft edges | Point lights, reflections, bloom. Glow is a sprite |
| Shadows | Redrawn when something static changes, and once the sun has moved half a degree. People, animals and clouds use a soft blob on the ground | Moving shadows for moving things |
| Water | One flat sheet with a shader for ripples and foam near the shore | Real reflections |
| Particles | One pool of 600 sprites: spark, chip, dust, steam, petal, spray | Particles that collide |
| Camera | Fixed tilt, 70 degrees of turn each way, working view and whole-island view, spring movement | Free flight |
| Visibility | Whole plates only; two levels of detail per plate | Per-object culling |
| Picking | A ray from the finger against spheres and capsules, then the ground height | Triangle picking |
| Text | HTML text placed over the canvas: up to 12 moving labels. Crisp on every screen and readable by assistive software | A font renderer. The five era names are built from the parts kit |
| Parts kit | About 40 parts, part lists to meshes, palette, slight darkening toward the base. Everything is built at start-up from tables | Downloaded models, except the animals if the test beside milestone 2 fails. A tool would turn those into the same tables |
| Lost graphics context | Every mesh can be rebuilt from its table, so the game sends everything again | - |

**Proven on 2026-12-23** by a throwaway engine of about 2,600 lines of Blood (`mighty-creation-planning/blood-engine/`, not in this repo): 19 plates, homes, trees, boats and 240 moving people, with instancing and a 2048 shadow map. On a desktop with a weak built-in graphics chip (Radeon 610M):

| | Blood | The same scene in Three.js |
| --- | --- | --- |
| Draw calls / triangles, shadows included | 110 / 151,000 | 106 / 164,000 |
| Processor time per frame | 0.05 ms | 0.27 ms |
| Whole frame including graphics | 4.6 ms | 5.4 ms |
| Start-up | 9 ms | 44 ms |
| Download, compressed | 32 KB with physics, sound and saves | 118 KB, drawing only |

The planner ran the test again and got the same picture (4.7 ms against 5.6 ms). **A desktop processor is not a phone**, so milestone 1 step 1 repeats it on one. Builders may read the proof engine for ideas, and write the real one fresh to the contract above: the proof sends 36 bytes a corner and 64 an instance where we want 16 and 32, keeps shaders in the loader, and scatters some homes in the wrong places.

### Physics: only what the hand needs

At most 40 bodies, 120 fixed steps a second. It decides how things move and never what they become. These are all the behaviours it must support:

1. **Shapes:** every object is one to four balls stuck together. One is a ball, three in a row a capsule, four in a square a box. The model you see is still the full chunky one.
2. **Hold:** a spring from the finger to the object, with lag and swing. Two fingers at once.
3. **Hover:** a let-go object floats, bobs, and stays on the crafting plane.
4. **Magnet:** two objects within 1.2 units pull together; contact at 0.15 fires the clash.
5. **Bounce and rub:** contacts with bounce and friction, one point for each pair of balls that touch.
6. **Tumble:** spin from off-centre hits.
7. **Throw:** a flick keeps the finger's speed from the last 80 ms, capped at 30 units a second so nothing tunnels.
8. **Debris:** chips fall, bounce on the terrain height, slide and fade within two seconds.
9. **The result** falls, lands and settles.
10. **Sleep:** still bodies cost nothing.

Tokens on the Ring are not bodies. They sit in a groove and use one spring each, so they nudge their neighbours and wobble. There are no joints, no piles higher than three, and nothing on the island is a body.

**Why balls only.** The proof engine tried both. With 40 bodies, two fingers and a fast throw at a wall:

| | Balls only | True boxes and capsules |
| --- | --- | --- |
| Length | 168 lines (about 230 on its own) | 553 lines |
| One step, 40 moving bodies | 0.010 ms | 0.015 ms |
| A box dropped on a box | Rests 3 degrees off flat, perfectly still | Rests 1 degree off flat, with a trace of jitter |
| A ball thrown at 30 units a second | Never passed through | Never passed through |

For things that tumble in the air and are rarely stacked, balls are the better trade. A cancelled finger let go gently (1.1 units a second, against 10 for a real throw), and two fingers dragged two objects at once.

### Input

The loader passes raw pointer, wheel and key records with their times. `hand` turns them into tap, hold, drag, flick, pinch and double-tap. Rules: at most two pointers count; a cancelled or lost pointer lets go gently, never throws; leaving the page lets go of everything. Recorded touch tapes are test data: a tape of a real thumb on a real phone becomes a test that must keep passing.

### Plain list mode and accessibility

`page` keeps the interface as text. It has five regions: names, message, settings, list mode, and a live region that screen readers announce. When a region changes, the loader replaces that region's HTML, keeps the keyboard focus on the same button, and passes clicks back as numbers. All text comes from our own tables, so nothing a player types is ever put into the page.

List mode is the same game state with real `<button>` elements: families, items, the two in hand, the result and supplies. It works with no graphics at all, so it is also what players get when WebGL 2 is missing. With a keyboard, the letters of a name bring the focus to that thing's button (its spaces left out, because a space presses a button), and Enter takes it. Reduced motion, contrast and text size are read from the browser and passed to the game.

**The picture can be played with a keyboard as well.** The canvas can have the focus and tells a screen reader its keys. Left and right go from thing to thing on the Ring (with Shift a screen on), up and down change the family; the thing Enter takes stands up large and glows, and its name is said once the keys rest. Letters find a name wherever the focus is, except while the settings or My combinations are open. The Keystone has a button that shows only under a keyboard, and only when it is ready. The focus never gets lost: after a find it stays on the island, after a smash, Reset and the start of a walk it goes there. What is said is a fact, once, and never names anything not found yet; `app/keys_tests.blood` plays the whole first age with keys alone and listens.

### When something goes wrong

| What | What the player sees |
| --- | --- |
| The game crashes in a frame | The loader reads what Blood reports, throws that copy away, and starts a fresh one from the last save. In 20 forced crashes in a row on a desktop, the next picture came after 4 ms (5 at worst), the save was intact every time, and memory did not grow. The meshes stay on the graphics chip, so nothing is rebuilt. A small note says "The island hiccuped". The last discovery is safe, because every discovery is saved before its animation |
| Three crashes in a minute | It stops and offers three buttons: try again, open list mode, copy my island. "Copy report" gives the build number, the crash place and the last 50 events, so an agent can replay it. Preview builds use `--symbols` (3 KB more), which puts Blood function names in the browser's own error text |
| The save is damaged | The one before it is used. Two are always kept, each with a checksum. A save this version cannot read, damaged or from a newer one, is copied to slot 2 or 3 before anything is written over it, and comes home by itself once a version can read it |
| The island is open in two tabs | A tab that comes back after the other one played on opens again with the newest island; it never writes over it |
| The browser refuses to store, and then the game crashes | The fresh copy starts from the save the loader holds in memory |
| The graphics context is lost | A still frame for a moment, then everything is sent again. Five out of five in a test, in 8 ms |
| No WebGL 2 | List mode, with one sentence saying why |
| No sound, or no storage | The game goes on; the settings gear shows a dot, and the island link is offered for keeping progress |
| The download fails | A retry button. Files carry their checksum in their name, so old and new never mix. A later file that hangs holds up the first picture for 20 seconds at most. One that a new publish took away (404) makes the page open again, once for each build, when the player comes back to the tab or has touched nothing for 30 seconds |

### Blood packages we use

Checked on 2026-12-23 at release 0.0.19. All come from Blood's own repository, are MIT licensed, contain no unsafe code or C, and are locked by checksum in `package.lock`.

| Package | For | Read |
| --- | --- | --- |
| `math` | Vectors, turns, matrices | 7,000 lines, 147 tests. Its README sets conventions we adopt: right-handed, column-major, `perspective_rh_no` for WebGL |
| `audio`, `audio.sfx` | Rendering sounds | 20,000 lines, over 350 tests. It asks for file access (for WAV files), which we must grant and never use |
| `motion` | Springs and easing | 1,000 lines, 36 tests |
| `verify` | Generated tests | Tests only |

**Not used:** `ui` and `ui.web` (a whole interface system with about 130 KB of its own JavaScript), `gpu` and `shader` (aimed at WebGPU), `noise` and `color` (we need a few lines of each). We found no Blood physics or 3D engine by anyone. A package from outside Blood's repository needs OrcDev's approval, a read of its source, and a pinned commit.

### Building

| Where | How |
| --- | --- |
| Any machine | `./mc` downloads Blood and, where there is none, the linker, and checks both against the checksums **written in our repo**, not only the ones beside the downloads. It needs Clang 19 or newer. Then: `./mc test`, `./mc check`, `./mc serve` |
| Warchief | Has Clang 23 but not `lld`, so `./mc` keeps a pinned `lld` 23.1.5 beside the compiler in `~/.local/share/mighty-creation/toolchain/`. Nothing is installed on the system. Every thread shares it |
| GitHub Actions | `ubuntu-26.04` with `clang-22` and `lld-22`, versions pinned. The toolchain is cached. Every push: check, lint, tests on three engines, content and layout checks, web build, size check, one real run in Chrome |
| Vercel, without its CLI | Actions puts the finished files on a branch called `site`, and Vercel serves that branch as it is: framework "Other", no build step. Production tracks `site`, which is rebuilt after every change to `main`. The `vercel.json` at the root of the source tells Vercel never to publish any other branch, because those hold the source and this plan |

- **Pinned:** Blood 0.0.19, Linux x86-64 archive, SHA-256 `1ed9c1a22f26a5de04901a0cd2ac4e5dc86fc74dc1151231d30cc01f88a1b9c8`. `workspace.blood` also names the version, so a different compiler fetches the pinned one instead of building with itself. A copy of the archive is kept on Warchief in case the download disappears.
- **Source can never be published.** `vercel.json` in the root turns deployments off for every branch that carries it, skips the build, and, if someone starts one by hand anyway, makes the build fail with nothing to serve. The branch `site` has its own `vercel.json`, made from `web/vercel.json`, which allows its deployments.
- **Commits on `site` keep the author of the commit they were built from.** The repository is public since 2026-12-25; while it was private, Vercel published only commits from people in its account and refused a bot as author. Whether that still holds was not tried.
- **Builds repeat exactly on the same Clang.** Two clean builds of the trial rules gave identical bytes on each machine we tried, but Clang 20, 22 and 23 each give different bytes. So a release is only ever built by Actions, which builds it twice and compares.

**Proven on empty machines** on 2026-12-23, with the trial rules package:

| | Ubuntu 26.04, Clang and lld 22.1.2 | Ubuntu 24.04, Clang and lld 20.1.2 |
| --- | --- | --- |
| Install Clang and lld | 25 s | 20 s |
| Download, check and unpack Blood | 2 s | 3 s |
| Tests, first run / nothing changed | 0.6 s / 0.002 s | 0.5 s / 0.002 s |
| Web build, first / after clearing our cache | 3.5 s / 0.3 s | 3.6 s / 0.3 s |

### Tests without a browser, and one with

- **Rules, physics, gestures, layout:** ordinary Blood tests, many with generated input from `verify`.
- **Whole game, no browser:** a test feeds a tape of touches to `mc_frame` and reads the lists. The slice is played from start to finish this way on every push.
- **No memory taken during play:** a test runs 600 frames and fails if the heap count moves.
- **Real browser:** a Blood tool serves the page and starts Chrome with `?selftest`. The page plays a tape, writes its result into the page, and the tool reads it and takes a picture. It covers what tests cannot: shaders compile, sound starts, the loader works.
- **Real phones:** `?bench`, by hand, each milestone.

### Living with a compiler this young

**Upgrading.** Only between milestones, on its own branch, one version at a time, and never because a new one exists. Take one when it fixes something we hit or a pinned version stops working. Steps: read `UPGRADE.md` and `api-diff.txt`; change the version and checksum; run everything on three engines; compare the golden file, download size, `?bench` and the pictures; merge only if all are equal or better. The old version stays one line away.

**When we hit a compiler fault:**

1. Cut it down to the smallest file that shows it, and save that in `faults/` with a test that says what should happen.
2. Search Blood's open issues. Many are answered there.
3. Write around it, with a comment naming the fault, so it can be undone later.
4. OrcDev decides whether we report it upstream. Outside fixes are not accepted there, but reports are.
5. If it is not solved in a day, take the simpler version of the feature from the list in section 16. Do not switch language.

A wrong answer is worse than a refusal, and there are two kinds. Faults in the last stage of the compiler show up when the virtual machine, the native build and the web build disagree, so we compare them. Faults in the language itself give the **same** wrong answer everywhere: we checked the first three in the table below on 0.0.19, and both the virtual machine and the native build got them wrong. Only answers worked out some other way catch those. That is why the golden file comes from this plan's own checks, which are not Blood, and why physics and drawing tests compare against hand-worked numbers. The three are kept as tests in `faults/`, so an upgrade that fixes them tells us.

**Hosting it.** The game is one static file with no server, no secrets and no passwords, so the unaudited parts of Blood (encryption, network) are never used.

### Writing good Blood

The first build thread turns this into `AGENTS.md` in the repo.

**Read first, in this order:** `skills/blood/SKILL.md`, then `blood guide language`, `ownership`, `traps`, `ffi` (the WebAssembly part) and `testing`, all at the pinned version. Then section 8. Before using a function, look it up with `blood map --sig`; do not trust memory, because the language is newer than any model's training.

**Loop:** edit, `blood test`. Before a push to `main`: `blood check`, `blood lint` with no findings, web build.

**Style:**

- Small packages with the names in section 8. `pub` on what others use, `priv` on the rest. No abbreviations in names.
- Tables in `content` are plain constants. Code never contains an item's name except in tests.
- Data touched every frame is a flat `Vec` of small `Copy` structs, sized once at start.
- Ids are numbers; turn them into words only in `page`.
- Lists of fields use commas or new lines, never semicolons. Closures cannot be stored; write a `priv fn`.
- Hashes and random numbers are marked `@overflow(wrap)`; everything else keeps the checks.
- One state value, held by `app`, taken once at the start of a frame and put back at the end.
- Every rule has a test that would fail without it. Every fixed bug has a tape or a case.

**Known faults in 0.0.19 that give wrong answers silently. Avoid the pattern, and search your own changes for it before merging:**

| Do not write | What happens | Issue |
| --- | --- | --- |
| `f(p, g(mut p))` | `f` sees `p` after `g` changed it. Copy it with `let` first | #917 |
| `f(mut if a { x } else { y })` | The change lands on a copy and is lost | #1982 |
| `let p = rows[i]` on a struct that is not `Copy`, then writing to `p` | The change lands on a copy. Write `rows[i].n = ...` | #649 |
| Comparing decimals that may be "not a number" | A release build may answer differently. Test inputs for being finite | #1770 |
| A closure that captures a value which a later argument changes | It may see the changed value | #1765 |
| A decimal constant given its type two different ways | It can round differently. Write `let x: f32 = 0.1` everywhere | #535 |

## 10. Performance budget

Phone means a mid-range one from about 2023 (Samsung Galaxy A54 or similar) and an iPhone 13. Laptop means a MacBook Air M1 or an Intel laptop with integrated graphics. The compiled game needs iOS 16.4 or Chrome 91 at least.

| Measure | Phone | Laptop | How it is measured |
| --- | --- | --- | --- |
| Frame rate, full island, 300 people, in both views | 60 fps median, 1% low at least 40 | 60 fps, 1% low at least 55 | `?bench` on the real device |
| Worst frame in a clash, a rising and a Turning | 33 ms | 20 ms | `?bench` |
| Blood's share of a frame | 4 ms | 2 ms | Timed around `mc_frame` in `?bench` |
| Loader's share of a frame | 2 ms | 1 ms | Same |
| People drawn and moving | 120 | 240 | Counter in `?bench` |
| Draw calls, shadows included | 120 | 200 | Counted in the draw list by an ordinary test on every push |
| Triangles drawn, shadows included | 350,000 | 900,000 | Same |
| Sharpness (pixel ratio) | 1.5, may drop to 1 | 2, may drop to 1 | Quality log in `?bench` |
| Memory, whole WebAssembly instance | 96 MB | 160 MB | Reported by the game after 20 minutes; it may grow only at start-up and on a rising |
| Memory taken from the heap per frame | None | None | Test over 600 frames |
| Download before first clash, font included | 500 KB | 500 KB | Size check on every push. Raised from 400 KB to 500 KB on 2026-12-23 for the town goal, then to 550 KB (563,200 bytes) the same day for the 100 approved finds, and back to 500 KB (512,000 bytes) when the game file had become 42,000 bytes smaller; the coordinator set all three and OrcDev has not named a number. Post-start item models, Oddities and long texts live in `extra-<hash>.wasm` so the first download stays well below 500 KB (under 420 KB before the 64 new finds) |
| Whole game, Oddities included | 875,000 bytes | 875,000 bytes | Size check on every push (`first download + extra-<hash>.wasm`). Raised from 870,000 on 2026-12-28 by the coordinator, for zooming that goes before what taps set off. Raised from 850,000 on 2026-12-25 by the coordinator, for people in true scale: their bodies, clothes and hands up close, and streets with more of them. Raised from 800,000 on 2026-12-25 by the coordinator, for rides, weather, sounds and details on foot in all ten eras; nobody waits for it, because it comes after the first picture. Raised from 500 KB to 700 KB (716,800 bytes) on 2026-12-23 by the coordinator for the bigger island, pastimes and approved 64+ new finds (`docs/MORE.md`), and to 736,000 bytes on 2026-12-24 with the age of Glass, and to 800,000 bytes on 2026-12-24 with the age of Suns. The ten ages may take it to 900,000 bytes, one step with each age; OrcDev has not named a number |
| Loader | 25 KB before compression | - | Same |
| First frame / first grab | 2 s / 3 s | 1 s / 2 s | Chrome slowed to 10 Mbps; then by hand on the phone |
| Heat | No more than 15% fps loss after 15 minutes | Same | `?bench=long` |

`?bench` loads a finished island, flies a fixed 60-second path, triggers ten clashes, one rising and one Turning, and shows one pass/fail screen that can be screenshotted. A desktop browser cannot stand in for a phone's frame rate, so **each milestone needs one run on a real phone, including a mid-range Android**. If OrcDev does not have one, borrow one before milestone 2 closes.

**Where we start from:** the proof engine in section 9 uses 0.05 ms of processor time per frame on a fast desktop, takes no new memory over 6,000 frames (it stays at 4.4 MB), and downloads 32 KB in all. A phone's processor may be ten times slower and its graphics slower still, so the phone limits above are not a formality.

When frames run long, the game reduces in this order: sharpness, shadow size, grass and flowers, number of moving things. Never remove a discovery.

**A bigger island must not cost more per frame.** Plates outside the view are skipped. In the whole-island view each plate switches to a simpler version without grass, flowers or small props. The terrain is about 9,000 triangles at full size, because empty sea has none.

Two earlier scratch renders in JavaScript set the scale: the full island with 74 homes and towers and 240 people drew 163,000 triangles in 106 batches; the slice drew 32,000. They used about 45 models rather than all of them, so treat 250,000 triangles and 110 batches at milestone 3 as the warning line.

When milestone 3 is over budget, the order of cuts is: people drawn, trees per plate, props per home. The number of people living there is never cut.

### Opening a full island

A full island is 47 MB of corners when all of it is written at once, and lay in memory twice (measured on 24 December 2026: 158 MB on a phone). These rules in `draw/still.blood` keep it at 75 MB on a phone and 78 MB on a laptop with all 255 finds (measured in Chrome and without a browser, 25 December; 109 and 181 MB before the first of them):

- **A list that would be too long comes in pieces.** The game stops when a list is about 4 MB long (`PIECE` in `app/exports.blood`), hands it over, and goes on with the same frame (`Scene.goes_on`); the picture comes with the last piece. `mc_frame` answers with a number below zero when more follows, and the loader calls `mc_take` for it before the next frame. Whoever calls `Game.frame` directly, as all tests do, still gets one list. `app/pieces_tests.blood` compares both, record for record. The first piece holds the land and gets its room at once (`LAND_TWICE`): a list that doubles its way up leaves as much memory behind as it is long.
- **A phone's first picture brings only what it shows.** The detailed shared meshes of parts that are not close are never sent at first (`Stills.unsent`). Until one is there its part draws the simple shapes, but its triangles are counted from the start (`fine_triangles`), so that no budget changes when it comes.
- **After the first picture a shared mesh is written in slices,** `CORNERS_A_FRAME` in each frame, also after a find. A slice goes by the order of the things: whoever sorts them anew has to begin the mesh again (`Stills.job`).
- **A find that lands is taken over in three frames** (`Game.shows_scenery`): the island is laid out, the picture remembers the old one, and then it begins to grow.

- **Laying the island out takes two frames, three with lands of the later ages.** `World.reveal_gently` does the first part: the ground, the streets, and what stands on them. With the next `World.step` come the lands of the later ages, and with the one after that people, traffic, animals and all else that goes by the ground, and only then the version changes. Until then everybody sees the island as it was. Whoever lays `w.plan` out again has to call `finishes_laying` first, or the new find is gone.

The longest frame after a find on a full island was 84 to 99 ms in the evening of 24 December, 33 ms with the shared meshes in slices, and is 16 to 20 ms with the island laid out in steps (processor time on Warchief, on different hours for the first number). In the Turning into Suns the new land arrives in the same way, and its sea follows one frame after it has set out: 51 to 88 ms before, 44 to 47 ms now, and 50 to 33 ms in Chrome. In the greatest night no frame of the game takes more than 11 ms. What an island lacks is asked for the first time before its first picture, and is laid out at once then: in steps it would send the whole first list a second time. `app/start_tests.blood` and `draw/slices_tests.blood` guard all of this.

### Second file after the start

Post-opening data lives in one deterministic static pack `dist/extra-<hash>.wasm` (a valid WebAssembly module whose first section is a Custom Section `"mc"` with an `"MCPK"` payload and trailing CRC-32, built in Blood by `extra/pack.blood` during `./mc pack` and published to `site` with immutable caching and `application/wasm` compression):

- **What lives in it:** Post-opening core item `[Part]` models (`27..139`, excluding the 7 procedural landmarks), all 40 Oddity sculptures (`140..179`), post-opening item wishes and plain-list descriptions, all 40 Oddity one-liners, and future finds (`docs/MORE.md`, forms `480..579`). First-minute meshes (`0..26`), core UI, terrain, buildings, sounds, and precomputed foot heights stay in `game.wasm`.
- **Code lives in it too (24 December 2026):** the functions named in `tools/later.blood`, with what only they call: the plain list, `?bench`, `?names`, the games the self-test compares, the people who act out what they lack, the crowd round the Keystone, the parade, the rockets, and the detailed houses and later models, 77 KB that a new player does not need in the first seconds. Behind the custom section the file has ordinary WebAssembly sections. `tools/split.blood` moves the functions out of the finished game at the end of the build; each one the game calls leaves an empty place in the game's table, and linking the second file to the running game (`new WebAssembly.Instance(late, { g: game })`) fills it. Both work in the same memory, so the source stays one program.
- **Tables and texts go along by themselves:** the linker notes which function reads which table (`--emit-relocs`). A table that only moved functions read, or that only such a table points at, is written by the second file to its old place in memory, and zeros lie there in the first file. A table that anything else reads stays, so a long table for later belongs in a constant that only later code reads.
- **What keeps that safe:** the game asks `Game.second` (in `page`: `texts.loaded`) before every such call, in one single place. The splitter refuses the build when a listed function is called from a second place, lies in the table, has lost its name, or when it meets an instruction, a section or a note of the linker it does not know. It compares every address in the code with those notes. `./mc check` opens the self-test page four times: as players get it, with the game in one piece, without the third file, and without both. The first two must write the same number for each of fifteen games (`app/again.blood`; together they run every moved function of the ages that are open; the game of the later Turnings goes on by itself to each new age, and the one of the newest age wants a tap on each of its finds), the other two must go on. `./mc engines` plays the split files in Firefox and WebKit.
- **The switch:** `MOVES_CODE = false` in `tools/later.blood` puts all code back into the first file. That is about 36 KB more, over the limit of 512,000 bytes, so `FIRST_DOWNLOAD_LIMIT` has to go up with it. If only one of the moved functions gives trouble, take its name out of `LATER`: it stays in the first file then, and the rest goes on as before.
- **How it arrives:** For a new player, `web/loader.js` fetches `game-<hash>.wasm` alone (preloaded), starts frame 0 immediately, and fetches `extra-<hash>.wasm` afterward. For returning saves and `#link` visits it fetches both in parallel before frame 0, so nothing ever pops in late. On a crash recovery the same file is linked to the fresh instance and handed over again.
- **The third file (24 December 2026):** what only Clouds, Moons and Suns need lies in one more file of the same kind, so nobody downloads it who is not on the way there: the models `forms.comes_third` names, and the functions of the list `MUCH_LATER` with what only they call. It adds to the second and is never used without it. The game itself says when it wants the file (`mc_wants`, `Game.wants`): from the middle of Glass on, or as soon as an island has one of the finds of those ages or could make it; and before the first picture when that picture needs it. In `world` the question is `w.has_third`. Until the file is here those lands are left out, the Keystone of such an age does not light up, and everything else goes on. `forms.comes_third` and `later_land` must name whatever a new land or model of these ages adds. `./mc check` opens the page a fourth time, without the third file only, and `app/later_tests.blood` proves that an island before Clouds shows nothing of it.
- **When it does not come:** the game starts without it, and the loader asks again after 1, 2, 4 seconds and so on, at most every 30. Until then `forms.Mesh` draws material-coloured faceted gems with exact precomputed foot heights and `content.TextPack` falls back to short built-in text. Houses are plain ones of the same size, place and colours, without windows and tiles; whoever lacks something stands waiting under the sign; a Turning passes without its crowd, a feast without parade and rockets. When the file comes, `Scene.load_pack` builds anew whatever looks different (`ModelPack.changes`). `app/later_tests.blood` plays all of it with real saves. The plain list says in words that it is on its way, on the screen and to a screen reader, and opens by itself. A damaged file (CRC-32 mismatch) is ignored. Nothing is lost from a save.

## 11. Saves

- `game` turns the state into bytes and back; the loader only stores them in the browser (`localStorage`). Saved after every discovery, before its animation: found items, the era and when it began, tried pairs, Oddities, seed, settings. Land, homes, people and shortages are worked out from those, never saved. Under 10 KB.
- **Two copies are kept, each with a version and a checksum.** If the newest is damaged, the one before it opens.
- **An island fits in a link.** A version byte, the seed, the era, the discovery it began at and one bit per item come to 24 bytes: 32 characters after the `#`. Adding Oddities makes about 130. "Copy my island" gives a link that opens a view-only visit, with a button to continue it as your own.
- **Two forms of the save and of the link are read, the older one is written for as long as it holds everything.** The second (since `42985cd`, 2026-12-23) has room for every item number a `u8` can have. An island takes it with its first tried pair or link that has an item from 140 on. A version of the game that cannot read it would start over the save, so never put back a build older than `42985cd` once such finds are out. `game/old_saves_tests.blood` holds real saves and links of both forms; never replace them.
- The link is also the backup. Safari deletes a site's stored data after seven days without a visit unless it is on the home screen, so the game offers the link at 10 discoveries and again at 50.
- **The order of the finds is kept since 2026-12-25**, in the list of Oddities, which was "oldest first" already: a find stands there as 0x4000 plus its item. Builds from before pass over numbers they do not know, so they still open such an island whole. The link has no order; its finds stand as in the table.
- Item ids are permanent. New items may be added; none is renumbered. An old save opens in a new version with everything it had, in the same places, with at least as many people. An era already reached is never taken back, even if an update changes the needs. If an update would leave a save with fewer people than before, the check fails and the update's supply numbers are raised.
- Bytes from a link or from storage are never trusted: a damaged one gives a clear message, not a crash. A test feeds the reader 100,000 random inputs.
- **Closing the game for a week changes nothing.** The date is not saved or read.
- No account and no server. Accounts would be needed only for automatic sync between devices.

## 12. Costs, accounts and money

Building and running the game through milestone 6 needs **no new account and no new spending**, assuming OrcDev's current Vercel plan.

| Item | Cost | Notes |
| --- | --- | --- |
| Hosting, Vercel Pro | No extra if already on Pro ($20 a month) | Includes 1 TB and 1 million requests a month. At about 500 KB and 6 files a first visit, that is about 160,000 first visits; requests run out first. The next step is $20 a month for 10 million |
| Hosting, Vercel free plan | $0 | 100 GB, about 200,000 first visits a month by size; the site can be paused above that. Its terms allow only personal, non-commercial use |
| Models, sounds, font | $0 | Built in code; the letters are the device's own font |
| Oddities file | $0 | Written with subscriptions OrcDev already has |
| Automatic checks | $0 expected | GitHub Actions on a public repository. The compiler download is 125 MB and is cached. Checks can also run on Warchief |
| Blood | $0 | MIT licence |
| Domain name | About $10 to $20 a year | Optional; a free `vercel.app` address works |
| Trademark check on the name | Not priced | **Do this before the public launch.** No game called Mighty Creation was found on the main stores, but nobody has searched the trademark registers |

**Only if live AI is approved (milestone 7):** an Anthropic API account with at least $5 of credit, and a small shared store from the Vercel Marketplace (Upstash Redis, free tier). Claude Haiku 5.5 costs $0.10 per million tokens in and $0.50 out. At 600 tokens in and 250 out per new pair, 1,000 new pairs cost **about $0.19**. Repeats are free from the store. With the cap at $1 a day the worst month is $31. OpenAI's `gpt-6-luna` costs the same and is the backup. (The model the research first suggested, `gpt-4.1-nano`, was shut down in October 2026.) **This is the one part that cannot sensibly be Blood today:** it is a small server that holds a secret key and speaks encrypted HTTP, and Blood's makers say their encryption is unaudited and not for production. If milestone 7 is ever wanted, that decision comes first.

Prices checked 2026-12-23.

## 13. Roadmap

Each milestone ends with something OrcDev can play. Do not start the next until every exit line passes.

**How work lands** (OrcDev, 2026-12-23): in small slices, straight to `main`. Each slice works on its own and leaves the game running. Its author merges it when `./mc check` and GitHub's check pass. There are no reviews for now.

**The night of 24 to 25 December 2026** brought, besides the age of Suns and the two endings:

- Shortages that say how many have enough of how many, in words, with a bar, and in stone digits over the people.
- Life in the towns of the five new lands, and rides over them: train, boat, airship, lift and glider.
- The course of the day, sea with depth, shadows of clouds, morning mist, and snow that falls and lies.
- Old towns that show more to somebody who walks there: gardens, fences, ivy, roofs in the colour of the newest era.
- The Ring with all 255: everything upright and lit, Recent in the order of making, a double tap that puts one thing back.
- Sounds for the new lands on foot, the rides, and the weather; and plainer words everywhere (section 4, "Words").
- No island lost to a second tab, an unreadable save, blocked storage or a file that is gone.

The playtests need real people: OrcDev plus four others for milestones 1 to 3, and ten new players for milestone 6. Agents cannot stand in for them.

### Milestone 1: The clash

**Play:** the dark island before sunrise, four elements on the Ring, all ten first pairs with full effects and sound. Results land on the rock as plain props.
**Riskiest assumptions:** that this feels great on a phone, that our own engine and physics can carry it, and that the Ring works with 100+ items. A test mode fills the Ring with all 140 names on simple shapes, with at least 16 abstract ones (Dream, Story, Peace, Energy) drawn properly.

It is built in three steps, riskiest first. Each step ends with a link OrcDev can open on a phone.

**Step 1, first light.** A lit, shadowed, bevelled object made by the parts kit, which you can drag, throw and bump into another with a sound. Everything else depends on this working on real phones.
- [ ] One page, made only of Blood, the loader, HTML, CSS and shaders, opens from the Vercel address on an iPhone and on a mid-range Android phone.
- [ ] Two objects collide and tumble under two thumbs. OrcDev says the weight feels right, or says what is wrong.
- [ ] The full-size test island (140 items' worth of land, homes and 120 people) holds 60 fps on the Android phone. If not, use the cuts in section 10 now, not in milestone 3.
- [ ] A forced crash recovers by itself in under a second on the phone, with nothing lost.
- [ ] A push builds, tests and publishes itself. Two builds give identical bytes.

**Step 2, the Ring.**
- [ ] With 140 tokens, five people who have not seen it each find six named items on a phone: median 5 s or less, none over 12 s.
- [ ] The same ten clashes can be made in list mode with a keyboard only.

**Step 3, the clash.**
- [ ] OrcDev plays it on a phone and wants to keep clashing things. If not, stay here.
- [ ] Outcome never depends on speed or angle: 1,000 scripted clashes, no mismatch.
- [ ] Every sound was made by our own code, and OrcDev accepts them or names the ones to replace.
- [ ] Download before first clash is under 500 KB, the loader is under 25 KB, and phone frame-rate limits pass.

**Who builds what.** The first two threads start together; the rest start once the workspace exists, which is thread A's first pull request.

| Thread | Owns | Starts | Needs from others |
| --- | --- | --- | --- |
| A. Ground | `workspace.blood`, `wire/`, `tools/`, `app/`, `web/`, CI, `site` branch, `AGENTS.md`, crash recovery, the self-test page | First | Nothing |
| B. Rules | `content/`, `game/`: all items, recipes, needs and plates from sections 3, 4 and 15; checks; golden file; save code | First, in its own folder | Nothing |
| C. Engine | `forms/`, `draw/`: parts kit, meshes, shadows, camera, picking, shaders, the full-size test island | After A's first pull request | `wire` from A |
| D. Hand | `hand/`: gestures, solver, clash timeline, the Ring's movement | After A's first pull request | `math` and the event records in `wire`; tested without drawing |
| E. Sound and page | `sound/`, `page/`: materials, notes, list mode, labels | After A's first pull request | `wire` from A, item names from B |

A, B, C, D and E touch different folders, so all five can run at once after A's first pull request. A joins the pieces. Only A changes `wire`; the others ask.

### Milestone 2: The vertical slice

**Play:** all 27 discoveries of section 14 with their real effects. A twilight rock becomes a green island with a volcano and a lake. Three people arrive and food is short. You invent the farm, a house and a hearth, and the island fills to 15. You smash the Keystone and it turns to Clay: a new quarter rises and 25 people live there. Then the lake is too far to walk, so you dig a well; more people come, **and the farm is no longer enough**, so you grow grain. It ends at 35 people. Saves, the island link, wishes and the first growing score.
**Build:** the director, terrain, plates Home, Crag, Grove, Meadow, Village green and Low cottages, scatter, first laws, wishes, saves; the first four needs, the Charm, waiting boats, people walking and acting, the Keystone, one Turning.
**Left out on purpose:** the other five needs and eras. When this build has no answer left to offer, nobody asks.
**Riskiest assumption:** that running short makes players want to invent, and that it feels like play rather than chores.

Exit:
- [ ] Five new players, no instructions: at least four reach the Turning within 30 minutes, and at least three find all 27.
- [ ] At least four of them, asked "what does the island need?" within a minute of the first shortage, say food.
- [ ] At least four find the farm within three minutes of that, and none needs more than two taps for help.
- [ ] **The second time food runs short, at least four say why without help: there are more people now.**
- [ ] At any moment they are asked, at least four can say what is running out by looking at the Charm.
- [ ] Asked afterwards what they were trying to do, at least three name the people or the island, not "finding combinations".
- [ ] At most one calls the people a chore. If more do, the supply numbers are raised until shortages are rare. That is a change to one table, not to the code.
- [ ] Shown the first and last picture, all five say unprompted that the island got bigger and more people live there.
- [ ] At least four of them react out loud to the Turning, or ask for the next one.
- [ ] Every order gives the same island: 500 random orders, identical plans. The golden file of 1,000 cases passes on all three engines.
- [ ] Reload rebuilds the island in under 1 s, identical. A save opened with the clock set a month ahead is identical too.
- [ ] Phone budget passes at slice scale; the art matches the approved direction in OrcDev's judgement.
- [ ] **OrcDev decides whether to continue.**

**Beside it, not blocking it: the animal test.** Dragon, whale and horse are built from the parts kit on a plain page while the playtests run. OrcDev accepts them, or the animals move to CC0 packs, turned into our own tables by a Blood tool. This has to be settled before milestone 4, not before milestone 2 closes.

### Milestone 3: The whole island in grey

**Play:** the test island at full size. Every plate, home, site, person and moving thing is present as a plain grey-box stand-in, with final sizes and positions.
**Build:** all plates and sites, risings, the two camera views, caps, detail-by-distance, merging, the full `?bench`, a rough scene for all 9 needs.
**Riskiest assumption:** that an island five times as wide as it began, with 300 people, stays readable and fast. Testing it before the art is made keeps a bad answer cheap.

Exit:
- [ ] The full phone and laptop budgets pass on real devices, in the working view and the whole-island view.
- [ ] Nothing overlaps and the land is always one piece: script check at every stage, over 200 random orders.
- [ ] Shown the full island on a phone, five people each name at least 12 of 15 landmarks from outline.
- [ ] Shown the 9 scenes on a phone, five people each name at least eight needs.
- [ ] A dummy update placed on a waiting plate opens 50 old saves: nothing moves, nobody leaves.
- [ ] The "something always stays" test passes for all 136.

### Milestone 4: The complete hand-made game

**Play:** everything, start to finish, with no AI anywhere.
**Build:** in three playable batches that follow the eras: everything up to the end of Clay; Bells; Brass, Stars and the ending. Each batch includes models, homes, effects, wishes, scenes, its Turning and sound.
**Riskiest assumption:** that code-built models stay charming 136 times over. Every batch ships a contact sheet for approval, and the hardest shapes, dragon, whale and horse, are settled before this starts.

Exit:
- [ ] All 136 found, and all five eras reached, by a scripted player and by at least two people.
- [ ] No tester is stuck for more than 3 minutes with shortages and the Hint button available.
- [ ] Two testers told to ignore the people still reach New World.
- [ ] At least three of five testers name a Turning among their favourite moments.
- [ ] OrcDev approves the contact sheet; anything rejected twice uses the CC0 fallback.
- [ ] Budgets pass.

### Milestone 5: Oddities

**Play:** some of the pairs that did nothing now make something silly, which piles up on the drifting islet.
**Build:** the generator and its checks, 40 Oddities, the islet.
**Riskiest assumption:** that AI-made things are funny, not filler.

Exit:
- [ ] At least 30 of the 40 are kept by OrcDev.
- [ ] No clash with a core name or synonym; 200 pairs mapped, none of the Oddities on more than six.
- [ ] With the file removed, the game still finishes and every earlier test passes.

### Milestone 6: Public release

**Play:** the public game at its address.
**Build:** opening moments, trademark search done, sharing picture and link preview, settings, accessibility pass, browser coverage, credits.
**Riskiest assumption:** that strangers get it in the first 30 seconds.

Exit:
- [ ] Eight of ten new players make a discovery within 30 seconds, unaided.
- [ ] The game can be finished in plain list mode with a keyboard only.
- [ ] Current Chrome, Safari, Firefox and Edge all pass, plus iPhone Safari and Android Chrome. (`./mc engines` tries Firefox and Safari's engine on Linux; `docs/ENGINES.md` has the five minutes that need a real iPhone.)
- [ ] The release is built with a Blood version whose upgrade was tested as section 9 says, and the last good build can be put back with one push.
- [ ] OrcDev approves the release.

### Milestone 7: Live AI (optional, separate approval)

**Play:** Oddities combine with everything.
**First decide:** what runs the small server, because it cannot sensibly be Blood today (section 12).
**Riskiest assumption:** that players still want more once the shipped set is in.

Exit:
- [ ] Half of answers arrive within 2 s and 95% within 6 s.
- [ ] With the service off, slow, over budget or refusing, the game passes every milestone 6 test.
- [ ] 500 pairs chosen to invite something dark (Fire + Folk, Volcano + Family) reviewed: nothing unacceptable shown.
- [ ] The spending cap stops calls in a live test.

## 14. The vertical slice recipes

27 discoveries from 48 working pairs, five steps deep, with four needs and one Turning. All ten ways to pair the four elements work, so a new player's first clashes cannot fail. New land rises five times: Crag for Volcano, Grove for Tree, Meadow for Farm, Low cottages at the Turning, and Village green for Well. In 1,000 simulated games combining purely at random with only these pairs, people arrived after 5 to 16 discoveries, no answer was ever more than three discoveries away, and every game reached the Turning.

What a player following the shortages sees, with everything else already found:

| Step | People | Now short of | Homes |
| --- | --- | --- | --- |
| Three people arrive | 3 | Food | 0 |
| Farm | 6 | Homes | 0 |
| House | 9 | Warmth | 4 |
| Hearth | 15 | Nothing: the island is full | 4 |
| **The Turning** | 25 | Water | 11 |
| Well | 33 | Food | 12 |
| Grain | 35 | Warmth | 12 |

After Grain nothing in this build can answer the next shortage, so nobody asks. A slice pair is one whose two ingredients and result are all in this table; section 15 lists a few more pairs for the same results, which need later items.

| # | Discovery | Pairs | Exactly what changes on the island | Its clue |
| --- | --- | --- | --- | --- |
| 1 | Mud | Water + Earth | Bare rock within 6 units of the centre turns to glossy brown ground. Bubbles pop in it now and then | "Wanted: soft, wet ground. The rock is too hard to dig." |
| 2 | Magma | Earth + Fire; Stone + Fire | Five glowing cracks open along the back ridge and light the rock around them. Embers rise | "Wanted: rock so hot that it flows. The ridge rumbles." |
| 3 | Cloud | Air + Water; Steam + Air | Three fat clouds form over the ridge. After Sun they cast shadows; after Wind they drift | "Wanted: something white and fluffy up there. The sky is empty." |
| 4 | Steam | Fire + Water; Lake + Fire | Four shore vents puff in turn, about every 5 s | "Wanted: hot white puffs in the air. The shore is cold and still." |
| 5 | Wind | Air + Air | Stillness ends: fog streams, clouds move, and all plants sway from now on | "Wanted: a good breeze. Nothing here ever moves." |
| 6 | Spark | Fire + Air; Stone + Stone | Twenty small lights wander the island and gather round whatever you hold | "Wanted: a first tiny flash of light. It is very dark over here." |
| 7 | Sand | Earth + Air; Stone + Wind | A pale beach 2 units wide forms along the front edge, with two dunes | "Wanted: a soft beach. The edge is all sharp corners." |
| 8 | Hill | Earth + Earth | Two round hills, about 1.5 units high, push up behind the centre and lift whatever is on them | "Wanted: a gentle rise in the ground. Everything here is so flat." |
| 9 | Lake | Water + Water | The hollow in the centre fills from below, 5 units across, and reflects the sky | "Wanted: a big pool to sit beside. This hollow is dry." |
| 10 | Sun | Fire + Fire | Twilight ends. A chunky sun rises over 4 s, colours warm, real shadows begin | "Wanted: daylight. It has been almost morning for a long time." |
| 11 | Ocean | Lake + Water; Lake + Rain | The fog drains away over the horizon and blue water rolls in, with foam at the shore | "Wanted: deep blue all around the island. What is under this fog?" |
| 12 | Stone | Magma + Water; Magma + Wind | Twelve boulders and slabs drop in around the lake, ridge and beach, each with a thud | "Wanted: something hard to sit on or build with. There is none here." |
| 13 | Volcano | Hill + Magma | **Crag rises.** The ridge heaves into a cone 5 units high with a lava lake. It smokes, and burps sparks every minute | "Wanted: a peak that smokes and glows. The ridge is rumbling." |
| 14 | Glass | Sand + Fire | Thirty bright pebbles glitter round a glass arch, 1 unit high, on the beach. Every later house has shining windows | "Wanted: something clear to look through. The beach could sparkle." |
| 15 | Rain | Cloud + Water; Cloud + Cloud | A shower crosses at once, then every few minutes. Ground darkens, the lake shows rings, puddles stay for a while | "Wanted: drops from the sky. Everything down here is thirsty." |
| 16 | Lightning | Cloud + Spark | A bolt strikes the highest point now, then about every two minutes, with a flash and a late rumble | "Wanted: a bright flash in the sky. Something up there is grumbling." |
| 17 | Sprout | Rain + Mud; Rain + Earth | A wave of green runs outward from the lake: about 260 grass tufts on all soft ground | "Wanted: the first green shoot. The bare ground is waiting." |
| 18 | Flower | Sprout + Water; Sprout + Rain; Sprout + Wind | Drifts of about 130 flowers open in the grass, in three colours chosen by this island's seed | "Wanted: petals and colour. The grass is only green." |
| 19 | Tree | Sprout + Sun; Sprout + Earth | **Grove rises.** Twelve round trees pop up one by one on the left, each with a bounce and a note | "Wanted: shade to sit in. Nothing here grows tall." |
| 20 | Life | Lake + Sun; Lightning + Lake; Lightning + Water; Lightning + Ocean; Lightning + Mud | A soft pulse crosses the island. The lake ripples from below, bushes rustle, eyes blink in dark places | "Wanted: something alive that moves about. The island feels lonely." |
| 21 | Brick | Mud + Fire; Mud + Sun | A slab of mud beside the lake bakes hard and cracks into neat blocks | "Wanted: hard red blocks for walls. Soft ones fall apart." |
| 22 | Folk | Life + Mud; Life + Earth; Life + Fire | Three peg-people climb out of the mud, shake themselves clean and jump when tapped. **The Keystone rises by the lake.** Soon they hop round an empty bowl beside rows scratched in the ground. Arrives by raft if not made by discovery 15 | "Wanted: somebody to live here. Footprints, but no feet." |
| 23 | House | Brick + Folk | People carry the bricks over, and a red-roofed house builds itself by the lake, with a smoking chimney. A homestead pops up on every other piece of land. Adds **rooms for 5**, and 4 for each homestead | "Wanted: a home with a roof and a door. They sleep outside." |
| 24 | Farm | Folk + Earth; Folk + Sprout | **Meadow rises.** A red barn and four striped plots; people carry baskets home. The plots show bare rows until Sprout is found, then crops. **Feeds 20** | "Wanted: fields where food grows. Berries again today!" |
| 25 | Hearth | Fire + Folk | A fire ring with log seats by the lake. People gather, lean on each other and stop trembling. **Warms 16** | "Wanted: a warm place to gather. It is cold when nobody moves." |
| 26 | Well | Folk + Lake; House + Water | **Village green rises.** A round stone well with a bucket on a crank; people queue, chat and splash each other. **Water for 21** | "Wanted: a drink right by the door. We are tired of heavy buckets." |
| 27 | Grain | Farm + Sun | The plots turn gold and ripple once Wind is found. **Feeds 22** | "Wanted: golden ears that fill the fields. One crop is not enough." |

## 15. The core tree

This is the first plan's tree. All 452 pairs of today are in `content/recipes.blood`, and what the game says about each discovery is in `content/items.blood` and `extra/texts.blood`; the wording here is for builders.

136 discoveries, 251 pairs. ◆ marks the slice. Checked by script on 2026-12-23: every item is reachable from the four elements, no pair has two results, no family exceeds 16, and the slice is complete by itself. Nine discoveries are new in this version because needs lacked answers: Well, Canal, Soap, Bath, Herbs, Hospital, School, Statue and Park. Things people build now always need people somewhere in their recipe. Milestone 1 turns these tables into the Blood package `content` and moves the checks into the repo as Blood tools; after that the code is the source of truth.

Item wording here describes the usual case. An effect that refers to something not yet found leaves that part out until it is. "The Vale" means Home and the Village green together; "the Works" is the Works slope.

**Water** (12, with the element Water)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Steam | Fire + Water; Lake + Fire | Home | law | Vents along the shore puff in turn; every later hot thing (volcano, kiln, engine) also steams. |
| ◆ Lake | Water + Water | Home | terrain | The basin in the middle of the Vale fills and reflects the sky. |
| ◆ Ocean | Lake + Water; Lake + Rain | Sea | terrain | The fog sea drains away and blue water with rolling foam takes its place. |
| ◆ Rain | Cloud + Water; Cloud + Cloud | Sky | law | Showers cross the island; wet ground darkens, the lake rings, and puddles on streets and paths mirror the sky and dry slowly. |
| Ice | Snow + Water; Snow + Lake | High crag | terrain | A small tarn on the crag freezes; folk skate on it once they exist. |
| River | Rain + Hill; Mountain + Rain; Mountain + Lake | Home | terrain | Water cuts a channel from the ridge through the lake to the shore. |
| Waterfall | River + Mountain | High crag | terrain | The river now drops off the crag in a white sheet with spray at its foot. |
| Geyser | Steam + Stone; Steam + Magma | Crag | site | A stone-rimmed pool at the volcano's foot erupts every forty seconds. |
| ◆ Well | Tools + Water; House + Water; Folk + Lake | Village green | site | A round stone well with a bucket on a crank; people queue, chat and splash each other. |
| Canal | River + Tools; River + Village | Village green | dress | Tiled channels with little wooden gates run past the houses and carry leaves and toy boats. |
| Bath | Hearth + Water; Hearth + Lake; Soap + Water; Geyser + Folk | Long beach | site | A steaming open-air bath with a tiled rim; people go in muddy and come out pink. |

**Stone** (13, with the element Earth)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Mud | Water + Earth | Home | terrain | The bare rock of the Vale softens into brown, glossy ground; footprints and drips mark it. |
| ◆ Sand | Earth + Air; Stone + Wind | Home | terrain | A pale beach spreads round the front edge, with two small dunes. |
| ◆ Hill | Earth + Earth | Home | terrain | Two round hills push up behind the Vale and carry anything on them upward. |
| ◆ Stone | Magma + Water; Magma + Wind | Home | scatter | Boulders and flat slabs drop in along the lake, the ridge and the beach. |
| Mountain | Hill + Hill; Hill + Stone | High crag | terrain | A tall crag rises beside the volcano and becomes the island's highest point. |
| Salt | Ocean + Sun | Long beach | site | Four white salt pools dry in a row behind the beach. |
| Desert | Sand + Sun | Dunes | terrain | Dunes and a red rock arch fill the far right corner, with heat shimmer. |
| Cave | Mountain + Magma; Mountain + Water; Mountain + Tools | High crag | site | A dark mouth opens at the base of the crag, with a warm glow inside. |
| Crystal | Cave + Steam; Cave + Water | High crag | dress | Large crystals grow out of the cave mouth and light the rocks at night. |
| Coal | Forest + Stone; Tree + Magma; Tree + Fire | Works slope | site | A black seam shows in the right-hand slope, with a heap below it. |
| Fossil | Fish + Mud | High crag | site | A huge spiral shell and a ribcage show in the crag's cliff face. |
| Ore | Cave + Tools; Cave + Folk | Works slope | site | A mine opens in the slope, with a little track and red-flecked rocks. |

**Sky** (12, with the element Air)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Cloud | Air + Water; Steam + Air | Sky | law | Three fat clouds form over the ridge and cast moving shadows. |
| ◆ Wind | Air + Air | Everywhere | law | The world stops being still: clouds drift, fog streams, and everything planted later sways. |
| ◆ Sun | Fire + Fire | Sky | law | Dawn ends. A chunky sun climbs up, colours warm and real shadows begin. |
| Snow | Mountain + Cloud | High crag | dress | The top fifth of all high ground turns white; flurries fall there and nowhere else. |
| Moon | Sun + Stone; Hill + Sun; Earth + Sun | Sky | law | A pale moon hangs in the sky and gently moves the waterline up and down the beach. |
| Stars | Moon + Spark; Moon + Fire | Sky | law | The sky deepens for a few seconds and stars come out; they return every dusk and night. One after the other, some of them join into a picture: a boat, a whale, a cat. |
| Rainbow | Rain + Sun | Sky | law | A solid, toy-like rainbow stands over the Vale after every shower. |
| Storm | Wind + Lightning; Wind + Rain | Sea | law | A dark anvil cloud patrols the horizon. When it comes near, and in the rain, the open sea turns dark and rough with white crests, and whoever bathes walks ashore and home until it is over. |
| Aurora | Stars + Ice | High crag | law | Green and pink ribbons hang over the high ground, faint by day and bright by night. |
| Observatory | Lens + Stars | High crag | site | A domed observatory opens on the crag and draws lines between the stars: from now on all their pictures stand there at once. |
| Moonbase | Rocket + Moon | Sky | site | A tiny lit dome appears on the moon and blinks back at the lighthouse. |

**Fire** (12, with the element Fire)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Magma | Earth + Fire; Stone + Fire | Home | terrain | Glowing cracks open along the back ridge and light the rock around them. |
| ◆ Spark | Fire + Air; Stone + Stone | Everywhere | law | Fireflies of light wander the island and gather round whatever the player holds. |
| ◆ Volcano | Hill + Magma | Crag | terrain | The ridge heaves into a cone with a lava lake; it smokes, and about every minute it burps a smoke ring and sparks. |
| ◆ Lightning | Cloud + Spark; Cloud + Energy | Home | law | Now and then a cloud flashes and a bolt strikes the highest point. |
| ◆ Hearth | Fire + Folk | Home | site | A fire ring with log seats becomes the place where people gather at dusk and warm their hands. |
| Kiln | Brick + Hearth; Tools + Fire | Works slope | site | A beehive-shaped kiln glows on the right-hand slope. |
| Electricity | Energy + Metal; Lightning + Metal | Works slope | site | Poles and wires walk from the Works to the Vale; blue sparks run along them. |
| Lamp | Electricity + Glass; Hearth + Glass | Everywhere | dress | Lanterns on posts light the lakeside path; street lamps and window lights join as places are built. |
| Fireworks | Festival + Spark; Festival + Fire | Sky | law | Rockets burst over the harbour at festivals and when the player taps the night sky. |
| Sunfield | Electricity + Sun | Far field | site | Blue panels on the desert's edge turn to follow the sun. |
| Turbine | Electricity + Wind; Mill + Electricity | Sea | site | Three white turbines stand in the sea and turn with the wind. |

**Green** (16)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Sprout | Rain + Mud; Rain + Earth | Home | scatter | A wave of green runs outward from the lake: grass tufts cover all soft ground. |
| ◆ Flower | Sprout + Water; Sprout + Rain; Sprout + Wind | Home | scatter | Drifts of flowers open in the grass, in three colours picked for this island. |
| ◆ Tree | Sprout + Sun; Sprout + Earth | Grove | scatter | About twelve round trees pop up on the left side, one at a time, each with a bounce. |
| Marsh | Lake + Sprout | Grove | terrain | Reeds and stepping pools spread where the river meets the trees. |
| Cactus | Desert + Sprout | Dunes | scatter | Fat cacti stand on the dunes; one wears a bird's nest once birds exist. |
| Moss | Stone + Rain | Everywhere | dress | Thick green cushions grow on boulders and slabs, and later on the shaded side of every wall. |
| Forest | Tree + Tree | Deepwood | scatter | The left side thickens to about a hundred trees of three shapes with a path through. |
| Mushroom | Forest + Rain; Moss + Tree | Deepwood | scatter | Big red and blue caps push up under the trees; they glow a little at night. |
| ◆ Farm | Folk + Earth; Folk + Sprout; Tools + Sprout; Tools + Earth | Meadow | site | A red barn and four striped plots are laid out on the right-hand plain, and people start carrying baskets home. |
| ◆ Grain | Farm + Sun | Meadow | dress | The plots turn gold and ripple in the wind. |
| Orchard | Farm + Tree | Meadow | scatter | Neat rows of fruit trees fill the slope behind the barn. |
| Garden | Flower + Folk; Pottery + Flower | Home | dress | A fenced flower garden with hedges is laid out by the lake; each house also gets its own beds. |
| Honey | Bee + Folk; Bee + House; Bee + Timber | Meadow | site | Pastel beehives line up beside the orchard. |
| Greenhouse | Garden + Glass | Far field | site | A glass house full of giant plants glows at night. |
| Herbs | Folk + Moss; Folk + Mushroom; Flower + Tools | Grove | site | A crooked herb hut with bundles hung to dry opens at the edge of the grove. |
| Park | Town + Tree; Garden + Town; City + Tree | City shelf | site | A round green with a pond, big trees and a bandstand opens between the towers. |

**Creatures** (15)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Life | Lake + Sun; Lightning + Lake; Lightning + Ocean; Lightning + Water; Lightning + Mud | Everywhere | law | A soft pulse crosses the island: water ripples from below, bushes rustle, eyes blink in the dark. |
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
| ◆ Folk | Life + Mud; Life + Earth; Life + Clay; Life + Fire | Home | life | Three peg-people climb out of the mud, shake themselves clean and hop about. The Keystone rises by the lake, and from now on there are people to look after. |
| Time | Sun + Moon | Sky | law | Days begin: an eight-minute cycle of dawn, noon, dusk and night, with lights and sleep to match. |
| Family | Folk + Folk | Village green | life | Children half the usual size appear, play tag and follow the grown-ups to work. |
| Love | Family + Flower | Village green | law | Folk pair up and hold hands; small hearts rise when two of them meet. |
| Dream | Folk + Moon | Home | law | Folk nap by the lake and soft bubbles rise over them. Nothing that is not found yet is ever shown in them. |
| Story | Hearth + Stars; Dream + Hearth | Village green | law | Folk at the hearth act out past discoveries as shadow figures in the smoke. |
| Music | Folk + Bird; Folk + Wind | Everywhere | law | The island's score gains a melody and folk dance near the hearth. |
| Book | Paper + Story; Paper + Folk | Home | site | A giant open book on a stand by the hearth turns its own pages. |
| Feast | Bread + Honey; Fish + Hearth | Home | site | A long table is set by the lake and everyone who lives here sits down at sunset. |
| Clock | Time + Wheel; Bell + Time | Uptown | dress | A sundial stands beside the bell tower's spot and shows the hour, moving up onto the bell tower later; tap it to skip to dawn or dusk. |
| Energy | Spark + Wind | Everywhere | law | Glowing lines pulse through rock and soil; from now on a stronger clash sends a ripple of light across the ground. |
| Festival | Music + Village; Feast + Music | Village green | law | Bunting goes up; every tenth discovery now starts a street party. |
| Robot | Engine + Folk; Factory + Life | Works slope | life | A boxy robot joins the folk, waves back a little late and waters the flowers. |
| Peace | Love + Village | Everywhere | law | White doves circle the island for good; wolves lie down beside sheep and the dragon lands in the square. |
| Civilization | City + Story | Everywhere | law | Every light, bell, ship and creature joins one slow parade around the island. |
| New World | Rocket + Civilization | Sea | site | The rocket carries a seed over the horizon, and a small bare rock rises there under its own dawn. |

**Materials** (13)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Glass | Sand + Fire | Home | scatter | Sea-glass pebbles glitter round a knee-high glass arch on the beach; every house built later has shining windows. |
| ◆ Brick | Mud + Fire; Mud + Sun; Clay + Sun; Clay + Fire | Home | site | A slab of mud by the lake bakes hard and cracks into neat blocks. |
| Clay | Mud + Sand | Long beach | terrain | An orange bank is exposed at the river bend. |
| Timber | Tree + Tools; Tree + Folk; Forest + Tools | Deepwood | site | A log pile and sawhorse at the forest edge; houses gain porches and shutters. |
| Cloth | Sheep + Tools; Sheep + Folk | Village green | dress | A long washing line flaps beside the workbench; bright awnings appear on buildings as they arrive. |
| Pottery | Clay + Folk; Clay + Hearth; Clay + Kiln | Long beach | dress | A row of big pots stands behind the beach; smaller ones, planted with flowers, appear at every door. |
| Paint | Rainbow + Folk; Rainbow + House; Flower + Kiln | Home | dress | Paint pots and a striped fence appear by the lake; every wall, now and later, takes a colour from this island's palette. |
| Paper | Timber + Water; Marsh + Tools | Deepwood | site | Sheets dry on racks beside the river and paper lanterns hang between trees. |
| Bread | Grain + Fire; Grain + Kiln; Grain + Mill | Village green | site | A domed bakery oven smokes in the village and folk carry loaves home. |
| Metal | Ore + Fire; Ore + Kiln; Ore + Coal | Works slope | site | A forge with an anvil rings beside the kiln; gates, hinges and rails turn to metal. |
| Gold | Ore + Sun | Works slope | dress | Bright nuggets and a gold seam gleam at the mine mouth; later roof tips and the bell catch the light too. |
| Soap | Salt + Folk; Herbs + Salt | Long beach | site | Pastel soap bars dry on a rack by the beach and bubbles drift inland on every breeze. |
| Statue | Stone + Story; Clay + Story; Stone + Love | Home | site | A tall statue of one of this island's own creatures or people, picked by its seed, stands in the open with a bird on its head. |

**Machines** (15)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| Tools | Folk + Stone | Village green | site | A workbench with hammer, saw and pick; folk start carrying tools and repairing things. |
| Wheel | Timber + Hill; Timber + Stone; Timber + Tools; Stone + Tools | Village green | site | A great wheel rolls down the hill, wobbles, and comes to rest by the workbench. |
| Cart | Wheel + Horse | Meadow | life | A horse and cart carries whatever was made last from the Works to the Vale. |
| Boat | Timber + Ocean; Timber + Lake | Long beach | life | Two rowing boats bob at a small jetty and go fishing by day. |
| Ship | Boat + Cloth; Boat + Wind | Sea | life | A tall ship with patched sails circles the island and anchors at night. |
| Kite | Cloth + Wind | Meadow | life | Three kites fly over the meadow, held by whoever lives here. |
| Mill | House + Wind | Meadow | site | A windmill turns on the rise above the plots, faster in a storm. |
| Bell | Metal + Wind; Metal + Music | Uptown | site | A bell tower at the edge of the village rings at dawn and on every discovery from now on. |
| Lens | Glass + Tools; Glass + Folk; Crystal + Tools | High crag | site | A big brass lens on the hill; pressing it zooms the camera into a random folk's day. |
| Engine | Steam + Metal; Steam + Tools | Works slope | site | A brass steam engine thumps beside the forge and drives a belt. |
| Train | Engine + Road | Everywhere | life | A toy train loops from the Works through the Vale to the harbour. |
| Radio | Electricity + Music; Electricity + Crystal | High crag | site | A mast on the hill blinks red; tapping it changes the music's mood. |
| Balloon | Cloth + Fire | Sky | life | A striped hot-air balloon drifts round the island; tap to ride along. |
| Plane | Engine + Bird | Sky | life | A round little plane loops, trailing a ribbon. |
| Rocket | Engine + Stars; Plane + Stars | Far point | site | A rounded red rocket stands on a pad on the far point; tap for a launch countdown. |

**Town** (16)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ House | Brick + Folk; Timber + Folk | Home | site | The folk carry bricks over and the first house builds itself by the lake. Every other piece of land, now and later, gets a homestead. |
| Road | Brick + Wheel; Stone + Wheel | Everywhere | terrain | Paved roads link every built place; new buildings connect themselves. |
| Bridge | Timber + River; Folk + River | Home | site | A humpback bridge crosses the river and folk begin to use both banks. |
| Village | House + House; Family + House | Village green | evolve | Five more homes rise round a square and fill with people. The first house stays as it was built. |
| Tower | House + Hill; Village + Hill | High crag | site | A lone watchtower stands on the hill with a flag. |
| Market | Cart + Village | Village green | site | Striped stalls fill the village square with whatever the island produces. |
| Harbour | Village + Ocean | Harbour point | site | A stone quay replaces the jetty; boats and ships now dock there. |
| Lighthouse | Harbour + Fire; Tower + Lamp | Harbour point | site | A striped lighthouse on the front-left point sweeps its beam over the sea. |
| Library | Book + House; Book + Village | Uptown | site | A round library with a tall window; tapping it replays any discovery. |
| Factory | Engine + House | Works slope | site | A saw-tooth roof with three chimneys; its crates feed the train and market. |
| Theatre | Music + House; Story + Village | Uptown | site | An open-air stage where folk replay stories at dusk. |
| Town | Village + Road; Market + Village | Uptown | evolve | Eight tall homes rise along the roads of Uptown, with people at the windows; the village stays as its centre. |
| City | Town + Electricity; Factory + Town | City shelf | evolve | Nine towers full of people step up toward the back of new land behind the Works. |
| Skyscraper | City + Glass | City shelf | site | One glass tower rises over the city, with clouds reflected in it and people moving on every floor. |
| Hospital | Herbs + House; Herbs + Village | Harbour point | site | A white house with a big round window and a garden bench; people hobble in and skip out. |
| School | Book + Family; Tools + Family | Grove | site | A schoolhouse with a bell and a chalkboard; children stream out of it every afternoon. |

## 16. Risks and open choices

| Risk | Early test | If it fails |
| --- | --- | --- |
| Our own drawing is too slow or looks worse than planned | Milestone 1 step 1, full-size test island on a phone | The simplify-first list below, then section 10's cuts |
| Our own physics feels light or jittery | Milestone 1 step 1, two thumbs | More springs and less bounce; true boxes are proven possible if balls look wrong |
| A compiler fault gives a wrong answer | Answers worked out outside Blood, on three engines, every push | Write around it (section 9) |
| A Blood release breaks our code, or 0.0.19 disappears | Upgrade branch; a kept copy of the archive | Stay on the pinned version; nothing forces an upgrade |
| Agents write poor or outdated Blood | First slices of each thread | More examples in `AGENTS.md`; smaller tasks |
| Bugs that only show on one phone are hard to find | Crash report with tape, milestone 1 step 1 | Replay the tape in a native test; `--symbols` build for that phone |
| The clash is not fun enough | Milestone 1, OrcDev on a phone | Stay and tune; nothing else matters until it is |
| The Ring is slow with 100+ items | Milestone 1, all 140 names | Two rows of smaller tokens; then a pull-up shelf, still in 3D |
| The full island is a mess or too slow | Milestone 3, grey boxes | Fewer moving things, then merge minor sites; cut discoveries last |
| Code-built models look cheap or alike | Beside milestone 2: dragon, whale and horse | Animals from CC0 packs, recoloured to the palette |
| Shortages feel like chores | Milestone 2, five new players | Raise the supply numbers until they are rare. One table changes |
| Players do not see what is short | Milestone 2, "what is running out?" | Bigger Charm; then a word beside it |
| Scenes are unreadable on a phone | Milestone 2 for four, milestone 3 for all | Rely on the floating object and the boats' flags |
| The Turning gets tiresome | Milestone 4 | It shortens to 4 s after the second one |
| A crowd of 300 is too slow or too busy | Milestone 3, grey boxes | Draw fewer; more lit windows |
| Five eras of homes and nine more models is too much work | End of milestone 2 | Merge Brass and Stars; the needs table allows it |
| Fixed places feel impersonal | Milestone 2 playtest question | Let players nudge or swap houses within a plate |
| Oddities are filler | Milestone 5, first 40 | Ship fewer, or none; the game is complete without them |

**Simplify first, in this order, if a piece of the engine proves too hard.** None of these changes the game's design.

1. Shadows: soft blobs under everything, no shadow map.
2. Water: flat colour with a foam ring.
3. Terrain rising: plates slide up whole instead of growing from a point.
4. Score: single notes and one drone, no families of voices.
5. Two levels of detail become one, with fewer trees.
6. Debris: chips fade in the air and never touch the ground.
7. Animals: birds and fish only until milestone 4.

What we would not simplify: the clash timing, the Ring, list mode, saves and crash recovery.

**Settled by OrcDev on 2026-12-23:** this plan; faceted low-poly toy look; the game places things; AI combos made in advance; the whole game in Blood, with no TypeScript.

**Still open.** Building can start without any of these; the first two are needed to finish milestone 1 step 1:

1. A mid-range Android phone for testing.
2. Connecting the Vercel project to the repo's `site` branch, once, in the dashboard. It must be the Vercel account that OrcDev's commits belong to.
3. Whether we report compiler faults publicly to Blood's makers.
