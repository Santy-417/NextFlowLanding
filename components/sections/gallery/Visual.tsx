'use client'

import {useEffect,useRef} from 'react'
import type {Scene} from '@/data/serviceGallery'
import styles from './gallery.module.css'

type Render=(time:number,x:number,y:number,focus:number,burst:number)=>void

export default function Visual({scene,paused,trigger=false}:{scene:Scene;paused:boolean;trigger?:boolean}){
 const ref=useRef<HTMLCanvasElement>(null)
 const refresh=useRef<()=>void>(()=>{})
 const state=useRef({paused,burst:0})
 useEffect(()=>{
  state.current.paused=paused
  if(trigger)state.current.burst=1
  refresh.current()
 },[paused,trigger])
 useEffect(()=>{
  const canvas=ref.current
  if(!canvas)return
  const control:HTMLElement=canvas.closest('button')||canvas
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const events=new AbortController()
  const options={signal:events.signal}
  let frame=0,last=0,time=scene==='voice'?2.1:1,visible=false,disposed=false
  let x=0,y=0,focus=0,tx=0,ty=0,aim=0,started=false
  let paint:Render|undefined
  let clean=()=>{}
  function tick(now:number){
    frame=0
    if(!visible||disposed||document.hidden||!paint)return
    const fixed=reduced.matches||state.current.paused
    if(!last||now-last>=(focus>.1?15:32)){
      const dt=last?Math.min(now-last,70)*.001:0
      last=now
      if(!fixed){
        const speed=1-Math.exp(-dt*7)
        x+=(tx-x)*speed;y+=(ty-y)*speed;focus+=(aim-focus)*speed
        time+=dt*(.79+focus*.47+state.current.burst*1.9)
        state.current.burst=Math.max(0,state.current.burst-dt*1.1)
      }
      paint(time,x,y,focus,fixed?0:Math.sin(state.current.burst*Math.PI))
    }
    if(!fixed)frame=requestAnimationFrame(tick)
  }
  function restart(){
    cancelAnimationFrame(frame);last=0
    if(!disposed&&visible&&!document.hidden&&paint)frame=requestAnimationFrame(tick)
  }
  refresh.current=restart
  function resize(){
    if(!canvas||!visible)return
    const ratio=Math.min(devicePixelRatio,1.75)
    const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
    if(canvas.width!==w)canvas.width=w
    if(canvas.height!==h)canvas.height=h
    restart()
  }
  async function setup(el:HTMLCanvasElement){
    if(scene==='voice'||scene==='ai'){
      const {particles}=await import('./particles')
      if(disposed)return
      const engine=particles(el,scene==='ai')
      if(engine){
        paint=engine.render
        clean=engine.release
      }else{
        const fallback=await import('./scenes')
        paint=(t,a)=>fallback.draw(el,scene,t,a)
      }
    }else{
      const {studio}=await import('./studio')
      paint=(...params)=>studio(el,scene,...params)
    }
    if(!disposed)resize()
  }
  const watch=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    if(!visible){restart();return}
    if(!started){started=true;void setup(canvas)}
    else resize()
  })
  const sizing=new ResizeObserver(resize)
  watch.observe(canvas);sizing.observe(canvas)
  control.addEventListener('pointermove',e=>{
    const rect=control.getBoundingClientRect()
    tx=2*(e.clientX-rect.left)/rect.width-1
    ty=2*(e.clientY-rect.top)/rect.height-1
    aim=1
  },options)
  control.addEventListener('pointerleave',()=>{aim=tx=ty=0},options)
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame)},options)
  canvas.addEventListener('webglcontextrestored',()=>{void setup(canvas)},options)
  document.addEventListener('visibilitychange',restart,options)
  reduced.addEventListener('change',restart,options)
  return ()=>{
    disposed=true;events.abort();watch.disconnect();sizing.disconnect()
    cancelAnimationFrame(frame);clean()
  }
 },[scene])
 return <canvas ref={ref} className={styles.canvas} aria-hidden="true"/>
}
