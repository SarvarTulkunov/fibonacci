import type { PointerEvent } from 'react'
export function DraggablePoint({
  x,
  y,
  move,
}: {
  x: number
  y: number
  move: (x: number, y: number) => void
}) {
  function drag(e: PointerEvent<SVGCircleElement>) {
    const node = e.currentTarget,
      ctm = node.getScreenCTM()
    if (!node.hasPointerCapture(e.pointerId) || !ctm) return
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse())
    move(p.x, p.y)
  }
  return (
    <circle
      data-drag="true"
      cx={x}
      cy={y}
      r={30}
      fill="transparent"
      style={{ touchAction: 'none', cursor: 'grab' }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={drag}
    />
  )
}
