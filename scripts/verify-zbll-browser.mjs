import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { chromium } from 'playwright'

const base = process.argv[2] || 'http://127.0.0.1:4180'
const server = process.argv[2] ? null : spawn(process.execPath, ['.output/server/index.mjs'], {
  env: { ...process.env, PORT: '4180', HOST: '127.0.0.1' }, stdio: 'ignore',
})
for (let i = 0; i < 80; i++) {
  try { if ((await fetch(base)).ok) break } catch {}
  await new Promise(resolve => setTimeout(resolve, 250))
}
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' })
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' })
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(`${base}/cubeacademy/studio`, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Method algorithms' }).click()
  await page.getByRole('button', { name: 'ZZ', exact: true }).click()
  const section = page.locator('#zz-zbll-cases')
  const rows = section.locator('.method-alg-row')
  assert.equal(await rows.count(), 72)
  assert.match(await rows.first().textContent(), /ZBLL T 1[\s\S]*Primary[\s\S]*Alternative 3/)
  assert.equal(await rows.first().locator('[data-sticker] rect').count(), 21)
  assert.match(await rows.first().locator('a.method-source-link').getAttribute('href'), /ZBLLT\/ZBLL_T_1$/)
  await rows.first().screenshot({ path: '.screenshots/zbll-t1.png' })
  await section.getByRole('button', { name: 'H · 40' }).click()
  assert.equal(await rows.count(), 40)
  assert.match(await rows.last().textContent(), /ZBLL H 40/)
  assert.deepEqual(errors, [])
  console.log('Verified ZBLL browser diagrams, source links, listed algorithms and T/H family counts.')
} finally {
  await browser.close()
  server?.kill()
}
