import { useState } from 'react'
import s from './plans.module.css'

function Toggle({items,index,choose}:{items:string[],index:number,choose:(i:number)=>void}){
  return <div className={s.toggle}>{items.map((item,i)=>
    <button key={item} type="button" aria-pressed={i===index} onClick={()=>choose(i)}>{item}</button>
  )}</div>
}

export function Sample({id}:{id:string}){
  const [choice,setChoice]=useState(0)
  return <div className={s.deck} data-surface="">
    <div className={s.face} key={id} data-id={id}>
      {id==='gratis'&&<>
        <div className={s.bubble}>¿Qué se repite en tu tienda?</div>
        <div className={s.sent}>Copio los pedidos de WhatsApp en una hoja.</div>
        <div className={s.bubble}>¿Qué quieres automatizar?</div>
        <Toggle items={['Registro','Seguimiento']} index={choice} choose={setChoice}/>
        <div className={s.result} aria-live="polite"><small>Orientación de ejemplo</small>
          <h4>{choice?'Avisos de estado':'Registro automático'}</h4>
          {choice?'Avisar al cliente al despachar.':'Enviar cada pedido a la hoja.'}
          <p>El bot estima el rango tras unos 10 a 15 mensajes.</p>
        </div>
      </>}
      {id==='esencial'&&<>
        <small>01 &nbsp; / &nbsp; Alcance</small><h3>Pedidos de Lúma</h3>
        <p>El objetivo es registrar cada compra una sola vez.</p>
        {['Entrada · WhatsApp','Registro · Google Sheets','Confirmación · Mensaje'].map((m,i)=>
          <details key={m} open={i===0}><summary>{m}</summary><p>{['Recoger producto, cantidad y teléfono.','Crear una fila con fecha, cliente y total.','Enviar al equipo el número de pedido.'][i]}</p></details>)}
        <p>El documento final incluye tiempos y precio.</p>
      </>}
      {id==='estrategica'&&<>
        <small>Plan de ejecución</small><h3>Dos rutas para Lúma</h3>
        <Toggle items={['A · Automatizar','B · Desarrollar']} index={choice} choose={setChoice}/>
        <div className={s.map} key={choice}>{(choice?['WhatsApp','API','Panel']:['WhatsApp','n8n','Hoja']).map((a,i)=>
          <div key={a}><b>0{i+1}</b>{a}</div>)}</div>
        <div aria-live="polite"><h4>{choice?'Panel a medida':'Conectar lo que ya usas'}</h4>
          <p>{choice?'Puedes asignar pedidos por rol. Requiere construir y mantener una aplicación.':'Conservas tu hoja de cálculo. El control de accesos se limita a lo que permita la hoja.'}</p>
        </div>
        <div className={s.note}>La propuesta incluye el costo de cada ruta.</div>
      </>}
      {id==='demo'&&<>
        <small>Lúma &nbsp; / &nbsp; Pedidos</small><h3>Pedido #018</h3><p>Valeria Ríos · 4 brumas</p>
        <div className={s.result} aria-live="polite">{['Recibido','En preparación','Despachado'].map((t,i)=>
          <div className={s.tracking} key={t}>{i<=choice?'✓':'○'} &nbsp; {t}</div>)}</div>
        <button type="button" className={s.primary} onClick={()=>setChoice((choice+1)%3)}>{['Preparar pedido →','Confirmar despacho →','↺ Volver a probar'][choice]}</button>
      </>}
    </div>
  </div>
}
