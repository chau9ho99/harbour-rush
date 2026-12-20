# A field check for the storefronts

Run in this folder with Python 3.10+, Chromium and playwright-core available. The two render inputs go in a temporary folder. The baseline is the original public 21.9 page. Use `CHROMIUM` to select a different executable.

```sh
work=$(mktemp -d)
git show d5f2954:index.html > "$work/old.html"
node collect22.cjs "$work/old.html" "$work/before.json" ../../index.html "$work/after.json"
python3 audit22.py "$work/before.json" "$work/after.json" "$work/report"
```

The collector records the material and world transform of every named frontage and blade as the actual game builds them. It also records the tenant and merchandise assigned inside each fitted room. This works independently of distance, frustum, camera and device settings.

* A position is a selling frontage, landmark, upper panel or hanging sign. The front and back of a single hanging sign count once. The two halves of a wrap count once. A ground shop and a separate projecting panel count twice, even at the same address.
* A landmark’s individual characters, translated name, integral fascia returns, in-store advertising and inset logos belong to that one entrance. The custom bank and hotel refer to their whole curved premises. Route signs, street names, information arrows, station symbols, generic market stalls, shutters and rental notices are outside the brand register. The shorter name 麥奀 is grouped with 麥奀雲吞麵.
* Both sides count together. A segment runs from one modelled junction to the next. The distant north and south end walls are audited too. The tests also require different streets for different branches and at least 150 world metres between them. Locations are game coordinates, with negative Z pointing north.
* Counts are for visible design elements in the model. They do not establish real shop addresses or opening dates. The course combines different eras and compresses real streets. A registered sign could still be partly occluded in a particular view.

## Reproducing the register

```sh
git show dd68b62:index.html > "$work/parcel-layout.html"
node collect22.cjs "$work/parcel-layout.html" "$work/layout.json"
node paint-ledger22.cjs "$work/ledger22.webp"
cp merchants22.txt "$work"
(cd "$work" && python3 "$OLDPWD/allocate22.py" layout.json)
```

The last step emits the ground and wall address tables used in index.html. The normal paint path uses Noto Sans and Serif CJK HK installed on the build machine. No network or font installation is needed in the game. Every face is embedded. The earlier custom sign packs remain in use for original retailers. The tables describe the existing parcels. When moving a fixture, re-check the census as well as its two-sided material assignment.
