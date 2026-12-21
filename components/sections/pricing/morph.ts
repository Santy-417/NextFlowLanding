// A single set of points travels from the orbital surface to one or two page outlines.
export function createMorph(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return null
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const count = matchMedia('(max-width: 760px)').matches ? 4200 : 8200
  const tau = Math.PI * 2
  const points = Array.from({length: count}, (_,i) => ({
    ring: i % 4, angle: i * .037, v: i / count - .5, seed: Math.random(),
    x: 0, y: 0, fromX: 0, fromY: 0, destX: 0, destY: 0,
  }))
  let w=0, h=0, scene=0, phase=0, start=-2000, last=-100, raf=0
  let visible=false, paused=false
  const palette=['#7761ff','#709dff','#cd70ff','#bbadff']
  const clock=()=>performance.now()

  function measure(){
    const ratio=Math.min(devicePixelRatio,1.6)
    w=canvas.clientWidth
    h=canvas.clientHeight
    canvas.width=Math.round(w*ratio)
    canvas.height=Math.round(h*ratio)
    ctx!.setTransform(ratio,0,0,ratio,w*ratio/2,h*ratio/2)
    const origin=canvas.parentElement!.getBoundingClientRect()
    const cards=Array.from(canvas.parentElement!.querySelectorAll<HTMLElement>('[data-surface]'))
      .map(el=>el.getBoundingClientRect())
    if(!cards.length) return
    points.forEach((p,i)=>{
      const box=cards[i%cards.length]
      const u=(i*.618033989)%1, edge=Math.floor(p.seed*4)
      // Some points draw the interior lines of a document before its content appears.
      const inside=i%5<2
      const x=inside ? .1+.8*u : edge<2 ? edge : u
      const y=inside ? .1+Math.floor(p.seed*9)*.1 : edge<2 ? u : edge-2
      p.destX=box.left-origin.left-w/2+x*box.width+p.v*6
      p.destY=box.top-origin.top-h/2+y*box.height+p.v*6
    })
  }

  function draw(now:number){
    if(!ctx||!visible)return
    const still=paused||motion.matches
    const elapsed=still?1:Math.min(1,Math.max(0,(now-start)/1050))
    if(!still&&(!scene||elapsed<1))raf=requestAnimationFrame(draw)
    if(!still&&now-last<31&&elapsed<1)return
    if(!still&&!scene&&now-last<32)return
    last=now
    ctx.clearRect(-w/2,-h/2,w,h)
    if(scene&&elapsed===1)return
    const blend=elapsed*elapsed*(3-2*elapsed)
    const burst=Math.sin(blend*Math.PI)
    const t=still?0:now*.00045, scale=Math.min(w,h)/600
    ctx.globalCompositeOperation='lighter'
    for(const p of points){
      const {ring,v,seed}=p
      let x=p.destX,y=p.destY,alpha=.65
      if(scene===0){
        const spin=ring*1.16+phase*.47+t*.34
        const tilt=.75+.15*Math.cos(t*2+ring)
        const a=p.angle+t*(1+ring*.15)
        const wave=Math.sin(3*a+ring+t*2.4+v*4)
        const r=193+ring*7+v*33+wave*(11+phase*6)
        const depth=1350/(1350-Math.sin(a)*Math.sqrt(1-tilt*tilt)*r)
        const px=Math.cos(a)*r,py=Math.sin(a)*r*tilt
        x=(px*Math.cos(spin)-py*Math.sin(spin))*depth*scale
        y=(px*Math.sin(spin)+py*Math.cos(spin))*depth*scale
        alpha=.32+.55*Math.pow(Math.max(0,Math.cos(a*2-t*3+ring)),18)+wave*.15
      }
      const swirl=seed*tau+blend*3
      p.x=p.fromX*(1-blend)+x*blend+burst*Math.cos(swirl)*v*w*.35
      p.y=p.fromY*(1-blend)+y*blend+burst*Math.sin(swirl)*v*h*.4
      ctx.fillStyle=palette[ring]
      ctx.globalAlpha=Math.min(1,alpha+burst*.3)*(scene?Math.min(1,(1-elapsed)*4):1)
      const size=(1.1+seed*.95+burst*.65)*Math.max(.7,scale)
      ctx.fillRect(p.x,p.y,size,size)
    }
  }
  function refresh(){
    cancelAnimationFrame(raf)
    last=-100
    draw(clock())
  }
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()})
  const resize=new ResizeObserver(()=>{measure();refresh()})
  resize.observe(canvas)
  observer.observe(canvas)
  motion.addEventListener('change',refresh)
  return {
    show(next:number, question:number,stop:boolean){
      if(next!==scene||phase!==question){
        for(const p of points){p.fromX=p.x;p.fromY=p.y}
        start=clock()
        phase=question
        scene=next
      }
      paused=stop
      measure()
      refresh()
    },
    destroy(){
      observer.disconnect()
      resize.disconnect()
      motion.removeEventListener('change',refresh)
      cancelAnimationFrame(raf)
    }
  }
}
