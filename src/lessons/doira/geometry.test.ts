import { expect, it } from 'vitest'
import { config, counts } from './steps'
import { measure, sectors } from './geometry'
it('accepts fractional radii without changing the allowed sector counts', () => {
  for (const r of [1, 1.001, Math.PI, 5.99999, 6]) expect(config.valid({ r, n: 8 })).toBe(true)
  for (const r of [0.99, 6.01, NaN, Infinity]) expect(config.valid({ r, n: 8 })).toBe(false)
  expect(config.valid({ r: 2.5, n: 8.5 })).toBe(false)
})
it('labels rounded results without exposing floating point artifacts', () => {
  expect(measure(2.3 ** 2, 6)).toBe('= 5,29')
  expect(measure(2.75 ** 2, 6)).toBe('= 7,5625')
  expect(measure(Math.PI ** 2, 6)).toBe('≈ 9,869604')
})
for (const r of [1, 2, 2.75, 3, Math.PI, 4, 5, 6])
  it('partitions radius ' + r, () => {
    let last = 0
    for (const n of counts) {
      const { w, h, pieces, area, arc } = sectors(r, n)
      expect(area * n).toBeCloseTo(Math.PI * r * r, 10)
      expect((arc * n) / 2).toBeCloseTo(Math.PI * r, 10)
      expect(w * n).toBeGreaterThan(last)
      expect(w * n).toBeLessThan(Math.PI * r)
      last = w * n
      const angles = pieces.map((p) => p.start).sort((a, b) => a - b)
      expect(pieces.length).toBe(n)
      for (let i = 1; i < n; i++) {
        const a = pieces[i - 1],
          b = pieces[i]
        expect(angles[i] - angles[i - 1]).toBeCloseTo(360 / n)
        expect(b.x).toBeCloseTo(a.x + w)
        expect(b.y).toBeCloseTo(a.y + (a.up ? h : -h))
        expect(a.end + b.end).toBe(180)
        expect(Math.hypot(b.x - a.x, b.y - a.y)).toBeCloseTo(r)
      }
    }
    expect(last).toBeCloseTo(Math.PI * r, 2)
  })
