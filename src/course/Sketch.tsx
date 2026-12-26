import type { Ref } from 'react'
import type { Diagram } from './types'
import { TriangleSketch } from '../lessons/pifagor/TriangleSketch'
import { CircleSketch } from '../lessons/doira/CircleSketch'
import { AngleSketch } from '../lessons/trigonometriya/AngleSketch'
import { WheelSketch } from '../lessons/trigonometriya/WheelSketch'

export function Sketch({
  data,
  reveal,
  restore,
  onReplay,
}: {
  data: Diagram
  reveal: boolean
  restore: Ref<() => void>
  onReplay: () => void
}) {
  switch (data.kind) {
    case 'triangle':
      return <TriangleSketch data={data} reveal={reveal} />
    case 'circle':
    case 'pizzas':
      return <CircleSketch data={data} reveal={reveal} />
    case 'angle':
    case 'wave':
      return <AngleSketch data={data} reveal={reveal} />
    case 'wheel':
      return <WheelSketch data={data} reveal={reveal} restore={restore} onReplay={onReplay} />
  }
}
