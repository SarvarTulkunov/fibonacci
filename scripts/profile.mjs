import { chromium } from 'playwright'
import { preview } from 'vite'
const server = await preview({ preview: { host: '127.0.0.1', port: 4192, strictPort: true } })
const browser = await chromium.launch()
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  await page.goto('http://127.0.0.1:4192/#/dars/doira')
  for (const name of ['4', 'Keyingi']) await page.getByRole('button', { name, exact: true }).click()
  await page.getByRole('slider').first().press('End')
  await page.getByRole('button', { name: 'Keyingi' }).click()
  console.log(
    'Chromium',
    browser.version(),
    await page.locator('svg[role=img] path').count(),
    'sectors',
  )
  const measure = (mode) =>
    page.evaluate(async (mode) => {
      const slider = document.querySelector('input[type=range]')
      const set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set
      const frames = []
      const tick = () => new Promise(requestAnimationFrame)
      const start = await tick()
      let t = start
      for (let i = 0; t - start < 3000; i++) {
        if (mode === 'scrub') {
          set.call(slider, String(100 - Math.abs(100 - ((i + 1) % 200))))
          slider.dispatchEvent(new Event('input', { bubbles: true }))
        }
        const next = await tick()
        frames.push(next - t)
        t = next
      }
      return {
        fps: ((1000 * frames.length) / (t - start)).toFixed(2),
        p95: frames.sort((a, b) => a - b)[Math.floor(frames.length * 0.95)].toFixed(2),
      }
    }, mode)
  console.log('scrub', await measure('scrub'))
  await page.getByRole('slider').first().press('End')
  await page.getByRole('button', { name: 'Qayta ijro' }).click()
  console.log('replay', await measure('replay'))
  await page.getByRole('button', { name: 'Qayta boshlash' }).click()
  const reset = await page.evaluate(async () => {
    const start = performance.now()
    document.querySelector('dialog .primary').click()
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    return { ms: performance.now() - start, firstStep: document.querySelector('main h2')?.textContent }
  })
  console.log('reset', reset)
} finally {
  await browser.close()
  await server.close()
}
