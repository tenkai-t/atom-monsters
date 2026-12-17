// Shared hillside, pond and optical effects for the battles and the nursery.
// Only placement within the illustration uses the local pseudo-random stream.
import {T,V,Skin,joint,plane,seeded,tint,sat,smooth,sin,cos,PI,tau,abs,max,min,mix,detail,brushes,release,releaseInk} from './sculpt.js?v=430'
import {sky} from './clearing.js?v=430'
import {flower,stones,tower,groundFS} from './meadow.js?v=430'
import {animal} from './creatures.js?v=430'

export function frame(canvas,gl,img,low){
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:!low,alpha:false})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(29,1,.07,72)
 const B=brushes(),u=B.u,atmos=sky(scene,B,img)
 B.faceSize=low?288:448;u.haze.value=.49
 u.foot.value.set(-300,0,0);u.trail.value.copy(u.foot.value)
 let w=0,h=0
 function size(){
  const width=canvas.clientWidth,height=canvas.clientHeight
  if(!width||!height)return 0
  if(w!==width||h!==height){
   w=width;h=height
   renderer.setPixelRatio(min(devicePixelRatio||1,low?1.12:2.25,Math.sqrt((low?321000:1050000)/(w*h))))
   renderer.setSize(w,h,false)
  }
  return w/h
 }
 function shoot(time,W,span,x,y,z,tx,ty,tz,wind,horizon=.75){
  cam.aspect=W;cam.position.set(x,y,z);cam.lookAt(tx,ty,tz)
  cam.fov=360/PI*Math.atan(span*.5/cam.position.distanceTo(V(tx,ty,tz)))
  cam.updateProjectionMatrix();cam.updateMatrixWorld()
  atmos.horizon.value=horizon;atmos.aspect.value=W;atmos.yaw.value=x*.3
  u.clock.value=time;u.wind.value=wind
  renderer.render(scene,cam)
 }
 function actor(id,guard=false,near=false){
  detail(low?.361:near?.672:.49)
  const model=animal(B,id,guard)
  scene.add(model.root)
  if(low)model.root.traverse(m=>{if(m.material===B.fine)m.visible=false})
  return model
 }
 function project(x,y,z){
  const p=V(x,y,z).project(cam)
  return [(p.x+1)*w*.5,(1-p.y)*h*.5]
 }
 function destroy(){
  release(scene);releaseInk(B);renderer.dispose()
  if(!gl.isContextLost())renderer.forceContextLoss()
 }
 return {atmos,scene,cam,B,actor,u,shoot,size,project,destroy,low,stats:()=>({...renderer.info.render,width:canvas.width,height:canvas.height})}
}
export const bank=z=>smooth(.16,-2.46,z)*.41
export function meadow(view,lake=false,zone=null,rg=0){
 const pal=zone?.palette[rg];zone?.atmosphere(view.atmos,rg)
 const {scene,B,low}=view,R=seeded(496310)
 const land=new Skin(),herbs=new Skin(),stone=new Skin()
 const high=(x,z)=>{
  const f=smooth(-3.22,-9.6,z),edge=smooth(3.7,7.68,abs(x))
  const hollow=lake?-smooth(4.76,3.93,Math.hypot(x*.72,z*.83))*.95:0
  const rolling=1.17+1.28*sin(x*.54+.14*z)+.52*sin(.86*z+.4*x)+.291*cos(1.1*x-z)
  return bank(z)+hollow+edge*(.671+.242*sin(z+x))+f*(rolling+.92)-smooth(-9,-15,z)*2.3
 }
 land.grid(low?63:92,low?65:116,(u,v)=>{
  let x=-13+26*u,z=6-22*v,y=high(x,z)
  let mixin=sat(.49+.21*sin(2*x+z)+.17*sin(x-1.55*z)+.19*cos(z*.87))
  const path=1-smooth(.07,.75,abs(x-2.2*sin(z*.98)))
  let col=tint(pal?.[0]??0x259575,pal?.[1]??0xb7c854,mixin)
  col=tint(col,pal?.[2]??0xf5c482,smooth(-3.7,-5.2,z)*path)
  col=tint(col,0x185265,.36*smooth(-.7,2.78,z))
  land.point(x,y-.034,z,col)
 })
 const mat=B.paint.clone();mat.uniforms=B.paint.uniforms;mat.fragmentShader=groundFS
 land.put(scene,mat)
 const watch=zone?zone.spire(B,joint(scene,-4.63,0,-10.42),rg):tower(scene,B,-4.92,-10.42,.29)
 if(zone)watch.scale.setScalar(rg===4?1.42:.694)
 watch.position.y=high(-4.92,-10.42)+(rg===4?1.616:.22)
 for(let i=0;i<(low?1910:4270);i++){
  let x=(R()-.5)*18,z=4.51-R()*15,y=high(x,z)
  if(lake&&y<-.19)continue
  const outer=abs(x)>3.25||z<-3.6||z>2.3
  const r=R(),shade=.47+.28*sin(x*2.4-z)+R()*.2
  if(outer&&r<.038&&(lake||z< -4.7||abs(x)>4.48||z>3.632&&abs(x)>2.76)){
    const s=.106+R()*.49
    stones(stone,x,y-.06,z,s,s*.84)
    if(r<.013)stone.cube(x,y+s*.84,z,s*.325,s*.78,s*.379,0xbfeaef,5,.48,-.25,.64*R()-.32)
  }
  const size=(outer?.082:.024)+R()*(outer?.24:.053)
  if(r>.78&&(outer||r>.975))flower(herbs,x,y,z,size,[0xffed83,0xfff8e0,0xffc686,0xb8b1ff,0xfffefa][i%5],outer?.641+R()*.65:.46)
  for(let j=0;j<2;j++){
   const a=R()*tau,dx=cos(a),dz=sin(a),w=.015+R()*.019,q=herbs.count
   herbs.point(x+dx*w,y-.025,z+dz*w,0x206c52,7)
   herbs.point(x-dx*w,y-.025,z-dz*w,0x267159,7)
   herbs.point(x+.074*dz,y+size,z-.131*dx,tint(pal?.[0]??0x227859,pal?.[1]??0xf7e65b,sat(shade)),7,0,0,size*3.6)
   herbs.ind.push(q,q+1,q+2)
  }
 }
 stone.put(scene,B.paint);herbs.put(scene,B.paint)
}
// A band is drawn on the ground plane; its edge breaks into two fading arcs.
export function ripple(view,color=0xffda77){
 const {scene}=view
 const u={intensity:{value:1},clock:{value:0},dye:{value:rgb(color)}}
 const mesh=plane(scene,2,2,u,`varying vec2 st;uniform float intensity,clock;uniform vec3 dye;
 void main(){
  vec2 p=(st-.5)*2.;float r=length(p),a=atan(p.y,p.x);
  float h=.42+.58*pow(abs(sin(2.*a+clock)),3.);
  float rim=1.-smoothstep(.015,.045,abs(r-.865));
  float ring=1.-smoothstep(.006,.022,abs(r-.968));
  gl_FragColor=vec4(mix(dye,vec3(1.),.43*rim),intensity*(.18*(1.-smoothstep(.48,.93,r))+rim+ring*h));
 }`)
 mesh.rotation.x=-PI/2
 return (x,y,z,r,a,t,c=color)=>{
  mesh.visible=a>.003
  if(!mesh.visible)return
  mesh.position.set(x,y,z);mesh.scale.setScalar(r)
  u.intensity.value=a;u.clock.value=t;u.dye.value.copy(rgb(c))
 }
}
function rgb(c){return V((c>>16)/255,((c>>8)&255)/255,(c&255)/255)}
// Projected quads are used only for small emissive particles. Their centres
// and parabolic paths are in the same world space as the creatures.
export function spray(view,n){
 const s=new Skin()
 for(let i=0;i<n;i++)s.grid(2,1,(u,v)=>s.point(0,0,0,0xffffff,0,u,v,0))
 const mat=new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,
  vertexShader:`attribute vec2 fx;attribute vec3 ink;varying vec3 col;varying vec2 pos;
   void main(){vec4 p=modelViewMatrix*vec4(position,1.);
    col=ink;pos=uv*2.-1.;p.xy+=pos*fx.y;gl_Position=projectionMatrix*p;}`,
  fragmentShader:`varying vec3 col;varying vec2 pos;
   void main(){vec2 p=abs(pos);float r=length(p);float v=1.-smoothstep(.14,1.,r);
    float flare=1.-smoothstep(.0,.18,sqrt(p.x*p.y)+.07*r);
    gl_FragColor=vec4(mix(col,vec3(1.),v*v*.89),min(1.,v*v*1.6+flare*(1.-smoothstep(.45,.96,r))));}`
 })
 const m=s.put(view.scene,mat),attr=m.geometry.attributes;m.frustumCulled=false;m.renderOrder=5
 let count=0
 return {
  put(x,y,z,r,c){
   if(count>=n||r<.002)return
   const col=rgb(c)
   for(let i=0;i<4;i++){
    const k=count*4+i
    attr.position.setXYZ(k,x,y,z);attr.ink.setXYZ(k,col.x,col.y,col.z);attr.fx.setY(k,r)
   }
   count++
  },
  finish(){
   m.visible=!!count;m.geometry.setDrawRange(0,count*6)
   if(count)for(const a of [attr.position,attr.ink,attr.fx])a.needsUpdate=true
   count=0
  }
 }
}
// Water Burst travels over the bank. The upper edge curls outwards; a
// second, lower sheet forms foam at the foot of the travelling front.
export function surge(view){
 const s=new Skin()
 for(let i=0;i<2;i++)s.grid(view.low?43:78,12,(u,v)=>s.point(2*u-1,v,i,0xffffff,0,u,v))
 const u={phase:{value:0},span:{value:1},clock:{value:0},alpha:{value:1}}
 const mat=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,
 vertexShader:`varying vec2 tex;varying float crest; uniform float phase,span,clock;
 void main(){
  float x=position.x,p=position.y,k=position.z;
  float speed=clock*6.;
  float y=sin(phase*3.14159)*(.86+.22*sin(x*8.+speed)+.11*cos(x*14.-speed));
  float z=1.28-4.8*phase+.72*x*x+.81*sin(p*3.66)+.32*k;
  float rim=1.-smoothstep(.79,1.,abs(x));
  y*=p*rim*(1.3-.7*k);
  y+=.056+.41*smoothstep(-.16,2.46,-z);
  vec3 q=vec3(span*x,y,z);
  crest=k;tex=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,
 fragmentShader:`varying vec2 tex;varying float crest; uniform float phase,alpha,clock;
 void main(){
  float p=tex.y;
  float stripe=.5+.5*sin(tex.x*94.+4.*p+2.*sin(tex.x*56.-p*6.+clock*5.));
  float foam=smoothstep(.83,.97,p+.144*stripe);
  vec3 c=mix(vec3(.035,.46,.83),vec3(.26,.96,1.),p*.96+stripe*.21);
  c+=.28*smoothstep(.92,.99,stripe)*p;
  gl_FragColor=vec4(mix(c,vec3(.96,1.,1.),foam),alpha*(.55+.35*p)*(1.-.32*crest)*(1.-smoothstep(.4,.5,abs(tex.x-.5))));
 }`})
 const m=s.put(view.scene,mat);m.frustumCulled=false;m.renderOrder=2
 return (p,span,t,a)=>{
  m.visible=a>.001
  u.phase.value=p;u.span.value=span;u.clock.value=t;u.alpha.value=a
 }
}
