'use client'

import { useEffect, useRef, useState } from 'react'
import { demos, galleryCopy as copy } from '@/data/serviceGallery'
import { brandFonts } from '@/components/conceptos/kit/fonts'
import Visual from './gallery/Visual'
import s from './gallery/gallery.module.css'

function Demo({index,paused,close}:{index:number;paused:boolean;close:()=>void}){
  const demo=demos[index]
  const [choice,setChoice]=useState(0)
  const [ran,setRan]=useState(false)
  const result=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    if(ran)result.current?.scrollIntoView({block:'nearest',behavior:'instant'})
  },[ran])
  const selected=demo.examples[choice]
  return <>
    <div className={s.demoTop}>
      <span className={s.mono}>{demo.source}</span>
      <button aria-label={copy.close} onClick={close}>×</button>
    </div>
    <div className={s.feature}><span className={s.tag} aria-hidden="true">0{index+1} / {demo.name}</span><Visual scene={demo.scene} paused={paused} trigger={ran}/></div>
    <div className={s.console}>
    <h3 id="demo-service-title">{demo.title}</h3>
    <p>{demo.description}</p>
    <label className={s.field}>{copy.select}
      <select value={choice} onChange={e=>{setChoice(Number(e.target.value));setRan(false)}}>
        {demo.examples.map((item,i)=><option key={i} value={i}>{item.input}</option>)}
      </select>
    </label>
    <div ref={result} role="status">
      {ran&&<div className={s.result}>
        <small>{demo.output}</small>
        <strong>{selected.result}</strong>
        <p>{selected.note}</p>
      </div>}
    </div>
    <button className={s.run} onClick={()=>{
      if(ran)setChoice((choice+1)%demo.examples.length)
      setRan(!ran)
    }}>{ran?copy.reset:demo.action}<span aria-hidden>{ran?'↻':'→'}</span></button>
    <details><summary>{copy.learn}</summary><p>{demo.learn}</p></details>
    <div className={s.demoBottom}><small>{copy.simulation}</small><a href="#contact" onClick={close}>{copy.contact} ↗</a></div>
    </div>
  </>
}

export default function ServicesSection(){
  const root=useRef<HTMLElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const [active,setActive]=useState<number|null>(null)
  const [paused,setPaused]=useState(false)
  useEffect(()=>{
    const section=root.current
    if(!section)return
    const observer=new IntersectionObserver(([entry])=>{
      if(entry.isIntersecting){
        section.dataset.enter='true'
        observer.disconnect()
      }
    },{rootMargin:'0px 0px -8%'})
    observer.observe(section)
    // The cinematic intro can switch to a shorter layout after hydration.
    const directlyLinked = location.hash === '#services'
    let listening = directlyLinked
    const align = () => {
      if (listening && location.hash === '#services') section.scrollIntoView({behavior:'instant'})
    }
    const preceding = new ResizeObserver(align)
    const events = new AbortController()
    const stop = () => {
      listening = false
      preceding.disconnect()
      events.abort()
    }
    if (directlyLinked) {
      for (const el of Array.from(section.parentElement?.children || [])) {
        if (el === section) break
        preceding.observe(el)
      }
      for (const event of ['wheel','pointerdown','touchstart','keydown']) {
        window.addEventListener(event,stop,{signal:events.signal,passive:true})
      }
    }
    const timer=window.setTimeout(stop,2500)
    return ()=>{
      observer.disconnect()
      clearTimeout(timer)
      stop()
    }
  },[])
  useEffect(()=>{
    if(active===null)return
    const el=dialog.current
    if(!el)return
    el.showModal()
    el.scrollTop=0
    const old=document.documentElement.style.overflow
    document.documentElement.style.overflow='hidden'
    return ()=>{document.documentElement.style.overflow=old}
  },[active])
  return (
    <section id="services" ref={root} className={brandFonts+' '+s.section} aria-labelledby="services-title">
      <div className={s.inner}>
        <div className={s.intro}>
          <div>
            <span className={s.mono}>{copy.label}</span>
            <h2 id="services-title">{copy.heading} <em>{copy.accent}</em></h2>
            <p>{copy.intro}</p>
          </div>
          <button type="button" className={s.pause} onClick={()=>setPaused(v=>!v)} aria-label={paused?copy.play:copy.pause} title={paused?copy.play:copy.pause}>
            <svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={paused?'M5 3L17 10 5 17Z':'M5 4h3v12H5zM12 4h3v12h-3z'}/></svg>
          </button>
        </div>
        <div className={s.grid}>
          {demos.map((demo,i)=><button key={demo.scene} className={s.tile} type="button" aria-haspopup="dialog"
            onClick={e=>{
              const rect=e.currentTarget.getBoundingClientRect()
              dialog.current?.style.setProperty('--scale',String(Math.min(.88,rect.width/Math.min(innerWidth*.94,1120))))
              dialog.current?.style.setProperty('--dx',(rect.left+rect.width/2-innerWidth/2)*.77+'px')
              dialog.current?.style.setProperty('--dy',(rect.top+rect.height/2-innerHeight/2)*.77+'px')
              setActive(i)
            }}>
            <span className={s.top}><span className={s.mono}>0{i+1}</span><span className={s.arrow} aria-hidden>↗</span></span>
            <span className={s.visual}><Visual scene={demo.scene} paused={active!==null||paused}/></span>
            <strong>{demo.name}</strong>
            <span className={s.caption}>{demo.title}</span>
          </button>)}
        </div>
      </div>
      <dialog ref={dialog} aria-labelledby="demo-service-title" className={s.dialog}
        onClose={()=>setActive(null)} onClick={e=>{
          if(e.target===e.currentTarget)dialog.current?.close()
        }}>
        {active!==null&&<div className={s.content}><Demo index={active} paused={paused} close={()=>dialog.current?.close()}/></div>}
      </dialog>
    </section>
  )
}
