import { mix, range, smooth } from './math'

/** Punto de energía y centro de la O dentro del logotipo original de 815 × 204. */
export const O = { x: 601 / 815, top: 78 / 204, center: 127 / 204, radius: 53 / 815 }

export const pick = <T extends HTMLElement = HTMLElement>(root: HTMLElement, name: string) =>
  root.querySelector<T>(`[data-el="${name}"]`)

export function show(el: HTMLElement | null, opacity: number, transform?: string) {
  if (!el) return
  el.style.opacity = opacity.toFixed(3)
  // visibility saca del orden de tabulación lo que todavía no existe.
  el.style.visibility = opacity < 0.01 ? 'hidden' : 'visible'
  if (transform !== undefined) el.style.transform = transform
}

export function clean(...els: (HTMLElement | null)[]) {
  for (const el of els) {
    if (!el) continue
    el.style.opacity = ''
    el.style.visibility = ''
    el.style.transform = ''
  }
}

export interface Box {
  x: number
  y: number
  w: number
  h: number
}

/** Posición de maquetación, sin transformaciones, relativa a `root`. */
export function box(el: HTMLElement, root: HTMLElement): Box {
  let x = 0
  let y = 0
  let node: HTMLElement | null = el
  while (node && node !== root) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

/** Lleva el logotipo a la barra superior. Solo traslada y escala de forma uniforme. */
export function dock(mark: HTMLElement | null, from: Box, k: number, pad: number) {
  const s = mix(1, 148 / from.w, k)
  const x = mix(0, pad - 4 - from.x, k)
  const y = mix(0, 9 - from.y, k)
  if (mark) mark.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`
  return { x: from.x + x, y: from.y + y, w: from.w * s, h: from.h * s }
}

export function captions(root: HTMLElement) {
  const list = Array.from(root.querySelectorAll<HTMLElement>('[data-from]')).map((el) => ({
    el,
    from: Number(el.dataset.from),
    to: Number(el.dataset.to),
  }))
  return {
    draw(p: number) {
      for (const { el, from, to } of list) {
        const a = smooth(range(p, from, from + 0.035))
        const b = smooth(range(p, to - 0.03, to))
        show(el, a * (1 - b), `translate3d(0,${((1 - a) * 18 - b * 18).toFixed(1)}px,0)`)
      }
    },
    clean: () => clean(...list.map((c) => c.el)),
  }
}
