"""Render original GLB models from three angles with transparent backgrounds.
Blender: blender -b -t 4 -P scripts/render_angle_previews.py
Then convert PNG files to webp with scripts/convert_angle_previews.py.
"""
import bpy, math
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[1]
out=root/'public'/'images'/'views'
out.mkdir(exist_ok=True,parents=True)
def track(obj,target): obj.rotation_euler=(target-obj.location).to_track_quat('-Z','Y').to_euler()
def light(name,location,power,size,target):
    data=bpy.data.lights.new(name,'AREA');data.energy=power;data.shape='DISK';data.size=size
    obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj);obj.location=location;track(obj,target)
for model in sorted((root/'public'/'models').glob('*.glb')):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(model))
    mesh=[o for o in bpy.context.scene.objects if o.type=='MESH']
    vertices=[o.matrix_world@Vector(v) for o in mesh for v in o.bound_box]
    lo=Vector(tuple(min(v[i] for v in vertices) for i in range(3)))
    hi=Vector(tuple(max(v[i] for v in vertices) for i in range(3)))
    center=(lo+hi)/2;dim=hi-lo;r=max(dim)
    scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=18;scene.cycles.use_denoising=False
    scene.render.resolution_x=480;scene.render.resolution_y=540;scene.render.resolution_percentage=100
    scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.film_transparent=True
    scene.world=bpy.data.worlds.new('Neutral warm environment');scene.world.use_nodes=True
    scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.73,.66,.59,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.45
    light('Key',center+Vector((-3.5,-4.5,5.5))*r/3,500,4.5,center)
    light('Fill',center+Vector((4,-3,3))*r/3,280,3,center)
    light('Rim',center+Vector((1,4,5))*r/3,650,3,center)
    bpy.ops.object.camera_add();cam=bpy.context.object;cam.data.type='ORTHO'
    cam.data.ortho_scale=max(dim.z*1.25,max(dim.x,dim.y)*1.38)
    scene.camera=cam;scene.view_settings.view_transform='AgX'
    for name,theta in [('front',.06),('side',math.pi/2),('back',math.pi)]:
        cam.location=center+Vector((math.sin(theta)*r*2.8,-math.cos(theta)*r*2.8,r*.47))
        track(cam,center)
        scene.render.filepath=str(out/f'{model.stem}-{name}.png');bpy.ops.render.render(write_still=True)
        print('ANGLE',model.stem,name,flush=True)
