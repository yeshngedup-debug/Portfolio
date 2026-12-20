import { expect, test, type Page } from '@playwright/test'

const PAGES = [
  { path: '/', heading: "Hello, I’m Yeshey. I study cybersecurity and design interfaces." },
  { path: '/projects', heading: 'Projects' },
  { path: '/library', heading: 'Library' },
  { path: '/collaborations', heading: 'Collaborations' },
  { path: '/profile', heading: 'Yeshey Ngedup' },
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
  for (const [name, url] of [['Start a project', /contact/], ['Third place', /library#competitions/], ['four events', /collaborations/], ['All projects', /projects/], ['More about me', /profile/]] as const) {
    await page.goto('/')
    await page.getByRole('main').getByRole('link', { name }).first().click()
    await expect(page).toHaveURL(url)
  }
})

test('asking about a service starts the message, and unknown ones are ignored', async ({ page, isMobile }) => {
  await page.goto('/')
  if (!isMobile) await page.getByRole('button', { name: 'Cybersecurity' }).click() // opens its words
  await page.getByRole('link', { name: 'Ask about this: Cybersecurity' }).click()
  await expect(page.getByLabel('Message')).toHaveValue('Hello Yeshey, I would like to talk about Cybersecurity. ')
  await page.goto('/contact?about=Something%20else')
  await expect(page.getByText('0 / 2000')).toBeVisible()
  await expect(page.getByLabel('Message')).toHaveValue('')
})

test('a service picked on the form writes the first line, but never over your own words', async ({ page }) => {
  await page.goto('/contact')
  const needs = page.getByRole('group', { name: 'What is it about?' })
  const message = page.getByLabel('Message')
  await needs.getByRole('button', { name: 'Backend & Databases' }).click()
  await expect(message).toHaveValue('Hello Yeshey, I would like to talk about Backend & Databases. ')
  await expect(message).toBeFocused()
  await needs.getByRole('button', { name: 'Cybersecurity' }).click()
  await expect(message).toHaveValue('Hello Yeshey, I would like to talk about Cybersecurity. ')
  await message.fill('My own words')
  await needs.getByRole('button', { name: 'UI/UX & Slides' }).click()
  await expect(message).toHaveValue('My own words')
})

test('every page leads on to the contact page', async ({ page }) => {
  for (const path of ['/projects', '/library', '/collaborations', '/profile']) {
    await page.goto(path)
    await page.getByRole('link', { name: 'Start a project' }).click()
    await expect(page).toHaveURL(/contact/)
  }
  await page.goto('/nowhere')
  await page.getByRole('main').getByRole('link', { name: 'See the projects' }).click()
  await expect(page).toHaveURL(/projects/)
})

/** Waits until the page has stopped scrolling by itself. */
const settled = (page: Page) =>
  expect(async () => {
    const before = await page.evaluate(() => window.scrollY)
    await page.waitForTimeout(250)
    expect(await page.evaluate(() => window.scrollY)).toBe(before)
  }).toPass()

test('scrolling goes from one project to the next, and a name goes straight there', async ({ page }) => {
  await page.goto('/projects')
  const items = page.locator('.wall-item')
  await expect(items).toHaveCount(4)
  await expect(items.nth(0)).toHaveAttribute('data-on', 'true')
  await page.getByRole('button', { name: 'Lhakgay' }).click()
  await expect(items.nth(2)).toHaveAttribute('data-on', 'true')
  await expect(page.getByText('third place out of 24 teams')).toBeInViewport()
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await expect(items.nth(0)).toHaveAttribute('data-on', 'true')
  await expect(page.getByRole('link', { name: 'Visit site' }).first()).toHaveAttribute('href', /heritage/)
})

test('the same tiles show a site on a computer and on a phone', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('button', { name: 'YPC' }).click()
  const sizes = page.getByRole('group', { name: 'YPC, screen size' })
  await expect(sizes.getByRole('button', { name: 'Computer' })).toHaveAttribute('aria-pressed', 'true')
  await settled(page)
  await sizes.getByRole('button', { name: 'Phone' }).click()
  await expect(sizes.getByRole('button', { name: 'Phone' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('.wall-item').nth(1)).toHaveAttribute('data-on', 'true')
})

test('with motion off the projects can still be picked', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/projects')
  await page.getByRole('button', { name: 'YPC' }).click()
  await page.getByRole('group', { name: 'YPC, screen size' }).getByRole('button', { name: 'Phone' }).click()
  await expect(page.locator('.wall-flat')).toHaveAttribute('data-shape', 'tall')
})

test('a book on the shelf opens where it can be read', async ({ page }) => {
  await page.goto('/library')
  const book = page.getByRole('button', { name: 'Backend & Databases' })
  await page.locator('.reading-stage[data-scene] canvas').waitFor()
  await book.click()
  await expect(book).toHaveAttribute('aria-pressed', 'true')
  const open = page.getByRole('region', { name: 'The open book' }).getByRole('article').filter({ has: page.getByRole('heading', { name: 'Backend & Databases' }) })
  await expect(open).toBeInViewport()
  await expect(open).toContainText('PostgreSQL')
})

test('scrolling takes the books down one after the other', async ({ page }) => {
  await page.goto('/library')
  const books = page.locator('.books')
  for (const [i, name] of [[1, 'Cybersecurity'], [6, 'AI4Tarayana Challenge'], [3, 'Languages']] as const) {
    await expect(async () => {
      await books.evaluate((element, at) => {
        const pinned = element.getAttribute('data-pinned') === 'true'
        const mark = element.querySelectorAll(pinned ? '.step-mark' : '.reading-text article')[at]!.getBoundingClientRect()
        window.scrollTo(0, window.scrollY + mark.top - (pinned ? 60 - mark.height / 2 : 380))
      }, i)
      await expect(books.locator('.book[aria-pressed="true"]')).toHaveAccessibleName(name, { timeout: 1500 })
    }).toPass()
  }
})

test('a link to the competitions opens that book', async ({ page }) => {
  await page.goto('/library#competitions')
  await expect(page.getByRole('button', { name: 'AI4Tarayana Challenge' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('heading', { name: 'AI4Tarayana Challenge' })).toBeInViewport()
})

test('the library shows certificates and competitions, or says they will come', async ({ page }) => {
  await page.goto('/library')
  for (const name of ['Certificates', 'Competitions']) {
    const section = page.getByRole('region', { name })
    if (await section.getByRole('listitem').count()) await expect(section.getByRole('button').first()).toBeVisible()
    else await expect(section).toContainText('will be added here')
  }
})

test('the map switches between Bhutan, Asia and the world', async ({ page }) => {
  await page.goto('/profile')
  const views = page.getByRole('group', { name: 'Map view' })
  const canvas = page.locator('.place-card canvas')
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

test('scrolling goes into the map, down to my college', async ({ page, isMobile }) => {
  await page.goto('/profile')
  const map = page.getByRole('region', { name: 'Where I am' })
  const view = map.locator('[aria-pressed="true"]')
  for (const title of ['Cybersecurity Student', 'Mebar Labs', 'AI4Tarayana Challenge']) await expect(map.getByText(title, { exact: true })).toBeAttached()
  await expect(view).toHaveText('World')
  // to the end of the part that holds still, or past the card on a phone
  await expect(async () => {
    await map.evaluate((element, phone) => window.scrollTo(0, window.scrollY + element.getBoundingClientRect().top + (phone ? 0 : element.clientHeight - window.innerHeight)), isMobile)
    await expect(view).toHaveText('Bhutan', { timeout: 2000 })
  }).toPass()
})

test('the badge turns over for a button, a tap, and the part about what I care about', async ({ page, isMobile }) => {
  await page.goto('/profile')
  const button = page.getByRole('button', { name: 'Turn it over' })
  await button.press('Enter')
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await expect(button).toBeFocused()
  const stage = page.locator('.badge-stage')
  const { width, height } = (await stage.boundingBox())!
  await page.waitForTimeout(1500) // it hangs still again
  await stage.click({ position: { x: width / 2, y: height * 0.5 } })
  await expect(button).toHaveAttribute('aria-pressed', 'false')
  if (isMobile) return // the badge is out of sight by then
  await page.getByText('Clean schemas').evaluate((element) => element.scrollIntoView({ block: 'center' }))
  await expect(button).toHaveAttribute('aria-pressed', 'true')
})

test('the badge can be pulled about without turning over', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/profile')
  const stage = page.locator('.badge-stage[data-scene]')
  const { x, y, width, height } = (await stage.boundingBox())!
  await page.waitForTimeout(1500)
  await page.mouse.move(x + width / 2, y + height / 2)
  await page.mouse.down()
  await page.mouse.move(x + width / 2 + 120, y + height / 2, { steps: 6 })
  await expect(stage).toHaveCSS('cursor', 'grabbing')
  await page.mouse.up()
  await expect(page.getByRole('button', { name: 'Turn it over' })).toHaveAttribute('aria-pressed', 'false')
})

test('scrolling types my name into the fingerprint until someone else types', async ({ page }) => {
  await page.goto('/profile')
  const field = page.getByLabel('Type something')
  await expect.poll(() => field.inputValue()).toBe('Y')
  await expect(async () => {
    await page.locator('.fingerprint').evaluate((element) => element.scrollIntoView({ block: 'start' }))
    await expect(field).toHaveValue('Yeshey Ngedup', { timeout: 1000 })
  }).toPass()
  await field.fill('mine')
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)
  await expect(field).toHaveValue('mine')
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
  // a mistake that is being corrected is no longer pointed at
  await page.getByLabel('Email').fill('visitor@example.com')
  await expect(page.getByText('Please enter a valid email address.')).toHaveCount(0)
  await expect(page.getByText('Please enter your message.')).toBeVisible()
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
  // the envelope beside it is closed, in view, and can be turned
  await expect(page.locator('.letter-stage')).toHaveAttribute('data-post', 'sent')
  await expect(page.locator('.letter-stage')).toBeInViewport({ ratio: 0.9 })
  await expect(page.locator('.letter-canvas')).toBeVisible()
  await page.getByRole('button', { name: 'Turn it round' }).click()
})

test('the console answers from the site, clears and gives focus back', async ({ page }) => {
  await page.goto('/')
  const wake = page.getByRole('button', { name: 'Wake the console' })
  await wake.click()
  const log = page.getByRole('log')
  const input = page.getByLabel('Ask about projects, tools or experience')

  await page.getByRole('button', { name: 'Show the projects' }).click()
  await expect(log).toContainText('Phudro Goenpa Website, 2025')
  for (const [question, reply] of [
    ['do you know postgresql?', 'PostgreSQL is in the toolbox.'],
    ['tell me about rigpel', 'tools for managing databases'],
    ['how can I email you', 'Send a message'],
    ['where do you live?', 'In Bhutan, where it is'],
    ['what do you care about?', 'Clean schemas'],
    ['what is your work experience?', 'Mebar Labs'],
    ['who made this site?', 'cybersecurity student at GCIT'],
    ['who is in zerodays?', 'Yonten Choden'],
    ['did you win anything?', 'Third place'],
    ['can you cook?', 'I only know what is on this site.'],
    ['what is the weather', 'I only know what is on this site.'],
  ] as const) {
    await input.fill(question)
    await input.press('Enter')
    await expect(log).toContainText(reply)
  }
  // a row asks about itself, and the arrow key brings the question back
  await input.fill('projects')
  await input.press('Enter')
  await log.getByRole('button', { name: 'Lhakgay' }).last().click()
  await expect(log).toContainText('AI reading app')
  await input.press('ArrowUp')
  await expect(input).toHaveValue('Lhakgay')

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
  await page.getByRole('button', { name: 'Wake the console' }).click()
  await page.getByRole('button', { name: 'Which tools?' }).click()
  await page.getByRole('link', { name: 'Search the toolbox' }).click()
  await expect(page).toHaveURL(/library#toolbox/)
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('the dashboard links to the live site, its code and GitHub', async ({ page }) => {
  await page.goto('/')
  const card = page.getByRole('region', { name: 'Work' })
  await expect(card.getByRole('link', { name: 'Visit site' })).toHaveAttribute('href', /^https:/)
  await expect(card.getByRole('link', { name: 'See the code' })).toHaveAttribute('href', /github\.com/)
  await expect(page.locator('.code').getByRole('link', { name: 'See all on GitHub' })).toBeVisible()
})

test('a link to the toolbox lands on it', async ({ page }) => {
  await page.goto('/library#toolbox')
  await expect(page.getByRole('heading', { name: 'Toolbox' })).toBeInViewport()
  await page.waitForTimeout(1000)
  await expect(page.getByRole('heading', { name: 'Toolbox' })).toBeInViewport()
})

test('the toolbox shows the logo of the tool that is pointed at', async ({ page, isMobile }) => {
  await page.goto('/library#toolbox')
  const on = page.locator('#toolbox li[data-on="true"]')
  const picture = () => page.locator('.finder-display').evaluate((canvas) => (canvas as HTMLCanvasElement).toDataURL())
  await page.waitForTimeout(2500)
  const first = await picture()
  if (isMobile) await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  else await page.locator('#toolbox').getByRole('listitem').last().hover()
  await expect(on).toHaveCount(1)
  await expect(on.getByRole('link')).toHaveAccessibleName('Cisco Packet Tracer')
  await expect(async () => expect(await picture()).not.toBe(first)).toPass()
})

test('the toolbox can be searched and filtered', async ({ page }) => {
  await page.goto('/library')
  const tools = page.locator('#toolbox').getByRole('listitem')
  await expect(tools).toHaveCount(14)
  await page.getByRole('searchbox', { name: 'Search the tools I use' }).fill('document')
  await expect(tools).toHaveCount(1)
  await expect(tools.getByRole('link', { name: 'MongoDB' })).toBeVisible()
  // the letters have flipped to it
  await expect(tools.locator('.flaps')).toHaveText(/^MongoDB\s*$/)
  await page.getByRole('group', { name: 'Filter tools' }).getByRole('button', { name: 'Languages' }).click()
  await expect(page.getByText('No tools match.')).toBeVisible()
})

test('choosing a garment shows that collaboration, and old radar links still work', async ({ page, isMobile }) => {
  await page.goto('/radar')
  await expect(page).toHaveURL(/collaborations/)
  const details = page.getByRole('region', { name: 'Who I work with' })
  await expect(details.getByRole('heading', { name: 'Mebar Labs' })).toBeVisible()
  await expect(details).toContainText('Tashi Tshering (leader)')
  const garment = page.getByRole('button', { name: /^Bhutan CTF 2026/ })
  await garment.press('Enter')
  await expect(garment).toHaveAttribute('aria-pressed', 'true')
  await expect(details.getByRole('heading', { name: 'Bhutan CTF 2026' })).toBeInViewport()
  if (isMobile) return // a phone scrolls from one to the next
  await page.waitForTimeout(1500) // it has arrived
  await page.getByRole('button', { name: 'The next one' }).click()
  await expect(details.getByRole('heading', { name: 'Show Me Your Agent' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'The next one' })).toBeDisabled()
})

test('scrolling walks through the collaborations', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone has a test of its own')
  await page.goto('/collaborations')
  const room = page.locator('.collabs')
  await expect(room).toHaveAttribute('data-pinned', 'true')
  const { top, each } = await room.evaluate((element) => ({
    top: element.getBoundingClientRect().top + window.scrollY - 60,
    each: element.querySelector('.step-mark')!.getBoundingClientRect().height,
  }))
  const details = page.getByRole('region', { name: 'Who I work with' })
  for (const [i, name] of [[1, 'AI4Tarayana'], [4, 'Show Me Your Agent'], [2, 'Youth Tech-novation']] as const) {
    await page.evaluate((y) => window.scrollTo(0, y), top + (i + 0.5) * each)
    await expect(details.getByRole('heading', { name })).toBeVisible()
    await expect(details.getByRole('heading')).toHaveCount(1)
  }
})

test('on a phone the rack stays on top, and follows the events under it', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'for phones')
  await page.goto('/collaborations')
  const events = page.getByRole('region', { name: 'Who I work with' }).getByRole('article')
  for (const [i, name] of [[2, /^Youth Tech-novation/], [4, /^Show Me Your Agent/], [1, /^AI4Tarayana/]] as const) {
    await expect(async () => {
      await events.nth(i).evaluate((element) => window.scrollTo(0, window.scrollY + element.getBoundingClientRect().top - 380))
      await expect(page.getByRole('button', { name })).toHaveAttribute('aria-pressed', 'true', { timeout: 1000 })
    }).toPass()
    await expect(page.locator('.rack')).toBeInViewport({ ratio: 0.95 })
  }
})

test('the garment in front turns round, for a press and for the button', async ({ page }) => {
  await page.goto('/collaborations')
  const rack = page.locator('.rack-stage[data-scene]')
  await rack.waitFor()
  const button = page.getByRole('button', { name: 'Turn it round' })
  await page.waitForTimeout(1500) // they have come in
  const picture = () => page.locator('.rack-canvas').screenshot()
  const front = await picture()
  await button.click()
  await expect(button).toHaveAttribute('aria-pressed', 'true')
  await page.waitForTimeout(1500)
  expect(front.equals(await picture())).toBe(false)
  await page.getByRole('button', { name: /^Mebar Labs/ }).press('Enter')
  await page.getByRole('heading', { level: 1 }).click() // the pointer and the focus are somewhere else
  await expect(button).toHaveAttribute('aria-pressed', 'false')
})

test('people can be thrown about, and it does not change the event', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/collaborations')
  const people = page.locator('.team-net[data-scene]')
  await people.waitFor()
  await people.scrollIntoViewIfNeeded()
  await page.waitForTimeout(1000)
  const { x, y, width, height } = (await people.boundingBox())!
  await page.mouse.move(x + width * 0.5, y + height * 0.82)
  await page.mouse.down()
  await page.mouse.move(x + width * 0.6, y + height * 0.5, { steps: 6 })
  await expect(people.locator('canvas')).toHaveCSS('cursor', 'grabbing')
  await page.mouse.up()
  await page.waitForTimeout(500)
  await expect(page.getByRole('region', { name: 'Who I work with' }).getByRole('heading', { name: 'Mebar Labs' })).toBeVisible()
})

test('pointing at another garment on the rack shows its tag', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/collaborations')
  await page.locator('.rack-stage[data-scene]').waitFor()
  const tag = page.getByRole('tooltip')
  await expect(tag).toHaveCount(0) // the one in front is told about beside it
  await page.getByRole('button', { name: /^Youth Tech-novation/ }).hover()
  await expect(tag).toContainText('UNICEF Bhutan')
  await expect(tag).toContainText('Lhendup Tashi')
  // only looking: the chosen one stays
  await expect(page.getByRole('button', { name: /^Mebar Labs/ })).toHaveAttribute('aria-pressed', 'true')
  await page.getByRole('heading', { level: 1 }).hover()
  await expect(tag).toHaveCount(0)
})

test('pressing me goes on to the next event', async ({ page }) => {
  await page.goto('/collaborations')
  await page.locator('.team-net').scrollIntoViewIfNeeded() // it is made once it is near
  const people = page.locator('.team-net[data-scene]')
  await people.waitFor()
  await people.scrollIntoViewIfNeeded()
  await page.waitForTimeout(800)
  const box = (await people.boundingBox())!
  // the ball with the lion stands in the middle, in front
  await people.locator('canvas').click({ position: { x: box.width * 0.5, y: box.height * 0.82 } })
  await expect(page.getByRole('region', { name: 'Who I work with' }).getByRole('heading', { name: 'AI4Tarayana' })).toBeInViewport()
})

test('a dialog closes from its backdrop, but not from a drag that starts inside', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/projects')
  await page.getByRole('button', { name: 'Look through it here' }).first().click()
  const dialog = page.getByRole('dialog')
  const box = (await dialog.getByText('a Buddhist monastery').boundingBox())!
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

  await page.goto('/contact')
  const send = page.getByRole('button', { name: 'Send message' })
  await send.hover()
  await expect.poll(() => style('.btn', 'translate')).toBe('0px -2px')
  await page.mouse.down()
  await expect.poll(() => style('.btn', 'scale')).toBe('0.97')
  await page.mouse.move(5, 300)
  await page.mouse.up()

  // with motion off nothing moves
  await page.getByRole('button', { name: 'Links and settings' }).click()
  await page.getByRole('button', { name: 'Pause motion' }).click()
  await send.hover()
  await expect.poll(() => style('.btn', 'translate')).toBe('none')
})

test('a press on the wall opens the site, and one on the lion the console', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/projects')
  await page.locator('.wall-stage[data-scene] canvas').click({ delay: 300 })
  await expect(page.getByRole('dialog')).toBeVisible()
  await page.goto('/')
  await page.locator('.hello canvas').click({ position: { x: 900, y: 300 }, delay: 300 }) // the lion
  await expect(page.getByRole('dialog', { name: 'Y3N0 console' })).toBeVisible()
})

test('one changed letter flips about half of the fingerprint', async ({ page }) => {
  await page.goto('/profile')
  // the bits of SHA-256('abc'), which every book on the subject prints
  await page.getByLabel('Type something').fill('abc')
  const bits = () => page.locator('.squares i').evaluateAll((all) => all.map((square) => (square.getAttribute('data-on') === 'true' ? 1 : 0)).join(''))
  await expect.poll(async () => BigInt('0b' + (await bits())).toString(16)).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
  await page.getByLabel('Type something').fill('abd')
  await expect(page.getByText(/^1[0-5]\d of 256 squares flipped\.$/)).toBeVisible()
})

test('pointing at a project scrolls through its site, unless motion is off', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  const moved = () => page.locator('.work-main .walk img').evaluate((image) => getComputedStyle(image).translate)
  await page.goto('/')
  await page.locator('.work-main .work-picture').hover()
  await expect.poll(moved).not.toMatch(/^(none|0px)$/)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await page.locator('.work-main .work-picture').hover()
  await page.waitForTimeout(600)
  expect(await moved()).toBe('none')
})

test('the lab diagram explains the part that is picked', async ({ page }) => {
  await page.goto('/library')
  const lab = page.getByRole('region', { name: 'A practice lab' })
  await lab.getByRole('button', { name: 'VirtualBox' }).click()
  await expect(lab.getByRole('button', { name: 'VirtualBox' })).toHaveAttribute('aria-pressed', 'true')
  await expect(lab.getByText('can only reach each other')).toBeVisible()
})

test('every entry of the OWASP list has its own hole in the target', async ({ page }) => {
  await page.goto('/library')
  const lab = page.getByRole('region', { name: 'A practice lab' })
  await lab.scrollIntoViewIfNeeded()
  await lab.locator('.lab-stage[data-scene] canvas').waitFor()
  await lab.getByRole('button', { name: 'OWASP' }).click()
  await settled(page)
  const injection = lab.getByRole('list', { name: 'OWASP Top Ten, 2025' }).getByRole('button', { name: 'Injection' })
  await expect(lab.getByRole('listitem')).toHaveCount(10)
  await injection.click()
  await expect(lab.locator('.lab-tag[data-on="true"]')).toHaveText('Injection')
})

test('nothing gets out of the lab', async ({ page }) => {
  await page.goto('/library')
  const lab = page.getByRole('region', { name: 'A practice lab' })
  await lab.scrollIntoViewIfNeeded()
  await lab.getByRole('button', { name: 'Kali Linux' }).click()
  await settled(page)
  await lab.getByRole('button', { name: 'Try to get out' }).click()
  await expect(lab.getByRole('status')).toContainText('It bounces off')
})

test('a project opens with its whole site, on a computer and on a phone', async ({ page }) => {
  await page.goto('/projects')
  await page.getByRole('button', { name: 'YPC' }).click()
  await settled(page)
  const look = page.getByRole('button', { name: 'Look through it here' }).nth(await page.getByRole('button', { name: 'Look through it here' }).count() - 1)
  await look.click()
  const dialog = page.getByRole('dialog', { name: 'YPC' })
  await dialog.getByRole('button', { name: 'Computer' }).click()
  await expect(dialog.getByRole('region', { name: 'YPC on a computer' })).toBeVisible()
  await dialog.getByRole('button', { name: 'Phone' }).click()
  const phone = dialog.getByRole('region', { name: 'YPC on a phone' })
  await expect(phone).toBeVisible()
  await phone.focus()
  await page.keyboard.press('End')
  await expect.poll(() => phone.evaluate((screen) => screen.scrollTop)).toBeGreaterThan(100)
  await page.keyboard.press('Escape')
  await expect(look).toBeFocused()
})

test('each thing I do shows itself', async ({ page, isMobile }) => {
  await page.goto('/')
  const part = page.getByRole('region', { name: 'What I do' })
  // on a phone the three follow each other, so there is nothing to pick
  const pick = async (name: string) => {
    if (isMobile) return
    await part.getByRole('button', { name }).click()
    // it glides there
    await expect.poll(() => page.evaluate(async () => {
      const before = window.scrollY
      await new Promise((resolve) => setTimeout(resolve, 150))
      return window.scrollY - before
    })).toBe(0)
  }
  // the page can be put together and pulled apart with the keyboard too
  await pick('UI/UX & Slides')
  const line = part.getByRole('slider')
  await line.focus()
  await page.keyboard.press('Home')
  await expect(line).toHaveValue('0')
  await page.keyboard.press('End')
  await expect(line).toHaveValue('100')

  await pick('Cybersecurity')
  if (!isMobile) await expect(line).toBeHidden()
  await expect(part.locator('mark')).toHaveText("' OR '1'='1")
  await expect(part).toContainText('6 of 6 users come back')
  await part.getByRole('button', { name: 'Sent apart from it' }).click()
  await expect(part).toContainText('it stays a name whatever is typed')
  await expect(part).toContainText('0 of 6 users come back')
  await part.getByRole('button', { name: 'Joined to the query' }).click()
  await part.getByLabel('Name, in a login form').fill('Pema')
  await expect(part).toContainText('This works, until somebody types a quote')
  await expect(part).toContainText('1 of 6 users come back')

  await pick('Backend & Databases')
  for (let i = 0; i < 4; i++) await part.getByRole('button', { name: 'Next step' }).click()
  await expect(part).toContainText('200 OK')
  await part.getByRole('button', { name: 'Start again' }).click()
  await expect(part).toContainText('GET /projects')
})

test('scrolling walks through the steps, and picking one scrolls to it', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone has its own order')
  await page.goto('/')
  const open = (name: string) => page.getByRole('region', { name }).locator('[data-on="true"]:not(.crowd-stage, .crowd-stage *)').first()
  const track = page.locator('.services .steps')
  await expect(track).toHaveAttribute('data-pinned', 'true')
  const top = await track.evaluate((element) => element.getBoundingClientRect().top + window.scrollY)
  const each = await track.locator('.step-mark').first().evaluate((element) => element.getBoundingClientRect().height)
  for (const [i, title] of ['UI/UX & Slides', 'Cybersecurity', 'Backend & Databases', 'Cybersecurity'].entries()) {
    await page.evaluate((y) => window.scrollTo(0, y), top - 60 + [0.5, 1.5, 2.5, 1.5][i]! * each)
    await expect(open('What I do')).toContainText(title)
  }
  await page.getByRole('region', { name: 'Background' }).getByRole('button', { name: 'Bhutan CTF' }).click()
  await expect(open('Background')).toContainText('Bhutan CTF')
  await page.waitForTimeout(1500) // the scrolling agrees once it has arrived
  await expect(open('Background')).toContainText('Bhutan CTF')

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect(track).toHaveAttribute('data-pinned', 'false')
})

test('headings come out of code as they are scrolled in, and stay words without motion', async ({ page }) => {
  await page.goto('/')
  const heading = page.locator('.code h2')
  const coded = heading.locator('i[data-code]')
  const put = (part: number) => heading.evaluate((element, at) => window.scrollTo(0, element.getBoundingClientRect().top + window.scrollY - window.innerHeight * at), part)
  // the page gets longer once its sections hold still, so look for the heading again until it is there
  await expect(async () => {
    await put(0.95)
    await expect(coded).not.toHaveCount(0, { timeout: 500 })
  }).toPass()
  await expect(page.getByRole('heading', { name: 'Latest code' })).toBeVisible() // read out as words all the time
  await put(0.4)
  await expect(coded).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await put(0.95)
  await expect(coded).toHaveCount(0)
})

test('the background draws who took part in each event', async ({ page }) => {
  await page.goto('/')
  const part = page.getByRole('region', { name: 'Background' })
  const marks = part.locator('.crowd-stage i[data-on="true"]')
  for (const [event, count, ours] of [['Third place', 24, 1], ['Youth Tech-novation', 47, 5], ['Bhutan CTF', 9, 1], ['Show Me Your Agent', 12, 1]] as const) {
    // a click that comes before the page is ready is lost
    await expect(async () => {
      await part.getByRole('button', { name: event }).click()
      await expect(marks).toHaveCount(count, { timeout: 3000 })
    }).toPass()
    await expect(part.locator('.crowd-stage i[data-on="true"][data-mine="true"]')).toHaveCount(ours)
  }
  await part.getByRole('button', { name: 'First platforms' }).click()
  await expect(part).toContainText('Phudro Goenpa, a website I made.')
  // drawn in 3D, with the flat marks kept underneath
  await expect(part.locator('.crowd-stage[data-scene] canvas')).toBeVisible({ timeout: 15_000 })
})

test('every page has a pattern of its own, which flips when the page changes', async ({ page }) => {
  const pattern = () => page.locator('.pattern i').evaluateAll((all) => all.map((square) => (square.getAttribute('data-on') === 'true' ? 1 : 0)).join(''))
  await page.goto('/')
  await expect.poll(pattern).toContain('1')
  const home = await pattern()
  await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: 'Library' }).click()
  await expect(page).toHaveURL(/library/)
  await expect.poll(pattern).not.toBe(home)
  expect(await page.locator('.pattern i[data-changed="true"]').count()).toBeGreaterThan(90)
})

test('the closing line turns to code under the mouse, then settles', async ({ page, isMobile }) => {
  test.skip(isMobile, 'needs a mouse')
  await page.goto('/projects')
  await expect(page.getByRole('heading', { name: 'Want to work on something together?' })).toBeVisible()
  const coded = page.locator('.code-text i[data-code]')
  await page.locator('.code-text').hover()
  await expect.poll(() => coded.count()).toBeGreaterThan(0)
  await page.mouse.move(5, 300)
  await expect(coded).toHaveCount(0)
})

test('the loading screen goes by itself, and comes once a visit', async ({ page }) => {
  await page.goto('/profile')
  await expect(page.locator('.loading')).toBeHidden({ timeout: 4000 })
  await page.goto('/library')
  await expect(page.locator('.loading')).toHaveCSS('display', 'none')
})

test('a missing page says so in its tab and leads back', async ({ page }) => {
  expect((await page.goto('/no-such-page'))?.status()).toBe(404)
  await expect(page).toHaveTitle(/Page not found/)
  await expect(page.locator('main a[href="/"]').first()).toBeVisible()
})

test('leaving a page while it is moving breaks nothing', async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  await page.goto('/')
  for (const path of ['/projects', '/library', '/collaborations', '/profile', '/contact', '/']) {
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight / 2, behavior: 'smooth' }))
    await page.waitForTimeout(250)
    await page.locator(`nav a[href="${path}"]:visible`).first().click()
    await expect(page).toHaveURL(path)
  }
  await page.waitForTimeout(800)
  expect(problems).toEqual([])
})

test('the rack hangs still when nobody touches it', async ({ page }) => {
  await page.addInitScript(() => {
    const counter = window as unknown as { draws: number }
    counter.draws = 0
    for (const name of ['drawElements', 'drawElementsInstanced', 'drawArrays'] as const) {
      const draw = WebGL2RenderingContext.prototype[name] as (...args: unknown[]) => void
      Object.assign(WebGL2RenderingContext.prototype, {
        [name](this: WebGL2RenderingContext, ...args: unknown[]) {
          counter.draws += 1
          draw.apply(this, args)
        },
      })
    }
  })
  await page.goto('/collaborations')
  await page.locator('.rack-stage[data-scene]').waitFor()
  const draws = () => page.evaluate(() => (window as unknown as { draws: number }).draws)
  await expect.poll(draws).toBeGreaterThan(0)
  await expect
    .poll(
      async () => {
        const before = await draws()
        await page.waitForTimeout(600)
        return (await draws()) - before
      },
      { timeout: 20_000 },
    )
    .toBe(0)
})

test('the details in the console header can be read', async ({ page, isMobile }) => {
  test.skip(isMobile, 'a phone leaves them out')
  await page.goto('/')
  await page.getByRole('button', { name: 'Wake the console' }).click()
  const color = await page.locator('.console-head dd').first().evaluate((node) => getComputedStyle(node).color)
  expect(Math.min(...color.match(/\d+/g)!.slice(0, 3).map(Number))).toBeGreaterThan(200)
})

for (const { path } of PAGES) {
  test(`${path} never gets wider than a phone while it loads and scrolls`, async ({ page, isMobile }) => {
    test.skip(!isMobile, 'only a phone zooms out')
    await page.addInitScript(() => {
      const seen = window as unknown as { widest: number }
      seen.widest = 0
      const look = () => {
        seen.widest = Math.max(seen.widest, window.innerWidth)
        requestAnimationFrame(look)
      }
      // before that the page has not said yet that it fits a phone
      document.addEventListener('DOMContentLoaded', look)
    })
    await page.goto(path)
    await page.waitForTimeout(1500)
    const height = await page.evaluate(() => document.body.scrollHeight)
    for (let y = 0; y < height; y += 500) {
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y)
      await page.waitForTimeout(60)
    }
    expect(await page.evaluate(() => (window as unknown as { widest: number }).widest)).toBe(page.viewportSize()!.width)
  })
}
