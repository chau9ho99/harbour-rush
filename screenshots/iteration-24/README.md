# 旺角飛車 · Iteration 24

Each prefix is one published build. For example, `r1` corresponds to `24.1.0-harbour`. The photographs supplied in chat are never embedded in the game. The left panel of each comparison is a diagram measured by eye from the inline Nathan × Argyle photograph. The original JPEG could not be retrieved as a file.

| Suffix | What the browser captured |
| --- | --- |
| land / phone | First title frame, desktop and emulated portrait phone |
| reference | Camera at the start of the countdown, with the HUD hidden |
| comparison | Diagram and corresponding countdown view |
| pylon | Mong Kok Station exit E |
| queue | Crowd looking towards the station |
| jewellery | Ground-level Nathan Road shop window |
| bridge | Bridge from the driving camera |
| render.json | SHA-256 of the game and render counters for the captures |

The detail views use a camera placed in the game world for inspection. The browser ran Chromium with SwiftShader on a CPU. The draw counts include all rendered passes in that frame. They do not predict physical phone frame rates. In the early rounds, the bridge and shop window show the baseline before the Christmas pass.

## Harbour cameras

The `bridge`, `leaving`, `bridgeend`, `turn` and `waterfront` views are normal chase cameras at fixed route stations. `m-bridge` uses a touch viewport at 844 × 390 CSS pixels. `port` looks sideways at the water from the deck. `glint` looks down at the reflections from above the deck.
