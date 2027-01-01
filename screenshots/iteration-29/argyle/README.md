# 29.4.0 · Argyle Street

[29.3.0 driver view](before.jpg) · [Same camera in 29.4.0](argyle.jpg) · [East end](eastEnd.jpg) · [Checkpoint 1 during a keyboard lap](replay.jpg) · [Nathan Road](start.jpg)

![Argyle Street from the car](busStop.jpg)

The reference photos informed the double centre lines, projecting signs, bus stops and pavement activity. The game keeps its existing 77 moving vehicles. Two stationary double-deckers and a minibus occupy recessed bays outside the 16.6 m carriageway. Each stop has 11 waiting passengers. The [elevated view](arterial.jpg) uses a narrower lens to show the road layout.

## Where the market begins

The previous rows began about 8.6 m inside the side streets. The first five pairs on each market street moved farther south. The nearest stall edge is now 29.51 m from Argyle's kerb. The placement check covers the merged Tung Choi geometry and the older Fa Yuen displays. All 100 Tung Choi stalls remain.

![Tung Choi Street merchandise and browsers](goods.jpg)

## Portrait rendering

Chromium with a 390 × 844 touch viewport and 488 × 1055 drawing buffer. These are [frame counters](portrait.json), not physical phone frame rates.

| Camera | Draw calls | Triangles |
|---|---:|---:|
| [Argyle bus bay](phone-busStop.jpg) | 52 | 83,677 |
| [Argyle shops](phone-argyle.jpg) | 58 | 92,153 |
| [Argyle east end](phone-eastEnd.jpg) | 50 | 76,947 |
| [Tung Choi market](phone-entry.jpg) | 50 | 113,233 |

## Race checks

Both keyboard and touch runs finished in 175.5305 s. The portrait opening frame in menu-23 measured 61 calls and 115,723 triangles.

At 120 simulation steps per second the F1 passed 16 checkpoints over 5,405.37 m in 178.3957 s with a peak speed of 53 m/s. The simulation observed both directions of traffic on Argyle, zero rival contacts or overlapping footprints and zero overlaps between moving vehicles and the three parked services.

To reproduce the camera views and the placement and traffic checks, run from the repository root with Chromium and playwright-core installed.

```sh
node tests/gallery-29.cjs /tmp/argyle busStop argyle eastEnd goods start arterial
PHONE=1 PORTRAIT=1 node tests/gallery-29.cjs /tmp/portrait busStop argyle eastEnd entry
node tests/census24.cjs
node tests/rival-27.cjs
```
