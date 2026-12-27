/* ---------------- GAME STATE ---------------- */
let G=null;
const view=document.getElementById('view'),vc=view.getContext('2d');
/* v90.2 TOPBAR_H - where the bar's bottom edge lands, which is what the
   EDGE-SCROLL band below has to start from. It is exactly the CSS --topbarH and
   NOT that plus the 2px border: the sheet opens with a global
   `*{box-sizing:border-box}`, so the declared height is the outer height and the
   border is drawn inside it. Measured in Chromium to be sure rather than
   reasoned about, because getting it wrong by the border is precisely the kind
   of two-pixel error nothing would ever report.
   It is a second copy of a number the stylesheet also states, which this project
   does not normally allow - but CSS cannot be read from here. So it is handled
   the way the Field Manual's figures are: one constant, and a test that scrapes
   the stylesheet and asserts the two agree (T65.B), so the copy cannot drift the
   way a comment would.
   Same reasoning as applyMMSize below, which already hard-codes the minimap
   wrap's own padding and border for the reserves it writes. */
const TOPBAR_H=84;
/* v97 RDPR - the render device-pixel ratio. Until now the canvases were sized
   in CSS pixels, so on any high-DPI display the browser upscaled the whole
   frame and every sprite went soft - the "units look blurry" the owner saw.
   Backing stores are now device pixels (capped at 2: beyond that the cost
   quadruples for detail nobody can see) while EVERYTHING ELSE stays in CSS
   pixels: the mouse, G.zoom, G.cam, audAt's pan, the camera clamps. Only the
   renderer multiplies by RDPR, at its transform. vpW/vpH answer the CSS size
   wherever screen logic needs it - derived from the canvas rather than stored,
   so a test that pokes view.width directly still reads coherent numbers.
   Client-local, never hashed: two lockstep clients may disagree about RDPR the
   same way they already disagree about window size. #dpr1 forces the old 1:1
   rendering as an escape hatch. Headless the shim pins devicePixelRatio=1, so
   the whole suite runs the exact pre-v97 numbers. */
let RDPR=1;
function calcDPR(){
 let d=(typeof devicePixelRatio==='number'?devicePixelRatio:1)||1;
 if(typeof location!=='undefined'&&/\bdpr1\b/.test(location.hash||''))d=1;
 return Math.max(1,Math.min(d,2));
}
RDPR=calcDPR();
function vpW(){return view.width/RDPR}
function vpH(){return view.height/RDPR}
const mmCv=document.getElementById('minimap'),mm=mmCv.getContext('2d');
/* v27: minimap size cycle (small / medium / large). Pure client-side view
   preference; persisted in localStorage, applied before the first render. */
const MM_SIZES={small:132,medium:176,large:240};
let mmSizeKey=(function(){try{const v=localStorage.getItem('pw_mmsize');return MM_SIZES[v]?v:'medium'}catch(e){return 'medium'}})();
let MM_S=MM_SIZES[mmSizeKey];
function applyMMSize(){
 /* v97: device-pixel backing (CSS size pinned to MM_S) so the minimap is as
    crisp as the field; renderMinimap opens with an RDPR base transform */
 MM_S=MM_SIZES[mmSizeKey];mmCv.width=Math.round(MM_S*RDPR);mmCv.height=Math.round(MM_S*RDPR);
 mmCv.style.width=MM_S+'px';mmCv.style.height=MM_S+'px';
 const bt=document.getElementById('mmSizeBtn');if(bt)bt.textContent='\u25f1 '+mmSizeKey[0].toUpperCase();
 /* v73: the map is pinned to the corner, so everything that shares an edge with
    it has to know how big it currently is. Wrap width = MM_S + 6px padding and
    2px border each side = MM_S + 16; wrap height adds the ~18px header, so
    MM_S + 34. Both reserves add the 8px inset and an 8px gap on top of that.
    Written as plain style properties on purpose: setProperty does not exist on
    the headless shim's style object, so a CSS custom property would throw. */
 const bb=document.getElementById('bottombar');
 if(bb)bb.style.paddingRight=(MM_S+40)+'px';
 const rr=document.getElementById('rightRail');
 if(rr)rr.style.bottom=(MM_S+50)+'px';
 try{localStorage.setItem('pw_mmsize',mmSizeKey)}catch(e){}
}
(function(){const bt=document.getElementById('mmSizeBtn');if(bt)bt.onclick=()=>{mmSizeKey=mmSizeKey==='small'?'medium':mmSizeKey==='medium'?'large':'small';applyMMSize();sClick()};applyMMSize();})();

function resize(){
 const d=calcDPR(); // browser zoom moves devicePixelRatio, and it fires resize
 if(d!==RDPR){RDPR=d;mmCv.width=Math.round(MM_S*RDPR);mmCv.height=Math.round(MM_S*RDPR);}
 view.width=Math.round(innerWidth*RDPR);view.height=Math.round(innerHeight*RDPR);
 view.style.width=innerWidth+'px';view.style.height=innerHeight+'px';
}
addEventListener('resize',resize);resize();

function isoX(x,y){return (x-y)*HW+G.orgX}
function isoY(x,y){return (x+y)*HH}
function unIso(sx,sy){sx-=G.orgX;return {x:(sx/HW+sy/HH)/2,y:(sy/HH-sx/HW)/2}}

/* v74 PROP COLLISION RADII.
   Measured, not guessed: each prop type was baked on a real canvas and its art
   radius read off the sprite alpha as halfWidth / (sqrt(2) * HW). Entries are
   0.85x that, rounded to 0.05, quoted at sc === 1 and multiplied by the prop's
   own sc at the call site. A type absent from this table keeps its call-site r.

   v117 (owner pass): THERE IS NO DECOR ROW ANY MORE. Ten types carried a 0 here
   from v74 to v116 - a gnome, a soup can, a floor lamp, the alphabet blocks - on
   the reasoning that their art was smaller than a unit's own radius. In 3D a
   gnome stands two tiles tall and a tank drove through it. "Level decorations
   take up physical space and block ground unit movement" is the owner's rule, so
   every prop owns at least the tile it stands on. What stays walk-over is M.deco:
   grass, flowers, crumbs, crayons, the loose bits lying flat on the ground.
   This radius is the disc a prop blocks and the art radius placement keeps clear
   of; PROP_FOOT below adds the ground a long prop covers beyond that disc.

   Line props are listed here too; lineProps feeds the value to blockLine as a
   capsule radius, matched to the drawn limb's half-thickness. Watch the .5 cliff
   there: blockLine tests ox*ox+oy*oy against (r+.5)^2, so any radius over .5
   picks up the four neighbours and the line jumps from one tile wide to three.
   The Desk pencil carries sc 1.5, which is why its base is .32 and not .35. */
const PROP_BLK={
 /* small enough to own one tile, two at most (these were the 0 rows until v117) */
 mushroom:.45, salt:.30, gnome:.50, sugar:.35, blocks:.40, shellp:.50, can:.40,
 marble:.25, lamp:.30, eraser:.35, snail:.35,
 /* small ground clutter */
 remote:.40, plate:.45, soccer:.45, chips:.30, star:.50, beachball:.50,
 wall:.50, tower:.50, books:.50, dino:.55, slipper:.55, mug:.55, toaster:.55,
 keyboard:.60,
 /* mid */
 rock:.70, hose:.70, traincar:.70, shelf:.70, dumptruck:.75, wcan:.80,
 chair:.80, keep:.85, table:.95, pot:1.00, console:1.20, bowl:1.35, couch:1.50,
 /* line props: blockLine capsule radius */
 stick:.35, pencil:.32, fork:.15, rake:.40, shovel:.45, rack:1.10,
 /* v107 the Bathroom: the tub rim is the fortress wall's own .50 so the ring
    closes tile-to-tile at the same spacing; the duck is a small blocker */
 tubrim:.50, duck:.45, tproll:.90, shampoo:.50, soapbar:.45, sponge:.60, plunger:.55, toothbrush:.30,
 /* v107 the Attic */
 box:.95, trunk:1.20, lampshade:.60, frame:.45, rug:.50
};
/* collision radius for one placed prop: the table when it has an opinion, the
   call-site radius otherwise, scaled the same way the art is */
function propBlkR(t,r,sc){const b=PROP_BLK[t];return (b==null?r:b)*(sc||1)}
/* v103 ART radius, read back out of the SAME table rather than measured twice.
   PROP_BLK's own header says every entry is 0.85x the sprite radius the type was
   baked at, and that 0 means "art smaller than a unit's own radius" - so the two
   constants below are that header restated as numbers (no row is 0 since v117;
   the floor stays for the day one is), and the art can never
   drift from the collision it was derived from.
   propBlkR answers "what does this take away"; propArtR answers "how much ground
   does this COVER". Placement asks the second one: a bookshelf blocks .70 of a
   tile and is drawn over .82, which is how a neutral barricade ended up standing
   inside one. */
const PROP_ART_K=0.85;    // PROP_BLK entry / this = the measured sprite radius
const PROP_ART_MIN=0.45;  // what a 0 entry means: about one unit's own radius
function propArtR(t,r,sc){const b=propBlkR(t,r,sc);return b>0?b/PROP_ART_K:PROP_ART_MIN*(sc||1)}
/* v117 (owner pass): THE GROUND A PROP REALLY STANDS ON.
   A disc is the wrong shape for a couch: PROP_BLK's 1.5 is right across the seat
   and lets a squad walk through both arms. Each row is the prop's model measured
   where it meets the ground (below half a tile up), in tiles, at the size it is
   drawn: [x0,x1,z0,z1,turn,round]. Long props that carry a `len` give only their
   half-thickness. `turn` is the angle it is drawn at, and the 3D view reads the
   SAME propTurn, so a couch and the tiles under it can never point two ways.
   Loose ends are left out on purpose - a lamp's cord, the toaster's flex, the
   tail of the hose, the sheet hanging off a toilet roll: things a boot steps over.
   A type with no row stands on its PROP_BLK disc alone. */
const PROP_FACE=-.785,PROP_SIDE=.6;
const PROP_FOOT={
 hose:[-.72,.72,-.72,.72,null,1],pot:[-.70,.70,-.70,.70,null,1],marble:[-.2,.2,-.2,.2,0,1],snail:[-.44,.57,-.17,.17,null],
 rock:[-.87,1,-.71,.60,null,1],mushroom:[-.44,.61,-.49,.38,null,1],soccer:[-.54,.54,-.54,.54,.8,1],gnome:[-.49,.51,-.51,.51,-.8,1],wcan:[-1.09,.65,-.65,.65,-.4],
 can:[-.38,.38,-.38,.38,PROP_FACE,1],sugar:[-.31,.34,-.31,.34,-.4],salt:[-.27,.27,-.27,.27,PROP_FACE,1],
 bowl:[-1.45,1.45,-1.45,1.45,PROP_FACE,1],plate:[-.67,.67,-.67,.67,PROP_FACE,1],mug:[-.43,.45,-.76,.43,PROP_FACE],toaster:[-.43,.44,-.62,.74,PROP_FACE],
 wall:[-.63,.63,-.63,.63,null,1],tower:[-.70,.70,-.70,.70,PROP_FACE,1],keep:[-1.25,1.25,-1.25,1.25,PROP_FACE],star:[-.65,.65,-.65,.65,null,1],shellp:[-.10,.16,-.66,.66,PROP_FACE],dino:[-1,.80,-.35,.35,PROP_SIDE],beachball:[-.63,.63,-.63,.63,null,1],dumptruck:[-1.05,1.01,-.46,.46,PROP_SIDE],
 couch:[-.60,.60,-1.80,1.80,PROP_FACE],chair:[-.60,.60,-1,1,PROP_FACE],console:[-.44,.48,-1.47,1.47,PROP_FACE],lamp:[-.24,.24,-.24,.24,PROP_FACE,1],shelf:[-.28,.28,-.88,.88,PROP_FACE],table:[-.60,.60,-1.15,1.15,PROP_FACE],traincar:[-.72,.75,-.32,.32,'rot'],blocks:[-.34,.34,-.34,.34,PROP_FACE],slipper:[-.72,.74,-.33,.33,PROP_SIDE],remote:[-.19,.19,-.59,.59,PROP_FACE],books:[-.54,.54,-.76,.76,PROP_FACE],
 keyboard:[-.34,.34,-.80,.77,PROP_FACE],chips:[-.27,.19,-.39,.39,PROP_FACE],eraser:[-.22,.22,-.40,.40,PROP_FACE],
 tubrim:[-.48,.48,-.44,.44,'rot'],duck:[-.65,.69,-.44,.44,'rot',1],tproll:[-.55,.55,-.56,.56,PROP_FACE],shampoo:[-.34,.34,-.34,.34,PROP_FACE,1],soapbar:[-.44,.49,-.65,.65,PROP_FACE],sponge:[-.34,.34,-.56,.56,PROP_FACE],plunger:[-.45,.45,-.45,.45,PROP_FACE,1],
 box:[-.65,.65,-.65,.65,0],trunk:[-.60,.60,-.86,.86,0],lampshade:[-.35,.35,-.35,.35,PROP_FACE,1],frame:[-.62,.05,-.52,.52,PROP_FACE],
 stick:.15,pencil:.13,fork:.36,rack:.57,shovel:.43,rake:.43,toothbrush:.18,rug:.27
};
/* the angle a prop is drawn at, about the vertical. null: any old way round, read
   off where it stands; 'rot': the prop carries its own; a number: that, give or
   take a tenth of a turn's worth of untidiness, and exactly 0 stays square. */
function propTurn(t,p){const h=p.x*7.3+p.y*3.1;
 if(p.t==='blocks')return t+((p.rot||0)-.3)*1.2;
 return t==='rot'?-(p.rot||0):t==null?h%6.28:t+(t?(h%1-.5)*.4:0)}
const PROP_COVER=.2;      // how much of a tile a prop has to cover before the tile is solid
/* every tile a prop makes solid: the one it stands on, its PROP_BLK disc (or the
   capsule, for a line prop) and any tile its real footprint covers PROP_COVER of.
   Pure, no rnd(). `cover` asks a different share: makeMap passes a sliver when
   the question is what may be SET DOWN there rather than who may walk there. */
function propTiles(N,p,cover){
 const out=new Set(),k=p.sc||1,br=propBlkR(p.t,p.r,p.sc),f=PROP_FOOT[p.t],add=(x,y)=>{if(x>=0&&y>=0&&x<N&&y<N)out.add(y*N+x)};
 const L=p.len?p.len*k:0,c=p.len?dcos(p.ang):0,s=p.len?dsin(p.ang):0;
 if(L){const R=Math.ceil(br),rr=(br+.5)*(br+.5),e=Math.max(.25,br);
  if(br>0)for(let t=-e;t<=L+e;t+=.34){const bx=Math.floor(p.x+c*t),by=Math.floor(p.y+s*t);
   for(let oy=-R;oy<=R;oy++)for(let ox=-R;ox<=R;ox++)if(ox*ox+oy*oy<=rr)add(bx+ox,by+oy)}
 }else{add(Math.floor(p.x),Math.floor(p.y));
  for(let y=Math.floor(p.y-br);y<=p.y+br;y++)for(let x=Math.floor(p.x-br);x<=p.x+br;x++)if(dhyp(x+.5-p.x,y+.5-p.y)<=br)add(x,y)}
 if(f==null)return out;
 let inside,x0,x1,y0,y1;
 if(L){const w=f*k;x0=Math.min(p.x,p.x+c*L)-w;x1=Math.max(p.x,p.x+c*L)+w;y0=Math.min(p.y,p.y+s*L)-w;y1=Math.max(p.y,p.y+s*L)+w;
  inside=(x,y)=>{const dx=x-p.x,dy=y-p.y,u=dx*c+dy*s;return u>=0&&u<=L&&Math.abs(dy*c-dx*s)<=w}}
 else{const a=propTurn(f[4],p),ca=dcos(a),sa=dsin(a),mx=(f[0]+f[1])/2,mz=(f[2]+f[3])/2,hx=(f[1]-f[0])/2,hz=(f[3]-f[2])/2,R=(dhyp(hx,hz)+dhyp(mx,mz))*k;
  x0=p.x-R;x1=p.x+R;y0=p.y-R;y1=p.y+R;
  inside=(x,y)=>{const dx=(x-p.x)/k,dy=(y-p.y)/k,u=(dx*ca-dy*sa-mx)/hx,v=(dx*sa+dy*ca-mz)/hz;return f[5]?u*u+v*v<=1:Math.abs(u)<=1&&Math.abs(v)<=1}}
 for(let y=Math.floor(y0);y<=y1;y++)for(let x=Math.floor(x0);x<=x1;x++){let n=0;
  for(let j=0;j<5;j++)for(let i=0;i<5;i++)if(inside(x+.1+i*.2,y+.1+j*.2))n++;
  if(n>=25*(cover||PROP_COVER))add(x,y)}
 return out;
}
