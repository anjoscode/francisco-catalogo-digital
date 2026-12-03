const { chromium, firefox, webkit } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const url = process.env.AUDIT_URL || 'http://127.0.0.1:4173/';
const sizes = [[320,640],[390,844],[768,1024],[1366,768]];
(async () => {
  fs.mkdirSync('auditoria', { recursive: true });
  const results = [];
  for (const [name,engine] of Object.entries({chromium,firefox,webkit})) {
    const browser=await engine.launch();
    try {
      for(const [width,height] of sizes){
        const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
        page.setDefaultTimeout(12000);
        try {
          await page.goto(url,{waitUntil:'domcontentloaded'});
          await page.locator('.store-card').first().waitFor({timeout:30000});
          const themeButton = page.locator('.store-theme-toggle');
          await page.waitForFunction(() => ['light','dark'].includes(document.documentElement.dataset.theme),null,{polling:100});
          for(const theme of ['light','dark']){
            if(await page.locator('html').getAttribute('data-theme')!==theme) {
              await themeButton.focus();
              await themeButton.press('Enter');
            }
            await page.waitForFunction(t=>document.documentElement.dataset.theme===t,theme,{polling:100,timeout:15000});
            assert.equal(await page.locator('.storefront').getAttribute('data-theme'),theme);
            assert.equal(await page.evaluate(()=>localStorage.getItem('francisco_theme')),theme);
            const metrics=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,content:document.documentElement.scrollWidth}));
            await page.screenshot({path:`auditoria/${name}-${width}-${theme}.png`,fullPage:true});
            results.push({name,width,theme,...metrics,pass:metrics.content<=metrics.viewport+1});
          }
          // Checkout integral na fixture: nenhum pedido é enviado à loja.
          await page.locator('.store-card .store-primary').first().click();
          const mobileOrder=page.locator('.mobile-catalog-nav button[aria-label^="Pedido ("]');
          if(await mobileOrder.isVisible()) await mobileOrder.click();
          else await page.locator('header button[aria-label^="Abrir pedido com"]').first().click();
          await page.locator('#drawer-name').waitFor();
          assert.equal(await page.locator('#drawer-address').count(),0);
          assert.ok((await page.locator('.order-panel').innerText()).includes('Condomínio Ipês'));
          await page.locator('button[form="order-delivery-form"]').click();
          await page.locator('#drawer-name-error').waitFor();
          await page.locator('#drawer-name').fill('Cliente fictício de auditoria');
          await page.locator('#drawer-cash').check();
          await page.locator('#drawer-change').fill('Não preciso de troco');
          await page.locator('button[form="order-delivery-form"]').click();
          await page.getByText('Mensagem pronta para o WhatsApp',{exact:true}).waitFor();
          const link=await page.getByRole('link',{name:'Abrir WhatsApp'}).getAttribute('href');
          assert.equal(new URL(link).origin,'https://wa.me');
          assert.match(new URL(link).searchParams.get('text'),/portaria/);
          results.push({name,width,checkout:true,pass:true});
          console.log('Checkout aprovado:',name,width);
          await page.goto(new URL('/admin',url).href);
          await page.getByRole('heading',{name:'Login Administrativo'}).waitFor();
          results.push({name,width,adminLogin:true,pass:true});
        }catch(error){console.error(name,width,error.message);results.push({name,width,pass:false,error:error.message});await page.screenshot({path:`auditoria/falha-${name}-${width}.png`,fullPage:true}).catch(()=>{});}
        finally{await page.close();}
      }
    }finally{await browser.close();}
  }
  fs.writeFileSync('auditoria/resultados.json',JSON.stringify(results,null,2));
  console.table(results);
  assert.ok(results.length===48 && results.every(r=>r.pass),'Falhas na auditoria responsiva/checkout');
})().catch(error=>{console.error(error);process.exitCode=1;});
