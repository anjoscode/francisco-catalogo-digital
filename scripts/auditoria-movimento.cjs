const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const reducedMotion of ['no-preference', 'reduce']) {
      const page = await browser.newPage({ viewport: {width:390,height:844}, reducedMotion });
      await page.goto('http://127.0.0.1:4173/', {waitUntil:'domcontentloaded'});
      const card = page.locator('.store-card').first();
      await card.waitFor();
      await card.scrollIntoViewIfNeeded();
      await page.waitForFunction(() => {
        const img = document.querySelector('.store-card .store-card-photo img');
        return img?.complete && img.naturalWidth > 0;
      });
      await card.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
      await page.evaluate(() => {
        window.__cartFlightSeen = false;
        new MutationObserver(records => {
          if (records.some(r => [...r.addedNodes].some(n => n.nodeType === 1 && n.classList.contains('francisco-cart-flight')))) window.__cartFlightSeen = true;
        }).observe(document.body,{childList:true});
      });
      await card.locator('.store-primary').click();
      await page.locator('.mobile-catalog-nav [data-order-motion-target][aria-label="Pedido (1)"]').waitFor();
      if (reducedMotion === 'no-preference') await page.waitForFunction(() => window.__cartFlightSeen === true);
      else assert.equal(await page.evaluate(() => window.__cartFlightSeen),false);
      await page.locator('.francisco-cart-flight').waitFor({state:'detached'});
      await page.close();
      console.log('Movimento:', reducedMotion, 'OK');
    }
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
