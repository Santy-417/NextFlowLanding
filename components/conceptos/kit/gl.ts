import { Renderer } from 'ogl'

/** Devuelve null si el equipo no puede crear WebGL2; la escena pasa a su versión estática. */
export function createRenderer(canvas: HTMLCanvasElement, depth: boolean) {
  const options = {
    alpha: true,
    antialias: false,
    depth,
    premultipliedAlpha: true,
    powerPreference: 'default' as const,
  }
  if (!canvas.getContext('webgl2', options)) return null
  return new Renderer({ canvas, ...options, dpr: 1 })
}

export const dprFor = (mobile: boolean, level: number) =>
  Math.min(window.devicePixelRatio || 1, (mobile ? 1.5 : 1.75) - level * 0.4)

/** Degradado Flow del manual, siempre de izquierda a derecha. */
export const flowGLSL = /* glsl */ `
vec3 flow(float t) {
  vec3 a = vec3(.243,.118,.745), b = vec3(.412,.212,.871), c = vec3(.765,.282,.988), d = vec3(.118,.420,.910);
  t = clamp(t, 0., 1.);
  return t < .38 ? mix(a,b,t/.38) : t < .62 ? mix(b,c,(t-.38)/.24) : mix(c,d,(t-.62)/.38);
}`
