import { test, expect } from '@playwright/test'
import { config as doira } from '../src/lessons/doira/steps'
import { config as pifagor } from '../src/lessons/pifagor/steps'
import { config as trigonometriya } from '../src/lessons/trigonometriya/steps'
for (const [width, height] of [
  [360, 800],
  [390, 844],
  [768, 1024],
  [1440, 900],
]) {
  test('layout ' + width, async ({ page, browserName }) => {
    test.setTimeout(120000)
    await page.setViewportSize({ width, height })
    const screenshot = async (name: string) => {
      await page.evaluate(() => document.fonts.ready)
      const overflow = await page.evaluate(() => {
        const errors: string[] = []
        if (document.documentElement.scrollWidth > innerWidth) errors.push('horizontal overflow')
        for (const e of document.querySelectorAll(
          'button, a, input[type=range], .katex, svg[role=img]',
        )) {
          const box = e.getBoundingClientRect()
          if (!box.width) continue
          if (box.left < -0.5 || box.right > innerWidth + 0.5)
            errors.push('clipped ' + e.outerHTML.slice(0, 70))
          if (e.matches('button, a, input') && (box.width < 43.9 || box.height < 43.9))
            errors.push('small ' + e.outerHTML.slice(0, 70))
        }
        return errors
      })
      expect(overflow).toEqual([])
      if (process.env.CAPTURE && browserName === 'chromium' && [360, 1440].includes(width))
        await page.screenshot({ path: 'screenshots/' + name + '-' + width + '.png', fullPage: true })
    }
    await page.goto('/')
    await page.locator('h3').first().waitFor()
    await screenshot('katalog')
    for (const [slug, def] of Object.entries({ pifagor, doira, trigonometriya })) {
      for (const [i, step] of def.steps.entries()) {
        await page.evaluate(
          ({ slug, stepId, params }) =>
            localStorage.setItem(
              'visual-math:v1:' + slug,
              JSON.stringify({
                version: 1,
                stepId,
                params,
                answers: { cos: '1', guess: slug === 'pifagor' ? '5' : '2' },
                completed: false,
                updated: 1,
              }),
            ),
          { slug, stepId: step.id, params: slug === 'doira' ? { r: 3, n: 16 } : def.initial },
        )
        await page.context().clearCookies()
        await page.reload()
        await page.locator('h1').waitFor()
        await page.goto('/#/dars/' + slug)
        await page.locator('svg[role=img]').waitFor()
        if (i === 2 && slug !== 'trigonometriya') await page.getByRole('slider').first().press('End')
        if (i === 3 && slug === 'pifagor') {
          await expect(page.locator('.katex')).toHaveCount(3)
        }
        await page.mouse.move(0, 0)
        await page.evaluate(() => {
          if (document.activeElement instanceof HTMLElement) document.activeElement.blur()
          window.scrollTo(0, 0)
        })
        await screenshot(slug + '-' + (i + 1))
      }
    }
  })
}
