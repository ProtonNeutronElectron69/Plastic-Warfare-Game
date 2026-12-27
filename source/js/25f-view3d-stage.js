/* ---------------- THE 3D STAGE ----------------
   v118. The owner, 2026-12-27: "it looks like the menu background and also the
   field manual are still using the old, flat models. Update these and anywhere
   else to the new 3D models."

   Everything the 3D look draws OUTSIDE the battlefield is drawn here: the parade
   behind the menu, the Field Manual's preview, and one picture of each unit and
   building that every portrait, build button and placement outline is cut from.

   A STAGE IS A SECOND SMALL VIEW ON THE SAME GRAPHICS CARD. The models, plastics
   and shaders are the match's own; the scene, the lamps, the lawn and the camera
   are not. v3Stage swaps the stage's copies of those in, runs, and swaps the
   match's back before anything else can look, G included - so opening the manual
   in the middle of a battle disturbs nothing.

   The rule of 25d-view3d.js holds: 3D OVERRIDES, IT NEVER REPLACES. Every caller
   asks v3Pics() first and paints the classic drawing when the answer is no. */
const V3_OWN=['scene','sun','hemi','cam','inst','map','mapFor','grass','fallen','near','pos','statics','marbles','covered','dctx','dtx','dDirty','dT','fw','fdat','fbase','fkey','fT','sky','fr','dt','dts','lastT','q','told'];
/* is the 3D look on, for a picture that needs no match? */
function v3Pics(){return !!(V3&&V3.ready&&V3_WANT)}
/* still getting ready, and expected to make it: the menu holds the parade rather than show the flat one for a second */
function v3Coming(){return V3_WANT&&typeof WebGL2RenderingContext!=='undefined'&&!/no3d|nogl/.test(v3Hash())&&(!V3||!V3.ready&&!V3.dead)}
function v3StageNew(){
 const v=V3,T=v.T,s={own:{},u:{}},o=s.own;
 o.scene=new T.Scene();o.scene.environment=v.scene.environment;v3Lamps(o,o.scene);
 o.cam=v3Cam();s.pcam=new T.PerspectiveCamera(26,1,1,200);s.pcam.layers.enable(1);
 o.inst={};o.map=null;o.mapFor=null;o.grass=[];o.fallen=[];o.near=new Map();o.pos=new WeakMap();o.statics=[];o.marbles=new Map();o.dctx=null;o.fkey='';o.fT=-99;o.sky=null;o.fr=0;o.dt=1/60;o.dts=[];o.lastT=0;o.q=0;o.told=1;
 for(const k in v.u)s.u[k]=v.u[k].value;
 s.u.dec=s.u.flat=null;s.u.ln=0;s.u.tm=0;s.u.night=0;
 // the lawn: the Backyard's own, mown stripes and all, with nothing on it to fight over
 const N=44,r=mulberry(0x5eed),deco=[],spot=()=>N*r();
 for(let i=0;i<150;i++){const k=r();deco.push({t:k<.42?'flower':k<.72?'clover':k<.9?'dandy':'leaf',x:spot(),y:spot(),s:.8+.4*r(),hue:[0,48,285,330][Math.floor(r()*4)],a:r()*6.28})}
 for(const d of deco)if(d.t!=='flower')delete d.hue;
 for(let i=deco.length;i--;)if(Math.hypot(deco[i].x-V3_SPOT[0],deco[i].y-V3_SPOT[1])<3.4)deco.splice(i,1); // nothing taller than the exhibit
 s.map={N,theme:'grass',seed:58,fld:new Uint8Array(N*N),props:[],deco,patches:[]};
 s.G=Object.assign({},INFO.stub,{map:s.map,players:[],parts:[],strikes:[],neutrals:[],paused:false,mode:'dm',test:true,watch:1});
 return s;
}
function v3StageOff(e){V3={dead:String(e&&e.message||e)};console.warn('[pw] 3D stage failed, back to the classic look:',e);return null}
function v3Stage(fn){
 const v=V3,keep={},ku={},g=G,rs=_v3s,p=V3P;let s=v.stage;
 if(!s)try{s=v.stage=v3StageNew()}catch(e){return v3StageOff(e)}
 for(const k of V3_OWN){keep[k]=v[k];v[k]=s.own[k]}
 for(const k in v.u){ku[k]=v.u[k].value;v.u[k].value=s.u[k]}
 G=s.G;
 try{return fn(v,s)}
 catch(e){return v3StageOff(e)}
 finally{
  G=g;_v3s=rs;V3P=p;
  for(const k of V3_OWN){s.own[k]=v[k];v[k]=keep[k]}
  for(const k in v.u){s.u[k]=v.u[k].value;v.u[k].value=ku[k]}
  v.R.setScissorTest(false);v.R.setViewport(0,0,v.cv.width,v.cv.height);
  if(V3!==v)v3SyncUI();
 }
}
/* the stage paints in a corner of the canvas the match already has, so a portrait
   asked for in mid-battle does not make the browser throw that canvas away */
function v3Shoot(w,h,cam){
 const v=V3,R=v.R;w=Math.max(2,Math.round(w));h=Math.max(2,Math.round(h));
 if(v.cv.width<w||v.cv.height<h)R.setSize(Math.max(v.cv.width,w),Math.max(v.cv.height,h),false);
 R.setViewport(0,0,w,h);R.setScissor(0,0,w,h);R.setScissorTest(true);
 v3Flush();R.setClearColor(0,0);R.shadowMap.autoUpdate=true;R.clear();R.render(v.scene,cam);
 return {x:0,y:v.cv.height-h,w,h};
}
const v3Lay=(c,q,x,y,w,h)=>c.drawImage(V3.cv,q.x,q.y,q.w,q.h,x,y,w,h);
function v3Lawn(s){
 if(!V3.map){
  if(MENUBG.lanes.length){v3ParadeAim(s,16,9);s.map.deco=s.map.deco.filter(d=>s.lanes.every(q=>Math.abs(d.y-q.z)>.75))} // nobody marches through a flower
  v3BuildMap();
 }
 V3.map.visible=true;
}

/* ---------- one picture of anything ---------- */
/* the same kind of cell bakeCell makes, cut from the model instead of the
   drawing: {cv, ax, ay, w, h}, measured in board pixels at zoom 1 with (ax,ay)
   on the ground under its middle, so it lies down on the map where it belongs. */
function v3Toy(kind,key,fac,x,y){
 const f=infoFake(kind,key);f.p={fac,human:false};
 if(kind==='bld'){f.tx=x-f.sz/2;f.ty=y-f.sz/2}
 f.x=x;f.y=y;return f;
}
function v3Cell(kind,key,fac){
 if(!v3Pics())return null;
 const all=V3.cells||(V3.cells={}),ck=kind+'_'+key+'_'+fac;
 if(ck in all)return all[ck];
 return all[ck]=v3Stage(v=>{
  if(v.map)v.map.visible=false;
  const o=v3Toy(kind,key,fac,0,0),oy=isoY(0,0),ox=isoX(0,0);
  if(kind==='unit')o.face=o.tface=U[key].a==='inf'?.35:0;
  v.fr++;v.u.ln.value=0;v.sky=null;v3SkySet('day',1);v.sun.intensity*=1.3;v.hemi.intensity*=2;v3Reset();v3PlaceItem([0,0,o,kind]); // lit for a dark panel, not for a lawn
  // once small, to see where it is; once at the size it deserves
  const W=320,H=320,X0=ox-W/2,Y0=oy-H*.68;
  v3Aim(X0,Y0,1,W,H);v3Sun(0,0,6);
  const a=document.createElement('canvas');a.width=W;a.height=H;const ac=a.getContext('2d',{willReadFrequently:true});
  v3Lay(ac,v3Shoot(W,H,v.cam),0,0,W,H);
  const px=ac.getImageData(0,0,W,H).data;let l=W,r=0,t=H,b=0;
  for(let i=0,k=3;i<W*H;i++,k+=4)if(px[k]>10){const x=i%W,y=(i/W)|0;if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}
  if(r<l)return null;
  l-=2;t-=2;const w=r+3-l,h=b+3-t,z=Math.min(10,420/Math.max(w,h));
  v3Aim(X0+l,Y0+t,z,w*z,h*z);
  const cv=document.createElement('canvas');cv.width=Math.round(w*z);cv.height=Math.round(h*z);
  v3Lay(cv.getContext('2d'),v3Shoot(cv.width,cv.height,v.cam),0,0,cv.width,cv.height);
  return {cv,ax:ox-X0-l,ay:oy-Y0-t,w,h};
 });
}
/* that picture fitted into a box on c. A soldier is shown from the belt up, as the
   portraits always have: at 50 pixels his boots and base are most of him. Every
   soldier is cut at the same height and size, whatever he holds over his head. */
const V3_BUST=[30,22];        // how far above his feet the picture starts, and how much of him it shows, in board pixels
function v3Portrait(c,kind,key,fac,W,H,pad){
 const q=v3Cell(kind,key,fac);if(!q)return false;
 c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
 const man=kind==='unit'&&U[key].a==='inf',s=man?H/V3_BUST[1]:Math.min((W-pad)/q.w,(H-pad)/q.h);
 c.drawImage(q.cv,man?W/2-q.ax*s:(W-q.w*s)/2,man?(V3_BUST[0]-q.ay)*s:(H-q.h*s)/2,q.w*s,q.h*s);
 return true;
}

/* ---------- the Field Manual's preview ---------- */
/* one thing standing on the lawn, by the game's own camera, with its badge, smoke and lamps */
const V3_SPOT=[6.5,37.5];
/* the grass lies down under it: a building's whole plot, or a patch round a pair of boots */
function v3Tread(f){
 const v=V3,F=V3_FLAT,W=v.fw,o=V3.stage.toy,r=f.kind==='bld'?0:f.t.fly?0:f.t.a==='inf'?.42:.7;
 v.fdat.fill(0);v.fkey='';v.fT=-99;v3Trodden();
 for(let y=0;y<W;y++)for(let x=0;x<W;x++)if(Math.hypot((x+.5)/F-o.x,(y+.5)/F-o.y)<r)v.fdat[y*W+x]=170;
 v.u.flat.value.needsUpdate=true;
}
function v3Preview(cv,c,f,tick){
 const q=v3Cell(f.kind,f.key,f.p.fac);if(!q)return false;
 return v3Stage((v,s)=>{
  v3Lawn(s);G.tick=tick;G.orgX=0;
  if(s.shown!==f){s.shown=f;s.toy=v3Toy(f.kind,f.key,f.p.fac,V3_SPOT[0]-(f.sz===3||f.sz===1?0:.5),V3_SPOT[1]-(f.sz===3||f.sz===1?0:.5));G.blds=f.kind==='bld'?[s.toy]:[];v3Tread(f)}
  const o=s.toy,fly=o.t.fly,W=cv.width,H=cv.height;o.rot=f.rot||0;o.tface=f.kind==='bld'?f.tface:o.tface;o.hp=o.mhp;
  // room for all of it, its shadow on the ground included
  const up=q.ay+(o.kind==='bld'?16:3),dn=Math.max(q.h-q.ay,fly?14:4),z=Math.min(W*.62/q.w,H*.74/(up+dn),o.kind==='unit'?9.5:8);
  const cx=isoX(o.x,o.y)-W/2/z+(q.w/2-q.ax)*.5,cy=isoY(o.x,o.y)+(dn-up)/2-H/2/z,it=[0,0,o,o.kind];
  v.fr++;v.dt=1/60;v.u.ln.value=0;v.u.tm.value=tick/30;v3SkySet('day',1);
  const g=v3Aim(cx,cy,z,W,H);v3Sun(g.gx,g.gy,Math.ceil(Math.max(g.hw,g.hh*2)*1.2+1));
  v3Reset();v3PlaceItem(it);
  c.setTransform(1,0,0,1,0,0);v3Lay(c,v3Shoot(W,H,v.cam),0,0,W,H);
  c.save();c.setTransform(z,0,0,z,-cx*z,-cy*z);V3P=2;try{v3Paint(c,it)}finally{V3P=0;c.restore()}
  return true;
 });
}

/* ---------- the parade behind the menu ---------- */
/* The same six ranks menubgColumn has always dealt, marching across a real lawn.
   A long lens looks down at them, so the near rank is about twice the size of the
   far one, as the drawn ranks were; each rank walks the line that crosses the
   middle of the window at the height its own lane names. */
const V3_PAR={yaw:.27,el:.60,fov:26,d:30,at:[22,22],sun:[.35,.95,.62]};
function v3ParadeAim(s,W,H){
 const P=V3_PAR,T=V3.T,C=s.pcam,cy=Math.sin(P.el),cx=Math.cos(P.el);
 C.fov=P.fov;C.aspect=W/H;C.position.set(P.at[0]+P.d*cx*Math.sin(P.yaw),P.d*cy,P.at[1]+P.d*cx*Math.cos(P.yaw));C.lookAt(P.at[0],0,P.at[1]);C.updateProjectionMatrix();C.updateMatrixWorld(true);
 const a=new T.Vector3(),hit=(nx,ny,h)=>{a.set(nx,ny,.5).unproject(C).sub(C.position);const k=(h-C.position.y)/a.y;return {x:C.position.x+a.x*k,z:C.position.z+a.z*k}};
 const side=(z,h,want)=>{let lo=P.at[0]-60,hi=P.at[0]+60;for(let i=0;i<32;i++){const m=(lo+hi)/2;a.set(m,h,z).applyMatrix4(C.matrixWorldInverse);const n=a.z<-.5?a.x/(-a.z*Math.tan(P.fov*Math.PI/360)*C.aspect):m<P.at[0]?-9:9;n<want?lo=m:hi=m}return lo};
 s.lanes=MENUBG.lanes.map(L=>{const h=L.men[0].t.fly?34/V3_HPX:.3,z=hit(0,1-2*L.y,h).z;return {z,x0:side(z,h,-1.14),x1:side(z,h,1.14)}});
 s.aimed=W+'x'+H;
}
function v3Parade(c,W,H,ms){
 return v3Stage((v,s)=>{
  v3Lawn(s);if(s.aimed!==W+'x'+H)v3ParadeAim(s,W,H);
  v.fr++;v3Pace();
  const tick=ms*.03;v.u.ln.value=0;v.u.tm.value=ms/1000;v3SkySet('day',1);v.sky.d.set(...V3_PAR.sun);
  v3Sun(V3_PAR.at[0],V3_PAR.at[1],27);v3Reset();
  MENUBG.lanes.forEach((L,i)=>{
   const q=s.lanes[i],span=W+700;
   for(const m of L.men){
    const u=m.u,x=q.x0+(q.x1-q.x0)*((((ms*L.v*1.5/span+m.off)%1)+1)%1);
    G.tick=tick*(m.t.a==='inf'?.5:1)+m.off*97;u.x=x;u.y=q.z;u.face=u.tface=0;
    v.pos.set(u,{x,y:q.z,x0:x,y0:q.z,x1:x,y1:q.z,t:G.tick,f:0,ft:v.fr,m:ms?3:0});
    v3PlaceUnit(u);
   }
  });
  v.near.clear();
  const k=MENUBG.dpr*V3_Q[v.q].ss;
  v3Lay(c,v3Shoot(W*k,H*k,s.pcam),0,0,W,H);
  return true;
 });
}

/* ---------- things that fall under silk ---------- */
/* Every call-down that arrives by parachute, in the match's own scene. The rule
   about whose drops can be seen is drawStrikes'. */
function v3Drops(){
 for(const s of G.strikes||[]){
  if(!s.drops||!s.drops.length)continue;
  const p=s.owner&&s.owner.p?s.owner.p:G.players[s.pi];
  if(p&&p!==G.human&&fogAt(s.drops[0].x,s.drops[0].y)!==2)continue;
  const fac=p&&p.fac||'neutral',crate=s.kind==='supply';
  s.drops.forEach((d,i)=>{
   if(d.done)return;
   const fall=clamp((d.delay-s.t)/.8,0,1),h=60*fall/V3_HPX,sw=Math.sin(G.tick*.16+i*2)*.12*fall,f=.35+i*1.1;
   if(crate){v3Put('supplycrate',d.kind==='e'?'e':'p',d.x,h,d.y,.5,1.25,sw);v3Put('chute','x',d.x,h+.42,d.y,f,1.25,sw);return}
   const u=d.id!=null?G.units.find(q=>q.id===d.id):null,k=u?u.key:d.k||'para',w=V3_U[k]||V3_U.para;
   v3Put(w.m,fac,d.x,h,d.y,-f,V3_MAN,sw);v3Put('chute','x',d.x,h+.5,d.y,f,.95,sw);
  });
 }
}
