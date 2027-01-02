# Langham Place · 朗豪坊

The mall now occupies four former tenement lots at the Argyle Street and Sai Yeung Choi corner on the game's compressed map. The 42 × 46 m podium wraps a 12 m radius corner. A curved curtain wall rises to 28.5 m, with a double-height entrance beneath a projecting canopy. The orange folded blades sit above the doors. The shops turn onto the two side faces.

![Argyle Street from the car](mallApproach.jpg)

| Camera | 29.5.0 | 29.6.0 |
|---|---|---|
| Argyle approach | [Earlier approach](../landmarks/phone-mallApproach.jpg) | [Same portrait camera](phone-mallApproach.jpg) |
| Passing the mall | [Old podium](../landmarks/langham.jpg) | [Same driver camera](langham.jpg) |

## Street level and skyline

The tower widens just above the mall, then tapers to a sloping crown at 223 m. Its visibility radius increased from 130 to 455 m. The camera stays level in the driving comparisons. The corner, upward and skyline views use separate inspection cameras. Racing camera behaviour is unchanged.

![Corner entrance](corner.jpg)
![Looking up from Argyle](tower.jpg)
![Nathan Road intersection](nathanLP.jpg)
![Distant street-level view along Argyle](distantLP.jpg)
![Elevated skyline view](skylineLP.jpg)

## Checks

The geometry test checks the reserved lots, height, visibility and kerb clearance. The closest vertex is 0.44 m behind the Argyle kerb. Market stalls retain the 29.51 m setback. The race still covers 5,405.37 m through 16 checkpoints with 77 moving traffic vehicles. The F1 finished in 178.3957 s at a peak of 53 m/s with zero overlaps. The keyboard and touch laps both finished in 175.5305 s. The scripted keyboard run recorded four impacts, as in 29.5.0.

## Portrait performance

Chromium at 390 × 844 CSS pixels, with a 488 × 1055 driver-view drawing buffer. These are frame counts for the two render passes combined. The tall building uses one merged mesh. A box visibility test for the main and reflection cameras avoids rendering the tower when its bounding sphere crosses the frame but the building is outside it.

| Camera | Draw calls | Triangles |
|---|---:|---:|
| 29.5.0 opening, menu test | 62 | 117,237 |
| 29.6.0 opening, menu test | 61 | 116,287 |
| [Nathan Road driver view](phone-start.jpg) | 57 | 114,929 |
| [Early Argyle approach](phone-mallEarly.jpg) | 53 | 105,693 |
| [Argyle approach](phone-mallApproach.jpg) | 56 | 108,725 |
| [Passing the entrance](phone-langham.jpg) | 54 | 97,707 |
| [Looking up](phone-tower.jpg) | 53 | 86,480 |

[Portrait samples](phone.json) · [Landscape samples](gallery.json)

Reproduce the views from the repository root with Chromium and playwright-core installed.

```sh
node tests/gallery-29.cjs /tmp/langham mallApproach langham corner tower nathanLP skylineLP distantLP
PHONE=1 PORTRAIT=1 node tests/gallery-29.cjs /tmp/langham-phone mallEarly mallApproach langham start tower
```
