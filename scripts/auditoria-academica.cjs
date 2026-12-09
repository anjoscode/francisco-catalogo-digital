const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch();
  try {
    for (const viewport of [{width:390,height:844},{width:1366,height:768}]) {
      const page=await browser.newPage({viewport,reducedMotion:'reduce'});
      let writes=0;
      await page.route('**/api/features',route=>route.fulfill({json:{customerAccounts:false,commercialOrders:false}}));
      await page.route('**/api/orders**',route=>{if(route.request().method()==='POST')writes++;return route.abort();});
      await page.goto('http://127.0.0.1:4173/');
      await page.getByRole('complementary',{name:'Projeto acadêmico'}).waitFor();
      await page.locator('.store-card .store-primary').first().click();
      const mobile=page.locator('.mobile-catalog-nav button[aria-label^="Pedido ("]');
      if(await mobile.isVisible())await mobile.click();else await page.locator('header button[aria-label^="Abrir pedido com"]').first().click();
      await page.getByRole('button',{name:'Concluir simulação'}).waitFor();
      assert.equal(await page.locator('#drawer-name').count(),0);
      await page.getByRole('radio',{name:'Entrega em domicílio'}).check();
      assert.equal(await page.locator('#drawer-postal_code').count(),0);
      await page.locator('#drawer-card').check();
      await page.getByRole('button',{name:'Concluir simulação'}).click();
      await page.getByRole('heading',{name:'Simulação concluída'}).waitFor();
      assert.equal(await page.locator('.order-drawer a[href*="wa.me"]').count(),0);
      assert.equal(writes,0);
      await page.close();
      console.log('Demonstração acadêmica:',viewport.width,'OK');
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
