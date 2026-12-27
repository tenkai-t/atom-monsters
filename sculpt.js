// Geometry for the clearing. Y is up, local +Z looks towards the viewer.
// Static surfaces sharing a joint are welded into one indexed draw batch.
import * as T from './lens.js?v=540'
export {T}
export const {sin,cos,PI,abs,max,min,sqrt,pow,floor,atan2}=Math, tau=2*PI
export const V=(...v)=>new T.Vector3(...v),sat=x=>min(1,max(0,x)),mix=(a,b,t)=>a+(b-a)*t
export const smooth=(a,b,t)=>{t=sat((t-a)/(b-a));return t*t*(3-2*t)}
export const ease=(a,b,rate,dt)=>mix(a,b,1-Math.exp(-rate*dt))
export const angle=(a,b)=>atan2(sin(b-a),cos(b-a))
export function seeded(state){return ()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)}
export function joint(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent?.add(g);return g}
const colours=new Map()
export function rgb(x){
 if(typeof x!='number')return x
 if(!colours.has(x))colours.set(x,[(x>>16&255)/255,(x>>8&255)/255,(x&255)/255])
 return colours.get(x)
}
export const tint=(a,b,u)=>{a=rgb(a);b=rgb(b);return a.map((c,i)=>mix(c,b[i],u))}
const cat=(a,b,c,d,t)=>b+.5*t*((c-a)+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)))
export function spline(p,t){
 let i=min(floor(t),p.length-2),b=p[i],c=p[i+1],a=p[max(0,i-1)],d=p[min(p.length-1,i+2)]
 return b.map((v,k)=>cat(a[k],v,c[k],d[k],t-i))
}
// Mark creature batches at construction so they can share field materials.
let creatureInk=0
export function paintCreature(build){
 const previous=creatureInk
 creatureInk=32
 try{return build()}finally{creatureInk=previous}
}
let lod=1
export function detail(quality){lod=quality}
export const density=()=>lod
export class Skin{
 constructor(){this.p=[];this.col=[];this.ind=[];this.uv=[];this.fx=[]}
 get count(){return this.p.length/3}
 point(x,y,z,c,k=0,u=0,v=0,w=0){
  const a=rgb(c);this.p.push(x,y,z);this.col.push(a[0],a[1],a[2]);this.uv.push(u,v);this.fx.push(k+creatureInk,w)
 }
 grid(cols,rows,fn,loop=false,inv=false){
  let offs=this.count
  for(let j=0;j<=rows;j++)for(let i=0;i<cols;i++){
   fn(i/(cols-(loop?0:1)),j/rows,i,j)
   if(j===rows||(!loop&&i===cols-1))continue
   let a=offs+j*cols+i,b=a+1-(i===cols-1?cols:0)
   if(inv)this.ind.push(a,a+cols,b,b,a+cols,b+cols)
   else this.ind.push(a,b,a+cols,b,b+cols,a+cols)
  }
  return this
 }
 // Profiles are ordered from the chin or foot to the crown.
 profile(rows,c,k=0,n=28,sub=2,fn=null){
  n=max(lod<.4?6:8,Math.round(n*lod)); sub=max(1,Math.round(sub*lod))
  let s=(rows.length-1)*sub,r
  return this.grid(n,s,(u,v,i,j)=>{
   if(!i)r=spline(rows,j/sub)
   let a=u*tau,x=sin(a)*max(.00015,r[1])+(r[4]||0),z=cos(a)*max(.00015,r[2])+(r[3]||0)
   if(fn)fn(this,x,r[0],z,a,v)
   else this.point(x,r[0],z,typeof c==='function'?c(v,a):c,k)
  },true)
 }
 oval(x,y,z,rx,ry,rz,c,k=0,n=14,m=9,rotz=0,tilt=0){
  n=max(lod<.4?6:7,Math.round(n*lod));m=max(lod<.4?4:5,Math.round(m*lod))
  if(creatureInk&&k===0&&max(rx,ry,rz)>.29){
   n=max(n,Math.round(30*lod));m=max(m,Math.round(20*lod))
  }
  let cr=cos(rotz),sr=sin(rotz),ct=cos(tilt),st=sin(tilt)
  return this.grid(n,m,(u,v)=>{
   const b=(v-.5)*(PI-.002),a=u*tau,w=cos(b),X=sin(a)*w*rx,Y=sin(b)*ry,Z=cos(a)*w*rz,R=Y*ct-Z*st
   this.point(x+X*cr-R*sr,y+R*cr+X*sr,z+Z*ct+Y*st,typeof c==='function'?c(v,a):c,k)
  },true)
 }
 // Tapered, curved, elliptical sweeps. The fifth column sets strand thickness.
 stroke(p,c,k=0,front=[0,0,1],n=10,sub=3){
  n=max(lod<.4?4:5,Math.round(n*lod));sub=max(1,Math.round(sub*lod))
  // A round section can adjoin a flattened one. Interpolate the
  // second radius continuously rather than sampling an absent value.
  if(p.some(q=>q.length===5)&&p.some(q=>q.length===4))p=p.map(q=>q.length===4?[...q,q[3]]:q)
  const coat=creatureInk&&k===0&&p.some(q=>q[3]>.047),rows=sub*(p.length-1),r=V(),d=V(),b=V(),a=V(),F=V(...front)
  let w,h
  this.grid(n,rows,(u,v,i,j)=>{
   if(!i){
    const t=j/sub,e=spline(p,t)
    r.fromArray(e)
    d.fromArray(spline(p,min(t+.01,p.length-1))).sub(b.fromArray(spline(p,max(t-.01,0)))).normalize()
    const prev=a.clone()
    a.crossVectors(d,F)
    if(a.lengthSq()<.0001)a.crossVectors(d,V(0,1,0))
    if(j&&prev.dot(a)<0)a.negate()
    a.normalize();b.crossVectors(a,d).normalize()
    w=max(.0002,e[3]);h=max(.0002,e[4]??e[3])
   }
   let x=w*sin(u*tau),z=h*cos(u*tau)
   this.point(r.x+a.x*x+b.x*z,r.y+a.y*x+b.y*z,r.z+a.z*x+b.z*z,typeof c==='function'?c(v,u):c,k,
    coat?cos(u*tau):0,coat?sin(u*tau):0,coat?v:0)
  },true)
  return this
 }
 line(p,r,c,k=0,n=7,front=[0,0,1],sub=2){return this.stroke(p.map(a=>[...a,r]),c,k,front,n,sub)}
 hoop(x,y,z,rx,ry,b,c,k=0,n=28,e=8){
  n=max(lod<.4?9:12,Math.round(n*lod));e=max(lod<.4?4:5,Math.round(e*lod))
  return this.grid(n,e,(u,v)=>{
   const r=b*cos(v*tau)
   this.point(x+(rx+r)*cos(u*tau),y+(ry+r)*sin(u*tau),z+b*sin(v*tau),c,k)
  },true)
 }
 cube(x,y,z,sx,sy,sz,col,k=0,rot=0,tilt=0,roll=0){
  const mat=new T.Matrix4().makeRotationY(rot).multiply(new T.Matrix4().makeRotationX(tilt)).multiply(new T.Matrix4().makeRotationZ(roll))
  for(let i=0;i<3;i++)for(let s of [-1,1]){
   this.grid(2,1,(u,v)=>{
    let a=[]; a[i]=s;a[(i+1)%3]=s*(2*u-1);a[(i+2)%3]=2*v-1
    let r=V(a[0]*sx,a[1]*sy,a[2]*sz).applyMatrix4(mat)
    this.point(x+r.x,y+r.y,z+r.z,typeof col==='function'?col(i,s,u,v):col,k,u,v)
   })
  }
  return this
 }
 geometry(dynamic=false){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(this.p,3))
  // Keep decal coordinates outside [0,1] and fractional wind weights.
  // The bendable pinna normals and particle colours are written at runtime.
  function pack(name,src,n,ArrayType,unit,normalize){
   let out
   if(!dynamic){
    out=new ArrayType(src.length)
    for(let i=0;i<src.length;i++){
     const v=src[i]
     if(!(v>=0&&v<=(normalize?1:255))||(!normalize&&!Number.isInteger(v))){out=null;break}
     out[i]=Math.round(v*unit)
    }
   }
   g.setAttribute(name,out?new T.BufferAttribute(out,n,normalize):new T.Float32BufferAttribute(src,n))
  }
  pack('ink',this.col,3,Uint8Array,255,true)
  pack('uv',this.uv,2,Uint16Array,65535,true)
  pack('fx',this.fx,2,Uint8Array,1,false)
  g.setIndex(this.ind);g.computeVertexNormals()
  if(!dynamic){
   const src=g.attributes.normal.array,out=new Int16Array(src.length)
   for(let i=0;i<src.length;i++)out[i]=Math.round(src[i]*32767)
   g.setAttribute('normal',new T.BufferAttribute(out,3,true))
  }
  return g
 }
 put(parent,mat,edge,dynamic=false){
  const g=this.geometry(dynamic),mesh=new T.Mesh(g,mat);parent.add(mesh)
  if(edge){const line=new T.Mesh(g,edge);line.renderOrder=-1;parent.add(line)}
  return mesh
 }
}
// Shaders use display-space swatches from the illustrated guide.
export const vertex=`
attribute vec3 ink;
attribute vec2 fx;
varying vec3 tint, norm, ray, world;
varying vec2 st,mode;
uniform float clock, wind, outline;
uniform vec3 foot, trail;
void main(){
 st=uv; mode=fx; tint=ink;
 vec4 wp=modelMatrix*vec4(position,1.);
 vec3 n=normalize(normalMatrix*normal);
 norm=n;
 if(fx.x>6.5&&fx.x<7.5) {
   float wave=sin(wp.x*1.3+wp.z*.8-clock*2.1)+.5*sin(wp.x*3.8+wp.z*2.4-clock*3.3);
   wp.xz+=vec2(.065,.02)*fx.y*wind*(.7+wave);
   vec2 r=wp.xz-foot.xz, h=trail.xz-foot.xz;
   vec2 j=r-h*clamp(dot(r,h)/max(.0001,dot(h,h)),0.,1.);
   float press=(1.-smoothstep(.0,.84,length(j)))*fx.y;
   wp.xz+=j*1.5*press;
   wp.y-=press*.12;
 }
 world=wp.xyz;
 vec4 pos=viewMatrix*wp;
 ray=-pos.xyz;
 if(outline>0.){
   float ow=outline*clamp(-pos.z*.185,.84,1.9);
   if(fx.x>31.5)ow*=.88;
   pos.xyz+=n*ow;pos.z-=ow*.4;
 }
 gl_Position=projectionMatrix*pos;
}`
export const fragment=`
varying vec3 tint,norm,ray,world;
varying vec2 st,mode;
uniform float clock, outline, haze, mood;
uniform vec3 sun,skyWash;
uniform sampler2D decal;
uniform vec2 gaze;
void main(){
 vec3 n=normalize(norm), v=normalize(ray);
 if(!gl_FrontFacing&&outline<.001)n=-n;
 // The same world-space sunset lights architecture, creatures and guides.
 vec3 light=normalize(mat3(viewMatrix)*sun);
 float L=dot(n,light);
 float edge=1.-max(0.,dot(n,v));
 float animal=step(31.5,mode.x);
 float kind=mode.x-32.*animal;
 float f=.22+.34*smoothstep(-.42,-.32,L)+.24*smoothstep(-.02,.04,L)+.18*smoothstep(.56,.75,L)+L*.09;
 vec3 s=tint;
 if(kind>2.5&&kind<3.5){
    // Constrain eye tracking to the iris. Lashes, closed eyelids
    // and coat markings stay in their original surface coordinates.
    vec2 eye=(abs(st-vec2(.5,.516))-vec2(.164,0.))*vec2(14.6,8.75);
    float iris=1.-smoothstep(.38,1.,dot(eye,eye));
    vec4 art=texture2D(decal,st-gaze*iris);
    s=mix(s,art.rgb,art.a);
    f=max(f,.62);
 }
 vec3 col=mix(s*vec3(.73,.65,.72)+vec3(.031,.042,.078),s*vec3(1.057,1.016,1.)+vec3(.019,.007,0.),f);
 float rim=smoothstep(.43,.94,edge)*smoothstep(-.54,.55,L);
 // Sky fill under the chin and a thin honey-coloured edge on backlit fur.
 float soft=1.-smoothstep(.0,.5,kind);
 col+=soft*(vec3(.032,.022,.062)*(1.-f)+vec3(.17,.096,.031)*smoothstep(.64,.93,edge)*smoothstep(-.37,.37,n.y));
 col=mix(col,mix(col*vec3(1.,.97,.96),s,.18),soft);
 col+=vec3(1.,.74,.39)*(.48*rim+.37*smoothstep(.84,.9,edge)*smoothstep(-.26,.8,L));
 if(kind>.5&&kind<1.5){
   float shine=pow(max(0.,dot(n,normalize(light+v))),14.);
   col=col*(.8+.2*sin(n.y*13.))+vec3(1.,.89,.6)*(shine+.42*smoothstep(.77,.81,n.y)+.32*rim);
 } else if(kind>1.5&&kind<2.5)col=tint;
 else if(kind>3.5&&kind<4.5){
   float a=dot(reflect(-v,n),vec3(.22,.8,.66));
   col=mix(vec3(.11,.10,.20),tint,smoothstep(-.56,.55,a));
   col+=smoothstep(.7,.95,a)*vec3(.76,.83,.97)+pow(max(0.,dot(n,normalize(light+v))),32.)*.78;
   col+=vec3(.93,.92,1.)*(.23*smoothstep(-.07,-.015,a)*(1.-smoothstep(.04,.09,a))+.32*edge);
 }else if(kind>4.5&&kind<5.5){
   vec2 b=min(st,1.-st);
   float a=.5+.5*sin(dot(world,vec3(2.,4.,6.))+dot(n,v)*9.);
   vec3 r=reflect(-v,n);
   float fleck=fract(st.x*2.12+st.y*1.16+.09*r.x);
   float prismatic=smoothstep(.38,.86,r.y+.43*r.x);
   float bevel=1.-smoothstep(.012,.046,min(b.x,b.y));
   float d=step(st.y,st.x*.7+.14)+step(.8,st.x+.29*st.y);
   float shine=smoothstep(.78,.99,fleck)*(1.-st.y)*.176;
   col=mix(vec3(.35,.55,.87),vec3(.98,.7,.67),a);
   col=mix(col,vec3(.57,.92,.93),.34*d*(1.-a));
   col=mix(col,s,.219)+.091*d+.165*st.y*st.y+.107*max(.0,n.y)+shine;
   col=mix(col,vec3(.73,.92,1.),.35*prismatic);
   col+=bevel*vec3(.56,.49,.34)+smoothstep(.81,.93,a)*vec3(.14,.073,.03);
   col+=vec3(.29,.23,.14)*(1.-smoothstep(.01,.048,abs(st.x-.68*st.y-.16-.11*r.x)));
 }else if(kind>5.5&&kind<6.5){
   col=s*(.84+.16*f)+.06*rim;
 }else if(kind>6.5&&kind<7.5){
   float swath=.5+.5*sin(world.x*2.47+world.z*1.22+.66*sin(world.z*3.8)-clock*.56);
   col=tint*(.81+.11*f+.129*swath)+vec3(.067,.047,.017)*smoothstep(.32,.89,mode.y)*swath+rim*.048;
 }else if(kind>7.5&&kind<8.5){
   float stripe=abs(n.y-.47+.09*sin(n.x*7.));
   col+=vec3(.22,.125,.084)*(1.-smoothstep(.02,.09,stripe))*(.4+.6*max(0.,n.z));
 }
 if(kind>9.5&&kind<10.5){
   float gl=smoothstep(.88,.94,sin(world.y*13.+world.z*3.+n.y*2.-clock*1.88));
   col=mix(col,vec3(.42,.96,1.),.17+.54*rim)+vec3(.18,.33,.42)*(gl*.67+smoothstep(.75,.9,edge));
 }
 if(kind>10.5&&kind<11.5)col=mix(col,vec3(.63,1.,.796),edge*.286);
 // Pearl, ice and blown glass. The caustic stays on the rounded face
 // at every viewing angle, including primitives without sheet coordinates.
 if(kind>11.5&&kind<12.5){
   vec3 R=reflect(-v,n);
   float band=sin(R.y*9.+R.x*3.5);
   float gleam=pow(max(0.,dot(R,light)),24.);
   col=mix(s*vec3(.63,.64,.84),s*.9+vec3(.14,.17,.2),.5+.5*R.y);
   col+=vec3(.094,.138,.165)*smoothstep(.76,1.,band)+vec3(.79,.72,.64)*gleam;
   col+=mix(vec3(.25,.22,.5),vec3(.57,.23,.21),.5+.5*sin(R.x*5.))*smoothstep(.47,.98,edge);
 }
 if(kind>12.5&&kind<13.5){
   // The same rolled brass optics catch the blue sky above and warm
   // earth below. The thin second glint travels when Mio turns her wrist.
   vec3 r=reflect(-v,n);
   float stripe=r.y+.31*r.x;
   vec3 glass=mix(vec3(.145,.205,.33),vec3(.33,.72,.785),smoothstep(-.69,.555,r.y));
   glass=mix(glass,vec3(.98,.703,.335),.68*(1.-smoothstep(-.72,-.25,r.y)));
   glass+=vec3(.19,.21,.184)*smoothstep(.07,.57,edge);
   glass+=vec3(.168,.22,.218)*(1.-smoothstep(.042,.154,abs(stripe-.18)));
   glass+=vec3(.306,.264,.176)*(1.-smoothstep(.005,.039,abs(stripe+.12)));
   col=glass+vec3(.6,.55,.46)*pow(max(0.,dot(r,normalize(vec3(-.44,.59,.74)))),22.);
 }
 if(animal>.5 && kind<4.5 && (kind<1.5||kind>2.5)){
   // Soft reflected light and warm penumbra on the illustrated coats.
   float key=.66*L+.34*dot(n,normalize(vec3(-.4,.65,.72)));
   float wash=.12+.64*smoothstep(-.69,.83,key)+.16*smoothstep(-.22,.18,key)+.08*key;
   vec3 paper=mix(s*vec3(.694,.622,.739)+vec3(.055,.043,.066),s*vec3(1.032,1.014,.978)+.025,wash);
   float roll=smoothstep(.48,.91,edge);
   // Curved forms reflect warm light at the edge and a soft cool bounce below.
   float glaze=max(0.,dot(n,normalize(v+vec3(-.64,.88,.18))));
   paper+=vec3(.097,.09,.081)*glaze*glaze*glaze*glaze;
   paper+=roll*vec3(.139,.097,.057)*smoothstep(-.48,.45,L);
   paper+=vec3(.039,.038,.076)*smoothstep(.26,.96,-n.y);
   paper=mix(paper,paper*vec3(.68,.52,.54),.46*smoothstep(.73,1.,edge));
   if(kind<.5 && dot(st,st)>.45){
    // Circular coordinates keep the pigment continuous across the seam.
    float t=mode.y, phase=atan(st.y,st.x)*11.+1.7*sin(st.x*5.+t*3.)+1.8*t;
    float band=sin(phase), fine=sin(phase*2.+st.y*8.);
    float visibility=1.-smoothstep(1.6,4.8,length(fwidth(st))*11.);
    paper+=visibility*sin(3.14159*t)*(.047*band+.021*fine+.022*band*band);
   }
   col=mix(paper,col,kind<.5?.08:kind<1.5?.35:kind<3.5?.055:.52);
 }
 if(outline>.0)col=tint*vec3(.39,.26,.32)+vec3(.073,.037,.051);
 if(kind>8.5&&kind<9.5){
   float curves=sin(world.y*7.+world.z*6.)+sin(world.x*6.+world.z*4.)+sin(world.x*4.+world.y*9.);
   float p=.35+.44*n.y+.074*curves+.1*n.x;
   col=mix(vec3(.095,.242,.29),vec3(.18,.47,.31),smoothstep(.12,.42,p));
   col=mix(col,vec3(.57,.70,.22),smoothstep(.45,.9,p));
   col+=vec3(.22,.176,.06)*smoothstep(.7,1.,p);
 }
 float fog=smoothstep(8.,39.,length(ray))*haze;
 col+=vec3(.054,.032,.009)*smoothstep(5.,18.,length(ray))*smoothstep(.12,.67,n.y);
 col*=mix(vec3(1.),skyWash,kind>1.5&&kind<2.5?.16:.48);
 col=mix(col,col*vec3(.8,.89,.98),mood);
 gl_FragColor=vec4(mix(col,vec3(.73,.78,.88),fog),1.);
}`
// Only the back-facing hull needs the ink pass. Its colour depends
// on the vertex tint and the distance, never the face or glass shader.
const outlineFragment=`
 varying vec3 tint,ray;
 uniform float haze,mood;
 void main(){
   vec3 c=tint*vec3(.39,.26,.32)+vec3(.073,.037,.051);
   gl_FragColor=vec4(mix(mix(c,c*vec3(.8,.89,.98),mood),vec3(.73,.78,.88),smoothstep(9.,47.,length(ray))*haze),1.);
 }`
export function cloth(uniforms,texture=null,border=0){
 return new T.ShaderMaterial({uniforms:{...uniforms,outline:{value:border},decal:{value:texture},gaze:{value:new T.Vector2()}},vertexShader:vertex,fragmentShader:border?outlineFragment:fragment,side:border?T.BackSide:T.DoubleSide})
}
export function brushes(){
 const u={skyWash:{value:V(1,1,1)},sun:{value:V(-.49,.76,-.38).normalize()},wind:{value:1},clock:{value:0},foot:{value:V()},trail:{value:V()},haze:{value:.78},mood:{value:0}}
 return {u,paint:cloth(u),pen:cloth(u,null,.0062),fine:cloth(u,null,.0051)}
}
export function plane(parent,w,h,uniforms,fs,vs,transparent=true){
 const mat=new T.ShaderMaterial({uniforms,transparent,depthWrite:!transparent,side:T.DoubleSide,
 vertexShader:vs||'varying vec2 st; void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:fs})
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),mat)
 parent.add(mesh)
 return mesh
}
export function contact(parent,x,y,z,rx,rz,a=.5){
 const mesh=plane(parent,rx*2,rz*2,{alpha:{value:a}},`varying vec2 st; uniform float alpha;
 void main(){float d=length(st*2.-1.);gl_FragColor=vec4(.13,.105,.24,alpha*(1.-smoothstep(.18,1.,d)));}`)
 mesh.position.set(x,y,z);mesh.rotation.x=-PI/2;return mesh
}
export function release(root,shared){
 const drops=[];root.traverse(x=>{if(x.userData.dropHuman)drops.push(x.userData.dropHuman)})
 drops.forEach(drop=>drop())
 const bag=new Set()
 root.traverse(x=>{
  if(x.material){
   bag.add(x.geometry);bag.add(x.material)
   for(const u of Object.values(x.material.uniforms||{}))if(u.value?.isTexture&&!u.value.userData.faceLayer)bag.add(u.value)
  }
 })
 if(shared){bag.delete(shared.paint);bag.delete(shared.pen);bag.delete(shared.fine)}
 bag.forEach(x=>x.dispose())
}
// Each face frees its stack on final material disposal. Also clean up
// any partially assembled actors when a whole scene is abandoned.
export function releaseInk(B){
 B.ink?.forEach(stack=>stack.forEach(tex=>tex.dispose()))
 B.ink?.clear()
}

// Render the thin lamina independently of the opaque ribs and wing joints.
export function putFilm(s,parent,B,opacity,sheet=false){
 const mat=new T.ShaderMaterial({
  uniforms:{...B.paint.uniforms,opacity:{value:opacity}},
  transparent:true,depthWrite:false,side:T.DoubleSide,vertexShader:vertex,
  fragmentShader:`
   varying vec3 tint,norm,ray;
   varying vec2 st;
   uniform float opacity;
   void main(){
    vec3 n=normalize(norm);
    float rim=1.-abs(dot(n,normalize(ray)));
    float pearl=smoothstep(.22,.98,rim);
    vec3 lustre=mix(vec3(.69,.91,1.),vec3(1.,.79,.93),.5+.5*sin(7.*rim+3.*abs(n.y)));
    vec3 rgb=mix(tint,lustre,.08+.29*pearl)+.12*pearl;
    // Interference colour follows the lamina and the viewing direction.
    // Unparameterised surfaces retain the original glass response.
    float alpha=mix(opacity,.92,pearl);
    if(dot(st,st)>.00001){
     float film=sin(8.2*st.x-6.7*st.y+9.1*rim+1.3*n.x);
     float sheen=.5+.5*cos(17.*st.x+9.*st.y+5.*rim);
     vec3 oil=mix(vec3(.66,.84,1.),vec3(1.,.795,.84),.5+.5*film);
     rgb=mix(rgb,oil,.067+.204*sheen)+vec3(.127,.106,.05)*pow(sheen,4.);
     alpha=clamp(alpha+.106*film-.119*sin(st.y*3.14159)*sin(st.x*3.14159),.222,.93);
    }
    gl_FragColor=vec4(rgb,alpha);
   }`
 })
 mat.forceSinglePass=sheet
 const mesh=s.put(parent,mat)
 mesh.userData.membrane=true
 return mesh
}
