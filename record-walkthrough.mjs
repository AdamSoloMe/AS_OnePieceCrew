import { chromium } from 'playwright'
import { mkdirSync } from 'fs'

const BASE = 'http://localhost:5173'
const OUT = '/private/tmp/claude-501/-Users-adam-solomon-home-Downloads-AS-TicTacToeApp/55063a79-09da-4856-be49-e1d702d95d75/scratchpad/frames'
mkdirSync(OUT, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1000, height: 720 } })
await page.setViewportSize({ width: 1000, height: 720 })

let frame = 1
async function shot(pause = 700) {
  await page.waitForTimeout(pause)
  await page.screenshot({ path: `${OUT}/frame${String(frame).padStart(2, '0')}.png` })
  frame++
}

// 1. Home
await page.goto(BASE)
await shot(1200)

// 2. Go to Create
await page.click('text=Create a Crewmate')
await shot(900)

// 3. Fill out the form
await page.fill('#name', 'Roronoa Zoro')
await shot(500)
await page.click('button.option-button:has-text("Swordsman")')
await shot(500)
await page.click('button.option-button:has-text("Armament")')
await shot(500)
await page.fill('#bounty', '1111000000')
await page.fill('#origin', 'East Blue')
await page.fill('#bio', 'The future greatest swordsman in the world.')
await shot(1200)

// 4. Submit -> gallery
await page.click('button:has-text("Add to Crew")')
await page.waitForURL('**/gallery')
await shot(1200)

// 5. Open detail page
await page.click('h3:has-text("Roronoa Zoro")')
await page.waitForURL('**/crewmates/*')
await shot(1200)

// 6. Edit
await page.click('a:has-text("Edit Crewmate")')
await page.waitForURL('**/edit')
await shot(900)
await page.fill('#bounty', '1211000000')
await shot(500)
await page.click('button:has-text("Save Changes")')
await shot(1200)

// 7. Delete
await page.click('button:has-text("Delete Crewmate")')
await page.waitForURL('**/gallery')
await shot(1400)

await browser.close()
console.log(`Captured ${frame - 1} frames`)
