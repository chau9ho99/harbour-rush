# Crown Comfort · HK 1986

The player cab is modelled in Blender. Run from this folder with Blender 4.3 and Cycles enabled.

```sh
python lettering.py
blender -b --factory-startup -t 2 --python-exit-code 1 -P crown.py -- --export --views hero side rear --width 720 --samples 8
```

The first command needs Pillow, Noto Sans CJK Bold and DejaVu Sans Bold. The supplied lettering sheet also works without regenerating it. Use the optional --save argument with an absolute .blend path for an editable scene. The game loads the exported geometry and local lettering inline from index.html. The GLB is a mesh interchange file. Its custom _PAINT and _PART attributes supply the game materials and detachable parts. The Blender scene assigns the physical materials, generates the wheel copies and places the studio lights.

## Round 1 · 25.1.0-crown

Target proportions are those of a long-wheelbase Toyota Crown Comfort, about 4.695 × 1.695 × 1.515 m without projecting trim and taxi equipment. The old 2.78 m axle separation was 10 cm too long. Axles now sit at −1.370 and +1.310 m. The tyres span 632 mm with 55 mm of clearance to the body arc. The silver roof peaks at 1.516 m below the roof light. The studio and game use the same sectional body, inset arch returns, glazing, plate lettering, door legends, meter, driver, seating, mirrors, wheel and light assemblies. The driving physics calibration and chase camera are unchanged. Traffic retains its cheaper distant models.

Known issues in this round include square lamp corners, visible junctions at the ends of the bumpers, simplified window rubbers and a low-detail driver. Flush decal planes and flat side glazing simplify the door curves. The 8-sample CPU renders are visibly grainy. This Blender build has no OpenImageDenoise. The dimensions are modelling targets, not a factory survey.

Outstanding at the round 1 checkpoint were the old global wear shader, local collision zones, baked scratch and dent maps, broken glass, smoke, sparks, headlight failures, bumper displacement and wet-night proof. The next change should isolate each contact and replace the shared wear pattern before adding heavy effects.
