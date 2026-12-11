import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import fs from 'node:fs'

const external = process.argv[2]
const origin = external || 'http://127.0.0.1:4182'
const baseUrl = `${origin.replace(/\/$/, '')}/cubeacademy`
let preview
if (!external) {
  preview = spawn(process.execPath, ['.output/server/index.mjs'], { env: { ...process.env, PORT: '4182', HOST: '127.0.0.1' }, stdio: 'ignore' })
  let ready = false
  for (let attempt = 0; attempt < 40; attempt++) {
    try { const response = await fetch(`${baseUrl}/`); if (response.ok) { ready = true; break } } catch {}
    await new Promise(resolve => setTimeout(resolve, 250))
  }
  if (!ready) throw new Error('Preview server did not become ready')
}

const browserCandidates = [process.env.CHROME_PATH, 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe'].filter(Boolean)
const executablePath = browserCandidates.find(candidate => fs.existsSync(candidate))
const browser = await chromium.launch({ headless: true, ...(executablePath ? { executablePath } : {}) })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
  const landing = await page.goto(origin, { waitUntil: 'networkidle' })
  if (!landing?.ok() || !(await page.locator('h1').innerText()).includes('Every turn gets')) throw new Error('The original Cubeflow landing page is not preserved at /')
  for (const path of ['/', '/learn', '/learn/first-solve', '/videos', '/algorithms', '/algorithms/2-look-oll', '/algorithms/full-oll', '/algorithms/full-pll', '/buyers-guide', '/cfop-pack', '/studio']) {
    const response = await page.goto(`${baseUrl}${path}`, { waitUntil: 'networkidle' })
    if (!response?.ok()) throw new Error(`${path} returned ${response?.status()}`)
    if (!(await page.locator('h1').count())) throw new Error(`${path} has no h1`)
  }
  await page.goto(`${baseUrl}/algorithms/full-oll`, { waitUntil: 'networkidle' })
  if (await page.locator('.academy-case-card').count() !== 57 || await page.locator('.academy-case-card--cubehead .diagram-net').count() !== 0) throw new Error('CubeHead OLL cards or top-view diagrams are not rendering as expected')
  await page.screenshot({ path: '.screenshots/cubehead-oll-detail.png', fullPage: true })
  await page.goto(`${baseUrl}/algorithms/full-pll`, { waitUntil: 'networkidle' })
  if (await page.locator('.academy-case-card').count() !== 21 || await page.locator('.academy-case-card--cubehead .diagram-net').count() !== 0) throw new Error('CubeHead PLL cards or top-view diagrams are not rendering as expected')
  await page.screenshot({ path: '.screenshots/cubehead-pll-detail.png', fullPage: true })
  await page.goto(`${baseUrl}/videos`, { waitUntil: 'networkidle' })
  if (await page.locator('.cubehead-library-item').count() !== 19) throw new Error('CubeHead video library is missing a featured video or public playlist')
  await page.getByRole('button', { name: 'All 57 OLL algorithms & finger tricks' }).click()
  await page.getByRole('button', { name: 'Play tutorial here' }).click()
  if (!(await page.locator('.tutorial-video iframe').getAttribute('src'))?.includes('/embed/Q947zZRYMdg')) throw new Error('Full OLL tutorial did not open in the embedded player')
  await page.getByRole('button', { name: 'All public uploads (videos and Shorts)' }).click()
  await page.getByRole('button', { name: 'Play tutorial here' }).click()
  if (!(await page.locator('.tutorial-video iframe').getAttribute('src'))?.includes('list=UU9wvQsn9VGQsX9uFWEuQW4A')) throw new Error('Public CubeHead uploads playlist did not open in the embedded player')
  await page.goto(`${baseUrl}/learn`, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'CFOP', exact: true }).click()
  const cfopCount = await page.locator('.academy-course-card').count()
  if (cfopCount !== 4) throw new Error(`CFOP filter did not return four series (found ${cfopCount} at ${page.url()})`)
  fs.mkdirSync('.screenshots', { recursive: true })
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
  await page.getByRole('link', { name: 'Browse algorithms' }).click()
  await page.waitForURL('**/cubeacademy/algorithms')
  if (!(await page.locator('h1').innerText()).includes('Find the right alg')) throw new Error('Academy internal navigation left the /cubeacademy prefix')
  await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
  await page.screenshot({ path: '.screenshots/cubeacademy-clone-home-desktop.png', fullPage: true })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto(`${baseUrl}/`)
  await page.screenshot({ path: '.screenshots/cubeacademy-clone-home-mobile.png', fullPage: true })
  await page.getByRole('button', { name: 'Open menu' }).click()
  if (!(await page.locator('.academy-mobile-nav').isVisible())) throw new Error('Mobile navigation did not open')
  const serious = errors.filter(error => !error.includes('Failed to load resource'))
  if (serious.length) throw new Error(`Browser console errors:\n${serious.join('\n')}`)
  console.log('Cube Academy route and interaction checks passed.')
} finally {
  await browser.close()
  preview?.kill()
}
