"""Every building in the B table as a playset piece (v116).
Real tile units, z up, footprint centred on the origin; doors face +X and +Y,
which are the two faces the camera sees. Materials 'team', 'teamd', 'teaml' and
'flag' are recoloured per army by the game, 'win' lights up after dark, 'flag'
sways in the wind and 'lamp' / 'glow' always shine."""
from kit import *
R=random.Random(4)
_BAG={}
def bag(p,x,y,z,r,yaw,m):
    """one stuffed sack: a squashed pillow with pinched ends, about 90 triangles"""
    k=10;rows=5;vs=[(-1,0,0)]
    for i in range(1,rows):
        t=i/rows*math.pi;cx=-math.copysign(abs(math.cos(t))**.55,math.cos(t));q=math.sin(t)**.5
        for j in range(k):
            a=j*2*math.pi/k;c,s=math.cos(a),math.sin(a);vs.append((cx,math.copysign(abs(c)**.75,c)*q,math.copysign(abs(s)**.75,s)*q))
    vs.append((1,0,0));n=len(vs);fs=[(0,1+(j+1)%k,1+j) for j in range(k)]
    for i in range(rows-2):fs+=[(1+i*k+j,1+i*k+(j+1)%k,1+(i+1)*k+(j+1)%k,1+(i+1)*k+j) for j in range(k)]
    fs+=[(n-1,1+(rows-2)*k+j,1+(rows-2)*k+(j+1)%k) for j in range(k)]
    me=bpy.data.meshes.new('bag');me.from_pydata([(a*r*1.45,b*r*.95,c*r*.72) for a,b,c in vs],[],fs);me.update()
    o=bpy.data.objects.new('bag',me);bpy.context.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(R.uniform(-.05,.05),R.uniform(-.05,.05),yaw);me.materials.append(m);p.o.append(o)
def sandbags(p,pts,m,rows=2,r=.13,L=None):
    L=r*2.75
    for a,b in zip(pts,pts[1:]):
        a=V(a);b=V(b);d=b-a;n=max(1,int(round(d.length/L)));yaw=math.atan2(d.y,d.x)
        for k in range(rows):
            for i in range(n-(k%2)):
                q=a+d*((i+.5+(k%2)*.5)/n);bag(p,q.x+R.uniform(-.01,.01),q.y+R.uniform(-.01,.01),a.z+r*.68+k*r*1.3,r,yaw+R.uniform(-.07,.07),m)
def ring(p,x,y,z,rad,m,a0=0,a1=6.283,rows=2,r=.13):
    n=max(2,int(abs(a1-a0)*rad/(r*2.75)))
    for k in range(rows):
        for i in range(n-(k%2)):t=a0+(a1-a0)*((i+.5+(k%2)*.5)/n);bag(p,x+math.cos(t)*rad,y+math.sin(t)*rad,z+r*.68+k*r*1.3,r,t+math.pi/2+R.uniform(-.07,.07),m)
def flag(p,x,y,z,h,m,mf):
    """pole plus one sheet of cloth; the game waves the cloth"""
    p.cyl((x,y,z),(x,y,z+h),.035,.028,m=m,seg=8);p.sph((x,y,z+h),.06,m=m,seg=8)
    mf=MATS.get('flag') or mat('flag','#e9c545',.7);n=10;vs=[]
    for i in range(n+1):t=i/n;vs+=[(x+t*.95,y,z+h-.08-t*.06),(x+t*.95,y,z+h-.35-t*.04),(x+t*.95,y,z+h-.62-t*.02)]
    fs=[f for i in range(n) for f in((3*i,3*i+1,3*i+4,3*i+3),(3*i+1,3*i+2,3*i+5,3*i+4))]
    me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('f',me);bpy.context.collection.objects.link(o);me.materials.append(mf);p.o.append(o)
def mir(o):
    """flip left and right: these were laid out with the camera on the +Y side"""
    for v in o.data.vertices:v.co.y*=-1
    o.data.flip_normals();return o
def win():return MATS.get('win') or mat('win','#22303a',.2)
def lamp(p,x,y,z,h,m,r=.05):p.cyl((x,y,z),(x,y,z+h),.022,m=m,seg=8);p.sph((x,y,z+h),r,m=MATS.get('win') or win(),seg=10)
def crate(p,c,s,m,rot=0):
    c=V(c);p.box(c,(s,s,s),rot=(0,0,rot),bev=.03,m=m)
    for z in(-1,1):p.box(c+V((0,0,z*s*.42)),(s*1.08,s*1.08,s*.14),rot=(0,0,rot),bev=.02,m=m)
def drum(p,x,y,z,m,r=.16,h=.44):
    p.cyl((x,y,z),(x,y,z+h),r,m=m,bev=.03)
    for k in(.3,.68):p.cyl((x,y,z+h*k-.02),(x,y,z+h*k+.02),r*1.09,m=m)
def base(p,w,d,m,h=.12):p.box((0,0,h/2),(w,d,h),bev=.05,m=m)
def hq(name,m,md,ml):
    p=Part();base(p,2.85,2.85,m)
    # battered bunker walls
    p.o.append(frust(2.3,2.3,2.0,2.0,.12,1.05,m,.09))
    for k in range(4):
        a=k*math.pi/2;c,s=math.cos(a),math.sin(a);T=lambda x,y,z:(x*c-y*s,x*s+y*c,z)
        for t in(-.95,-.32,.32,.95):p.box(T(1.09,t,.6),(.16,.14,.98),rot=(0,-.14,a),bev=.03,m=m)
        if k!=0:p.box(T(1.09,0,.78),(.12,.44,.14),rot=(0,-.14,a),bev=.03,m=win())
    p.box((0,0,1.1),(2.2,2.2,.14),bev=.05,m=m)
    # doorway facing +x with awning + steps
    p.box((1.12,0,.5),(.3,.72,.84),bev=.05,m=m);p.box((1.26,0,.47),(.06,.5,.68),bev=.02,m=md);p.box((1.36,0,.96),(.5,.9,.07),rot=(0,.18,0),bev=.03,m=m)
    sandbags(p,[(1.36,-.5,.12),(1.36,-1.28,.12),(.4,-1.28,.12)],m,3);sandbags(p,[(1.36,.5,.12),(1.36,1.28,.12)],m,2)
    # roof: parapet bags, dome cupola, radar, vents, aerial, hatch
    sandbags(p,[(-1,-1,1.17),(1,-1,1.17),(1,1,1.17),(-1,1,1.17),(-1,-1,1.17)],m,1,r=.13,L=.34)
    p.cyl((-.15,.1,1.14),(-.15,.1,1.42),.66,m=m,bev=.05);p.sph((-.15,.1,1.4),.6,(1,1,.72),m=m,seg=28)
    for i in range(8):
        a=i*math.pi/4+.2;p.box((-.15+math.cos(a)*.65,.1+math.sin(a)*.65,1.3),(.06,.26,.1),rot=(0,0,a),bev=.02,m=win())
    p.star((-.15,.1,1.835),.26,h=.05,m=ml)
    p.cyl((.62,-.6,1.14),(.62,-.6,1.6),.06,m=m)
    dish=p.sph((.68,-.62,1.72),.34,(.32,1,1),rot=(0,-.5,-.6),m=m,seg=24);p.limb((.7,-.63,1.75),(.98,-.8,1.92),.025,m=m)
    p.box((.6,.62,1.24),(.42,.36,.2),bev=.05,m=m);p.box((-.8,-.72,1.25),(.3,.3,.24),bev=.05,m=m)
    p.cyl((-.82,.8,1.1),(-.82,.8,2.7),.025,.012,m=m)
    flag(p,.95,.92,1.1,1.35,m,ml)
    crate(p,(-.2,-1.24,.31),.34,m,.2);crate(p,(-.62,-1.2,.31),.34,m,-.15);crate(p,(-.4,-1.22,.66),.3,m,.5);drum(p,-1.24,-1.18,.12,md);drum(p,-1.2,.9,.12,md)
    return p.join(name)
def frust(w0,d0,w1,d1,z0,z1,m,bev):
    vs=[(sx*w/2,sy*d/2,z) for (w,d,z) in((w0,d0,z0),(w1,d1,z1)) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))]
    fs=[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]
    me=bpy.data.meshes.new('fr');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('fr',me);bpy.context.collection.objects.link(o)
    b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3;me.materials.append(m);return o
def quonset(p,L,r,z,m,md,ribs=9,x0=0,y0=0):
    """half-cylinder hut, axis along x, with moulded corrugation"""
    seg=14;vs=[];n=ribs*4+1
    for i in range(n):
        x=-L/2+L*i/(n-1);rr=r*(1+.035*(1 if (i//2)%2==0 else -1))
        for k in range(seg+1):
            a=math.pi*k/seg;vs.append((x0+x,y0+math.cos(a)*rr,z+math.sin(a)*rr*.95))
    fs=[(i*(seg+1)+k,i*(seg+1)+k+1,(i+1)*(seg+1)+k+1,(i+1)*(seg+1)+k) for i in range(n-1) for k in range(seg)]
    fs+=[tuple(range(seg+1)),tuple(reversed([(n-1)*(seg+1)+k for k in range(seg+1)]))]
    me=bpy.data.meshes.new('q');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('q',me);bpy.context.collection.objects.link(o);me.materials.append(m)
    bpy.ops.object.select_all(action='DESELECT');bpy.context.view_layer.objects.active=o;o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
    p.o.append(o)
def barracks(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);quonset(p,1.6,.68,.12,m,md)
    for s in(-1,1):
        a=[(math.cos(t*math.pi/16)*.74,math.sin(t*math.pi/16)*.71) for t in range(17)]
        for q,w in zip(a,a[1:]):p.limb((s*.8,q[0],.12+q[1]),(s*.8,w[0],.12+w[1]),.05,m=m)
    p.box((.84,0,.38),(.08,.34,.54),bev=.02,m=md);p.box((.86,0,.68),(.16,.46,.05),bev=.02,m=m)
    for s in(-1,1):p.box((.83,s*.4,.42),(.05,.2,.18),bev=.02,m=win())
    for x in(-.4,.15):
        for s in(-1,1):p.box((x,s*.63,.42),(.26,.16,.22),bev=.03,m=m);p.box((x,s*.715,.42),(.17,.02,.14),bev=.01,m=win())
    p.cyl((-.45,.25,.7),(-.45,.25,1.08),.06,m=m);p.cyl((-.45,.25,1.06),(-.45,.25,1.14),.1,.04,m=m)
    sandbags(p,[(.86,-.32,.12),(.86,-.88,.12),(.2,-.88,.12)],m,2,r=.12,L=.32);crate(p,(-.6,-.82,.25),.24,m,.2);drum(p,.8,.78,.12,md,.12,.34);flag(p,-.86,.82,.12,1.25,m,ml)
    return p.join(name)
def garage(name,m,md,ml):
    p=Part();base(p,2.85,2.6,m)
    p.box((-.1,0,.62),(2.3,2.05,1.0),bev=.06,m=m)
    p.prism([(-1.18,1.08),(1.18,1.08),(1.18,1.2),(0,1.78),(-1.18,1.2)],-1.3,1.12,bev=.05,m=m,axis='x')
    # gable roof ribs, ridge vents
    for i in range(9):
        x=-1.2+i*.27
        for s in(-1,1):p.box((x,s*.6,1.53),(.06,1.32,.05),rot=(-s*.456,0,0),bev=.015,m=m)
    for x in(-.7,.1):p.box((x,0,1.84),(.36,.26,.18),bev=.05,m=m)
    # wall ribs
    for i in range(8):
        for s in(-1,1):p.box((-1.1+i*.285,s*1.04,.6),(.07,.06,.94),bev=.015,m=m)
    # roll door on +x, half open with dark inside
    p.box((1.07,0,.58),(.08,1.42,.92),bev=.03,m=md)
    for i in range(5):p.box((1.12,0,1.0-i*.095),(.07,1.36,.08),bev=.025,m=m)
    for s in(-1,1):p.box((1.12,s*.76,.6),(.14,.12,1.0),bev=.03,m=m)
    p.box((1.12,0,1.09),(.18,1.66,.12),bev=.03,m=m);p.box((1.3,0,.14),(.4,1.3,.05),bev=.02,m=md)
    p.star((1.14,0,1.42),.15,rot=(math.pi/2,0,math.pi/2),h=.05,m=ml)
    p.cyl((-.8,.62,1.3),(-.8,.62,2.0),.08,m=md,bev=.02);p.cyl((-.8,.62,1.98),(-.8,.62,2.06),.12,.05,m=md)
    for z in range(3):
        bpy.ops.mesh.primitive_torus_add(location=(-.2,-1.2,.2+z*.12),major_radius=.17,minor_radius=.07,major_segments=14,minor_segments=6);o=bpy.context.object;p._add(o,md)
    bpy.ops.mesh.primitive_torus_add(location=(.25,-1.2,.32),rotation=(1.2,0,.2),major_radius=.17,minor_radius=.07,major_segments=14,minor_segments=6);p._add(bpy.context.object,md)
    drum(p,-.75,-1.16,.12,m);drum(p,-1.05,-1.12,.12,md);crate(p,(1.2,1.08,.27),.3,m,.1)
    return p.join(name)
def tower(name,m,md,ml):
    p=Part();base(p,.98,.98,m,.08);H=1.35;T=.27;B0=.4
    c=[(1,1),(1,-1),(-1,-1),(-1,1)]
    for x,y in c:p.limb((x*B0,y*B0,.08),(x*T,y*T,H),.042,m=m);p.box((x*B0,y*B0,.1),(.14,.14,.07),bev=.02,m=m)
    for i in range(4):
        a=c[i];b=c[(i+1)%4]
        for z0,z1 in((.12,.66),(.68,1.28)):
            k0=B0+(T-B0)*(z0/H);k1=B0+(T-B0)*(z1/H)
            p.limb((a[0]*k0,a[1]*k0,z0),(b[0]*k1,b[1]*k1,z1),.021,m=m);p.limb((b[0]*k0,b[1]*k0,z0),(a[0]*k1,a[1]*k1,z1),.021,m=m)
        k=B0+(T-B0)*(.67/H);p.limb((a[0]*k,a[1]*k,.67),(b[0]*k,b[1]*k,.67),.026,m=m)
    p.box((0,0,H+.03),(.86,.86,.07),bev=.02,m=m)
    # plank walls, posts, roof
    for i in range(4):
        a=i*math.pi/2;cs,s=math.cos(a),math.sin(a);R=lambda x,y,z:(x*cs-y*s,x*s+y*cs,z)
        for k in range(5):p.box(R(.4,-.32+k*.16,H+.21),(.045,.145,.3),rot=(0,0,a),bev=.012,m=m)
        p.box(R(.4,0,H+.375),(.075,.86,.045),rot=(0,0,a),bev=.012,m=m);p.limb(R(.37,.37,H+.05),R(.37,.37,H+.82),.03,m=m)
    p.o.append(frust(1.08,1.08,.2,.2,H+.8,H+1.08,m,.035));p.box((0,0,H+.8),(1.1,1.1,.05),bev=.015,m=m);p.sph((0,0,H+1.1),.06,m=m,seg=12)
    # ladder
    for s in(-1,1):p.limb((.5,s*.09,.08),(.36,s*.09,H),.018,m=m)
    for i in range(9):t=(i+.7)/9.5;p.limb((.5-.14*t,-.09,.08+(H-.08)*t),(.5-.14*t,.09,.08+(H-.08)*t),.014,m=m)
    sandbags(p,[(-.42,-.42,.08),(.15,-.42,.08)],m,2,r=.075)
    body=p.join(name);p=Part()
    # gunner + MG
    p.limb((0,0,H+.1),(0,0,H+.42),.12,.13,m=m);p.sph((0.02,0,H+.58),.075,m=m,seg=10);p.sph((.015,0,H+.62),.105,(1.08,.98,.75),m=m,seg=12);p.limb((.02,.12,H+.45),(.25,.03,H+.44),.04,m=m);p.limb((.02,-.12,H+.45),(.25,-.03,H+.44),.04,m=m)
    p.box((.3,0,H+.46),(.26,.07,.08),bev=.02,m=m);p.cyl((.4,0,H+.47),(.78,0,H+.47),.025,m=m);p.cyl((.74,0,H+.47),(.8,0,H+.47),.036,m=m)
    return body,p.join(name+'_gun')
def generator(name,m,md,ml):
    p=Part();base(p,1.9,1.9,m)
    p.box((-.1,-.05,.55),(1.25,.85,.75),bev=.08,m=m)
    for i in range(7):p.box((-.55+i*.15,-.49,.55),(.07,.05,.5),bev=.015,m=md)
    for x in(-.42,.2):p.cyl((x,-.05,.9),(x,-.05,1.12),.24,m=m,bev=.04);p.cyl((x,-.05,1.1),(x,-.05,1.14),.17,m=md)
    p.cyl((.75,.1,.12),(.75,.1,1.25),.13,m=m,bev=.03);p.limb((.3,.1,1.0),(.75,.1,1.0),.06,m=m);p.cyl((.75,.1,1.22),(.75,.1,1.32),.18,m=md,bev=.03)
    for x in(-.5,0):
        p.cyl((x,.7,.12),(x,.7,.75),.2,m=m,bev=.06);p.sph((x,.7,.75),.2,(1,1,.4),m=m);p.limb((x,.7,.82),(x,.38,.82),.035,m=m)
    crate(p,(-.75,-.72,.25),.25,m,.3);drum(p,.7,-.68,.12,md)
    return p.join(name)
def supply(name,m,md,ml):
    p=Part();base(p,1.9,1.9,m)
    for (x,y,z,s,r) in[(-.5,-.4,0,.5,.05),(.05,-.45,0,.5,-.06),(-.48,.15,0,.5,0),(-.22,-.4,.5,.44,.2),(.1,.2,0,.46,.1)]:crate(p,(x,y,.12+s/2+z),s,m,r)
    for i in range(3):drum(p,.62+(i%2)*.06,-.6+i*.36,.12,md if i%2 else m)
    for x in(-.75,.75):p.limb((x,.8,.12),(x,.8,1.15),.04,m=m);p.limb((x,-.8,.12),(x,-.8,.95),.04,m=m)
    n=10;vs=[]
    for i in range(n+1):
        for k in range(n+1):
            u=i/n;v=k/n;vs.append((-.85+1.7*u,-.9+1.8*v,.95+.2*v-.16*math.sin(u*math.pi)*math.sin(v*math.pi)))
    me=bpy.data.meshes.new('tarp');me.from_pydata(vs,[],[(i*(n+1)+k,(i+1)*(n+1)+k,(i+1)*(n+1)+k+1,i*(n+1)+k+1) for i in range(n) for k in range(n)]);o=bpy.data.objects.new('tarp',me);bpy.context.collection.objects.link(o);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.04;me.materials.append(m)
    # tarp covers only the back half so the goods show
    for v_ in me.vertices:v_.co.y=.05+(v_.co.y+.9)*.47
    return p.join(name)
def hedgehog(name,m,heavy=False,ml=None):
    p=Part()
    for d in((1,0.15,.72),(-.55,.8,.72),(-.45,-.9,.72)):
        q=V(d).normalized()*.5;a=V((0,0,.33))-q;b=V((0,0,.33))+q;yaw=math.atan2(q.y,q.x);pit=-math.asin(q.z/.5)
        for off in(-.045,.045):p.box(V((0,0,.33))+Euler((0,pit,yaw)).to_matrix()@V((0,0,off)),(1.0,.12,.03),rot=(0,pit,yaw),bev=.01,m=m)
        p.box((0,0,.33),(1.0,.03,.09),rot=(0,pit,yaw),bev=.005,m=m)
    p.sph((0,0,.33),.1,m=m,seg=12)
    if heavy:                                             # bagged in to the axles, round a capped hub
        ring(p,0,0,0,.4,m,rows=2,r=.09)
        p.cyl((0,0,.3),(0,0,.52),.15,.13,m=m,seg=12,bev=.02);p.sph((0,0,.53),.1,(1,1,.6),m=ml,seg=10)
    return p.join(name,scale=1.05 if heavy else 1)
# ---------------------------------------------------------------- the v116 set
def pad(p,w,m,md,mw,ring_,cross):
    """a landing deck: chamfered slab, dark disc, raised ring and mark"""
    c=w*.29;h=w/2;p.prism([(-h,-c),(-c,-h),(c,-h),(h,-c),(h,c),(c,h),(-c,h),(-h,c)],0,.2,bev=.05,m=m,axis='z')
    r=w*.44;p.cyl((0,0,.18),(0,0,.235),r,r*.985,m=md,seg=48)
    n=48;vs=[];
    for i in range(n):
        a=i*2*math.pi/n
        for q in(r*.72,r*.8):vs+=[(math.cos(a)*q,math.sin(a)*q,.23),(math.cos(a)*q,math.sin(a)*q,.262)]
    fs=[]
    for i in range(n):
        a,b=i*4,(i+1)%n*4;fs+=[(a+1,a+3,b+3,b+1),(a+0,a+1,b+1,b+0),(a+3,a+2,b+2,b+3)]
    me=bpy.data.meshes.new('r');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('r',me);bpy.context.collection.objects.link(o);me.materials.append(ring_);p.o.append(o)
    k=w*.12
    # the mark is turned 45 degrees so it stands upright on the player's screen
    M=Matrix.Rotation(-math.pi/4,3,'Z')
    def bar(x,y,a,b):q=M@V((x,y,.245));p.box(q,(a,b,.05),rot=(0,0,-math.pi/4),bev=.01,m=mw)
    if cross:
        bar(0,0,k*2,k*.62)
        for s in(-1,1):bar(0,s*k*.655,k*.62,k*.69)
    else:bar(-k*.75,0,k*.42,k*2.2);bar(k*.75,0,k*.42,k*2.2);bar(0,0,k*1.3,k*.42)
def helipad(name,m,md,ml,mw):
    p=Part();pad(p,2.86,m,md,mw,mat('yellow','#f3bd25',.4),False)
    # control cabin on the far corner, glass all round
    p.box((-1.02,-1.02,.42),(.62,.62,.5),bev=.05,m=m);p.box((-1.02,-1.02,.78),(.56,.56,.26),bev=.03,m=win());p.box((-1.02,-1.02,.95),(.74,.74,.09),bev=.03,m=m)
    p.cyl((-1.2,-1.2,.98),(-1.2,-1.2,1.55),.02,.012,m=m,seg=8);p.box((-.95,-.95,1.03),(.2,.2,.1),bev=.03,m=m);p.box((-.7,-1.02,.36),(.04,.24,.36),bev=.02,m=md)
    for x,y in((1.18,1.18),(1.18,-1.18),(-1.18,1.18)):lamp(p,x,y,.12,.42,m)
    drum(p,-1.22,-.45,.18,md,.12,.34);drum(p,-1.24,-.16,.18,m,.12,.34)
    p.cyl((-.45,-1.28,.18),(-.45,-1.28,1.15),.022,m=m,seg=8);return mir(p.join(name))
def windsock(name,mw,mr):
    p=Part();rs=[.13,.115,.1,.085,.07]
    for i in range(4):p.cyl((i*.13,0,-i*.012),((i+1)*.13,0,-(i+1)*.012),rs[i],rs[i+1],m=mr if i%2==0 else mw,seg=12)
    return p.join(name)
def fwdpad(name,m,md,ml,mw):
    p=Part();pad(p,1.9,m,md,mw,mat('mint','#5fd08a',.4),True)
    p.box((-.68,-.68,.36),(.46,.46,.42),bev=.05,m=m);p.box((-.68,-.68,.6),(.54,.54,.08),bev=.03,m=m);p.box((-.44,-.66,.36),(.03,.2,.3),bev=.01,m=md);p.box((-.66,-.44,.42),(.22,.03,.14),bev=.01,m=win())
    # repair crane, hook hanging over the deck
    p.cyl((-.82,.62,.15),(-.82,.62,.98),.06,.05,m=m,seg=10);p.limb((-.82,.62,.95),(-.28,.32,1.28),.045,m=m);p.limb((-.82,.62,.6),(-.55,.47,1.1),.03,m=m);p.cyl((-.28,.32,1.26),(-.28,.32,.95),.01,m=md,seg=6);p.cyl((-.28,.32,.9),(-.28,.32,.99),.045,.03,m=ml,seg=10)
    crate(p,(.3,-.84,.31),.22,m,.3);crate(p,(.02,-.86,.3),.2,m,-.2);p.cyl((.82,.55,.2),(.82,.55,.38),.13,m=md,seg=14,bev=.02);lamp(p,.8,-.8,.15,.35,m);lamp(p,.62,.82,.15,.35,m);return mir(p.join(name))
def lab(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.o.append(frust(1.62,1.62,1.5,1.5,.12,.74,m,.07));p.box((0,0,.76),(1.6,1.6,.1),bev=.04,m=m)
    for k in range(4):
        a=k*math.pi/2;c,s=math.cos(a),math.sin(a);T=lambda x,y,z:(x*c-y*s,x*s+y*c,z)
        for t in(-.72,-.24,.24,.72):p.box(T(.79,t,.43),(.09,.08,.58),rot=(0,-.1,a),bev=.02,m=m)
        for t in(-.48,0,.48):p.box(T(.785,t,.52),(.06,.36,.22),rot=(0,-.1,a),bev=.02,m=win()) if not(k==0 and t==0) else None
    p.box((.82,0,.38),(.1,.36,.5),bev=.03,m=md);p.box((.9,0,.68),(.28,.5,.05),rot=(0,.15,0),bev=.02,m=m)
    # the dome: smooth glassy plastic under moulded ribs
    dome=mat('dome','#a9d8ee',.12);p.cyl((0,0,.78),(0,0,.92),.7,m=m,bev=.03,seg=32);p.sph((0,0,.88),.64,(1,1,.92),m=dome,seg=28)
    for k in range(4):
        a=k*math.pi/4;q=[(math.cos(a)*math.cos(t*math.pi/12)*.655,math.sin(a)*math.cos(t*math.pi/12)*.655,.88+math.sin(t*math.pi/12)*.605) for t in range(13)]
        for u,w in zip(q,q[1:]):p.cyl(u,w,.028,m=m,seg=6)
    # an atom on the roof: a science set badge you can read from across the lawn
    p.cyl((0,0,1.46),(0,0,1.66),.05,m=m,seg=10);p.sph((0,0,1.84),.085,m=ml,seg=12)
    for k in range(3):
        bpy.ops.mesh.primitive_torus_add(location=(0,0,1.84),rotation=(1.1,0,k*math.pi/3*2+.3),major_radius=.24,minor_radius=.02,major_segments=22,minor_segments=6);p._add(bpy.context.object,ml)
    for x,y,h in((-.8,.85,.62),(-.52,.88,.46)):p.cyl((x*1.0,y,.12),(x,y,.12+h),.12,m=m,bev=.03,seg=14);p.sph((x,y,.12+h),.12,(1,1,.5),m=m,seg=14)
    p.limb((-.8,.85,.78),(-.8,.72,.78),.025,m=m);drum(p,.8,.84,.12,md,.1,.28);p.box((.55,-.55,.86),(.26,.26,.16),bev=.03,m=m);p.cyl((-.58,-.58,.8),(-.58,-.58,1.5),.035,.02,m=m,seg=8);return mir(p.join(name))
def radar(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.o.append(frust(1.4,1.4,1.24,1.24,.12,.72,m,.07));p.box((0,0,.74),(1.36,1.36,.1),bev=.04,m=m)
    for k in range(4):
        a=k*math.pi/2;c,s=math.cos(a),math.sin(a);T=lambda x,y,z:(x*c-y*s,x*s+y*c,z)
        for t in(-.55,.55):p.box(T(.68,t,.42),(.09,.1,.56),rot=(0,-.13,a),bev=.02,m=m)
        if k:p.box(T(.675,0,.5),(.06,.7,.16),rot=(0,-.13,a),bev=.02,m=win())
    p.box((.7,0,.38),(.1,.34,.48),bev=.03,m=md);p.cyl((0,0,.78),(0,0,.98),.34,.28,m=m,bev=.03,seg=20);p.cyl((0,0,.96),(0,0,1.12),.16,m=md,seg=14)
    p.box((.48,.48,.86),(.26,.26,.16),bev=.03,m=m);p.box((-.45,.45,.86),(.3,.22,.18),bev=.03,m=m);p.box((.78,-.78,.27),(.3,.24,.3),bev=.03,m=m);p.limb((.7,-.7,.2),(.55,-.5,.16),.025,m=md)
    crate(p,(-.76,.76,.24),.24,m,.2);p.cyl((-.5,-.5,.78),(-.5,-.5,1.35),.025,.015,m=m,seg=8);body=mir(p.join(name))
    p=Part()          # the dish turns about the origin; the game stands it on the pedestal
    p.cyl((0,0,0),(0,0,.12),.15,m=m,seg=14)
    for s in(-1,1):p.limb((0,s*.12,.08),(-.06,s*.2,.42),.045,m=m)
    n=20;rows=6;vs=[];fs=[];tilt=Matrix.Rotation(-.45,3,'Y')
    for side in(0,1):
        for i in range(rows+1):
            r=.62*i/rows;x=.08+.3*(i/rows)**2-side*.04
            for k in range(n):a=k*2*math.pi/n;vs.append(tuple(tilt@V((x,math.cos(a)*r,math.sin(a)*r*.86))+V((0,0,.5))))
    for side in(0,1):
        o=side*(rows+1)*n
        for i in range(rows):
            for k in range(n):q=(o+i*n+k,o+i*n+(k+1)%n,o+(i+1)*n+(k+1)%n,o+(i+1)*n+k);fs.append(q if side==0 else q[::-1])
    e=rows*n;e2=(rows+1)*n+rows*n
    for k in range(n):fs.append((e+k,e+(k+1)%n,e2+(k+1)%n,e2+k))
    me=bpy.data.meshes.new('d');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('d',me);bpy.context.collection.objects.link(o);me.materials.append(m);p.o.append(o)
    f=tilt@V((.62,0,0))+V((0,0,.5))
    for a in(1.57,3.67,5.76):p.cyl(tuple(tilt@V((.3,math.cos(a)*.5,math.sin(a)*.43))+V((0,0,.5))),tuple(f),.016,m=m,seg=6)
    p.sph(tuple(f),.06,m=ml,seg=10);p.box((-.18,0,.45),(.22,.24,.22),bev=.04,m=m);return body,p.join(name+'_dish')
def radiotower(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.box((-.35,-.35,.42),(1.0,1.0,.6),bev=.06,m=m);p.box((-.35,-.35,.75),(1.12,1.12,.09),bev=.03,m=m);p.box((.17,-.3,.36),(.05,.26,.42),bev=.02,m=md);p.box((-.35,.165,.48),(.5,.04,.2),bev=.02,m=win());p.box((.17,-.65,.5),(.04,.22,.18),bev=.02,m=win())
    cx=cy=.32;H=2.9;c=[(1,1),(1,-1),(-1,-1),(-1,1)];w=lambda z:.24*(1-z/H)+.05
    for x,y in c:p.limb((cx+x*w(0),cy+y*w(0),.1),(cx+x*w(H),cy+y*w(H),H),.026,m=m);p.box((cx+x*w(0),cy+y*w(0),.14),(.12,.12,.08),bev=.02,m=m)
    zs=[.15,.62,1.05,1.45,1.82,2.16,2.48,2.78]
    for z0,z1 in zip(zs,zs[1:]):
        for i in range(4):
            a=c[i];b=c[(i+1)%4];p.cyl((cx+a[0]*w(z0),cy+a[1]*w(z0),z0),(cx+b[0]*w(z1),cy+b[1]*w(z1),z1),.014,m=m,seg=6);p.cyl((cx+a[0]*w(z1),cy+a[1]*w(z1),z1),(cx+b[0]*w(z1),cy+b[1]*w(z1),z1),.014,m=m,seg=6)
    p.cyl((cx,cy,H-.05),(cx,cy,3.25),.022,m=m,seg=8);p.sph((cx,cy,3.29),.065,m=mat('lamp','#ff4a30',.3),seg=12)
    for z,l in((2.15,.34),(2.48,.27),(2.78,.2)):p.limb((cx-l,cy+l,z),(cx+l,cy-l,z),.016,m=m)
    p.cyl((cx+.1,cy+.1,1.8),(cx+.24,cy+.24,1.82),.05,.16,m=m,seg=14)
    for q in((.88,-.88),(-.88,.88),(.88,.88)):p.cyl((cx,cy,2.3),(q[0],q[1],.16),.007,m=md,seg=5);p.box((q[0],q[1],.16),(.12,.12,.1),bev=.02,m=m)
    p.cyl((-.55,-.55,.78),(-.55,-.55,.98),.12,.12,m=m,bev=.02,seg=12);p.box((-.15,-.6,.86),(.24,.2,.14),bev=.03,m=m);crate(p,(-.72,.62,.24),.24,m,.15);return mir(p.join(name))
def shell(p,x,y,z,h,r,m,mt):
    p.cyl((x,y,z),(x,y,z+h*.62),r,m=m,seg=14,bev=.01);p.sph((x,y,z+h*.62),r,(1,1,h*.38/r),m=mt,seg=14);p.cyl((x,y,z+h*.1),(x,y,z+h*.15),r*1.07,m=mt,seg=14)
def dump(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m)
    # earth-banked magazine at the back, blast wall of bags, shells out front
    p.o.append(frust(1.75,.95,1.35,.6,.12,.78,m,.09)) ;p.o[-1].location=(0,-.42,0)
    p.box((.02,.06,.38),(.5,.12,.5),bev=.03,m=m);p.box((.02,.115,.36),(.36,.04,.4),bev=.02,m=md)
    for s in(-1,1):p.cyl((s*.45,-.42,.76),(s*.45,-.42,.98),.08,m=m,seg=12,bev=.02);p.sph((s*.45,-.42,1.0),.12,(1,1,.55),m=m,seg=12)
    for i,(x,h) in enumerate(((-.72,.62),(-.46,.62),(-.2,.62))):shell(p,x,.52,.12,h,.11,m,ml)
    for i,(x,h) in enumerate(((-.6,.5),(-.34,.5))):shell(p,x,.76,.12,h,.1,m,ml)
    crate(p,(.58,.42,.27),.3,m,.1);crate(p,(.6,.76,.25),.26,m,-.2);crate(p,(.58,.5,.55),.26,m,.4);crate(p,(.26,.62,.24),.24,m,.6)
    # the big one, on its cradle, on the roof: the building's sign
    z=1.08;p.cyl((-.5,-.42,z),(.32,-.42,z),.21,m=m,seg=20,bev=.03);p.sph((.32,-.42,z),.21,(1.6,1,1),m=ml,seg=18);p.cyl((-.5,-.42,z),(-.78,-.42,z),.21,.1,m=m,seg=16)
    for a in range(4):t=a*math.pi/2+.785;p.box((-.8,-.42+math.cos(t)*.17,z+math.sin(t)*.17),(.24,.24,.03),rot=(t,0,0),bev=.008,m=m)
    p.cyl((-.2,-.42,z),(-.12,-.42,z),.222,m=ml,seg=20)
    for x in(-.35,.15):p.box((x,-.42,.86),(.1,.44,.18),bev=.03,m=md)
    sandbags(p,[(.9,.9,.12),(.9,-.1,.12)],m,2,r=.095);sandbags(p,[(-.9,.92,.12),(-.9,.1,.12)],m,2,r=.095);return mir(p.join(name))
def bunker(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m)
    def octo(r0,r1,z0,z1,bev):
        vs=[];
        for r,z in((r0,z0),(r1,z1)):vs+=[(math.cos(k*math.pi/4+math.pi/8)*r,math.sin(k*math.pi/4+math.pi/8)*r,z) for k in range(8)]
        fs=[tuple(reversed(range(8))),tuple(range(8,16))]+[(k,(k+1)%8,(k+1)%8+8,k+8) for k in range(8)]
        me=bpy.data.meshes.new('o');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('o',me);bpy.context.collection.objects.link(o);p._bev(o,bev,3);me.materials.append(m);p.o.append(o)
    octo(.98,.86,.12,.52,.06);octo(.82,.82,.5,.68,.01);octo(1.0,.72,.66,.94,.07);p.sph((0,0,.88),.6,(1,1,.42),m=m,seg=26)
    for k in range(8):
        a=k*math.pi/4;c,s=math.cos(a),math.sin(a);p.box((c*.775,s*.775,.59),(.06,.5,.11),rot=(0,0,a),bev=.01,m=mat('slit','#15181c',.6))
        p.box((c*.86,s*.86,.32),(.08,.12,.34),rot=(0,-.25,a),bev=.02,m=m)
        if k in(0,2,1,7,3):p.cyl((c*.72,s*.72,.585),(c*1.12,s*1.12,.59),.028,m=m,seg=8);p.cyl((c*1.08,s*1.08,.59),(c*1.14,s*1.14,.59),.04,m=m,seg=8)
    p.cyl((-.05,0,1.1),(-.05,0,1.19),.2,m=m,seg=18,bev=.03)
    bpy.ops.mesh.primitive_torus_add(location=(-.05,0,1.22),major_radius=.09,minor_radius=.018,major_segments=14,minor_segments=6);p._add(bpy.context.object,m)
    p.cyl((.3,-.2,1.0),(.3,-.2,1.34),.04,m=m,seg=10);p.box((.33,-.2,1.36),(.16,.09,.09),bev=.02,m=m);p.box((-.36,.28,1.05),(.16,.16,.12),bev=.02,m=m)
    ring(p,0,0,.12,.98,m,.05,1.5,2,.1);sandbags(p,[(-.15,.93,.12),(-.85,.93,.12)],m,2,r=.095);sandbags(p,[(.93,-.2,.12),(.93,-.85,.12)],m,2,r=.095);return mir(p.join(name))
def outpost(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m)
    # ridge tent: sagging cloth over a pole, door flaps folded back
    L=.62;n=10;k=12;vs=[];cx,cy=-.22,-.22
    for i in range(n+1):
        u=i/n
        for j in range(k+1):
            t=j/k*2-1;sag=.05*math.sin(u*math.pi)*(1-abs(t))+.05*math.sin(abs(t)*math.pi);vs.append((cx-L+2*L*u,cy+t*.62,.12+.86*(1-abs(t))-sag))
    fs=[(i*(k+1)+j,(i+1)*(k+1)+j,(i+1)*(k+1)+j+1,i*(k+1)+j+1) for i in range(n) for j in range(k)]
    me=bpy.data.meshes.new('t');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.035;sd.offset=0;me.materials.append(m);p.o.append(o)
    p.prism([(cy-.55,.13),(cy+.55,.13),(cy,.9)],cx-L+.04,cx-L+.07,bev=.005,m=m,axis='x')
    p.prism([(cy-.5,.13),(cy+.5,.13),(cy,.86)],cx+L-.12,cx+L-.1,bev=.004,m=md,axis='x')
    for s in(-1,1):p.prism([(cy+s*.6,.13),(cy+s*.22,.13),(cy+s*.08,.84),(cy+s*.06,.9)],cx+L-.03,cx+L+.01,bev=.006,m=m,axis='x')
    p.limb((cx-L-.05,cy,1.0),(cx+L+.08,cy,1.0),.03,m=m)
    for s in(-1,1):
        for x in(cx-L+.1,cx+L-.1):p.cyl((x,cy+s*.5,.34),(x,cy+s*.8,.13),.01,m=md,seg=5);p.cyl((x,cy+s*.8,.1),(x,cy+s*.81,.2),.02,m=m,seg=6)
    ring(p,0,0,.12,.9,m,.35,1.25,2,.105);ring(p,0,0,.12,.9,m,1.9,2.75,2,.105);ring(p,0,0,.12,.9,m,-1.3,-.35,2,.105);ring(p,0,0,.12,.9,m,3.6,4.6,2,.105)
    for i in range(7):a=i*.9;p.sph((.3+math.cos(a)*.14,.52+math.sin(a)*.14,.15),.05,(1,1,.8),m=m,seg=8)       # camp fire
    for i in range(3):a=i*2.1;p.limb((.3+math.cos(a)*.1,.52+math.sin(a)*.1,.14),(.3,.52,.26),.025,m=md)
    p.sph((.3,.52,.22),.05,(1,1,1.7),m=mat('glow','#ff9a35',.4),seg=8)
    drum(p,.66,.1,.12,m,.12,.36);crate(p,(-.2,.66,.24),.24,m,.2);crate(p,(-.46,.62,.23),.22,m,-.3)
    p.box((.62,-.3,.3),(.3,.2,.2),bev=.03,m=m);p.cyl((.7,-.34,.38),(.7,-.34,1.5),.016,.008,m=m,seg=6);flag(p,-.86,-.86,.12,1.75,m,ml);return mir(p.join(name))
def turbine(name,m,md,ml,mw):
    p=Part();base(p,.96,.96,m);p.cyl((0,0,.12),(0,0,.26),.3,.26,m=md,seg=20,bev=.03);p.cyl((0,0,.24),(0,0,2.5),.13,.075,m=mw,seg=18)
    p.cyl((0,0,.4),(0,0,.5),.135,m=ml,seg=18);p.cyl((0,0,2.46),(0,0,2.56),.1,m=mw,seg=14)
    p.limb((-.28,0,2.62),(.12,0,2.62),.115,.125,m=mw);p.box((-.42,0,2.7),(.2,.02,.2),bev=.01,m=m);p.sph((-.2,0,2.77),.03,m=mat('lamp','#ff4a30',.3),seg=8)
    p.box((.26,.26,.24),(.2,.2,.24),bev=.03,m=m);p.box((.37,.26,.26),(.02,.12,.1),bev=.005,m=win());body=mir(p.join(name))
    p=Part();p.sph((.03,0,0),.09,(1.5,1,1),m=ml,seg=12)       # rotor turns about X; the game mounts it on the nose
    for k in range(3):
        a=k*2*math.pi/3;c,s=math.cos(a),math.sin(a);vs=[]
        for t,w,h in((.05,.05,.03),(.22,.085,.022),(.6,.06,.014),(.98,.03,.008)):
            for u,v in((-w*.35,-h),(w*.65,-h*.2),(w*.65,h*.2),(-w*.35,h)):tw=.45*(1-t);y=u*math.cos(tw)-v*math.sin(tw);x=u*math.sin(tw)+v*math.cos(tw);vs.append((x,y*c-t*s,y*s+t*c))
        fs=[(0,1,2,3),(15,14,13,12)]+[(i*4+j,(i+1)*4+j,(i+1)*4+(j+1)%4,i*4+(j+1)%4) for i in range(3) for j in range(4)]
        me=bpy.data.meshes.new('b');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('b',me);bpy.context.collection.objects.link(o);me.materials.append(mw);p.o.append(o)
    return body,p.join(name+'_rotor')
def foundry(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);glow=mat('glow','#ff9a35',.4);p.box((-.1,-.22,.5),(1.5,1.2,.78),bev=.05,m=m)
    # saw-tooth roof: three north lights, glass on the steep side
    for i in range(3):
        x=-.6+i*.5;p.prism([(x-.25,.86),(x+.25,.86),(x+.25,.9),(x-.2,1.2),(x-.25,1.2)],-.84,.4,bev=.015,m=m)
        p.box((x-.262,-.22,1.03),(.02,1.0,.2),bev=.005,m=win())
    for i in range(6):p.box((-.8+i*.28,.39,.48),(.07,.05,.72),bev=.015,m=m)
    # stack
    p.cyl((-.62,-.62,.8),(-.62,-.62,2.15),.19,.14,m=m,seg=18);[p.cyl((-.62,-.62,z),(-.62,-.62,z+.06),.19-.03*(z-.8)/1.0+.02,m=md,seg=18) for z in(1.3,1.65,2.0)];p.cyl((-.62,-.62,2.12),(-.62,-.62,2.22),.185,.185,m=m,seg=18,bev=.02);p.cyl((-.62,-.62,2.2),(-.62,-.62,2.225),.13,m=md,seg=14)
    # furnace mouth and a tipping crucible pouring into moulds
    p.box((.68,-.2,.42),(.1,.62,.6),bev=.03,m=m);p.box((.735,-.2,.4),(.03,.42,.42),bev=.01,m=glow)
    p.box((.2,.42,.36),(.4,.06,.46),bev=.02,m=md)
    for s in(-1,1):p.box((.4+s*.22,.68,.34),(.06,.08,.46),bev=.015,m=m)
    p.cyl((.4,.66,.34),(.4,.74,.6),.13,.17,m=md,seg=16,bev=.02);p.cyl((.4,.728,.575),(.4,.742,.605),.14,m=glow,seg=14);p.cyl((.4,.86,.5),(.4,.88,.18),.022,m=glow,seg=8)
    for i in range(3):p.box((.0-i*.24,.8,.17),(.19,.12,.09),bev=.02,m=ml)
    for i in range(2):p.box((-.12-i*.24,.8,.25),(.19,.12,.09),bev=.02,m=ml)
    for x,y,r in((.78,-.72,.18),(.62,-.85,.13),(.86,-.55,.11)):p.sph((x,y,.14),r,(1,1,.7),m=md,seg=10)
    drum(p,-.8,.76,.12,m,.11,.32);return mir(p.join(name))
def cmdpost(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.box((-.2,-.2,.44),(1.25,1.25,.64),bev=.06,m=m);p.box((-.2,-.2,.78),(1.36,1.36,.08),bev=.03,m=m)
    p.box((.44,-.2,.38),(.05,.34,.5),bev=.02,m=md)
    for y in(-.58,.2):p.box((.435,y,.52),(.04,.24,.16),bev=.015,m=win())
    p.box((-.2,.435,.52),(.6,.04,.16),bev=.015,m=win())
    # roof lookout under a stretched canopy
    for x,y in((-.72,-.72),(.32,-.72),(-.72,.32),(.32,.32)):p.limb((x,y,.8),(x,y,1.42 if x+y<0 else 1.32),.028,m=m)
    n=8;vs=[]
    for i in range(n+1):
        for j in range(n+1):u,v=i/n,j/n;vs.append((-.84+1.28*u,-.84+1.28*v,1.44-.09*(u+v)/2-.1*math.sin(u*math.pi)*math.sin(v*math.pi)+.05*(abs(u-.5)*2)**3*(abs(v-.5)*2)**3))
    me=bpy.data.meshes.new('c');me.from_pydata(vs,[],[(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1) for i in range(n) for j in range(n)]);o=bpy.data.objects.new('c',me);bpy.context.collection.objects.link(o);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.035;me.materials.append(m);p.o.append(o)
    p.star((-.2,-.2,1.33),.22,h=.05,m=ml)
    sandbags(p,[(-.85,.42,.82),(.42,.42,.82),(.42,-.85,.82)],m,1,r=.085)
    # map table with the campaign on it, two officers' chairs
    p.box((.62,.62,.36),(.5,.42,.05),rot=(0,0,-.5),bev=.015,m=m);p.box((.62,.62,.392),(.42,.34,.015),rot=(0,0,-.5),bev=.003,m=mat('paper','#efe6cb',.8));p.box((.6,.64,.403),(.2,.03,.006),rot=(0,0,.3),bev=0,m=mat('red','#cf2f25',.4))
    for x,y in((.45,.6),(.62,.8),(.8,.64),(.62,.44)):p.cyl((x,y,.12),(x,y,.35),.02,m=m,seg=6)
    sandbags(p,[(.92,-.1,.12),(.92,-.9,.12),(.2,-.9,.12)],m,2,r=.1);sandbags(p,[(-.1,.92,.12),(-.9,.92,.12)],m,2,r=.1)
    p.cyl((-.86,-.86,.12),(-.86,-.86,2.3),.026,.014,m=m,seg=8);p.sph((-.86,-.86,2.32),.05,m=ml,seg=10);flag(p,.86,-.3,.12,1.5,m,ml);return mir(p.join(name))
