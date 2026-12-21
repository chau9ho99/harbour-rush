# Nathan Road · Iteration 26

The deployable file stays at the repository root. Run `python3 tools/bus/build.py 1` from a checkout with commit `e24fa9c` available to replay round one. This takes the previous release of the single-file game as input. The PNG ships with the sources. To redraw it, run `python3 tools/bus/paint.py` with Pillow, Noto Sans CJK Bold and DejaVu Sans Condensed Bold installed.

## R1 · Driver-facing road markings

Three 27.44 m bays are centred at z = −121.10 and −308.70 on the northbound side, and −49.50 on the southbound side. The white bars, yellow lines, worn road lettering and lane arrows share the asphalt pass. The shader samples a single mask in local driver coordinates. No new road mesh or transparent overlay is required. Markings approximate the supplied references in the existing night scene. They do not constitute a survey of prescribed bus lane hours or an exact traffic order.

[Game frames](../../screenshots/iteration-26/) include the first chase camera and street-level review views. The measured counts are single WebGL frames. The landscape mobile run uses Chromium touch and viewport emulation on the same software renderer. It cannot establish phone FPS. Existing stops and the old bridge remain visible in round one.

To repeat example captures, install playwright-core and Chromium. From the repository root run `node tools/bus/capture.cjs index.html frames carLane bayHigh south north chase m-chase`. Set CHROMIUM to select an executable and W=1230 to reproduce the desktop viewport. The capture harness substitutes a manual frame step for the animation loop in the browser response only. The shipped page contains no review camera API.
