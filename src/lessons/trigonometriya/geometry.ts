export const rad = (degree: number) => (degree * Math.PI) / 180
export const unit = (degree: number) => ({ x: Math.cos(rad(degree)), y: Math.sin(rad(degree)) })
export const clean = (n: number) => (Math.abs(n) < 1e-10 ? 0 : n)
export function cabinHeight(center: number, radius: number, angle: number) {
  return center + radius * unit(angle).y
}
export function screen(d: number, cx: number, cy: number, r: number) {
  const { x, y } = unit(d)
  return { x: cx + r * x, y: cy - r * y }
}
export function angleAt(dx: number, dy: number) {
  if (Math.hypot(dx, dy) < 12) return
  const d = (Math.atan2(-dy, dx) * 180) / Math.PI
  return d < 0 ? d + 360 : d
}
export function curve(axis: 'x' | 'y', from = 0, to = 360) {
  return Array.from(
    { length: to - from + 1 },
    (_, i) => (i ? 'L' : 'M') + (i + from) * 0.8 + ' ' + -88 * unit(i + from)[axis],
  ).join('')
}
