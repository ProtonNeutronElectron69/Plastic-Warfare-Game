/* ---------------- THE 3D VIEW ----------------
   v116. Until this release every object in the game was a flat drawing. This
   file draws the same match with real moulded models, real light and real
   shadows, under EXACTLY the camera the flat game uses, so the mouse, the fog,
   the health bars and every overlay still land where they always did.

   THE RULE FROM v91, APPLIED TO A WHOLE VIEW: 3D OVERRIDES, IT NEVER REPLACES.
   v3Frame() answers null whenever the 3D view is not available - headless, no
   WebGL2, a software renderer, a lost context, #no3d in the address, the
   player's own switch, or a map theme with no row in V3_MAPS - and renderCore then paints the classic look, unchanged. A single
   unit, building or prop with no model falls back the same way, on its own.

   NOTHING HERE TOUCHES THE SIMULATION. It reads G and writes nothing to it but
   u.tvis, the cosmetic turret angle drawUnit has always kept there. Random
   numbers come from v3Rnd or Math.random, never srand (rule 2). Two players in
   one online match can be on different looks and still agree tick for tick.

   HOW A FRAME GOES. renderCore calls v3Frame first: it places every model,
   then draws the ground, the grass, the shadows AND the models, and lays that
   picture down where the flat terrain used to go. The flat ground effects
   (rings, dust, zones) then draw on top of it, and v3Band draws the models
   again over those, so a selection ring runs under the boots it belongs to.
   The painters in 21-painters.js are still called for everything they draw
   BESIDES the body: V3P tells them which half is wanted.
     V3P 0  classic, or no model: paint everything
     V3P 1  only what lies on the ground under the model
     V3P 2  only what floats over it */
const V3_MAPS={grass:1,tile:1,sand:1,carpet:1,desk:1,bath:1,attic:1}; // map themes with a 3D ground: the Backyard's is below (v116), the rest are in 25e-view3d-rooms.js (v117)
let V3=null;                  // the live view; {dead:why} once given up on. Client-local, never hashed.
let V3P=0;
let V3_WANT=(function(){try{return localStorage.getItem('pw_view3d')!=='0'}catch(e){return true}})();
const V3_NT=[1,1,1];          // what night does to the flat smoke and dust that share the scene; [1,1,1] on the classic look, whose tint pass does it instead
const V3_HPX=32*Math.SQRT2*Math.cos(Math.PI/6); // screen pixels per tile of HEIGHT at zoom 1 (39.2)
const V3_LIGHTS=16;
const V3_MAN=1;              // a soldier's scale. Every unit stands at about 1.3 times the drawing it replaces, by the owner's word; T100.G holds them there
const v3Hash=()=>typeof location!=='undefined'&&location.hash||'';
/* army plastics: main moulding, its dark companion, and the accent used for stars.
   Flags fly the army's own colour, as they always have. */
const V3_TEAM={green:['#35752b','#1f4c1a','#e9c545'],tan:['#b39360','#77603c','#b8332a'],gray:['#7b828a','#4b5057','#3a6fd0'],blue:['#24509f','#163265','#f0f0ea'],neutral:['#5b6067','#3a3e44','#9aa0a8']};
const V3_TINT={ant:{bug:'#5a2a16',bugd:'#2c140a'},fireant:{bug:'#c8351a',bugd:'#6e1808'},roach:{bug:'#5a3618',bugd:'#2e1a0c'},plastic:{load:'#ff9b3a'},battery:{load:'#5cc8ff'},p:{band:'#ffb95e'},e:{band:'#7fe3ff'}};
/* unit table: m model, s scale, mv model when moving, top = how high its health bar rides (tiles), gun = muzzle height */
const V3_U={
 grunt:{m:'aim',mv:'run',top:.74,gun:.5},grenadier:{m:'grenadier',top:.78,gun:.44},gunner:{m:'gunner',top:.78,gun:.36},bazooka:{m:'bazooka',top:.62,gun:.42},runner:{m:'runner',top:.86,gun:.45},
 sarge:{m:'sarge',top:.78,gun:.38},mortar:{m:'mortar',top:.62,gun:.34},flamer:{m:'flamer',top:.74,gun:.4},sniper:{m:'sniper',top:.74,gun:.34},para:{m:'para',top:.74,gun:.44},
 truck:{m:'truck',s:1.18,top:.6},medic:{m:'medic',s:1.18,top:.64},cmdtruck:{m:'cmdtruck',s:1.2,top:.72},jeep:{m:'jeep',s:1.08,top:.62,gun:.46},bike:{m:'bike',s:1.0,top:.62,gun:.26},apc:{m:'apc',s:1.05,top:.68,gun:.53},arty:{m:'arty',s:.86,top:.66,gun:.46},
 aatruck:{m:'aatruck_hull',tur:'aatruck_turret',tx:-.15,s:1.16,top:.68,gun:.48},tank:{m:'tank_hull',tur:'tank_turret',s:.79,top:.62,gun:.36,len:.62},bulltank:{m:'bulltank_hull',tur:'bulltank_turret',s:.91,top:.76,gun:.46,len:.92},
 heli:{m:'heli',s:.92,top:.62,rot:[[-.051,.55,0]]},apache:{m:'apache',s:.92,top:.62,rot:[[-.051,.55,0]]},choktaw:{m:'choktaw',s:.98,top:.66,rot:[[-.051,.55,0]]},firebomb:{m:'firebomb',s:.98,top:.66,rot:[[-.051,.55,0]]},
 chinook:{m:'chinook',s:1.62,top:1.12,rot:[[.4165,.62,0],[-.476,.773,0]],r3:1},balloon:{m:'balloon',s:1.14,top:2.05,still:1}
};
/* building table: top = where the bar rides, ry = which way the door faces, h = height the build-up climbs to */
const V3_B={
 hq:{top:2.0,h:1.85},barracks:{top:1.05,h:.9,ry:1},lab:{top:1.6,h:1.6},garage:{top:1.75,h:1.85,ry:1},helipad:{top:1.0,h:1.0},generator:{top:1.15,h:1.3},supply:{top:1.4,h:1.25},guardtower:{top:2.4,h:2.5},
 radar:{top:1.6,h:1.5},radiotower:{top:2.6,h:3.4},dump:{top:1.25,h:1.05},bunker:{top:1.35,h:1.2},outpost:{top:1.75,h:1.6},turbine:{top:3.5,h:2.75},fwdpad:{top:1.0,h:1.2},foundry:{top:1.7,h:2.2},cmdpost:{top:1.6,h:1.45},
 barricade:{top:.75,h:.8},hbarricade:{top:.85,h:.9},crate:{top:1.5,h:1.5}
};
/* prop table: [model, scale, heading, length] - heading null means "whichever way it
   fell", FACE turns a front to the camera and SIDE shows a profile, as the drawings
   did. A length marks a thing that lies along a line (pencil, shovel, rack): the
   model is that many tiles long and is stretched to the prop's own. A model name
   starting with * is built with the map, not placed each frame. */
const V3_FACE=PROP_FACE,V3_SIDE=PROP_SIDE;
const V3_PROP={hose:['hose',1,null],pot:['pot',1.12,null],rock:['rock',1.15,null],mushroom:['mushroom',1.25,null],snail:['snail',1,null],soccer:['soccer',1.2,.8],gnome:['gnome',1.35,-.8],wcan:['wcan',1.25,-.4],stick:['stick',1,0],marble:['*marble',1,0],
 // the kitchen counter
 can:['can',1.12,V3_FACE],pencil:['pencil',1.15,0,8],fork:['fork',1.1,0,8],sugar:['sugar',1.15,-.4],bowl:['bowl',1.1,V3_FACE],rack:['rack',1,0,4.5],plate:['plate',1.05,V3_FACE],mug:['mug',1.15,V3_FACE],toaster:['toaster',1.12,V3_FACE],salt:['salt',1.2,V3_FACE],
 // the sandbox
 wall:['wall',1,null],tower:['tower',1.05,V3_FACE],keep:['keep',1.05,V3_FACE],shovel:['shovel',1,0,9],rake:['rake',1,0,7],star:['star',1,null],shellp:['shellp',1.05,V3_FACE],dino:['dino',1.05,V3_SIDE],beachball:['beachball',1.08,null],dumptruck:['dumptruck',1.05,V3_SIDE],
 // the living room
 couch:['couch',1,V3_FACE],chair:['chair',1,V3_FACE],console:['console',1,V3_FACE],shelf:['shelf',1.05,V3_FACE],lamp:['lamp',1.1,V3_FACE],table:['table',1,V3_FACE],traincar:['traincar',1.05,0],blocks:['block0',1,V3_FACE],slipper:['slipper',1,V3_SIDE],remote:['remote',1.05,V3_FACE],books:['books',1.02,V3_FACE],
 // the desk
 keyboard:['keyboard',1.02,V3_FACE],chips:['chips',1.02,V3_FACE],eraser:['eraser',1,V3_FACE],
 // the bathroom
 tubrim:['*rim',1,0],duck:['duck',1.5,0],tproll:['tproll',1.05,V3_FACE],shampoo:['shampoo',1.08,V3_FACE],soapbar:['soapbar',1,V3_FACE],sponge:['sponge',1,V3_FACE],plunger:['plunger',1,V3_FACE],toothbrush:['toothbrush',1,0,6],
 // the attic
 box:['box',1,0],trunk:['trunk',1.02,0],lampshade:['lampshade',1.1,V3_FACE],frame:['frame',1.05,V3_FACE],rug:['rugroll',1.1,0,6]};
/* a map hue ("dye") as one of 24 tints, so a floor of crayons is a handful of draw calls */
function v3Dye(h){h=(Math.round((h||0)/15)*15%360+360)%360;const k='h'+h;if(!V3_TINT[k])V3_TINT[k]={dye:`hsl(${h},66%,43%)`,dyed:`hsl(${h},58%,24%)`,dyep:`hsl(${h},85%,55%)`};return k}
const V3_NEST={ant:'nest_ant',fireant:'nest_ant',roach:'nest_roach'};
const V3_BUG={ant:.62,fireant:.62,roach:1.1,mouse:1.15,bee:.85,wasp:.85};
/* light for each phase of the day: sun colour, strength, direction; sky, ground bounce; how much the plastic mirrors; what flat smoke is multiplied by */
const V3_SKY={
 day:  {sun:'#fff0d6',i:3.2,d:[-.78,.95,.30], sky:'#cfe4ff',gnd:'#7c8068',h:.75,env:.55,n:0,nt:[1,1,1]},
 dusk: {sun:'#ff9448',i:2.7,d:[-.95,.42,.34], sky:'#c3a4c4',gnd:'#5a4438',h:.42,env:.34,n:.65,nt:[.95,.72,.58]},
 night:{sun:'#8fb2ff',i:.95,d:[-.45,.95,-.42],sky:'#4a66b4',gnd:'#1c2436',h:.50,env:.17,n:1,nt:[.36,.40,.50]},
 dawn: {sun:'#ffc4a4',i:2.3,d:[.80,.50,.42],  sky:'#d4b8d8',gnd:'#584a4c',h:.42,env:.34,n:.45,nt:[.92,.80,.88]}
};
/* what a slow computer gives up, in order: grass, then shadow sharpness, then resolution */
const V3_Q=[{g:1,sh:4096,ss:1},{g:.6,sh:4096,ss:1},{g:.4,sh:2048,ss:.8},{g:.22,sh:1024,ss:.66}];

/* ---------- starting up ---------- */
/* called once from the bottom of the script, after the assets have arrived.
   Never throws and never blocks the menu: until it finishes, and for ever if it
   fails, the game is simply on the classic look. */
function v3Boot(){
 if(V3)return;
 try{
  if(typeof WebGL2RenderingContext==='undefined'||typeof threeLib!=='function'||/no3d|nogl/.test(v3Hash())){V3={dead:'not available here'};return}
  if(!ASSET_MANIFEST.mdl.units||Object.keys(ASSET_MANIFEST.mdl).some(k=>!ASSETS.mdl[k])){V3={dead:'models missing'};return}
  const cv=document.createElement('canvas'),force=/force3d/.test(v3Hash());
  const gl=cv.getContext('webgl2',{antialias:true,alpha:true,depth:true,preserveDrawingBuffer:true,premultipliedAlpha:true,powerPreference:'high-performance',failIfMajorPerformanceCaveat:!force});
  if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<4096){V3={dead:'no 3D graphics card'};return}
  V3={cv,gl,ready:false};
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();V3={dead:'graphics context lost'};v3SyncUI()});
  v3Setup(threeLib()).then(()=>{v3SyncUI()},e=>{console.warn('[pw] 3D view off, using the classic look:',e);V3={dead:String(e&&e.message||e)};v3SyncUI()});
 }catch(e){console.warn('[pw] 3D view off, using the classic look:',e);V3={dead:String(e&&e.message||e)}}
}
/* the camera and the two lamps, for the battlefield and for the stage (25f) alike */
function v3Cam(){const C=new V3.T.OrthographicCamera(-1,1,1,-1,.1,400);C.layers.enable(1);return C}
function v3Lamps(own,scene){
 const T=V3.T;
 own.sun=new T.DirectionalLight('#fff0d6',3.4);own.sun.castShadow=true;own.sun.shadow.bias=-.0004;own.sun.shadow.normalBias=.012;own.sun.shadow.radius=3;own.sun.layers.enable(1);scene.add(own.sun,own.sun.target);
 own.hemi=new T.HemisphereLight('#cfe4ff','#5c6440',.42);own.hemi.layers.enable(1);scene.add(own.hemi);
}
async function v3Setup(T){
 const v=V3;v.T=T;
 const R=v.R=new T.WebGLRenderer({canvas:v.cv,context:v.gl,antialias:true,alpha:true,preserveDrawingBuffer:true});
 R.setPixelRatio(1);R.autoClear=false;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFShadowMap;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1;
 v.scene=new T.Scene();v.cam=v3Cam();
 const pm=new T.PMREMGenerator(R);v.scene.environment=pm.fromScene(new T.RoomEnvironment(),.03).texture;pm.dispose();
 v3Lamps(v,v.scene);
 v.q=0;v.dts=[];v.sky=null;v.inst={};v.mats={};v.models={};v.pos=new WeakMap();v.fallen=[];v.near=new Map();v.o=new T.Object3D();v.m=new T.Matrix4();v.c=new T.Color();v.v3=new T.Vector3();
 v.u={tm:{value:0},ln:{value:0},lp:{value:[]},lc:{value:[]},ld:{value:[]},night:{value:0},flat:{value:null},dec:{value:null},mask:{value:null},wind:{value:1},N:{value:64}};
 for(let i=0;i<V3_LIGHTS;i++){v.u.lp.value.push(new T.Vector4());v.u.lc.value.push(new T.Vector4());v.u.ld.value.push(new T.Vector4(0,-1,0,-2))}
 const L=new T.GLTFLoader();L.setMeshoptDecoder(T.MeshoptDecoder);
 for(const k of Object.keys(ASSET_MANIFEST.mdl)){
  const g=await L.parseAsync(ASSETS.mdl[k].bytes.slice(0),'');
  for(const o of g.scene.children){
   o.updateMatrixWorld(true);const parts=[];
   o.traverse(q=>{if(q.isMesh)parts.push({geo:q.geometry,name:q.material.name,col:q.material.color.clone(),mx:q.matrixWorld.clone()})});
   v.models[o.name]=parts;
  }
 }
 v3GroundMats();
 // draw every material once, off screen, while the player is still on the menu:
 // the browser compiles them now instead of freezing the first second of a match
 R.setSize(64,64,false);v3SkySet('day',1);v3Reset();
 v.warm=new T.Group();const pg=new T.PlaneGeometry(1,1);
 for(const m of [v.mGround,v.mWater,v.mPlain,v.mPool,v.mGlass]){const q=new T.Mesh(pg,m);q.receiveShadow=true;v.warm.add(q)}
 const wg=new T.InstancedMesh(v.blade,v.mGrass,1);wg.setColorAt(0,v.c.set('#fff'));wg.receiveShadow=true;v.warm.add(wg);v.scene.add(v.warm);
 for(const n in v.models)v3Put(n,'green',0,0,0,0);
 v3Flush();v.sun.shadow.mapSize.set(64,64);
 if(R.compileAsync)await R.compileAsync(v.scene,v.cam);
 R.render(v.scene,v.cam);v.scene.remove(v.warm);v.warm=null;
 if(v.sun.shadow.map){v.sun.shadow.map.dispose();v.sun.shadow.map=null}
 v.ready=true;
}
function v3Live(){return !!(V3&&V3.ready&&V3_WANT&&G&&G.map&&V3_MAPS[G.map.theme])}
/* the player's own switch, in the panel behind the speaker button */
function v3Toggle(){
 if(!V3||V3.dead)return;
 V3_WANT=!V3_WANT;try{localStorage.setItem('pw_view3d',V3_WANT?'1':'0')}catch(e){}
 v3SyncUI();
}
function v3SyncUI(){
 lastSelSig='';lastArmySig='';if(INFO.open)infoBuildGrid(); // v118: the portraits and build buttons follow the look
 const btn=document.getElementById('apView');if(!btn)return;
 const dead=!V3||V3.dead;
 btn.textContent=dead?'🎨 Look: Classic (3D not available)':'🎨 Look: '+(V3_WANT?'3D':'Classic');btn.disabled=!!dead;
}

/* ---------- plastic ---------- */
/* Shared shader pieces. aD rides on every model: x hit-flash, y the height the
   build-up has reached, z how scorched it is, w a lamp's brightness.
   toyL is this game's own small-light loop (muzzle flashes, explosions, fires,
   lit windows, searchlights): a uniform COUNT means a daylight frame with none
   of them costs nothing, where three.js's own lights would each be compiled in. */
const V3_GLSL_L='uniform int uLN;uniform vec4 uLP['+V3_LIGHTS+'];uniform vec4 uLC['+V3_LIGHTS+'];uniform vec4 uLD['+V3_LIGHTS+'];\n'+
 'vec3 toyL(vec3 w,vec3 n){vec3 s=vec3(0.);for(int i=0;i<'+V3_LIGHTS+';i++){if(i>=uLN)break;vec3 d=uLP[i].xyz-w;float q=length(d);if(q>=uLP[i].w)continue;float a=1.-q/uLP[i].w;a*=a;vec3 l=d/max(q,.001);'+
 'if(uLD[i].w>-1.){float k=dot(-l,uLD[i].xyz);a=smoothstep(uLD[i].w,uLD[i].w+.05,k)*(1.-q/uLP[i].w);}s+=uLC[i].rgb*a*(.3+.7*max(0.,dot(n,l)));}return s;}\n';
const V3_GLSL_N='float h3_(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}float n3_(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3_(i),h3_(i+vec3(1,0,0)),f.x),mix(h3_(i+vec3(0,1,0)),h3_(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3_(i+vec3(0,0,1)),h3_(i+vec3(1,0,1)),f.x),mix(h3_(i+vec3(0,1,1)),h3_(i+vec3(1,1,1)),f.x),f.y),f.z);}\n';
function v3Uni(s){const u=V3.u;s.uniforms.uLN=u.ln;s.uniforms.uLP=u.lp;s.uniforms.uLC=u.lc;s.uniforms.uLD=u.ld;s.uniforms.uTm=u.tm;s.uniforms.uNight=u.night}
/* lit: 0 ordinary, 1 a window (dark by day, warm after dusk), 2 always glowing, 3 a blinking lamp */
function v3Plastic(col,o,lit,sway){
 const T=V3.T,m=new T.MeshPhysicalMaterial(Object.assign({color:col,roughness:.55,clearcoat:.14,clearcoatRoughness:.35,vertexColors:true},o||{}));
 m.onBeforeCompile=s=>{v3Uni(s);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aD;varying vec4 vD_;varying vec3 vW_;varying vec3 vL_;uniform float uTm;')
   .replace('#include <begin_vertex>','#include <begin_vertex>\nvD_=aD;vL_=position*length(instanceMatrix[0].xyz);'+(sway?'{float w_=color.g;vec4 o_=instanceMatrix*vec4(0.,0.,0.,1.);transformed.z+=(sin(w_*6.5-uTm*5.2+o_.x)*.10+sin(w_*3.1-uTm*2.3+o_.z)*.07)*w_;transformed.y-=w_*w_*.05*(1.+sin(uTm*1.1+o_.x));}':''))
   .replace('#include <project_vertex>','#include <project_vertex>\nvW_=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vD_;varying vec3 vW_;varying vec3 vL_;uniform float uTm;uniform float uNight;\n'+V3_GLSL_L+V3_GLSL_N)
   .replace('#include <color_fragment>','if(vW_.y>vD_.y)discard;diffuseColor.rgb*=.20+.80*smoothstep(.04,.96,vColor.r);diffuseColor.rgb*=.90+.16*n3_(vL_*13.)+.06*n3_(vL_*41.);\nfloat so_=0.;if(vD_.z>.01){so_=smoothstep(.95-.55*vD_.z,1.35-.5*vD_.z,n3_(vW_*1.7)*.75+n3_(vW_*5.)*.3+min(.25,vW_.y*.16));diffuseColor.rgb*=mix(vec3(1.),vec3(.13,.11,.10),so_);}')
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.95,so_);')
   .replace('#include <opaque_fragment>','{vec3 vn_=normalize(vNormal);float fr_=pow(1.-abs(dot(vn_,normalize(vViewPosition))),2.4);outgoingLight+=diffuseColor.rgb*fr_*.07*vColor.r*(1.-.78*uNight);\noutgoingLight+=diffuseColor.rgb*toyL(vW_,inverseTransformDirection(vn_*(gl_FrontFacing?1.:-1.),viewMatrix));'+
    (lit===1?'outgoingLight+=vec3(1.,.62,.24)*uNight*uNight*1.5*vD_.w;':lit===2?'outgoingLight+=diffuseColor.rgb*(1.1+.45*sin(uTm*3.1+vW_.x*3.));':lit===3?'outgoingLight+=diffuseColor.rgb*vD_.w*3.;':'')+
    'float ed_=smoothstep(vD_.y-.07,vD_.y,vW_.y)*step(vD_.y,40.);outgoingLight+=vec3(1.,.72,.25)*ed_*.9+vec3(vD_.x*.55);}\n#include <opaque_fragment>');
 };
 m.customProgramCacheKey=()=>'pl'+(lit||0)+(sway?1:0);
 return m;
}
function v3Mat(name,fac,col){
 const v=V3,tm=V3_TEAM[fac],k=name==='team'?0:name==='teamd'?1:name==='teaml'?2:-1;
 let key=name;const tint=V3_TINT[fac]&&V3_TINT[fac][name];
 if(k>=0||name==='flag')key=fac+'|'+name;else if(tint)key=fac+'|'+name;
 if(v.mats[key])return v.mats[key];
 let m;
 if(k>=0)m=v3Plastic((tm||V3_TEAM.neutral)[k],k===1?{roughness:.62,clearcoat:.08}:null);
 else if(name==='flag'){const f=/^flag_/.test(fac)?(V3_TEAM[fac.slice(5)]?V3_TEAM[fac.slice(5)][0]:'#f4f7fb'):(tm||V3_TEAM.neutral)[0];m=v3Plastic(f,{roughness:.8,clearcoat:0,side:v.T.DoubleSide},0,true)}
 else if(name==='shade')m=v3Plastic(col,{roughness:.9,clearcoat:0,side:v.T.DoubleSide},1); // a lampshade: lit from inside after dusk
 else if(name==='drop')m=v3Plastic(col,{roughness:.04,clearcoat:1,transparent:true,opacity:.75,envMapIntensity:1.8});
 else if(name==='win'||name==='hot')m=v3Plastic(col,{roughness:.14,clearcoat:1,envMapIntensity:1.2},1);
 else if(name==='bulb'||name==='spark')m=v3Plastic(col,{roughness:.25},1);
 else if(name==='glass')m=v3Plastic(col,{roughness:.12,clearcoat:1,envMapIntensity:1.2}); // a windscreen: like a window, but nobody lights it at night
 else if(name==='white')m=v3Plastic(col,{emissive:'#ffffff',emissiveIntensity:.13}); // aerials and dishes stay white on their shaded side
 else if(name==='blk')m=v3Plastic(col,{roughness:.5,clearcoat:.12});
 else if(name==='glow'||name==='glowy')m=v3Plastic(col,null,2);
 else if(name==='lamp')m=v3Plastic(col,{roughness:.25},3);
 else if(name==='dome')m=v3Plastic(col,{roughness:.07,clearcoat:1,envMapIntensity:1.7},1);
 else if(name==='wing')m=v3Plastic(col,{roughness:.15,transparent:true,opacity:.5,side:v.T.DoubleSide,depthWrite:false});
 else if(/^(leaf|petal|dryleaf|stem|puff|paper)$/.test(name))m=v3Plastic(tint||col,{roughness:.65,clearcoat:.05,side:v.T.DoubleSide});
 else if(/terra|soil|wood|rock|cream|hill|card|paperw|crumb|fur|puff|bag/.test(name)||/^(sand|fabric|tissue|lint|spong|slip|lining|sole|rug|trunk|hair|web|mag|page|string|silk|footp|bread|sugar|star|tape|rubber|eraser|dyep|cork)/.test(name))m=v3Plastic(tint||col,{roughness:.92,clearcoat:0,envMapIntensity:.4,side:name==='dyep'||name==='tissue'?v.T.DoubleSide:v.T.FrontSide});
 else if(/gold|copper|chrome|brass|^tin$/.test(name))m=v3Plastic(col,{metalness:.7,roughness:.3});
 else m=v3Plastic(tint||col);
 return v.mats[key]=m;
}

/* ---------- placing models ---------- */
/* one InstancedMesh per (model, army): a hundred riflemen are one draw call */
const V3_D0=[0,99,0,1];
function v3Mesh(p,fac,cap,aD){
 const T=V3.T,g=new T.BufferGeometry();
 for(const a in p.geo.attributes)g.setAttribute(a,p.geo.attributes[a]);
 g.setIndex(p.geo.index);g.setAttribute('aD',aD);
 const m=new T.InstancedMesh(g,v3Mat(p.name,fac,p.col),cap);
 m.frustumCulled=false;m.castShadow=p.name!=='wing';m.receiveShadow=true;m.layers.set(1);
 return m;
}
function v3Put(name,fac,x,h,y,ry,s,rx,rz,d){
 const v=V3,P=v.models[name];if(!P)return;
 const k=name+'|'+fac;let I=v.inst[k]||(v.inst[k]={n:0,cap:0,ms:[],d:null});
 if(I.n>=I.cap){
  const cap=Math.max(12,I.cap*2),old=I.ms,od=I.d;
  I.d=new v.T.InstancedBufferAttribute(new Float32Array(cap*4),4);I.d.setUsage(v.T.DynamicDrawUsage);if(od)I.d.array.set(od.array);
  I.ms=P.map((p,i)=>{const m=v3Mesh(p,fac,cap,I.d);if(old[i]){m.instanceMatrix.array.set(old[i].instanceMatrix.array);v.scene.remove(old[i]);old[i].dispose()}v.scene.add(m);return m});
  I.cap=cap;
 }
 const o=v.o;o.position.set(x,h,y);o.rotation.set(rx||0,ry||0,rz||0,'YXZ');
 if(s==null)s=1;if(typeof s==='number')o.scale.set(s,s,s);else o.scale.set(s[0],s[1],s[2]);
 o.updateMatrix();
 for(let i=0;i<I.ms.length;i++)I.ms[i].setMatrixAt(I.n,v.m.multiplyMatrices(o.matrix,P[i].mx));
 I.d.array.set(d||V3_D0,I.n*4);I.n++;
}
function v3Reset(){for(const k in V3.inst)V3.inst[k].n=0}
function v3Flush(){for(const k in V3.inst){const I=V3.inst[k];for(const m of I.ms){m.count=I.n;m.visible=I.n>0;m.instanceMatrix.needsUpdate=true}if(I.d)I.d.needsUpdate=true}}

/* ---------- the yard ---------- */
let _v3s=77;function v3Rnd(){_v3s=(Math.imul(_v3s,1664525)+1013904223)>>>0;return _v3s/4294967296}
const v3Sm=(a,b,x)=>{x=x<=a?0:x>=b?1:(x-a)/(b-a);return x*x*(3-2*x)};
function v3H2(x,y){const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function v3Noise(x,y){const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,u=a*a*(3-2*a),w=b*b*(3-2*b);return (v3H2(i,j)*(1-u)+v3H2(i+1,j)*u)*(1-w)+(v3H2(i,j+1)*(1-u)+v3H2(i+1,j+1)*u)*w}
const v3Fbm=(x,y)=>v3Noise(x,y)*.5+v3Noise(x*2.1+7,y*2.1+3)*.3+v3Noise(x*4.3+1,y*4.3+9)*.2;
const V3_EDGE=16;             // tiles of wild grass past the board's rim, so the camera never finds the end of the world
const V3_FLAT=4;              // texels per tile in the "trodden" map: where the grass lies down
const V3_DECPX=20;            // pixels per tile in the scorch-mark sheet
const V3_WP='varying vec2 wp_;';
function v3GroundMats(){
 const v=V3,T=v.T;
 // soil, sand and turf: colour comes with the mesh, the grain is worked out per pixel
 const gm=v.mGround=new T.MeshStandardMaterial({vertexColors:true,roughness:.97,envMapIntensity:.35});
 gm.onBeforeCompile=s=>{v3Uni(s);s.uniforms.uDec=v.u.dec;s.uniforms.uN=v.u.N;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+V3_WP).replace('#include <begin_vertex>','#include <begin_vertex>\nwp_=position.xz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+V3_WP+'uniform sampler2D uDec;uniform float uN;\n'+V3_GLSL_L+
   'float h_(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h_(i),h_(i+vec2(1,0)),f.x),mix(h_(i+vec2(0,1)),h_(i+vec2(1,1)),f.x),f.y);}\nfloat g_(vec2 p){return n_(p*14.)*.5+n_(p*31.)*.3+n_(p*67.)*.2;}')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat gr_=g_(wp_);diffuseColor.rgb*=.72+.56*gr_;{vec2 q_=wp_/uN;if(q_.x>0.&&q_.y>0.&&q_.x<1.&&q_.y<1.){vec4 d_=texture2D(uDec,q_);diffuseColor.rgb=mix(diffuseColor.rgb,d_.rgb/max(d_.a,.004),d_.a);}}')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nfloat e_=.012;vec2 dg_=vec2(g_(wp_+vec2(e_,0.))-gr_,g_(wp_+vec2(0.,e_))-gr_)/e_*.028;normal=normalize(normal-(viewMatrix*vec4(dg_.x,0.,dg_.y,0.)).xyz);')
   .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*toyL(vec3(wp_.x,0.,wp_.y),vec3(0.,1.,0.))*1.25;\n#include <opaque_fragment>')};
 const water=(col,op)=>{
  const m=new T.MeshPhysicalMaterial({color:col,roughness:.06,transparent:true,opacity:op,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:.03});
  m.onBeforeCompile=s=>{v3Uni(s);
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+V3_WP).replace('#include <begin_vertex>','#include <begin_vertex>\nwp_=(modelMatrix*vec4(position,1.)).xz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+V3_WP+'uniform float uTm;'+V3_GLSL_L+'float w_(vec2 p){return sin(p.x*3.1+uTm*1.1+sin(p.y*2.3+uTm*.7)*1.3)*.5+sin(p.y*4.3-uTm*.9+sin(p.x*1.9)*1.7)*.35+sin((p.x+p.y)*7.+uTm*1.6)*.12;}')
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nvec2 dw_=vec2(w_(wp_+vec2(.02,0.))-w_(wp_),w_(wp_+vec2(0.,.02))-w_(wp_))/.02*.045;normal=normalize(normal-(viewMatrix*vec4(dw_.x,0.,dw_.y,0.)).xyz);')
    .replace('#include <clearcoat_normal_fragment_maps>','clearcoatNormal=normal;')
    .replace('#include <opaque_fragment>','outgoingLight+=(diffuseColor.rgb+.25)*toyL(vec3(wp_.x,0.,wp_.y),vec3(0.,1.,0.));\n#include <opaque_fragment>')};
  m.customProgramCacheKey=()=>'water';return m};
 v.mSea=water('#0f6f9c',.8);v.mWater=water('#1c6d86',.72);v.mPool=water('#3fb4e6',.72);
 v.mPlain=new T.MeshStandardMaterial({roughness:.9,envMapIntensity:.4});
 v.mGlass=new T.MeshPhysicalMaterial({roughness:.04,transparent:true,opacity:.82,clearcoat:1,envMapIntensity:2});
 // one tuft is six blades; the lawn is a quarter of a million tufts
 const P=[],Nn=[],K=[],X=[];
 for(let b=0;b<6;b++){
  const a=b*2.4,r=.07+.05*((b*7)%5)/5,ox=Math.cos(a)*r,oz=Math.sin(a)*r,la=a+.6,len=.75+.3*((b*3)%4)/4,w=.017,sx=-Math.sin(la)*w,sz=Math.cos(la)*w,dx=Math.cos(la),dz=Math.sin(la),o=P.length/3;
  const add=(x,y,z,k)=>{P.push(x,y,z);Nn.push(dx*.25,1,dz*.25);K.push(k)};
  add(ox-sx,0,oz-sz,0);add(ox+sx,0,oz+sz,0);add(ox+dx*.05-sx*.8,len*.55,oz+dz*.05-sz*.8,.55);add(ox+dx*.05+sx*.8,len*.55,oz+dz*.05+sz*.8,.55);add(ox+dx*.18,len,oz+dz*.18,1);
  X.push(o,o+1,o+3,o,o+3,o+2,o+2,o+3,o+4);
 }
 const g=v.blade=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('k_',new T.Float32BufferAttribute(K,1));g.setIndex(X);
 const bm=v.mGrass=new T.MeshStandardMaterial({color:'#ffffff',roughness:.8,side:T.DoubleSide,envMapIntensity:.25});
 bm.onBeforeCompile=s=>{v3Uni(s);s.uniforms.uDec=v.u.dec;s.uniforms.uFlat=v.u.flat;s.uniforms.uN=v.u.N;s.uniforms.uWd=v.u.wind;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float k_;varying float kv_;varying float bu_;varying vec3 lg_;uniform float uTm;uniform float uWd;uniform sampler2D uDec;uniform sampler2D uFlat;uniform float uN;\n'+V3_GLSL_L)
   .replace('#include <begin_vertex>','#include <begin_vertex>\nkv_=k_;bu_=0.;lg_=vec3(0.);{vec4 ip_=instanceMatrix*vec4(0.,0.,0.,1.);vec2 q_=ip_.xz/uN;'+
    'if(q_.x>0.&&q_.y>0.&&q_.x<1.&&q_.y<1.){bu_=texture2D(uDec,q_).a;float fl_=texture2D(uFlat,q_).r;transformed.y*=(1.-.8*bu_)*(1.-fl_);transformed.xz*=1.+fl_*.5*k_;}'+
    'float s_=sin(uTm*1.3+ip_.x*.6+ip_.z*.4)*.045+sin(uTm*2.9+ip_.x*2.1)*.015;transformed.x+=s_*k_*k_*uWd;if(uLN>0)lg_=toyL(ip_.xyz+vec3(0.,.15,0.),vec3(0.,1.,0.));}');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float kv_;varying float bu_;varying vec3 lg_;')
   .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(.56,1.0,kv_);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.028,.022,.018),min(1.,bu_*1.15));')
   .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;')
   .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*lg_*1.25;\n#include <opaque_fragment>')};
}
function v3Dispose(o){o.traverse(q=>{if(q.geometry&&q.geometry!==V3.blade&&!q.geometry._keep)q.geometry.dispose();if(q.isInstancedMesh)q.dispose();if(q.material&&q.material._own){if(q.material.map)q.material.map.dispose();q.material.dispose()}})}
/* the board, once per match. Everything it needs is already in G.map. */
function v3BuildMap(){
 const v=V3,T=v.T,mp=G.map,N=mp.N,B=V3_EDGE,S=N+2*B;
 if(v.map){v.scene.remove(v.map);v3Dispose(v.map)}
 const M=v.map=new T.Group();v.scene.add(M);v.mapFor=mp;v.grass=[];v.fallen=[];v.near.clear();v.pos=new WeakMap();v.statics=[];_v3s=(mp.seed|0)+77;v.u.wind.value=mp.theme==='grass'||mp.theme==='sand'?1:0;
 // scorch marks: the same painters that mark the flat terrain, laid down on a sheet seen from straight above
 const dc=document.createElement('canvas');dc.width=dc.height=N*V3_DECPX;v.dctx=dc.getContext('2d');v.dtx=new T.CanvasTexture(dc);v.dtx.flipY=false;v.dtx.colorSpace=T.SRGBColorSpace;v.dtx.premultiplyAlpha=true;
 if(v.u.dec.value)v.u.dec.value.dispose();v.u.dec.value=v.dtx;v.dDirty=0;v.u.N.value=N;
 v.fw=N*V3_FLAT;v.fdat=new Uint8Array(v.fw*v.fw);v.fbase=new Uint8Array(v.fw*v.fw);if(v.u.flat.value)v.u.flat.value.dispose();
 const ft=v.u.flat.value=new T.DataTexture(v.fdat,v.fw,v.fw,T.RedFormat);ft.magFilter=ft.minFilter=T.LinearFilter;ft.unpackAlignment=1;ft.needsUpdate=true;v.fkey='';
 const is=code=>(x,y)=>x>=0&&y>=0&&x<N&&y<N&&mp.fld[y*N+x]===code?1:0,isLiq=is(3),isBurn=is(2);
 const kp=mp.kpool?{x:mp.kpool.cx,y:mp.kpool.cy,r:mp.kpool.r||2}:null,inPool=(x,y)=>kp&&Math.hypot(x-kp.x,y-kp.y)<kp.r+.8;
 const samp=(f,x,y)=>{x-=.5;y-=.5;const i=Math.floor(x),j=Math.floor(y),u=x-i,w=y-j;return (f(i,j)*(1-u)+f(i+1,j)*u)*(1-w)+(f(i,j+1)*(1-u)+f(i+1,j+1)*u)*w};
 const soft=(f,x,y)=>{if(x<-2||y<-2||x>N+2||y>N+2)return 0;let s=samp(f,x,y)*.28;for(const o of [[.6,0],[-.6,0],[0,.6],[0,-.6]])s+=samp(f,x+o[0],y+o[1])*.18;return s+(s>.02&&s<.98?(v3Noise(x*1.7,y*1.7)-.5)*.16:0)};
 if(mp.theme!=='grass'){v3BuildRoom(M,mp,soft,isLiq,isBurn);v3BuildDeco(M,mp,v.covered);v3Quality(v.q);return}
 const liq=(x,y)=>inPool(x,y)?0:soft(isLiq,x,y),burn=(x,y)=>soft(isBurn,x,y);
 const rect=(p,x,y)=>{const d=Math.min(x-p.x,p.x+p.w-x,y-p.y,p.y+p.h-y);return d<-1?0:v3Sm(-.25,.25,d+(v3Fbm(x*1.3,y*1.3)-.5))};
 const sp=mp.sandPatch,sandAt=(x,y)=>sp?rect(sp,x,y):0;
 const dirtAt=(x,y)=>{let d=burn(x,y)*1.1;for(const p of mp.patches||[]){const r=rect(p,x,y);if(r>0)d=Math.max(d,r*.75*v3Sm(.3,.55,v3Fbm(x*.9+3,y*.9)+.12))}return Math.min(1,d)};
 /* the lawn: long and wild past the edge, freshly mown where men fight: three-tile
    stripes, light and dark, on the lines the flat map has always drawn, and each
    pass of the mower lays its blades the way it was going */
 const mow=(x,y)=>x<0||y<0||x>N||y>N?0:Math.floor(y/3)%2?1:-1; // 1 light, -1 dark, 0 never cut
 // the ground itself: hollows for the ponds, small lumps elsewhere for the light to rake across
 const Q=5,geo=new T.PlaneGeometry(S,S,S*Q,S*Q);geo.rotateX(-Math.PI/2);geo.translate(N/2,0,N/2);geo.deleteAttribute('uv');
 const ps=geo.attributes.position,col=new Float32Array(ps.count*3),c=new T.Color(),t=new T.Color();
 const C={};for(const [k,h] of Object.entries({a:'#22350f',b:'#384f18',m1:'#3e5e1c',m2:'#294413',d1:'#5e3f24',d2:'#4a301b',s1:'#a98a55',s2:'#8f7040',w1:'#4a3520',w2:'#8a7a52',w3:'#1f4a4a'}))C[k]=new T.Color(h);
 for(let i=0;i<ps.count;i++){
  const x=ps.getX(i),y=ps.getZ(i),l=liq(x,y),sa=sandAt(x,y),d=dirtAt(x,y),hole=v3Sm(.25,.75,l);
  ps.setY(i,-hole*.5+(v3Fbm(x*3,y*3)-.55)*.05*(1-hole)+.09*v3Sm(.05,.22,l)*(1-hole));
  const g=v3Fbm(x*2.6,y*2.6);
  const mw=mow(x,y);if(mw)c.copy(mw>0?C.m1:C.m2);else c.copy(C.a).lerp(C.b,v3Fbm(x*.45,y*.45));if(d>0)c.lerp(g>.5?C.d1:C.d2,d*.97);if(sa>0)c.lerp(t.copy(C.s1).lerp(C.s2,g),sa);
  if(l>0){c.lerp(C.w1,v3Sm(.12,.4,l));c.lerp(C.w2,v3Sm(.42,.55,l));c.lerp(C.w3,v3Sm(.6,.98,l))}
  col[3*i]=c.r;col[3*i+1]=c.g;col[3*i+2]=c.b;
 }
 geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();
 const add=(g,m,x,h,y,cast)=>{const q=new T.Mesh(g,m);q.position.set(x,h,y);q.receiveShadow=true;q.castShadow=!!cast;M.add(q);return q};
 add(geo,v.mGround,0,0,0);
 const wg=new T.PlaneGeometry(S,S);wg.rotateX(-Math.PI/2);add(wg,v.mWater,N/2,-.13,N/2);
 if(kp){
  ['#e84a3c','#f6c52e','#2f7fe0'].forEach((h,i)=>{const g=new T.TorusGeometry(kp.r+.12,.2,16,64);g.rotateX(Math.PI/2);const m=new T.MeshPhysicalMaterial({color:h,roughness:.25,clearcoat:.8,clearcoatRoughness:.15});m._own=1;add(g,m,kp.x,.16+i*.3,kp.y,true)});
  const g=new T.CircleGeometry(kp.r,56);g.rotateX(-Math.PI/2);add(g,v.mPool,kp.x,.55,kp.y);
 }
 const bl=mp.blanket;
 if(bl){ // a woven check with soft folds
  const cv=document.createElement('canvas');cv.width=cv.height=512;const k=cv.getContext('2d');k.fillStyle='#f3ead9';k.fillRect(0,0,512,512);k.fillStyle=(bl.hue||0)>100?'rgba(38,84,170,.55)':'rgba(190,40,38,.55)';
  for(let i=0;i<8;i++){k.fillRect(i*64,0,32,512);k.fillRect(0,i*64,512,32)}k.globalAlpha=.09;for(let i=0;i<512;i+=3){k.fillStyle=i%2?'#000':'#fff';k.fillRect(i,0,1,512);k.fillRect(0,i,512,1)}
  const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
  const g=new T.PlaneGeometry(bl.w,bl.h,48,48);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getZ(i);p.setY(i,.07+.05*v3Fbm(a*1.1+4,b*1.1)+.03*Math.sin(a*1.4+b*.6))}g.computeVertexNormals();
  const m=new T.MeshStandardMaterial({map:tx,roughness:.95,envMapIntensity:.4});m._own=1;add(g,m,bl.x+bl.w/2,0,bl.y+bl.h/2,true);
 }
 const CH=8,DENS=26,o=v.o,onBl=(x,y)=>bl&&x>bl.x-.05&&x<bl.x+bl.w+.05&&y>bl.y-.05&&y<bl.y+bl.h+.05,tuft={};
 for(const d of mp.deco||[])if(d.t==='tuft'){const k=Math.floor((d.x+B)/CH)+'_'+Math.floor((d.y+B)/CH);(tuft[k]||(tuft[k]=[])).push(d)}
 for(let by=-B;by<N+B;by+=CH)for(let bx=-B;bx<N+B;bx+=CH){
  const L=[];
  for(let i=0;i<CH*CH*DENS;i++){
   const x=bx+v3Rnd()*CH,y=by+v3Rnd()*CH,out=Math.max(0,-x,-y,x-N,y-N),l=liq(x,y);
   if(l>.13||sandAt(x,y)>.45||dirtAt(x,y)>.35+v3Rnd()*.35||onBl(x,y)||(kp&&Math.hypot(x-kp.x,y-kp.y)<kp.r+.3))continue;
   let h=out>0?.13+.07*v3Fbm(x*.8,y*.8)+v3Rnd()*.05:.125+.012*v3Fbm(x*.8,y*.8)+v3Rnd()*.02;if(l>.03)h+=.12*v3Rnd();if(out>0)h+=v3Sm(0,3.5,out)*(.45+.55*v3Rnd());
   L.push(x,y,h);
  }
  for(const d of tuft[(bx+B)/CH+'_'+(by+B)/CH]||[])for(let i=0;i<5;i++)L.push(d.x+(v3Rnd()-.5)*.3,d.y+(v3Rnd()-.5)*.3,.28+.22*v3Rnd()*(d.s||1));
  if(!L.length)continue;
  // shuffled already by the scatter, so drawing the first k of them thins the lawn evenly (v3Quality)
  const n=L.length/3,im=new T.InstancedMesh(v.blade,v.mGrass,n);
  for(let i=0;i<n;i++){
   const x=L[3*i],y=L[3*i+1],h=L[3*i+2],w=.95+h*.75;o.position.set(x,-.01,y);const mw=mow(x,y),fl=mw?.35:1;o.rotation.set((v3Rnd()-.5)*.3,v3Rnd()*6.28,(v3Rnd()-.5)*.3-mw*.32,'ZYX');o.scale.set(w,h,w);o.updateMatrix();im.setMatrixAt(i,o.matrix);
   const f=v3Fbm(x*.35+20,y*.35);
   if(v3Rnd()<(mw?.012:.03))c.set('#7d7238');else c.setHSL(.262-.03*f*fl+v3Rnd()*(mw?.008:.018)-mw*.01,.60+.08*f*fl,(mw?.128:.142)+mw*.032+.05*f*fl+v3Rnd()*(mw?.012:.03)-Math.min(.05,Math.max(0,h-.3)*.12));
   im.setColorAt(i,c);
  }
  im.receiveShadow=true;im.computeBoundingSphere();im._full=n;v.grass.push(im);M.add(im);
 }
 // pebbles round the ponds and in the dirt; bramble twigs over the thorn ground
 const scat=(g,max,tries,pick,mat)=>{const im=new T.InstancedMesh(g,mat,max);let k=0;for(let i=0;i<tries&&k<max;i++){const x=v3Rnd()*N,y=v3Rnd()*N;if(!pick(x,y))continue;o.updateMatrix();im.setMatrixAt(k,o.matrix);im.setColorAt(k++,c)}im.count=k;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;M.add(im)};
 scat(new T.IcosahedronGeometry(.07,1),900,9000,(x,y)=>{const l=liq(x,y);if(!(l>.1&&l<.4)&&!(dirtAt(x,y)>.6&&v3Rnd()<.12)&&!(sandAt(x,y)>.6&&v3Rnd()<.05))return false;
  const s=.5+v3Rnd()*1.3;o.position.set(x,0,y);o.rotation.set(v3Rnd()*6,v3Rnd()*6,0,'XYZ');o.scale.set(s,s*.65,s);c.setHSL(.08,.08+.1*v3Rnd(),.35+.3*v3Rnd());return true},v.mPlain);
 scat(new T.CylinderGeometry(.018,.035,1,6),2600,40000,(x,y)=>{if(burn(x,y)<.45)return false;const s=.35+v3Rnd()*.7;o.position.set(x,.1,y);o.rotation.set(1.57+(v3Rnd()-.5)*1.1,v3Rnd()*6.28,v3Rnd()*6.28,'YXZ');o.scale.set(1,s,1);c.set('#6b4a2e');return true},v.mPlain);
 v3BuildDeco(M,mp,(x,y)=>liq(x,y)>.3||onBl(x,y));
 v3Quality(v.q);
}
/* The small things lying about - flowers, crumbs, dice, dust - never move, so they
   are placed once with the map. hid says where one would be under water. */
const V3_DECO={flower:1.5,clover:1.5,dandy:1.15,leaf:1.3,bone:1.5,cobweb:1.1,dust:1.2,cereal:1.2,sticky:1.7,cap:1.3,crayon:1.3,puzzle:1.3,paperclip:1.3};
function v3BuildDeco(M,mp,hid){
 const v=V3,T=v.T,o=v.o;
 const deco={};
 for(const d of mp.deco||[]){const n=d.t;if(!v.models[n]||n==='tuft'||hid(d.x,d.y))continue;const f=n==='flower'?'p'+(d.hue|0):d.hue!=null?v3Dye(d.hue):'x';(deco[n+'|'+f]||(deco[n+'|'+f]=[])).push(d)}
 for(const k in deco){
  const [n,f]=k.split('|'),L=deco[k],aD=new T.InstancedBufferAttribute(new Float32Array(L.length*4),4);for(let i=0;i<L.length;i++)aD.array.set(V3_D0,i*4);
  if(n==='flower'&&!V3_TINT[f])V3_TINT[f]={petal:'hsl('+f.slice(1)+','+(f==='p0'?'75%,58%':'80%,72%')+')'};
  for(const p of v.models[n]){const im=v3Mesh(p,f,L.length,aD);L.forEach((d,i)=>{const s=(d.s||1)*(V3_DECO[n]||1.15);o.position.set(d.x,n==='leaf'||n==='bone'?.1:0,d.y);o.rotation.set(0,d.a!=null?-d.a:(d.x*7.7+d.y*3.3)%6.28,0,'YXZ');o.scale.set(s,s,s);o.updateMatrix();im.setMatrixAt(i,v.m.multiplyMatrices(o.matrix,p.mx))});M.add(im)}
 }
 // marbles: glass with a twist inside
 v.marbles=new Map();
 mp.props.forEach((p,i)=>{if(p.t!=='marble')return;const m=v.mGlass.clone();m._own=1;m.color.set(p.hue!=null?'hsl('+p.hue+',85%,56%)':['#3aa0ff','#ff5b4a','#4fd06a','#c06bff','#ffb52e'][i%5]);
  const q=new T.Mesh(new T.SphereGeometry(.36,32,24),m),k=new T.Mesh(new T.TorusKnotGeometry(.13,.05,48,8),v.mPlain);q.position.set(p.x,.34,p.y);q.castShadow=q.receiveShadow=true;M.add(q);q.add(k);q.traverse(z=>z.layers.set(1));v.marbles.set(p,q)});
}
/* the four terrain painters (scorch, melt, bits, pile) run once for the flat
   board and once more here, on a sheet whose transform turns their screen
   ellipses back into circles on the ground */
function decalEach(fn){
 fn(G.tctx);
 if(!V3||!V3.ready||V3.mapFor!==G.map||!V3.dctx)return;
 const c=V3.dctx,k=V3_DECPX;
 c.save();c.setTransform(k/64,-k/64,k/32,k/32,-G.orgX*k/64,G.orgX*k/64);
 try{fn(c)}finally{c.restore()}
 V3.dDirty=1;
}
/* where the grass lies down: under buildings for good, behind wheels and tracks for a while */
function v3Trodden(){
 const v=V3,F=V3_FLAT,W=v.fw,N=G.map.N;let key='';
 for(const b of G.blds)if(!b.t.barr&&b.key!=='nest')key+=b.id+',';
 if(key!==v.fkey){
  v.fkey=key;v.fbase.fill(0);
  for(const b of G.blds){if(b.t.barr||b.key==='nest')continue;for(let y=b.ty*F;y<(b.ty+b.sz)*F;y++)v.fbase.fill(255,y*W+b.tx*F,y*W+(b.tx+b.sz)*F)}
  v.fT=-99;
 }
 if(G.tick-v.fT<4&&G.tick>=v.fT)return;
 v.fT=G.tick;const d=v.fdat,b=v.fbase;
 for(let i=0;i<d.length;i++){const q=d[i];if(q>b[i])d[i]=q>1?q-1:0;else if(b[i]>q)d[i]=b[i]}
 for(const u of G.units){
  if(u.t.fly||u.garrisoned||u.t.a==='inf')continue;
  const c=Math.cos(u.face),s=Math.sin(u.face),wd=u.t.a==='bike'?0:.3;
  for(const k of wd?[-wd,wd]:[0])for(const l of [-.3,0,.3]){const x=Math.floor((u.x+c*l-s*k)*F),y=Math.floor((u.y+s*l+c*k)*F);if(x>=0&&y>=0&&x<W&&y<W){const i=y*W+x;if(d[i]<215)d[i]=215}}
 }
 v.u.flat.value.needsUpdate=true;
}

/* ---------- one frame ---------- */
function v3SkySet(key,k){
 const v=V3,S=V3_SKY[key]||V3_SKY.day,T=v.T;
 if(!v.sky){v.sky={d:new T.Vector3(...S.d),n:S.n,nt:S.nt.slice()};k=1}
 const s=v.sky,c=v.c;v.sun.color.lerp(c.set(S.sun),k);v.sun.intensity+=(S.i-v.sun.intensity)*k;
 s.d.lerp(v.v3.set(...S.d),k);
 v.hemi.color.lerp(c.set(S.sky),k);v.hemi.groundColor.lerp(c.set(S.gnd),k);v.hemi.intensity+=(S.h-v.hemi.intensity)*k;
 v.scene.environmentIntensity+=(S.env-v.scene.environmentIntensity)*k;s.n+=(S.n-s.n)*k;v.u.night.value=s.n;
 for(let i=0;i<3;i++)s.nt[i]+=(S.nt[i]-s.nt[i])*k;
}
/* 60 frames slower than 30 a second: give something up. Never climbs back
   within a match, because a view that keeps changing its mind is worse than
   either answer. */
function v3Quality(q){
 const v=V3,Q=V3_Q[v.q=q];
 for(const g of v.grass)g.count=Math.max(1,Math.round(g._full*Q.g));
 const sh=v.sun.shadow;if(sh.mapSize.x!==Q.sh){sh.mapSize.set(Q.sh,Q.sh);if(sh.map){sh.map.dispose();sh.map=null}}
}
function v3Pace(){
 const v=V3,t=performance.now(),d=t-(v.lastT||t);v.lastT=t;v.dt=Math.min(.1,d/1000);
 if(d<=0||d>400||/force3d/.test(v3Hash())){v.dts.length=0;return}
 v.dts.push(d);if(v.dts.length<60)return;
 const avg=v.dts.reduce((a,b)=>a+b,0)/v.dts.length;v.dts.length=0;
 if(avg>34&&v.q<V3_Q.length-1)v3Quality(v.q+1);
 else if(avg>60&&!v.told){v.told=1;msg('The 3D look is running slowly on this computer. You can switch to the Classic look under the 🔊 button.')}
}
/* smooth positions: the simulation steps 30 times a second and the screen may
   refresh 144, so a model is drawn part-way between its last two steps */
function v3Pos(u){
 const v=V3,p=v.pos;let r=p.get(u);
 if(!r){r={x:u.x,y:u.y,x0:u.x,y0:u.y,x1:u.x,y1:u.y,t:G.tick,f:u.face||0,m:0};p.set(u,r)}
 if(r.t!==G.tick){const far=Math.abs(u.x-r.x1)+Math.abs(u.y-r.y1)>1.5||G.tick-r.t>4;r.x0=far?u.x:r.x1;r.y0=far?u.y:r.y1;r.x1=u.x;r.y1=u.y;r.t=G.tick;
  r.m=Math.abs(r.x1-r.x0)+Math.abs(r.y1-r.y0)>.002?3:Math.max(0,r.m-1)}
 const k=clamp(acc/(1000/30),0,1);r.x=r.x0+(r.x1-r.x0)*k;r.y=r.y0+(r.y1-r.y0)*k;
 if(r.ft!==v.fr){r.ft=v.fr;const g=u.face||0,dd=Math.atan2(Math.sin(g-r.f),Math.cos(g-r.f));r.f+=dd*Math.min(1,v.dt*16)}
 return r;
}
/* the turret easing drawUnit does on the classic look, on the same field and at the same speeds */
function v3Slew(u){
 const goal=u.target?u.tface:u.face;if(u.tvis==null||!isFinite(u.tvis)){u.tvis=goal;return goal}
 const dd=Math.atan2(Math.sin(goal-u.tvis),Math.cos(goal-u.tvis)),st=(TURR_SLEW[u.key]||TURR_SLEW.tank)*RDT;
 u.tvis+=Math.abs(dd)<=st?dd:Math.sign(dd)*st;return u.tvis=Math.atan2(Math.sin(u.tvis),Math.cos(u.tvis));
}
/* does this thing have a model? Anything that does not is painted the classic way, in place */
function v3Has(it){
 const o=it[2],M=V3.models;
 switch(it[3]){
  case'prop':{const p=V3_PROP[o.t];return !!p&&(p[0][0]==='*'||!!M[p[0]])}
  case'node':case'nest':case'crate':case'flag':return true;
  case'bug':return !!V3_BUG[o.species];
  case'unit':return !!V3_U[o.key]&&!!M[V3_U[o.key].m];
  case'bld':return o.key==='nest'||(o.t.lvl?!!M.crate0:!!V3_B[o.key]&&!!M[o.key]);
 }
 return false;
}
const v3Hurt=e=>e.mhp?clamp((.72-e.hp/e.mhp)/.72,0,1):0;
function v3PlaceUnit(u){
 const v=V3,w=V3_U[u.key],p=v3Pos(u),fac=u.p.fac,t=G.tick+clamp(acc/(1000/30),0,1),mv=p.m>0,fl=clamp((u.flash||0)/.1,0,1);
 if(u.flag)v3Put('ctfflag','flag_'+u.flag.owner.fac,p.x-Math.cos(p.f)*.22,.12,p.y-Math.sin(p.f)*.22,-.3,.8);
 if(u.t.a==='inf'){
  // a moulded man has one pose: he is hopped along, the way a hand would do it
  const ph=t*.5+u.id*1.7,hop=mv?Math.abs(Math.sin(ph))*.09:0,aim=!mv&&u.target&&u.tface!=null?u.tface:null;
  if(aim!=null){const dd=Math.atan2(Math.sin(aim-p.f),Math.cos(aim-p.f));p.f+=dd*Math.min(1,v.dt*22)}
  v3Put(mv&&w.mv||w.m,fac,p.x-Math.cos(p.f)*fl*.05,hop,p.y-Math.sin(p.f)*fl*.05,-p.f,V3_MAN,mv?Math.sin(ph)*.1:0,fl*.1+(mv?-.06:0));
  v.near.set(u.id,{u,fac,m:w.m,f:p.f,x:p.x,y:p.y,t:v.fr});
  return;
 }
 const s=w.s,hurt=v3Hurt(u)*.8,d=[0,99,hurt,1];
 if(u.t.fly){
  const bob=Math.sin(t*.07+u.id)*.03,hz=34/V3_HPX+bob,ry=w.still?.6:-p.f,tilt=mv&&!w.still?-.13:0;
  v3Put(w.m,fac,p.x,hz,p.y,ry,s,0,tilt,d);
  if(w.rot)for(const q of w.rot){const c=Math.cos(p.f),z=Math.sin(p.f),X=(q[0]*Math.cos(tilt)-q[1]*Math.sin(tilt))*s,Y=(q[0]*Math.sin(tilt)+q[1]*Math.cos(tilt))*s;v3Put(w.r3?'rotor3':'rotor',fac,p.x+c*X,hz+Y,p.y+z*X,(u.rot||0)*(q[0]<-.2?-1:1)+t*.35,s,0,tilt)}
  return;
 }
 const jig=mv?Math.abs(Math.sin(t*.9+u.id))*.014:0;
 v3Put(w.m,fac,p.x,jig,p.y,-p.f,s,0,0,d);
 if(w.tur){const a=v3Slew(u),k=fl*.07,c=Math.cos(p.f),z=Math.sin(p.f),ox=(w.tx||0)*s;v3Put(w.tur,fac,p.x+c*ox-Math.cos(a)*k,jig,p.y+z*ox-Math.sin(a)*k,-a,s,0,0,d)}
 if(u.key==='truck'&&u.cargo>0)v3Put('load',u.cargoT==='plastic'?'plastic':'battery',p.x,jig-.12*(1-clamp(u.cargo/cargoCap(u.cargoT),0,1)),p.y,-p.f,s);
}
function v3PlaceBld(b){
 const k=b.key,w=V3_B[k],fac=b.p&&V3_TEAM[b.p.fac]?b.p.fac:'neutral',pr=b.prog==null?1:clamp(b.prog,0,1),done=pr>=1,t=G.tick,id=b.id||0;
 const lampOn=k==='hq'?bldBlink(90,8,id*11):k==='radiotower'||k==='turbine'?bldBlink(60,6,id*7):1;
 const d=[0,done?99:.14+pr*w.h,v3Hurt(b),done?(k==='lab'?.75+.25*Math.sin(t*.13+id):lampOn||k!=='radiotower'&&k!=='turbine'?1:0):0];
 if(k==='radiotower'||k==='turbine')d[3]=lampOn?1:.12;
 if(b.t.lvl)return v3Put('crate'+lvlArtOf(b)+(b.hp<b.mhp*.5?'h':''),'x',b.x,0,b.y,(b.tx*3+b.ty)%2?-Math.PI/2:0,1,0,0,d); // the Attic's breakable walls
 const ry=b.t.barr?(b.x*5.1+b.y*2.7)%6.28:w.ry?-Math.PI/2:0;
 v3Put(k,fac,b.x,0,b.y,ry,b.t.barr?1:b.sz===3?1.02:1,0,0,d);
 if(k==='guardtower')v3Put('guardtower_gun',fac,b.x,0,b.y,-(b.tface||0),1,0,0,d);
 else if(!done)return;
 else if(k==='radar')v3Put('radar_dish',fac,b.x,1.14,b.y,-.785+Math.sin(t*.03+id)*.95,1,0,0,d);
 else if(k==='turbine')v3Put('turbine_rotor',fac,b.x+.27,2.62,b.y,0,1,t*.07+id,0,d);
 else if(k==='fwdpad'){const wd=bldWind(b);v3Put('windsock',fac,b.x+.8,.62,b.y-.8,.5+wd*.35,.8,0,-.5+wd*.4)}
}
function v3PlaceItem(it){
 const o=it[2],t=G.tick,v=V3;
 switch(it[3]){
  case'unit':return v3PlaceUnit(o);
  case'bld':return o.key==='nest'?0:v3PlaceBld(o);
  case'prop':{const p=V3_PROP[o.t];if(p[0][0]==='*'){const m=v.marbles.get(o);if(m)m.visible=true;return}
   const dy=o.hue!=null?v3Dye(o.hue):'x',k=o.sc||1;
   if(p[3])return v3Put(p[0],dy,o.x,0,o.y,-(o.ang||0),[(o.len||p[3])/p[3],p[1]*k,p[1]*k]);
   if(o.t==='traincar')return v3Put(o.eng?'trainE':'traincar',dy,o.x,.1,o.y,-(o.rot||0),p[1]);
   if(o.t==='blocks')return v3Put('block'+Math.floor((o.hue||0)/60)%6,dy,o.x,0,o.y,propTurn(p[2],o),p[1]);
   if(o.t==='duck')return v3Put('duck','x',o.x,0,o.y,-(o.rot||0),p[1]);
   if(o.t==='stick')return v3Put('stick','x',o.x,0,o.y,-(o.ang||0),[o.len||3,1.5,1.5]);
   return v3Put(p[0],dy,o.x,0,o.y,propTurn(p[2],o),p[1]*k)}
  case'node':{const f=.55+.45*clamp(o.amt/o.max,0,1);
   if(o.wreck){const [fac,bld]=v3Scrap(o.col);return v3Put('scrap',fac,o.x,0,o.y,o.x*5.3,v3ScrapSize(o.max,bld)*(.7+.3*clamp(o.amt/o.max,0,1)))}
   return o.t==='plastic'?v3Put('bricks','x',o.x,0,o.y,o.x*3.7,1.15*f):v3Put('battery','x',o.x,0,o.y,.9+o.x,1.05)}
  case'nest':if(!o.dead)v3Put(V3_NEST[o.species]||'nest_wasp','x',o.x,0,o.y,-.6,1.15);return;
  case'crate':return v3Put('supplycrate',o.kind==='e'?'e':'p',o.x,.04+Math.sin(t*.09+o.x*3)*.02,o.y,.5,1.25);
  case'flag':return v3Put('ctfflag','flag_'+o.owner.fac,o.x,0,o.y,-.3,.9,0,-.35);
  case'bug':{const p=v3Pos(o),s=V3_BUG[o.species],fly=o.t.fly,mv=p.m>0,ab=fly?(Math.floor(performance.now()/38)&1):mv?(Math.floor((o.legph||t*.4)*.9)&1):0;
   return v3Put((o.species==='fireant'?'ant':o.species)+(ab?'_b':'_a'),o.species,p.x,fly?.42+Math.sin(t*.13+o.x)*.05:0,p.y,-p.f,s,0,0,[clamp((o.flash||0)*4,0,1),99,0,1])}
 }
}
/* A wreck remembers its army only as a colour, and kill() darkens that colour on
   the way in: .8 for a unit or a wall, .78 for a building. So the shade says both
   whose heap it is and what it was, and no new state is needed to know either.
   Answers [army, was it a building]. */
const v3ScrapOf={};
function v3Scrap(col){
 if(!v3ScrapOf.n){v3ScrapOf.n=1;for(const f in FAC)if(V3_TEAM[f]){const c=FAC[f].color;v3ScrapOf[c]=v3ScrapOf[shade(c,.8)]=[f,false];v3ScrapOf[shade(c,.78)]=[f,true]}}
 return v3ScrapOf[col]||['neutral',false];
}
/* A man leaves a handful, a tank an armful, a building a heap. Units stop at .8
   and buildings start at 1.05, so the two can never be mistaken for each other. */
function v3ScrapSize(max,bld){const q=Math.sqrt(max||0);return bld?clamp(.85+q*.035,1.05,1.6):clamp(.3+q*.04,.42,.8)}
/* a shot soldier topples over like the toy he is, lies there a moment, and is gone */
function v3Fallen(){
 const v=V3,now=G.tick;
 for(const [id,r] of v.near){if(r.t===v.fr)continue;v.near.delete(id);if(r.t===v.fr-1&&r.u.hp<=0&&!r.u.garrisoned&&v.fallen.length<80)v.fallen.push({m:r.m,fac:r.fac,x:r.x,y:r.y,f:r.f,t:now,s:Math.random()<.5?1:-1,k:Math.random()*.6-.3})}
 v.fallen=v.fallen.filter(q=>now-q.t<150&&now>=q.t);
 for(const q of v.fallen){
  if(fogAt(q.x,q.y)!==2)continue;
  const a=(now-q.t)/30,fall=Math.min(1,a/.32),b=fall<1?fall*fall:1-Math.max(0,.12*Math.sin((a-.32)*16)*Math.exp(-(a-.32)*9)),sink=Math.max(0,a-4)*.35;
  v3Put(q.m,q.fac,q.x,.07*b-sink,q.y,-q.f+q.k*b,V3_MAN,q.s*b*1.5,0);
 }
}
/* this frame's small lights, brightest needs first; only what the player can see may cast any */
function v3Lights(items,gx,gy){
 const v=V3,L=[],n=v.sky.n,see=(x,y)=>G.test||G.watch||fogAt(x,y)===2;
 const add=(x,h,y,r,c,i,pri,dir)=>{if(i>0)L.push({x,h,y,r,c,i,pri:pri-Math.hypot(x-gx,y-gy)*.05,dir})};
 for(const p of G.parts)if(p.t==='ex'&&see(p.x,p.y))add(p.x,.7,p.y,3.2+1.6*(p.sc||1),[1,.6,.26],5*clamp(p.life/.36,0,1),9);
 const bk={};
 for(const s of G.strikes)if(s.burn)for(const b of s.burn){if(!see(b.x,b.y))continue;const k=(b.x>>2)+'_'+(b.y>>2),e=bk[k]||(bk[k]={x:0,y:0,n:0});e.x+=b.x+.5;e.y+=b.y+.5;e.n++}
 for(const k in bk){const e=bk[k];add(e.x/e.n,.5,e.y/e.n,2+.7*Math.sqrt(e.n),[1,.5,.18],(1.6+.5*Math.sin(G.tick*.6+e.x*1.7))*Math.min(1.6,.6+e.n*.2),7)}
 for(const it of items){
  const o=it[2];
  if(it[3]==='prop'){if(n>.3&&(o.t==='lamp'||o.t==='lampshade'))add(o.x+.2,1.5,o.y+.2,4.4,[1,.72,.38],1.7*n,3)}
  else if(it[3]==='unit'){
   if(!(o.flash>0)||o.t.w==='g')continue;const f=clamp(o.flash/.1,0,1);
   if(o.t.w==='f'){const q=o.target&&o.target.x!=null?o.target:o;add((o.x+q.x)/2,.4,(o.y+q.y)/2,2.8,[1,.5,.16],2.6*f,6)}
   else{const a=turreted(o.t)&&o.tvis!=null?o.tvis:o.tface!=null?o.tface:o.face,big=o.t.a!=='inf';add(o.x+Math.cos(a)*(big?.9:.5),(o.t.fly?.9:.55),o.y+Math.sin(a)*(big?.9:.5),big?2.4:1.5,[1,.78,.42],(big?2.2:1.3)*f,4)}
  }else if(it[3]==='bld'&&n>.3&&(o.prog==null||o.prog>=1)&&o.hp>0&&see(o.x,o.y)){
   const k=o.key;
   if(k==='guardtower'){ // the searchlight: it walks the ground in front, and it is only a picture of a lamp - no unit sees further by it
    const a=.785+Math.sin(G.tick*.03+(o.id||0))*1.15,dx=Math.cos(a),dy=Math.sin(a),h=1.75,rg=3.3,q=Math.hypot(h,rg);
    add(o.x+dx*.3,h,o.y+dy*.3,7.5,[1,.9,.66],4.2*n,8,[dx*rg/q,-h/q,dy*rg/q,.905]);
   }else if(k==='foundry')add(o.x+.95,.5,o.y+.4,2.4,[1,.5,.18],1.5*n,3);
   else if(k==='lab')add(o.x,1.5,o.y,2.6,[.45,.8,1],1.1*n,2);
   else if(!o.t.barr&&k!=='turbine'&&k!=='nest'&&!o.t.lvl)add(o.x+o.sz*.5+.15,.55,o.y+o.sz*.28,1.6+o.sz*.35,[1,.66,.3],1.15*n,2);
  }
 }
 L.sort((a,b)=>b.pri-a.pri);const m=Math.min(V3_LIGHTS,L.length);v.u.ln.value=m;
 for(let i=0;i<m;i++){const q=L[i];v.u.lp.value[i].set(q.x,q.h,q.y,q.r);v.u.lc.value[i].set(q.c[0]*q.i,q.c[1]*q.i,q.c[2]*q.i,1);if(q.dir)v.u.ld.value[i].set(...q.dir);else v.u.ld.value[i].set(0,-1,0,-2)}
}
/* the game's own 2:1 projection, as a real camera: 30 degrees up, looking down the board's diagonal */
function v3Aim(cx,cy,z,w,h){
 const vw=w/z,vh=h/z,sx=cx+vw/2-G.orgX,sy=cy+vh/2,gx=(sx/HW+sy/HH)/2,gy=(sy/HH-sx/HW)/2,PX=HW*Math.SQRT2,hw=vw/PX/2,hh=vh/PX/2,C=V3.cam,e=Math.PI/6,D=60;
 C.left=-hw;C.right=hw;C.top=hh;C.bottom=-hh;C.updateProjectionMatrix();
 C.position.set(gx+D*Math.cos(e)*Math.SQRT1_2,D*Math.sin(e),gy+D*Math.cos(e)*Math.SQRT1_2);C.lookAt(gx,0,gy);
 return {gx,gy,hw,hh,vw,vh};
}
/* the shadow map follows the view in whole-texel steps, or every shadow edge would crawl */
function v3Sun(gx,gy,r){
 const v=V3,q=2*r/v.sun.shadow.mapSize.x,tx=Math.round(gx/q)*q,ty=Math.round(gy/q)*q,sd=v.sky.d,sc=v.sun.shadow.camera;
 v.sun.target.position.set(tx,0,ty);v.sun.position.set(tx+sd.x*40,sd.y*40,ty+sd.z*40);
 if(sc.right!==r){sc.left=sc.bottom=-r;sc.right=sc.top=r;sc.near=1;sc.far=120;sc.updateProjectionMatrix()}
}
/* Called first by renderCore. Answers null for "paint the classic look", or this
   frame's list of things after laying the finished 3D picture on `c`. */
function v3Frame(c,cx,cy,z){
 V3_NT[0]=V3_NT[1]=V3_NT[2]=1;
 if(!v3Live())return null;
 const v=V3;
 try{
  const fresh=v.mapFor!==G.map;if(fresh){v3BuildMap();v.sky=null;v.lastT=0}
  v.fr=(v.fr||0)+1;v3Pace();v.u.tm.value+=G.paused?0:v.dt;
  v3SkySet(dayPhase().key,1-Math.exp(-v.dt*.9));for(let i=0;i<3;i++)V3_NT[i]=v.sky.nt[i];
  const w=view.width,h=view.height,ss=V3_Q[v.q].ss,rw=Math.max(2,Math.round(w*ss)),rh=Math.max(2,Math.round(h*ss));
  if(v.cv.width!==rw||v.cv.height!==rh)v.R.setSize(rw,rh,false);
  const {gx,gy,hw,hh,vw,vh}=v3Aim(cx,cy,z,w,h);
  v3Sun(gx,gy,Math.ceil(Math.max(hw,hh*2)*1.12+2));
  const inView=(x,y)=>{const a=isoX(x,y)-cx,b=isoY(x,y)-cy;return a>-170&&a<vw+170&&b>-120&&b<vh+200};
  const items=bandItems(inView);
  v3Trodden();if(v.dDirty&&v.fr-(v.dT||0)>12){v.dT=v.fr;v.dDirty=0;v.dtx.needsUpdate=true}
  v3Reset();for(const m of v.marbles.values())m.visible=false;
  for(const it of items)if(v3Has(it))v3PlaceItem(it);
  const kp=G.map.kpool;if(kp&&inView(kp.cx,kp.cy)){const a=(kp.duckA||0)+v.u.tm.value*.12,k=(kp.r||2)*.45;v3Put('duck','x',kp.cx+Math.cos(a)*k,.5+Math.sin(v.u.tm.value*1.7)*.025,kp.cy+Math.sin(a)*k,-a-1.57,1.25,Math.sin(v.u.tm.value*1.3)*.05)}
  if(G.mode==='ctf')for(const f of G.flags){v3Put('flagstand',f.owner.fac,f.hx,0,f.hy,0);if(f.home)v3Put('ctfflag','flag_'+f.owner.fac,f.hx,.1,f.hy,-.3)}
  if(G.mode==='surv'&&G.surv)v3Put('ctfflag','flag_white',G.surv.fx,0,G.surv.fy,-.3,.85);
  for(const q of v.statics)v3Put(q[0],q[1],q[2],q[3],q[4],q[5],q[6]);
  v3Drops();v3Fallen();v3Lights(items,gx,gy);v3Flush();
  v.R.setClearColor(0,0);v.cam.layers.set(0);v.cam.layers.enable(1);v.R.shadowMap.autoUpdate=true;v.R.clear();v.R.render(v.scene,v.cam);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(v.cv,0,0,w,h);c.restore();
  return items;
 }catch(e){V3={dead:String(e&&e.message||e)};v3SyncUI();console.warn('[pw] 3D view failed, back to the classic look:',e);V3_NT[0]=V3_NT[1]=V3_NT[2]=1;return null}
}
/* the sprite band's 3D half: ground overlays, then the models over them, then the bars and badges */
function v3Band(c,items){
 const v=V3;
 try{
  V3P=1;for(const it of items)if(v3Has(it))v3Paint(c,it);
  v.cam.layers.set(1);v.R.shadowMap.autoUpdate=false;v.R.clear(true,false,false);v.R.render(v.scene,v.cam);
  c.save();c.setTransform(1,0,0,1,0,0);c.drawImage(v.cv,0,0,view.width,view.height);c.restore();
  for(const it of items){V3P=v3Has(it)?2:0;v3Paint(c,it)}
 }finally{V3P=0}
}
function v3Paint(c,it){
 const o=it[2];
 switch(it[3]){
  case'unit':return drawUnit(c,o);
  case'bld':return drawBld(c,o);
  case'node':return drawNode(c,o);
  case'bug':return drawBug(c,o);
  case'nest':return drawNest(c,o);
  case'crate':return V3P?0:drawCrate(c,o);
  case'flag':return drawLooseFlag(c,o);
  case'prop':return V3P?0:drawProp(c,o);
 }
}
/* the lit end of a flamethrower: a warm halo round the flame the model carries */
function v3UnitLive(c,u,sx,sy){
 if(u.key!=='flamer')return;
 const f=v3Pos(u).f,X=.37*V3_MAN,x=sx+(Math.cos(f)-Math.sin(f))*X*HW,y=sy+(Math.cos(f)+Math.sin(f))*X*HH-.43*V3_MAN*V3_HPX,r=4.6+.8*Math.sin(G.tick*.7+u.id)+.5*Math.sin(G.tick*1.9);
 c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,120,30,.6)');g.addColorStop(.5,'rgba(255,80,16,.25)');g.addColorStop(1,'rgba(255,60,10,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();
}
/* the badge that floats over a building and says what it is for, the same sign the flat original wore */
const V3_ICON={lab:'🔬',generator:'⚡',supply:'🪖',dump:'💥',garage:'🔧',outpost:'⬢'};
function v3Icon(c,b){
 const s=V3_ICON[b.key];if(!s)return;
 const p=v3At(b,0,0,V3_B[b.key].top),y=p.y-(b.upg?30:15)+Math.sin(G.tick*.06+(b.id||0))*1.6;
 c.save();c.font='bold 17px sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=3;c.shadowOffsetY=1;
 if(b.key==='dump'){c.fillStyle='#2e2e34';rr(c,p.x-12,y-11,24,21,4);c.fill();c.shadowColor='transparent'}
 c.fillStyle=b.key==='outpost'?'#ff9b3a':'#ffe14d';c.fillText(s,p.x,y);c.restore();
}
/* a point on a building's model, in the painters' screen space: x,y tiles from its centre, h tiles up */
function v3At(b,x,y,h){return {x:isoX(b.x+x,b.y+y),y:isoY(b.x+x,b.y+y)-h*V3_HPX}}
/* what bldLive adds on the classic look, for a building that is a model: smoke,
   lamp halos and the bunker's count. The flags, dishes, rotors and lit windows
   are part of the model and move in v3PlaceBld and the shader. */
function v3BldLive(c,b){
 if(b.prog<1)return;
 const k=b.key,id=b.id||0,wind=bldWind(b),sm=(p,n,o)=>bldSmoke(c,p.x,p.y,n,id,Object.assign({wind,dense:1},o));
 const halo=(p,r,col,a)=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;const g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba('+col+',1)');g.addColorStop(.25,'rgba('+col+',.45)');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,r,0,7);c.fill();c.restore()};
 // a wrecked building burns: dark smoke, and a lick of flame when it is nearly gone
 const hf=b.hp/b.mhp;
 if(hf<.4&&!b.t.barr){const q=v3At(b,-.1,-.1,V3_B[k].top*.62);if(hf<.22)for(let i=0;i<3;i++)halo({x:q.x+(i-1)*b.sz*7+Math.sin(G.tick*.31+i*2)*2,y:q.y+(i&1)*7},9+3*Math.sin(G.tick*.5+i*2.1),'255,150,50',.75);bldSmoke(c,q.x,q.y-4,12,id+5,{dense:1,wind,per:100,rise:64,r0:4,r1:17,a0:.5*(1-hf*1.6),col:'62,58,56'})}
 if(k==='barracks')sm(v3At(b,.25,-.45,1.18),14,{per:120,rise:48,r0:2.6,r1:14,a0:.6,col:'212,206,198'});
 else if(k==='garage')sm(v3At(b,.62,-.8,2.08),16,{per:110,rise:60,r0:3,r1:18,a0:.62,col:'168,168,176'});
 else if(k==='foundry'){const p=v3At(b,-.62,-.62,2.22);halo(p,9,'255,140,60',.4+.15*Math.sin(G.tick*.3+id));sm(p,20,{per:130,rise:80,r0:3.4,r1:24,a0:.6,col:'150,140,132'})}
 else if(k==='hq'){if(bldBlink(90,8,id*11))halo(v3At(b,-.82,-.8,2.7),9,'255,80,55',.9)}
 else if(k==='radiotower'){if(bldBlink(60,6,id*7))halo(v3At(b,.32,.32,3.29),12,'255,70,50',1)}
 else if(k==='turbine'){if(bldBlink(60,6,id*7))halo(v3At(b,-.2,0,2.78),8,'255,70,50',.9)}
 else if(k==='helipad'){const a=.35+.35*Math.sin(G.tick*.2+id);for(const q of [[1.18,1.18],[1.18,-1.18],[-1.18,1.18]])halo(v3At(b,q[0],q[1],.56),6,'255,90,60',a)}
 else if(k==='dump'){const ph=G.tick*.16+id,q=v3At(b,0,0,V3_B.dump.top);halo({x:q.x,y:q.y-15},17,'255,180,60',Math.pow(Math.max(0,Math.cos(ph)),3)*.6)}
 else if(k==='generator')halo(v3At(b,.48,.3,.56),12,'255,240,77',.12+.12*Math.sin(G.tick*.15+id));
 if(k==='bunker'){const n=(b.garrison||[]).length;if(n){const p=v3At(b,0,0,1.6);c.fillStyle='#fff';c.font='bold 11px sans-serif';c.textAlign='center';c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=3;c.strokeText(n+'/'+garCap(b),p.x,p.y);c.fillText(n+'/'+garCap(b),p.x,p.y);c.textAlign='left';const a=(.3+.12*Math.sin(G.tick*.2+id))*(.5+.5*Math.min(1,n/Math.max(1,garCap(b))));for(const q of [[.8,0],[.58,.58],[0,.8]])halo(v3At(b,q[0],q[1],.6),9,'255,200,90',a)}}
 else if(k==='fwdpad'&&G.units.some(u=>u.t.fly&&u.hp>0&&u.hp<u.mhp&&!u.garrisoned&&u.p===b.p&&(Math.max(0,Math.abs(u.x-b.x)-b.sz*.5)**2+Math.max(0,Math.abs(u.y-b.y)-b.sz*.5)**2)<=PAD_R*PAD_R)){const p=v3At(b,0,0,.25);c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(120,255,150,'+(.3+.25*Math.sin(G.tick*.25+id)).toFixed(3)+')';c.lineWidth=3.5;c.beginPath();c.ellipse(p.x,p.y,29,14.5,0,0,7);c.stroke();c.restore()}
 v3Icon(c,b);
}
