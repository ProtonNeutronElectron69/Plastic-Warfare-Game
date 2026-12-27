/* ---------------- THE 3D VIEW: THE OTHER SIX BATTLEFIELDS ----------------
   v117. 25d-view3d.js draws the match; this file builds the ground of every map
   but the Backyard: the kitchen counter, the sandbox, the living room carpet, the
   desk, the bathroom floor and the attic boards. Same rules as that file: it
   reads G and writes nothing to it, and it never calls srand().

   THE ORIGINAL MAP IS THE DESIGN. Every pattern here is the one renderTerrain
   and 07b-ground.js paint, at the same size and in the same place: four-tile
   checks on the counter, the hexagon mosaic, two-tile floorboards. What is new is
   that it is a surface: grout is a groove, a spill has an edge that catches the
   light, a rug has thickness, and the board ends in something.

   A floor is one flat sheet whose pattern is worked out per pixel, so it stays
   sharp at any zoom. V3_FLOOR holds a row per map theme:
     h, c   the pattern, in GLSL: its height at a point, and its colour and roughness
     liq    what cannot be waded through (field code 3): shallow and deep colour
     alt    a second liquid, for the kitchen's glass of orange juice
     goo    what slows and hurts (field code 2): rim and middle colour, roughness, texture
   Where the spills lie comes from the same blobs and the same tiles the simulation
   uses, through v3Mask. */
const V3_FLOOR={
 tile:{liq:['#7d849c','#abb1c0',.12],alt:['#e58a22','#c25c0c',.08],goo:['#a98a24','#4c3a08',.12,0],
  h:'float fh_(vec2 p){vec2 f=fract(p/4.)*4.;float d=min(min(f.x,4.-f.x),min(f.y,4.-f.y));return .05*smoothstep(.02,.11,d);}',
  c:'vec3 fc_(vec2 p,out float r){vec2 k=floor(p/4.),f=fract(p/4.)*4.;float d=min(min(f.x,4.-f.x),min(f.y,4.-f.y)),t=smoothstep(.03,.07,d),o=mod(k.x+k.y,2.);'+
    'float v=f_(p*.55+k*7.3);float vein=smoothstep(.06,.0,abs(v-.5))*.5*n_(p*1.3+k);vec3 a=mix(vec3(.335,.365,.385),vec3(.150,.178,.195),o)*(.94+.12*h_(k))*(.94+.12*v);a=mix(a,a*.72,vein);r=mix(.9,.2+.14*n_(p*2.3),t);return mix(vec3(.17,.19,.2),a,t);}'},
 bath:{liq:['#23628c','#3f8ab4',.05],goo:['#83669f','#988aa6',.3,2],
  h:'float hx_(vec2 p,out vec2 id){vec2 s=vec2(1.3856406,2.4),a=mod(p,s)-s*.5,b=mod(p-s*.5,s)-s*.5,g=dot(a,a)<dot(b,b)?a:b;id=p-g;g=abs(g);return .6928203-max(g.x,dot(g,vec2(.5,.8660254)));}\nfloat fh_(vec2 p){vec2 i;float d=hx_(p,i);return .06*smoothstep(.015,.12,d)+.03*smoothstep(.0,.69,d);}',
  c:'vec3 fc_(vec2 p,out float r){vec2 i;float d=hx_(p,i),t=smoothstep(.025,.05,d),k=h_(floor(i*3.+.5)),q=h_(floor(i*3.+.5)+9.);vec3 a=k<.085?vec3(.185,.155,.12)*(.9+.3*q):vec3(.375,.352,.312)*(.95+.1*q);a*=.95+.1*n_(p*3.);r=mix(.9,.16+.1*n_(p*2.),t);return mix(vec3(.16,.125,.085),a,t);}'},
 attic:{liq:['#1b1610','#342b20',.07],goo:['#b03a68','#c25580',1,3],
  h:'vec4 pl_(vec2 p){float w=floor(p.y/2.),l=9.+mod(w,3.),x=(p.x+h_(vec2(w,3.))*9.)/l,b=floor(x);float dy=min(fract(p.y/2.)*2.,2.-fract(p.y/2.)*2.),dx=min(fract(x),1.-fract(x))*l;return vec4(w,b,min(dy,dx),dx);}\nfloat gr_(vec2 p,float s){float k=n_(vec2(p.x*.35+s*17.,p.y*1.2+s*31.))*3.;return n_(vec2(p.x*.55+s*9.,p.y*7.+k*2.))*.62+n_(vec2(p.x*2.6,p.y*34.+k*4.))*.38;}\nfloat fh_(vec2 p){vec4 q=pl_(p);return .05*smoothstep(.0,.07,q.z)+.012*gr_(p,h_(q.xy));}',
  c:'vec3 fc_(vec2 p,out float r){vec4 q=pl_(p);float s=h_(q.xy),g=gr_(p,s),m=mod(q.x,3.);vec3 a=(m<1.?vec3(.070,.037,.017):m<2.?vec3(.152,.086,.042):vec3(.104,.057,.027))*(.82+.36*s);a*=.55+.85*g;vec2 kc=vec2(q.y*7.3+h_(q.xy+4.)*5.,q.x*2.+1.+(h_(q.xy+7.)-.5));float kd=length((p-kc)*vec2(.8,1.5));a*=mix(.35,1.,smoothstep(.05,.3,kd));'+
    'float dust=smoothstep(.45,.8,f_(p*.22+3.));a=mix(a,vec3(.17,.145,.115),dust*.3);if(q.w<.22&&q.w>.12&&abs(abs(fract(p.y/2.)*2.-1.)-.6)<.05)a=vec3(.05);r=.62+.25*dust;return a*smoothstep(-.01,.05,q.z);}'},
 desk:{liq:['#2c1608','#4a2810',.06],goo:['#8a4418','#3a1606',.1,0],
  h:'float wv_(vec2 p){return p.y*1.02+p.x*.16+f_(p*vec2(.13,.30))*3.6+n_(p*vec2(.5,1.4))*.38;}\nfloat fh_(vec2 p){float w=.5+.5*sin(wv_(p)*6.283);return .010*w+.006*n_(vec2(p.x*2.,p.y*38.));}',
  c:'vec3 fc_(vec2 p,out float r){float v=wv_(p),w=.5+.5*sin(v*6.283),f=n_(vec2(p.x*1.4,p.y*42.)),b=f_(p*.16+8.);vec3 a=mix(vec3(.300,.140,.038),vec3(.225,.096,.024),b);a=mix(a,vec3(.125,.040,.009),pow(w,3.)*.7);a*=.84+.26*f;r=.34+.16*f;return a;}'},
 carpet:{liq:['#2a0638','#4e1264',.07],goo:['#7b828b','#989fa7',.12,0],
  h:'float fh_(vec2 p){return .05*n_(p*16.)+.03*n_(p*37.);}',
  c:'vec3 fc_(vec2 p,out float r){float k=n_(p*16.)*.6+n_(p*37.)*.4;vec3 a=mix(vec3(.14,.108,.066),vec3(.24,.188,.122),k);a*=.86+.28*f_(p*.4);r=1.;return a;}'},
 sand:{liq:['#3a90b4','#1c5f86',.06],goo:['#8a5a24','#4a2c0e',1,4],
  h:'float fh_(vec2 p){float w=p.y*1.15+p.x*.28+f_(p*.33)*3.4;return .085*pow(.5+.5*sin(w*3.1),1.5)*(.35+.65*smoothstep(.25,.6,f_(p*.13+5.)))+.010*n_(p*19.)+.004*n_(p*47.);}',
  c:'vec3 fc_(vec2 p,out float r){float g=n_(p*47.),k=f_(p*.3),s=n_(p*29.+f_(p*3.)*9.),w=p.y*1.15+p.x*.28+f_(p*.33)*3.4;vec3 a=mix(vec3(.315,.185,.052),vec3(.415,.265,.088),k);a*=(.80+.34*g)*(.86+.2*(.5+.5*sin(w*3.1)));a*=1.-.5*smoothstep(.86,.93,s);a*=1.+.4*smoothstep(.1,.04,s);r=.96;return a;}'}
};
const V3_MPX=6;               // texels per tile in the spill mask
const V3_FL_HDR='float h_(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n_(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h_(i),h_(i+vec2(1,0)),f.x),mix(h_(i+vec2(0,1)),h_(i+vec2(1,1)),f.x),f.y);}float f_(vec2 p){return n_(p)*.5+n_(p*2.1+7.)*.3+n_(p*4.3+1.)*.2;}\n';
/* one floor material per theme. In order: the pattern, the goo, the liquid, the scorch marks. */
function v3FloorMat(th){
 const v=V3,T=v.T;v.floors=v.floors||{};if(v.floors[th])return v.floors[th];
 const F=V3_FLOOR[th],c3=h=>{const c=new T.Color(h);return 'vec3('+c.r.toFixed(4)+','+c.g.toFixed(4)+','+c.b.toFixed(4)+')'},gk=F.goo[3],num=x=>Number(x).toFixed(3);
 const m=new T.MeshStandardMaterial({roughness:1,envMapIntensity:th==='tile'||th==='bath'||th==='desk'?.7:.45,vertexColors:th==='sand'});
 m.onBeforeCompile=s=>{v3Uni(s);s.uniforms.uDec=v.u.dec;s.uniforms.uN=v.u.N;s.uniforms.uMask=v.u.mask;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+V3_WP).replace('#include <begin_vertex>','#include <begin_vertex>\nwp_=position.xz;');
  const bump=gk===3?'.10*n_(p*7.)+.05*n_(p*17.)':gk===2?'.05*bb_(p*3.)':gk===4?'.0':'.012*n_(p*3.)';
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+V3_WP+'uniform sampler2D uDec;uniform sampler2D uMask;uniform float uN;uniform float uTm;\n'+V3_GLSL_L+V3_FL_HDR+F.h+'\n'+F.c+'\n'+
    // suds: the distance to the nearest of a scatter of bubble centres, domed
    (gk===2?'float bb_(vec2 p){vec2 i=floor(p),f=fract(p);float d=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(float(x),float(y));vec2 c=o+vec2(h_(i+o),h_(i+o+5.))-f;d=min(d,length(c)-.35*h_(i+o+9.));}return sqrt(max(0.,1.-min(1.,max(0.,d)*1.5)));}\n':'')+
    'vec4 mk_(vec2 p){vec2 q=p/uN;return q.x>0.&&q.y>0.&&q.x<1.&&q.y<1.?texture2D(uMask,q):vec4(0.);}\nfloat ht_(vec2 p){vec4 k=mk_(p);float a=smoothstep(.49,.52,k.r),b=smoothstep(.49,.52,k.g);'+
    'float h=fh_(p);'+(gk===4?'h+=b*.075*sin(k.g*75.);':'h=mix(h,.05*smoothstep(.5,.66,k.g)+'+bump+',b);')+(th==='sand'?'':'h=mix(h,.075*smoothstep(.5,.64,k.r)+.006*sin(p.x*2.7+uTm*.8+sin(p.y*2.1)*1.4)+.005*sin(p.y*3.9-uTm*.7+sin(p.x*1.7)*1.6),a);')+'return h;}')
   .replace('#include <color_fragment>','#include <color_fragment>\nfloat ro_;vec4 mq_=mk_(wp_);{vec3 c=fc_(wp_,ro_);float b=smoothstep(.495,.515,mq_.g),a=smoothstep(.495,.515,mq_.r);'+
    'c*=1.-.42*smoothstep(.36,.5,mq_.g)*(1.-b)'+(th==='sand'?'*.4':'')+';'+
    (gk===4?'c=mix(c,mix('+c3(F.goo[0])+','+c3(F.goo[1])+',smoothstep(.5,1.,mq_.g))*(.75+.4*n_(wp_*31.)),b*.9);':
     '{vec3 g=mix('+c3(F.goo[0])+','+c3(F.goo[1])+',smoothstep(.5,.95,mq_.g));'+(gk===3?'g*=.6+.7*(n_(wp_*7.)*.6+n_(wp_*19.)*.4);':gk===2?'g*=.82+.3*bb_(wp_*3.);':'g*=.9+.2*n_(wp_*1.4);g+=(g*.8+.02)*smoothstep(.52,.74,f_(wp_*vec2(.42,.95)+9.))*smoothstep(.55,.8,mq_.g);if(h_(floor(wp_*9.))>.985&&length(fract(wp_*9.)-.5)<.32)g=mix(g,vec3(.85,.72,.45),.6);')+'c=mix(c,g,b);ro_=mix(ro_,'+num(F.goo[2])+',b);}')+
    (th==='sand'?'c*=vColor.rgb;':'c*=1.-.45*smoothstep(.36,.5,mq_.r)*(1.-a);{vec3 l=mix('+c3(F.liq[0])+','+c3(F.liq[1])+',smoothstep(.52,1.,mq_.r));'+(F.alt?'l=mix(l,mix('+c3(F.alt[0])+','+c3(F.alt[1])+',smoothstep(.52,1.,mq_.r)),step(.5,mq_.b));':'')+'l+=(l*.45+.016)*smoothstep(.52,.74,f_(wp_*vec2(.42,.95)+vec2(uTm*.03,3.)))*smoothstep(.55,.8,mq_.r);c=mix(c,l,a);ro_=mix(ro_,'+num(F.liq[2])+',a);}')+
    'diffuseColor.rgb=c;vec2 q_=wp_/uN;if(q_.x>0.&&q_.y>0.&&q_.x<1.&&q_.y<1.){vec4 d_=texture2D(uDec,q_);diffuseColor.rgb=mix(diffuseColor.rgb,d_.rgb/max(d_.a,.004),d_.a);ro_=mix(ro_,.95,d_.a);}}')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=ro_;')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nfloat e_=.014,h0_=ht_(wp_);vec2 dg_=vec2(ht_(wp_+vec2(e_,0.))-h0_,ht_(wp_+vec2(0.,e_))-h0_)/e_;dg_=clamp(dg_*.55,-1.2,1.2);normal=normalize(normal-(viewMatrix*vec4(dg_.x,0.,dg_.y,0.)).xyz);')
   .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*toyL(vec3(wp_.x,0.,wp_.y),vec3(0.,1.,0.))*'+(th==='tile'||th==='bath'?'.55':'1.1')+';\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=>'floor_'+th;
 return v.floors[th]=m;
}
/* Where the spills lie. R is the impassable liquid, G the burn hazard, B says
   which of two liquids it is. .5 is the shore, and every .1 past it is a fifth of
   a tile further in. The organic rim is the blob the hazard was made from; the
   tiles the simulation really marked cut it back round a resource pile. */
function v3Mask(mp,soft,isLiq,isBurn){
 const v=V3,N=mp.N,W=N*V3_MPX,d=new Uint8Array(W*W*4),K=V3_MPX;for(let i=3;i<d.length;i+=4)d[i]=255;
 const put=(cx,cy,ext,ch,f,alt)=>{const x0=Math.max(0,Math.floor((cx-ext)*K)),x1=Math.min(W-1,Math.ceil((cx+ext)*K)),y0=Math.max(0,Math.floor((cy-ext)*K)),y1=Math.min(W-1,Math.ceil((cy+ext)*K));
  for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const q=clamp(.5+.5*f((i+.5)/K,(j+.5)/K),0,1)*255|0,o=(j*W+i)*4;if(q>d[o+ch]){d[o+ch]=q;if(ch===0)d[o+2]=alt?255:0}}};
 for(const f of mp.fields||[]){
  const liq=f.code===3,m=Math.min(f.rx,f.ry);
  put(f.cx,f.cy,Math.max(f.rx,f.ry)*1.4+1.2,liq?0:1,(x,y)=>{const a=x-f.cx,b=y-f.cy,r=blobRadius(f.blob,Math.atan2(b,a)),e=(1-Math.hypot(a/(f.rx*r),b/(f.ry*r)))*m*r;return e<-1?-1:liq?Math.min(e,(soft(isLiq,x,y)-.2)*3):e},f.kind==='juice'&&mp.theme==='tile');
 }
 for(const p of mp.puddles||[])put(p.x,p.y,p.r+1.2,0,(x,y)=>{const a=x-p.x,b=y-p.y;return p.r*(1+.07*Math.sin(Math.atan2(b,a)*3+p.x))-Math.hypot(a,b)},p.col==='juice');
 if(v.u.mask.value)v.u.mask.value.dispose();
 const t=v.u.mask.value=new v.T.DataTexture(d,W,W,v.T.RGBAFormat);t.magFilter=t.minFilter=v.T.LinearFilter;t.needsUpdate=true;
 return (x,y,ch)=>{const i=Math.floor(x*K),j=Math.floor(y*K);return i<0||j<0||i>=W||j>=W?0:d[(j*W+i)*4+ch]/255};
}
/* a drawn-on sheet: `px` pixels to the tile, painted by `fn` in tile units */
function v3Sheet(w,h,px,fn){
 const v=V3,T=v.T,cv=document.createElement('canvas');cv.width=Math.round(w*px);cv.height=Math.round(h*px);const k=cv.getContext('2d');k.scale(px,px);fn(k,w,h);
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;
}
/* blades again, for anything with a pile: carpet, bath mat, fibreglass, a lawn round the sandbox.
   hf answers how tall it stands at a point (0 for none), cf gives it a colour */
function v3Pile(M,x0,y0,x1,y1,dens,hf,cf,wide){
 const v=V3,T=v.T,o=v.o,c=v.c,CH=8;
 for(let by=y0;by<y1;by+=CH)for(let bx=x0;bx<x1;bx+=CH){
  const L=[],w=Math.min(CH,x1-bx),h=Math.min(CH,y1-by);
  for(let i=0;i<w*h*dens;i++){const x=bx+v3Rnd()*w,y=by+v3Rnd()*h,q=hf(x,y);if(q>0)L.push(x,y,q)}
  if(!L.length)continue;
  const n=L.length/3,im=new T.InstancedMesh(v.blade,v.mGrass,n);
  for(let i=0;i<n;i++){const x=L[3*i],y=L[3*i+1],q=L[3*i+2],s=wide||.95+q*.75;o.position.set(x,-.01,y);o.rotation.set((v3Rnd()-.5)*.5,v3Rnd()*6.28,(v3Rnd()-.5)*.5,'XYZ');o.scale.set(s,q,s);o.updateMatrix();im.setMatrixAt(i,o.matrix);cf(x,y,q,c);im.setColorAt(i,c)}
  im.receiveShadow=true;im.computeBoundingSphere();im._full=n;v.grass.push(im);M.add(im);
 }
}
/* the ground of any map but the Backyard */
function v3BuildRoom(M,mp,soft,isLiq,isBurn){
 const v=V3,T=v.T,th=mp.theme,N=mp.N,B=V3_EDGE,o=v.o,c=v.c;
 const add=(g,m,x,h,y,cast)=>{const q=new T.Mesh(g,m);q.position.set(x,h,y);q.receiveShadow=true;q.castShadow=!!cast;M.add(q);return q};
 const own=p=>{const m=new T.MeshStandardMaterial(Object.assign({roughness:.8,envMapIntensity:.45},p));m._own=1;return m};
 const box=(x,y,h,w,d,t,m,cast)=>add(new T.BoxGeometry(w,t,d),m,x,h,y,cast);
 const inst=(g,m,L,cast)=>{if(!L.length)return;const im=new T.InstancedMesh(g,m,L.length);L.forEach((q,i)=>{o.position.set(q[0],q[1],q[2]);o.rotation.set(q[3]||0,q[4]||0,q[5]||0,'YXZ');const s=q[6]||[1,1,1];o.scale.set(s[0],s[1],s[2]);o.updateMatrix();im.setMatrixAt(i,o.matrix);if(q[7])im.setColorAt(i,c.set(q[7]))});im.castShadow=cast!==false;im.receiveShadow=true;im.frustumCulled=false;M.add(im);return im};
 const mask=v3Mask(mp,soft,isLiq,isBurn),liq=(x,y)=>mask(x,y,0),goo=(x,y)=>mask(x,y,1),fm=v3FloorMat(th);
 const inR=(p,x,y,e)=>p&&x>p.x-(e||0)&&x<p.x+p.w+(e||0)&&y>p.y-(e||0)&&y<p.y+p.h+(e||0);
 const wet=(x,y)=>liq(x,y)>.45||goo(x,y)>.45;
 v.covered=(x,y)=>liq(x,y)>.42;
 /* ---- the floor itself ---- */
 if(th==='sand'){
  // sand gives way: ponds are hollows with water in them, the soft pits dish in, the moat is a trench
  const Q=5,geo=new T.PlaneGeometry(N,N,N*Q,N*Q);geo.rotateX(-Math.PI/2);geo.translate(N/2,0,N/2);geo.deleteAttribute('uv');
  const ps=geo.attributes.position,col=new Float32Array(ps.count*3),mo=mp.moat,gate=a=>{for(let k=0;k<4;k++){let d=Math.abs(a-k*Math.PI/2);d=Math.min(d,Math.PI*2-d);if(d<.34)return true}return false};
  for(let i=0;i<ps.count;i++){
   const x=ps.getX(i),y=ps.getZ(i),l=liq(x,y),g=goo(x,y);let h=(v3Fbm(x*.9,y*.9)-.55)*.09,w=1;
   const hole=v3Sm(.46,.8,l);h=h*(1-hole)-hole*.6+.08*v3Sm(.2,.45,l)*(1-v3Sm(.45,.6,l));w*=1-.42*v3Sm(.3,.52,l);
   if(g>.3)h+=.06*v3Sm(.3,.5,g)*(1-v3Sm(.5,.6,g))-.13*v3Sm(.5,1,g);
   if(mo){const a=Math.atan2(y-mo.cy,x-mo.cx),r=Math.abs(Math.hypot(x-mo.cx,y-mo.cy)-mo.r),aa=(a+Math.PI*2)%(Math.PI*2);if(r<1.1&&!gate(aa)){const t=v3Sm(.62,.12,r)||0,q=1-v3Sm(.12,.62,r);h+=-.17*q+.07*v3Sm(.5,.72,r)*(1-v3Sm(.72,1.1,r));w*=1-.55*q}}
   for(const p of mp.patches||[])if(inR(p,x,y,.4)){const e=Math.min(x-p.x,p.x+p.w-x,y-p.y,p.y+p.h-y)+(v3Fbm(x*1.3,y*1.3)-.5);w*=1-.4*v3Sm(-.2,.35,e)}
   ps.setY(i,h);col[3*i]=w;col[3*i+1]=w*w*.35+w*.65;col[3*i+2]=w*w;
  }
  geo.setAttribute('color',new T.BufferAttribute(col,3));geo.computeVertexNormals();add(geo,fm,0,0,0);
  const wg=new T.PlaneGeometry(N,N);wg.rotateX(-Math.PI/2);add(wg,v.mSea,N/2,-.24,N/2);
 }else{const g=new T.PlaneGeometry(N,N);g.rotateX(-Math.PI/2);g.translate(N/2,0,N/2);add(g,fm,0,0,0)}
 /* ---- what the board ends in ---- */
 const planks=(x0,y0,x1,y1,h,tone)=>{ // a plain wooden floor, drawn once
  const t=v3Sheet(8,8,64,k=>{for(let r=0;r<8;r++){const s=.8+.35*v3H2(r,3);k.fillStyle=shade(tone,s);k.fillRect(0,r,8,1);for(let i=0;i<26;i++){k.fillStyle='rgba(20,10,4,'+(.05+.1*v3H2(i,r))+')';k.fillRect(v3H2(i,r+9)*8-1,r+v3H2(i+3,r)*1,1+v3H2(i,r+1)*4,.012+.02*v3H2(i,r+2))}k.fillStyle='rgba(0,0,0,.6)';k.fillRect(0,r,8,.03);k.fillRect(v3H2(r,5)*7.9,r,.03,1)}});
  t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set((x1-x0)/8,(y1-y0)/8);const g=new T.PlaneGeometry(x1-x0,y1-y0);g.rotateX(-Math.PI/2);add(g,own({map:t,roughness:.5}),(x0+x1)/2,h,(y0+y1)/2);
 };
 const around=(w,h,t,m,sides)=>{for(const s of sides||[0,1,2,3]){const e=N/2;if(s===0)box(e,-w/2,h,N+2*w,w,t,m,true);if(s===1)box(-w/2,e,h,w,N,t,m,true);if(s===2)box(e,N+w/2,h,N+2*w,w,t,m,true);if(s===3)box(N+w/2,e,h,w,N,t,m,true)}};
 const wall=(col,skirt,H,tex)=>{ // the two far sides, which can hide nothing from this camera
  for(const s of[0,1]){const L=N+40,g=new T.PlaneGeometry(L,H);const m=own(tex?{map:tex(L,H),roughness:.35}:{color:col,roughness:.95});const q=add(g,m,s?-.3:L/2-1,H/2,s?L/2-1:-.3);if(s)q.rotation.y=Math.PI/2;
   if(skirt){const k=own({color:skirt,roughness:.45});if(s){box(-.16,L/2-1,.5,.32,L,1,k,true);box(-.2,L/2-1,1.04,.2,L,.1,k,true)}else{box(L/2-1,-.16,.5,L,.32,1,k,true);box(L/2-1,-.2,1.04,L,.2,.1,k,true)}}}
 };
 if(th==='tile'){ // a worktop: a splashback behind, a rounded lip and cupboard doors in front
  wall(null,null,12,(L,H)=>{const t=v3Sheet(4,2,96,k=>{k.fillStyle='#5d656a';k.fillRect(0,0,4,2);for(let r=0;r<2;r++)for(let i=-1;i<3;i++){const x=i*2+(r?1:0),g=k.createLinearGradient(0,r,0,r+1);g.addColorStop(0,'#aab2b6');g.addColorStop(.15,'#979fa4');g.addColorStop(1,'#8b9499');k.fillStyle=g;k.fillRect(x+.03,r+.03,1.94,.94)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(L/4,H/2);return t});
  const lip=own({color:'#868e93',roughness:.25}),g=new T.CylinderGeometry(.45,.45,N+.9,20);g.rotateZ(Math.PI/2);add(g,lip,N/2,-.45,N,true);const g2=new T.CylinderGeometry(.45,.45,N+.9,20);g2.rotateX(Math.PI/2);add(g2,lip,N,-.45,N/2,true);
  const wd=own({color:'#7d5a38',roughness:.6}),dk=own({color:'#4c3420',roughness:.7}),kn=own({color:'#b9bfc6',metalness:.8,roughness:.25});box(N/2,N-.3,-5.9,N,.6,10,wd,false);box(N-.3,N/2,-5.9,.6,N,10,wd,false);
  const D=[],P=[],W2=9;for(let i=0;i<N/W2;i++){const x=(i+.5)*W2;D.push([x,-5.6,N+.02,0,0,0],[N+.02,-5.6,x,0,Math.PI/2,0]);P.push([x+3.4,-2.6,N+.3],[N+.3,-2.6,x-3.4])}
  inst(new T.BoxGeometry(W2-.4,8,.22),dk,D,false);inst(new T.SphereGeometry(.3,14,10),kn,P,false);
 }else if(th==='desk'){ // the desktop overhangs a dark room
  const e=own({color:'#7c4a22',roughness:.4}),g=new T.CylinderGeometry(.6,.6,N+1.2,20);g.rotateZ(Math.PI/2);const g2=new T.CylinderGeometry(.6,.6,N+1.2,20);g2.rotateX(Math.PI/2);
  add(g,e,N/2,-.6,N,true);add(g2,e,N,-.6,N/2,true);add(g.clone(),e,N/2,-.6,0,true);add(g2.clone(),e,0,-.6,N/2,true);box(N/2,N-1,-3.4,N-2,.5,4.6,own({color:'#5c3517',roughness:.55}),false);box(N-1,N/2,-3.4,.5,N-2,4.6,own({color:'#5c3517',roughness:.55}),false);
  const kn=own({color:'#c99c44',metalness:.7,roughness:.3}),P=[];for(let i=0;i<4;i++){const x=(i+.5)*N/4;P.push([x,-3.2,N-.6],[N-.6,-3.2,x])}inst(new T.SphereGeometry(.42,16,12),kn,P,false);
 }else if(th==='carpet'){wall('#5d6a5c','#b0aa9c',14);const br=own({color:'#b48f45',metalness:.7,roughness:.35});around(.35,.0,.09,br,[2,3]);planks(-1,N+.3,N+30,N+30,-.04,'#6b4527');planks(N+.3,-1,N+30,N+.3,-.04,'#6b4527')}
 else if(th==='bath'){
  wall(null,'#aaa69c',12,(L,H)=>{const t=v3Sheet(4,4,64,k=>{k.fillStyle='#4e6163';k.fillRect(0,0,4,4);for(let y=0;y<2;y++)for(let x=0;x<2;x++){const g=k.createLinearGradient(x*2,y*2,x*2+2,y*2+2);g.addColorStop(0,'#7fa5a8');g.addColorStop(1,'#638a8e');k.fillStyle=g;k.fillRect(x*2+.04,y*2+.04,1.92,1.92)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(L/4,H/4);return t});
  around(1.4,-.02,.2,own({color:'#b7ab9a',roughness:.3}),[2,3]);planks(-1,N+1.4,N+30,N+30,-.12,'#4e3622');planks(N+1.4,-1,N+30,N+1.4,-.12,'#4e3622');
 }else if(th==='attic'){ // the boards stop, and the joists and the wadding between them show
  wall(null,null,18,(L,H)=>{const t=v3Sheet(8,8,48,k=>{for(let r=0;r<4;r++){k.fillStyle=shade('#5e452c',.75+.4*v3H2(r,8));k.fillRect(0,r*2,8,2);for(let i=0;i<30;i++){k.fillStyle='rgba(20,12,4,.13)';k.fillRect(v3H2(i,r)*8-1,r*2+v3H2(i,r+4)*2,3*v3H2(i,r+6),.03)}k.fillStyle='rgba(0,0,0,.65)';k.fillRect(0,r*2,8,.07)}});t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(L/8,H/8);return t});
  const j=own({color:'#6a4c2e',roughness:.9}),J=[];for(let x=0;x<=N+B;x+=4)J.push([x,-.55,N+B/2,0,0,0,[.5,1,B]]);for(let y=0;y<=N;y+=4)J.push([N+B/2,-.55,y,0,0,0,[B,1,.5]]);inst(new T.BoxGeometry(1,1,1),j,J);
  const g=new T.PlaneGeometry(N+B,B);g.rotateX(-Math.PI/2);add(g,own({color:'#7c2f4c',roughness:1}),(N+B)/2,-.75,N+B/2);const g2=new T.PlaneGeometry(B,N);g2.rotateX(-Math.PI/2);add(g2,own({color:'#7c2f4c',roughness:1}),N+B/2,-.75,N/2);around(.12,-.3,.6,j,[2,3]);
 }else if(th==='sand'){ // the sandbox's own timber frame, set in the lawn
  const w=own({map:v3Sheet(16,1.4,40,(k,W,H)=>{k.fillStyle='#7a4a28';k.fillRect(0,0,W,H);for(let i=0;i<90;i++){k.fillStyle='rgba(50,24,8,'+(.06+.12*v3H2(i,1))+')';k.fillRect(v3H2(i,2)*W-2,v3H2(i,3)*H,2+v3H2(i,4)*7,.02+.03*v3H2(i,5))}}),roughness:.85});around(1.4,.12,.9,w);
  const pg=new T.PlaneGeometry(N+2*B,N+2*B);pg.rotateX(-Math.PI/2);add(pg,own({color:'#24380f',roughness:1}),N/2,-.32,N/2).position.y=-.62;
  v3Pile(M,-B,-B,N+B,N+B,20,(x,y)=>x>-1.5&&y>-1.5&&x<N+1.5&&y<N+1.5?0:.16+.1*v3Fbm(x*.8,y*.8)+v3Sm(3,9,Math.max(-x,-y,x-N,y-N))*(.3+.4*v3Rnd()),(x,y,h,k)=>k.setHSL(.25-.03*v3Fbm(x*.35,y*.35)+v3Rnd()*.018,.56,.12+.05*v3Fbm(x*.4,y*.4)+v3Rnd()*.03));
  inst(new T.CylinderGeometry(.12,.12,.06,12),own({color:'#8a9098',metalness:.7,roughness:.35}),[-.7,N+.7].flatMap(a=>[-.7,N*.33,N*.66,N+.7].flatMap(b=>[[a,.59,b],[b,.59,a]])),false);
 }
 /* ---- pile: the carpet stands up, and lies down again under wheels ---- */
 const rug=mp.rug,bk=mp.bookOpen,mat=mp.mat;
 if(th==='carpet')v3Pile(M,0,0,N,N,44,(x,y)=>wet(x,y)||inR(rug,x,y,-.05)||inR(bk,x,y,.35)?0:.045+.02*v3Rnd(),(x,y,h,k)=>{const b=Math.floor(y/4)%2?.022:-.018,f=v3Fbm(x*.5,y*.5);k.setHSL(.094+v3Rnd()*.012,.30+.05*f,.128+b*.8+.04*f+v3Rnd()*.03)},.95);
 if(th==='attic')v3Pile(M,0,0,N,N,46,(x,y)=>{const g=goo(x,y);return g>.5?.05+.22*v3Sm(.5,.8,g)*(.6+.4*v3Rnd()):0},(x,y,h,k)=>k.setHSL(.93+v3Rnd()*.02,.62,.27+.13*v3Rnd()),2.2);
 if(th==='attic')v3Pile(M,0,0,N+B,N+B,9,(x,y)=>x<N+.3&&y<N+.3?0:(x%4<.4||x%4>3.6||y%4<.4||y%4>3.6)?0:.0001,(x,y,h,k)=>k.set('#a84a70'),2);
 /* ---- set pieces ---- */
 const cloth=(p,tex,rough,lift,fold)=>{const g=new T.PlaneGeometry(p.w,p.h,Math.round(p.w*3),Math.round(p.h*3));g.rotateX(-Math.PI/2);const q=g.attributes.position;for(let i=0;i<q.count;i++){const a=q.getX(i),b=q.getZ(i),e=Math.min(p.w/2-Math.abs(a),p.h/2-Math.abs(b));q.setY(i,lift*v3Sm(-.01,.12,e)+(fold||0)*(v3Fbm(a*.8+4,b*.8)-.4)+.006)}g.computeVertexNormals();const m=own({map:tex,roughness:rough==null?.95:rough});v3Over(m);return add(g,m,p.x+p.w/2,0,p.y+p.h/2,true)};
 const weave=(k,w,h,a)=>{k.globalAlpha=a;for(let i=0;i<w;i+=.09){k.fillStyle=(i/.09&1)?'#000':'#fff';k.fillRect(i,0,.03,h)}for(let i=0;i<h;i+=.09){k.fillStyle=(i/.09&1)?'#000':'#fff';k.fillRect(0,i,w,.03)}k.globalAlpha=1};
 if(rug){
  cloth(rug,v3Sheet(rug.w,rug.h,40,(k,w,h)=>{const cr='#a8946c',nv='#1c2539';k.fillStyle='#2b3650';k.fillRect(0,0,w,h);for(let y=0;y<h;y+=4){k.fillStyle=(y/4&1)?'rgba(255,255,255,.035)':'rgba(0,0,0,.05)';k.fillRect(0,y,w,4)}
   k.strokeStyle=cr;k.lineWidth=.34;k.strokeRect(.3,.3,w-.6,h-.6);k.strokeStyle=nv;k.lineWidth=.12;k.strokeRect(.62,.62,w-1.24,h-1.24);k.strokeStyle=cr;k.lineWidth=.09;k.strokeRect(1.6,1.6,w-3.2,h-3.2);
   k.fillStyle=cr;for(let i=1;i<w-1;i+=1.12)for(const y of[1.12,h-1.12]){k.beginPath();k.arc(i+.05,y,.13,0,7);k.fill()}for(let i=1.6;i<h-1;i+=1.12)for(const x of[1.12,w-1.12]){k.beginPath();k.arc(x,i,.13,0,7);k.fill()}
   k.globalAlpha=.5;k.beginPath();k.moveTo(w/2,h*.28);k.lineTo(w*.68,h/2);k.lineTo(w/2,h*.72);k.lineTo(w*.32,h/2);k.closePath();k.fill();k.globalAlpha=1;k.strokeStyle=nv;k.lineWidth=.12;k.stroke();weave(k,w,h,.06)}),1,.045,.02);
  const F=[];for(let y=.1;y<rug.h;y+=.16)for(const s of[0,1])if(!wet(rug.x+(s?rug.w+.2:-.2),rug.y+y))F.push([rug.x+(s?rug.w+.2:-.2),.03,rug.y+y,0,(v3Rnd()-.5)*.5,0]);inst(new T.BoxGeometry(.45,.03,.05),own({color:'#b8a780',roughness:1}),F,false);
 }
 if(mp.board){const p=mp.board; // the chopping board, with the salad still on it
  const t=v3Sheet(p.w,p.h,48,(k,w,h)=>{for(let r=0;r<6;r++){k.fillStyle=shade('#a06c34',.86+.24*v3H2(r,2));k.fillRect(0,r*h/6,w,h/6+.02);for(let i=0;i<34;i++){k.fillStyle='rgba(84,46,14,'+(.06+.12*v3H2(i,r))+')';k.fillRect(v3H2(i,r+20)*w-2,(r+v3H2(i,r+30))*h/6,2+v3H2(i,r+40)*7,.02+.03*v3H2(i,r))}k.fillStyle='rgba(60,32,10,.55)';k.fillRect(0,r*h/6,w,.035)}
   k.strokeStyle='rgba(74,40,14,.6)';k.lineWidth=.22;k.strokeRect(.8,.8,w-1.6,h-1.6);k.strokeStyle='rgba(255,226,170,.35)';k.lineWidth=.06;k.strokeRect(.92,.92,w-1.84,h-1.84);for(let i=0;i<40;i++){k.strokeStyle='rgba(60,34,12,.2)';k.lineWidth=.025;k.beginPath();const x=2+v3H2(i,71)*(w-4),y=2+v3H2(i,72)*(h-4);k.moveTo(x,y);k.lineTo(x+.6+v3H2(i,73),y+v3H2(i,74)*.8-.4);k.stroke()}});
  // thin enough to walk onto; spills on it are drawn by the floor, so it is cut away where one lies
  const g=new T.PlaneGeometry(p.w,p.h);g.rotateX(-Math.PI/2);const m=own({map:t,roughness:.6});v3Over(m);add(g,m,p.x+p.w/2,.03,p.y+p.h/2);const ed=own({color:'#8a5a2a',roughness:.7});
  for(const s of[0,1]){box(p.x+p.w/2,p.y+s*p.h,.015,p.w+.16,.16,.09,ed,true);box(p.x+s*p.w,p.y+p.h/2,.015,.16,p.h,.09,ed,true)}
  const P=(n,u,w,r,s)=>{const x=p.x+p.w*u,y=p.y+p.h*w;if(!wet(x,y))v.statics.push([n,'x',x,.035,y,r,s])};
  for(const q of[[.2,.3],[.28,.5],[.18,.66]])P('tomato',q[0],q[1],q[0]*9,1.15);for(const q of[[.62,.28],[.7,.44]])P('cuke',q[0],q[1],q[1]*9,1.15);P('knife',.5,.78,-.2,1);
 }
 for(const p of mp.patches||[]){
  if(th==='sand')continue;
  const w=p.w,h=p.h;
  if(p.towel){const q=t=>`hsl(${TOWEL_HUE},${t})`;cloth(p,v3Sheet(w,h,48,k=>{k.fillStyle=q('30%,40%');k.fillRect(0,0,w,h);k.fillStyle=q('34%,48%');k.fillRect(0,0,w,h*.46);k.fillStyle=q('40%,27%');for(const y of[.12,.2,.78,.86])k.fillRect(0,h*y,w,h*.045);k.strokeStyle=q('36%,28%');k.lineWidth=.16;k.strokeRect(.08,.08,w-.16,h-.16);for(let i=0;i<w*h*60;i++){k.fillStyle=v3Rnd()<.5?'rgba(255,255,255,.09)':'rgba(0,20,24,.1)';k.fillRect(v3Rnd()*w,v3Rnd()*h,.05,.05)}}),1,.05,.05);continue}
  const dark=th==='desk'&&/^rgba\((\d+)/.exec(p.fill||'')&&+RegExp.$1<90,soft2=th!=='desk';
  const t=v3Sheet(w,h,40,k=>{k.fillStyle=dark?'#33251b':th==='attic'?'#a39a86':'#a9aaa8';k.fillRect(0,0,w,h);
   if(dark){for(let i=0;i<w*h*30;i++){k.fillStyle=v3Rnd()<.5?'rgba(255,255,255,.03)':'rgba(0,0,0,.09)';k.fillRect(v3Rnd()*w,v3Rnd()*h,.06,.06)}k.strokeStyle='#1c130c';k.lineWidth=.3;k.strokeRect(.15,.15,w-.3,h-.3);k.strokeStyle='#7a6248';k.lineWidth=.05;k.setLineDash([.25,.18]);k.strokeRect(.42,.42,w-.84,h-.84)}
   else if(soft2){weave(k,w,h,.05);k.strokeStyle='rgba(110,104,92,.7)';k.lineWidth=.1;k.strokeRect(.1,.1,w-.2,h-.2);k.lineWidth=.06;k.strokeRect(1.2,1.2,w-2.4,h-2.4);k.fillStyle='rgba(80,74,60,.09)';k.fillRect(w*.5-.03,0,.06,h);k.fillRect(0,h*.5-.03,w,.06)}
   else{k.strokeStyle='rgba(120,130,150,.4)';k.lineWidth=.035;for(let y=1.6;y<h-1;y+=.62){k.beginPath();k.moveTo(1.2,y);k.lineTo(w-1.2,y);k.stroke()}k.strokeStyle='rgba(180,70,70,.45)';k.beginPath();k.moveTo(2,0);k.lineTo(2,h);k.stroke();k.strokeStyle='rgba(40,50,90,.6)';k.lineWidth=.07;for(let r=0;r<5;r++){k.beginPath();const y=2.15+r*.62;for(let x=2.4;x<w*(.5+.35*v3H2(r,6));x+=.12)k.lineTo(x,y+.13*Math.sin(x*9+r)*v3H2(x*3|0,r)-.05);k.stroke()}}});
  cloth(p,t,dark?.85:.9,dark?.05:.03,soft2?.05:.0);
 }
 if(mat){const hue=mat.hue!=null?mat.hue:200,h=hue/360;cloth(mat,v3Sheet(mat.w,mat.h,8,(k,w,q)=>{k.fillStyle=`hsl(${hue},38%,30%)`;k.fillRect(0,0,w,q)}),1,.05,0).receiveShadow=true;
  v3Pile(M,mat.x+.1,mat.y+.1,mat.x+mat.w-.1,mat.y+mat.h-.1,70,(x,y)=>wet(x,y)?0:.15+.05*v3Rnd(),(x,y,z,k)=>{const e=Math.min(x-mat.x,mat.x+mat.w-x,y-mat.y,mat.y+mat.h-y),b=e>.7&&e<1.05?.16:0;k.setHSL(h,.48,.20+b*.8+.09*v3Rnd())},1.9);
  const F=[];for(let x=.1;x<mat.w;x+=.2)for(const s of[0,1])if(!wet(mat.x+x,mat.y+(s?mat.h+.2:-.2)))F.push([mat.x+x,.03,mat.y+(s?mat.h+.2:-.2),0,1.57+(v3Rnd()-.5)*.4,0]);inst(new T.BoxGeometry(.42,.03,.05),own({color:`hsl(${hue},30%,72%)`,roughness:1}),F,false)}
 if(mp.track){const t=mp.track,pt=(a,f)=>[t.cx+Math.cos(a)*(t.rx+f),t.cy+Math.sin(a)*(t.ry+f*t.ry/t.rx)],S=[];
  for(let a=0;a<Math.PI*2-.05;a+=.12){const p=pt(a,-.42),q=pt(a,.42);S.push([(p[0]+q[0])/2,.05,(p[1]+q[1])/2,0,-Math.atan2(q[1]-p[1],q[0]-p[0]),0])}
  inst(new T.BoxGeometry(1.05,.06,.22),own({color:'#6e4a28',roughness:.9}),S);
  for(const f of[-.26,.26]){const P=[];for(let i=0;i<96;i++){const q=pt(i/96*Math.PI*2,f);P.push(new T.Vector3(q[0],.105,q[1]))}add(new T.TubeGeometry(new T.CatmullRomCurve3(P,true),192,.045,6,true),own({color:'#4a2e18',roughness:.45}),0,0,0,true)}}
 if(bk){const w=bk.w,h=bk.h,hue=bk.hue!=null?bk.hue:200;{const m=own({color:`hsl(${hue},58%,26%)`,roughness:.6});v3Over(m);box(bk.x+w/2,bk.y+h/2,.05,w+.7,h+.7,.08,m,true)} // the picture book, lying open
  const t=v3Sheet(w,h,64,k=>{k.fillStyle='#a8a498';k.fillRect(0,0,w,h);k.strokeStyle='rgba(90,90,120,.25)';k.lineWidth=.03;for(let i=1;i<4;i++)for(const a of[.6,w/2+.6]){k.beginPath();k.moveTo(a,h*i/4);k.lineTo(a+w/2-1.2,h*i/4);k.stroke()}
   k.fillStyle=k.strokeStyle='#e8b422';k.beginPath();k.arc(w*.25,h*.3,.5,0,7);k.fill();k.lineWidth=.12;for(let i=0;i<8;i++){const a=i*.785;k.beginPath();k.moveTo(w*.25+Math.cos(a)*.65,h*.3+Math.sin(a)*.65);k.lineTo(w*.25+Math.cos(a)*.95,h*.3+Math.sin(a)*.95);k.stroke()}
   k.strokeStyle='#2f7a22';k.lineWidth=.2;k.beginPath();k.moveTo(w*.08,h*.75);k.quadraticCurveTo(w*.17,h*.52,w*.26,h*.75);k.quadraticCurveTo(w*.33,h*.58,w*.42,h*.75);k.stroke();
   k.fillStyle='#d9b878';k.fillRect(w*.66,h*.45,1.5,1.25);k.fillStyle='#c23a30';k.beginPath();k.moveTo(w*.66-.3,h*.45);k.lineTo(w*.66+.75,h*.24);k.lineTo(w*.66+1.8,h*.45);k.fill();k.fillStyle='#3f7fc0';k.fillRect(w*.66+.2,h*.5,.4,.4);k.fillStyle='#5a3c20';k.fillRect(w*.66+.9,h*.52,.36,.83)});
  const g=new T.PlaneGeometry(w,h,40,2);g.rotateX(-Math.PI/2);const q=g.attributes.position;for(let i=0;i<q.count;i++){const a=Math.abs(q.getX(i))/(w/2);q.setY(i,.10+.11*Math.pow(1-a,1.6)*v3Sm(0,.09,a))}g.computeVertexNormals();const m=own({map:t,roughness:.85});v3Over(m);add(g,m,bk.x+w/2,0,bk.y+h/2,true)}
 if(mp.tub)v3Tub(M,mp,add,own);
 /* ---- loose bits ---- */
 const scat=(g,m,max,tries,f,cast)=>{const L=[];for(let i=0;i<tries&&L.length<max;i++){const q=f(v3Rnd()*N,v3Rnd()*N);if(q)L.push(q)}return inst(g,m,L,cast)};
 const ico=new T.IcosahedronGeometry(.07,1);
 if(th==='sand')inst(ico,v.mPlain,(mp.deco||[]).filter(d=>d.t==='pebble'&&!wet(d.x,d.y)).map(d=>{const s=(d.s||1)*1.35;return [d.x,.02,d.y,v3Rnd()*3,v3Rnd()*6,0,[s*1.2,s*.7,s],shade('#a89c88',.65+.55*v3Rnd())]}));
 if(th==='bath'){const m=new T.MeshPhysicalMaterial({color:'#f4eefb',roughness:.06,transparent:true,opacity:.55,clearcoat:1,envMapIntensity:1.6});m._own=1;scat(new T.SphereGeometry(.1,14,10),m,1500,60000,(x,y)=>{const g=goo(x,y);if(g<.5)return 0;const s=.4+1.6*Math.pow(v3Rnd(),2.4);return [x,.03*s,y,0,0,0,[s,s*.8,s]]},false)}
}
/* a sheet lying on the floor must not hide a spill that lies on the sheet: cut it away there */
function v3Over(m){
 m.onBeforeCompile=s=>{s.uniforms.uMask=V3.u.mask;s.uniforms.uN=V3.u.N;s.uniforms.uDec=V3.u.dec;
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+V3_WP).replace('#include <begin_vertex>','#include <begin_vertex>\nwp_=(modelMatrix*vec4(position,1.)).xz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+V3_WP+'uniform sampler2D uMask;uniform sampler2D uDec;uniform float uN;')
   .replace('#include <map_fragment>','#include <map_fragment>\n{vec4 k_=texture2D(uMask,wp_/uN);float e_=max(k_.r,k_.g);if(e_>.497)discard;diffuseColor.rgb*=1.-.45*smoothstep(.38,.5,e_);vec4 d_=texture2D(uDec,wp_/uN);diffuseColor.rgb=mix(diffuseColor.rgb,d_.rgb/max(d_.a,.004),d_.a);}')};
 m.customProgramCacheKey=()=>'over';
}
/* The drained bathtub. Its rim is props in the simulation, one every tenth of a
   radian, with gaps to walk in by; here each unbroken run of them is one moulding. */
function v3Tub(M,mp,add,own){
 const v=V3,T=v.T,t=mp.tub,ct=Math.cos(t.th||0),st=Math.sin(t.th||0),at=(a,k)=>{const u=t.rx*k*Math.cos(a),w=t.ry*k*Math.sin(a);return [t.cx+u*ct-w*st,t.cy+u*st+w*ct]};
 const en=new T.MeshPhysicalMaterial({color:'#a3b0b8',roughness:.16,clearcoat:.8,clearcoatRoughness:.1,envMapIntensity:.8,side:T.DoubleSide,vertexColors:true});en._own=1;
 { // the enamel floor: pale in the middle, a tide line, darker toward the wall
  const P=[],C=[],X=[],R=[0,.2,.4,.6,.72,.77,.785,.8,.87,.88,.89,.95,1.0],K=72;
  R.forEach((r,i)=>{for(let k=0;k<K;k++){const q=at(k/K*Math.PI*2,r),s=i===6||i===9?.72:1-.2*v3Sm(.7,1,r);P.push(q[0],.012+.05*v3Sm(.75,1,r),q[1]);C.push(s*.98,s,s*1.02)}});
  for(let i=0;i<R.length-1;i++)for(let k=0;k<K;k++){const a=i*K+k,b=i*K+(k+1)%K,c=a+K,d=b+K;X.push(a,b,c,b,d,c)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(X);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){for(let i=0;i<X.length;i+=3){const q=X[i];X[i]=X[i+1];X[i+1]=q}g.setIndex(X);g.computeVertexNormals()}add(g,en,0,0,0);
 }
 const S=mp.props.filter(p=>p.t==='tubrim').map(p=>{const x=p.x-t.cx,y=p.y-t.cy,u=(x*ct+y*st)/t.rx,w=(-x*st+y*ct)/t.ry;return (Math.atan2(w,u)+Math.PI*2)%(Math.PI*2)}).sort((a,b)=>a-b);
 if(S.length){
  let i0=0;for(let i=0;i<S.length;i++){const p=S[(i+S.length-1)%S.length]-(i?0:Math.PI*2);if(S[i]-p>.16){i0=i;break}}
  const runs=[];let run=null,last=null;for(let i=0;i<S.length;i++){const a=S[(i0+i)%S.length]+(i0+i>=S.length?Math.PI*2:0);if(!run||a-last>.16)runs.push(run=[a,a]);run[1]=last=a}
  // the moulding's cross-section: (across, up), outside foot to inside foot
  const Q=[[.42,0],[.40,.42],[.46,.56],[.40,.68],[.24,.75],[0,.77],[-.24,.75],[-.38,.68],[-.42,.56],[-.36,.4],[-.44,.0]],K=Q.length;
  for(const [a0,a1] of runs){
   const n=Math.max(2,Math.round((a1-a0)/.05)),P=[],C=[],X=[],ring=(x,y,nx,ny,s)=>{for(const q of Q){P.push(x+nx*q[0]*s,q[1]*(s<1?.55+.45*s:1),y+ny*q[0]*s);C.push(1,1,1)}};
   for(let i=-3;i<=n+3;i++){const a=a0+(a1-a0)*clamp(i,0,n)/n,p=at(a,1),e=at(a+.001,1),l=Math.hypot(e[0]-p[0],e[1]-p[1]),tx=(e[0]-p[0])/l,ty=(e[1]-p[1])/l,o=i<0?i:i>n?i-n:0,s=o?Math.sqrt(Math.max(.0004,1-(o/3)**2)):1,off=o*.14+Math.sign(o)*.02;ring(p[0]+tx*off,p[1]+ty*off,ty,-tx,s)}
   for(let i=0;i<n+6;i++)for(let k=0;k<K-1;k++){const a=i*K+k;X.push(a,a+K,a+1,a+1,a+K,a+K+1)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(X);g.computeVertexNormals();add(g,en,0,0,0,true);
  }
 }
 // the plughole, its cross bars, and the plug on its chain
 const da=t.drainA||1,x=t.cx+Math.cos(da)*t.rx*.28,y=t.cy+Math.sin(da)*t.ry*.28,ch=own({color:'#b6bfc6',metalness:.85,roughness:.22}),dk=own({color:'#14181c',roughness:.6});
 let g=new T.TorusGeometry(.3,.06,10,28);g.rotateX(Math.PI/2);add(g,ch,x,.03,y,true);g=new T.CircleGeometry(.28,24);g.rotateX(-Math.PI/2);add(g,dk,x,.022,y);
 for(const a of[0,Math.PI/2]){const b=add(new T.BoxGeometry(.56,.03,.05),ch,x,.035,y);b.rotation.y=a+.4}
 const P=[];for(let i=0;i<8;i++)P.push(new T.Vector3(x+.35+i*.17,.05,y+.12*Math.sin(i*1.1)));add(new T.TubeGeometry(new T.CatmullRomCurve3(P),40,.022,5),ch,0,0,0,true);add(new T.CylinderGeometry(.24,.2,.13,22),dk,x+1.65,.07,y+.1,true);
}
