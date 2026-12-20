const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const viewport of [{width:390,height:844},{width:1366,height:768}]) {
    for (const reducedMotion of ['no-preference', 'reduce']) {
      const page = await browser.newPage({ viewport, reducedMotion });
      await page.goto('http://127.0.0.1:4173/', {waitUntil:'domcontentloaded'});
      const card = page.locator('.store-card').first();
      await card.waitFor();
      const discovery = page.locator('.francisco-discovery');
      await discovery.waitFor({state:'attached'});
      const shelfPhoto = page.locator('.francisco-shelf').last().locator('.store-card-photo img').first();
      await shelfPhoto.waitFor({state:'attached'});
      assert.equal(await shelfPhoto.getAttribute('src'),null);
      assert.equal(await discovery.getAttribute('data-reveal-state'),null);
      await discovery.evaluate(el=>el.scrollIntoView({block:'center',behavior:'instant'}));
      if (reducedMotion === 'no-preference') {
        await page.waitForFunction(()=>document.querySelector('.francisco-discovery')?.dataset.revealState==='entered');
      } else {
        assert.equal(await discovery.getAttribute('data-reveal-state'),null);
      }
      await shelfPhoto.scrollIntoViewIfNeeded();
      await shelfPhoto.and(page.locator('img[src]')).waitFor({state:'attached'});
      await shelfPhoto.evaluate(image => image.decode());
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
      await page.locator('header [data-order-motion-target][aria-label="Abrir pedido com 1 item"]').waitFor({state:'attached'});
      if (reducedMotion === 'no-preference') await page.waitForFunction(() => window.__cartFlightSeen === true);
      else assert.equal(await page.evaluate(() => window.__cartFlightSeen),false);
      await page.locator('.francisco-cart-flight').waitFor({state:'detached'});
      await page.locator('.francisco-flight-destination').waitFor({state:'detached'});
      await card.locator('.store-card-photo').click();
      await page.getByRole('dialog').waitFor();
      await page.getByRole('button',{name:'Fechar detalhes do produto'}).click();
      await page.locator('.francisco-detail-flight').waitFor({state:'detached'});
      const art = page.locator('.francisco-rouge-art');
      const still = page.locator('.francisco-rouge-still');
      const object = page.locator('.francisco-rouge-object');
      const track = page.locator('.francisco-shelf-arc').first();
      if (reducedMotion === 'no-preference') {
        await art.evaluate(figure => {
          const rail = figure.parentElement;
          const distance = rail.offsetHeight - figure.offsetHeight;
          window.scrollTo({top:window.scrollY + rail.getBoundingClientRect().top - 24 + distance * .52,behavior:'instant'});
        });
        await page.waitForFunction(() => Number(document.querySelector('.francisco-rouge-art').style.getPropertyValue('--rouge-open')) > .85);
        const next = page.getByRole('button',{name:'Próximos produtos: Descubra novas fragrâncias'});
        await next.click();
        await track.evaluate(el => {
          if (!el.firstElementChild.style.getPropertyValue('--arc-depth')) throw new Error('Perspectiva ausente');
        });
        await page.waitForFunction(() => document.querySelector('.francisco-shelf-arc').scrollLeft > 30);
        if (viewport.width === 390) {
          const toggle = page.getByRole('button',{name:'Modo leve'});
          await toggle.click();
          await still.waitFor({state:'visible'});
          assert.equal(await object.isVisible(),false);
          await page.waitForFunction(() => localStorage.getItem('francisco_light_motion') === 'true');
          await page.reload();
          assert.equal(await toggle.getAttribute('aria-pressed'),'true');
          assert.equal(await track.locator('.store-card').first().evaluate(el=>getComputedStyle(el).transform),'none');
          await toggle.click();
          await object.waitFor({state:'visible'});
        }
      } else {
        await still.waitFor({state:'visible'});
        assert.equal(await object.isVisible(),false);
        assert.equal(await track.locator('.store-card').first().evaluate(el=>getComputedStyle(el).transform),'none');
      }
      await page.close();
      console.log('Movimento:', viewport.width, reducedMotion, 'OK');
    }
    }
  } finally { await browser.close(); }
})().catch(error=>{console.error(error);process.exitCode=1;});
