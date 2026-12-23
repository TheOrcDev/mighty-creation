# 100 more combinations

Status: a proposal, not approved. Work item W41, 2026-12-23. Nothing of it is built. It adds to section 15 of `docs/PLAN.md`; that section and `content/` stay the truth until OrcDev says yes.

Contents: [1 In short](#1-in-short) · [2 The new finds](#2-the-new-finds) · [3 New ways to old finds](#3-new-ways-to-old-finds) · [4 Balance](#4-balance) · [5 What was checked](#5-what-was-checked) · [6 Pacing, people and the ending](#6-pacing-people-and-the-ending) · [7 What it costs](#7-what-it-costs) · [8 Order of building](#8-order-of-building) · [9 Open choices and weak spots](#9-open-choices-and-weak-spots)

## 1. In short

- **100 new pairs, 64 new discoveries.** 64 pairs each lead to something new, 26 are a second way to one of those 64, and 10 are extra ways to old discoveries that players would try anyway.
- The game grows from 136 to **200 discoveries**, from 251 to **351 pairs**, and the counter from 140 to **204**.
- 44 of the 64 are about people and their town; 20 are animals, nature and sky. Everything people build has people in its chain.
- **No pair is taken**, by a core recipe or by an Oddity. Nothing has to be freed.
- No supply number changes. Eras turn after almost the same number of finds as today.
- **What limits it is the detail a phone can draw**, not the download: a finished island already uses 326,726 of 350,000 triangles. Room must be made first (section 7).

**Why 64 and not 100 new things.** Today a discovery has 1.8 ways to it, and that is what makes sensible guesses work. With 100 new things on 100 pairs each would have exactly one way, and most good ideas would bounce. 64 also gives a round 200, stays well under the ceiling of 255 item numbers (51 stay free), and fills a link's bits exactly (25 bytes). And each new thing needs a model, a place and a behaviour of its own; 64 good ones beat 100 thin ones.

**The five best:** Turtle + Rabbit = Race, Engine + Cart = Car, Festival + Wheel = Funfair, Time + Tree = Seasons, Fossil + Life = Dinosaur.

## 2. The new finds

- **Goes with** is the need whose scene and thinking it belongs to. **It adds no supply** (section 6 shows what happens if it did).
- **Possible / made**: the middle of 500 simulated games by a player who follows about half the shortages. "Possible" is the find after which both ingredients are there, with its era. "Made" is when half of the simulated players had it. Simulated players pick blindly among everything possible; a person tries what looks sensible, so expect real numbers between the two, and earlier for obvious pairs such as Flower + Sun.
- Effects that mention something not found yet leave that part out, as in section 15.
- "(new)" is one of the spare plates already reserved in `content/plates.blood`: Promenade is spare 3, Station side spare 4, Power hill spare 5, Airfield spare 2. Spare 1 and 6 stay free.

### Streets and shops (6 finds, 9 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Mall** | Market + House | Town, glass | Station side (new) | site | A big bright hall with a glass roof, moving stairs and a dozen little shops inside; people come out with stacks of boxes. | - | 173, Stars / 187 | 1 |
| **Cafe** | Feast + House | Town, wood | Uptown | site | Small round tables and parasols stand outside a cosy corner house; people sit, chat and sip. | Food | 47, Bells / 105 | 1 |
| **Bank** | Gold + House | Town, stone | Uptown | site | A solid house with columns and a round safe door; a guard hops up and down in front of it. | - | 179, Stars / 190 | 1 |
| **Hotel** | Town + Dream; Skyscraper + Dream | Town, stone | Station side (new) | site, tall | A tall house with many small balconies; guests arrive with cases and the windows go dark one by one at night. | Homes | 105, Stars / 158 | 2 |
| **Letter** | Paper + Love; Paper + Village | Materials, soft | Everywhere | dress | Red letter boxes stand on street corners, and someone with a big bag goes from door to door. | - | 93, Stars / 139 | 1 |
| **Phone** | Bell + Electricity; Radio + Folk | Machines, metal | Everywhere | dress | Little phone boxes light up on the corners; one rings, someone runs, and a chat bubble pops up. | - | 73, Brass / 140 | 2 |

### On the move (10 finds, 13 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Garage** | Car + House | Machines, metal | Station side (new) | site | A workshop with a wide door; a car goes up on the lift, sparks fly, and it rolls out shining. | - | 132, Stars / 163 | 1 |
| **Bike** | Wheel + Wheel | Machines, metal | Village green | life | Three people pedal round the village and along the roads, ringing their bells. | Carrying | 44, Bells / 98 | 1 |
| **Car** | Engine + Cart; Engine + Wheel | Machines, metal | Everywhere | life | Small round cars in many colours drive along the roads and wait for people who cross. | Carrying | 64, Brass / 132 | 1 |
| **Traffic light** | Lamp + Road | Fire, glass | Everywhere | dress | Red, amber and green lamps stand at the crossings, and everyone stops and goes with them. | - | 58, Bells / 126 | 1 |
| **Bus** | Car + School | Machines, metal | Station side (new) | site | A yellow bus waits at a shelter with a queue; it leaves with full windows and comes back. | Carrying | 137, Stars / 168 | 2 |
| **Tram** | Train + Town; Electricity + Cart | Machines, metal | Uptown | life | A bright yellow tram hums along the avenues, rings its bell and picks people up at every stop. | Carrying | 83, Stars / 139 | 2 |
| **Station** | Train + Village | Town, stone | Station side (new) | site | A long platform with a glass roof and a round clock; the train now stops and people get off. | Carrying | 84, Brass / 143 | 2 |
| **Tunnel** | Road + Mountain | Stone, stone | High crag | site | A round stone gate opens in the cliff; carts and cars go in and come out on the other side. | Carrying | 73, Brass / 141 | 2 |
| **Ferry** | Boat + Road; Ship + Car | Machines, wood | Sea | life | A flat white boat with a ramp goes back and forth along the shore and carries people and carts. | Carrying | 85, Stars / 141 | 2 |
| **Airport** | Plane + Road | Sky, metal | Airfield (new) | site, tall | A runway with lights, a control tower and a hangar; the plane now lands, rests and takes off. | Carrying | 143, Stars / 169 | 2 |

### Work and power (6 finds, 9 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Recycling** | Factory + Park | Materials, metal | Power hill (new) | site | Coloured bins stand on the corners, and a green truck takes them to a yard where old things become new ones. | Cleanliness | 140, Stars / 169 | 1 |
| **Crane** | Engine + Tower | Machines, metal | City shelf | site, tall | A yellow crane swings over a half-built house and lifts beams; the house grows a floor each day and starts again. | - | 113, Stars / 155 | 2 |
| **Quarry** | Hill + Tools | Stone, stone | Power hill (new) | site | Steps are cut into a pale slope; blocks stand in rows and someone chips away all day. | - | 50, Bells / 127 | 2 |
| **Power plant** | Factory + Electricity; Coal + Electricity | Fire, metal | Power hill (new) | site, tall | Two wide white towers puff clean steam, and wires on tall masts run from here to every quarter. | Warmth | 77, Brass / 142 | 2 |
| **Water tower** | Tower + Water; Tower + Well | Water, metal | Power hill (new) | site, tall | A round tank on long legs stands above the roofs; taps drip in the streets below. | Water | 84, Stars / 150 | 2 |
| **Dam** | Waterfall + Tools; Canal + Stone | Water, stone | High crag | site | A curved wall holds back a small blue lake above the falls, and water shoots out of three gates. | Water | 76, Brass / 135 | 2 |

### Fun and free time (11 finds, 14 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Stadium** | Race + Town | Town, stone | Airfield (new) | site, tall | A great round stand with flags and floodlights; on match days the whole crowd jumps up at once. | Culture | 157, Stars / 177 | 3 |
| **Pool** | Bath + Sun | Water, water | Promenade (new) | site | A blue swimming pool with a springboard and striped towels; people jump in with a splash. | Cleanliness | 21, Clay / 66 | 3 |
| **Cinema** | Theatre + Electricity | Fire, glass | Promenade (new) | site | A big screen flickers in the open air at dusk, showing moments from this island, and rows of people watch. | Culture | 67, Brass / 126 | 2 |
| **Funfair** | Festival + Wheel; Festival + Balloon | Folk and Ideas, metal | Promenade (new) | site, tall | A big wheel with coloured cabins turns over the sea front, all lit up at night. | Culture | 68, Brass / 133 | 3 |
| **Race** | Turtle + Rabbit; Horse + Horse | Folk and Ideas, wood | Dunes | site | The animals tread an oval track into the sand and set off at noon, and the slowest one sometimes wins. Once people live here they add flags and a small stand. | Culture | 106, Stars / 157 | 3 |
| **Band** | Music + Music | Folk and Ideas, metal | Village green | site | Five players with a drum and a tuba set up on the green and play along with the melody you hear. | Culture | 29, Bells / 74 | 1 |
| **Fishing** | Fish + Folk | Folk and Ideas, wood | Long beach | site | People sit on the rocks with long rods; now and then one pulls out an old boot, or a big one. | Food | 35, Bells / 95 | 3 |
| **Pier** | Bridge + Ocean | Water, wood | Promenade (new) | site | A long wooden walkway on poles reaches out over the waves, with lights and gulls at the end. | Culture | 60, Bells / 130 | 3 |
| **Sandcastle** | Sand + Family | Stone, soft | Long beach | site | Children build a big one with shells and a flag on the beach; the tide rounds it off and they start again. | - | 50, Bells / 123 | 3 |
| **Toy** | Family + Timber; Timber + Paint | Materials, wood | Village green | site | A rocking horse, blocks and a spinning top stand by the square, and children take turns. | Culture | 84, Stars / 135 | 1 |
| **Treehouse** | House + Tree | Green, wood | Grove | site | A small hut with a rope ladder sits in the biggest tree, and somebody waves from the window. | Homes | 69, Brass / 123 | 3 |

### Public places (6 finds, 11 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Town hall** | Clock + Town; Bell + Town | Town, stone | Uptown | site, tall | A proud hall with wide steps, a flag and a tower clock; people gather in front of it at noon. | - | 142, Stars / 170 | 1 |
| **Museum** | Fossil + House; Statue + House | Town, stone | Station side (new) | site | A hall with tall pillars opens, with old bones behind the glass; a line of children goes in. | Learning | 74, Brass / 136 | 1 |
| **Fire station** | Town + Fire; Village + Fire | Fire, stone | Station side (new) | site | A red gate, a hose tower and a shiny red truck; when lightning strikes, the bell rings and it rolls out. | - | 26, Clay / 79 | 1 |
| **Science** | School + Lens; School + Observatory | Folk and Ideas, glass | Grove | site | A bright workshop with bubbling jars; now and then it goes puff in a new colour, and people clap. | Learning | 118, Stars / 158 | 2 |
| **Fountain** | Statue + Water | Water, stone | Home | site | Water leaps from a round stone bowl; children run through the spray and birds bathe in it. | Culture | 107, Stars / 153 | 1 |
| **Playground** | Park + Family; Park + Toy | Green, wood | City shelf | site | A slide, two swings and a sandpit in bright colours, always full of children. | Culture | 98, Stars / 150 | 1 |

### Food and festivities (5 finds, 6 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Pie** | Orchard + Bread | Materials, soft | Village green | site | A pie as big as a cart wheel cools on a window sill, and the smell pulls people in from all sides. | Food | 74, Brass / 133 | 3 |
| **Ice cream** | Ice + Honey | Materials, soft | Promenade (new) | site | A little cart with a striped roof and a giant cone; people walk away with cones on their heads. | Food | 162, Stars / 181 | 3 |
| **Birthday** | Family + Time | Folk and Ideas, spirit | Everywhere | law | Each day another home has its turn: balloons at the door, a cake with candles and a small crowd. | Culture | 111, Stars / 156 | 3 |
| **Wedding** | Love + Gold; Love + Bell | Folk and Ideas, spirit | Village green | law | Now and then a couple in white walks through the village under a rain of petals while everyone follows. | Culture | 179, Stars / 190 | 3 |
| **Friends** | Cat + Dog | Folk and Ideas, spirit | Village green | law | The cat rides on the dog, animals nap side by side, and people wave when they pass each other. | - | 158, Stars / 178 | 3 |

### Animals (8 finds, 10 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Rabbit** | Life + Sprout | Creatures, soft | Meadow | life | Five rabbits hop through the grass, sit up, and vanish into their holes when you tap them. | - | 67, Brass / 124 | 3 |
| **Crab** | Life + Sand; Life + Reef | Creatures, stone | Long beach | life | Small red crabs walk sideways along the beach and wave their claws. | - | 21, Clay / 68 | 4 |
| **Butterfly** | Flower + Bird; Bee + Rainbow | Creatures, air | Home | life | Butterflies in the colours of your own flowers dance above the grass by day. | - | 94, Stars / 143 | 4 |
| **Owl** | Bird + Moon | Creatures, air | Deepwood | dress | A round owl sits on the highest branch near you, blinks at night and turns its head after your hand. | - | 58, Bells / 131 | 4 |
| **Chicken** | Bird + Farm | Creatures, soft | Meadow | site | A small coop with a ramp; hens peck round it, and a rooster calls when the day begins. | Food | 30, Bells / 101 | 3 |
| **Seal** | Dog + Ocean | Creatures, water | Harbour point | site | Three seals lie on a flat rock by the harbour, clap when a boat passes and slide into the water. | - | 154, Stars / 176 | 4 |
| **Unicorn** | Horse + Rainbow | Creatures, spirit | Deepwood | life | A white unicorn steps out of the wood after rain and leaves small flowers where it walks. | Wonder | 155, Stars / 177 | 4 |
| **Dinosaur** | Fossil + Life | Creatures, soft | Deepwood | life | A gentle long-neck as high as a house comes to the forest edge and nibbles the tree tops. | Wonder | 93, Stars / 151 | 4 |

### Nature and sky (12 finds, 18 pairs)

| Find | Pairs | Family, material | Plate or zone | Kind | What changes on the island | Goes with | Possible / made | Batch |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Sunflower** | Flower + Sun | Green, soft | Meadow | scatter | A row of tall yellow sunflowers stands behind the fields, and all their faces turn with the light. | - | 92, Stars / 143 | 4 |
| **Lily** | Flower + Lake; Frog + Flower | Green, soft | Home | scatter | Round green pads with pink blossoms float on the lake, and frogs use them as seats. | - | 92, Stars / 142 | 4 |
| **Palm** | Tree + Sand | Green, wood | Long beach | scatter | Eight palms lean over the beaches and drop a coconut now and then. | - | 70, Brass / 129 | 3 |
| **Oasis** | Desert + Water; Cactus + Lake | Water, water | Dunes | terrain | A blue pond with green edges opens between the dunes, and animals come to drink. | Water | 66, Brass / 142 | 4 |
| **Canyon** | River + Desert | Stone, stone | Dunes | terrain | A deep red gorge with striped walls cuts through the dunes; what you say there comes back as an echo. | - | 87, Stars / 145 | 4 |
| **Wave** | Wind + Ocean; Storm + Ocean | Water, water | Sea | law | Long rolling waves with white tops run to the shore, and people ride them on boards. | - | 42, Bells / 103 | 4 |
| **Snowman** | Snow + Family | Sky, soft | High crag | site | A snowman with a hat and a crooked nose stands on the crag; every few days he looks another way. | - | 134, Stars / 166 | 4 |
| **Seasons** | Time + Tree | Sky, spirit | Everywhere | law | Every few days the island changes: blossom in spring, deep green, red and gold leaves, then a little white. | - | 93, Stars / 152 | 4 |
| **Galaxy** | Stars + Stars | Sky, spirit | Sky | law | A wide, soft band of light with a slow swirl crosses the night sky from edge to edge. | Wonder | 89, Stars / 139 | 4 |
| **Planet** | Earth + Stars; Observatory + Stars | Sky, stone | Sky | law | A big striped ball with a ring rises after dusk and drifts slowly over the sea. | Wonder | 89, Stars / 135 | 4 |
| **Satellite** | Rocket + Radio; Moonbase + Radio | Sky, metal | Sky | site | A blinking point crosses the night sky; tap it and you see your whole island from high above. | Learning | 111, Stars / 152 | 2 |
| **Treasure** | Gold + Cave; Gold + Dragon | Materials, metal | Crag | site | An open chest full of coins and gems glitters below the crater, and someone big sleeps next to it. | Wonder | 179, Stars / 190 | 4 |

### Clues

Each begins with "Wanted: ", has under 80 characters, and never names the find or both things that make it. The same rule as the test "no clue names what it is about, or both things that make it".

| Find | Clue |
| --- | --- |
| Mall | Wanted: all the stalls under one big glass roof. Our goods get wet. |
| Cafe | Wanted: a cosy table and something warm to sip. Our feet are tired. |
| Garage | Wanted: somebody with a wrench. It coughs and will not start. |
| Recycling | Wanted: new things made from old ones. All the bins are full. |
| Stadium | Wanted: seats for a huge cheering crowd. From back here we see nothing. |
| Bank | Wanted: a safe spot for savings. The sock under the bed is full. |
| Hotel | Wanted: a bed for visitors. They nap on their suitcases. |
| Town hall | Wanted: a big house where we decide things together. We only shout. |
| Museum | Wanted: a home for very old things. They gather dust outside. |
| Letter | Wanted: a way to send kind words. Shouting them is embarrassing. |
| Phone | Wanted: a chat with someone on the other side of town. |
| Bike | Wanted: a quick ride without a horse. Our legs can do the work. |
| Car | Wanted: a wagon that pulls itself. The horse wants a day off. |
| Traffic light | Wanted: something that says stop and go. Everybody goes at once. |
| Bus | Wanted: one ride for the whole class. The children walk so far. |
| Tram | Wanted: a quiet ride through town, on rails, without any smoke. |
| Station | Wanted: a place to wait for the wagons. They never stop here. |
| Tunnel | Wanted: a way straight through. Walking around the peak takes all day. |
| Ferry | Wanted: a way to take our wagons over the water. |
| Airport | Wanted: a flat, long place to land. The pilot is getting dizzy. |
| Crane | Wanted: a long arm for heavy beams. The builders are out of breath. |
| Quarry | Wanted: big square blocks. Loose pebbles make crooked walls. |
| Power plant | Wanted: enough current for everyone. The bulbs are flickering. |
| Water tower | Wanted: a big tank up high, so that every tap runs. |
| Dam | Wanted: a wall that holds a whole valley of water back. |
| Fire station | Wanted: brave helpers with a ladder and a long hose. Just in case! |
| Science | Wanted: answers to a hundred questions. Why, how and what if? |
| Fountain | Wanted: something that sprays and sparkles in the middle of the square. |
| Playground | Wanted: a slide and swings. The little ones climb on the hedges. |
| Pool | Wanted: cool blue water to jump into. It is so hot today! |
| Cinema | Wanted: moving pictures on a big white wall. |
| Funfair | Wanted: a big ride with lights and candy floss. |
| Race | Wanted: to know who is the fastest. Ready, steady, go! |
| Band | Wanted: many players at once. One flute is lonely. |
| Fishing | Wanted: patience, a rod and a quiet morning by the shore. |
| Pier | Wanted: a long walk out over the sea that keeps our shoes dry. |
| Sandcastle | Wanted: tiny towers with a moat. We brought buckets. |
| Toy | Wanted: something to play with on a rainy day. |
| Treehouse | Wanted: a secret den up among the leaves. |
| Pie | Wanted: a sweet crust with fruit inside. The apples are ripe. |
| Ice cream | Wanted: something cold and sweet that you must eat quickly. |
| Birthday | Wanted: a cake with candles. Somebody is one year older! |
| Wedding | Wanted: two rings and a big yes. They have asked each other. |
| Friends | Wanted: two who always quarrel to make up at last. |
| Rabbit | Wanted: long ears and a fluffy tail. Someone should nibble the grass. |
| Crab | Wanted: someone who walks sideways along the shore. |
| Butterfly | Wanted: petals that can fly. A caterpillar has big plans. |
| Owl | Wanted: someone wise who stays up all night. |
| Chicken | Wanted: someone to wake us at dawn, and an egg for breakfast. |
| Seal | Wanted: a playful swimmer that barks and claps. |
| Unicorn | Wanted: a shy white animal from the fairy tales. |
| Dinosaur | Wanted: a giant from long, long ago. The old bones are stirring. |
| Sunflower | Wanted: a tall yellow face that turns to the light all day. |
| Lily | Wanted: blossoms that float. The still water looks plain. |
| Palm | Wanted: shade on the beach, and a coconut or two. |
| Oasis | Wanted: a green spot in the hot dunes. Everything there is thirsty. |
| Canyon | Wanted: a deep red gorge with an echo. Hello? Hello! |
| Wave | Wanted: water that rolls in and tumbles. The shore is so quiet. |
| Snowman | Wanted: somebody round and cold, with a carrot for a nose. |
| Seasons | Wanted: a change of colours every few days. The leaves never fall. |
| Galaxy | Wanted: a shining river across the night, more than anyone can count. |
| Planet | Wanted: another ball far out in the dark, maybe one with a ring. |
| Satellite | Wanted: an eye high above us that sees the weather coming. |
| Treasure | Wanted: a chest full of shiny things. An old map has an X on it. |

**7 old clues must be reworded**, because they use a word that would now be the name of a find:

| Old find | Clue today | Proposal |
| --- | --- | --- |
| Lake | Wanted: a big pool to sit beside. This hollow is dry. | Wanted: a wide, still mirror to sit beside. This hollow is dry. |
| Ice | Wanted: something cold and smooth to slide on. The high pool is ready. | Wanted: something cold and smooth to slide on, high up by the peak. |
| Geyser | Wanted: a hot fountain out of the ground. It gurgles down there. | Wanted: hot water that shoots out of the ground. It gurgles down there. |
| Bridge | Wanted: a way across with dry feet. The other bank is so close. | Wanted: a way across with dry feet. The other side is so close. |
| Kite | Wanted: a toy that flies on a string. The meadow is breezy. | Wanted: something to fly on a string. The meadow is breezy. |
| Gold | Wanted: something precious that gleams. The mine hides a treasure. | Wanted: something precious that gleams. The mine hides it well. |
| Fish | Wanted: something that swims. It is quiet under the waves. | Wanted: something that swims. It is so quiet down there. |

## 3. New ways to old finds

| Pair | Makes | Why a player tries it | Batch |
| --- | --- | --- | --- |
| Story + Music | Theatre | A tale with a tune is a play | 1 |
| Town + Town | City | Two towns grow together | 3 |
| Life + Water | Fish | The first thing many players try | 3 |
| Folk + Water | Well | Folk and Lake already make it; plain Water should too | 1 |
| Tree + Rain | Forest | Trees that get rain spread | 3 |
| Mountain + Fire | Volcano | A mountain with fire inside | 4 |
| Cloud + Lightning | Storm | Dark clouds and a flash | 4 |
| Stone + Ocean | Sand | The sea grinds stones down | 3 |
| Engine + Boat | Ship | A bigger boat with a motor | 3 |
| Kite + Lightning | Electricity | The famous kite in the thunderstorm | 3 |

Folk + Water and Stone + Ocean use only slice items, so `SLICE_RECIPE_COUNT` grows from 48 to 50. That number is only used by tests.

**Left out on purpose: Village + Village = Town.** It is the most natural pair still missing, but it would make New World reachable in 9 steps in a row instead of 10. It can go in if that is fine.

## 4. Balance

| Family | Today | New | Then |
| --- | --- | --- | --- |
| Water | 12 | 7 | 19 |
| Stone | 13 | 4 | 17 |
| Sky | 12 | 6 | 18 |
| Fire | 12 | 4 | 16 |
| Green | 16 | 5 | 21 |
| Creatures | 15 | 8 | 23 |
| Folk and Ideas | 16 | 8 | 24 |
| Materials | 13 | 6 | 19 |
| Machines | 15 | 8 | 23 |
| Town | 16 | 8 | 24 |
| **All** | **140** | **64** | **204** |

| Era | New finds that become possible in it | New finds usually made in it (blind player) |
| --- | --- | --- |
| Embers | 0 | 0 |
| Clay | 3 | 0 |
| Bells | 11 | 0 |
| Brass | 14 | 4 |
| Stars | 36 | 60 |

By number of finds: 6 become possible before 40, 36 between 40 and 100, 22 after 100. The Stars row is long because that era runs from about find 84 to find 200.

Kinds: 39 site, 9 life, 7 law, 4 dress, 3 scatter, 2 terrain. Two of these are close to a ceiling, because `game.Plan` keeps one bit each in a `u32`: life goes from 23 to 32 (full), law from 23 to 30.

**Old finds that lead somewhere now.** Today 42 of 136 discoveries make nothing at all, and 33 make only one thing.

- 30 of the 42 get a use: Storm, Waterfall, Cactus, Turtle, Frog, Dragon, Reef, Fossil, Dog, Cat, Bridge, Ship, Kite, Paint, Orchard, Gold, Clock, Observatory, Train, Theatre, Radio, Balloon, Skyscraper, Moonbase, Well, Canal, Bath, School, Statue, Park.
- 22 of the 33 get a second use: Snow, Ice, Time, Rainbow, Desert, Coal, Bee, Horse, Dream, Cart, Boat, Paper, Bread, Honey, Feast, Tower, Market, Bell, Lens, Lamp, Festival, Plane.
- Still nothing: Aurora, Whale, Lighthouse, Library, Greenhouse, Fireworks, Robot, Sunfield, Turbine, Peace, New World, Hospital. New World stays the end on purpose. The rest are the natural ingredients for a later update.
- 60 of the 64 new finds are ends themselves. Of all 204 items, 72 would lead nowhere (35%, today 30%).

## 5. What was checked

A script read `content/*.blood` as it is on `main` and this design. It is not in the repo, because the project is written in Blood only; most checks already exist as tests in `content/` and will guard the tables once they are in. Result: **0 errors**.

| Check | Result |
| --- | --- |
| Pairs | 100: 90 to new finds, 10 to old ones |
| Pairs that are core recipes today, or appear twice | 0 |
| Pairs taken by an Oddity | 0 of the 200 in use |
| Every name exists, and every result can be reached from the four elements | 204 of 204 |
| Results that are an element | 0 |
| New names equal to, plural of, or a listed synonym of an old name | 0 |
| New names sharing a word with one of the 40 Oddities | 0. This ruled out Castle, Cheese, Comet, Duck, Penguin and Submarine |
| Built things that could be made without people | 0. Without people 74 nature finds are possible, today 58. Race counts as nature: animals run it, and people add the flags later |
| Clue rules, new and reworded | All pass |
| Largest family | 24 (Town, Folk and Ideas) |
| Name width on a token | Widest is Water tower, 0.6% wider than Observatory, the widest today |
| Tall landmarks on a plate, at most 5 | At most 4 |
| New World, steps in a row | 10, as today |
| Each batch alone, on top of the ones before | Complete, nothing out of reach |
| Room for all 39 buildings | All fit clear of the 168 streets, 146 lots, 74 homes and today's landmarks. Hills, lake and river were not looked at |

**Not checked:** nothing was built or drawn. How finds feel to guess, whether children know every word, and whether the models read well at phone size need people. Placement along a street front is for the town plan.

## 6. Pacing, people and the ending

The rules of `game/` were rebuilt outside Blood and played 300 times for each kind of player. For today's game they give the same numbers as the table in section 4 of the plan (within one find), so the comparison can be trusted.

Finds made when each era begins, and when the last one is full:

| Player | Game | Clay | Bells | Brass | Stars | Last era full | New World |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Follows every shortage | Today | 10 | 20 | 41 | 61 | 88 of 136 | 130 |
| | With 100 more | 10 | 20 | 43 | 56 | 87 of 200 | 180 |
| Follows about half | Today | 15 | 28 | 59 | 83 | 114 of 136 | 132 |
| | With 100 more | 15 | 29 | 61 | 84 | 127 of 200 | 181 |
| | With small supplies | 15 | 28 | 59 | 82 | 126 of 200 | 178 |
| Follows one in four | Today | 23 | 40 | 73 | 100 | 126 of 136 | 133 |
| | With 100 more | 24 | 41 | 80 | 111 | 157 of 200 | 190 |
| Combines at random | Today | 51 | 70 | 103 | 122 | 132 of 136 | 134 |
| | With 100 more | 57 | 86 | 137 | 163 | 188 of 200 | 195 |

- Every simulated game was finished: 200 finds, all five eras, 300 people. The number of people never fell once.
- A player who avoids every answer now finds 85 things before nothing else is left (today 62).
- Era sizes, the need numbers, the raft after 15 finds and the pause of 5 finds after a Turning stay as they are.
- **More to find at every moment.** After 100 finds about 52 are open (today 23). But there are more things to try too: a blind pair among things that can still make something works in 2.8% of tries at 100 finds (today 3.2%) and 2.2% at 150. Clues and the glimmering families matter more than before.

**Should new places also help?** They add nothing in this design. The price: somebody short of water makes a Water tower, and nothing gets better. The variant "small supplies" fixes that with 22 small numbers and hardly moves the eras (table above). It changes numbers OrcDev approved, so it is OrcDev's choice; we recommend it.

| Need | Small supplies, if wanted |
| --- | --- |
| Food | Cafe 12, Pie 8, Ice cream 8, Chicken 12, Fishing 10 |
| Water | Water tower 20, Dam 20 |
| Warmth | Power plant 25 |
| Cleanliness | Pool 12 |
| Carrying | Bike 8, Car 15, Bus 15, Tram 15, Ferry 15 |
| Learning | Science 15, Museum 10 |
| Culture | Funfair 15, Cinema 15, Fountain 8 |
| Wonder | Planet 10, Galaxy 10, Dinosaur 12 |

In that variant supplies only grow, so an old save can only gain people. The biggest sum it adds is 68 (Carrying).

**New plates bring no homesteads.** `supply()` gives every risen plate without a quarter 4 beds. The four new plates need a mark in `Plate` that turns this off, or beds grow by 16 with nothing to show for it. In the simulation even that changed no era by more than two finds.

**The ending.** New World stays the last big thing and no recipe needs it. Nothing makes it easier to reach.

**The weak spot:** the last lantern night now comes around find 127 of 200 for a middling player, so about 70 finds follow without a new era (today about 22). The wishes of the land have to carry that stretch. If a playtest finds it flat, a sixth era would be the answer, not larger supplies.

## 7. What it costs

### Saves and links

Finds are one bit per item, and an item number is a `u8` with 255 meaning "none". So 255 items are the ceiling; this proposal uses 204.

| Where | Today | Needed |
| --- | --- | --- |
| `game/found.blood:5` | 5 words, 160 bits: room for only 20 more | 8 words, 256 bits, so it never has to grow again. `Found.empty`, `initial` and `union` write five words by hand |
| `game/save.blood:153`, the oldest saves | Reads `FOUND_WORD_COUNT` words out of exactly 33 bytes | **Must stay 5 words there**, or every version 0 save crashes the reader |
| `game/save.blood`, version 1 | Says how many words follow, up to 16 | Old saves open unchanged; missing words are zero |
| `game/pairs.blood`, tried pairs | 9,870 pairs, 1,234 bytes | 20,910 pairs, 2,614 bytes. The numbering appends, so old marks stay right. Still far below 10 KB |
| `game/save.blood:504` and `:568`, links | 17 bytes of finds, 38 letters | Link version 2 with 25 bytes, 48 letters. Version 1 links must keep opening |

- **A pair once tried as a dud wakes up by itself**: `is_known_dud` asks the recipes again.
- **Teach reading before writing.** A version of the game that cannot read a new save says "no save" and starts over it. So first publish a version that reads the new save and link but still writes the old one, and only later the finds. Otherwise an open old tab, or putting the last good build back, could cost somebody the island.
- Tests to add: a finished version 1 save and link open with all 136 finds, the same era, places and people; a version 0 save too.
- A finished island opens at 140/204. Its tokens wake up, the Hint button returns, New World and the lantern night stay done.

### Item numbers that meet other numbers

These would go wrong without an error message:

| Place | What happens |
| --- | --- |
| Shapes 140 to 179 are the Oddities, 200 to 204 the chip, the Ring, stones, Keystone and Charm (`forms/oddities.blood:8`, `stage/things.blood`) | Item number and shape number are the same thing today (`item.to_u16()` in `world`, `hand`, `wishes` and `app`). New items need shapes of their own, for example 320 to 383, and one function that says which. `FORMS_END` goes from 320 to 384, still below the lands at 400 |
| `hand/ring.blood:95`, `page/names.blood:15` | A label with number 200 or more is taken for a family stone. **Items 200 to 203 would be named after a family.** Labels need a mark of their own |
| `app/reaching.blood:107` | Would take an Oddity or the Ring's own shape for a find |
| `hand/ring.blood:10` | The Ring holds 160 tokens. **The last 44 of All, from A to Z, would be missing** |
| Lists of exactly 140 in `game/needs`, `resolve`, `telling`, `wishes` and `world/living`; 51 sites in `game/plan.blood:28`; 19 plates in `draw/still.blood:23` | Use the counts from `content` |

### The Ring

Two families reach 24, so the limit of 16 must go to 24. **Proposal: a family with more than 16 found things gets two rows of smaller tokens, as All already has.** `Ring.rows_for` is the one place. About 12 are in sight on a phone, so 24 are still at most one tap and two swipes away. Below 560 px height there is one row, where 13 fit side by side. No new stones, and nothing moves for players with fewer finds. All has 204 tokens; the letters carry that, and the test "four swipes in All reach any" needs a new number.

### Counter, golden file and tests

- The counter reads `item_count()` and becomes 204 by itself.
- `game/golden_tests.blood`: shortest ways to an answer change with new recipes, so all 1,000 cases are worked out again, outside Blood as before.
- Numbers in `content_tests`, `sim_tests`, `items_tests`, `ring_tests`, `oddities_tests` and `playthrough_tests` (136, 140, 251, family sizes, kinds). The full playthrough gets half as long again; split it as it is split now, because GitHub stops a test at 30 seconds.
- The next Oddities must avoid the 100 pairs and 64 names. Every pair here is now "taken".

### Download

Measured on 2026-12-23: 368,042 of 409,600 bytes, so 41,558 are left, and the town needs part of them. The new parts are estimates:

| Part | Basis | Bytes, compressed |
| --- | --- | --- |
| 64 models | Today's 1,044 parts packed and compressed: 92 bytes a model; doubled for more detail | 6,000 to 12,000 |
| 128 texts | Today's texts: 55 bytes a find | 3,500 to 5,000 |
| Tables: items, recipes, places | | about 2,000 |
| Behaviour: 9 moving things, 7 laws, signs, wheel and crane | A guess, by the size of `world/life.blood` | 8,000 to 14,000 |
| **All** | | **about 20,000 to 33,000** |

Alone it fits. Together with the town it is close: if the town takes more than about 8 KB in the bad case, or 20 KB in the good one, the last batches do not. Then the shapes and texts of batches 3 and 4 move into a second file that loads after the first picture. That needs one new word between game and loader, and a returning player with such finds would see them a moment later. Do not build it before a size check asks for it. The limit for the whole game is 500 KB, and that is not in danger.

### Drawing on a phone

Measured in a test copy at `ccd9c48`, before the town was built, on a finished island at 390 x 844, at rest, with two things in hand and in the fixed flight: **112 of 120 draw calls and 326,726 of 350,000 triangles.** Free: 8 calls and 23,274 triangles.

- **Draw calls.** Buildings cost almost none, because things that stand in few places share a mesh. Things that move cost one each. This design has 9 moving finds, plus the big wheel and the crane's arm. Rule: rabbits, crabs and butterflies are not drawn in the whole-island view, and at most 5 of the new moving shapes are drawn in any picture.
- **Triangles do not fit yet.** An average building of today has 394, its far version 227, and its shadow uses the far one. 39 more are about 18,000 to 24,000; new land and small street things about 8,000 more. That uses everything that is left, before the town adds its own.
- So **room comes first: about 40,000 triangles**, shared with the town threads. In the plan's order: fewer trees per plate in the distance, fewer props per home, and shadows only for what is large. People living there are never cut.

### The town

The town plan landed while this was written, and this design was changed to fit it. Street, Shop, Bench and Fence were dropped: the town brings those by itself, and nobody should discover a shop after walking past ten.

- **Trams:** the plan lets trams run on avenues. Leave them out until Tram is found, or that find changes nothing. Horse carts can fill the avenues until then.
- **Keep lots free now**, because a place never moves again: Uptown for Cafe, Bank and Town hall; Village green for Band, Toy and Pie; City shelf for Crane and Playground; Grove for Science and Treehouse.
- The new plates need streets: Station side joins Brass terraces, Promenade Low cottages, Power hill the Works slope, Airfield Harbour point.

## 8. Order of building

Each batch is 25 pairs and 16 finds, works by itself, and leaves the counter honest.

| Step | Finds | Counter | Pairs |
| --- | --- | --- | --- |
| 0. Room | None. Reading new saves and links, shapes apart from item numbers, labels, Ring with 24 per family, 40,000 triangles saved. Published before anything else | 140 | 251 |
| 1. Main street | Mall, Cafe, Garage, Recycling, Bank, Town hall, Museum, Letter, Bike, Car, Traffic light, Fire station, Fountain, Playground, Band, Toy | 156 | 276 |
| 2. Rails, roads and power | Hotel, Phone, Bus, Tram, Station, Tunnel, Ferry, Airport, Crane, Quarry, Power plant, Water tower, Dam, Science, Cinema, Satellite | 172 | 301 |
| 3. Free time by the sea | Stadium, Pool, Funfair, Race, Fishing, Pier, Sandcastle, Treehouse, Pie, Ice cream, Birthday, Wedding, Friends, Rabbit, Chicken, Palm | 188 | 326 |
| 4. Wild corners and big skies | Crab, Butterfly, Owl, Seal, Unicorn, Dinosaur, Sunflower, Lily, Oasis, Canyon, Wave, Snowman, Seasons, Galaxy, Planet, Treasure | 204 | 351 |

- After step 1 the finds players see most are in: cars, bikes, the town's proud houses.
- Station side rises in batch 1 (Mall, Museum, Garage, Fire station), Power hill in batch 1 (Recycling), Airfield in batch 2, Promenade in batch 2 (Cinema).
- New item numbers are given in the order of the batches, 140 to 203, and never change after that.
- After each batch: size check, calls and triangles, the simulated games, and a contact sheet of the 16 models for OrcDev.

## 9. Open choices and weak spots

1. **Build it?** All four batches, or the first one and then look again. We recommend all four, with a look after each.
2. **Should new places help people a little?** We recommend yes, with the small numbers in section 6.
3. Unicorn and Dinosaur are fairy tale, not city. They live at the edge of Deepwood, away from every town, and stay because children will love finding them. Swap them if the town look should be strict: Horse + House = Stable is free.
4. Birthday and Wedding show candles, petals and white clothes, and no religion, as section 5 asks.
5. The long stretch after the last era (section 6) and the triangles (section 7) are the two real risks.
