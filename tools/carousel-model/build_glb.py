"""Build the website GLB for Adhera Carousel from world-frame CAD exports.

Each STL is one named node. Units: 1 scene unit = 25 mm. Axes: CAD (x, y, z) Z-up with front = -Y
becomes three.js (x, z, -y), Y-up with front = +Z. Origin = rotor axis on the table plane.
Materials are assigned in the website by node name, so the GLB only carries geometry.
"""
import sys
from pathlib import Path

import fast_simplification
import numpy as np
import trimesh

SRC = Path(sys.argv[1])
OUT = Path(sys.argv[2])
SCALE = 1 / 25.0

# name -> (stl, target face ratio to keep). Visible exterior parts keep more detail.
PARTS = {
    'Shell': ('shell', 0.75),
    'Deck': ('deck', 0.35),
    'Tray': ('tray', 0.6),
    'Rotor': ('rotor', 0.4),
    'Lid': ('lid', 0.35),
    'Shutter': ('shutter', 0.40),
    'Hub': ('hub', 0.7),
    'Knob': ('knob', 0.7),
    'Screen': ('screen', 1.0),
    'Button': ('button', 0.8),
    'Cup': ('cup', 0.6),
    'Drawer': ('drawer', 0.6),
    'Feet': ('feet', 0.6),
    'Bottom': ('bottom', 0.25),
    'Drive': ('drive', 0.30),
    'Chute': ('chute', 0.35),
    'Electronics': ('electronics', 0.30),
    'Lock': ('lock', 0.40),
}

ROT = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0]], dtype=float)  # (x, y, z) -> (x, z, -y)


def load(path: Path) -> trimesh.Trimesh:
    mesh = trimesh.load_mesh(path, force='mesh')
    mesh.merge_vertices()
    mesh.update_faces(mesh.nondegenerate_faces())
    return mesh


def simplify(mesh: trimesh.Trimesh, keep: float) -> trimesh.Trimesh:
    if keep >= 0.99 or len(mesh.faces) < 2000:
        return mesh
    v, f = fast_simplification.simplify(mesh.vertices.astype(np.float32), mesh.faces.astype(np.int32), target_reduction=1 - keep)
    out = trimesh.Trimesh(v, f, process=True)
    out.update_faces(out.nondegenerate_faces())
    return out


scene = trimesh.Scene()
total = 0
for name, (stem, keep) in PARTS.items():
    path = SRC / f'{stem}.stl'
    if not path.exists() or path.stat().st_size < 200:
        print(f'skip {name}: missing or empty')
        continue
    mesh = load(path)
    before = len(mesh.faces)
    mesh = simplify(mesh, keep)
    mesh.vertices = (mesh.vertices @ ROT.T) * SCALE
    # Split normals at hard edges (> 35 deg) so machined CAD edges stay crisp and cylinders stay smooth.
    mesh = trimesh.graph.smooth_shade(mesh, angle=np.radians(35))
    mesh.visual = trimesh.visual.ColorVisuals(mesh)
    total += len(mesh.faces)
    scene.add_geometry(mesh, node_name=name, geom_name=name)
    lo, hi = mesh.bounds
    print(f'{name:12s} {before:7d} -> {len(mesh.faces):7d} faces  bounds y {lo[1]:.2f}..{hi[1]:.2f}  r {np.hypot(hi[0], hi[2]):.2f}')

print('total faces', total)
OUT.write_bytes(trimesh.exchange.gltf.export_glb(scene, include_normals=True))
print('wrote', OUT, OUT.stat().st_size // 1024, 'KB')
