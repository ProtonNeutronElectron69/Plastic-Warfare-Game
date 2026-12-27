/* ============================================================================
   T102 - v117: THE OTHER SIX BATTLEFIELDS IN 3D, AND THE MOWN LAWN
   The owner, 2026-12-26: "Go ahead and update all of the other maps in the game
   to 3D", and "bring back the 'freshly mowed lawn' striped look to Backyard
   Brawl similar to the original map".

   As in T100, nothing here can say how it LOOKS (rule 7: that was read off
   screenshots). What it holds is what a picture depends on:
   - A  everything the generator can put on any of the seven maps has a model or
        a builder. A new prop or decoration fails here until it has one.
   - B  the drawn spill is the real one: the liquid a player sees is where the
        simulation refuses a unit, on every map that has any.
   - C  things that lie along a line are as long as the simulation says.
   - D  rule 2 again, for the new file.
   - E  the stripes: three tiles wide, on the flat map's own lines.
   - F  the Attic's crates are drawn once, not twice.
   Then the owner played it, 2026-12-27: "check to make sure that level
   decorations take up physical space and block ground unit movement, as well as
   don't allow placement of other items like plastic piles on physical
   boundaries. Of specific interest is the central swimming pool in Backyard
   Brawl." These four are the simulation's, and nothing in them is about pictures:
   - G  a decoration is solid, all of it, on every map; and it is drawn standing
        on the tiles it closes.
   - H  no pile, nest, mine or barricade is laid on one, and nothing the new
        solidity closes off is cut off.
   - I  the paddling pool: shut to the outside of its ring, with a lane round it.
   - J  the ways a tile used to be handed back: survival's arena, a mined-out pile.
   ==========================================================================*/
section('T102 v117: every map in 3D');
if(!G)newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:1});
const FS117=require('fs'),SRC117=f=>FS117.readFileSync('../source/js/'+f,'utf8').replace(/\/\*[\s\S]*?\*\//g,'');
const NAMES117=new Set();
for(const f of FS117.readdirSync('../assets/mdl')){const raw=FS117.readFileSync('../assets/mdl/'+f),j=JSON.parse(raw.toString('utf8',20,20+raw.readUInt32LE(12)));for(const i of j.scenes[j.scene||0].nodes)NAMES117.add(j.nodes[i].name)}
const SEEDS117=[1,2,3,4,5,6],MAPS117={};
for(const k of Object.keys(MAPS))MAPS117[k]=SEEDS117.map(s=>makeMap(k,s));

section('T102.A every prop and decoration on every map has a model');
{
 const room=SRC117('25e-view3d-rooms.js');
 // built with the map instead of placed: the yard's marbles, the tub's rim, and the sand's pebbles
 const built={'*marble':/v\.marbles\.set/.test(SRC117('25d-view3d.js')),'*rim':/p\.t==='tubrim'/.test(room)};
 for(const k in MAPS117){
  const props=new Set(),deco=new Set();for(const M of MAPS117[k]){for(const p of M.props)props.add(p.t);for(const d of M.deco||[])deco.add(d.t)}
  const miss=[...props].filter(t=>!V3_PROP[t]||(V3_PROP[t][0][0]==='*'?!built[V3_PROP[t][0]]:!NAMES117.has(V3_PROP[t][0])));
  const dm=[...deco].filter(t=>!NAMES117.has(t)&&t!=='tuft'&&!(t==='pebble'&&/d\.t==='pebble'/.test(room)));
  ok('T102.A '+k+': '+props.size+' kinds of prop'+(miss.length?' [missing: '+miss.join()+']':''),props.size>0&&miss.length===0);
  ok('T102.A '+k+': '+deco.size+' kinds of decoration'+(dm.length?' [missing: '+dm.join()+']':''),dm.length===0);
 }
 const th=[...new Set(Object.keys(MAPS).map(k=>MAPS[k].theme))].filter(t=>t!=='grass').sort();
 ok('T102.A every theme but the lawn has a floor row, and no more',Object.keys(V3_FLOOR).sort().join()===th.join());
 ok('T102.A the six letter blocks, the six crates and the train exist',[0,1,2,3,4,5].every(i=>NAMES117.has('block'+i))&&[0,1,2].every(i=>NAMES117.has('crate'+i)&&NAMES117.has('crate'+i+'h'))&&NAMES117.has('trainE')&&NAMES117.has('traincar'));
 // every named set piece the generator deals is one the room builder reads
 const set=['rug','bookOpen','mat','track','board','tub','moat','patches'],seen=new Set();for(const k in MAPS117)if(k!=='backyard')for(const M of MAPS117[k])for(const s of set)if(M[s]&&(s!=='patches'||M[s].length))seen.add(s);
 ok('T102.A every set piece is dealt somewhere, and built',set.every(s=>seen.has(s)&&room.indexOf('mp.'+s)>0));
 const a=Object.keys(V3_TINT).length;for(let h=0;h<360;h++)v3Dye(h);
 ok('T102.A 360 hues come down to 24 plastics, so colour cannot run the draw calls up',Object.keys(V3_TINT).filter(k=>/^h\d+$/.test(k)&&V3_TINT[k].dye).length<=24+a);
 const c=v3Dye(212);ok('T102.A and the tint is the hue asked for, to the nearest 15',c==='h210'&&V3_TINT[c].dye.startsWith('hsl(210'));
}

section('T102.B the spill you see is the spill that stops you');
{
 const keep=V3;V3={u:{mask:{value:null}},T:{DataTexture:function(){this.dispose=()=>{}}}};
 for(const k in MAPS117){if(MAPS[k].theme==='grass')continue;
  let wet=0,seenWet=0,dry=0,falseWet=0,goo=0,seenGoo=0;
  for(const M of MAPS117[k].slice(0,3)){
   const N=M.N,is=c=>(x,y)=>x>=0&&y>=0&&x<N&&y<N&&M.fld[(y|0)*N+(x|0)]===c?1:0,liq=is(3);
   // the same softening v3BuildMap hands over, without its noise
   const samp=(f,x,y)=>{x-=.5;y-=.5;const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j;return (f(i,j)*(1-a)+f(i+1,j)*a)*(1-b)+(f(i,j+1)*(1-a)+f(i+1,j+1)*a)*b};
   const soft=(f,x,y)=>{let s=samp(f,x,y)*.28;for(const o of [[.6,0],[-.6,0],[0,.6],[0,-.6]])s+=samp(f,x+o[0],y+o[1])*.18;return s};
   const at=v3Mask(M,soft,liq,is(2));
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=M.fld[y*N+x],m=at(x+.5,y+.5,0);
    if(c===3){wet++;if(m>=.5)seenWet++}
    else{let near=false;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(liq(x+i,y+j))near=true;
     if(!near&&!(M.puddles||[]).some(p=>Math.hypot(p.x-x-.5,p.y-y-.5)<p.r*1.1+.8)){dry++;if(m>=.5)falseWet++}}
    if(c===2){goo++;if(at(x+.5,y+.5,1)>=.45)seenGoo++}}
  }
  if(wet)ok('T102.B '+k+': '+(100*seenWet/wet).toFixed(0)+'% of '+wet+' liquid tiles look wet',seenWet/wet>.85);
  ok('T102.B '+k+': no dry tile looks wet ['+falseWet+' of '+dry+']',falseWet===0);
  if(goo)ok('T102.B '+k+': '+(100*seenGoo/goo).toFixed(0)+'% of '+goo+' hazard tiles look it',seenGoo/goo>.85);
 }
 V3=keep;
}

section('T102.C lines, and what stands where');
{
 const bad=new Set();let n=0;
 for(const k in MAPS117)for(const M of MAPS117[k])for(const p of M.props){const long=p.len!=null&&p.t!=='stick';if(long)n++;if(long!==!!(V3_PROP[p.t]&&V3_PROP[p.t][3])&&p.t!=='stick')bad.add(p.t)}
 ok('T102.C every prop with a length is stretched to it, and nothing else is'+(bad.size?' ['+[...bad].join()+']':''),n>20&&bad.size===0);
 const put=[],vp=v3Put,keep=V3;v3Put=(...a)=>{put.push(a);return 1};V3={ready:true,models:{},marbles:new Map(),pos:new WeakMap(),fr:1,dt:.016};
 try{
  v3PlaceItem([0,0,{t:'pencil',x:9,y:8,ang:.7,len:12,sc:1.5},'prop']);const q=put.pop();
  ok('T102.C a twelve-tile pencil is drawn twelve tiles long from its own origin, along its own angle',q[0]==='pencil'&&q[2]===9&&q[4]===8&&Math.abs(q[5]+.7)<1e-9&&Math.abs(q[6][0]-1.5)<1e-9&&q[6][1]===q[6][2]);
  const sc=t=>{const p=V3_PROP[t];return p};
  v3PlaceItem([0,0,{t:'blocks',x:5,y:5,hue:210,rot:.1},'prop']);ok('T102.C a block wears its own letter and colour',put[put.length-1][0]==='block3'&&put[put.length-1][1]==='h210');
  v3PlaceItem([0,0,{t:'traincar',x:5,y:5,hue:0,rot:1,eng:1},'prop']);ok('T102.C the engine is the engine',put[put.length-1][0]==='trainE'&&put[put.length-1][5]===-1);
 }finally{v3Put=vp;V3=keep}
}

section('T102.D the new file cannot reach the simulation');
{
 const src=SRC117('25e-view3d-rooms.js').replace(/(^|[^:'"])\/\/[^\n]*/g,'$1');
 ok('T102.D it never names the seeded stream, nor the browser\'s',!/\bsrand\b|\brngS\b|\bsrng\b|Math\.random/.test(src));
 ok('T102.D it writes nothing to the map it reads',!/\bmp\.[\w.\[\]]*\s*(=(?!=)|\+=|-=|\+\+|--)/.test(src)&&!/\bG\b/.test(src));
 ok('T102.D only the lawn takes the old path',/if\(mp\.theme!=='grass'\)\{v3BuildRoom\(/.test(v3BuildMap.toString()));
}

section('T102.E freshly mown');
{
 const s=v3BuildMap.toString();
 ok('T102.E light and dark bands three tiles deep, inside the board only',s.indexOf('const mow=(x,y)=>x<0||y<0||x>N||y>N?0:Math.floor(y/3)%2?1:-1')>0);
 const m=/\(mw\?\.128:\.142\)\+mw\*(\.\d+)/.exec(s);ok('T102.E the two shades are far enough apart to read as stripes ['+(m&&m[1])+'], on the blades and the ground under them',!!m&&+m[1]>=.03&&/if\(mw\)c\.copy\(mw>0\?C\.m1:C\.m2\)/.test(s));
 ok('T102.E and the blades lie the way the mower went',/-mw\*\.\d+,'ZYX'/.test(s));
}

section('T102.F the Attic crate is drawn once');
{
 let n=0;const f=drawLevelArt;drawLevelArt=()=>{n++};
 newGame({map:'attic',mode:'dm',diff:'normal',fac:'green',opp:3,seed:3});const b=G.blds.find(q=>q.t.lvl),c=document.createElement('canvas').getContext('2d');
 try{drawBld(c,b);ok('T102.F the classic look paints it',n===1);V3P=1;drawBld(c,b);V3P=2;drawBld(c,b);ok('T102.F the 3D look leaves it to the model',n===1)}finally{V3P=0;drawLevelArt=f}
}

const SOLSEED117=[11,22,33,500000,507919,951200,919257],ALL117=[];
for(const m of Object.keys(MAPS))for(const sd of SOLSEED117)ALL117.push([m,sd,makeMap(m,sd)]);
const near117=(M,i,x,y)=>dhyp(i%M.N+.5-x,Math.floor(i/M.N)+.5-y);

section('T102.G a decoration is a solid thing');
{
 ok('T102.G no prop type is walk-over any more',Object.keys(PROP_BLK).every(k=>PROP_BLK[k]>0));
 const no=Object.keys(V3_PROP).filter(k=>PROP_FOOT[k]==null);ok('T102.G every prop has a footprint ['+no+']',no.length===0);
 const off=Object.keys(V3_PROP).filter(k=>Array.isArray(PROP_FOOT[k])&&PROP_FOOT[k][4]!=='rot'&&PROP_FOOT[k][4]!==V3_PROP[k][2]);
 ok('T102.G and the 3D view turns it to the angle its tiles were measured at ['+off+']',off.length===0&&/propTurn\(p\[2\],o\)/.test(v3PlaceItem.toString()));
 let open=0,n=0,ex='';for(const [m,sd,M] of ALL117)for(const p of M.props){n++;for(const i of propTiles(M.N,p))if(M.pass[i]!==0||!M.solid[i]){open++;ex=ex||m+' '+sd+' '+p.t}}
 ok('T102.G every tile of all '+n+' props on seven maps is shut ['+open+' open '+ex+']',n>1200&&open===0);
 let stray=0;for(const [,,M] of ALL117)for(const p of M.props)if(M.pass[Math.floor(p.y)*M.N+Math.floor(p.x)]===1)stray++;ok('T102.G and each owns at least the tile it stands on',stray===0);
 // the shape is the prop's, not a disc: a couch lies along the screen, three and a half tiles of it
 const c={t:'couch',x:30.5,y:30.5,r:1.7},T=propTiles(64,c),at=(x,y)=>T.has(Math.floor(y)*64+Math.floor(x)),a=propTurn(PROP_FACE,c);
 ok('T102.G both arms of a couch are shut',at(c.x+dsin(a)*1.6,c.y+dcos(a)*1.6)&&at(c.x-dsin(a)*1.6,c.y-dcos(a)*1.6));
 ok('T102.G a wider share of a tile is asked for walking than for setting down',propTiles(64,c,.04).size>=T.size&&PROP_COVER>.04&&PROP_COVER<.5);
}

section('T102.H nothing is set down on one, and nothing is cut off');
{
 const bad={},hit=(k,m,sd)=>{bad[k]=bad[k]||m+' '+sd};
 for(const [m,sd,M] of ALL117){const N=M.N,S=(x,y)=>M.solid[Math.floor(y)*N+Math.floor(x)];
  for(const n of M.nodes){for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const tx=Math.floor(n.x)+x,ty=Math.floor(n.y)+y;if(dhyp(tx+.5-n.x,ty+.5-n.y)<=1&&S(tx,ty))hit('pile',m,sd)}
   if(M.nodes.some(o=>o!==n&&dhyp(o.x-n.x,o.y-n.y)<1.5))hit('pile in a pile',m,sd)}
  for(const n of M.nests)if(S(n.x,n.y))hit('nest',m,sd);
  for(const n of M.mines)if(S(n.x,n.y))hit('mine',m,sd);
  for(const b of M.barricades)if(S(b.x,b.y))hit('barricade',m,sd);
  const seen=new Uint8Array(N*N),P=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&M.pass[y*N+x]===1,s0=M.starts[0],st=[[Math.round(s0.x),Math.round(s0.y)]];seen[st[0][1]*N+st[0][0]]=1;
  while(st.length){const [x,y]=st.pop();for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=x+a,Y=y+b;if(!P(X,Y)||seen[Y*N+X]||(a&&b&&(!P(X,y)||!P(x,Y))))continue;seen[Y*N+X]=1;st.push([X,Y])}}
  if(!M.starts.every(q=>seen[Math.round(q.y)*N+Math.round(q.x)]))hit('a base is cut off',m,sd);
  for(const n of M.nodes){let c=0;for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const X=Math.floor(n.x)+x,Y=Math.floor(n.y)+y;if(X>=0&&Y>=0&&X<N&&Y<N&&seen[Y*N+X])c++}if(c<4)hit('a pile no truck can reach',m,sd)}}
 ok('T102.H no pile, nest, mine or barricade on a decoration, over '+ALL117.length+' boards ['+JSON.stringify(bad)+']',Object.keys(bad).length===0);
}

section('T102.I the paddling pool');
{
 let shut=0,open=0,gap=99,wet=0,props=0,room=99;
 for(let i=0;i<24;i++){const M=makeMap('backyard',500000+i*7919),k=M.kpool,R=k.r+POOL_RIM;
  for(let q=0;q<M.N*M.N;q++){const d=near117(M,q,k.cx,k.cy);if(d<=R)M.pass[q]===0?shut++:open++;if(d<=k.r&&M.fld[q]!==3)wet++}
  for(const n of M.nodes)gap=Math.min(gap,dhyp(n.x-k.cx,n.y-k.cy)-R);
  for(const p of M.props)for(const q of propTiles(M.N,p))if(near117(M,q,k.cx,k.cy)<=R)props++;
  let c=0;for(let q=0;q<M.N*M.N;q++)if(M.pass[q]===1&&near117(M,q,k.cx,k.cy)<=k.r+KOTH_BANK)c++;room=Math.min(room,c)}
 ok('T102.I shut from edge to edge of its ring ['+shut+' tiles, '+open+' open]',shut>1200&&open===0&&wet===0);
 ok('T102.I every pile and battery stands clear of it, with a lane between ['+gap.toFixed(2)+']',gap>=2);
 ok('T102.I and no other decoration is in it',props===0);
 newGame({map:'backyard',mode:'koth',diff:'normal',fac:'green',opp:1,seed:777});const k=G.map.kpool;
 ok('T102.I the hill is the lawn round it, with standing room ['+room+']',G.hill.x===k.cx&&G.hill.y===k.cy&&G.hill.r===k.r+KOTH_BANK&&room>=60);
 // and a real squad, told to walk straight across
 newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:777,test:true});
 const p=G.map.kpool,u=[];for(let i=0;i<4;i++)u.push(makeUnit(i%2?'grunt':'truck',G.human,p.cx-p.r-3.4-i*.5,p.cy+.3*i));
 submitCmd('move',{ids:u.map(q=>q.id),x:p.cx+p.r+4,y:p.cy});let inside=0,over=0;
 for(let t=0;t<900;t++){update(1/30);for(const q of u){const d=dhyp(q.x-p.cx,q.y-p.cy);if(d<p.r)inside++;if(q.x>p.cx+p.r&&q.hp>0)over++}}
 ok('T102.I a squad sent across it goes round ['+inside+' ticks in the water, '+over+' on the far side]',inside===0&&over>0);
}

section('T102.J the ways it used to be handed back');
{
 for(const m of Object.keys(MAPS))for(const sd of [11,22]){G=null;newGame({map:m,mode:'surv',diff:'normal',fac:'green',opp:3,seed:sd});const M=G.map,N=M.N,c=N/2;let n=0,leak=0;
  for(let i=0;i<N*N;i++)if(M.solid[i]&&near117(M,i,c,c)<11.2)n++;for(const p of M.props)for(const i of propTiles(N,p))if(M.pass[i]!==0)leak++;
  if(sd===11||n||leak||M.kpool)ok('T102.J '+m+': the survival arena holds no decoration, seen or unseen',n===0&&leak===0&&!M.kpool)}
 G=null;newGame({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:1,seed:5});
 const M=G.map,n=M.nodes[0],N=M.N,T=[];for(let y=-2;y<=2;y++)for(let x=-2;x<=2;x++){const tx=Math.floor(n.x)+x,ty=Math.floor(n.y)+y;if(dhyp(tx+.5-n.x,ty+.5-n.y)<=1)T.push(ty*N+tx)}
 const all=T.length>1&&T.every(i=>M.pass[i]===0);M.solid[T[0]]=1;removeNode(n);
 ok('T102.J a mined-out pile gives back its own ground, and never a decoration\'s',all&&M.pass[T[0]]===0&&T.slice(1).every(i=>M.pass[i]===1));
}
