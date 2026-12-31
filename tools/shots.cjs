// Screenshot harness: drives the built app in headless Chrome at phone size
// and saves each screen for visual review. Not part of the app.
const puppeteer = require('puppeteer-core')
const fs = require('fs')

const OUT = '/downloads/shots'
const URL = process.env.APP_URL || 'file:///workspace/repwise/dist-single/index.html'
const KEY = 'repwise.v1'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function clickText(page, text) {
  const ok = await page.evaluate((t) => {
    const nodes = [...document.querySelectorAll('button, a, [role="button"]')]
    const norm = (s) => s.replace(/\s+/g, ' ').trim().toLowerCase()
    const t2 = norm(t)
    const el =
      nodes.find((n) => norm(n.textContent) === t2) || nodes.find((n) => norm(n.textContent).startsWith(t2))
    if (!el) return false
    el.click()
    return true
  }, text)
  if (!ok) throw new Error(`no clickable element with text: ${text}`)
  await sleep(500)
}

const shot = async (page, name) => {
  await sleep(320)
  await page.screenshot({ path: `${OUT}/${name}.png` })
  console.log('saved', name)
}

// after a toast, let it fade before capturing
const settle = () => sleep(2900)

const dkey = (offset) => {
  const d = new Date()
  d.setDate(d.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--font-render-hinting=none'],
  })
  const page = await browser.newPage()
  const problems = []
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push('console: ' + m.text())
  })
  page.on('pageerror', (e) => problems.push('pageerror: ' + e.message))
  await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true })
  await page.goto(URL, { waitUntil: 'networkidle0' })
  await page.evaluate(() => localStorage.clear())
  await page.reload({ waitUntil: 'networkidle0' })
  await sleep(1000) // webfont

  await shot(page, '01-onboarding')

  await page.click('.input')
  await page.type('.input', 'Sujan')
  await clickText(page, 'Start')
  await shot(page, '02-goal')
  await clickText(page, 'Build the habit')
  await clickText(page, 'Next')
  await shot(page, '03-time')
  await clickText(page, '10 min')
  await clickText(page, 'Next')
  await clickText(page, 'A little')
  await shot(page, '04-level')
  await clickText(page, 'Build my first rep')
  await shot(page, '05-today')

  await clickText(page, 'Why 10 minutes?')
  await shot(page, '06-why')
  await clickText(page, 'Why 10 minutes?')

  await clickText(page, 'Start')
  await sleep(8000)
  await shot(page, '07-session')
  await clickText(page, 'Cancel')

  // Seed a realistic history instead of logging 12 seconds.
  await page.evaluate(
    (keys) => {
      const raw = JSON.parse(localStorage.getItem('repwise.v1'))
      raw.logs = [
        { date: keys[-9], activity: 'walk', minutes: 10, at: 1 },
        { date: keys[-8], activity: 'bodyweight', minutes: 10, at: 2 },
        { date: keys[-7], activity: 'mobility', minutes: 10, at: 3 },
        { date: keys[-5], activity: 'walk', minutes: 15, at: 4 },
        { date: keys[-2], activity: 'bodyweight', minutes: 15, at: 5 },
        { date: keys[0], activity: 'walk', minutes: 10, at: 6 },
      ]
      raw.skips = [keys[-1]]
      localStorage.setItem('repwise.v1', JSON.stringify(raw))
    },
    { '-9': dkey(-9), '-8': dkey(-8), '-7': dkey(-7), '-5': dkey(-5), '-2': dkey(-2), '-1': dkey(-1), 0: dkey(0) }
  )
  await page.reload({ waitUntil: 'networkidle0' })
  await sleep(700)
  await shot(page, '08-today-done')

  await clickText(page, 'Squad')
  await shot(page, '09-squad')
  await clickText(page, 'Cheer')
  await settle()
  await shot(page, '10-squad-cheered')

  await clickText(page, 'Plan')
  await shot(page, '11-plan')

  await clickText(page, 'You')
  await shot(page, '12-you')

  // A fresh-day state: nothing logged today yet, two days in a row before.
  await page.evaluate((keys) => {
    const raw = JSON.parse(localStorage.getItem('repwise.v1'))
    raw.logs = raw.logs.filter((l) => l.date !== keys[0])
    localStorage.setItem('repwise.v1', JSON.stringify(raw))
  }, { 0: dkey(0) })
  await page.reload({ waitUntil: 'networkidle0' })
  await sleep(700)
  await clickText(page, 'Today')
  await shot(page, '13-today-stepup')

  // Wide screen: it must still look like a phone.
  const wide = await browser.newPage()
  await wide.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 })
  await wide.goto(URL, { waitUntil: 'networkidle0' })
  await sleep(900)
  await shot(wide, '14-desktop')

  // Narrow screen check.
  const narrow = await browser.newPage()
  await narrow.setViewport({ width: 320, height: 720, deviceScaleFactor: 2, isMobile: true })
  await narrow.goto(URL, { waitUntil: 'networkidle0' })
  await sleep(900)
  await shot(narrow, '15-narrow')

  console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no console or page errors')
  await browser.close()
})().catch((e) => {
  console.error('FAILED', e.message)
  process.exit(1)
})
