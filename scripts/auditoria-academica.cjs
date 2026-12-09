// Confirma que a indisponibilidade da API não cria simulações nem pedidos.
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
      await page.locator('.store-card .store-primary').first().click();
      const mobile=page.locator('.mobile-catalog-nav button[aria-label^="Pedido ("]');
      if(await mobile.isVisible())await mobile.click();else await page.locator('header button[aria-label^="Abrir pedido com"]').first().click();
      await page.getByText('Não foi possível disponibilizar a finalização agora.',{exact:false}).waitFor();
      assert.equal(await page.getByRole('button',{name:'Finalizar pedido pelo WhatsApp'}).isDisabled(),true);
      assert.equal(await page.getByRole('button',{name:'Concluir simulação'}).count(),0);
      assert.equal(await page.locator('.academic-notice').count(),0);
      assert.equal(writes,0);
      await page.close();
      console.log('Indisponibilidade segura:',viewport.width,'OK');
    }
  } finally {await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
