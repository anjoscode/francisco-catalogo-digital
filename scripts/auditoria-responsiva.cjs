const { chromium, firefox, webkit } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const url = 'https://francisco-catalogo-digital.vercel.app/';
const sizes = [[320,640],[390,844],[768,1024],[1366,768]];
(async () => {
  fs.mkdirSync('auditoria', { recursive: true });
  const results = [];
  for (const [name, engine] of Object.entries({ chromium, firefox, webkit })) {
    const browser = await engine.launch();
    try {
      for (const [width,height] of sizes) {
        const page = await browser.newPage({viewport:{width,height}});
        try {
          await page.goto(url,{waitUntil:'domcontentloaded'});
          await page.locator('.store-card').first().waitFor({timeout:30000});
          for (const theme of ['light','dark']) {
            if (await page.locator('html').getAttribute('data-theme') !== theme) await page.locator('.store-theme-toggle').click();
            await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme);
            const metrics = await page.evaluate(()=>({viewport:document.documentElement.clientWidth,content:document.documentElement.scrollWidth}));
            await page.screenshot({path:`auditoria/${name}-${width}-${theme}.png`,fullPage:true});
            results.push({name,width,theme,...metrics,pass:metrics.content<=metrics.viewport+1});
          }
        } catch(error) { results.push({name,width,pass:false,error:error.message}); }
        finally { await page.close(); }
      }
    } finally { await browser.close(); }
  }
  fs.writeFileSync('auditoria/resultados.json',JSON.stringify(results,null,2));
  console.table(results);
  assert.ok(results.length === 24 && results.every(r=>r.pass),'Falhas na auditoria responsiva');
})().catch(error=>{ console.error(error); process.exitCode=1; });
