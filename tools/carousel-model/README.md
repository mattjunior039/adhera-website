# Carousel 3D model

`public/models/adhera-carousel.glb` is generated from the MedCarousel M2 CAD in
`smart-med-dispenser-m2/cad`. Each part group is one named node in the assembled world frame;
the website assigns materials by node name in `src/three/CarouselModel.tsx`.

## Regenerate

Needs OpenSCAD 2021.01 and Python 3 with `trimesh`, `numpy` and `fast-simplification`.

```sh
OPENSCAD=/Applications/OpenSCAD-2021.01.app/Contents/MacOS/OpenSCAD
CAD=~/smart-med-dispenser-m2/cad
OUT=$(mktemp -d)

cp web_export.scad "$CAD/_web_export.scad"
for part in shell deck tray rotor lid shutter hub knob screen button cup drawer feet bottom drive chute electronics lock; do
  (cd "$CAD" && "$OPENSCAD" -D "PART=\"$part\"" -o "$OUT/$part.stl" _web_export.scad)
done
rm "$CAD/_web_export.scad"

python3 build_glb.py "$OUT" "$OUT/carousel.glb"
# meshopt compression: ~5 MB -> ~0.65 MB. drei's useGLTF decodes it.
npx gltfpack@0.22.0 -i "$OUT/carousel.glb" -o ../../public/models/adhera-carousel.glb -cc -kn -km
```

The rotor takes the longest to render (several minutes). Units are 1 scene unit = 25 mm, Y up,
front (button and cup) toward +Z, rotor axis at the origin. Keep the node names in sync with
`MATERIALS` and `EXPLODE` in `CarouselModel.tsx`.
