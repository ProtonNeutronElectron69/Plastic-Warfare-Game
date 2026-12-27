"""Build the 3D toy set (v116): python build_models.py <group> <out.glb>
group is units, buildings, yard, or one of the six rooms
(kitchen, sandbox, living, desk, bath, attic). Each vertex carries, in its colour:
  R  how much open sky it sees (baked ambient occlusion)
  G  how far along the flag cloth it is, so the game can wave it
See README.md in this folder for the whole pipeline."""
import sys,os,time;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from kit import *
from mathutils.bvhtree import BVHTree
def palette():
    return dict(m=mat('team','#3f8a30',.4,.1,.2),md=mat('teamd','#28591d',.45,.08,.1),ml=mat('teaml','#e9c545',.4),mw=mat('white','#f3f1ea',.5),mr=mat('red','#cf2f25',.4))
def units(m,md,ml,mw,mr):
    from units import chute,soldier,tank_like,jeep,truck,load,medic,cmdtruck,aatruck,arty,bike,apc,heli,chinook,rotor,balloon
    O=[soldier(k,k,m,md) for k in('aim','run','grenadier','gunner','bazooka','runner','sarge','mortar','flamer','sniper','para')]
    O+=[*tank_like('tank',m,md),*tank_like('bulltank',m,md,True),jeep('jeep',m,md),truck('truck',m,md),load('load',mat('load','#ffffff',.4)),medic('medic',m,md,mw,mr),cmdtruck('cmdtruck',m,md,ml),*aatruck('aatruck',m,md),arty('arty',m,md),bike('bike',m,md),apc('apc',m,md)]
    O+=[heli(k,m,md,k) for k in('heli','apache','choktaw','firebomb')]+[chinook('chinook',m,md),balloon('balloon',m,md,ml),rotor('rotor'),rotor('rotor3',3,2.6),chute('chute',mat('silk','#b3ac8e',.8),mat('cord','#77756a',.8))];return O
def buildings(m,md,ml,mw,mr):
    import buildings as b
    return [b.hq('hq',m,md,ml),b.barracks('barracks',m,md,ml),b.garage('garage',m,md,ml),*b.tower('guardtower',m,md,ml),b.generator('generator',m,md,ml),b.supply('supply',m,md,ml),b.helipad('helipad',m,md,ml,mw),b.windsock('windsock',mw,mr),b.lab('lab',m,md,ml),*b.radar('radar',m,md,ml),b.radiotower('radiotower',m,md,ml),b.dump('dump',m,md,ml),b.bunker('bunker',m,md,ml),b.outpost('outpost',m,md,ml),*b.turbine('turbine',m,md,ml,mw),b.fwdpad('fwdpad',m,md,ml,mw),b.foundry('foundry',m,md,ml),b.cmdpost('cmdpost',m,md,ml),b.hedgehog('hbarricade',m,True),b.hedgehog('barricade',m)]
def yard(m,md,ml,mw,mr):
    import yard as y
    return y.props()+[y.soccer()]+y.flora()+y.creatures()+y.nests()+y.goods(m,ml)
def kitchen(**k):
    import rooms as r;return r.kitchen()
def sandbox(**k):
    import rooms as r;return r.sandbox()
def living(**k):
    import rooms as r;return r.living()
def desk(**k):
    import rooms as r;return r.desk()
def bath(**k):
    import rooms as r;return r.bath()
def attic(**k):
    import rooms as r;return r.attic()
AIR=('turret','rotor','heli','apache','choktaw','firebomb','chinook','balloon','windsock','dish','_gun','bee','wasp','duck','chute')
def bake(O):
    dirs=[]
    for i in range(24):z=1-(i+.5)/24;a=i*2.39996;r=math.sqrt(1-z*z);dirs.append(V((r*math.cos(a),r*math.sin(a),z)))
    W=sum(d.z for d in dirs)
    for o in O:
        me=o.data;bv=BVHTree.FromObject(o,bpy.context.evaluated_depsgraph_get());zmin=min(v.co.z for v in me.vertices)
        D=max(.3,max(o.dimensions)*.3);ca=me.color_attributes.new('ao','FLOAT_COLOR','POINT');ground=not any(k in o.name for k in AIR) or o.name=='helipad'
        fi=[i for i,mt in enumerate(me.materials) if mt and mt.name=='flag'];fv={v for q in me.polygons if q.material_index in fi for v in q.vertices} if fi else set()
        fx=min((me.vertices[i].co.x for i in fv),default=0)
        # A long bar whose corners are buried in its neighbours would come out black from
        # end to end, so a dark corner is measured again part-way in along its faces.
        faces={}
        for f in me.polygons:
            for k in f.vertices:faces.setdefault(k,[]).append(f)
        def open_near(i):
            T=0
            for f in faces[i]:
                c=me.vertices[i].co.lerp(f.center,.4);n=f.normal;q=n.to_track_quat('Z','Y');s=0
                for d in dirs[::2]:
                    r=q@d;h=bv.ray_cast(c+n*.006+r*.003,r,D);s+=2*d.z*(1 if h[0] is None else (h[3]/D)**.8*.8)
                T+=min(1,s/W)
            return .92*T/len(faces[i])
        for i,v in enumerate(me.vertices):
            n=v.normal;q=n.to_track_quat('Z','Y');s=0
            for d in dirs:
                r=q@d;h=bv.ray_cast(v.co+n*.006+r*.003,r,D)
                if h[0] is None:
                    if ground and r.z<-.01 and (v.co.z-zmin)/-r.z<D:s+=d.z*((v.co.z-zmin)/-r.z/D)**.6
                    else:s+=d.z
                else:s+=d.z*(h[3]/D)**.8*.8
            a=(s/W)**1.15
            if a<.45 and faces.get(i):a=max(a,open_near(i))
            ca.data[i].color=(a if i not in fv else .95,(v.co.x-fx)/.95 if i in fv else 0,0,1)
        me.color_attributes.active_color=ca
if __name__=='__main__':
    t=time.time();g,out=sys.argv[1:3];reset();O=globals()[g](**palette());t1=time.time();bake(O);tot=0
    for o in O:n=sum(len(q.vertices)-2 for q in o.data.polygons);tot+=n;print(o.name,n,'%.2f+%.2f'%(o.dimensions.x,o.dimensions.y),end=' | ')
    print(f'\n{g}: {len(O)} models, {tot} triangles, built {t1-t:.0f}s, baked {time.time()-t1:.0f}s')
    bpy.ops.object.select_all(action='SELECT');bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_yup=True,export_vertex_color='ACTIVE',export_all_vertex_colors=False,export_apply=False,export_texcoords=False)
