"""Blender helpers for the 3D toy models (v116). Run through build_models.py;
see the README beside this file. Everything is procedural: no downloaded art."""
import bpy,math,random
from mathutils import Vector as V, Matrix, Euler
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
def lin(h):
    h=h.lstrip('#');c=[int(h[i:i+2],16)/255 for i in(0,2,4)]
    return tuple(((x+.055)/1.055)**2.4 if x>.04045 else x/12.92 for x in c)+(1,)
MATS={}
BEV=.42            # every bevel in the set is scaled by this: 1 looked inflated, 0 looks like paper
def mat(name,hexc,rough=.36,sss=0.0,coat=.25,metal=0,sssr=.03,bump=0,trans=0):
    if name in MATS:return MATS[name]
    m=bpy.data.materials.new(name);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    c=lin(hexc);b.inputs['Base Color'].default_value=c;b.inputs['Roughness'].default_value=rough
    b.inputs['Metallic'].default_value=metal;b.inputs['Coat Weight'].default_value=coat;b.inputs['Coat Roughness'].default_value=.18
    if sss:
        b.inputs['Subsurface Weight'].default_value=sss;b.inputs['Subsurface Radius'].default_value=(c[0]*1.5+.2,c[1]*1.5+.3,c[2]*1.5+.2);b.inputs['Subsurface Scale'].default_value=sssr
    if trans:b.inputs['Transmission Weight'].default_value=trans;b.inputs['IOR'].default_value=1.33
    if bump:
        n=m.node_tree.nodes.new('ShaderNodeTexNoise');n.inputs['Scale'].default_value=bump;n.inputs['Detail'].default_value=6
        bp=m.node_tree.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.25;bp.inputs['Distance'].default_value=.02
        m.node_tree.links.new(n.outputs[0],bp.inputs['Height']);m.node_tree.links.new(bp.outputs[0],b.inputs['Normal'])
    m.diffuse_color=c;MATS[name]=m;return m
# The contrast colours. They are the same on every army, as they are on the flat
# originals: they are what tells a small unit apart on a busy lawn.
def K():return mat('blk','#1a1c20',.5)              # guns, tracks, tyres, rotors, stacks
def GL():return mat('glass','#8fd0ea',.12)          # vehicle and aircraft windows
def WH():return mat('white','#f3f1ea',.5)           # aerials, dishes, stars
def RD():return mat('red','#cf2f25',.4)
def OR():return mat('tip','#ff6a1e',.4)             # rocket tips, bombs
def GD():return mat('stud','#f2b82c',.4)            # stripes, studs
def GY():return mat('steel','#6d747c',.5)           # drums, fittings
def DK():return mat('iron','#3a3f46',.5)
def WD():return mat('woodc','#7b5a38',.85)          # crates
def WK():return mat('woodw','#b07a3a',.85)          # wicker
def BG():return mat('bag','#ab9163',.92)            # sandbags
def SL():return mat('soilc','#5c4128',.95)          # trodden dirt
class Part:
    """collects meshes in build units, then joins"""
    def __init__(s):s.o=[]
    def _add(s,o,m=None):
        if m:o.data.materials.clear();o.data.materials.append(m)
        s.o.append(o);return o
    def sph(s,p,r,sc=(1,1,1),rot=(0,0,0),m=None,seg=16):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=p,rotation=rot);o=bpy.context.object;o.scale=sc;return s._add(o,m)
    def cyl(s,a,b,r,r2=None,m=None,seg=16,bev=0):
        a=V(a);b=V(b);d=b-a
        bpy.ops.mesh.primitive_cone_add(vertices=seg,radius1=r,radius2=r if r2 is None else r2,depth=d.length,location=(a+b)/2)
        o=bpy.context.object;o.rotation_mode='QUATERNION';o.rotation_quaternion=d.to_track_quat('Z','Y')
        if bev:s._bev(o,bev,1)
        return s._add(o,m)
    def limb(s,a,b,r,r2=None,m=None):
        r2=r if r2 is None else r2;q=16 if max(r,r2)>.2 else 8;s.cyl(a,b,r,r2,m,seg=q);s.sph(a,r,m=m,seg=q);s.sph(b,r2,m=m,seg=q)
    def _bev(s,o,w,n=2):
        # a hard moulded edge: a narrow chamfer, never a pillow
        md=o.modifiers.new('b','BEVEL');md.width=w*BEV;md.segments=1 if n<3 else 2;md.limit_method='ANGLE';md.angle_limit=.6
    def box(s,p,sz,rot=(0,0,0),bev=.05,m=None,n=2):
        bpy.ops.mesh.primitive_cube_add(size=1,location=p,rotation=rot);o=bpy.context.object;o.scale=sz
        bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        if bev:s._bev(o,bev,n)
        return s._add(o,m)
    def prism(s,pts,y0,y1,bev=.05,m=None,axis='y',n=2):
        """extrude polygon in xz along y (axis y) or xy along z (axis z)"""
        k=len(pts);f=(lambda p,t:(p[0],t,p[1])) if axis=='y' else (lambda p,t:(p[0],p[1],t)) if axis=='z' else (lambda p,t:(t,p[0],p[1]))
        vs=[f(p,y0) for p in pts]+[f(p,y1) for p in pts]
        fs=[tuple(range(k)),tuple(reversed(range(k,2*k)))]+[(i,i+k,(i+1)%k+k,(i+1)%k) for i in range(k)]
        me=bpy.data.meshes.new('p');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('p',me);bpy.context.collection.objects.link(o)
        bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
        if bev:s._bev(o,bev,n)
        return s._add(o,m)
    def star(s,p,r,rot=(0,0,0),h=.05,m=None):
        pts=[(math.cos(math.pi/2+i*math.pi/5)*(r if i%2==0 else r*.4),math.sin(math.pi/2+i*math.pi/5)*(r if i%2==0 else r*.4)) for i in range(10)]
        o=s.prism(pts,-h/2,h/2,bev=h*.25,m=m,axis='z',n=2);o.location=p;o.rotation_euler=rot;return o
    def loft(s,S,m,seg=20,mg=None,gf=None):
        """a hull from cross-sections along x: (x, z centre, half width, half height, squareness).
        Faces for which gf(section, degrees round from +y, 90 on top) is true take the second material, for glass."""
        vs=[];f=lambda q,e:math.copysign(abs(q)**(2/e),q)
        for x,zc,w,h,e in S:
            for k in range(seg):a=(k+.5)*2*math.pi/seg;vs.append((x,f(math.cos(a),e)*w,zc+f(math.sin(a),e)*h))
        n=len(S);fs=[tuple(range(seg)),tuple(reversed(range((n-1)*seg,n*seg)))]+[(i*seg+k,(i+1)*seg+k,(i+1)*seg+(k+1)%seg,i*seg+(k+1)%seg) for i in range(n-1) for k in range(seg)]
        me=bpy.data.meshes.new('l');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o)
        bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True)
        bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
        me.materials.append(m)
        if mg:
            me.materials.append(mg)
            for i in range(n-1):
                for k in range(seg):
                    if gf(i,(k+1)*360/seg%360):me.polygons[2+i*seg+k].material_index=1
        s.o.append(o);return o
    def join(s,name,m=None,remesh=0,smooth=0,dec=0,scale=1,ang=38,folds=0):
        bpy.ops.object.select_all(action='DESELECT')
        for o in s.o:
            bpy.context.view_layer.objects.active=o;o.select_set(True)
        bpy.ops.object.convert(target='MESH')
        for o in s.o:o.select_set(True)
        bpy.context.view_layer.objects.active=s.o[0]
        if len(s.o)>1:bpy.ops.object.join()
        o=bpy.context.object;o.name=name;o.data.name=name
        bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
        if remesh:
            md=o.modifiers.new('r','REMESH');md.mode='VOXEL';md.voxel_size=remesh
            if smooth:
                sm=o.modifiers.new('s','SMOOTH');sm.factor=.5;sm.iterations=smooth
            if folds:                                         # creased cloth
                tx=bpy.data.textures.new('f','CLOUDS');tx.noise_scale=.34;tx.noise_depth=1
                dp=o.modifiers.new('f','DISPLACE');dp.texture=tx;dp.strength=folds;dp.mid_level=.5
            if dec:
                d=o.modifiers.new('d','DECIMATE');d.ratio=dec
            bpy.ops.object.convert(target='MESH');o=bpy.context.object
        if m:o.data.materials.clear();o.data.materials.append(m)
        bpy.context.scene.cursor.location=(0,0,0);bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
        o.scale=(scale,)*3;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        if remesh:bpy.ops.object.shade_smooth()
        else:bpy.ops.object.shade_smooth_by_angle(angle=math.radians(ang))
        s.o=[];return bpy.context.object
