import { it, expect } from 'vitest'
import { layout, vertices, type Point } from './geometry'
const distance = ([x, y]: Point, [u, v]: Point) => Math.hypot(x - u, y - v)
const area = (p: Point[]) =>
  p.reduce((sum, [x, y], i) => {
    const [u, v] = p[(i + 1) % p.length]
    return sum + (x * v - y * u) / 2
  }, 0)
for (let a = 2; a <= 8; a++)
  for (let b = 2; b <= 8; b++)
    it('tiles ' + a + ' × ' + b, () => {
      const { L, inner, c } = layout(a, b, 0)
      expect(area(inner)).toBeCloseTo(a * a + b * b)
      inner.forEach((v, i) => expect(distance(v, inner[(i + 1) % 4])).toBeCloseTo(c))
      for (const t of [0, 0.37, 1]) {
        const pieces = layout(a, b, t).poses.map((p) => vertices(p, a, b))
        for (const triangle of pieces) {
          expect(area(triangle)).toBeCloseTo((a * b) / 2)
          expect(distance(triangle[1], triangle[2])).toBeCloseTo(c)
          for (const p of triangle) for (const x of p) expect(x >= -1e-8 && x <= L + 1e-8).toBe(true)
        }
        expect(L * L - pieces.reduce((v, p) => v + area(p), 0)).toBeCloseTo(area(inner))
        if (!t)
          pieces.forEach((p, i) => {
            expect(distance(p[1], inner[i])).toBeCloseTo(0)
            expect(distance(p[2], inner[(i + 3) % 4])).toBeCloseTo(0)
          })
        if (t === 1) {
          const points = pieces.map((p) =>
            p.map(([x, y]) => [Math.abs(Math.round(x)), Math.abs(Math.round(y))]),
          )
          expect(points).toEqual([
            [
              [a, a],
              [a, 0],
              [L, a],
            ],
            [
              [L, 0],
              [L, a],
              [a, 0],
            ],
            [
              [a, L],
              [0, L],
              [a, a],
            ],
            [
              [0, a],
              [a, a],
              [0, L],
            ],
          ])
        }
      }
    })
