import {Skin,V,joint,sin,cos,tau,PI,tint} from './sculpt.js?v=500'
const brass=0xd18a35,gold=0xffd684,dark=0x422837,enamel=0xfff5ed,glow=0x64ffe2
export function nemu(B){
 const root=joint(),head=joint(root),gyro=joint(head,0,.201,0),eyes=[],arms=[]
 const S=new Skin()
 S.oval(0,0,0,.428,.396,.39,enamel,0,36,23)
 // Lacquered shell seams follow the curvature of the hull.
 for(let d of [-1,1]){
   let p=[]
   for(let i=0;i<=12;i++){
    let a=i/12*PI-.28
    p.push([d*.179,.361*cos(a),.355*sin(a)])
   }
   S.line(p,.005,0x95604b,0,6,[1,0,0])
   const disk=joint(head,.402*d,0,.015);disk.rotation.y=d*PI/2
   let D=new Skin()
   D.oval(0,0,0,.157,.157,.056,dark)
   D.hoop(0,0,.03,.128,.128,.037,brass,1)
   D.oval(0,0,.05,.105,.105,.028,0xffe9cc)
   D.hoop(0,0,.07,.084,.084,.014,gold,1)
   D.oval(0,0,.078,.065,.065,.019,0xd6c7b8)
   D.put(disk,B.paint,B.fine)
   S.line([[.22*d,.02,.314],[.296*d,.02,.28],[.352*d,.01,.199]],.0074,dark)
   S.oval(.321*d,.017,.256,.014,.014,.014,brass,1)
   const arm=joint(head,.317*d,-.135,0);arms.push(arm)
   const A=new Skin()
   A.stroke([[0,0,0,.069],[d*.112,-.05,0,.073],[d*.15,-.064,0,.052]],dark,1)
   A.oval(.108*d,-.049,0,.061,.076,.077,gold,1)
   for(let j of [-1,1]){
    A.stroke([[d*.131,-.059,.02*j,.054,.064],[d*.215,-.108,.061*j,.075,.079],[d*.341,-.167,.097*j,.064,.062],[d*.427,-.2,.121*j,.017,.023]],enamel,0,[0,0,1],12)
    A.stroke([[d*.354,-.17,.103*j,.045],[d*.42,-.199,.123*j,.03],[d*.444,-.202,.127*j,.001]],brass,1)
   }
   A.put(arm,B.paint,B.fine)
 }
 S.oval(0,0,.305,.326,.242,.1,0x673e23,1,32,18)
 S.hoop(0,0,.329,.313,.236,.013,gold,1,36)
 S.oval(0,-.002,.32,.309,.229,.104,0x294567,4,32,22)
 S.stroke([[-.196,.12,.362,.001],[-.12,.162,.369,.021],[-.035,.181,.373,.008],[.084,.167,.37,.002]],0x5b6384)
 S.oval(0,.38,0,.105,.048,.105,brass,1)
 S.stroke([[0,.388,0,.069],[0,.46,0,.027],[0,.593,0,.018]],brass,1)
 S.oval(0,.616,0,.071,.071,.071,brass,1,20,12)
 S.oval(-.019,.634,.054,.032,.03,.02,0xffffc8,2)
 for(let [y,r,c] of [[-.35,.184,dark],[-.385,.157,brass],[-.425,.125,0x52cbd1],[-.437,.103,0xb0fff1]])S.oval(0,y,0,r,.044,r,c,c===brass?1:2)
 S.put(head,B.paint,B.fine)
 for(let d of [-1,1]){
  let pivot=joint(head,d*.121,.001,.418),a=new Skin()
  pivot.rotation.y=d*.163
  a.oval(0,0,0,.027,.058,.012,glow,2)
  a.put(pivot,B.paint)
  const joy=joint(pivot),smile=new Skin()
  smile.stroke([[-.062,-.015,.002,.006],[-.04,.029,.002,.016],[0,.056,.004,.018],[.04,.03,.003,.016],[.06,-.016,.003,.006]],glow,2)
  smile.put(joy,B.paint)
  eyes.push([pivot,joy])
 }
 const halo=new Skin()
 halo.hoop(0,0,0,.542,.542,.012,glow,2,56,6)
 for(let i=0;i<3;i++)halo.oval(.542*cos(i*tau/3),.542*sin(i*tau/3),0,.026,.026,.026,0xf8ffe0,2)
 halo.put(gyro,B.paint)
 return {root,animate({time:t,notice=0,joy=0,calm=false}){
  const lev=calm?.24:1
  head.position.y=.095*lev*sin(3.1*t)+.06*joy
  head.rotation.set(.11+.28*notice+.06*sin(3*t)*lev,.08*sin(t*1.89),-.096+.075*cos(2.45*t)*lev)
  gyro.rotation.set(1.5,.28+.17*sin(t*1.33),t*.87+joy*PI)
  eyes.forEach(([p,h],i)=>{
   p.children[0].visible=joy<.5;h.visible=joy>=.5
   p.scale.y=joy<.5&&t%3.9<.103?.16:1
   arms[i].rotation.z=(2*i-1)*(.13*sin(4.3*t+.24*i)+joy*.73-.13*notice)
   arms[i].rotation.y=(1-2*i)*notice*.71
  })
 }}
}
