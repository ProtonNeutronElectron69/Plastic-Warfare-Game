/* ============================================================================
   T101 - v115: THE BOTS GET AN ECONOMY, AND EVERYBODY LEARNS TO WALK
   The owner asked for a hard look at the AI (build order, resources, movement,
   attack patterns), then for unit navigation and combat logic beside it.

   Measured in matches that seat the new brain against v114's
   (harness/duel_v115.sh), because a batch where every bot changes at once cannot
   say whether the bots got STRONGER. What shipped is what those duels and
   probe_v115.sh paid for:
   - A  the truck fleet follows the plastic in reach, and is not rebuilt under fire
   - B  more outposts, sooner
   - C  a bot's truck re-thinks its pile at the drop-off; a player's does not
   - D  an ally's army is not an enemy's
   - E  a long assault gathers short of its objective and goes in together
   - F  everybody walks round a fire; no way there means the nearest way there
   - G  a taken spot counts as arrival; a parked man makes way
   - H  a bot's soldier deals with what can shoot him first
   What was tested and does NOT ship, so nobody builds it twice: holding a wave
   for better odds, a bigger home picket, raiding drop-offs, ranking targets by
   matchup or low health, backing off while reloading, giving up long chases,
   and idle men joining a fight nearby. The numbers are in harness/README.md.
   ==========================================================================*/
section('T101 v115: the bot economy, the gather, and the walking pass');
const DT115=1/30;
function match115(seed,o){G=null;newGame(Object.assign({map:'backyard',mode:'dm',diff:'normal',fac:'green',opp:3,seed},o||{}));return G.players.find(p=>p.ai)}
/* an empty stretch of field with no walls, fires or piles, for walking fixtures */
function field115(){
 const m=G.map,N=m.N;m.fld.fill(0);
 for(const b of G.blds.slice())if(dhyp(b.x-N/2,b.y-N/2)<14)G.blds.splice(G.blds.indexOf(b),1);
 for(let y=(N/2|0)-10;y<(N/2|0)+10;y++)for(let x=(N/2|0)-10;x<(N/2|0)+10;x++)m.pass[y*N+x]=1;
 m.mines=[];G.neutrals=[];pfDirty();
 return{x:(N/2|0)+.5,y:(N/2|0)+.5};
}
function put115(k,p,x,y){const u=makeUnit(k,p,x,y);u.state='idle';u.anchor={x,y};u.path=null;u.target=null;return u}

{ section('T101.A the truck fleet follows the plastic in reach');
 const p=match115(115001),drops=p.blds.filter(b=>b.t.drop),keep=G.map.nodes;
 const pile=amt=>[{t:'plastic',x:drops[0].x+6,y:drops[0].y,amt}];
 G.map.nodes=pile(1e6);
 ok('T101.A plenty in reach: base plus so many per drop-off',aiTruckWant(p,drops)===AI_TRUCK_BASE+AI_TRUCK_PER*drops.length);
 ok('T101.A ...which is more than v114 ever wanted for one base',AI_TRUCK_BASE+AI_TRUCK_PER>4);
 ok('T101.A ...and never past the ceiling',aiTruckWant(p,Array(20).fill(drops[0]))===AI_TRUCK_MAX);
 G.map.nodes=pile(AI_TRUCK_PILE*2);
 ok('T101.A two trucks\' worth left: the floor plus two',aiTruckWant(p,drops)===AI_TRUCK_MIN+2);
 G.map.nodes=[];
 ok('T101.A nothing left: the floor',aiTruckWant(p,drops)===AI_TRUCK_MIN);
 G.map.nodes=[{t:'plastic',x:drops[0].x+AI_TRUCK_R+2,y:drops[0].y,amt:1e6},{t:'battery',x:drops[0].x+5,y:drops[0].y,amt:1e6}];
 ok('T101.A a pile out of reach, and a battery in it, buy no trucks',aiTruckWant(p,drops)===AI_TRUCK_MIN);
 G.map.nodes=keep;
 const foe=G.players.find(q=>q!==p&&q.fac!=='bug'),hq=drops[0];
 ok('T101.A fixture: the drop-off is quiet',!aiDropHot(p,hq));
 const t=put115('truck',foe,hq.x+4,hq.y+4);
 ok('T101.A an unarmed visitor does not close it',!aiDropHot(p,hq));
 kill(t,null);const g=put115('grunt',foe,hq.x+4,hq.y+4);
 ok('T101.A an armed one does',aiDropHot(p,hq));
 const was=foe.team;foe.team=p.team;
 ok('T101.A ...unless he is an ally',!aiDropHot(p,hq));foe.team=was;
 for(const b of p.blds)if(b.queue)b.queue.length=0;
 p.units.filter(u=>u.key==='truck').slice().forEach(u=>kill(u,null));p.res.p=500;
 const orders=()=>p.blds.reduce((n,b)=>n+(b.queue||[]).filter(k=>k==='truck').length,0);
 aiTick(p);
 ok('T101.A no truck is ordered at a drop-off under fire',orders()===0);
 G.units.slice().forEach(u=>{if(u.p===foe)kill(u,null)});p.res.p=500;aiTick(p);
 ok('T101.A ...and one is ordered the moment it is clear',orders()===1);
}
{ section('T101.B more outposts, sooner');
 const src=String(aiTick);
 ok('T101.B the bot reads its outpost count and its clock off the tunables',/AI_OUTPOSTS\[1\]:AI_OUTPOSTS\[0\]/.test(src)&&/AI_OUT_NEXT\[0\]\+srand\(\)\*AI_OUT_NEXT\[1\]/.test(src));
 ok('T101.B two more than v114 on either size of map, and less than half the wait',AI_OUTPOSTS[0]===4&&AI_OUTPOSTS[1]===5&&AI_OUT_NEXT[0]*2<130);
}
{ section('T101.C a truck re-thinks its pile when the bank is lopsided');
 const run=(human,p0,e0)=>{
  const bot=match115(115003),p=human?G.human:bot,hq=p.blds.find(b=>b.key==='hq');
  G.map.nodes=[{t:'battery',x:hq.x+5,y:hq.y+4,amt:9000,max:9000},{t:'plastic',x:hq.x-5,y:hq.y+4,amt:9000,max:9000}];
  p.units.filter(u=>u.key==='truck').slice().forEach(u=>kill(u,null));
  const u=put115('truck',p,hq.x+2.8,hq.y);u.node=G.map.nodes[0];u.cargo=20;u.cargoT='battery';u.state='return';
  p.res.p=p0;p.res.e=e0;updateUnit(u,DT115);return u;
 };
 ok('T101.C power to burn, no plastic: the bot\'s truck leaves the battery',run(false,50,4000).node.t==='plastic');
 ok('T101.C a balanced bank leaves it where it is',run(false,1000,1000*RES_REF).node.t==='battery');
 ok('T101.C a player\'s truck stays on the pile it was given',run(true,50,4000).node.t==='battery');
}
{ section('T101.D an ally is not an enemy');
 const p=match115(115004),q=G.players.find(x=>x!==p&&x.fac!=='bug'),c=field115();
 for(const u of G.units.slice())kill(u,null);
 for(let i=0;i<6;i++)put115('tank',q,c.x+i%3,c.y+(i/3|0));
 G.tick++;ok('T101.D fixture: as an enemy the army is a threat',powAt(p,c.x,c.y,true)>0);
 q.team=p.team;
 ok('T101.D the same army under an ally\'s flag is none',powAt(p,c.x,c.y,true)===0);
 ok('T101.D ...and is not mistaken for our own either',powAt(p,c.x,c.y,false)===0);
}
{ section('T101.E a long assault gathers, then goes in');
 const setup=seed=>{const p=match115(seed),ai=p.ai;ai.pr.scout=false;ai.pr.harass=false;ai.feintDone=true;ai.pr.defendFrac=0;ai.phase='build';ai.pushSize=4;ai.nextPush=0;ai.waveId=0;ai.nextSkirm=1e9;
  const hq=p.blds.find(b=>b.key==='hq');const men=[];for(let i=0;i<7;i++)men.push(put115('grunt',p,hq.x+3+i%4,hq.y+3+(i/4|0)));aiTick(p);return{p,ai,men}};
 const {p,ai,men}=setup(115005),f=ai.waveForm;
 ok('T101.E the wave is out, with a gathering point',ai.waveId===1&&!!f);
 const d=f?dhyp(f.x-ai.waveDest.x,f.y-ai.waveDest.y):0;
 ok('T101.E ...about AI_FORM_R short of the objective, not on it',Math.abs(d-AI_FORM_R)<7);
 ok('T101.E ...and that is where the men are sent',men.filter(u=>u.dest&&dhyp(u.dest.x-f.x,u.dest.y-f.y)<7).length>=6);
 for(const u of p.units)if(u.aiWave===1){u.x=f.x;u.y=f.y;u.state='idle';u.path=null}
 const keepB=ai.waveForm;const snap=saveState();loadState(snap);
 const p2=G.players[p.i];
 ok('T101.E the gather survives a save',!!p2.ai.waveForm&&p2.ai.waveForm.x===keepB.x&&p2.ai.waveForm.t===keepB.t);
 aiTick(p2);
 const w=p2.units.filter(u=>u.aiWave===1);
 ok('T101.E everybody there: the point is struck and the wave is live',!p2.ai.waveForm&&p2.ai.waveId===1&&p2.ai.phase==='attack');
 ok('T101.E ...and marching on the objective',w.length>=6&&w.filter(u=>u.dest&&dhyp(u.dest.x-p2.ai.waveDest.x,u.dest.y-p2.ai.waveDest.y)<7).length>=6);
 const men2=[];const hq2=p2.blds.find(x=>x.key==='hq');for(const u of p2.units)if(u.aiWave!==1&&u.t.dm)u.state='move';
 for(let i=0;i<AI_REINF_N-1;i++)men2.push(put115('grunt',p2,hq2.x+3+i%4,hq2.y+4+(i/4|0)));
 aiTick(p2);
 ok('T101.E one short of a squad waits at home',men2.every(u=>u.aiWave!==1));
 men2.push(put115('grunt',p2,hq2.x+3,hq2.y+6));aiTick(p2);
 ok('T101.E ...and a full squad leaves together',men2.every(u=>u.aiWave===1&&u.state==='amove'));
 const b=setup(115006);
 ok('T101.E fixture: a second wave gathering',!!b.ai.waveForm);
 for(const u of b.men){u.state='idle';u.path=null}
 aiTick(b.p);
 ok('T101.E idle on the way does not end a gathering wave',b.ai.waveId===1&&!!b.ai.waveForm);
 b.ai.t=b.ai.waveForm.t+1;aiTick(b.p);
 ok('T101.E stragglers cannot hold it for ever: the clock lets it go',!b.ai.waveForm&&b.ai.waveId===1);
}
{ section('T101.F round the fire, and as near as you can get');
 match115(115007);const c=field115(),N=G.map.N,F=G.map.fld;
 for(let y=-3;y<=3;y++)for(let x=-1;x<=1;x++)F[((c.y|0)+y)*N+(c.x|0)+x]=2;
 const burns=path=>{let n=0,a={x:c.x-7,y:c.y};for(const b of path){const L=dhyp(b.x-a.x,b.y-a.y),k=Math.ceil(L*8);for(let i=0;i<=k;i++)if(fieldAt(a.x+(b.x-a.x)*i/k,a.y+(b.y-a.y)*i/k)===2)n++;a=b}return n};
 ok('T101.F a soldier walks round a burn hazard',burns(findPath(c.x-7,c.y,c.x+7,c.y,false,.26))===0);
 ok('T101.F ...and so does a truck, as before',burns(findPath(c.x-7,c.y,c.x+7,c.y,true,.34))===0);
 const into=findPath(c.x-7,c.y,c.x,c.y,false,.26),e=into[into.length-1];
 ok('T101.F ordered INTO the fire, he goes',Math.floor(e.x)===Math.floor(c.x)&&Math.floor(e.y)===Math.floor(c.y));
 F.fill(0);
 for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.max(Math.abs(i),Math.abs(j))===2)G.map.pass[((c.y|0)+j)*N+(c.x|0)+i]=0;
 pfDirty();
 const r=findPath(c.x-7,c.y,c.x,c.y,false,.26),z=r[r.length-1];
 ok('T101.F a sealed goal: the route ends outside the wall, not through it',dhyp(z.x-c.x,z.y-c.y)>=2.9&&dhyp(z.x-c.x,z.y-c.y)<4.5);
 let a={x:Math.floor(c.x-7)+.5,y:c.y},clear=true;for(const b of r){if(!losClear(a,b,false,.26))clear=false;a=b}
 ok('T101.F ...and every leg of it can be walked',clear);
}
{ section('T101.G a taken spot is arrival, and a parked man makes way');
 const p=match115(115008),c=field115();for(const u of G.units.slice())kill(u,null);
 const s=put115('grunt',p,c.x,c.y);s.hold=true;s.entrenched=false;
 const m=put115('grunt',p,c.x-4,c.y);orderMove(m,c.x,c.y,false);
 let at=0;for(let i=1;i<=300&&!at;i++){G.tick++;updateUnit(m,DT115);separation();if(m.state==='idle')at=i}
 ok('T101.G he settles beside the man on his tile',at>0&&dhyp(m.x-c.x,m.y-c.y)<ARRIVE_CROWD);
 const q=put115('grunt',p,c.x+5,c.y+5);orderMove(q,c.x+5.9,c.y+5,false);
 for(let i=0;i<60;i++){G.tick++;updateUnit(q,DT115)}
 ok('T101.G a short order is walked in full, not called arrived',dhyp(q.x-(c.x+5.9),q.y-(c.y+5))<.5);
 const push=(hold,foe)=>{for(const u of G.units.slice())kill(u,null);
  const a=put115('grunt',p,c.x,c.y),b=put115('grunt',foe?G.players.find(x=>!allied(x,p)&&x.fac!=='bug'):p,c.x+.3,c.y);b.hold=!!hold;a.state='move';a.path=[{x:c.x+5,y:c.y}];a.wp=0;
  const ax=a.x,bx=b.x;separation();return[ax-a.x,b.x-bx]};
 const y=push(),h=push(true),f=push(false,true);
 ok('T101.G the parked friend takes the whole push',Math.abs(y[0])<1e-9&&Math.abs(y[1]-.25)<1e-6);
 ok('T101.G a man holding position does not',h[0]>.1&&Math.abs(h[0]-h[1])<1e-6);
 ok('T101.G nor does an enemy',f[0]>.1&&Math.abs(f[0]-f[1])<1e-6);
}
{ section('T101.H what can shoot back comes first');
 const run=(human,order)=>{const bot=match115(115009),p=human?G.human:bot,foe=G.players.find(x=>x!==p&&x.fac!=='bug'&&!allied(x,p)),c=field115();
  for(const u of G.units.slice())kill(u,null);
  const b=makeBuilding('supply',foe,(c.x|0)+2,(c.y|0)-1,true),u=put115('grunt',p,c.x,c.y);
  u.target=b;u.state='attack';u.cool=9;const g=put115(order||'grunt',foe,c.x-2.5,c.y);
  for(let i=0;i<16;i++){G.tick++;updateUnit(u,DT115)}return{u,b,g}};
 const a=run(false);ok('T101.H a bot\'s rifleman turns from the depot to the man in range',a.u.target===a.g);
 const b=run(false,'truck');ok('T101.H ...but not to an unarmed truck',b.u.target===b.b);
 const h=run(true);ok('T101.H a player\'s soldier keeps the target he has',h.u.target===h.b);
 ok('T101.H armed means it can shoot: fighters and towers, not trucks and depots',armedTgt({kind:'unit',t:U.grunt})&&!armedTgt({kind:'unit',t:U.truck})&&armedTgt({kind:'bld',t:B.guardtower})&&!armedTgt({kind:'bld',t:B.supply}));
 ok('T101.H a bunker is armed only with men in it',!armedTgt({kind:'bld',t:B.bunker,garrison:[]})&&armedTgt({kind:'bld',t:B.bunker,garrison:[{}]}));
}
