# Mong Kok after dark · Iterations 15–17

[Play on GitHub Pages](https://chau9ho99.github.io/harbour-rush/) · [Six landmark comparisons](https://chau9ho99.github.io/harbour-rush/street-review.html) · [Final checks](#iteration-17-final-checks)

These are WebGL renders. A test harness selects the camera and steps the simulation in memory. It never replaces the scene with a photograph. The reference photos stay private. For Iteration 15 the two street comparisons refer to the warm and cyan light on the small street in the first photograph and the high view along the bus corridor in the second.

The same three cameras are used throughout at 1280 × 800. The first looks along Portland Street at 1.49 m, the second looks down Nathan Road at 9.56 m and the last is the in-game chase camera 2.13 seconds after the start. The player is outside the two observation shots, so its body and headlight pool are hidden together. Geometry counts include the reflection and post passes. Captures use Chromium with SwiftShader and HTTP textures on desktop Auto. These are workload counts, not hardware frame rates.

## Starting point · 82a3a8c

The closed Mong Kok grid, the shop typefaces, the three-neon-colour limit and the controls are the baseline. The biggest visual differences are the uniform light per bay, empty kerbs and clean shapes.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r0-lane.jpg) | 41,635 | 48 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r0-axis.jpg) | 83,028 | 52 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r0-drive.jpg) | 95,587 | 66 | 1280 × 800 |

## 1 · Street lighting and ground

| What stood out in the baseline | Change |
|---|---|
| Nathan Road ended in a black slot above the pavement | Kept large buildings past the short detail cutoff and added warm near-ground haze. |
| The street signs and their walls looked unrelated | Baked a second, height-dependent light field from each board's position and hue. |
| The pools of white light were identical and some glare had no source | Linked glow to existing fixtures, varied LED and sodium output, removed obsolete billboard flares. |
| The reflections looked like rippled mirrors | Used local roughness, aggregate normal, oil, wetness and viewing angle to scatter the reflection. |
| Road paint and asphalt looked new | Added broken repair seams, tar fills, oil marks, worn paint and differential wheel-track wear. |

The street now holds together beyond the first blocks. The shop interiors and the bare kerbs still make the first view look like a model.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r1-lane.jpg) | 46,457 | 47 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r1-axis.jpg) | 87,346 | 53 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r1-drive.jpg) | 100,365 | 65 | 1280 × 800 |

## 2 · Storefronts and kitchens

| What stood out after round 1 | Change |
|---|---|
| Every shop displayed the same coloured bars | Mapped 12 new interior textures to individual businesses, including food, clothing and electronics. |
| The street-facing glass looked opaque and flush | Recessed the windows behind actual rails, metal thresholds, door tracks and projecting lintels. Added angle-dependent reflection and edge occlusion. |
| The ground signs stretched the lettering to fit | Set narrower lettering, original shop emblems, smaller English subtitles, varied fascia heights and occasional shuttered bays. |
| The same three neon boards repeated at even heights | Used eight inscriptions, three accent colours, steel edge frames and diagonal stays. Moved lamp arms away from the lettering. |
| The food stand had a flat brown back wall and an orange wash | Added a cooked-food bay behind a stainless counter, cooler work lights, lanterns and a darker awning. |

The first photograph has irregular interiors, small specular highlights and dark gaps. The new windows bring some of that contrast to the street. The back of each shop is still a textured surface, so perspective at a shallow angle is approximate.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r2-lane.jpg) | 59,241 | 47 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r2-axis.jpg) | 98,172 | 53 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r2-drive.jpg) | 114,827 | 65 | 1280 × 800 |
| [Kitchen](screenshots/iteration-15/r2-shops.jpg) | 75,103 | 53 | 1280 × 800 |
| [Pavement](screenshots/iteration-15/r2-pavement.jpg) | 71,316 | 47 | 1280 × 800 |

## 3 · Upper floors and building services

| What stood out after round 2 | Change |
|---|---|
| Amber rectangles stood in for flats | Randomized 16 window finishes, curtain types, glass, shadows, mixed fluorescent and tungsten interiors. |
| Flat wall colour made entire blocks read as one material | Mixed the existing concrete scan with runoff, grout, weathering, staining and wall-specific tint. |
| Air conditioners floated or repeated at fixed intervals | Added individual brackets, coolant lines, fins, contact grime and rust drips aligned to the units. |
| Balconies and wires were missing from the sightline | Added projecting bays, clothes on balconies, drain pipes and sagging wire runs above the shops. |
| The roofline and commercial towers had a uniform grid | Added rooftop plant, tanks and aerials, grouped office lighting and tinted glass reflections. |

The first trial also exposed sparkling metal door frames. Fractional interpolation between material indices selected the shop image on scattered pixels. The revised half-integer cutoffs remove those speckles. Compared with the references the extra depth reads best at oblique angles, but the pavements and road edges remain bare.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r3-lane.jpg) | 61,339 | 48 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r3-axis.jpg) | 97,212 | 54 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r3-drive.jpg) | 113,729 | 66 | 1280 × 800 |
| [Street level](screenshots/iteration-15/r3-arch.jpg) | 88,571 | 53 | 1280 × 800 |
| [Pavement](screenshots/iteration-15/r3-pavement.jpg) | 70,562 | 48 | 1280 × 800 |

## 4 · Vehicles and kerbs

| What stood out after round 3 | Change |
|---|---|
| The Portland Street kerb was empty behind the food stand | Cut 25 loading bays outside the driving surface, with red minibuses, vans, steel-trimmed cars and taxis. Added 46 scooters, some carrying delivery boxes. |
| Lower body panels had the same finish as the bonnet | Applied an object-space spray mask on the cab's physical finish and traffic materials. Added spill from the same lights as the pavement. |
| Tyres were evenly black discs | Added a scuffed shoulder band, uneven rubber sheen and fine tread shading. |
| Oncoming traffic gave every lane the same white streak | Split hot and cool pools, added brake-dependent rear spill, taxi lamp glow and small pools under waiting minibuses. |
| Flat cabin windows gave little sense of depth | Added bus grab handles, seat backs and parallax. Added taxi display mounts, driver detail, cup, mirror charm and a high brake lamp. |

A clearance check caught delivery scooters protruding into driveable space. Moving them inward and screening out junctions and loading cuts kept the lane free. The chase frame initially cost 141,873 triangles. Using simpler reflected silhouettes for the stationary fleet reduced it to 129,669. The reference still has many more people than this frame.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r4-lane.jpg) | 122,955 | 58 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r4-axis.jpg) | 108,546 | 58 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r4-drive.jpg) | 129,669 | 71 | 1280 × 800 |
| [Taxi](screenshots/iteration-15/r4-taxi.jpg) | 46,486 | 48 | 1280 × 800 |
| [Portland at the stall](screenshots/iteration-15/r4-food.jpg) | 116,781 | 57 | 1280 × 800 |
| [Minibuses](screenshots/iteration-15/r4-rank.jpg) | 95,529 | 51 | 1280 × 800 |
| [Mobile](screenshots/iteration-15/r4-m-drive.jpg) | 130,264 | 53 | 1055 × 488 |

## 5 · People, food and lens

| What stood out after round 4 | Change |
|---|---|
| The elevated view had nearly empty crossings | Added small groups at dropped kerbs and waiting passengers facing the street. Far people use a much simpler mesh. |
| People shared one body shape and a stiff walk | Gave three instanced bodies different hair, clothes, accessories, proportions, sleeve lengths, knees, head movement and idle poses. |
| The diners looked like chess pieces | Rebuilt seated and standing diners with bent arms, shoes, faces, chopsticks, cups, condiments and metal pots. |
| Everything was equally sharp, including distant blocks | High uses a depth attachment for a slight foreground and distance blur. Very small colour displacement is confined to the periphery. |
| Blue haze and lit shirts washed out shapes | Adjusted the contrast curve, cool blacks, warm highlights, edge shading and grain. Reduced shirt highlights again after the first elevated render. |

The HUD stays in its own pass. Auto on smaller screens can omit the lens samples and bloom, and Eco bypasses the post pass. The photographs have more distinct faces, body language, crowds and physically complex exposure. The repeating clothes in the market remain particularly distracting.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r5-lane.jpg) | 134,523 | 61 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r5-axis.jpg) | 114,088 | 61 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r5-drive.jpg) | 137,717 | 75 | 1280 × 800 |
| [Kitchen](screenshots/iteration-15/r5-shops.jpg) | 132,409 | 66 | 1280 × 800 |
| [Pedestrian area](screenshots/iteration-15/r5-sai.jpg) | 94,539 | 50 | 1280 × 800 |
| [Portland at the stall](screenshots/iteration-15/r5-food.jpg) | 125,917 | 61 | 1280 × 800 |
| [Mobile](screenshots/iteration-15/r5-m-drive.jpg) | 132,322 | 56 | 1055 × 488 |

## 6 · Iteration 16 begins in Mong Kok

| What stood out after round 5 | Change |
|---|---|
| Invented businesses made the district anonymous | Anchored eight bilingual vertical signs and 20 named fascias near specific lots. Real and historical names use original typesetting. Other shops carry product categories. |
| The characters did not fit new lengths | Rebuilt two font subsets with verified coverage of 402 characters each. Distributed the stroke height over three to five characters. Moved a lamp whose post bisected 朗豪坊. |
| No wayfinding beyond the visible streets | Added 12 bilingual direction plates, including 金魚街, 兆萬中心, 豉油街, 廣華街, 登打士街 and 油麻地果欄. These are directions rather than extra roads. |
| The market was full of identical bright blocks | Added racks of hanging clothes, scarves, shoes, folded goods, crates and fruit. A new 401,554-byte original AI texture atlas streams after the first frame. |
| Market shoppers stood in the road | Recessed the booths, moved waiting buyers onto the pavement, added angled braces, fluorescent tubes and work lights. |

The first view now reads as Portland Street, with different sign lengths and fewer repeated words. The second still needs better junction furniture. These are mixed-era interpretations, not a guide to present-day tenants. The photos were not included in the game.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r6-lane.jpg) | 139,603 | 61 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r6-axis.jpg) | 118,416 | 60 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r6-drive.jpg) | 143,049 | 75 | 1280 × 800 |
| [Portland landmarks](screenshots/iteration-15/r6-names.jpg) | 128,531 | 57 | 1280 × 800 |
| [Market](screenshots/iteration-15/r6-market.jpg) | 93,507 | 52 | 1280 × 800 |
| [Ladies’ Market](screenshots/iteration-15/r6-ladies.jpg) | 106,091 | 49 | 1280 × 800 |
| [Argyle Centre](screenshots/iteration-15/r6-centre.jpg) | 66,371 | 56 | 1280 × 800 |
| [Fruit Market sign](screenshots/iteration-15/r6-direction.jpg) | 23,595 | 39 | 1280 × 800 |
| [Fa Yuen Street](screenshots/iteration-15/r6-fa.jpg) | 84,185 | 48 | 1280 × 800 |

## 7 · From Mong Kok to the bridge

| What the previous course and the first long-lap renders exposed | Change and check |
|---|---|
| The 626 m course cut back before Sai Yeung Choi Street and the map would not fit the waterfront | Rebuilt the signed arc-length route through Shantung, Sai Yeung Choi and Mong Kok Road. The new loop is 4,166.37 m. Its map and eight splits come from the same geometry. Moved the district label clear of the line. |
| The old road and west link had a 14 m break. Two bus corners crossed the kerb. | Made the strips meet at the district boundary, splayed five inside corners, moved walkers back and tapered the bus paths into the shopping street. |
| Traffic on different legs drove through each other where the course crosses Argyle Street | Added junction priority for vehicles in the crossing, then racers and approaching queues. A 201-second traffic-only repeat sampled 77 vehicles at 10 Hz. Overlapping pairs fell from nine to zero. The same corner probe found no remaining overhang beyond its tolerance. |
| The harbour appeared to end in pieces of towers with glare below the lamp heads | Restored the v9 ferry, wake, skiffs, beacons, distant towers and water shader. Moved the ridgeline behind the towers, built the lower waterfront and aligned each lamp with its road pool and glare. |
| The long straights lacked roadside detail. A return block accidentally displayed a huge old advertisement. | Reused v9's twin cable towers with 96 stays and their anchorages. Added cold bridge lights, joints, edge reflectors, departure chevrons, lit sheds and glazed podiums. The approach now leads into the street rather than the advertisement. |

A simulated driver using the ordinary WASD input state at 120 Hz won in **2:41.13**. A slower pass reached seven gates before the rival finished at **2:45.96**. The driver does not place or steer the car directly. Its direction and braking targets use knowledge of the road ahead. A separate centreline sweep checked the self-crossing, eight splits and 11 reset positions. These are simulation times, independent of the computer's drawing speed. The phone finish capture uses the completed input run.

The original three views stay close to round 6 to preserve the district. The waterfront is a fictional transfer, with far less close-up texture than Portland Street. The overhead photograph still shows significantly more guardrails, crossing hardware, pavement wear and street activity.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r7-lane.jpg) | 136,898 | 63 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r7-axis.jpg) | 115,041 | 59 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r7-drive.jpg) | 138,682 | 75 | 1280 × 800 |
| [Full route](screenshots/iteration-15/r7-map.jpg) | 138,682 | 74 | 1280 × 800 |
| [Cable stays](screenshots/iteration-15/r7-span.jpg) | 41,117 | 51 | 1280 × 800 |
| [Bridge chase](screenshots/iteration-15/r7-crossing.jpg) | 43,303 | 52 | 1280 × 800 |
| [Harbourfront](screenshots/iteration-15/r7-quay.jpg) | 52,085 | 64 | 1280 × 800 |
| [West Kowloon](screenshots/iteration-15/r7-link16.jpg) | 44,888 | 52 | 1280 × 800 |
| [Nathan Road approach](screenshots/iteration-15/r7-home.jpg) | 109,890 | 72 | 1280 × 800 |
| [Sai Yeung Choi](screenshots/iteration-15/r7-saiLeg.jpg) | 122,899 | 59 | 1280 × 800 |
| [Turn onto Mong Kok Road](screenshots/iteration-15/r7-bend.jpg) | 75,017 | 63 | 1280 × 800 |
| [Mobile](screenshots/iteration-15/r7-m-drive.jpg) | 135,563 | 56 | 1055 × 488 |
| [Map on mobile](screenshots/iteration-15/r7-m-map.jpg) | 135,563 | 55 | 1055 × 488 |
| [Finish on mobile](screenshots/iteration-15/r7-m-finish.jpg) | 90,830 | 46 | 1055 × 488 |

## 8 · Nathan Road pavement and crossings

| What the street and elevated cameras exposed | Change and check |
|---|---|
| No physical separation along the six lanes | Fitted steel rails in sections, gaps at kerb cuts and boarding points and blue keep-left discs on the median islands. |
| Pedestrians waited beside empty kerbs | Added six lit bus shelters with posts, seating, numbered flags and timetable boards. Set the queues back. |
| The crossings lacked pedestrian signals | Fitted signal heads and hoods, call boxes, pedestrian indicators and tactile patches. These are street details. They do not control the race. |
| The pavement, gutters and road had too little texture | Applied worn paving, kerb joints, drain slots, manhole covers, bins, cones and small street litter. |
| The first test showed advertisements stretched across the railings and red paving at the shelter | Removed a defunct billboard generator that overwrote the atlas. Checked the same views, dimmed bright timetable print and moved the stop camera back so the number is visible. |

The static street atlas adds no network request. The new queues and rails give the overhead shot a better scale reference. At close range individual spindles are cutouts and some shopfronts are still interchangeable. The game clock truncates to hundredths. Its displayed **2:41.12** and the rounded simulation reading of **2:41.13** refer to the same run.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-15/r8-lane.jpg) | 137,094 | 68 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-15/r8-axis.jpg) | 119,761 | 65 | 1280 × 800 |
| [Chase](screenshots/iteration-15/r8-drive.jpg) | 143,592 | 79 | 1280 × 800 |
| [Bus shelter](screenshots/iteration-15/r8-stop.jpg) | 99,461 | 66 | 1280 × 800 |
| [Nelson Street kerb](screenshots/iteration-15/r8-kerb.jpg) | 97,281 | 63 | 1280 × 800 |
| [Crossing](screenshots/iteration-15/r8-signal.jpg) | 117,345 | 70 | 1280 × 800 |
| [Dinner service](screenshots/iteration-15/r8-menu.jpg) | 137,160 | 66 | 1280 × 800 |
| [Portland landmarks](screenshots/iteration-15/r8-names.jpg) | 129,060 | 62 | 1280 × 800 |
| [Argyle Street](screenshots/iteration-15/r8-junction.jpg) | 87,961 | 66 | 1280 × 800 |
| [Mobile](screenshots/iteration-15/r8-m-drive.jpg) | 140,435 | 61 | 1055 × 488 |

# Iteration 17 · Shopfronts and streets

The six new references guided the shot framing, form, materials, sign hierarchy and street activity. The game stays at night, including in the places photographed by day. Each **before** is a capture of round 8 at the same position, field of view, aspect ratio and time as its matching **after**. The cameras approximate the reference angles. They do not imply surveyed camera coordinates or exact architectural replicas. Only game captures are published.

The new graphics use the existing embedded display fonts and sign faces generated from the OFL Noto CJK outlines. All names are set as text. The warm arcade, phone accessories and other interiors use an original, AI-generated material sheet. It adds 348,274 bytes to the optional downloads, bringing the total to 2,970,514 bytes. It contains none of the reference photos. Fallback surfaces work without it.

## 9 · Two entrances on Argyle Street

| Comparison with the two entrance photos | Change and check |
|---|---|
| The earlier Argyle board used one treatment for every character | Built separate raised red 旺角 and smaller gold 中心, with the English name in matching colours on a dark backing. |
| The wall looked featureless beside the photograph | Added a white tiled wall, coloured cladding, a low illuminated canopy, metal entrance frames, handles and a recessed clothing arcade. Removed the duplicate name next door. |
| The phone mall looked like another backlit box | Spaced four dark red dimensional characters between stone piers and continued the lit soffit over the footway. |
| The earlier entrances lacked a distinct street life | Fitted a shutter, vacancy notice, air conditioners, case racks, kiosks and a larger group at the phone arcade. Kept the door centres clear. |
| First captures cut off the first characters and exaggerated the granite grain | Reframed both pairs, reduced the stone contrast and checked the new characters in both font subsets. |

**旺角中心** [Before](screenshots/iteration-17/before-argyle.jpg) · [After](screenshots/iteration-17/r9-argyle.jpg)

**先達廣場** [Before](screenshots/iteration-17/before-sincere.jpg) · [After](screenshots/iteration-17/r9-sincere.jpg)

The racks have limited parallax beyond the doorway. The crowd has much simpler silhouettes and faces than the people in the reference.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r9-lane.jpg) | 150,266 | 70 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r9-axis.jpg) | 132,849 | 67 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r9-drive.jpg) | 143,298 | 79 | 1280 × 800 |
| [旺角中心](screenshots/iteration-17/r9-argyle.jpg) | 70,346 | 58 | 806 × 1075 |
| [先達廣場](screenshots/iteration-17/r9-sincere.jpg) | 58,662 | 55 | 1203 × 902 |
| [Argyle frontage](screenshots/iteration-17/r9-malls.jpg) | 114,339 | 66 | 1280 × 800 |
| [Phone arcade](screenshots/iteration-17/r9-phones.jpg) | 55,840 | 55 | 1280 × 800 |
| [Argyle](screenshots/iteration-17/r9-arg.jpg) | 137,252 | 77 | 1280 × 800 |

## 10 · CTMA Centre

| What the night reference and the return bend exposed | Change and check |
|---|---|
| The return frontage was an empty service road | Placed the main block at the projected 1N Sai Yeung Choi Street South site. Gave it a western arcade facing the playable Nathan Road approach. |
| The old direction sign gave no impression of the building | Set 兆萬飲食購物中心 as a warm red tube run on stone. Added the white 兆萬集團 banner across the glazed void, plus the low red CTMA CENTRE letters. |
| The facade needed a visible interior and canopy | Recessed the upper galleries, stepped the escalators, fitted mullions and braced the metal canopy. Put a fine blue light fringe below the leading edge. |
| The old light field stopped before the return | Extended the shared light field over the new pavement and set the lights for individual shop bays. Added the line of posts, a recessed parking strip and shoppers. |
| The first street render showed the pier rail and a lighting pole across the shops. A dark wedge then appeared at the bend. | Opened the inside edge and joined the loading strip to the arc with a strip following the real turn radius. Rechecked the frontage, reverse view and race approach. |

**兆萬中心** [Before](screenshots/iteration-17/before-ctma.jpg) · [After](screenshots/iteration-17/r10-ctma.jpg)

The west-facing shop row, access and kerb are interpreted for the race. The commercial signage is sparser than in the original street scene. The signs and escalators are static.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r10-lane.jpg) | 137,244 | 67 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r10-axis.jpg) | 119,693 | 65 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r10-drive.jpg) | 143,352 | 79 | 1280 × 800 |
| [兆萬中心](screenshots/iteration-17/r10-ctma.jpg) | 64,266 | 47 | 1121 × 1075 |
| [Nathan Road south](screenshots/iteration-17/r10-nathan16.jpg) | 76,300 | 57 | 1280 × 800 |
| [South Pier](screenshots/iteration-17/r10-return16.jpg) | 52,263 | 59 | 1280 × 800 |
| [Nathan Road approach](screenshots/iteration-17/r10-home.jpg) | 110,260 | 73 | 1280 × 800 |

## 11 · Langham Place on Shanghai Street

| Difference from the low-angle photo | Change and check |
|---|---|
| The west side of the block was the blank back of a tenement | Built a full-height curved glass tower, champagne floor edges and an adjoining podium over the Shanghai and Portland Street block. |
| There was no visible lobby | Recessed the doors behind an illuminated soffit, added a rounded display window and set two lines of raised white English letters above the doors. |
| The foreground had no scale cues | Added groups at the entrance and a new bronze-coloured sculpture made from tapered loops. It evokes the movement in the photo without copying the sculpture. |
| The first frame cut behind the display and lost some lettering behind the sculpture | Widened the view, broke up the reflection, changed the angle of approach, separated the sculpture from the letters and reduced the glare on the paving. |
| Turning toward Shanghai Street exposed empty ground and a blank wall | Continued the pavement, doors, lights and windows. Added a bilingual sign and a second frontage visible along Argyle Street. |

**朗豪坊** [Before](screenshots/iteration-17/before-langham.jpg) · [After](screenshots/iteration-17/r11-langham.jpg)

The Shanghai Street photo camera stands beyond the western limit of free driving. The Argyle Street return of the same building is visible from inside that limit. The tower reflects an approximation of neighbouring buildings, without a new real-time mirror camera.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r11-lane.jpg) | 148,588 | 70 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r11-axis.jpg) | 130,265 | 67 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r11-drive.jpg) | 153,708 | 81 | 1280 × 800 |
| [朗豪坊](screenshots/iteration-17/r11-langham.jpg) | 111,684 | 55 | 806 × 1075 |
| [Glass tower](screenshots/iteration-17/r11-langham2.jpg) | 112,636 | 59 | 1280 × 800 |
| [上海街](screenshots/iteration-17/r11-shanghai.jpg) | 57,616 | 50 | 1280 × 800 |

## 12 · Goldfish Street

| Comparison with the aquarium photo | Change and check |
|---|---|
| The ordinary flower display could have belonged anywhere | Gave northern Tung Choi Street a row of aqua-lit metal racks with physical side rails and fluorescent tubes. |
| Generic windows had nothing in front of the panes | Added suspended transparent-looking bags, valves, baskets, filter lines, hose coils, buckets and a small fan in the close distance group. |
| There was no sign of water | Confined ripple distortion, bubble streams and a bright waterline to the tanks. Broke up their blue reflection over wet paving. |
| The first shader split several fish down the middle and the uprights looked powdered | Stored crop variation per tank and bag instead of sampling a world-space index. Reduced the metal noise and the brightness below the racks. |
| An idle pedestrian obscured the closest details and the fallback needed to communicate the same trade | Repositioned shoppers and fitted glasses, a collared shirt and a shoulder bag to the closest visitor. Checked the painted fallback fish and bags in Eco with downloads off. |

**金魚街** [Before](screenshots/iteration-17/before-fish.jpg) · [After](screenshots/iteration-17/r12-fish.jpg)

The actual shops are farther north than the end of this map. This row is on Tung Choi Street north of Mong Kok Road, compressed into the last playable block. The water moves, but individual fish are part of the stock illustration. The clear bags approximate a reflection rather than tracing rays through water.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r12-lane.jpg) | 148,606 | 70 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r12-axis.jpg) | 130,265 | 67 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r12-drive.jpg) | 153,708 | 81 | 1280 × 800 |
| [金魚街](screenshots/iteration-17/r12-fish.jpg) | 60,686 | 51 | 1203 × 800 |
| [Fish bags](screenshots/iteration-17/r12-bags.jpg) | 61,568 | 51 | 1280 × 800 |
| [Aquarium row](screenshots/iteration-17/r12-tanks.jpg) | 58,866 | 50 | 1280 × 800 |

## 13 · Fa Yuen Street

| Compared with the daytime shoe-shopping street | Change and check |
|---|---|
| Produce stalls obscured every shop | Converted the block south of Nelson Street into shoe shops and kept the market further north. |
| There was little sense of a shopping street receding in perspective | Set five illustrated projecting boards at different heights and angles. Kept their supports above vehicle clearance. |
| The display read flat from the kerb | Recessed two styles of shoe wall and added individually shaped uppers, soles, lace bars, small tags, shelves and coloured boxes in the front row. |
| The central gap was wider and emptier than in the photograph | Added a minibus, van, taxi and cars to side bays. Their parking pockets take space from the footway, leaving all 8.6 m of road intact. |
| Adjacent shops repeated the same words and the first sign was clipped | Changed the sequence of signs, removed an extra blade, separated foot traffic from the displays and reframed the comparison pair. |

**波鞋街** [Before](screenshots/iteration-17/before-shoes.jpg) · [After](screenshots/iteration-17/r13-shoes.jpg)

The game keeps the existing night setting and sign limit. There are fewer projecting adverts than in the daylight reference. The shoe illustrations are original and unbranded. Only the first row of stock is individually modelled.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r13-lane.jpg) | 148,612 | 70 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r13-axis.jpg) | 130,195 | 67 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r13-drive.jpg) | 153,562 | 81 | 1280 × 800 |
| [波鞋街](screenshots/iteration-17/r13-shoes.jpg) | 105,210 | 65 | 1203 × 708 |
| [Shoe displays](screenshots/iteration-17/r13-kicks.jpg) | 129,706 | 59 | 1280 × 800 |
| [Fa Yuen Street](screenshots/iteration-17/r13-fa.jpg) | 91,924 | 52 | 1280 × 800 |

## 14 · Period shop lettering

| Street-level issue | Change and check |
|---|---|
| The two cinemas used the same shop fascia as general retail | Put an amber-bulb and burgundy marquee over Newport on Portland Street. Broadway has a cooler stepped blue frame and set-back ticket window. |
| The two cinema locations were not distinct in the route | Aligned Broadway with the southern Sai Yeung Choi block and adjusted the vertical and street signs together. |
| A generic electronics sign hung over the dessert shop | Removed the unrelated blade and used red lacquer, pale gold brush lettering and a lit fruit counter for 許留山. |
| The first angle on 麥奀 showed the back of a bus over the sign | Kept the service in place and recaptured both versions from the same spot next to the stop. The new window has a black and brass lintel and a row of bowls. |
| The dairy fascia clipped white and faced the wrong street | Moved 義順 to the northern Sai Yeung Choi section. Lowered the white enamel level and retained the narrow red lettering. |

[Newport before](screenshots/iteration-17/before-cinema.jpg) · [Broadway before](screenshots/iteration-17/before-broadway.jpg) · [Desserts before](screenshots/iteration-17/before-dessert.jpg) · [Noodles before](screenshots/iteration-17/before-noodles.jpg) · [Dairy before](screenshots/iteration-17/before-milk.jpg)

The five signs are period interpretations. The shops did not necessarily all operate at the same time or in these exact lots. Showtimes are decorative. There is no use of film artwork or corporate marks.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r14-lane.jpg) | 155,836 | 72 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r14-axis.jpg) | 133,919 | 69 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r14-drive.jpg) | 160,222 | 85 | 1280 × 800 |
| [新寶戲院](screenshots/iteration-17/r14-cinema.jpg) | 154,188 | 70 | 1280 × 800 |
| [百老匯戲院](screenshots/iteration-17/r14-broadway.jpg) | 91,424 | 52 | 1280 × 800 |
| [許留山](screenshots/iteration-17/r14-dessert.jpg) | 102,005 | 66 | 1280 × 800 |
| [麥奀雲吞麵](screenshots/iteration-17/r14-noodles.jpg) | 102,405 | 67 | 1280 × 800 |
| [義順牛奶公司](screenshots/iteration-17/r14-milk.jpg) | 46,410 | 55 | 1280 × 800 |

## Iteration 17 final checks

[Same-camera comparison](https://chau9ho99.github.io/harbour-rush/street-review.html) · [Inputs and timings](tests/iteration-17.json) · [WebGL measurements](tests/profile-17.json)

The baseline is 49e0d16. The desktop chase changed from 160,222 triangles and 85 calls to 143,744 and 85. Mobile changed from 157,369 and 67 to 133,365 and 66. Both include the road mirror and post passes. Tighter visibility checks, selective instance updates and a smaller active reflection region reduced work. In the separate 640 × 400 test, average bufferSubData bytes over eight moving frames fell from 631,984 to 141,242. Five synchronized frames on CPU SwiftShader measured 0.217 FPS desktop and 0.416 FPS mobile emulation. The 60 FPS target remains unverified on hardware.

The scripted keyboard and touch-pointer laps both finished first in 02:41.12, with eight timing gates and five impacts. The test controller knows the course. The separate Chromium two-finger test used browser touch events in an 844 × 390 viewport. Both controls lit up and released. The JSON combines the desktop and touch test runs on the same HTML. No physical phone was available.

The final checks corrected the Langham glass highlights, spacing of Argyle Centre, obscured Sincere Podium lettering, CTMA canopy mounts and exposure, aquarium glare and repetitive sneaker boards. The finish clock now agrees with the stored split and the clearcoat shader can compile on restart.

Reflections remain approximate. Window interiors and fish reuse artwork. People have simple faces and repeated poses. The game retains night lighting even for daytime references. The Shanghai Street camera is outside the driving grid and the fish street is compressed. A previous HUD frame may remain faintly visible behind the simulated mobile results sheet.

| Capture | Triangles | Draw calls | Buffer |
|---|---:|---:|---:|
| [Portland Street](screenshots/iteration-17/r15-lane.jpg) | 141,376 | 75 | 1280 × 800 |
| [Nathan Road](screenshots/iteration-17/r15-axis.jpg) | 120,397 | 68 | 1280 × 800 |
| [Chase](screenshots/iteration-17/r15-drive.jpg) | 143,744 | 85 | 1280 × 800 |
| [朗豪坊](screenshots/iteration-17/r15-langham.jpg) | 87,190 | 55 | 806 × 1075 |
| [旺角中心](screenshots/iteration-17/r15-argyle.jpg) | 59,128 | 58 | 806 × 1075 |
| [先達廣場](screenshots/iteration-17/r15-sincere.jpg) | 57,560 | 54 | 1203 × 902 |
| [兆萬中心](screenshots/iteration-17/r15-ctma.jpg) | 61,632 | 47 | 1121 × 1075 |
| [金魚街](screenshots/iteration-17/r15-fish.jpg) | 48,186 | 49 | 1203 × 800 |
| [波鞋街](screenshots/iteration-17/r15-shoes.jpg) | 98,956 | 65 | 1203 × 708 |
| [Glass tower](screenshots/iteration-17/r15-langham2.jpg) | 106,756 | 62 | 1280 × 800 |
| [Argyle frontage](screenshots/iteration-17/r15-malls.jpg) | 106,851 | 66 | 1280 × 800 |
| [Phone arcade](screenshots/iteration-17/r15-phones.jpg) | 54,786 | 54 | 1280 × 800 |
| [Nathan Road south](screenshots/iteration-17/r15-nathan16.jpg) | 71,438 | 57 | 1280 × 800 |
| [Fish bags](screenshots/iteration-17/r15-bags.jpg) | 49,686 | 49 | 1280 × 800 |
| [Shoe displays](screenshots/iteration-17/r15-kicks.jpg) | 83,252 | 58 | 1280 × 800 |
| [許留山](screenshots/iteration-17/r15-dessert.jpg) | 76,089 | 64 | 1280 × 800 |
| [麥奀雲吞麵](screenshots/iteration-17/r15-noodles.jpg) | 80,493 | 67 | 1280 × 800 |
| [義順牛奶公司](screenshots/iteration-17/r15-milk.jpg) | 33,760 | 53 | 1280 × 800 |
| [新寶戲院](screenshots/iteration-17/r15-cinema.jpg) | 137,858 | 71 | 1280 × 800 |
| [百老匯戲院](screenshots/iteration-17/r15-broadway.jpg) | 82,752 | 50 | 1280 × 800 |
| [Bus shelter](screenshots/iteration-17/r15-stop.jpg) | 111,473 | 73 | 1280 × 800 |
| [Bridge chase](screenshots/iteration-17/r15-crossing.jpg) | 42,489 | 50 | 1280 × 800 |
| [Harbourfront](screenshots/iteration-17/r15-quay.jpg) | 51,055 | 63 | 1280 × 800 |
| [Full route](screenshots/iteration-17/r15-map.jpg) | 143,744 | 84 | 1280 × 800 |
| [Mobile](screenshots/iteration-17/r15-m-drive.jpg) | 133,365 | 66 | 1055 × 488 |
| [Map on mobile](screenshots/iteration-17/r15-m-map.jpg) | 133,365 | 65 | 1055 × 488 |
| [Finish on mobile](screenshots/iteration-17/r15-m-finish.jpg) | 81,778 | 54 | 1055 × 488 |
