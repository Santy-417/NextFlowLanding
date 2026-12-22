'use client'

import Image from 'next/image'
import dynamic from 'next/dynamic'
import WhatsApp from '@mui/icons-material/WhatsApp'
import { useLayoutEffect, useRef, useState } from 'react'
import { brandFonts } from '@/components/conceptos/kit/fonts'
import { founders } from '@/data/story'
import { trackEvent } from '@/lib/analytics'
import { createSignal } from './contact/signal'
import s from './contact/contact.module.css'

const EmailForm=dynamic(()=>import('./contact/EmailForm'),{ssr:false})
const phone=(process.env.NEXT_PUBLIC_WHATSAPP??'573159138270').replace(/\D/g,'')
const instagram=process.env.NEXT_PUBLIC_INSTAGRAM??'https://instagram.com/nextflowai_'
const email='ainextflow@gmail.com'
const initial='Hola, NextFlow. Me gustaría contarles un poco sobre mi negocio y saber cómo podrían ayudarme.'
const themes=[
  ['Quiero automatizar una tarea','Hola, NextFlow. Hay una tarea que repetimos mucho en mi negocio. ¿Les cuento cómo la hacemos para ver si se puede automatizar?'],
  ['Tengo una idea de software','Hola, NextFlow. Tengo una idea de software para mi negocio y quisiera hablar con ustedes sobre cómo darle forma.'],
  ['Quiero una cotización','Hola, NextFlow. Quiero cotizar un proyecto para mi negocio. ¿Me ayudan a elegir el plan que más me conviene?'],
  ['No sé por dónde empezar','Hola, NextFlow. Quiero mejorar la operación de mi negocio, pero no sé por dónde empezar. ¿Podemos conversar?'],
]
const slots=['Por la mañana','Por la tarde','Me adapto al horario']
function chat(message:string,source:string){
  return {
    href:'https://wa.me/'+phone+(message.trim()?'?text='+encodeURIComponent(message.trim()):''),
    target:'_blank',rel:'noopener noreferrer',
    onClick:()=>trackEvent('whatsapp_click',{source})
  }
}

export default function ContactSection(){
  const [compose,setCompose]=useState(false)
  const [index,setIndex]=useState(0)
  const [drafts,setDrafts]=useState(()=>themes.map(t=>t[1]))
  const [paused,setPaused]=useState(false)
  const [call,setCall]=useState(false)
  const [slot,setSlot]=useState(0)
  const [person,setPerson]=useState(-1)
  const [form,setForm]=useState(false)
  const [loaded,setLoaded]=useState(false)
  const canvas=useRef<HTMLCanvasElement>(null)
  const surface=useRef<HTMLDivElement>(null)
  const scene=useRef<ReturnType<typeof createSignal>>(null)
  const title=useRef<HTMLHeadingElement>(null)
  const section=useRef<HTMLElement>(null)
  const editor=useRef<HTMLTextAreaElement>(null)
  const draft=drafts[index]
  const request='Hola, NextFlow. ¿Podemos coordinar una llamada para hablar de mi negocio? '+
    ['Me queda mejor por la mañana.','Me queda mejor por la tarde.','Me adapto a su horario.'][slot]
  useLayoutEffect(()=>{
    scene.current=createSignal(canvas.current!)
    return ()=>scene.current?.destroy()
  },[])
  useLayoutEffect(()=>{scene.current?.set(surface.current!,paused)},[compose,paused])
  function reveal(id:string){
    requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({
      block:'nearest',behavior:paused||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
    }))
  }
  function switchView(open:boolean){
    setCompose(open)
    requestAnimationFrame(()=>{
      title.current?.focus({preventScroll:true})
      if(Math.abs((section.current?.getBoundingClientRect().top??64)-64)>40){
        section.current?.scrollIntoView({behavior:paused||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      }
    })
  }
  function edit(text:string){
    setDrafts(old=>old.map((v,i)=>i===index?text:v))
  }
  function topic(i:number){
    setIndex(i)
    scene.current?.pulse()
    if(innerWidth<=820){
      surface.current?.parentElement?.scrollIntoView({block:'nearest',behavior:paused||matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    }
  }

  return <section id="contact" ref={section} aria-labelledby="contact-title" className={brandFonts+' '+s.section} data-paused={paused}>
    <div className={s.stage} data-open={compose} onPointerMove={e=>scene.current?.move(e.clientX/innerWidth-.5)}>
      <canvas ref={canvas} aria-hidden="true"/>
      <button type="button" className={s.pause} aria-label={paused?'Reanudar animación':'Pausar animación'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button>
      {!compose?<div className={s.intro}>
        <small>07 &nbsp; / &nbsp; Contacto</small>
        <div className={s.orb} ref={surface}>
          <button type="button" aria-label="Preparar un mensaje para WhatsApp" onPointerEnter={()=>scene.current?.pulse()} onClick={()=>switchView(true)}><WhatsApp/></button>
        </div>
        <h2 ref={title} tabIndex={-1} id="contact-title">Todo empieza con<br/><em>un mensaje.</em></h2>
        <p>Cuéntanos qué te gustaría cambiar en tu negocio. Una frase es suficiente para empezar.</p>
        <a className={s.primary} {...chat(initial,'contact_direct')}><WhatsApp/> Escribir por WhatsApp <span>↗</span></a>
        <button type="button" className={s.link} onClick={()=>switchView(true)}>Ayúdame a escribir el mensaje →</button>
      </div>:<div className={s.compose}>
        <div className={s.builder}>
          <small>07 &nbsp; / &nbsp; Contacto</small>
          <h2 ref={title} tabIndex={-1} id="contact-title">¿Qué tienes<br/><em>en mente?</em></h2>
          <p>Elige un tema y te ayudamos a empezar el mensaje. Puedes cambiar cada palabra.</p>
          <div className={s.topics} role="group" aria-label="Tema de conversación">
            {themes.map(([label],i)=><button type="button" key={label} aria-pressed={i===index} onClick={()=>topic(i)}>
              <small>0{i+1}</small>{label}<b>↗</b>
            </button>)}
          </div>
          <button type="button" className={s.link} onClick={()=>switchView(false)}>← Volver</button>
        </div>
        <div className={s.studio}>
          <div ref={surface} className={s.device}>
            <div className={s.phone}>
              <div className={s.speaker}/>
              <div className={s.content}>
                <div className={s.profile}><span><WhatsApp/></span><div>NextFlow<sub>Equipo de proyectos</sub></div></div>
                <small>Tu borrador</small>
                <div className={s.bubble} key={index}>
                  <textarea ref={editor} aria-label="Tu mensaje para NextFlow" rows={5} maxLength={450} value={draft}
                    placeholder="Escribe tu mensaje…" onChange={e=>edit(e.target.value)}/>
                  <div><button type="button" onClick={()=>editor.current?.focus()}>Editar ✎</button><span>{draft.length} / 450</span></div>
                </div>
                <button type="button" className={s.restore} onClick={()=>edit(themes[index][1])}>↺ Restaurar</button>
              </div>
            </div>
          </div>
          <div className={s.send}>
            <a className={s.primary} {...chat(draft,'contact_draft')}><WhatsApp/> Abrir WhatsApp <span>↗</span></a>
            <sub>Solo tú decides cuándo enviar el mensaje.</sub>
          </div>
        </div>
      </div>}
    </div>
    <div className={s.team}>
      <div className={s.people}>
        {founders.map(({name,photo},i)=><button type="button" key={name} aria-label={name} aria-expanded={person===i}
          aria-controls="contact-bio" onClick={()=>setPerson(person===i?-1:i)}>
          <Image alt="" width={132} height={132} sizes="68px" src={photo}/>
        </button>)}
      </div>
      <div className={s.caption}>
        <h3>Samuel y Santiago</h3>
        <p id="contact-bio" aria-live="polite">{person<0?'Somos los cofundadores de NextFlow. ¿Prefieres hablar por teléfono?':founders[person].bio}</p>
      </div>
      <button type="button" className={s.call} aria-controls="call-request" aria-expanded={call} onClick={()=>{setCall(!call);if(!call)reveal('call-request')}}>{call?'Cerrar ×':'Pedir una llamada ↗'}</button>
      <div hidden={!call} id="call-request" className={s.request}>
        <label>¿Qué horario te queda mejor?
          <select aria-label="Horario de la llamada" value={slot} onChange={e=>setSlot(+e.target.value)}>{slots.map((v,i)=><option key={v} value={i}>{v}</option>)}</select>
        </label>
        <div><a className={s.primary} {...chat(request,'contact_call')}><WhatsApp/> Coordinar por WhatsApp ↗</a>
          <sub>La fecha y la hora se confirman por chat.</sub></div>
      </div>
    </div>
    <div className={s.foot}>
      <small>NextFlow &nbsp; · &nbsp; Colombia</small>
      <a href={'mailto:'+email}>Correo ↗</a>
      <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
      <button type="button" aria-expanded={form} aria-controls="email-form" onClick={()=>{setLoaded(true);setForm(!form);if(!form)reveal('email-form')}}>{form?'Cerrar formulario ×':'Formulario de contacto'}</button>
      <a {...chat(initial,'contact_number')}>+{phone.replace(/^(57)(\d{3})(\d{3})(\d{4})$/,'$1 $2 $3 $4')}</a>
    </div>
    <div className={s.form} hidden={!form} id="email-form">{loaded&&<EmailForm/>}</div>
  </section>
}
