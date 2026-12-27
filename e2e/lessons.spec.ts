import { test, expect, type Page } from '@playwright/test'
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
async function click(p: Page, name: string) {
  await button(p, name).click()
}
async function next(p: Page) {
  await click(p, 'Keyingi')
}
async function enter(p: Page, s: string) {
  await p.getByRole('textbox').fill(s)
  await click(p, 'Tekshirish')
}
async function finish(p: Page) {
  await click(p, 'Yakunlash')
  await expect(p.getByText('Dars yakunlandi!')).toBeVisible()
  await p.getByRole('link', { name: 'Barcha darslar' }).last().click()
  await expect(p.getByText('Yakunlandi', { exact: true }).last()).toBeVisible()
  await expect(p.getByText('Qayta ko‘rish', { exact: true }).last()).toBeVisible()
}
test.beforeEach(({ page }) => {
  page.on('pageerror', (e) => {
    throw e
  })
  page.on('response', (r) => {
    expect(r.status()).toBeLessThan(400)
  })
})
test('Pifagor', async ({ page: p }) => {
  await p.goto('/#/dars/pifagor')
  await click(p, '7')
  await click(p, 'Ishora')
  await expect(p.getByText(/4 dan uzun/)).toBeVisible()
  await next(p)
  await p.getByRole('slider', { name: 'a', exact: true }).press('ArrowRight')
  await click(p, 'a² + c²')
  await click(p, 'a² + b²')
  await p.reload()
  await expect(p.getByRole('slider', { name: 'a', exact: true })).toHaveValue('4')
  await next(p)
  await expect(p.getByText('a + b = 4 + 4 = 8')).toBeVisible()
  await expect(p.locator('msqrt')).toHaveText('32')
  await click(p, 'Qayta joylang')
  await click(p, 'Pauza')
  await p.getByRole('slider').press('End')
  await next(p)
  await expect(p.locator('.katex')).toHaveCount(3)
  await expect(p.getByRole('button', { name: 'Keyingi', exact: true })).toBeEnabled()
  await next(p)
  await enter(p, '17')
  await expect(p.getByText(/ikki katet bo‘ylab/)).toBeVisible()
  await enter(p, '169')
  await expect(p.getByText(/kvadratning yuzi/)).toBeVisible()
  await enter(p, '13,0')
  await expect(p.getByText('Nega a² + b² = c²?')).toHaveCount(0)
  await finish(p)
})
test('Pifagor roof includes the wall and rechecks the old answer', async ({ page: p }) => {
  await p.goto('/')
  await p.evaluate(() => {
    const attempts = { 5: { value: '5', done: true, mistake: false, hint: false, shown: false } }
    localStorage.setItem(
      'visual-math:v1:pifagor:mashq',
      JSON.stringify({ order: [5], current: 0, mastered: [5], attempts }),
    )
  })
  await p.reload()
  await p.goto('/#/mashq/pifagor')
  await enter(p, '5')
  await expect(p.getByText(/Yerdan tomning asosigacha yana 6/)).toBeVisible()
  await enter(p, '11')
  await expect(p.getByText('H = 11 m')).toBeVisible()
  await expect(p.getByRole('region', { name: 'Yechim' }).locator('msqrt')).toHaveCount(2)
})
