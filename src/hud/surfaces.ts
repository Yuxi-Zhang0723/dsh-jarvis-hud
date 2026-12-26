import {
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Mesh,
  MeshBasicMaterial,
  AdditiveBlending,
} from 'three'

const turn = Math.PI * 2
type Edge = readonly [radius: number, height: number, color: number]

/** All bevels, collars, mirrors and copper contacts share one nonindexed
 * buffer. The front winding stays wire-only over a darker machined back. */
export function housing() {
  const vertices: number[] = []
  const colors: number[] = []
  const shade = new Color()
  const point = ([r, z, hex]: Edge, a: number) => {
    const x = Math.cos(a),
      y = Math.sin(a)
    vertices.push(r * x, r * y, z)
    // Two studio lights picked up by the brushed edges of the instrument.
    const value = 0.52 + 0.26 * y + 0.56 * Math.pow(Math.abs(0.83 * x - 0.5578 * y), 10)
    shade.setHex(hex).multiplyScalar(value)
    colors.push(shade.r, shade.g, shade.b)
  }
  function strip(start: number, end: number, steps: number, ...sections: Edge[]) {
    for (let j = 1; j <= steps; j++) {
      const a = start + ((end - start) * (j - 1)) / steps,
        b = start + ((end - start) * j) / steps
      for (let i = 1; i < sections.length; i++) {
        const p = sections[i - 1]!,
          q = sections[i]!
        point(p, a)
        point(q, a)
        point(q, b)
        point(q, b)
        point(p, b)
        point(p, a)
      }
    }
  }
  strip(
    0,
    turn,
    108,
    [43, 5, 0x071325],
    [44, 7, 0x377f98],
    [45, 7, 0x163d58],
    [46, 4, 0x031126],
    [72, 4, 0x052135],
    [74, 1, 0x146086],
  )
  for (let i = 0; i < 12; i++) {
    const a = (i * turn) / 12
    strip(
      a - 0.148,
      a + 0.148,
      8,
      [49, 9, 0x1b4153],
      [52, 14, 0x106182],
      [63, 14, 0x07314b],
      [67, 14, 0x19638b],
      [70, 9, 0x0d3350],
    )
    // Each pole is retained by a stepped blade with two polished shoulders.
    const b = a + turn / 24
    strip(
      b - 0.087,
      b + 0.087,
      5,
      [44, 6, 0x081931],
      [48, 13, 0x254261],
      [50, 15, 0x4ea1bb],
      [52, 15, 0x0c2b44],
      [56, 12, 0x021325],
      [67, 12, 0x102741],
      [70, 15, 0x466375],
      [73, 13, 0x17304b],
      [76, 3, 0x092944],
    )
    strip(b - 0.05, b + 0.05, 4, [55, 13, 0x042134], [66, 13, 0x061d2f])
    const edge = i % 3 === 1 ? 0xffac4c : 0x50eaff
    strip(b - 0.037, b + 0.037, 4, [56, 13.5, edge], [58, 13.5, edge])
    strip(b - 0.027, b + 0.027, 4, [59, 13.5, edge], [60, 13.5, 0x193451])
    for (const sign of [-1, 1]) {
      const line = b + sign * 0.077
      strip(line - 0.004, line + 0.004, 1, [51, 15.1, 0x87dcff], [62, 13, 0x195d72], [69, 15.1, 0x0d485f])
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(vertices, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  return new Mesh(
    geometry,
    new MeshBasicMaterial({ vertexColors: true, side: DoubleSide, toneMapped: false }),
  )
}

/** A graded, emissive lens. Vertex alpha instead of textures or a bloom pass.
 * The brightest part is small, so the rotating cage stays discernible. */
export function lens() {
  const points: number[] = [],
    colors: number[] = [],
    indices: number[] = []
  const profile = [
    [0, 0xf6ffff, 1],
    [3.5, 0xe1fdff, 1],
    [6.5, 0x7be9ff, 0.91],
    [11, 0x00bfff, 0.44],
    [15, 0x0078ff, 0.14],
    [16.5, 0x96faff, 0.2],
    [18, 0x07d6ff, 0.37],
    [20, 0x0876e9, 0.12],
    [29, 0x0cbbff, 0.03],
    [38, 0x097eff, 0],
  ] as const
  const n = 56
  for (let ring = 0; ring < profile.length; ring++) {
    const [r, hex, alpha] = profile[ring]!
    const color = new Color(hex)
    for (let j = 0; j < n; j++) {
      const a = (turn * j) / n,
        k = ring * n + j,
        l = ring * n + ((j + 1) % n)
      points.push(r * Math.cos(a), r * Math.sin(a), 0)
      colors.push(color.r, color.g, color.b, alpha)
      if (ring) indices.push(k - n, k, l, l, l - n, k - n)
    }
  }
  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(points, 3))
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 4))
  geometry.setIndex(indices)
  return new Mesh(
    geometry,
    new MeshBasicMaterial({
      transparent: true,
      vertexColors: true,
      blending: AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }),
  )
}
