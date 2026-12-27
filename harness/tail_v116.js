/* ============================================================================
   T100 - v116: THE BACKYARD IN 3D
   The owner's brief (2026-12-25): "The maps and level decorations/art always
   looked too flat and out of place. The units looked to be made of too few
   simple shapes. It never felt quite 'plastic-y' enough." The diagnosis was that
   every object was a flat drawing under a different camera, so nothing shared a
   light. This release draws the Backyard with real models; the other six maps
   and every fallback keep the classic look, on purpose, until the owner has
   judged this one.

   WHAT A HEADLESS SUITE CAN SAY ABOUT A 3D VIEW. Nothing about how it looks:
   there is no GPU here, so v3Boot must decline and the classic path must run
   (that IS check C). What it can do is hold every contract a picture depends on:
   - A  the shipped models: the committed GLBs are the embedded ones byte for
        byte, and they contain a model for every unit, building, creature and
        Backyard prop the tables can put on the board. A new row in U or B fails
        here until it has been modelled - T71.A's discipline, one release on.
   - B  the engine: wrapped, licensed, never executed by loading the file.
   - C  the fallback: no WebGL2 means dead, v3Frame null, V3_NT untouched, and
        the classic painters handed everything (V3P 0).
   - D  the split painters: V3P 1 and V3P 2 between them must not draw a body,
        and must still draw the ring, the bar and the badge.
   - E  rule 2: the view names no seeded stream, writes no sim field but tvis,
        and painting a frame's halves moves neither srand nor the hash.
   - F  the wiring in renderCore, and the player's own switch.
   - G  the owner's verdict on the first draft (2026-12-26): "too cartoonish and
        'bubbly'", too far from the original designs, black parts gone. Every
        finding that a number or a name can hold is held here.

   The other half - the same match hashed with and without the 3D view drawing
   it, in a real browser, in all four modes - is in harness/README.md under v116.
   ==========================================================================*/
section('T100 v116: the Backyard in 3D');
const FS116=require('fs'),SRC116=f=>FS116.readFileSync('../source/js/'+f,'utf8');
const nocmt116=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"])\/\/[^\n]*/g,'$1');

/* ---------- A: the models ---------- */
section('T100.A every unit, building, creature and Backyard prop has a model');
const GLB116={};
{
 const files=FS116.readdirSync('../assets/mdl').filter(f=>f.endsWith('.glb')).map(f=>f.slice(0,-4)).sort();
 // v117: three until the other six maps got their decorations, one more file for each
 ok('T100.A nine model files are committed',files.join()==='attic,bath,buildings,desk,kitchen,living,sandbox,units,yard');
 ok('T100.A the manifest carries exactly those',Object.keys(ASSET_MANIFEST.mdl).sort().join()===files.join());
 const names=new Set(),mats=new Set();
 for(const f of files){
  const raw=FS116.readFileSync('../assets/mdl/'+f+'.glb');
  ok('T100.A '+f+': embedded bytes equal the committed file',Buffer.from(MDL_B64[f],'base64').equals(raw));
  ok('T100.A '+f+' is a GLB',raw.toString('latin1',0,4)==='glTF'&&raw.readUInt32LE(8)===raw.length);
  const j=JSON.parse(raw.toString('utf8',20,20+raw.readUInt32LE(12)));GLB116[f]=j;
  for(const i of j.scenes[j.scene||0].nodes)names.add(j.nodes[i].name);
  for(const m of j.materials)mats.add(m.name);
 }
 const need=(what,list)=>{const miss=list.filter(n=>!names.has(n));ok('T100.A '+what+(miss.length?' [missing: '+miss.join(', ')+']':''),list.length>0&&miss.length===0)};
 ok('T100.A every unit row has a V3_U row and no more',Object.keys(U).sort().join()===Object.keys(V3_U).sort().join());
 ok('T100.A every building row has a V3_B row and no more, but the nest (V3_NEST)',Object.keys(B).filter(k=>k!=='nest').sort().join()===Object.keys(V3_B).sort().join());
 need('every unit model exists, moving poses and turrets included',Object.keys(V3_U).reduce((a,k)=>{const w=V3_U[k];a.push(w.m);if(w.mv)a.push(w.mv);if(w.tur)a.push(w.tur);return a},['rotor','rotor3','load']));
 need('every building model exists, and its moving parts',Object.keys(V3_B).filter(k=>!B[k].lvl).concat([0,1,2].reduce((a,i)=>a.concat('crate'+i,'crate'+i+'h'),[])).concat(['guardtower_gun','radar_dish','turbine_rotor','windsock']));
 ok('T100.A every creature is in V3_BUG',Object.keys(CREATURE).every(k=>V3_BUG[k]>0));
 need('every creature has both frames of its step',Object.keys(CREATURE).reduce((a,k)=>{const n=k==='fireant'?'ant':k;a.push(n+'_a',n+'_b');return a},[]));
 need('nests, supplies, crates and flags',['nest_ant','nest_roach','nest_wasp','bricks','battery','scrap','supplycrate','flagstand','ctfflag','duck']);
 ok('T100.A every army has a plastic',Object.keys(FAC).filter(f=>f!=='bug').every(f=>V3_TEAM[f]&&V3_TEAM[f].length===3));
 for(const m of ['team','teamd','teaml','win','lamp','flag'])ok('T100.A the material the shader keys on exists: '+m,mats.has(m));
 // what the generator actually puts in a yard, over a handful of seeds
 const got=new Set();let decoMiss=new Set(),n=0;
 for(const seed of [1,2,3,4,5,6]){newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed});n++;
  for(const p of G.map.props)got.add(p.t);for(const d of G.map.deco||[])if(d.t!=='tuft'&&!names.has(d.t))decoMiss.add(d.t)}
 const un=[...got].filter(t=>!V3_PROP[t]||(V3_PROP[t][0][0]!=='*'&&!names.has(V3_PROP[t][0])));
 ok('T100.A every prop six Backyards deal has a model'+(un.length?' ['+un.join()+']':''),n===6&&got.size>=6&&un.length===0);
 ok('T100.A and every ground decoration'+(decoMiss.size?' ['+[...decoMiss].join()+']':''),decoMiss.size===0);
}

/* ---------- B: the engine ---------- */
section('T100.B the bundled engine');
{
 const lib=SRC116('25c-three.js');
 ok('T100.B it says it is generated and by what',/GENERATED - DO NOT EDIT/.test(lib)&&lib.indexOf('tools/three/build.sh')>0);
 ok('T100.B both MIT notices ship with it',lib.indexOf('Three.js Authors')>0&&lib.indexOf('Arseny Kapoulkine')>0&&lib.indexOf('Permission is hereby granted')>0);
 ok('T100.B it is one function and nothing at top level',/^function threeLib\(\)\{$/m.test(lib)&&lib.trimEnd().endsWith('return T3;\n}')&&lib.slice(lib.indexOf('*/')+2,lib.indexOf('function threeLib')).trim()==='');
 ok('T100.B it cannot close the script block it lives in',lib.toLowerCase().indexOf('</script')<0);
 ok('T100.B loading the game ran none of it',typeof T3==='undefined'&&typeof threeLib==='function');
}

/* ---------- C: the fallback ---------- */
section('T100.C with no graphics card the classic look plays');
{
 // v116 pinned this list to the Backyard alone, until the owner had judged it; v117 is that verdict
 ok('T100.C every map\'s theme is on the 3D list, and nothing else is',Object.keys(V3_MAPS).sort().join()===[...new Set(Object.keys(MAPS).map(k=>MAPS[k].theme))].sort().join());
 const keep=V3;V3=null;v3Boot();
 ok('T100.C v3Boot declines here, and says why',!!V3&&typeof V3.dead==='string'&&!V3.ready);
 ok('T100.C v3Live is false and v3Frame answers null',v3Live()===false&&v3Frame({},0,0,1)===null);
 ok('T100.C the night multiplier is left at one',V3_NT.join()==='1,1,1');
 ok('T100.C V3P is 0, so the painters draw everything',V3P===0);
 const w=V3_WANT;v3Toggle();ok('T100.C the switch does nothing when there is nothing to switch to',V3_WANT===w);
 V3=keep;
 // a live view on a map it has no ground for must still stand aside (none is left, so one is struck off for the check)
 const k2=V3,g=G;V3={ready:true};V3_WANT=true;
 delete V3_MAPS.tile;newGame({map:'kitchen',mode:'dm',diff:'normal',fac:'green',opp:1,seed:5});ok('T100.C a theme off the list stays classic even with 3D ready',v3Live()===false&&v3Frame({},0,0,1)===null);V3_MAPS.tile=1;
 newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:5});ok('T100.C ...and one on it does not',v3Live()===true);
 V3_WANT=false;ok('T100.C ...unless the player chose Classic',v3Live()===false);V3_WANT=true;
 // a view that throws mid-match gives itself up and hands the frame back
 const warn=console.warn;console.warn=()=>{};V3={ready:true};const r=v3Frame({},0,0,1);console.warn=warn;
 ok('T100.C a view that throws is retired and the classic look takes the frame',r===null&&!!V3.dead&&V3_NT.join()==='1,1,1');
 V3=k2;V3_WANT=w;
}

/* ---------- D: the split painters ---------- */
section('T100.D V3P: the ground half and the floating half, and never the body');
function ctxLog116(out){
 const base=document.createElement('canvas').getContext('2d');
 return new Proxy(base,{get(t,k){
  if(k==='fill'||k==='stroke'||k==='fillRect'||k==='fillText'||k==='drawImage')return()=>{out.push(k+':'+(k==='stroke'?t.strokeStyle:t.fillStyle))};
  const v=t[k];return typeof v==='function'?v.bind(t):v},set(t,k,v){t[k]=v;return true}});
}
{
 newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:7});for(let i=0;i<3;i++)update(1/30);
 const keep=V3;V3={ready:true,pos:new WeakMap(),fr:1,dt:.016};
 const run=(half,fn)=>{const out=[];V3P=half;try{fn(ctxLog116(out))}finally{V3P=0}return out};
 const probs=[];let n=0;
 for(const k of Object.keys(U)){const u=makeUnit(k,G.human,20,20);if(!u)continue;n++;u.sel=true;u.hp=u.mhp*.5;u.vr=2;
  const all=run(0,c=>drawUnit(c,u)).length,under=run(1,c=>drawUnit(c,u)),over=run(2,c=>drawUnit(c,u));
  if(!under.some(s=>/^stroke:#ffec6e/.test(s))||over.some(s=>/^stroke:#ffec6e/.test(s)))probs.push(k+' ring');
  if(!over.length)probs.push(k+' bar');if(under.length+over.length>=all)probs.push(k+' body ('+under.length+'+'+over.length+' of '+all+')')}
 ok('T100.D every unit: ring under, bar over, body left to the model'+(probs.length?' ['+probs.slice(0,3).join('; ')+']':''),n===Object.keys(U).length&&probs.length===0);
 const bp=[];n=0;
 for(const k of Object.keys(V3_B)){const b=makeBuilding(k,G.human,30,30,true);if(!b)continue;n++;b.sel=true;b.hp=b.mhp*.5;b.prog=1;
  const all=run(0,c=>drawBld(c,b)).length,under=run(1,c=>drawBld(c,b)).length,over=run(2,c=>drawBld(c,b)).length;
  if(!over)bp.push(k+' bar');if(over>=all&&!b.t.barr&&over>60)bp.push(k+' body ('+under+'+'+over+' of '+all+')')}
 ok('T100.D every building keeps its bar'+(bp.length?' ['+bp.slice(0,3).join('; ')+']':''),n===Object.keys(V3_B).length&&bp.length===0);
 const nd=G.map.nodes.find(q=>q.t==='plastic');const u0=G.units.find(u=>u.key==='truck');
 const kn=u0.node,km=u0.mining;u0.node=nd;u0.mining=true;
 const nu=run(1,c=>drawNode(c,nd)),no=run(2,c=>drawNode(c,nd));u0.node=kn;u0.mining=km;
 ok('T100.D a mined pile: its rings lie under it, its sparks rise over it',nu.filter(s=>s.startsWith('stroke')).length===2&&no.filter(s=>s.startsWith('stroke')).length===0&&no.length>=4);
 V3=keep;
}

/* ---------- E: rule 2 ---------- */
section('T100.E the view cannot reach the simulation');
{
 const src=nocmt116(SRC116('25d-view3d.js')+SRC116('25e-view3d-rooms.js'));
 ok('T100.E it never names the seeded stream',!/\bsrand\b|\brngS\b|\bsrng\b/.test(src));
 ok('T100.E it submits no command and runs no sim step',!/\b(execCmd|submitCmd|applyDmg|kill|makeUnit|makeBuilding|update)\s*\(/.test(src));
 const wr=(src.match(/\b(?:G|G\.map|u|b|o)\.[A-Za-z_]\w*(?=\s*(?:=(?!=)|\+=|-=|\+\+|--))/g)||[]).filter(s=>!/^o\.(n|cap)$/.test(s));
 ok('T100.E the only entity field it writes is the cosmetic turret angle'+(wr.length?' ['+[...new Set(wr)].join()+']':''),wr.length>0&&wr.every(s=>s==='u.tvis'));
 ok('T100.E a seeded map cannot differ between looks: the yard scatters with its own generator',src.indexOf('_v3s=(mp.seed|0)+77')>0);
 newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:11});for(let i=0;i<40;i++)update(1/30);
 const keep=V3;V3={ready:true,pos:new WeakMap(),fr:1,dt:.016,near:new Map(),models:{}};
 const h=hashState(),r=G.rngS,c=ctxLog116([]);
 try{for(V3P=1;V3P<3;V3P++){for(const u of G.units)drawUnit(c,u);for(const b of G.blds)drawBld(c,b);for(const q of G.map.nodes)drawNode(c,q);for(const q of G.neutrals||[])drawBug(c,q)}}finally{V3P=0}
 for(const u of G.units){v3Pos(u);v3PlaceUnit(u)}for(const b of G.blds)v3PlaceItem([0,0,b,'bld']);
 ok('T100.E painting both halves and placing every model moves neither srand nor the hash',hashState()===h&&G.rngS===r);
 V3=keep;
}

/* ---------- F: the wiring ---------- */
section('T100.F renderCore asks once, and the player can say no');
{
 const rc=renderCore.toString();
 ok('T100.F renderCore asks the 3D view first and keeps the flat terrain as the answer to null',rc.indexOf('const v3=v3Frame(c,cx,cy,z)')>0&&rc.indexOf('if(!v3)c.drawImage(G.terr,0,0)')>rc.indexOf('v3Frame('));
 ok('T100.F both looks ask the SAME function what this player may see',rc.indexOf('v3||bandItems(inView)')>0&&v3Frame.toString().indexOf('bandItems(inView)')>0&&!/visibleToHuman|fogAt/.test(nocmt116(v3Frame.toString())));
 ok('T100.F the view\'s own extras are fogged too',/fogAt\(q\.x,q\.y\)!==2/.test(v3Fallen.toString())&&/see\(p\.x,p\.y\)/.test(v3Lights.toString()));
 ok('T100.F the real sun retires the flat tint, and only then',rc.indexOf('const ph101=v3?DAY_PHASES[0]:dayPhase()')>0);
 const html=FS116.readFileSync('pw.html','utf8');
 ok('T100.F the switch is in the speaker panel',html.indexOf('id="apView"')>html.indexOf('id="audioPanel"')&&html.indexOf('id="audioPanel"')>0);
 ok('T100.F the look boots only after the assets are in',/assetsLoad\(\)\.then\(\(\)=>\{setTimeout\(v3Boot/.test(html));
 // the ground marks go through one door, and the flat board still gets every one of them
 const t=G.tctx,seen=[];G.tctx={mark:1};try{decalEach(c=>seen.push(c))}finally{G.tctx=t}
 ok('T100.F a scorch mark still lands on the flat board, once, with no 3D view',seen.length===1&&seen[0].mark===1);
 for(const f of [paintScorch,paintBits,paintMelt])ok('T100.F '+f.name+' marks both boards',/decalEach\(/.test(f.toString()));
}

/* ---------- G: what the owner sent back, held ---------- */
section('T100.G the models keep to the original designs');
{
 // size and materials of a model, read out of the committed file
 const info={};
 for(const f in GLB116){const j=GLB116[f];for(const i of j.scenes[j.scene||0].nodes){
  const n=j.nodes[i],lo=[9,9,9],hi=[-9,-9,-9],mats=new Set(),sc=n.scale||[1,1,1],tr=n.translation||[0,0,0];if(n.mesh==null)continue;
  for(const p of j.meshes[n.mesh].primitives){const a=j.accessors[p.attributes.POSITION],q=a.normalized?32767:1;mats.add(j.materials[p.material].name);for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],tr[k]+a.min[k]/q*sc[k]);hi[k]=Math.max(hi[k],tr[k]+a.max[k]/q*sc[k])}}
  info[n.name]={w:hi[0]-lo[0],h:hi[1],d:hi[2]-lo[2],mats};
 }}
 // A. "Let's drop this to 1.3x". Length plus width of each original drawing, in
 // tiles, measured off the gallery's pictures of v114; rotors left out.
 const was={truck:1.035,medic:1.035,cmdtruck:1.11,aatruck:1.06,jeep:.918,bike:.566,tank:1.094,bulltank:1.5625,arty:1.064,apc:1.367,heli:1.16,apache:1.34,choktaw:1.55,firebomb:1.5,chinook:2.29};
 const off=[];for(const k in was){const m=info[V3_U[k].m],r=(m.w+m.d)*V3_U[k].s/was[k];if(!(r>1.18&&r<1.44))off.push(k+' '+r.toFixed(2))}
 ok('T100.G every vehicle and aircraft is about 1.3 times its drawing'+(off.length?' ['+off.join(', ')+']':''),off.length===0);
 const man=(info.aim.h*V3_MAN*V3_HPX+3)/22.3;ok('T100.G so is a soldier ['+man.toFixed(2)+']',man>1.18&&man<1.42);
 // B. "Replace all black/colored parts as original"
 const inf=Object.keys(U).filter(k=>U[k].a==='inf'),has=(n,...m)=>m.every(q=>info[n].mats.has(q));
 ok('T100.G every soldier carries black',inf.every(k=>has(V3_U[k].m,'blk'))&&has('run','blk'));
 ok('T100.G tracks, tyres and rotors are black',['tank_hull','bulltank_hull','arty','apc','truck','medic','cmdtruck','aatruck_hull','jeep','bike','rotor','rotor3'].every(n=>has(n,'blk')));
 ok('T100.G on the two tanks ONLY the tracks are',!has('tank_turret','blk')&&!has('bulltank_turret','blk'));
 ok('T100.G windscreens are back',['truck','medic','cmdtruck','aatruck_hull','jeep','arty','heli','apache','choktaw','firebomb','chinook'].every(n=>has(n,'glass')));
 ok('T100.G red noses: anti-air, Choktaw, bazooka',['aatruck_turret','choktaw','bazooka'].every(n=>has(n,'red')));
 ok('T100.G orange noses: rocket artillery, Apache, firebombs',['arty','apache','firebomb'].every(n=>has(n,'tip')));
 ok('T100.G the flamethrower is lit',has('flamer','glow')&&/v3UnitLive\(c,u/.test(drawUnit.toString()));
 ok('T100.G the sniper stands',!V3_U.sniper.prone&&info.sniper.h>.95*info.aim.h);
 ok('T100.G the balloon has a wicker basket and no gold band',has('balloon','woodw')&&!has('balloon','teaml'));
 // D. flags in the army's own colour
 ok('T100.G a flag flies the army\'s colour, not its accent',/name==='flag'\)\{[^}]*V3_TEAM\.neutral\)\[0\]/.test(v3Mat.toString()));
 // the buildings, one finding each
 ok('T100.G the lab and the garage lose their gold',!has('lab','teaml')&&!has('garage','teaml'));
 ok('T100.G no windsock on the helipad; the forward pad keeps its own',!/helipad/.test(v3PlaceBld.toString())&&/k==='fwdpad'/.test(v3PlaceBld.toString()));
 ok('T100.G generator, garage, foundry and tower gun have their black',['generator','garage','foundry','guardtower_gun'].every(n=>has(n,'blk')));
 ok('T100.G the heavy barricade has no coloured cap',!has('hbarricade','teaml'));
 ok('T100.G the outpost stays smaller than the HQ',info.outpost.w<info.hq.w*.75&&info.outpost.h<info.hq.h*.75);
 ok('T100.G the badges float again',Object.keys(V3_ICON).sort().join()==='dump,garage,generator,lab,outpost,supply'&&/v3Icon\(c,b\)/.test(v3BldLive.toString()));
 // the salvage heaps: "team colored, not defaulting to gray", and a unit's smaller than a building's
 const arm=Object.keys(FAC).filter(f=>V3_TEAM[f]);
 ok('T100.G a heap knows its army from the darkened colour kill() gives it',arm.length===4&&arm.every(f=>{const a=v3Scrap(shade(FAC[f].color,.8)),b=v3Scrap(shade(FAC[f].color,.78));return a[0]===f&&!a[1]&&b[0]===f&&b[1]===true}));
 newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:5});
 const n0=G.map.nodes.length,u=makeUnit('tank',G.players[1],30,30),b=makeBuilding('barracks',G.players[1],40,40,true);kill(u);kill(b);
 const w=G.map.nodes.slice(n0).filter(q=>q.wreck).map(q=>[...v3Scrap(q.col),v3ScrapSize(q.max,v3Scrap(q.col)[1])]);
 ok('T100.G a tank and a barracks really killed leave two such heaps ['+w.map(q=>q[0]+' '+q[2].toFixed(2)).join(', ')+']',w.length===2&&w.every(q=>q[0]===G.players[1].fac)&&w[0][1]===false&&w[1][1]===true&&w[0][2]<w[1][2]);
 ok('T100.G the biggest unit heap is smaller than the smallest building heap',v3ScrapSize(1e5,false)<v3ScrapSize(1,true));
 ok('T100.G the heap is all team plastic',[...info.scrap.mats].every(m=>m==='team'||m==='teamd'));
}
