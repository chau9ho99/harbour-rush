# 女人街 · Ladies’ Market · 29.3.0

[Play Harbour Rush](https://chau9ho99.github.io/harbour-rush/) · [Circuit and driving checks](../../../Circuit-QA.md)

![Entering the market on Tung Choi Street](entry.jpg)
![Graphic shirts and handbag displays](goods.jpg)
![Looking up under the striped canopy](canopy.jpg)
![Shoppers and passing taxi at night](crowd.jpg)

[Driver view mid-block](market.jpg) · [Checkpoint 4 during the keyboard lap](gate-4.jpg)

## Matching the three reference photographs

| Reference | In-game interpretation |
| --- | --- |
| Looking up beneath striped tarps | Sagging red, white and blue fabric, angled metal braces, bulb drops, fluorescent strips and hanging souvenir displays |
| Overhead corridor of awnings | 100 adjoining stalls in paired rows over three blocks, varied roof pitch and height, plain fabric mixed with striped tarps, and gaps at junctions |
| Street-level T-shirts and bags | Printed shirt cutouts, handbag and backpack grids, racks, cases, luggage, price cards, stools and taped boxes |

The race keeps an 11.2 m carriageway where the photographs show a pedestrian aisle. People browse along the kerbs. Entry and mid-block images use the driving camera. The merchandise, canopy and crowd images use inspection cameras in the same scene. The reference photos informed the layout and remain outside the repository.

The display artwork uses an original AI-generated merchandise sheet, embedded as WebP in the main game. The game draws fabric and price labels into the shared texture. Texture panels provide the many small items. Separate surfaces at different depths form the side wings, hanging rails, shelves, counters and trays. Individual purses and keychains repeat at close range. Frames, lights, cases and stools use simplified geometry.

## Portrait comparison

The same 390 × 844 CSS viewport, DPR 2 and 488 × 1055 game buffer were used for both first-person market samples. The 29.2 captures use the earlier index with the new camera bookmarks.

| View | 29.2 calls | 29.2 triangles | 29.3 calls | 29.3 triangles |
| --- | ---: | ---: | ---: | ---: |
| [Entry before](before-entry.jpg) → [after](phone-entry.jpg) | 48 | 109,597 | 51 | 113,717 |
| [Mid-block before](before-market.jpg) → [after](phone-market.jpg) | 46 | 95,319 | 49 | 99,121 |

One merged batch supplies the stall shells to both the main camera and the wet street mirror. The other supplies close-up items only to the main camera. A contiguous range of nearby stalls renders along the street. The detail range drops to 23 m on mobile. Counts come from Three.js in Chromium with software WebGL. They do not establish frame rate or thermal behaviour on hardware.

## Reproduce the views

From the repository root with Chromium, Node.js and playwright-core installed, run

```sh
node tests/gallery-29.cjs captures entry goods canopy crowd market
PHONE=1 PORTRAIT=1 node tests/gallery-29.cjs portrait entry market
node tests/menu-23.cjs menu phone
node tests/census24.cjs
```

## Release checks

The 390 × 844 opening chase view remains at 61 calls and 115,255 triangles. The census counted 164 additional shoppers and checked 336 crowd states. The closest stall vertex was 5.656 m from the street centre, beyond the 5.6 m kerb line. The F1 recorded a 178.3957 s lap against 77 traffic vehicles with zero contacts and no overlapping footprints. Keyboard and touch replays each finished in 175.5305 s. All ten main-game scripts in tests (market bookmarks for the gallery) and both bus regression scripts passed.
