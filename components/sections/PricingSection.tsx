'use client'

import { useEffect, useRef, useState } from 'react'
import { brandFonts } from '@/components/conceptos/kit/fonts'
import { formatCOP, getPlanCredit, pricingComparison, pricingRules } from '@/data/pricing'
import { trackEvent } from '@/lib/analytics'
import { PlanCover } from './pricing/PlanCover'
import { createMorph } from './pricing/morph'
import { cost, plans, questions, recommend } from './pricing/guide'
import s from './pricing/plans.module.css'

const stages=['Descubre','Elige','Compara']
const whatsapp=process.env.NEXT_PUBLIC_WHATSAPP ?? '573159138270'

function contact(index:number){
  const plan=plans[index]
  const message=plan.price
    ? 'Hola, NextFlow. Me interesa la cotización '+plan.name+' ('+cost(index)+' COP). ¿Podrían resolver mis dudas y contarme cómo adquirirla?'
    : 'Hola, NextFlow. Quiero solicitar la cotización gratuita para mi negocio. ¿Cómo empezamos?'
  return {
    href:'https://wa.me/'+whatsapp+'?text='+encodeURIComponent(message),
    target:'_blank', rel:'noopener noreferrer',
    onClick:()=>trackEvent('cta_click',{source:'pricing_section',plan:plan.id}),
  }
}

export default function PricingSection(){
  const [step,setStep]=useState(0)
  const [answers,setAnswers]=useState<number[]>([])
  const [pair,setPair]=useState([2,1])
  const [preview,setPreview]=useState<number | null>(null)
  const [paused,setPaused]=useState(false)
  const [value,setValue]=useState(formatCOP(3000000))
  const [days,setDays]=useState(15)
  const canvas=useRef<HTMLCanvasElement>(null)
  const section=useRef<HTMLElement>(null)
  const scene=useRef<ReturnType<typeof createMorph>>(null)
  const previousCenter=useRef<number | null>(null)
  const heading=useRef<HTMLHeadingElement>(null)
  const [selected,alternative]=pair
  const plan=plans[selected]
  const answer=answers.length
  const result=answer===3?recommend(answers):null
  const question=questions[answer]
  const amount=Number(value.replace(/\D/g,''))

  useEffect(()=>{
    scene.current=createMorph(canvas.current!)
    return ()=>scene.current?.destroy()
  },[])
  useEffect(()=>{
    scene.current?.show(step,answer,paused)
    const node=canvas.current
    if(node&&previousCenter.current!==null&&!paused&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      const rect=node.getBoundingClientRect()
      const delta=previousCenter.current-(rect.top+rect.height/2)
      if(Math.abs(delta)>10)node.animate([{transform:'translateY('+delta+'px)'},{transform:'none'}],{duration:780,easing:'cubic-bezier(.23,.72,.23,1)'})
    }
    previousCenter.current=null
  },[step,answer,paused])

  function move(next:number){
    const rect=canvas.current?.getBoundingClientRect()
    if(rect&&next!==step) previousCenter.current=rect.top+rect.height/2
    setPreview(null)
    setStep(next)
    requestAnimationFrame(()=>{
      const top=section.current?.getBoundingClientRect().top??0
      if(top<20||top>125)section.current?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})
      heading.current?.focus({preventScroll:true})
    })
  }
  function answerWith(i:number){
    const updated=[...answers,i]
    setAnswers(updated)
    if(updated.length===3){
      const {pick,other}=recommend(updated)
      setPair([pick,other])
    }
    move(0)
  }
  function choose(i:number){
    setPair([i,i===alternative?selected:alternative])
  }
  function reset(){
    setAnswers([]);setPair([2,1]);setDays(15);setValue(formatCOP(3000000));move(0)
  }

  return <section id="pricing" ref={section} aria-labelledby="plan-title" className={brandFonts+' '+s.section} data-stage={step}>
    <div className={s.inner}>
      <div className={s.head}>
        <small>06 &nbsp; / &nbsp; Planes de cotización</small>
        <nav aria-label="Pasos de cotización">{stages.map((stage,i)=>
          <button type="button" onClick={()=>move(i)} key={stage} aria-current={step===i?'step':undefined}>0{i+1} <span>{stage}</span></button>
        )}</nav>
        <button type="button" className={s.reset} onClick={reset}>↺ Reiniciar</button>
      </div>
      <div className={s.layout}>
        <div className={s.controls}>
          <h2 id="plan-title" ref={heading} tabIndex={-1} aria-live="polite">
            {step===0?(result?<>Empieza con<br/><em>{plans[result.pick].name}.</em></>:<>{question[0]}<br/><em>{question[1]}</em></>):step===1?<>Elige tu <em>plan.</em></>:<>¿Cuánto <em>pagarías?</em></>}
          </h2>
          {step===0&&!result&&<>
            <p>{['Responde tres preguntas para elegir cómo cotizar tu proyecto.','Piensa en las personas y herramientas que participan.','Este pago cubre la preparación de la propuesta. El desarrollo tiene otro precio.'][answer]}</p>
            <div className={s.answers} key={answer}>{question[2].map((text,i)=>
              <button type="button" key={text} onClick={()=>answerWith(i)}><small>0{i+1}</small>{text}<b>↗</b></button>)}</div>
          </>}
          {step===0&&result&&<>
            <div className={s.price}>{cost(result.pick)} <span>{result.pick>0?'COP · Pago único · ':''}{plans[result.pick].deliveryTime}</span></div>
            <p>{result.explanation}</p>
            {result.hint&&<p className={s.hint}>{result.hint}</p>}
          </>}
          {step===1&&<>
            <p>Elige un plan para hablar con nosotros por WhatsApp y solicitar tu cotización.</p>
            <div className={s.shelf} onPointerLeave={()=>setPreview(null)}>{plans.map((p,i)=>
              <a key={p.id} {...contact(i)} aria-label={p.name+' por WhatsApp'} data-active={(preview??selected)===i} onPointerMove={e=>{if(e.pointerType==='mouse')setPreview(i)}} onFocus={()=>setPreview(i)} onBlur={()=>setPreview(null)}>
                <span><strong>{p.name}</strong><sub>{p.tagline}</sub></span>
                <b>{cost(i)} ↗</b>
              </a>)}</div>
            <p className={s.hint}>{plans[preview??selected].deliveryTime} · {plans[preview??selected].priceNote} {result?' · Sugerido según tus respuestas: '+plans[result.pick].name:''}</p>
          </>}
          {step===2&&<>
            <p>Simula el mismo proyecto con dos cotizaciones. Selecciona un plan en cada tarjeta para comparar los costos.</p>
            <label>Valor de ejemplo del proyecto en COP
              <input type="text" inputMode="numeric" value={value}
                onFocus={e=>e.currentTarget.select()} onBlur={()=>setValue(formatCOP(amount))}
                onChange={e=>setValue(e.target.value.replace(/\D/g,'').slice(0,11))}/>
            </label>
            <label>Firma después de la entrega <output>{days} {days===1?'día':'días'}</output>
              <input type="range" min="1" max="60" value={days} onChange={e=>setDays(+e.target.value)}/>
            </label>
            <div className={s.ticks}><span>1 día</span><span>30 días</span><span>60 días</span></div>
            <p className={s.hint} aria-live="polite">{!amount?'Ingresa un valor mayor que cero.':days<=30?'El pago de la cotización se descuenta hasta cubrir el valor del proyecto.':'Después de 30 días pagas la cotización y el proyecto por separado.'}</p>
            {Math.min(...pair)===1&&<p className={s.hint}>Si ya pagaste Esencial, subir a {plans[Math.max(...pair)].name} cuesta {formatCOP(plans[Math.max(...pair)].price-plans[1].price)} adicionales.</p>}
          </>}
        </div>
        <div className={s.stage}>
          <canvas aria-hidden="true" ref={canvas}/>
          {step===0&&<>
            <div className={s.center} aria-hidden="true">
              <small>{result?'Punto de partida':'Pregunta'}</small>
              <strong>{result?plans[result.pick].name:'0'+(answer+1)}</strong>
            </div>
            <button type="button" className={s.pause} aria-label={paused?'Reanudar movimiento':'Pausar movimiento'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button>
          </>}
          {step===1&&<div className={s.material}><PlanCover index={preview??selected} key={preview??selected}/></div>}
          {step===2&&<div className={s.cards}>{pair.map((i,n)=>{
            const p=plans[i]
            const credit=days<=30?getPlanCredit(p,amount):0
            const remaining=amount-credit
            return <article data-surface="" key={n}>
              <small>{i===result?.pick?'Sugerido':n===0?'Tu elección':'Alternativa'}</small>
              <select aria-label={'Plan '+(n+1)} value={i} onChange={e=>n===0?choose(+e.target.value):setPair([selected,+e.target.value])}>
                {plans.map((option,j)=><option key={option.id} value={j} disabled={pair[1-n]===j}>{option.name}</option>)}
              </select>
              <strong>{cost(i)}</strong><p>{p.tagline} · {p.deliveryTime}</p>
              <dl>{[['Crédito aplicado',credit],['Saldo del proyecto',remaining],['Total con cotización',remaining+p.price]].map(([label,cop])=>
                <div key={label}><dt>{label}</dt><dd>{amount?formatCOP(Number(cop)):'—'}</dd></div>)}</dl>
              <a className={s.primary} {...contact(i)} aria-label={p.name+' por WhatsApp'}>WhatsApp ↗</a>
            </article>
          })}</div>}
        </div>
        <div className={s.actions}>
          {step===0&&!result&&<div className={s.dots}><small>0{answer+1} / 03</small>{questions.map((_,i)=><i key={i} data-lit={answer>=i}/>)}</div>}
          {step===0&&!result&&answer>0&&<button type="button" className={s.link} onClick={()=>{setAnswers(answers.slice(0,-1));move(0)}}>← Atrás</button>}
          {step===0&&!result&&<button className={s.link} type="button" onClick={()=>move(1)}>Ver los planes →</button>}
          {step===0&&result&&<>
            <a className={s.primary} {...contact(result.pick)}>{plans[result.pick].name} por WhatsApp ↗</a>
            <button type="button" className={s.link} onClick={()=>{choose(result.pick);move(1)}}>Ver planes →</button>
            <button type="button" className={s.link} onClick={()=>{setAnswers(answers.slice(0,-1));move(0)}}>Cambiar respuestas</button>
          </>}
          {step===1&&<>
            <a className={s.primary} {...contact(selected)}>{plan.name} por WhatsApp ↗</a>
            <button type="button" className={s.link} onClick={()=>move(2)}>Comparar costos →</button>
            <button type="button" className={s.link} onClick={()=>move(0)}>← Diagnóstico</button>
          </>}
          {step===2&&<>
            <button type="button" className={s.link} onClick={()=>move(1)}>← Volver a los planes</button>
          </>}
        </div>
      </div>
      <div className={s.bottom}>
        <p>Precios de cotización en COP. El desarrollo se cotiza aparte.</p>
        <details><summary>Comparar los cuatro planes</summary>
          <div className={s.table} tabIndex={0}><table><thead><tr><th>Incluye</th>{plans.map(p=><th key={p.id}>{p.name}</th>)}</tr></thead>
            <tbody>{pricingComparison.filter(row=>['Precio','Tiempo de entrega','Crédito al proyecto','Precio que recibes'].includes(row.label)).map(row=><tr key={row.label}><th>{row.label}</th>{row.values.map((v,i)=><td key={i}>{v}</td>)}</tr>)}</tbody>
          </table></div>
        </details>
        <details><summary>Condiciones comerciales</summary>
          <div className={s.rules}>{pricingRules.map(rule=><div key={rule.title}><h4>{rule.title}</h4><p>{rule.description}</p></div>)}</div>
        </details>
      </div>
    </div>
  </section>
}
