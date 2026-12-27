"""Every building in the B table as a playset piece (v116).
Real tile units, z up, footprint centred on the origin; doors face +X and +Y,
which are the two faces the camera sees. Materials 'team', 'teamd', 'teaml' and
'flag' are recoloured per army by the game, 'win' lights up after dark, 'flag'
sways in the wind and 'lamp' / 'glow' always shine. Everything loose is the
colour it was on the flat originals: tan bags, brown crates, grey and black
drums, black stacks, light-blue glass. Hard edges and thin parts throughout: the
first set had pillowy ones and the owner called it bubbly."""
from kit import *
from units import dish
R=random.Random(4)
_BAG={}
def bag(p,x,y,z,r,yaw,m=None):
    """one stuffed sack: a squashed pillow with pinched ends, about 90 triangles"""
    m=BG();k=10;rows=5;vs=[(-1,0,0)]
    for i in range(1,rows):
        t=i/rows*math.pi;cx=-math.copysign(abs(math.cos(t))**.55,math.cos(t));q=math.sin(t)**.5
        for j in range(k):
            a=j*2*math.pi/k;c,s=math.cos(a),math.sin(a);vs.append((cx,math.copysign(abs(c)**.75,c)*q,math.copysign(abs(s)**.75,s)*q))
    vs.append((1,0,0));n=len(vs);fs=[(0,1+(j+1)%k,1+j) for j in range(k)]
    for i in range(rows-2):fs+=[(1+i*k+j,1+i*k+(j+1)%k,1+(i+1)*k+(j+1)%k,1+(i+1)*k+j) for j in range(k)]
    fs+=[(n-1,1+(rows-2)*k+j,1+(rows-2)*k+(j+1)%k) for j in range(k)]
    me=bpy.data.meshes.new('bag');me.from_pydata([(a*r*1.42,b*r*.86,c*r*.6) for a,b,c in vs],[],fs);me.update()
    o=bpy.data.objects.new('bag',me);bpy.context.collection.objects.link(o);o.location=(x,y,z);o.rotation_euler=(R.uniform(-.05,.05),R.uniform(-.05,.05),yaw);me.materials.append(m);p.o.append(o)
def sandbags(p,pts,m,rows=2,r=.13,L=None):
    r*=.84;L=r*2.75
    for a,b in zip(pts,pts[1:]):
        a=V(a);b=V(b);d=b-a;n=max(1,int(round(d.length/L)));yaw=math.atan2(d.y,d.x)
        for k in range(rows):
            for i in range(n-(k%2)):
                q=a+d*((i+.5+(k%2)*.5)/n);bag(p,q.x+R.uniform(-.01,.01),q.y+R.uniform(-.01,.01),a.z+r*.56+k*r*1.1,r,yaw+R.uniform(-.07,.07),m)
def ring(p,x,y,z,rad,m,a0=0,a1=6.283,rows=2,r=.13):
    r*=.84;n=max(2,int(abs(a1-a0)*rad/(r*2.75)))
    for k in range(rows):
        for i in range(n-(k%2)):t=a0+(a1-a0)*((i+.5+(k%2)*.5)/n);bag(p,x+math.cos(t)*rad,y+math.sin(t)*rad,z+r*.56+k*r*1.1,r,t+math.pi/2+R.uniform(-.07,.07),m)
def flag(p,x,y,z,h,m,mf):
    """pole plus one sheet of cloth; the game waves the cloth"""
    p.cyl((x,y,z),(x,y,z+h),.022,.018,m=DK(),seg=8);p.sph((x,y,z+h),.038,m=GD(),seg=8)
    mf=MATS.get('flag') or mat('flag','#e9c545',.7);n=10;vs=[]
    for i in range(n+1):t=i/n;vs+=[(x+t*.95,y,z+h-.08-t*.06),(x+t*.95,y,z+h-.35-t*.04),(x+t*.95,y,z+h-.62-t*.02)]
    fs=[f for i in range(n) for f in((3*i,3*i+1,3*i+4,3*i+3),(3*i+1,3*i+2,3*i+5,3*i+4))]
    me=bpy.data.meshes.new('f');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('f',me);bpy.context.collection.objects.link(o);me.materials.append(mf);p.o.append(o)
def mir(o):
    """flip left and right: these were laid out with the camera on the +Y side"""
    for v in o.data.vertices:v.co.y*=-1
    o.data.flip_normals();return o
def win():return MATS.get('win') or mat('win','#8fd0ea',.15)
def bulb():return mat('bulb','#ffe9a8',.3)
def slit():return mat('slit','#15181c',.6)
def lamp(p,x,y,z,h,m,r=.05):p.cyl((x,y,z),(x,y,z+h),.018,m=K(),seg=8);p.box((x,y,z+h+.02),(.08,.08,.04),bev=.01,m=K());p.sph((x,y,z+h-.02),r,m=bulb(),seg=10)
def crate(p,c,s,m=None,rot=0):
    """a slatted packing case"""
    c=V(c);w=WD();p.box(c,(s*.94,s*.94,s*.94),rot=(0,0,rot),bev=.01,m=w);T=lambda x,y,z:c+Matrix.Rotation(rot,3,'Z')@V((x*s,y*s,z*s))
    for z in(-1,1):p.box(c+V((0,0,z*s*.43)),(s*1.02,s*1.02,s*.12),rot=(0,0,rot),bev=.01,m=w)
    for x in(-1,1):
        for y in(-1,1):p.box(T(x*.45,y*.45,0),(s*.12,s*.12,s*.8),rot=(0,0,rot),bev=.005,m=w)
def drum(p,x,y,z,m=None,r=.16,h=.44):
    """an oil drum: grey, or black for every other one"""
    m=m if m and m.name in('blk','steel','white') else GY() if int(abs(x*7+y*13)*3)%2 else DK();r*=.86;h*=.9
    p.cyl((x,y,z),(x,y,z+h),r,m=m,seg=18)
    for k in(.02,.34,.66,.98):p.cyl((x,y,z+h*k-.012),(x,y,z+h*k+.012),r*1.06,m=m,seg=18)
    p.cyl((x+r*.45,y,z+h),(x+r*.45,y,z+h+.02),r*.16,m=K(),seg=8)
def base(p,w,d,m,h=.12):p.box((0,0,h/2),(w,d,h),bev=.05,m=m);p.box((0,0,h+.004),(w-.16,d-.16,.012),bev=.01,m=m)
def seams(p,x0,x1,n,y,z,h,m,axis='x'):
    """board joints down a wall"""
    for i in range(n):t=x0+(x1-x0)*(i+.5)/n;p.box((t,y,z) if axis=='x' else (y,t,z),(.014,.012,h) if axis=='x' else (.012,.014,h),bev=0,m=m)
def hq(name,m,md,ml):
    p=Part();base(p,2.85,2.85,m)
    # battered bunker walls
    p.o.append(frust(2.3,2.3,2.0,2.0,.12,1.05,m,.09))
    for k in range(4):
        a=k*math.pi/2;c,s=math.cos(a),math.sin(a);T=lambda x,y,z:(x*c-y*s,x*s+y*c,z)
        for t in(-.95,-.32,.32,.95):p.box(T(1.09,t,.6),(.16,.14,.98),rot=(0,-.14,a),bev=.03,m=m)
        if k!=0:p.box(T(1.09,0,.78),(.1,.5,.18),rot=(0,-.14,a),bev=.01,m=win());p.box(T(1.115,0,.89),(.14,.58,.04),rot=(0,-.14,a),bev=.01,m=md)
    p.box((0,0,1.1),(2.2,2.2,.14),bev=.05,m=m)
    # doorway facing +x with awning + steps
    p.box((1.12,0,.5),(.3,.72,.84),bev=.05,m=m);p.box((1.26,0,.47),(.06,.5,.68),bev=.02,m=DK());p.box((1.295,.1,.62),(.02,.16,.14),bev=0,m=win());p.box((1.36,0,.96),(.5,.9,.07),rot=(0,.18,0),bev=.03,m=m)
    sandbags(p,[(1.36,-.5,.12),(1.36,-1.28,.12),(.4,-1.28,.12)],m,3);sandbags(p,[(1.36,.5,.12),(1.36,1.28,.12)],m,2)
    # roof: parapet bags, dome cupola, radar, vents, aerial, hatch
    sandbags(p,[(-1,-1,1.17),(1,-1,1.17),(1,1,1.17),(-1,1,1.17),(-1,-1,1.17)],m,1,r=.13,L=.34)
    p.cyl((-.15,.1,1.14),(-.15,.1,1.42),.66,m=m,bev=.05);p.sph((-.15,.1,1.4),.6,(1,1,.72),m=m,seg=28)
    for i in range(8):
        a=i*math.pi/4+.2;p.box((-.15+math.cos(a)*.65,.1+math.sin(a)*.65,1.3),(.05,.26,.09),rot=(0,0,a),bev=.01,m=win())
    p.star((-.15,.1,1.835),.26,h=.05,m=ml)
    p.cyl((.62,-.6,1.14),(.62,-.6,1.62),.035,m=K());p.box((.62,-.6,1.2),(.2,.2,.1),bev=.02,m=DK());dish(p,(.62,-.6,1.68),.27,WH(),.95,-.7,arm=K())
    p.box((.6,.62,1.24),(.42,.36,.18),bev=.03,m=DK());p.box((-.8,-.72,1.25),(.3,.3,.22),bev=.03,m=DK())
    for x,y in((1.32,1.32),(1.32,-1.32),(-1.32,-1.32)):p.sph((x,y,.13),.055,m=GY(),seg=10)
    p.cyl((-.82,.8,1.1),(-.82,.8,2.7),.02,.01,m=K(),seg=8)
    flag(p,.95,.92,1.1,1.35,m,ml)
    crate(p,(-.2,-1.24,.31),.34,m,.2);crate(p,(-.62,-1.2,.31),.34,m,-.15);crate(p,(-.4,-1.22,.66),.3,m,.5);drum(p,-1.24,-1.18,.12,md);drum(p,-1.2,.9,.12,md)
    return p.join(name)
def frust(w0,d0,w1,d1,z0,z1,m,bev):
    vs=[(sx*w/2,sy*d/2,z) for (w,d,z) in((w0,d0,z0),(w1,d1,z1)) for sx,sy in((-1,-1),(1,-1),(1,1),(-1,1))]
    fs=[(3,2,1,0),(4,5,6,7)]+[(i,(i+1)%4,(i+1)%4+4,i+4) for i in range(4)]
    me=bpy.data.meshes.new('fr');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('fr',me);bpy.context.collection.objects.link(o)
    b=o.modifiers.new('b','BEVEL');b.width=bev*BEV;b.segments=1;me.materials.append(m);return o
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
    p=Part();base(p,1.92,1.92,m);L,r,z=1.62,.7,.12;n=30
    a=[(math.cos(t*math.pi/n)*r,z+math.sin(t*math.pi/n)*r*.95) for t in range(n+1)]
    p.prism(a,-L/2,L/2,bev=0,m=m,axis='x');b=[(y*.93,z+(q-z)*.93) for y,q in a]
    for s in(-1,1):p.prism(b,s*L/2,s*(L/2+.012),bev=0,m=md,axis='x')                                  # the end walls, a shade darker under the roof's lip
    p.box((.83,0,.4),(.05,.34,.56),bev=.01,m=slit());p.box((.85,.02,.39),(.03,.27,.5),bev=.005,m=WD());p.box((.9,0,.71),(.2,.46,.03),rot=(0,.15,0),bev=.01,m=md)
    for s in(-1,1):p.box((.825,s*.38,.46),(.03,.2,.17),bev=0,m=win())
    for x in(-.5,0,.5):
        for s in(-1,1):p.box((x,s*.6,.45),(.32,.2,.26),bev=.02,m=m);p.box((x,s*.702,.45),(.24,.012,.17),bev=0,m=win());p.box((x,s*.71,.45),(.02,.012,.17),bev=0,m=md)
    p.cyl((-.45,.25,.7),(-.45,.25,1.12),.05,m=K(),seg=14);p.cyl((-.45,.25,1.1),(-.45,.25,1.17),.085,.03,m=K(),seg=14);p.cyl((-.45,.25,.76),(-.45,.25,.8),.085,m=DK(),seg=14)
    for x in(-.1,.3):p.box((x,0,.8),(.2,.16,.08),bev=.02,m=md)
    sandbags(p,[(.88,.3,.12),(.88,.9,.12),(.1,.9,.12)],m,2,r=.1);sandbags(p,[(.88,-.32,.12),(.88,-.8,.12)],m,2,r=.1);crate(p,(-.3,.84,.23),.22,m,.2);crate(p,(-.56,.82,.22),.2,m,-.2);crate(p,(-.42,.83,.44),.18,m,.5);drum(p,-.82,.82,.12,GY(),.13,.36);flag(p,-.86,-.82,.12,1.5,m,ml)
    return p.join(name)
def garage(name,m,md,ml):
    p=Part();base(p,2.85,2.6,m)
    p.box((-.1,0,.62),(2.3,2.05,1.0),bev=.06,m=m)
    p.prism([(-1.18,1.08),(1.18,1.08),(1.18,1.2),(0,1.78),(-1.18,1.2)],-1.3,1.12,bev=.05,m=m,axis='x')
    # gable roof ribs, ridge vents
    for i in range(9):
        x=-1.2+i*.27
        for s in(-1,1):p.box((x,s*.6,1.53),(.035,1.32,.03),rot=(-s*.456,0,0),bev=.015,m=m)
    for x in(-.7,.1):p.box((x,0,1.84),(.36,.26,.18),bev=.05,m=m)
    # wall ribs
    for i in range(8):
        for s in(-1,1):p.box((-1.1+i*.285,s*1.035,.6),(.045,.04,.94),bev=.015,m=m)
    # roll door on +x, half open with dark inside
    p.box((1.07,0,.58),(.08,1.42,.92),bev=.03,m=slit())
    for i in range(5):p.box((1.12,0,1.0-i*.095),(.07,1.36,.08),bev=.025,m=m)
    for s in(-1,1):p.box((1.12,s*.76,.6),(.14,.12,1.0),bev=.03,m=m)
    p.box((1.12,0,1.09),(.18,1.66,.12),bev=.03,m=m);p.box((1.3,0,.14),(.4,1.3,.05),bev=.02,m=md)
    for i in range(8):p.box((1.215,-.7+i*.2,1.09),(.012,.2,.085),bev=0,m=GD() if i%2 else K())
    p.sph((1.2,0,1.24),.05,m=bulb(),seg=10);p.box((1.17,0,1.27),(.1,.1,.04),bev=.01,m=K())
    p.cyl((-.8,.62,1.3),(-.8,.62,2.0),.08,m=K());p.cyl((-.8,.62,1.96),(-.8,.62,2.04),.1,m=K());p.cyl((-.8,.62,1.42),(-.8,.62,1.48),.13,m=DK())
    for z in range(3):
        bpy.ops.mesh.primitive_torus_add(location=(-.25,1.2,.18+z*.11),major_radius=.15,minor_radius=.055,major_segments=18,minor_segments=8);o=bpy.context.object;p._add(o,K())
    bpy.ops.mesh.primitive_torus_add(location=(.16,1.2,.29),rotation=(1.2,0,.2),major_radius=.15,minor_radius=.055,major_segments=18,minor_segments=8);p._add(bpy.context.object,K())
    drum(p,-.7,1.18,.12,K());drum(p,-.98,1.14,.12,GY());drum(p,-1.24,1.17,.12,K());drum(p,.72,1.17,.12,GY())
    for x in(-.75,.15):p.box((x,1.055,.78),(.46,.03,.2),bev=0,m=win());p.box((x,1.075,.78),(.03,.03,.2),bev=0,m=md);crate(p,(1.2,1.08,.27),.3,m,.1)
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
    p.box((.3,0,H+.46),(.26,.07,.08),bev=.02,m=m);p.cyl((.4,0,H+.47),(.86,0,H+.47),.032,m=K(),seg=12);p.cyl((.8,0,H+.47),(.89,0,H+.47),.046,m=K(),seg=12);p.cyl((.42,0,H+.47),(.6,0,H+.47),.045,m=K(),seg=12)
    return body,p.join(name+'_gun')
def generator(name,m,md,ml):
    p=Part();base(p,1.9,1.9,m);k_=K()
    p.box((-.1,-.05,.55),(1.25,.85,.75),bev=.05,m=m);p.box((-.1,-.05,.2),(1.32,.92,.14),bev=.02,m=k_)
    p.box((-.32,-.478,.6),(.7,.02,.46),bev=0,m=slit())
    for i in range(9):p.box((-.62+i*.075,-.49,.6),(.025,.03,.46),bev=0,m=k_)                                   # black radiator
    p.box((.3,-.482,.56),(.3,.02,.38),bev=0,m=mat('hot','#ffd23f',.4))
    for i in range(4):p.box((.3,-.495,.43+i*.09),(.32,.02,.022),bev=0,m=k_)                                      # the lit cell behind its grille
    p.box((.535,-.05,.62),(.02,.5,.3),bev=0,m=slit());[p.box((.545,-.05,.52+i*.07),(.02,.48,.018),bev=0,m=GY()) for i in range(4)]
    for x in(-.42,.2):p.cyl((x,-.05,.9),(x,-.05,1.05),.25,m=m,seg=24);p.cyl((x,-.05,1.05),(x,-.05,1.065),.21,m=slit(),seg=24);[p.box((x,-.05,1.07),(.42,.05,.015),rot=(0,0,a*math.pi/4),bev=0,m=k_) for a in range(4)];p.cyl((x,-.05,1.05),(x,-.05,1.1),.05,m=GY(),seg=12)
    p.cyl((.75,.1,.12),(.75,.1,1.3),.1,m=k_,seg=18);p.cyl((.75,.1,1.28),(.75,.1,1.36),.13,m=k_,seg=18);p.cyl((.75,.1,.55),(.75,.1,.6),.13,m=GY(),seg=18);p.limb((.3,.1,.98),(.72,.1,.98),.05,m=k_)
    for i in range(6):p.box((-.62+i*.2,-.49,.31),(.2,.012,.06),bev=0,m=GD() if i%2 else k_)
    # transformers with white insulators, one cable down to the pad
    for x in(-.5,0):
        p.box((x,.68,.4),(.36,.34,.54),bev=.03,m=DK());[p.box((x-.13+i*.065,.68,.4),(.02,.4,.44),bev=0,m=GY()) for i in range(5)]
        for s in(-1,1):p.cyl((x+s*.09,.68,.67),(x+s*.09,.68,.86),.03,m=WH(),seg=10);[p.cyl((x+s*.09,.68,.71+i*.05),(x+s*.09,.68,.725+i*.05),.05,m=WH(),seg=12) for i in range(3)]
    q=[(-.72,-.3,.5),(-.8,-.52,.24),(-.74,-.74,.15),(-.4,-.82,.14),(-.05,-.8,.14)]
    for u,w in zip(q,q[1:]):p.limb(u,w,.026,m=k_)
    p.box((.68,-.7,.28),(.3,.26,.32),bev=.02,m=DK());p.box((.68,-.835,.3),(.14,.01,.12),bev=0,m=GD())
    return p.join(name)
def supply(name,m,md,ml):
    p=Part();base(p,1.9,1.9,m);H=1.02
    for (x,y,z,s,r) in[(-.5,.3,0,.42,.05),(-.05,.34,0,.42,-.06),(-.3,.3,.42,.36,.2),(-.55,-.2,0,.4,0),(.42,-.42,0,.36,.12),(.4,-.4,.36,.3,-.2),(.74,-.72,0,.2,.3)]:crate(p,(x,y,.12+s/2+z),s,m,r)
    for i,(x,y) in enumerate(((-.12,-.62),(-.38,-.66),(-.24,-.42),(.62,.12),(.62,.4))):drum(p,x,y,.12,GY() if i%2 else DK(),.15,.42)
    for x in(-.82,.82):
        for y in(-.82,.82):p.cyl((x,y,.12),(x,y,H),.03,m=DK(),seg=10);p.box((x,y,.14),(.12,.12,.04),bev=.01,m=DK())
    # the canopy: a shallow tent of cloth, seams across it, its edges hanging
    # four long panels of it, as drawn: each sags a little between the three seams
    n=16;vs=[];g=lambda u,v:H+.2*(1-max(abs(u),abs(v))**1.6)-.03*(1-abs(math.cos(v*math.pi*2)))
    for i in range(n+1):
        for k in range(n+1):u,v=i/n*2-1,k/n*2-1;vs.append((u*.93,v*.93,g(u,v)))
    fs=[(i*(n+1)+k,(i+1)*(n+1)+k,(i+1)*(n+1)+k+1,i*(n+1)+k+1) for i in range(n) for k in range(n)]
    me=bpy.data.meshes.new('tarp');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('tarp',me);bpy.context.collection.objects.link(o);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.025;me.materials.append(m);p.o.append(o)
    for v in(-.5,0,.5):
        for i in range(n):a,b=[V((u*.93,v*.93,g(u,v)+.004)) for u in(i/n*2-1,(i+1)/n*2-1)];d=b-a;p.box((a+b)/2,(d.length+.004,.015,.012),rot=(0,-math.asin(d.z/d.length),0),bev=0,m=md)
    for s in(-1,1):p.box((0,s*.935,H-.05),(1.87,.018,.13),bev=0,m=md);p.box((s*.935,0,H-.05),(.018,1.87,.13),bev=0,m=md)
    return p.join(name)
def hedgehog(name,m,heavy=False,md=None):
    p=Part();c=V((0,0,.36 if heavy else .33))
    for d in((1,0.15,.72),(-.55,.8,.72),(-.45,-.9,.72)):
        q=V(d).normalized()*(.56 if heavy else .5);a=c-q;b=c+q;yaw=math.atan2(q.y,q.x);pit=-math.asin(q.z/q.length)
        if heavy:                                             # square solid bars with capped ends
            p.box(c,(1.12,.15,.15),rot=(0,pit,yaw),bev=.03,m=m)
            for t in(-1,1):p.box(c+q*t*.93,(.1,.18,.18),rot=(0,pit,yaw),bev=.02,m=DK())
            continue
        for off in(-.045,.045):p.box(c+Euler((0,pit,yaw)).to_matrix()@V((0,0,off)),(1.0,.12,.03),rot=(0,pit,yaw),bev=.01,m=m)
        p.box(c,(1.0,.03,.09),rot=(0,pit,yaw),bev=.005,m=m)
    if heavy:
        Q=random.Random(5);dark=DK()
        for i in range(26):a=i*2.4;t=.06+.3*Q.random();h=.1+.16*(1-t/.36)*Q.random();p.box((math.cos(a)*t,math.sin(a)*t,h/2),(.16,.13,h+.04),rot=(Q.random()*.5,Q.random()*.5,a),bev=.03,m=dark,n=1)      # broken concrete packed round the feet
        ring(p,0,0,0,.45,m,rows=2,r=.1)
    else:p.sph(c,.1,m=m,seg=12)
    return p.join(name,scale=1)
# ---------------------------------------------------------------- the v116 set
def pad(p,w,m,md,mw,ring_,cross):
    """a landing deck: chamfered slab, dark disc, raised ring and mark"""
    c=w*.29;h=w/2;p.prism([(-h,-c),(-c,-h),(c,-h),(h,-c),(h,c),(c,h),(-c,h),(-h,c)],0,.2,bev=.05,m=m,axis='z')
    for a in range(16):t=a*math.pi/8+.2;p.cyl((math.cos(t)*w*.462,math.sin(t)*w*.462,.19),(math.cos(t)*w*.462,math.sin(t)*w*.462,.215),.022,m=GY(),seg=8)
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
    p.box((-1.02,-1.02,.42),(.62,.62,.5),bev=.05,m=m);p.box((-1.02,-1.02,.78),(.56,.56,.26),bev=.03,m=win());p.box((-1.02,-1.02,.95),(.72,.72,.06),bev=.02,m=m);[p.box((-1.02+x*.28,-1.02+y*.28,.78),(.04,.04,.27),bev=0,m=m) for x in(-1,1) for y in(-1,1)]
    p.cyl((-1.2,-1.2,.98),(-1.2,-1.2,1.5),.014,.008,m=K(),seg=8);p.box((-.95,-.95,1.03),(.2,.2,.09),bev=.02,m=DK());p.box((-.7,-1.02,.36),(.04,.24,.36),bev=.01,m=slit())
    for x,y in((1.18,1.18),(1.18,-1.18),(-1.18,1.18)):lamp(p,x,y,.12,.42,m)
    drum(p,-1.24,-.5,.18,K(),.13,.36);drum(p,-1.25,-.24,.18,GY(),.13,.36);drum(p,-1.02,-.42,.18,GY(),.13,.36)
    return mir(p.join(name))
def windsock(name,mw,mr):
    p=Part();rs=[.13,.115,.1,.085,.07]
    for i in range(4):p.cyl((i*.13,0,-i*.012),((i+1)*.13,0,-(i+1)*.012),rs[i],rs[i+1],m=mr if i%2==0 else mw,seg=12)
    return p.join(name)
def fwdpad(name,m,md,ml,mw):
    p=Part();pad(p,1.9,m,md,mw,mat('mint','#5fd08a',.4),True)
    p.box((-.68,-.68,.36),(.46,.46,.42),bev=.05,m=m);p.box((-.68,-.68,.6),(.54,.54,.08),bev=.03,m=m);p.box((-.44,-.66,.36),(.03,.2,.3),bev=.01,m=md);p.box((-.66,-.44,.42),(.22,.03,.14),bev=.01,m=win())
    # repair crane, hook hanging over the deck
    p.cyl((-.82,.62,.15),(-.82,.62,.98),.045,m=GY(),seg=10);p.limb((-.82,.62,.95),(-.28,.32,1.28),.032,m=GY());p.limb((-.82,.62,.6),(-.55,.47,1.1),.02,m=GY());p.cyl((-.28,.32,1.26),(-.28,.32,.95),.01,m=K(),seg=6);p.cyl((-.28,.32,.9),(-.28,.32,.99),.045,.03,m=GD(),seg=10)
    crate(p,(.3,-.84,.31),.22,m,.3);crate(p,(.02,-.86,.3),.2,m,-.2);p.cyl((.82,.55,.2),(.82,.55,.3),.13,m=K(),seg=18);lamp(p,.8,-.8,.15,.35,m);lamp(p,.62,.82,.15,.35,m);return mir(p.join(name))
def lab(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.o.append(frust(1.62,1.62,1.5,1.5,.12,.74,m,.07));p.box((0,0,.76),(1.6,1.6,.1),bev=.04,m=m)
    for k in range(4):
        a=k*math.pi/2;c,s=math.cos(a),math.sin(a);T=lambda x,y,z:(x*c-y*s,x*s+y*c,z)
        for t in(-.72,-.24,.24,.72):p.box(T(.79,t,.43),(.09,.08,.58),rot=(0,-.1,a),bev=.02,m=m)
        for t in(-.48,0,.48):p.box(T(.785,t,.52),(.06,.36,.22),rot=(0,-.1,a),bev=.02,m=win()) if not(k==0 and t==0) else None
    p.box((.82,0,.38),(.1,.36,.5),bev=.02,m=slit());p.box((.9,0,.68),(.28,.5,.05),rot=(0,.15,0),bev=.02,m=m)
    # the dome: smooth glassy plastic under moulded ribs
    dome=mat('dome','#86c4de',.12);p.cyl((0,0,.78),(0,0,.92),.7,m=m,bev=.03,seg=32);p.sph((0,0,.88),.64,(1,1,.92),m=dome,seg=28)
    for k in range(4):
        a=k*math.pi/4;q=[(math.cos(a)*math.cos(t*math.pi/12)*.655,math.sin(a)*math.cos(t*math.pi/12)*.655,.88+math.sin(t*math.pi/12)*.605) for t in range(13)]
        for u,w in zip(q,q[1:]):p.cyl(u,w,.016,m=m,seg=6)
    for x,y,h in((-.8,.85,.62),(-.52,.88,.46)):p.cyl((x*1.0,y,.12),(x,y,.12+h),.105,m=WH(),seg=18);p.sph((x,y,.12+h),.105,(1,1,.5),m=WH(),seg=18);p.cyl((x,y,.12+h*.5),(x,y,.12+h*.56),.11,m=GY(),seg=18)
    p.limb((-.8,.85,.76),(-.8,.72,.76),.018,m=GY());drum(p,.8,.84,.12,GY(),.12,.3);p.box((.6,-.6,.86),(.22,.22,.14),bev=.02,m=DK());p.cyl((-.62,-.62,.8),(-.62,-.62,1.5),.016,.01,m=K(),seg=8);p.sph((-.62,-.62,1.52),.04,m=mat('spark','#66d9ff',.3),seg=10);return mir(p.join(name))
def radar(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.o.append(frust(1.36,1.36,1.24,1.24,.12,.5,m,.03));n=10;vs=[];g=lambda u,v:.5+.27*(1-max(abs(u),abs(v))**1.25)
    for i in range(n+1):
        for k in range(n+1):u,v=i/n*2-1,k/n*2-1;vs.append((u*.7,v*.7,g(u,v)))
    me=bpy.data.meshes.new('r');me.from_pydata(vs,[],[(i*(n+1)+k,(i+1)*(n+1)+k,(i+1)*(n+1)+k+1,i*(n+1)+k+1) for i in range(n) for k in range(n)]);o=bpy.data.objects.new('r',me);bpy.context.collection.objects.link(o);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.03;me.materials.append(m);p.o.append(o)
    for s in(-1,1):p.box((0,s*.705,.47),(1.41,.014,.07),bev=0,m=md);p.box((s*.705,0,.47),(.014,1.41,.07),bev=0,m=md)
    for i in range(4):a=i*math.pi/2;c,s=math.cos(a),math.sin(a);[p.cyl((c*.655-s*t,s*.655+c*t,.13),(c*.625-s*t,s*.625+c*t,.47),.012,m=md,seg=5) for t in(-.45,-.15,.15,.45)]                          # canvas seams
    # +x wall: a strip of glazing and an equipment box; +y wall: the door flap
    p.box((.668,-.1,.33),(.03,.62,.13),rot=(0,-.16,0),bev=0,m=win());[p.box((.677,-.1+t,.33),(.03,.022,.14),rot=(0,-.16,0),bev=0,m=md) for t in(-.2,0,.2)]
    p.box((-.2,.665,.29),(.24,.03,.34),rot=(.16,0,0),bev=0,m=slit());p.box((.25,.668,.33),(.3,.03,.13),rot=(.16,0,0),bev=0,m=win())
    p.box((.82,-.62,.3),(.26,.34,.34),bev=.02,m=DK());p.box((.955,-.62,.34),(.01,.2,.12),bev=0,m=GY());p.limb((.8,-.44,.2),(.7,-.3,.2),.018,m=K())
    # the braced mast and its ropes
    p.cyl((0,0,.7),(0,0,1.16),.03,m=K(),seg=12);p.cyl((0,0,.74),(0,0,.8),.09,m=md,seg=16)
    for x,y in((.86,.86),(-.86,.86),(.86,-.86),(-.86,-.86)):p.cyl((0,0,1.08),(x*.98,y*.98,.14),.007,m=K(),seg=5);p.box((x*.98,y*.98,.15),(.06,.06,.08),bev=.01,m=GY())
    # a cable reel on the pad
    for z in(.13,.26):p.cyl((-.76,.74,z),(-.76,.74,z+.025),.14,m=WD(),seg=20)
    p.cyl((-.76,.74,.13),(-.76,.74,.27),.1,m=K(),seg=18);crate(p,(.42,.84,.22),.18,m,.2);body=mir(p.join(name))
    p=Part();p.cyl((0,0,0),(0,0,.1),.05,m=K(),seg=12);dish(p,(.03,0,.17),.32,WH(),.95,arm=K());p.box((-.05,0,.12),(.12,.12,.12),bev=.02,m=DK());return body,p.join(name+'_dish')
def radiotower(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.box((-.35,-.35,.42),(1.0,1.0,.6),bev=.06,m=m);p.box((-.35,-.35,.75),(1.12,1.12,.09),bev=.03,m=m);p.box((.17,-.3,.36),(.05,.26,.42),bev=.01,m=slit());p.box((-.35,.165,.48),(.5,.04,.2),bev=.02,m=win());p.box((.17,-.65,.5),(.04,.22,.18),bev=.02,m=win())
    cx=cy=.32;H=2.9;c=[(1,1),(1,-1),(-1,-1),(-1,1)];w=lambda z:.24*(1-z/H)+.05
    for x,y in c:p.limb((cx+x*w(0),cy+y*w(0),.1),(cx+x*w(H),cy+y*w(H),H),.026,m=m);p.box((cx+x*w(0),cy+y*w(0),.14),(.12,.12,.08),bev=.02,m=m)
    zs=[.15,.62,1.05,1.45,1.82,2.16,2.48,2.78]
    for z0,z1 in zip(zs,zs[1:]):
        for i in range(4):
            a=c[i];b=c[(i+1)%4];p.cyl((cx+a[0]*w(z0),cy+a[1]*w(z0),z0),(cx+b[0]*w(z1),cy+b[1]*w(z1),z1),.014,m=m,seg=6);p.cyl((cx+a[0]*w(z1),cy+a[1]*w(z1),z1),(cx+b[0]*w(z1),cy+b[1]*w(z1),z1),.014,m=m,seg=6)
    p.cyl((cx,cy,H-.05),(cx,cy,3.25),.016,m=K(),seg=8);p.sph((cx,cy,3.28),.05,m=mat('lamp','#ff4a30',.3),seg=12)
    for z,l in((2.15,.34),(2.48,.27),(2.78,.2)):p.limb((cx-l,cy+l,z),(cx+l,cy-l,z),.011,m=K())
    dish(p,(cx+.13,cy+.13,1.82),.17,WH(),.1,math.pi/4,arm=K())
    for q in((.88,-.88),(-.88,.88),(.88,.88)):p.cyl((cx,cy,2.3),(q[0],q[1],.16),.007,m=md,seg=5);p.box((q[0],q[1],.16),(.12,.12,.08),bev=.02,m=GY())
    p.cyl((-.55,-.55,.78),(-.55,-.55,.98),.12,.12,m=m,bev=.02,seg=12);p.box((-.15,-.6,.86),(.24,.2,.14),bev=.03,m=m);crate(p,(-.72,.62,.24),.24,m,.15);return mir(p.join(name))
def shell(p,x,y,z,h,r,m,mt):
    p.cyl((x,y,z),(x,y,z+h*.62),r,m=m,seg=14,bev=.01);p.sph((x,y,z+h*.62),r,(1,1,h*.38/r),m=mt,seg=14);p.cyl((x,y,z+h*.1),(x,y,z+h*.15),r*1.07,m=mt,seg=14)
def dump(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m)
    # earth-banked magazine at the back, blast wall of bags, shells out front
    p.o.append(frust(1.75,.95,1.35,.6,.12,.78,m,.09)) ;p.o[-1].location=(0,-.42,0)
    p.box((.02,.06,.38),(.5,.12,.5),bev=.03,m=m);p.box((.02,.115,.36),(.36,.04,.4),bev=.01,m=slit())
    for s in(-1,1):p.cyl((s*.45,-.42,.76),(s*.45,-.42,.92),.045,m=K(),seg=12);p.cyl((s*.45,-.42,.9),(s*.45,-.42,.96),.08,.04,m=K(),seg=12)
    # shells to the scale of the men who load them: a rank stood in a tray, a few laid on a cradle
    p.box((-.5,.52,.14),(.62,.3,.05),bev=.01,m=WD())
    for i in range(6):
        for k in range(2):shell(p,-.75+i*.1,.45+k*.13,.16,.2,.034,mat('case','#7a6a3e',.5),RD())
    for x in(-.68,-.36):p.box((x,.8,.15),(.04,.2,.06),bev=.005,m=WD())
    for i,(y,z) in enumerate(((.74,.2),(.81,.2),(.88,.2),(.775,.26),(.845,.26))):p.cyl((-.76,y,z),(-.36,y,z),.032,m=mat('case','#7a6a3e',.5),seg=10);p.cyl((-.36,y,z),(-.27,y,z),.032,.006,m=RD(),seg=10)
    crate(p,(.52,.4,.23),.22,m,.1);crate(p,(.74,.42,.22),.2,m,-.1);crate(p,(.6,.42,.43),.18,m,.4);crate(p,(.3,.62,.21),.18,m,.6);drum(p,.62,.74,.12,GY(),.12,.32);drum(p,.8,.7,.12,K(),.12,.32)
    for i in range(9):p.box((-.8+i*.2,.945,.06),(.2,.035,.07),bev=0,m=GD() if i%2 else K())
    crate(p,(-.1,-.42,.87),.18,m,.3);crate(p,(.12,-.45,.86),.16,m,-.2)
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
        a=k*math.pi/4;c,s=math.cos(a),math.sin(a);p.box((c*.775,s*.775,.59),(.06,.5,.11),rot=(0,0,a),bev=.01,m=slit())
        p.box((c*.86,s*.86,.32),(.08,.12,.34),rot=(0,-.25,a),bev=.02,m=m)
        if k in(0,2,1,7,3):p.cyl((c*.72,s*.72,.585),(c*1.1,s*1.1,.59),.022,m=K(),seg=8);p.cyl((c*1.06,s*1.06,.59),(c*1.12,s*1.12,.59),.032,m=K(),seg=8)
    p.cyl((-.05,0,1.1),(-.05,0,1.19),.2,m=m,seg=18,bev=.03)
    bpy.ops.mesh.primitive_torus_add(location=(-.05,0,1.22),major_radius=.09,minor_radius=.018,major_segments=14,minor_segments=6);p._add(bpy.context.object,m)
    p.cyl((.3,-.2,1.0),(.3,-.2,1.34),.03,m=K(),seg=10);p.box((.33,-.2,1.36),(.14,.08,.08),bev=.01,m=K());p.box((-.36,.28,1.05),(.16,.16,.1),bev=.02,m=DK());p.cyl((-.3,-.3,1.0),(-.3,-.3,1.5),.01,.006,m=K(),seg=6)
    ring(p,0,0,.12,.98,m,.05,1.5,2,.1);sandbags(p,[(-.15,.93,.12),(-.85,.93,.12)],m,2,r=.095);sandbags(p,[(.93,-.2,.12),(.93,-.85,.12)],m,2,r=.095);return mir(p.join(name))
def outpost(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.cyl((0,0,.12),(0,0,.145),.93,.9,m=SL(),seg=40)
    # a small battered block, a doorway, a slit each side, a low dome: nothing else
    p.o.append(frust(1.0,1.0,.88,.88,.13,.62,m,.03));p.o[-1].location=(-.12,-.12,0);cx=cy=-.12
    p.box((cx,cy,.63),(.98,.98,.07),bev=.02,m=m);p.box((cx,cy,.67),(.8,.8,.02),bev=0,m=md)
    for x,y in((1,1),(1,-1),(-1,1),(-1,-1)):p.box((cx+x*.44,cy+y*.44,.38),(.12,.12,.5),bev=.02,m=m)
    p.cyl((cx,cy,.66),(cx,cy,.73),.3,m=m,seg=28);p.sph((cx,cy,.72),.27,(1,1,.62),m=m,seg=28)
    p.box((cx+.475,cy+.02,.34),(.05,.26,.4),bev=.01,m=slit());p.box((cx+.53,cy+.02,.56),(.16,.36,.03),rot=(0,.15,0),bev=.01,m=md)
    p.box((cx-.08,cy+.465,.42),(.36,.03,.1),rot=(.12,0,0),bev=0,m=win());p.box((cx+.462,cy-.3,.42),(.03,.16,.1),rot=(0,-.12,0),bev=0,m=win())
    ring(p,0,0,.14,.84,m,.12,1.4,2,.095);ring(p,0,0,.14,.84,m,1.75,3.5,1,.095);ring(p,0,0,.14,.84,m,-1.5,-.3,2,.095);ring(p,0,0,.14,.84,m,3.6,4.75,1,.095)
    drum(p,.52,-.42,.14,GY(),.12,.34);crate(p,(-.46,.6,.24),.2,m,.3);crate(p,(-.2,.62,.23),.18,m,-.2)
    flag(p,cx-.36,cy-.36,.64,.95,m,ml);return mir(p.join(name))
def turbine(name,m,md,ml,mw):
    p=Part();base(p,.96,.96,m);p.cyl((0,0,.12),(0,0,.24),.28,.26,m=DK(),seg=24);p.cyl((0,0,.24),(0,0,2.5),.13,.075,m=mw,seg=18)
    [p.box((math.cos(a*math.pi/6)*.128,math.sin(a*math.pi/6)*.128,.45),(.012,.068,.09),rot=(0,0,a*math.pi/6),bev=0,m=GD() if a%2 else K()) for a in range(12)];p.cyl((0,0,2.46),(0,0,2.56),.1,m=mw,seg=14)
    p.limb((-.28,0,2.62),(.12,0,2.62),.115,.125,m=mw);p.box((-.42,0,2.7),(.2,.02,.2),bev=.01,m=m);p.sph((-.2,0,2.77),.03,m=mat('lamp','#ff4a30',.3),seg=8)
    p.box((.26,.26,.24),(.2,.2,.24),bev=.02,m=DK());p.box((.37,.26,.26),(.02,.12,.1),bev=.005,m=win());body=mir(p.join(name))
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
    p.cyl((-.62,-.62,.8),(-.62,-.62,2.15),.19,.14,m=m,seg=18);[p.cyl((-.62,-.62,z),(-.62,-.62,z+.12),.19-.03*(z-.8)/1.0+.02,m=K(),seg=18) for z in(1.25,1.55,1.85)];p.cyl((-.62,-.62,2.12),(-.62,-.62,2.22),.17,m=K(),seg=18);p.cyl((-.62,-.62,2.2),(-.62,-.62,2.225),.13,m=md,seg=14)
    # furnace mouth and a tipping crucible pouring into moulds
    p.box((.68,-.2,.42),(.1,.62,.6),bev=.03,m=m);p.box((.735,-.2,.4),(.03,.42,.42),bev=.01,m=glow)
    p.box((.2,.42,.36),(.4,.06,.46),bev=.02,m=md)
    for s in(-1,1):p.box((.4+s*.22,.68,.34),(.05,.07,.46),bev=.01,m=DK())
    p.cyl((.4,.66,.34),(.4,.74,.6),.13,.17,m=K(),seg=18);p.cyl((.4,.728,.575),(.4,.742,.605),.14,m=glow,seg=14);p.cyl((.4,.86,.5),(.4,.88,.18),.022,m=glow,seg=8)
    for i in range(3):p.box((.0-i*.24,.8,.17),(.19,.12,.08),bev=.02,m=GD())
    for i in range(2):p.box((-.12-i*.24,.8,.25),(.19,.12,.08),bev=.02,m=GD())
    for x,y,r in((.78,-.72,.18),(.62,-.85,.13),(.86,-.55,.11)):p.sph((x,y,.13),r,(1,1,.6),m=SL(),seg=10)
    drum(p,-.8,.76,.12,m,.11,.32);return mir(p.join(name))
def cmdpost(name,m,md,ml):
    p=Part();base(p,1.92,1.92,m);p.box((-.2,-.2,.44),(1.25,1.25,.64),bev=.06,m=m);p.box((-.2,-.2,.78),(1.36,1.36,.08),bev=.03,m=m)
    p.box((.44,-.2,.38),(.05,.34,.5),bev=.01,m=slit())
    for y in(-.58,.2):p.box((.435,y,.52),(.04,.24,.16),bev=.015,m=win())
    p.box((-.2,.435,.52),(.6,.04,.16),bev=.015,m=win())
    # roof lookout under a stretched canopy
    for x,y in((-.72,-.72),(.32,-.72),(-.72,.32),(.32,.32)):p.limb((x,y,.8),(x,y,1.42 if x+y<0 else 1.32),.02,m=DK())
    n=8;vs=[]
    for i in range(n+1):
        for j in range(n+1):u,v=i/n,j/n;vs.append((-.84+1.28*u,-.84+1.28*v,1.44-.09*(u+v)/2-.1*math.sin(u*math.pi)*math.sin(v*math.pi)+.05*(abs(u-.5)*2)**3*(abs(v-.5)*2)**3))
    me=bpy.data.meshes.new('c');me.from_pydata(vs,[],[(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1) for i in range(n) for j in range(n)]);o=bpy.data.objects.new('c',me);bpy.context.collection.objects.link(o);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.035;me.materials.append(m);p.o.append(o)
    p.star((-.2,-.2,1.33),.22,h=.05,m=ml)
    sandbags(p,[(-.85,.42,.82),(.42,.42,.82),(.42,-.85,.82)],m,1,r=.085)
    # map table with the campaign on it, two officers' chairs
    p.box((.62,.62,.36),(.5,.42,.04),rot=(0,0,-.5),bev=.01,m=WD());p.box((.62,.62,.392),(.42,.34,.015),rot=(0,0,-.5),bev=.003,m=mat('paper','#efe6cb',.8));p.box((.6,.64,.403),(.2,.03,.006),rot=(0,0,.3),bev=0,m=mat('red','#cf2f25',.4))
    for x,y in((.45,.6),(.62,.8),(.8,.64),(.62,.44)):p.cyl((x,y,.12),(x,y,.35),.016,m=WD(),seg=6)
    sandbags(p,[(.92,-.1,.12),(.92,-.9,.12),(.2,-.9,.12)],m,2,r=.1);sandbags(p,[(-.1,.92,.12),(-.9,.92,.12)],m,2,r=.1)
    p.cyl((-.86,-.86,.12),(-.86,-.86,2.3),.018,.01,m=K(),seg=8);p.sph((-.86,-.86,2.32),.035,m=GD(),seg=10);flag(p,.86,-.3,.12,1.5,m,ml);return mir(p.join(name))
