type Shape = { x:number; y:number; w:number; h:number }
const mix=(a:number,b:number,f:number)=>a+(b-a)*f
const ease='cubic-bezier(.2,.8,.22,1)'

// Keep a shared origin for the light trails, the WhatsApp button and the phone.
export function createSignal(canvas:HTMLCanvasElement){
  const ctx=canvas.getContext('2d')
  if(!ctx)return null
  const media=matchMedia('(prefers-reduced-motion: reduce)')
  const host=canvas.parentElement!
  let w=0,h=0,raf=0,last=-100,start=-2000,visible=false,paused=false
  let previous:Shape|undefined,target:Shape|undefined
  let destination:HTMLElement|undefined
  let morph:Animation|undefined
  let pointer=0,offset=0,burst=-2000,arrival=-2000

  function measure(){
    if(!destination)return
    const root=canvas.getBoundingClientRect()
    w=root.width;h=root.height
    const dpr=Math.min(window.devicePixelRatio,1.5)
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    ctx!.setTransform(dpr,0,0,dpr,0,0)
    // The wrapper is stationary while its child animates.
    const box=destination.getBoundingClientRect()
    target={x:box.left-root.left+box.width/2,y:box.top-root.top+box.height/2,w:box.width,h:box.height}
  }

  function draw(now:number){
    if(!visible||!ctx||!target)return
    const still=paused||media.matches
    const progress=still?1:Math.min(1,Math.max(0,(now-start)/950))
    if(!still)raf=requestAnimationFrame(draw)
    if(!still&&now-last<(progress<1?15:32))return
    last=now
    const time=still?0:now*.00055
    const f=1-Math.pow(1-progress,3)
    const from=previous||target
    const x0=mix(from.x,target.x,f),y0=mix(from.y,target.y,f)
    const rx=mix(from.w,target.w,f)/2,ry=mix(from.h,target.h,f)/2
    const opening=Math.sin(progress*Math.PI)
    const hit=still?0:Math.max(0,1-(now-burst)/750)
    offset+=(pointer-offset)*.07
    const phone=ry>120
    const small=w<820
    const amplitude=(small?64:139)*(1+opening*.5+hit*.4)
    ctx.clearRect(0,0,w,h)
    ctx.globalCompositeOperation='lighter'
    const rows=small?31:54,steps=small?78:142
    for(let j=0;j<rows;j++){
      const v=j/(rows-1)-.5
      ctx.beginPath()
      ctx.lineWidth=.8
      ctx.strokeStyle='hsla('+(243+v*68)+',100%,69%,.31)'
      for(let i=0;i<=steps;i++){
        const x=w*i/steps,d=(x-x0)/Math.max(w*.48,180)
        const phase=Math.abs(d)*6-time+v*2+offset*.35
        const y=y0+Math.min(1,Math.abs(d)*3)*amplitude*(Math.sin(phase)*.54+Math.cos(phase*1.45-v*5+time*2)*.32+v*.53)
        ctx.lineTo(x,y)
        if((i+j*7)%13===0){
          const power=Math.max(0,Math.cos(Math.abs(d)*7+time*3))**20
          ctx.fillStyle='rgba(191,168,255,'+(.2+power*.65)+')'
          ctx.fillRect(x,y+Math.sin(i*j)*11,1+power*1.7,1+power*1.7)
        }
      }
      ctx.stroke()
    }
    // When Contact enters the viewport, two streams fall from the edge of Plans into the mark.
    if(!still&&!phone&&now-arrival<1700){
      for(let i=0;i<740;i++){
        const u=(now-arrival-i*.83)/1050
        if(u<0||u>1)continue
        const side=i%2?1:-1
        const depth=Math.sin(i*3.9)
        const angle=i*2.4+u*4
        const x=x0+side*w*(.26+.08*depth)*(1-u)**2+Math.cos(angle)*rx*u*1.35
        const y=y0*u+Math.sin(angle)*ry*u*1.25
        ctx.fillStyle=i%3?'#bb91ff':'#779fff'
        ctx.globalAlpha=Math.sin(Math.PI*u)*.92
        ctx.fillRect(x,y,1.8,2.8)
      }
    }
    const count=small?1450:2900
    for(let i=0;i<count;i++){
      const a=i*2.39996+time*.38,v=i/count
      const expansion=1+opening*.82+hit*.26
      const velocity=Math.sin(3*a+time*2+v*5)
      const radius=(phone?1.09+v*.2+velocity*.05:1.18+v*.74+velocity*.17)*expansion
      const x=x0+Math.cos(a)*rx*radius
      const y=y0+Math.sin(a)*ry*radius
      ctx.fillStyle=i%2?'#ab86ff':'#678bff'
      ctx.globalAlpha=.42+.32*Math.sin(i*4+time)
      ctx.fillRect(x,y,1.45+opening,1.45+opening)
    }
    ctx.globalAlpha=1
  }
  function refresh(){
    cancelAnimationFrame(raf)
    last=-100
    if(media.matches||paused)morph?.finish()
    draw(performance.now())
  }
  const observer=new IntersectionObserver(([e])=>{
    if(e.intersectionRatio>=.18&&!previous&&performance.now()-arrival>2000)arrival=performance.now()
    visible=e.isIntersecting
    refresh()
  },{threshold:[0,.18]})
  observer.observe(host)
  const resize=new ResizeObserver(()=>{measure();refresh()})
  resize.observe(host)
  media.addEventListener('change',refresh)
  return {
    set(node:HTMLElement,stop:boolean){
      paused=stop
      if(destination!==node){
        previous=target
        destination=node
        measure()
        const layer=node.firstElementChild as HTMLElement
        if(target&&previous&&!paused&&!media.matches){
          start=performance.now()
          const x=previous.x-target.x,y=previous.y-target.y
          const sx=previous.w/target.w,sy=previous.h/target.h
          morph=layer.animate([
            {transform:'translate('+x+'px,'+y+'px) scale('+sx+','+sy+') rotate(-10deg)',filter:'brightness(2)',borderRadius:'46%'},
            {transform:'none',filter:'none'}
          ],{duration:900,easing:ease})
        }
      }
      refresh()
    },
    pulse(){burst=performance.now()},
    move(position:number){pointer=position},
    destroy(){cancelAnimationFrame(raf);observer.disconnect();resize.disconnect();media.removeEventListener('change',refresh)}
  }
}
