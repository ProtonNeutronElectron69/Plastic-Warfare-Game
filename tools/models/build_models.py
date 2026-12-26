"""Build the 3D toy set (v116): python build_models.py <group> <out.glb>
group is units, buildings or yard. Each vertex carries, in its colour:
  R  how much open sky it sees (baked ambient occlusion)
  G  how far along the flag cloth it is, so the game can wave it
See README.md in this folder for the whole pipeline."""
import sys,os,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
from mathutils.bvhtree import BVHTree
def palette():
    return dict(m=mat('team','#3f8a30',.4,.1,.2),md=mat('teamd','#28591d',.45,.08,.1),ml=mat('teaml','#e9c545',.4),mw=mat('white','#f3f1ea',.5),mr=mat('red','#cf2f25',.4))
def units(m,md,ml,mw,mr):
    from units import soldier,tank_like,jeep,truck,load,medic,cmdtruck,aatruck,arty,bike,apc,huey,apache,chinook,rotor,balloon
    O=[soldier(k,k,m) for k in('aim','run','grenadier','gunner','bazooka','runner','sarge','mortar','flamer','sniper','para')]
    O+=[*tank_like('tank',m,md),*tank_like('bulltank',m,md,True),jeep('jeep',m,md),truck('truck',m,md),load('load',mat('load','#ffffff',.4)),medic('medic',m,md,mw,mr),cmdtruck('cmdtruck',m,md,ml),*aatruck('aatruck',m,md),arty('arty',m,md),bike('bike',m,md),apc('apc',m,md)]
    O+=[huey('heli',m,md),apache('apache',m,md),huey('choktaw',m,md,'choktaw'),huey('firebomb',m,md,'firebomb'),chinook('chinook',m,md),balloon('balloon',m,md,ml),rotor('rotor',md),rotor('rotor3',md,3,2.6)];return O
def buildings(m,md,ml,mw,mr):
    import buildings as b
    return [b.hq('hq',m,md,ml),b.barracks('barracks',m,md,ml),b.garage('garage',m,md,ml),*b.tower('guardtower',m,md,ml),b.generator('generator',m,md,ml),b.supply('supply',m,md,ml),b.helipad('helipad',m,md,ml,mw),b.windsock('windsock',mw,mr),b.lab('lab',m,md,ml),*b.radar('radar',m,md,ml),b.radiotower('radiotower',m,md,ml),b.dump('dump',m,md,ml),b.bunker('bunker',m,md,ml),b.outpost('outpost',m,md,ml),*b.turbine('turbine',m,md,ml,mw),b.fwdpad('fwdpad',m,md,ml,mw),b.foundry('foundry',m,md,ml),b.cmdpost('cmdpost',m,md,ml),b.hedgehog('hbarricade',m,True,ml),b.hedgehog('barricade',m)]
def yard(m,md,ml,mw,mr):
    import yard as y
    return y.props()+[y.soccer()]+y.flora()+y.creatures()+y.nests()+y.goods(m,ml)
AIR=('turret','rotor','heli','apache','choktaw','firebomb','chinook','balloon','windsock','dish','_gun','bee','wasp','duck')
def bake(O):
    dirs=[]
    for i in range(24):z=1-(i+.5)/24;a=i*2.39996;r=math.sqrt(1-z*z);dirs.append(V((r*math.cos(a),r*math.sin(a),z)))
    W=sum(d.z for d in dirs)
    for o in O:
        me=o.data;bv=BVHTree.FromObject(o,bpy.context.evaluated_depsgraph_get());zmin=min(v.co.z for v in me.vertices)
        D=max(.3,max(o.dimensions)*.3);ca=me.color_attributes.new('ao','FLOAT_COLOR','POINT');ground=not any(k in o.name for k in AIR) or o.name=='helipad'
        fi=[i for i,mt in enumerate(me.materials) if mt and mt.name=='flag'];fv={v for q in me.polygons if q.material_index in fi for v in q.vertices} if fi else set()
        fx=min((me.vertices[i].co.x for i in fv),default=0)
        for i,v in enumerate(me.vertices):
            n=v.normal;q=n.to_track_quat('Z','Y');s=0
            for d in dirs:
                r=q@d;h=bv.ray_cast(v.co+n*.006+r*.003,r,D)
                if h[0] is None:
                    if ground and r.z<-.01 and (v.co.z-zmin)/-r.z<D:s+=d.z*((v.co.z-zmin)/-r.z/D)**.6
                    else:s+=d.z
                else:s+=d.z*(h[3]/D)**.8*.8
            a=(s/W)**1.15;ca.data[i].color=(a if i not in fv else .95,(v.co.x-fx)/.95 if i in fv else 0,0,1)
        me.color_attributes.active_color=ca
if __name__=='__main__':
    t=time.time();g,out=sys.argv[1:3];reset();O=globals()[g](**palette());t1=time.time();bake(O);tot=0
    for o in O:n=sum(len(q.vertices)-2 for q in o.data.polygons);tot+=n;print(o.name,n,end=' | ')
    print(f'\n{g}: {len(O)} models, {tot} triangles, built {t1-t:.0f}s, baked {time.time()-t1:.0f}s')
    bpy.ops.object.select_all(action='SELECT');bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_yup=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_apply=False,export_texcoords=False)
