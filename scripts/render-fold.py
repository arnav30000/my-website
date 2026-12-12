"""Rebuild the cover's offline still and its matching section drawing.

Run from a checkout with Blender 4.x, Node 22.18+ and cwebp on PATH:
    blender -b -P scripts/render-fold.py

Production builds use the already-rendered files in public/studies.
"""
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parent.parent
DESTINATION = ROOT / "public" / "studies"
EXPORT = """
import {
  paperSections, depthSortedSections, STUDY_WIDTH, STUDY_HEIGHT
} from './src/lib/v2/fold.ts';
process.stdout.write(JSON.stringify({
  sections: paperSections(), drawing: depthSortedSections(),
  width: STUDY_WIDTH, height: STUDY_HEIGHT
}));
"""
geometry = json.loads(subprocess.check_output(
    ["node", "--input-type=module", "-e", EXPORT], cwd=ROOT, text=True
))
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.samples = 40
scene.cycles.use_denoising = True
scene.render.film_transparent = True
scene.world = bpy.data.worlds.new("Studio")
scene.world.use_nodes = True
background = scene.world.node_tree.nodes["Background"]
background.inputs[0].default_value = (.35, .37, .28, 1)
background.inputs[1].default_value = .33

paper = bpy.data.materials.new("Dyed paper")
paper.use_nodes = True
nodes = paper.node_tree.nodes
surface = nodes["Principled BSDF"]
surface.inputs["Base Color"].default_value = (.64, .92, .13, 1)
surface.inputs["Roughness"].default_value = .72
texture = nodes.new("ShaderNodeTexNoise")
texture.inputs["Scale"].default_value = 340
texture.inputs["Detail"].default_value = 2
bump = nodes.new("ShaderNodeBump")
bump.inputs["Strength"].default_value = .12
bump.inputs["Distance"].default_value = .004
paper.node_tree.links.new(texture.outputs["Fac"], bump.inputs["Height"])
paper.node_tree.links.new(bump.outputs["Normal"], surface.inputs["Normal"])


def add_section(outline):
    points = list(map(Vector, outline))
    normal = (points[1] - points[0]).cross(points[6] - points[0]).normalized()
    vertices = [tuple(p + normal * side * .014) for side in (-1, 1) for p in points]
    n = len(points)
    faces = [list(reversed(range(n))), list(range(n, n * 2))]
    for i in range(n):
        j = (i + 1) % n
        faces.append((i, j, j + n, i + n))
    mesh = bpy.data.meshes.new("Cut section")
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.append(paper)
    sheet = bpy.data.objects.new("Paper", mesh)
    scene.collection.objects.link(sheet)
    bevel = sheet.modifiers.new("Paper edges", "BEVEL")
    bevel.width = .006
    bevel.segments = 2
    sheet.modifiers.new("Face normals", "WEIGHTED_NORMAL")


def softbox(name, position, energy, size, colour):
    light = bpy.data.lights.new(name, type="AREA")
    light.energy = energy
    light.shape = "DISK"
    light.size = size
    light.color = colour
    fixture = bpy.data.objects.new(name, light)
    fixture.location = position
    fixture.rotation_euler = (-Vector(position)).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(fixture)


for section in geometry["sections"]:
    add_section(section)
softbox("Large softbox", (-3.2, 4.5, 4.5), 580, 3.4, (1, .98, .87))
softbox("Silver bounce", (4, -1.5, 2), 96, 3, (.85, .99, .77))
softbox("Edge light", (2, 3, -2), 190, 2, (.86, 1, .8))
lens = bpy.data.cameras.new("Orthographic study")
lens.type = "ORTHO"
lens.ortho_scale = geometry["width"] / 118
camera = bpy.data.objects.new("Camera", lens)
camera.location = (-.16, .19, 12)
scene.collection.objects.link(camera)
scene.camera = camera
scene.render.resolution_x = 1200
scene.render.resolution_y = 919
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.view_settings.view_transform = "AgX"
with TemporaryDirectory() as temporary:
    still = Path(temporary) / "fold.png"
    scene.render.filepath = str(still)
    bpy.ops.render.render(write_still=True)
    subprocess.run(["cwebp", "-quiet", "-m", "6", "-q", "88", "-alpha_q", "90",
                    str(still), "-o", str(DESTINATION / "fold-001.webp")], check=True)

lines = []
for face in geometry["drawing"]:
    stroke = "#d6f873" if face["index"] % 8 == 0 else "#a0bb73"
    lines.append(f'<polygon points="{face["polygon"]}" stroke="{stroke}"/>')
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {geometry["width"]} {geometry["height"]}">'
       '<g fill="#151613" stroke-width="0.85" stroke-linejoin="round">'
       + "\n".join(lines) + "</g></svg>")
(DESTINATION / "fold-001-drawing.svg").write_text(svg)
