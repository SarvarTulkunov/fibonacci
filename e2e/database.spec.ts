import { test, expect } from '@playwright/test'
import type { Dashboard, Result } from '../shared/api'
test('private practice, concurrent grading, guest isolation and badge retention', async ({
  request,
  playwright,
  baseURL,
}) => {
  const headers = { 'X-Fibonacci': '1' }
  const bootstrap = async (data: object = {}): Promise<Dashboard> =>
    (await request.post('/api/bootstrap', { headers, data })).json()
  const first = await bootstrap()
  expect(first.entries).toEqual([])
  const path = '/api/topics/doira'
  const ids = first.catalog.find((t) => t.slug === 'doira')!.exerciseIds
  const resource = '/api/public/topics/doira?release=' + first.release
  const publicResponse = await request.get(resource, { headers })
  expect(publicResponse.ok()).toBe(true)
  expect(publicResponse.headers()['cache-control']).toContain('public')
  expect(publicResponse.headers()['set-cookie']).toBeUndefined()
  const details = await publicResponse.json()
  expect(Object.keys(details).sort()).toEqual(['lessons', 'problems'])

  for (const q of details.problems)
    for (const key of ['answer', 'mistakes', 'hint', 'steps']) expect(q).not.toHaveProperty(key)
  expect(
    (
      await request.post(path + '/progress', {
        headers,
        data: { mode: 'mashq', revision: 0, ids, data: { mastered: [0] } },
      })
    ).status(),
  ).toBe(400)
  expect((await request.post('/api/reset', { data: 'reset' })).status()).toBe(403)
  const check = () =>
    request.post(path + '/practice', {
      headers,
      data: { ids, revision: 0, command: { action: 'check', value: '0,9' } },
    })
  const pair = await Promise.all([check(), check()])
  expect(pair.map((r) => r.status()).sort()).toEqual([200, 409])
  const result: Result = await pair.find((r) => r.ok())!.json()
  expect(result.session.mastered).toEqual([0])
  expect(result.feedback.steps?.length).toBeGreaterThan(0)
  expect(result.badges?.map((b) => b.id)).toEqual(['first-solve'])
  const restored = await request.get(path + '/feedback', { headers })
  expect(restored.headers()['cache-control']).toContain('no-store')
  expect((await restored.json()).feedback).toEqual(result.feedback)
  const again = await bootstrap({
    'doira:mashq': { order: [0], mastered: [], current: 0, attempts: {} },
  })
  expect(again.imported).toEqual([])
  expect(again.entries[0].data).toEqual(result.session)
  const other = await playwright.request.newContext({ baseURL, extraHTTPHeaders: headers })
  try {
    const clean: Dashboard = await (await other.post('/api/bootstrap', { data: {} })).json()
    expect(clean.badges).toEqual([])
    expect(clean.entries).toEqual([])
    const hit = await other.get(resource)
    expect(hit.headers()['x-content-cache']).toBe('HIT')
    expect(await hit.json()).toEqual(details)
    expect((await (await other.get(path + '/feedback')).json()).feedback).toEqual({})
  } finally {
    await other.dispose()
  }
  const reset = await request.post('/api/reset', { headers, data: JSON.stringify('reset') })
  expect(reset.ok()).toBe(true)
  const cleared = await bootstrap()
  expect(cleared.entries).toEqual([])
  expect(cleared.badges).toEqual(result.badges)
  expect(cleared.undo).toBe(true)
})

test('lesson navigation reuses public content while a bookmark is still saving', async ({ page }) => {
  let count = 0
  let unlock!: () => void
  const pause = new Promise<void>((resolve) => {
    unlock = resolve
  })
  await page.route('**/api/topics/doira/progress', async (route) => {
    await pause
    await route.continue()
  })
  page.on('request', (req) => {
    if (req.url().includes('/api/public/topics/doira?')) count++
  })
  const started = page.waitForRequest('**/api/topics/doira/progress')
  const saved = page.waitForResponse('**/api/topics/doira/progress')
  try {
    await page.goto('/#/mavzu/doira')
    await started
    await page.getByRole('link', { name: 'Mashqlar', exact: true }).click()
    await expect(page.getByText('1 / 6 mashq')).toBeVisible()
    await page.getByRole('link', { name: 'O‘rganish', exact: true }).click()
    await expect(page.getByRole('navigation', { name: 'Mavzu rejasi' })).toBeVisible()
    expect(count).toBe(1)
  } finally {
    unlock()
  }
  expect((await saved).ok()).toBe(true)
})
