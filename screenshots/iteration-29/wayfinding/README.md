# Fife Street and Mong Kok wayfinding · 29.7.0

The checkpoint counter shows completed gates. After gate 9, turn **right** into Fife Street, then **left** onto northern Tung Choi. The HUD now holds the current arrow through 85% of the arc. The F1 still uses its original lookahead.

Three two-vehicle bays moved to Portland Street and northern Fa Yuen Street. Both inside kerbs at Fife now follow the existing diagonal road surface. The railings end before the junction. Race arrows remain at the kerb and the cross-road chevron boards are gone.

![Fife approach](fife.jpg)
![Right turn into Fife](fifeArc.jpg)
![Fife exit towards Tung Choi](fifeExit.jpg)

## Wayfinding

The pole plates use 1.20 × 0.40 m faces centred at 2.70 m on the grid and 2.58 m on the southern connectors. The building ranges illustrate the Hong Kong numbering style on the game's compressed blocks. They are not surveyed addresses. The pink blades measure 1.37 × 0.30 m and share the existing sign atlas with the blue station arrows. The following views use close camera positions to show the lettering.

![Mong Kok Road plate](plate.jpg)
![Sneakers Street](sneakersPost.jpg)
![Goldfish Street](fishPost.jpg)
![Ladies’ Market](ladiesPost.jpg)

## Clearance audit

Run `node tests/clear-turns.cjs` from the repository root. The test intersects transverse slices with scene geometry at vehicle height and explicit parking footprints. It samples every 25 cm from 15 m before each arc to 6 m after it, and from 15 m before each gate to 3 m beyond. The fixed scene must offer at least 6 m of open width and a continuous 4 m path. A second pass uses keyboard inputs at 120 Hz and includes vehicles travelling under 0.5 m/s at the time of passage. That pass must retain at least 4 m. It tests one traffic sequence. It does not guarantee every possible arrival time.

Each number is the smallest measured unobstructed span in metres for that pass. Sampling stations differ between passes. The Fife entry measured 2.83 m with the original parking on 29.6.0. [Raw measurements](clearance.json)

### Turns

| # | Location | Fixed | Driven | Result |
|---:|---|---:|---:|---|
| 1 | Nathan Road → Argyle Street | 10.16 | 16.57 | Pass |
| 2 | Argyle Street → Fa Yuen Street | 8.59 | 8.58 | Pass |
| 3 | Fa Yuen Street → Nelson Street | 7.64 | 7.66 | Pass |
| 4 | Nelson Street → Tung Choi Street | 7.80 | 7.78 | Pass |
| 5 | Tung Choi Street → Soy Street | 10.26 | 10.24 | Pass |
| 6 | Soy Street → Yim Po Fong Street | 10.20 | 10.20 | Pass |
| 7 | Yim Po Fong Street → Waterloo Road | 10.20 | 10.20 | Pass |
| 8 | Waterloo Road → Dundas Street | 11.00 | 11.00 | Pass |
| 9 | Dundas Street → Sai Yeung Choi Street South | 8.00 | 8.00 | Pass |
| 10 | Sai Yeung Choi Street South → Fife Street | 7.93 | 7.86 | Pass |
| 11 | Fife Street → Tung Choi Street north | 9.20 | 9.20 | Pass |
| 12 | Tung Choi Street north → Mong Kok Road | 11.19 | 11.19 | Pass |
| 13 | Mong Kok Road → West Kowloon | 14.55 | 14.55 | Pass |
| 14 | West Kowloon → Harbourfront | 17.72 | 17.72 | Pass |
| 15 | Harbourfront → Harbour Bridge | 17.72 | 17.72 | Pass |
| 16 | Harbour Bridge → South Pier | 17.72 | 17.72 | Pass |
| 17 | South Pier → Nathan Road | 17.55 | 17.54 | Pass |

### Checkpoints

| # | Location | Fixed | Driven | Result |
|---:|---|---:|---:|---|
| 1 | Argyle Street | 16.60 | 16.60 | Pass |
| 2 | Fa Yuen Street | 8.59 | 8.59 | Pass |
| 3 | Nelson Street | 7.80 | 7.80 | Pass |
| 4 | Tung Choi Street | 11.19 | 11.19 | Pass |
| 5 | Soy Street | 10.40 | 10.40 | Pass |
| 6 | Yim Po Fong Street | 10.20 | 10.20 | Pass |
| 7 | Waterloo Road | 15.00 | 15.00 | Pass |
| 8 | Dundas Street | 11.00 | 11.00 | Pass |
| 9 | Sai Yeung Choi Street South | 7.99 | 7.99 | Pass |
| 10 | Fife Street | 9.20 | 9.20 | Pass |
| 11 | Mong Kok Road · footbridge | 14.60 | 14.60 | Pass |
| 12 | West Kowloon | 17.95 | 17.95 | Pass |
| 13 | Harbourfront | 17.95 | 17.95 | Pass |
| 14 | Harbour Bridge | 17.95 | 17.95 | Pass |
| 15 | South Pier | 17.95 | 17.95 | Pass |
| 16 | Finish | 10.16 | 10.16 | Pass |

The scripted player finished in 175.5305 s with four impact events, at the same stations as the previous build (231, 312, 2279 and 2514 m). None was at Fife. The independent F1 run checked its 5.6 × 2 m footprint against scenery throughout the audited windows. The rival suite separately checks traffic overlaps throughout the lap.

## Portrait rendering

Chromium, 390 × 844 CSS pixels, DPR 2, 488 × 1055 render buffer. These counters are for the driver camera, not hardware frame rates. [Camera and WebGL data](portrait/gallery.json)

| View | Draw calls | Triangles |
|---|---:|---:|
| [Opening](portrait/start.jpg) | 55 | 115,409 |
| [Fife approach](portrait/fife.jpg) | 45 | 63,259 |
| [Right turn](portrait/fifeArc.jpg) | 36 | 42,841 |
| [Fife exit](portrait/fifeExit.jpg) | 40 | 55,725 |

The [touch driving test](portrait/phone-driving.png) reported **59 calls and 116,311 triangles** after accelerating from the grid. This is a different moment and camera from the opening bookmark. [Test record](portrait/menu.json)

## Reproduce

With Chromium and playwright-core installed, run these commands at the repository root.

```sh
node tests/clear-turns.cjs
node tests/rival-27.cjs
node tests/gallery-29.cjs /tmp/wayfinding fife fifeArc fifeExit plate sneakersPost fishPost ladiesPost
PHONE=1 PORTRAIT=1 node tests/gallery-29.cjs /tmp/portrait fife fifeArc fifeExit start
node tests/menu-23.cjs /tmp/driving phone
```
