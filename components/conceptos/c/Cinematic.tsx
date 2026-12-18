'use client'

import { useRef } from 'react'
import { concepts } from '@/data/conceptos'
import { BrandMark, Captions, Intro } from '../kit/Parts'
import { box, captions, clean, O, pick, show, type Box } from '../kit/dom'
import { inOut, mix, out, range, span } from '../kit/math'
import { useScene } from '../kit/useScene'
import k from '../kit/kit.module.css'
import { Builder } from './Builder'
import type { Tile } from './scene'
import s from './c.module.css'

const copy = concepts.c

/** Convierte la interfaz real en un mosaico: el mundo interior termina siendo esta pantalla. */
function mosaic(panel: HTMLElement, place: Box, root: HTMLElement, unit: number, mobile: boolean): Tile[] {
  const tiles: Tile[] = []
  const add = (x: number, y: number, w: number, h: number, tone: number, gap = 3) =>
    tiles.push({
      x: (x + w / 2 - place.w / 2) * unit,
      y: (place.h / 2 - y - h / 2) * unit,
      w: (w - gap) * unit,
      h: (h - gap) * unit,
      tone,
    })
  const cols = mobile ? 8 : 18
  const rows = mobile ? 14 : 10
  for (let i = 0; i < cols; i++)
    for (let j = 0; j < rows; j++) add((i * place.w) / cols, (j * place.h) / rows, place.w / cols, place.h / rows, 0)
  panel.querySelectorAll<HTMLElement>('[data-tile]').forEach((el) => {
    const r = box(el, root)
    const x = r.x - place.x
    const y = r.y - place.y
    const parts = Math.max(2, Math.round(r.w / (mobile ? 40 : 64)))
    for (let i = 0; i < parts; i++) add(x + (i * r.w) / parts, y, r.w / parts, r.h, 1, 1)
    add(x + 18, y + r.h / 2 - 4, Math.min(r.w * 0.5, 130), 8, 2, 0)
  })
  return tiles
}

/** `landing`: el encabezado global muestra el logotipo, así que la escena no lo repite. */
export function Cinematic({ landing = false }: { landing?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)

  const { track, stage, still } = useScene(({ stage: root, fail }) => {
    const mark = pick(root, 'mark')!
    const small = pick(root, 'small')
    const shade = pick(root, 'shade')
    const intro = pick(root, 'intro')
    const demo = pick(root, 'demo')!
    const panel = pick(root, 'panel')!
    const texts = captions(root)
    let from: Box = { x: 0, y: 0, w: 1, h: 1 }
    let place: Box = from
    let mod: typeof import('./scene') | null = null
    let scene: ReturnType<typeof import('./scene').createCinema> = null
    let dead = false
    let size = { w: 1, h: 1, mobile: false }

    const fit = () => {
      if (!scene || !mod) return
      scene.resize(size.w, size.h, size.mobile, mosaic(panel, place, root, mod.PANEL / place.w, size.mobile))
    }

    import('./scene').then((m) => {
      if (dead || !canvas.current) return
      mod = m
      scene = m.createCinema(canvas.current)
      if (!scene) fail()
      else fit()
    }, fail)

    return {
      alive: true,
      resize(w, h, mobile) {
        size = { w, h, mobile }
        from = box(mark, root)
        place = box(panel, root)
        fit()
      },
      lower: () => scene?.lower(),
      draw({ p, time, w, h }) {
        const leave = span(p, 0.02, 0.1)
        show(intro, 1 - leave, `translate3d(0,${(28 * leave).toFixed(1)}px,0)`)
        texts.draw(p)

        const ox = from.x + from.w * O.x
        const oy = from.y + from.h * O.center
        const radius = from.w * O.radius
        const lens = mod?.LENS ?? 2.1445
        const start = (lens * h) / 2 / radius

        // La cámara cruza la O, recorre el interior, frena contra la pared y retrocede.
        const dive = range(p, 0.05, 0.28)
        let z = start * (1 - Math.pow(dive, 1.35))
        const wall = mod?.WALL ?? -58
        const near = wall + 5
        const final = wall + ((mod?.PANEL ?? 10) * lens * h) / 2 / place.w
        z = mix(z, near, inOut(range(p, 0.26, 0.62)))
        z = mix(z, final, inOut(range(p, 0.62, 0.8)))

        // El logotipo solo crece de forma uniforme y alrededor de la O.
        const zoom = Math.min(start / Math.max(z, 0.001), 6)
        const center = span(p, 0.06, 0.22)
        const sx = mix(ox, w / 2, center)
        const sy = mix(oy, h / 2, center)
        const fade = 1 - range(zoom, 1.5, 2.6)
        show(mark, z > 0 ? fade : 0, `translate3d(${(sx - ox * zoom + from.x * (zoom - 1)).toFixed(2)}px,${(sy - oy * zoom + from.y * (zoom - 1)).toFixed(2)}px,0) scale(${zoom.toFixed(4)})`)
        show(small, span(p, 0.4, 0.46))
        show(shade, span(p, 0.28, 0.36) * (1 - span(p, 0.76, 0.82)))

        const arrive = span(p, 0.6, 0.8)
        const px = mix(sx, place.x + place.w / 2, arrive)
        const py = mix(sy, place.y + place.h / 2, arrive)
        const ready = span(p, 0.82, 0.89)
        show(demo, ready)
        demo.inert = p < 0.85

        const lean = 1 - inOut(range(p, 0.64, 0.82))
        scene?.draw({
          time,
          z,
          shift: [(px / w) * 2 - 1, 1 - (py / h) * 2],
          ring: z > -2.4 ? range(zoom, 1.25, 2) : 0,
          interior: out(range(p, 0.15, 0.3)) * (1 - ready * 0.9),
          form: range(p, 0.34, 0.6),
          tilt: [-0.42 * lean, 0.62 * lean],
        })
      },
      dispose() {
        dead = true
        scene?.dispose()
        demo.inert = false
        clean(mark, small, shade, intro, demo)
        texts.clean()
      },
    }
  })

  return (
    <section ref={track} className={`${k.track} ${s.track}`} data-still={still}>
      <div ref={stage} className={k.stage}>
        <canvas ref={canvas} aria-hidden="true" />
        <div className={k.safe}>
          <BrandMark className={s.mark} orbit />
          <div data-el="shade" className={s.shade} aria-hidden="true" />
          {!landing && <div data-el="small" className={s.small} aria-hidden="true"><BrandMark /></div>}
          <Intro copy={copy} className={s.intro} />
          <Captions copy={copy} />
          <div data-el="demo" className={`${k.demo} ${s.demo}`}>
            <Builder />
          </div>
        </div>
      </div>
      <div id="demo" className={k.anchor} />
    </section>
  )
}
