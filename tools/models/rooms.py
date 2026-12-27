"""The other six battlefields' decorations (v117): kitchen, sandbox, living room,
desk, bathroom, attic. Real tile units, z up. A thing with a front faces +X; seen
from there its right is +Y. Things that lie along a line (pencil, shovel, rack)
start at the origin and run along +X at their real length.
Every one is built from its original drawing: same colours, same parts, made solid.
Materials called dye, dyed and dyel take their colour from the map (a hue)."""
from kit import *
from yard import torus,tube,grid,jitter
from mathutils import noise
def M(n,c,r=.5,**k):return mat(n,c,r,0,0,**k)
def dye():return M('dye','#c8433a',.4)
def dyed():return M('dyed','#7c2620',.5)
def chrome():return M('chrome','#c6ccd3',.22,metal=.8)
def ivory():return M('china','#eef0f2',.2)
def inkb():return M('inkb','#3d6fd0',.35)
def lathe(p,prof,m,seg=28,loc=(0,0,0),rot=(0,0,0),caps=False):
    """turn a profile of (radius, height) round the upright axis"""
    vs=[];n=len(prof)
    for r,z in prof:
        for k in range(seg):a=k*2*math.pi/seg;vs.append((math.cos(a)*r,math.sin(a)*r,z))
    fs=[(i*seg+k,i*seg+(k+1)%seg,(i+1)*seg+(k+1)%seg,(i+1)*seg+k) for i in range(n-1) for k in range(seg)]
    if caps:fs+=[tuple(reversed(range(seg))),tuple(range((n-1)*seg,n*seg))]
    o=grid(p,vs,fs,m);o.location=loc;o.rotation_euler=rot;return o
def disc(p,z,r,m,loc=(0,0),seg=24):return grid(p,[(loc[0]+math.cos(k*2*math.pi/seg)*r,loc[1]+math.sin(k*2*math.pi/seg)*r,z) for k in range(seg)],[tuple(range(seg))],m)
def text(p,s,size,m,loc=(0,0,0),rot=(0,0,0),sx=1,wrap=0,ext=.006,a0=0):
    """raised lettering. Default lies flat reading along +X; wrap=R bends it round an upright cylinder, centred on +X"""
    cu=bpy.data.curves.new('t','FONT');cu.body=s;cu.size=size;cu.align_x='CENTER';cu.align_y='CENTER';cu.extrude=ext;cu.resolution_u=2;cu.materials.append(m)
    o=bpy.data.objects.new('t',cu);bpy.context.collection.objects.link(o)
    if wrap:
        bpy.ops.object.select_all(action='DESELECT');bpy.context.view_layer.objects.active=o;o.select_set(True);bpy.ops.object.convert(target='MESH');o=bpy.context.object
        for v in o.data.vertices:x,y,z=v.co;a=x/wrap+a0;r=wrap+z;v.co=(math.cos(a)*r,math.sin(a)*r,y+loc[2])
    else:o.location=loc;o.rotation_euler=rot;o.scale=(sx,1,1)
    p.o.append(o);return o
UP=(math.pi/2,0,math.pi/2)          # lettering that stands up and faces +X

def kitchen():
    T=[];w=ivory();b=inkb();ch=chrome();blk=K();wh=WH();red=M('canred','#cf2a2a',.3);yel=M('pencily','#f0b41c',.4);wood=M('woodp','#e2c08a',.8);pink=M('rubber','#e58a88',.8);bread=M('bread','#c98f4e',.9);brown=M('coffee','#3a2012',.2)
    p=Part() # soda can
    lathe(p,[(.27,0),(.29,.02),(.34,.09),(.34,1.13),(.285,1.21),(.29,1.235),(.27,1.24),(.262,1.205),(0,1.2)],ch);lathe(p,[(.3415,.1),(.3425,.11),(.3425,1.1),(.3415,1.11)],red)
    for z in(.36,.84):lathe(p,[(.344,z-.018),(.3445,z),(.344,z+.018)],wh)
    text(p,'SODA',.27,wh,(0,0,.6),wrap=.345);p.box((.08,0,1.215),(.16,.09,.012),bev=.01,m=ch);disc(p,1.206,.06,blk,(-.12,0),12)
    for a,z,r in((.95,.5,.03),(1.1,.68,.02),(-1.0,.5,.03),(-1.15,.72,.022),(.9,.94,.02),(-.9,.98,.018),(1.2,.24,.022),(-1.2,.22,.02)):p.sph((math.cos(a)*.342,math.sin(a)*.342,z),r,(.4,1,1),rot=(0,0,a),m=wh,seg=8)
    T.append(p.join('can'))
    for nm,L in(('pencil',8),): # hexagonal pencil, eraser first
        p=Part();r=.1;z=r;p.cyl((0,0,z),(.28,0,z),r*.98,m=pink,seg=14,bev=.05);p.cyl((.26,0,z),(.62,0,z),r*1.06,m=ch,seg=16)
        for i in range(4):p.cyl((.31+i*.08,0,z),(.345+i*.08,0,z),r*1.12,m=ch,seg=16)
        p.cyl((.6,0,z),(L-.62,0,z),r*1.08,m=yel,seg=6);p.cyl((L-.64,0,z),(L-.16,0,z),r*1.05,r*.36,m=wood,seg=12);p.cyl((L-.18,0,z),(L,0,z),r*.38,.008,m=blk,seg=10)
        text(p,'No.2  HB',.12,M('stamp','#7a5a10',.6),(L*.5,-.055,z*2-.022),rot=(math.pi/6,0,0));T.append(p.join(nm))
    p=Part();z=.07;L=8 # fork: a tapering handle, a neck, four tines curving up
    S=[(0,.0,.11,.03),(.12,.0,.2,.045),(.8,.0,.21,.05),(2.6,.0,.13,.045),(4.9,.03,.075,.05),(5.6,.1,.09,.05),(6.0,.12,.24,.04),(6.35,.09,.33,.035),(6.7,.05,.34,.03)]
    p.loft([(x,z+h,w_,t,2.6) for x,h,w_,t in S],ch,16)
    for i in range(4):y=-.27+i*.18;p.loft([(x,z+h,w_,t,2.4) for x,h,w_,t in((6.6,.055,.052,.03),(7.2,.03,.048,.03),(7.7,.07,.04,.026),(8,.13,.012,.012))],ch,8);o=p.o[-1];o.location=(0,y,0)
    for i in range(5):p.sph((.35+i*.26,0,z+.045),.05,(1.5,.9,.35),m=ch,seg=8)
    T.append(p.join('fork',ang=50))
    p=Part();g=M('sugar','#f4f3ee',.75);p.box((0,0,.26),(.54,.54,.52),bev=.06,m=g);r=random.Random(3)
    for i in range(60):
        f=i%3;u,v=r.uniform(-.24,.24),r.uniform(-.24,.24);q=((.272,u,.26+v),(u,-.272,.26+v),(u,v,.522))[f];p.box(q,(.03,.03,.03),rot=(r.random()*3,r.random()*3,0),bev=0,m=g)
    T.append(p.join('sugar'))
    p=Part() # cereal bowl
    lathe(p,[(.0,.03),(.62,.03),(.64,0),(.7,0),(.72,.05),(1.05,.2),(1.32,.45),(1.45,.72),(1.44,.75),(1.40,.755),(1.36,.72),(1.2,.44),(.95,.24),(.6,.14),(0,.12)],w,40)
    for r1,z1 in((1.452,.7),(1.375,.735)):torus(p,(0,0,z1),r1-.012,.018,b,a=48,b=6)
    torus(p,(0,0,.57),1.385,.012,b,a=48,b=6);disc(p,.27,.98,M('milk','#e6e8ea',.15),seg=32)
    for i in range(16):a=i*2.4;q=.12+.75*((i*7)%16)/16;torus(p,(math.cos(a)*q,math.sin(a)*q,.29),.075,.032,M('bread','#c98f4e',.9),rot=(.3*math.sin(i),.3*math.cos(i),0),a=12,b=6)
    T.append(p.join('bowl'))
    def plate(p,loc,rot,r=.62,ticks=True):
        lathe(p,[(0,.02),(r*.55,.02),(r*.58,0),(r*.64,0),(r*.7,.035),(r,.09),(r*1.005,.1),(r*.99,.11),(r*.7,.06),(r*.62,.045),(0,.045)],w,32,loc,rot)
        for k,z,t in((.955,.108,.013),(.66,.056,.008)):o=torus(p,loc,r*k,t,b,a=32,b=5);o.rotation_euler=rot;R=Euler(rot).to_matrix();o.location=V(loc)+R@V((0,0,z))
        if ticks:
            for i in range(10):a=i*.628;p.box((loc[0]+math.cos(a)*r*.82,loc[1]+math.sin(a)*r*.82,loc[2]+.088),(.07,.022,.012),rot=(0,-.16,a),bev=0,m=b)
    p=Part();plate(p,(0,0,0),(0,0,0),ticks=False);plate(p,(.02,.015,.075),(0,0,.3));T.append(p.join('plate'))
    p=Part();L=4.5;wire=M('wire','#dfe3e8',.35) # dish rack
    p.box((L/2,0,.03),(L,1.15,.05),bev=.04,m=wh)
    for s in(-1,1):
        for z,y in((.12,.5),(.62,.56)):p.cyl((.05,s*y,z),(L-.05,s*y,z),.022,m=wire,seg=6)
        for i in range(8):x=.15+i*(L-.3)/7;p.cyl((x,s*.5,.05),(x,s*.56,.64),.016,m=wire,seg=5)
    for i in range(13):x=.25+i*(L-.5)/12;p.cyl((x,-.5,.12),(x,.5,.12),.016,m=wire,seg=5);p.cyl((x,-.18,.12),(x-.03,-.2,.42),.016,m=wire,seg=5);p.cyl((x,.18,.12),(x-.03,.2,.42),.016,m=wire,seg=5)
    for i in range(6):plate(p,(.52+i*.64,0,.63),(0,math.pi/2-.22,0),.55,False)
    T.append(p.join('rack'))
    p=Part() # mug
    d=dye();lathe(p,[(0,.04),(.3,.04),(.31,0),(.345,0),(.36,.04),(.36,.98),(.35,1.0),(.325,1.0),(.315,.97),(.31,.8)],d,30);disc(p,.84,.312,brown,seg=26);torus(p,(0,0,.1),.36,.012,dyed(),a=30,b=5)
    o=torus(p,(0,.42,.52),.24,.058,d,rot=(math.pi/2,0,math.pi/2),a=22,b=8,sc=(.85,1.15,1))
    lathe(p,[(0,.012),(.17,.012),(.17,0)],wh,20,(.355,-.06,.56),(0,math.pi/2,-.17));text(p,'#1',.19,dyed(),(.369,-.06,.56),rot=(math.pi/2,0,math.pi/2-.17),ext=.004);T.append(p.join('mug'))
    p=Part() # toaster
    p.box((0,0,.5),(.72,1.2,.8),bev=.42,m=ch,n=3);p.box((0,0,.08),(.76,1.22,.13),bev=.05,m=blk)
    for s in(-1,1):p.box((0,s*.24,.9),(.52,.17,.03),bev=.02,m=blk);p.box((0,s*.24,.88),(.42,.1,.3),bev=.04,m=bread)
    p.box((0,-.63,.5),(.12,.06,.42),bev=.02,m=blk);p.box((0,-.7,.62),(.2,.12,.07),bev=.03,m=blk);p.cyl((.35,.34,.28),(.39,.34,.28),.075,m=RD(),seg=16,bev=.01)
    for i in range(7):a=-.6+i*.73;p.sph((.363,.34+math.cos(a)*.125,.28+math.sin(a)*.125),.014,m=blk,seg=6)
    tube(p,[(0,.6,.12),(.05,.8,.04),(.2,.95,.03),(.1,1.2,.03),(.3,1.4,.03)],.025,blk);T.append(p.join('toaster'))
    p=Part() # salt shaker
    lathe(p,[(.2,0),(.215,.03),(.175,.5),(.17,.62),(.15,.66)],w,20,caps=True);lathe(p,[(.168,.64),(.172,.66),(.165,.76),(.12,.84),(0,.87)],ch,20);lathe(p,[(.206,.27),(.21,.28),(.199,.44),(.195,.45)],b,20);text(p,'SALT',.115,wh,(0,0,.36),wrap=.205)
    for i in range(7):a=i*1.047;q=0 if i==6 else .075;p.sph((math.cos(a)*q,math.sin(a)*q,.862-q*.22),.013,m=blk,seg=6)
    T.append(p.join('salt'))
    p=Part();torus(p,(0,0,.075),.13,.065,dye(),a=18,b=9);T.append(p.join('cereal'))
    p=Part();o=p.sph((0,0,.05),.075,(1.1,.9,.75),m=bread,seg=8);T.append(p.join('crumb'));jitter(T[-1],.02,14)
    p=Part();p.sph((0,0,.09),.1,m=M('pea','#4f9a34',.35),seg=12);T.append(p.join('pea'))
    p=Part();n=21;vs=[(math.cos(i*math.pi/n)*r,math.sin(i*math.pi/n)*r,z) for r,z in((.0,.075),(.1,.075),(.125,.06)) for i in range(2*n)]+[(math.cos(i*math.pi/n)*(.15 if i%2 else .135),math.sin(i*math.pi/n)*(.15 if i%2 else .135),0) for i in range(2*n)];m2=2*n
    grid(p,vs,[(j*m2+i,(j+1)*m2+i,(j+1)*m2+(i+1)%m2,j*m2+(i+1)%m2) for j in range(3) for i in range(m2)],dye());torus(p,(0,0,.076),.065,.008,wh,a=18,b=4);T.append(p.join('cap'))
    p=Part();p.cyl((0,0,0),(0,0,.09),.42,m=M('tom','#c22a1e',.3),seg=30,bev=.05);disc(p,.0925,.37,M('tomf','#e0563c',.3)) # what is left of the salad
    for i in range(6):a=i*1.047;p.sph((math.cos(a)*.22,math.sin(a)*.22,.09),.1,(1.25,.75,.14),rot=(0,0,a),m=M('tomj','#a81c14',.15),seg=12);p.sph((math.cos(a)*.24,math.sin(a)*.24,.102),.03,(1.4,.8,.4),rot=(0,0,a),m=M('tomp','#f0c878',.4),seg=6)
    T.append(p.join('tomato'))
    p=Part();p.cyl((0,0,0),(0,0,.08),.33,m=M('cuk','#2c6a24',.4),seg=26,bev=.03);disc(p,.0825,.29,M('cukf','#a9cc84',.4));disc(p,.0835,.17,M('cukm','#c9e0a8',.35))
    for i in range(8):a=i*.785;p.sph((math.cos(a)*.11,math.sin(a)*.11,.085),.028,(1.6,.7,.3),rot=(0,0,a),m=M('cukp','#eef2d0',.4),seg=6)
    T.append(p.join('cuke'))
    p=Part();p.prism([(0,-.17),(2.2,-.17),(2.75,-.02),(2.9,.15),(0,.17)],.02,.05,bev=.02,m=ch,axis='z');p.box((-.72,0,.055),(1.45,.3,.11),bev=.08,m=blk,n=3);p.box((.02,0,.05),(.12,.33,.1),bev=.02,m=ch)
    for x in(-1.15,-.72,-.3):p.cyl((x,0,.1),(x,0,.118),.045,m=ch,seg=10)
    T.append(p.join('knife'));return T

def sandbox():
    T=[];s=M('sandm','#cfa55c',.95);d=M('sandd','#6e4c24',.95);l=M('sandl','#e0bd78',.95);red=RD();wood=M('wood','#6a4526',.85);blk=K();yel=M('toyy','#f0b41c',.35);blu=M('toyb','#2f6fd6',.35);grn=M('toyg','#4a9a3c',.4);org=M('toyo','#e2661c',.35)
    def merlons(p,r,z,n,w=.16,h=.13,t=.12):
        for i in range(n):a=(i+.5)*2*math.pi/n;p.box((math.cos(a)*r,math.sin(a)*r,z+h/2),(t,w,h),rot=(0,0,a),bev=.03,m=l)
    def tier(p,r0,r1,z0,z1,seg=28,hole=None):
        lathe(p,[(r0,z0),(r1,z1-.04),(r1+.045,z1-.03),(r1+.045,z1),(hole or .01,z1)]+([(hole*.8,z1-.2),(0,z1-.22)] if hole else []),s,seg)
        torus(p,(0,0,z0+(z1-z0)*.5),(r0+r1)/2+.002,.012,d,a=seg,b=4)
    def flag(p,z,h=.34):p.cyl((0,0,z),(0,0,z+h),.016,m=wood,seg=6);grid(p,[(0,.01,z+h),(0,.01,z+h-.17),(0,.28,z+h-.085)],[(0,1,2)],red,.012)
    def window(p,r,z,a,w=.09,h=.13):p.box((math.cos(a)*r,math.sin(a)*r,z),(.05,w,h),rot=(0,0,a),bev=.02,m=d)
    p=Part();lathe(p,[(.5,0),(.52,.07),(.5,.09),(.62,.5),(.64,.52),(.64,.6),(.42,.6),(.36,.44),(0,.42)],s,28);disc(p,.43,.37,d);merlons(p,.53,.58,7,.24,.1,.17)
    torus(p,(math.cos(0)*.55,0,.2),.1,.022,d,rot=(0,math.pi/2,0),a=14,b=5);T.append(p.join('wall'));jitter(T[-1],.012,5)
    p=Part();tier(p,.66,.55,0,.46,hole=None);merlons(p,.53,.45,9,.15,.1,.1);tier(p,.42,.35,.46,.88);merlons(p,.33,.87,7,.12,.09,.09);tier(p,.22,.2,.88,1.16,20,.13);flag(p,1.06,.42)
    p.box((.6,0,.13),(.12,.17,.26),bev=.05,m=d);window(p,.6,.28,.8);window(p,.6,.28,-.8);window(p,.39,.68,.35);window(p,.39,.68,-.7);T.append(p.join('tower'));jitter(T[-1],.01,5)
    p=Part() # the grand keep
    tier(p,1.18,.98,0,.72,36);merlons(p,.96,.71,16,.2,.13,.12);tier(p,.8,.68,.72,1.36,32);merlons(p,.66,1.35,12,.18,.12,.11);tier(p,.5,.44,1.36,1.92,28,.3);merlons(p,.4,1.91,9,.16,.12,.1);flag(p,1.72,.75)
    p.box((1.05,0,.24),(.2,.44,.5),bev=.05,m=l);p.cyl((.95,0,.46),(1.15,0,.46),.22,m=l,seg=20);p.box((1.12,0,.22),(.12,.32,.44),bev=.02,m=wood);p.cyl((1.06,0,.43),(1.18,0,.43),.16,m=wood,seg=18)
    for y in(-.1,0,.1):p.cyl((1.19,y,0),(1.19,y,.52),.012,m=blk,seg=5)
    for z in(.14,.32):p.cyl((1.19,-.15,z),(1.19,.15,z),.012,m=blk,seg=5)
    for a in(.55,-.55,1.1,-1.1):window(p,1.08,.38,a,.11,.17)
    for a in(.4,-.4,1.2,-1.2):window(p,.745,1.06,a,.1,.16)
    for a in(0,.9,-.9):window(p,.475,1.64,a)
    for z,r in((.18,1.14),(.56,1.03),(.9,.77),(1.22,.71),(1.52,.49)):torus(p,(0,0,z),r,.008,d,a=36,b=3)
    T.append(p.join('keep'));jitter(T[-1],.01,5)
    p=Part();L=9;z=.12 # spade: blue handle with a grip, yellow blade
    p.cyl((.3,0,z),(6.1,0,z),.095,m=blu,seg=14)
    for i in range(9):p.cyl((.8+i*.55,0,z),(.84+i*.55,0,z),.102,m=blu,seg=14)
    torus(p,(.18,0,z),.19,.075,blu,a=20,b=8);p.cyl((5.7,0,z),(6.5,0,z+.01),.14,.17,m=yel,seg=14,bev=.02)
    vs=[];n=10;C=((6.3,.2,.1),(6.7,.36,.12),(7.4,.42,.12),(8.2,.4,.1),(8.7,.28,.06),(9.0,.04,.03))
    for x,w,zz in C:vs+=[(x,w*(2*j/n-1),zz+.02+.13*abs(2*j/n-1)**2.2) for j in range(n+1)]
    grid(p,vs,[(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1) for i in range(len(C)-1) for j in range(n)],yel,.05);p.cyl((6.3,0,z+.05),(7.7,0,.13),.08,.03,m=yel,seg=10);p.cyl((6.2,0,z+.1),(6.2,0,z+.2),.035,m=WH(),seg=10);T.append(p.join('shovel'))
    p=Part();L=7;p.cyl((0,0,.13),(6.3,0,.16),.075,m=grn,seg=12);p.sph((0,0,.13),.09,m=grn,seg=12)
    for i in range(7):p.cyl((.7+i*.75,0,.134),(.74+i*.75,0,.134),.083,m=grn,seg=12)
    p.cyl((6.1,0,.16),(6.5,0,.2),.1,.12,m=red,seg=12);p.box((6.55,0,.22),(.16,.86,.12),bev=.05,m=red)
    for i in range(5):y=-.36+i*.18;p.limb((6.58,y,.22),(6.85,y,.2),.035,m=red);p.limb((6.85,y,.2),(6.98,y,.02),.035,.022,m=red)
    p.cyl((3.2,0,.2),(3.2,0,.225),.04,m=WH(),seg=10);T.append(p.join('rake'))
    def star5(p,R,h,m,mb,bumps):
        vs=[(0,0,h)];N=10
        for t in(.35,.7,1.0):
            for k in range(40):
                a=k*2*math.pi/40;q=.5+.5*math.cos(5*a);r=R*(.40+.60*q**1.6);vs.append((math.cos(a)*r*t,math.sin(a)*r*t,h*(1-t**2.2)*(.75+.25*q)+(.0 if t==1 else .02)))
        grid(p,vs,[(0,1+k,1+(k+1)%40) for k in range(40)]+[(1+i*40+k,1+(i+1)*40+k,1+(i+1)*40+(k+1)%40,1+i*40+(k+1)%40) for i in range(2) for k in range(40)],m)
        if bumps:
            for i in range(5):
                for j in range(4):a=i*1.2566;r=R*(.12+.2*j);p.sph((math.cos(a)*r,math.sin(a)*r,h*(1-(r/R)**1.7)+.012),.04-.006*j,(1,1,.6),m=mb,seg=8)
    p=Part();star5(p,.72,.2,M('starred','#d2473c',.6),M('starl','#f0a890',.6),1);T.append(p.join('star',ang=60))
    p=Part();star5(p,.17,.05,M('stard','#d9804a',.7),None,0);T.append(p.join('starfish',ang=60))
    def scallop(p,R,m,m2,tilt):
        n=33;vs=[]
        for i in range(8):
            t=i/7
            for k in range(n):a=-1.3+2.6*k/(n-1);q=.5+.5*math.cos(k*math.pi/2);r=R*t*(1+.05*q*t);vs.append(((.3*R*math.sin(min(1,t*1.02)*math.pi*.62))+.035*R*q*t*2,math.sin(a)*r,math.cos(a)*r))
        o=grid(p,vs,[(i*n+k,i*n+k+1,(i+1)*n+k+1,(i+1)*n+k) for i in range(7) for k in range(n-1)],m,R*.05);o.rotation_euler=(0,-tilt,0);o.location=(0,0,R*.1)
        p.box((R*.03,0,R*.09),(R*.2,R*.5,R*.16),bev=.02,m=m2)
    p=Part();scallop(p,.62,M('shellw','#d9c4ae',.45),M('shellp','#e2a892',.5),.45);T.append(p.join('shellp',ang=50))
    p=Part();scallop(p,.17,M('shellw','#d9c4ae',.45),M('shellp','#e2a892',.5),1.15);T.append(p.join('shell',ang=50))
    p=Part();fp=M('footp','#a9813f',1);p.sph((0,-.11,-.012),.1,(1.5,.75,.18),m=fp,seg=10);p.sph((.3,.11,-.012),.1,(1.5,.75,.18),m=fp,seg=10);T.append(p.join('footp'))
    p=Part();g=M('dino','#3f9a50',.35);gd=M('dinod','#246a34',.4);gl=M('dinol','#a4d49a',.45);cl=WH() # green toy dinosaur, facing +X
    p.loft([(-.95,.32,.02,.02,2),(-.7,.36,.075,.07,2),(-.45,.46,.16,.16,2.1),(-.2,.55,.27,.26,2.2),(.1,.57,.29,.28,2.2),(.32,.6,.22,.23,2.1),(.5,.72,.13,.15,2),(.66,.92,.095,.11,2),(.78,1.1,.085,.09,2),(.86,1.2,.06,.06,2)],g,18)
    p.sph((.0,0,.45),.24,(1.5,.92,.7),m=gl,seg=16);p.sph((.92,0,1.2),.13,(1.35,.8,.75),m=g,seg=14);p.sph((1.04,0,1.16),.075,(1.2,.9,.7),m=g,seg=12);p.box((1.04,0,1.13),(.2,.115,.012),bev=0,m=gd)
    for y in(-1,1):
        p.sph((.93,y*.085,1.245),.034,m=WH(),seg=8);p.sph((.945,y*.105,1.25),.02,m=blk,seg=8)
        for x,k in((-.22,1),(.26,-1)):
            p.limb((x,y*.2,.42),(x+.03*k,y*.25,.2),.12,.085,m=g);p.limb((x+.03*k,y*.25,.2),(x+.04,y*.25,.07),.085,.075,m=g);p.sph((x+.07,y*.25,.045),.085,(1.3,1,.55),m=g,seg=10)
            for j in(-1,0,1):p.sph((x+.165,y*.25+j*.045,.03),.025,(1.3,.8,.8),m=cl,seg=6)
    for i,(x,zz,h) in enumerate(((-.52,.6,.15),(-.32,.72,.2),(-.1,.8,.24),(.13,.82,.24),(.34,.8,.2),(.52,.86,.14))):p.prism([(x-h*.55,zz-.03),(x+h*.5,zz-.02),(x-.02,zz+h)],-.03,.03,bev=.02,m=gd)
    T.append(p.join('dino',ang=50))
    p=Part();R=.6;cols=[M('toyr','#d8342c',.3),M('toyw','#f2f1ec',.3),yel,M('toyw','#f2f1ec',.3),blu,M('toyw','#f2f1ec',.3),grn,M('toyw','#f2f1ec',.3)] # beach ball
    o=p.sph((0,0,R),R,m=cols[1],seg=32)
    o.data.materials.clear()
    for m in cols:o.data.materials.append(m)
    for f in o.data.polygons:c=f.center;f.material_index=1 if abs(c.z)>R*.955 else int((math.atan2(c.y,c.x)/(2*math.pi)%1)*8)%8
    o.rotation_euler=(.5,.55,0);T.append(p.join('beachball'))
    p=Part() # toy dump truck: orange cab, yellow bed full of sand
    p.box((0,0,.3),(1.75,.5,.12),bev=.03,m=blk);p.box((.6,0,.62),(.5,.66,.62),bev=.12,m=org);p.box((.58,0,.76),(.34,.68,.24),bev=.03,m=GL());p.box((.845,0,.76),(.03,.5,.22),bev=.02,m=GL());p.box((.865,0,.46),(.04,.4,.14),bev=.01,m=blk);p.box((.9,0,.3),(.12,.7,.1),bev=.03,m=GY())
    for y in(-1,1):p.sph((.87,y*.25,.5),.05,(.5,1,1),m=yel,seg=10)
    vs=[(-.92,-.3,.42),(.22,-.3,.42),(.22,.3,.42),(-.92,.3,.42),(-1.08,-.4,.86),(.3,-.4,.86),(.3,.4,.86),(-1.08,.4,.86)];grid(p,vs,[(0,1,2,3),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)],yel,.05);p.box((.3,0,.93),(.08,.84,.1),bev=.02,m=yel);p.box((.48,0,.96),(.4,.74,.06),bev=.02,m=yel)
    for i in range(5):
        for y in(-1,1):x=-.85+i*.26;p.box((x-.03,y*.375,.64),(.05,.05,.42),rot=(y*-.22,0,0),bev=.01,m=yel)
    p.sph((-.4,0,.74),.42,(1.35,.8,.42),m=M('sandload','#a87a3c',.95),seg=18)
    for x in(-.62,-.2,.6):
        for y in(-1,1):p.cyl((x,y*.26,.22),(x,y*.42,.22),.22,m=blk,seg=20,bev=.04);p.cyl((x,y*.41,.22),(x,y*.435,.22),.1,m=GY(),seg=14,bev=.01)
    for y in(-1,1):p.cyl((.27,y*.3,.4),(.27,y*.3,.98),.035,m=GY(),seg=8)
    T.append(p.join('dumptruck'));return T

def stack3(name,W=(1.3,1.12,1.34)):
    p=Part();z=0;pg=M('pages','#ece2cc',.85)
    for i,(c,a) in enumerate((('#2f62c4',.0),('#2f8a46',-.16),('#c8382f',.2))):
        m=M('bookc%d'%i,c,.5);w=W[i];d=.92-.05*i;h=.19-.01*i;R=Matrix.Rotation(a,4,'Z');q=lambda x,y,zz:tuple(R@V((x,y,zz)))
        for zz in(z+.014,z+h-.014):p.box(q(0,0,zz),(d,w,.028),rot=(0,0,a),bev=.012,m=m)
        p.box(q(-d/2+.02,0,z+h/2),(.045,w,h),rot=(0,0,a),bev=.03,m=m);p.box(q(.0,0,z+h/2),(d-.09,w-.07,h-.05),rot=(0,0,a),bev=0,m=pg)
        for k in(-1,0,1):p.box(q(.0,0,z+h/2+k*.035),(d-.08,w-.06,.006),rot=(0,0,a),bev=0,m=M('pagel','#c9bb9c',.9))
        z+=h
    p.box(tuple(Matrix.Rotation(.2,4,'Z')@V((.05,.05,z+.002))),(.3,.7,.008),rot=(0,0,.2),bev=0,m=WH());return p.join(name)
def living():
    T=[];fb=M('fabric','#56667f',.95);fd=M('fabricd','#3e4a60',.95);fl=M('fabricl','#71829c',.95);dw=M('woodk','#3c2718',.6);dl=M('woodm','#5c3c24',.6);feet=M('woodf','#7a4a26',.7);gold=M('gold','#c99c44',.3,metal=.7);blk=K()
    def sofa(name,W,n):
        p=Part();h=W/2
        p.box((0,0,.3),(1.15,W-.3,.32),bev=.12,m=fb);p.box((-.42,0,.66),(.36,W-.34,.86),rot=(0,-.12,0),bev=.3,m=fb,n=3)
        cw=(W-.72)/n
        for i in range(n):y=-W/2+.36+cw*(i+.5);p.box((.1,y,.53),(.92,cw-.03,.2),bev=.16,m=fl,n=3);p.box((-.2,y,.8),(.2,cw-.08,.46),rot=(0,-.2,0),bev=.2,m=fb,n=3)
        for s in(-1,1):p.cyl((-.55,s*(h-.17),.72),(.56,s*(h-.17),.72),.19,m=fb,seg=18,bev=.05);p.box((0,s*(h-.17),.42),(1.1,.3,.56),bev=.08,m=fb);torus(p,(.565,s*(h-.17),.72),.13,.012,fd,rot=(0,math.pi/2,0),a=16,b=4)
        for i in range(n*3):y=-h+.45+(W-.9)*(i+.5)/(n*3);p.sph((-.3,y,1.0),.03,m=fd,seg=8)
        for x in(-.42,.42):
            for s in(-1,1):p.cyl((x,s*(h-.32),0),(x,s*(h-.32),.16),.05,.07,m=feet,seg=10)
        return p.join(name)
    T+=[sofa('couch',3.6,2),sofa('chair',2.0,1)]
    p=Part();W=2.9;p.box((0,0,.45),(.8,W,.58),bev=.03,m=dw);p.box((0,0,.77),(.88,W+.08,.07),bev=.03,m=dl)
    for i in(-1,0,1):
        y=i*.93;p.box((.405,y,.45),(.03,.86,.48),bev=.02,m=dl);p.box((.42,y,.45),(.02,.7,.34),bev=.02,m=dw);p.sph((.45,y+.29,.46),.035,m=gold,seg=10)
    for x in(-.3,.3):
        for s in(-1,1):p.cyl((x,s*(W/2-.15),0),(x,s*(W/2-.15),.18),.045,.06,m=dl,seg=8)
    T.append(p.join('console'))
    p=Part();W=1.65;H=1.75;D=.5;r=random.Random(11) # bookshelf
    for s in(-1,1):p.box((0,s*(W/2-.04),H/2),(D,.08,H),bev=.02,m=dl)
    p.box((-D/2+.02,0,H/2),(.04,W-.1,H-.04),bev=0,m=dw);p.box((0,0,H-.03),(D+.06,W+.06,.08),bev=.02,m=dl);p.box((0,0,.07),(D,W-.1,.12),bev=.01,m=dl)
    bc=[M('bookc0','#2f62c4',.5),M('bookc1','#2f8a46',.5),M('bookc2','#c8382f',.5),M('bookc3','#e0a22a',.5),M('bookc4','#8a4fc0',.5),M('bookc5','#d8609a',.5)]
    for k in range(4):
        z=.14+k*.395
        if k:p.box((0,0,z-.02),(D-.03,W-.12,.035),bev=0,m=dl)
        y=-W/2+.1
        while y<W/2-.17:t=r.uniform(.07,.125);h=r.uniform(.25,.33);ln=r.choice((0,0,0,0,.16));p.box((.03,y+t/2+(ln*.12),z+h/2),(.34+r.uniform(-.04,.04),t-.008,h),rot=(ln,0,0),bev=.012,m=bc[r.randrange(6)]);y+=t+ln*.35
    T.append(p.join('shelf'))
    def lamp(name,R,H,base,pole,cord):
        p=Part();sh=M('shade','#ecd48a',.8);p.cyl((0,0,0),(0,0,.06),R*.62,R*.55,m=base,seg=24,bev=.02);p.cyl((0,0,.05),(0,0,H-.2),.032,m=pole,seg=10);p.sph((0,0,H*.45),.05,m=pole,seg=10)
        n=48;vs=[]
        for q,z in((1,H-.42),(.66,H)):vs+=[(math.cos(i*2*math.pi/n)*R*q*(1.0 if i%2 else .965),math.sin(i*2*math.pi/n)*R*q*(1.0 if i%2 else .965),z) for i in range(n)]
        grid(p,vs,[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)],sh,.012)
        torus(p,(0,0,H-.42),R*.99,.016,gold,a=32,b=5);torus(p,(0,0,H),R*.655,.014,gold,a=32,b=5);p.sph((0,0,H-.26),.1,m=M('bulb','#fff2c4',.3),seg=12);p.cyl((0,0,H-.05),(0,0,H-.02),R*.6,m=sh,seg=24)
        if cord:tube(p,[(0,.2,.04),(.1,.45,.02),(-.1,.7,.02),(.1,.95,.02)],.02,blk)
        else:p.cyl((.2,.08,H-.62),(.2,.08,H-.4),.008,m=gold,seg=4);p.sph((.2,.08,H-.64),.022,m=gold,seg=6)
        return p.join(name)
    T.append(lamp('lamp',.34,1.85,K(),M('chrome','#c6ccd3',.22,metal=.8),1));lamp2=lambda:lamp('lampshade',.5,1.7,dw,gold,0)
    p=Part();W=2.4;p.box((0,0,.62),(1.25,W,.1),bev=.06,m=dl);p.box((0,0,.52),(1.05,W-.25,.12),bev=.02,m=dw)
    for x in(-1,1):
        for s in(-1,1):p.cyl((x*.48,s*(W/2-.18),0),(x*.46,s*(W/2-.2),.5),.055,.08,m=feet,seg=10,bev=.01);torus(p,(x*.475,s*(W/2-.19),.3),.075,.018,feet,a=12,b=5)
    for i in range(6):p.box((-.5+i*.2,0,.672),(.008,W-.1,.004),bev=0,m=dw)
    T.append(p.join('table'))
    d=dye();dd=dyed()
    for eng in(0,1): # wooden train
        p=Part();p.box((0,0,.2),(1.15,.46,.1),bev=.03,m=dd)
        for x in(-.34,.34):
            for s in(-1,1):p.cyl((x,s*.2,.15),(x,s*.29,.15),.15,m=blk,seg=18,bev=.03);p.cyl((x,s*.285,.15),(x,s*.3,.15),.06,m=GY(),seg=10)
        for x in(-1,1):p.box((x*.62,0,.2),(.14,.08,.06),bev=.02,m=GY())
        if eng:
            p.cyl((-.1,0,.47),(.5,0,.47),.2,m=d,seg=20,bev=.03);p.cyl((.49,0,.47),(.53,0,.47),.16,m=blk,seg=18);p.box((-.33,0,.56),(.42,.46,.62),bev=.05,m=d);p.box((-.33,0,.9),(.54,.54,.07),bev=.03,m=dd);p.box((-.33,0,.7),(.26,.475,.2),bev=.02,m=M('win','#a9dcf2',.1))
            p.cyl((.32,0,.62),(.32,0,.86),.06,.1,m=blk,seg=14);p.sph((.05,0,.68),.075,m=gold,seg=12);p.sph((.54,0,.6),.055,m=M('lampy','#ffe08a',.3),seg=10)
            for x in(.08,.38):torus(p,(x,0,.47),.202,.014,gold,rot=(0,math.pi/2,0),a=20,b=5)
            p.prism([(.56,.22),(.56,.08),(.74,.04)],-.2,.2,bev=.02,m=GY())
        else:
            p.box((0,0,.48),(1.0,.46,.46),bev=.05,m=d);p.box((0,0,.74),(1.08,.52,.07),bev=.04,m=dd);p.box((0,0,.31),(1.02,.475,.05),bev=.01,m=dd)
            for x in(-.29,0,.29):p.box((x,0,.54),(.19,.475,.2),bev=.02,m=M('win','#a9dcf2',.1))
        T.append(p.join('trainE' if eng else 'traincar'))
    wd=M('woodp','#e2c08a',.8);wh=WH();S=.64;L='ABCXYZ'
    for i in range(6): # alphabet blocks: coloured faces in a pale wooden frame
        p=Part();h=S/2;p.box((0,0,h),(S,S,S),bev=.07,m=d)
        for f in range(5):
            Rm=[Matrix.Identity(3),Matrix.Rotation(math.pi/2,3,'Z'),Matrix.Rotation(-math.pi/2,3,'Z'),Matrix.Rotation(math.pi,3,'Z'),Matrix.Rotation(-math.pi/2,3,'Y')][f];c=V((0,0,h));e=Rm.to_euler()
            for a,b2,sz in((0,1,(.03,S*.84,.06)),(0,-1,(.03,S*.84,.06)),(1,0,(.03,.06,S*.84)),(-1,0,(.03,.06,S*.84))):p.box(tuple(c+Rm@V((h,a*S*.39,b2*S*.39))),sz,rot=e,bev=.015,m=wd)
            o=text(p,L[(i+(0,2,4,3,1)[f])%6],.36,wh,ext=.012);o.rotation_mode='QUATERNION';o.rotation_quaternion=(Rm@Euler(UP).to_matrix()).to_quaternion();o.location=c+Rm@V((h+.004,0,0))
        T.append(p.join('block%d'%i))
    p=Part();pk=M('slipper','#d8658e',.9);ln=M('lining','#f2e4e6',.95);R=[(-.66,.2),(-.55,.27),(-.2,.27),(.15,.31),(.45,.33),(.66,.24),(.74,.0)];o2=[(x,y) for x,y in R]+[(x,-y) for x,y in reversed(R[:-1])] # fluffy slipper
    p.prism(o2,0,.09,bev=.03,m=M('sole','#8a4460',.9),axis='z');p.prism([(x*.94,y*.9) for x,y in o2],.08,.14,bev=.02,m=ln,axis='z')
    p.loft([(-.02,.24,.29,.2,2.3),(.2,.25,.325,.22,2.3),(.45,.22,.31,.18,2.3),(.64,.17,.2,.12,2.2),(.73,.12,.08,.06,2)],pk,20);p.sph((-.03,0,.26),.27,(.25,1.0,.68),m=ln,seg=18)
    r=random.Random(4)
    for i in range(40):a=r.uniform(-1.3,1.3);p.sph((-.03+r.uniform(-.03,.03),math.sin(a)*.29,.24+math.cos(a)*.19),r.uniform(.045,.07),m=ln,seg=6)
    torus(p,(-.33,0,.16),.27,.05,pk,a=24,b=7,sc=(1.2,1,1));T.append(p.join('slipper'))
    p=Part();p.box((0,0,.085),(.36,1.12,.16),bev=.09,m=blk,n=3) # remote
    for y,x,m,q in((-.42,.0,RD(),.055),(-.2,-.08,GY(),.04),(-.2,.08,GY(),.04),(-.05,-.08,M('stud','#f2b82c',.4),.04),(-.05,.08,GY(),.04),(.1,-.08,GY(),.04),(.1,.08,M('bookc0','#2f62c4',.5),.04)):p.cyl((x,y,.15),(x,y,.185),q,m=m,seg=12,bev=.01)
    torus(p,(0,.35,.165),.09,.022,GY(),a=18,b=6);p.cyl((0,.35,.15),(0,.35,.18),.045,m=GY(),seg=12);T.append(p.join('remote'))
    T.append(stack3('books'))
    p=Part();s=.2;p.box((0,0,s/2),(s,s,s),bev=.07,m=M('ivory','#f0ede2',.35))
    for q in((.05,.05,s),(-.05,-.05,s),(0,0,s),(s/2,.045,.145),(s/2,-.045,.055),(.05,-s/2,.1),(-.05,-s/2,.1)):p.sph(q,.018,(1,1,1),m=blk,seg=6)
    T.append(p.join('dice'))
    p=Part();p.cyl((-.2,0,.055),(.13,0,.055),.055,m=d,seg=10);p.cyl((.13,0,.055),(.24,0,.055),.045,.015,m=d,seg=10)
    for x in(-.12,.07):p.cyl((x-.018,0,.055),(x+.018,0,.055),.057,m=dd,seg=10)
    T.append(p.join('crayon'))
    p=Part();pts=[]
    for f in range(4):
        a=f*math.pi/2;kn=1 if f%2==0 else -1;R2=Matrix.Rotation(a,2)
        for t in[(-.14,.14),(-.045,.14)]+[(-.045*math.cos(u)*1.35,.14+kn*(.045+.05*math.sin(u))) for u in(.3,1.0,1.57,2.14,2.84)]+[(.045,.14)]:q=R2@V((-t[0],t[1]));pts.append((q.x,q.y))
    p.prism(pts,0,.045,bev=0,m=d,axis='z');T.append(p.join('puzzle'))
    p=Part();r=random.Random(8);g=M('lint','#a39b8b',1) # carpet lint
    p.sph((0,0,.035),.085,(1.2,.9,.5),m=g,seg=8)
    for i in range(9):a=i*.7+r.random()*.4;q=r.uniform(.12,.19);p.cyl((math.cos(a)*.05,math.sin(a)*.05,.05),(math.cos(a)*q,math.sin(a)*q,r.uniform(.02,.12)),.006,m=g,seg=3)
    T.append(p.join('dust'));return T+[lamp2()]

def desk():
    T=[];blk=K();key=M('keycap','#e4e6ea',.5);wh=WH()
    p=Part();W=1.5;p.box((0,0,.06),(.66,W,.1),rot=(0,-.05,0),bev=.05,m=blk);Z=lambda x:.112-x*.05*-1*-1
    for r,(n,x) in enumerate(((9,-.2),(8,-.05),(8,.1))):
        for i in range(n):y=-W/2+.115+(.07 if r else 0)*(r*.6)+i*(W-.2)/8.6;p.box((x,y,Z(x)+.018),(.115,.115,.05),rot=(0,-.05,0),bev=.03,m=key);p.box((x-.02,y,Z(x)+.045),(.02,.05,.003),bev=0,m=GY())
    p.box((.24,0,Z(.24)+.018),(.1,.66,.05),bev=.03,m=key);p.sph((-.29,W/2-.1,.135),.022,m=M('glowy','#7dffb0',.3),seg=8);tube(p,[(-.33,0,.07),(-.5,.05,.03),(-.65,.25,.025),(-.6,.55,.025),(-.8,.8,.025)],.022,blk);T.append(p.join('keyboard'))
    p=Part();rm=M('foilr','#d63a1c',.3);ym=M('foily','#eeb322',.3) # crisp packet, standing
    n=16;m2=14;vs=[];W=.76;H=1.05
    for side in(1,-1):
        for i in range(m2+1):
            v=i/m2
            for j in range(n+1):
                u=j/n*2-1;puff=(1-abs(u)**2.4)*max(0,math.sin(math.pi*min(1,max(0,(v-.04)/.92))))**.55;q=V((u*W/2*(1-.06*math.sin(math.pi*v)),0,v*H));vs.append((side*(.2*puff+.004)+.016*noise.noise(V((u*3,v*4,side*3)))*(1 if puff>.05 else 0)-v*.12,q.x,q.z+.02))
    a=(m2+1)*(n+1);f1=[(i*(n+1)+j,i*(n+1)+j+1,(i+1)*(n+1)+j+1,(i+1)*(n+1)+j) for i in range(m2) for j in range(n)];o=grid(p,vs,f1+[tuple(reversed([k+a for k in f])) for f in f1],rm);o.data.materials.append(ym)
    for i,f in enumerate(o.data.polygons):
        if 9<=(i%n)<14:f.material_index=1
    for z in(.0,H-.03):
        for j in range(12):p.box((-(z/H)*.12,-W/2+.03+j*(W-.06)/11,z+.03),(.022,.03,.07),bev=0,m=M('foild','#8a2210',.5))
    lathe(p,[(.215,0),(.2,.015),(0,.03)],wh,24,(.15,0,.58),(0,math.pi/2-.1,0));p.o[-1].scale=(.8,1.15,1);text(p,'CHIPS',.125,M('foilr','#d63a1c',.3),(.182,0,.58),rot=(math.pi/2-.1,0,math.pi/2),ext=.004);text(p,'FAMILY SIZE',.055,wh,(.175,0,.27),rot=(math.pi/2,0,math.pi/2),ext=.004);T.append(p.join('chips',ang=70))
    p=Part();pk=M('rubber','#e58a88',.8);p.box((0,0,.17),(.42,.8,.34),bev=.09,m=M('eraser','#e0607e',.8),n=3);p.box((0,.1,.17),(.432,.44,.352),bev=.05,m=wh);p.box((0,.1,.13),(.437,.442,.09),bev=.0,m=inkb());text(p,'SOFT',.1,wh,(.2195,.1,.13),rot=UP,ext=.003);T.append(p.join('eraser'))
    p=Part();ch=chrome();pts=[(-.17,-.07),(.13,-.07),(.2,-.05),(.22,0),(.2,.05),(.13,.07),(-.13,.07),(-.19,.05),(-.2,.015),(-.18,-.025),(-.13,-.04),(.08,-.04),(.13,-.01),(.12,.03),(.06,.04),(-.08,.04)];tube(p,[(x,y,.02) for x,y in pts],.013,ch);T.append(p.join('paperclip'))
    p=Part();n=6;vs=[(-.16+.32*i/n,-.16+.32*j/n,.008+.07*(max(0,i/n+j/n-1.1))**2*2) for i in range(n+1) for j in range(n+1)];grid(p,vs,[(i*(n+1)+j,(i+1)*(n+1)+j,(i+1)*(n+1)+j+1,i*(n+1)+j+1) for i in range(n) for j in range(n)],M('dyep','#ffe06a',.9))
    for k in(-1,0,1):p.box((-.02-.0,-.01+k*.07,.013),(.2,.012,.003),bev=0,m=M('stamp','#7a5a10',.6))
    T.append(p.join('sticky'));return T

def bath():
    T=[];wh=WH();pw=M('tissue','#c9c5be',.95);cd=M('card','#b98a52',.9);ch=chrome()
    p=Part();R=.52;W=1.05 # toilet roll on its side, the loose end trailing
    o=lathe(p,[(.17,-W/2),(R,-W/2),(R+.004,-W/2+.01),(R+.004,W/2-.01),(R,W/2),(.17,W/2)],pw,40,(0,0,R),(math.pi/2,0,0));lathe(p,[(.17,-W/2-.004),(.18,-W/2-.004),(.165,W/2),(.15,W/2),(.15,-W/2-.004),(.17,-W/2-.004)],cd,24,(0,0,R),(math.pi/2,0,0))
    for r in(.25,.33,.41,.48):
        for s in(-1,1):torus(p,(0,s*(W/2+.001),R),r,.004,M('tissued','#9a9388',.95),rot=(math.pi/2,0,0),a=32,b=3)
    S=[(math.cos(a)*(R+.012),R+math.sin(a)*(R+.012)) for a in(.9,.5,.1,-.3,-.7,-1.1)]+[(.38,.03),(.62,.02),(.85,.05),(1.05,.02)];n=len(S);grid(p,[(x,y,z) for x,z in S for y in(-W/2+.01,W/2-.01)],[(2*i,2*i+1,2*i+3,2*i+2) for i in range(n-1)],pw,.012);T.append(p.join('tproll'))
    p=Part();d=dye();lathe(p,[(0,0),(.27,0),(.3,.03),(.31,.08),(.31,.98),(.27,1.1),(.12,1.17),(.1,1.2)],d,28);p.cyl((0,0,1.18),(0,0,1.3),.12,m=wh,seg=18,bev=.02);p.cyl((0,0,1.3),(0,0,1.4),.035,m=wh,seg=10);p.box((.07,0,1.43),(.3,.13,.07),bev=.03,m=wh);p.cyl((.2,0,1.42),(.23,0,1.36),.025,m=wh,seg=8) # shampoo
    n=9;vs=[(math.cos(-.75+1.5*i/n)*.316,math.sin(-.75+1.5*i/n)*.316,z) for z in(.28,.82) for i in range(n+1)];grid(p,vs,[(i,i+1,n+2+i,n+1+i) for i in range(n)],wh)
    for z,w,h in((.7,.34,.07),(.58,.26,.04),(.5,.3,.03),(.42,.2,.03),(.35,.26,.02)):vs=[(math.cos(a)*.3185,math.sin(a)*.3185,zz) for zz in(z-h/2,z+h/2) for a in(-w/.62,0,w/.62)];grid(p,vs,[(0,1,4,3),(1,2,5,4)],dyed())
    T.append(p.join('shampoo'))
    p=Part();sb=M('soap','#dfeaf2',.35);p.box((0,0,.15),(.56,.86,.28),bev=.24,m=sb,n=3);p.box((0,0,.285),(.32,.58,.02),bev=.02,m=sb);text(p,'SOAP',.17,M('soapd','#8fb0c8',.4),(0,0,.298),rot=(0,0,math.pi/2),ext=.006);r=random.Random(2)
    for i in range(26):a=i*2.4;q=.4+.16*r.random();p.sph((math.cos(a)*q*.75,math.sin(a)*q*1.1,.03),r.uniform(.03,.075),m=M('suds','#f4f4fa',.15),seg=8)
    T.append(p.join('soapbar'))
    p=Part();ys=M('spongey','#e3b62c',.95);gs=M('spongeg','#2f7430',1);o=p.box((0,0,.21),(.66,1.1,.4),bev=.07,m=ys);p.box((0,0,.47),(.66,1.1,.13),bev=.04,m=gs);r=random.Random(6);hole=M('spongeh','#8a6410',1)
    for i in range(46):
        k=i%3;u,z=r.uniform(-.5,.5),r.uniform(.06,.37);q=(.331,u,z) if k else (u*.58,-.551,z);p.sph(q,r.uniform(.018,.045),(.25,1,.8) if k else (1,.25,.8),m=hole,seg=7)
    for i in range(50):p.box((r.uniform(-.3,.3),r.uniform(-.52,.52),.538),(.12,.014,.014),rot=(0,0,r.random()*3),bev=0,m=gs)
    T.append(p.join('sponge'))
    p=Part();rr=M('plungr','#b52a22',.35);lathe(p,[(.4,.0),(.44,.02),(.45,.07),(.41,.12),(.4,.2),(.3,.33),(.15,.41),(.12,.5),(.09,.52)],rr,30);lathe(p,[(.4,.0),(.36,.02),(.33,.12),(0,.2)],rr,30);p.cyl((0,0,.48),(0,0,1.95),.062,.055,m=M('woodp','#c99a5c',.8),seg=12);p.sph((0,0,1.95),.062,m=M('woodp','#c99a5c',.8),seg=12);T.append(p.join('plunger'))
    p=Part();L=6;bl=M('brush','#1e8fd6',.25) # toothbrush
    p.loft([(0,.12,.05,.05,2.4),(.12,.12,.15,.09,2.4),(1.6,.13,.17,.1,2.4),(3.0,.14,.13,.09,2.3),(3.9,.15,.085,.08,2.2),(4.5,.13,.08,.06,2.2),(4.75,.12,.17,.055,2.6),(5.8,.12,.18,.055,2.6),(6,.12,.09,.04,2.2)],bl,16)
    for i in range(7):p.box((.8+i*.26,0,.232),(.09,.2,.025),bev=.02,m=wh)
    for i in range(6):
        for y in(-.1,0,.1):p.cyl((4.88+i*.17,y,.16),(4.88+i*.17,y*1.08,.42-(.03 if i%2 else 0)),.052,m=M('bristle','#5cc4ee',.8) if i in(1,4) else wh,seg=7)
    T.append(p.join('toothbrush'))
    p=Part();p.sph((0,0,.012),.11,(1.15,.95,.5),m=M('drop','#bfe2f2',.05),seg=12);T.append(p.join('droplet'))
    p=Part();tube(p,[(-.24,0,.012),(-.15,.1,.02),(-.03,-.09,.03),(.08,.07,.02),(.16,.1,.015),(.2,-.03,.02),(.3,0,.012)],.007,M('hair','#33241a',.6),);T.append(p.join('hair'));return T

def attic():
    T=[];cd=M('card','#b98a52',.92);cl=M('cardl','#c79c62',.92);cx=M('cardd','#8a6236',.95);tp=M('tape','#d9c184',.45);wh=WH();dw=M('trunkw','#4a2d1c',.6);dl=M('trunkl','#6b4329',.55);br=M('brass','#c9983c',.3,metal=.7);ink=M('stamp','#7a2018',.7);blk=K()
    def carton(p,c,s,h,a=0,m=None,label=True,crush=0):
        m=m or cd;R=Matrix.Rotation(a,3,'Z');q=lambda x,y,z:tuple(V((c[0],c[1],c[2]))+R@V((x,y,z)))
        p.box(q(0,0,h/2),(s,s,h),rot=(0,0,a),bev=.03,m=m);p.box(q(s*.253,0,h+.006),(s*.49,s*.985,.014),rot=(0,.015+crush,a),bev=0,m=m);p.box(q(-s*.253,0,h+.006),(s*.49,s*.985,.014),rot=(0,-.015-crush,a),bev=0,m=m)
        if not crush:p.box(q(0,0,h+.017),(s*.13,s*1.004,.008),rot=(0,0,a),bev=0,m=tp)
        for e in(-1,1):p.box(q(0,e*s*.5,h-.1),(s*.13,.012,.22),rot=(0,0,a),bev=0,m=tp)
        for i in range(1,9):
            for e in(0,1):t=-s/2+s*i/9;p.box(q(*((s*.5,t) if e else (t,-s*.5)),h*.5),((.008,.012,h*.92) if e else (.012,.008,h*.92)),rot=(0,0,a),bev=0,m=cx if i%3==0 else m)
        if label:
            p.box(q(s*.505,s*.12,h*.6),(.012,s*.44,h*.24),rot=(0,0,a),bev=0,m=wh);o=text(p,'FRAGILE',s*.095,ink,q(s*.512,s*.12,h*.6),rot=(math.pi/2,0,math.pi/2+a),ext=.003)
            for k in(-1,1):p.prism([(-.045,0),(.045,0),(0,.075)],-.004,.004,bev=0,m=ink,axis='x');o=p.o[-1];o.location=q(s*.509,-s*.28+k*.07,h*.62);o.rotation_euler=(0,0,a)
    def trunk(p,W,D,H,openlid=False):
        p.box((0,0,H*.32),(D,W,H*.64),bev=.03,m=dw);n=14
        L=Part() if False else None
        vs=[(math.cos(math.pi*i/n)*D/2,y,math.sin(math.pi*i/n)*H*.36) for y in(-W/2,W/2) for i in range(n+1)];fs=[(i,i+1,n+2+i,n+1+i) for i in range(n)]+[tuple(range(n+1)),tuple(reversed(range(n+1,2*n+2)))]
        lid=[grid(p,vs,fs,dl)]
        for y in(-W*.32,0,W*.32):
            vs2=[(math.cos(math.pi*i/n)*(D/2+.012),y+s,math.sin(math.pi*i/n)*(H*.36+.012)) for s in(-.04,.04) for i in range(n+1)];lid.append(grid(p,vs2,[(i,i+1,n+2+i,n+1+i) for i in range(n)],br,.012))
        for o in lid:o.location=(0,0,H*.64+.01)
        if openlid:
            for o in lid:o.rotation_euler=(0,-1.25,0);o.location=(-D*.62,0,H*.98)
            p.box((0,0,H*.645),(D*.9,W*.92,.02),bev=0,m=blk)
        for y in(-W*.32,W*.32):p.box((D/2,y,H*.32),(.02,.08,H*.64),bev=.005,m=br);p.box((0,y*1.0,H*.02+.0),(D+.02,.08,.02),bev=0,m=br)
        for x in(-D*.25,D*.25):p.box((x,-W/2,H*.32),(.07,.02,H*.64),bev=.005,m=br)
        for x in(-1,1):
            for y in(-1,1):
                for z in(.05,H*.6):p.sph((x*(D/2-.02),y*(W/2-.02),z),.06,m=br,seg=10)
        if not openlid:p.box((D/2+.03,0,H*.6),(.05,.2,.17),bev=.02,m=br);p.box((D/2+.058,0,H*.57),(.01,.035,.06),bev=0,m=blk)
        for z in(H*.2,H*.42):p.box((D/2+.002,0,z),(.008,W*.96,.01),bev=0,m=blk);p.box((0,-W/2-.002,z),(D*.96,.008,.01),bev=0,m=blk)
    p=Part();carton(p,(0,0,0),1.28,1.05);T.append(p.join('box'))
    p=Part();trunk(p,1.6,1.1,.98);text(p,'PARIS',.13,M('tape','#d9c184',.45),(.562,.42,.2),rot=UP,ext=.003);T.append(p.join('trunk'))
    p=Part();gd=M('gold','#c99c44',.3,metal=.7);W=.98;H=1.12;tl=-.16;f=lambda y,z,x=0:(x+z*tl,y,z) # picture in a gilt frame, on its strut
    for y in(-1,1):p.box(f(y*(W/2-.06),H/2),(.09,.12,H),rot=(0,tl,0),bev=.04,m=gd)
    for z in(.06,H-.06):p.box(f(0,z),(.09,W,.12),rot=(0,tl,0),bev=.04,m=gd)
    pl=lambda pts,m,x:grid(p,[f(y,z,x) for y,z in pts],[tuple(range(len(pts)))],m);pl([(-.4,.1),(.4,.1),(.4,H-.1),(-.4,H-.1)],M('paper','#efe9da',.9),-.0);pl([(-.32,.19),(.32,.19),(.32,H-.19),(-.32,H-.19)],M('sky','#7fb0dc',.8),.008)
    pl([(-.32,.19),(.32,.19),(.32,.5),(.2,.6),(.06,.48),(-.08,.58),(-.2,.5),(-.32,.42)],M('hillp','#5a3a9a',.8),.014);pl([(-.32,.19),(.32,.19),(.32,.3),(.1,.36),(-.12,.29),(-.32,.34)],M('hilld','#35206a',.8),.02);pl([(.17+math.cos(a*.63)*.075,.8+math.sin(a*.63)*.075) for a in range(10)],M('sunp','#f4e27a',.8),.014)
    p.box((-.38,0,.36),(.03,.2,.84),rot=(0,.5,0),bev=.01,m=cx);T.append(p.join('frame'))
    p=Part();L=6;R=.2;rg=M('rugr','#a8321f',.95);go=M('rugg','#d9a24a',.95);cr=M('rugc','#e8dcc0',.95) # rolled rug
    p.cyl((.1,0,R),(L-.1,0,R),R,m=rg,seg=20)
    for i in range(18):x=.35+i*.31;[p.box((x+.07*abs(t),math.sin(t*.9)*(R+.002),R+math.cos(t*.9)*(R+.002)),(.045,.2,.012),rot=(-t*.9,0,.55*(1 if t>0 else -1)),bev=0,m=go) for t in(-1.35,-.45,.45,1.35)]
    for x in(.2,L-.2):torus(p,(x,0,R),R+.001,.016,go,rot=(0,math.pi/2,0),a=22,b=5)
    for i,r in enumerate((.19,.15,.11,.07,.03)):p.cyl((L-.12,0,R),(L-.075+i*.006,0,R),r,m=cr if i%2==0 else rg,seg=20)
    for i in range(18):a=i*.35;p.cyl((.1,math.cos(a)*.17,R+math.sin(a)*.17),(-.1,math.cos(a)*.21,max(.01,R+math.sin(a)*.21)),.012,m=cr,seg=4)
    T.append(p.join('rugroll'))
    for hurt in(0,1): # the breakable walls: boxes, a steamer trunk, a bale of magazines, each whole and battered
        z='h' if hurt else '';p=Part();carton(p,(-.02,.5,0),.96,.88,.05,cd,1,.12 if hurt else 0);carton(p,(.04,-.5,0),.94,.78,-.07,cl,1);carton(p,(.5,0,0) if 0 else (-.05,.02,.9) if not hurt else (.42,.1,0),.78,.66 if not hurt else .34,.28,cx,0,.35 if hurt else 0)
        if hurt:
            for i in range(9):a=i*.7;p.box((math.cos(a)*.95,math.sin(a)*.95,.03),(.2,.12,.012),rot=(.2,.1,a),bev=0,m=cl)
        T.append(p.join('crate0'+z))
        p=Part();trunk(p,1.86,1.62,1.12,bool(hurt))
        if hurt:p.box((.2,.2,.76),(.5,.4,.12),rot=(.2,.1,.4),bev=.05,m=M('fabric','#56667f',.95));p.box((-.1,-.4,.76),(.5,.5,.1),rot=(-.1,.2,.1),bev=.05,m=M('rugr','#a8321f',.95))
        T.append(p.join('crate1'+z))
        p=Part();r=random.Random(5);cs=[M('mag%d'%i,c,.85) for i,c in enumerate(('#cfc6ac','#b3a484','#d6ceb6','#a2946f'))];H=0
        for i in range(8 if not hurt else 6):
            h=.13;dx=r.uniform(-.03,.03)*(1 if not hurt else 5);dy=r.uniform(-.03,.03)*(1 if not hurt else 5);a=r.uniform(-.03,.03)*(1 if not hurt else 5);p.box((dx,dy,H+h/2),(1.5,1.6,h-.012),rot=(0,0,a),bev=.015,m=cs[i%4])
            for k in(-1,1):p.box((dx,dy,H+h/2+k*.022),(1.505,1.605,.006),rot=(0,0,a),bev=0,m=cs[3])
            H+=h
        p.box((dx,dy,H+.003),(.95,.9,.008),rot=(0,0,a),bev=0,m=M('sky','#7fb0dc',.8));p.box((dx+.15,dy,H+.008),(.5,.8,.004),rot=(0,0,a),bev=0,m=M('hillp','#5a3a9a',.8))
        if not hurt:
            st=M('string','#8a744a',.9)
            for v in(0,1):
                q=[(-.78,0,.02),(-.78,0,H),(0,0,H+.03),(.78,0,H),(.78,0,.02)]
                for u,w in zip(q,q[1:]):p.limb(u if not v else (0,u[0]*1.06,u[2]),w if not v else (0,w[0]*1.06,w[2]),.022,m=st)
            p.sph((0,0,H+.05),.055,m=st,seg=8)
        else:
            for i in range(7):a=i*.9;p.box((math.cos(a)*1.0,math.sin(a)*1.0,.025),(.34,.26,.016),rot=(.1,.1,a*2),bev=0,m=cs[i%4])
        T.append(p.join('crate2'+z))
    p=Part();p.sph((0,0,.11),.115,m=M('mothb','#eeeee6',.6),seg=12);T.append(p.join('mothball'))
    p=Part();wb=M('web','#cfccc2',.9);R=.42
    for i in range(7):a=i*.8976;p.cyl((0,0,.012),(math.cos(a)*R,math.sin(a)*R,.012),.004,m=wb,seg=3)
    for k in range(1,5):
        for i in range(7):a=i*.8976;b=a+.8976;r=R*k/4.4;p.cyl((math.cos(a)*r,math.sin(a)*r,.012),(math.cos(b)*r,math.sin(b)*r,.012),.0035,m=wb,seg=3)
    T.append(p.join('cobweb'));return T
