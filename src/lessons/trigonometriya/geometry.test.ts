import { expect, it } from 'vitest'
import { angleAt, clean, screen, unit, cabinHeight } from './geometry'
it.each([
  [0, 1, 0],
  [30, Math.sqrt(3) / 2, 0.5],
  [90, 0, 1],
  [150, -Math.sqrt(3) / 2, 0.5],
  [180, -1, 0],
  [270, 0, -1],
  [330, Math.sqrt(3) / 2, -0.5],
  [360, 1, 0],
])('projects %d degrees', (d, x, y) => {
  const p = unit(d),
    s = screen(d, 105, 110, 80)
  expect(p.x).toBeCloseTo(x, 12)
  expect(p.y).toBeCloseTo(y, 12)
  expect(s.x).toBeCloseTo(105 + x * 80)
  expect(s.y).toBeCloseTo(110 - y * 80)
  if (!x) expect(clean(p.x)).toBe(0)
  if (!y) expect(clean(p.y)).toBe(0)
})
it('measures cabin height from the ground at the top, bottom and final stop', () => {
  expect(cabinHeight(18, 12, 0)).toBe(18)
  expect(cabinHeight(18, 12, 90)).toBe(30)
  expect(cabinHeight(18, 12, 270)).toBe(6)
  expect(cabinHeight(18, 12, 330)).toBeCloseTo(12)
  for (let d = 0; d <= 330; d++) {
    const cabin = screen(d, 210, 164, 110)
    expect(((329 - cabin.y) * 12) / 110).toBeCloseTo(cabinHeight(18, 12, d))
  }
})
it('round trips every degree and preserves signs', () => {
  for (let d = 0; d < 360; d++) {
    const { x, y } = unit(d)
    expect(x * x + y * y).toBeCloseTo(1, 12)
    if (d % 90) {
      expect(x < 0).toBe(d > 90 && d < 270)
      expect(y < 0).toBe(d > 180)
    }
    expect(angleAt(x * 80, -y * 80)).toBeCloseTo(d)
  }
  expect(angleAt(0.05, -0.2)).toBeUndefined()
})
