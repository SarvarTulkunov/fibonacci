import { test, expect } from '@playwright/test'

// Check the most crowded mobile view against every supported pair, including extreme ratios.
test('all square labels stay inside the SVG', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 })
  await page.goto('/#/dars/pifagor')
  await page.getByRole('button', { name: '5', exact: true }).click()
  await page.getByRole('button', { name: 'Keyingi' }).click()
  await page.getByRole('slider').first().waitFor()
  const outside = await page.evaluate(async () => {
    await document.fonts.ready
    const sliders = document.querySelectorAll<HTMLInputElement>('input[type=range]')
    const bounds: string[] = []
    for (let a = 2; a <= 8; a++)
      for (let b = 2; b <= 8; b++) {
        for (const [i, value] of [a, b].entries()) {
          Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
            sliders[i],
            String(value),
          )
          sliders[i].dispatchEvent(new Event('input', { bubbles: true }))
          await Promise.resolve()
        }
        await new Promise(requestAnimationFrame)
        const svg = document.querySelector('svg[role=img]')!
        if (!svg.textContent?.includes('a = ' + a) || !svg.textContent?.includes('b = ' + b))
          throw Error('Sliders did not update')
        const box = svg.getBoundingClientRect()
        for (const text of svg.querySelectorAll('text')) {
          const label = text.getBoundingClientRect()
          if (
            label.left < box.left - 1 ||
            label.top < box.top - 1 ||
            label.right > box.right + 1 ||
            label.bottom > box.bottom + 1
          )
            bounds.push([a, b, text.textContent].join(' '))
        }
      }
    return bounds
  })
  expect(outside).toEqual([])
})
