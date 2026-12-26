import { expect, test } from '@playwright/test'

test('reset and undo are scoped to catalog progress', async ({ page }) => {
  await page.goto('/')
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
  const before = await page.evaluate(() => {
    localStorage.setItem('unrelated', 'keep')
    for (const slug of ['doira', 'trigonometriya', 'pifagor']) {
      for (const mode of ['', ':mashq', ':mavzu']) {
        localStorage.setItem(
          'visual-math:v1:' + slug + mode,
          JSON.stringify({ chapter: 2, updated: 1, slug, mode }),
        )
      }
    }
    return { ...localStorage }
  })
  await page.reload()
  await click('Yordam')
  await click('Barcha darslarni qayta boshlash')
  await click('Bekor qilish')
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual(before)
  await click('Barcha darslarni qayta boshlash')
  await click('Ha, tozalash')
  await page.reload()
  await expect(page.getByText('Birinchi darsni boshlash')).toBeVisible()
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({ unrelated: 'keep' })
  await click('Yordam')
  await click('Avvalgi natijalarni tiklash')
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual(before)
})

for (const reducedMotion of ['reduce', 'no-preference'] as const) {
  test('completion entrance only on finish with motion setting ' + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await page.goto('/')
    await page.evaluate(() => {
      const order = [0, 1, 2, 3, 4, 5]
      const attempts = Object.fromEntries(
        order.map((id) => [id, { value: '', mistake: false, hint: false, shown: true, done: true }]),
      )
      localStorage.setItem(
        'visual-math:v1:trigonometriya:mashq',
        JSON.stringify({ order, mastered: [], current: 5, attempts }),
      )
    })
    await page.goto('/#/mashq/trigonometriya')
    await page.getByRole('button', { name: 'Natijani ko‘rish' }).click()
    const report = page.locator('section[data-celebrate]')
    await expect(report).toBeVisible()
    const animation = await report
      .locator('li')
      .first()
      .evaluate((el) => getComputedStyle(el).animationName)
    expect(animation === 'none').toBe(reducedMotion === 'reduce')
    await page.reload()
    await expect(page.getByText('Mashqlar yakunlandi!')).toBeVisible()
    await expect(report).toHaveCount(0)
  })
}
