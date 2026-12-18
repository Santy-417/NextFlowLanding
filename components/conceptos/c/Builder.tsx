'use client'

import Link from 'next/link'
import { useState } from 'react'
import { build, buildOptions } from '@/data/construir'
import { trackEvent } from '@/lib/analytics'
import k from '../kit/kit.module.css'
import s from './c.module.css'

const phone = (process.env.NEXT_PUBLIC_WHATSAPP || '573159138270').replace(/\D/g, '')
const chat = (message: string) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

/** Cierre del recorrido. `data-tile` marca las piezas que forman los bloques de la escena. */
export function Builder() {
  const [active, setActive] = useState(0)

  return (
    <>
      <h2 className={s.about}>{build.brand} <span>{build.promise}</span></h2>
      <div data-el="panel" className={s.panel}>
        <div className={s.choice}>
          <h3 id="build-question">{build.question}</h3>
          <div className={s.options} role="group" aria-labelledby="build-question">
            {buildOptions.map((o, i) => (
              <button key={o.id} type="button" data-tile data-option={o.id} aria-pressed={i === active} aria-controls={`build-${o.id}`} onClick={() => setActive(i)}>
                {o.label}
              </button>
            ))}
          </div>
        </div>
        {/* Todas las respuestas ocupan la misma celda: cambiar de opción nunca mueve la página. */}
        <div className={s.answers} aria-live="polite">
          {buildOptions.map((o, i) => (
            <div key={o.id} id={`build-${o.id}`} className={s.answer} data-on={i === active} inert={i !== active}>
              <h4>{o.title}</h4>
              <p>{o.text}</p>
              {build.showExamples && o.example && (
                <p className={s.example}><span>{build.exampleLabel}</span><strong>{o.example.name}.</strong> {o.example.text}</p>
              )}
              <div className={s.go}>
                {o.action && (
                  <Link prefetch={false} className={k.primary} href={o.action.href} onClick={() => trackEvent('cta_click', { source: 'hero', option: o.id })}>
                    {o.action.label}
                  </Link>
                )}
                <a
                  className={o.action ? k.secondary : k.primary}
                  href={chat(o.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('whatsapp_click', { source: 'hero', option: o.id })}
                >
                  {build.whatsapp}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
