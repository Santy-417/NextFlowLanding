import type { Scene } from '@/data/serviceGallery'

type Ctx = CanvasRenderingContext2D
type Point = [number,number]
const { cos, sin, PI, exp } = Math
const tau = 2*PI
const light = '#e6e5ff'
const ice = '#8bcaff'

function color(c:Ctx,x:number,y:number,w:number,h:number,stops:string[]){
  const g=c.createLinearGradient(x,y,x+w,y+h)
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s))
  return g
}
function path(c:Ctx,points:Point[],fill?:string|CanvasGradient,stroke?:string|CanvasGradient,size=1){
  c.beginPath()
  points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
  if(fill){c.closePath(); c.fillStyle=fill; c.fill()}
  if(stroke){c.strokeStyle=stroke; c.lineWidth=size; c.stroke()}
}
function spark(c:Ctx,x:number,y:number,r:number){
  c.save()
  c.translate(x,y)
  c.globalCompositeOperation='lighter'
  const g=c.createRadialGradient(0,0,0,0,0,r)
  g.addColorStop(0,'#ebe5ff')
  g.addColorStop(.12,'#956dffcc')
  g.addColorStop(.43,'#5f39fc57')
  g.addColorStop(1,'#361ce100')
  c.fillStyle=g;c.fillRect(-r,-r,r*2,r*2)
  c.restore()
}

// Each vertical capsule follows the amplitude envelope of a moving signal.
function voice(c:Ctx,t:number){
  const scan=(t*.22)%1
  for(let i=0;i<65;i++){
    const u=i/64, x=-186+372*u
    const beat=sin(i*1.91+t)*.28+cos(i*.65-t*2)*.21+.56
    const env=exp(-((u-.48)**2)*26)+.59*exp(-((u-.18)**2)*100)+.55*exp(-((u-.8)**2)*90)
    const h=3+Math.abs(beat)*env*69
    c.globalAlpha=.53+.47*exp(-120*(u-scan)**2)
    c.fillStyle=color(c,x-2,-h,3.5,2*h,[ice,'#8451ff','#f2d9ff','#6536ec','#4d7aff'])
    c.beginPath();c.roundRect(x-1.85,-h,3.7,2*h,2);c.fill()
  }
  c.globalAlpha=1
  const x=372*scan-186
  c.fillStyle=color(c,x,-73,0,146,['#b993ff00',light,'#b993ff00'])
  c.fillRect(x,-73,1,146)
  spark(c,x,0,20)
}

function panel(c:Ctx,x:number,y:number,w:number,h:number,r:number,fill:string|CanvasGradient,border?:string){
  c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill()
  if(border){c.lineWidth=1;c.strokeStyle=border;c.stroke()}
}

// Exploded glass screens share a tilted projection; the gaps change with time.
function app(c:Ctx,t:number){
  const gap=26+13*sin(t*1.2)
  for(let i=0;i<3;i++){
    c.save()
    c.translate((i-1)*gap*1.35,(i-1)*-gap*.44)
    c.transform(.87,.17,-.34,.76,0,0)
    panel(c,-58,-85,116,175,15,'#2b1d82','#9688ff')
    panel(c,-58,-90,116,175,15,color(c,-58,-90,116,175,['#b3b5ff','#4833c0','#130e44','#5842bf']),light)
    panel(c,-53,-85,106,165,12,'#0c0c23')
    panel(c,-13,-80,26,4,3,'#746db1')
    panel(c,-43,-64,85,44,6,color(c,-46,-66,80,40,['#5a30ff','#ae6fff','#5d9cff']))
    for(let j=0;j<4;j++){
      const y=j*21-9
      panel(c,-43,y,12,12,3,j===0?'#b2a0ff':'#3f3984')
      panel(c,-23,y+1,40-j*4,3,2,'#e5e1ff')
      panel(c,-23,y+7,31,2,1,'#605884')
      panel(c,27,y+3,14,5,2,'#8e75ff')
    }
    spark(c,44,-67+sin(t)*14,14)
    c.restore()
  }
}
function crm(c:Ctx,t:number){
  for(let row=-1;row<=1;row++){
    const y=row*57
    for(let j=-5;j<=5;j++){
      c.beginPath();c.moveTo(-145,y+j*1.6);c.bezierCurveTo(-30,y+j*2,0,j,87,j)
      c.strokeStyle=color(c,-137,0,220,0,['#454cbf','#af83ff','#9ddcff']);c.globalAlpha=.6;c.lineWidth=.72;c.stroke()
    }
    c.globalAlpha=1
    panel(c,-165,y-12,24,24,7,'#25204f','#aba8ff')
    for(let j=0;j<3;j++)panel(c,-159,y-5+j*4,12-j*2,1.6,1,light)
    const u=(t*.39+(row+1)/3)%1,v=1-u
    spark(c,-145*v**3-90*v*v*u+87*u**3,y*(v**3+3*v*v*u),15)
  }
  for(let i=2;i>=0;i--){
    const y=(i-1)*28
    c.beginPath();c.ellipse(117,y+9,40,13,0,0,PI);c.lineTo(77,y-9);c.lineTo(157,y-9);c.closePath()
    c.fillStyle=color(c,77,0,80,0,['#3822ac','#aea3ff','#563add','#1e135a','#817bea']);c.fill()
    c.beginPath();c.ellipse(117,y-9,40,13,0,0,tau);c.fillStyle='#36267a';c.fill();c.strokeStyle=light;c.stroke()
    spark(c,139,y+8,5)
  }
}
const points=Array.from({length:740},(_,i)=>{
  const y=1-2*i/739,r=Math.sqrt(1-y*y)
  return [r*cos(i*2.39996),y,r*sin(i*2.39996)]
})
function ai(c:Ctx,t:number){
  const a=t*.32,ca=cos(a),sa=sin(a)
  for(const [x,y,z] of points){
    const depth=z*ca+x*sa
    const r=65+4*sin(t*2+6*y+2*x)
    const w=1.2+depth*.78
    c.fillStyle=depth>.55?light:depth>.05?'#b598ff':'#6048e6'
    c.fillRect((x*ca-z*sa)*r,y*r,w,w)
  }
  for(let i=-1;i<=1;i++){
    c.save();c.rotate(i*.55+.12*sin(t));c.beginPath();c.ellipse(0,0,117,29,0,0,tau)
    c.strokeStyle=color(c,-115,0,230,0,['#7ce1ff','#6031ce','#d196ff']);c.lineWidth=1;c.stroke()
    spark(c,117*cos(t+i*2),29*sin(t+i*2),12);c.restore()
  }
}
function mcp(c:Ctx,t:number){
  const gap=25+8*sin(t*1.35)
  for(let i=2;i>=0;i--){
    const y=(i-1)*gap
    const top:Point[]=[[-100,y],[0,y-35],[100,y],[0,y+35]]
    path(c,[[-100,y],[-100,y+11],[0,y+46],[100,y+11],[100,y],[0,y+35]],color(c,-100,0,200,0,['#18103c','#7242ff','#aaaaff','#1b1247','#6654da']),'#8b78f5')
    path(c,top,color(c,-76,y-30,150,56,['#5549d7','#19163b','#7150d9']),light)
    for(let k=1;k<=3;k++)path(c,top.map(([x,b])=>[x*k/4,y+(b-y)*k/4]),undefined,'#ab9eff80')
    for(let j=0;j<3;j++)spark(c,68+j*7,y+17-j*2.5,4)
  }
  spark(c,0,-gap,20)
}
function audit(c:Ctx,t:number){
  const trace:Point[]=[]
  for(let i=0;i<8;i++){
    const x=-133+i*36,y=48-7*i,top=y-(18+i*5)*(1+.22*sin(i-t*1.6))
    path(c,[[x,y],[x+21,y+7],[x+21,top+7],[x,top]],color(c,x,top,0,y-top,['#ac91ff','#5136d4','#24155d']),'#9c98ff')
    path(c,[[x+21,y+7],[x+30,y],[x+30,top],[x+21,top+7]],'#251763','#715df5')
    path(c,[[x,top],[x+9,top-6],[x+30,top],[x+21,top+7]],'#b9adff',light)
    trace.push([x+14,top-14])
  }
  path(c,trace,undefined,ice,1.6)
  trace.forEach(([x,y],i)=>spark(c,x,y,5+6*Math.max(0,sin(t*2-i*.7))))
}
const scenes={voice,app,crm,ai,mcp,audit}
export function draw(canvas:HTMLCanvasElement,scene:Scene,t:number,angle:number){
 const c=canvas.getContext('2d')
 if(!c)return
 const {width:w,height:h}=canvas
 const span={voice:396,app:270,crm:360,ai:260,mcp:243,audit:295}[scene]
 const scale=Math.min(w/span,h/176)
 c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h)
 c.save()
 c.translate(w/2,h/2)
 c.scale(scale,scale)
 c.rotate(angle*.06)
 scenes[scene](c,t)
 c.restore()
}
