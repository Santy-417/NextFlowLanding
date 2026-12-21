'use client'

import { useRef, useState } from 'react'
import { brandFonts } from '@/components/conceptos/kit/fonts'
import { campaigns, channels, journey, questions, tasks, unitPrice } from '@/data/projectJourney'
import s from './projects/journey.module.css'

const money = (value: number) => '$' + value.toLocaleString('es-CO')
const csv = (value: string) => 'data:text/csv;charset=utf-8,' + encodeURIComponent('\uFEFF' + value)

function Choices({items, value, change}: {items: string[], value: number, change: (n: number) => void}) {
  return <div className={s.choices}>{items.map((item,i) =>
    <button type="button" key={item} aria-pressed={value===i} onClick={()=>change(i)}>{item}</button>
  )}</div>
}

function Customer({count}: {count: number}) {
  const [split,setSplit] = useState(51)
  return <div className={s.compare}>
    <div className={s.before} style={{clipPath:'inset(0 '+(100-split)+'% 0 0)'}}>
      {channels.slice(0,count).map(source=>
        <div key={source}><small>{source}</small>Valeria Ríos<span>+57 ··· ·· 01</span></div>
      )}
    </div>
    <div className={s.after} style={{left:split+'%'}}>
      <div><small>HubSpot</small><b>VR</b>Valeria Ríos<span>+57 ··· ·· 01</span>
        <hr/>{channels.slice(0,count).map(c=><span key={c}>✓ {c}</span>)}
      </div>
    </div>
    <div className={s.line} style={{left:split+'%'}}><b>‹ ›</b></div>
    <input type="range" min="0" max="100" aria-label="Comparar registros con la ficha unificada" aria-valuetext={split+'% antes, '+(100-split)+'% después'} value={split} onChange={e=>setSplit(+e.target.value)}/>
    <div className={s.compareLabels}>
      <button type="button" onClick={()=>setSplit(100)}>← {count} registros</button>
      <button type="button" onClick={()=>setSplit(0)}>1 ficha →</button>
    </div>
  </div>
}

export default function ProjectsSection() {
  const [step,setStep] = useState(0)
  const [tone,setTone] = useState(0)
  const [qty,setQty] = useState(3)
  const [count,setCount] = useState(2)
  const [task,setTask] = useState(0)
  const [query,setQuery] = useState(0)
  const section = useRef<HTMLElement>(null)
  const current = journey[step]
  const [style, campaign, caption] = campaigns[tone]
  const [person, work, date] = tasks[task]
  const total = money(qty*unitPrice)
  const product = qty===1?'bruma':'brumas'
  const answers = [
    'Vendiste '+qty+' '+product+' en un pedido por '+total+' COP. Ese es el ingreso bruto, antes de gastos.',
    'De 50 visitas, una terminó en compra. La conversión fue del 2 %, independientemente de la cantidad de unidades.',
    'Probaría otro tono junto al '+style.toLowerCase()+' y compararía pedidos por visita. Con una sola compra aún es pronto para elegir un ganador.',
  ]
  const report = csv(['Simulación;Campaña;Cliente;Producto;Cantidad;Precio COP;Total COP;Canales;Responsable;Tarea;Plazo',
    ['Lúma',campaign,'Valeria Ríos','Bruma facial',qty,unitPrice,unitPrice*qty,channels.slice(0,count).join(' + '),person,work,date].join(';')].join('\r\n'))

  function go(i: number) {
    setStep(i)
    const box = section.current?.getBoundingClientRect()
    if(box && (box.top< -65 || box.top>120)){
      section.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
    }
  }
  function reset(){
    setTone(0); setQty(3); setTask(0); setCount(2); setQuery(0); go(0)
  }

  return <section ref={section} id="projects" aria-labelledby="journey-title" className={brandFonts+' '+s.section} data-step={step} data-tone={tone}>
    <div className={s.inner}>
      <div className={s.head}>
        <div><small>05 &nbsp; / &nbsp; Proyectos</small><h2 id="journey-title">Un día. <em>Una venta.</em></h2></div>
        <div className={s.meta}><span>Simulación con datos de ejemplo</span><button type="button" onClick={reset}>↺ Reiniciar</button></div>
      </div>
      <nav aria-label="Explorar proyectos" className={s.route}>
        {journey.map(({name,time},i)=><button type="button" aria-current={i===step?'step':undefined} key={name} onClick={()=>go(i)}><small>{time}</small>{name}</button>)}
        <div style={{transform:'translateX('+step*100+'%)'}}/>
      </nav>
      <div className={s.layout}>
        <div className={s.stage}>
          <div className={s.orbit} aria-hidden="true"/>
          <div className={s.flash} key={'light'+step} aria-hidden="true"/>
          <div className={s.frame} key={step} aria-live="polite">
            {step===0&&<div className={s.ad}><small>Lúma &nbsp; / &nbsp; Skin</small>
              <div key={tone}><strong>{campaign}</strong><p>{caption}</p></div></div>}
            {step===1&&<div className={s.chat}>
              <div className={s.chatTop}><b>✳</b> LIA · WhatsApp</div>
              <div className={s.quote}>{campaign}</div>
              <div className={s.incoming}>Hola, vi la publicación. ¿Cuánto {qty===1?'cuesta':'cuestan'} {qty} {product}?</div>
              <div key={qty} className={s.outgoing}>¡Hola, Valeria! Cada una cuesta $42.000. El total sería {total} COP. ¿Confirmamos?</div>
            </div>}
            {step===2&&<Customer count={count}/>}
            {step===3&&<div className={s.chat}>
              <div className={s.chatTop}><b>✓</b> TINA · Telegram</div>
              <div className={s.outgoing}>{tasks[task][3]}</div>
              <div key={task} className={s.task}><small>ClickUp &nbsp; / &nbsp; Por hacer</small>
                <strong>{work}</strong><p>Valeria Ríos · {qty} {product}</p>
                <hr/><span>{person} · {date}</span></div>
            </div>}
            {step===4&&<div className={s.receipt}><small>BELLA &nbsp; / &nbsp; TikTok Live</small>
              <strong>{total}</strong>Ventas de ejemplo · COP
              <hr/><p>Bruma facial <b>× {qty}</b></p><p>Precio unitario <b>$42.000</b></p><p>Canales <b>{count}</b></p>
              <p>Responsable <b>{person}</b></p><hr/>✓ Reporte listo
            </div>}
            {step===5&&<div className={s.chat}>
              <div className={s.chatTop}><b>⌁</b> Tobías · Lúma</div>
              <div className={s.chart}><small>Campaña · {style}</small><strong>{total}</strong>
                <p>50 visitas · 1 pedido · {qty} {product}</p>
                <div>{Array.from({length:50},(_,i)=><i key={i}/>)}</div>
              </div>
              <div key={query} className={s.incoming}>{answers[query]}</div>
            </div>}
          </div>
          <div aria-hidden="true" className={s.bottle}><div/><div><b>lúma</b><small>Bruma<br/>facial</small><span>50 ml</span></div></div>
        </div>
        <div className={s.body}>
          <div key={step} className={s.text} aria-live="polite">
            <small>{current.time} &nbsp; / &nbsp; {current.name}</small>
            <h3>{current.title}</h3><p>{current.copy}</p>
          </div>
          {step===0&&<Choices items={campaigns.map(c=>c[0])} value={tone} change={setTone}/>}
          {step===1&&<div className={s.counter}>
            <button type="button" disabled={qty===1} aria-label="Quitar unidad" onClick={()=>setQty(qty-1)}>−</button>
            {qty} {qty===1?'unidad':'unidades'}
            <button type="button" disabled={qty===12} aria-label="Añadir unidad" onClick={()=>setQty(qty+1)}>+</button>
          </div>}
          {step===2&&<label>Canales de contacto <select value={count} onChange={e=>setCount(+e.target.value)}>{[2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>}
          {step===3&&<Choices items={tasks.map(t=>t[3])} value={task} change={setTask}/>}
          {step===4&&<a className={s.download} href={report} download="BELLA-venta-ejemplo.csv">Descargar reporte CSV ↓</a>}
          {step===5&&<Choices items={questions} value={query} change={setQuery}/>}
          <div className={s.actions}>
            {step>0&&<button type="button" aria-label="Paso anterior" onClick={()=>go(step-1)}>←</button>}
            {step<5?<button type="button" className={s.primary} onClick={()=>go(step+1)}>{current.action} &nbsp; →</button>
              :<a className={s.primary} href="#contact">{current.action} ↗</a>}
          </div>
          <span className={s.stack}>{current.stack}</span>
        </div>
      </div>
    </div>
  </section>
}
