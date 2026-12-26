"""Every unit in the U table as a moulded plastic toy (v116).
Units are built facing +X on a comfortable working scale and shrunk on join:
1.0 after the join is one map tile. Material 'team' is recoloured per army by
the game, 'teamd' is its darker companion (tyres, tracks, dark openings)."""
from kit import *

# ---------------------------------------------------------------- infantry
def soldier(name, kind, m, vox=.06):
    """One frozen pose per trade, the way the bagged toys come."""
    p=Part(); prone=kind=='sniper'
    if prone: return prone_sniper(name,m,vox)
    kneel=kind in('bazooka','mortar'); run=kind in('run','runner')
    p.cyl((0,0,0),(0,0,.32),2.05,1.85,seg=32).scale=(1.15,.85,1)
    if kneel:
        hip=V((-.2,0,2.55)); ch=V((-.05,0,4.5))
        p.limb(hip+V((.05,.42,0)),(1.35,.55,2.75),.6,.48); p.limb((1.35,.55,2.75),(1.25,.6,.7),.46,.36)
        p.limb(hip+V((0,-.42,0)),(.15,-.6,.8),.6,.46); p.limb((.15,-.6,.8),(-1.5,-.62,.65),.42,.34)
        p.box((1.5,.62,.52),(1.15,.55,.45),bev=.18); p.box((-1.7,-.62,.7),(.45,.5,.8),bev=.16)
    elif run:
        hip=V((0,0,4.0)); ch=V((.45,0,5.95))
        p.limb(hip+V((0,.4,0)),(1.0,.5,2.75),.6,.47); p.limb((1.0,.5,2.75),(.75,.55,.8),.44,.33)
        p.limb(hip+V((0,-.4,0)),(-.45,-.5,2.4),.6,.46); p.limb((-.45,-.5,2.4),(-1.55,-.5,1.15),.42,.32)
        p.box((.98,.55,.52),(1.2,.55,.45),bev=.18); p.box((-1.75,-.5,.8),(.55,.5,1.05),rot=(0,.5,0),bev=.16)
    else:
        hip=V((-.1,0,4.0)); ch=V((.05,0,5.95))
        p.limb(hip+V((0,.42,0)),(.6,.7,2.35),.6,.47); p.limb((.6,.7,2.35),(.65,.78,.75),.44,.34)
        p.limb(hip+V((0,-.42,0)),(-.6,-.62,2.3),.6,.47); p.limb((-.6,-.62,2.3),(-.95,-.7,.75),.44,.34)
        p.box((.9,.82,.52),(1.2,.55,.45),rot=(0,0,.15),bev=.18); p.box((-.75,-.75,.52),(1.2,.55,.45),rot=(0,0,-.5),bev=.18)
    big=1.12 if kind in('gunner','sarge') else 1
    # hips, waist, ribcage, collar, jacket skirt, belt and pouches
    p.sph(hip+V((0,0,.1)),.82,(.85,1.05,.8)); p.limb(hip+V((0,0,.3)),ch+V((0,0,-.2)),.74*big,.9*big)
    p.sph(ch+V((0,0,-.1)),1.0*big,(.86,1.16,.95)); p.sph(ch+V((.02,0,.62)),.55,(1,1.2,.6))
    p.cyl(hip+V((0,0,.42)),hip+V((0,0,.78)),.92,.92).scale=(.92,1.05,1)
    for a in(-.9,-.35,.35,.9):p.box(hip+V((math.cos(a)*.86,math.sin(a)*.95,.55)),(.3,.42,.5),rot=(0,0,a),bev=.08)
    p.cyl(hip+V((0,0,-.45)),hip+V((0,0,.4)),1.0,.84).scale=(.92,1.05,1)
    p.sph(hip+V((-.55,-.85,.1)),.42,(1,.6,1.15))
    for s in(-1,1):p.limb(ch+V((.72,s*.42,.1)),ch+V((.35,s*.5,.78)),.13)
    # what he carries on his back is half of how he reads from above
    if kind=='flamer':
        for s in(-1,1):p.limb(ch+V((-1.2,s*.45,-1.0)),ch+V((-1.2,s*.45,.75)),.43)
        p.limb(ch+V((-1.2,-.45,1.15)),ch+V((-1.2,.45,1.15)),.14)
    elif kind=='runner':
        p.box(ch+V((-1.2,0,-.1)),(.85,1.35,1.9),bev=.14);p.cyl(ch+V((-1.25,.5,.8)),ch+V((-1.45,.62,4.0)),.09,.06);p.box(ch+V((-1.2,-.3,.95)),(.3,.3,.3),bev=.05)
    elif kind=='para':
        p.box(ch+V((-1.1,0,-.1)),(.95,1.6,1.9),bev=.35);p.box(ch+V((.95,0,-.55)),(.5,1.1,.75),bev=.18)
    elif kind!='sarge':
        p.box(ch+V((-1.02,0,-.25)),(.7,1.25,1.45),bev=.2); p.limb(ch+V((-1.05,-.75,.62)),ch+V((-1.05,.75,.62)),.3)
    # head and helmet (the Sarge wears a peaked cap and chews a cigar)
    hd=ch+V((.18,0,1.55)); p.limb(ch+V((0,0,.7)),hd,.36,.36); p.sph(hd,.6,(1.0,.88,1.12)); p.box(hd+V((.55,0,-.1)),(.3,.2,.24),bev=.08);p.sph(hd+V((.4,0,-.42)),.26)
    hl=hd+V((-.04,0,.3))
    if kind=='sarge':
        p.cyl(hl+V((0,0,-.12)),hl+V((0,0,.28)),.68,.72);p.cyl(hl+V((-.05,0,.25)),hl+V((.02,0,.62)),.98,.92).scale=(1.08,1,1);p.cyl(hl+V((.35,0,-.1)),hl+V((.4,0,.02)),.66,.66).scale=(1.15,.95,1);p.limb(hd+V((.55,.12,-.32)),hd+V((1.15,.3,-.38)),.09)
    else:
        p.sph(hl,.92,(1.08,.95,.82)); p.cyl(hl+V((.06,0,-.2)),hl+V((.06,0,-.04)),1.12,.98).scale=(1.08,.95,1)
        for s in(-1,1):p.limb(hl+V((.1,s*.72,-.3)),hd+V((.35,s*.18,-.62)),.09)
    sh=ch+V((0,0,.38))
    def arm(s,e,h):
        a=sh+V((0,s*.98*big,0));p.limb(a,e,.42,.34);p.limb(e,h,.34,.25);p.sph(h,.3)
    if kind=='aim':
        y=-.38;z=ch.z+1.05
        arm(-1,(.75,-1.35,z-.55),(1.15,y-.05,z-.2)); arm(1,(1.5,.75,z-1.15),(2.45,y+.05,z-.2))
        p.box((.35,y,z-.12),(1.2,.24,.5),rot=(0,.12,0),bev=.08);p.box((1.5,y,z),(1.5,.27,.38),bev=.07);p.box((2.6,y,z-.02),(1.3,.25,.3),bev=.07)
        p.cyl((3.1,y,z+.04),(4.6,y,z+.04),.12,.1);p.box((1.65,y,z-.42),(.3,.2,.6),rot=(0,-.2,0),bev=.05);p.box((4.45,y,z+.2),(.12,.1,.25),bev=.02)
    elif kind=='run':
        arm(-1,(-.55,-1.55,ch.z-1.05),(.35,-.7,ch.z-1.05)); arm(1,(.95,1.25,ch.z-.9),(1.55,.1,ch.z-.35))
        a=V((-.75,-1.0,4.15));b=V((2.9,.75,6.3));dd=(b-a)
        p.limb(a,a+dd*.25,.24,.17);p.limb(a+dd*.22,a+dd*.66,.19,.16);p.cyl(a+dd*.6,b,.13,.11);p.limb(a+dd*.4,a+dd*.4+V((.15,0,-.55)),.13)
    elif kind=='runner':
        arm(-1,(.55,-1.6,ch.z-.6),(.6,-.75,ch.z+1.3));p.limb((.62,-.72,ch.z+1.05),(.6,-.72,ch.z+1.85),.2)       # handset at the ear
        arm(1,(1.2,1.3,ch.z-.3),(2.3,.7,ch.z+.3));p.box((2.55,.7,ch.z+.45),(.8,.2,.28),bev=.05);p.box((2.35,.7,ch.z+.15),(.25,.2,.5),bev=.05)
    elif kind=='grenadier':
        arm(-1,(-1.35,-1.5,ch.z+1.0),(-1.75,-1.2,ch.z+2.35));p.sph((-1.8,-1.18,ch.z+2.75),.4,(.9,.9,1.15));p.cyl((-1.8,-1.18,ch.z+3.1),(-1.7,-1.18,ch.z+3.3),.12)
        arm(1,(1.55,1.35,ch.z+.45),(2.75,1.2,ch.z+1.05))
        p.limb((-1.3,1.3,ch.z-1.8),(.6,1.0,ch.z-1.0),.16)
    elif kind=='bazooka':
        z=ch.z+.98;y=-.8
        arm(-1,(.55,-1.5,z-1.25),(.85,y,z-.45)); arm(1,(1.35,.65,z-1.1),(1.75,y+.05,z-.35))
        p.cyl((-2.0,y,z),(2.7,y,z),.36,.36);p.cyl((-2.35,y,z),(-1.95,y,z),.52,.36);p.cyl((2.6,y,z),(2.95,y,z),.44,.44)
        p.limb((.85,y,z-.2),(.8,y,z-.75),.13);p.box((.35,y,z-.35),(.6,.24,.5),bev=.08);p.box((1.2,y+.3,z+.3),(.25,.12,.4),bev=.04)
    elif kind=='gunner':
        z=ch.z-1.15;y=-.75
        arm(-1,(-.65,-1.75,z+.1),(.25,y,z-.1)); arm(1,(1.35,1.0,z+.35),(1.9,y+.1,z+.25))
        p.box((-.2,y,z),(1.5,.36,.55),bev=.1);p.box((1.0,y,z+.02),(1.6,.5,.62),bev=.1);p.cyl((1.7,y,z+.08),(3.4,y,z+.12),.23,.2);p.cyl((3.3,y,z+.12),(4.7,y,z+.16),.14,.13);p.cyl((4.5,y,z+.16),(4.9,y,z+.17),.22,.2)
        p.box((1.05,y-.35,z-.55),(.85,.55,.75),bev=.1);p.limb((3.5,y,z+.1),(3.9,y+.45,z-.75),.09);p.limb((3.5,y,z+.1),(3.9,y-.45,z-.75),.09)
        for i in range(7):t=i/6;p.sph(ch+V((.86-abs(t-.5)*.5,-.85+t*1.7,.5-t*1.4)),.17,seg=8)            # ammunition belt
    elif kind=='sarge':
        arm(1,(1.35,1.35,ch.z+.95),(2.7,1.45,ch.z+1.75));p.limb((2.75,1.45,ch.z+1.78),(3.35,1.5,ch.z+2.0),.13)     # "that way!"
        z=ch.z-1.0;arm(-1,(-.1,-1.8,z+.2),(1.05,-1.35,z+.1));p.box((.4,-1.35,z),(1.2,.24,.42),bev=.07);p.box((1.5,-1.35,z+.1),(1.3,.28,.36),bev=.07);p.cyl((2.1,-1.35,z+.14),(3.2,-1.35,z+.18),.13,.12);p.cyl((1.55,-1.55,z-.25),(1.55,-1.15,z-.25),.42)
    elif kind=='para':
        z=ch.z-.35;y=-.35
        arm(-1,(-.1,-1.6,z-.2),(.75,y-.1,z-.05)); arm(1,(1.4,1.05,z-.3),(2.05,y+.1,z+.05))
        p.box((.3,y,z),(1.0,.22,.42),bev=.07);p.box((1.35,y,z+.05),(1.5,.3,.4),bev=.07);p.cyl((2.0,y,z+.08),(3.3,y,z+.1),.15,.13);p.box((1.5,y,z-.45),(.28,.2,.85),rot=(0,-.12,0),bev=.05)
    elif kind=='flamer':
        z=ch.z-.75;y=-.6
        arm(-1,(-.5,-1.65,z),(.6,y,z-.05)); arm(1,(1.35,1.0,z-.05),(2.05,y+.05,z+.1))
        p.limb((.4,y,z),(3.4,y,z+.2),.19,.15);p.cyl((3.3,y,z+.2),(3.95,y,z+.24),.2,.34);p.box((.7,y,z-.35),(.25,.2,.55),bev=.05);p.limb((2.1,y,z-.25),(2.1,y,z+.2),.14)
        p.limb((.3,y,z-.05),(-.6,-1.25,z-.75),.13);p.limb((-.6,-1.25,z-.75),ch+V((-1.2,-.5,-1.0)),.13)
    elif kind=='mortar':
        arm(-1,(.6,-1.25,ch.z-.2),(1.65,-.5,ch.z+.55)); arm(1,(.75,1.45,ch.z-.5),(1.5,.5,ch.z+.75))
        p.limb((1.6,-.2,ch.z+.65),(1.65,.25,ch.z+1.0),.24);                                                     # the bomb, about to drop
        p.cyl((1.75,-1.35,.35),(2.75,-1.35,3.6),.38,.36);p.cyl((2.65,-1.35,3.3),(2.8,-1.35,3.75),.46,.46);p.cyl((1.6,-1.35,.3),(1.6,-1.35,.5),.75)
        for s in(-1,1):p.limb((2.45,-1.35,2.6),(3.1,-1.35+s*.7,.4),.12)
        p.box((-1.2,1.35,.62),(1.0,.8,.65),bev=.1)
    return p.join(name,m,remesh=vox,smooth=2,dec=.055,scale=.072*(1.08 if kind in('gunner','sarge') else 1))
def prone_sniper(name,m,vox):
    p=Part();p.cyl((0,0,0),(0,0,.3),2.0,1.85,seg=32).scale=(1.75,.8,1)
    p.limb((-.6,0,.95),(1.15,0,1.35),.72,.82);p.sph((-.75,0,.95),.8,(1,1.05,.8));p.box((.1,0,1.85),(1.3,1.0,.55),bev=.2)
    for s,q in((1,.55),(-1,.75)):p.limb((-.9,s*.4,.85),(-2.3,s*q,.7),.52,.42);p.limb((-2.3,s*q,.7),(-3.4,s*(q+.2),.55),.4,.32);p.box((-3.6,s*(q+.22),.55),(.45,.55,.6),bev=.15)
    hd=V((1.95,-.1,1.95));p.limb((1.3,0,1.6),hd,.36);p.sph(hd,.6,(1,.88,1.1));hl=hd+V((-.05,0,.28));p.sph(hl,.9,(1.05,.95,.8));p.cyl(hl+V((.05,0,-.2)),hl+V((.05,0,-.05)),1.08,.95)
    for i in range(9):a=i*2.4;p.limb(hl+V((math.cos(a)*.6,math.sin(a)*.6,.35)),hl+V((math.cos(a)*.95,math.sin(a)*.95,.75)),.1)   # leaves in the netting
    y=-.35;z=1.62
    for s,e,h in((-1,(1.9,-1.35,.75),(2.45,y-.05,z-.2)),(1,(2.2,1.15,.7),(3.25,y+.08,z-.2))):
        a=V((1.25,s*.85,1.4));p.limb(a,e,.42,.34);p.limb(e,h,.33,.25);p.sph(h,.29)
    p.box((1.9,y,z-.1),(1.2,.24,.5),rot=(0,.1,0),bev=.08);p.box((3.1,y,z),(1.7,.27,.36),bev=.07);p.cyl((3.8,y,z+.05),(6.1,y,z+.1),.13,.11);p.cyl((6.0,y,z+.1),(6.4,y,z+.11),.18)
    p.cyl((2.65,y,z+.45),(3.85,y,z+.47),.17);p.cyl((3.7,y,z+.47),(4.05,y,z+.47),.24)
    for s in(-1,1):p.limb((4.4,y,z),(4.7,y+s*.5,.35),.09)
    return p.join(name,m,remesh=vox,smooth=2,dec=.055,scale=.072)

# ---------------------------------------------------------------- vehicles
def wheels(p,xs,y0,y1,r,m,md,bolts=0):
    for s in(-1,1):
        for x in xs:
            p.cyl((x,s*y0,r),(x,s*y1,r),r,m=md,bev=r*.2,seg=18);p.cyl((x,s*(y1-.08),r),(x,s*(y1+.05),r),r*.48,m=m,bev=.04,seg=12)
            for k in range(bolts):p.box((x+math.cos(k*1.257)*r*.3,s*(y1+.06),r+math.sin(k*1.257)*r*.3),(.09,.06,.09),bev=0,m=m)
def tracks(p,L,h,w,y,zc,m,link=.5):
    r=h/2;st=L-2*r;per=2*st+2*math.pi*r;n=int(per/link)
    for i in range(n):
        t=i/n*per
        if t<st:x,z,a=-st/2+t,zc+r,0
        elif t<st+math.pi*r:q=(t-st)/r;x,z,a=st/2+math.sin(q)*r,zc+math.cos(q)*r,q
        elif t<2*st+math.pi*r:x,z,a=st/2-(t-st-math.pi*r),zc-r,math.pi
        else:q=(t-2*st-math.pi*r)/r;x,z,a=-st/2-math.sin(q)*r,zc-math.cos(q)*r,math.pi+q
        p.box((x,y,z),(link*.84,w,.18),rot=(0,a,0),bev=.05,m=m,n=1)
        p.box((x+math.sin(a)*.12,y,z+math.cos(a)*.12),(link*.3,w*.9,.12),rot=(0,a,0),bev=0,m=m)
def tank_like(name,m,md,big=False):
    p=Part();w=1.12 if big else 1
    for s in(-1,1):
        y=s*1.62*w;tracks(p,6.6,1.5,.85*w,y,.9,md)
        for i in range(6):x=-2.25+i*.9;p.cyl((x,y-.36,.62),(x,y+s*.4,.62),.42,m=m,bev=.07);p.cyl((x,y+s*.38,.62),(x,y+s*.47,.62),.16,m=m,seg=10)
        for x in(-2.55,2.55):p.cyl((x,y-.36,.92),(x,y+s*.4,.92),.55,m=m,bev=.08);p.cyl((x,y+s*.38,.92),(x,y+s*.48,.92),.2,m=m,seg=10)
        p.box((-.05,y,1.86),(6.1,1.0*w,.12),bev=.05,m=m);p.box((3.1,y,1.68),(.7,1.0*w,.1),rot=(0,.6,0),bev=.04,m=m)
        if big:                                                       # bolted side armour
            for i in range(4):p.box((-2.35+i*1.55,y+s*.6,1.35),(1.45,.12,.95),bev=.04,m=m);[p.sph((-2.35+i*1.55+dx,y+s*.68,1.35+dz),.07,m=m,seg=8) for dx in(-.55,.55) for dz in(-.3,.3)]
        for i,x in enumerate((-2.2,-.9,.6)):p.box((x,y,2.1),(1.05,.75,.42),bev=.09,m=m)
        p.cyl((-3.3,s*.75,1.7),(-2.7,s*.75,1.7),.2 if big else .17,m=md,bev=.04)
    p.prism([(-3.1,.55),(2.5,.45),(3.35,1.15),(1.95,2.15),(-2.7,2.15),(-3.2,1.6)],-1.2*w,1.2*w,bev=.12,m=m)
    for s in(-1,1):p.cyl((2.72,s*.85,1.78),(3.05,s*.85,1.86),.2,m=m,bev=.05);p.box((3.18,s*.75,.98),(.3,.2,.3),bev=.06,m=m)
    p.box((2.5,.45,1.9),(.6,.7,.14),rot=(0,.62,0),bev=.05,m=m);p.sph((2.62,-.45,1.72),.24,m=m)
    if big:p.cyl((2.6,-.45,1.75),(3.6,-.45,1.86),.15,m=md);p.cyl((3.5,-.45,1.85),(3.85,-.45,1.89),.17,.27,m=md)       # hull flamer
    else:p.cyl((2.65,-.45,1.75),(3.25,-.45,1.85),.07,m=m)
    for i in range(6):p.box((-2.45+i*.2,0,2.2),(.09,1.7,.12),bev=.03,m=m,n=1)
    for i in range(3):p.box((2.95,-.3+i*.32,1.5),(.34,.26,.12),rot=(0,.62,0),bev=.04,m=md)
    sc=.158*(1.13 if big else 1);hull=p.join(name+'_hull',scale=sc)
    p=Part();out=[(1.55,.62),(1.2,1.05),(-.6,1.25),(-1.7,.95),(-1.95,.4),(-1.95,-.4),(-1.7,-.95),(-.6,-1.25),(1.2,-1.05),(1.55,-.62)]
    if big:out=[(1.6,.95),(1.1,1.35),(-1.2,1.4),(-2.1,1.05),(-2.1,-1.05),(-1.2,-1.4),(1.1,-1.35),(1.6,-.95)]
    vs=[];ks=[(2.2,.92),(2.55,1.04),(2.95,1.0),(3.3,.72)] if not big else [(2.2,.95),(2.5,1.05),(3.2,.98),(3.42,.8)]
    for z,k in ks:vs+=[(x*k-.1,y*k,z) for x,y in out]
    n=len(out);fs=[tuple(reversed(range(n))),tuple(range(3*n,4*n))]
    for r in range(3):fs+=[(r*n+i,r*n+(i+1)%n,(r+1)*n+(i+1)%n,(r+1)*n+i) for i in range(n)]
    me=bpy.data.meshes.new('t');me.from_pydata(vs,[],fs);o=bpy.data.objects.new('t',me);bpy.context.collection.objects.link(o);p._bev(o,.14,3);me.materials.append(m);p.o.append(o)
    p.cyl((-.1,0,2.05),(-.1,0,2.3),1.05*w,m=m,seg=24);g=1.35 if big else 1
    p.box((1.6,0,2.8),(.5,1.0*g,.75),bev=.18,m=m);p.cyl((1.6,0,2.8),(2.6,0,2.82),.26*g,.2*g,m=m,bev=.04);p.cyl((2.3,0,2.82),(4.4+big*.7,0,2.88),.16*g,.14*g,m=m);p.cyl((3.5,0,2.85),(3.85,0,2.86),.2*g,m=m,bev=.05);p.cyl((4.3+big*.7,0,2.88),(4.8+big*.8,0,2.89),.24*g,m=m,bev=.06)
    p.cyl((-.55,.45,3.2),(-.55,.45,3.55),.48,m=m,bev=.08);p.cyl((-.55,.45,3.52),(-.55,.45,3.64),.36,m=m,bev=.05);p.cyl((-.45,-.5,3.25),(-.45,-.5,3.42+big*.08),.36,m=m,bev=.06)
    p.limb((-.2,.45,3.8),(.95,.45,3.86),.07,m=m);p.box((-.25,.45,3.78),(.5,.17,.22),bev=.04,m=m);p.cyl((-.3,.45,3.5),(-.3,.45,3.75),.07,m=m)
    p.box((-2.15-big*.2,0,2.85),(.5,1.5*w,.5),bev=.12,m=m);p.limb((-2.2-big*.2,-.65,3.2),(-2.2-big*.2,.65,3.2),.17,m=m);p.cyl((-1.4,-.7,3.1),(-1.45,-.75,5.0),.05,.03,m=m,seg=8)
    if big:
        for s in(-1,1):p.limb((1.25,s*.95,3.3),(1.7,s*1.55,3.55),.2,.15,m=m);p.limb((1.7,s*1.55,3.55),(2.35,s*1.6,4.0),.15,.04,m=m)      # the Bull's horns
    for s in(-1,1):p.star((-.05,s*(1.22 if not big else 1.43),2.75),.33,rot=(s*(-math.pi/2)+s*.12,0,-s*.02),m=m)
    return hull,p.join(name+'_turret',scale=sc)
def jeep(name,m,md):
    p=Part()
    p.prism([(-2.1,.75),(2.1,.75),(2.15,1.5),(.55,1.72),(.4,1.55),(-.1,1.0),(-.6,1.0),(-.75,1.6),(-2.15,1.6)],-.95,.95,bev=.09,m=m)
    p.box((1.35,0,1.68),(1.45,1.3,.2),bev=.08,m=m);wheels(p,(-1.35,1.4),.85,1.28,.62,m,md,5)
    for s in(-1,1):
        p.box((1.45,s*1.08,1.42),(1.5,.5,.12),bev=.05,m=m);p.box((2.1,s*1.05,1.25),(.35,.45,.1),rot=(0,.8,0),bev=.04,m=m)
        p.box((-1.4,s*1.0,1.5),(1.4,.35,.12),bev=.05,m=m);p.cyl((2.1,s*.62,1.32),(2.27,s*.62,1.32),.19,m=m,bev=.04)
        p.box((-.25,s*.45,1.3),(.7,.65,.2),bev=.08,m=m);p.box((-.62,s*.45,1.72),(.2,.65,.85),rot=(0,-.15,0),bev=.09,m=m);p.limb((.5,s*.85,1.7),(.35,s*.85,2.55),.07,m=m)
    for i in range(7):p.box((2.17,-.42+i*.14,1.15),(.08,.07,.5),bev=.02,m=m,n=1)
    p.limb((.35,-.85,2.55),(.35,.85,2.55),.07,m=m);p.limb((.5,-.85,1.75),(.5,.85,1.75),.06,m=m);p.box((2.35,0,.85),(.18,2.0,.25),bev=.06,m=m);p.cyl((.05,.45,1.75),(-.05,.45,1.85),.28,m=md)
    driver(p,-.3,.45,1.35,m)
    p.cyl((-1.3,0,1.2),(-1.3,0,2.75),.1,m=m);p.box((-1.15,0,2.85),(.9,.24,.3),bev=.06,m=m);p.cyl((-.75,0,2.87),(.75,0,2.92),.09,m=m);p.box((-1.2,.25,2.8),(.35,.25,.3),bev=.05,m=m);p.box((-.95,0,2.9),(.1,.9,.7),bev=.04,m=m)
    p.cyl((-2.2,.25,1.35),(-2.42,.25,1.35),.5,m=md,bev=.1);p.box((-2.3,-.6,1.3),(.25,.4,.6),bev=.08,m=m);p.star((1.35,0,1.8),.36,h=.05,m=m)
    return p.join(name,scale=.15)
def driver(p,x,y,z,m,k=1):
    """a seated crewman, helmet up"""
    p.limb((x,y,z),(x+.05*k,y,z+.75*k),.32*k,.36*k,m=m);p.sph((x+.1*k,y,z+1.25*k),.24*k,m=m,seg=12);p.sph((x+.07*k,y,z+1.38*k),.36*k,(1.1,1,.75),m=m,seg=14)
    for s in(-1,1):p.limb((x,y+s*.36*k,z+.7*k),(x+.55*k,y+s*.22*k,z+.55*k),.12*k,m=m)
def cab(p,m,md):
    """the lorry front every truck shares: chassis, cab, bonnet, wheels"""
    p.box((0,0,.82),(4.6,1.0,.22),bev=.05,m=m)
    p.prism([(.75,.9),(2.35,.9),(2.35,1.65),(1.75,1.75),(1.5,2.55),(.75,2.55)],-.92,.92,bev=.12,m=m);p.box((1.66,0,2.15),(.06,1.4,.55),rot=(0,-.3,0),bev=.02,m=md)
    for s in(-1,1):p.box((1.12,s*.93,2.12),(.45,.05,.5),bev=.02,m=md);p.cyl((2.33,s*.65,1.25),(2.46,s*.65,1.25),.17,m=m,bev=.04);p.box((1.8,s*1.0,1.35),(1.1,.34,.12),bev=.04,m=m)
    wheels(p,(-1.55,-.55,1.75),.75,1.2,.58,m,md)
    for i in range(6):p.box((2.37,-.4+i*.16,1.2),(.08,.07,.45),bev=.02,m=m,n=1)
    p.box((2.5,0,.75),(.16,1.9,.26),bev=.05,m=m)
def truck(name,m,md):
    p=Part();cab(p,m,md);p.box((-.95,0,1.05),(3.0,1.8,.14),bev=.04,m=m)
    for s in(-1,1):
        p.box((-.95,s*.95,1.6),(3.0,.12,1.1),bev=.04,m=m);p.box((-.95,s*.97,2.17),(3.05,.2,.12),bev=.04,m=m)
        for i in range(5):p.box((-2.2+i*.62,s*1.04,1.6),(.13,.1,1.05),bev=.03,m=m,n=1)
    p.box((.52,0,1.7),(.12,1.9,1.3),bev=.04,m=m);p.box((-2.42,0,1.5),(.12,1.85,.9),rot=(0,-.12,0),bev=.04,m=m);p.box((.75,0,2.4),(.55,1.9,.1),bev=.04,m=m)
    return p.join(name,scale=.15)
def load(name,ml):
    """what sits in the dump bed: white here, coloured by the game (plastic or battery)"""
    p=Part();R=random.Random(3)
    for i in range(16):p.sph((-2.0+(i%5)*.52,-.55+(i%3)*.52,1.35+R.random()*.35+(.3 if 4<i<11 else 0)),.36,m=ml,seg=8)
    return p.join(name,scale=.15)
def medic(name,m,md,mw,mr):
    p=Part();cab(p,m,md);p.box((-.95,0,1.95),(3.05,1.95,1.9),bev=.16,m=m,n=3);p.box((-.95,0,2.95),(2.6,1.5,.12),bev=.04,m=m)
    for s in(-1,1):p.box((-.95,s*.985,2.0),(1.25,.05,1.25),bev=.02,m=mw);p.box((-.95,s*1.015,2.0),(1.0,.05,.32),bev=.01,m=mr);p.box((-.95,s*1.016,2.0),(.32,.05,1.0),bev=.01,m=mr)
    p.box((-.95,0,3.02),(1.35,1.35,.06),bev=.02,m=mw);p.box((-.95,0,3.06),(1.1,.36,.06),bev=.01,m=mr);p.box((-.95,0,3.061),(.36,1.1,.06),bev=.01,m=mr)
    p.box((-2.5,0,1.9),(.06,.05,1.6),bev=0,m=md);p.cyl((1.1,0,2.55),(1.1,0,2.8),.2,m=mr,bev=.04);return p.join(name,scale=.15)
def cmdtruck(name,m,md,ml):
    p=Part();cab(p,m,md);p.box((-.95,0,1.95),(3.05,1.95,1.85),bev=.14,m=m,n=3)
    for s in(-1,1):
        for x in(-1.9,-1.1,-.3):p.box((x,s*.985,2.2),(.5,.04,.4),bev=.02,m=md)
        p.box((-.95,s*1.0,1.5),(2.9,.06,.1),bev=.02,m=m);p.star((-.95,s*1.0,1.25),.0001,m=m)
    p.cyl((-2.2,-.7,2.8),(-2.25,-.75,5.6),.06,.035,m=m,seg=8);p.cyl((-2.2,.7,2.8),(-2.25,.75,4.9),.06,.035,m=m,seg=8)
    p.cyl((-.3,0,2.85),(-.3,0,3.25),.12,m=m)
    for a in(0,math.pi):c=math.cos(a);p.cyl((-.3+c*.05,0,3.4),(-.3+c*.75,0,3.48),.13,.42,m=m,bev=.03)         # the whistle-horns
    p.star((-1.35,0,2.9),.55,h=.08,m=ml);p.box((.45,.55,2.95),(.35,.35,.25),bev=.05,m=m);return p.join(name,scale=.16)
def aatruck(name,m,md):
    p=Part();cab(p,m,md);p.box((-.95,0,1.08),(3.05,1.95,.2),bev=.05,m=m);p.cyl((-.95,0,1.1),(-.95,0,1.4),.75,m=m,bev=.05,seg=20)
    for s in(-1,1):p.box((-2.1,s*.7,1.35),(.6,.45,.4),bev=.06,m=m);p.box((.35,s*.55,1.45),(.35,.7,.6),bev=.06,m=m)
    hull=p.join(name+'_hull',scale=.158);p=Part()
    p.cyl((0,0,1.4),(0,0,1.75),.6,m=m,bev=.05,seg=20);p.box((-.05,0,2.05),(.9,.7,.7),bev=.1,m=m)
    for s in(-1,1):
        p.box((.1,s*.72,2.35),(1.5,.62,.95),rot=(0,-.42,0),bev=.07,m=m)
        for k in(-1,1):
            d=V((math.cos(.42),0,math.sin(.42)));c=V((.1,s*.72,2.35))+V((-math.sin(.42),0,math.cos(.42)))*k*.23
            p.cyl(c+d*.5,c+d*1.1,.2,m=md,seg=12);p.cyl(c+d*1.05,c+d*1.45,.16,.02,m=m,seg=12)
    p.sph((-.25,0,2.55),.3,(.4,1,1),m=m,seg=12);t=p.join(name+'_turret',scale=.158);return hull,t
def arty(name,m,md):
    p=Part()
    for s in(-1,1):
        tracks(p,5.6,1.25,.7,s*1.3,.75,md)
        for i in range(5):x=-1.9+i*.95;p.cyl((x,s*1.3-.3,.5),(x,s*1.3+s*.34,.5),.38,m=m,bev=.06)
        p.box((0,s*1.3,1.52),(5.3,.85,.1),bev=.04,m=m)
    p.box((-.1,0,1.15),(5.0,1.9,.75),bev=.1,m=m);p.prism([(1.0,1.45),(2.7,1.45),(2.7,1.9),(2.2,2.5),(1.0,2.5)],-.95,.95,bev=.1,m=m);p.box((2.47,0,2.2),(.06,1.4,.38),rot=(0,-.7,0),bev=.02,m=md)
    d=V((math.cos(.5),0,math.sin(.5)));u=V((-math.sin(.5),0,math.cos(.5)));c0=V((-.9,0,2.75));p.cyl((-1.1,0,1.4),(-1.1,0,2.2),.6,m=m,bev=.05,seg=20)
    for s in(-1,1):p.box(V((-1.0,s*.95,2.15)),(.7,.14,1.0),bev=.04,m=m)
    p.box(c0-u*.05,(2.3,1.75,1.25),rot=(0,-.5,0),bev=.06,m=m)
    for i in range(4):
        for k in range(3):q=c0+V((0,-.62+i*.41,0))+u*(-.42+k*.4);p.cyl(q+d*.9,q+d*1.32,.18,m=md,seg=10);p.cyl(q+d*1.28,q+d*1.5,.15,.02,m=m,seg=10)
    p.cyl((-2.4,-.7,1.5),(-2.45,-.75,3.6),.05,.03,m=m,seg=8);return p.join(name,scale=.17)
def bike(name,m,md):
    p=Part()
    for x in(-1.05,1.15):p.cyl((x,-.13,.62),(x,.13,.62),.62,m=md,bev=.1,seg=20);p.cyl((x,-.16,.62),(x,.16,.62),.34,m=m,bev=.04,seg=14)
    p.box((0,0,.75),(1.0,.42,.6),bev=.12,m=m);p.sph((.25,0,1.3),.36,(1.5,.75,.75),m=m);p.box((-.6,0,1.25),(1.0,.42,.18),bev=.08,m=m)
    for s in(-1,1):p.limb((1.15,s*.2,.62),(.75,s*.2,1.6),.07,m=m);p.limb((.7,s*.12,1.62),(.55,s*.62,1.72),.06,m=m);p.box((-1.15,s*.38,.95),(.75,.3,.55),bev=.1,m=m);p.cyl((-.2,s*.3,.45),(-1.5,s*.34,.5),.09,m=m,seg=8)
    p.cyl((.95,0,1.42),(1.12,0,1.42),.2,m=m,bev=.03);p.box((1.15,0,1.27),(.95,.24,.06),bev=.02,m=m)
    p.limb((-.4,0,1.4),(-.1,0,2.3),.34,.38,m=m);p.sph((.1,0,2.85),.27,m=m,seg=12);p.sph((.06,0,2.98),.4,(1.1,1,.78),m=m,seg=14)
    for s in(-1,1):p.limb((-.1,s*.38,2.25),(.25,s*.55,1.9),.13,m=m);p.limb((.25,s*.55,1.9),(.55,s*.5,1.75),.11,m=m);p.limb((-.35,s*.25,1.35),(.3,s*.42,1.05),.19,m=m);p.limb((.3,s*.42,1.05),(.05,s*.42,.45),.14,m=m)
    p.cyl((.75,.0,1.75),(1.75,0,1.75),.07,m=m,seg=8);return p.join(name,scale=.17)
def apc(name,m,md):
    p=Part()
    for s in(-1,1):
        tracks(p,6.0,1.3,.75,s*1.42,.78,md)
        for i in range(5):x=-2.0+i*1.0;p.cyl((x,s*1.42-.3,.55),(x,s*1.42+s*.36,.55),.42,m=m,bev=.06)
        p.box((0,s*1.5,1.6),(5.6,.75,.12),bev=.04,m=m)
        for i in range(4):p.box((-1.9+i*1.1,s*1.62,2.05),(.5,.06,.2),bev=.02,m=md)
    p.prism([(-2.8,.6),(2.4,.6),(3.05,1.3),(1.9,2.7),(-2.8,2.7)],-1.62,1.62,bev=.14,m=m,n=3)
    p.box((2.55,0,1.95),(.12,1.5,.75),rot=(0,-.69,0),bev=.04,m=m)
    for s in(-1,1):p.cyl((2.8,s*1.15,1.5),(2.98,s*1.15,1.5),.19,m=m,bev=.04);p.box((-1.4,s*.6,2.78),(1.6,.95,.12),bev=.04,m=m);p.cyl((1.2,s*.9,2.7),(1.2,s*.9,2.85),.36,m=m,bev=.05)
    p.cyl((.35,0,2.7),(.35,0,2.98),.5,m=m,bev=.06,seg=20);p.box((.55,0,3.2),(.8,.22,.26),bev=.05,m=m);p.cyl((.9,0,3.22),(2.1,0,3.28),.08,m=m);p.box((.75,0,3.25),(.1,.95,.6),bev=.04,m=m)
    p.box((-2.86,0,1.6),(.1,2.0,1.6),bev=.04,m=m);p.box((-2.93,0,1.6),(.06,.06,1.4),bev=0,m=md);p.cyl((-2.4,-1.2,2.7),(-2.45,-1.25,4.6),.05,.03,m=m,seg=8)
    p.box((-.3,-1.25,2.85),(.8,.4,.3),bev=.07,m=m);p.star((-1.4,0,2.86),.0001,m=m);return p.join(name,scale=.165)
# ---------------------------------------------------------------- aircraft (built around the hull centre; the game lifts them)
def skids(p,m,L=1.5,y=.85):
    for s in(-1,1):
        p.limb((L,s*y,.35),(-L,s*y,.35),.09,m=m);p.limb((L,s*y,.35),(L+.35,s*y,.55),.09,m=m)
        for x in(.7,-.8):p.limb((x,s*.5,1.1),(x,s*y,.35),.08,m=m)
def pod(p,x,y,z,r,L,m,md):
    p.cyl((x-L/2,y,z),(x+L/2,y,z),r,m=m,bev=.04,seg=14);p.cyl((x+L/2-.02,y,z),(x+L/2+.03,y,z),r*.8,m=md,seg=14);p.sph((x-L/2,y,z),r*.95,(.7,1,1),m=m,seg=12)
def huey(name,m,md,kind='heli'):
    p=Part();fat=1.12 if kind=='choktaw' else 1
    p.sph((.6,0,1.7),1.0*fat,(1.5,.95,1.0),m=m,seg=24);p.box((-.3,0,1.75),(2.2,1.7*fat,1.55*fat),bev=.45,m=m,n=4)
    if kind=='choktaw':p.sph((1.55,0,1.35),.85,(1,1,.95),m=m,seg=20);p.prism([(.7,2.2),(1.95,2.05),(1.7,2.75),(.7,2.95)],-.62,.62,bev=.12,m=md)
    else:p.sph((1.35,0,1.9),.72,(1.05,1.02,.85),m=md,seg=20)
    p.cyl((-1.1,0,1.95),(-4.4,0,2.35),.5*fat,.16,m=m);p.prism([(-4.1,2.2),(-4.7,3.4),(-5.0,3.4),(-4.7,2.2)],-.07,.07,bev=.03,m=m);p.box((-4.0,0,2.3),(.5,1.5,.08),bev=.03,m=m)
    p.cyl((-4.75,.1,3.05),(-4.75,.18,3.05),.62,m=md,seg=20);p.box((-.3,0,2.65),(1.6,.8,.45),bev=.15,m=m);p.cyl((-.3,0,2.8),(-.3,0,3.25),.11,m=m);skids(p,m)
    for s in(-1,1):
        p.box((-.35,s*.87*fat,1.75),(1.0,.05,.9),bev=.03,m=md);p.limb((-.1,s*.8,1.35),(-.1,s*1.25,1.35),.08,m=m)
        if kind=='heli':p.cyl((.1,s*1.15,1.35),(1.0,s*1.15,1.35),.1,m=m,seg=10)
        elif kind=='choktaw':pod(p,0,s*1.35,1.3,.3,1.3,m,md);p.cyl((.6,s*1.0,1.0),(1.7,s*1.0,1.0),.09,m=m,seg=10)
        else:
            for x in(-.65,.35):p.limb((x-.35,s*1.25,1.15),(x+.35,s*1.25,1.15),.26,m=md);p.box((x-.6,s*1.25,1.15),(.1,.55,.1),bev=.02,m=md)       # fire canisters
    if kind=='firebomb':p.cyl((1.5,0,.95),(2.5,0,.85),.14,m=md);p.cyl((2.4,0,.86),(2.75,0,.83),.16,.3,m=md)
    return p.join(name,scale=.17)
def apache(name,m,md):
    p=Part();p.prism([(2.6,1.3),(2.9,1.6),(2.2,2.0),(1.6,2.35),(.9,2.45),(.6,2.85),(-.3,2.95),(-1.5,2.6),(-4.6,2.5),(-4.6,2.2),(-1.6,1.4),(-.6,1.0),(1.8,1.0)],-.5,.5,bev=.16,m=m,n=3)
    p.prism([(2.1,1.95),(1.5,2.4),(.9,2.5),(.6,2.9),(-.1,2.95),(-.1,2.2),(2.1,1.7)],-.42,.42,bev=.12,m=md)
    for s in(-1,1):p.limb((-.9,s*.6,2.35),(.3,s*.6,2.35),.36,m=m);p.box((-.4,s*1.3,1.75),(.8,1.7,.12),bev=.04,m=m);pod(p,-.3,s*1.4,1.45,.27,1.2,m,md);pod(p,-.3,s*2.05,1.45,.22,1.1,m,md);p.limb((.9,s*.5,1.1),(.9,s*.95,.55),.09,m=m);p.cyl((.9,s*.85,.45),(.9,s*1.1,.45),.33,m=md,bev=.05)
    p.prism([(-4.2,2.3),(-4.9,3.7),(-5.25,3.7),(-4.8,2.2)],-.08,.08,bev=.03,m=m);p.box((-4.6,0,2.35),(.6,1.9,.08),bev=.03,m=m);p.cyl((-4.95,.12,3.3),(-4.95,.2,3.3),.7,m=md,seg=20)
    p.cyl((1.75,0,1.0),(1.75,0,.8),.22,m=m);p.cyl((1.7,0,.78),(3.1,0,.7),.09,m=md,seg=10);p.sph((2.85,0,1.55),.24,m=md,seg=12);p.cyl((-.3,0,2.9),(-.3,0,3.25),.13,m=m);return p.join(name,scale=.17)
def chinook(name,m,md):
    p=Part();p.box((0,0,1.9),(6.4,1.75,1.75),bev=.6,m=m,n=4);p.sph((3.05,0,1.75),.86,(1.1,.98,.98),m=m,seg=20);p.sph((3.35,0,2.05),.66,(1,1.05,.7),m=md,seg=18)
    p.prism([(1.8,2.6),(3.2,2.6),(2.9,3.35),(2.0,3.35)],-.45,.45,bev=.16,m=m);p.prism([(-3.3,2.5),(-1.6,2.6),(-2.2,4.25),(-3.4,4.25)],-.42,.42,bev=.18,m=m)
    p.cyl((2.45,0,3.3),(2.45,0,3.65),.13,m=m);p.cyl((-2.8,0,4.2),(-2.8,0,4.55),.13,m=m)
    for s in(-1,1):
        p.limb((-1.9,s*1.02,1.35),(1.9,s*1.02,1.35),.3,m=m);p.limb((-3.1,s*.75,3.35),(-2.2,s*.75,3.35),.3,m=m)
        for i in range(5):p.cyl((-1.6+i*.85,s*.84,2.2),(-1.6+i*.85,s*.9,2.2),.2,m=md,seg=12)
        for x in(2.0,-2.2):p.cyl((x,s*.7,.6),(x,s*1.0,.6),.33,m=md,bev=.05)
    p.box((-3.3,0,1.6),(.12,1.3,1.1),rot=(0,.35,0),bev=.04,m=md);return p.join(name,scale=.17)
def rotor(name,m,n=4,L=3.7):
    p=Part();p.cyl((0,0,-.1),(0,0,.14),.26,m=m)
    for i in range(n):a=i*2*math.pi/n;p.box((math.cos(a)*L/2,math.sin(a)*L/2,.03),(L,.32,.07),rot=(.06,0,a),bev=.02,m=m,n=1)
    return p.join(name,scale=.17)
def balloon(name,m,md,ml):
    p=Part();seg=24;rings=18;vs=[];C=6.4
    for i in range(rings+1):
        t=i/rings;ph=t*math.pi*.93;r=math.sin(ph)*2.3*(1 if t<.5 else 1-(t-.5)*.28);z=C+math.cos(ph)*2.45-(max(0,t-.55)*1.3)
        for k in range(seg):a=k*2*math.pi/seg;g=1+.022*(1 if k%3 else -1.6);vs.append((math.cos(a)*r*g,math.sin(a)*r*g,z))
    fs=[(i*seg+k,(i+1)*seg+k,(i+1)*seg+(k+1)%seg,i*seg+(k+1)%seg) for i in range(rings) for k in range(seg)]
    me=bpy.data.meshes.new('e');me.from_pydata(vs,[],fs);me.update();o=bpy.data.objects.new('e',me);bpy.context.collection.objects.link(o);me.materials.append(m);p.o.append(o)
    p.cyl((0,0,C-.35),(0,0,C+.15),2.33,m=ml,seg=32)
    p.box((0,0,1.15),(1.5,1.5,1.0),bev=.12,m=md);p.box((0,0,1.68),(1.65,1.65,.16),bev=.06,m=m)
    for x in(-.7,.7):
        for y in(-.7,.7):p.limb((x,y,1.7),(x*1.05,y*1.05,3.75),.045,m=md);p.sph((x*1.25,y*1.25,1.2),.22,(1,1,1.3),m=m,seg=8)
    p.limb((.15,0,1.4),(.15,0,2.15),.3,.33,m=m);p.sph((.2,0,2.6),.27,m=m,seg=12);p.sph((.18,0,2.72),.4,(1.1,1,.75),m=m,seg=12);p.cyl((.45,0,2.6),(1.1,0,2.65),.1,.14,m=m,seg=10)
    return p.join(name,scale=.2)
