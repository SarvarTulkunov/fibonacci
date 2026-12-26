// Round only the label. Ignore the floating-point noise of products like 2.3².
export function measure(value: number, digits = 4, exact = '= ') {
  const rounded = Number(value.toFixed(digits))
  const approximate = Math.abs(rounded - value) > Number.EPSILON * value
  return (approximate ? '≈ ' : exact) + String(rounded).replace('.', ',')
}

export function sectors(r: number, n: number) {
  const alpha = Math.PI / n,
    w = r * Math.sin(alpha),
    h = r * Math.cos(alpha)
  const path = 'M0 0L' + -w + ' ' + -h + 'A' + r + ' ' + r + ' 0 0 1 ' + w + ' ' + -h + 'Z'
  // Coordinates use mathematical y upwards. SVG reflects y when drawing.
  const pieces = Array.from({ length: n }, (_, i) => {
    const up = i % 2 === 0
    const start = (up ? -90 : 90) + ((up ? i + 1 : n - i) * 180) / n
    return { up, start, end: up ? 0 : 180, x: i * w, y: up ? 0 : h }
  })
  return { alpha, w, h, path, pieces, arc: 2 * alpha * r, area: alpha * r * r }
}
