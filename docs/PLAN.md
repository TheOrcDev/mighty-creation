# Mighty Creation: the plan

Status: second version, 2026-12-23, waiting for OrcDev's approval. New since the first: the island keeps growing, people move in and multiply, and their needs push it through five eras. The look, fixed places and AI combos made in advance are settled. No game code exists yet. This document is the source of truth for builders; section 13 says what to build first.

Contents: [1 The game](#1-the-game) · [2 Playing it](#2-playing-it) · [3 The island](#3-the-island) · [4 What the island asks for](#4-what-the-island-asks-for) · [5 Oddities](#5-oddities-the-ai-made-layer) · [6 Art](#6-art-direction) · [7 Sound](#7-sound) · [8 Architecture and data](#8-architecture-and-data) · [9 Stack](#9-stack) · [10 Performance budget](#10-performance-budget) · [11 Saves](#11-saves) · [12 Costs](#12-costs-accounts-and-money) · [13 Roadmap](#13-roadmap) · [14 Slice recipes](#14-the-vertical-slice-recipes) · [15 Core tree](#15-the-core-tree) · [16 Risks and open choices](#16-risks-and-open-choices)

## 1. The game

You hold two chunky things above a small dark island and smash them together. If they make something new, it bursts out, drops onto the island, and the island changes for good. You begin with Water, Earth, Air and Fire on a bare rock before sunrise. You end with forests, a city, a dragon asleep on a volcano, three hundred people, and a rocket leaving to start another island.

**The loop:**

1. Combining makes land and homes. New land rises from the sea when something needs it.
2. Homes bring people. You see them arrive by boat, move in and walk about.
3. People run short of something: food first, then water, washing, music, light and more. They act it out where you can see them.
4. That gives you a reason to combine. Answer a need and more people come. Answer enough of them and the island turns to a new era, with new land, new homes and new needs.

Four rules make this its own game. When a decision is unclear, choose what serves them.

1. **The island is the collection.** There is no book, list or gallery of icons. To see what you have made, look at the island.
2. **Some discoveries switch on a law of the world.** Before Sun it is always twilight. Before Wind nothing sways. Before Ocean the island stands in fog. Before Time there is no night. Music gives the soundtrack its melody.
3. **Nothing you made is ever erased, and nothing ever gets worse.** Things grow and get neighbours, but one of every discovery stays visible forever. People never leave, starve or fall ill for good.
4. **The island asks for things.** Hints are small scenes in the world: a dry hollow, a person holding an empty bowl. There is no hint button in a menu and no row of meters.

**Size:** 4 elements, 136 discoveries, 241 working pairs, all made by hand. AI-made extras (Oddities) sit beside this set and never inside it. 18 needs across five eras.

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
- **Resting items.** When everything an item can still make has been found, it settles into a sleeping pose at the end of its family. In simulation this cuts the crafting set from 114 items to about 34 late in the game.
- **You can also take things from the island.** Press and hold any placed thing for 250 ms and a copy lifts into your hand. A short tap only pokes it.

Rejected: a scrolling side list (the 2D game again), and island-only picking (you cannot pick up Wind, and houses hide each other).

### Controls

| Action | Phone | Laptop |
| --- | --- | --- |
| Quick clash | Tap one token, tap another: they fly together | Click, click |
| Hand clash | Drag a token up, let go and it hovers; drag another into it. Two thumbs work too | Same, with the mouse |
| Put back | Flick down to the Ring | Flick down, or Esc |
| Look around | One-finger drag on empty space; pinch to zoom | Drag; wheel |
| See the whole island | Pinch right out, or double-tap the sea | Wheel out, or Home |
| Begin a new era | Lift the glowing Keystone, then smash it down. Two taps also work | Same, with the mouse |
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

The island is made of plates that rise out of the sea and join up. Two things raise land, and nothing else does:

- **A discovery that needs room.** Volcano raises Crag, Farm raises Meadow. If the new land would stand apart from the rest, the land between rises with it, so the island is always one piece.
- **A new era.** Four plates are home quarters. No discovery needs them; only a new era raises them, so every era is certain to bring land.

This is how big it gets for a player who follows the needs about half the time (middle of 300 simulated games):

| Moment | Discoveries | Across x deep, in units | Land compared with the start | People |
| --- | --- | --- | --- | --- |
| Start | 0 | 19 x 19 | 1 x | 0 |
| First people | 12 | 30 x 31 | 2 x | 3 |
| Second era, Clay | 19 | 47 x 48 | 4 x | 26 |
| Third era, Bells | 37 | 57 x 66 | 7 x | 69 |
| Fourth era, Brass | 54 | 80 x 68 | 11 x | 130 |
| Fifth era, Stars | 70 | 89 x 75 | 14 x | 202 |
| Everything found | 136 | 97 x 77 | 17 x | 304 |
| With all six future plates | later updates | 112 x 87 | 23 x | set by the update |

One unit is about one stride of a peg-person; a house is 1.7 units wide. +z faces the camera. Positions are starting values, to be tuned in milestone 3. A script has checked them: no two plates overlap by more than 2 units, each touches the one it is joined to, and every building and home fits with clear space around it.

| Plate | Centre x, z | Radius | Joined to | Raised by | Holds |
| --- | --- | --- | --- | --- | --- |
| Home | 0, 0 | 10 | - | There from the start | Mud, Magma, Steam, Sand, Hill, Lake, Stone, Glass, Lightning, Sprout, Flower, Brick, Folk, House, River, Turtle, Hearth, Dream, Bridge, Paint, Book, Garden, Feast, Statue |
| Crag | -2.5, -16.5 | 7.5 | Home | Its first discovery | Volcano, Geyser, Dragon |
| Grove | -16, -1 | 7 | Home | Its first discovery | Tree, Marsh, Frog, Herbs |
| Long beach | -11.5, 11.5 | 7 | Home | Its first discovery | Salt, Clay, Boat, Pottery, Soap, Bath |
| Village green | 15, 10 | 9 | Home | Its first discovery | Bee, Dog, Cat, Family, Love, Story, Tools, Wheel, Cloth, Bread, Village, Market, Festival, Well, Canal |
| Meadow | 16.5, -7 | 9 | Home | Its first discovery | Sheep, Horse, Cart, Kite, Farm, Grain, Orchard, Honey, Mill |
| Low cottages | 1.5, 16.5 | 7.5 | Home | **The Clay era** | 7 homes |
| High crag | -17.5, -19.5 | 9 | Crag | Its first discovery | Mountain, Snow, Ice, Aurora, Waterfall, Cave, Crystal, Fossil, Tower, Lens, Observatory, Radio |
| Deepwood | -30.5, -5.5 | 9 | Grove | Its first discovery | Forest, Mushroom, Deer, Wolf, Timber, Paper |
| Works slope | 10, -24 | 8.5 | Crag | Its first discovery | Coal, Kiln, Ore, Metal, Gold, Electricity, Engine, Factory, Robot |
| Harbour point | -24.5, 16.5 | 8 | Long beach | Its first discovery | Harbour, Lighthouse |
| Uptown | 33, 9 | 9.5 | Village green | Its first discovery | Bell, Clock, Library, Theatre, Town, Hospital, School |
| Dunes | 32.5, -9 | 8 | Meadow | Its first discovery | Desert, Cactus |
| Bell quarter | 12.5, 27.5 | 9 | Low cottages | **The Bells era** | 9 homes |
| Brass terraces | 30, 27 | 9.5 | Bell quarter | **The Brass era** | 11 homes |
| Star gardens | -34, -25.5 | 10 | High crag | **The Stars era** | 9 homes |
| City shelf | 28, -30 | 11 | Works slope | Its first discovery | City, Skyscraper, Park |
| Far field | 46.5, -3.5 | 7.5 | Dunes | Its first discovery | Greenhouse, Sunfield |
| Far point | 44.5, -26 | 7 | City shelf | Its first discovery | Rocket |

Low things go in front and tall things at the back, so nothing hides behind anything important.

**A rising, as a moment (about 4 s).** The new thing falls into the sea off the shore. The water there darkens and bulges, and there is a low rumble. The camera eases back until the whole island and the new spot are in view. Land heaves up with water pouring off it and the beach stretches across to meet it. People run to the new shore. Then the new thing pops up in its place and grass runs over the fresh ground. You can keep crafting throughout, and touching the view takes the camera back. When several plates rise together they come up in one movement.

**Room for later updates.** Six more plates, each 18 units across, are already reserved in open water and included in the layout check. Every plate raised by a discovery also has space for at least one more building. An update of 15 to 25 discoveries would use one or two new plates. When the six are used, bigger updates become a second island, reached by the rocket.

**What a bigger island must not break:**

| Concern | Answer |
| --- | --- |
| Places already there | A plate or spot never moves or shrinks once released. New content gets new plates or free spots |
| Old saves | A save stores what was found and the era, not where things are. A test opens every saved example from every earlier version and fails if anything moved, disappeared, or if fewer people live there |
| The hand | Crafting floats in front of the camera, not over a fixed spot, so its size and feel never change |
| The camera | Two views. The **working view** follows what you last changed and stays the same size all game: 45 units across on a phone, 70 on a laptop. Pinch out, or double-tap the sea, for the **whole-island view**, which fits the island at any size |
| A phone screen | Working view first. In the whole-island view, people become dots and districts read by shape and colour: tents, thatch, blue roofs, brick, white towers |
| Things landing far away | The camera glides there in 0.6 s, and only when the spot is off screen |
| Speed | Cost follows what is in view. Plates out of view are skipped, and distant ones use a simpler version (section 10) |

### The people

**What sets the number.** Two things multiply: how many homes there are, and how well people live.

`people = 3 + 2 x answers + homes x (1.4 + 0.05 x answers)`, where *answers* counts the need answers found in the eras reached so far, up to the number each need takes (section 4). The first three people arrive with Folk.

- **More land and buildings, more homes.** House builds the first home. From then on (or from the second era, if a cave was their shelter) every plate raised by a discovery gets a homestead. Village adds 5 homes, Town 8, City 9 towers, Skyscraper the equal of 4. The four era quarters add 7, 9, 11 and 9.
- **Better lives, fuller homes.** Each need answered brings a boat of at least two people and makes every home a little fuller.
- **The number only rises.** In 950 simulated games it never fell once.

The finished island has 77 homes' worth of rooms and 304 people.

**How many are drawn.** Up to 240 on a laptop and 120 on a phone. Through most of the third era everyone who lives there is really out there or behind a door. After that a phone draws the people nearest the camera first, and lit windows stand for the rest. Every person is the same simple figure of about 150 triangles, drawn in at most five batches, so 120 people cost about 18,000 triangles and no shadows.

**What they do.** Each person has a home and a place they go: the farm, the well, the school, the forge, the bench by the lake. They walk there, act for a while, meet someone, and go home. Farmers carry baskets, children trail behind, somebody always waves at the camera. After Time is found they wake at dawn, gather at dusk, and most go indoors at night while windows light up. New places are visited within seconds of appearing.

**How you see growth without a counter:** boats unload newcomers with bundles; dark windows light one by one; grass wears into paths between homes; queues, crowds and washing lines get longer; footsteps and chatter grow in the sound mix; each quarter keeps the look of its era, so the island reads like tree rings, from thatch by the lake to white towers at the edge.

### Growing without breaking what is there

- **The world is a pure function.** `planWorld(found, era, seed)` returns the whole island: land, homes, people and needs. Order does not matter. A returning player's island is rebuilt by calling it once, with no replay.
- **Live growth is the difference between two plans.** After a discovery the game calls `planWorld` again, compares, and animates only what changed.
- **Scatter never reshuffles.** Every possible tree has a fixed position and rank from the seed. More trees means going further down the list. A new building only removes the trees standing on its own spot, and they shrink away.
- **An effect that mentions something you do not have yet waits.** If Paint comes before the village, it paints the one house. New houses arrive painted.
- **Something always stays** (core discoveries; Oddities rotate). When the village becomes a town, the first house keeps its original form. Two checks guard this: `planWorld` with any one discovery removed must give a different plan (all 136), and for everything with a body, a picture at a frozen moment must differ too.

### Staying readable

- At most five tall landmarks (2.8 units or more) per plate, counting a cluster of towers as one. The current layout peaks at four.
- In a phone's working view every tall landmark is at least 24 px high and recognisable by outline.
- People as drawn above; animals are capped at 30 on a phone and 60 on a laptop.
- Detail follows distance: grass, flowers and small props fade out in the whole-island view.

### The end

New World sends a rocket over the horizon, and a small bare rock rises there under its own dawn. It takes at least 11 steps in a row to reach. After it the island stays open to finish and wander.

## 4. What the island asks for

Aimless guessing is this genre's main failure. In 600 simulated playthroughs, a random pair works 100% of the time at the start, 6% after 20 discoveries and about 1% after 60. Even with resting items out of the way it is only 3 to 4% for most of the game. So the island always gives you something to aim at: small wishes from the land, and needs from its people. Both are free and need no AI.

### Needs

**What we take from city builders.** In Caesar III and Pharaoh a house improves one step at a time as water, food, worship, entertainment and washing reach it, always in a known order. In Anno 1800 each supply you add makes room for more people, and a full house can move up a class. ([Caesar III housing](https://www.teoalida.com/games/caesar3/), [Pharaoh housing](https://strategywiki.org/wiki/Pharaoh/Housing), [Anno 1800 population](https://anno1800.fandom.com/wiki/Population)) We keep the ladder of needs, homes that visibly improve, and services carried to each door. We leave out routes, money, workers, stock levels, menus, and houses that slip back.

**A need is a wish with people behind it, not a drain.** Nothing is used up and no clock runs. A need is unanswered until you discover something that answers it, and then it is answered for good.

**In the first era one answer settles a need. From the second era it takes two different ones:** the first eases it, the second settles it. Water may be a well and jars, or a river and a well. Every one of those needs has at least three answers, so there is always a choice.

| Era | Need | What people do | What settles it | What every home gains |
| --- | --- | --- | --- | --- |
| Embers | **Food** | Sit with empty bowls, scratch rows in bare ground | Any one of Farm, Feast, Boat | A basket of vegetables by the door |
| Embers | **Shelter** | Sleep under big leaves, hold a leaf up against the drizzle | Any one of House, Cave | A door mat and shutters |
| Embers | **Warmth** | Huddle, shiver, blow on their hands | Any one of Hearth, Cloth, Coal | Smoke from the roof |
| Clay | **Water** | Walk from the lake with cupped, dripping hands | Any two of Well, River, Pottery | A water jar |
| Clay | **Cleanliness** | Scratch, trail flies and mud, hold their noses | Any two of Bath, Soap, Canal, Cloth | A washing line |
| Clay | **Carrying** | Stagger under huge bundles, sink in muddy ruts | Any two of Cart, Road, Horse, Bridge | A paved doorstep and a little barrow |
| Clay | **Health** | Sneeze in chorus, wrap up in blankets | Any two of Herbs, Honey, Hospital | A herb pot on the sill |
| Bells | **Culture** | Sit in a ring facing an empty tree stump, waiting | Any two of Music, Story, Theatre, Statue, Paint | A painted door |
| Bells | **Learning** | Children hold a stick like a pen and argue over a drawing in the sand | Any two of Book, School, Library, Clock | Books in the window |
| Bells | **Trade** | Stand behind empty boxes, swap hats back and forth | Any two of Market, Harbour, Ship, Gold | A small striped awning |
| Bells | **Play** | Chin on hands, kick a pebble, yawn | Any two of Kite, Festival, Dog, Cat | A toy on the step |
| Brass | **Plenty** | A long queue with bowls winds round the square | Any two of Bread, Orchard, Greenhouse, Mill | Full shelves in the window |
| Brass | **Power** | Ten people push one giant wheel by hand | Any two of Engine, Electricity, Sunfield | A lamp over the door |
| Brass | **Fresh air** | Cough, wave soot away, wipe a grey leaf | Any two of Park, Garden, Turbine | A roof garden |
| Brass | **Distance** | Shout across the island through cupped hands, wave tired feet | Any two of Train, Plane, Balloon, Radio | A mailbox with a flag |
| Stars | **Harmony** | Two groups turn their backs on each other over a line in the sand | Any two of Peace, Love, Civilization | Lanterns strung to the next home |
| Stars | **Wonder** | Stand still and look up, one points at nothing | Any two of Observatory, Fireworks, Aurora | A little telescope |
| Stars | **Future** | Children draw a circle in the sand, point to the horizon | Any two of Rocket, Robot, Moonbase | A pennant with this island on it |

**Why these and no more.** Each need sends the player to a different part of the recipe tree and has a pose you can tell apart at arm's length. Food comes back in the fourth era as Plenty, because a city eating is a different sight from a camp eating. Left out: crime, war and fire (they punish), money and taxes (a spreadsheet), and religion (section 5 keeps it out of the game).

**How a need shows itself.** Three things, always in the world:

1. **People act it out.** Two or three small groups stop and mime it. One group is always in the current view.
2. **One floating object** hangs over the nearest group: an empty bowl, a bar of soap with flies, a blank page. It is a real 3D thing drawn at least 40 px high, because a person is only about 11 px tall in a phone's working view.
3. **Homes show what is settled.** Each settled need adds one small thing to every home: a basket, a water jar, a washing line, a painted door, a bookshelf in the window. A home with everything looks loved.

**One at a time.** However many needs are open, only one is acted out. They come in the table's order, the next one waits until the last is answered, and there is a pause of at least one discovery or 40 seconds between them. If a need is ignored for eight discoveries, its people shrug and another need takes a turn.

**It points without telling.** The mime shows the shape of the answer, never the recipe. Hungry people scratch rows in bare ground with a stick, plant a pebble, water it and wait. Tap them for a line of text ("Berries again. If only something grew where we wanted it"). Tap again and one ingredient hops on the Ring; a third tap makes the second hop. When the answer is more than one step away, the help is always for a step you can make right now.

**Answering one is a small celebration (about 3 s, crafting never stops).** Someone carries the new thing from door to door, and each home brightens as they pass. A boat lands with newcomers. They bring news from elsewhere, so the next wish starts with its first ingredient already showing.

**The Keystone is the gauge.** It is a standing stone by the lake that rises with the first people. It has three sockets. When a need is settled, a small model of what settled it drops into a socket with a clunk; a need that is only eased fills its socket halfway. To know how the island is doing, look at the stone. Tap it for one plain sentence: "26 people. Fed, housed and warm. Water is a long walk." Plain list mode shows every open need as text.

### Eras

There are five, after a wordless opening with no people at all. Eras are never announced in advance and have no tech tree.

| Era | Begins when | Looks like | Homes | Land and homes it brings |
| --- | --- | --- | --- | --- |
| **Embers** | Folk is found | Mud, firelight, bare feet | One lean-to, then the first house and homesteads | None; Farm and others raise land here |
| **Clay** | Embers' 3 needs are settled | Thatch, pots, gardens, dirt paths | Round clay huts | Low cottages: 7 homes at the front |
| **Bells** | 3 of Clay's 4 needs | Blue tile roofs, squares, banners, lanterns | Tall timber houses | Bell quarter: 9 homes |
| **Brass** | 3 of Bells' 4 needs | Brick, chimneys, lamps, engines, warm haze | Brick terraces with lit windows | Brass terraces: 11 homes |
| **Stars** | 3 of Brass's 4 needs | White towers, roof gardens, clean light | Round towers with trees on top | Star gardens: 9 towers at the back |

**You may skip a need.** The Keystone has three sockets in every era, and Clay, Bells and Brass each have four needs. The skipped one can still be answered later and still brings people.

**The Turning: how a new era begins.** This is meant to be the best moment in the game, and it uses the game's own verb.

When the third socket fills, the Keystone hums, its cracks glow, and people gather round it. Nothing else happens until you want it to; it will wait forever. Lift the stone off the island like anything else. It is heavy, and the light dims a little while you hold it. Then **smash it down on the island.**

| Time | What happens |
| --- | --- |
| 0 s | Impact. A longer freeze than any clash, a deep bell note, the whole island jumps |
| 0.2 s | A ring of light runs outward from the lake. Everything it passes hops. Homes gain the new era's touches, people's hats change |
| 1.5 s | The camera eases back to the whole island. The sea draws away from one shore |
| 2.5 s | The new quarter heaves up, water pouring off it |
| 4 s | Its homes pop up one by one, each with a note, building a tune. Boats race in and newcomers jump off |
| 6.5 s | Everyone cheers. The music gains a new voice for good. The era's name stands over the island in big stone letters, then crumbles |
| 9 s | The stone lands back by the lake with one more band around it and three empty sockets |

A tap after two seconds speeds it up. `prefers-reduced-motion` replaces the camera move and shake with a cross-fade. After the fifth era's needs are settled, the last smash sends paper lanterns up from every home, and they return every night.

**What a new era does to combining. Decision: it opens land, homes, people and new things to want. It never opens or closes a recipe.** All 241 pairs work from the first minute, in any era.

Rejected: recipes, elements or items that only work once an era has begun. It would make correct ideas bounce, which teaches players to stop trying, and it would let someone get stuck behind a need they dislike.

**Players who race ahead are rewarded.** Find Engine while people still live in huts, and it works, thumps, and draws a crowd of amazed onlookers. When its era comes, it counts straight away: the socket fills by itself with a cheer. If that makes three, the Keystone is ready again at once. The player still smashes each Turning in order, so no one misses one.

### The rules that keep it fair

| Worry | Rule | How it is checked |
| --- | --- | --- |
| Asking for the impossible | A need is acted out only when an answer is **three discoveries away or closer**. If every open need is further off, nobody asks, and a wish leads towards the nearest one instead | Every step of 950 simulated games: farthest answer 3, average under 2, and one of the steps could always be made at once |
| Food must come first | Every answer to Food needs people first, and people plus earth makes a farm. So everyone meets hunger before the farm, and is always one step from it | Checked in every one of those games, and by proof over the tree |
| Being locked out | No recipe depends on a need, an era or the number of people | A player who avoids answering needs whenever possible still finds 63 discoveries before running out of anything else to make, and then finishes the game |
| Ignoring needs | Nothing gets worse. That boat of newcomers just has not come yet | Number of people never falls, in any game |
| Leaving for a week | Nothing happens while the game is closed: no hunger, no decay, no missed reward. People gather at the shore and wave when you return | The world does not read the date |
| Becoming a chore | One need at a time, no timers, no upkeep, no red marks. A settings switch, "Quiet people", stops the miming and leaves everything else working | Playtest question in milestones 2 and 4 |

**Pacing.** Simulated players who follow the needs about half the time reach the eras at about 12, 19, 37, 54 and 70 discoveries, and settle the last at 85. Players combining at random reach them at about 46, 67, 81, 98 and 113. Either way most of an era is spent on things nobody asked for, which is what keeps it a toy.

### Wishes

Needs belong to people. Wishes belong to the land, and carry the game before people arrive and between needs.

- Up to three spots on the island show something missing: a dry hollow, an empty jetty, a bare patch of sky. When a need is being acted out it takes one of the three places. Each wish is for something you can make right now.
- **One wish always leads somewhere big:** towards the first people, then towards the next need, then towards New World. The others are picked from anything open.
- **Tap a wish** for one line of text. Tap again and one ingredient hops on the Ring. Tap a third time and the second hops too.
- **A gentle nudge.** After five duds in a row, or 90 seconds without a discovery, the nearest need or wish calls out by itself. Once you hold something, tokens in a family that still has a partner for it glimmer.
- **Common sense counts.** 83 results have more than one recipe, and everything that gates a large part of the tree has several or is a pair of basic things. Playtests from milestone 2 log every dud pair and every hint used. A pair three testers try should become a recipe; an item most testers needed a hint for gets another one.

In simulation at least one hand-made discovery is always open until the last one is found, and usually nine to twenty-one are.

## 5. Oddities: the AI-made layer

**Decision: make the AI combos in advance and ship them as a file.** Live AI is a later, separate choice.

The 140 core items form 9,870 pairs, of which 241 are recipes. The other 9,629 are few enough to go through in advance. Builders use the Claude and Gemini subscriptions OrcDev already has to pick the **3,000 or so pairs that suggest something** (about 31%) and give them about **600 Oddities** (a tea volcano, a cloud with shoes). No Oddity answers more than six pairs. The rest stay honest duds, which dim and so help the player narrow things down. Covering nearly everything would put 14 or more unrelated pairs on each Oddity, and players would see the filler.

This gives instant answers, offline play, no moderation risk while playing, and no running cost. The whole file is about 100 KB before compression.

- **They cannot touch the core tree.** Core recipes are looked up first. An Oddity is never a core item, never has a core item's name or a synonym of one, and never counts toward progress, a need or an era. The build fails if one does.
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
- **Five home styles**, one per era, plus the first house and the city towers. Each settled need adds one shared prop to every home, so 18 small props make hundreds of looks.
- Four lighting states: first twilight (violet, lit only by embers), day, dusk, night with lit windows.
- Almost no interface: a settings gear, names under the Ring's tokens and the name of what you just made, in one rounded open-licence font shipped with the game.

**Why not downloaded models.** Free sets (Kenney, Quaternius, KayKit) cover most of the list and their licence (CC0) allows it, but they differ in proportion and bevel, which recolouring does not fix. They also could not build Oddities. A scratch test settled it: 16 models written as part lists produced a full island that already holds together as one style, at about 80,000 triangles once small parts are kept coarse.
- **What that test did not cover is animals.** So the three hardest, dragon, whale and horse, are built in milestone 2, long before the rest. If OrcDev turns one down twice, all 13 or so animals come from CC0 packs (Quaternius first), flattened and recoloured to the palette by a script and credited in `docs/CREDITS.md`. People, buildings, props and Oddities stay code-built either way.

## 7. Sound

- **Clash sounds are layered.** Each item has one of nine materials (stone, wood, water, metal, glass, soft, fire, air, spirit) with three samples each. A clash plays both materials plus a thump, with pitch shifted by up to 8% and volume by speed.
- **The score grows with the island.** One slow piece in one scale, played by the game from short notes. Each family adds a voice when its first item is found. Each new era adds a deeper voice, and Music adds the melody. No recorded soundtrack is needed.
- **Every discovery plays three notes** that fit whatever is playing.
- Quiet place sounds (waves, birds, forge) follow the camera.
- Sound starts on the first touch. Set `navigator.audioSession.type = 'playback'` where it exists, so an iPhone's silent switch does not mute the game. A mute button is always in reach.
- Samples: Kenney's CC0 audio packs (no account), plus sounds synthesised in code.

## 8. Architecture and data

The rules know nothing about 3D. The 3D code never decides a result.

```
src/
  game/      pure TypeScript, no Three.js, no DOM: catalog, resolve(), needs, eras, wishes, planWorld(), save code
  forms/     parts kit, palette, buildForm(): part list to geometry (core items and Oddities)
  world/     terrain, plates, scatter, moving things, laws, and the director that animates plan changes
  hand/      input, the Ring, held objects, clash detection, Rapier
  fx/ audio/ particles, shake, hit-stop; material layers and the score
  ui/        React over the canvas: name plate, settings, plain list mode, wish text
  main.ts    renderer, frame loop, quality control
content/     items.ts, needs.ts, plates.ts, sites.ts, wishes.ts, oddities.json
tools/       check-recipes, check-needs, check-layout, contact-sheet (pictures of every model), bench
```

One turn: `hand` reports a pair, `game.resolve` returns an outcome, the store saves it, `planWorld` gives the new plan, the `director` plays the difference. A Turning is the same turn with `era + 1` instead of a new item. React reads the store and never runs per frame.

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

type Need = {
  key: string; era: 1 | 2 | 3 | 4 | 5; order: number;
  answers: ItemKey[]; settles: 1 | 2;           // how many different answers settle it
  mime: MimeId; sign: FormSpec;                 // what people act out; the object that floats above them
  homeProp: FormId; line: string;               // what each home gains; the tap text
};
type Plate = { id: PlateId; at: [x: number, z: number]; radius: number; joins: PlateId | null; era?: 2 | 3 | 4 | 5 };
type WorldPlan = {
  plates: PlateId[]; sites: SiteId[]; homes: HomeId[]; laws: LawId[];
  people: number;                               // from homes and answers, section 3
  needs: { key: string; found: number; settled: boolean }[];
  asking: { need: string; steps: ItemKey[] } | null;   // at most one, within three discoveries
  canTurn: boolean;                             // three sockets filled
};
declare function planWorld(found: ReadonlySet<ItemKey>, era: 0 | 1 | 2 | 3 | 4 | 5, seed: number): WorldPlan;

type Outcome =
  | { type: 'new'; item: ItemKey } | { type: 'known'; item: ItemKey }
  | { type: 'oddity'; id: number; isNew: boolean } | { type: 'nothing' } | { type: 'pending' };
```

**People** are not simulated in the rules. The plan gives a number, and `world/` turns it into walkers: each picks a home and a place from the plan, decides where to go five times a second at most, and is moved in between by a cheap interpolation. They have no memory and are not saved.

**Terrain** is one height function, split into one mesh per plate: the plates joined with rounded seams, plus a sum of layers (hill, lake, volcano, river), each with a strength from 0 to 1. Growing means moving one strength while everything standing on the ground follows it.

**Drawing.** Repeated things use one instanced mesh per model. Finished buildings are merged into one mesh per plate, and only the building being built is separate. Wind sway and water run in the shader. The shadow map (1024 on phones, 2048 on laptops) is redrawn when something static changes, and once the sun has moved half a degree, which is about 1.5 times a second during the day cycle. People, animals and clouds use a soft blob shadow on the ground. Grass, flowers and pebbles cast none, and swaying plants keep a still shadow.

**Physics** covers only what is in the hand, the debris and the falling result: at most 40 bodies, on a simplified copy of the terrain. Nothing standing on the island is a physics body.

**Checks on every push:** types, lint, unit tests for `game/`, the recipe check (every item reachable, no pair with two results, no family over 16, every effect present, every wish written), the needs check (section 4's table of rules, over simulated games), the layout check, the old-saves check, the order and "something always stays" tests, and a browser run that plays the slice from start to finish and records the performance counters.

## 9. Stack

**Decision: TypeScript now, with the rules behind a boundary narrow enough that Blood can take them over later.** The table is the stack; Blood is covered after it.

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

### Blood

[Blood](https://github.com/anomalyco/blood) is a new language that compiles to small, fast WebAssembly. OrcDev asked whether the game could use it. We tried it on 2026-12-23 with version 0.0.19, its first public release, one day old.

**It did well.** A small island simulation written in Blood compiled on the first attempt, gave exactly the same results as its TypeScript twin, and ran a step in 3.7 millionths of a second against 10.7. A second run by the planner gave 3.5 against 9.6. The file is 11 to 12 KB compressed.

**What that means for this game.** The test ran a food economy on every frame. This design has no such thing: needs, eras and people are worked out once per discovery. The planner timed those real rules, in plain JavaScript on a desktop, at about 0.01 ms per discovery and 0.16 ms at worst. The tested code is a fair, somewhat heavy, stand-in for the walking crowd, which does run every frame, and there both languages use less than 0.1% of a desktop frame. **Players would not notice either way.**

| Option | Verdict |
| --- | --- |
| A. The whole game in Blood | **Not possible today.** It has no 3D engine, no browser graphics, sound or touch support, and no physics library. We would be writing those instead of a game |
| B. Rules in Blood now, Three.js for the rest | **Works, at OrcDev's risk.** It adds a compiler, Clang 19 or newer and a WebAssembly linker to every build, a hand-written bridge, and harder debugging. Blood warns of "no backward compatibility before 1.0", has about 800 open issues and takes no outside fixes |
| C. TypeScript now, ready for Blood | **Recommended.** The same game for players, one set of tools, and a later swap stays small |

**The boundary.** Three functions, numbers in and numbers out. Everything on the other side of them (3D, sound, interface) never learns which language answered.

```ts
interface Rules {
  load(content: Uint8Array): void;                       // recipes, needs, plates: built from content/*.ts into one flat table
  resolve(a: number, b: number): number;                 // item ids in; result id, or -1 for no recipe
  plan(found: Uint8Array, era: number, seed: number, out: Int32Array): number; // fills out, returns its length
}
interface Crowd {                                        // the one per-frame part, kept separate
  step(ms: number, plan: Int32Array, out: Float32Array): number; // x, z, facing, pose for each person drawn
}
```

- `src/game/` implements `Rules` and `src/world/crowd.ts` implements `Crowd`. A thin wrapper turns the numbers into the friendly `WorldPlan` of section 8, and it is the only code that calls them.
- **Forbidden inside:** strings, objects crossing the line, callbacks, the clock, `Math.random`, and imports from outside the folder. A lint rule enforces it from milestone 1.
- **Whole-number arithmetic in `Rules`,** so two languages cannot round differently. The number of people is `3 + 2a + round(h x (28 + a) / 20)`, the same formula as in section 3.
- **A golden file** of 1,000 cases (found, era, seed, and a checksum of the plan) is written in milestone 2. Any new version, in any language, must match all of them.
- Calls stay few and large. In the test, asking Blood about one person at a time was about 200 times slower than sharing one block of numbers.

**When to swap.** All three of these: Blood promises that new releases keep old code working; it builds for the web on an ordinary Linux build machine from one pinned download; and a Blood version passes the golden file. Plus one reason to bother: OrcDev wants it, or `Crowd` takes over 1 ms a frame on the test phone.

**If OrcDev chooses B:** milestone 1 stays as it is, because it has almost no rules. Milestone 2 writes `Rules` in Blood, pinned to one version, with the compiled file kept in the repo so hosting needs no new tools. If a compiler fault holds the milestone up, `Rules` is rewritten in TypeScript behind the same three functions.

## 10. Performance budget

Phone means a mid-range one from about 2023 (Samsung Galaxy A54 or similar) and an iPhone 13. Laptop means a MacBook Air M1 or an Intel laptop with integrated graphics.

| Measure | Phone | Laptop | How it is measured |
| --- | --- | --- | --- |
| Frame rate, full island, 304 people, in both views | 60 fps median, 1% low at least 40 | 60 fps, 1% low at least 55 | `?bench` on the real device |
| Worst frame in a clash, a rising and a Turning | 33 ms | 20 ms | `?bench` |
| People drawn and moving | 120 | 240 | Counter in `?bench` |
| Draw calls, shadows included | 120 | 200 | `renderer.info`, automatic on every push |
| Triangles drawn, shadows included | 350,000 | 900,000 | Same |
| Pixel ratio | 1.5, may drop to 1 | 2, may drop to 1 | Quality control log in `?bench` |
| Memory, JavaScript heap | 150 MB | 250 MB | Chrome remote debugging, after 20 minutes |
| Download before first clash | 2 MB | 2 MB | Playwright network log on every push |
| Whole game | 6 MB | 6 MB | Same |
| First frame / first grab | 2.5 s / 5 s | 1.5 s / 3 s | Playwright throttled to 10 Mbps; then by hand on the phone |
| Heat | No more than 15% fps loss after 15 minutes | Same | `?bench=long` |

`?bench` loads a finished island, flies a fixed 60-second path, triggers ten clashes, one rising and one Turning, and shows one pass/fail screen that can be screenshotted. An automated browser on a desktop cannot stand in for a phone's frame rate, so **each milestone needs one run on a real phone, including a mid-range Android**. If OrcDev does not have one, borrow one before milestone 2 closes.

When frames run long, reduce in this order: pixel ratio, shadow size, grass and flowers, number of moving things. Never remove a discovery. Bloom is laptop only; phones fake glow with sprites.

**A bigger island must not cost more per frame.** Plates outside the view are skipped. In the whole-island view each plate switches to a simpler version without grass, flowers or small props. The terrain is about 9,000 triangles at full size, because empty sea has none.

A scratch render of this version's layout, at full size with 77 homes' worth of buildings, drew **163,000 triangles in 106 batches with 240 people**, and about 146,000 with 120 people in a phone's whole-island view, shadows included. The 25-discovery slice drew 27,000. That test skipped nothing and used about 45 simple models rather than all of them, so builders should treat 250,000 at milestone 3 as the warning line. It ran on a desktop graphics card and says nothing about a phone's frame rate.

When milestone 3 is over budget, the order of cuts is: people drawn, trees per plate, props per home. The number of people living there is never cut.

## 11. Saves

- Saved in the browser (`localStorage`) after every discovery: found items, the era, tried pairs, Oddities, seed, settings. Land, homes, people and needs are worked out from those, never saved. Under 10 KB.
- **An island fits in a link.** Because the world depends only on what was found and the era, a version byte, the seed, the era and one bit per item come to 23 bytes: 31 characters. Adding Oddities makes about 130. "Copy my island" gives a link that opens a view-only visit, with a button to continue it as your own.
- The link is also the backup. Safari deletes a site's stored data after seven days without a visit unless it is on the home screen, so the game offers the link at 10 discoveries and again at 50.
- Item ids are permanent. New items may be added; none is renumbered. An old save opens in a new version with everything it had, in the same places, with at least as many people. An era already reached is never taken back, even if an update adds needs to it.
- **Closing the game for a week changes nothing.** The date is not saved or read.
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
**Build:** project setup and checks, the `Rules` boundary, renderer and quality control, parts kit, the Ring, hand and Rapier, clash timeline, sound layers.
**Riskiest assumption:** that this feels great on a phone, and that the Ring works with 100+ items. A test mode fills the Ring with all 140 names on simple shapes, with at least 16 abstract ones (Dream, Story, Peace, Energy) drawn properly, so the second question is answered now.

Exit:
- [ ] OrcDev plays it on a phone and wants to keep clashing things. If not, stay here.
- [ ] With 140 tokens, five people who have not seen it each find six named items on a phone: median 5 s or less, none over 12 s.
- [ ] OrcDev tries Rapier and the hand-written physics unlabelled on a phone. Rapier stays only if it is clearly better.
- [ ] Outcome never depends on speed or angle: 1,000 scripted clashes, no mismatch.
- [ ] Download before first clash is under 2 MB; phone frame-rate limits pass.

### Milestone 2: The vertical slice

**Play:** all 25 discoveries of section 14 with their real effects. A twilight rock becomes a green island with a volcano and a lake. Three people arrive hungry. You feed, house and warm them, then smash the Keystone and turn the island to Clay: a new quarter rises, seven huts pop up, and 26 people live there. Saves, the island link, wishes and the first growing score.
**Build:** `planWorld`, director, terrain, plates Home, Crag, Grove, Meadow and Low cottages, scatter, first laws, wishes, saves; the first three needs, people walking and miming, the Keystone, one Turning. Off the island: dragon, whale and horse as an art test.
**Left out on purpose:** needs that take two answers, and everything Clay asks for. After the Turning nobody asks for anything, so nothing is requested that this build cannot make.
**Riskiest assumption:** that hungry people and a growing island make players want to combine, and that it feels like play rather than chores.

Exit:
- [ ] Five new players, no instructions: at least four reach the Turning within 30 minutes, and at least three find all 25.
- [ ] At least four of them, asked "what do these people want?" within a minute of the first mime, say food.
- [ ] At least four find the farm within three minutes of that, and none needs more than two taps for help.
- [ ] Asked afterwards what they were trying to do, at least three name the people or the island, not "finding combinations".
- [ ] At most one calls the people a chore. If more do, needs go back to being wishes and people simply follow homes. That is a change to one table, not to the code.
- [ ] Shown the first and last picture, all five say unprompted that the island got bigger and more people live there.
- [ ] At least four of them react out loud to the Turning, or ask for the next one.
- [ ] Every order gives the same island: 500 random orders, identical plans. The golden file of 1,000 cases is written and passes.
- [ ] Reload rebuilds the island in under 1 s, identical. A save opened with the clock set a month ahead is identical too.
- [ ] Phone budget passes at slice scale; the art matches the approved direction in OrcDev's judgement.
- [ ] OrcDev accepts the dragon, whale and horse, or the animals move to CC0 packs.
- [ ] **OrcDev decides whether to continue.**

### Milestone 3: The whole island in grey

**Play:** two sliders, discoveries from 0 to 136 and era from 0 to 5. Every plate, home, site, person and moving thing is present as a plain grey-box stand-in, with final sizes and positions.
**Build:** all plates and sites, risings, the two camera views, caps, detail-by-distance, merging, `?bench`, a rough mime for all 18 needs.
**Riskiest assumption:** that an island five times as wide as it began, with 304 people, stays readable and fast. Testing it before the art is made keeps a bad answer cheap.

Exit:
- [ ] The full phone and laptop budgets pass on real devices, in the working view and the whole-island view.
- [ ] Nothing overlaps and the land is always one piece: script check at every stage, over 200 random orders.
- [ ] Shown the full island on a phone, five people each name at least 12 of 15 landmarks from outline.
- [ ] Shown the 18 mimes on a phone, five people each name the need for at least 14.
- [ ] A dummy update placed on a spare plate opens 50 old saves: nothing moves, nobody leaves.
- [ ] The "something always stays" test passes for all 136.

### Milestone 4: The complete hand-made game

**Play:** everything, start to finish, with no AI anywhere.
**Build:** in three playable batches that follow the eras: everything up to the end of Clay; Bells; Brass, Stars and the ending. Each batch includes models, homes, effects, wishes, mimes, its Turning and sound.
**Riskiest assumption:** that code-built models stay charming 136 times over. Every batch ships a contact sheet for approval, and the hardest shapes were settled in milestone 2.

Exit:
- [ ] All 136 found, and all five eras reached, by a scripted player and by at least two people.
- [ ] No tester is stuck for more than 3 minutes with needs and wishes available.
- [ ] Two testers told to ignore the people still reach New World.
- [ ] At least three of five testers name a Turning among their favourite moments.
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

25 discoveries from 43 working pairs, five steps deep, with three needs and one Turning. All ten ways to pair the four elements work, so a new player's first clashes cannot fail. New land rises four times: Crag for Volcano, Grove for Tree, Meadow for Farm, and Low cottages at the Turning. In 1,000 simulated games using only these pairs, people arrived after 10 to 22 discoveries, an answer to their need was never more than three discoveries away, and every game reached the Turning.

| State of the slice | Land across x deep | Homes | People |
| --- | --- | --- | --- |
| Everything except Farm, House and Hearth | 32 x 33 | 0 | 3, asking for food |
| Farm added | 48 x 33 | 0 | 5, asking for shelter |
| House added | 48 x 33 | 4 | 13, asking for warmth |
| Hearth added | 48 x 33 | 4 | 15, Keystone glowing |
| After the Turning | 48 x 47 | 11 | 26 |

 A slice pair is one whose two ingredients and result are all in this table; section 15 lists a few more pairs for the same results, which need later items.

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
| 22 | Folk | Life + Mud; Life + Earth | Three peg-people climb out of the mud, shake themselves clean and wave when tapped. **The Keystone rises by the lake.** Soon they rub their bellies and scratch rows in the ground | "Footprints, but no feet." |
| 23 | House | Brick + Folk | People carry the bricks over, and a red-roofed house builds itself by the lake, with a smoking chimney. A homestead pops up on every other piece of land. Settles **Shelter** | "They have nowhere to sleep." |
| 24 | Farm | Folk + Earth; Folk + Sprout | **Meadow rises.** A red barn and four striped plots; people carry baskets home. The plots show bare rows until Sprout is found, then crops. Settles **Food** | "Berries again. If only something grew where we wanted it." |
| 25 | Hearth | Fire + Folk | A fire ring with log seats by the lake. People gather, hold out their hands and lean on each other. Settles **Warmth** | "It gets cold when nobody is moving." |

## 15. The core tree

136 discoveries, 241 pairs. ◆ marks the slice. Checked by script on 2026-12-23: every item is reachable from the four elements, no pair has two results, no family exceeds 16, and the slice is complete by itself. Nine discoveries are new in this version because needs lacked answers: Well, Canal, Soap, Bath, Herbs, Hospital, School, Statue and Park. Milestone 1 turns these tables into `content/items.ts` and moves the check into the repo; after that the code is the source of truth.

Item wording here describes the usual case. An effect that refers to something not yet found leaves that part out until it is. "The Vale" means Home and the Village green together; "the Works" is the Works slope.

**Water** (12, with the element Water)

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
| Well | Tools + Water; Brick + Water; Folk + Lake | Village green | site | A round stone well with a bucket on a crank; people queue, chat and splash each other. |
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
| Salt | Ocean + Sun | Long beach | site | Four white salt pans dry in a row behind the beach. |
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
| Stars | Moon + Spark; Moon + Fire | Sky | law | The sky deepens for a few seconds and stars come out; they return every dusk and night. |
| Rainbow | Rain + Sun | Sky | law | A solid, toy-like rainbow stands over the Vale after every shower. |
| Storm | Wind + Lightning; Wind + Rain | Sea | law | A dark anvil cloud patrols the horizon, with rough water under it. |
| Aurora | Stars + Ice | High crag | law | Green and pink ribbons hang over the high ground, faint by day and bright by night. |
| Observatory | Lens + Stars | High crag | site | A domed observatory opens on the crag and draws lines between the stars. |
| Moonbase | Rocket + Moon | Sky | site | A tiny lit dome appears on the moon and blinks back at the lighthouse. |

**Fire** (12, with the element Fire)

| Result | Made from | Plate or zone | Kind | What changes on the island |
| --- | --- | --- | --- | --- |
| ◆ Magma | Earth + Fire; Stone + Fire | Home | terrain | Glowing cracks open along the back ridge and light the rock around them. |
| ◆ Spark | Fire + Air; Stone + Stone | Everywhere | law | Fireflies of light wander the island and gather round whatever the player holds. |
| ◆ Volcano | Hill + Magma | Crag | terrain | The ridge heaves into a cone with a lava lake; it smokes, and burps sparks every minute. |
| ◆ Lightning | Cloud + Spark; Cloud + Energy | Home | law | Now and then a cloud flashes and a bolt strikes the highest point. |
| ◆ Hearth | Fire + Folk | Home | site | A fire ring with log seats becomes the place where people gather at dusk and warm their hands. |
| Kiln | Brick + Fire | Works slope | site | A beehive-shaped kiln glows on the right-hand slope. |
| Electricity | Energy + Metal; Lightning + Metal | Works slope | site | Poles and wires walk from the Works to the Vale; blue sparks run along them. |
| Lamp | Electricity + Glass; Fire + Glass | Everywhere | dress | Lanterns on posts light the lakeside path; street lamps and window lights join as places are built. |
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
| Grain | Farm + Sun | Meadow | dress | The plots turn gold and ripple in the wind. |
| Orchard | Farm + Tree | Meadow | scatter | Neat rows of fruit trees fill the slope behind the barn. |
| Garden | Flower + Folk; Pottery + Flower | Home | dress | A fenced flower garden with hedges is laid out by the lake; each house also gets its own beds. |
| Honey | Bee + Tree | Meadow | site | Pastel beehives line up beside the orchard. |
| Greenhouse | Garden + Glass | Far field | site | A glass house full of giant plants glows at night. |
| Herbs | Folk + Moss; Flower + Tools; Moss + Flower | Grove | site | A crooked herb hut with bundles hung to dry opens at the edge of the grove. |
| Park | Town + Tree; Garden + Town; City + Tree | City shelf | site | A round green with a pond, big trees and a bandstand opens between the towers. |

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
| ◆ Folk | Life + Mud; Life + Earth; Life + Clay | Home | life | Three peg-people climb out of the mud, shake themselves clean and wave. The Keystone rises by the lake, and from now on people have needs. |
| Time | Sun + Moon | Sky | law | Days begin: an eight-minute cycle of dawn, noon, dusk and night, with lights and sleep to match. |
| Family | Folk + Folk | Village green | life | Children half the usual size appear, play tag and follow the grown-ups to work. |
| Love | Family + Flower | Village green | law | Folk pair up and hold hands; small hearts rise when two of them meet. |
| Dream | Folk + Moon | Home | law | Folk nap by the lake and give off bubbles that show things this island has not made yet: living hints. |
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
| Soap | Salt + Flower; Flower + Coal | Long beach | site | Pastel soap bars dry on a rack by the beach and bubbles drift inland on every breeze. |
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
| ◆ House | Brick + Folk; Timber + Folk | Home | site | The folk carry bricks over and the first house builds itself by the lake. Every other piece of land, now and later, gets a homestead. |
| Road | Brick + Wheel; Stone + Wheel | Everywhere | terrain | Paved roads link every built place; new buildings connect themselves. |
| Bridge | Timber + River; Stone + River | Home | site | A humpback bridge crosses the river and folk begin to use both banks. |
| Village | House + House; Family + House | Village green | evolve | Five more homes rise round a square and fill with people. The first house stays as it was built. |
| Tower | Brick + Hill | High crag | site | A lone watchtower stands on the hill with a flag. |
| Market | Cart + Village | Village green | site | Striped stalls fill the village square with whatever the island produces. |
| Harbour | Village + Ocean | Harbour point | site | A stone quay replaces the jetty; boats and ships now dock there. |
| Lighthouse | Harbour + Fire; Tower + Lamp | Harbour point | site | A striped lighthouse on the front-left point sweeps its beam over the sea. |
| Library | Book + House; Book + Village | Uptown | site | A round library with a tall window; tapping it replays any discovery. |
| Factory | Engine + House | Works slope | site | A saw-tooth roof with three chimneys; its crates feed the train and market. |
| Theatre | Music + House; Story + Village | Uptown | site | An open-air stage where folk replay stories at dusk. |
| Town | Village + Road; Market + Village | Uptown | evolve | Eight tall homes rise along the roads of Uptown, with people at the windows; the village stays as its centre. |
| City | Town + Electricity; Factory + Town | City shelf | evolve | Nine towers full of people step up toward the back of new land behind the Works. |
| Skyscraper | City + Glass | City shelf | site | One glass tower rises over the city, with clouds reflected in it and people moving on every floor. |
| Hospital | Herbs + House; Herbs + Village | Uptown | site | A white house with a big round window and a garden bench; people hobble in and skip out. |
| School | Book + Family; Tools + Family | Uptown | site | A schoolhouse with a bell and a chalkboard; children stream out of it every afternoon. |

## 16. Risks and open choices

| Risk | Early test | If it fails |
| --- | --- | --- |
| The clash is not fun enough | Milestone 1, OrcDev on a phone | Stay and tune; nothing else matters until it is |
| The Ring is slow with 100+ items | Milestone 1, all 140 names | Two rows of smaller tokens; then a pull-up shelf, still in 3D |
| The full island is a mess or too slow | Milestone 3, grey boxes | Fewer moving things, then merge minor sites; cut discoveries last |
| Code-built models look cheap or alike | Milestone 2, dragon, whale and horse | Animals from CC0 packs, recoloured to the palette |
| Needs feel like chores | Milestone 2, five new players | Needs go back to being wishes; people follow homes only. One table changes |
| Mimes are unreadable on a phone | Milestone 2 for three, milestone 3 for all | Bigger floating object, fewer needs per era |
| The Turning gets tiresome | Milestone 4 | It shortens to 4 s after the second one |
| A crowd of 304 is too slow or too busy | Milestone 3, grey boxes | Draw fewer; more lit windows |
| Five eras of homes and nine more models is too much work | End of milestone 2 | Merge Brass and Stars; the needs table allows it |
| Fixed places feel impersonal | Milestone 2 playtest question | Let players nudge or swap houses within a plate |
| Blood is chosen and a compiler fault stops work | Milestone 2, before any 3D depends on it | Rewrite three functions in TypeScript behind the same boundary |
| Oddities are filler | Milestone 5, first 40 | Ship fewer, or none; the game is complete without them |

**Settled by OrcDev on 2026-12-23:** faceted low-poly toy look; the game places things; AI combos made in advance.

**For OrcDev to decide:**

1. Approve this version, or ask for changes.
2. Blood. Recommended: TypeScript now, ready for Blood later (option C in section 9). The alternative is Blood for the rules from milestone 2 (option B).
