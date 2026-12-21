import Image from 'next/image'
import { plans, cost } from './guide'
import s from './plans.module.css'

export function PlanCover({index}:{index:number}){
  const plan=plans[index]
  return <div className={s.deck} data-surface="" data-tier={index}>
    <div className={s.face}>
      <div className={s.brand}>
        <Image src="/nextflow-brand.png" width={128} height={32} alt="NextFlow"/>
        <small>0{index+1} / 04</small>
      </div>
      <div><small>Plan de cotización</small><h3>{plan.name}</h3></div>
      <svg viewBox="0 0 400 160" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="nf-plan-silk" x1="0" y1="0" x2="1" y2=".4">
          <stop stopColor="#426bff"/><stop offset=".42" stopColor="currentColor"/>
          <stop offset=".57" stopColor="#fff"/><stop offset="1" stopColor="currentColor"/>
        </linearGradient></defs>
        {Array.from({length:44},(_,i)=>{
          const y=i*1.65
          return <path key={i} fill="none" stroke="url(#nf-plan-silk)" opacity={.36+i/100} strokeWidth=".95"
            d={`M-5 ${35+y} C100 ${-75+index*23+y*2.8} 135 ${210-y*1.4} 205 ${90+Math.sin(i*.08)*18} S315 ${-52+y*2.3-index*10} 410 ${50+y}`}/>
        })}
      </svg>
      <div className={s.fee}><strong>{cost(index)}</strong><span>{plan.price?'COP · Pago único':'Una cotización por empresa'}</span></div>
      <div className={s.delivery}>Entrega · {plan.deliveryTime}</div>
    </div>
  </div>
}
