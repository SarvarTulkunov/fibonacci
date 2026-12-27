import { test, expect, type Page } from '@playwright/test'
const click = (p: Page, name: string) => p.getByRole('button', { name, exact: true }).click()
const go = (p: Page, name: string) => p.getByRole('link', { name, exact: true }).first().click()
const sets = [
  {
    slug: 'pifagor',
    keys: ['c tomoni', 17, 8, 30, '5√2 sm', 11],
    checks: ['Yo‘q', '6', '4 marta', '√(100 − 64)'],
  },
  {
    slug: 'doira',
    keys: [0.9, 36, '14π m', 18, 2.25, 11],
    checks: ['Uzunlikni', '9', 'Qisqaroq', '6 m'],
  },
  {
    slug: 'trigonometriya',
    keys: ['(0, 1)', 0.5, '(−, −)', 1, -0.8, 12],
    checks: ['12 m', 'Kosinus', '1', '19 m'],
  },
]
async function answer(p: Page, v: string | number) {
  if (typeof v === 'number') await p.getByRole('textbox').fill(String(v).replace('.', ','))
  else await click(p, v)
  await click(p, 'Tekshirish')
}
async function inspect(p: Page, name: string, engine: string) {
  const width = p.viewportSize()!.width
  const outside = await p.evaluate(async () => {
    await document.fonts.ready
    const errors: string[] = []
    if (document.documentElement.scrollWidth > innerWidth) errors.push('horizontal overflow')
    for (const e of document.querySelectorAll(
      'main button, main a, main input, .katex, svg[role=img] text, svg[role=img] + div span',
    )) {
      const box = e.getBoundingClientRect()
      if (!box.width) continue
      if (box.left < -0.5 || box.right > innerWidth + 0.5) errors.push(e.outerHTML.slice(0, 100))
      if (e.matches('button,a,input') && (box.height < 43.9 || box.width < 43.9))
        errors.push('small ' + e.outerHTML.slice(0, 100))
    }
    for (const root of document.querySelectorAll('main .sqrt')) {
      const width = root.getBoundingClientRect().width
      const bar = root.querySelector('.hide-tail svg')?.getBoundingClientRect()
      if (!bar || !bar.height || bar.width < width - 1)
        errors.push('Incomplete radical: ' + root.textContent)
    }
    return errors
  })
  expect(outside, name).toEqual([])
  if (process.env.CAPTURE && engine === 'chromium' && [360, 1440].includes(width)) {
    await p.mouse.move(0, 0)
    await p.evaluate(() => window.scrollTo(0, 0))
    await p.screenshot({
      path: 'screenshots/' + name + '-' + width + '.png',
      fullPage: true,
      animations: 'disabled',
    })
  }
}
test.beforeEach(({ page }) => {
  page.on('pageerror', (err) => {
    throw err
  })
  page.on('console', (msg) => {
    if (msg.type() === 'error') throw new Error(msg.text())
  })
})
for (const { slug, keys, checks } of sets)
  for (const [width, height] of [
    [360, 800],
    [1440, 900],
  ]) {
    test('reader and practice ' + slug + ' ' + width, async ({ page: p, browserName }) => {
      test.setTimeout(90000)
      await p.setViewportSize({ width, height })
      await p.emulateMedia({ reducedMotion: 'reduce' })
      await p.goto('/')
      await p
        .locator('a[href="#/mavzu/' + slug + '"]')
        .last()
        .click()
      for (let i = 0; i < 4; i++) {
        await expect(
          p.locator(i === 3 ? 'main article ol .katex' : 'main article div > .katex'),
        ).toHaveCount(i === 3 ? 3 : 1)
        if (i === 3) {
          const example = p.locator('article')
          await expect(example.getByRole('list', { name: 'Yechim' }).getByRole('listitem')).toHaveCount(
            3,
          )
          await expect(example.getByRole('button')).toHaveCount(3)
          await expect(example.locator('svg [data-marker]')).toHaveCount(3)
          const labels =
            slug === 'pifagor'
              ? ['a = 5 m', 'b = 12 m', 'c = 13 m']
              : slug === 'doira'
                ? ['C = 10π m', 'r = 5 m', 'S = 25π m²']
                : ['30°', '150°', '210°', '17 m', '7 m']
          for (const label of labels)
            await expect(example.getByText(label, { exact: true })).toBeVisible()
        }
        if (slug === 'pifagor' && i === 3)
          await expect(p.locator('section button .sqrt')).toHaveCount(2)
        await inspect(p, slug + '-read-' + (i + 1), browserName)
        if (i === 0 && slug === 'pifagor') {
          await click(p, 'Qisqa yo‘l')
          await expect(p.getByText('10 m', { exact: true })).toBeVisible()
        }
        if (i === 1 && slug === 'doira') {
          const slider = p.getByRole('slider', { name: 'Radius', exact: true })
          const input = p.getByRole('textbox', { name: 'Radius qiymati' })
          const pool = p.locator('svg[role=img]')
          await expect(slider).toHaveAttribute('step', 'any')
          await slider.press('Home')
          await expect(slider).toHaveValue('1')
          await slider.press('End')
          await expect(slider).toHaveValue('6')
          await slider.click({ position: { x: 52, y: 20 } })
          expect(Number.isInteger(Number(await slider.inputValue()))).toBe(false)
          await input.click()
          await p.keyboard.type('3.14159')
          await expect(slider).toHaveValue('3.14159')
          await input.fill('7')
          await expect(input).toHaveAttribute('aria-invalid', 'true')
          await expect(slider).toHaveValue('3.14159')
          await input.fill('2,75')
          await expect(slider).toHaveValue('2.75')
          await expect(pool.locator('circle[fill="url(#water)"]')).toHaveAttribute('r', '60.5')
          await expect(pool.getByText('d = 5,5 m')).toBeVisible()
          await expect(pool.getByText('S = 7,5625π m²')).toBeVisible()
          await expect(p.getByText(/Aylana uzunligi ≈ 17,28 m, doira yuzi ≈ 23,76 m²/)).toBeVisible()
          await input.press('Enter')
          await inspect(p, 'doira-radius', browserName)
          await click(p, 'π ni o‘lchang')
          await expect(pool.getByText('Diametr = 5,5 m')).toBeVisible()
          await click(p, 'Dumalating')
          await expect(p.getByText('C ÷ d = π ≈ 3,14159')).toBeVisible()
          await inspect(p, 'pi', browserName)
          await click(p, 'Radiusni tanlang')
          await expect(input).toHaveValue('2,75')
        }
        if (i === 2) {
          await click(
            p,
            slug === 'doira'
              ? 'Bo‘laklarni tering'
              : slug === 'pifagor'
                ? 'Qayta joylang'
                : 'Aylantiring',
          )
        }
        const quick = p.getByRole('region', { name: 'O‘zingizni sinab ko‘ring' })
        await expect(quick.getByRole('img')).toHaveCount(0)
        const incorrect = quick.getByRole('button').filter({ hasNotText: checks[i] }).first()
        await incorrect.click()
        await expect(quick.getByRole('status')).toContainText('Yana o‘ylab ko‘ring.')
        await expect(quick.getByRole('img')).toBeVisible()
        await quick.getByRole('button', { name: checks[i], exact: true }).click()
        await expect(p.getByText(/^To‘g‘ri!/)).toBeVisible()
        await expect(quick.getByRole('status').locator('.katex')).toBeVisible()
        await inspect(p, slug + '-quick-' + (i + 1), browserName)
        if (i === 1) {
          await p.reload()
          await expect(p.locator('nav [aria-current=step]')).toContainText(
            ['Kvadratlar', 'Radius', 'Koordinatalar'][sets.findIndex((t) => t.slug === slug)],
          )
        }
        if (i < 3) await click(p, 'Keyingi bo‘lim')
      }
      await go(p, 'Mashq qilish')
      for (const [j, key] of keys.entries()) {
        await expect(p.locator('form')).toBeVisible()
        await inspect(p, slug + '-practice-' + (j + 1), browserName)
        if (j === 1) {
          await p.getByRole('textbox').fill('1e3')
          await expect(p.getByRole('textbox')).toHaveValue('')
          await answer(p, 12345)
          await expect(p.getByText(/Yana urinib/)).toBeVisible()
          await p.reload()
          await expect(p.getByRole('textbox')).toHaveValue('12345')
        }
        if (j === 2) await click(p, 'Ishora')
        if (j === 3) {
          await click(p, 'Yechimni ko‘rish')
          await expect(p.getByText('Yechim', { exact: true })).toBeVisible()
        } else {
          await answer(p, key)
          await expect(p.getByText(/^To‘g‘ri!/)).toBeVisible()
        }
        if (slug === 'pifagor' && j === 5) {
          await expect(p.getByText('H = 11 m')).toBeVisible()
          await expect(p.getByText('H = 6 + 5 = 11 m')).toBeVisible()
        }
        const solution = p.getByRole('region', { name: 'Yechim' })
        await expect(solution.getByRole('listitem')).toHaveCount(3)
        await expect(p.locator('svg[role=img] [data-draw]').first()).toBeAttached()
        if (j === 4 && slug !== 'doira') {
          const roots = solution.locator('msqrt')
          if (slug === 'trigonometriya') {
            await expect(roots).toHaveText('0,64')
          } else {
            await expect(roots).toHaveText(['25⋅2', '2'])
            await expect(p.locator('svg g[aria-label="c = 5√2 sm"] path')).toBeVisible()
          }
        }
        if (j === 3) {
          const label =
            slug === 'pifagor' ? 'c = 30 sm' : slug === 'doira' ? 'd = 18 dm' : 'sin 810° = sin 90° = 1'
          await expect(p.locator('svg[role=img]').getByText(label, { exact: true })).toBeVisible()
        }
        await expect(p.locator('svg [data-marker]')).toHaveCount(3)
        await inspect(p, slug + '-solution-' + (j + 1), browserName)
        const step = solution.getByRole('button').nth(1)
        await step.click()
        await p.mouse.move(0, 0)
        await expect(step).toHaveAttribute('aria-pressed', 'true')
        await expect(p.locator('article')).toHaveAttribute('data-highlight', '2')
        await expect(p.locator('svg [data-step="1"]').first()).toHaveCSS('opacity', '0.44')
        await expect(p.locator('svg [data-step="2"]').first()).toHaveCSS('opacity', '1')
        await step.click()
        await expect(step).toHaveAttribute('aria-pressed', 'false')
        await click(p, j === keys.length - 1 ? 'Natijani ko‘rish' : 'Keyingi mashq')
      }
      await expect(p.getByText('6 ta mashqdan 3 tasini')).toBeVisible()
      const rows = p.getByRole('list', { name: 'Mashq natijalari' }).getByRole('button')
      await expect(rows).toHaveCount(6)
      await inspect(p, slug + '-result', browserName)
      // A chosen exercise is fresh and can be left without affecting the report.
      const third = rows.nth(2)
      await expect(third).toHaveAccessibleName(/^3-mashq.*Ishora bilan/)
      await third.press('Enter')
      await expect(p.getByText('3-mashq', { exact: true })).toBeVisible()
      await expect(p.getByRole('button', { name: 'Ishora', exact: true })).toBeVisible()
      await expect(p.getByRole('region', { name: 'Yechim' })).toHaveCount(0)
      await inspect(p, slug + '-retry-3', browserName)
      await click(p, 'Natijalarga qaytish')
      await expect(third).toBeFocused()
      await expect(third).toHaveAccessibleName(/^3-mashq.*Ishora bilan/)
      await click(p, 'Takrorlash (3)')
      for (const j of [1, 2, 3]) {
        await answer(p, keys[j])
        await click(p, j === 3 ? 'Natijani ko‘rish' : 'Keyingi mashq')
      }
      await expect(p.locator('header')).toContainText('1 / 3')
      await expect(rows).toHaveCount(6)
      await expect(rows.filter({ hasText: 'Mustaqil' })).toHaveCount(6)
      await expect(p.getByText('Takrorlash (3)')).toHaveCount(0)
      await click(p, 'Barchasini qayta yechish')
      await expect(p.getByText('1 / 6 mashq')).toBeVisible()
    })
  }
test('motion links height, angle and trace on a phone and tablet', async ({ page: p, browserName }) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.goto('/#/mavzu/trigonometriya')
  await click(p, 'Aylantiring')
  await expect(p.getByRole('slider')).not.toHaveValue('30')
  await click(p, 'Pauza')
  await p.getByRole('slider').press('Home')
  await expect(p.locator('svg[role=img]').getByText('12 m', { exact: true })).toHaveCount(2)
  await inspect(p, 'wheel', browserName)
  await click(p, 'Keyingi bo‘lim')
  await click(p, 'Keyingi bo‘lim')
  await p.setViewportSize({ width: 768, height: 1024 })
  await click(p, 'Aylantiring')
  const trace = p.locator('clipPath rect')
  await expect(trace).not.toHaveAttribute('width', '0')
  await p.getByRole('slider').press('End')
  await expect(trace).toHaveAttribute('width', '288')
  await p.getByRole('slider').press('ArrowLeft')
  await expect(p.getByRole('slider')).toHaveValue('359')
  await inspect(p, 'wave', browserName)
})
test('practice and reader have independent bookmarks', async ({ page: p }) => {
  await p.goto('/#/mavzu/pifagor')
  await click(p, 'Keyingi bo‘lim')
  await go(p, 'Mashqlar')
  await answer(p, 'c tomoni')
  await click(p, 'Keyingi mashq')
  await go(p, 'Barcha darslar')
  await p.locator('section a').click()
  await expect(p.getByText('2 / 6 mashq')).toBeVisible()
  await go(p, 'O‘rganish')
  await expect(p.locator('nav [aria-current=step]')).toContainText('Kvadratlar')
  await go(p, 'Tajriba')
  await expect(p.getByRole('heading', { name: 'Eng uzun tomon necha birlik?' })).toBeVisible()
})

test('Ferris wheel shows a full turn minus 30 degrees and links height to the solution', async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 390, height: 844 })
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  await p.goto('/')
  await p.evaluate(() =>
    localStorage.setItem(
      'visual-math:v1:trigonometriya:mashq',
      JSON.stringify({ order: [5], mastered: [], current: 0, attempts: {} }),
    ),
  )
  await p.reload()
  await p.goto('/#/mashq/trigonometriya')
  const board = p.getByRole('img', { name: /Charxpalak/ })
  const slider = p.getByRole('slider', { name: 'Kabinaning burilish burchagi' })
  const cabin = board.locator('[data-cabin]')
  await expect(board.getByText('h = ?')).toBeVisible()
  await expect(board.locator('[data-marker]')).toHaveCount(0)
  await expect(slider).toHaveValue('330')
  await slider.press('Home')
  await expect(cabin).toHaveAttribute('cx', '320')
  await expect(cabin).toHaveAttribute('cy', '164')
  await click(p, 'Davom etish')
  await expect.poll(async () => Number(await slider.inputValue())).toBeGreaterThan(12)
  await click(p, 'Pauza')
  expect(Number(await cabin.getAttribute('cy'))).toBeLessThan(164)
  await click(p, 'Oxirgi holat')
  await expect(slider).toHaveValue('330')
  expect(Number(await cabin.getAttribute('cy'))).toBeCloseTo(219)
  await click(p, 'Yechimni ko‘rish')
  for (const label of ['18 m', 'r = 12 m', '30°', '6 m', '12 m'])
    await expect(board.getByText(label, { exact: true })).toBeVisible()
  await slider.press('Home')
  await slider.evaluate((e) => {
    const slider = e as HTMLInputElement
    slider.valueAsNumber = 90
    slider.dispatchEvent(new Event('input', { bubbles: true }))
  })
  await expect(slider).toHaveValue('90')
  await expect(board.getByText('30 m')).toBeVisible()
  const step = p.getByRole('region', { name: 'Yechim' }).getByRole('button').nth(2)
  await step.focus()
  await step.press('Enter')
  await expect(slider).toHaveValue('330')
  await expect(step).toHaveAttribute('aria-pressed', 'true')
  await expect(board.getByText('6 m', { exact: true })).toBeVisible()
  await p.emulateMedia({ reducedMotion: 'reduce' })
  await p.reload()
  await click(p, 'Boshlang‘ich holat')
  await expect(slider).toHaveValue('0')
  await click(p, 'Oxirgi holat')
  await expect(slider).toHaveValue('330')
})

test.describe('individual review from the report', () => {
  test.use({ viewport: { width: 360, height: 800 }, hasTouch: true })
  test('tapping exercise 3 keeps the other five results and updates the best result', async ({
    page: p,
  }) => {
    await p.goto('/')
    await p.evaluate(() => {
      const order = [0, 1, 2, 3, 4, 5]
      const attempts = Object.fromEntries(
        order.map((id) => [
          id,
          { value: id === 0 ? '(0, 1)' : '', mistake: false, hint: false, shown: id !== 0, done: true },
        ]),
      )
      localStorage.setItem(
        'visual-math:v1:trigonometriya:mashq',
        JSON.stringify({ order, mastered: [0], current: 6, attempts }),
      )
    })
    await p.reload()
    await p.goto('/#/mashq/trigonometriya')
    const rows = p.getByRole('list', { name: 'Mashq natijalari' }).getByRole('button')
    const third = rows.nth(2)
    await expect(third).toHaveAccessibleName(/^3-mashq.*Chorak va ishora.*Yechim ko‘rildi/)
    const before = await rows.allTextContents()
    await third.tap()
    await p.reload()
    await expect(p.getByRole('heading', { name: /240°/ })).toBeVisible()
    await expect(p.locator('form [aria-pressed=true]')).toHaveCount(0)
    await answer(p, '(−, −)')
    await expect(p.getByRole('region', { name: 'Yechim' })).toBeVisible()
    await expect(p.getByRole('button', { name: 'Keyingi mashq' })).toHaveCount(0)
    await click(p, 'Natijalarga qaytish')
    await expect(third).toBeFocused()
    await expect(third).toHaveAccessibleName(/^3-mashq.*Mustaqil/)
    await expect(p.getByRole('button', { name: 'Takrorlash (4)' })).toBeVisible()
    await p.reload()
    await expect(rows).toHaveCount(6)
    expect((await rows.allTextContents()).filter((_, i) => i !== 2)).toEqual(
      before.filter((_, i) => i !== 2),
    )
    await third.tap()
    await click(p, 'Yechimni ko‘rish')
    await click(p, 'Natijalarga qaytish')
    await expect(third).toHaveAccessibleName(/^3-mashq.*Mustaqil/)
    await rows.nth(5).tap()
    await expect(p.getByRole('slider', { name: 'Kabinaning burilish burchagi' })).toBeVisible()
    await p.getByRole('textbox').fill('13')
    await click(p, 'Tekshirish')
    await p.reload()
    await expect(p.getByRole('textbox')).toHaveValue('13')
    await click(p, 'Natijalarga qaytish')
    await expect(rows.nth(5)).toHaveAccessibleName(/^6-mashq.*Charxpalak.*Yechim ko‘rildi/)
  })
})
