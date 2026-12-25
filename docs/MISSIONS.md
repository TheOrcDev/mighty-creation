# Special missions

The Festival is built (25 December 2026). The other nine missions are a plan, and none of them will be built before OrcDev has decided so. This document names finds and what they are good for, so it is not for players.

Decided on 2026-12-25: some finds open a special mission. The first one is the Festival. It has a list of 20 things that make it better, and any seven of them are enough. More missions of the same kind may follow.

## 1. In short

Some finds open a **mission**: a place on the island where people want to do something big together, and a list of 20 things that would make it better. The player brings any 7 of them; two of the seven must be found after the find that opens the mission. Each one is built in at once, and with the seventh the big moment begins. Which seven they were decides how it looks.

What a mission is **not**: it has no clock, cannot be lost, uses nothing up, brings no people, answers no shortage and opens no era. Whoever never taps the sign misses nothing they need.

What it gives the game:

- **A use for what is used up.** Late in the game most things on the Ring rest, because everything they can make has been found. In a mission a Kite or a Pie counts again.
- **A goal the player picks**, beside the shortages that the island picks.
- **Something to do on a finished island.** Today there is nothing left at 255 of 255.

## 2. How it goes

### The Festival, minute by minute

| When | What happens |
| --- | --- |
| Festival is found | It lands as today, with bunting and a street party of half a minute. Nothing else |
| When it is quiet again | People carry bare tables, a bare stage and eight bare poles to the meadow in front of the town. A small wooden sign with a pennant hops up over the Charm: **0/7**. The first time ever one short line says what it is, and never again |
| The player taps the sign | The camera glides to the meadow. Top left, beside the arrow, a small pill with a lantern counts **0/7**. The Ring stays, but now carries only the 20 places of the list: first what the player has, then stones with a question mark. The first time one short line above the Ring says what to do; afterwards only a tap on the pill says it again |
| They flick the Bread up | It flies over and lands on the long table, as baskets of rolls. The first of seven lanterns on the arch lights up: five are white, two are golden. Two people come and eat |
| They swipe on to a question mark | The line says: "Something loud and bright in the sky." No name, no picture, nothing about how to make it |
| They bring all that they have | The five white lanterns burn. The golden ones stay dark, and a tap on one says: "This one waits for something new." |
| They tap the arrow, top left | Back to the island as it was. The ground stays as they left it, half dressed |
| Later they find something that fits | The sign hops once, and the new thing stands first in the list. Brought, it lights a golden lantern. No words by themselves |
| The seventh thing lands | A breath, then the big moment, about 40 seconds. The camera goes round once; a tap after two seconds skips it, as in a Turning |
| Afterwards | The sign goes, the arch with the lanterns stays, and a tap on it is the way back in. Every further thing can still be brought, up to all 20 |

**Why the Ring is the list.** The phone's screen is full. A sheet with 20 rows of 44 pixels is 880 pixels high, more than the screen. The Ring already shows things one can swipe through with a thumb, two rows and about 12 in sight, and `hand.set_ring` already takes any list. Bringing is then the same flick as everywhere.

**Why it is a view of its own.** In the ordinary view a thing let go over the island waits for a second one to be smashed with. If the same movement also delivered things to the festival, neither would be sure. In the mission's view nothing can be combined, so nothing can be meant wrongly.

### Why two of the seven must be new

The first draft said only "any 7 of 20". Played through in 600 simulated games it fell apart: in seven of ten missions 97 to 100 of 100 players **already had seven** when the mission opened. It would have been over in a minute. Three changes repair that, and all three were measured in the same games (section 4):

1. **Two golden lanterns.** Two of the seven must have been found after the find that opens the mission. So every mission asks for something, whatever somebody has already. If fewer than two things of the list are still missing, only so many are golden; on a finished island none is.
2. **Lists with more late things.** Things that nearly everybody has early made room for others, and no list asks for what is usually found at the very end.
3. **Openers spread over the game,** from about find 70 to find 214. In the first draft two came together at 70 and then none until 141.

### Which seven they were

Every thing has its own place on the ground and does something there (the tables below), so 7 of 20 gives 77,520 different festivals. Three pairs in every mission also do something **together**, when both are there. Nothing announces or counts them. That is the reason to try others and to go on after the seventh.

All 20 bring one thing more: the pennant on the sign turns gold, and stays gold.

### What comes back

The feast is not over for ever. The ground is packed up the next morning, only what stays is left, and it is set up again as the player dressed it:

- a tap on what stayed brings a feast back, and in the mission's view a tap on the arch plays its evening again.

Nothing comes back by itself. The first draft let the feast return at every tenth discovery and every fifth evening. It was decided on 2026-12-25 that the Festival stays calm, and the same holds for every mission: **calm to start with, nothing opens or speaks by itself more than once, few things on the screen at a time, and always one clear way out.**

### Three players

- **Has five of the 20 when it opens.** They see five things and fifteen question marks, light the five white lanterns in half a minute, and have a half-dressed ground in sight from the start view while they go on playing. The list tells them what people wish for, in the same kind of words the Hint button uses for a clue.
- **Has twelve.** They choose five, and light the white lanterns within a minute. The golden ones need two new finds.
- **Has 255 of 255.** Missions open **one after the other**, the next one when the last big moment is over, so nobody is buried under ten signs on the first day. Nothing is a question mark, and no lantern is golden. What is left is the choosing, the ten big moments, 30 surprises to find without a hint, and ten golden pennants.

### How many at once

At most **three** grounds are open. A new one opens when its find is there, a place is free, and at least five finds have passed since the last one opened; with fewer than 20 finds left that wait falls away. Otherwise it waits in line, silently. None opens before the third era, Bells, so the start of the game stays as it is. One sign stands for all; in the mission's view an arrow on each side leads to the others. If the land a mission needs has not risen yet, it waits for the land.

## 3. What the list shows of things not found yet

The decision was a real list that the player can work through. Two older decisions hold here too: the game does not help too much with combinations, and it does not show what is still to be built. Three ways fit to that:

| | The player reads | For | Against |
| --- | --- | --- | --- |
| **A. A wish (recommended)** | "Something loud and bright in the sky." | A real list with something to aim at, and a small riddle. No name, no picture, and never how to make it. It is as much as the first press on Hint says today | Up to 15 such lines at once are more to think about than one hint |
| **B. The name** | "Fireworks" | Clearest | It names things not found yet, which nothing in the game does today |
| **C. A number** | "12 more things would fit." | No help at all | It is not a list any more. Somebody with four of seven can only guess at random |

All three show what the player **has** first and by name. Every line of A is written (section 4), and a script has checked that none names the thing itself or either half of a pair that makes it. Ten of the first draft did, for example "Something that dances in the wind" for the Kite. The game gets that check as a test. Changing from A to B or C later is one line in the game.


## 4. The ten missions

Every mission has 20 things and wants 7, two of them new. No thing is in more than three missions; 200 places are filled by 139 different finds. The numbers come from 300 played games of somebody who follows the shortages about half the time: the middle, and in brackets the first and last tenth. A second set of 300 games that combine at random opens the same missions later, from about find 102 to find 248.

| | Mission | Opened by | Where | Opens at find | Era | Has then, of 20 | Could make at once | Finds until the moment, not trying | trying |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | **The Festival** | Festival | The beach meadow in front of the town | 70 (41 to 104) | Brass | 8 (4 to 11) | 5 (4 to 8) | 16 (7 to 34) | 5 (2 to 9) |
| 2 | **The Big Machine** | Robot | The open sands in front, on the right | 86 (57 to 189) | Brass | 10 (5 to 17) | 4 (2 to 7) | 16 (5 to 40) | 4 (2 to 9) |
| 3 | **The Ship on the Rocks** | Storm | The rocks in front of the shore | 119 (49 to 223) | Stars | 10 (4 to 18) | 4 (1 to 6) | 21 (5 to 48) | 5 (2 to 12) |
| 4 | **The Winter Market** | Snow | The lake on the left, frozen over | 130 (56 to 216) | Stars | 10 (4 to 16) | 5 (3 to 7) | 15 (6 to 40) | 5 (2 to 11) |
| 5 | **The Treasure Dive** | Submarine | The sea floor beside the town on the water | 142 (125 to 169) | Tides | 11 (8 to 14) | 5 (3 to 7) | 24 (10 to 46) | 5 (2 to 10) |
| 6 | **Harbour Day** | Regatta | The water in front of the fishing shore | 169 (123 to 197) | Glass | 12 (8 to 15) | 6 (3 to 8) | 12 (3 to 32) | 4 (2 to 9) |
| 7 | **The Giant Garden Show** | Biodome | The cape in front | 177 (158 to 197) | Glass | 10 (6 to 15) | 7 (4 to 10) | 13 (5 to 27) | 4 (2 to 8) |
| 8 | **The Ball above the Clouds** | Cloud Castle | A cloud of its own beside the castle | 190 (181 to 200) | Clouds | 13 (11 to 16) | 4 (2 to 6) | 13 (4 to 29) | 5 (2 to 9) |
| 9 | **The Picnic on the Moon** | Space Lift | The quiet side of the Moon | 203 (192 to 213) | Moons | 15 (12 to 17) | 4 (2 to 7) | 10 (4 to 24) | 4 (2 to 8) |
| 10 | **The World's Birthday** | A late find, not named here | A cake as big as a hill, in the bay in front | 214 (206 to 223) | Suns | 16 (13 to 18) | 3 (1 to 5) | 12 (5 to 23) | 5 (2 to 9) |

- **Not trying** is somebody who plays on as if the list were not there. **Trying** is somebody who, one time in three, makes a thing of the list that can be made at once. A real player lies between the two.
- **At least 13 of the 20 are there or one step away** when a mission opens, in the middle game, for every mission. In one game of ten it is fewer: 5 for the Ship on the Rocks, 7 for the Big Machine and the Winter Market, 8 for the Festival.
- **Usually one or two are open.** In the middle game three are open at the most, for 13 finds of 251, and hardly ever does a mission wait in line.
- **Winter Market and Ship on the Rocks** open very early or very late, because Snow and Storm come whenever somebody happens to try them.
- A player who combines at random meets the last three missions with nearly everything found. For them those are a feast more than a search. That is meant: the golden lanterns ask only for what is still missing.


### 1. The Festival

Opened by **Festival**. The beach meadow in front of the town. 7 of 20.

**The big moment:** Evening comes over the whole island. The lanterns go on one after the other, people run in from every street, and each thing you brought has its turn. Then everybody dances.

**What stays:** The arch with your lanterns stays in the meadow and lights up every evening.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Bread | Something from the oven. | Baskets of rolls on the long table. |
| Music | A tune to dance to. | People start to dance. |
| Cloth | Something bright to hang between the poles. | Coloured flags from pole to pole. |
| Kite | Something that dances high up on a string. | Six kites over the meadow. |
| Feast | Enough food for everybody. | A second long table, fully laid. |
| Hearth | A warm place to sit around. | A big camp fire in the middle, with logs to sit on. |
| Band | Loud and happy people with drums. | A brass band on the stage. |
| Balloon | Something big that floats. | A striped balloon goes up and down on a rope. |
| Barbecue | Food that smells of smoke. | A grill, and a queue in front of it. |
| Story | A good tale for the evening. | A story corner with a small audience. |
| Fireworks | Something loud and bright in the sky. | Rockets over the sea, all evening. |
| Paper | Something light to fold lanterns from. | Paper lanterns on every pole. |
| Pie | Something round, with fruit in it. | A pie contest with a big first prize. |
| Paint | Colours for faces. | Faces are painted, and the stage gets stripes. |
| Flower | Something that smells good. | Flower chains on every pole. |
| Circus | People who can do tricks. | A striped tent with jugglers in front. |
| Funfair | Something that turns, with seats. | A small merry-go-round. |
| Horse | Someone who gives rides. | A horse with ribbons gives rides in a circle. |
| Honey | Something sweet and sticky. | Honey jars, and children with sticky hands. |
| Dragon | Someone who can light a grill. | A small dragon lights the grill, and everybody claps. |

**Three surprises,** when both are there. Nothing announces them: *Band and Fireworks:* The rockets burst on the beat of the drums. *Dragon and Bread:* The dragon toasts the rolls. One is a little black. *Horse and Circus:* A rider stands on the horse's back.

### 2. The Big Machine

Opened by **Robot**. The open sands in front, on the right. 7 of 20.

**The big moment:** One ball starts to roll. It goes through everything you brought, one thing sets off the next, and at the very end the machine does something completely useless and wonderful.

**What stays:** A small fountain of soap bubbles that goes off by itself now and then.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Wheel | Something round that turns. | The first big gear turns. |
| Steam | Something hot that pushes. | A whistle blows. |
| Glass | Something to see through. | A glass tube where balls roll down. |
| Engine | Something that pulls and puffs. | A belt runs through everything. |
| Lightning | Something very fast from the sky. | A flash loads a glowing jar. |
| Soap | Something that makes bubbles. | Bubbles, thousands of them. |
| Chicken | Someone who is easily surprised. | A hen lays an egg on the button. |
| Popcorn | Something that goes pop. | Popcorn rains on everybody. |
| Train | Something that puffs along on rails. | A tiny one brings the next ball. |
| Bike | Something you drive with your feet. | Two people pedal as fast as they can. |
| Lens | Something that makes small things big. | A huge eye that looks at you. |
| Turbine | Something with three long arms. | Three tall sails drive the belts. |
| Phone | Something that rings. | It rings, somebody picks up, and that pulls a string. |
| Cart | Something that carries the ball a little way. | A small cart rolls down a ramp and tips over. |
| Dog | Someone who never stops running. | A dog runs inside the biggest wheel. |
| Tunnel | A dark place to roll through. | Balls go in, and come out as another colour. |
| Crystal | Something that sparkles. | Colours all over the sand. |
| Toy | Something from the children's room. | Falling blocks, a long row. |
| Clock | Something that always ticks. | A big pointer that starts it all. |
| Crane | Something that lifts. | It lifts the ball back to the top. |

**Three surprises,** when both are there. Nothing announces them: *Chicken and Popcorn:* The hen runs after the popcorn, and it all starts again. *Bike and Soap:* The faster they pedal, the more bubbles. *Dog and Toy:* The dog runs off with the last block. Again.

### 3. The Ship on the Rocks

Opened by **Storm**. The rocks in front of the shore. 7 of 20.

**The big moment:** The fog opens, the ship comes free, and it sails into the harbour with all its lamps on. The sailors carry you, the lucky one, round the quay.

**What stays:** The sailors stay. You know them by their striped shirts, and one of them always waves.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Hearth | Something to dry wet clothes by. | A big fire on the beach, socks on a line. |
| Cloth | Something warm to wrap up in. | A blanket for everyone. |
| Bath | Something hot for cold feet. | A tub of hot water, three sailors in it. |
| Tower | A high place to look from. | Somebody waves flags from high up. |
| Tent | A roof for the night. | A row of small tents. |
| Radio | A voice from far away. | The sailors sing back. |
| Herbs | Something that is good for a cold. | Tea for everybody. |
| Hospital | People who look after others. | A nurse with a very small bandage. |
| Umbrella | Something to stay dry under. | Twenty umbrellas in the rain. |
| Lighthouse | A light from the land. | A beam shows the way through the rocks. |
| Whale | Someone very strong in the water. | A whale gives the ship a gentle push. |
| Boat | Something to row over in. | A rowing boat goes over to the ship. |
| Diver | Someone who can work under water. | The hole is closed from below. |
| Phone | A way to call for help. | More helpers come running. |
| Cart | Something to carry the boxes. | The cargo comes ashore. |
| Dog | Someone who is a good swimmer. | A dog brings a hat back. |
| Plane | Someone who looks from above. | A small one drops blankets. |
| Ferry | Room for all of them at once. | Everybody comes over, dry. |
| Crane | Something that lifts heavy things. | The mast stands up again. |
| Dolphin | Someone who always finds the way at sea. | Two of them swim ahead. |

**Three surprises,** when both are there. Nothing announces them: *Dog and Umbrella:* The dog brings everybody an umbrella. *Whale and Dolphin:* They swim home beside the ship, one on each side. *Bath and Radio:* The sailors sing in the tub, and all hear it.

### 4. The Winter Market

Opened by **Snow**. The lake on the left, frozen over. 7 of 20.

**The big moment:** It snows, the lights of the tall tree go on from the bottom to the top, and a big ring of skaters turns round it.

**What stays:** The tall tree stays beside the lake, with its lights on at night.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Hearth | A warm place for cold hands. | Iron baskets with fire. |
| Sheep | Wool for hats. | Everybody gets a woolly hat. |
| Lamp | Light for the long nights. | Lights in every stand. |
| Pottery | Something to drink hot tea from. | A stand with steaming cups. |
| Cafe | A warm room with cake. | A hut with a window full of cake. |
| Stars | Lights up in the sky. | A clear night full of lights, and stars on the stands. |
| Tree | Something tall and green to decorate. | A tall tree with lights, in the middle. |
| Paper | Something light to fold. | Folded stars on strings. |
| Pie | Something hot to eat. | A stand where it steams. |
| Owl | Someone who stays up late. | A white owl on the tall tree. |
| Horse | Someone strong with bells on. | A big sleigh with bells. |
| Honey | Something for candles that smell good. | A hundred small candles. |
| Rabbit | Someone with long ears and warm feet. | White ones hide in the snow. |
| Dog | Someone who pulls a sledge. | Dogs pull a small sledge. |
| Letter | A wish to send away. | A red box for wishes. |
| Toy | Something for the smallest ones. | A stand with wooden toys. |
| Skiing | People who come down very fast. | Skiers with torches come down in a line. |
| Clock | Something that strikes the hours. | A chime for every hour. |
| Ice | Something smooth to slide on. | A skating round in the middle. |
| Snowman | Someone who does not mind the cold. | A whole family of them, with hats. |

**Three surprises,** when both are there. Nothing announces them: *Dog and Skiing:* A dog pulls a skier over the ice. *Letter and Owl:* The owl takes the letters away at night. *Ice and Lamp:* The skaters carry lights and leave bright trails.

### 5. The Treasure Dive

Opened by **Submarine**. The sea floor beside the town on the water. 7 of 20.

**The big moment:** The camera goes under the water for the first time. The light follows the divers down, the door opens, and gold light comes up to the surface.

**What stays:** The open chest shines through the water at night.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Fish | Many small helpers. | A swarm swims ahead and shows the way. |
| Glass | Something to look out through. | Round windows, and a face in each. |
| Lamp | Light for the deep. | Lights on the way down. |
| Crab | Someone with a good pair of scissors. | A crab cuts the ropes. |
| Aquarium | A house for sea animals. | A glass tunnel for the guests. |
| Fossil | Something from very long ago. | Giant old bones like a gate. |
| Turtle | Someone old who knows the way. | A turtle with a map on its shell. |
| Whale | A very deep voice. | A song from below, and the sand moves. |
| Reef | A colourful place to begin. | Coral arches show the way down. |
| Diver | Someone who can breathe down there. | Four divers with a long rope. |
| Atoll | A ring of land to start from. | The boats tie up inside the ring. |
| Seaweed | Something green to hide behind. | A curtain of green that opens. |
| Starfish | Something with five arms. | Five lie on five locks. |
| Shipwreck | An old hull on the ground. | An old hull with open windows. |
| Crystal | Something that sparkles down there. | The cave lights up. |
| Shark | A guard who only looks angry. | A shark guards the door and wants a hug. |
| Seal | Someone round who dives for fun. | A seal brings up the first coin. |
| Dolphin | Someone who plays while working. | Two of them push the chest. |
| Buoy | Something that marks the spot. | A red buoy shows where to dive. |
| Gold | Something that shines. | Coins on the sand lead to the door. |

**Three surprises,** when both are there. Nothing announces them: *Shark and Lamp:* The shark is only afraid of the dark. *Shipwreck and Gold:* The captain's teddy bear sits on the coins. *Turtle and Diver:* The turtle takes a diver for a ride.

### 6. Harbour Day

Opened by **Regatta**. The water in front of the fishing shore. 7 of 20.

**The big moment:** Ten sails race once round the island, past everything you have built, and the crowd runs along the shore with them.

**What stays:** The winner's boat stays at the quay, painted in your island's colours.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Swimming | People who like to get wet. | A swimming race to the first buoy. |
| Kite | Something that dances high up on a string. | Kites over the finish. |
| Fishing | People with a lot of patience. | A contest for the biggest catch. |
| Sushi | Small bites from the sea. | A stand with small plates. |
| Wave | Something to ride on. | Children ride the waves on boards. |
| Shipyard | A place where hulls are made. | A brand new boat slides into the water. |
| Lighthouse | A light that shows the way. | The race turns round a light. |
| Whale | A very big guest. | A whale comes by and blows. |
| Boat | Something small that floats. | Two rowing boats at the start line. |
| Ship | Something big with sails. | The tall ship opens the race. |
| Sandcastle | Something to build at the water's edge. | A row of castles with little flags. |
| Pier | A long place to stand over the water. | The crowd stands over the water. |
| Marina | A place to tie up for the night. | Lights on every mast. |
| Ferry | Something that brings many guests. | Guests arrive, waving. |
| Cruise | Room for a thousand guests. | A white ship full of people who wave. |
| Canoe | Something narrow and quick. | A canoe race close to the shore. |
| Dolphin | Guests who jump. | Two of them race along. |
| Seal | Someone round who claps. | A seal claps for every boat. |
| Stadium | Rows and rows of seats. | A grandstand at the water. |
| Buoy | Something that marks the way. | Red and white buoys along the race. |

**Three surprises,** when both are there. Nothing announces them: *Seal and Fishing:* The seal steals the biggest catch and gets the prize. *Whale and Canoe:* The canoe rides on the whale's back over the line. *Kite and Ship:* Six kites are tied to the tall ship, and it almost flies.

### 7. The Giant Garden Show

Opened by **Biodome**. The cape in front. 7 of 20.

**The big moment:** Everything opens at once, in a wave that runs through the beds, and the biggest flower in the world unfolds in the middle.

**What stays:** The giant flower stays on the cape. It opens in the morning and closes at night.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Rainbow | All colours at once. | The beds change to seven colours. |
| Vineyard | Something that climbs. | Green roofs over the paths. |
| Bee | Someone small who is always busy. | Everything opens faster. |
| Fountain | Something that jumps and splashes. | Water that dances to the music. |
| Flamingo | Someone who stands on one leg. | Pink guests in the pond. |
| Rabbit | Someone who tries everything first. | The biggest carrot is gone. |
| Garden | Neat rows to begin with. | Beds in the form of a star. |
| Greenhouse | A warm home for shy plants. | A glass house for the shy ones. |
| Mushroom | One with a hat. | A ring of seats with red caps. |
| Treehouse | A room with a view. | A lookout in the biggest tree. |
| Palm | One with its hair on top. | Hammocks between the trunks. |
| Cactus | One you should not hug. | A cactus with a hat. |
| Butterfly | Someone with painted wings. | A cloud of wings. |
| Sunflower | One that turns its head. | Flowers as tall as a house. |
| Maze | A place to get lost in. | A hedge maze with giggles inside. |
| Lily | One that floats. | Leaves so big that children sit on them. |
| Seasons | Four of something. | Four beds: blossom, sun, leaves, snow. |
| Rose | The one that people give away. | An arch to walk through. |
| Unicorn | A very rare guest. | It eats one flower and nobody minds. |
| Frog | Someone green who sings. | A choir on the leaves. |

**Three surprises,** when both are there. Nothing announces them: *Bee and Sunflower:* The flower gets as tall as a tower. *Frog and Lily:* The choir jumps from leaf to leaf in time. *Rabbit and Maze:* The rabbit always finds the way out first.

### 8. The Ball above the Clouds

Opened by **Cloud Castle**. A cloud of its own beside the castle. 7 of 20.

**The big moment:** Lights on strings go up from every roof, the guests rise with them, and the floor of cloud turns slowly over the island.

**What stays:** The windows of the castle are lit every night, and sometimes you hear the music.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Moon | A big lamp. | It comes closer to look. |
| Theatre | A play with masks. | Everybody wears a mask. |
| Dragon | A guest who is too big for the door. | A dragon lights the candles. |
| Stars | Many small lamps. | Lights hang down on strings. |
| Dream | Something you only see asleep. | Pillows with wings. |
| Rainbow | A way up for the guests. | A bridge of colours for the guests. |
| Glider | A fast way in. | Guests land on the balcony. |
| Owl | Someone who stays up late. | It takes the coats at the door. |
| Fountain | Something that jumps and splashes. | A fountain that falls upwards. |
| Love | A reason to dance close. | Couples float a little. |
| Crystal | Something that sparkles over the floor. | A great lamp that glitters. |
| Peace | White birds. | White birds fly in a circle. |
| Airship | A way up for a hundred people. | A big one ties up at the tower. |
| Clock | Something that strikes twelve. | At midnight everything glitters. |
| Butterfly | Someone with painted wings. | Glowing wings round the lights. |
| Sky Garden | Green, high up on a roof. | Hanging leaves round the floor. |
| Friends | Two who never dance with anybody else. | They step on each other's feet. |
| Rose | Something for the hair. | Petals in the air. |
| Unicorn | A very rare guest. | One arrives, everybody bows. |
| Gold | Something that shines. | Golden steps. |

**Three surprises,** when both are there. Nothing announces them: *Dragon and Theatre:* The dragon wears a very small mask. *Moon and Love:* The moon turns away politely. *Dream and Owl:* Whoever falls asleep floats off, and the owl brings them back.

### 9. The Picnic on the Moon

Opened by **Space Lift**. The quiet side of the Moon. 7 of 20.

**The big moment:** The planet you live on rises over the edge of the Moon, and for once everybody sees their own island from outside.

**What stays:** A small flag and a checked cloth on the Moon. You can see them from the island.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Cat | Someone who always lands on their feet. | It takes a very long time to land. |
| Tent | A roof for a short night. | Silver tents. |
| Fishing | People with a lot of patience. | Somebody fishes for stars, and gets one. |
| Rocket | The fast way up. | The first guests land. |
| Umbrella | Something against falling stars. | Parasols, just in case. |
| Pie | Something good to eat. | A slice floats away, and somebody jumps after it. |
| Galaxy | A very large lamp. | A slow swirl of light above. |
| Moonbase | A door that keeps the air in. | A dome with a kitchen. |
| Planet | Something big to look at. | A giant ball rises behind the picnic. |
| Car | Something to drive over craters. | A buggy that jumps over craters. |
| Sandcastle | Something to do with all this dust. | A grey castle that never falls down. |
| Phone | A way to call home. | The whole island says hello. |
| Letter | A greeting from up here. | Paper planes fly home by themselves. |
| Race | A reason to hurry. | Once round the crater, in slow jumps. |
| Skiing | People who like slopes. | Long, slow jumps into the crater. |
| Playground | Something to swing on. | One swing goes all the way round. |
| Satellite | Someone who takes the picture. | A flash from above, everybody smiles. |
| Space Station | Neighbours from upstairs. | The neighbours come down with a cake. |
| Snowman | Someone to build from three balls. | A grey one, made of dust. |
| Frog | Someone green who jumps. | It jumps, and is gone for a minute. |

**Three surprises,** when both are there. Nothing announces them: *Cat and Pie:* The cat floats after the last slice, and gets it. *Fishing and Galaxy:* The star on the hook lights the whole picnic. *Frog and Race:* The frog wins the race in one jump.

### 10. The World's Birthday

Opened late in the game. A cake as big as a hill, in the bay in front. 7 of 20.

**The big moment:** All candles go out at once, it is dark for a moment, and then the whole world lights up, era by era.

**What stays:** One candle stays in the bay and burns every night.

| Thing | What the list says until it is found | What it does there |
| --- | --- | --- |
| Volcano | The biggest candle there is. | The candle in the middle spits sparks. |
| Band | Loud and happy people with drums. | The song everybody knows. |
| Waterfall | Something that runs down like chocolate. | Chocolate runs down in a sheet. |
| Dragon | Someone who can light candles. | All candles at once. |
| Train | Something that goes round and round. | A little train round the cake. |
| Fireworks | Something loud and bright in the sky. | The sky joins in. |
| Lighthouse | A candle for the edge. | Striped candles all round. |
| Dinosaur | The oldest guest. | The oldest guest gets the first slice. |
| Civilization | Everybody together. | All ten eras march in. |
| Honey | Something sweet that runs down the side. | Golden icing runs down. |
| Cruise | Room for a thousand guests. | Guests from far away. |
| Skiing | People who come down very fast. | Down the icing on skis. |
| New Year | Counting backwards. | Everybody counts from ten. |
| Playground | Something to slide down on. | A slide from the top layer. |
| Birthday | Someone who knows how this works. | Hats, streamers and a wish. |
| Friends | Two who once did not like each other. | They share one slice. |
| Skyscraper | More layers, all the way up. | Three more layers push up. |
| Seasons | Four of something. | Four slices: blossom, sun, leaves, snow. |
| New World | Guests from very far over the sea. | The newest land sends its first guests. |
| Airport | Somewhere for guests to land. | Small ones land on the edge of the plate. |

**Three surprises,** when both are there. Nothing announces them: *Dragon and Volcano:* One breath, and the biggest candle burns. *Train and Honey:* The train slips, very slowly, down the icing. *Dinosaur and Playground:* The oldest guest goes down the slide first.

**Later, if ten are not enough:** the first train ride (Station), the great walk of the animals (Friends).

Left out on purpose: a cathedral and an ark, because religion is kept out of the game (section 5 of the plan), and anything somebody can lose.

## 5. How it fits with the rest

- **Never two loud things at once.** The order is: a Turning, a find that lands, an answered shortage, a mission. A mission opens and its sign hops only when ten seconds have passed without any of the others. A ready Keystone can be lifted before or after a big moment, not during it.
- **Shortages** go on in the picture while the mission's view is open, but say nothing. The Charm steps aside there.
- **The Hint button** never leads to a mission's things and is not shown in the mission's view. So a mission gives a wish, and nothing more: no family, no ingredient, no hopping token.
- **People and eras:** missions bring no people and serve no need, so no era comes sooner or later by a rule. Guests of a feast come and go and are not counted.
- **The find itself stays what it is.** What is brought is a copy, as with everything one picks up. The Lighthouse stays at its harbour; a small light goes to the race.
- **No coins, points, stars or shop.** What a mission gives is in the world: the moment, one thing that stays, and guests in new clothes on that day.
- **Meals** (decided 2026-12-25, for this plan and the kitchen's). A meal is not one of the 255 finds and has its own number and its own place in the save. In a mission with food, **one** of the 20 places takes its find **or any one meal**: Feast at the Festival, Pie at the Winter Market and at the Picnic. No meal is ever asked for by name, there is no 21st place, and without a kitchen nothing is missing.
  - A meal is drawn like any other model, from a number of its own. A dish that is ready is carried over and stands on the table by itself, the newest six at the most. That is only for the eyes. **The place counts when the player brings the dish** in the mission's view, like everything else, so a big moment never begins behind somebody's back.
  - A meal lights a white lantern, never a golden one: those ask for a new find.
  - The kitchen tells one happening (a meal is ready: its number, and whether for the first time) and answers one question (the last meals, six at the most; none without a kitchen). The missions tell the kitchen nothing.
  - No mission opens, and no big moment begins, while somebody is in the kitchen. During a big moment the kitchen cannot be entered and nothing is carried.
- **Seasons.** The snow of the Winter Market belongs to its own ground and does not wait for winter. If the island has seasons, the ground is set up again in winter, and it must not look like an ordinary winter day: its own frozen lake with the round of skaters, its stands and the tall lit tree set it apart, not the snow; the harvest, the summer and the spring get no mission that depends on them. A call to bring a season for a minute does not exist and is not needed.
- **Peace and quiet.** The switch "Quiet people" also stops the sign from hopping.

## 6. Screens

- **Phone, upright.** The top row and the Ring are full. The only free place that covers nothing of the town is the left edge **above the Charm**: a wooden sign, 52 pixels wide, with the pennant and "3/7". It exists only while a ground is open, so a young island never sees it. On screens under 700 pixels high it moves to the right of the Charm.
- **Phone, sideways.** The Charm stands beside the counter there; the sign stands to the right of both.
- **Laptop.** Same place. All 20 stand in one row, each with its line under it.
- **In the mission's view** the counter makes room for the arrow back, and Hint, sound and settings make room for sound alone. The line under the Ring is at least 18 pixels, two lines at most.
- **Keyboard.** Tab reaches the sign, "The Festival, 3 of 7". Left and right go through the 20, Enter brings one, Backspace takes the last one back, Esc leaves.
- **Plain list and screen reader.** A chapter "Missions" with what is open: "The Festival: 3 of 7." Below it a button "Bring Bread" for each thing the player has, and a line "Wished for: something loud and bright in the sky." for each one missing. The big moment is told in three sentences.
- **Reduced motion.** The camera cuts instead of gliding, the big moment is one still evening with lights.
- **On foot.** One can walk over the ground at any time and stand in the middle of the feast. Bringing works from above only; the sign on the ground says so.
- **Visiting somebody's island.** The visitor sees the grounds as that player dressed them, can walk there and can start the feast. No sign, no list, no bringing.

## 7. Saves and links

- **What is kept:** for each mission which of the 20 were brought, how many golden lanterns burn, and whether its moment has been. Which missions are open, and which things are new, is worked out from the finds and their order, which the save has already. In an old save without that order whatever is there counts as old, and everything found from then on as new.
- **How:** in the list of Oddities, where the order of the finds went on 2026-12-25 already. Missions have the numbers **0x7000 to 0x7FFF** and no others; the kitchen has 0x5000 to 0x6FFF. A mission takes up to four of them: 0x7000, plus 64 times (four times its number, plus 0 to 3), plus six bits. Four times six are 24 bits: 20 for the things, one for "its moment has been", two for the golden lanterns, one spare. There is room for 16 missions. Eight bytes for a mission, 80 for ten; an entry without a bit is not written.
- **What older versions do with it.** They open such a save and lose nothing, but they do not pass over the numbers entirely: `read_log` puts whatever it does not know among the Oddities. The chapter of the Oddities would count them and show empty lines, and `picture_due` would ask for pictures of them; what that does was read, not tried. This matters only if a version is ever taken back. So **the first step, before any mission or meal is saved, is a version that keeps numbers it does not know apart** and writes them again as they were. That is one small change for both plans, with a test, in a bundle of its own. The missions' thread owns it, the kitchen uses it. It waits for OrcDev's yes to one of the two plans.
- **The link** carries the same list: about 11 characters for a mission, 107 for all ten. Links of today open unchanged.
- **Saved at once,** when a thing takes off, before it lands. A reload in the middle finds everything on the ground. Whoever leaves between the seventh thing and the big moment has it the next time they go in. A reload during the big moment counts it as begun; a tap on what stayed shows it again.
- **Old islands** need nothing. Their finds open the missions, one after the other.
- **The Recent record** stays the order of the finds. Bringing something adds nothing to it. "My combinations" stays as it is too; a small page "Feasts" with a picture drawn from the 20 bits can stand beside it in the settings later.
- **Numbers never change:** a mission's number and the place of a thing in its list are for ever, as with the finds.

## 8. Building it

### What it costs

| What | Estimate | From where |
| --- | --- | --- |
| First download | 400 to 700 bytes of the 4,600 that are left | The sign, one question in the frame, the bits in the save. The kitchen and the seasons want some of the same bytes |
| The Festival with all that is shared | 25,000 to 30,000 bytes | An age took about 20,000 (its limit went from 736,000 to 800,000 for three), and this is a view, a list and a moment more, and less land |
| Each further mission | 7,000 to 10,000 bytes | 20 small scenes made of parts that exist, one moment, 0.7 KB of text |
| All ten | about 100,000 bytes | |
| Limits, checked on every push | Missions file: 35,000 bytes with the Festival. In the first download at most 2,000 bytes for the missions; its limit stays 512,000 | Decided 2026-12-25. The whole game without the kitchen and the missions keeps the limit that is on `main` |

These are estimates by comparison, not measurements. Nobody waits for these bytes: they come after the first picture.

- **A file of its own.** Nobody downloads it before the first mission opens. The loader stays as it is: it fetches as many files as the page names, one after the other in a fixed order, whenever the game wants one more. Before it lets anybody play it waits for two of them at the most, so the file of the late ages has to keep its place as the second of them. The missions and the kitchen follow behind it; whichever is built first takes the next place. A release can change that order, because the page and the game come from the same build. Whoever needs the later of the two loads the other as well, in the background: the kitchen's own estimate is 65,000 to 85,000 bytes, ours may take 30,000 with the Festival and 100,000 with all ten. That is too much for the second file, which every player loads. To keep it smaller, the Ball, the Picnic and the Birthday can lie in the file of the late ages, where only those who get there load them. That means two things: somebody who opens the first mission before the late ages fetches that file too, in the background, and it must do no harm to have it early; and on an island that is opened again, the half-dressed ground appears about a second after the picture. This was read in the code and not tried.
- **All in Blood.** `tools/later.blood` gets a list for the new file. That list is shared with the kitchen: whoever starts first writes it, the other uses it. No change to the loader.
- **Drawing.** What stands still is baked together and costs no draw calls of its own. Twenty things with their shadows are about 20,000 triangles. Only one ground is drawn in full, the others in their simple form.
- **Room.** Only what is certain is written here: the Village green, where the Festival lands, has room for a circle of 2.5 units, too small. The beach meadow in front of the town (Sandy bay) has 7.4, stands from the Clay era on, and lies in the first view of a phone. The festival needs about 5. This counts buildings and homes, not paths, benches and bathers. People are getting smaller, from 1.12 to 0.62 units tall (not on `main` yet). The ground, the tables and the stage follow the new size, so the festival will need less room; it is measured after that change is on `main`.

### What must be measured before anything is promised

All of it with the smaller people, once they are on `main`.

1. A phone with everything found, at the big evening with 50 dancers: at most 120 draw calls and 350,000 triangles; a laptop 200 and 900,000. The street party of today is inside these limits; how much air is left is not known.
2. The longest frame when a thing lands and when the evening begins: at most 33 ms on a phone.
3. The file of the late ages fetched early, on an island in Brass; and how long after the first picture a ground appears.
4. Free ground for each mission, with the test that keeps paths clear.
5. One run on a real phone.

### Steps

Each step is live and worth having by itself. The hours are for our threads and come from the log: the five ages after Stars took 30 to 95 minutes each on 24 December, with several lanes at the same time, from one opening to the next. Polishing them went on through the night after, and it will be the same here.

| Step | What players get | Lanes side by side | Time |
| --- | --- | --- | --- |
| **0. Measure** | Nothing yet | The five points above, with grey blocks; and the version that keeps unknown numbers in a save apart | about 45 minutes |
| **1. The Festival** | One mission, complete: sign, list, 20 things, evening, saving, keyboard, plain list | Rules, save and tests / the view, the sign and the list / the ground and its 20 things / the evening and its sounds | 3 to 4 hours, with the full check |
| **Look** | OrcDev plays it. What is wrong is cheap to change now | | |
| **2. Four before the lagoon** | Harbour Day, Winter Market, Ship on the Rocks, Big Machine | Two lanes, two missions each | 3 to 4 hours |
| **3. Five for the later ages** | Treasure Dive, Garden Show, Ball, Picnic, Birthday | Two or three lanes | 4 to 5 hours |
| **4. Your own dish** | Meals on the tables | The kitchen's lane carries the dish, one lane here lets it count | about 1 hour |

Step 1 needs nothing from the kitchen or the seasons. It touches the hand (the Ring with a list of its own), the page (sign, line, plain list), the save and `app`; those four owners are asked first.

### Tests the game gets

- Every mission: 20 different things, its own find not among them, 7 needed, no thing in more than three.
- No wish names its thing or half of a pair that makes it.
- 600 played games: every mission that opened can be finished; every era begins at the same find with missions as without.
- A list never shows the name or shape of something not found, in the picture, on the page or to a screen reader.
- Old saves and links open as before; a save with missions opens in the version before them, with the right number of Oddities and no empty lines.
- The dearest frame of every big moment, on a phone and a laptop.

## 9. Questions that were open

1. **How should the list show what is not found yet?** A wish, the name, or only a number. *Recommended: a wish.*
2. **Any 7, or 7 of which 2 are new?** *Recommended: two new ones. Without that, most players would have all seven at once.*
3. **Ten missions, or fewer?** *Recommended: build the Festival alone, play it, then decide about the other nine.*
4. **Festival first, or the kitchen first?** *Recommended: the Festival. It is smaller, needs nothing from the kitchen, and gives the meals a table to come to later.*

The Festival is built with the recommended answers. The other nine missions wait for a decision of their own.
