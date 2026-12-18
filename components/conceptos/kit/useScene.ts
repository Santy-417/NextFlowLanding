'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { clamp } from './math'

export interface Frame {
  /** Progreso amortiguado del recorrido, 0–1. */
  p: number
  time: number
  dt: number
  w: number
  h: number
  mobile: boolean
}

export interface Scene {
  draw: (f: Frame) => void
  resize?: (w: number, h: number, mobile: boolean) => void
  /** Baja un nivel de calidad cuando los cuadros tardan demasiado. */
  lower?: () => void
  dispose?: () => void
  /** true: sigue animando en reposo. false: duerme cuando el scroll se detiene. */
  alive: boolean
}

interface Setup {
  track: HTMLElement
  stage: HTMLElement
  fail: () => void
}

const reducedQuery = '(prefers-reduced-motion: reduce)'

/**
 * Un solo bucle por escena. El progreso vive fuera de React: ningún cuadro
 * provoca un render. Se detiene fuera de la pantalla y con la pestaña oculta.
 */
export function useScene(build: (setup: Setup) => Scene) {
  const track = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const builder = useRef(build)
  const [reduced, setReduced] = useState(false)
  const [failed, setFailed] = useState(false)
  const fail = useCallback(() => setFailed(true), [])
  const still = reduced || failed

  useEffect(() => {
    const media = matchMedia(reducedQuery)
    const sync = () => setReduced(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const t = track.current
    const s = stage.current
    if (!t || !s || still || matchMedia(reducedQuery).matches) return undefined

    const scene = builder.current({ track: t, stage: s, fail })
    let raf = 0
    let visible = true
    let last = 0
    let p = -1
    let w = 0
    let h = 0
    let mobile = false
    let length = 1
    let slow = 0
    let seen = 0
    let odd = false

    const target = () => clamp(-t.getBoundingClientRect().top / length)

    function tick(now: number) {
      raf = 0
      if (!visible || document.hidden) {
        last = 0
        return
      }
      const raw = last ? now - last : 16
      const goal = target()
      if (p < 0) p = goal
      const moving = Math.abs(goal - p) > 0.00004

      // En reposo, los celulares dibujan la mitad de los cuadros.
      odd = !odd
      if (!moving && mobile && scene.alive && odd && last) {
        raf = requestAnimationFrame(tick)
        return
      }
      last = now
      const dt = Math.min(raw, 64) / 1000
      p = moving ? p + (goal - p) * (1 - Math.exp(-dt * 10)) : goal
      scene.draw({ p, time: now / 1000, dt, w, h, mobile })

      if (moving && raw < 250) {
        seen++
        if (raw > 25) slow++
        if (seen >= 50) {
          if (slow > 20) scene.lower?.()
          seen = 0
          slow = 0
        }
      }
      if (moving || scene.alive) raf = requestAnimationFrame(tick)
      else last = 0
    }

    const wake = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(tick)
    }
    const measure = () => {
      w = s.clientWidth
      h = s.clientHeight
      mobile = w <= 820
      length = Math.max(1, t.offsetHeight - h)
      scene.resize?.(w, h, mobile)
      if (p >= 0) scene.draw({ p, time: performance.now() / 1000, dt: 0, w, h, mobile })
      wake()
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false
      wake()
    })
    const ro = new ResizeObserver(measure)
    io.observe(t)
    ro.observe(s)
    addEventListener('scroll', wake, { passive: true })
    document.addEventListener('visibilitychange', wake)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      removeEventListener('scroll', wake)
      document.removeEventListener('visibilitychange', wake)
      scene.dispose?.()
    }
  }, [still, fail])

  return { track, stage, still }
}
