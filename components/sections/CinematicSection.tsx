'use client'

import { useEffect, useRef } from 'react'
import { Cinematic } from '@/components/conceptos/c/Cinematic'
import { brandFonts } from '@/components/conceptos/kit/fonts'
import kit from '@/components/conceptos/kit/kit.module.css'
import s from './hero/Cinematic.module.css'

/**
 * Primer módulo de la landing. El encabezado global acompaña la escena según `data-nav`:
 * open (transparente, sin logotipo) · mark (aparece el logotipo) · solid (aspecto normal).
 */
export function CinematicSection() {
  const hero = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = hero.current
    if (!root) return undefined
    const zones = Array.from(root.querySelectorAll<HTMLElement>('[data-zone]'))
    const inside = new Set<string>()
    // Franja de 1 % en el borde superior: indica qué zona pasa bajo el encabezado.
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        const zone = (e.target as HTMLElement).dataset.zone!
        if (e.isIntersecting) inside.add(zone)
        else inside.delete(zone)
      }
      root.dataset.nav = inside.has('open') ? 'open' : inside.has('mark') ? 'mark' : 'solid'
    }, { rootMargin: '0px 0px -99% 0px' })
    zones.forEach((z) => io.observe(z))
    return () => io.disconnect()
  }, [])

  return (
    <div ref={hero} id="hero-section" data-nav="open" className={`${kit.root} ${brandFonts} ${s.hero}`}>
      <Cinematic landing />
      <i data-zone="open" className={`${s.zone} ${s.open}`} aria-hidden="true" />
      <i data-zone="mark" className={`${s.zone} ${s.mark}`} aria-hidden="true" />
    </div>
  )
}
