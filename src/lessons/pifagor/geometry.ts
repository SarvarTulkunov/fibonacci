export type Point = [number, number]
type Pose = [number, number, number]
export function layout(a: number, b: number, t: number) {
  const L = a + b
  const start: Pose[] = [
    [0, 0, 0],
    [L, 0, 90],
    [L, L, 180],
    [0, L, 270],
  ]
  const end: Pose[] = [
    [a, a, -90],
    [L, 0, 90],
    [a, L, 180],
    [0, a, 360],
  ]
  const poses = start.map((pose, i) => pose.map((v, k) => v + (end[i][k] - v) * t) as Pose)
  // Keep the rotating left pieces inside the outer square as their legs swing.
  const theta = (t * Math.PI) / 2
  poses[0][1] = a * Math.sin(theta)
  poses[3][1] = L - b * Math.sin(theta)
  const inner: Point[] = [
    [a, 0],
    [L, a],
    [b, L],
    [0, b],
  ]
  return { L, poses, inner, c: Math.hypot(a, b), area: a * a + b * b }
}
export function vertices([x, y, angle]: Pose, a: number, b: number): Point[] {
  const c = Math.cos((angle * Math.PI) / 180),
    s = Math.sin((angle * Math.PI) / 180)
  return [
    [x, y],
    [x + a * c, y + a * s],
    [x - b * s, y + b * c],
  ]
}
