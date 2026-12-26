"""Everything in the yard that is not an army: decorations, creatures, nests,
resources and flags (v116). Real tile units, z up, fronts face +X."""
from kit import *
from buildings import bag
R=random.Random(9)
def torus(p,loc,R_,r,m,rot=(0,0,0),sc=None,a=24,b=10):
    bpy.ops.mesh.primitive_torus_add(location=loc,rotation=rot,major_radius=R_,minor_radius=r,major_segments=a,minor_segments=b);o=bpy.context.object
    if sc:o.scale=sc
    return p._add(o,m)
def tube(p,pts,r,m,seg=10):
    cu=bpy.data.curves.new('c','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=2;s=cu.splines.new('NURBS');s.points.add(len(pts)-1)
    for q,a in zip(s.points,pts):q.co=(*a,1)
    s.use_endpoint_u=True;s.order_u=4;cu.resolution_u=3;o=bpy.data.objects.new('c',cu);bpy.context.collection.objects.link(o);cu.materials.append(m);cu.use_fill_caps=True;p.o.append(o)
def props():
    T=[]
    terra=mat('terra','#c2673f',.8,0,0,bump=30);soil=mat('soil','#3b2618',.95,0,0);leaf=mat('leaf','#4d8a35',.5,.1,.1);dkm=mat('dark','#23262b',.45,0,.2);cream=mat('cream','#efe3c8',.6);red=mat('red','#cf2f25',.35,.1,.4);gold=mat('gold','#c99c44',.3,0,.3,metal=.7);hose_=mat('hoseg','#2f8a46',.4,.05,.3);wood=mat('wood','#8a6240',.85,0,0,bump=18);rock=mat('rock','#8f8d86',.9,0,0,bump=8);white=mat('white','#f3f1ea',.5,.05,.2);blue=mat('blue','#2c62c9',.35,.1,.4);skin=mat('skin','#e2a983',.55,.1,.1);tin=mat('tin','#7fa2b0',.35,0,.2,metal=.6);shell=mat('shell','#b46a35',.4,.05,.4);yel=mat('yellow','#f3bd25',.3,.1,.4);org=mat('orange','#ee7a22',.3,.1,.4);cop=mat('copper','#c87a42',.28,0,.3,metal=.85);lblack=mat('lblack','#1d2024',.32,0,.5)
    p=Part() # terracotta pot with plant
    p.cyl((0,0,0),(0,0,.95),.62,.86,m=terra,seg=28,bev=.03);p.cyl((0,0,.86),(0,0,1.14),.95,.97,m=terra,seg=28,bev=.05);p.cyl((0,0,1.08),(0,0,1.146),.86,m=soil,seg=24)
    for i in range(15):
        a=i*2.399;t=.35+.6*((i*37)%10)/10;h=1.3-t*.35;pts=[(math.cos(a)*.12,math.sin(a)*.12,1.1),(math.cos(a)*t*.45,math.sin(a)*t*.45,1.1+h*.75),(math.cos(a)*t*1.0,math.sin(a)*t*1.0,1.1+h*.95),(math.cos(a)*t*1.55,math.sin(a)*t*1.55,1.1+h*.62)]
        n=8;vs=[];side=V((-math.sin(a),math.cos(a),0))
        for k in range(n+1):
            u=k/n;b=[(1-u)**3,3*u*(1-u)**2,3*u*u*(1-u),u**3];c=sum((V(q)*w for q,w in zip(pts,b)),V());w=.13*math.sin(math.pi*min(1,u*.86+.14))**.8
            vs+=[c-side*w+V((0,0,.03)),c,c+side*w+V((0,0,.03))]
        fs=[]
        for k in range(n):fs+=[(3*k,3*k+1,3*k+4,3*k+3),(3*k+1,3*k+2,3*k+5,3*k+4)]
        me=bpy.data.meshes.new('l');me.from_pydata([tuple(x) for x in vs],[],fs);o=bpy.data.objects.new('l',me);bpy.context.collection.objects.link(o);me.materials.append(leaf);sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.02;p.o.append(o)
    T.append(p.join('pot'))
    p=Part() # hose coil
    pts=[]
    for i in range(80):
        a=i*.42;r=.62-.0*i+.09*math.sin(i*.9);r=.55+.18*((i%30)/30)+.03*math.sin(i*1.7);pts.append((math.cos(a)*r,math.sin(a)*r,.09+.17*(i//22)+.03*math.sin(i)))
    pts+=[(1.0,.35,.09),(1.35,.1,.09),(1.6,.25,.09)];tube(p,pts,.085,hose_);p.cyl((1.58,.24,.09),(1.8,.33,.09),.1,m=gold,bev=.02);p.cyl((1.78,.32,.09),(1.9,.37,.09),.125,m=gold,bev=.02);T.append(p.join('hose'))
    p=Part();p.sph((0,0,.36),.62,(1.15,.9,.72),m=rock,seg=20);p.sph((.42,.25,.2),.36,(1.1,.9,.7),m=rock,seg=24);o=p.join('rock');jitter(o,.07,2.2);T.append(o)
    p=Part() # mushrooms
    for x,y,h,r in((0,0,.42,.3),(.3,.12,.26,.19),(-.2,.24,.2,.15)):
        p.cyl((x,y,0),(x,y,h),r*.34,r*.26,m=cream);p.sph((x,y,h),r,(1,1,.72),m=red,seg=28);p.cyl((x,y,h-.02),(x,y,h-.05),r*.96,m=cream)
        for i in range(7):a=i*2.4;q=.3+.5*((i*3)%5)/5;p.sph((x+math.cos(a)*r*q,y+math.sin(a)*r*q,h+math.sqrt(max(0,1-q*q))*r*.71),r*.13,(1,1,.5),m=white,seg=10)
    T.append(p.join('mushroom'))
    p=Part() # stick, unit length 1 along x
    p.cyl((0,0,.09),(.55,.02,.1),.1,.085,m=wood,seg=12);p.cyl((.55,.02,.1),(1,-.02,.1),.085,.05,m=wood,seg=12);o=p.join('stick');T.append(o)
    p=Part() # gnome
    p.cyl((0,0,0),(0,0,.12),.36,m=leaf,seg=20,bev=.03);p.cyl((0,0,.1),(0,0,.72),.33,.24,m=blue,seg=20,bev=.05);p.sph((0,0,.42),.31,(1,1,.9),m=blue);p.cyl((0,0,.36),(0,0,.46),.325,m=dkm,seg=20);p.box((.32,0,.41),(.05,.14,.12),bev=.02,m=gold)
    p.sph((0,0,.86),.21,m=skin,seg=14);p.sph((.12,0,.74),.22,(.8,1,1.35),m=white);p.sph((.215,0,.9),.055,m=skin,seg=14);p.cyl((0,0,.96),(-.04,0,1.62),.25,.02,m=red,seg=20,bev=.02)
    for s in(-1,1):p.limb((0,s*.26,.66),(.2,s*.3,.42),.085,m=blue);p.sph((.22,s*.29,.4),.08,m=skin,seg=14);p.sph((.2,s*.14,.1),.13,(1.4,.9,.8),m=dkm);p.sph((.185,s*.075,.95),.022,m=dkm,seg=8)
    T.append(p.join('gnome'))
    p=Part() # watering can
    p.cyl((0,0,0),(0,0,.85),.5,.46,m=tin,seg=24,bev=.03)
    for z in(.1,.42,.8):p.cyl((0,0,z-.025),(0,0,z+.025),.52-z*.04,m=tin,seg=24)
    p.cyl((.38,0,.2),(1.15,0,.98),.12,.07,m=tin);p.cyl((1.1,0,.93),(1.25,0,1.08),.08,.2,m=tin);torus(p,(-.5,0,.5),.32,.05,tin,rot=(math.pi/2,0,0));torus(p,(0,0,.88),.32,.045,tin,rot=(math.pi/2,0,0),sc=(1,1,1));T.append(p.join('wcan'))
    p=Part() # snail
    p.sph((0,0,.1),.2,(2.2,.8,.5),m=cream);p.sph((.4,0,.2),.12,(1,.8,1.2),m=cream);torus(p,(-.05,0,.34),.14,.13,shell,rot=(math.pi/2,0,0),sc=(1,1,1.1));p.sph((-.05,.0,.34),.15,(1,1.15,1),m=shell)
    for s in(-1,1):p.limb((.45,s*.04,.28),(.55,s*.09,.46),.018,m=cream)
    T.append(p.join('snail'))
    p=Part() # AA battery, standing
    p.cyl((0,0,0),(0,0,1.0),.27,m=lblack,seg=24,bev=.025);p.cyl((0,0,.98),(0,0,1.3),.27,m=cop,seg=24,bev=.03);p.cyl((0,0,1.28),(0,0,1.38),.1,m=tin,seg=24,bev=.02);p.cyl((0,0,.93),(0,0,.99),.274,m=yel,seg=24);p.cyl((0,0,0),(0,0,.05),.275,m=tin,seg=24)
    pts=[(.02,.28),(-.09,.02),(-.01,.02),(-.05,-.22),(.1,.07),(.02,.07),(.09,.28)]
    for a in(0,math.pi/2,-math.pi/2):
        o=p.prism(pts,-.012,.012,bev=0,m=yel,axis='z');o.rotation_euler=(math.pi/2,0,math.pi/2+a);o.location=(math.cos(a)*.27,math.sin(a)*.27,.5)
    T.append(p.join('battery'))
    p=Part() # pile of loose toy bricks
    cols=[red,yel,blue,org,leaf]
    pos=[(-.3,-.25,.0,.2),(.28,-.2,.0,-.4),(0,.3,.0,.9),(-.42,.28,0,1.5),(.48,.25,0,.4),(-.05,-.02,.24,.5),(.25,.12,.24,-.7),(-.22,.2,.24,2.2),(.05,.08,.48,1.1)]
    for i,(x,y,z,a) in enumerate(pos):
        m=cols[i%5];M=Matrix.Rotation(a,3,'Z');p.box((x,y,z+.11),(.52,.27,.21),rot=(0,0,a),bev=.018,m=m)
        for u in(-.19,-.065,.065,.19):
            for v in(-.065,.065):
                q=M@V((u,v,0));p.cyl((x+q.x,y+q.y,z+.2),(x+q.x,y+q.y,z+.255),.042,m=m,seg=8)
    T.append(p.join('bricks'))
    return T
def jitter(o,amt,freq):
    from mathutils import noise
    for v in o.data.vertices:v.co+=v.normal*noise.noise(v.co*freq)*amt*2

def grid(p,vs,fs,m,solid=0):
    me=bpy.data.meshes.new('g');me.from_pydata([tuple(v) for v in vs],[],fs);me.update();o=bpy.data.objects.new('g',me);bpy.context.collection.objects.link(o);me.materials.append(m)
    if solid:sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=solid;sd.offset=0
    p.o.append(o);return o
def soccer():
    """a real football: 12 black pentagons, 20 white hexagons, a groove at every seam"""
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=1);o=bpy.context.object;V0=[v.co.copy() for v in o.data.vertices];F0=[tuple(f.vertices) for f in o.data.polygons];bpy.data.objects.remove(o)
    third=lambda a,b:V0[a]*(2/3)+V0[b]*(1/3);faces=[]
    for f in F0:q=[];[q.extend((third(f[i],f[(i+1)%3]),third(f[(i+1)%3],f[i]))) for i in range(3)];faces.append((q,0))
    for i,v in enumerate(V0):
        nb=sorted({k for f in F0 if i in f for k in f if k!=i});u=v.normalized();e=(V0[nb[0]]-v);e=(e-u*e.dot(u)).normalized();w=u.cross(e)
        nb.sort(key=lambda k:math.atan2((V0[k]-v).dot(w),(V0[k]-v).dot(e)));faces.append(([third(i,k) for k in nb],1))
    p=Part();wh=mat('white','#f3f1ea',.5);bk=mat('lblack','#1d2024',.32);R_=.45
    for q,b in faces:
        c=sum(q,V())/len(q);rim=[];n=len(q)
        for i in range(n):
            for k in range(3):rim.append(q[i].lerp(q[(i+1)%n],k/3))
        vs=[c.normalized()*R_];m=len(rim)
        for t,h in((.45,1),(.86,1),(1.0,.968)):vs+=[c.lerp(r,t).normalized()*R_*h for r in rim]
        fs=[(0,1+i,1+(i+1)%m) for i in range(m)]
        for r in(0,1):fs+=[(1+r*m+i,1+(r+1)*m+i,1+(r+1)*m+(i+1)%m,1+r*m+(i+1)%m) for i in range(m)]
        if (vs[1]-vs[0]).cross(vs[2]-vs[0]).dot(vs[0])<0:fs=[f[::-1] for f in fs]
        grid(p,[v+V((0,0,R_)) for v in vs],fs,bk if b else wh)
    return p.join('soccer',ang=30)
def flora():
    T=[];stem=mat('stem','#4f8a34',.6);yel=mat('yellow','#f3bd25',.3);leaf=mat('leaf','#4d8a35',.5);petal=mat('petal','#ffffff',.5);puff=mat('puff','#f2f0e6',.8)
    p=Part() # daisy: the game tints the petals
    for x,y,h,r,k in((0,0,.44,.17,0),(.2,.13,.3,.13,1),(-.14,.2,.24,.12,2)):
        p.limb((x*.6,y*.6,0),(x,y,h),.016,.013,m=stem);n=9
        for i in range(n):
            a=i*2*math.pi/n+k;c,s=math.cos(a),math.sin(a);vs=[]
            for t,w,z in((.2,.03,0),(.6,.075,.03),(.9,.06,.02),(1.05,.015,-.005)):vs+=[(x+(c*t+s*w*5*.2*3)*r,y+(s*t-c*w*5*.2*3)*r,h+z),(x+(c*t-s*w*3)*r,y+(s*t+c*w*3)*r,h+z)]
            grid(p,vs,[(0,2,3,1),(2,4,5,3),(4,6,7,5)],petal)
        p.sph((x,y,h+.012),r*.36,(1,1,.6),m=yel,seg=10)
        a=k*2+.5;grid(p,[(x*.7,y*.7,h*.3),(x*.7+math.cos(a)*.1-math.sin(a)*.03,y*.7+math.sin(a)*.1+math.cos(a)*.03,h*.3+.08),(x*.7+math.cos(a)*.2,y*.7+math.sin(a)*.2,h*.3+.06),(x*.7+math.cos(a)*.1+math.sin(a)*.03,y*.7+math.sin(a)*.1-math.cos(a)*.03,h*.3+.08)],[(0,1,2,3)],leaf)
    T.append(p.join('flower'))
    p=Part() # clover patch
    for i in range(7):
        a=i*2.4;r=.05+.2*((i*3)%7)/7;x,y=math.cos(a)*r,math.sin(a)*r;h=.15+.05*((i*5)%4)/4;p.cyl((x*.7,y*.7,0),(x,y,h),.009,m=stem,seg=5)
        for k in range(3):
            b=k*2.094+i;c,s=math.cos(b),math.sin(b);w=.055;q=[(0,0,0),(.05,-w*.7,.012),(.1,-w,.018),(.125,-w*.5,.014),(.108,0,.008),(.125,w*.5,.014),(.1,w,.018),(.05,w*.7,.012)];grid(p,[(x+c*u-s*v,y+s*u+c*v,h+z) for u,v,z in q],[tuple(range(8))],leaf)
    T.append(p.join('clover'))
    p=Part() # dandelion clock
    p.limb((0,0,0),(.03,.02,.55),.016,.013,m=stem);p.sph((.03,.02,.57),.03,m=stem,seg=8)
    for i in range(46):z=1-(i+.5)*2/46;r=math.sqrt(1-z*z);d=V((math.cos(i*2.4)*r,math.sin(i*2.4)*r,z));q=V((.03,.02,.57));p.cyl(q+d*.02,q+d*.14,.003,m=puff,seg=3);p.sph(q+d*.15,.017,(1,1,.7),m=puff,seg=5)
    for k in range(5):a=k*1.256;c,s=math.cos(a),math.sin(a);grid(p,[(0,0,.01),(c*.12-s*.035,s*.12+c*.035,.05),(c*.17-s*.02,s*.17+c*.02,.05),(c*.27,s*.27,.02),(c*.17+s*.02,s*.17-c*.02,.05),(c*.12+s*.035,s*.12-c*.035,.05)],[(0,1,2,3,4,5)],leaf)
    T.append(p.join('dandy'))
    p=Part() # fallen leaf, curled
    n=8;vs=[]
    for i in range(n+1):
        t=i/n;w=.17*math.sin(math.pi*min(1,t*.93+.05))**.8;z=.02+.1*(t-.4)**2*2
        vs+=[(-.3+t*.6,-w,z+.07),(-.3+t*.6,-w*.5,z+.018),(-.3+t*.6,0,z),(-.3+t*.6,w*.5,z+.018),(-.3+t*.6,w,z+.06)]
    grid(p,vs,[(i*5+j,(i+1)*5+j,(i+1)*5+j+1,i*5+j+1) for i in range(n) for j in range(4)],mat('dryleaf','#b5642a',.7));p.cyl((-.42,.02,.05),(.28,0,.045),.009,m=mat('wood','#8a6240',.85),seg=5);T.append(p.join('leaf'))
    p=Part();w=mat('white','#f3f1ea',.5) # dog's bone
    p.limb((-.26,0,.075),(.26,0,.075),.05,m=w)
    for s in(-1,1):
        for k in(-1,1):p.sph((s*.29,k*.06,.08),.078,m=w,seg=12)
    T.append(p.join('bone'))
    p=Part();o=mat('orange','#ee7a22',.3) # bath duck, afloat in the paddling pool
    p.sph((0,0,.13),.27,(1.25,.95,.75),m=yel,seg=22);p.sph((-.3,0,.24),.12,(1.2,.8,.8),rot=(0,.7,0),m=yel,seg=12);p.sph((.17,0,.42),.17,m=yel,seg=20);p.sph((.36,0,.4),.075,(1.3,1,.45),m=o,seg=12)
    for s in(-1,1):p.sph((-.03,s*.23,.18),.14,(1.3,.4,.75),rot=(0,.25,0),m=yel,seg=12);p.sph((.29,s*.085,.48),.026,m=mat('lblack','#1d2024',.3),seg=8)
    T.append(p.join('duck'));return T
def creatures():
    """two leg poses each: the game flips between them for a scuttle"""
    T=[];bug=mat('bug','#7a1f12',.3);bugd=mat('bugd','#3a1208',.35);eye=mat('lblack','#1d2024',.3)
    U=1/22.6      # the old drawings were measured in screen pixels: this many tiles each
    def legs(p,xs,y0,span,z,ph,r,fwd=1):
        for s in(-1,1):
            for i,x in enumerate(xs):
                sw=(1 if (i+(s>0)+ph)%2 else -1)*.05*fwd;d=(i-(len(xs)-1)/2)*.05
                k=(x+d+sw*.5,s*(y0+span*.45),z*1.75);p.cyl((x,s*y0,z),k,r,m=bugd,seg=5);p.cyl(k,(x+d*2.2+sw,s*(y0+span),0),r,r*.7,m=bugd,seg=5)
    for ph,n in((0,'a'),(1,'b')):
        p=Part();p.sph((-.2,0,.14),.15,(1.25,.95,.9),m=bug,seg=14);p.sph((-.045,0,.12),.04,m=bugd,seg=8);p.sph((.04,0,.13),.085,(1.3,.85,.9),m=bug,seg=12);p.sph((.2,0,.15),.105,(1,1.05,.9),m=bug,seg=14)
        for s in(-1,1):p.sph((.25,s*.075,.18),.024,m=eye,seg=6);p.cyl((.26,s*.04,.2),(.34,s*.11,.29),.009,m=bugd,seg=5);p.cyl((.34,s*.11,.29),(.45,s*.13,.24),.009,m=bugd,seg=5);p.cyl((.28,s*.03,.12),(.37,s*.015,.1),.014,.005,m=bugd,seg=5)
        legs(p,(.09,.03,-.04),.06,.2,.12,ph,.012);T.append(p.join('ant_'+n))
        p=Part() # cockroach
        p.sph((-.12,0,.1),.24,(1.7,.85,.42),m=bug,seg=18);p.sph((.25,0,.115),.15,(.8,1.1,.5),m=bugd,seg=14);p.sph((.38,0,.09),.07,(1,1,.7),m=bug,seg=10);p.box((-.2,0,.2),(.5,.012,.012),bev=0,m=bugd)
        for s in(-1,1):p.sph((-.14,s*.075,.125),.2,(1.75,.42,.46),m=bug,seg=14);tube(p,[(.43,s*.03,.11),(.56,s*.1,.24),(.72,s*.17,.2),(.84,s*.15,.12)],.007,bugd)
        legs(p,(.16,.02,-.14),.12,.22,.09,ph,.016);T.append(p.join('roach_'+n))
        p=Part();fur=mat('fur','#8a8f98',.75);pink=mat('pink','#e79aa6',.5) # mouse
        p.sph((-.3,0,.42),.46,(1.25,.92,.9),m=fur,seg=20);p.sph((.18,0,.42),.34,(1.2,.88,.95),m=fur,seg=16);p.sph((.55,0,.46),.27,(1.25,.92,.9),m=fur,seg=16);p.sph((.86,0,.4),.12,(1.5,.9,.8),m=fur,seg=12);p.sph((1.02,0,.42),.045,m=pink,seg=8)
        for s in(-1,1):
            p.sph((.42,s*.22,.72),.18,(.3,1,1),rot=(0,-.2,s*.5),m=fur,seg=14);p.sph((.45,s*.22,.72),.13,(.3,1,1),rot=(0,-.2,s*.5),m=pink,seg=12);p.sph((.72,s*.15,.55),.042,m=eye,seg=10);f=s*(1 if ph else -1)*.12
            p.sph((.3+f,s*.22,.05),.07,(1.7,1,.7),m=pink,seg=8);p.sph((-.42-f,s*.34,.06),.085,(2,.9,.7),m=pink,seg=8);p.sph((-.35-f*.5,s*.3,.25),.2,(1.1,.6,1.1),m=fur,seg=12)
            for k in(-1,0,1):p.cyl((.88,s*.07,.4),(.98,s*.34,.42+k*.08),.004,m=mat('white','#f3f1ea'),seg=3)
        tube(p,[(-.8,0,.3),(-1.05,.05*(1-2*ph),.12),(-1.35,.22*(1-2*ph),.08),(-1.65,.05*(1-2*ph),.1),(-1.95,-.12*(1-2*ph),.14)],.032,pink);T.append(p.join('mouse_'+n))
        for nm,sc in(('bee',1),('wasp',1.3)): # wings up, wings down
            p=Part();w=nm=='wasp';d=mat('waspd','#20263f',.35) if w else mat('beed','#33260e',.5);y=mat('waspy','#d9b32c',.35) if w else mat('yellow','#f3bd25',.3)
            for i in range(5):t=i/4;p.sph((-.04-t*.22,0,.02-t*.03),.105*math.sin(.9+t*1.7),(.62,1,.95),m=y if i%2 else d,seg=12)
            p.sph((.09,0,.03),.1,(1.05,1,.95),m=d if w else y,seg=12);p.sph((.2,0,.02),.07,m=d,seg=10);p.cyl((-.3,0,-.02),(-.37,0,-.03),.014,.002,m=eye,seg=5)
            for s in(-1,1):
                p.sph((.235,s*.045,.035),.03,m=eye,seg=8);p.cyl((.25,s*.02,.06),(.33,s*.06,.11),.006,m=eye,seg=4);up=.5 if ph==0 else -.12
                for x,L,b in((.08,.3,.075),(-.02,.2,.055)):
                    n2=8;vs=[(x,s*.05,.11)];
                    for i in range(n2+1):a=math.pi*i/n2;u=.5-.5*math.cos(a);vs.append((x+math.sin(a)*b*(1 if i<9 else 1)*.9-u*.1,s*(.05+u*L*math.cos(up)),.11+u*L*math.sin(up)))
                    for i in range(n2,-1,-1):a=math.pi*i/n2;u=.5-.5*math.cos(a);vs.append((x-math.sin(a)*b*.9-u*.1,s*(.05+u*L*math.cos(up)),.11+u*L*math.sin(up)))
                    grid(p,vs,[tuple(range(len(vs)))],mat('wing','#eef4ff',.2))
                for x in(.12,.06,.0):p.cyl((x,s*.05,-.04),(x-.03,s*.1,-.13),.007,m=eye,seg=4)
            T.append(p.join(nm+'_'+n,scale=sc))
    return T
def nests():
    from mathutils import noise
    T=[];sand=mat('hill','#b08a52',.95);dark=mat('soil','#3b2618',.95);card=mat('card','#b98a52',.9);paper=mat('paperw','#c9b88e',.9);wood=mat('wood','#8a6240',.85);rock=mat('rock','#8f8d86',.9)
    p=Part();n=30;rows=13;vs=[];Z=lambda t:.62*(1-t)**1.25 if t>.16 else .5-(.16-t)*2.2    # ant hill: crumbly cone, crater on top
    for i in range(rows+1):
        t=i/rows
        for k in range(n):a=k*2*math.pi/n;r=.95*t*(1+.07*math.sin(a*3+1)+.05*math.sin(a*5));q=V((math.cos(a)*r,math.sin(a)*r,Z(t)));q+=V((q.x,q.y,.4)).normalized()*noise.noise(q*7)*.05*(1 if t<.95 else 0);vs.append(q)
    fs=[(i*n+k,(i+1)*n+k,(i+1)*n+(k+1)%n,i*n+(k+1)%n) for i in range(rows) for k in range(n)];grid(p,vs,fs,sand);p.cyl((0,0,.2),(0,0,.24),.13,m=dark,seg=14)
    for a,t in((.4,.5),(-1.1,.6),(-2.6,.55)):r=.95*t;p.sph((math.cos(a)*r,math.sin(a)*r,Z(t)+.0),.075,(1,1,.8),m=dark,seg=10)
    for i in range(34):a=i*2.4;r=.55+.42*((i*7)%10)/10;p.sph((math.cos(a)*r,math.sin(a)*r,max(0,Z(r/.95) if r<.95 else 0)+.01),.03+.025*((i*3)%4)/4,(1,1,.8),m=sand if i%3 else rock,seg=6)
    T.append(p.join('nest_ant'))
    p=Part();vs=[];nx=13                                                       # roach den: a gnawed flap of corrugated card over a dark gap
    for i in range(nx):
        x=-.7+1.4*i/(nx-1);e=.62+.1*math.sin(i*2.1)+.06*math.sin(i*5.3)
        for j in range(6):t=j/5;vs.append((-.45+t*e*1.35,x,.06+t*e*.85+.022*(1 if i%2 else -1)+.05*math.sin(t*3)))
    grid(p,vs,[(i*6+j,i*6+j+1,(i+1)*6+j+1,(i+1)*6+j) for i in range(nx-1) for j in range(5)],card,.035)
    for s in(-1,1):p.box((.02,s*.6,.22),(.8,.03,.4),rot=(0,-.35,0),bev=.01,m=card)
    p.cyl((.05,0,0),(.05,0,.025),.55,m=dark,seg=20);p.cyl((.55,-.45,0),(.55,-.45,.05),.13,m=mat('red','#cf2f25',.35),seg=16,bev=.015)
    for i in range(22):a=i*2.4;r=.3+.5*((i*7)%10)/10;p.sph((.35+math.cos(a)*r*.6,math.sin(a)*r,.025),.03+.02*(i%3),(1,1,.7),m=mat('crumb','#d6b47e',.9),seg=6)
    T.append(p.join('nest_roach'))
    p=Part();tube(p,[(-.45,.05,0),(-.42,.03,.6),(-.35,0,1.15),(-.05,0,1.4),(.12,0,1.36)],.045,wood);tube(p,[(-.4,.03,.75),(-.6,.12,1.0),(-.72,.16,1.2)],.025,wood);p.cyl((.1,0,1.4),(.1,0,1.15),.03,m=paper,seg=8)   # wasps: paper lantern on a bent twig
    k=22;rows=16;vs=[]
    for i in range(rows+1):
        t=i/rows;r=.40*math.sin(math.pi*min(1,.06+t*.83))**.75*(1+.045*math.cos(t*42));z=1.22-t*.98
        for j in range(k):a=j*2*math.pi/k;vs.append((.1+math.cos(a)*r*(1+.03*math.sin(a*4+t*9)),math.sin(a)*r,z))
    grid(p,vs,[(i*k+j,(i+1)*k+j,(i+1)*k+(j+1)%k,i*k+(j+1)%k) for i in range(rows) for j in range(k)],paper);p.sph((.4,-.12,.52),.075,(.5,1,1),m=dark,seg=12);p.cyl((.1,0,.25),(.1,0,.27),.17,m=dark,seg=16);T.append(p.join('nest_wasp'));return T
def goods(m,ml):
    T=[];olive=mat('olive','#5b7a3a',.6);band=mat('band','#ffb95e',.4);dk=mat('dark','#23262b',.45)
    p=Part();p.box((0,0,.26),(.62,.46,.44),bev=.04,m=olive) # supply drop
    for s in(-1,1):p.box((s*.2,0,.26),(.07,.5,.48),bev=.015,m=band);p.box((0,s*.235,.36),(.12,.03,.07),bev=.01,m=dk);p.limb((s*.33,-.09,.3),(s*.33,.09,.3),.018,m=dk)
    p.box((0,0,.49),(.66,.5,.05),bev=.015,m=olive);p.star((0,0,.525),.13,h=.03,m=mat('white','#f3f1ea',.5));T.append(p.join('supplycrate'))
    p=Part();r=random.Random(5) # salvage: a heap of snapped plastic in the loser's colour, all of it: no accents
    for i in range(20):
        a=i*2.4;q=.04+.4*((i*7)%11)/11;z=.06+.2*(1-q/.45)*r.random()
        if i%4==0:p.cyl((math.cos(a)*q,math.sin(a)*q,z),(math.cos(a)*q+r.uniform(-.2,.2),math.sin(a)*q+r.uniform(-.2,.2),z+r.uniform(.02,.2)),.03,m=m,seg=8)
        else:p.box((math.cos(a)*q,math.sin(a)*q,z),(r.uniform(.12,.3),r.uniform(.08,.2),r.uniform(.03,.09)),rot=(r.uniform(-.7,.7),r.uniform(-.7,.7),r.uniform(0,6)),bev=.012,m=m if i%5 else mat('teamd','#28591d'))
    p.cyl((.2,-.12,.12),(.24,-.2,.2),.12,m=mat('teamd','#28591d'),seg=14,bev=.02);T.append(p.join('scrap'))
    from buildings import flag
    p=Part();p.cyl((0,0,0),(0,0,.1),.3,.26,m=m,seg=20,bev=.02);p.cyl((0,0,.08),(0,0,.16),.14,.1,m=ml,seg=16);p.cyl((0,0,.1),(0,0,1.32),.03,m=mat('white','#f3f1ea',.5),seg=8);T.append(p.join('flagstand'))
    p=Part();flag(p,0,0,0,1.3,mat('white','#f3f1ea',.5),None);T.append(p.join('ctfflag'));return T
