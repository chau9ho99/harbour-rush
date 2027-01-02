# Mong Kok landmarks · 29.5.0

The game compresses Mong Kok into a 5.405 km course. The three new frontages put landmarks on the timed route. Their positions are adapted to that street grid. The older free-roam sites remain accessible. The small map names the district while the existing caption identifies the road.

## Argyle Street · 朗豪坊

Look right after the first turn from Nathan Road. The south side between Sai Yeung Choi and Tung Choi has a curved glass podium, a tapered office tower, warm retail lighting and two angled views of the orange LP sign. No stalls occupy this block.

![Langham Place from the car](langham.jpg)

[Wide view of the podium and office tower](wide.jpg)

## Fa Yuen Street · 波鞋街

Sixteen shoe shops replace the market booths between Argyle and Nelson. Projecting blades, shelf displays and shoppers flank checkpoint 2. The circuit leaves Fa Yuen at Nelson. The Ladies’ Market on Tung Choi remains intact.

![Sneakers Street from the car](sneakers.jpg)

[Checkpoint 2 during the keyboard test](gate.jpg)

## Northern Tung Choi Street · 金魚街

Ten aquarium shops line the short northbound leg from Fife Street to Mong Kok Road, just before the run to the pedestrian bridge. The bag grids and tank artwork share one texture with the sneaker displays and signs. Pots and buckets sit on the east pavement, leaving the west pavement for the pedestrian loop.

![Goldfish Street from the car](goldfish.jpg)

[Fish bags and tank detail](bags.jpg)

## Portrait frame counters

Chromium, 390 × 844 CSS pixels, 488 × 1055 drawing buffer. Each entry gives draw calls and triangles for one frame. These samples do not measure physical phone FPS.

| Location | Approach | Alongside |
|---|---:|---:|
| Langham Place | [57 / 105,673](phone-mallApproach.jpg) | [54 / 92,057](phone-langham.jpg) |
| Sneakers Street | [54 / 93,560](phone-shoeApproach.jpg) | [50 / 102,425](phone-sneakers.jpg) |
| Goldfish Street | [59 / 97,695](phone-fishApproach.jpg) | [52 / 73,611](phone-goldfish.jpg) |

The menu test measured 62 calls and 117,237 triangles at the opening, compared with 61 and 115,723 in 29.4.0. [Landscape data](gallery.json) · [Approaches](approach.json) · [Alongside](mobile.json)

## Verification

The geometry test checks every vertex in the three new batches against the kerbs and junctions. The closest points, including overhead signs, are 0.30 m behind the Argyle kerb, 0.51 m behind the Fa Yuen kerb and 0.56 m behind the Tung Choi kerb.

The F1 crossed all 16 gates in 178.3957 seconds with 77 moving vehicles, zero contacts and zero overlapping footprints. Peak speed remained 53 m/s. The scripted keyboard driver recorded four impacts, the same as 29.4.0.

Reproduce the main views from the repository root with Chromium and playwright-core installed.

```sh
node tests/gallery-29.cjs /tmp/landmarks langham sneakers goldfish wide bags
PHONE=1 PORTRAIT=1 node tests/gallery-29.cjs /tmp/approach mallApproach shoeApproach fishApproach
PHONE=1 PORTRAIT=1 node tests/gallery-29.cjs /tmp/alongside langham sneakers goldfish
```
