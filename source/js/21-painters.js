/* ===================== TROOPERS ===================== */
function trooperBody(c,key,col,bob){
 const sarge=key==='sarge',kneel=key==='mortar';
 const b=hx2rgb(col),deep=mixc(b,AMB,.55),helmetc=mixc(b,BLACK,.12);
 if(sarge)c.scale(1.18,1.18);
 if(key==='gunner')c.scale(1.16,1.16); // bulkier heavy-weapons trooper
 moldBase(c,col,8.6,4);
 c.translate(0,bob*.9);
 const dy=kneel?3.5:0;

 if(kneel){
  plLimb(c,col,-1.5,-4,-4.2,1.6,3.6);  // folded front leg
  plLimb(c,col,-4.2,1.6,-1,2,3.4);
  plLimb(c,col,1.6,-4,3.4,1.6,3.6);    // back leg
 } else {
  const lw=bob*2.4;
  plLimb(c,col,-1.5,-7,-2.7-lw,1.6,3.6);
  plLimb(c,col,1.5,-7,2.7+lw,1.6,3.6);
  // molded boots grounding the stance
  c.fillStyle=rgb(mixc(b,BLACK,.32).r,mixc(b,BLACK,.32).g,mixc(b,BLACK,.32).b);
  c.beginPath();c.ellipse(-2.7-lw,2.6,2.1,1.1,0,0,7);c.fill();
  c.beginPath();c.ellipse(2.7+lw,2.6,2.1,1.1,0,0,7);c.fill();
 }
 // ---- torso: a rounded molded slab ----
 (function(){const g=c.createLinearGradient(-4.2,-15+dy,3.6,-5+dy);
  g.addColorStop(0,rgb(mixc(b,WHITE,.42).r,mixc(b,WHITE,.42).g,mixc(b,WHITE,.42).b));
  g.addColorStop(.5,rgb(b.r,b.g,b.b));
  g.addColorStop(1,rgb(deep.r,deep.g,deep.b));
  c.fillStyle=g;rr(c,-4.2,-15.5+dy,8.4,10+ (kneel?-1:0),3.4);c.fill();})();
 // chest/back light & belt AO
 c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.18)';rr(c,-3.6,-14.8+dy,3.2,7.5,2.2);c.fill();c.restore();
 c.fillStyle=rgba(AMB.r,AMB.g,AMB.b,.45);c.fillRect(-4.2,-7.6+dy,8.4,1.5);
 // molded webbing: chest straps + buckle
 c.save();c.globalAlpha=.5;c.strokeStyle=rgb(mixc(b,BLACK,.35).r,mixc(b,BLACK,.35).g,mixc(b,BLACK,.35).b);c.lineWidth=1.1;
 c.beginPath();c.moveTo(-2.6,-15+dy);c.lineTo(-1.6,-7.9+dy);c.stroke();
 c.beginPath();c.moveTo(2.2,-15+dy);c.lineTo(1.4,-7.9+dy);c.stroke();c.restore();
 c.fillStyle=rgb(mixc(b,WHITE,.28).r,mixc(b,WHITE,.28).g,mixc(b,WHITE,.28).b);rr(c,-1,-8.1+dy,2,1.9,.6);c.fill();
 // little pack on the back
 c.fillStyle=rgb(deep.r,deep.g,deep.b);rr(c,-5.3,-13+dy,2.4,6,1.2);c.fill();
 c.save();c.globalAlpha=.5;c.strokeStyle=rgb(mixc(b,BLACK,.4).r,mixc(b,BLACK,.4).g,mixc(b,BLACK,.4).b);c.lineWidth=.7;
 c.beginPath();c.moveTo(-5.1,-10.2+dy);c.lineTo(-3.1,-10.2+dy);c.stroke();c.restore(); // pack flap seam
 /* v97: belt kit - two ammo pouches on the front of the belt and a canteen
    on the right hip, the little lumps a toy soldier is molded with */
 c.fillStyle=rgb(mixc(b,BLACK,.22).r,mixc(b,BLACK,.22).g,mixc(b,BLACK,.22).b);
 rr(c,-.6,-7.4+dy,1.9,2.3,.7);c.fill();rr(c,1.7,-7.4+dy,1.9,2.3,.7);c.fill();
 c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.14)';
 rr(c,-.4,-7.2+dy,.7,1.7,.35);c.fill();rr(c,1.9,-7.2+dy,.7,1.7,.35);c.fill();c.restore();
 plSphere(c,shade(col,.72),4.2,-6.3+dy,1.3,1.1,false); // plSphere parses HEX - shade() answers one
 plRim(c,col,0,-10+dy,4,5);
 gloss(c,-1.8,-13+dy,1.8,2.6);
 // ---- head ----
 plSphere(c,col,0,-17.4+dy,3.2,1,false);
 // helmet dome (classic army-man brim)
 (function(){const hg=c.createRadialGradient(LIGHT.x*2,-18.6+dy+LIGHT.y*2,.5,0,-17+dy,4.4);
  hg.addColorStop(0,rgb(mixc(helmetc,WHITE,.4).r,mixc(helmetc,WHITE,.4).g,mixc(helmetc,WHITE,.4).b));
  hg.addColorStop(.7,rgb(helmetc.r,helmetc.g,helmetc.b));
  hg.addColorStop(1,rgb(mixc(helmetc,BLACK,.3).r,mixc(helmetc,BLACK,.3).g,mixc(helmetc,BLACK,.3).b));
  c.fillStyle=hg;c.beginPath();c.arc(0,-18.2+dy,3.9,Math.PI*.98,Math.PI*2.02);c.fill();
  // brim
  c.fillStyle=rgb(mixc(helmetc,BLACK,.25).r,mixc(helmetc,BLACK,.25).g,mixc(helmetc,BLACK,.25).b);
  c.beginPath();c.ellipse(0,-16.9+dy,4.4,1.5,0,0,Math.PI);c.fill();
  /* v97: the face lives under the brim - a soft cast shadow across the
     upper face, and a chinstrap line down the cheek */
  c.save();c.globalAlpha=.3;c.fillStyle=rgb(mixc(b,BLACK,.5).r,mixc(b,BLACK,.5).g,mixc(b,BLACK,.5).b);
  c.beginPath();c.ellipse(0,-16.4+dy,3,1.1,0,0,Math.PI);c.fill();c.restore();
  c.save();c.globalAlpha=.5;c.strokeStyle=rgb(mixc(helmetc,BLACK,.35).r,mixc(helmetc,BLACK,.35).g,mixc(helmetc,BLACK,.35).b);c.lineWidth=.7;
  c.beginPath();c.moveTo(2.5,-16.6+dy);c.quadraticCurveTo(2.2,-15+dy,-.2,-14.6+dy);c.stroke();c.restore();
  plRim(c,col,0,-18.2+dy,3.6,3.4);
  gloss(c,-1.4,-20+dy,1.4,1.6);})();
 if(sarge){c.fillStyle='#ffd24d';for(let i=0;i<3;i++){c.beginPath();c.moveTo(-4,-11.5+i*1.7+dy);c.lineTo(-2,-12.3+i*1.7+dy);c.lineTo(-4,-13.1+i*1.7+dy);c.closePath();c.fill();}}
 // ---- static gear (baked with the body) ----
 if(key==='mortar'){

  c.fillStyle='#2c2c33';c.beginPath();c.ellipse(6.5,1.2,4.4,2,0,0,7);c.fill();
  plLimb(c,'#3a3a44',6.5,.5,10.5,-13,4.4);
  c.fillStyle='#1f1f25';c.beginPath();c.ellipse(10.7,-13.4,2.2,1.3,-.3,0,7);c.fill();
  glint(c,9.6,-9,.9);
  }
 else if(key==='grenadier'){

  // a hip satchel of grenades; small frag held ready in the off hand
  c.fillStyle=rgb(deep.r,deep.g,deep.b);rr(c,4.4,-9,3.2,4.6,1.2);c.fill();   // grenade satchel on the hip
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.12)';rr(c,4.7,-8.6,1,3.6,.5);c.fill();c.restore();
  // a couple of molded grenades clipped to the webbing
  c.fillStyle='#3c4a2e';c.beginPath();c.arc(5.2,-4.4,1.1,0,7);c.fill();c.beginPath();c.arc(6.6,-4.6,1.1,0,7);c.fill();
 }
 else if(key==='flamer'){

  c.fillStyle='#3a3a44';rr(c,-7.8,-16,3,8.5,1.5);c.fill();rr(c,-4.6,-16.8,3,9.3,1.5);c.fill();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.25)';rr(c,-7.4,-15.6,1,7.5,.5);c.fill();c.restore();
 }
 else if(key==='runner'){

  /* v85: the field radio, which IS the unit - a man who read as a plain rifleman
     would be the one thing on the board you could not tell apart from a Grunt at a
     glance, and both of his abilities are things you want to see coming. Baked with
     the body rather than drawn in the gear pass because none of it aims. */
  c.fillStyle='#3a3a44';rr(c,-7.6,-16.2,3.4,9,1.4);c.fill();               // set on the back, over the pack
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.2)';rr(c,-7.2,-15.8,1.1,7.6,.5);c.fill();c.restore();
  c.fillStyle='#22222a';rr(c,-6.9,-15.6,2,1.5,.4);c.fill();                // dial face
  c.strokeStyle='#8d8d99';c.lineWidth=1.1;                                  // whip aerial, bent back over the shoulder
  c.beginPath();c.moveTo(-6,-16.2);c.quadraticCurveTo(-7.6,-24,-4.2,-28.6);c.stroke();
  c.fillStyle='#c8c8d2';c.beginPath();c.arc(-4.2,-28.8,.8,0,7);c.fill();
  // handset clipped to the chest webbing, cord looping down to the set
  c.fillStyle='#1f1f25';rr(c,1.4,-13.4,1.8,3.2,.7);c.fill();
  c.strokeStyle='rgba(40,40,48,.8)';c.lineWidth=.9;
  c.beginPath();c.moveTo(1.6,-10.4);c.quadraticCurveTo(-1.6,-8.4,-4.4,-11);c.stroke();
 }
}
/* aim-following gear: weapons & arms drawn live on top of the baked body so
   continuous aim is preserved. Context must already carry the body's
   scale (sarge/gunner) and bob translate. */
function trooperGear(c,u,col,ang){
 const key=u.key,dy=key==='mortar'?3.5:0,sarge=key==='sarge';
 const b=hx2rgb(col),deep=mixc(b,AMB,.55);
 const gunMetal='#26262c';
 if(key==='gunner'){

  // a chunky belt-fed machine gun held across the body, with a stubby bipod
  c.save();c.translate(0,-10.5);c.rotate(ang);
  plLimb(c,gunMetal,-4,0,11,0,3.4);                       // long heavy barrel
  c.fillStyle='#1a1a1f';rr(c,-6.4,-2.4,4,4.8,1.4);c.fill(); // receiver block
  c.fillStyle='#3a3a44';rr(c,-1,-3.6,4.5,2.2,1);c.fill();   // ammo box
  c.strokeStyle='#5a5a64';c.lineWidth=1;c.beginPath();c.moveTo(3.2,-1.4);c.lineTo(7,1.6);c.stroke(); // ammo belt
  // bipod legs near the muzzle
  c.strokeStyle='#2a2a30';c.lineWidth=1.4;c.beginPath();c.moveTo(8,1);c.lineTo(10,5);c.moveTo(8,1);c.lineTo(6,5);c.stroke();
  c.fillStyle='#15151a';c.beginPath();c.ellipse(11,0,1.3,1.7,0,0,7);c.fill();
  glint(c,2,-1.2,.8);c.restore();armsToGun(c,col,ang);
  }
 else if(key==='mortar'){ /* mortar tube is baked with the body */ }
 else if(key==='bazooka'){

  c.save();c.translate(0,-15);c.rotate(ang);
  plLimb(c,'#3a3a44',-8,0,9,0,4);
  c.fillStyle='#b23a2a';c.beginPath();c.moveTo(9,-2);c.lineTo(12.6,0);c.lineTo(9,2);c.closePath();c.fill();
  c.fillStyle='#1f1f25';c.beginPath();c.ellipse(-8,0,1.6,2.1,0,0,7);c.fill();c.restore();
  armsToGun(c,col,ang);
  }
 else if(key==='grenadier'){
  // v118: no carbine (owner, 2026-12-27: "Get rid of the rifle. Grenade only is fine")
  // throwing hand raised with a live grenade
  c.save();c.translate(0,-12.5);c.rotate(ang*.4);plLimb(c,col,2,-2,5,-5,2.6);
  c.fillStyle='#3c4a2e';c.beginPath();c.arc(5,-5,1.5,0,7);c.fill();
  c.fillStyle='#1f1f25';rr(c,4.4,-6.6,1.2,1.4,.5);c.fill(); // grenade spoon/lever
  c.restore();
  plLimb(c,col,-3.2,-13,Math.cos(ang)*2.5,-10.5+Math.sin(ang)*1.2,2.8); // and the free arm, with nothing in it to hold
  }
 else if(key==='flamer'){
  c.save();c.translate(0,-10.5);c.rotate(ang);plLimb(c,'#34343c',0,0,8,0,2.8);
  const fr=1.6+Math.random()*.9;const fg=c.createRadialGradient(9.3,0,.3,9.3,0,fr*1.5);fg.addColorStop(0,'#fff3c4');fg.addColorStop(.5,'#ff9b2e');fg.addColorStop(1,'rgba(255,80,20,0)');c.fillStyle=fg;c.beginPath();c.arc(9.3,0,fr*1.5,0,7);c.fill();c.restore();
  armsToGun(c,col,ang);
  }
 else {

  const long=u.key==='sniper';
  c.save();c.translate(0,-10.5+dy);c.rotate(ang);
  if(long){plLimb(c,gunMetal,-3,0,13.5,0,2);c.fillStyle='#1f1f25';rr(c,1.5,-3.3,4.4,2.3,1);c.fill();glint(c,4,-2.4,.7);}
  /* v85: the Runner's sidearm - the shortest weapon in the file, at roughly a third
     the Grunt's barrel, so the difference reads at sprite scale without a legend. */
  else if(u.key==='runner'){plLimb(c,gunMetal,-1.4,0,2.8,0,2.2);c.fillStyle='#1f1f25';rr(c,-2.2,-.4,1.8,2.6,.7);c.fill();}
  else if(sarge){plLimb(c,gunMetal,-2,-.2,7,-.2,3);}
  else{plLimb(c,gunMetal,-3.5,0,8,0,2.8);c.fillStyle=rgb(hx2rgb(col).r*.6,hx2rgb(col).g*.6,hx2rgb(col).b*.6);rr(c,-5.6,-1.7,2.6,3.4,1.2);c.fill();}
  c.restore();armsToGun(c,col,ang);
  }
}
/* live fallback: body + gear in one pass (used only if a bake is missing) */
function drawTrooper(c,u,col,dk,lt,md,ang,bob){
 trooperBody(c,u.key,col,bob);
 trooperGear(c,u,col,ang);
}

/* ===================== UNITS ===================== */
/* a team-coloured ring on the ground marking a medic truck's healing radius.
   Drawn in the ground-FX pass so it sits beneath all sprites. World circle of
   radius R tiles projects to a screen ellipse of (R*HW × R*HH). */
function drawHealRadius(c,u){
 const R=u.t.healR||MEDIC_HEAL_RADIUS;
 const sx=isoX(u.x,u.y),sy=isoY(u.x,u.y);
 const rx=R*HW, ry=R*HH;
 const b=hx2rgb(FAC[u.p.fac].color);
 const pulse=.5+.5*Math.sin(G.tick*.18+u.id);
 c.save();
 // soft team-tinted fill fading toward the rim
 const g=c.createRadialGradient(sx,sy,rx*.25,sx,sy,rx);
 g.addColorStop(0,`rgba(${b.r},${b.g},${b.b},.10)`);
 g.addColorStop(.7,`rgba(${b.r},${b.g},${b.b},.06)`);
 g.addColorStop(1,`rgba(${b.r},${b.g},${b.b},0)`);
 c.fillStyle=g;c.beginPath();c.ellipse(sx,sy,rx,ry,0,0,7);c.fill();
 // gently pulsing dashed perimeter in the team colour
 c.globalAlpha=.45+.35*pulse;
 c.strokeStyle=`rgb(${b.r},${b.g},${b.b})`;c.lineWidth=1.6;
 c.setLineDash([5,5]);c.lineDashOffset=-G.tick*1.2;
 c.beginPath();c.ellipse(sx,sy,rx,ry,0,0,7);c.stroke();
 c.restore();
}
/* draw a flat wedge on the ground (world space) — used for the entrench firing cone.
   cx,cy world centre; dir world angle; rng tiles; half half-angle; col fill colour. */
function drawGroundCone(c,cx,cy,dir,rng,half,col,alpha){
 const b=hx2rgb(col);
 c.save();
 c.beginPath();c.moveTo(isoX(cx,cy),isoY(cx,cy));
 const STEPS=18;
 for(let i=0;i<=STEPS;i++){const a=dir-half+(2*half)*i/STEPS;const wx=cx+Math.cos(a)*rng,wy=cy+Math.sin(a)*rng;c.lineTo(isoX(wx,wy),isoY(wx,wy));}
 c.closePath();
 const cs=isoX(cx,cy),cy2=isoY(cx,cy);
 const g=c.createRadialGradient(cs,cy2,2,cs,cy2,rng*TW*.5);
 g.addColorStop(0,`rgba(${b.r},${b.g},${b.b},${alpha+0.12})`);
 g.addColorStop(1,`rgba(${b.r},${b.g},${b.b},0)`);
 c.fillStyle=g;c.fill();
 c.strokeStyle=`rgba(${b.r},${b.g},${b.b},.5)`;c.lineWidth=1.4;c.stroke();
 c.restore();
}
/* v26: per-unit render scale so class silhouettes read at a glance — infantry
   shrink, armor/aircraft grow. Purely visual: hitboxes, collision, ranges and
   click picking are untouched. Applied to body, shadow, selection ring, muzzle
   flash and HP bar offset together. */
const USCALE={grunt:.82,grenadier:.82,gunner:.85,para:.85,bazooka:.82,mortar:.82,flamer:.82,sniper:.82,sarge:.92,
 medic:1.08,truck:1.08,aatruck:1.08,jeep:1.05,bike:.95,tank:1.15,bulltank:1.22,arty:1.12,heli:1.15,chinook:1.28,apache:1.18,apc:1.15,choktaw:1.20,firebomb:1.16,balloon:1.10,cmdtruck:1.08};  // v88: the three roadmap-2 aircraft and the Command Truck were falling through to 1.0 - the Choktaw is the heaviest gunship in the game and read smaller than the Apache
function uScale(u){return USCALE[u.key]||1}
/* v79: is this unit inside a broadcasting Sarge's radius? The renderer's read of
   exactly the test dmgBonus makes, kept as one function so the glow can never
   show up on a unit that is not actually getting the damage. */
function rallied(u){
 if(!u.p||u.hp<=0)return false;
 for(const v of G.units){
  if(!v.t.rally||!v.onMe||v.hp<=0||v.garrisoned||v===u||!allied(v.p,u.p))continue;
  if((v.x-u.x)**2+(v.y-u.y)**2<=SARGE_AURA_R*SARGE_AURA_R)return true;
 }
 return false;
}
/* rotor (motion-blurred disc + blades). v46: the Chinook is a tandem, so it draws
   two smaller counter-rotating discs fore and aft instead of one head rotor. The
   single-rotor arm is byte-for-byte the v45 geometry (disc 18, blades 17).
   v105: lifted out of drawUnit unchanged so the menu parade can fly the same
   blades. It paints at the CALLER's transform - drawUnit scales the tandem hull
   by 1.25 before calling, and the parade does the same - so the geometry stays
   in one place and cannot drift between the two. */
function heliRotor(c,key,rot){
 const twin=key==='chinook';
 for(const [hx,hr,dir] of (twin?[[13,11.5,1],[-15,11.5,-1]]:[[0,18,1]])){
  c.save();c.globalAlpha=.13;c.fillStyle='#bfc4cc';c.beginPath();c.ellipse(hx,0,hr,hr,0,0,7);c.fill();c.restore();
  c.strokeStyle='rgba(30,30,36,.85)';c.lineWidth=2.2;c.save();c.translate(hx,0);c.rotate(rot*dir);
  c.beginPath();c.moveTo(-hr+1,0);c.lineTo(hr-1,0);c.stroke();c.rotate(Math.PI/2);c.beginPath();c.moveTo(-hr+1,0);c.lineTo(hr-1,0);c.stroke();c.restore();
  // hub
  plSphere(c,'#3a3a42',hx,0,2.2,1,false);
 }
}
function drawUnit(c,u){
 const q3=V3P?v3Pos(u):u,sx=isoX(q3.x,q3.y),sy=isoY(q3.x,q3.y); // v116: on the 3D look the rings and bars ride the model's smoothed position
 const col=FAC[u.p.fac].color,b=hx2rgb(col),dk=shade(col,.62),lt=shade(col,1.32),md=shade(col,.85);
 const deep=mixc(b,AMB,.55),litc=mixc(b,WHITE,.4);
 const ang=screenAng(u.face),fly=u.t.fly,gz=fly?34:0,K=uScale(u);
 const moving=u.path&&u.wp<u.path.length,bob=moving?Math.sin(G.tick*.6+u.id*2):0;
 under:{ // v116: what lies on the ground UNDER the unit. V3P picks the half: see 25d-view3d.js
 // heal glow: a soft pulsing aura on anything topped up by a medic this frame
 if(V3P!==2&&u.healedAt!=null&&G.tick-u.healedAt<=2){
  const hp=.6+.4*Math.sin(G.tick*.5+u.id);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.45*hp;
  const gy=sy-gz-(fly?0:6);
  const g=c.createRadialGradient(sx,gy,1,sx,gy,fly?20:16);
  g.addColorStop(0,'rgba(150,255,170,.55)');g.addColorStop(.5,'rgba(90,230,130,.28)');g.addColorStop(1,'rgba(90,230,130,0)');
  c.fillStyle=g;c.beginPath();c.ellipse(sx,gy,fly?20:16,fly?12:11,0,0,7);c.fill();
  c.restore();c.globalAlpha=1;
 }
 /* v88 PAINT MARK: a spinning bracket over anything currently carrying the
    Choktaw's mark. Read straight off the unit's own paintT rather than off the
    box, because the box and the mark can outlive each other - a painted unit
    that walks out of the square is still lit, and that is the whole point of a
    mark as against an aura. Purely cosmetic: no srand, and the mark is drawn for
    whoever can see the unit at all, since the enemy knowing it is lit is the
    warning that makes the ability readable. */
 if(V3P!==1&&u.paintT>0){ // v116: over the model, or a tank would hide its own mark
  const py=sy-gz-(fly?4:14),pr=(fly?15:11)*K*(V3P?1.35:1),rot=G.tick*.07,pf=.55+.35*Math.sin(G.tick*.35+u.id);
  c.save();c.globalAlpha=pf;c.strokeStyle='#ff5b45';c.lineWidth=2;c.lineCap='round';
  for(let q=0;q<4;q++){
   const a0=rot+q*1.5708;
   c.beginPath();
   c.moveTo(sx+Math.cos(a0)*pr,py+Math.sin(a0)*pr*.6);
   c.lineTo(sx+Math.cos(a0+.42)*pr,py+Math.sin(a0+.42)*pr*.6);
   c.stroke();
  }
  c.restore();c.globalAlpha=1;
 }
 if(V3P===2)break under;
 /* v79 "ON ME!" GLOW: a soft green pulse under any infantryman currently inside
    a broadcasting Sarge's radius. Read live rather than stamped on the unit
    (which is what healedAt does) because the buff is a position test that can
    stop being true between frames with nothing written anywhere. Sarge himself
    is excluded: he is paying for this, not receiving it. */
 if(u.t.a==='inf'&&!u.t.rally&&!u.garrisoned&&rallied(u)){
  const rp=.55+.45*Math.sin(G.tick*.32+u.id);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.32*rp;
  const gy2=sy-gz-4;
  const g2=c.createRadialGradient(sx,gy2,1,sx,gy2,15);
  g2.addColorStop(0,'rgba(140,255,140,.5)');g2.addColorStop(.55,'rgba(76,220,90,.24)');g2.addColorStop(1,'rgba(76,220,90,0)');
  c.fillStyle=g2;c.beginPath();c.ellipse(sx,gy2,15,9,0,0,7);c.fill();
  c.restore();c.globalAlpha=1;
 }
 // entrench cone: a translucent ground wedge showing the gunner's locked firing arc
 if(u.t&&u.t.entrench&&u.entrenched){drawGroundCone(c,u.x,u.y,u.coneDir,rgOf(u),CONE_HALF,FAC[u.p.fac].color,.16);}
 if(u.sel){c.save();c.strokeStyle='#ffec6e';c.lineWidth=2.2;c.setLineDash([4,3]);c.lineDashOffset=-G.tick*1.5;c.beginPath();c.ellipse(sx,sy,(V3P?14.5:13)*K,(V3P?7.25:6.5)*K,0,0,7);c.stroke();c.restore();}
 }
 if(V3P===1)return;
 const a=u.t.a;
 if(V3P)v3UnitLive(c,u,sx,sy);
 if(!V3P){ // v116: the 3D view has already drawn the body
 c.save();c.translate(sx,sy-gz);if(K!==1)c.scale(K,K);
 if(a==='inf'){
  const set=SPR.done&&SPR.inf[u.key]&&SPR.inf[u.key][u.p.fac];
  if(set){
   const fr=set[Math.max(0,Math.min(4,Math.round((bob+1)*2)))];
   c.drawImage(fr.cv,-fr.ax,-fr.ay,fr.w,fr.h);
   if(NCTX&&fr.nrm){NCTX.setTransform(c.getTransform());NCTX.drawImage(fr.nrm,-fr.ax,-fr.ay,fr.w,fr.h);} // v96: infantry never rotate, so the map blits as-is
   const gs=u.key==='sarge'?1.18:(u.key==='gunner'?1.16:1);
   c.save();if(gs!==1)c.scale(gs,gs);c.translate(0,bob*.9);trooperGear(c,u,col,ang);c.restore();
  } else drawTrooper(c,u,col,dk,lt,md,ang,bob);
 }
 else if(a==='truck'&&u.t.heal){
  c.rotate(ang);
  if(!blitVeh(c,'medic',u.p.fac))vehBody(c,'medic',col);
  // roof beacon (gentle pulse)
  const pulse=.55+.45*Math.sin(G.tick*.25+u.id);
  c.save();c.globalCompositeOperation='lighter';c.fillStyle=`rgba(255,90,80,${.4*pulse})`;c.beginPath();c.arc(-5,-9.6,3.2*pulse+1,0,7);c.fill();c.restore();
  c.fillStyle='#d8352a';c.beginPath();c.arc(-5,-9.6,1.3,0,7);c.fill();
 }
 else if(a==='truck'){
  c.rotate(ang);
  if(!blitVeh(c,'truck',u.p.fac))vehBody(c,'truck',col);
    if(u.cargo>0){const cc=u.cargoT==='plastic'?'#ff9b3a':'#5cc8ff';plSphere(c,cc,-5,-.6,5.4,.8,false);
   if(u.cargo>=cargoCap(u.cargoT)){plSphere(c,cc,1,-1.4,3.6,.8,false);}} // v61: the second sphere means FULL, so it tracks the per-resource cap
 }
 else if(a==='jeep'||a==='bike'){
  c.rotate(ang);
  const vk=a==='bike'?'bike':'jeep';
  if(!blitVeh(c,vk,u.p.fac))vehBody(c,vk,col);
 }
 else if(a==='tank'||a==='arty'){
  c.rotate(ang);
  if(!blitVeh(c,u.key,u.p.fac))vehBody(c,u.key,col);
  /* The Rocket Artillery's launcher is baked into its hull, and vehTurret answers
     "does this wear a live turret" off TURR_PORTRAIT - but the SLEW below is state
     only a tank keeps, so the arty guard stays. */
  if(a!=='arty'){
   // turret faces its target (or its body) in screen space
   const goal=u.target?u.tface:u.face; // v41: turret eases toward the aim, re-centering on the hull when idle
   if(u.tvis==null)u.tvis=goal;
   else{let dd=Math.atan2(Math.sin(goal-u.tvis),Math.cos(goal-u.tvis));const st=(TURR_SLEW[u.key]||TURR_SLEW.tank)*RDT;u.tvis+=Math.abs(dd)<=st?dd:Math.sign(dd)*st;u.tvis=Math.atan2(Math.sin(u.tvis),Math.cos(u.tvis));}
   vehTurret(c,u.key,col,screenAng(u.tvis)-ang); // v49 geometry; v105.1 shared with the portrait AND the menu parade
  }
 }
 else if(a==='aa'){ // v51: hull blits with its travel facing, rack swivels on its own
  c.rotate(ang);
  if(!blitVeh(c,u.key,u.p.fac))vehBody(c,u.key,col);
  const goal=u.target?u.tface:u.face; // re-centres on the hull when idle, exactly like the tank
  if(u.tvis==null)u.tvis=goal;
  else{let dd=Math.atan2(Math.sin(goal-u.tvis),Math.cos(goal-u.tvis));const st=(TURR_SLEW[u.key]||TURR_SLEW.tank)*RDT;u.tvis+=Math.abs(dd)<=st?dd:Math.sign(dd)*st;u.tvis=Math.atan2(Math.sin(u.tvis),Math.cos(u.tvis));}
  vehTurret(c,u.key,col,screenAng(u.tvis)-ang); // v105.1: the AA_PIVOT translate lives in vehTurret now
 }
 else if(a==='balloon'){
  /* v86: deliberately NOT rotated. Everything else in this function turns with its
     heading; a gas envelope does not, and turning one is the difference between a
     balloon and a badly drawn aircraft. */
  if(!blitVeh(c,'balloon',u.p.fac))vehBody(c,'balloon',col);
 }
 else if(a==='heli'){
  const twin=u.key==='chinook',s=twin?1.25:1;c.rotate(ang);
  if(!blitVeh(c,u.key,u.p.fac))vehBody(c,u.key,col);
  c.scale(s,s);
  heliRotor(c,u.key,u.rot);
 }
 else{ // v30.1: generic hull fallback - the APC's a:'apc' matched no branch above, so only
  // its shadow drew (the shadow pass keys SPR.veh by unit key); any future archetype now
  // renders through the same blit/live-paint path instead of silently vanishing
  c.rotate(ang);
  if(!blitVeh(c,u.key,u.p.fac))vehBody(c,u.key,col);
 }
 c.restore();
 }
 // muzzle flash on the unit
 if(u.flash>0&&u.t.w&&u.t.w!=='f'&&u.t.w!=='g'){ // v118: a thrown grenade has no muzzle
  const f=clamp(u.flash/.1,0,1);
  const w3=V3P?V3_U[u.key]:null; // v116: the model's own muzzle, where there is a model
  const gz2=w3&&!fly?(w3.gun||.5)*V3_HPX:fly?34:(a==='inf'?11:9)*K;
  const reach=w3&&!fly?(a==='inf'?14:(w3.len||.5)*36):(a==='inf'||a==='aa'?9:(u.t.big?22:17))*K; // v51: the rack's tubes end far short of a tank barrel
  const sang=screenAng(turreted(u.t)&&u.tvis!=null?u.tvis:(u.flashAng!=null?u.flashAng:u.face)); // v41/v51: a turreted hull's flash tracks the visible turret
  const fx=sx+Math.cos(sang)*reach, fy=sy-gz2+Math.sin(sang)*reach;
  const r=(a==='inf'?4.5:(u.t.big?9:6.5))*K*(.55+f*.7);
  c.save();c.translate(fx,fy);c.rotate(sang);c.globalAlpha=f;c.globalCompositeOperation='lighter';
  const g=c.createRadialGradient(0,0,.5,0,0,r);g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#ffe27a');g.addColorStop(1,'rgba(255,150,40,0)');
  c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();
  c.fillStyle='#ffe27a';c.beginPath();c.moveTo(0,0);c.lineTo(r*1.8,-r*.3);c.lineTo(r*2.2,0);c.lineTo(r*1.8,r*.3);c.closePath();c.fill();
  c.restore();c.globalAlpha=1;
 }
 if(u.mining){
  c.save();c.translate(sx,sy-gz-22);
  const wob=Math.sin(G.tick*.5+u.id)*2;
  c.fillStyle='#ffd23f';c.font='bold 13px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('⛏',0,wob);
  c.globalAlpha=.65;c.fillStyle='#ff8c42';c.beginPath();c.arc(6,wob-4,1.7,0,7);c.fill();c.beginPath();c.arc(-5,wob-6,1.3,0,7);c.fill();
  c.textAlign='left';c.textBaseline='alphabetic';c.restore();
 }
 if(u.flag&&!V3P){const fc=FAC[u.flag.owner.fac].color;c.strokeStyle='#5a4632';c.lineWidth=2;c.beginPath();c.moveTo(sx+6,sy-gz-12);c.lineTo(sx+6,sy-gz-32);c.stroke();c.fillStyle=fc;c.beginPath();c.moveTo(sx+6,sy-gz-32);c.lineTo(sx+20,sy-gz-27);c.lineTo(sx+6,sy-gz-22);c.closePath();c.fill();}
 const obY=V3P?sy-gz-V3_U[u.key].top*V3_HPX-7:sy-gz-(u.t.a==='inf'?28:24)*K;
 if(u.sel||u.hp<u.mhp)drawHP(c,sx,obY,u.hp/u.mhp);
 if(u.vr)drawChevrons(c,sx,obY-3,u.vr);          // v29: veterancy chevrons
 if(u.hold&&allied(u.p,G.human))drawHoldBadge(c,sx+17,obY+2); // v29: hold-position badge
}

/* ===================== BUILDINGS ===================== */
/* A cohesive molded-toy construction kit. Buildings are built from a small set
   of solid iso primitives that share one footprint and one light direction, so
   every part physically sits on the part beneath it instead of floating.
   --------------------------------------------------------------------------
   ISO PRISM: a true 3D block. Given a footprint half-width hw / half-depth hd
   (in screen px along the iso axes) centered at (cx, baseY), it draws the south-
   west and south-east vertical faces plus the lit top face, raised by height H. */
function prism(c,col,cx,baseY,hw,hd,H,opt){
 opt=opt||{};
 const b=hx2rgb(col);
 const top=mixc(b,WHITE,.40), topD=mixc(b,WHITE,.16);
 const fSW=mixc(b,AMB,.30), fSWd=mixc(b,AMB,.52);   // left/SW face: catches some light
 const fSE=mixc(b,AMB,.50), fSEd=mixc(b,AMB,.70);   // right/SE face: deeper shade
 // iso corner offsets (screen space). The four top corners:
 const N={x:cx,        y:baseY-hd-H};   // north (back)
 const E={x:cx+hw,     y:baseY-H};      // east  (right)
 const S={x:cx,        y:baseY+hd-H};   // south (front)
 const Wp={x:cx-hw,    y:baseY-H};      // west  (left)
 // bottom corners (ground) for the two front faces
 const Sg={x:cx,    y:baseY+hd};
 const Eg={x:cx+hw, y:baseY};
 const Wg={x:cx-hw, y:baseY};
 // SE face (front-right): S -> E -> Eg -> Sg
 (function(){const g=c.createLinearGradient(S.x,S.y,Eg.x,Eg.y);g.addColorStop(0,rgb(fSE.r,fSE.g,fSE.b));g.addColorStop(1,rgb(fSEd.r,fSEd.g,fSEd.b));c.fillStyle=g;
  c.beginPath();c.moveTo(S.x,S.y);c.lineTo(E.x,E.y);c.lineTo(Eg.x,Eg.y);c.lineTo(Sg.x,Sg.y);c.closePath();c.fill();})();
 // SW face (front-left): S -> Wp -> Wg -> Sg
 (function(){const g=c.createLinearGradient(Wp.x,Wp.y,Sg.x,Sg.y);g.addColorStop(0,rgb(fSW.r,fSW.g,fSW.b));g.addColorStop(1,rgb(fSWd.r,fSWd.g,fSWd.b));c.fillStyle=g;
  c.beginPath();c.moveTo(S.x,S.y);c.lineTo(Wp.x,Wp.y);c.lineTo(Wg.x,Wg.y);c.lineTo(Sg.x,Sg.y);c.closePath();c.fill();})();
 // crisp molded seam down the front vertical corner
 c.save();c.globalAlpha=.4;c.strokeStyle=rgb(fSEd.r,fSEd.g,fSEd.b);c.lineWidth=1;c.beginPath();c.moveTo(S.x,S.y);c.lineTo(Sg.x,Sg.y);c.stroke();c.restore();
 // top face (diamond) with a soft key-light gradient
 (function(){const g=c.createLinearGradient(Wp.x,N.y,E.x,S.y);g.addColorStop(0,rgb(top.r,top.g,top.b));g.addColorStop(1,rgb(topD.r,topD.g,topD.b));c.fillStyle=g;
  c.beginPath();c.moveTo(N.x,N.y);c.lineTo(E.x,E.y);c.lineTo(S.x,S.y);c.lineTo(Wp.x,Wp.y);c.closePath();c.fill();})();
 // lit NW top edge highlight
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=1.4;c.beginPath();c.moveTo(Wp.x,Wp.y);c.lineTo(N.x,N.y);c.stroke();c.restore();
 // glossy band across the top
 if(!opt.matte){c.save();c.beginPath();c.moveTo(N.x,N.y);c.lineTo(E.x,E.y);c.lineTo(S.x,S.y);c.lineTo(Wp.x,Wp.y);c.closePath();c.clip();gloss(c,cx-hw*.2,N.y+hd*.5,hw*.34,hd*.3);c.restore();}
 /* v97 opt.det: molded panel structure for a MAIN hull - seam grids sized to
    the wall, a plinth at the foot, and a trim inset on the top face. Small
    prisms (crates, kiosks, vents) stay plain; every big flat face this option
    touches was one bare gradient before. */
 if(opt.det){
  const seQ=[Sg,Eg,E,S],swQ=[Sg,Wg,Wp,S];
  const nse=Math.max(2,Math.round(hw/11)),us=[];for(let i=1;i<nse;i++)us.push(i/nse);
  const vs=H>15?[.52]:[];
  wallPanels(c,seQ,fSE,us,vs,hw+H);
  wallPanels(c,swQ,fSW,us,vs,hw+H+7);
  wallPlinth(c,seQ,fSE);wallPlinth(c,swQ,fSW);
  if(H>15)wallBolts(c,seQ,.56,Math.max(3,nse),fSE);
  // top trim: an inset diamond outline
  c.save();c.globalAlpha=.18;c.strokeStyle=rgb(topD.r,topD.g,topD.b);c.lineWidth=1;
  const cyT=baseY-H, ins=.84;
  c.beginPath();
  c.moveTo(cx+(N.x-cx)*ins,cyT+(N.y-cyT)*ins);
  c.lineTo(cx+(E.x-cx)*ins,cyT+(E.y-cyT)*ins);
  c.lineTo(cx+(S.x-cx)*ins,cyT+(S.y-cyT)*ins);
  c.lineTo(cx+(Wp.x-cx)*ins,cyT+(Wp.y-cyT)*ins);
  c.closePath();c.stroke();c.restore();c.globalAlpha=1;
 }
 return {N,E,S,W:Wp,cx,topY:baseY-H,baseY,hw,hd,H};
}
/* a four-slope hip/pyramid roof sitting on a prism's top diamond (hw,hd at topY),
   rising to a ridge apex of height rh. col is the roof body. */
function hipRoof(c,col,cx,topY,hw,hd,rh){
 const b=hx2rgb(col);
 const apex={x:cx,y:topY-rh};
 const N={x:cx,y:topY-hd}, E={x:cx+hw,y:topY}, S={x:cx,y:topY+hd}, Wp={x:cx-hw,y:topY};
 const faces=[
  {p:[Wp,N,apex], col:mixc(b,WHITE,.38)},  // NW slope: lit
  {p:[N,E,apex],  col:mixc(b,WHITE,.12)},  // NE slope
  {p:[E,S,apex],  col:mixc(b,AMB,.42)},    // SE slope: shaded
  {p:[S,Wp,apex], col:mixc(b,AMB,.22)}     // SW slope
 ];
 for(const f of faces){c.fillStyle=rgb(f.col.r,f.col.g,f.col.b);c.beginPath();c.moveTo(f.p[0].x,f.p[0].y);c.lineTo(f.p[1].x,f.p[1].y);c.lineTo(f.p[2].x,f.p[2].y);c.closePath();c.fill();}
 /* v97: contour lines up the two front slopes so they read as shingled */
 c.save();c.lineWidth=1;
 for(const f of [faces[2],faces[3]]){
  const dk3=mixc(f.col,BLACK,.3);
  for(const t of [.3,.6]){
   c.globalAlpha=.2;c.strokeStyle=rgb(dk3.r,dk3.g,dk3.b);
   const a={x:f.p[0].x+(apex.x-f.p[0].x)*t,y:f.p[0].y+(apex.y-f.p[0].y)*t};
   const b2={x:f.p[1].x+(apex.x-f.p[1].x)*t,y:f.p[1].y+(apex.y-f.p[1].y)*t};
   c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b2.x,b2.y);c.stroke();
  }
 }
 c.restore();c.globalAlpha=1;
 // hip ridges
 c.save();c.globalAlpha=.5;c.strokeStyle=rgb(mixc(b,BLACK,.25).r,mixc(b,BLACK,.25).g,mixc(b,BLACK,.25).b);c.lineWidth=1;
 for(const cor of [N,E,S,Wp]){c.beginPath();c.moveTo(cor.x,cor.y);c.lineTo(apex.x,apex.y);c.stroke();}c.restore();
 // lit ridge on the NW
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=1.2;c.beginPath();c.moveTo(Wp.x,Wp.y);c.lineTo(apex.x,apex.y);c.stroke();c.restore();
 return apex;
}
/* a gable (two-slope) roof over a prism top face. The ridge runs along the
   world-X iso axis (screen slope +1/2) with proper triangular end walls, so
   the roof reads as one molded piece from every side. hw/hd are the roof half
   extents at topY (slightly larger than the walls gives eaves); rh is the
   ridge rise above the eave line. */
function gableRoof(c,col,cx,topY,hw,hd,rh){
 const b=hx2rgb(col);
 const N={x:cx,y:topY-hd}, E={x:cx+hw,y:topY}, S={x:cx,y:topY+hd}, Wp={x:cx-hw,y:topY};
 const ridgeA={x:cx-hw*.5,y:topY-hd*.5-rh};   // ridge end over the NW half
 const ridgeB={x:cx+hw*.5,y:topY+hd*.5-rh};   // ridge end over the SE half
 function face(pts,colr){c.fillStyle=rgb(colr.r,colr.g,colr.b);c.beginPath();c.moveTo(pts[0].x,pts[0].y);for(let i=1;i<pts.length;i++)c.lineTo(pts[i].x,pts[i].y);c.closePath();c.fill();}
 face([N,Wp,ridgeA],mixc(b,AMB,.36));           // NW gable end (mostly hidden)
 face([N,E,ridgeB,ridgeA],mixc(b,WHITE,.34));   // NE slope: lit
 face([Wp,S,ridgeB,ridgeA],mixc(b,AMB,.24));    // SW slope: soft shade
 face([E,S,ridgeB],mixc(b,AMB,.5));             // SE gable end wall
 /* v97: panel lines on both visible slopes - the roof was two bare ramps */
 roofPanels(c,[N,E,ridgeB,ridgeA],mixc(b,WHITE,.34),hw);
 roofPanels(c,[Wp,S,ridgeB,ridgeA],mixc(b,AMB,.24),hw+3);
 // molded eave edge on the visible end + lit ridge line
 c.save();c.globalAlpha=.45;c.strokeStyle=rgb(mixc(b,BLACK,.3).r,mixc(b,BLACK,.3).g,mixc(b,BLACK,.3).b);c.lineWidth=1;
 c.beginPath();c.moveTo(E.x,E.y);c.lineTo(ridgeB.x,ridgeB.y);c.lineTo(S.x,S.y);c.stroke();c.restore();
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(ridgeA.x,ridgeA.y);c.lineTo(ridgeB.x,ridgeB.y);c.stroke();c.restore();
 return {ridgeA,ridgeB,N,E,S,W:Wp};
}
/* ---- face-fitted detailing ----
   Doors, windows, slats and stripes used to be painted in flat screen space,
   which let them hang past the hull (the garage door bug). These helpers map
   details onto the actual wall planes so nothing can overhang again.
   wallCorners: [bottomFront, bottomSide, topSide, topFront] quad of a prism
   wall; side +1 is the SE (right) face, -1 the SW (left) face.
   qp: bilinear point inside an arbitrary quad (u across, v up).
   quadPatch: path the sub-rectangle (u0,v0)-(u1,v1) of a quad. */
function wallCorners(P,side){
 const A={x:P.cx,y:P.baseY+P.hd},B={x:P.cx+side*P.hw,y:P.baseY};
 return [A,B,{x:B.x,y:B.y-P.H},{x:A.x,y:A.y-P.H}];
}
function qp(Q,u,v){
 const x0=Q[0].x+(Q[1].x-Q[0].x)*u, y0=Q[0].y+(Q[1].y-Q[0].y)*u;
 const x1=Q[3].x+(Q[2].x-Q[3].x)*u, y1=Q[3].y+(Q[2].y-Q[3].y)*u;
 return {x:x0+(x1-x0)*v, y:y0+(y1-y0)*v};
}
function quadPatch(c,Q,u0,v0,u1,v1){
 const p0=qp(Q,u0,v0),p1=qp(Q,u1,v0),p2=qp(Q,u1,v1),p3=qp(Q,u0,v1);
 c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.lineTo(p2.x,p2.y);c.lineTo(p3.x,p3.y);c.closePath();
}
/* ---- molded-detail kit ----
   v97: the owner zoomed in and found "large flat surfaces, mostly square shapes":
   the prism walls and roofs were single gradients. These helpers put molded
   STRUCTURE on them - panel seam grids, bolt heads, plinth bands, roof panel
   lines - all mapped through the same quad math the doors and windows use, so
   nothing can hang past a wall plane. Deterministic on purpose (a tiny sine
   hash, no RNG): the offline texture pass re-renders these painters, and a
   detail that moved between bakes would shear against its own normal map. */
function dth(n){const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)}
/* recessed panel-seam grid on a wall quad: verticals at us[], horizontals at
   vs[], each seam a dark groove with a lit lip below-right (molded, not drawn).
   Panels between the seams get a whisper of alternating tone so the wall
   stops being one flat ramp. */
function wallPanels(c,Q,base,us,vs,seed){
 const dk2=mixc(base,BLACK,.4),lt2=mixc(base,WHITE,.5);
 c.save();
 // per-panel tonal variation
 const uu=[0].concat(us,[1]),vv=[0].concat(vs,[1]);
 for(let i=0;i<uu.length-1;i++)for(let j=0;j<vv.length-1;j++){
  const t=dth((seed||0)+i*7.3+j*13.7)-.5;
  c.globalAlpha=Math.abs(t)*.12;
  c.fillStyle=t>0?rgb(lt2.r,lt2.g,lt2.b):rgb(dk2.r,dk2.g,dk2.b);
  quadPatch(c,Q,uu[i],vv[j],uu[i+1],vv[j+1]);c.fill();
 }
 // seams: groove + lip
 c.lineWidth=1;
 for(const u of us){
  c.globalAlpha=.26;c.strokeStyle=rgb(dk2.r,dk2.g,dk2.b);
  const p0=qp(Q,u,.03),p1=qp(Q,u,.97);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
  c.globalAlpha=.12;c.strokeStyle=rgb(lt2.r,lt2.g,lt2.b);
  const q0=qp(Q,u+.012,.03),q1=qp(Q,u+.012,.97);c.beginPath();c.moveTo(q0.x,q0.y);c.lineTo(q1.x,q1.y);c.stroke();
 }
 for(const v of vs){
  c.globalAlpha=.2;c.strokeStyle=rgb(dk2.r,dk2.g,dk2.b);
  const p0=qp(Q,.03,v),p1=qp(Q,.97,v);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
  c.globalAlpha=.1;c.strokeStyle=rgb(lt2.r,lt2.g,lt2.b);
  const q0=qp(Q,.03,v-.018),q1=qp(Q,.97,v-.018);c.beginPath();c.moveTo(q0.x,q0.y);c.lineTo(q1.x,q1.y);c.stroke();
 }
 c.restore();c.globalAlpha=1;
}
/* a line of molded bolt heads across a wall quad at height v */
function wallBolts(c,Q,v,n,base){
 const dk2=mixc(base,BLACK,.45);
 c.save();
 for(let i=0;i<n;i++){
  const p=qp(Q,.08+.84*i/(n-1),v);
  c.globalAlpha=.5;c.fillStyle=rgb(dk2.r,dk2.g,dk2.b);c.beginPath();c.arc(p.x,p.y,.8,0,7);c.fill();
  c.globalAlpha=.35;c.fillStyle='rgba(255,255,255,1)';c.beginPath();c.arc(p.x-.3,p.y-.3,.3,0,7);c.fill();
 }
 c.restore();c.globalAlpha=1;
}
/* darker plinth band along the foot of a wall quad, with a lit top lip */
function wallPlinth(c,Q,base,v){
 v=v||.14;
 const dk2=mixc(base,AMB,.35);
 c.save();c.globalAlpha=.4;c.fillStyle=rgb(dk2.r,dk2.g,dk2.b);
 quadPatch(c,Q,0,0,1,v);c.fill();
 c.globalAlpha=.16;c.strokeStyle='rgba(255,255,255,1)';c.lineWidth=1;
 const p0=qp(Q,.02,v),p1=qp(Q,.98,v);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
 c.restore();c.globalAlpha=1;
}
/* panel lines on a roof slope quad [eaveA,eaveB,ridgeB,ridgeA]: contours
   parallel to the ridge plus faint corrugation runs up the slope */
function roofPanels(c,Q,base,seed){
 const dk2=mixc(base,BLACK,.35),lt2=mixc(base,WHITE,.5);
 c.save();c.lineWidth=1;
 for(const v of [.34,.66]){
  c.globalAlpha=.22;c.strokeStyle=rgb(dk2.r,dk2.g,dk2.b);
  const p0=qp(Q,.03,v),p1=qp(Q,.97,v);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
  c.globalAlpha=.1;c.strokeStyle=rgb(lt2.r,lt2.g,lt2.b);
  const q0=qp(Q,.03,v+.05),q1=qp(Q,.97,v+.05);c.beginPath();c.moveTo(q0.x,q0.y);c.lineTo(q1.x,q1.y);c.stroke();
 }
 for(let i=1;i<7;i++){
  const u=i/7+((dth((seed||0)+i)-.5)*.02);
  c.globalAlpha=.1;c.strokeStyle=rgb(dk2.r,dk2.g,dk2.b);
  const p0=qp(Q,u,.04),p1=qp(Q,u,.96);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
 }
 // eave shadow along the bottom edge
 c.globalAlpha=.3;c.strokeStyle=rgb(dk2.r,dk2.g,dk2.b);c.lineWidth=1.3;
 const e0=qp(Q,.01,.02),e1=qp(Q,.99,.02);c.beginPath();c.moveTo(e0.x,e0.y);c.lineTo(e1.x,e1.y);c.stroke();
 c.restore();c.globalAlpha=1;
}
/* small rooftop equipment: a vent/AC box with a louvered face and a fan ring */
function roofVent(c,x,y,w,d,h,col){
 const q=prism(c,col,x,y,w,d,h,{matte:true});
 const f=wallCorners(q,1);
 c.save();c.globalAlpha=.55;c.strokeStyle='#20242a';c.lineWidth=1;
 for(const v of [.3,.5,.7]){const p0=qp(f,.15,v),p1=qp(f,.85,v);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();}
 c.globalAlpha=.5;c.beginPath();c.ellipse(q.cx,q.topY+d*.1,w*.42,d*.42,0,0,7);c.stroke();
 c.restore();c.globalAlpha=1;
 return q;
}
/* a run of rooftop pipe with mounting brackets and an elbow drop */
function roofPipe(c,x0,y0,x1,y1,w){
 w=w||1.8;
 c.save();c.strokeStyle='#5a5f66';c.lineWidth=w;c.lineCap='round';
 c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();
 c.strokeStyle='rgba(255,255,255,.25)';c.lineWidth=w*.4;
 c.beginPath();c.moveTo(x0,y0-w*.22);c.lineTo(x1,y1-w*.22);c.stroke();
 c.strokeStyle='#33373d';c.lineWidth=1;
 const n=Math.max(2,Math.round(Math.hypot(x1-x0,y1-y0)/9));
 for(let i=1;i<n;i++){const t=i/n,px=x0+(x1-x0)*t,py=y0+(y1-y0)*t;c.beginPath();c.moveTo(px,py-w*.7);c.lineTo(px,py+w*.7);c.stroke();}
 c.restore();c.lineCap='butt';
}
/* a squat steel drum (fuel/water) with ribs; grounded at (x,y) */
function drumAt(c,x,y,r,col){
 const b2=hx2rgb(col||'#4e545c'),lt2=mixc(b2,WHITE,.3),dk2=mixc(b2,BLACK,.3);
 const h=r*1.9;
 c.fillStyle=rgb(dk2.r,dk2.g,dk2.b);c.beginPath();c.ellipse(x,y,r,r*.5,0,0,7);c.fill();
 (function(){const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,rgb(lt2.r,lt2.g,lt2.b));g.addColorStop(.55,rgb(b2.r,b2.g,b2.b));g.addColorStop(1,rgb(dk2.r,dk2.g,dk2.b));c.fillStyle=g;c.fillRect(x-r,y-h,r*2,h);})();
 c.fillStyle=rgb(lt2.r,lt2.g,lt2.b);c.beginPath();c.ellipse(x,y-h,r,r*.5,0,0,7);c.fill();
 c.save();c.globalAlpha=.45;c.strokeStyle=rgb(dk2.r,dk2.g,dk2.b);c.lineWidth=1;
 for(const t of [.3,.62]){c.beginPath();c.ellipse(x,y-h*t,r,r*.5,0,Math.PI*.98,Math.PI*2.02,true);c.stroke();}
 c.restore();
 c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.22)';c.fillRect(x-r*.62,y-h+r*.3,r*.34,h-r*.5);c.restore();
}
/* a banded wooden crate; grounded prism with plank seams both ways */
function crateAt(c,x,y,hw,hd,h,tone){
 const q=prism(c,tone||'#8a6f46',x,y,hw,hd,h,{matte:true});
 c.save();c.globalAlpha=.45;c.strokeStyle='#5e4a2c';c.lineWidth=1;
 c.beginPath();c.moveTo(q.W.x,q.W.y);c.lineTo(q.E.x,q.E.y);c.stroke();
 for(const s of [1,-1]){const f=wallCorners(q,s);
  const p0=qp(f,.5,.05),p1=qp(f,.5,.95);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();
  const m0=qp(f,.06,.5),m1=qp(f,.94,.5);c.beginPath();c.moveTo(m0.x,m0.y);c.lineTo(m1.x,m1.y);c.stroke();}
 c.restore();c.globalAlpha=1;
 return q;
}
/* grounded molded base pad the whole building sits on: a thin iso slab that
   reads as the sprue/footprint tab. hw/hd are screen half-extents. */
function basePad(c,col,cx,baseY,hw,hd,thick){
 const b=hx2rgb(col),side=mixc(b,AMB,.5),sideD=mixc(b,BLACK,.28),top=mixc(b,WHITE,.18);
 // side skirt (south-facing)
 c.fillStyle=rgb(sideD.r,sideD.g,sideD.b);
 c.beginPath();
 c.moveTo(cx-hw,baseY);c.lineTo(cx,baseY+hd);c.lineTo(cx+hw,baseY);
 c.lineTo(cx+hw,baseY+thick);c.lineTo(cx,baseY+hd+thick);c.lineTo(cx-hw,baseY+thick);c.closePath();
 const sg=c.createLinearGradient(0,baseY,0,baseY+hd+thick);sg.addColorStop(0,rgb(side.r,side.g,side.b));sg.addColorStop(1,rgb(sideD.r,sideD.g,sideD.b));c.fillStyle=sg;c.fill();
 // top diamond
 c.fillStyle=rgb(top.r,top.g,top.b);
 c.beginPath();c.moveTo(cx,baseY-hd);c.lineTo(cx+hw,baseY);c.lineTo(cx,baseY+hd);c.lineTo(cx-hw,baseY);c.closePath();c.fill();
 c.save();c.globalAlpha=.5;c.strokeStyle=rgb(mixc(b,AMB,.4).r,mixc(b,AMB,.4).g,mixc(b,AMB,.4).b);c.lineWidth=1;c.stroke();c.restore();
 /* v97: the pad reads as poured slab now - expansion joints along both iso
    axes and a molded bolt at each corner, instead of one flat diamond */
 c.save();c.globalAlpha=.14;c.strokeStyle=rgb(sideD.r,sideD.g,sideD.b);c.lineWidth=1;
 const Nn=[cx,baseY-hd],Ee=[cx+hw,baseY],Ss=[cx,baseY+hd],Ww=[cx-hw,baseY];
 const lp=(A,B,t)=>[A[0]+(B[0]-A[0])*t,A[1]+(B[1]-A[1])*t];
 for(const t of [.33,.66]){
  let A=lp(Ww,Ss,t),B=lp(Nn,Ee,t);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();
  A=lp(Ww,Nn,t);B=lp(Ss,Ee,t);c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.stroke();
 }
 c.restore();
 c.save();c.globalAlpha=.5;c.fillStyle=rgb(sideD.r,sideD.g,sideD.b);
 for(const q of [[cx,baseY-hd*.82],[cx+hw*.82,baseY],[cx-hw*.82,baseY],[cx,baseY+hd*.82]]){
  c.beginPath();c.arc(q[0],q[1],1,0,7);c.fill();
  c.globalAlpha=.3;c.fillStyle='rgba(255,255,255,1)';c.beginPath();c.arc(q[0]-.35,q[1]-.35,.4,0,7);c.fill();
  c.globalAlpha=.5;c.fillStyle=rgb(sideD.r,sideD.g,sideD.b);
 }
 c.restore();c.globalAlpha=1;
}

// a Czech-hedgehog anti-tank obstacle: three crossed I-beams. dark-gray when neutral,
// team-colored when built by a player. shadow is already laid down by drawBld.
function drawBarricade(c,b,sx,sy){
 const neutral=b.p===G.neutral;
 /* v96.1: the wall takes its texture cell when one loaded - same override
    rule as every sprite, except the fallback is this very painter rather
    than a baked cell, because that is what walls have been since v88 */
 const wcell=SPR.done&&SPR.barr[b.t.hbarr?'hbarricade':'barricade'];
 const cell=wcell&&wcell[neutral?'neutral':b.p.fac];
 if(cell){
  c.save();c.translate(sx,sy);
  const wpr=b.prog;if(wpr<1){c.globalAlpha=.5+.5*wpr;c.translate(0,(1-wpr)*8);}
  c.drawImage(cell.cv,-cell.ax,-cell.ay,cell.w,cell.h);
  if(NCTX&&cell.nrm){NCTX.setTransform(c.getTransform());NCTX.drawImage(cell.nrm,-cell.ax,-cell.ay,cell.w,cell.h);}
  c.restore();
  return;
 }
 const base=neutral?'#5a5a60':FAC[b.p.fac].color;
 const dk=shade(base,.55),lt=shade(base,1.35);
 c.save();c.translate(sx,sy);
 const pr=b.prog;if(pr<1){c.globalAlpha=.5+.5*pr;c.translate(0,(1-pr)*8);}
 /* v88: the heavy wall is the same hedgehog built HEAVIER rather than a different
    object - thicker beams, a taller centre post and a sandbag skirt at its foot.
    A player has to be able to tell the two apart at a glance while reading the
    same silhouette, because they lay in the same line and block the same tile. */
 const hv=!!b.t.hbarr;
 const beams=hv?[[-13,6,13,-9],[13,6,-13,-9],[0,11,0,-17]]:[[-10,5,10,-7],[10,5,-10,-7],[0,9,0,-13]];
 const bw=hv?8.2:5.6;
 c.lineCap='round';
 if(hv){ // the skirt goes down first, so the beams stand in front of it
  c.fillStyle=shade(base,.42);
  for(const q of [[-9,7],[0,10],[9,7]]){c.beginPath();c.ellipse(q[0],q[1],6.4,3.2,0,0,7);c.fill();}
  c.fillStyle=shade(base,.52);
  for(const q of [[-5,9],[5,9]]){c.beginPath();c.ellipse(q[0],q[1],6.0,3.0,0,0,7);c.fill();}
 }
 for(const bm of beams){c.strokeStyle=dk;c.lineWidth=bw;c.beginPath();c.moveTo(bm[0],bm[1]);c.lineTo(bm[2],bm[3]);c.stroke();}
 /* v97: I-beam structure on the members - a web groove down each beam's
    centre and flange bolts along it, so a wall stops being three lines */
 c.save();c.globalAlpha=.45;c.strokeStyle=shade(base,.34);c.lineWidth=hv?1.6:1.1;
 for(const bm of beams){c.beginPath();c.moveTo(bm[0],bm[1]);c.lineTo(bm[2],bm[3]);c.stroke();}
 c.globalAlpha=.6;c.fillStyle=shade(base,.3);
 for(const bm of beams)for(const t of [.22,.5,.78]){
  const px2=bm[0]+(bm[2]-bm[0])*t,py2=bm[1]+(bm[3]-bm[1])*t;
  c.beginPath();c.arc(px2,py2,hv?.9:.7,0,7);c.fill();
 }
 c.restore();
 // lit top edge on each beam
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.26)';c.lineWidth=hv?2.6:1.8;
 for(const bm of beams){c.beginPath();c.moveTo(bm[0],bm[1]-1.4);c.lineTo(bm[2],bm[3]-1.4);c.stroke();}
 c.restore();
 // beam end caps: the sawn face of each member reads at close zoom
 c.save();c.globalAlpha=.85;c.fillStyle=shade(base,1.2);
 for(const bm of beams){c.beginPath();c.ellipse(bm[2],bm[3],bw*.28,bw*.34,0,0,7);c.fill();}
 c.restore();
 // central rivet hub
 plSphere(c,lt,0,hv?-4:-2,hv?4.6:3.2,1,false);
 if(hv){plSphere(c,shade(base,1.15),0,-15,2.6,1,false);} // the cap on the tall post
 c.restore();
}
/* v107 LEVEL ART - the Attic's destructible crates. Painted live at the
   building's own footprint, the way drawBarricade paints a wall: there is no
   baked cell and no texture behind it, so this IS the fallback. Three looks,
   chosen off the footprint's own tile so a save needs no new field and the
   choice cannot drift between clients: stacked cardboard boxes, a steamer
   trunk, a bale of old magazines. Damage shows as the thing coming apart. */
function lvlArtOf(b){return (b.tx*5+b.ty*7)%3}   // 5, not 3: a multiple of 3 on tx made a whole row the same look
function drawLevelArt(c,b,sx,sy){
 const S=b.sz*HW,HD=b.sz*HH,v=lvlArtOf(b),hurt=b.hp<b.mhp*.5;
 plShadow(c,sx,sy+HD*.55,S*1.15,HD*1.1,.32);
 c.save();c.translate(sx,sy+HD*.5);
 if(v===0){
  // two boxes side by side with a third on top, taped, the top one crushed when hurt
  prism(c,'#b8905a',-S*.42,0,S*.5,HD*.5,34,{matte:1});
  prism(c,'#c49a62',S*.42,-HD*.1,S*.5,HD*.5,30,{matte:1});
  if(!hurt)prism(c,'#a8845a',0,-HD*.55-30,S*.42,HD*.42,26,{matte:1});
  else{c.fillStyle='rgba(60,40,20,.5)';c.beginPath();c.ellipse(0,-HD*.55-30,S*.4,HD*.3,0,0,7);c.fill();}
  c.save();c.globalAlpha=.55;c.strokeStyle='#d8c07a';c.lineWidth=4;
  c.beginPath();c.moveTo(-S*.42-S*.25,-34-HD*.25);c.lineTo(-S*.42+S*.25,-34+HD*.25);c.stroke();
  c.beginPath();c.moveTo(S*.42-S*.25,-HD*.1-30-HD*.25);c.lineTo(S*.42+S*.25,-HD*.1-30+HD*.25);c.stroke();c.restore();
  /* v109: corrugation showing through the card, and a stencilled label on the front of each box */
  c.save();c.globalAlpha=.14;c.strokeStyle='#4a3018';c.lineWidth=.8;
  for(const bx of [-S*.42,S*.42]){for(let i=1;i<8;i++){const x=bx-S*.5+i*S/8;c.beginPath();c.moveTo(x,-34+HD*.5*(x-bx)/S);c.lineTo(x,-4+HD*.5*(x-bx)/S);c.stroke();}}c.restore();
  c.save();c.transform(1,.5,0,1,0,0);c.fillStyle='rgba(250,246,236,.85)';rr(c,-S*.55,-24,S*.28,7,1);c.fill();c.fillStyle='rgba(40,30,20,.55)';c.font='bold 4px sans-serif';c.fillText('FRAGILE',-S*.53,-19);c.restore();
 } else if(v===1){
  // a steamer trunk, its lid domed, brass corners; hurt: the lid thrown open
  prism(c,'#5a3a2a',0,0,S*.92,HD*.92,30,{matte:1});
  c.save();c.translate(0,-30);
  (function(){const g=c.createLinearGradient(0,-18,0,4);g.addColorStop(0,'#8a6042');g.addColorStop(1,'#4e3222');c.fillStyle=g;
   if(!hurt){c.beginPath();c.moveTo(-S*.92,0);c.quadraticCurveTo(-S*.2,-HD*.92-18,S*.92,0);c.lineTo(0,HD*.92);c.closePath();c.fill();}
   else{c.beginPath();c.moveTo(-S*.92,0);c.lineTo(-S*.5,-HD-26);c.lineTo(S*.3,-HD-34);c.lineTo(0,HD*.92);c.closePath();c.fill();
    c.fillStyle='#2a1a10';c.beginPath();c.moveTo(0,-HD*.92);c.lineTo(S*.92,0);c.lineTo(0,HD*.92);c.closePath();c.fill();}})();
  c.strokeStyle='#c9a04a';c.lineWidth=2.4;for(const o of [-.55,0,.55]){c.beginPath();c.moveTo(o*S*.6-S*.3,HD*.3);c.lineTo(o*S*.45,-HD*.5-6);c.stroke();
   pStuds(c,[[o*S*.6-S*.3,HD*.3],[o*S*.45,-HD*.5-6]],4,'#e6c86a',1.1);}   // v109: the straps are studded
  c.restore();
  c.save();c.strokeStyle='#8a6a3a';c.lineWidth=2;for(const sgn of [1,-1]){c.beginPath();c.moveTo(sgn*S*.5,-HD*.46);c.lineTo(sgn*S*.5,HD*.46-30*0+2);c.stroke();}c.restore(); // v109: the body straps
  c.fillStyle='#d8b258';for(const q of [[-S*.92+3,-4],[S*.92-3,-4],[0,HD*.92-3]]){c.beginPath();c.arc(q[0],q[1],3.4,0,7);c.fill();c.fillStyle='#8a6a2a';c.beginPath();c.arc(q[0],q[1],1.3,0,7);c.fill();c.fillStyle='#d8b258';}
 } else {
  // a bale of old magazines tied with string; hurt: the string gone, the stack slewed
  const tilt=hurt?.18:0;
  for(let i=0;i<5;i++){const yy=-i*7,dx=hurt?(i%2?4:-4)*i*.5:0;
   c.save();c.translate(dx,yy);c.rotate(tilt*(i%2?1:-1));
   const q=prism(c,['#c8c0a8','#b6a888','#d0c8b0','#a89c80','#c4b898'][i],0,0,S*.8,HD*.8,6,{matte:1});
   for(const s2 of [1,-1]){const f=wallCorners(q,s2);c.save();c.globalAlpha=.3;c.strokeStyle='#6a6050';c.lineWidth=.7;for(const v of [.3,.6]){const p0=qp(f,.04,v),p1=qp(f,.96,v);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();}c.restore();} // v109: the page edges of each magazine
   c.restore();}
  if(!hurt){c.strokeStyle='#8a7a50';c.lineWidth=2;c.beginPath();c.moveTo(-S*.8,-HD*.05);c.lineTo(0,-HD*.85-35);c.lineTo(S*.8,-HD*.05);c.stroke();
   c.beginPath();c.moveTo(0,HD*.8);c.lineTo(0,-35-HD*.8);c.stroke();}
  // a cover with a faded photo on the top magazine
  c.fillStyle='rgba(90,120,160,.55)';c.beginPath();c.moveTo(0,-35-HD*.55);c.lineTo(S*.45,-35-HD*.1);c.lineTo(0,-35+HD*.35);c.lineTo(-S*.45,-35-HD*.1);c.closePath();c.fill();
 }
 if(hurt){ // splinters and torn card around the foot
  c.fillStyle='rgba(60,42,22,.6)';for(let i=0;i<6;i++){const a=i/6*6.28;c.beginPath();c.ellipse(Math.cos(a)*S*.9,Math.sin(a)*HD*.9+2,4,1.8,a,0,7);c.fill();}
 }
 c.restore();
}
function drawBld(c,b){
 const sx=isoX(b.x,b.y),sy=isoY(b.x,b.y);
 const col=FAC[b.p.fac].color,B0=hx2rgb(col),dk=shade(col,.68),lt=shade(col,1.3);
 const S=b.sz*HW; // footprint half-width in screen px
 const HD=b.sz*HH; // footprint half-depth
 const deep=mixc(B0,AMB,.55),litc=mixc(B0,WHITE,.4);
 under:{ // v116: what lies on the ground under the building, as in drawUnit
 if(V3P===2)break under;
 // footprint tint + selection ring on the actual tile diamond
 c.fillStyle=rgba(AMB.r,AMB.g,AMB.b,.16);
 c.beginPath();c.moveTo(isoX(b.tx,b.ty),isoY(b.tx,b.ty));c.lineTo(isoX(b.tx+b.sz,b.ty),isoY(b.tx+b.sz,b.ty));c.lineTo(isoX(b.tx+b.sz,b.ty+b.sz),isoY(b.tx+b.sz,b.ty+b.sz));c.lineTo(isoX(b.tx,b.ty+b.sz),isoY(b.tx,b.ty+b.sz));c.closePath();c.fill();
 // heal glow: a soft green wash + outline over the footprint when a medic is topping it up
 if(b.healedAt!=null&&G.tick-b.healedAt<=2){
  const hp=.6+.4*Math.sin(G.tick*.5+b.id);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.4*hp;
  c.beginPath();c.moveTo(isoX(b.tx,b.ty),isoY(b.tx,b.ty));c.lineTo(isoX(b.tx+b.sz,b.ty),isoY(b.tx+b.sz,b.ty));c.lineTo(isoX(b.tx+b.sz,b.ty+b.sz),isoY(b.tx+b.sz,b.ty+b.sz));c.lineTo(isoX(b.tx,b.ty+b.sz),isoY(b.tx,b.ty+b.sz));c.closePath();
  c.fillStyle='rgba(110,240,150,.5)';c.fill();
  c.strokeStyle='rgba(160,255,185,.85)';c.lineWidth=2;c.stroke();
  c.restore();c.globalAlpha=1;
 }
 if(b.sel){c.save();c.strokeStyle='#ffec6e';c.lineWidth=2.4;c.setLineDash([5,4]);c.lineDashOffset=-G.tick*1.5;c.stroke();c.restore();}
 }
 if(V3P===1)return;
 // --- wildlife nest structure (v25): the den body is drawn from the map layer;
 //     here we only add selection + a health bar so damage on the den reads clearly ---
 if(b.key==='nest'){
  if(b.sel||b.hp<b.mhp)drawHP(c,sx,sy-(V3P?48:26),b.hp/b.mhp);
  return;
 }
 // --- v107 level art: painted live at its footprint, like a wall ---
 if(b.t.lvl){
  if(!V3P)drawLevelArt(c,b,sx,sy); // v117: the 3D view has a model for it, so only the health bar is left to draw
  if(b.sel||b.hp<b.mhp)drawHP(c,sx,V3P?sy-V3_B.crate.top*V3_HPX:sy-52,b.hp/b.mhp);
  return;
 }
 // --- barricade: dark-gray (neutral) or team-colored Czech hedgehog, no molded base ---
 if(V3P&&b.t.barr){if(b.sel||b.hp<b.mhp)drawHP(c,sx,sy-V3_B[b.key].top*V3_HPX,b.hp/b.mhp);return;} // v116
 if(b.t.barr){ // v88: both walls are live-painted; drawBarricade reads t.hbarr for the heavier one
  plShadow(c,sx,sy+HD*.5,S*1.15,HD*1.1,.3);
  drawBarricade(c,b,sx,sy);
  if(b.sel||b.hp<b.mhp)drawHP(c,sx,sy-20,b.hp/b.mhp);
  return;
 }
 const pr=b.prog;
 if(V3P)v3BldLive(c,b);else{ // v116: the model is drawn; only its smoke and lamps are left
 c.save();c.translate(sx,sy);if(pr<1){c.globalAlpha=.5+.5*pr;c.translate(0,(1-pr)*10);}
 const k=b.key;
 {
  const cell=SPR.done&&SPR.bld[k]&&SPR.bld[k][b.p.fac];
  if(cell){
   c.drawImage(cell.cv,-cell.ax,-cell.ay,cell.w,cell.h);
   if(NCTX&&cell.nrm){NCTX.setTransform(c.getTransform());NCTX.drawImage(cell.nrm,-cell.ax,-cell.ay,cell.w,cell.h);} // v96: buildings never rotate either
  }
  else bldBody(c,k,col,b.sz);
  bldLive(c,b,col);
 }
 c.restore();
 }
 const k=b.key,top3=V3P?V3_B[k].top*V3_HPX:0;
 // upgraded building tell: a small gold chevron badge floating above it
 if(b.upg&&b.prog>=1){
  const by=sy-(V3P?top3+12:k==='hq'?78:k==='guardtower'?72:k==='turbine'?96:54)-2; // v114: the turbine's rotor reaches ~96 above its centre now
  c.save();c.translate(sx,by);
  const ps=.9+.12*Math.sin(G.tick*.18+b.id);
  c.fillStyle='rgba(255,210,77,.95)';c.strokeStyle='rgba(90,60,0,.6)';c.lineWidth=1.4;
  c.beginPath();c.moveTo(0,-5*ps);c.lineTo(5*ps,2*ps);c.lineTo(2.4*ps,2*ps);c.lineTo(2.4*ps,5*ps);c.lineTo(-2.4*ps,5*ps);c.lineTo(-2.4*ps,2*ps);c.lineTo(-5*ps,2*ps);c.closePath();
  c.fill();c.stroke();
  c.restore();
 }
 if(pr<1){c.fillStyle='rgba(0,0,0,.55)';rr(c,sx-20,sy+6,40,5,2.5);c.fill();c.fillStyle='#ffd24d';rr(c,sx-19,sy+7,38*pr,3,1.5);c.fill();}
 if(b.sel||b.hp<b.mhp)drawHP(c,sx,sy-(V3P?top3:k==='hq'?70:k==='guardtower'?64:k==='turbine'?96:46),b.hp/b.mhp); // v114: over the taller turbine, not through its blades
 if(b.sel&&b.t.prod&&b.p.human){const rx=isoX(b.rally.x,b.rally.y),ry=isoY(b.rally.x,b.rally.y);c.strokeStyle='rgba(255,236,110,.8)';c.lineWidth=2;c.beginPath();c.moveTo(rx,ry);c.lineTo(rx,ry-16);c.stroke();c.fillStyle='rgba(255,236,110,.8)';c.beginPath();c.moveTo(rx,ry-16);c.lineTo(rx+10,ry-12);c.lineTo(rx,ry-8);c.closePath();c.fill();}
}

/* ===================== CAST SHADOWS =====================
   Ground pass drawn beneath all sprites: baked silhouettes are sheared
   down-right (opposite the key light) for standing forms, or offset for
   flat/low forms, plus a tight contact core that grounds each piece. */
function contactShadow(c,x,y,rx,ry,a){c.save();c.globalAlpha=a;c.fillStyle='#0b120a';c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();c.restore();}
function skewSil(c,cell,gx,gy,g,kx,ky,al){
 c.save();c.globalAlpha=al;c.translate(gx,gy);c.transform(1,0,-kx,-ky,0,0);c.translate(0,-g);
 c.drawImage(cell.sil,-cell.ax,-cell.ay);c.restore();
}
function offsetSil(c,cell,gx,gy,al,rot){
 c.save();c.globalAlpha=al;c.translate(gx+3,gy+2.2);if(rot)c.rotate(rot);
 c.drawImage(cell.sil,-cell.ax,-cell.ay);c.restore();
}
const FLAT_SHADOW=new Set(['hose','stick','pencil','fork','spoon','shovel','rake','leaf','marble','star','toothbrush','rug','soapbar']); // v107: the bathroom's flat things and the rolled rug
function drawItemShadow(c,it){
 if(!SPR.done)return;
 const kind=it[3],o=it[2];
 const sx=isoX(o.x,o.y),sy=isoY(o.x,o.y);
 if(kind==='unit'){
  const u=o,K=uScale(u); // v26: shadow scales with the body
  c.save();if(K!==1){c.translate(sx,sy);c.scale(K,K);c.translate(-sx,-sy);}
  if(u.t.fly){plShadow(c,sx,sy,16,7,.22);}
  else if(u.t.a==='inf'){
   const fr=SPR.inf[u.key]&&SPR.inf[u.key][u.p.fac];
   if(fr){skewSil(c,fr[2],sx,sy+1,2,.62,.42,.30);contactShadow(c,sx,sy+1.5,8.5,4,.24);}
  } else {
   const cell=SPR.veh[u.key]&&SPR.veh[u.key][u.p.fac];
   if(cell){offsetSil(c,cell,sx,sy,.26,screenAng(u.face));contactShadow(c,sx,sy+1,14,6,.16);}
  }
  c.restore();
 } else if(kind==='bld'){
  const b=o;if(b.t.barr)return; // v88: neither wall has a baked silhouette to cast
  const cell=SPR.bld[b.key]&&SPR.bld[b.key][b.p.fac];if(!cell)return;
  const HD=b.sz*HH;
  skewSil(c,cell,sx,sy+HD*.62,HD*.62,.55,.5,.26*Math.min(1,b.prog));
 } else if(kind==='prop'){
  const p=o;if(!p._spr)return;
  if(FLAT_SHADOW.has(p.t))offsetSil(c,p._spr,sx,sy,.20);
  else{skewSil(c,p._spr,sx,sy+2,2,.6,.42,.24);contactShadow(c,sx,sy+2,10,4.5,.16);}
 } else if(kind==='node'){
  const n=o;if(!n._spr)return;
  if(n.t==='battery'&&!n.wreck){skewSil(c,n._spr,sx,sy+3,3,.6,.42,.26);contactShadow(c,sx,sy+3,13,5.5,.2);}
  else offsetSil(c,n._spr,sx,sy,.22);
 } else if(kind==='nest'){
  const ns=o;if(!ns._spr)return;
  skewSil(c,ns._spr,sx,sy+4,4,.5,.38,.22);
 }
}

/* ===================== PROPS ===================== */
function drawProp(c,p){
 const sx=isoX(p.x,p.y),sy=isoY(p.x,p.y);c.save();c.translate(sx,sy);
 if(p._spr)c.drawImage(p._spr.cv,-p._spr.ax,-p._spr.ay,p._spr.w,p._spr.h);
 else propBody(c,p);
 c.restore();
}
/* v109 PROP DETAIL KIT. Every helper is deterministic off dth (the v97 rule:
   a bake is the same bake, and nothing here consumes a stream), and every one
   paints INSIDE the silhouette the prop already had - propBox and PROP_BLK are
   untouched, so a more detailed rock is still exactly the rock the collision
   table and the layout pins know. */
/* tiny specks scattered in a rect: sand grain, crumbs, sugar crystals, dust */
function pSpeck(c,x,y,w,h,n,seed,col,a,sz){
 c.save();c.globalAlpha=a;c.fillStyle=col;const s2=sz||1;
 for(let i=0;i<n;i++)c.fillRect(x+dth(seed+i*3.1)*w,y+dth(seed+i*7.7+1)*h,s2,s2);
 c.restore();c.globalAlpha=1;
}
/* wood grain: n wandering lines across a rect, each drifting a little */
function pGrain(c,x,y,w,h,n,seed,col,a){
 c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=.8;
 for(let i=0;i<n;i++){const yy=y+(i+.5)/n*h+(dth(seed+i)-.5)*h/n*.8;c.beginPath();c.moveTo(x,yy);
  for(let k=1;k<=5;k++)c.lineTo(x+w*k/5,yy+(dth(seed+i*5.3+k)-.5)*2);c.stroke();}
 c.restore();c.globalAlpha=1;
}
/* an upright cylinder standing at (x,y): a wrapped body gradient, a lit top,
   an AO foot. sq is the ellipse squash of the ends. */
function pCyl(c,col,x,y,r,h,sq){
 sq=sq||.4;const b=hx2rgb(col),lt=mixc(b,WHITE,.45),dk=mixc(b,AMB,.5),dp=mixc(b,BLACK,.38);
 const g=c.createLinearGradient(x-r,0,x+r,0);g.addColorStop(0,rgb(dk.r,dk.g,dk.b));g.addColorStop(.28,rgb(lt.r,lt.g,lt.b));g.addColorStop(.5,rgb(b.r,b.g,b.b));g.addColorStop(1,rgb(dp.r,dp.g,dp.b));
 c.fillStyle=g;c.fillRect(x-r,y-h,r*2,h);c.beginPath();c.ellipse(x,y,r,r*sq,0,0,Math.PI);c.fill();
 c.save();c.globalAlpha=.22;c.fillStyle=rgb(dp.r,dp.g,dp.b);c.fillRect(x-r,y-h*.1,r*2,h*.1);c.restore();
 const tg=c.createLinearGradient(x-r,y-h,x+r,y-h);tg.addColorStop(0,rgb(lt.r,lt.g,lt.b));tg.addColorStop(1,rgb(b.r,b.g,b.b));
 c.fillStyle=tg;c.beginPath();c.ellipse(x,y-h,r,r*sq,0,0,7);c.fill();
 c.globalAlpha=1;
}
/* a crisp lit edge (the highlight a moulded or machined edge catches) */
function pEdge(c,x0,y0,x1,y1,a,w){
 c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,'+(a||.35)+')';c.lineWidth=w||1.2;c.lineCap='round';
 c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke();c.restore();
}
/* a small paper label with scribbled lines */
function pLabel(c,x,y,w,h,seed,paper){
 c.fillStyle=paper||'rgba(250,246,236,.92)';rr(c,x,y,w,h,1.2);c.fill();
 c.save();c.strokeStyle='rgba(40,30,20,.6)';c.lineWidth=.9;
 const n=Math.max(2,Math.floor(h/3));
 for(let i=0;i<n;i++){const yy=y+h*(i+.6)/n,len=w*(.45+dth(seed+i)*.4);c.beginPath();c.moveTo(x+w*.12,yy);c.lineTo(x+w*.12+len,yy);c.stroke();}
 c.restore();
}
/* stitching: short dashes along a polyline */
function pStitch(c,pts,col,dash){
 c.save();c.strokeStyle=col||'rgba(255,255,255,.55)';c.lineWidth=1;c.setLineDash([dash||2.2,dash||2.2]);
 c.beginPath();pts.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.stroke();c.setLineDash([]);c.restore();
}
/* a ring of rivets / studs along a polyline */
function pStuds(c,pts,n,col,r){
 c.save();c.fillStyle=col||'#d8b258';
 for(let i=0;i<n;i++){const t=i/(n-1||1),k=Math.min(pts.length-2,Math.floor(t*(pts.length-1))),f=t*(pts.length-1)-k;
  const x=pts[k][0]+(pts[k+1][0]-pts[k][0])*f,y=pts[k][1]+(pts[k+1][1]-pts[k][1])*f;
  c.beginPath();c.arc(x,y,r||1.3,0,7);c.fill();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(x-.4,y-.4,(r||1.3)*.35,0,7);c.fill();c.fillStyle=col||'#d8b258';}
 c.restore();
}
/* prop painter at local origin: the bake target, and the live fallback for
   any type without a bake box */
function propBody(c,p){
 const t=p.t;
 if(p.sc&&p.sc!==1)c.scale(p.sc,p.sc); // v36: Desk clutter drawn at prop scale (matches propBox + collision)
 const sd=Math.floor(p.x*7.3+p.y*11.9); // v109: the prop's own detail seed, off its position
 if(t==='hose'){
  // glossy coiled rubber garden hose segment: two turns, a brass coupling at one end, moulded ribs
  plShadow(c,0,2,HW*1.1,HH*.9,.28);
  c.lineCap='round';
  for(const seg of[[-HW*1,4,HW*1,-2],[-HW*.6,-6,HW*.9,-9]]){plLimb(c,'#1f7a34',seg[0],seg[1],seg[2],seg[3],11);}
  c.save();c.globalAlpha=.28;c.strokeStyle='#0f4a1e';c.lineWidth=1;
  for(let i=0;i<9;i++){const tx=-HW*.95+i*HW*.24,ty=4-i*.75;c.beginPath();c.moveTo(tx,ty-4.5);c.lineTo(tx+1,ty+4.5);c.stroke();}c.restore();
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2.5;c.lineCap='round';c.beginPath();c.moveTo(-HW*.9,2);c.quadraticCurveTo(0,-6,HW*.9,-4);c.stroke();c.restore();
  // brass coupling
  (function(){const g=c.createLinearGradient(HW*.88,-16,HW*.88,-2);g.addColorStop(0,'#f0d27a');g.addColorStop(.5,'#c9a04a');g.addColorStop(1,'#7a5a1a');c.fillStyle=g;rr(c,HW*.82,-15,13,12,3);c.fill();})();
  c.strokeStyle='rgba(60,40,10,.5)';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();c.moveTo(HW*.85+i*4,-14);c.lineTo(HW*.85+i*4,-4);c.stroke();}
  glint(c,HW*.88,-12,1.4);
 }
 else if(t==='pot'){
  plShadow(c,0,6,HW*1.5,HH*1.1,.3);
  // terracotta pot: body, a thick rolled rim, a lime bloom near the foot, soil with grain, leaves with midribs
  (function(){const g=c.createLinearGradient(-HW*1.4,0,HW*1.4,0);g.addColorStop(0,'#9a4f2e');g.addColorStop(.4,'#c97a4d');g.addColorStop(.6,'#d98a5d');g.addColorStop(1,'#8a4528');c.fillStyle=g;c.beginPath();c.moveTo(-HW*1.4,-30);c.lineTo(HW*1.4,-30);c.lineTo(HW*1.05,8);c.lineTo(-HW*1.05,8);c.closePath();c.fill();})();
  pSpeck(c,-HW*1.3,-28,HW*2.6,34,60,sd,'#5e2a14',.18,1.2);
  c.save();c.globalAlpha=.3;c.fillStyle='#e8e0d0';for(let i=0;i<5;i++){c.beginPath();c.ellipse(-HW*.9+i*HW*.45,4-dth(sd+i)*4,4+dth(sd+i*3)*4,2,0,0,7);c.fill();}c.restore(); // lime bloom
  (function(){const g=c.createLinearGradient(-HW*1.5,-38,HW*1.5,-38);g.addColorStop(0,'#a2532f');g.addColorStop(.45,'#e0936a');g.addColorStop(1,'#8a4528');c.fillStyle=g;rr(c,-HW*1.5,-40,HW*3,11,3);c.fill();})(); // rolled rim band
  c.fillStyle='#d98a5d';c.beginPath();c.ellipse(0,-40,HW*1.5,HH*1.15,0,0,7);c.fill();
  c.fillStyle='#4a2c18';c.beginPath();c.ellipse(0,-40,HW*1.24,HH*.92,0,0,7);c.fill();
  c.fillStyle='#3a2212';c.beginPath();c.ellipse(0,-38,HW*1.05,HH*.72,0,0,7);c.fill();
  pSpeck(c,-HW*.9,-46,HW*1.8,12,30,sd+9,'#6e4a2c',.6,1.3);
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=2;c.beginPath();c.ellipse(0,-40,HW*1.42,HH*1.06,0,Math.PI,Math.PI*1.7);c.stroke();c.restore();
  // plant: leaves with a midrib and a lighter underside
  for(let i=-2;i<=2;i++){const g=c.createLinearGradient(0,-42,i*8,-82);g.addColorStop(0,'#2e5e1e');g.addColorStop(1,'#5aa83a');c.strokeStyle=g;c.lineWidth=4.5;c.lineCap='round';c.beginPath();c.moveTo(i*8,-42);c.quadraticCurveTo(i*20,-66,i*26,-82);c.stroke();
   c.strokeStyle='rgba(20,60,10,.5)';c.lineWidth=1;c.beginPath();c.moveTo(i*8,-42);c.quadraticCurveTo(i*20,-66,i*26,-82);c.stroke();}
  c.strokeStyle='rgba(170,230,120,.45)';c.lineWidth=1;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*8-1.5,-44);c.quadraticCurveTo(i*19-1.5,-64,i*25-1.5,-79);c.stroke();}
 }
 else if(t==='marble'){
  plShadow(c,0,2,15,6,.3);const hue=p.hue||200;
  const base=`hsl(${hue},62%,52%)`;
  const g=c.createRadialGradient(LIGHT.x*9,-12+LIGHT.y*9,1.5,0,-11,18);
  g.addColorStop(0,`hsl(${hue},75%,90%)`);g.addColorStop(.3,`hsl(${hue},66%,62%)`);g.addColorStop(.78,base);g.addColorStop(1,`hsl(${hue},58%,26%)`);
  c.fillStyle=g;c.beginPath();c.arc(0,-12,16,0,7);c.fill();
  // the cat's-eye swirl: a twisted ribbon inside the glass, two tones
  c.save();c.beginPath();c.arc(0,-12,15.5,0,7);c.clip();c.globalAlpha=.5;
  c.fillStyle=`hsl(${hue+50},70%,52%)`;c.beginPath();c.ellipse(3,-10,6,12,.7,0,7);c.fill();
  c.fillStyle=`hsl(${hue+160},60%,70%)`;c.beginPath();c.ellipse(-2,-13,2.6,11,.9,0,7);c.fill();
  c.globalAlpha=.25;c.fillStyle='#fff';c.beginPath();c.ellipse(1,-9,1.4,9,.7,0,7);c.fill();c.restore();
  // the floor reflected in its underside, and the glassy double highlight
  c.save();c.globalAlpha=.22;c.fillStyle='#fff';c.beginPath();c.ellipse(2,-3,8,3,0,0,Math.PI);c.fill();c.restore();
  glint(c,LIGHT.x*9,-12+LIGHT.y*9,3.4);
  c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(4,-4,2,0,7);c.fill();
 }
 else if(t==='rock'){
  plShadow(c,0,4,HW*1.4,HH*1.0,.3);
  // faceted pebble: the same three facets, then cracks, lichen spots and moss at the foot
  (function(){const g=c.createLinearGradient(0,-26*p.r,0,6);g.addColorStop(0,'#b4b8be');g.addColorStop(.5,'#8e9298');g.addColorStop(1,'#62666c');c.fillStyle=g;c.beginPath();c.moveTo(-HW*1.2,2);c.lineTo(-HW*.55,-20*p.r);c.lineTo(HW*.5,-26*p.r);c.lineTo(HW*1.2,-2);c.lineTo(HW*.6,6);c.lineTo(-HW*.7,6);c.closePath();c.fill();})();
  c.fillStyle='#c2c6cc';c.beginPath();c.moveTo(-HW*.55,-20*p.r);c.lineTo(HW*.5,-26*p.r);c.lineTo(HW*.25,-11);c.lineTo(-HW*.3,-9);c.closePath();c.fill();
  c.fillStyle='#54585e';c.beginPath();c.moveTo(HW*.5,-26*p.r);c.lineTo(HW*1.2,-2);c.lineTo(HW*.45,-7);c.closePath();c.fill();
  pSpeck(c,-HW*1.1,-22*p.r,HW*2.2,26,70,sd,'#3c4046',.22,1.2);
  pSpeck(c,-HW*1.1,-22*p.r,HW*2.2,26,40,sd+5,'#e4e8ee',.25,1);
  c.save();c.strokeStyle='rgba(40,44,50,.5)';c.lineWidth=.9;
  c.beginPath();c.moveTo(-HW*.2,-9);c.lineTo(HW*.05,-1);c.lineTo(-HW*.1,4);c.stroke();
  c.beginPath();c.moveTo(HW*.6,-8);c.lineTo(HW*.85,-3);c.stroke();c.restore();
  c.save();c.globalAlpha=.55;c.fillStyle='#9aa860';for(let i=0;i<4;i++){c.beginPath();c.ellipse(-HW*.6+dth(sd+i)*HW*1.2,-16*p.r+dth(sd+i*2)*12,2.2+dth(sd+i*4)*2,1.4,0,0,7);c.fill();}c.restore(); // lichen
  c.save();c.globalAlpha=.6;c.fillStyle='#4e7a2e';c.beginPath();c.ellipse(-HW*.85,4,HW*.32,3,0,Math.PI,0);c.fill();c.beginPath();c.ellipse(HW*.7,5,HW*.28,2.6,0,Math.PI,0);c.fill();c.restore(); // moss at the foot
  glint(c,-HW*.2,-17*p.r,2.2);
 }
 else if(t==='mushroom'){
  plShadow(c,0,2,9*p.r,4*p.r,.26);
  (function(){const sg=c.createLinearGradient(-3,0,3,0);sg.addColorStop(0,'#d8cdb6');sg.addColorStop(.5,'#f6eedb');sg.addColorStop(1,'#c8bda4');c.strokeStyle=sg;c.lineWidth=5*p.r;c.lineCap='round';c.beginPath();c.moveTo(0,2);c.lineTo(0,-12*p.r);c.stroke();})();
  c.fillStyle='rgba(200,180,140,.7)';c.beginPath();c.ellipse(0,-8*p.r,3.2*p.r,1.2*p.r,0,0,7);c.fill(); // the stem's skirt ring
  // gills under the cap: a dark band with radial lines
  c.fillStyle='#6e1f1a';c.beginPath();c.ellipse(0,-13*p.r,12*p.r,2.6*p.r,0,0,Math.PI);c.fill();
  c.strokeStyle='rgba(250,220,200,.45)';c.lineWidth=.7;for(let i=1;i<9;i++){const a2=Math.PI*i/9;c.beginPath();c.moveTo(0,-13*p.r);c.lineTo(Math.cos(a2)*12*p.r,-13*p.r+Math.sin(a2)*2.6*p.r);c.stroke();}
  (function(){const cg=c.createRadialGradient(LIGHT.x*6*p.r,-15*p.r,1,0,-13*p.r,13*p.r);cg.addColorStop(0,'#ff8e7e');cg.addColorStop(.5,'#e2504a');cg.addColorStop(1,'#9e2c26');c.fillStyle=cg;c.beginPath();c.ellipse(0,-13*p.r,12*p.r,8*p.r,0,Math.PI,0);c.fill();})();
  c.fillStyle='#fff';for(const o of[[-5,-15,1.7],[3,-17,1.9],[-1,-12,1.3],[7,-14,1.2],[-8,-13,1.1]]){c.beginPath();c.arc(o[0]*p.r,o[1]*p.r,o[2]*p.r,0,7);c.fill();}
  c.save();c.globalAlpha=.35;c.fillStyle='#fff';c.beginPath();c.ellipse(-3*p.r,-18*p.r,6*p.r,2.2*p.r,-.3,0,7);c.fill();c.restore();
  glint(c,-4*p.r,-17*p.r,1.6*p.r);
 }
 else if(t==='stick'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;plLimb(c,'#6e4d2c',0,0,L,-3,5);
  // bark: grain lines, a knot, a snapped pale end
  c.save();c.globalAlpha=.4;c.strokeStyle='#3e2a14';c.lineWidth=.8;for(let i=0;i<4;i++){const yy=-2+i*1.2;c.beginPath();c.moveTo(L*.05,yy);c.lineTo(L*.95,yy-3*.95);c.stroke();}c.restore();
  c.fillStyle='#4a3218';c.beginPath();c.ellipse(L*.35,-1,2,1.4,0,0,7);c.fill();
  c.fillStyle='#c9a878';c.beginPath();c.ellipse(0,0,1.6,2.6,0,0,7);c.fill();
  c.strokeStyle='#5a3d22';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(L*.5,-1.5);c.lineTo(L*.7,-7);c.stroke();
  c.strokeStyle='#5a3d22';c.lineWidth=1.6;c.beginPath();c.moveTo(L*.62,-4.5);c.lineTo(L*.7,-9.5);c.stroke();
 }
 else if(t==='leaf'){/* leaf is a scattered deco type drawn in drawDeco; ignored as a prop */}
 else if(t==='can'){
  plShadow(c,0,2,16,6,.3);
  // a soda can: the wrapped body, a printed band, the top with its pull tab, condensation drops, a dent
  (function(){const bg=c.createLinearGradient(-15,0,15,0);bg.addColorStop(0,'#7e1f1f');bg.addColorStop(.3,'#e04545');bg.addColorStop(.48,'#ff7a7a');bg.addColorStop(.7,'#cc3333');bg.addColorStop(1,'#7e1f1f');c.fillStyle=bg;rr(c,-15,-52,30,52,4);c.fill();})();
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(-15,-33,30,2);c.fillRect(-15,-16,30,1.4);
  c.fillStyle='#c8ccd2';rr(c,-15,-52,30,6,3);c.fill();rr(c,-15,-6,30,6,3);c.fill();
  c.strokeStyle='rgba(60,60,70,.4)';c.lineWidth=.8;c.beginPath();c.moveTo(-14,-47);c.lineTo(14,-47);c.moveTo(-14,-4);c.lineTo(14,-4);c.stroke();
  (function(){const tg=c.createLinearGradient(-15,0,15,0);tg.addColorStop(0,'#9aa0a8');tg.addColorStop(.5,'#f2f6fa');tg.addColorStop(1,'#9aa0a8');c.fillStyle=tg;c.beginPath();c.ellipse(0,-52,15,6,0,0,7);c.fill();})();
  c.fillStyle='#b6bcc4';c.beginPath();c.ellipse(0,-52,11,4,0,0,7);c.fill();
  c.strokeStyle='#e8ecf0';c.lineWidth=1.6;c.beginPath();c.ellipse(2,-53,4,1.8,0,0,7);c.stroke();c.fillStyle='#3a3e44';c.beginPath();c.ellipse(-3,-52.5,2.8,1.2,.3,0,7);c.fill(); // tab and opening
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';rr(c,-12,-50,3,46,1.5);c.fill();c.restore();
  c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<9;i++){c.beginPath();c.arc(-11+dth(sd+i)*22,-46+dth(sd+i*3)*36,.8+dth(sd+i*7)*.9,0,7);c.fill();} // condensation
  c.save();c.globalAlpha=.35;c.fillStyle='#4a1010';c.beginPath();c.ellipse(9,-22,3.5,6,.3,0,7);c.fill();c.restore(); // a dent
  c.fillStyle='#fff';c.font='bold 11px sans-serif';c.save();c.translate(-9,-22);c.rotate(-1.1);c.fillText('SODA',0,0);c.restore();
 }
 else if(t==='pencil'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.95;
  // hexagonal: three visible facets in three tones, a printed name, a ridged ferrule, wood at the point
  (function(){const g=c.createLinearGradient(0,-9,0,2);g.addColorStop(0,'#ffd54a');g.addColorStop(.34,'#ffd54a');g.addColorStop(.35,'#f2b830');g.addColorStop(.67,'#f2b830');g.addColorStop(.68,'#caa018');g.addColorStop(1,'#caa018');c.fillStyle=g;rr(c,0,-9,L,11,2);c.fill();})();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';rr(c,2,-8,L-4,2.5,1);c.fill();c.restore();
  c.fillStyle='rgba(60,40,0,.55)';c.font='bold 5px sans-serif';c.fillText('No.2  HB',L*.3,-2.6);
  (function(){const g=c.createLinearGradient(L,-9,L+16,2);g.addColorStop(0,'#f2dcb8');g.addColorStop(1,'#c8a070');c.fillStyle=g;c.beginPath();c.moveTo(L,-9);c.lineTo(L+16,-3.5);c.lineTo(L,2);c.closePath();c.fill();})();
  c.strokeStyle='rgba(120,80,40,.4)';c.lineWidth=.7;for(let i=1;i<4;i++){c.beginPath();c.moveTo(L+i*3,-9+i*1.8);c.lineTo(L+i*3,2-i*1.8);c.stroke();}
  c.fillStyle='#333';c.beginPath();c.moveTo(L+16,-3.5);c.lineTo(L+10,-6);c.lineTo(L+10,-1);c.closePath();c.fill();
  c.fillStyle='#ec8888';rr(c,-8,-9,8,11,2);c.fill();c.fillStyle='#c8c8cc';rr(c,-1,-9,4,11,1);c.fill();
  c.strokeStyle='rgba(80,80,90,.6)';c.lineWidth=.8;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-.2+i*1.3,-9);c.lineTo(-.2+i*1.3,2);c.stroke();}
  c.fillStyle='rgba(200,100,100,.5)';c.beginPath();c.ellipse(-8,-3.5,1.6,5,0,0,7);c.fill(); // worn eraser end
 }
 else if(t==='fork'||t==='spoon'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;
  // a handle that tapers, a stamped pattern down it, the tines gapped, the bowl reflecting the floor
  (function(){const g=c.createLinearGradient(0,-3,0,3);g.addColorStop(0,'#f0f4f8');g.addColorStop(.5,'#c4c8ce');g.addColorStop(1,'#9aa0a8');c.fillStyle=g;c.beginPath();c.moveTo(0,-3.4);c.lineTo(L*.9,-2.4);c.lineTo(L,-2.6);c.lineTo(L,2.6);c.lineTo(L*.9,2.4);c.lineTo(0,3.4);c.closePath();c.fill();})();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.6)';rr(c,L*.1,-2,L*.7,1.4,.7);c.fill();c.restore();
  c.strokeStyle='rgba(90,96,104,.45)';c.lineWidth=.7;c.beginPath();c.moveTo(L*.08,0);c.lineTo(L*.7,0);c.stroke();
  for(let i=0;i<3;i++){c.beginPath();c.arc(L*.15+i*L*.06,0,1,0,7);c.stroke();}
  if(t==='fork'){c.fillStyle='#c8ccd2';for(let i=0;i<4;i++){rr(c,L,-5+i*2.6,9,1.7,.8);c.fill();}c.fillStyle='#8a9098';for(let i=0;i<3;i++)c.fillRect(L+2,-3.2+i*2.6,6,.5);}
  else{(function(){const bg=c.createRadialGradient(L+4,-1,1,L+6,0,9);bg.addColorStop(0,'#f0f4f8');bg.addColorStop(1,'#aeb4bc');c.fillStyle=bg;c.beginPath();c.ellipse(L+6,0,8,5.5,0,0,7);c.fill();})();c.fillStyle='#8a9098';c.beginPath();c.ellipse(L+7,1,5.5,3.6,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(L+5,-1.5,3,1.2,-.3,0,7);c.fill();}
 }
 else if(t==='sugar'){
  plShadow(c,0,3,14,5,.26);
  // a sugar cube: three faces, crystalline facets on each, a chipped corner, deterministic sparkle
  c.fillStyle='#eef1f6';rr(c,-12,-22,24,24,3);c.fill();
  c.fillStyle='#ffffff';rr(c,-12,-22,24,9,3);c.fill();
  c.fillStyle='#c8cdd6';c.beginPath();c.moveTo(12,-22);c.lineTo(12,2);c.lineTo(6,5);c.lineTo(6,-19);c.closePath();c.fill();
  c.save();c.globalAlpha=.5;c.strokeStyle='#d8dde6';c.lineWidth=.7;for(let i=0;i<7;i++){const x=-10+dth(sd+i)*20,y=-20+dth(sd+i*3)*20;c.beginPath();c.moveTo(x,y);c.lineTo(x+2+dth(sd+i*5)*3,y+1);c.lineTo(x+1,y+2.5);c.closePath();c.stroke();}c.restore();
  c.fillStyle='#e0e4ea';c.beginPath();c.moveTo(-12,-19);c.lineTo(-9,-22);c.lineTo(-12,-22);c.closePath();c.fill();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.5)';rr(c,-10,-20,8,6,2);c.fill();c.restore();
  pSpeck(c,-10,-20,20,22,14,sd+2,'rgba(255,255,255,1)',.8,1);
 }
 else if(t==='bowl'){
  plShadow(c,0,4,HW*2.2,HH*1.4,.3);
  // a ceramic bowl: a glazed body, a blue banded rim, the inside shaded, a few crumbs
  (function(){const g=c.createLinearGradient(-HW*2,-30,HW*2,0);g.addColorStop(0,'#f6f1e8');g.addColorStop(.5,'#ece6da');g.addColorStop(1,'#c8c0b2');c.fillStyle=g;c.beginPath();c.ellipse(0,-8,HW*2.2,HH*2,0,Math.PI*.95,Math.PI*2.08);c.fill();})();
  c.fillStyle='#bcb4a6';c.beginPath();c.ellipse(0,-10,HW*2.2,HH*1.6,.2,0,7);c.fill();
  (function(){const g=c.createRadialGradient(-HW*.4,-14,2,0,-9,HW*1.9);g.addColorStop(0,'#d8d0c2');g.addColorStop(1,'#8a8276');c.fillStyle=g;c.beginPath();c.ellipse(0,-9,HW*1.9,HH*1.3,.2,0,7);c.fill();})();
  c.strokeStyle='#4a6fb8';c.lineWidth=2;c.beginPath();c.ellipse(0,-10,HW*2.05,HH*1.48,.2,0,7);c.stroke();
  c.strokeStyle='rgba(74,111,184,.6)';c.lineWidth=.9;c.beginPath();c.ellipse(0,-10,HW*1.85,HH*1.3,.2,0,7);c.stroke();
  c.fillStyle='#c9a86a';for(let i=0;i<5;i++){c.beginPath();c.ellipse(-HW*.5+dth(sd+i)*HW,-8+dth(sd+i*3)*4,1.6,1,dth(sd+i*7)*3,0,7);c.fill();} // crumbs
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(-HW,-22,14,5,0,0,7);c.fill();c.restore();
 }
 else if(t==='wall'){
  // sand-castle wall block: damp sand grain, a crenel notch, a pressed shell
  (function(){const g=c.createLinearGradient(0,-22,0,4);g.addColorStop(0,'#eccb8e');g.addColorStop(1,'#c4a266');c.fillStyle=g;c.beginPath();c.moveTo(-HW*.8,-22);c.lineTo(HW*.8,-22);c.lineTo(HW*.6,4);c.lineTo(-HW*.6,4);c.closePath();c.fill();})();
  pSpeck(c,-HW*.75,-20,HW*1.5,22,50,sd,'#8a6a3c',.3,1);pSpeck(c,-HW*.75,-20,HW*1.5,22,25,sd+1,'#fff4d8',.5,1);
  c.fillStyle='#e8c890';c.beginPath();c.ellipse(0,-22,HW*.8,HH*.6,0,0,7);c.fill();
  c.fillStyle='#a8854e';c.beginPath();c.ellipse(0,-22,HW*.5,HH*.36,0,0,7);c.fill();
  c.fillStyle='#c4a266';c.fillRect(-HW*.55,-27,HW*.22,6);c.fillRect(HW*.32,-27,HW*.22,6); // crenel teeth
  c.strokeStyle='rgba(120,90,40,.5)';c.lineWidth=.8;for(let i=0;i<4;i++){c.beginPath();c.ellipse(HW*.25,-8,3+i*1.2,2+i*.8,0,Math.PI,Math.PI*2);c.stroke();} // a pressed shell
  c.save();c.globalAlpha=.35;c.fillStyle='#8a6a3c';c.fillRect(-HW*.6,0,HW*1.2,4);c.restore(); // the damp foot
 }
 else if(t==='bucket'){
  plShadow(c,0,8,HW*1.6,HH*1.2,.3);
  // a red plastic pail: the body, a thick lip, the wire bail, an embossed star, sand inside with grain
  (function(){const g=c.createLinearGradient(-HW*1.6,0,HW*1.6,0);g.addColorStop(0,'#a82a22');g.addColorStop(.4,'#e2483e');g.addColorStop(.55,'#f06a5e');g.addColorStop(1,'#9e2820');c.fillStyle=g;c.beginPath();c.moveTo(-HW*1.6,-56);c.lineTo(HW*1.6,-56);c.lineTo(HW*1.2,6);c.lineTo(-HW*1.2,6);c.closePath();c.fill();})();
  c.save();c.globalAlpha=.3;c.strokeStyle='#ffd0c8';c.lineWidth=1;c.beginPath();c.moveTo(-HW*1.5,-44);c.lineTo(HW*1.5,-44);c.stroke();c.beginPath();c.moveTo(-HW*1.28,-14);c.lineTo(HW*1.28,-14);c.stroke();c.restore(); // moulded ribs
  c.save();c.globalAlpha=.4;c.strokeStyle='#ffb0a0';c.lineWidth=2;c.beginPath();for(let i=0;i<10;i++){const a2=-1.57+i*Math.PI/5,r2=i%2?4:10;c.lineTo(Math.cos(a2)*r2*1.1,-30+Math.sin(a2)*r2);}c.closePath();c.stroke();c.restore(); // embossed star
  c.fillStyle='#f29080';c.beginPath();c.ellipse(0,-56,HW*1.6,HH*1.2,0,0,7);c.fill();
  c.fillStyle='#b83028';c.beginPath();c.ellipse(0,-56,HW*1.42,HH*1.04,0,0,7);c.fill();
  c.fillStyle='#d9b873';c.beginPath();c.ellipse(0,-56,HW*1.28,HH*.92,0,0,7);c.fill();// sand inside
  pSpeck(c,-HW*1.1,-62,HW*2.2,10,30,sd,'#8a6a3c',.4,1);pSpeck(c,-HW*1.1,-62,HW*2.2,10,20,sd+3,'#fff4d8',.6,1);
  c.strokeStyle='#7e221c';c.lineWidth=3;c.beginPath();c.ellipse(0,-60,HW*1.1,HH*2.2,0,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.strokeStyle='#e8ecf0';c.lineWidth=1.2;c.beginPath();c.ellipse(0,-60,HW*1.1,HH*2.2,0,Math.PI*1.1,Math.PI*1.9);c.stroke(); // the wire's highlight
  c.fillStyle='#ffe28a';c.beginPath();c.ellipse(0,-94,7,3,0,0,7);c.fill(); // the grip on the bail
  c.fillStyle='#e8ecf0';for(const q of [[-HW*1.45,-56],[HW*1.45,-56]]){c.beginPath();c.arc(q[0],q[1],2,0,7);c.fill();}
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.3)';c.beginPath();c.ellipse(-HW*.9,-30,5,18,.1,0,7);c.fill();c.restore();
  pSpeck(c,-HW*1.2,-50,HW*2.4,50,16,sd+9,'#ffffff',.35,1.3); // scuffs
 }
 else if(t==='shovel'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;plLimb(c,'#3a7de0',0,-2.5,L*.7,-2.5,7);
  c.save();c.globalAlpha=.35;c.strokeStyle='#1c4a90';c.lineWidth=1;for(let i=1;i<7;i++){const x=L*.08*i;c.beginPath();c.moveTo(x,-5.5);c.lineTo(x,.5);c.stroke();}c.restore(); // grip ribs
  (function(){const g=c.createLinearGradient(L*.7,-12,L*.7,7);g.addColorStop(0,'#ffd24d');g.addColorStop(1,'#d8a018');c.fillStyle=g;c.beginPath();c.moveTo(L*.7,-12);c.lineTo(L,-9);c.lineTo(L+12,-1);c.lineTo(L,7);c.lineTo(L*.7,4);c.closePath();c.fill();})();
  c.fillStyle='#c9920e';c.beginPath();c.moveTo(L,-9);c.lineTo(L+12,-1);c.lineTo(L,7);c.lineTo(L*.92,-1);c.closePath();c.fill();
  c.strokeStyle='rgba(120,80,0,.4)';c.lineWidth=.9;c.beginPath();c.moveTo(L*.72,-2.5);c.lineTo(L+9,-1);c.stroke(); // the blade's spine
  c.fillStyle='#8a8a90';c.beginPath();c.arc(L*.72,-2.5,1.6,0,7);c.fill(); // rivet
  pSpeck(c,L*.75,-8,L*.3,12,10,sd,'#8a6a3c',.5,1); // sand on the blade
  glint(c,L*.85,-5,2);c.fillStyle='#3a7de0';c.beginPath();c.ellipse(-2,-2.5,5,6.5,0,0,7);c.fill();c.fillStyle='#2a5cb0';c.beginPath();c.ellipse(-2,-2.5,2.6,3.6,0,0,7);c.fill();
 }
 else if(t==='rake'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;plLimb(c,'#5aa64a',0,-1,L*.75,-1,6);
  c.save();c.globalAlpha=.35;c.strokeStyle='#2e6a24';c.lineWidth=1;for(let i=1;i<6;i++){c.beginPath();c.moveTo(L*.1*i,-4);c.lineTo(L*.1*i,2);c.stroke();}c.restore();
  c.fillStyle='#e84d3c';rr(c,L*.75,-9,5,18,2);c.fill();c.fillStyle='#b8342a';rr(c,L*.75+1,-8,1.4,16,.6);c.fill();
  for(let i=0;i<5;i++){c.strokeStyle='#e84d3c';c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(L*.75+5,-9+i*4.5);c.lineTo(L*.75+13,-9+i*4.5);c.stroke();c.strokeStyle='rgba(255,200,190,.5)';c.lineWidth=.8;c.beginPath();c.moveTo(L*.75+6,-9.6+i*4.5);c.lineTo(L*.75+12,-9.6+i*4.5);c.stroke();}
  c.fillStyle='#8a8a90';c.beginPath();c.arc(L*.75+2.5,0,1.4,0,7);c.fill();
  glint(c,L*.4,-2,2);
 }
 else if(t==='star'){
  plShadow(c,0,2,22,9,.26);
  // a starfish: the five arms, tubercle bumps down each, a pale underside showing at the tips
  const sp=(oy,sc)=>{c.beginPath();for(let i=0;i<10;i++){const a2=i*Math.PI/5-Math.PI/2,r2=i%2?9*sc:24*sc,px=Math.cos(a2)*r2*1.15,py=Math.sin(a2)*r2*.6;i?c.lineTo(px,py+oy):c.moveTo(px,py+oy);}c.closePath();};
  c.fillStyle='#8a3530';sp(-3,1);c.fill();
  (function(){const g=c.createRadialGradient(LIGHT.x*8,-9,1,0,-7,26);g.addColorStop(0,'#ff8a72');g.addColorStop(.6,'#e2655a');g.addColorStop(1,'#b3493e');c.fillStyle=g;sp(-7,1);c.fill();})();
  c.fillStyle='rgba(255,220,200,.55)';for(let i=0;i<5;i++){const a2=i*2*Math.PI/5-Math.PI/2;for(let k=1;k<5;k++){const r2=k*5;c.beginPath();c.arc(Math.cos(a2)*r2*1.15,-7+Math.sin(a2)*r2*.6,1.1-k*.12,0,7);c.fill();}}
  c.fillStyle='rgba(120,40,30,.5)';for(let i=0;i<5;i++){const a2=i*2*Math.PI/5-Math.PI/2;for(let k=1;k<4;k++){const r2=k*5+2.5;c.beginPath();c.arc(Math.cos(a2+.18)*r2*1.15,-7+Math.sin(a2+.18)*r2*.6,.6,0,7);c.fill();}}
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.25)';sp(-9,.6);c.fill();c.restore();
 }
 else if(t==='dino'){
  plShadow(c,2,3,HW*1.6,HH*1.0,.3);
  // glossy green toy dino: the body, a paler belly, a scaled back, legs with claws, a proper head with an eye and a mouth
  (function(){const g=c.createRadialGradient(LIGHT.x*8,-16,2,-2,-12,20);g.addColorStop(0,'#7ad08a');g.addColorStop(.6,'#4aa65a');g.addColorStop(1,'#2e7040');c.fillStyle=g;c.beginPath();c.ellipse(-4,-14,16,11,0,0,7);c.fill();})();
  c.fillStyle='#a8d8a0';c.beginPath();c.ellipse(-3,-8,11,4.5,0,0,7);c.fill(); // belly
  c.strokeStyle='rgba(40,90,50,.35)';c.lineWidth=.8;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-12+i*6,-7);c.lineTo(-12+i*6,-11);c.stroke();} // belly bands
  plLimb(c,'#3c8a4a',-9,-6,-12,3,4);plLimb(c,'#3c8a4a',3,-6,6,3,4); // legs
  c.fillStyle='#e8f0d8';for(const lx of [-12,6]){for(let k=-1;k<=1;k++){c.beginPath();c.moveTo(lx+k*1.5,3);c.lineTo(lx+k*1.5+.6,5.5);c.lineTo(lx+k*1.5+1.2,3);c.closePath();c.fill();}} // claws
  c.fillStyle='#4aa65a';c.beginPath();c.moveTo(8,-16);c.quadraticCurveTo(22,-22,26,-34);c.quadraticCurveTo(20,-30,12,-24);c.closePath();c.fill();// neck/head
  c.fillStyle='#3c8a4a';c.beginPath();c.ellipse(24,-33,5,3.6,-.4,0,7);c.fill(); // the head
  c.strokeStyle='#1e4a2a';c.lineWidth=.9;c.beginPath();c.moveTo(24,-31);c.lineTo(29,-32.5);c.stroke(); // mouth
  c.fillStyle='#3c8a4a';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-12+i*7,-24);c.lineTo(-9+i*7,-33);c.lineTo(-6+i*7,-24);c.closePath();c.fill();}// back plates
  c.fillStyle='rgba(30,70,40,.35)';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-9.5+i*7,-32);c.lineTo(-7+i*7,-25);c.lineTo(-10+i*7,-25);c.closePath();c.fill();}
  plLimb(c,'#3c8a4a',-16,-4,-26,4,4);// tail
  c.fillStyle='#e8f0d8';for(let i=0;i<3;i++){c.beginPath();c.arc(-12-i*3.5,-11+i*.5,1,0,7);c.fill();} // pale spots
  c.fillStyle='#fff';c.beginPath();c.arc(22,-31,2,0,7);c.fill();c.fillStyle='#143a22';c.beginPath();c.arc(22.4,-31,1.2,0,7);c.fill();
  glint(c,-8,-18,2.4);
 }
 else if(t==='tower'){
  plShadow(c,0,3,HW*1.5,HH*1.0,.3);
  // a moulded sand tower: three tiers with drips down them, a shell on the middle tier, a window notch, grain
  const cols=['#eccb8e','#dcb478','#eccb8e'];
  for(let lv=0;lv<3;lv++){const yy=-lv*16,r=(3-lv)*9;
   (function(){const g=c.createLinearGradient(-r,yy,r,yy);g.addColorStop(0,shade(cols[lv],.78));g.addColorStop(.5,cols[lv]);g.addColorStop(1,shade(cols[lv],.78));c.fillStyle=g;c.beginPath();c.moveTo(-r,yy);c.lineTo(r,yy);c.lineTo(r*.8,yy-13);c.lineTo(-r*.8,yy-13);c.closePath();c.fill();})();
   pSpeck(c,-r*.9,yy-12,r*1.8,12,18,sd+lv*11,'#8a6a3c',.3,1);
   c.save();c.globalAlpha=.35;c.strokeStyle='#a8854e';c.lineWidth=1;for(let i=0;i<3;i++){const x=-r*.6+i*r*.6+(dth(sd+lv+i)-.5)*4;c.beginPath();c.moveTo(x,yy-13);c.lineTo(x+1,yy-4+dth(sd+i*3)*4);c.stroke();}c.restore(); // drips
   c.fillStyle=shade(cols[lv],1.14);c.beginPath();c.ellipse(0,yy-13,r*.8,r*.3,0,0,7);c.fill();
   c.fillStyle=shade(cols[lv],.94);c.beginPath();c.ellipse(0,yy-13,r*.55,r*.2,0,0,7);c.fill();}
  c.fillStyle='#b8925a';c.fillRect(-2.5,-8,5,6); // a window notch
  c.strokeStyle='rgba(120,90,40,.55)';c.lineWidth=.8;for(let i=0;i<4;i++){c.beginPath();c.ellipse(-8,-22,2+i*1.1,1.6+i*.7,0,Math.PI,Math.PI*2);c.stroke();} // a pressed shell
  // flag pin
  c.strokeStyle='#8a6f46';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-46);c.lineTo(0,-54);c.stroke();c.fillStyle='#e2483e';c.beginPath();c.moveTo(0,-54);c.lineTo(8,-52);c.lineTo(0,-49);c.closePath();c.fill();
 }
 else if(t==='shellp'){
  plShadow(c,0,3,14,6,.24);
  // a scallop: ribbed, with a pink nacre wash near the hinge and worn edges
  (function(){const g=c.createLinearGradient(0,-12,0,18);g.addColorStop(0,'#fbf2e4');g.addColorStop(.6,'#efdcc4');g.addColorStop(1,'#d8c2a4');c.fillStyle=g;c.beginPath();c.moveTo(0,4);for(let i=0;i<7;i++){const a2=Math.PI+i/6*Math.PI;c.lineTo(Math.cos(a2)*14,4+Math.sin(a2)*16);}c.closePath();c.fill();})();
  c.save();c.globalAlpha=.35;c.fillStyle='#f0b8c0';c.beginPath();c.ellipse(0,2,7,4,0,0,7);c.fill();c.restore();
  c.strokeStyle='#d0bca0';c.lineWidth=1.4;for(let i=0;i<6;i++){const a2=Math.PI+i/5*Math.PI;c.beginPath();c.moveTo(0,4);c.lineTo(Math.cos(a2)*13,4+Math.sin(a2)*15);c.stroke();}
  c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=.7;for(let i=0;i<6;i++){const a2=Math.PI+(i+.5)/6*Math.PI;c.beginPath();c.moveTo(0,4);c.lineTo(Math.cos(a2)*12,4+Math.sin(a2)*14);c.stroke();}
  c.strokeStyle='rgba(160,130,90,.4)';c.lineWidth=.8;for(let k=1;k<4;k++){c.beginPath();c.arc(0,4,k*4,Math.PI,Math.PI*2);c.stroke();} // growth rings
  c.fillStyle='#c8b090';rr(c,-3,2,6,4,1);c.fill(); // the hinge
  glint(c,-3,-5,2.4);
 }
 else if(t==='lily'){
  // a floating lily pad with a notch and a tiny bud; sits flat on the water
  const r=(p.r2||1.2)*10;
  c.save();c.scale(1,.5);
  c.save();c.globalAlpha=.25;c.strokeStyle='#dff';c.lineWidth=1;c.beginPath();c.arc(1,2,r*1.15,0,7);c.stroke();c.restore(); // the water ring it sits in
  const g=c.createRadialGradient(-r*.3,-r*.3,1,0,0,r);g.addColorStop(0,'#5fb84a');g.addColorStop(1,'#2f7a2a');c.fillStyle=g;
  c.beginPath();c.arc(0,0,r,.5,Math.PI*2-.0);c.lineTo(0,0);c.closePath();c.fill();
  c.strokeStyle='rgba(20,60,20,.35)';c.lineWidth=1;for(let i=0;i<7;i++){const a2=.7+i/7*(6.28-1.4);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a2)*r,Math.sin(a2)*r);c.stroke();}
  c.strokeStyle='rgba(20,60,20,.2)';c.lineWidth=.7;for(let i=0;i<7;i++){const a2=.7+i/7*(6.28-1.4);for(let k=1;k<3;k++){const rr2=r*k/3;c.beginPath();c.moveTo(Math.cos(a2)*rr2,Math.sin(a2)*rr2);c.lineTo(Math.cos(a2+.3)*rr2*1.25,Math.sin(a2+.3)*rr2*1.25);c.stroke();}} // veins branch
  c.strokeStyle='rgba(200,240,160,.5)';c.lineWidth=1.2;c.beginPath();c.arc(0,0,r*.96,.6,Math.PI*1.9);c.stroke(); // the rolled edge
  c.restore();
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.ellipse(-r*.3,-r*.18,r*.4,r*.16,0,0,7);c.fill();c.restore();
  if(Math.abs((p.x+p.y))%3<1){c.fillStyle='#f4d6ec';for(let i=0;i<5;i++){const a2=i/5*6.28;c.beginPath();c.ellipse(r*.2+Math.cos(a2)*2.4,-4+Math.sin(a2)*1.6,2,1.2,a2,0,7);c.fill();}c.fillStyle='#ffe98c';c.beginPath();c.arc(r*.2,-4,1.2,0,7);c.fill();}
 }
 else if(t==='couch'){
  plShadow(c,0,9,HW*2.6,HH*1.6,.3);
  // an upholstered sofa: piping along every edge, tufted buttons in the back, a fabric weave, turned feet
  const col='#6b7fa8';
  box(c,shade(col,.9),0,0,-HW*2.2,-42,HW*4.4,24,8);    // backrest
  c.fillStyle='rgba(30,40,70,.5)';for(let i=0;i<5;i++)for(let j=0;j<2;j++){c.beginPath();c.arc(-HW*1.7+i*HW*.85,-36+j*10,1.4,0,7);c.fill();} // tufts
  c.strokeStyle='rgba(30,40,70,.25)';c.lineWidth=.8;for(let i=0;i<4;i++){c.beginPath();c.moveTo(-HW*1.7+i*HW*.85+1,-36);c.lineTo(-HW*1.7+(i+1)*HW*.85-1,-26);c.moveTo(-HW*1.7+(i+1)*HW*.85-1,-36);c.lineTo(-HW*1.7+i*HW*.85+1,-26);c.stroke();}
  box(c,shade(col,1.06),0,0,-HW*2.5,-34,15,30,7);      // left arm
  box(c,shade(col,1.06),0,0,HW*2.5-15,-34,15,30,7);    // right arm
  box(c,col,0,0,-HW*2.2,-24,HW*4.4,24,8);              // seat base
  box(c,shade(col,1.14),0,0,-HW*1.85,-28,HW*1.75,15,5);// cushion L
  box(c,shade(col,1.14),0,0,HW*0.1,-28,HW*1.75,15,5);  // cushion R
  pStitch(c,[[-HW*1.8,-26],[-HW*.15,-26]],'rgba(255,255,255,.45)',2);pStitch(c,[[HW*.15,-26],[HW*1.8,-26]],'rgba(255,255,255,.45)',2);
  pStitch(c,[[-HW*2.15,-40],[HW*2.15,-40]],'rgba(255,255,255,.35)',2.5); // piping
  pSpeck(c,-HW*2.1,-40,HW*4.2,38,120,sd,'#3a4a70',.12,1); // the weave
  c.fillStyle='#4a3320';for(const fx of [-HW*1.9,HW*1.9-5]){c.fillRect(fx,-2,5,6);c.fillStyle='#6a4a30';c.fillRect(fx,-2,5,2);c.fillStyle='#4a3320';}
 }
 else if(t==='chair'){
  plShadow(c,0,7,HW*1.5,HH*1.2,.3);
  const col='#7e8aa6';
  box(c,shade(col,.9),0,0,-HW*1.1,-40,HW*2.2,22,7);    // backrest
  c.fillStyle='rgba(30,40,70,.5)';for(let i=0;i<3;i++)for(let j=0;j<2;j++){c.beginPath();c.arc(-HW*.6+i*HW*.6,-35+j*10,1.3,0,7);c.fill();}
  box(c,shade(col,1.06),0,0,-HW*1.35,-32,12,26,6);     // left arm
  box(c,shade(col,1.06),0,0,HW*1.35-12,-32,12,26,6);   // right arm
  box(c,col,0,0,-HW*1.1,-22,HW*2.2,22,7);              // seat
  box(c,shade(col,1.14),0,0,-HW*.85,-26,HW*1.7,14,5);  // cushion
  pStitch(c,[[-HW*.8,-24],[HW*.8,-24]],'rgba(255,255,255,.45)',2);
  pSpeck(c,-HW,-38,HW*2,36,60,sd,'#3a4a70',.12,1);
  c.fillStyle='#4a3320';c.fillRect(-HW*.9,-2,4,5);c.fillRect(HW*.9-4,-2,4,5);c.fillStyle='#6a4a30';c.fillRect(-HW*.9,-2,4,1.5);c.fillRect(HW*.9-4,-2,4,1.5);
 }
 else if(t==='table'){
  plShadow(c,0,6,HW*1.8,HH*1.3,.3);
  // a wooden coffee table: turned legs, an apron under the top, grain and a lit bevel
  c.fillStyle='#6e4a28';c.fillRect(-HW*1.3,-14,5,16);c.fillRect(HW*1.3-5,-14,5,16);   // back legs
  c.fillStyle='#5a3c20';c.fillRect(-HW*.7,-12,5,14);c.fillRect(HW*.7-5,-12,5,14);      // front legs
  c.fillStyle='#4a3018';for(const lx of [-HW*.7,HW*.7-5]){c.fillRect(lx,-6,5,1.5);c.fillRect(lx,0,5,1.2);} // turned rings
  c.fillStyle='#7a5230';c.fillRect(-HW*1.5,-15,HW*3,4); // apron
  slab(c,'#9a6a3c',-HW*1.6,-26,HW*3.2,12,5,5);                                          // wooden top
  pGrain(c,-HW*1.5,-25,HW*3,10,5,sd,'#5a3a18',.28);
  c.fillStyle='rgba(60,36,14,.3)';c.beginPath();c.ellipse(-HW*.6,-20,3,1.6,.3,0,7);c.fill(); // a knot
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,235,200,.3)';c.lineWidth=1.2;c.beginPath();c.moveTo(-HW*1.4,-22);c.lineTo(HW*1.4,-22);c.stroke();c.restore();
  c.save();c.globalAlpha=.18;c.fillStyle='#fff';c.beginPath();c.ellipse(HW*.5,-21,6,2.4,0,0,7);c.fill();c.restore(); // a ring mark from a mug
 }
 else if(t==='console'){
  plShadow(c,0,7,HW*2.2,HH*1.4,.3);
  // a low cabinet: door panels with raised mouldings, brass pulls, wood grain, a plinth
  const col='#5a4636';
  slab(c,col,-HW*2.0,-30,HW*4.0,22,6,5);                                  // low cabinet body
  pGrain(c,-HW*1.95,-29,HW*3.9,20,6,sd,'#2e2016',.25);
  for(let i=0;i<3;i++){const dx=-HW*1.8+i*HW*1.25;
   c.fillStyle=shade(col,.8);rr(c,dx,-27,HW*1.05,16,3);c.fill();
   c.strokeStyle='rgba(255,230,200,.18)';c.lineWidth=1;rr(c,dx+2,-25,HW*1.05-4,12,2);c.stroke();
   c.fillStyle='#e0c070';c.beginPath();c.ellipse(dx+HW*1.05-5,-19,2,1.2,0,0,7);c.fill();c.fillStyle='#8a6a2a';c.beginPath();c.arc(dx+HW*1.05-5,-19,.7,0,7);c.fill();}  // pulls
  c.fillStyle='#3a2c20';c.fillRect(-HW*1.9,-2,5,4);c.fillRect(HW*1.9-5,-2,5,4);
  c.fillStyle='#3a2c20';c.fillRect(-HW*2,-8,HW*4,1.5); // plinth line
  pEdge(c,-HW*1.95,-30,HW*1.95,-30,.3,1);
 }
 else if(t==='shelf'){
  plShadow(c,0,5,HW*1.5,HH*1.1,.3);
  const col='#6b4a2c';
  box(c,col,0,0,-HW*1.1,-68,HW*2.2,68,5);                                  // tall body
  pGrain(c,-HW*1.05,-66,HW*.12,64,8,sd,'#3a2410',.3);pGrain(c,HW*.93,-66,HW*.12,64,8,sd+3,'#3a2410',.3); // side stiles
  // deterministic colorful book spines on each shelf (seeded by position so they don't flicker)
  let seed=(((p.x*73856093)^(p.y*19349663))>>>0)||1;const rb=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const bookCols=['#d6543e','#3a7de0','#e0a82a','#5aa64a','#9a5ad0','#e06aa0'];
  for(let s=0;s<4;s++){const sy2=-60+s*15;
   c.fillStyle='rgba(20,10,4,.35)';c.fillRect(-HW*.95,sy2,HW*1.9,2); // the shadow under the shelf above
   c.fillStyle=shade(col,.7);c.fillRect(-HW*.95,sy2+12,HW*1.9,2);          // shelf board
   let bx=-HW*.9;while(bx<HW*.85){const bw=3+rb()*3,bh=9+rb()*3,lean=rb()<.12;const bc2=bookCols[Math.floor(rb()*bookCols.length)];
    c.save();if(lean){c.translate(bx+bw/2,sy2+12);c.rotate(.18);c.translate(-bx-bw/2,-sy2-12);}
    c.fillStyle=bc2;rr(c,bx,sy2+12-bh,bw,bh,1);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.fillRect(bx+.8,sy2+12-bh+2,bw-1.6,.8);c.fillRect(bx+.8,sy2+12-bh+bh*.5,bw-1.6,.6); // spine bands
    c.restore();bx+=bw+1;}
  }
  c.fillStyle='#3a2410';c.fillRect(-HW*1.1,-3,HW*2.2,3); // the kick
  pEdge(c,-HW*1.05,-68,HW*1.05,-68,.28,1);
 }
 else if(t==='lamp'){
  plShadow(c,0,3,12,5,.28);
  // a reading lamp: a weighted base with its switch, the pole, a cord, the shade with ribs and a hot inside
  c.fillStyle='#3a3a40';c.beginPath();c.ellipse(0,0,8,3,0,0,7);c.fill();c.fillStyle='#55555c';c.beginPath();c.ellipse(0,-1.4,8,3,0,0,7);c.fill();
  c.strokeStyle='#2a2a30';c.lineWidth=1.4;c.beginPath();c.moveTo(6,-1);c.quadraticCurveTo(18,2,22,-2);c.stroke(); // cord
  c.fillStyle='#c8a050';c.beginPath();c.ellipse(4,-2.6,1.6,1,0,0,7);c.fill(); // switch
  c.strokeStyle='#9aa0a8';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(0,-2);c.lineTo(0,-52);c.stroke();
  c.strokeStyle='rgba(255,255,255,.4)';c.lineWidth=.8;c.beginPath();c.moveTo(-.8,-4);c.lineTo(-.8,-50);c.stroke();
  c.save();c.globalCompositeOperation='lighter';const lg=c.createRadialGradient(0,-56,2,0,-56,26);lg.addColorStop(0,'rgba(255,236,160,.5)');lg.addColorStop(1,'rgba(255,236,160,0)');c.fillStyle=lg;c.beginPath();c.arc(0,-56,26,0,7);c.fill();c.restore(); // glow
  (function(){const sg=c.createLinearGradient(-13,-58,13,-58);sg.addColorStop(0,'#c8a860');sg.addColorStop(.35,'#fbe9b8');sg.addColorStop(.6,'#f6dca0');sg.addColorStop(1,'#b89050');c.fillStyle=sg;c.beginPath();c.moveTo(-9,-50);c.lineTo(9,-50);c.lineTo(13,-66);c.lineTo(-13,-66);c.closePath();c.fill();})(); // shade
  c.strokeStyle='rgba(120,90,40,.3)';c.lineWidth=.8;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*2.6,-50);c.lineTo(i*3.7,-66);c.stroke();} // ribs
  c.fillStyle='#f6dca0';c.beginPath();c.ellipse(0,-66,13,3,0,0,7);c.fill();
  c.fillStyle='rgba(255,246,200,.85)';c.beginPath();c.ellipse(0,-50,9,2.2,0,0,Math.PI);c.fill(); // the lit rim below
 }
 else if(t==='blocks'){
  // a toy alphabet block: a coloured cube with a bevelled face, a letter, a second face letter, wood at the edges
  const hue=p.hue!=null?p.hue:40;c.rotate((p.rot||0)-0.3);
  const col=`hsl(${hue},65%,55%)`;
  slab(c,col,-12,-24,24,22,7,4);
  c.fillStyle=`hsl(${hue},60%,46%)`;rr(c,-8,-21,16,15,2);c.fill();          // inset face
  c.strokeStyle='rgba(255,240,200,.35)';c.lineWidth=1;rr(c,-9.5,-22.5,19,18,2.5);c.stroke();
  const letters='ABCXYZ';c.fillStyle='rgba(255,255,255,.92)';c.font='bold 13px sans-serif';c.textAlign='center';c.fillText(letters[Math.floor(hue/60)%6]||'A',0,-9);
  c.fillStyle='rgba(255,255,255,.55)';c.font='bold 6px sans-serif';c.save();c.transform(1,.45,0,1,0,0);c.fillText(letters[(Math.floor(hue/60)+2)%6],-3,4);c.restore();c.textAlign='left'; // the side face's letter
  pGrain(c,-12,-2,24,7,3,sd,'#c8a060',.35);
  glint(c,-5,-19,2);
 }
 else if(t==='soccer'){
  // a classic black&white soccer ball: pentagons, the stitch lines between panels, a scuff
  plShadow(c,0,4,26,11,.32);
  plSphere(c,'#f2f2ee',0,-18,23,1,0);
  c.save();c.beginPath();c.arc(0,-18,22.4,0,7);c.clip();
  c.fillStyle='#23262b';
  c.beginPath();for(let i=0;i<5;i++){const a=-1.57+i/5*6.283;c.lineTo(Math.cos(a)*8,-18+Math.sin(a)*8)}c.closePath();c.fill();
  for(let k=0;k<5;k++){const a=-1.57+(k+.5)/5*6.283;const px=Math.cos(a)*20,py=-18+Math.sin(a)*20;
   c.beginPath();for(let i=0;i<5;i++){const b2=a+i/5*6.283;c.lineTo(px+Math.cos(b2)*6.5,py+Math.sin(b2)*6.5)}c.closePath();c.fill();}
  c.strokeStyle='rgba(60,64,70,.45)';c.lineWidth=.9;for(let k=0;k<5;k++){const a=-1.57+k/5*6.283,a2=-1.57+(k+.5)/5*6.283;c.beginPath();c.moveTo(Math.cos(a)*8,-18+Math.sin(a)*8);c.lineTo(Math.cos(a2)*14,-18+Math.sin(a2)*14);c.stroke();} // seams
  c.save();c.globalAlpha=.25;c.fillStyle='#8a7a60';c.beginPath();c.ellipse(9,-4,7,3,.4,0,7);c.fill();c.restore(); // a grass scuff
  c.restore();
  gloss(c,-8,-27,5,3);glint(c,-6,-26,2.2);
 }
 else if(t==='gnome'){
  // a cheery garden gnome: blue coat with a belt and buckle, hands on the belly, boots, a mouth under the beard, a bushy brow
  plShadow(c,0,3,17,8,.3);
  (function(){const g=c.createLinearGradient(-12,-24,12,0);g.addColorStop(0,'#4a6fd0');g.addColorStop(.5,'#3a5cb8');g.addColorStop(1,'#28407e');c.fillStyle=g;
   c.beginPath();c.moveTo(-11,2);c.quadraticCurveTo(-13,-22,0,-24);c.quadraticCurveTo(13,-22,11,2);c.quadraticCurveTo(0,7,-11,2);c.closePath();c.fill();})();
  c.fillStyle='#2c2c30';c.fillRect(-11,-6,22,3);c.fillStyle='#e0c060';rr(c,-2.5,-7,5,5,.8);c.fill();c.fillStyle='#2c2c30';c.fillRect(-1.2,-5.8,2.4,2.6); // belt and buckle
  c.fillStyle='#e8b590';c.beginPath();c.ellipse(-5,-9,3,2.4,.3,0,7);c.fill();c.beginPath();c.ellipse(5,-9,3,2.4,-.3,0,7);c.fill(); // hands
  c.fillStyle='#3a2a1a';c.beginPath();c.ellipse(-5,4,4,2,0,0,7);c.fill();c.beginPath();c.ellipse(5,4,4,2,0,0,7);c.fill(); // boots
  c.fillStyle='#f6efe2';c.beginPath();c.moveTo(-8,-22);c.quadraticCurveTo(0,-12,8,-22);c.quadraticCurveTo(6,-8,0,-6);c.quadraticCurveTo(-6,-8,-8,-22);c.closePath();c.fill(); // beard
  c.strokeStyle='rgba(200,190,170,.6)';c.lineWidth=.7;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*2,-18);c.quadraticCurveTo(i*2.4,-12,i*1.4,-8);c.stroke();} // beard strands
  c.fillStyle='#e8b590';c.beginPath();c.ellipse(0,-25,6.5,5.5,0,0,7);c.fill();               // face
  c.fillStyle='#c86a5a';c.beginPath();c.ellipse(0,-20.5,2.2,1,0,0,Math.PI);c.fill(); // mouth
  c.fillStyle='#d98a70';c.beginPath();c.arc(0,-23.5,1.8,0,7);c.fill();                       // nose
  c.fillStyle='#e8a080';c.beginPath();c.arc(-4.5,-23,1.4,0,7);c.arc(4.5,-23,1.4,0,7);c.fill(); // cheeks
  (function(){const g=c.createLinearGradient(-8,-52,8,-26);g.addColorStop(0,'#ff6a52');g.addColorStop(.5,'#e2483e');g.addColorStop(1,'#a82c26');c.fillStyle=g;
   c.beginPath();c.moveTo(-9,-27);c.quadraticCurveTo(-2,-56,2,-56);c.quadraticCurveTo(9,-46,9,-27);c.quadraticCurveTo(0,-31,-9,-27);c.closePath();c.fill();})(); // hat
  c.fillStyle='#f6efe2';c.beginPath();c.moveTo(-8,-28);c.quadraticCurveTo(-4,-30,-1,-28.5);c.quadraticCurveTo(-4,-27,-8,-28);c.closePath();c.fill();c.beginPath();c.moveTo(8,-28);c.quadraticCurveTo(4,-30,1,-28.5);c.quadraticCurveTo(4,-27,8,-28);c.closePath();c.fill(); // brows
  c.fillStyle='#2c2c30';c.beginPath();c.arc(-2.6,-26.5,.9,0,7);c.arc(2.6,-26.5,.9,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.arc(-2.9,-26.8,.3,0,7);c.arc(2.3,-26.8,.3,0,7);c.fill();
  gloss(c,-4,-46,3,5);glint(c,-4,-30,1.6);
 }
 else if(t==='wcan'){
  // a moulded green watering can: rivets on the seam, the bail, a drip from the rose, a moulded label
  plShadow(c,2,4,34,11,.3);
  (function(){const g=c.createLinearGradient(-18,0,18,0);g.addColorStop(0,'#2e7a3c');g.addColorStop(.45,'#54ac5e');g.addColorStop(.6,'#66c26e');g.addColorStop(1,'#25612f');c.fillStyle=g;
   c.beginPath();c.moveTo(-17,2);c.lineTo(-15,-34);c.lineTo(15,-34);c.lineTo(17,2);c.quadraticCurveTo(0,8,-17,2);c.closePath();c.fill();})();
  c.save();c.globalAlpha=.3;c.strokeStyle='#1a4a24';c.lineWidth=1;for(const yy of [-26,-12]){c.beginPath();c.moveTo(-15.5,yy);c.lineTo(15.5,yy);c.stroke();}c.restore(); // moulded bands
  c.fillStyle='rgba(230,240,225,.5)';c.font='bold 5px sans-serif';c.fillText('2 GAL',-7,-17);
  c.fillStyle='#3f9450';c.beginPath();c.ellipse(0,-34,15,5.5,0,0,7);c.fill();
  c.fillStyle='#1f4a26';c.beginPath();c.ellipse(0,-34,10,3.6,0,0,7);c.fill();
  plLimb(c,'#2e7a3c',-15,-22,-36,-40,6);                       // spout
  c.fillStyle='#54ac5e';c.beginPath();c.ellipse(-37,-41,5,4,-.5,0,7);c.fill(); // rose
  c.fillStyle='#1f4a26';for(let i=0;i<7;i++){const a=i/7*6.28;c.beginPath();c.arc(-37+Math.cos(a)*2.4,-41+Math.sin(a)*2,.7,0,7);c.fill();}
  c.fillStyle='rgba(150,210,240,.75)';c.beginPath();c.ellipse(-40,-35,1.2,2,0,0,7);c.fill(); // a drip
  c.strokeStyle='#2e7a3c';c.lineWidth=4.5;c.lineCap='round';c.beginPath();c.moveTo(8,-36);c.quadraticCurveTo(26,-46,16,-22);c.stroke(); // handle
  c.strokeStyle='rgba(255,255,255,.3)';c.lineWidth=1.2;c.beginPath();c.moveTo(8,-37);c.quadraticCurveTo(25,-46,16,-24);c.stroke();
  c.strokeStyle='#2e7a3c';c.lineWidth=4;c.beginPath();c.moveTo(-8,-36);c.quadraticCurveTo(0,-50,10,-37);c.stroke(); // bail
  c.fillStyle='#c8d8c8';for(const q of [[-14,-30],[-14,-4],[14,-30],[14,-4]]){c.beginPath();c.arc(q[0],q[1],1.1,0,7);c.fill();} // rivets
  gloss(c,-8,-26,4,7);
 }
 else if(t==='snail'){
  // a little garden snail: a slime trail, a banded shell, a textured foot
  plShadow(c,0,3,13,5,.24);
  c.save();c.globalAlpha=.3;c.fillStyle='#e8f0e0';c.beginPath();c.moveTo(-14,3);c.quadraticCurveTo(-24,4,-30,2);c.quadraticCurveTo(-24,6,-14,5);c.closePath();c.fill();c.restore(); // the trail
  c.fillStyle='#b9a06a';c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(-2,-2,10,0);c.quadraticCurveTo(14,2,10,4);c.quadraticCurveTo(-6,6,-14,2);c.closePath();c.fill(); // body
  pSpeck(c,-12,-1,22,5,20,sd,'#8a7040',.4,1);
  c.strokeStyle='#b9a06a';c.lineWidth=2;c.lineCap='round';c.beginPath();c.moveTo(9,-1);c.lineTo(13,-8);c.moveTo(11,-1);c.lineTo(16,-6);c.stroke(); // eye stalks
  c.fillStyle='#6e4d2c';c.beginPath();c.arc(13,-8,1.1,0,7);c.arc(16,-6,1.1,0,7);c.fill();
  (function(){const g=c.createRadialGradient(-6,-9,1,-4,-6,10);g.addColorStop(0,'#d8a468');g.addColorStop(1,'#8a5a30');c.fillStyle=g;c.beginPath();c.arc(-4,-6,9,0,7);c.fill();})();
  c.strokeStyle='rgba(90,58,28,.75)';c.lineWidth=1.6;c.beginPath();
  for(let a=0;a<12;a+=.3){const rr2=1+a*.62;c.lineTo(-4+Math.cos(a)*rr2,-6+Math.sin(a)*rr2*.9)}c.stroke();
  c.strokeStyle='rgba(60,36,14,.5)';c.lineWidth=.7;for(let k=0;k<6;k++){const a=k*1.1;c.beginPath();c.moveTo(-4+Math.cos(a)*3,-6+Math.sin(a)*2.7);c.lineTo(-4+Math.cos(a)*9,-6+Math.sin(a)*8.6);c.stroke();} // growth bands
  glint(c,-7,-10,1.8);
 }
 else if(t==='rack'){
  // a wire dish rack holding a row of leaning plates (line blocker): more wires, a drip tray, rimmed plates
  const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;
  plShadow(c,L*.5,4,L*.62,10,.28);
  c.fillStyle='rgba(200,206,214,.55)';rr(c,-2,-2,L+4,8,2);c.fill(); // drip tray
  c.strokeStyle='#c4c8ce';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(0,2);c.lineTo(L,2);c.moveTo(0,-8);c.lineTo(L,-8);c.stroke();          // rails
  for(let i=0;i<=6;i++){const x=i/6*L;c.beginPath();c.moveTo(x,4);c.lineTo(x,-26);c.stroke();} // wires
  c.lineWidth=1.4;for(let i=0;i<6;i++){const x=(i+.5)/6*L;c.beginPath();c.moveTo(x,3);c.lineTo(x,-22);c.stroke();} // the thinner wires between
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,255,255,.5)';c.lineWidth=1.2;c.beginPath();c.moveTo(0,-9);c.lineTo(L,-9);c.stroke();c.restore();
  const np=Math.max(3,Math.round(p.len)+1);
  for(let i=0;i<np;i++){const x=(i+.5)/np*L;
   (function(){const g=c.createLinearGradient(x-9,0,x+9,0);g.addColorStop(0,'#c9cdd4');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#b8bcc4');c.fillStyle=g;
    c.beginPath();c.ellipse(x,-16,9,15,-.12,0,7);c.fill();})();
   c.strokeStyle='#4a6fb8';c.lineWidth=1.2;c.beginPath();c.ellipse(x,-16,7.6,13,-.12,0,7);c.stroke(); // a blue rim band
   c.strokeStyle='#aab0b8';c.lineWidth=1.4;c.beginPath();c.ellipse(x,-16,5.4,9.6,-.12,0,7);c.stroke();
  }
  glint(c,L*.3,-27,2);
 }
 else if(t==='plate'){
  // a short stack of dinner plates: a blue rim pattern on each, the stack's shadow between them
  plShadow(c,0,3,25,9,.28);
  for(let s2=0;s2<2;s2++){const yy=-4-s2*7;
   (function(){const g=c.createLinearGradient(-24,yy,24,yy);g.addColorStop(0,'#c9cdd4');g.addColorStop(.5,'#ffffff');g.addColorStop(1,'#b8bcc4');c.fillStyle=g;
    c.beginPath();c.ellipse(0,yy,24,9.5,0,0,7);c.fill();})();
   c.strokeStyle='#4a6fb8';c.lineWidth=1.6;c.beginPath();c.ellipse(0,yy,21.5,8.4,0,0,7);c.stroke();
   c.strokeStyle='rgba(74,111,184,.5)';c.lineWidth=.8;c.beginPath();c.ellipse(0,yy,19.5,7.6,0,0,7);c.stroke();
   c.strokeStyle='#b0b6be';c.lineWidth=1.4;c.beginPath();c.ellipse(0,yy-1,15,5.6,0,0,7);c.stroke();
   c.save();c.globalAlpha=.3;c.fillStyle='#6a7078';c.beginPath();c.ellipse(0,yy+2,23,8,0,0,Math.PI);c.fill();c.restore();
  }
  c.fillStyle='#eef1f5';c.beginPath();c.ellipse(0,-12,15,5.4,0,0,7);c.fill();
  c.fillStyle='#4a6fb8';for(let i=0;i<8;i++){const a=i/8*6.28;c.beginPath();c.ellipse(Math.cos(a)*12,-12+Math.sin(a)*4.3,1.4,.8,a,0,7);c.fill();} // a leaf motif round the top plate
  gloss(c,-8,-14,4,2.2);
 }
 else if(t==='mug'){
  // a big glossy mug (per-map hue): a real handle with a hole, a printed motif, a coffee ring on the lip
  const hue=p.hue!=null?p.hue:16;
  plShadow(c,1,3,19,8,.3);
  (function(){const g=c.createLinearGradient(-15,0,15,0);g.addColorStop(0,`hsl(${hue},62%,38%)`);g.addColorStop(.42,`hsl(${hue},68%,58%)`);g.addColorStop(.58,`hsl(${hue},72%,66%)`);g.addColorStop(1,`hsl(${hue},60%,33%)`);c.fillStyle=g;rr(c,-15,-38,30,40,5);c.fill();})();
  c.strokeStyle=`hsl(${hue},55%,42%)`;c.lineWidth=6;c.beginPath();c.arc(19,-20,8,-1.3,1.3);c.stroke(); // handle
  c.strokeStyle=`hsl(${hue},65%,62%)`;c.lineWidth=2;c.beginPath();c.arc(18.5,-20.5,8,-1.2,.6);c.stroke();
  c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(-3,-20,6,0,7);c.fill();c.fillStyle=`hsl(${hue},60%,45%)`;c.font='bold 8px sans-serif';c.textAlign='center';c.fillText('#1',-3,-17);c.textAlign='left'; // motif
  c.fillStyle=`hsl(${hue},60%,70%)`;c.beginPath();c.ellipse(0,-38,15,5.6,0,0,7);c.fill();
  c.fillStyle='#3a2c20';c.beginPath();c.ellipse(0,-38,12,4.2,0,0,7);c.fill();               // coffee
  c.strokeStyle='rgba(120,80,40,.55)';c.lineWidth=1;c.beginPath();c.ellipse(0,-37.5,11,3.6,0,0,7);c.stroke(); // the ring on the inside wall
  c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(-4,-39,4,1.2,0,0,7);c.fill(); // the coffee's reflection
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';rr(c,-12,-35,3.5,33,1.6);c.fill();c.restore();
  c.fillStyle='rgba(0,0,0,.2)';c.fillRect(-14,-3,28,2); // the foot's AO
 }
 else if(t==='salt'){
  // a glass salt shaker with a chrome cap: a screw thread, cap holes, salt grain, a label band
  plShadow(c,0,3,12,5,.26);
  (function(){const g=c.createLinearGradient(-9,0,9,0);g.addColorStop(0,'rgba(210,222,232,.85)');g.addColorStop(.5,'rgba(250,253,255,.9)');g.addColorStop(1,'rgba(190,202,214,.85)');c.fillStyle=g;
   c.beginPath();c.moveTo(-9,2);c.quadraticCurveTo(-10,-18,-6,-26);c.lineTo(6,-26);c.quadraticCurveTo(10,-18,9,2);c.quadraticCurveTo(0,6,-9,2);c.closePath();c.fill();})();
  c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(0,3,8,0);c.lineTo(7,-8);c.quadraticCurveTo(0,-5,-7,-8);c.closePath();c.fill(); // salt inside
  pSpeck(c,-7,-8,14,8,18,sd,'#d0d8e0',.6,1);
  c.strokeStyle='rgba(120,140,160,.35)';c.lineWidth=.8;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-6.5,-24+i*1.8);c.lineTo(6.5,-24+i*1.8);c.stroke();} // thread
  c.fillStyle='rgba(74,111,184,.6)';c.fillRect(-8.5,-14,17,3);c.fillStyle='rgba(255,255,255,.7)';c.font='bold 3.5px sans-serif';c.fillText('SALT',-4,-11.6); // label band
  (function(){const g=c.createLinearGradient(-7,-38,7,-26);g.addColorStop(0,'#9aa0a8');g.addColorStop(.5,'#f2f6fa');g.addColorStop(1,'#8a9098');c.fillStyle=g;rr(c,-7,-38,14,12,4);c.fill();})();
  c.fillStyle='#5a6068';for(let i=0;i<7;i++){const a=i/7*6.28;c.beginPath();c.arc(Math.cos(a)*3.2,-33+Math.sin(a)*2,.8,0,7);c.fill();}c.beginPath();c.arc(0,-33,.8,0,7);c.fill();
  glint(c,-4,-20,1.8);glint(c,-3,-36,1.2);
 }
 else if(t==='toaster'){
  // a rounded chrome two-slice toaster: reflections, a crumb tray, a browning dial, a cord
  plShadow(c,2,4,30,10,.3);
  c.strokeStyle='#2a2a30';c.lineWidth=1.6;c.beginPath();c.moveTo(24,-2);c.quadraticCurveTo(36,0,40,-4);c.stroke(); // cord
  (function(){const g=c.createLinearGradient(-26,0,26,0);g.addColorStop(0,'#8a9098');g.addColorStop(.35,'#e8ecf2');g.addColorStop(.5,'#ffffff');g.addColorStop(.65,'#d2d8e0');g.addColorStop(1,'#787e86');c.fillStyle=g;
   c.beginPath();c.moveTo(-26,2);c.lineTo(-26,-30);c.quadraticCurveTo(-26,-44,-12,-44);c.lineTo(12,-44);c.quadraticCurveTo(26,-44,26,-30);c.lineTo(26,2);c.quadraticCurveTo(0,7,-26,2);c.closePath();c.fill();})();
  c.save();c.globalAlpha=.18;c.fillStyle='#3a5070';c.beginPath();c.moveTo(-20,-4);c.lineTo(-4,-36);c.lineTo(2,-36);c.lineTo(-14,-4);c.closePath();c.fill();c.restore(); // a reflection of the room
  c.fillStyle='#3a3e44';rr(c,-17,-44,14,5,2.4);c.fill();rr(c,3,-44,14,5,2.4);c.fill(); // slots
  c.fillStyle='#d8b878';c.beginPath();c.moveTo(-14,-44);c.quadraticCurveTo(-10,-52,-6,-44);c.closePath();c.fill(); // toast peeking
  c.fillStyle='#b8905a';c.beginPath();c.moveTo(-13,-44);c.quadraticCurveTo(-10,-49,-7,-44);c.closePath();c.fill();
  c.fillStyle='#c4c8ce';rr(c,-30,-22,5,10,2);c.fill();c.fillStyle='#8a9098';rr(c,-30,-22,5,2,1);c.fill();                                   // lever
  c.fillStyle='#e2483e';c.beginPath();c.arc(18,-8,2.6,0,7);c.fill();c.fillStyle='#5a1a14';c.beginPath();c.arc(18,-8,1,0,7);c.fill();                     // knob
  c.strokeStyle='rgba(60,60,70,.5)';c.lineWidth=.8;for(let i=0;i<5;i++){const a=-2.3+i*.55;c.beginPath();c.moveTo(18+Math.cos(a)*4,-8+Math.sin(a)*4);c.lineTo(18+Math.cos(a)*5.2,-8+Math.sin(a)*5.2);c.stroke();} // dial ticks
  c.fillStyle='#5a5e64';c.fillRect(-22,-2,44,1.6); // crumb tray
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.55)';rr(c,-20,-40,4,36,2);c.fill();c.restore();
 }
 else if(t==='beachball'){
  // a big striped inflatable beach ball: the seams between panels, the valve, a top cap
  plShadow(c,0,5,27,11,.32);
  plSphere(c,'#f4f1ea',0,-22,25,1,0);
  c.save();c.beginPath();c.arc(0,-22,24.4,0,7);c.clip();
  const cols=['#e2483e','#ffd23f','#2f9e4f','#3a6fd8'];
  for(let i=0;i<4;i++){c.fillStyle=cols[i];c.beginPath();c.moveTo(0,-46);
   c.quadraticCurveTo((i-1.5)*26,-22,0,2);c.quadraticCurveTo((i-2.5)*26,-22,0,-46);c.closePath();c.globalAlpha=.85;c.fill();}
  c.globalAlpha=.5;c.strokeStyle='rgba(60,40,30,.6)';c.lineWidth=.8;for(let i=0;i<5;i++){c.beginPath();c.moveTo(0,-46);c.quadraticCurveTo((i-2.5)*26,-22,0,2);c.stroke();} // seams
  c.globalAlpha=1;c.restore();
  c.fillStyle='#f4f1ea';c.beginPath();c.arc(0,-46,3.2,0,7);c.fill();
  c.fillStyle='#d8d0c0';c.beginPath();c.ellipse(8,-4,2.6,1.4,0,0,7);c.fill();c.fillStyle='#f4f1ea';c.beginPath();c.ellipse(8,-4.6,2,1,0,0,7);c.fill(); // the valve
  gloss(c,-9,-32,6,4);glint(c,-7,-31,2.4);
 }
 else if(t==='dumptruck'){
  // a chunky yellow toy dump truck: the tipper with its ribs and ram, a grille, headlights, hub caps, a load with grain
  plShadow(c,2,4,40,12,.32);
  (function(){const g=c.createLinearGradient(-6,-40,-6,-6);g.addColorStop(0,'#ffd54a');g.addColorStop(.6,'#f2b830');g.addColorStop(1,'#c08a18');c.fillStyle=g;   // tipper bed
   c.beginPath();c.moveTo(-40,-34);c.lineTo(4,-30);c.lineTo(2,-8);c.lineTo(-34,-10);c.closePath();c.fill();})();
  c.strokeStyle='rgba(120,80,10,.4)';c.lineWidth=1;for(let i=1;i<5;i++){const x=-40+i*9;c.beginPath();c.moveTo(x,-34+(i*9/44)*4);c.lineTo(x+1.5,-10+(i*9/44)*2);c.stroke();} // ribs
  c.fillStyle='#c08a18';c.beginPath();c.moveTo(-40,-34);c.lineTo(-36,-38);c.lineTo(6,-34);c.lineTo(4,-30);c.closePath();c.fill();
  c.fillStyle='#8a6a3c';c.beginPath();c.ellipse(-18,-30,14,4,-.06,0,7);c.fill();          // sand load
  pSpeck(c,-30,-33,26,6,20,sd,'#fff0d0',.5,1);
  c.fillStyle='#7a7e86';rr(c,-2,-22,5,12,1.5);c.fill();c.fillStyle='#b8bcc4';rr(c,-1.5,-22,2,12,1);c.fill(); // the ram
  (function(){const g=c.createLinearGradient(6,-36,6,-8);g.addColorStop(0,'#ff8a3c');g.addColorStop(.55,'#e86a1e');g.addColorStop(1,'#a8480e');c.fillStyle=g;    // cab
   rr(c,6,-36,26,26,5);c.fill();})();
  c.fillStyle='#bfe3ef';rr(c,11,-32,15,10,3);c.fill();c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(12,-31);c.lineTo(18,-31);c.lineTo(13,-23);c.closePath();c.fill(); // windshield
  c.fillStyle='#3a3e44';rr(c,24,-18,8,6,1.5);c.fill();c.strokeStyle='#8a8e94';c.lineWidth=.8;for(let i=0;i<3;i++){c.beginPath();c.moveTo(25,-17+i*2);c.lineTo(31,-17+i*2);c.stroke();} // grille
  c.fillStyle='#fff2a0';c.beginPath();c.arc(31,-22,1.6,0,7);c.fill(); // headlight
  c.fillStyle='#8a8e94';rr(c,22,-11,12,3,1);c.fill(); // bumper
  c.fillStyle='#23262b';for(const wx of [-26,-6,18]){c.beginPath();c.ellipse(wx,-4,8,7,0,0,7);c.fill();c.fillStyle='#4a4e54';c.beginPath();c.ellipse(wx,-4.6,4,3.4,0,0,7);c.fill();c.fillStyle='#8a8e94';c.beginPath();c.ellipse(wx,-4.6,1.6,1.4,0,0,7);c.fill();c.strokeStyle='rgba(120,124,130,.5)';c.lineWidth=.8;c.beginPath();c.ellipse(wx,-4,6.2,5.4,0,0,7);c.stroke();c.fillStyle='#23262b';}
  glint(c,14,-30,2.2);gloss(c,-24,-34,5,2.4);
 }
 else if(t==='keep'){
  // the grand castle keep: a moulded sand fortress with pressed brick courses, windows, more crenellations, a studded gate
  plShadow(c,0,4,HW*1.9,HH*1.3,.32);
  const cols=['#eccb8e','#e2bd80','#d8b070'];
  for(let lv=0;lv<3;lv++){const yy=-lv*26,r0=(3.4-lv*.8)*13;
   (function(){const g=c.createLinearGradient(-r0,yy,r0,yy);g.addColorStop(0,shade(cols[lv],.74));g.addColorStop(.5,cols[lv]);g.addColorStop(1,shade(cols[lv],.74));c.fillStyle=g;
    c.beginPath();c.moveTo(-r0,yy);c.lineTo(r0,yy);c.lineTo(r0*.84,yy-24);c.lineTo(-r0*.84,yy-24);c.closePath();c.fill();})();
   c.save();c.globalAlpha=.22;c.strokeStyle='#8a6a3c';c.lineWidth=.8;
   for(let j=1;j<4;j++){const y2=yy-j*6,w2=r0*(1-j*.04);c.beginPath();c.moveTo(-w2,y2);c.lineTo(w2,y2);c.stroke();
    for(let i=0;i<6;i++){const x=-w2+(i+(j%2?.5:0))*w2*2/6;c.beginPath();c.moveTo(x,y2);c.lineTo(x,y2+6);c.stroke();}}c.restore(); // pressed brick courses
   pSpeck(c,-r0*.9,yy-22,r0*1.8,22,30,sd+lv*7,'#8a6a3c',.25,1);
   c.fillStyle='#8a6a3c';if(lv<2){c.fillRect(-r0*.55,yy-16,4,7);c.fillRect(r0*.55-4,yy-16,4,7);} // windows
   c.fillStyle=shade(cols[lv],1.12);c.beginPath();c.ellipse(0,yy-24,r0*.84,r0*.3,0,0,7);c.fill();
   // crenellations along the tier rim
   c.fillStyle=shade(cols[lv],.9);
   for(let i=-3;i<=3;i++){const bx=i*r0*.26;c.fillRect(bx-2.8,yy-24-7,5.6,7);}
  }
  // gate arch + door
  c.fillStyle='#6e4d2c';c.beginPath();c.moveTo(-9,0);c.lineTo(-9,-16);c.quadraticCurveTo(0,-26,9,-16);c.lineTo(9,0);c.closePath();c.fill();
  c.strokeStyle='#4a3018';c.lineWidth=1.4;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*3.4,-1);c.lineTo(i*3.4,-17);c.stroke();}
  c.fillStyle='#8a8a90';for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){c.beginPath();c.arc(i*5,-4-j*5,.8,0,7);c.fill();} // door studs
  c.strokeStyle='#5a4a3a';c.lineWidth=1;c.beginPath();c.moveTo(-11,-12);c.lineTo(-11,-2);c.moveTo(11,-12);c.lineTo(11,-2);c.stroke(); // hinges
  // pennant
  c.strokeStyle='#8a6f46';c.lineWidth=2;c.beginPath();c.moveTo(0,-76);c.lineTo(0,-92);c.stroke();
  c.fillStyle='#e2483e';c.beginPath();c.moveTo(0,-92);c.lineTo(14,-88);c.lineTo(0,-84);c.closePath();c.fill();
  // sandy speckle (deterministic since v109)
  pSpeck(c,-35,-70,70,70,40,sd,'rgba(255,240,210,1)',.3,1.2);pSpeck(c,-35,-70,70,70,30,sd+2,'rgba(120,90,44,1)',.25,1.2);
  gloss(c,-14,-58,4,6);
 }
 else if(t==='slipper'){
  // a plush house slipper: a stitched sole edge, a fleece lining, deterministic fuzz
  plShadow(c,0,3,28,9,.28);
  (function(){const g=c.createLinearGradient(-28,0,28,0);g.addColorStop(0,'#b86a8a');g.addColorStop(.5,'#d98aa8');g.addColorStop(1,'#a05a78');c.fillStyle=g;
   c.beginPath();c.moveTo(-28,-4);c.quadraticCurveTo(-30,-14,-18,-15);c.lineTo(16,-13);c.quadraticCurveTo(30,-11,28,-2);c.quadraticCurveTo(26,4,12,5);c.lineTo(-16,4);c.quadraticCurveTo(-28,3,-28,-4);c.closePath();c.fill();})();
  c.fillStyle='#8a5070';c.beginPath();c.moveTo(-27,-2);c.quadraticCurveTo(-26,5,-16,5.5);c.lineTo(12,6.5);c.quadraticCurveTo(26,5.5,28,-1);c.quadraticCurveTo(26,4,12,5);c.lineTo(-16,4);c.quadraticCurveTo(-28,3,-28,-4);c.closePath();c.fill(); // sole
  pStitch(c,[[-26,2],[-16,3],[12,4],[26,0]],'rgba(255,230,240,.55)',2);
  c.fillStyle='#8a4a64';c.beginPath();c.ellipse(12,-8,15,9,-.12,0,7);c.fill();            // opening
  c.fillStyle='#f2d8e2';c.beginPath();c.ellipse(12,-9.4,13,7,-.12,0,7);c.fill();          // fleece lining
  c.save();c.globalAlpha=.55;c.strokeStyle='#f2d8e2';c.lineWidth=1;                        // fuzz
  for(let i=0;i<26;i++){const a=dth(sd+i)*6.28,px=-6+Math.cos(a)*22,py=-6+Math.sin(a)*8;c.beginPath();c.moveTo(px,py);c.lineTo(px+(dth(sd+i*3)-.5)*3,py-2-dth(sd+i*5)*2);c.stroke();}c.restore();
  c.save();c.globalAlpha=.5;c.strokeStyle='#e8c0d0';c.lineWidth=.8;for(let i=0;i<14;i++){const a=dth(sd+40+i)*6.28;c.beginPath();c.moveTo(12+Math.cos(a)*9,-9+Math.sin(a)*5);c.lineTo(12+Math.cos(a)*12,-9+Math.sin(a)*6.5);c.stroke();}c.restore(); // the lining's nap
  gloss(c,-18,-12,4,2);
 }
 else if(t==='remote'){
  // a TV remote dropped on the floor: two button rows, a d-pad, an IR lens, a brand line
  plShadow(c,0,3,22,7,.26);
  c.save();c.rotate(-.32);
  (function(){const g=c.createLinearGradient(0,-9,0,7);g.addColorStop(0,'#3c4046');g.addColorStop(.5,'#23262b');g.addColorStop(1,'#101216');c.fillStyle=g;rr(c,-22,-9,44,16,6);c.fill();})();
  c.fillStyle='#4a2c2c';c.beginPath();c.ellipse(-21,-1,1.4,3,0,0,7);c.fill(); // IR lens
  c.fillStyle='#e2483e';c.beginPath();c.arc(-15,-1,2.6,0,7);c.fill();
  const bcols=['#7a8088','#7a8088','#ffd23f','#7a8088','#5a9ad8','#7a8088'];
  for(let i=0;i<6;i++){c.fillStyle=bcols[i];c.beginPath();c.arc(-7+i*5,-1+(i%2?2.6:-2.6),1.9,0,7);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(-7.5+i*5,-1.5+(i%2?2.6:-2.6),.6,0,7);c.fill();}
  c.fillStyle='#5a5e64';rr(c,13,-5,7,10,2);c.fill();c.fillStyle='#2a2e34';c.beginPath();c.arc(16.5,0,1.5,0,7);c.fill(); // the d-pad
  c.fillStyle='#8a8e94';for(let i=0;i<3;i++)c.fillRect(-19+i*3,4,2,1.2);
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.28)';rr(c,-20,-8,40,3,1.5);c.fill();c.restore();
  c.restore();
 }
 else if(t==='tubrim'){
  // v107: one segment of the bathtub's porcelain rim - a rounded white block with a
  // blue-grey underside, oriented along the ring so the segments read as one lip
  plShadow(c,0,3,HW*.9,HH*.8,.26);
  const a=screenAng(p.a!=null?p.a:0);c.rotate(a);   // p.a is the rim's world tangent at this segment
  (function(){const g=c.createLinearGradient(0,-30,0,4);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#eef3f6');g.addColorStop(1,'#b9c8d2');c.fillStyle=g;rr(c,-15,-30,30,32,9);c.fill();})();
  c.fillStyle='rgba(120,140,155,.35)';rr(c,-15,-6,30,8,4);c.fill();
  c.save();c.globalAlpha=.18;c.strokeStyle='#8aa0b0';c.lineWidth=.8;c.beginPath();c.moveTo(-13,-12);c.lineTo(13,-12);c.stroke();c.restore(); // the glaze's pooled line
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.5)';rr(c,-11,-28,22,5,2.5);c.fill();c.restore();
  glint(c,-7,-24,2.2);
 }
 else if(t==='duck'){
  // v107: the rubber duck, standing in the drained tub - with a wing, a tail, a nostril, and a seam
  plShadow(c,0,3,18,8,.3);c.rotate((p.rot||0)*.4);
  (function(){const g=c.createRadialGradient(-6,-20,2,0,-14,20);g.addColorStop(0,'#fff2a0');g.addColorStop(.5,'#ffd23f');g.addColorStop(1,'#d9a412');c.fillStyle=g;
   c.beginPath();c.ellipse(0,-12,17,11,0,0,7);c.fill();c.beginPath();c.arc(11,-27,8.5,0,7);c.fill();})();
  c.fillStyle='#e8b830';c.beginPath();c.moveTo(-16,-14);c.quadraticCurveTo(-24,-24,-19,-25);c.quadraticCurveTo(-16,-20,-12,-18);c.closePath();c.fill(); // tail
  c.fillStyle='#ff8a3c';c.beginPath();c.moveTo(18,-28);c.lineTo(29,-26);c.lineTo(18,-23);c.closePath();c.fill();
  c.strokeStyle='rgba(180,80,20,.5)';c.lineWidth=.8;c.beginPath();c.moveTo(19,-25.5);c.lineTo(27,-25.8);c.stroke();c.fillStyle='rgba(180,80,20,.6)';c.beginPath();c.arc(20,-27.2,.5,0,7);c.fill(); // beak line and nostril
  c.fillStyle='#23262b';c.beginPath();c.arc(14,-30,1.6,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(13.4,-30.6,.6,0,7);c.fill();
  c.fillStyle='#e8b830';c.beginPath();c.moveTo(-12,-12);c.quadraticCurveTo(-6,-24,4,-16);c.quadraticCurveTo(-2,-8,-12,-12);c.closePath();c.fill(); // the wing
  c.strokeStyle='rgba(180,120,20,.55)';c.lineWidth=1.2;c.beginPath();c.moveTo(-12,-12);c.quadraticCurveTo(-6,-24,4,-16);c.stroke();
  c.strokeStyle='rgba(180,120,20,.35)';c.lineWidth=.8;for(let i=0;i<3;i++){c.beginPath();c.moveTo(-8+i*3,-13-i);c.lineTo(-4+i*3,-10-i*.5);c.stroke();} // feather lines
  c.save();c.globalAlpha=.2;c.strokeStyle='#a07010';c.lineWidth=.7;c.beginPath();c.moveTo(0,-23);c.lineTo(0,-1);c.stroke();c.restore(); // mould seam
  glint(c,-6,-19,2.6);
 }
 else if(t==='tproll'){
  // v107: a toilet roll on its side, the loose end trailing - with a perforation line and layered edge rings
  plShadow(c,0,4,HW*1.5,HH*1.1,.3);
  (function(){const g=c.createLinearGradient(-30,0,30,0);g.addColorStop(0,'#d8d4cc');g.addColorStop(.35,'#ffffff');g.addColorStop(.7,'#f2efe8');g.addColorStop(1,'#bfbab0');c.fillStyle=g;rr(c,-30,-44,60,44,12);c.fill();})();
  c.save();c.globalAlpha=.3;c.strokeStyle='#a8a498';c.lineWidth=.7;c.setLineDash([1.5,2]);c.beginPath();c.moveTo(-20,-42);c.lineTo(-20,-2);c.stroke();c.beginPath();c.moveTo(4,-42);c.lineTo(4,-2);c.stroke();c.setLineDash([]);c.restore(); // perforations
  c.save();c.globalAlpha=.25;c.fillStyle='#8a8478';c.beginPath();c.ellipse(-8,-20,3,1.6,.4,0,7);c.fill();c.restore(); // an embossed quilt mark
  c.fillStyle='#e8e4dc';c.beginPath();c.ellipse(30,-22,8,22,0,0,7);c.fill();
  c.fillStyle='#8c8478';c.beginPath();c.ellipse(30,-22,3.4,11,0,0,7);c.fill();
  c.fillStyle='#6a6458';c.beginPath();c.ellipse(30,-22,2.4,9,0,0,7);c.fill(); // the tube's inside
  c.strokeStyle='rgba(120,112,100,.4)';c.lineWidth=1;for(let i=0;i<5;i++){c.beginPath();c.ellipse(30,-22,4.6+i*.8,13+i*2,0,0,7);c.stroke();}
  c.fillStyle='#faf8f4';c.beginPath();c.moveTo(-30,-2);c.lineTo(-52,4);c.lineTo(-50,10);c.lineTo(-28,2);c.closePath();c.fill();  // the trailing sheet
  c.save();c.globalAlpha=.3;c.fillStyle='#a8a498';c.beginPath();c.moveTo(-40,1);c.lineTo(-41,7.5);c.lineTo(-39,7);c.closePath();c.fill();c.restore(); // a fold
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.45)';rr(c,-22,-42,34,6,3);c.fill();c.restore();
 }
 else if(t==='shampoo'){
  // v107: a tall shampoo bottle with a flip cap - a real label with lines, a fill line seen through the plastic
  plShadow(c,0,3,14,6,.3);const hue=p.hue!=null?p.hue:300;
  (function(){const g=c.createLinearGradient(-13,0,13,0);g.addColorStop(0,`hsl(${hue},55%,34%)`);g.addColorStop(.4,`hsl(${hue},62%,58%)`);g.addColorStop(.6,`hsl(${hue},68%,70%)`);g.addColorStop(1,`hsl(${hue},55%,30%)`);c.fillStyle=g;rr(c,-13,-58,26,58,7);c.fill();})();
  c.save();c.globalAlpha=.25;c.fillStyle='#fff';c.beginPath();c.ellipse(0,-50,10,2.2,0,0,7);c.fill();c.restore(); // the liquid's surface through the wall
  pLabel(c,-9,-42,18,20,sd,'rgba(255,255,255,.88)');
  c.fillStyle=`hsl(${hue},50%,45%)`;rr(c,-7,-38,14,3,1);c.fill();rr(c,-7,-33,10,2,1);c.fill();
  c.fillStyle='#f2f2f0';rr(c,-9,-66,18,10,3);c.fill();c.fillStyle='#d8d8d4';c.fillRect(-9,-60,18,1);c.fillStyle='#c8c8c4';rr(c,-4,-70,8,5,2);c.fill();
  c.fillStyle='#b0b0ac';rr(c,-1.5,-71,3,2,.6);c.fill(); // the cap's nib
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';rr(c,-10,-56,3,50,1.5);c.fill();c.restore();
 }
 else if(t==='soapbar'){
  // v107: a worn bar of soap with suds on it - an embossed name, a worn edge, a wet gleam
  plShadow(c,0,3,24,9,.3);
  (function(){const g=c.createLinearGradient(-22,-18,22,4);g.addColorStop(0,'#fffdf2');g.addColorStop(.5,'#e9e3c2');g.addColorStop(1,'#b8b08a');c.fillStyle=g;c.beginPath();c.ellipse(0,-9,24,12,0,0,7);c.fill();})();
  c.fillStyle='rgba(120,112,80,.3)';c.beginPath();c.ellipse(0,-2,22,5,0,0,7);c.fill();
  c.save();c.globalAlpha=.35;c.strokeStyle='#8a8060';c.lineWidth=.9;c.beginPath();c.ellipse(0,-9,16,7,0,0,7);c.stroke();c.restore();
  c.fillStyle='rgba(120,112,80,.4)';c.font='bold 5px sans-serif';c.textAlign='center';c.fillText('PURE',0,-8);c.textAlign='left'; // embossed
  c.fillStyle='rgba(255,255,255,.85)';for(const q of [[-10,-16,3],[-4,-19,2.2],[6,-17,2.8],[12,-13,1.8],[-14,-11,1.4],[2,-21,1.2]]){c.beginPath();c.arc(q[0],q[1],q[2],0,7);c.fill();}
  c.fillStyle='rgba(255,255,255,.5)';for(const q of [[-10,-16,3],[6,-17,2.8]]){c.beginPath();c.arc(q[0]-q[2]*.35,q[1]-q[2]*.35,q[2]*.35,0,7);c.fill();}
  glint(c,-8,-13,2.4);
 }
 else if(t==='sponge'){
  // v107: a yellow kitchen sponge with a green scouring pad - real pores, a scuffed pad
  plShadow(c,0,3,26,9,.3);
  slab(c,'#3f8a2c',-24,-24,48,12,4,3);
  c.save();c.globalAlpha=.35;c.strokeStyle='#2a6a1c';c.lineWidth=.7;for(let i=0;i<10;i++){c.beginPath();c.moveTo(-22+i*4.6,-23);c.lineTo(-18+i*4.6,-13);c.stroke();}c.restore(); // the pad's fibres
  slab(c,'#f2d24d',-24,-16,48,16,7,3);
  c.fillStyle='rgba(120,90,20,.34)';for(let i=0;i<22;i++){const px=-20+dth(sd+i)*40,py=-14+dth(sd+i*3)*12;c.beginPath();c.ellipse(px,py,1.2+dth(sd+i*7)*1.2,1+dth(sd+i*9)*.8,0,0,7);c.fill();} // pores
  c.fillStyle='rgba(120,90,20,.25)';for(let i=0;i<8;i++){c.fillRect(-22+dth(sd+50+i)*44,-1+dth(sd+60+i)*6,1.5,1.5);} // pores on the edge
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.35)';rr(c,-20,-15,20,3,1.5);c.fill();c.restore();
 }
 else if(t==='plunger'){
  // v107: a plunger standing upright on its rubber cup - a ridged cup, a wooden handle with grain and a worn end
  plShadow(c,0,3,20,8,.3);
  (function(){const g=c.createRadialGradient(-6,-14,2,0,-10,22);g.addColorStop(0,'#e0604a');g.addColorStop(.7,'#9e2c26');g.addColorStop(1,'#5c1712');c.fillStyle=g;c.beginPath();c.ellipse(0,-8,20,10,0,0,7);c.fill();})();
  c.strokeStyle='rgba(60,16,12,.5)';c.lineWidth=.9;for(let i=1;i<4;i++){c.beginPath();c.ellipse(0,-8,20-i*4,10-i*2,0,Math.PI*1.02,Math.PI*1.98);c.stroke();} // ridges
  c.fillStyle='#7a1f1a';c.beginPath();c.ellipse(0,-14,12,5,0,0,7);c.fill();
  c.fillStyle='#5a1410';c.beginPath();c.ellipse(0,-16,6,2.6,0,0,7);c.fill(); // the socket
  plLimb(c,'#c9a06a',0,-16,0,-68,7);
  pGrain(c,-3,-66,6,50,4,sd,'#8a6a40',.35);
  c.fillStyle='#8a6a40';c.beginPath();c.ellipse(0,-68,4.5,2.4,0,0,7);c.fill();
  c.fillStyle='rgba(90,60,30,.45)';c.beginPath();c.ellipse(0,-68,2.4,1.2,0,0,7);c.fill(); // the end grain
  glint(c,-7,-12,2);
 }
 else if(t==='toothbrush'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;
  // v107: a toothbrush lying flat, handle then bristles - grip dots, a neck, two-tone bristles
  (function(){const g=c.createLinearGradient(0,-5,0,5);g.addColorStop(0,'#7fd4ff');g.addColorStop(.5,'#2f9fe0');g.addColorStop(1,'#1c6aa0');c.fillStyle=g;c.beginPath();c.moveTo(0,-5);c.lineTo(L*.55,-5);c.lineTo(L*.7,-3.2);c.lineTo(L*.7,3.2);c.lineTo(L*.55,5);c.lineTo(0,5);c.closePath();c.fill();})();
  c.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<8;i++){c.beginPath();c.arc(L*.08+i*L*.05,(i%2?1.8:-1.8),.9,0,7);c.fill();} // grip dots
  c.fillStyle='#f4f8fb';rr(c,L*.7,-4.5,L*.3,9,3);c.fill();
  for(let i=0;i<7;i++){c.fillStyle=i%2?'#7fc8e8':'#d9e6ee';c.fillRect(L*.72+i*(L*.26/7),-4,1.6,8);}
  c.fillStyle='rgba(255,255,255,.6)';for(let i=0;i<7;i++)c.fillRect(L*.72+i*(L*.26/7),-4,1.6,1.2);
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.5)';rr(c,3,-4,L*.6,2,1);c.fill();c.restore();
 }
 else if(t==='box'){
  // v107: a taped cardboard box - corrugation at the flap edges, flaps, a fragile-style label, tape ends
  plShadow(c,0,5,HW*1.6,HH*1.2,.32);const hue=p.hue!=null?p.hue:8;
  const col=`hsl(${28+hue},45%,58%)`;
  const q=prism(c,col,0,0,HW*1.25,HH*1.25,40,{matte:1});
  for(const s of [1,-1]){const f=wallCorners(q,s);c.save();c.globalAlpha=.16;c.strokeStyle='#4a3018';c.lineWidth=.8;
   for(let i=1;i<9;i++){const p0=qp(f,i/9,.05),p1=qp(f,i/9,.95);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();}c.restore();} // the corrugation showing through
  c.save();c.globalAlpha=.35;c.strokeStyle='#5a3a18';c.lineWidth=1;c.beginPath();c.moveTo(q.W.x,q.W.y);c.lineTo(q.E.x,q.E.y);c.stroke();c.restore(); // the flap join
  c.save();c.globalAlpha=.6;c.strokeStyle='#d8c07a';c.lineWidth=5;c.beginPath();c.moveTo(-HW*1.25*.5,-40-HH*1.25*.5);c.lineTo(HW*1.25*.5,-40+HH*1.25*.5);c.stroke();c.restore(); // packing tape
  c.save();c.globalAlpha=.5;c.strokeStyle='#d8c07a';c.lineWidth=5;c.beginPath();c.moveTo(HW*1.25*.5,-40+HH*1.25*.5);c.lineTo(HW*1.25*.5,-40+HH*1.25*.5+14);c.stroke();c.restore(); // the tape's end down the side
  c.save();c.transform(1,.5,0,1,0,0);pLabel(c,4,-32,16,9,sd);c.fillStyle='rgba(200,40,30,.7)';c.font='bold 4px sans-serif';c.fillText('THIS WAY UP',5,-24);c.restore();
  c.fillStyle='rgba(60,40,20,.5)';c.save();c.transform(1,-.5,0,1,0,0);c.beginPath();c.moveTo(-HW*1.1,-12);c.lineTo(-HW*.7,-12);c.lineTo(-HW*.9,-4);c.closePath();c.fill();c.restore(); // a recycling-style stamp
 }
 else if(t==='trunk'){
  // v107: a steamer trunk - a dark body with brass corners and a domed lid - now with slats, studded straps, a hasp, corner caps
  plShadow(c,0,6,HW*1.9,HH*1.4,.34);
  const q=prism(c,'#5a3a2a',0,0,HW*1.55,HH*1.55,26,{matte:1});
  for(const s of [1,-1]){const f=wallCorners(q,s);c.save();c.globalAlpha=.3;c.strokeStyle='#2e1a10';c.lineWidth=.9;
   for(const v of [.3,.65]){const p0=qp(f,.03,v),p1=qp(f,.97,v);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();}c.restore();
   c.save();c.strokeStyle='#8a6a3a';c.lineWidth=2.2;for(const u of [.3,.7]){const p0=qp(f,u,0),p1=qp(f,u,1);c.beginPath();c.moveTo(p0.x,p0.y);c.lineTo(p1.x,p1.y);c.stroke();pStuds(c,[[p0.x,p0.y],[p1.x,p1.y]],4,'#d8b258',1);}c.restore();} // slats and studded straps
  c.save();c.translate(0,-26);
  (function(){const g=c.createLinearGradient(0,-16,0,4);g.addColorStop(0,'#8a6042');g.addColorStop(1,'#4e3222');c.fillStyle=g;
   c.beginPath();c.moveTo(-HW*1.55,0);c.quadraticCurveTo(-HW*1.55*.2,-HH*1.55-16,HW*1.55,0);c.lineTo(0,HH*1.55);c.closePath();c.fill();})();
  c.save();c.globalAlpha=.25;c.strokeStyle='#2e1a10';c.lineWidth=.8;for(let i=1;i<5;i++){const t2=i/5;c.beginPath();c.moveTo(-HW*1.55*(1-t2)+0,-(HH*1.55+16)*t2*(1-t2)*4*.5);c.lineTo(0,HH*1.55*(1-t2*.3));c.stroke();}c.restore(); // lid slats
  c.strokeStyle='#c9a04a';c.lineWidth=2.2;for(const o of [-.6,0,.6]){c.beginPath();c.moveTo(-HW*1.55*.9+o*HW*1.55*.6,HH*1.55*.1);c.lineTo(o*HW*.4,-HH*1.55*.3-6);c.stroke();
   pStuds(c,[[-HW*1.55*.9+o*HW*1.55*.6,HH*1.55*.1],[o*HW*.4,-HH*1.55*.3-6]],3,'#e6c86a',.9);}
  c.restore();
  c.fillStyle='#d8b258';for(const q2 of [[-HW*1.55+3,-4],[HW*1.55-3,-4],[0,HH*1.55-3],[0,-26-HH*1.55+2]]){c.beginPath();c.arc(q2[0],q2[1],3,0,7);c.fill();c.fillStyle='#8a6a2a';c.beginPath();c.arc(q2[0],q2[1],1.2,0,7);c.fill();c.fillStyle='#d8b258';}
  c.fillStyle='#e6c86a';rr(c,-5,-HH*1.55*.2-16,10,7,1.5);c.fill();c.fillStyle='#4a3010';c.fillRect(-1.2,-HH*1.55*.2-13,2.4,3);
  c.fillStyle='#b89040';rr(c,-3,-HH*1.55*.2-9,6,3,1);c.fill(); // the hasp's loop
  c.save();c.globalAlpha=.5;c.fillStyle='#e8d8b0';c.font='bold 4px sans-serif';c.fillText('PARIS',HW*.35,-14);c.restore(); // a travel sticker
 }
 else if(t==='lampshade'){
  // v107: an old standard lamp, its fringed shade tilted - the fringe as tassels, a pull chain, the bulb's warmth
  plShadow(c,0,3,18,8,.28);
  c.fillStyle='#4a4038';c.beginPath();c.ellipse(0,-2,15,7,0,0,7);c.fill();c.fillStyle='#5a4e44';c.beginPath();c.ellipse(0,-3.5,15,7,0,0,7);c.fill();
  plLimb(c,'#8a7a60',0,-4,0,-52,4);
  c.fillStyle='#a08a60';c.beginPath();c.ellipse(0,-28,3.5,2,0,0,7);c.fill(); // a turned collar
  c.strokeStyle='#c8c0a8';c.lineWidth=.8;c.beginPath();c.moveTo(4,-48);c.lineTo(5,-36);c.stroke();c.fillStyle='#c8c0a8';c.beginPath();c.arc(5,-35,1,0,7);c.fill(); // pull chain
  c.save();c.translate(0,-52);c.rotate(-.12);
  c.save();c.globalCompositeOperation='lighter';const lg=c.createRadialGradient(0,-8,2,0,-8,22);lg.addColorStop(0,'rgba(255,220,150,.35)');lg.addColorStop(1,'rgba(255,220,150,0)');c.fillStyle=lg;c.beginPath();c.arc(0,-8,22,0,7);c.fill();c.restore();
  (function(){const g=c.createLinearGradient(-26,0,26,0);g.addColorStop(0,'#a88a58');g.addColorStop(.4,'#e6cf94');g.addColorStop(.6,'#f2e0aa');g.addColorStop(1,'#9c7f4e');c.fillStyle=g;c.beginPath();c.moveTo(-26,4);c.lineTo(-14,-22);c.lineTo(14,-22);c.lineTo(26,4);c.closePath();c.fill();})();
  c.strokeStyle='rgba(120,90,40,.25)';c.lineWidth=.8;for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(i*6,4);c.lineTo(i*3.3,-22);c.stroke();} // the shade's panels
  c.strokeStyle='rgba(120,90,40,.55)';c.lineWidth=1;for(let i=-24;i<=24;i+=4){c.beginPath();c.moveTo(i,4);c.lineTo(i+(dth(sd+i)-.5)*1.5,10);c.stroke();c.fillStyle='rgba(120,90,40,.55)';c.beginPath();c.arc(i+(dth(sd+i)-.5)*1.5,10.5,.9,0,7);c.fill();} // tassels
  c.fillStyle='#6a5a40';c.fillRect(-15,-23,30,2.4);
  c.restore();
 }
 else if(t==='frame'){
  // v107: a picture frame leaning against nothing, a faded landscape inside - a mat, a hanging wire, a glass reflection
  plShadow(c,0,3,22,8,.28);const hue=p.hue!=null?p.hue:120;
  c.save();c.transform(1,-.28,0,1,0,0);
  c.fillStyle='#7a5a30';rr(c,-24,-50,48,46,3);c.fill();
  pGrain(c,-23,-49,46,3,2,sd,'#4a3018',.4);pGrain(c,-23,-6,46,3,2,sd+1,'#4a3018',.4);
  c.fillStyle='#c9a04a';rr(c,-21,-47,42,40,2);c.fill();
  c.fillStyle='#f2ead8';rr(c,-19,-45,38,36,1);c.fill(); // the mat
  c.fillStyle=`hsl(${hue},35%,62%)`;rr(c,-16,-42,32,30,1);c.fill();
  c.fillStyle=`hsl(${hue+40},40%,42%)`;c.beginPath();c.moveTo(-16,-16);c.quadraticCurveTo(-4,-30,6,-20);c.quadraticCurveTo(12,-26,16,-18);c.lineTo(16,-12);c.lineTo(-16,-12);c.closePath();c.fill();
  c.fillStyle=`hsl(${hue+40},35%,32%)`;c.beginPath();c.moveTo(-6,-12);c.lineTo(-4,-22);c.lineTo(-2,-12);c.closePath();c.fill(); // a tree
  c.fillStyle='#fff2a0';c.beginPath();c.arc(8,-36,3.4,0,7);c.fill();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=.8;c.beginPath();c.moveTo(-14,-30);c.lineTo(-6,-31);c.moveTo(2,-33);c.lineTo(10,-33.5);c.stroke(); // clouds
  c.restore();
  c.strokeStyle='#6a6a70';c.lineWidth=.8;c.beginPath();c.moveTo(-18,-52);c.lineTo(0,-58);c.lineTo(18,-52);c.stroke(); // the hanging wire
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.25)';c.beginPath();c.moveTo(-18,-40);c.lineTo(-6,-46);c.lineTo(-2,-20);c.lineTo(-14,-14);c.closePath();c.fill();c.restore();
 }
 else if(t==='rug'){const a=screenAng(p.ang);c.rotate(a);const L=p.len*HW*.9;
  // v107: a rolled-up rug, its pattern showing on the outer turn - a fringe at the ends, a woven border, the roll's shading
  (function(){const g=c.createLinearGradient(0,-9,0,9);g.addColorStop(0,'#c46a4a');g.addColorStop(.5,'#8e3f2a');g.addColorStop(1,'#5a2418');c.fillStyle=g;rr(c,0,-9,L,18,6);c.fill();})();
  c.strokeStyle='rgba(240,200,120,.55)';c.lineWidth=1.4;for(let x=8;x<L-6;x+=9){c.beginPath();c.moveTo(x,-7);c.lineTo(x+4,0);c.lineTo(x,7);c.stroke();}
  c.strokeStyle='rgba(240,200,120,.4)';c.lineWidth=.8;c.beginPath();c.moveTo(3,-6.5);c.lineTo(L-3,-6.5);c.moveTo(3,6.5);c.lineTo(L-3,6.5);c.stroke(); // border lines
  c.fillStyle='#e6c8a0';c.beginPath();c.ellipse(L,0,5,9,0,0,7);c.fill();c.fillStyle='#8e3f2a';c.beginPath();c.ellipse(L,0,2.4,4.6,0,0,7);c.fill();
  c.strokeStyle='rgba(120,90,40,.5)';c.lineWidth=1;c.beginPath();c.ellipse(L,0,3.8,7,0,0,7);c.stroke();
  c.strokeStyle='#e6c8a0';c.lineWidth=.8;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(0,i*2.4);c.lineTo(-4,i*2.4+(dth(sd+i)-.5)*2);c.stroke();} // fringe
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.28)';rr(c,3,-7,L-8,3,1.5);c.fill();c.restore();
 }
 else if(t==='books'){
  // a stack of three hardback picture books: title bands, page-edge lines, worn corners
  plShadow(c,0,4,30,10,.3);
  const bk=[['#3a6fd8',26,0],['#2f9e4f',23,-.1],['#e2483e',27,.14]];
  for(let i=0;i<3;i++){const [col,w,rot]=bk[i];const yy=-6-i*9;
   c.save();c.translate(0,yy);c.rotate(rot);
   (function(){const g=c.createLinearGradient(-w,0,w,0);g.addColorStop(0,shade(col,.7));g.addColorStop(.5,col);g.addColorStop(1,shade(col,.62));c.fillStyle=g;rr(c,-w,-8,w*2,10,2.4);c.fill();})();
   c.fillStyle='#f2ead8';rr(c,-w+2,-3.4,w*2-4,4.2,1.5);c.fill();  // pages
   c.strokeStyle='rgba(120,100,70,.35)';c.lineWidth=.6;for(let k=0;k<3;k++){c.beginPath();c.moveTo(-w+3,-2.4+k*1.3);c.lineTo(w-3,-2.4+k*1.3);c.stroke();} // page edges
   c.fillStyle='rgba(255,240,180,.85)';rr(c,-w*.4,-7.2,w*.8,1.8,.6);c.fill(); // the title band
   c.fillStyle='rgba(255,255,255,.35)';c.fillRect(-w+1,-7.4,2,9);c.fillRect(w-3,-7.4,2,9); // worn corners
   c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.3)';rr(c,-w+2,-7.4,w*2-4,2,1);c.fill();c.restore();
   c.restore();
  }
  glint(c,-12,-30,1.8);
 }
 else if(t==='keyboard'){
  // a compact keyboard slab with a grid of little keys: staggered rows, a lit lock LED, the cable, the home-row bumps
  plShadow(c,0,4,34,12,.3);
  c.strokeStyle='#2a2e34';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-19);c.quadraticCurveTo(8,-26,20,-24);c.stroke(); // cable
  (function(){const g=c.createLinearGradient(0,-20,0,7);g.addColorStop(0,'#3a3f47');g.addColorStop(.5,'#2b2f36');g.addColorStop(1,'#1c1f24');c.fillStyle=g;rr(c,-32,-18,64,26,4);c.fill();})();
  c.fillStyle='#20242a';rr(c,-30,-16,60,22,3);c.fill();
  for(let ky=0;ky<3;ky++)for(let kx=0;kx<9;kx++){const bx2=-28+kx*6.6+ky*1.4,by2=-14+ky*6.4;if(bx2>26)continue;
   const g=c.createLinearGradient(bx2,by2,bx2,by2+5);g.addColorStop(0,'#e8ebef');g.addColorStop(1,'#b4b9c0');c.fillStyle=g;rr(c,bx2,by2,5.2,5,1.2);c.fill();
   c.fillStyle='rgba(60,64,70,.5)';c.fillRect(bx2+1.4,by2+1.2,2.2,.8);} // key legends as a dash
  c.fillStyle='#d6dae0';rr(c,-14,5.6,28,3.4,1.5);c.fill(); // spacebar
  c.fillStyle='#5aff7a';c.beginPath();c.arc(27,-15,.9,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(90,255,120,.35)';c.beginPath();c.arc(27,-15,2.4,0,7);c.fill();c.restore(); // the LED
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.18)';rr(c,-30,-17,60,3,2);c.fill();c.restore();
 }
 else if(t==='chips'){
  // a shiny snack bag standing on end: crinkle folds, a logo roundel, lettering, a tear notch
  plShadow(c,0,3,20,8,.3);
  (function(){const g=c.createLinearGradient(-16,0,16,0);g.addColorStop(0,'#b8341f');g.addColorStop(.4,'#f26a35');g.addColorStop(.6,'#ffd24a');g.addColorStop(1,'#c23a1a');c.fillStyle=g;c.beginPath();c.moveTo(-16,6);c.lineTo(-13,-34);c.lineTo(13,-34);c.lineTo(16,6);c.closePath();c.fill();})();
  c.save();c.globalAlpha=.22;c.strokeStyle='#fff';c.lineWidth=.8;for(let i=0;i<6;i++){const x=-12+dth(sd+i)*24;c.beginPath();c.moveTo(x,-30);c.lineTo(x+(dth(sd+i*3)-.5)*8,-4);c.stroke();}c.restore(); // crinkles
  for(const yy of [-34,6]){c.save();c.translate(0,yy);c.fillStyle='#8a2413';for(let i=-14;i<14;i+=3)c.fillRect(i,-2,1.6,4);c.restore();} // crimped seals
  c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(0,-14,8,6,0,0,7);c.fill();
  c.fillStyle='#d23a1a';c.beginPath();c.ellipse(0,-14,5,3.4,0,0,7);c.fill();
  c.fillStyle='#fff';c.font='bold 4px sans-serif';c.textAlign='center';c.fillText('CHIPS',0,-12.6);c.fillStyle='rgba(255,255,255,.75)';c.font='bold 3px sans-serif';c.fillText('FAMILY SIZE',0,-3);c.textAlign='left';
  c.fillStyle='#5a1a10';c.beginPath();c.moveTo(13,-30);c.lineTo(15,-31);c.lineTo(14,-28);c.closePath();c.fill(); // tear notch
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.ellipse(-7,-20,3,12,.2,0,7);c.fill();c.restore();
 }
 else if(t==='eraser'){
  // a pink eraser in its paper sleeve: rounded worn ends, a graphite smudge, the sleeve's print
  plShadow(c,0,2,14,6,.28);
  (function(){const g=c.createLinearGradient(0,-14,0,2);g.addColorStop(0,'#ff9fb6');g.addColorStop(.5,'#f56e90');g.addColorStop(1,'#d24b70');c.fillStyle=g;rr(c,-12,-12,24,16,3.5);c.fill();})();
  c.save();c.globalAlpha=.3;c.fillStyle='#4a4a50';c.beginPath();c.ellipse(9,-8,2.6,3.2,.3,0,7);c.fill();c.restore(); // graphite smudge
  c.fillStyle='#ffffff';rr(c,-12,-4,24,4,1.5);c.fill(); // paper sleeve
  c.fillStyle='#4a7fd0';rr(c,-12,-2.6,24,1.4,1);c.fill();
  c.fillStyle='rgba(74,127,208,.8)';c.font='bold 3px sans-serif';c.fillText('PINK',-6,-.2);
  c.fillStyle='rgba(200,60,100,.4)';rr(c,-12,-13,24,2,1);c.fill(); // the worn top edge
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.4)';rr(c,-10,-11,20,2.4,1);c.fill();c.restore();
 }
 else if(t==='traincar'){
  // a wooden-toy train car (engine when p.eng) rotated along its track tangent: spoked wheels, a coupling, riveted trim, window frames
  const hue=p.hue!=null?p.hue:8;const a=screenAng(p.rot||0);c.rotate(a);
  plShadow(c,0,4,22,9,.3);
  c.fillStyle='#23262b';for(const wx of [-11,11]){c.beginPath();c.ellipse(wx,-3,5.5,5,0,0,7);c.fill();c.fillStyle='#4a4e54';c.beginPath();c.ellipse(wx,-3.4,2.6,2.2,0,0,7);c.fill();c.strokeStyle='#6a6e74';c.lineWidth=.7;for(let k=0;k<4;k++){const a2=k*Math.PI/4;c.beginPath();c.moveTo(wx+Math.cos(a2)*2.4,-3.4+Math.sin(a2)*2);c.lineTo(wx-Math.cos(a2)*2.4,-3.4-Math.sin(a2)*2);c.stroke();}c.fillStyle='#23262b';}
  c.fillStyle='#8a8e94';rr(c,-21,-11,4,3,1);c.fill();rr(c,17,-11,4,3,1);c.fill(); // couplings
  (function(){const g=c.createLinearGradient(0,-26,0,-4);g.addColorStop(0,`hsl(${hue},64%,60%)`);g.addColorStop(.6,`hsl(${hue},60%,48%)`);g.addColorStop(1,`hsl(${hue},58%,34%)`);c.fillStyle=g;rr(c,-18,-24,36,18,4);c.fill();})();
  c.fillStyle=`hsl(${hue},50%,28%)`;c.fillRect(-18,-9,36,2); // the running board
  c.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<6;i++){c.beginPath();c.arc(-15+i*6,-22,.6,0,7);c.fill();} // rivets along the top
  if(p.eng){
   c.fillStyle=`hsl(${hue},55%,36%)`;rr(c,4,-38,13,15,3);c.fill();            // cab
   c.fillStyle='#bfe3ef';rr(c,7,-35,7,6,1.5);c.fill();c.strokeStyle=`hsl(${hue},40%,22%)`;c.lineWidth=.8;c.strokeRect(7,-35,7,6); // cab window
   c.fillStyle='#3a3e44';rr(c,-13,-34,7,11,2.4);c.fill();                     // funnel
   c.fillStyle='#5a5e64';c.beginPath();c.ellipse(-9.5,-34,4.6,2,0,0,7);c.fill();
   c.fillStyle='#2a2e34';c.beginPath();c.ellipse(-9.5,-34,2.6,1.1,0,0,7);c.fill();
   c.fillStyle='#ffd23f';c.beginPath();c.arc(-17,-15,2.6,0,7);c.fill();c.fillStyle='#fff8c0';c.beginPath();c.arc(-17,-15,1.2,0,7);c.fill();       // lamp
   c.fillStyle='#5a5e64';c.beginPath();c.moveTo(-18,-9);c.lineTo(-22,-4);c.lineTo(-14,-4);c.closePath();c.fill(); // cowcatcher
  } else {
   c.fillStyle='rgba(255,255,255,.85)';rr(c,-12,-21,10,7,2);c.fill();rr(c,2,-21,10,7,2);c.fill(); // windows
   c.strokeStyle=`hsl(${hue},40%,24%)`;c.lineWidth=.8;c.strokeRect(-12,-21,10,7);c.strokeRect(2,-21,10,7);
   c.fillStyle='rgba(120,160,190,.35)';c.fillRect(-11,-20,4,5);c.fillRect(3,-20,4,5); // glass
  }
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.3)';rr(c,-16,-23,32,2.6,1.3);c.fill();c.restore();
  glint(c,-13,-21,1.6);
 }
}

/* ===================== WILDLIFE NESTS & CREATURES ===================== */
function drawNest(c,ns){
 if(ns.dead)return; // v25: smashed dens leave only ground debris
 if(V3P===2)return;
 const sx=isoX(ns.x,ns.y),sy=isoY(ns.x,ns.y);c.save();c.translate(sx,sy);
 if(V3P);else if(ns._spr)c.drawImage(ns._spr.cv,-ns._spr.ax,-ns._spr.ay,ns._spr.w,ns._spr.h);
 else nestBody(c,ns);
 // a faint danger ring when the nest is roused
 if(ns.aggro){c.save();c.globalCompositeOperation='lighter';const pl=.3+Math.sin(G.tick*.2)*.15;c.strokeStyle=`rgba(255,80,40,${pl})`;c.lineWidth=2;c.beginPath();c.ellipse(0,4,ns.r*HW,ns.r*HH,0,0,7);c.stroke();c.restore();}
 c.restore();
}
/* nest painter at local origin (bake target / live fallback) */
function nestBody(c,ns){
 if(ns.species==='ant'){
  // a molded sand ant-hill: a fat cone with a dark crater on top
  plShadow(c,0,4,20,11,.32);
  (function(){const g=c.createLinearGradient(-12,-18,12,8);g.addColorStop(0,'#c8a36a');g.addColorStop(.5,'#b08a52');g.addColorStop(1,'#8a6a3c');c.fillStyle=g;c.beginPath();c.moveTo(-18,6);c.quadraticCurveTo(-10,-20,0,-22);c.quadraticCurveTo(10,-20,18,6);c.quadraticCurveTo(0,12,-18,6);c.closePath();c.fill();})();
  // grainy speckle
  c.save();c.globalAlpha=.5;for(let i=0;i<28;i++){const a=Math.random()*6.28,rr2=Math.random();const px=Math.cos(a)*16*rr2,py=-6+Math.sin(a)*10*rr2;c.fillStyle=Math.random()<.5?'rgba(255,240,210,.4)':'rgba(80,55,25,.4)';c.beginPath();c.arc(px,py,.8,0,7);c.fill();}c.restore();
  // crater
  c.fillStyle='#3a2a16';c.beginPath();c.ellipse(0,-16,6,3,0,0,7);c.fill();
  c.fillStyle='#211509';c.beginPath();c.ellipse(0,-15.5,3.4,1.6,0,0,7);c.fill();
  /* v97: a worked mound - a lit crater rim, two side galleries part-way
     down the slope, and a ring of carried pebbles banked at the foot */
  c.save();c.globalAlpha=.5;c.strokeStyle='#e8cf9a';c.lineWidth=1;
  c.beginPath();c.ellipse(0,-16.3,5.6,2.6,0,Math.PI*1.05,Math.PI*1.95);c.stroke();c.restore();
  c.fillStyle='#2a1c0e';c.beginPath();c.ellipse(-8,-6,2.2,1.2,-.4,0,7);c.fill();
  c.fillStyle='#241708';c.beginPath();c.ellipse(9,-3,1.8,1,-.3,0,7);c.fill();
  for(let i=0;i<10;i++){const a=(i/10)*Math.PI+.12;const px=Math.cos(a)*17.5,py=7.5+Math.sin(a)*3;
   c.fillStyle=i%2?'#c9b184':'#9a8256';c.beginPath();c.arc(px,py,1+((i*7)%3)*.3,0,7);c.fill();}
  gloss(c,-6,-12,4,2.4);
 } else if(ns.species==='roach'){
  // v66: a roach den - a gnawed corrugated flap propped off the ground with a
  // dark hollow underneath and chewed crumbs banked around the mouth.
  plShadow(c,0,4,19,10,.34);
  // the chewed board, a leaning quad with a ragged top edge
  (function(){const g=c.createLinearGradient(-14,-20,10,6);g.addColorStop(0,'#c69a62');g.addColorStop(.55,'#a87c46');g.addColorStop(1,'#7a5730');c.fillStyle=g;
   c.beginPath();c.moveTo(-16,6);c.lineTo(-13,-14);c.lineTo(-4,-18);c.lineTo(6,-13);c.lineTo(15,-16);c.lineTo(17,6);c.closePath();c.fill();})();
  // corrugation ribs
  c.strokeStyle='rgba(96,66,34,.45)';c.lineWidth=1.1;
  for(let i=0;i<5;i++){const xx=-12+i*6;c.beginPath();c.moveTo(xx,4);c.lineTo(xx+1.6,-13);c.stroke();}
  // the hollow the swarm boils out of
  c.fillStyle='#241608';c.beginPath();c.ellipse(0,4,9,4.2,0,0,7);c.fill();
  c.fillStyle='#100a04';c.beginPath();c.ellipse(0,4.6,5.6,2.4,0,0,7);c.fill();
  // crumbs banked at the mouth
  for(let i=0;i<9;i++){const a=Math.random()*Math.PI;const px=Math.cos(a)*(7+Math.random()*7),py=7+Math.sin(a)*2.4;
   c.fillStyle=Math.random()<.5?'rgba(214,180,126,.8)':'rgba(150,118,72,.8)';c.beginPath();c.arc(px,py,.9+Math.random(),0,7);c.fill();}
  /* v97: human litter a roach den collects - a bottle cap by the mouth,
     rusted nail heads in the board, and gnaw marks up the ragged edge */
  c.fillStyle='#b8443a';c.beginPath();c.arc(12,4.6,2,0,7);c.fill();
  c.fillStyle='#d8d2c4';c.beginPath();c.arc(12,4.6,1.2,0,7);c.fill();
  c.save();c.globalAlpha=.7;c.fillStyle='#5a4028';
  for(const q of [[-10,-8],[-2,-13],[8,-9]]){c.beginPath();c.arc(q[0],q[1],.8,0,7);c.fill();}
  c.globalAlpha=.5;c.strokeStyle='#6a4c2c';c.lineWidth=.8;
  for(const q of [[-12,-13],[-8,-16],[2,-16.6]]){c.beginPath();c.moveTo(q[0],q[1]);c.lineTo(q[0]+2,q[1]+1.2);c.stroke();}
  c.restore();
  gloss(c,-7,-11,4,2.4);
 } else {
  // a papery wasp nest hanging from a stalk: a teardrop with ridged bands
  c.strokeStyle='#7a6a4a';c.lineWidth=2;c.beginPath();c.moveTo(0,-34);c.lineTo(0,-24);c.stroke();
  plShadow(c,0,6,14,7,.3);
  (function(){const g=c.createLinearGradient(-8,-26,8,8);g.addColorStop(0,'#d8c9a6');g.addColorStop(1,'#9c8a64');c.fillStyle=g;c.beginPath();c.moveTo(0,-24);c.quadraticCurveTo(-14,-16,-12,0);c.quadraticCurveTo(-8,12,0,12);c.quadraticCurveTo(8,12,12,0);c.quadraticCurveTo(14,-16,0,-24);c.closePath();c.fill();})();
  c.strokeStyle='rgba(120,104,72,.5)';c.lineWidth=1.2;for(let i=0;i<4;i++){const yy=-14+i*6;c.beginPath();c.moveTo(-11+i,yy);c.quadraticCurveTo(0,yy+4,11-i,yy);c.stroke();}
  // dark entrance hole
  c.fillStyle='#2a2014';c.beginPath();c.ellipse(0,6,3,2.4,0,0,7);c.fill();
  /* v97: paper is BUILT - two more wrap bands low on the teardrop, exposed
     comb cells peeking at the entrance lip, and a papery scallop edge */
  c.save();c.globalAlpha=.4;c.strokeStyle='rgba(120,104,72,.9)';c.lineWidth=1;
  for(const yy of [6,10]){c.beginPath();c.moveTo(-9+yy*.4,yy);c.quadraticCurveTo(0,yy+3,9-yy*.4,yy);c.stroke();}
  c.restore();
  c.save();c.globalAlpha=.8;c.fillStyle='#c9b88e';
  for(const q of [[-2.2,4.2],[2.2,4.4],[0,3.4]]){c.beginPath();c.arc(q[0],q[1],.9,0,7);c.fill();}
  c.fillStyle='#6a5a3c';
  for(const q of [[-2.2,4.2],[2.2,4.4],[0,3.4]]){c.beginPath();c.arc(q[0],q[1],.45,0,7);c.fill();}
  c.restore();
  c.save();c.globalAlpha=.5;c.strokeStyle='#b6a67e';c.lineWidth=.9;
  c.beginPath();c.moveTo(-7,11);c.quadraticCurveTo(-4,12.6,-1,11.6);c.quadraticCurveTo(2,12.8,5,11.2);c.stroke();c.restore();
  gloss(c,-5,-16,4,3);
 }
}
/* a single molded toy creature (ant or wasp) */
function drawBug(c,cr){
 const q3=V3P?v3Pos(cr):cr,sx=isoX(q3.x,q3.y),sy=isoY(q3.x,q3.y);
 const fly=cr.t.fly,gz=fly?12:0;
 const ang=screenAng(cr.face);
 const ms=cr.species==='mouse'?4:cr.species==='roach'?2:1; // v37: bigger mouse (4x) & roach (2x) models — visual only; collision/targeting unchanged
 if(!V3P){
 plShadow(c,sx,sy+(fly?2:1),(fly?7:8)*ms,(fly?3:4)*ms,fly?.2:.34);
 c.save();c.translate(sx,sy-gz);c.rotate(ang);if(ms!==1)c.scale(ms,ms);
 const hit=cr.flash>0;
 if(cr.species==='ant'||cr.species==='fireant'){
  const fire=cr.species==='fireant';
  const body=fire?'#d6381a':'#7a1f12',leg=fire?'#7a1408':'#3a1208';
  // six legs, animated - v97: two segments each, a bent knee instead of a stick
  c.strokeStyle=leg;c.lineWidth=1.2;c.lineCap='round';
  for(let s=-1;s<=1;s+=2)for(let i=-1;i<=1;i++){const ph=cr.legph+i*1.1+(s>0?1.5:0);
   const ly=s*2.4,lx=i*3;
   const kx=lx+Math.cos(ph)*1.2,ky=ly*.8+s*1.6+Math.sin(ph)*.5;
   const fx=lx+Math.cos(ph)*2.2,fy=ly+Math.sin(ph)*1.2+s*2.5;
   c.beginPath();c.moveTo(lx,ly*.5);c.lineTo(kx,ky);c.lineTo(fx,fy);c.stroke();}
  // three body segments (gaster, thorax, head)
  plSphere(c,body,-4.2,0,3.2,.9,false); // gaster
  plSphere(c,body,0,0,2.4,.9,false);    // thorax
  plSphere(c,body,3.6,0,2.6,.9,false);  // head
  /* v97: an ant is segmented - petiole waist, gaster band lines, and two
     glossy eye dots on the head */
  c.save();c.globalAlpha=.55;c.strokeStyle=leg;c.lineWidth=.7;
  c.beginPath();c.moveTo(-2.2,-1.4);c.quadraticCurveTo(-1.8,0,-2.2,1.4);c.stroke();
  c.beginPath();c.moveTo(-4.4,-1.8);c.quadraticCurveTo(-4,0,-4.4,1.8);c.stroke();
  c.beginPath();c.moveTo(-5.8,-1.3);c.quadraticCurveTo(-5.5,0,-5.8,1.3);c.stroke();c.restore();
  c.fillStyle='#0e0804';c.beginPath();c.arc(4.4,-1.2,.55,0,7);c.fill();c.beginPath();c.arc(4.4,1.2,.55,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(4.25,-1.35,.2,0,7);c.fill();
  // mandibles + antennae
  c.strokeStyle=leg;c.lineWidth=1;c.beginPath();c.moveTo(5.4,-1);c.lineTo(7.4,-2.2);c.moveTo(5.4,1);c.lineTo(7.4,2.2);c.stroke();
  c.beginPath();c.moveTo(5,-1.4);c.lineTo(7.6,-3.4);c.moveTo(5,1.4);c.lineTo(7.6,3.4);c.stroke();
  glint(c,3,-1,.7);
  if(fire){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,120,40,.45)';c.beginPath();c.arc(-3,0,3.6,0,7);c.fill();c.fillStyle='rgba(255,220,120,.5)';c.beginPath();c.arc(-3,0,1.7,0,7);c.fill();c.restore();}
 } else if(cr.species==='bee'||cr.species==='wasp'){
  // hovering flyer: striped abdomen, thin wings, fast wingbeat (wasp = bigger/darker)
  const wasp=cr.species==='wasp',sc=wasp?1.35:1,wob=Math.sin(cr.wob*3)*1.2;
  c.save();c.scale(sc,sc);
  // blurred wings
  c.save();c.globalAlpha=.4;c.fillStyle=wasp?'#dfe6ff':'#e8f0ff';for(const s of[-1,1]){c.beginPath();c.ellipse(-1,s*3.4+wob*.2,4.6,2.3,s*.4,0,7);c.fill();}c.restore();
  // body
  plSphere(c,wasp?'#20263f':'#3a2c10',3.4,0,2.5,.9,false); // head/thorax
  // striped gaster
  for(let i=0;i<3;i++){const bx=-1-i*2.2;plSphere(c,wasp?(i%2?'#3a4472':'#12162a'):(i%2?'#ffd23f':'#221a08'),bx,0,2.7-i*.4,.85,false);}
  // stinger
  c.strokeStyle=wasp?'#0c1020':'#1a1206';c.lineWidth=1.3;c.beginPath();c.moveTo(-6,0);c.lineTo(-8.8,0);c.stroke();
  // antennae
  c.strokeStyle=wasp?'#0c1020':'#1a1206';c.lineWidth=.9;c.beginPath();c.moveTo(5,-1);c.lineTo(7,-2.4);c.moveTo(5,1);c.lineTo(7,2.4);c.stroke();
  /* v97: big compound eyes and a vein through each wing blur */
  c.fillStyle=wasp?'#1a2036':'#241a08';c.beginPath();c.ellipse(4.4,-1.1,.9,.7,0,0,7);c.fill();c.beginPath();c.ellipse(4.4,1.1,.9,.7,0,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.arc(4.2,-1.3,.3,0,7);c.fill();
  c.save();c.globalAlpha=.35;c.strokeStyle='#ffffff';c.lineWidth=.6;
  for(const s2 of [-1,1]){c.beginPath();c.moveTo(0,s2*2.2);c.quadraticCurveTo(-2.4,s2*3.6+wob*.2,-4.6,s2*3.8);c.stroke();}
  c.restore();
  glint(c,3.4,-1,.7);
  c.restore();
 } else if(cr.species==='roach'){
  // long glossy beetle: dark carapace, pronotum shield, long antennae
  c.save();c.scale(1.3,1.3);
  const rb='#3a2410',rb2='#1c1006',sh='#5a3a1c';
  c.strokeStyle=rb2;c.lineWidth=1.8;c.lineCap='round';
  for(let s=-1;s<=1;s+=2)for(let i=-1;i<=1;i++){const ph=cr.legph+i*1.0+(s>0?1.5:0);const ly=s*3.2,lx=i*4.2;c.beginPath();c.moveTo(lx,ly*.5);c.lineTo(lx+Math.cos(ph)*3,ly+Math.sin(ph)*1.6+s*3.4);c.stroke();}
  plSphere(c,rb,-3,0,5.2,.8,false);   // abdomen
  plSphere(c,rb,2,0,4.6,.85,false);   // wing case
  plSphere(c,sh,6.4,0,3.6,.9,false);  // pronotum shield
  plSphere(c,rb2,9.4,0,2.2,.9,false); // head
  c.strokeStyle=rb2;c.lineWidth=1;c.beginPath();c.moveTo(0,0);c.lineTo(-7,0);c.stroke(); // wing seam
  /* v97: chitin detail - a lit edge along each wing case, spiracle dots
     down the flank, and pronotum shine */
  c.save();c.globalAlpha=.3;c.strokeStyle='#c89a5e';c.lineWidth=.7;
  c.beginPath();c.moveTo(-6.5,-1.2);c.quadraticCurveTo(-1,-2.6,3,-2.2);c.stroke();
  c.beginPath();c.moveTo(-6.5,1.2);c.quadraticCurveTo(-1,2.6,3,2.2);c.stroke();c.restore();
  c.save();c.globalAlpha=.5;c.fillStyle=rb2;
  for(let i=0;i<3;i++){c.beginPath();c.arc(-5+i*3,-3.6,.4,0,7);c.fill();c.beginPath();c.arc(-5+i*3,3.6,.4,0,7);c.fill();}
  c.restore();
  c.fillStyle='rgba(255,240,210,.28)';c.beginPath();c.ellipse(6.2,-1.2,1.4,.7,-.3,0,7);c.fill();
  c.strokeStyle=rb2;c.lineWidth=1.1;c.beginPath();c.moveTo(11,-1);c.quadraticCurveTo(15,-4,17.5,-2);c.moveTo(11,1);c.quadraticCurveTo(15,4,17.5,2);c.stroke();
  glint(c,4,-2,1.2);
  c.restore();
 } else if(cr.species==='mouse'){
  // chunky gray rodent mini-boss: big ears, pink nose, long tail
  c.save();c.scale(1.5,1.5);
  const mb='#8a8f98',mb2='#6a6f78',pink='#e79aa6';
  c.strokeStyle=mb2;c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(-8,0);c.quadraticCurveTo(-15,Math.sin(cr.wob)*3,-19,Math.sin(cr.wob*1.3)*5);c.stroke(); // tail
  plSphere(c,mb,-2,0,8.5,.85,false);  // body
  plSphere(c,mb,7,0,5.5,.9,false);    // head
  plSphere(c,mb2,5,-5,2.8,.8,false);plSphere(c,mb2,5,5,2.8,.8,false); // ears
  plSphere(c,pink,5,-5,1.5,.7,false);plSphere(c,pink,5,5,1.5,.7,false);
  plSphere(c,mb,12,0,2.8,.9,false);   // snout
  c.fillStyle=pink;c.beginPath();c.arc(14.5,0,1.6,0,7);c.fill(); // nose
  c.fillStyle='#101014';c.beginPath();c.arc(9,-2.6,1.2,0,7);c.arc(9,2.6,1.2,0,7);c.fill(); // eyes
  c.strokeStyle='rgba(240,240,245,.7)';c.lineWidth=.7;c.beginPath();c.moveTo(13,-1);c.lineTo(19,-3);c.moveTo(13,1);c.lineTo(19,3);c.moveTo(13,0);c.lineTo(19,0);c.stroke(); // whiskers
  /* v97: it reads as an animal now - a haunch line over the hip, short fur
     strokes along the back, and little pink forepaws under the chin */
  c.save();c.globalAlpha=.4;c.strokeStyle=mb2;c.lineWidth=1;
  c.beginPath();c.ellipse(-4.5,1.5,4,4.6,.3,-.8,1.4);c.stroke();c.restore();
  c.save();c.globalAlpha=.35;c.strokeStyle='#5a5f68';c.lineWidth=.6;
  for(let i=0;i<6;i++){const fx=-8+i*2.6;c.beginPath();c.moveTo(fx,-5.6+Math.abs(i-2.5)*.5);c.lineTo(fx-1.4,-4+Math.abs(i-2.5)*.5);c.stroke();}
  c.restore();
  c.fillStyle=pink;c.beginPath();c.arc(9.5,4.6,.9,0,7);c.fill();c.beginPath();c.arc(11.5,4.2,.9,0,7);c.fill();
  glint(c,8,-3,1.6);
  c.restore();
 }
 if(hit){c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.arc(0,0,6,0,7);c.fill();c.restore();}
 c.restore();
 }
 /* v100: a SELECTED creature wears the ring every other selected thing wears -
    same yellow, same dash, same march - sized off the species' own model scale
    so a Mouse gets a mouse-sized ring. Selecting a bug and seeing nothing on
    the field was the other half of "wildlife is not selectable": the panel
    throwing was why it never read, and this is why it never LOOKED selected. */
 if(cr.sel&&V3P!==2){c.save();c.strokeStyle='#ffec6e';c.lineWidth=2.2;c.setLineDash([4,3]);c.lineDashOffset=-G.tick*1.5;
  c.beginPath();c.ellipse(sx,sy-gz,10*ms,5*ms,0,0,7);c.stroke();c.restore();}
 if(V3P===1)return;
 // tiny HP pip when hurt - or whenever it is selected, so the bar you came to read is there
 if(cr.hp<cr.mhp||cr.t.boss||cr.sel){const bw=cr.t.boss?26:14,bh=cr.t.boss?4:3,by=sy-gz-(cr.t.boss?18:9)*(V3P?1.9:1);c.fillStyle='rgba(0,0,0,.5)';rr(c,sx-bw/2,by,bw,bh,1.5);c.fill();c.fillStyle=cr.t.boss?'#ff3b3b':'#ff6e4d';rr(c,sx-bw/2+.6,by+.6,(bw-1.2)*clamp(cr.hp/cr.mhp,0,1),bh-1.4,1);c.fill();}
}

/* pulsing "actively mining" highlight */
function drawMineFX(c,sx,sy,s,n){
 const pulse=1+Math.sin(G.tick*.32)*.18;
 c.save();
 if(V3P!==2){ // v116: the rings lie on the ground, so the 3D view wants them under the pile
 c.strokeStyle='rgba(255,210,90,.95)';c.lineWidth=3;c.beginPath();c.ellipse(sx,sy+2,(s*1.5+6)*pulse,(s*.6+3)*pulse,0,0,7);c.stroke();
 c.strokeStyle='rgba(255,170,50,.5)';c.lineWidth=2;c.beginPath();c.ellipse(sx,sy+2,(s*1.5+12)*pulse,(s*.6+6)*pulse,0,0,7);c.stroke();
 }
 if(V3P!==1)for(let i=0;i<4;i++){const ph=(G.tick*.12+i*1.9+n.x)%1;const a=i*1.6+n.x;const px=sx+Math.cos(a)*s*.7,py=sy-ph*22,alpha=(1-ph)*.9;c.globalAlpha=alpha;c.fillStyle=i%2?'#ffd23f':'#ff8c42';c.beginPath();c.arc(px,py,1.8+(1-ph)*1.2,0,7);c.fill();}
 c.globalAlpha=1;c.restore();
}

/* ===================== RESOURCE NODES ===================== */
/* v86 SUPPLY CRATE. A small green ammunition box with a painted band, drawn on the
   ground with the same contact shadow every loose item gets. The band takes the
   resource's colour rather than the owner's, because what matters when you glance
   at it is which crate is which; the owner is already the only army that can pick
   it up. Bobbing is a pure clock read (G.tick), never srand. */
function drawCrate(c,cr){
 const sx=isoX(cr.x,cr.y),sy=isoY(cr.x,cr.y);
 const bob=Math.sin(G.tick*.09+cr.x*3+cr.y*5)*.8;
 /* v100: the crate is drawn at CRATE_SC - at life size it read as scenery on
    textured ground and the owner could not find his own supplies. Its pulsing
    halo is NOT here: an additive glow inside the depth-sorted sprite band adds
    against band content rather than against the terrain (the v94 note), so it
    is drawn by drawCrateGlow from renderCore, on the ground layer where the
    heal rings and the buried-mine markers live. */
 plShadow(c,sx,sy+2,9*CRATE_SC,4.6*CRATE_SC,.3);
 c.save();c.translate(sx,sy-6*CRATE_SC+bob);c.scale(CRATE_SC,CRATE_SC);
 const body='#4f7a37';
 (function(){const g=c.createLinearGradient(-9,-8,7,8);
  g.addColorStop(0,shade(body,1.35));g.addColorStop(.55,body);g.addColorStop(1,shade(body,.62));
  c.fillStyle=g;rr(c,-9,-7,18,14,2.4);c.fill();})();
 c.fillStyle=cr.kind==='e'?'#7fe3ff':'#ffb95e';rr(c,-9,-2.2,18,3.4,1);c.fill();   // painted band
 c.fillStyle='rgba(20,30,16,.42)';rr(c,-9,4.4,18,2.6,1);c.fill();                  // shadowed lower lip
 c.strokeStyle='rgba(24,34,20,.5)';c.lineWidth=1;c.strokeRect(-6.5,-5.5,13,11);    // lid seam
 plSphere(c,'#3a3a42',-6.4,-7.4,1.5,.8,false);plSphere(c,'#3a3a42',6.4,-7.4,1.5,.8,false); // corner latches
 gloss(c,-4.5,-5.5,2.4,2.2);
 c.fillStyle='#0e1a0c';c.font='bold 8px sans-serif';c.textAlign='center';c.textBaseline='middle';
 c.fillText(cr.kind==='e'?'⚡':'⬢',0,-.4);
 c.textAlign='left';c.textBaseline='alphabetic';
 c.restore();
}
/* v100: the supply crate's halo, drawn on the GROUND layer rather than inside
   the sprite band - additive compositing inside the band adds against band
   content instead of the terrain, which is exactly the cost the v94 record
   names for the heal glow and the rally pulse. Green because a crate is a
   crate whoever dropped it: the resource's colour is already on its band and
   the owner is already the only army that can collect it. It breathes on a
   plain G.tick read and never touches srand - rule 2. */
function drawCrateGlow(c,cr){
 const sx=isoX(cr.x,cr.y),sy=isoY(cr.x,cr.y);
 const pul=CRATE_GLOW*(0.72+0.28*Math.sin(G.tick*.11+cr.x*2+cr.y*3));
 c.save();c.globalCompositeOperation='lighter';
 const g=c.createRadialGradient(sx,sy-4,2,sx,sy-4,24*CRATE_SC);
 g.addColorStop(0,`rgba(150,255,110,${pul})`);
 g.addColorStop(.45,`rgba(90,220,80,${pul*.42})`);
 g.addColorStop(1,'rgba(60,180,60,0)');
 c.fillStyle=g;c.beginPath();c.ellipse(sx,sy-4,24*CRATE_SC,12*CRATE_SC,0,0,7);c.fill();
 c.restore();
}
function drawNode(c,n){
 const sx=isoX(n.x,n.y),sy=isoY(n.x,n.y),f=clamp(n.amt/n.max,0,1);
 let mined=false;for(const u of G.units){if(u.mining&&u.node===n){mined=true;break}}
 if(V3P===1){if(n.sel){c.save();c.strokeStyle='#ffec6e';c.lineWidth=2.2;c.setLineDash([4,3]);c.lineDashOffset=-G.tick*1.5;c.beginPath();c.ellipse(sx,sy,24,12,0,0,7);c.stroke();c.restore();}if(mined)drawMineFX(c,sx,sy,n.t==='plastic'&&!n.wreck?26:n.wreck?17:15,n);return;} // v116
 // lazy per-instance bake, refreshed when the amount crosses a fifth so piles
 // visibly shrink in molded steps; the shadow pass reads n._spr.sil
 if(SPR.done&&!V3P)bakeNode(n,f);
 c.save();c.translate(sx,sy);
 if(V3P);else if(n._spr)c.drawImage(n._spr.cv,-n._spr.ax,-n._spr.ay,n._spr.w,n._spr.h);
 else nodeBody(c,n,f);
 if(!n.wreck&&n.t!=='plastic'){ // live charge gauge stays continuous
  c.fillStyle='#101418';rr(c,9.5,-44,2.8,42,1.4);c.fill();
  c.fillStyle='#5dff7a';rr(c,9.5,-44+42*(1-f),2.8,42*f,1.4);c.fill();
 }
 c.restore();
 if(n.wreck){
  const s=8+9*f;
  if(mined)drawMineFX(c,sx,sy,s,n);
  const bob=Math.sin(G.tick*.09+n.x)*2.5,by=sy-s*1.5-16+bob;
  c.globalAlpha=.85;c.fillStyle='rgba(255,150,40,.22)';c.beginPath();c.arc(sx,by,9,0,7);c.fill();
  c.fillStyle='#ff9b3a';c.font='bold 13px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('⬢',sx,by);c.textAlign='left';c.textBaseline='alphabetic';c.globalAlpha=1;
 } else if(n.t==='plastic'){
  const s=11+15*f;
  if(mined)drawMineFX(c,sx,sy,s,n);
  const bob=Math.sin(G.tick*.09+n.x)*3,by=sy-s*1.6-22+bob;
  c.globalAlpha=.9;c.fillStyle='rgba(255,150,40,.25)';c.beginPath();c.arc(sx,by,12,0,7);c.fill();
  c.fillStyle='#ff9b3a';c.font='bold 17px sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('⬢',sx,by);c.textAlign='left';c.textBaseline='alphabetic';c.globalAlpha=1;
 } else {
  if(mined)drawMineFX(c,sx,sy,15,n);
 }
 if(n.sel){ // v40: selected resource pile - ring + floating amount readout
  c.save();c.strokeStyle='#ffec6e';c.lineWidth=2.2;c.setLineDash([4,3]);c.lineDashOffset=-G.tick*1.5;if(!V3P){c.beginPath();c.ellipse(sx,sy,15,7.5,0,0,7);c.stroke();}c.setLineDash([]);
  const lbl=''+Math.ceil(n.amt), ly=sy-54;
  c.font='bold 12px sans-serif';c.textAlign='center';c.textBaseline='middle';
  const tw=c.measureText(lbl).width+12;
  c.fillStyle='rgba(10,12,16,.75)';rr(c,sx-tw/2,ly-10,tw,20,5);c.fill();
  c.fillStyle='#ffe9b0';c.fillText(lbl,sx,ly);
  c.textAlign='left';c.textBaseline='alphabetic';c.restore();
 }
}
/* node painter at local origin. f is frozen at bake time (amount bucket).
   Shadows, mining FX, the floating icon and the battery gauge stay live. */
function nodeBody(c,n,f){
 if(n.wreck){
  const s=8+9*f, col=n.col||'#9aa0a8';
  for(let i=0;i<6;i++){const a=i*1.5+n.x,ox=Math.cos(a)*s*.7,oy=Math.sin(a)*s*.28,r=s*(.34+.16*Math.sin(a*2));const cc=i%2?col:'#c9622f';plSphere(c,cc,ox,oy-r*.3,r,.62,false);}
  c.strokeStyle=shade(col,.55);c.lineWidth=2.4;c.lineCap='round';c.beginPath();c.moveTo(-s*.5,-2);c.lineTo(-s*.1,-s*.7);c.stroke();
  return;
 }
 if(n.t==='plastic'){
  const s=11+15*f;
  const style=(Math.floor(n.x*3+n.y*7))%3;
  const cols=['#ff5e4d','#ffd23f','#4aa6ff','#6fdd5a','#ff8c42','#c44dff'];
  if(style===0){ // stacked toy building bricks
   const rows=Math.max(2,Math.round(2+f*2));
   for(let r=rows-1;r>=0;r--){const w=(s*1.4)-(rows-1-r)*3,yy=-r*8,col=cols[(r+Math.floor(n.x))%cols.length],bb=hx2rgb(col),top=mixc(bb,WHITE,.3),sd=mixc(bb,AMB,.4);
    // left face
    c.fillStyle=rgb(sd.r,sd.g,sd.b);c.beginPath();c.moveTo(-w,yy);c.lineTo(-w,yy+8);c.lineTo(0,yy+8+w*.34);c.lineTo(0,yy+w*.34);c.closePath();c.fill();
    // right face
    c.fillStyle=rgb(mixc(bb,AMB,.6).r,mixc(bb,AMB,.6).g,mixc(bb,AMB,.6).b);c.beginPath();c.moveTo(w,yy);c.lineTo(w,yy+8);c.lineTo(0,yy+8+w*.34);c.lineTo(0,yy+w*.34);c.closePath();c.fill();
    // top face
    c.fillStyle=rgb(top.r,top.g,top.b);c.beginPath();c.moveTo(-w,yy);c.lineTo(0,yy-w*.34);c.lineTo(w,yy);c.lineTo(0,yy+w*.34);c.closePath();c.fill();
    // studs
    for(let i=-1;i<=1;i++){c.fillStyle=rgb(bb.r,bb.g,bb.b);c.beginPath();c.ellipse(i*w*.5,yy-w*.04,3.4,1.8,0,0,7);c.fill();c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(i*w*.5-1,yy-w*.04-.6,1.6,.9,0,0,7);c.fill();c.restore();}
   }
  } else if(style===1){ // soldier sprue / molded toy frame
   const col=cols[Math.floor(n.x)%cols.length];
   plLimb(c,col,-s*1.2,-2,s*1.2,-6,4);
   plLimb(c,col,-s*.9,-s*.7,s*.9,-s*.7-4,4);
   for(let i=0;i<5;i++){const px=-s+i*s*.5,off=(i%2)?-s*.7:0;plLimb(c,col,px,-2+off,px,-12+off,3);plSphere(c,col,px,-14+off,3,1,false);}
   glint(c,-s,-2,1.4);glint(c,s,-6,1.4);
  } else { // spilled toy-bin scrap
   for(let i=0;i<7;i++){const a=i*1.7+n.x,ox=Math.cos(a)*s*.7,oy=Math.sin(a)*s*.3,r=s*(.42+.18*Math.sin(a*2)),col=cols[i%cols.length];plSphere(c,col,ox,oy-r*.35,r,.62,false);}
  }
 } else {
  // AA battery
  plShadow(c,0,3,18,7,.32);
  (function(){const bg=c.createLinearGradient(-13,0,13,0);bg.addColorStop(0,'#16222a');bg.addColorStop(.32,'#34454f');bg.addColorStop(.52,'#566974');bg.addColorStop(.72,'#2a3840');bg.addColorStop(1,'#16222a');c.fillStyle=bg;rr(c,-13,-46,26,46,4);c.fill();})();
  (function(){const tg=c.createLinearGradient(-13,0,13,0);tg.addColorStop(0,'#7e6418');tg.addColorStop(.4,'#e6c24a');tg.addColorStop(.54,'#fff4b0');tg.addColorStop(.74,'#caa83c');tg.addColorStop(1,'#74601a');c.fillStyle=tg;rr(c,-13,-50,26,9,3);c.fill();})();
  (function(){const ng=c.createLinearGradient(-4,0,4,0);ng.addColorStop(0,'#888890');ng.addColorStop(.5,'#f2f4f8');ng.addColorStop(1,'#80808a');c.fillStyle=ng;rr(c,-4,-54,8,5,2);c.fill();})();
  c.fillStyle='#f4f7fa';c.font='bold 12px sans-serif';c.fillText('AA',-8,-20);
  c.fillStyle='#5cc8ff';c.font='bold 11px sans-serif';c.fillText('⚡',-5,-32);
  c.save();c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,255,255,.22)';rr(c,-8,-45,3,43,1.5);c.fill();c.restore();
 }
}

