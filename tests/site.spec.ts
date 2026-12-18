import { expect, test } from '@playwright/test'

const PAGES = [
  { path: '/', heading: "Hello, I’m Yeshey" },
  { path: '/projects', heading: 'Projects' },
  { path: '/library', heading: 'Library' },
  { path: '/collaborations', heading: 'Collaborations' },
  { path: '/profile', heading: 'My Profile' },
  { path: '/contact', heading: 'Have a project in mind?' },
]

for (const { path, heading } of PAGES) {
  test(`${path} loads cleanly and fits the screen`, async ({ page }) => {
    const problems: string[] = []
    page.on('pageerror', (error) => problems.push(error.message))
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(message.text())
    })
    await page.goto(path)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading)
    await page.waitForTimeout(2200)
    expect(problems).toEqual([])
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(overflow).toBeLessThanOrEqual(0)
  })
}

test('the logo leads home and is the icon and link preview', async ({ page, request }) => {
  await page.goto('/library')
  for (const selector of ['link[rel="icon"]', 'link[rel="apple-touch-icon"]', 'meta[property="og:image"]']) {
    const tag = page.locator(selector).first()
    const url = (await tag.getAttribute('href')) ?? (await tag.getAttribute('content')) ?? ''
    const { pathname, search } = new URL(url, page.url())
    expect((await request.get(pathname + search)).ok(), selector).toBe(true)
  }
  await expect(page.locator('.brand .logo')).toBeVisible()
  await page.locator('.brand .logo').click()
  await expect(page).toHaveURL('/')
})

test('the tabs move between pages', async ({ page }) => {
  await page.goto('/projects')
  const nav = page.getByRole('navigation', { name: 'Main' })
  for (const [tab, url] of [['Library', /library/], ['Collabs', /collaborations/], ['Profile', /profile/], ['Contact', /contact/]] as const) {
    await nav.getByRole('link', { name: tab }).click()
    await expect(page).toHaveURL(url)
    await expect(nav.getByRole('link', { name: tab })).toHaveAttribute('aria-current', 'page')
  }
})

test('the dashboard cards lead to their pages', async ({ page }) => {
  for (const [name, url] of [['Contact', /contact/], ['View projects', /projects/], ['View profile', /profile/]] as const) {
    await page.goto('/')
    await page.locator('.intro').waitFor({ state: 'detached' })
    await page.getByRole('main').getByRole('link', { name }).click()
    await expect(page).toHaveURL(url)
  }
})

test('projects can be filtered, listed and opened', async ({ page }) => {
  await page.goto('/projects')
  const items = page.getByRole('main').getByRole('listitem')
  await expect(items).toHaveCount(3)
  const filters = page.getByRole('group', { name: 'Filter projects' })
  await filters.getByRole('button', { name: /^Web Platform/ }).click()
  await expect(items).toHaveCount(2)
  await filters.getByRole('button', { name: /^All/ }).click()
  await page.getByRole('button', { name: 'List', exact: true }).click()

  const row = page.getByRole('button', { name: /Phudro Goenpa/ })
  await row.click()
  const dialog = page.getByRole('dialog', { name: 'Phudro Goenpa' })
  await expect(dialog.getByRole('link', { name: 'Visit website' })).toHaveAttribute('href', /heritage/)
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(row).toBeFocused()
})

test('a book opens its details', async ({ page }) => {
  await page.goto('/library')
  await page.getByRole('button', { name: 'Database Design' }).click()
  await expect(page.getByRole('dialog', { name: 'Database Design' })).toContainText('PostgreSQL')
})

test('the library shows certificates and competitions, or says they are coming', async ({ page }) => {
  await page.goto('/library')
  for (const name of ['Certificates', 'Competitions']) {
    const section = page.getByRole('region', { name })
    await section.scrollIntoViewIfNeeded()
    await expect(section.locator('.lib-card[data-scene] canvas')).toBeVisible({ timeout: 15_000 })
    const cards = section.getByRole('listitem')
    if (!(await cards.count())) {
      await expect(section).toContainText('coming soon')
      continue
    }
    const card = cards.first().getByRole('button')
    const title = (await card.getAttribute('aria-label')) ?? ''
    await card.click()
    await expect(page.getByRole('dialog', { name: title })).toBeVisible()
    await page.getByRole('button', { name: 'Close' }).click()
    await expect(card).toBeFocused()
  }
})

test('the map switches between Bhutan, Asia and the world', async ({ page }) => {
  await page.goto('/profile')
  const views = page.getByRole('group', { name: 'Map view' })
  const canvas = page.locator('.map canvas')
  await page.getByRole('button', { name: 'Links and settings' }).click()
  await page.getByRole('button', { name: 'Pause motion' }).click() // still frames can be compared
  const pictures = new Set<string>()
  for (const name of ['Bhutan', 'Asia', 'World']) {
    await views.getByRole('button', { name }).click()
    await expect(views.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true')
    pictures.add(await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL()))
  }
  expect(pictures.size).toBe(3)
})

test('the map steps through every experience with motion paused', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/profile')
  for (const title of ['Mebar Labs', 'AI4Tarayana Challenge', 'Computer Science Student']) {
    await page.getByRole('button', { name: 'Show next experience' }).click()
    await expect(page.locator('.map-info li[data-on="true"]')).toContainText(title)
  }
})

test('the profile card flips and keeps keyboard focus', async ({ page }) => {
  await page.goto('/profile')
  await page.getByRole('button', { name: 'What I care about' }).press('Enter')
  await expect(page.getByRole('button', { name: 'Flip back' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('button', { name: 'What I care about' })).toBeFocused()
})

test('the links menu opens, pauses motion and closes', async ({ page }) => {
  await page.goto('/contact')
  const button = page.getByRole('button', { name: 'Links and settings' })
  await button.click()
  await page.getByRole('button', { name: 'Pause motion' }).click()
  await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
  await expect(button).toBeFocused()
})

test('the contact form explains mistakes and keeps what was typed', async ({ page }) => {
  await page.goto('/contact')
  await page.getByLabel('Name').fill('Test Visitor')
  await page.getByLabel('Email').fill('not-an-email')
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByText('Please enter a valid email address.')).toBeVisible()
  await expect(page.getByText('Please enter your message.')).toBeVisible()
  await expect(page.getByLabel('Email')).toBeFocused()
  await expect(page.getByLabel('Name')).toHaveValue('Test Visitor')
})

test('the contact cards count, copy the address and confirm a sent message', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/contact')
  await page.getByRole('button', { name: 'Copy address' }).click()
  await expect(page.getByRole('button', { name: 'Copied' })).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('@')

  await page.getByLabel('Message').pressSequentially('Hello')
  await expect(page.getByText('5 / 2000')).toBeVisible()
  // the trap field answers "sent" without delivering anything
  await page.locator('#website').evaluate((field: HTMLInputElement) => { field.value = 'test' })
  await page.getByRole('button', { name: 'Send message' }).click()
  await expect(page.getByRole('heading', { name: 'Message sent' })).toBeVisible()
  await expect(page.locator('.sent')).toBeFocused()
})

test('reduced motion skips the arrival screen', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('.intro')).toBeHidden()
})

test('the console answers from the site, clears and gives focus back', async ({ page }) => {
  await page.goto('/')
  await page.locator('.intro').waitFor({ state: 'detached' })
  const wake = page.getByRole('button', { name: 'Wake the console' })
  await wake.click()
  const log = page.getByRole('log')
  const input = page.getByLabel('Ask about projects, tools or experience')

  await page.getByRole('button', { name: 'Show the projects' }).click()
  await expect(log).toContainText('Phudro Goenpa. Website, 2025.')
  for (const [question, reply] of [
    ['do you know postgresql?', 'PostgreSQL is in the toolbox.'],
    ['tell me about rigpel', 'tools for managing databases'],
    ['how can I email you', 'Send a message'],
    ['where do you live?', 'In Bhutan, where it is'],
    ['what do you care about?', 'Clean schemas'],
    ['what is your work experience?', 'Mebar Labs'],
    ['who made this site?', 'computer science student in Bhutan'],
    ['what is the weather', 'I only know what is on this site.'],
  ] as const) {
    await input.fill(question)
    await input.press('Enter')
    await expect(log).toContainText(reply)
  }
  await input.fill('clear')
  await input.press('Enter')
  await expect(log).not.toContainText('Rigpel')

  await page.getByRole('button', { name: 'Pause motion' }).click()
  await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible()

  await page.keyboard.press('Escape')
  await expect(log).toBeHidden()
  await expect(wake).toBeFocused()
})

test('a console answer can lead to another page', async ({ page }) => {
  await page.goto('/')
  await page.locator('.intro').waitFor({ state: 'detached' })
  await page.getByRole('button', { name: 'Wake the console' }).click()
  await page.getByRole('button', { name: 'Which tools?' }).click()
  await page.getByRole('link', { name: 'Search the toolbox' }).click()
  await expect(page).toHaveURL(/library#toolbox/)
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('a picture in the tunnel opens its project', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' }) // the pictures hold still
  await page.goto('/')
  await page.locator('.tunnel-cards > div').nth(1).evaluate((element: HTMLElement) => element.click())
  await expect(page.getByRole('dialog', { name: 'Lhakgay' })).toBeVisible()
})

test('the toolbox can be searched and filtered', async ({ page }) => {
  await page.goto('/library')
  const tools = page.locator('#toolbox').getByRole('listitem')
  await expect(tools).toHaveCount(15)
  await page.getByRole('searchbox', { name: 'Search the tools I use' }).fill('document')
  await expect(tools).toHaveCount(1)
  await expect(tools).toContainText('MongoDB')
  await page.getByRole('group', { name: 'Filter tools' }).getByRole('button', { name: 'Languages' }).click()
  await expect(page.getByText('No tools match.')).toBeVisible()
})

test('choosing a pass shows that collaboration, and old radar links still work', async ({ page }) => {
  await page.goto('/radar')
  await expect(page).toHaveURL(/collaborations/)
  const details = page.getByRole('region', { name: 'Who I work with' })
  await expect(details.getByRole('heading', { name: 'Mebar Labs' })).toBeVisible()
  await expect(details).toContainText('Tashi Tshering (leader)')
  const pass = page.getByRole('button', { name: /^Bhutan CTF 2026/ })
  await pass.press('Enter')
  await expect(pass).toHaveAttribute('aria-pressed', 'true')
  await expect(details.getByRole('heading', { name: 'Bhutan CTF 2026' })).toBeVisible()
})

test('the turntable can be dragged to the next collaboration', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/collaborations')
  const table = page.locator('.team-net[data-scene]')
  await table.waitFor()
  await page.waitForTimeout(2000) // it swings into place first
  const box = (await table.boundingBox())!
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2]
  await page.mouse.move(x, y)
  await page.mouse.down()
  await page.mouse.move(x - box.width * 0.35, y, { steps: 8 })
  await page.mouse.up()
  await expect(page.getByRole('button', { name: /^Mebar Labs/ })).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByRole('region', { name: 'Who I work with' }).getByRole('heading', { name: 'AI4Tarayana' })).toBeVisible()
})

test('the project list shows a picture under the mouse', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/projects')
  await page.getByRole('button', { name: 'List', exact: true }).click()
  await expect(page.locator('.peek')).toHaveAttribute('data-on', 'false')
  await page.getByRole('button', { name: 'Rigpel' }).hover()
  await expect(page.locator('.peek')).toHaveAttribute('data-on', 'true')
})

test('recent work opens from the profile', async ({ page }) => {
  await page.goto('/profile')
  const name = page.getByRole('region', { name: 'Recent work' }).getByRole('button', { name: 'Lhakgay' })
  await name.click()
  await expect(page.getByRole('dialog', { name: 'Lhakgay' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(name).toBeFocused()
})

test('a dialog closes from its backdrop, but not from a drag that starts inside', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/library')
  await page.getByRole('button', { name: 'Database Design' }).click()
  const dialog = page.getByRole('dialog')
  const box = (await dialog.getByText('I design clean').boundingBox())!
  await page.mouse.move(box.x + 20, box.y + 8)
  await page.mouse.down()
  await page.mouse.move(40, 400, { steps: 4 })
  await page.mouse.up()
  await expect(dialog).toBeVisible()
  await page.mouse.click(40, 400)
  await expect(dialog).toBeHidden()
})

test('controls answer to the mouse and to being pressed', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  const style = (selector: string, name: 'translate' | 'scale' | 'rotate' | 'opacity') =>
    page.locator(selector).first().evaluate((element, key) => getComputedStyle(element)[key], name)

  await page.goto('/projects')
  await page.getByRole('button', { name: /^Website/ }).hover()
  await expect.poll(() => style('.chip:nth-child(2)', 'translate')).toBe('0px -2px')
  await page.mouse.down()
  await expect.poll(() => style('.chip:nth-child(2)', 'scale')).toBe('0.97')
  await page.mouse.up()
  await page.locator('.pcard').first().hover()
  await expect.poll(() => style('.pcard', 'translate')).toBe('0px -4px')
  await expect.poll(() => style('.pcard-more', 'opacity')).toBe('1')

  // with motion off nothing moves, but the hint still shows
  await page.getByRole('button', { name: 'Links and settings' }).click()
  await page.getByRole('button', { name: 'Pause motion' }).click()
  await page.locator('.pcard').first().hover()
  await expect.poll(() => style('.pcard', 'translate')).toBe('none')
  expect(await style('.pcard-more', 'opacity')).toBe('1')
})

test('a slow press anywhere on a card still opens it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  const corner = { position: { x: 12, y: 12 }, delay: 300 }
  await page.goto('/projects')
  await page.locator('.pcard').first().click(corner)
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.goto('/profile')
  await page.locator('.recent li').first().click(corner)
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.goto('/')
  await page.locator('.intro').waitFor({ state: 'detached' })
  await page.locator('.hello').click(corner)
  await expect(page.getByRole('dialog', { name: 'Y3N0 console' })).toBeVisible()
})

test('a tunnel picture slows down and is named under the mouse', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/')
  await page.locator('.intro').waitFor({ state: 'detached' })
  // find a picture that is really on top at its own middle, as it would be for a visitor
  const find = () =>
    page.evaluate(() => {
      for (const picture of document.querySelectorAll<HTMLElement>('.tunnel-cards > div')) {
        const box = picture.getBoundingClientRect()
        const x = box.x + box.width / 2
        const y = box.y + box.height / 2
        if (Number(picture.style.opacity) > 0.7 && box.width > 60 && box.width < 200 && document.elementFromPoint(x, y)?.closest('.tunnel-cards > div') === picture) return { x, y }
      }
      return null
    })
  await expect.poll(find).not.toBeNull()
  const spot = (await find())!
  await page.mouse.move(spot.x, spot.y)
  const picture = page.locator('.tunnel-cards > div:hover')
  await expect(picture).toHaveCount(1)
  await page.waitForTimeout(1500)
  const width = async () => (await picture.boundingBox())!.width
  const before = await width()
  await page.waitForTimeout(500)
  expect((await width()) - before).toBeLessThan(6)
  await page.mouse.down()
  await page.mouse.up()
  await expect(page.getByRole('dialog')).toBeVisible()
})
