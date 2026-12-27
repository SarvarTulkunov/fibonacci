import { expect, test } from '@playwright/test'

test('reset and undo are scoped to catalog progress', async ({ page }) => {
  await page.goto('/')
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click()
  await page.locator('h3').first().waitFor()
  await page.evaluate(() => {
    localStorage.setItem('unrelated', 'keep')
    localStorage.setItem(
      'visual-math:v1:doira:mavzu',
      JSON.stringify({ chapter: 2, answers: {}, finished: false, updated: 1 }),
    )
  })
  await page.reload()
  await expect(page.getByText('Doira yuzi · 3-bo‘lim')).toBeVisible()
  await click('Yordam')
  await click('Barcha darslarni qayta boshlash')
  await click('Bekor qilish')
  await expect(page.getByText('Doira yuzi · 3-bo‘lim')).toBeVisible()
  await click('Barcha darslarni qayta boshlash')
  await click('Ha, tozalash')
  await expect(page.getByRole('button', { name: 'Avvalgi natijalarni tiklash' })).toBeVisible()
  await page.reload()
  await expect(page.getByText('Birinchi darsni boshlash')).toBeVisible()
  expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({ unrelated: 'keep' })
  await click('Yordam')
  await click('Avvalgi natijalarni tiklash')
  await expect(page.getByText('Doira yuzi · 3-bo‘lim')).toBeVisible()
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
    await page.reload()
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
