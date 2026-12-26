// @vitest-environment jsdom
import { it, expect, afterEach, vi } from 'vitest'
import { fireEvent, render, screen, cleanup } from '@testing-library/react'
import { Choices, Task } from './LessonShell'
import { config } from '../lessons/pifagor/steps'
import { read, write } from '../storage/progress'
import { isNumberDraft, parseNumber } from './types'
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  localStorage.clear()
})
it('keeps the prediction and explains a disabled step', () => {
  const pick = vi.fn(),
    go = vi.fn()
  render(
    <Task m={{ index: 0, step: config.steps[0], go }} blocked="Tanlang" stage={<svg />}>
      <Choices items={['5', '7']} onPick={pick} value="7" />
    </Task>,
  )
  expect(screen.getByText('7').getAttribute('aria-pressed')).toBe('true')
  fireEvent.click(screen.getByText('5'))
  expect(pick).toHaveBeenCalledWith('5')
  fireEvent.click(screen.getByText('Ishora'))
  expect(screen.getByText(config.steps[0].hint)).toBeTruthy()
  fireEvent.click(screen.getByText('Keyingi'))
  expect(go).not.toHaveBeenCalled()
  expect(screen.getByText('Tanlang')).toBeTruthy()
})
it('rejects invalid parameters, versions and blocked storage', () => {
  const data = read('test', config)
  for (const patch of [
    { params: { a: 500, b: 3 } },
    { stepId: 'old' },
    { version: 2 },
    { answers: [] },
    { answers: { guess: 9 } },
  ]) {
    localStorage.setItem('visual-math:v1:test', JSON.stringify({ ...data, updated: 4, ...patch }))
    expect(read('test', config)).toEqual(data)
  }
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw Error()
  })
  expect(write('test', data)).toBe(false)
})
it('allows unfinished decimals but rejects letters and misplaced signs', () => {
  for (const draft of ['', '-', '−0,', '−0,8', '.5', '12.', '2,375'])
    expect(isNumberDraft(draft)).toBe(true)
  for (const draft of ['abc', '2π', '1e3', '2-5', '3,4.', '1 2'])
    expect(isNumberDraft(draft)).toBe(false)
  expect(isNumberDraft('-2', false)).toBe(false)
})
it('accepts decimals without parsing code or partial input', () => {
  for (const s of ['', '  ', '3x', '1 2', '0xff', '1e2', 'Infinity', '1,5.5'])
    expect(parseNumber(s)).toBeNaN()
  for (const s of ['2,5', ' 2.5 ']) expect(parseNumber(s)).toBe(2.5)
})
