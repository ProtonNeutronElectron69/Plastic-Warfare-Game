"""Every unit in the U table as a moulded plastic toy (v116).
Units are built facing +X on a comfortable working scale and shrunk on join:
1.0 after the join is one map tile. Material 'team' is recoloured per army by
the game, 'teamd' is its darker companion; everything else (black guns, tracks
and tyres, light-blue glass, red and orange rocket tips) keeps its own colour on
every army, as it did on the flat originals, because that is what tells a small
unit apart. The design to match is the ORIGINAL drawing's: same trade, same
pose, same props, same colours, only solid."""
from kit import *

# ---------------------------------------------------------------- infantry
def two(name,p,g,m,scale,vox=.046):
    """the man himself is one creased casting; his kit is hard-edged and separate"""
    a=p.join(name,m,remesh=vox,smooth=1,folds=.075,dec=.032,scale=scale);b=g.join(name+'_kit',scale=scale)
    bpy.ops.object.select_all(action='DESELECT');a.select_set(True);b.select_set(True);bpy.context.view_layer.objects.active=a;bpy.ops.object.join();a.name=name;return a
def soldier(name, kind, m, md):
    """One frozen pose per trade, the way the bagged toys come."""
    p=Part();g=Part();k_=K();q=.86
    kneel=kind in('bazooka','mortar'); run=kind in('run','runner')
    g.cyl((0,0,0),(0,0,.2),1.8,1.68,m=m,seg=32);g.o[-1].scale=(1.12,.86,1)
    leg=lambda a,b,r,r2:p.limb(a,b,r*q,r2*q)
    if kneel:
        hip=V((-.2,0,2.5)); ch=V((-.05,0,4.5))
        leg(hip+V((.05,.4,0)),(1.35,.55,2.7),.6,.46); leg((1.35,.55,2.7),(1.25,.6,.6),.42,.33)
        leg(hip+V((0,-.4,0)),(.15,-.6,.7),.6,.44); leg((.15,-.6,.7),(-1.5,-.62,.55),.4,.32)
        g.box((1.5,.62,.4),(1.1,.46,.42),bev=.18,m=md,n=3); g.box((-1.7,-.62,.55),(.4,.44,.74),bev=.16,m=md,n=3)
    elif run:
        hip=V((0,0,4.0)); ch=V((.45,0,5.95))
        leg(hip+V((0,.36,0)),(1.0,.45,2.7),.6,.44); leg((1.0,.45,2.7),(.75,.5,.65),.4,.3)
        leg(hip+V((0,-.36,0)),(-.45,-.45,2.4),.6,.44); leg((-.45,-.45,2.4),(-1.55,-.45,1.1),.4,.3)
        g.box((.98,.5,.4),(1.12,.46,.42),bev=.18,m=md,n=3); g.box((-1.75,-.45,.75),(.5,.44,1.0),rot=(0,.5,0),bev=.16,m=md,n=3)
    else:
        hip=V((-.1,0,4.0)); ch=V((.05,0,5.95))
        leg(hip+V((0,.38,0)),(.5,.6,2.3),.6,.44); leg((.5,.6,2.3),(.55,.68,.65),.42,.31)
        leg(hip+V((0,-.38,0)),(-.5,-.55,2.25),.6,.44); leg((-.5,-.55,2.25),(-.8,-.62,.65),.42,.31)
        g.box((.8,.72,.4),(1.12,.46,.42),rot=(0,0,.15),bev=.18,m=md,n=3); g.box((-.6,-.67,.4),(1.12,.46,.42),rot=(0,0,-.5),bev=.18,m=md,n=3)
    big=1.1 if kind in('gunner','sarge') else 1
    # hips, waist, ribcage, collar, jacket skirt, belt and pouches
    p.sph(hip+V((0,0,.1)),.74,(.82,1.05,.8)); p.limb(hip+V((0,0,.3)),ch+V((0,0,-.2)),.64*big,.76*big)
    p.sph(ch+V((0,0,-.05)),.9*big,(.78,1.18,.95)); p.sph(ch+V((.02,0,.6)),.46,(1,1.2,.6))
    p.cyl(hip+V((0,0,-.5)),hip+V((0,0,.4)),.94,.74);p.o[-1].scale=(.88,1.05,1)
    g.cyl(hip+V((0,0,.44)),hip+V((0,0,.68)),.84,.84,m=md);g.o[-1].scale=(.9,1.05,1)
    for a in(-.9,-.35,.35,.9):g.box(hip+V((math.cos(a)*.78,math.sin(a)*.9,.5)),(.24,.36,.44),rot=(0,0,a),bev=.06,m=md)
    g.sph(hip+V((-.5,-.8,.1)),.34,(1,.6,1.15),m=md,seg=12)
    for s in(-1,1):g.limb(ch+V((.66,s*.4,.05)),ch+V((.3,s*.46,.7)),.08,m=md)
    # what he carries on his back is half of how he reads from above
    if kind=='flamer':
        for s in(-1,1):
            g.cyl(ch+V((-1.15,s*.44,-1.2)),ch+V((-1.15,s*.44,.75)),.4,m=k_,bev=.14,seg=14);g.sph(ch+V((-1.15,s*.44,.75)),.4,(1,1,.5),m=k_,seg=14);g.cyl(ch+V((-1.15,s*.44,-.35)),ch+V((-1.15,s*.44,-.2)),.43,m=DK(),seg=14)
        g.limb(ch+V((-1.15,-.44,1.05)),ch+V((-1.15,.44,1.05)),.1,m=GY())
    elif kind=='runner':
        g.box(ch+V((-1.1,0,-.1)),(.75,1.25,1.8),bev=.1,m=k_);g.box(ch+V((-1.1,-.3,.9)),(.3,.3,.24),bev=.05,m=GY())
        a=ch+V((-1.15,.42,.75));b=[a,a+V((-.22,.06,1.1)),a+V((-.3,.08,2.2)),a+V((-.12,.08,3.1))]
        for u,w in zip(b,b[1:]):g.limb(u,w,.1,.085,m=WH())
        g.sph(b[-1],.15,m=WH(),seg=10)
    elif kind=='para':
        g.box(ch+V((-1.0,0,-.1)),(.8,1.45,1.75),bev=.25,m=md);g.box(ch+V((.82,0,-.55)),(.42,1.0,.65),bev=.14,m=md)
    elif kind!='sarge':
        g.box(ch+V((-.95,0,-.25)),(.6,1.15,1.35),bev=.16,m=md); g.cyl(ch+V((-.98,-.7,.58)),ch+V((-.98,.7,.58)),.25,m=md,seg=12,bev=.06)
    # head and helmet
    hd=ch+V((.16,0,1.42)); p.limb(ch+V((0,0,.6)),hd,.3,.3); p.sph(hd,.5,(1.0,.88,1.12)); p.box(hd+V((.47,0,-.08)),(.24,.16,.2),bev=.06);p.sph(hd+V((.32,0,-.36)),.21)
    hl=hd+V((-.04,0,.24))
    p.sph(hl,.76,(1.08,.95,.84)); p.cyl(hl+V((.05,0,-.16)),hl+V((.05,0,-.04)),.93,.8);p.o[-1].scale=(1.08,.95,1)
    for s in(-1,1):g.limb(hl+V((.08,s*.62,-.22)),hd+V((.3,s*.15,-.5)),.05,m=md)
    sh=ch+V((0,0,.36))
    def arm(s,e,h):
        a=sh+V((0,s*.9*big,0));p.limb(a,e,.4*q,.31*q);p.limb(e,h,.31*q,.23*q);p.sph(h,.26)
    def rifle(a,b,scope=0,mag=0,k=1):
        """a black rifle along a to b: stock, receiver, barrel"""
        a=V(a);b=V(b);d=b-a;L=d.length;k*=1.3;u=d/L;rz=math.atan2(d.y,d.x);ry=-math.asin(u.z);R=(0,ry,rz);dn=Euler(R).to_matrix()@V((0,0,-1))
        at=lambda t,z=0:a+u*(L*t)-dn*z
        g.box(at(.11,-.1),(L*.24,.24*k,.5*k),rot=R,bev=.08,m=k_);g.box(at(.36),(L*.3,.3*k,.4*k),rot=R,bev=.06,m=k_);g.box(at(.58,-.02),(L*.22,.26*k,.3*k),rot=R,bev=.05,m=k_)
        g.cyl(at(.62,.04),at(1,.04),.12*k,.11*k,m=k_,seg=10);g.cyl(at(.94,.04),at(1.01,.04),.17*k,m=k_,seg=10);g.box(at(.4,-.36),(.24,.17,.5),rot=R,bev=.03,m=k_)
        if mag:g.box(at(.47,-.42),(.26,.18,.72),rot=(0,ry-.15,rz),bev=.03,m=k_)
        if scope:g.cyl(at(.28,.42),at(.5,.42),.15,m=k_,seg=12);g.cyl(at(.48,.42),at(.53,.42),.21,m=k_,seg=12);g.box(at(.39,.27),(.12,.1,.2),rot=R,bev=0,m=k_)
    if kind=='aim':
        y=-.36;z=ch.z+.98
        arm(-1,(.75,-1.3,z-.6),(1.15,y-.05,z-.2)); arm(1,(1.5,.75,z-1.15),(2.35,y+.05,z-.2));rifle((-.3,y,z-.05),(4.4,y,z+.03))
    elif kind=='run':
        arm(-1,(-.55,-1.4,ch.z-1.05),(.35,-.75,ch.z-1.0)); arm(1,(.95,1.2,ch.z-.9),(1.55,.1,ch.z-.35));rifle((-.75,-1.05,4.25),(2.9,.8,6.3))
    elif kind=='runner':
        arm(-1,(.55,-1.5,ch.z-.6),(.55,-.7,ch.z+1.15));g.limb((.57,-.66,ch.z+.95),(.55,-.66,ch.z+1.65),.15,m=k_)       # handset at the ear
        arm(1,(1.2,1.25,ch.z-.3),(2.2,.7,ch.z+.25));g.box((2.45,.7,ch.z+.4),(.8,.2,.26),bev=.05,m=k_);g.box((2.25,.7,ch.z+.12),(.24,.2,.48),bev=.05,m=k_)
    elif kind=='grenadier':
        arm(-1,(-1.25,-1.4,ch.z+.9),(-1.6,-1.15,ch.z+2.15));g.sph((-1.65,-1.13,ch.z+2.5),.34,(.9,.9,1.15),m=k_,seg=12);g.cyl((-1.65,-1.13,ch.z+2.8),(-1.55,-1.13,ch.z+3.0),.1,m=GD(),seg=8)
        arm(1,(1.25,1.25,ch.z-.05),(2.35,1.0,ch.z+.45));p.limb((2.4,1.0,ch.z+.46),(2.72,.96,ch.z+.56),.12)     # no rifle (owner, 2026-12-27): the free arm lines up the throw
        g.box(hip+V((.1,.95,-.25)),(.7,.42,.8),bev=.08,m=md)                                                       # the satchel, with two more clipped to it, as drawn
        for x in(-.08,.34):g.sph(hip+V((x,1.26,-.12)),.2,(.9,.9,1.15),m=k_,seg=10);g.cyl(hip+V((x,1.26,.08)),hip+V((x,1.26,.2)),.06,m=GD(),seg=6)
    elif kind=='bazooka':
        z=ch.z+.95;y=-.75
        arm(-1,(.55,-1.45,z-1.25),(.85,y,z-.4)); arm(1,(1.35,.65,z-1.1),(1.75,y+.05,z-.32))
        g.cyl((-2.2,y,z),(2.7,y,z),.34,m=k_,bev=.03,seg=18);g.cyl((-2.5,y,z),(-2.15,y,z),.48,.34,m=k_,seg=18);g.cyl((2.45,y,z),(2.75,y,z),.41,m=k_,seg=18,bev=.03)
        g.cyl((2.7,y,z),(3.05,y,z),.3,.36,m=RD(),seg=14);g.cyl((3.05,y,z),(3.6,y,z),.36,.03,m=RD(),seg=14)
        g.limb((.85,y,z-.2),(.8,y,z-.75),.1,m=k_);g.box((.35,y,z-.38),(.6,.22,.45),bev=.06,m=k_);g.box((1.2,y+.32,z+.3),(.22,.1,.36),bev=.03,m=k_)
    elif kind=='gunner':
        z=ch.z-1.1;y=-.7
        arm(-1,(-.65,-1.6,z+.1),(.25,y,z)); arm(1,(1.35,1.0,z+.35),(1.9,y+.1,z+.25))
        g.box((-.4,y,z),(1.5,.3,.5),bev=.08,m=k_);g.box((.95,y,z+.02),(1.6,.42,.58),bev=.08,m=k_);g.cyl((1.7,y,z+.08),(3.4,y,z+.12),.23,.21,m=k_,seg=14);g.cyl((3.3,y,z+.12),(4.7,y,z+.16),.14,m=k_,seg=12);g.cyl((4.5,y,z+.16),(4.95,y,z+.17),.23,m=k_,seg=12)
        for i in range(5):g.cyl((1.9+i*.3,y,z+.08+i*.008),(2.0+i*.3,y,z+.083+i*.008),.28,m=k_,seg=14)
        g.box((1.0,y-.35,z-.5),(.75,.5,.65),bev=.08,m=md);g.limb((3.5,y,z+.1),(3.9,y+.45,z-.8),.08,m=k_);g.limb((3.5,y,z+.1),(3.9,y-.45,z-.8),.08,m=k_)
        for i in range(11):t=i/10;g.box(ch+V((.8-abs(t-.5)*.55,-.8+t*1.6,.5-t*1.35)),(.16,.1,.26),rot=(.7,0,0),bev=.02,m=GD())            # ammunition belt
    elif kind=='sarge':
        arm(1,(1.35,1.3,ch.z+.9),(2.6,1.4,ch.z+1.6));p.limb((2.65,1.4,ch.z+1.62),(3.15,1.45,ch.z+1.8),.1)     # "that way!"
        z=ch.z-1.0;arm(-1,(-.1,-1.65,z+.2),(1.05,-1.25,z+.1));rifle((-.15,-1.25,z-.05),(3.3,-1.2,z+.2),mag=1)
        for s in(-1,1):
            for i in range(3):g.box(sh+V((.18,s*(1.06+i*.02),-.35-i*.24)),(.62-i*.08,.5,.11),rot=(s*.12,0,0),bev=.02,m=GD())            # gold stripes, both sleeves
    elif kind=='para':
        z=ch.z-.35;y=-.35
        arm(-1,(-.1,-1.5,z-.2),(.75,y-.1,z-.05)); arm(1,(1.4,1.05,z-.3),(2.05,y+.1,z+.05));rifle((-.35,y-.25,z-.05),(3.2,y+.35,z+.1),mag=1)
    elif kind=='sniper':
        # upright, the long rifle held low across him, as drawn
        z=ch.z-.75
        arm(-1,(-.35,-1.5,z+.15),(.65,-.75,z+.05)); arm(1,(1.25,1.2,z-.1),(2.1,.25,z-.35));rifle((-.7,-1.0,z+.42),(5.0,.95,z-1.0),scope=1)
    elif kind=='flamer':
        z=ch.z-.75;y=-.6
        arm(-1,(-.5,-1.55,z),(.6,y,z-.02)); arm(1,(1.35,1.0,z-.05),(2.05,y+.05,z+.1))
        g.limb((.3,y,z),(3.4,y,z+.14),.2,.16,m=k_);g.cyl((3.3,y,z+.14),(3.9,y,z+.18),.2,.32,m=k_,seg=14);g.box((.7,y,z-.35),(.24,.2,.5),bev=.04,m=k_);g.limb((2.1,y,z-.35),(2.1,y,z+.1),.12,m=k_)
        h=[V((.3,y,z-.05)),V((-.1,-1.1,z-.75)),V((-.8,-1.2,z-.9)),ch+V((-1.15,-.5,-1.15))]
        for u,w in zip(h,h[1:]):g.limb(u,w,.11,m=k_)
        fl=mat('glow','#d93a05',.5);g.sph((4.6,y,z+.28),.62,(1.2,1,1),m=fl,seg=14);g.cyl((4.9,y,z+.4),(6.3,y,z+1.0),.52,.02,m=fl,seg=12);g.cyl((3.85,y,z+.18),(4.15,y,z+.2),.24,.42,m=mat('glowy','#ffd24a',.5),seg=12)
    elif kind=='mortar':
        arm(-1,(.6,-1.2,ch.z-.2),(1.6,-.5,ch.z+.5)); arm(1,(.75,1.4,ch.z-.5),(1.5,.45,ch.z+.7))
        g.limb((1.55,-.15,ch.z+.6),(1.6,.2,ch.z+.95),.2,m=k_)                                                     # the bomb, about to drop
        g.cyl((2.0,-1.3,.3),(2.95,-1.3,4.3),.42,.4,m=k_,seg=18);g.cyl((2.85,-1.3,3.95),(2.97,-1.3,4.45),.5,m=k_,seg=18,bev=.03);g.cyl((1.95,-1.3,.12),(1.95,-1.3,.3),.95,m=k_,seg=20,bev=.05)
        g.cyl((2.45,-1.3,2.3),(2.56,-1.3,2.75),.47,m=GY(),seg=18)
        for s in(-1,1):g.limb((2.7,-1.3,3.2),(3.5,-1.3+s*.8,.2),.1,m=k_)
        g.box((-1.1,1.3,.5),(.95,.75,.6),bev=.06,m=WD())
    return two(name,p,g,m,.078*(1.06 if kind in('gunner','sarge') else 1))

def chute(name,m,cord):
    """what a dropped man or crate hangs under (v118): eight gores of cloth, scalloped, on cords.
    The origin is the point the cords meet, and the canopy is one tile across."""
    p=Part();G=8;n=6;q=5;vs=[];R=.5;H=.62
    for j in range(q+1):
        t=j/q*1.36
        for i in range(G*n):
            a=i/(G*n)*2*math.pi;b=abs(math.sin(a*G/2));r=R*math.sin(t)/math.sin(1.36)*(.955+.045*b)
            vs.append((math.cos(a)*r,math.sin(a)*r,H+.3*math.cos(t)-(0 if j<q else .035*(1-b))))
    N=G*n;fs=[(j*N+i,(j+1)*N+i,(j+1)*N+(i+1)%N,j*N+(i+1)%N) for j in range(1,q) for i in range(N)]+[(N+i,N+(i+1)%N,0) for i in range(N)]
    me=bpy.data.meshes.new('silk');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('silk',me);bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active=o;bpy.ops.object.select_all(action='DESELECT');o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.delete_loose();bpy.ops.mesh.select_all(action='SELECT');bpy.ops.mesh.normals_make_consistent(inside=False);bpy.ops.object.mode_set(mode='OBJECT')
    sd=o.modifiers.new('s','SOLIDIFY');sd.thickness=.018;me.materials.append(m);p.o.append(o)
    for i in range(G):a=i/G*2*math.pi;p.cyl((0,0,0),(math.cos(a)*R*.95,math.sin(a)*R*.95,H+.02),.006,m=cord,seg=5)
    return p.join(name)

# ---------------------------------------------------------------- vehicles
def wheels(p,xs,y0,y1,r,m,bolts=0):
    for s in(-1,1):
        for x in xs:
            p.cyl((x,s*y0,r),(x,s*y1,r),r,m=K(),bev=r*.22,seg=20);p.cyl((x,s*(y1-.08),r),(x,s*(y1+.03),r),r*.5,m=m,bev=.03,seg=14);p.cyl((x,s*(y1+.02),r),(x,s*(y1+.07),r),r*.17,m=DK(),seg=8)
            for k in range(12):a=k*math.pi/6;p.box((x+math.cos(a)*r*.97,s*(y0+y1)/2,r+math.sin(a)*r*.97),(r*.12,(y1-y0)*.92,r*.24),rot=(0,-a,0),bev=0,m=K())      # tread blocks
            for k in range(bolts):p.box((x+math.cos(k*1.257)*r*.32,s*(y1+.04),r+math.sin(k*1.257)*r*.32),(.08,.05,.08),bev=0,m=DK())
def tracks(p,L,h,w,y,zc,link=.42):
    r=h/2;st=L-2*r;per=2*st+2*math.pi*r;n=int(per/link)
    for i in range(n):
        t=i/n*per
        if t<st:x,z,a=-st/2+t,zc+r,0
        elif t<st+math.pi*r:q=(t-st)/r;x,z,a=st/2+math.sin(q)*r,zc+math.cos(q)*r,q
        elif t<2*st+math.pi*r:x,z,a=st/2-(t-st-math.pi*r),zc-r,math.pi
        else:q=(t-2*st-math.pi*r)/r;x,z,a=-st/2-math.sin(q)*r,zc-math.cos(q)*r,math.pi+q
        p.box((x,y,z),(link*.86,w,.15),rot=(0,a,0),bev=.03,m=K(),n=1)
        p.box((x+math.sin(a)*.1,y,z+math.cos(a)*.1),(link*.26,w*.92,.12),rot=(0,a,0),bev=0,m=K())
def wheelrun(p,xs,y,s,z,r,m,w=.36):
    for x in xs:p.cyl((x,y-w,z),(x,y+s*w,z),r,m=m,bev=.05,seg=18);p.cyl((x,y+s*(w-.02),z),(x,y+s*(w+.05),z),r*.42,m=m,seg=10)
def tank_like(name,m,md,big=False):
    p=Part();w=1.12 if big else 1
    for s in(-1,1):
        y=s*1.62*w;tracks(p,6.6,1.5,.85*w,y,.9)
        wheelrun(p,[-2.25+i*.9 for i in range(6)],y,s,.6,.4,md);wheelrun(p,(-2.55,2.55),y,s,.92,.5,md)
        p.box((-.05,y,1.86),(6.1,1.0*w,.1),bev=.04,m=m);p.box((3.1,y,1.68),(.7,1.0*w,.08),rot=(0,.6,0),bev=.03,m=m)
        if big:                                                       # bolted side armour
            for i in range(4):p.box((-2.35+i*1.55,y+s*.6,1.35),(1.47,.1,.95),bev=.04,m=m);[p.cyl((-2.35+i*1.55+dx,y+s*.64,1.35+dz),(-2.35+i*1.55+dx,y+s*.7,1.35+dz),.06,m=md,seg=6) for dx in(-.58,.58) for dz in(-.32,.32)]
        for x,l in((-2.2,1.05),(-.95,1.0),(.55,1.3)):p.box((x,y,2.06),(l,.7,.34),bev=.06,m=m);p.box((x,y,2.25),(l*.98,.72,.05),bev=.02,m=md)
        p.cyl((-3.3,s*.75,1.7),(-2.7,s*.75,1.7),.17 if big else .14,m=md,seg=12)
        p.limb((-1.7,s*1.02*w,2.3),(1.1,s*1.02*w,2.3),.035,m=md)                                         # tow cable
    p.prism([(-3.1,.55),(2.5,.45),(3.35,1.15),(1.95,2.15),(-2.7,2.15),(-3.2,1.6)],-1.2*w,1.2*w,bev=.1,m=m)
    for s in(-1,1):p.cyl((2.72,s*.85,1.78),(3.0,s*.85,1.85),.17,m=m,seg=12);p.box((3.18,s*.75,.98),(.28,.14,.28),bev=.04,m=md)
    p.box((2.5,.45,1.9),(.6,.7,.1),rot=(0,.62,0),bev=.04,m=m);p.sph((2.62,-.45,1.72),.22,m=m,seg=12)
    if big:p.cyl((2.6,-.45,1.75),(3.6,-.45,1.86),.12,m=m);p.cyl((3.5,-.45,1.85),(3.8,-.45,1.89),.14,.21,m=m)       # hull flamer
    else:p.cyl((2.65,-.45,1.75),(3.25,-.45,1.85),.06,m=m)
    for i in range(9):p.box((-2.5+i*.14,0,2.18),(.06,1.7,.08),bev=0,m=md,n=1)                                     # engine louvres
    for i in range(3):p.box((2.95,-.3+i*.32,1.5),(.34,.26,.1),rot=(0,.62,0),bev=.03,m=md)
    sc=.158*(1.13 if big else 1);hull=p.join(name+'_hull',scale=sc)
    # the turret: a round-shouldered casting, as drawn, with hard plates bolted on
    p=Part();out=[(1.5*math.cos(a)-.15,1.22*math.sin(a)) for a in [i*2*math.pi/20 for i in range(20)]] if not big else [(1.75*math.cos(a)-.2,1.42*math.sin(a)) for a in [i*2*math.pi/20 for i in range(20)]]
    vs=[];ks=[(2.2,.95),(2.45,1.04),(2.8,1.0),(3.1,.82),(3.22,.6)] if not big else [(2.2,.96),(2.5,1.05),(2.95,1.0),(3.28,.8),(3.38,.6)]
    for z,k in ks:vs+=[(x*k,y*k,z) for x,y in out]
    n=len(out);fs=[tuple(reversed(range(n))),tuple(range(4*n,5*n))]
    for r in range(4):fs+=[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for i in range(n)]
    me=bpy.data.meshes.new('t');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o);me.materials.append(m);p.o.append(o)
    p.cyl((-.1,0,2.05),(-.1,0,2.3),1.05*w,m=md,seg=28);g=1.3 if big else 1
    p.box((1.35,0,2.72),(.6,1.0*g,.72),bev=.12,m=m);p.cyl((1.6,0,2.75),(2.5,0,2.77),.22*g,.18*g,m=m,seg=18);p.cyl((2.3,0,2.77),(4.4+big*.7,0,2.83),.135*g,.12*g,m=m,seg=16);p.cyl((3.5,0,2.8),(3.85,0,2.81),.17*g,m=m,seg=16,bev=.03);p.cyl((4.3+big*.7,0,2.83),(4.75+big*.8,0,2.84),.2*g,m=m,seg=16,bev=.03);p.cyl((4.74+big*.8,0,2.84),(4.77+big*.8,0,2.84),.11*g,m=md,seg=12)
    p.cyl((-.55,.45,3.1),(-.55,.45,3.42),.44,m=m,bev=.05,seg=20);p.cyl((-.55,.45,3.4),(-.55,.45,3.5),.34,m=md,bev=.03,seg=18);p.cyl((-.45,-.5,3.1),(-.45,-.5,3.32+big*.08),.33,m=m,bev=.04,seg=18)
    p.cyl((-.3,.45,3.66),(1.0,.45,3.72),.05,m=m,seg=8);p.box((-.25,.45,3.66),(.55,.13,.18),bev=.03,m=m);p.cyl((-.3,.45,3.4),(-.3,.45,3.66),.05,m=m,seg=8)
    p.box((-1.85-big*.25,0,2.75),(.55,1.5*w,.5),bev=.06,m=m);p.cyl((-1.85-big*.25,-.65,3.08),(-1.85-big*.25,.65,3.08),.13,m=md,seg=12);p.cyl((-1.3,-.7,3.0),(-1.35,-.75,4.8),.035,.02,m=md,seg=6)
    for s in(-1,1):[p.box((.1+dx,s*(1.22 if not big else 1.43),2.62),(.5,.07,.36),rot=(0,0,-s*dx*.28),bev=.03,m=m) for dx in(-.3,.3)]        # spare links on the cheeks
    return hull,p.join(name+'_turret',scale=sc)
def jeep(name,m,md):
    p=Part();k_=K()
    p.prism([(-2.1,.75),(2.1,.75),(2.15,1.5),(.55,1.72),(.4,1.55),(-.1,1.0),(-.6,1.0),(-.75,1.6),(-2.15,1.6)],-.95,.95,bev=.07,m=m)
    p.box((1.35,0,1.68),(1.45,1.3,.16),bev=.05,m=m);wheels(p,(-1.35,1.4),.85,1.26,.62,m,5)
    for s in(-1,1):
        p.box((1.45,s*1.08,1.42),(1.5,.48,.08),bev=.03,m=m);p.box((2.1,s*1.05,1.25),(.35,.45,.08),rot=(0,.8,0),bev=.03,m=m)
        p.box((-1.4,s*1.0,1.5),(1.4,.35,.08),bev=.03,m=m);p.cyl((2.1,s*.62,1.32),(2.22,s*.62,1.32),.16,m=GL(),seg=14)
        p.box((-.25,s*.45,1.3),(.7,.62,.16),bev=.05,m=k_);p.box((-.62,s*.45,1.72),(.14,.62,.8),rot=(0,-.15,0),bev=.05,m=k_);p.limb((.5,s*.85,1.7),(.35,s*.85,2.5),.05,m=m)
    for i in range(7):p.box((2.17,-.42+i*.14,1.15),(.06,.05,.5),bev=0,m=md,n=1)
    p.box((.43,0,2.12),(.04,1.62,.7),rot=(0,-.19,0),bev=0,m=GL());p.limb((.35,-.85,2.5),(.35,.85,2.5),.05,m=m);p.limb((.5,-.85,1.75),(.5,.85,1.75),.05,m=m);p.box((2.32,0,.85),(.14,2.0,.2),bev=.04,m=k_);p.cyl((.05,.45,1.75),(-.05,.45,1.85),.25,m=k_)
    driver(p,-.3,.45,1.35,m)
    p.cyl((-1.3,0,1.2),(-1.3,0,2.7),.09,m=k_);p.box((-1.15,0,2.82),(1.0,.26,.3),bev=.04,m=k_);p.cyl((-.75,0,2.85),(1.15,0,2.9),.11,m=k_,seg=12);p.cyl((.95,0,2.89),(1.2,0,2.9),.16,m=k_,seg=12);p.box((-1.2,.28,2.78),(.35,.28,.3),bev=.04,m=k_)
    p.cyl((-2.2,.25,1.35),(-2.42,.25,1.35),.5,m=k_,bev=.1,seg=18);p.box((-2.3,-.6,1.3),(.25,.4,.6),bev=.05,m=md);p.star((1.35,0,1.78),.46,h=.05,rot=(0,0,-math.pi/2),m=WH())
    return p.join(name,scale=.15)
def driver(p,x,y,z,m,k=1):
    """a seated crewman, helmet up"""
    p.limb((x,y,z),(x+.05*k,y,z+.75*k),.27*k,.31*k,m=m);p.sph((x+.1*k,y,z+1.2*k),.2*k,m=m,seg=12);p.sph((x+.07*k,y,z+1.3*k),.3*k,(1.1,1,.8),m=m,seg=14)
    for s in(-1,1):p.limb((x,y+s*.33*k,z+.7*k),(x+.55*k,y+s*.22*k,z+.55*k),.1*k,m=m)
def cab(p,m,md):
    """the lorry front every truck shares: chassis, cab, bonnet, wheels"""
    k_=K();p.box((0,0,.82),(4.6,1.0,.2),bev=.04,m=k_)
    p.prism([(.75,.9),(2.35,.9),(2.35,1.62),(1.75,1.75),(1.5,2.5),(.75,2.5)],-.92,.92,bev=.08,m=m);p.box((1.655,0,2.13),(.06,1.6,.66),rot=(0,-.32,0),bev=.015,m=GL())
    for s in(-1,1):p.box((1.12,s*.925,2.12),(.5,.04,.46),bev=.01,m=GL());p.cyl((2.33,s*.68,1.25),(2.42,s*.68,1.25),.15,m=GD(),seg=12);p.box((1.8,s*1.0,1.33),(1.1,.34,.08),bev=.03,m=m);p.box((.9,s*1.02,1.5),(.05,.04,.8),bev=0,m=md)
    p.box((1.72,0,1.72),(.05,1.5,.04),bev=0,m=md);wheels(p,(-1.55,-.5,1.75),.75,1.18,.58,m)
    for i in range(7):p.box((2.36,-.42+i*.14,1.2),(.06,.06,.45),bev=0,m=k_,n=1)
    p.box((2.48,0,.75),(.13,1.9,.22),bev=.03,m=k_);p.cyl((.66,-.8,1.6),(.66,-.8,2.75),.07,m=k_,seg=10)
def truck(name,m,md):
    p=Part();cab(p,m,md);p.box((-.95,0,1.05),(3.0,1.8,.12),bev=.03,m=md)
    for s in(-1,1):
        p.box((-.95,s*.95,1.6),(3.0,.09,1.1),bev=.03,m=m);p.box((-.95,s*.96,2.16),(3.05,.16,.09),bev=.03,m=m)
        for i in range(6):p.box((-2.35+i*.56,s*1.02,1.6),(.09,.08,1.05),bev=.015,m=m,n=1)
    p.box((.52,0,1.7),(.1,1.9,1.3),bev=.03,m=m);p.box((-2.42,0,1.5),(.1,1.85,.9),rot=(0,-.12,0),bev=.03,m=m);p.box((.75,0,2.4),(.55,1.9,.08),bev=.03,m=m)
    for x,y in((-1.9,-.35),(-1.5,.3),(-1.35,-.45),(-.95,.05),(-1.75,.6)):p.sph((x,y,1.16),.2,(1,1,.75),m=GD(),seg=10)                       # the gold scrap in the bed, as drawn
    return p.join(name,scale=.15)
def load(name,ml):
    """what sits in the dump bed: white here, coloured by the game (plastic or battery)"""
    p=Part();R=random.Random(3)
    for i in range(18):p.box((-2.0+(i%5)*.52,-.55+(i%3)*.52,1.35+R.random()*.35+(.3 if 4<i<11 else 0)),(.5,.4,.34),rot=(R.random(),R.random(),R.random()*3),bev=.05,m=ml,n=1)
    return p.join(name,scale=.15)
def medic(name,m,md,mw,mr):
    p=Part();cab(p,m,md);p.box((-.95,0,1.98),(3.05,1.95,1.75),bev=.1,m=mw,n=3);p.box((-.95,0,1.14),(3.08,1.99,.26),bev=.03,m=m);p.box((-.95,0,2.86),(3.0,1.7,.06),bev=.02,m=mw)
    for x in(-1.95,.05):p.box((x,0,2.87),(.04,1.72,.05),bev=0,m=GY())
    for s in(-1,1):p.box((-.95,s*.985,2.05),(1.1,.04,.34),bev=0,m=mr);p.box((-.95,s*.986,2.05),(.34,.04,1.1),bev=0,m=mr)
    p.box((-.95,0,2.9),(1.25,.4,.04),bev=0,m=mr);p.box((-.95,0,2.901),(.4,1.25,.04),bev=0,m=mr)
    p.box((-2.49,0,1.95),(.04,.05,1.5),bev=0,m=md)
    for s in(-1,1):p.box((-2.49,s*.45,2.35),(.04,.5,.34),bev=0,m=GL())
    p.cyl((1.1,0,2.5),(1.1,0,2.72),.18,m=mr,seg=12,bev=.03);return p.join(name,scale=.15)
def cmdtruck(name,m,md,ml):
    p=Part();cab(p,m,md);p.box((-.95,0,1.92),(3.05,1.95,1.75),bev=.1,m=m,n=3);w=WH()
    for s in(-1,1):
        for x in(-1.9,-1.1,-.3):p.box((x,s*.98,2.2),(.5,.03,.38),bev=0,m=GL())
        p.box((-.95,s*.985,1.5),(2.9,.04,.08),bev=0,m=md)
    p.box((-1.75,.25,2.84),(.95,.75,.1),bev=.03,m=K())                                            # roof hatch
    for i,(x,h) in enumerate(((-2.2,2.7),(-1.75,2.4),(-1.3,2.1))):p.cyl((x,-.72,2.75),(x-.05,-.76,2.75+h),.055,.04,m=w,seg=8);p.sph((x-.05,-.76,2.75+h),.085,m=w,seg=8);p.cyl((x,-.72,2.75),(x,-.72,2.95),.1,m=K(),seg=10)
    dish(p,(-.25,.1,3.05),.72,w,.55);p.cyl((-.3,.1,2.78),(-.3,.1,3.1),.09,m=K(),seg=10)
    p.box((.45,.6,2.88),(.3,.3,.18),bev=.04,m=K());return p.join(name,scale=.16)
def dish(p,c,r,m,tilt=.5,yaw=0,depth=.32,seg=22,arm=None):
    """a thin parabolic reflector looking up and along +x"""
    M=Matrix.Rotation(yaw,3,'Z')@Matrix.Rotation(-tilt-math.pi/2+math.pi/2,3,'Y');n=seg;rows=5;vs=[];fs=[]
    for side in(0,1):
        for i in range(rows+1):
            q=i/rows
            for k in range(n):a=k*2*math.pi/n;vs.append(tuple(V(c)+M@V((r*depth*q*q-side*.06*r,math.cos(a)*r*q,math.sin(a)*r*q))))
    for side in(0,1):
        o=side*(rows+1)*n
        for i in range(rows):
            for k in range(n):t=(o+i*n+k,o+i*n+(k+1)%n,o+(i+1)*n+(k+1)%n,o+(i+1)*n+k);fs.append(t if side==0 else t[::-1])
    e=rows*n;e2=(rows+1)*n+rows*n
    for k in range(n):fs.append((e+k,e+(k+1)%n,e2+(k+1)%n,e2+k))
    me=bpy.data.meshes.new('d');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('d',me);bpy.context.collection.objects.link(o);me.materials.append(m);p.o.append(o)
    f=V(c)+M@V((r*.85,0,0));p.sph(f,r*.09,m=arm or GY(),seg=8)
    for a in(1.57,3.67,5.76):p.cyl(V(c)+M@V((r*depth*.8,math.cos(a)*r*.85,math.sin(a)*r*.85)),f,r*.022,m=arm or GY(),seg=5)
def aatruck(name,m,md):
    p=Part();k_=K();cab(p,m,md);p.box((-.95,0,1.08),(3.05,1.95,.18),bev=.04,m=m);p.cyl((-.95,0,1.1),(-.95,0,1.4),.75,m=k_,seg=24)
    for s in(-1,1):p.box((-2.25,s*.72,1.32),(.4,.42,.32),bev=.04,m=m);p.box((-2.47,s*.72,1.36),(.06,.3,.2),bev=0,m=GD());p.box((.4,s*.6,1.42),(.26,.6,.5),bev=.04,m=m)
    p.star((1.12,0,2.53),.34,h=.04,rot=(0,0,-math.pi/2),m=WH())
    hull=p.join(name+'_hull',scale=.158);p=Part()
    # four long black tubes on a tilting cradle, red noses showing: the drawing's rack, stood up
    e=.24;d=V((math.cos(e),0,math.sin(e)));u=V((-math.sin(e),0,math.cos(e)));c=V((.1,0,2.05));R=(0,-e,0)
    p.cyl((0,0,1.4),(0,0,1.62),.6,m=m,seg=24)
    for s in(-1,1):p.prism([(-.55,1.55),(.5,1.55),(.3,2.1),(-.35,2.1)],s*.86-.05,s*.86+.05,bev=.02,m=m)
    p.box(c-u*.2,(2.2,1.7,.1),rot=R,bev=.02,m=m)
    for i in range(4):
        q=c+V((0,-.63+i*.42,0))+u*.06;p.cyl(q-d*1.45,q+d*1.35,.195,m=k_,seg=16);p.cyl(q+d*1.2,q+d*1.38,.215,m=k_,seg=16);p.cyl(q-d*1.5,q-d*1.3,.215,m=k_,seg=16)
        p.cyl(q+d*1.36,q+d*1.5,.15,m=RD(),seg=14);p.cyl(q+d*1.5,q+d*1.95,.15,.015,m=RD(),seg=14)
    for x in(-.8,.6):p.box(c+d*x+u*.28,(.12,1.75,.06),rot=R,bev=.01,m=m)
    p.cyl((-.75,0,1.6),(-.95,0,2.55),.07,m=k_,seg=10);dish(p,(-.98,0,2.75),.46,WH(),.35);t=p.join(name+'_turret',scale=.158);return hull,t
def arty(name,m,md):
    p=Part();k_=K()
    for s in(-1,1):
        tracks(p,5.6,1.25,.7,s*1.3,.75);wheelrun(p,[-1.9+i*.95 for i in range(5)],s*1.3,s,.5,.36,md,.3)
        p.box((0,s*1.3,1.52),(5.3,.85,.08),bev=.03,m=m)
    p.box((-.1,0,1.15),(5.0,1.9,.75),bev=.07,m=m);p.prism([(1.0,1.45),(2.7,1.45),(2.7,1.9),(2.2,2.45),(1.0,2.45)],-.95,.95,bev=.07,m=m);p.box((2.47,0,2.18),(.05,1.5,.5),rot=(0,-.74,0),bev=0,m=GL())
    for s in(-1,1):p.box((1.6,s*.955,2.1),(.7,.03,.36),bev=0,m=GL());p.cyl((2.7,s*.75,1.65),(2.76,s*.75,1.65),.12,m=GD(),seg=10)
    # the black launch box: six big rockets in it, orange noses out, exactly as drawn
    e=.42;d=V((math.cos(e),0,math.sin(e)));u=V((-math.sin(e),0,math.cos(e)));c0=V((-.95,0,2.6));R=(0,-e,0);p.cyl((-1.1,0,1.4),(-1.1,0,2.0),.6,m=m,seg=24)
    for s in(-1,1):p.box(V((-1.0,s*.98,2.1)),(.6,.1,.95),bev=.03,m=m)
    p.box(c0,(2.5,1.8,1.25),rot=R,bev=.05,m=k_)
    for x in(-.9,.1,1.05):p.box(c0+d*x,(.08,1.86,1.31),rot=R,bev=.01,m=DK())
    for i in range(3):
        for k in(-1,1):q=c0+V((0,-.57+i*.57,0))+u*(k*.3);p.cyl(q+d*1.2,q+d*1.42,.25,m=k_,seg=16);p.cyl(q+d*1.36,q+d*1.5,.19,m=OR(),seg=14);p.cyl(q+d*1.5,q+d*1.95,.19,.02,m=OR(),seg=14)
    p.cyl((-2.4,-.7,1.5),(-2.45,-.75,3.6),.04,.025,m=k_,seg=6);return p.join(name,scale=.17)
def bike(name,m,md):
    p=Part();k_=K()
    for x in(-1.05,1.15):
        bpy.ops.mesh.primitive_torus_add(location=(x,0,.62),rotation=(math.pi/2,0,0),major_radius=.5,minor_radius=.15,major_segments=24,minor_segments=8);p._add(bpy.context.object,k_)
        p.cyl((x,-.1,.62),(x,.1,.62),.13,m=GY(),seg=10)
        for k in range(6):a=k*math.pi/3;p.cyl((x,0,.62),(x+math.cos(a)*.42,0,.62+math.sin(a)*.42),.025,m=GY(),seg=5)
    p.box((0,0,.75),(.8,.36,.5),bev=.08,m=k_);p.sph((.25,0,1.28),.32,(1.6,.7,.72),m=m);p.box((-.6,0,1.25),(1.0,.36,.14),bev=.05,m=k_)
    p.box((-1.05,0,1.2),(.9,.26,.05),rot=(0,.1,0),bev=.02,m=m);p.box((1.15,0,1.2),(.85,.24,.05),bev=.02,m=m)
    for s in(-1,1):p.limb((1.15,s*.17,.62),(.75,s*.17,1.6),.055,m=GY());p.limb((.7,s*.12,1.62),(.55,s*.58,1.72),.05,m=k_);p.box((-1.1,s*.34,.98),(.7,.24,.48),bev=.06,m=m);p.cyl((-.2,s*.28,.42),(-1.5,s*.3,.47),.07,m=GY(),seg=8)
    p.cyl((.95,0,1.42),(1.1,0,1.42),.17,m=GL(),seg=12);p.cyl((.45,-.3,1.35),(1.6,-.3,1.38),.07,m=k_,seg=8)
    p.limb((-.4,0,1.4),(-.1,0,2.2),.28,.32,m=m);p.sph((.1,0,2.68),.22,m=m,seg=12);p.sph((.06,0,2.78),.33,(1.1,1,.8),m=m,seg=14)
    for s in(-1,1):p.limb((-.1,s*.33,2.12),(.25,s*.5,1.85),.11,m=m);p.limb((.25,s*.5,1.85),(.55,s*.47,1.74),.09,m=m);p.limb((-.35,s*.22,1.32),(.3,s*.38,1.05),.16,m=m);p.limb((.3,s*.38,1.05),(.05,s*.38,.42),.12,m=m)
    return p.join(name,scale=.17)
def apc(name,m,md):
    p=Part();k_=K()
    for s in(-1,1):
        tracks(p,6.0,1.3,.75,s*1.42,.78);wheelrun(p,[-2.0+i*1.0 for i in range(5)],s*1.42,s,.55,.4,md,.32)
        p.box((0,s*1.5,1.6),(5.6,.75,.1),bev=.03,m=m)
        for i in range(4):p.box((-1.9+i*1.1,s*1.62,2.05),(.44,.05,.16),bev=0,m=k_)
        for i in range(8):p.cyl((-2.5+i*.62,s*1.6,2.45),(-2.5+i*.62,s*1.66,2.45),.05,m=md,seg=6)
    p.prism([(-2.8,.6),(2.4,.6),(3.05,1.3),(1.9,2.6),(-2.8,2.6)],-1.62,1.62,bev=.1,m=m,n=3)
    p.box((2.52,0,1.93),(.1,1.5,.75),rot=(0,-.72,0),bev=.03,m=m)
    for s in(-1,1):p.cyl((2.8,s*1.15,1.5),(2.95,s*1.15,1.5),.15,m=GD(),seg=12);p.box((2.33,s*1.1,2.22),(.05,.42,.2),rot=(0,-.72,0),bev=0,m=k_)
    # two round roof hatches down the middle and a white star on the bow, as drawn
    for x in(-1.5,.3):p.cyl((x,0,2.58),(x,0,2.76),.68,m=m,bev=.05,seg=26);p.cyl((x,0,2.74),(x,0,2.8),.56,m=md,bev=.02,seg=26);p.box((x-.1,0,2.84),(.4,.1,.07),bev=.02,m=k_)
    for x in(-2.3,-.6,1.2):p.box((x,0,2.605),(.05,3.0,.03),bev=0,m=md)
    p.star((1.52,0,2.62),.42,h=.05,rot=(0,0,-math.pi/2),m=WH())
    p.cyl((.75,.75,2.6),(.75,.75,2.95),.09,m=k_,seg=8);p.box((.85,.75,3.02),(.75,.18,.22),bev=.03,m=k_);p.cyl((1.2,.75,3.04),(2.3,.75,3.1),.08,m=k_,seg=10)
    p.box((-2.86,0,1.6),(.08,2.0,1.6),bev=.03,m=m);p.box((-2.91,0,1.6),(.05,.06,1.4),bev=0,m=md);p.cyl((-2.4,-1.2,2.6),(-2.45,-1.25,4.4),.04,.025,m=k_,seg=6)
    return p.join(name,scale=.165)
# ---------------------------------------------------------------- aircraft (built around the hull centre; the game lifts them)
def skids(p,L=1.5,y=.8,z=.32):
    k_=K()
    for s in(-1,1):
        p.limb((L,s*y,z),(-L,s*y,z),.065,m=k_);p.limb((L,s*y,z),(L+.35,s*y,z+.2),.065,m=k_)
        for x in(.7,-.8):p.limb((x,s*.45,1.1),(x,s*y,z),.055,m=k_)
def pod(p,x,y,z,r,L,tip,m,n=4):
    """a rocket pod: black tube cluster, warheads standing proud of the mouth"""
    p.cyl((x-L/2,y,z),(x+L/2,y,z),r,m=m,bev=.05,seg=16);p.cyl((x-L/2-.18,y,z),(x-L/2,y,z),r*.55,r,m=m,seg=16)
    for i in range(n):
        a=i*2*math.pi/n+math.pi/4;c=V((x+L/2,y+math.cos(a)*r*.5,z+math.sin(a)*r*.5)) if n>1 else V((x+L/2,y,z));q=r*.33 if n>1 else r*.72
        p.cyl(c-V((.05,0,0)),c+V((.1,0,0)),q,m=tip,seg=12);p.cyl(c+V((.1,0,0)),c+V((.1+q*2.2,0,0)),q,q*.12,m=tip,seg=12)
def tailrotor(p,x,y,z,r):
    """a real two-blade tail rotor on a grey hub"""
    p.sph((x,y,z),r*.24,m=GY(),seg=10)
    for k in range(2):a=.7+k*math.pi/2;c,s=math.cos(a),math.sin(a);p.box((x,y+.06,z),(r*2,.04,r*.17),rot=(0,a,0),bev=0,m=K())
def heli(name,m,md,kind='heli'):
    """The drawing's helicopter: an egg of a cabin with a light-blue nose, a thin
    boom, a small tail rotor. The Apache is the same hull with rocket pods; the
    Choktaw and the Firebomb are the fat one with stores either side."""
    p=Part();k_=K();g=GL();fat=kind in('choktaw','firebomb')
    if fat:
        S=[(2.55,1.35,.12,.12,2),(2.42,1.4,.5,.42,2.2),(2.1,1.48,.82,.68,2.3),(1.5,1.6,1.05,.9,2.5),(.6,1.7,1.14,1.0,2.7),(-.4,1.75,1.12,1.0,2.7),(-1.2,1.85,.92,.82,2.5),(-1.8,2.0,.6,.55,2.2),(-2.3,2.1,.4,.38,2),(-4.3,2.4,.22,.22,2),(-4.75,2.46,.15,.15,2)]
        p.loft(S,m,28,g,lambda i,a:2<=i<=4 and 12<(a if a<90 else 180-a)<90)
    else:
        S=[(2.35,1.45,.1,.1,2),(2.24,1.5,.38,.32,2.1),(1.95,1.58,.62,.54,2.2),(1.4,1.68,.82,.75,2.3),(.6,1.76,.9,.86,2.5),(-.3,1.8,.86,.84,2.5),(-1.0,1.9,.66,.66,2.3),(-1.6,2.02,.4,.42,2),(-2.2,2.12,.27,.28,2),(-4.1,2.36,.15,.16,2),(-4.6,2.42,.11,.11,2)]
        p.loft(S,m,28,g,lambda i,a:1<=i<=3 and 8<(a if a<90 else 180-a)<90)
    W=1.13 if fat else .9
    p.box((1.62,0,2.02 if not fat else 2.0),(1.3,.05,1.0 if not fat else 1.15),rot=(0,.55,0),bev=.01,m=m)                       # windscreen post
    p.box((-.35,0,2.62+fat*.16),(1.7,.72,.4),bev=.08,m=m);p.cyl((-1.25,.22,2.6+fat*.1),(-1.55,.22,2.62+fat*.1),.13,m=k_,seg=12);p.cyl((-1.25,-.22,2.6+fat*.1),(-1.55,-.22,2.62+fat*.1),.13,m=k_,seg=12)
    p.cyl((-.3,0,2.7),(-.3,0,3.25),.08,m=k_,seg=12);skids(p,1.4,.78+fat*.1)
    for s in(-1,1):
        p.box((.15,s*W*.985,1.95),(.85,.05,.55),bev=.02,m=g if not fat else k_);p.box((-.42,s*W*.97,1.7),(.04,.06,1.05),bev=0,m=md);p.box((.68,s*W*.975,1.7),(.04,.06,1.0),bev=0,m=md)
    # fin and tailplane
    t=-4.45;p.prism([(t+.35,2.3),(t-.2,3.25+fat*.15),(t-.5,3.25+fat*.15),(t-.35,2.3)],-.05,.05,bev=.02,m=m);p.box((t+.7,0,2.36),(.38,1.25,.05),bev=.02,m=m);tailrotor(p,t-.3,.1,3.0,.46)
    if fat:
        for x in(-2.7,-3.3,-3.9):p.cyl((x-.05,0,2.12-(x+2.3)*.15),(x+.05,0,2.11-(x+2.3)*.15),.42+(x+2.3)*.09,m=k_,seg=16)     # the ringed boom
    if kind=='apache':
        for s in(-1,1):p.box((-.2,s*1.1,1.5),(.7,1.1,.09),bev=.03,m=m);pod(p,-.1,s*1.45,1.34,.24,1.25,OR(),k_)
        p.cyl((1.5,0,1.0),(1.5,0,.75),.16,m=k_,seg=12);p.cyl((1.3,0,.72),(2.6,0,.66),.07,m=k_,seg=10)
    elif kind=='choktaw':
        for s in(-1,1):p.box((-.1,s*1.45,1.5),(.7,.95,.1),bev=.03,m=m);pod(p,0,s*1.5,1.22,.3,1.5,RD(),k_);pod(p,0,s*2.05,1.36,.24,1.3,RD(),k_)
    elif kind=='firebomb':
        for s in(-1,1):
            p.box((-.1,s*1.45,1.5),(.7,.95,.1),bev=.03,m=m)
            for y,z in((1.45,1.2),(1.98,1.34)):p.cyl((-.75,s*y,z),(.45,s*y,z),.27,m=k_,bev=.04,seg=16);p.cyl((.4,s*y,z),(.75,s*y,z),.22,m=OR(),seg=16);p.sph((.75,s*y,z),.22,(1.5,1,1),m=OR(),seg=16);p.cyl((-1.0,s*y,z),(-.72,s*y,z),.12,.22,m=OR(),seg=12)
    else:
        for s in(-1,1):p.limb((-.1,s*.75,1.3),(-.1,s*1.1,1.3),.05,m=k_);p.cyl((-.2,s*1.1,1.3),(.95,s*1.1,1.3),.07,m=k_,seg=10)
    return p.join(name,scale=.17)
def chinook(name,m,md):
    p=Part();k_=K();g=GL()
    S=[(3.75,1.6,.18,.16,2.2),(3.62,1.65,.5,.42,2.4),(3.25,1.75,.82,.7,2.8),(2.7,1.88,.98,.9,3.4),(1.6,1.95,1.02,.98,4),(-2.2,1.95,1.02,.98,4),(-2.9,2.1,.92,.82,3.6),(-3.6,2.35,.72,.52,3.2),(-4.0,2.45,.6,.38,3)]
    p.loft(S,m,28,g,lambda i,a:1<=i<=2 and 8<(a if a<90 else 180-a)<76)
    p.box((3.35,0,2.1),(.75,.05,.75),rot=(0,.6,0),bev=0,m=m)
    p.prism([(1.75,2.8),(3.0,2.75),(2.75,3.3),(1.95,3.3)],-.42,.42,bev=.1,m=m);p.prism([(-3.5,2.6),(-1.7,2.85),(-2.2,4.05),(-3.35,4.05)],-.38,.38,bev=.1,m=m)
    p.cyl((2.45,0,3.25),(2.45,0,3.65),.1,m=k_,seg=12);p.cyl((-2.8,0,4.0),(-2.8,0,4.55),.1,m=k_,seg=12)
    for s in(-1,1):
        p.box((-.1,s*1.12,1.35),(4.6,.4,.62),bev=.12,m=m);p.cyl((-3.15,s*.62,3.3),(-2.2,s*.62,3.3),.24,m=md,bev=.04,seg=14);p.cyl((-3.3,s*.62,3.3),(-3.1,s*.62,3.3),.17,m=k_,seg=12)
        for i in range(5):p.box((-1.75+i*.85,s*1.015,2.25),(.42,.05,.26),bev=.02,m=k_)                                    # the dark window slots
        for x in(2.0,-2.2):p.cyl((x,s*.7,.6),(x,s*.95,.6),.3,m=k_,bev=.05,seg=16);p.limb((x,s*.75,.6),(x,s*.75,1.1),.07,m=GY())
        for x in(-1.3,.1,1.4):p.box((x,s*.55,2.93),(.05,.9,.03),bev=0,m=md)
    p.star((-.05,0,2.94),.52,h=.05,rot=(0,0,-math.pi/2),m=WH());p.sph((-3.3,-.35,4.08),.1,m=RD(),seg=8)
    p.box((-3.75,0,1.95),(.75,1.25,.09),rot=(0,.6,0),bev=.02,m=md);return p.join(name,scale=.17)
def rotor(name,n=4,L=4.3):
    p=Part();k_=K();p.cyl((0,0,-.1),(0,0,.12),.2,m=k_,seg=14)
    for i in range(n):a=i*2*math.pi/n;p.box((math.cos(a)*L/2,math.sin(a)*L/2,.03),(L,.27,.05),rot=(.06,0,a),bev=.015,m=k_,n=1);p.box((math.cos(a)*.35,math.sin(a)*.35,.04),(.6,.14,.12),rot=(0,0,a),bev=.02,m=GY(),n=1)
    return p.join(name,scale=.17)
def balloon(name,m,md,ml):
    """the envelope in eight gores with a faint star, a wicker basket, nothing else"""
    p=Part();seg=48;rings=20;vs=[];C=6.2;pr=lambda t:(math.sin(t*math.pi*.93)*2.3*(1 if t<.5 else 1-(t-.5)*.3),C+math.cos(t*math.pi*.93)*2.45-max(0,t-.55)*1.2)
    for i in range(rings+1):
        r,z=pr(i/rings)
        for k in range(seg):a=k*2*math.pi/seg;g=1+.06*(abs(math.sin(a*4))**.5-.7);vs.append((math.cos(a)*r*g,math.sin(a)*r*g,z))
    fs=[(i*seg+k,(i+1)*seg+k,(i+1)*seg+(k+1)%seg,i*seg+(k+1)%seg) for i in range(rings) for k in range(seg)]
    me=bpy.data.meshes.new('e');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('e',me);bpy.context.collection.objects.link(o);me.materials.append(m);me.materials.append(md);p.o.append(o)
    for i,q in enumerate(me.polygons):
        if (i%seg)%6==0:q.material_index=1            # a dark seam at each gore
    r,z=pr(1);p.cyl((0,0,z-.1),(0,0,z+.16),r*1.06,m=md,seg=24)
    a=-1.2;p.star((math.cos(a)*2.2,math.sin(a)*2.2,C+.75),.6,rot=(math.pi/2-.3,0,a+math.pi/2),h=.36,m=WH())
    w=WK();p.box((0,0,1.25),(1.35,1.35,.95),bev=.06,m=w);p.box((0,0,1.74),(1.5,1.5,.14),bev=.05,m=WD());p.box((0,0,.8),(1.42,1.42,.1),bev=.03,m=WD())
    for k in range(4):
        for i in range(5):
            t=-.52+i*.26;c,s=((1,0),(0,1),(-1,0),(0,-1))[k];p.box((c*.68-s*t,s*.68+c*t,1.25),(.05 if c else .1,.05 if s else .1,.92),bev=0,m=WD())
    p.box((0,0,1.76),(1.2,1.2,.12),bev=0,m=K())
    for x in(-.62,.62):
        for y in(-.62,.62):q=r*.72;p.cyl((x,y,1.7),(math.copysign(q,x),math.copysign(q,y),z),.035,m=K(),seg=6)
    return p.join(name,scale=.2)
