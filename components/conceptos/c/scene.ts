import { Box, Camera, Cylinder, Geometry, Mesh, Program, Transform } from 'ogl'
import { createRenderer, dprFor, flowGLSL } from '../kit/gl'
import { seeded } from '../kit/math'

/** Campo visual vertical. La O mide 1 unidad de radio y está en z = 0. */
const FOV = 50
export const LENS = 1 / Math.tan((FOV * Math.PI) / 360)
/** Profundidad de la pared donde el interior se convierte en pantalla. */
export const WALL = -58
/** Ancho del panel en unidades del mundo. */
export const PANEL = 10

export interface Tile {
  x: number
  y: number
  w: number
  h: number
  /** 0: superficie · 1: acento · 2: texto claro */
  tone: number
}

const shared = /* glsl */ `#version 300 es
precision highp float;
`

const blockVertex = /* glsl */ `${shared}
in vec3 position, normal;
in vec3 aFrom, aFromSize, aTo, aToSize;
in vec4 aSeed; // retardo, altura, variación, tono
uniform mat4 viewMatrix, projectionMatrix;
uniform float uTime, uForm;
uniform vec2 uTilt;
out vec3 vAt, vSize;
flat out vec3 vNormal;
flat out vec4 vSeed;
out float vForm, vZ, vDist;

void main() {
  float t = clamp(uForm * 1.7 - aSeed.x * .7, 0., 1.);
  float k = t * t * t * (t * (t * 6. - 15.) + 10.);
  vec3 size = mix(aFromSize, aToSize, k);
  vec3 local = position * size;
  // La pantalla gira como un objeto único mientras la cámara retrocede.
  float cx = cos(uTilt.x), sx = sin(uTilt.x), cy = cos(uTilt.y), sy = sin(uTilt.y);
  mat3 tilt = mat3(cy, 0., -sy, 0., 1., 0., sy, 0., cy) * mat3(1., 0., 0., 0., cx, sx, 0., -sx, cx);
  vec3 to = tilt * (aTo + local) + vec3(0., 0., ${WALL}.);
  vec3 from = aFrom + local;
  vec3 p = mix(from, to, k);
  float arc = sin(3.14159 * k);
  p.xy *= 1. + arc * .35;
  p.z += arc * (aSeed.y - .3) * 7.;
  vAt = (position + .5) * size;
  vSize = size;
  vNormal = abs(normal);
  vSeed = aSeed;
  vForm = k;
  vZ = p.z;
  vec4 mv = viewMatrix * vec4(p, 1.);
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}`

const blockFragment = /* glsl */ `${shared}
in vec3 vAt, vSize;
flat in vec3 vNormal;
flat in vec4 vSeed;
in float vForm, vZ, vDist;
uniform float uTime, uShow;
out vec4 color;
${flowGLSL}
void main() {
  // Distancia al borde de la cara, en unidades del mundo: aristas finas sin geometría extra.
  vec3 d = min(vAt, vSize - vAt) + vNormal * 99.;
  float edge = min(d.x, min(d.y, d.z));
  float px = fwidth(edge);
  float line = 1. - smoothstep(px * .6, px * 1.8 + .006, edge);

  float face = dot(vNormal, vec3(.75, 1., .5));
  vec3 base = vec3(.055, .055, .085) * (.5 + face);
  vec3 hue = flow(clamp(.12 + .8 * -vZ / 58., 0., 1.));

  // Filas de datos sobre algunas caras.
  vec2 uv = vNormal.y > .5 ? vAt.zx : vNormal.x > .5 ? vAt.zy : vAt.xy;
  float row = step(.62, fract(uv.y * 5.)) * step(fract(sin(floor(uv.y * 5.) * 12.9 + vSeed.z * 78.) * 437.5) * .9, .62);
  float dash = row * step(.3, fract(uv.x * 2.2 + vSeed.z * 9.));
  float data = dash * step(.55, vSeed.z) * .55 * (1. - smoothstep(.02, .09, px));

  // Pulso que recorre la arquitectura en el sentido del viaje.
  float band = fract((vZ + uTime * 9.) / 26.);
  float pulse = pow(band, 10.);

  vec3 inside = base + hue * (line * (.85 + 1.7 * pulse) + data * (.9 + pulse));

  vec3 tone = vSeed.w < .5 ? vec3(.075, .073, .105) : vSeed.w < 1.5 ? vec3(.412, .212, .871) : vec3(.78, .77, .84);
  vec3 outside = tone * (vNormal.z > .5 ? 1. : .5) + vec3(.22, .2, .32) * line;

  vec3 c = mix(inside, outside, smoothstep(.55, 1., vForm));
  c *= mix(exp(-vDist * .045), 1., vForm) * smoothstep(.15, 1.2, vDist);
  color = vec4(c, 1.) * uShow;
}`

const ringVertex = /* glsl */ `${shared}
in vec3 position;
uniform mat4 modelViewMatrix, projectionMatrix;
out vec3 vP;
void main() {
  vP = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
}`

const ringFragment = /* glsl */ `${shared}
in vec3 vP;
uniform float uShow;
out vec4 color;
void main() {
  // Mismos tonos de la O original: magenta arriba, índigo abajo.
  float t = clamp(vP.y * .5 + .5, 0., 1.);
  vec3 c = mix(vec3(.27, .13, .78), vec3(.50, .20, .90), smoothstep(0., .6, t));
  c = mix(c, vec3(.80, .33, 1.), smoothstep(.6, 1., t));
  float r = length(vP.xy);
  float w = fwidth(r) * 1.5;
  float a = (1. - smoothstep(1. - w, 1., r)) * smoothstep(.56 - w, .56, r);
  color = vec4(c, 1.) * a * uShow;
}`

const tubeFragment = /* glsl */ `${shared}
in vec3 vP;
uniform float uShow, uTime;
out vec4 color;
${flowGLSL}
void main() {
  // Pared interior: anillos de luz que se apagan hacia el fondo.
  float depth = clamp(.5 - vP.y, 0., 1.);
  float rib = pow(.5 + .5 * cos(depth * 44. + uTime * 2.), 14.);
  vec3 c = flow(.62 - depth * .5) * (.22 + rib) * pow(1. - depth, 1.6);
  color = vec4(c * uShow, uShow * (1. - depth));
}`

export interface CinemaInput {
  time: number
  z: number
  /** Posición en pantalla (−1 a 1) del eje de la cámara. */
  shift: [number, number]
  ring: number
  interior: number
  form: number
  tilt: [number, number]
}

export function createCinema(canvas: HTMLCanvasElement) {
  const renderer = createRenderer(canvas, true)
  if (!renderer) return null
  const { gl } = renderer
  gl.clearColor(0, 0, 0, 0)
  const camera = new Camera(gl, { fov: FOV, near: 0.02, far: 120 })
  const scene = new Transform()
  let blocks: Mesh | null = null
  let geometry: Geometry | null = null
  let level = 0
  let size = { w: 1, h: 1, mobile: false, tiles: [] as Tile[] }

  const uTime = { value: 0 }
  const uRing = { value: 0 }
  const blockUniforms = { uTime, uForm: { value: 0 }, uShow: { value: 0 }, uTilt: { value: [0, 0] } }
  const blockProgram = new Program(gl, { vertex: blockVertex, fragment: blockFragment, uniforms: blockUniforms })
  const ringProgram = new Program(gl, {
    vertex: ringVertex, fragment: ringFragment, uniforms: { uShow: uRing }, transparent: true, depthWrite: false, cullFace: false,
  })
  const tubeProgram = new Program(gl, {
    vertex: ringVertex, fragment: tubeFragment, uniforms: { uShow: uRing, uTime }, transparent: true, depthWrite: false, cullFace: false,
  })
  // Sin shaders compilados no hay escena: se muestra la versión estática.
  if ([blockProgram, ringProgram, tubeProgram].some((p) => !p.uniformLocations)) return null
  ringProgram.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  tubeProgram.setBlendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

  const disc = new Geometry(gl, {
    position: { size: 3, data: new Float32Array([-1.02, -1.02, 0, 1.02, -1.02, 0, -1.02, 1.02, 0, 1.02, 1.02, 0]) },
    index: { data: new Uint16Array([0, 1, 2, 2, 1, 3]) },
  })
  const ring = new Mesh(gl, { geometry: disc, program: ringProgram, frustumCulled: false })
  ring.setParent(scene)
  const tube = new Mesh(gl, {
    geometry: new Cylinder(gl, { radiusTop: 0.565, radiusBottom: 0.8, height: 1, radialSegments: 64, openEnded: true }),
    program: tubeProgram,
    frustumCulled: false,
  })
  tube.rotation.x = Math.PI / 2
  tube.scale.y = 2.4
  tube.position.z = -1.2
  tube.setParent(scene)

  function fill(mobile: boolean, tiles: Tile[]) {
    if (!tiles.length) return
    geometry?.remove()
    // remove() borra todos sus búferes: cada geometría necesita su propio cubo.
    const cube = new Box(gl)
    const random = seeded(11)
    const n = Math.max(tiles.length, mobile ? 260 : 460)
    const from = new Float32Array(n * 3)
    const fromSize = new Float32Array(n * 3)
    const to = new Float32Array(n * 3)
    const toSize = new Float32Array(n * 3)
    const seed = new Float32Array(n * 4)
    const half = 2.7
    for (let i = 0; i < n; i++) {
      // Corredor de cuatro paredes con volúmenes alineados a una retícula.
      const wall = i % 4
      const along = (Math.floor(random() * 6) - 2.5) * 0.94
      const rise = 0.12 + Math.pow(random(), 3) * 1.15
      const z = -2.6 - Math.floor(random() * 40) * 1.28
      const wide = 0.8 * (random() > 0.75 ? 1.9 : 1)
      const deep = 0.9 + Math.floor(random() * 3) * 1.1
      const off = (half - rise / 2) * (wall % 2 ? -1 : 1)
      if (wall < 2) {
        from.set([off, along, z], i * 3)
        fromSize.set([rise, wide, deep], i * 3)
      } else {
        from.set([along, off, z], i * 3)
        fromSize.set([wide, rise, deep], i * 3)
      }
      const tile = tiles[i]
      const depth = tile?.tone === 2 ? 0.05 : 0.06 + random() * 0.08
      if (tile) {
        to.set([tile.x, tile.y, depth / 2 + tile.tone * 0.17], i * 3)
        toSize.set([tile.w, tile.h, depth], i * 3)
      } else {
        // Los que sobran se pliegan detrás de la pantalla.
        to.set([(random() - 0.5) * PANEL * 0.8, (random() - 0.5) * 3, -0.4], i * 3)
        toSize.set([0.01, 0.01, 0.01], i * 3)
      }
      // Primero se acomoda lo más lejano: la pared ya existe cuando la cámara llega.
      seed.set([0.75 * (1 + z / 54) + 0.25 * random(), random(), random(), tile?.tone ?? 0], i * 4)
    }
    geometry = new Geometry(gl, {
      position: cube.attributes.position!,
      normal: cube.attributes.normal!,
      index: cube.attributes.index!,
      aFrom: { instanced: 1, size: 3, data: from },
      aFromSize: { instanced: 1, size: 3, data: fromSize },
      aTo: { instanced: 1, size: 3, data: to },
      aToSize: { instanced: 1, size: 3, data: toSize },
      aSeed: { instanced: 1, size: 4, data: seed },
    })
    if (blocks) blocks.geometry = geometry
    else {
      blocks = new Mesh(gl, { geometry, program: blockProgram, frustumCulled: false })
      blocks.setParent(scene)
    }
  }

  /** Dibuja todo una vez, invisible: la GPU prepara los shaders al cargar y no a mitad del scroll. */
  function warm() {
    uRing.value = 0
    blockUniforms.uShow.value = 0
    ring.visible = tube.visible = true
    if (blocks) blocks.visible = true
    camera.position.z = 2
    renderer!.render({ scene, camera })
  }

  function resize(w: number, h: number, mobile: boolean, tiles: Tile[]) {
    const same = JSON.stringify(tiles) === JSON.stringify(size.tiles)
    size = { w, h, mobile, tiles }
    renderer!.dpr = dprFor(mobile, level)
    renderer!.setSize(w, h)
    camera.perspective({ aspect: w / h })
    if (!same) {
      fill(mobile, tiles)
      warm()
    }
  }

  return {
    resize,
    lower() {
      if (level >= 2) return
      level++
      resize(size.w, size.h, size.mobile, size.tiles)
    },
    draw(f: CinemaInput) {
      uTime.value = f.time % 1000
      uRing.value = f.ring
      blockUniforms.uForm.value = f.form
      blockUniforms.uShow.value = f.interior
      blockUniforms.uTilt.value = f.tilt
      ring.visible = f.ring > 0.002 && f.z > 0.02
      tube.visible = f.ring > 0.002 && f.z > -2.4
      if (blocks) blocks.visible = f.interior > 0.002
      camera.position.z = f.z
      // Desplazar el eje de la lente alinea la O sin girar ni deformar nada.
      camera.projectionMatrix[8] = -f.shift[0]
      camera.projectionMatrix[9] = -f.shift[1]
      renderer!.render({ scene, camera })
    },
    dispose() {
      geometry?.remove()
      disc.remove()
      tube.geometry.remove()
      ;[blockProgram, ringProgram, tubeProgram].forEach((p) => p.remove())
    },
  }
}
