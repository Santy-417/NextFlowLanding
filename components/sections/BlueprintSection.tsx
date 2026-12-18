'use client'

import { useEffect, useRef } from 'react'

export function BlueprintSection({ nextId = 'about-section' }: { nextId?: string }) {
  const mount = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const target = mount.current
    if (!target) return
    let active = true
    let release: (() => void) | undefined
    let observer: IntersectionObserver | undefined
    let started = false
    const start = () => {
      observer?.disconnect()
      if (started || !active) return
      started = true
      import('./blueprint-runtime').then(({ mountBlueprint }) => {
        if (active) release = mountBlueprint(target, nextId)
      }).catch(() => {
        if (active) target.shadowRoot?.replaceChildren(document.createElement('slot'))
      })
    }
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) start()
      }, {rootMargin: '600px 0px'})
      observer.observe(target)
    } else start()
    // Se monta en cuanto el navegador queda libre: si creciera durante un scroll del menú,
    // los enlaces a las secciones de abajo se detendrían antes de llegar.
    if ('requestIdleCallback' in window) window.requestIdleCallback(start)
    else setTimeout(start, 200)
    return () => {
      active = false
      observer?.disconnect()
      release?.()
    }
  }, [nextId])
  return (
    <section id="blueprint" aria-label="NextFlow Blueprint" style={{background:'#050507', color:'white',scrollMarginTop:72}}>
      <div ref={mount} style={{display:'block'}}>
        <div style={{minHeight:'max(90svh, 856px)',display:'grid',placeContent:'center',padding:'7vw'}}>
          <h2>¿Qué podrías automatizar en tu negocio?</h2>
          <p>Explora tu proceso con una guía gratuita para tu IA favorita.</p>
          <a href="/blueprint/Blueprint.pdf" download style={{color:'#c9b8ff'}}>Descargar guía en PDF ↓</a>
        </div>
      </div>
    </section>
  )
}
