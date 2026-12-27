/* ============================================================================
   T103 - v118: THE 3D MODELS EVERYWHERE ELSE, AND TWO MODELS PUT RIGHT
   The owner, 2026-12-27: "2 Grenadier: Get rid of the rifle. Grenade only is
   fine. 33 Supply Depot: Add the subtle strip panels back to the roof." and "it
   looks like the menu background and also the field manual are still using the
   old, flat models. Update these and anywhere else to the new 3D models."

   There is no graphics card here, so how it LOOKS was read off screenshots (rule
   7). What this file holds is what those pictures depend on:
   - A  the Grenadier carries a grenade and no gun, on both looks.
   - B  the depot's roof has its three seams.
   - C  every portrait, button, preview and outline asks for the model first, and
        with no 3D the classic drawing is still what comes back.
   - D  the stage gives the match everything back, whatever happens on it.
   - E  what falls by parachute: the right men, and only where you can see.
   ==========================================================================*/
section('T103 v118: 3D models everywhere');
if(!G)newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:1});
const FS118=require('fs'),SRC118=f=>FS118.readFileSync('../source/js/'+f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"])\/\/[^\n]*/g,'$1');
const TRI118={},BOX118={};
for(const f of ['units','buildings']){
 const raw=FS118.readFileSync('../assets/mdl/'+f+'.glb'),j=JSON.parse(raw.toString('utf8',20,20+raw.readUInt32LE(12)));
 for(const i of j.scenes[j.scene||0].nodes){const n=j.nodes[i];if(n.mesh==null)continue;const t=TRI118[n.name]={},b=BOX118[n.name]={},s=n.scale||[1,1,1],o=n.translation||[0,0,0];
  for(const p of j.meshes[n.mesh].primitives){const m=j.materials[p.material].name,a=j.accessors[p.attributes.POSITION],q=a.normalized?32767:1;t[m]=j.accessors[p.indices].count/3;b[m]=[0,1,2].map(k=>[o[k]+a.min[k]/q*s[k],o[k]+a.max[k]/q*s[k]])}}
}

section('T103.A the Grenadier has put his rifle down');
{
 const b=BOX118.grenadier.blk,t=BOX118.grenadier.team;
 // black is the grenades and nothing else: one held over his head, two at his hip, none of it out in front of him
 ok('T103.A nothing black reaches past his own body ['+b[0][1].toFixed(2)+' against '+t[0][1].toFixed(2)+']',b[0][1]<t[0][1]*.5);
 ok('T103.A a grenade is still held up, above his shoulders',b[1][1]>.6&&TRI118.grenadier.stud>0);
 ok('T103.A the check can tell: a rifleman\'s black does reach out',BOX118.aim.blk[0][1]>BOX118.aim.team[0][1]*.9);
 const py=FS118.readFileSync('../tools/models/units.py','utf8'),br=py.slice(py.indexOf("elif kind=='grenadier':"),py.indexOf("elif kind=='bazooka':",py.indexOf("elif kind=='grenadier':")));
 ok('T103.A the script that makes him gives him none',br.length>50&&br.indexOf('rifle((')<0);
 const g=SRC118('21-painters.js'),i=g.lastIndexOf("key==='grenadier'"),gear=g.slice(i,g.indexOf("key==='flamer'",i));
 ok('T103.A nor does the classic drawing',gear.indexOf('gunMetal')<0&&gear.indexOf('#3c4a2e')>0);
 ok('T103.A and with no gun there is no muzzle flash, drawn or lit',/u\.t\.w!=='g'\)/.test(drawUnit.toString())&&/o\.t\.w==='g'\)continue/.test(v3Lights.toString())&&Object.keys(U).filter(k=>U[k].w==='g').join()==='grenadier');
}

section('T103.B the Supply Depot has its roof panels');
{
 // three seams, each sixteen short strips of the dark plastic, on top of the 48 triangles of hem it had
 ok('T103.B three dark seams run the length of the roof ['+TRI118.supply.teamd+' triangles]',TRI118.supply.teamd===48+3*16*12);
 const py=FS118.readFileSync('../tools/models/buildings.py','utf8'),br=py.slice(py.indexOf('def supply('),py.indexOf('def hedgehog('));
 ok('T103.B and the cloth sags between those same three lines',br.indexOf('for v in(-.5,0,.5):')>0&&br.indexOf('math.cos(v*math.pi*2)')>0);
}

section('T103.C one picture of each thing, and every place that shows one asks for it');
{
 ok('T103.C with no graphics card the 3D pictures stand aside',v3Pics()===false&&v3Coming()===false&&v3Cell('unit','tank','green')===null&&v3Portrait(null,'unit','tank','green',10,10,1)===false);
 for(const [n,f] of [['the portraits',portraitURL],['the build and train buttons',tileURL],['the manual\'s list',infoPortraitCv]])ok('T103.C '+n+': the model first, the drawing after',/v3Portrait\(/.test(f.toString())&&/SPR\./.test(f.toString())&&f.toString().indexOf('v3Portrait(')<f.toString().indexOf('SPR.'));
 ok('T103.C the two that remember their pictures keep the two looks apart',[portraitURL,tileURL].every(f=>/three\?'_3d':''/.test(f.toString())));
 ok('T103.C the manual\'s preview, the menu\'s parade and the placement outline too',/v3Preview\(/.test(infoLoop.toString())&&/v3Parade\(/.test(menubgFrame.toString())&&(drawGhost.toString().match(/v3Cell\(/g)||[]).length===2);
 ok('T103.C changing the look redraws what is on screen',/lastSelSig='';lastArmySig=''/.test(v3SyncUI.toString())&&/infoBuildGrid\(\)/.test(v3SyncUI.toString()));
 // nobody else reads the baked sprites: a new reader is a new place that would still show the flat drawing
 const rd=[];for(const f of FS118.readdirSync('../source/js'))if(!/^02|^25c/.test(f)&&/SPR\.(inf|veh|bld)\b/.test(SRC118(f)))rd.push(f);
 ok('T103.C and no file reads the flat sprites that did not before ['+rd.join(', ')+']',rd.join()==='11-ui.js,12-selection-panel.js,20-render-library.js,21-painters.js,27-field-manual.js');
 // the exhibit is the thing it says it is
 const bad=[];for(const k in U){const o=v3Toy('unit',k,'tan',3,4);if(o.key!==k||o.p.fac!=='tan'||o.x!==3||o.y!==4)bad.push(k)}for(const k in V3_B){if(!B[k])continue;const o=v3Toy('bld',k,'blue',9,8);if(o.key!==k||o.p.fac!=='blue'||o.tx+o.sz/2!==9||o.ty+o.sz/2!==8)bad.push(k)}
 ok('T103.C every unit and building can be stood on the stage'+(bad.length?' ['+bad.join()+']':''),bad.length===0);
}

section('T103.D the stage gives everything back');
{
 /* What the two view files write on V3 is either shared on purpose (materials, geometry,
    the card itself) or belongs to one view and must be in V3_OWN. Read off the source,
    so a field added next year fails here instead of leaking the menu's lawn into a match. */
 const shared=['T','R','u','m','c','o','v3','mats','models','blade','warm','floors','ready','stage','mGround','mSea','mWater','mPool','mPlain','mGlass','mGrass'];
 const wr=new Set();for(const f of ['25d-view3d.js','25e-view3d-rooms.js','25f-view3d-stage.js'])for(const m of SRC118(f).matchAll(/\bv\.([a-zA-Z0-9]+)\s*=(?!=)/g))wr.add(m[1]);
 const loose=[...wr].filter(k=>!shared.includes(k)&&!V3_OWN.includes(k));
 ok('T103.D every field a view writes is shared or swapped'+(loose.length?' [loose: '+loose.join()+']':''),wr.size>25&&loose.length===0);
 const was=V3,g=G,p=V3P,calls=[],own=n=>{const o={};for(const k of V3_OWN)o[k]=n+k;return o};
 const fake=()=>{const q=Object.assign({R:{setScissorTest(b){calls.push(b)},setViewport(){calls.push('vp')}},cv:{width:8,height:8},u:{tm:{value:1},night:{value:.7}}},own('match '));q.stage={own:own('stage '),u:{tm:2,night:0},G:{stage:1}};return q};
 V3=fake();const a=V3;let seen=null;
 const r=v3Stage(v=>{seen=[v.scene,v.map,v.u.night.value,G.stage];v.map='new lawn';v.u.tm.value=9;V3P=2;return 'done'});
 ok('T103.D on the stage, the stage\'s things and its own world',r==='done'&&seen.join()==='stage scene,stage map,0,1');
 ok('T103.D afterwards the match\'s, every one',V3===a&&G===g&&V3P===p&&V3_OWN.every(k=>a[k]==='match '+k)&&a.u.tm.value===1&&a.u.night.value===.7);
 ok('T103.D what the stage changed, the stage keeps',a.stage.own.map==='new lawn'&&a.stage.u.tm===9);
 ok('T103.D and the canvas is whole again',calls.join()==='false,vp');
 const w=console.warn;console.warn=()=>{};let o=null;
 try{o=v3Stage(()=>{throw new Error('lost')})}finally{console.warn=w}
 ok('T103.D a failure ends the 3D look, not the game',o===null&&V3.dead==='lost'&&G===g&&a.scene==='match scene'&&v3Pics()===false);
 V3=was;
 const src=SRC118('25f-view3d-stage.js');ok('T103.D rule 2: no seeded number is drawn there',!/\bsrand\s*\(/.test(src)&&!/\brnd\s*\(/.test(src));
 ok('T103.D and it gives no orders and runs no turn',!/\b(execCmd|submitCmd|applyDmg|kill|makeUnit|makeBuilding|update)\s*\(/.test(src));
}

section('T103.E what falls by parachute');
{
 G=null;newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:5});for(let i=0;i<12;i++)update(1/30);
 const hq=G.human.blds[0],foe=G.players[1],put=v3Put,got=[];
 const run=s=>{got.length=0;G.strikes.length=0;G.strikes.push(s);const h=hashState();v3Put=(n,f,x,h2)=>got.push(n+':'+f+(h2>0?'^':''));try{v3Drops()}finally{v3Put=put;G.strikes.length=0}G.strikes.push(s);const same=hashState()===h;G.strikes.length=0;return same};
 const at=(dx,o)=>Object.assign({x:hq.x+dx,y:hq.y,delay:.5,done:false},o);
 const same=run({kind:'paradrop',owner:hq,t:0,drops:[at(1),at(2),at(3,{done:true})]});
 ok('T103.E a paradrop is paratroopers under silk, and one already down is not drawn twice',got.join()==='para:green^,chute:x^,para:green^,chute:x^');
 ok('T103.E drawing it moves nothing',same);
 const m=makeUnit('sniper',G.human,hq.x,hq.y);m.garrisoned=true;run({kind:'lift',owner:hq,t:0,drops:[at(1,{id:m.id})]});
 ok('T103.E a redeployed squad falls as the men it is',got[0]==='sniper:green^');
 run({kind:'bailout',pi:0,t:0,drops:BAIL_CREW.map((k,i)=>at(i,{k}))});
 ok('T103.E a bailed crew likewise',BAIL_CREW.every(k=>got.includes(V3_U[k].m+':green^')));
 run({kind:'supply',owner:hq,pi:0,t:0,drops:[at(1,{kind:'p'}),at(2,{kind:'e'})]});
 ok('T103.E supplies fall as their own crate, banded by what is inside',got.join()==='supplycrate:p^,chute:x^,supplycrate:e^,chute:x^');
 const F=foe.blds[0],hid={kind:'paradrop',owner:F,t:0,drops:[{x:F.x+2,y:F.y,delay:.5}]};
 run(hid);ok('T103.E an enemy drop in the fog stays hidden',fogAt(F.x+2,F.y)!==2&&got.length===0);
 run({kind:'paradrop',owner:F,t:0,drops:[at(1)]});ok('T103.E and one you can see is seen',got.length===2);
 ok('T103.E the flat canopy is painted only when the model is not',/drawStrikes\(c,!!v3\)/.test(SRC118('25-post-processing.js'))&&/three&&s\.drops/.test(drawStrikes.toString())&&!!TRI118.chute);
}
