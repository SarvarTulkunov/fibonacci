import { test, expect, type Page } from '@playwright/test'
const button = (p: Page, name: string) => p.getByRole('button', { name, exact: true })
async function choose(p: Page, ...names: string[]) {
  for (const name of names) await button(p, name).click()
}
const slider = (p: Page, name: string) => p.getByRole('slider', { name, exact: true })
async function enter(p: Page, s: string) {
  await p.getByRole('textbox').fill(s)
  await choose(p, 'Tekshirish')
}
async function finish(p: Page) {
  await choose(p, 'Yakunlash')
  await expect(p.getByText('Dars yakunlandi!')).toBeVisible()
  await expect(p.locator('header')).toContainText('1 / 3')
  await p.getByRole('link', { name: 'Barcha darslar' }).last().click()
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
test('Doira', async ({ page: p }) => {
  await p.goto('/#/dars/doira')
  await choose(p, '2', 'Keyingi')
  const radiusLine = p.locator('svg[role=img] path[stroke="#ffd25d"]')
  const radius = () => radiusLine.evaluate((el) => el.getBoundingClientRect().width)
  const before = await radius()
  await slider(p, 'Radius').press('End')
  expect(await radius()).toBeCloseTo(before * 2, 1)
  await slider(p, 'Radius').press('ArrowLeft')
  await p.getByRole('textbox', { name: 'Radius qiymati' }).fill('2,375')
  await p.getByRole('textbox').pressSequentially('aE')
  await expect(p.getByRole('textbox')).toHaveValue('2,375')
  await p.reload()
  await expect(slider(p, 'Radius')).toHaveValue('2.375')
  expect(await radius()).toBeCloseTo((before * 2.375) / 3, 1)
  await slider(p, 'Sektorlar').press('ArrowRight')
  await expect(p.locator('.katex')).toHaveCount(1)
  await expect(p.locator('.katex-html')).toContainText('π')
  await choose(p, 'Keyingi', 'Bo‘laklarni tering', 'Pauza')
  const time = slider(p, 'Vaqt')
  await time.press('End')
  await slider(p, 'Sektorlar').press('End')
  await expect(time).toHaveValue('100')
  await expect(p.locator('svg[role=img] path')).toHaveCount(128)
  await choose(p, 'Teskari')
  await expect(time).not.toHaveValue('100')
  await time.press('End')
  await expect(button(p, 'Qayta ijro')).toBeVisible()
  await choose(p, 'Tekisroq bo‘ladi', 'Keyingi')
  await expect(p.getByText('Asos = πr')).toBeVisible()
  await choose(p, 'Barcha yoylar yuqorida')
  await expect(button(p, 'Keyingi')).toBeDisabled()
  await choose(p, 'Yuqorida yoylarning yarmi bor', 'Radiusni ikki baravar oshiring', 'Keyingi')
  await p.getByRole('textbox').pressSequentially('a2e5b')
  await expect(p.getByRole('textbox')).toHaveValue('25')
  await enter(p, '100')
  await expect(p.getByText(/Diametrni ikkiga/)).toBeVisible()
  await enter(p, '10')
  await expect(p.getByText(/aylana uzunligi\./)).toBeVisible()
  await enter(p, '25.0')
  await expect(button(p, 'Yuqorida yoylarning yarmi bor')).toHaveCount(0)
  await finish(p)
})
test('Sinus va kosinus', async ({ page: p }) => {
  await p.goto('/#/dars/trigonometriya')
  await choose(p, '2', 'Keyingi')
  await expect(p.getByText('y = 1/2', { exact: true })).toBeVisible()
  const knob = p.locator('circle[style*="grab"]')
  const box = (await knob.boundingBox())!
  const cx = box.x + box.width / 2,
    cy = box.y + box.height / 2
  await p.mouse.move(cx, cy)
  await p.mouse.down()
  await p.mouse.move(cx - 120, cy - 60, { steps: 10 })
  await p.mouse.up()
  await expect(slider(p, 'Burchak')).not.toHaveValue('30')
  await choose(p, '360°')
  await expect(slider(p, 'Burchak')).toHaveValue('360')
  await choose(p, 'Keyingi', '30°')
  await p.getByRole('checkbox').check()
  await expect(p.getByText('sin θ = 1/2')).toBeVisible()
  await choose(p, 'Keyingi', 'Aylantiring', 'Pauza')
  await slider(p, 'Burchak').press('End')
  await choose(p, '180° ≤ θ ≤ 360°', '180° < θ < 360°', 'Keyingi')
  await choose(p, '(−, +)')
  await expect(p.getByText(/II chorak/)).toBeVisible()
  await choose(p, '(+, −)', '(1, 0)', '(0, −1)')
  await finish(p)
})
test('reload, reset, keyboard and corrupted progress', async ({ page: p }) => {
  await p.goto('/#/nope')
  await p.getByText('Darslarga qaytish').click()
  await p.evaluate(() => localStorage.setItem('visual-math:v1:doira', 'broken'))
  await p.reload()
  await p.goto('/#/dars/doira')
  await button(p, '8').focus()
  await p.keyboard.press('Space')
  await button(p, 'Keyingi').press('Enter')
  await slider(p, 'Sektorlar').press('End')
  await p.locator('main a').first().click()
  await p.locator('section a').click()
  await expect(slider(p, 'Sektorlar')).toHaveValue('5')
  await choose(p, 'Oldingi')
  await expect(button(p, '8')).toHaveAttribute('aria-pressed', 'true')
  await p.goto('/#/dars/pifagor')
  await choose(p, '6', 'Keyingi', 'Qayta boshlash', 'Bekor qilish', 'Qayta boshlash', 'Ha, boshlash')
  await expect(button(p, 'Keyingi')).toBeDisabled()
  await p.goto('/#/dars/doira')
  await expect(button(p, '8')).toHaveAttribute('aria-pressed', 'true')
})
test('blocked storage', async ({ page: p }) => {
  await p.addInitScript(() =>
    Object.defineProperty(window, 'localStorage', {
      get: () => {
        throw new Error()
      },
    }),
  )
  await p.goto('/#/dars/pifagor')
  await expect(p.getByRole('status')).toHaveCount(0)
  await choose(p, '6', 'Keyingi')
  await expect(slider(p, 'b')).toBeVisible()
})
test.describe('touch and reduced motion', () => {
  test.use({ viewport: { width: 360, height: 800 }, hasTouch: true, reducedMotion: 'reduce' })
  test('step through the proof with touch', async ({ page: p }) => {
    await p.goto('/#/dars/pifagor')
    await button(p, '6').tap()
    await button(p, 'Keyingi').tap()
    await slider(p, 'b').tap({ position: { x: 10, y: 15 } })
    await choose(p, 'a² + b²', 'Keyingi', 'Qayta joylang')
    await expect(slider(p, 'Vaqt')).toHaveValue('100')
    await choose(p, 'Teskari')
    await expect(slider(p, 'Vaqt')).toHaveValue('0')
  })
})
for (const [slug, stepId, params, answer, reason] of [
  ['pifagor', 'ladder', { a: 3, b: 4 }, '10', null],
  ['doira', 'diameter', { r: 3, n: 8 }, '16', null],
  ['trigonometriya', 'signs', { theta: 30 }, '(−, −)', '(−1, 0)'],
] as const)
  test('backup exercise ' + slug, async ({ page: p }) => {
    await p.goto('/')
    await p.evaluate(
      ({ slug, stepId, params }) =>
        localStorage.setItem(
          'visual-math:v1:' + slug,
          JSON.stringify({ version: 1, stepId, params, answers: {}, completed: false, updated: 1 }),
        ),
      { slug, stepId, params },
    )
    await p.reload()
    await p.goto('/#/dars/' + slug)
    if (slug === 'trigonometriya') await choose(p, '(+, +)', '(−, +)')
    else {
      await enter(p, '')
      await enter(p, 'no')
    }
    await choose(p, 'Yechimni ko‘rish')
    await expect(p.locator('svg [data-marker]')).toHaveCount(3)
    const steps = p.getByRole('list', { name: 'Yechim' }).getByRole('button')
    await steps.nth(1).click()
    await expect(steps.nth(1)).toHaveAttribute('aria-pressed', 'true')
    for (const text of slug === 'pifagor'
      ? ['c² = 5²', '= 13 m']
      : slug === 'doira'
        ? ['r = 10 ÷', 'S = π · 5²']
        : ['150° da nuqta yuqorida', '270° da nuqta markazdan']) {
      await expect(p.getByText(text)).toBeVisible()
    }
    if (slug === 'pifagor') await expect(p.locator('.sqrt .hide-tail svg')).toBeVisible()
    await choose(p, 'Yangi misolni yechish')
    if (slug === 'trigonometriya') await choose(p, answer)
    else await enter(p, answer)
    if (reason) await choose(p, reason)
    await finish(p)
  })
