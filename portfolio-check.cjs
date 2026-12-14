const { chromium, firefox, webkit } = require(process.env.PLAYWRIGHT_PATH)
const assert = require('node:assert/strict')
const base = 'http://127.0.0.1:3199'

async function check(engine) {
  const browser = await engine.launch({headless:true})
  try {
    const page = await browser.newPage({reducedMotion:'reduce'})
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(base)
    for (const width of [320,375,390,768,1024,1440,1920]) {
      await page.setViewportSize({width,height:900})
      const overflow = await page.evaluate(() => [...document.querySelectorAll('main section a, main section p, main section h1, main section button, main section h3')].filter(el => el.offsetWidth && el.getBoundingClientRect().right > innerWidth + 1).map(el => el.outerHTML.slice(0,220)))
      assert.deepEqual(overflow,[],String(width))
      console.log(engine.name(), width, 'content fits')
    }
    await page.getByRole('button',{name:'Automation',exact:true}).click()
    assert.match(await page.locator('.workflow p').innerText(),/queue/)
    await page.getByText('Read the implementation notes').click()
    assert.ok(await page.locator('.featured-study details').getAttribute('open') !== null)
    await page.setViewportSize({width:375,height:800})
    const menu = page.getByRole('button',{name:'Navigation menu'})
    await menu.click()
    await menu.focus()
    await page.keyboard.press('Escape')
    await page.locator('button[aria-controls="main-links"][aria-expanded="false"]').waitFor()
    await menu.click()
    await page.locator('#main-links a[href="#contact"]').click()
    await page.locator('button[aria-controls="main-links"][aria-expanded="false"]').waitFor()
    assert.equal(await page.locator('#contact-name').evaluate(el => el.form.checkValidity()),false)
    for (const path of ['/ABDUL_BASIT_RESUME.pdf','/icon.svg','/opengraph-image','/robots.txt','/sitemap.xml']) assert.equal((await page.request.get(base+path)).status(),200)
    assert.equal((await page.request.post(base+'/api/contact',{data:{}})).status(),400)
    const form = page.locator('#contact form')
    for (const [id,value] of Object.entries({name:'QA',email:'qa@example.com',subject:'Form validation',message:'Local test'})) await form.locator('[name="'+id+'"]').fill(value)
    await page.route('**/api/contact', route => route.fulfill({status:502,json:{error:'Temporary failure'}}))
    await form.getByRole('button').click()
    await form.getByRole('alert').waitFor()
    await page.unroute('**/api/contact')
    await page.route('**/api/contact', route => route.fulfill({json:{message:'ok'}}))
    await form.getByRole('button').click()
    await form.getByRole('status').waitFor()
    assert.deepEqual(errors,[])
    await page.setViewportSize({width:1440,height:900})
    await page.evaluate(() => scrollTo(0,0))
    await page.screenshot({path:require('node:path').join(require('node:os').tmpdir(),'portfolio-'+engine.name()+'.png')})
  } finally { await browser.close() }
}
;(async()=>{ for (const engine of [chromium,firefox,webkit]) await check(engine) })().catch(e=>{ console.error(e); process.exitCode=1 })

