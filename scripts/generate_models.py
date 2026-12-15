"""Generate six original, stylized beauty packaging GLB files and product renders.
Run from anywhere: blender -b -t 4 -P scripts/generate_models.py
"""
import bpy, math
from mathutils import Vector
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public'/'models'; IMG=ROOT/'public'/'images'
OUT.mkdir(exist_ok=True); IMG.mkdir(exist_ok=True)
def mat(name, color, metallic=0, rough=.3):
    m=bpy.data.materials.new(name); m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF'); p.inputs['Base Color'].default_value=(*color,1); p.inputs['Metallic'].default_value=metallic; p.inputs['Roughness'].default_value=rough
    return m
def finish(o,m,bevel=0):
    o.data.materials.append(m)
    if bevel:
        b=o.modifiers.new('Rounded edges','BEVEL'); b.width=bevel; b.segments=5
        b=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    for f in o.data.polygons: f.use_smooth=True
    return o
def cube(name,whd,z,m,bevel=.08,x=0,y=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=(x,y,z)); o=bpy.context.object; o.name=name; o.dimensions=whd
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    return finish(o,m,bevel)
def cyl(name,r,h,z,m,bevel=.025,r2=None):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=80,radius=r,depth=h,location=(0,0,z))
    else: bpy.ops.mesh.primitive_cone_add(vertices=80,radius1=r,radius2=r2,depth=h,location=(0,0,z))
    o=bpy.context.object;o.name=name;return finish(o,m,bevel)
def label(name,w,h,z,y,curved=None):
    if curved:
        # Wrap the original label to the product surface rather than floating a flat sticker.
        r0,r1=curved; steps=40; verts=[]; faces=[]
        for j,r in enumerate((r0,r1)):
            for i in range(steps+1):
                a=(i/steps-.5)*w/((r0+r1)/2)
                verts.append((math.sin(a)*r,-math.cos(a)*r,z+(j-.5)*h))
        for i in range(steps): faces.append((i,i+1,i+steps+2,i+steps+1))
        mesh=bpy.data.meshes.new('Curved label');mesh.from_pydata(verts,[],faces);mesh.update()
        o=bpy.data.objects.new('Curved front label',mesh);bpy.context.collection.objects.link(o)
        uv=mesh.uv_layers.new()
        for poly in mesh.polygons:
            for loop in poly.loop_indices:
                idx=mesh.loops[loop].vertex_index;uv.data[loop].uv=(idx%(steps+1)/steps,idx//(steps+1))
    else:
        bpy.ops.mesh.primitive_plane_add(size=1,location=(0,y,z),rotation=(math.pi/2,0,0))
        o=bpy.context.object;o.name='Front label';o.scale=(w,h,1);bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    m=bpy.data.materials.new(name+' printed label');m.use_nodes=True;m.surface_render_method='DITHERED'
    nodes=m.node_tree.nodes;p=nodes.get('Principled BSDF');p.inputs['Roughness'].default_value=.5;t=nodes.new('ShaderNodeTexImage');t.image=bpy.data.images.load(str(OUT/'labels'/f'{name}.png'),check_existing=True)
    m.node_tree.links.new(t.outputs['Color'],p.inputs['Base Color']);m.node_tree.links.new(t.outputs['Alpha'],p.inputs['Alpha']);o.data.materials.append(m)
def make(name):
    gold=mat('Champagne metal',(.72,.49,.22),.85,.2); cream=mat('Ivory',(.9,.865,.78),0,.28); silver=mat('Platinum',(.75,.77,.83),.9,.2); black=mat('Black lacquer',(.025,.018,.02),.16,.2)
    if name=='anr':
        amber=mat('Amber lacquered glass',(.23,.075,.019),.24,.17)
        cube('Rounded amber bottle',(1.42,.78,2.18),1.09,amber,.14)
        cyl('Gold collar',.39,.32,2.31,gold,.03); cyl('Gold neck band',.43,.08,2.18,gold)
        cyl('Ivory dropper',.25,.64,2.76,cream,.085,r2=.18); label(name,1.29,1.75,1.1,-.395)
        return 3.1
    if name=='renergie':
        lilac=mat('Lavender jar',(.38,.29,.59),.35,.21); pearl=mat('Pearlescent cream',(.69,.67,.83),.22,.25)
        cyl('Sculpted lavender base',.81,.57,.31,lilac,.1,r2=1.02); cyl('Pearl upper jar',1.02,.78,.96,pearl,.1,r2=.93)
        cyl('Chrome band',.94,.12,1.405,silver);cyl('Polished silver lid',.98,.42,1.66,silver,.1)
        # A slightly curved printed front surface keeps the text legible.
        label(name,1.35,.60,.96,-1.035,(1.018,.947))
        return 1.9
    if name=='dior':
        pink=mat('Blush pink lacquer',(.89,.47,.60),.3,.19); translucent=mat('Satin rose',(.96,.65,.75),.12,.24)
        cube('Blush case',(.88,.73,2.49),1.47,pink,.1);cube('Silver bottom',(.89,.74,.28),.14,silver,.07); cube('Rose cap',(.91,.76,.55),2.62,translucent,.09)
        label(name,.73,1.8,1.47,-.373);return 2.9
    if name=='olaplex':
        white=mat('Warm white polymer',(.92,.9,.85),0,.4)
        cyl('Treatment bottle',.64,2.05,1.03,white,.11,r2=.54);cyl('Neck',.37,.25,2.13,white);cyl('Black cap',.42,.5,2.44,black,.06)
        label(name,1.03,1.43,1.10,-.646,(.623,.555));return 2.7
    if name=='jo-malone':
        amber=mat('Honey glass',(.75,.48,.12),.14,.13)
        cube('Clear gold bottle',(1.35,.67,2.18),1.09,amber,.08);cyl('Gold collar',.31,.18,2.24,silver);cyl('Black lid',.47,.58,2.62,black,.09)
        label(name,1.1,1.15,1.1,-.342);return 2.95
    if name=='pillow-talk':
        rose=mat('Rose gold',(.7,.33,.24),.82,.2);lip=mat('Pillow Talk nude rose',(.53,.18,.19),0,.3)
        cyl('Rose gold base',.47,1.3,.65,rose,.045)
        for i in range(24):
            a=i*math.tau/24
            bpy.ops.mesh.primitive_cylinder_add(vertices=10,radius=.026,depth=1.15,location=(.465*math.cos(a),.465*math.sin(a),.65));finish(bpy.context.object,rose)
        cyl('Interior gold sleeve',.32,.72,1.64,gold,.02);cyl('Lipstick bullet',.28,.86,2.29,lip,.07,r2=.215)
        label(name,.60,.75,.72,-.498,(.498,.498));return 2.74
def track(o, point): o.rotation_euler=(Vector(point)-o.location).to_track_quat('-Z','Y').to_euler()
def light(name,location,power,size,point):
    d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size
    o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=location;track(o,point)
names=['anr','renergie','dior','olaplex','jo-malone','pillow-talk']
for name in names:
    bpy.ops.wm.read_factory_settings(use_empty=True);h=make(name);bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=str(OUT/f'{name}.glb'),export_format='GLB',use_selection=True,export_apply=True)
    print('EXPORTED',name,flush=True)
for name in names:
    bpy.ops.wm.read_factory_settings(use_empty=True);h=make(name)
    scene=bpy.context.scene;scene.render.engine='CYCLES';scene.cycles.samples=36;scene.cycles.use_denoising=False
    scene.render.resolution_x=520;scene.render.resolution_y=620;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.render.film_transparent=False
    scene.world=bpy.data.worlds.new('Warm white environment');scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.64,.58,.53,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.4
    floor=mat('Studio background',{'anr':(.71,.59,.48),'renergie':(.73,.67,.84),'dior':(.83,.60,.66),'olaplex':(.77,.73,.66),'jo-malone':(.76,.66,.51),'pillow-talk':(.77,.52,.51)}[name],0,.78);cube('Studio floor',(200,200,.1),-.11,floor,0)
    light('Large softbox',(-3,-4,6),500,5,(0,0,h/2));light('Fill',(4,-3,3.5),280,3,(0,0,h/2));light('Rim',(1,3,5),650,3,(0,0,h/2))
    bpy.ops.object.camera_add(location=(.58,-7.4,h*.79+.9));c=bpy.context.object;track(c,(0,0,h/2));c.data.type='ORTHO';c.data.ortho_scale=max(h*1.42,3.2);scene.camera=c
    scene.view_settings.view_transform='AgX';scene.render.filepath=str(IMG/f'{name}.png');bpy.ops.render.render(write_still=True)
    print('RENDERED',name,flush=True)
