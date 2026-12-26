import type { Settings } from '../settings'
import type { Motion } from './animation'
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three'

const turn = Math.PI * 2
const aqua = new Color('#31dfff')
const ice = new Color('#bcefff')
const amber = new Color('#ff9522')
const blue = new Color('#338cef')
type Point = [number, number, number]

const polar = (r: number, a: number, z: number): Point => [r * Math.cos(a), r * Math.sin(a), z]

/** Build each mechanical layer as a single vertex-coloured draw call. */
class WireLayer {
  private readonly positions: number[] = []
  private readonly colours: number[] = []

  line(a: Point, b: Point, colour: Color, value = 1) {
    this.positions.push(...a, ...b)
    for (let i = 0; i < 2; i++) {
      this.colours.push(colour.r * value, colour.g * value, colour.b * value)
    }
  }

  arc(r: number, z: number, colour: Color, value: number, start = 0, length = turn) {
    const count = Math.max(2, Math.ceil(length * Math.sqrt(r) * 3.2))
    let last = polar(r, start, z)
    for (let i = 1; i <= count; i++) {
      const current = polar(r, start + (length * i) / count, z)
      this.line(last, current, colour, value)
      last = current
    }
  }

  band(r: number, z: number, width: number, colour: Color, value: number, a: number, l: number) {
    for (let i = 0; i < width; i += 0.26) this.arc(r + i, z, colour, value, a, l)
  }

  mesh(material: LineBasicMaterial) {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new Float32BufferAttribute(this.positions, 3))
    geometry.setAttribute('color', new Float32BufferAttribute(this.colours, 3))
    return new LineSegments(geometry, material)
  }
}

function stator() {
  const paths = new WireLayer()
  // The stepped cross section is wound into twelve separate coils. Gaps
  // between them keep the different depths visible as the bearing tilts.
  const section = [
    [48, 5],
    [48, 12],
    [52, 16],
    [67, 16],
    [70, 13],
    [70, -4],
    [65, -9],
    [53, -9],
    [48, -4],
    [48, 5],
  ] as const
  for (let i = 0; i < 12; i++) {
    const axis = (turn * i) / 12
    const halfWidth = 0.153
    for (let j = -7; j <= 7; j++) {
      const a = axis + (halfWidth * j) / 7
      for (let k = 1; k < section.length; k++) {
        const [r, z] = section[k - 1]!
        const [r2, z2] = section[k]!
        const front = z + z2 > 20
        paths.line(
          polar(r, a, z),
          polar(r2, a + 0.006, z2),
          front ? (Math.abs(j) === 7 ? ice : aqua) : blue,
          front ? 0.46 : 0.095,
        )
      }
    }
    for (const [r, z] of section) paths.arc(r, z, aqua, z > 0 ? 0.2 : 0.04, axis - halfWidth, halfWidth * 2)
    paths.band(51, 16, 1.3, ice, 0.6, axis - halfWidth, halfWidth * 2)
    paths.band(64, 16, 0.9, aqua, 0.38, axis - halfWidth, halfWidth * 2)
    const a = axis + turn / 24
    paths.band(56, 1, 2, i % 3 === 1 ? amber : blue, 0.52, a - 0.052, 0.104)
    for (const offset of [-0.066, 0.066]) {
      paths.line(polar(45, a + offset, 6), polar(76, a + offset, 1), aqua, 0.28)
    }
  }
  for (let j = 0; j < 3; j++) {
    paths.arc(47, -6 + j * 5, aqua, 0.34)
    paths.arc(72, -8 + j * 6, blue, 0.34)
  }
  return paths
}

function outerRace() {
  const ring = new WireLayer()
  for (const r of [74, 77, 83, 90, 91]) ring.arc(r, -2, aqua, 0.25)
  for (let i = 0; i < 240; i++) {
    const a = (turn * i) / 240
    const major = i % 10 === 0
    ring.line(polar(78, a, 0), polar(major ? 85 : 80, a, 0), major ? ice : aqua, major ? 0.62 : 0.26)
    if (major) ring.line(polar(88, a, 1), polar(87, a - 0.04, -13), blue, 0.4)
  }
  for (let i = 0; i < 8; i++) {
    const a = (turn * i) / 8
    ring.band(86, 1, 1, aqua, 0.45, a + 0.05, 0.55)
    ring.arc(87, -13, blue, 0.45, a, 0.6)
    ring.arc(94, 1, aqua, 0.19, a + 0.08, 0.68)
    ring.band(86, 1, 2, i % 2 ? aqua : amber, 0.72, a + 0.625, 0.072)
  }
  return ring
}

function rotor() {
  const ring = new WireLayer()
  for (const r of [23, 26, 32, 35, 39, 43]) ring.arc(r, 9, aqua, 0.7)
  ring.arc(37, -7, blue, 0.5)
  for (let i = 0; i < 120; i++) {
    const a = (turn * i) / 120
    ring.line(polar(38, a, 9), polar(44, a + 0.035, 5), aqua, i % 10 === 0 ? 1 : 0.46)
    ring.line(polar(37, a, -7), polar(31, a + 0.18, 10), blue, 0.12)
  }
  for (let i = 0; i < 6; i++) {
    const a = (turn * i) / 6
    ring.band(28, 11, 2.1, ice, 0.6, a, 0.75)
    ring.band(28, 11, 2.1, i % 3 === 0 ? amber : aqua, 0.57, a + 0.8, 0.115)
  }
  return ring
}

function plasma() {
  const core = new WireLayer()
  const sphere = (lat: number, lon: number) => polar(17 * Math.cos(lat), lon, 17 * Math.sin(lat))
  for (let j = -6; j <= 6; j++) {
    const lat = (j * Math.PI) / 14
    core.arc(17 * Math.cos(lat), 17 * Math.sin(lat), aqua, 0.5)
    for (let i = 0; i < 24; i++) {
      const a = (turn * (i + j * 0.5)) / 24
      for (const s of [-1, 1]) {
        core.line(sphere(lat, a), sphere(lat + Math.PI / 14, a + (s * turn) / 48), ice, 0.36)
      }
    }
  }
  core.band(19, 0, 1.3, ice, 0.68, 0, turn)
  return core
}

/** Three intertwined, closed field lines, with a second faint strand on
 * each. The crystal and the field rotate around independent axes. */
function fieldLines() {
  const field = new WireLayer()
  for (let i = 0; i < 3; i++) {
    const phase = (turn * i) / 3
    for (const offset of [0, 0.8]) {
      const point = (a: number) =>
        polar(20.8 + offset + 1.65 * Math.cos(3 * a + phase), a, 6.7 * Math.sin(3 * a + phase))
      let prev = point(0)
      for (let j = 1; j <= 144; j++) {
        const angle = (turn * j) / 144
        const next = point(angle)
        field.line(
          prev,
          next,
          offset ? blue : ice,
          (offset ? 0.16 : 0.38) * (1 + 0.7 * Math.sin(2 * angle + phase)),
        )
        prev = next
      }
    }
  }
  return field
}

export interface Reactor {
  resize(side: number, scale: number): void
  draw(clock: Motion, settings: Settings, light: boolean): void
  dispose(): void
}

/** No texture URLs, loaders, post-processing or WebGL readbacks. */
export function createReactor(canvas: HTMLCanvasElement): Reactor {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' })
  if (!gl) throw new Error('WebGL2 unavailable')
  let renderer: WebGLRenderer | undefined
  try {
    renderer = new WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
    renderer.debug.onShaderError = () => {
      throw new Error('Shader compilation failed')
    }
    return assemble(renderer)
  } catch (error) {
    renderer?.dispose()
    if (!gl.isContextLost()) gl.getExtension('WEBGL_lose_context')?.loseContext()
    throw error
  }
}

function assemble(renderer: WebGLRenderer): Reactor {
  const scene = new Scene()
  const camera = new PerspectiveCamera(36, 1, 180, 530)
  camera.position.z = 360
  const material = new LineBasicMaterial({
    transparent: true,
    vertexColors: true,
    depthWrite: false,
    blending: AdditiveBlending,
    toneMapped: false,
  })
  const body = new Group()
  const fixed = stator().mesh(material)
  const outer = outerRace().mesh(material)
  const inner = rotor().mesh(material)
  const crystal = plasma().mesh(material)
  const fluxMaterial = material.clone()
  const flux = fieldLines().mesh(fluxMaterial)
  const layers = [fixed, outer, inner, crystal, flux]
  body.add(...layers)
  scene.add(body)
  return {
    resize(side, scale) {
      const pixels = Math.min(1280, Math.max(1, Math.round(side * scale)))
      renderer.setSize(pixels, pixels, false)
    },
    draw(clock, settings, light) {
      const time = clock.spin
      const depth = settings.depth
      const intensity = settings.glow ? settings.intensity : 0
      const ripple = clock.disturbance(settings.ripple)
      const energy = clock.energy(settings.ripple)
      flux.visible = intensity > 0 && clock.quality > 0.53
      if (flux.visible) {
        flux.rotation.set(-0.15 + energy * 0.054, 0.16 + ripple * 0.054, -0.34 * time)
        flux.scale.setScalar(1 + 0.025 * energy)
        flux.position.z = 9 * depth + 2 * ripple
        fluxMaterial.color.setHex(light ? 0x006686 : 0xe9faff)
        fluxMaterial.opacity = Math.min(1, intensity * (0.58 + 0.11 * energy) * clock.quality)
      }
      // Physical offsets separate the rear race and the front crystal in
      // perspective, without extra render passes or any screen-space blur.
      outer.position.z = -7 * depth + energy
      fixed.position.z = 0.75 * energy
      fixed.scale.setScalar(1 + 0.002 * ripple)
      inner.position.z = 4 * depth - 1.8 * ripple
      crystal.position.z = 10 * depth + 3.2 * ripple
      crystal.scale.set(1 + 0.022 * ripple, 1 + 0.024 * ripple, 1 + 0.036 * energy)
      inner.scale.setScalar(1 - 0.004 * ripple)
      outer.rotation.y = 0.025 * depth * Math.cos(time * 0.6)
      inner.rotation.x = 0.018 * ripple
      material.color.setHex(light ? 0x005972 : 0xffffff)
      body.rotation.x = 0.21 + 0.09 * Math.sin(time * 0.32)
      body.rotation.y = -0.17 + 0.11 * Math.sin(time * 0.25)
      fixed.rotation.z = time * 0.028
      outer.rotation.z = -time * 0.084
      inner.rotation.z = time * 0.17
      crystal.rotation.set(0.7 + 0.02 * ripple, time * 0.29, 0.16 - 0.035 * energy)
      material.opacity = Math.min(1, 0.46 + (0.38 + 0.028 * ripple) * intensity)
      renderer.render(scene, camera)
    },
    dispose() {
      for (const layer of layers) layer.geometry.dispose()
      material.dispose()
      fluxMaterial.dispose()
      renderer.dispose()
      if (!renderer.getContext().isContextLost()) renderer.forceContextLoss()
    },
  }
}
