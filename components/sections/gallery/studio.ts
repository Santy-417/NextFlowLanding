import type { Scene } from '@/data/serviceGallery'
type C = CanvasRenderingContext2D
type P = [number,number]
type Ink = CanvasGradient|string
const {sin,cos,PI,abs}=Math
const ice='#c9daff', white='#fffaff', cyan='#64d9ff'
const steel=['#494195','#ebebff','#5032ba','#141127','#8173c4','#e7cfff','#7553ff','#161442']
function gradient(c:C,x:number,y:number,w:number,h:number,...stops:string[]){
 const g=c.createLinearGradient(x,y,x+w,y+h)
 stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
 return g
}
function shape(c:C,p:P[],fill?:Ink,line?:Ink,width=1){
 c.beginPath()
 for(const [x,y] of p)c.lineTo(x,y)
 if(fill){c.closePath();c.fillStyle=fill;c.fill()}
 if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
}
function glow(c:C,x:number,y:number,r:number,tint='#6539ff',power=1,flat=1){
 c.save();c.translate(x,y);c.scale(1,flat);c.globalAlpha=power
 c.globalCompositeOperation='lighter'
 const g=c.createRadialGradient(0,0,0,0,0,r)
 g.addColorStop(0,tint);g.addColorStop(.28,tint+'88');g.addColorStop(1,tint+'00')
 c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r);c.restore()
}
function flare(c:C,x:number,y:number,r:number){
 glow(c,x,y,r,'#6941ff')
 glow(c,x,y,r*.25,'#edeaff')
 glow(c,x,y,r*2.8,'#856bff',.85,.015)
}
function plate(c:C,x:number,y:number,w:number,h:number,r:number,fill:Ink,line?:Ink){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
 if(line){c.strokeStyle=line;c.lineWidth=.8;c.stroke()}
}
function phone(c:C,t:number,x:number,y:number,open:number){
 const separation=14+open*17+11*sin(t*1.1)
 const tilt=.61+.15*sin(t*.66)+x*.23
 for(let i=0;i<3;i++){
  c.save()
  c.translate((i-1)*separation*1.12,4-(i-1)*separation*.68)
  c.rotate(.31+.075*sin(t*.8)+x*.17)
  c.transform(cos(tilt),.08,-.12,.82+y*.09,0,0)
  const metal=gradient(c,-57,-102,108,200,...steel)
  for(let z=6;z>0;z--)plate(c,-57-z*.65,-98+z*.48,114,199,15,metal)
  plate(c,-57,-98,114,199,15,'#121027',ice)
  plate(c,-53,-94,106,190,12,gradient(c,-44,-76,80,160,'#5433db','#171134','#050714','#211a49'),'#7867b3')
  plate(c,-12,-91,24,6,4,'#05050e')
  plate(c,-41,-75,17,2,1,ice)
  for(let j=0;j<3;j++)plate(c,27+j*4,-73-j,2,2+j,1,ice)
  plate(c,-44,-64,88,62,7,'#0e102cbb','#7c73ef')
  plate(c,-36,-56,29,2,1,'#9089d8')
  c.font='bold 11px Arial';c.fillStyle=white;c.fillText('$ 2,840',-36,-43)
  const graph:P[]=Array.from({length:23},(_,k)=>[-40+k*3.6,-14-.78*k+5*sin(k*.7+t)+2*cos(k*3)])
  shape(c,[...graph,[39,-6],[-40,-6]],gradient(c,0,-32,0,27,'#685aff','#5134fc00'))
  shape(c,graph,undefined,cyan,1.25)
  flare(c,...graph[22],8)
  for(let j=0;j<3;j++){
   const yy=10+j*26
   plate(c,-43,yy,16,16,5,j===1?'#4578ff':'#7640fa')
   plate(c,-39,yy+7,8,2,1,white)
   plate(c,-20,yy+2,28+j*3,2.5,1,ice)
   plate(c,-20,yy+8,20,2,1,'#786da8')
   plate(c,24,yy+4,16,4,1,'#aea2ff')
  }
  plate(c,-18,87,36,2,1,white)
  const scan=110*sin(t*.93+i)
  plate(c,-54,-95,108,192,13,gradient(c,0,scan-35,10,76,'#ffffff00','#ccceff22','#ffffff00'))
  if(i===2)flare(c,-52,scan*.7,17)
  c.restore()
 }
}
function hub(c:C,t:number,x:number,y:number,open:number){
 const cx=76+10*x
 const flow=gradient(c,-198,0,255,0,'#13165300','#305fff','#af65ff','#604eff',white)
 // Light guides and their moving packets follow the same cubic curves.
 for(let k=-2;k<=2;k++){
  const from=k*36+10*sin(t*.73+k),to=k*10+y*8
  for(let j=-4;j<=4;j++){
   const yy=from+j*1.6
   c.beginPath();c.moveTo(-230,yy)
   c.bezierCurveTo(-60,yy+sin(t+j*.2)*22,-85,to,cx,to)
   c.lineWidth=j===0?1.2:.45;c.strokeStyle=flow;c.globalAlpha=j===0?.96:.48;c.stroke()
   c.globalAlpha=1
   const u=(t*.33+k*.163+j*.042+4)%1,v=1-u
   const a=-230*v*v*v-180*v*v*u-255*v*u*u+cx*u*u*u
   const b=yy*v*v*v+3*(yy+sin(t+j*.2)*22)*v*v*u+to*(3*v*u*u+u*u*u)
   if(j%4===0)flare(c,a,b,8+4*open)
   else{c.fillStyle=white;c.fillRect(a,b,1.6,1.3)}
  }
 }
 c.translate(cx,0);c.rotate(-.08+.1*sin(t*.5)+.12*x)
 const shell=gradient(c,-50,0,100,0,...steel)
 for(let i=1;i>=-1;i--){
  const yy=i*(31+open*9+3*sin(t))
  const arc=(oy:number,a:number,b:number)=>c.ellipse(0,yy+oy,49,16,0,a,b)
  c.beginPath();arc(10,0,PI);c.lineTo(-49,yy-11);arc(-11,PI,2*PI);c.closePath()
  c.fillStyle=shell;c.fill()
  c.beginPath();arc(-11,0,2*PI)
  c.fillStyle=gradient(c,0,yy-27,0,30,'#846cff','#100d29','#4f27e9');c.fill()
  c.lineWidth=1;c.strokeStyle=ice;c.stroke()
  for(let j=0;j<5;j++){
   c.beginPath();arc(j*3-5,0,PI);c.lineWidth=j===4?2:.6
   c.strokeStyle=j===4?'#b4adff':'#1b154c99';c.stroke()
  }
  const a=t*1.35+i*2.1
  flare(c,49*cos(a),yy-11+16*sin(a),14)
 }
 glow(c,-36,9,65,'#6728ef',.85)
}
// Perspective projection for a rotating die, its gold contacts and motherboard traces.
function server(c:C,t:number,x:number,y:number,open:number){
 const yaw=.78+.15*sin(t*.61)+x*.23, pitch=.4+.08*cos(t*.83)+y*.07
 function point(a:number,b:number,h:number):P{
  const z=a*sin(yaw)+b*cos(yaw),scale=540/(540-z)
  return [(a*cos(yaw)-b*sin(yaw))*scale,(z*pitch-h)*scale]
 }
 const quad=(a:number,b:number,r:number,h:number):P[]=>[[a-r,b-r],[a+r,b-r],[a+r,b+r],[a-r,b+r]].map(([u,v])=>point(u,v,h))
 const layer=(r:number,h:number,thickness:number,top:Ink)=>{
  const a=quad(0,0,r,h),b=quad(0,0,r,h-thickness)
  for(const j of [1,2])shape(c,[a[j],a[j+1],b[j+1],b[j]],gradient(c,a[j][0],0,a[j+1][0]-a[j][0],0,...steel),'#8b76ef',.65)
  shape(c,a,top,ice,.88)
 }
 for(const side of [-1,1])for(let j=-7;j<=7;j++){
   const k=j*6
   const path:P[]=[[47,k],[77+abs(j)*3,k],[100+abs(j)*3,k+j*5],[272,k+j*5]].map(([u,v])=>point(side*u,v,-36))
   for(let pass=0;pass<2;pass++){
    shape(c,path,undefined,pass?'#856bff99':'#4625d633',pass?.7:3)
   }
   const u=(t*.49+j*.263+4)%1
   const a=path[2],b=path[3]
   flare(c,a[0]+u*(b[0]-a[0]),a[1]+u*(b[1]-a[1]),5)
 }
 layer(67,-22,8,'#211953')
 const gap=21+open*9+5*sin(t*1.4)
 for(let i=0;i<3;i++){
  const h=-14+gap*i
  glow(c,0,-h,96,'#6229fc',.85,.42)
  layer(59,h,7,gradient(c,-76,-h-28,142,60,'#8468ff','#191047','#39279e','#171236'))
  for(let j=-8;j<=8;j++){
   for(const side of [-1,1])shape(c,[point(j*6,side*42,h),point(j*6,side*54,h)],undefined,j%2?'#ffffff70':'#9898f5',1)
   if(j%4===0)flare(c,...point(59,j*6,h-3),5)
  }
  shape(c,quad(0,0,42,h), '#201952', '#a397ff')
 }
 const top=-14+gap*2
 layer(31,top+4,5,'#29245a')
 for(let j=-5;j<=5;j++)for(let k=-5;k<=5;k++){
   const power=sin(j*.7+t*2)+cos(k*.5-t*2)
   shape(c,quad(j*5,k*5,2,top+5),power>1.4?white:power>0?'#9275ff':'#5242ba')
 }
 flare(c,...point(0,0,top+6),34)
}
function bars(c:C,t:number,x:number,y:number,open:number){
 const trace:P[]=[]
 const tilt=.35+y*.1
 for(let z=6;z>=0;z--){
  c.globalAlpha=1-z*.144
  for(let i=0;i<11;i++){
   const a=i*22-128+z*(6+x*3)-13
   const base=69-i*1.7-z*6
   const h=17+7*i+15*sin(i*1.18-t*1.45+z*.3)+open*i*2.7
   const b=base-h
   const k=18*tilt
   shape(c,[[a,base],[a+15,base+3],[a+15,b+3],[a,b]],gradient(c,a,b,0,h,'#967bff','#603ce2','#231051','#161436'),'#807dfa',.45)
   shape(c,[[a+15,base+3],[a+21,base+3-k],[a+21,b+3-k],[a+15,b+3]],'#251162','#7d63e2',.5)
   shape(c,[[a,b],[a+6,b-k],[a+21,b+3-k],[a+15,b+3]],gradient(c,a,b,21,0,'#9880ff','#eae2ff'))
   if(!z)trace.push([a+8,b-19])
  }
 }
 c.globalAlpha=1
 for(let j=5;j>=1;j--)shape(c,trace,undefined,j===1?white:'#6453ff32',j===1?1.3:j*1.4)
 const u=(t*.36)%1*10,i=Math.floor(u)
 flare(c,trace[i][0]+(u-i)*22,trace[i][1]+(trace[i+1][1]-trace[i][1])*(u-i),22)
}
const renderers={app:phone,crm:hub,mcp:server,audit:bars}
export function studio(canvas:HTMLCanvasElement,scene:Exclude<Scene,'voice'|'ai'>,t:number,x:number,y:number,focus:number,burst:number){
 const c=canvas.getContext('2d')
 if(!c)return
 const w=canvas.width,h=canvas.height
 const scale=Math.min(w/({app:246,crm:340,mcp:279,audit:336}[scene]),h/(scene==='app'?235:214))*(1+focus*.05+burst*.045)
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h)
 c.save();c.translate(w/2,h*.48);c.scale(scale,scale)
 glow(c,0,12,155,'#4515e5',.37+focus*.22,.65)
 for(let j=0;j<100;j++){
  const a=sin(j*389.34)*237+x*j*.06,b=cos(j*49.34)*95+sin(t+j)*5
  c.fillStyle=j%6===0?'#c2c4ff88':'#8e91ee55';c.fillRect(a,b,1.15,1.15)
 }
 renderers[scene](c,t,x,y,focus+burst)
 if(burst>0)glow(c,0,0,188,'#a095ff',burst*.56,.73)
 c.restore()
}
