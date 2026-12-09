// Runs axe-core on every page at desktop and phone widths.
// Usage: npm run a11y (with the dev server running on port 3070).
// Needs Playwright and axe-core. Set A11Y_DEPS to a node_modules folder that has both.
import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'

const deps = process.env.A11Y_DEPS ?? 'C:/Users/hp/Desktop/transaction-monitor-dashboard/node_modules'
const require = createRequire(path.join(deps, 'noop.js'))
const { chromium } = require('playwright')
const axe = readFileSync(path.join(deps, 'axe-core/axe.min.js'), 'utf8')

const base = process.env.BASE ?? 'http://localhost:3070'
const pages = ['/', '/orders', '/orders/KN-24001', '/products', '/customers', '/orders?q=mensah', '/nope']
const sizes = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'phone', width: 375, height: 812 },
]

const browser = await chromium.launch({ channel: process.env.A11Y_CHANNEL ?? 'msedge' })
let failures = 0
for (const size of sizes) {
  const page = await browser.newPage({ viewport: { width: size.width, height: size.height } })
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle' })
    await page.addScriptTag({ content: axe })
    const run = async (label) => {
      const res = await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }))
      failures += res.violations.length
      console.log(`${size.name.padEnd(8)} ${label.padEnd(36)} ${res.violations.length ? 'FAIL' : 'ok'}`)
      for (const v of res.violations) console.log(`   ${v.id}: ${v.help}\n     ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join('\n     ')}`)
    }
    await run(p)
    // Also check states that only appear after interaction.
    if (p === '/') {
      await page.getByRole('button', { name: 'Show as table' }).click()
      await run('/ (chart as table)')
      await page.getByRole('button', { name: /^Notifications/ }).click()
      await run('/ (notifications open)')
      await page.keyboard.press('Escape')
      await page.getByRole('button', { name: /Ama Mensah/ }).click()
      await run('/ (user menu open)')
      await page.keyboard.press('Escape')
    }
    if (p === '/' && size.name === 'phone') {
      await page.getByRole('button', { name: 'Open menu' }).click()
      await page.waitForTimeout(400)
      await run('/ (menu open)')
    }
  }
  await page.close()
}
await browser.close()
console.log(failures ? `\n${failures} violation groups` : '\nNo violations')
process.exit(failures ? 1 : 0)
