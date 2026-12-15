# Iteration 8 decisions

- Start local history from the exact uploaded Iteration 7 HTML because the old Git bundle was unavailable.
- Preserve the existing road coordinates, vehicle definitions, physics, controls, shop sign artwork and type stacks.
- Use a separate seeded generator for scene variations so they consume no randomness from the existing game.
- Reuse the existing shop lot boundaries for facade bays, air conditioners, balconies, awnings, shutters, weathering and roof installations.
- Batch small street objects with instanced boxes and planes, query nearby 26 m cells and use a smaller neighbourhood on mobile.
- Keep small facade and street fittings out of the planar reflection pass to reduce duplicate work.
- Bake sign spill and lamp falloff at their world positions into a generated map instead of adding a light per fixture.
- Use directional facade shading and static occlusion for depth without a dynamic shadow-map pass.
- Build mountain slopes from layered geometry behind the entire skyline and use a warm horizon under a cool dusk sky.
- Animate the ferry, wake, water normals, moored boats, pedestrian movement and buoy flashes with the existing game clock.
- Keep the bus stop display and street signs on the built-in system font stacks with Traditional Chinese and English labels.
- Test matched views against the uploaded HTML and distinguish the software renderer from the hardware performance target.
