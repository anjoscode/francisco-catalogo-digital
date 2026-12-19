const { chromium, firefox, webkit } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
const url = process.env.AUDIT_URL || 'http://127.0.0.1:4173/';
const sizes = [[320,640],[360,800],[390,844],[414,896],[768,1024],[1024,768],[1366,768],[1920,1080]];
const engines = Object.entries({ chromium, firefox, webkit }).filter(([name]) => !process.env.AUDIT_BROWSER || process.env.AUDIT_BROWSER === name);
assert.ok(engines.length, 'Navegador de auditoria desconhecido');

async function openCheckout(page) {
  await page.locator('.store-card .store-primary').first().click();
  const mobileOrder = page.locator('.mobile-catalog-nav button[aria-label^="Pedido ("]');
  if (await mobileOrder.isVisible()) await mobileOrder.click();
  else await page.locator('header button[aria-label^="Abrir pedido com"]').first().click();
  await page.locator('#drawer-name').waitFor();
}

async function verifyDelivery(page, name) {
  await page.getByRole('button', { name: 'Voltar ao catálogo', exact: true }).click();
  await openCheckout(page);
  await page.locator('#drawer-name').fill('Cliente fictício de entrega');
  await page.getByRole('radio', { name: 'Entrega via correio' }).check();
  if (name === 'chromium') {
    await page.addScriptTag({ path: require.resolve('axe-core/axe.min.js') });
    const results = await page.evaluate(() => window.axe.run('.order-drawer', {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    }));
    assert.deepEqual(results.violations.map(({ id }) => id), [], 'Falhas de acessibilidade no checkout');
  }
  const submit = page.locator('button[form="order-delivery-form"]');
  await submit.click();
  await page.locator('#drawer-postal_code-error').waitFor();
  await page.locator('#drawer-postal_code').fill('12345-678');
  const postalPattern = 'https://viacep.com.br/ws/*/json/';
  await page.route(postalPattern, route => route.abort(), { times: 1 });
  await page.getByRole('button', { name: 'Buscar CEP' }).click();
  await page.getByText('Não foi possível localizar o CEP.', { exact: false }).waitFor();
  await page.locator('#drawer-street').fill('Rua Fictícia');
  await page.route(postalPattern, route => route.fulfill({
    json: { logradouro: '', bairro: 'Bairro Teste', localidade: 'Cidade Teste', uf: 'SP' },
  }), { times: 1 });
  await page.getByRole('button', { name: 'Buscar CEP' }).click();
  await page.getByText('Confira o endereço e complete os campos pendentes.').waitFor();
  assert.equal(await page.locator('#drawer-street').inputValue(), 'Rua Fictícia');
  assert.equal(await page.locator('#drawer-city').inputValue(), 'Cidade Teste');
  await page.locator('#drawer-number').fill('5');
  await page.getByRole('radio', { name: 'Retirada no local' }).check();
  assert.equal(await page.locator('#drawer-postal_code').count(), 0);
  await page.getByRole('radio', { name: 'Entrega via correio' }).check();
  assert.equal(await page.locator('#drawer-number').inputValue(), '5');
  await page.locator('#drawer-card').check();

  // Deixa o servidor registrar o pedido e simula perda da resposta ao cliente.
  let writes = 0;
  let recorded;
  let recordedStatus;
  await page.route('**/api/orders', async route => {
    writes += 1;
    const response = await route.fetch();
    recordedStatus = response.status();
    recorded = await response.json();
    await route.abort();
  }, { times: 1 });
  await submit.click();
  await page.getByText('A conexão falhou.', { exact: false }).waitFor();
  await page.getByRole('button', { name: 'Consultar se o pedido foi registrado' }).click();
  await page.getByText('Mensagem pronta para o WhatsApp', { exact: true }).waitFor();
  const link = await page.getByRole('link', { name: 'Abrir WhatsApp do Revendedor' }).getAttribute('href');
  const message = new URL(link).searchParams.get('text');
  assert.match(message, /Rua Fictícia, 5/);
  assert.match(message, /Cartão/);
  assert.match(message, /Entrega via correio/);
  assert.match(message, /Frete e prazo a combinar pelo WhatsApp/);
  assert.equal(writes, 1);
  assert.ok([200,201].includes(recordedStatus), 'Registro ou repetição idempotente esperados');
  assert.ok(Number.isSafeInteger(recorded?.order_id));
  assert.ok(message.includes('*Pedido #:* '+recorded.order_id+'\n'));
  await page.unroute('**/api/orders');
}

async function verifyInvalidLink(page) {
  await page.getByRole('button', { name: 'Voltar ao catálogo', exact: true }).click();
  await openCheckout(page);
  await page.locator('#drawer-name').fill('Cliente fictício do teste de link');
  await page.route('**/api/orders', async route => {
    const response = await route.fetch();
    const recorded = await response.json();
    await route.fulfill({ status: response.status(), json: { ...recorded, whatsapp_url: 'https://example.invalid/' } });
  }, { times: 1 });
  await page.locator('button[form="order-delivery-form"]').click();
  await page.getByRole('heading', { name: 'Pedido registrado', exact: true }).waitFor();
  await page.getByText(/Informe o número #\d+ ao revendedor/).waitFor();
  assert.equal(await page.locator('a[href^="https://example.invalid"]').count(), 0);
  await page.getByRole('button', { name: 'Consultar link novamente' }).click();
  await page.getByRole('link', { name: 'Abrir WhatsApp do Revendedor' }).waitFor();
}
(async () => {
  fs.mkdirSync('auditoria', { recursive: true });
  const results = [];
  for (const [name,engine] of engines) {
    const executablePath = name === 'chromium' ? process.env.AUDIT_CHROMIUM_EXECUTABLE : undefined;
    const browser=await engine.launch({ executablePath });
    try {
      for(const [width,height] of sizes){
        const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
        page.setDefaultTimeout(12000);
        try {
          if (width === 390) {
            const missing = await page.goto(new URL('/admin/pagina-inexistente-auditoria', url).href);
            assert.equal(missing.status(), 404);
            await page.getByRole('heading', { name: 'Página não encontrada' }).waitFor();
            const home = page.getByRole('link', { name: 'Voltar ao catálogo' });
            await home.focus();
            await home.press('Enter');
            await page.waitForURL(new URL('/', url).href);
          }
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
            if (width === 390 || width === 1366) {
              const search = page.locator('#store-search-input');
              await search.click();
              await page.waitForFunction(expected => {
                const input = document.getElementById('store-search-input');
                return document.activeElement === input && getComputedStyle(input.closest('form')).borderTopColor === expected;
              }, theme === 'dark' ? 'rgb(211, 227, 214)' : 'rgb(52, 84, 66)');
              const focus = await search.evaluate(input => ({
                inputOutline: getComputedStyle(input).outlineStyle,
                formShadow: getComputedStyle(input.closest('form')).boxShadow,
                formBorder: getComputedStyle(input.closest('form')).borderTopColor,
              }));
              assert.equal(focus.inputOutline, 'none', 'A busca não deve ter dois contornos de foco');
              assert.notEqual(focus.formShadow, 'none', 'O formulário deve manter indicação de foco');
              assert.equal(focus.formBorder, theme === 'dark' ? 'rgb(211, 227, 214)' : 'rgb(52, 84, 66)');
              await search.press('Tab');
              assert.ok(await page.evaluate(() => {
                const active = document.activeElement;
                return active && active !== document.body && getComputedStyle(active).outlineStyle !== 'none';
              }), 'O próximo controle deve manter foco visível pelo teclado');
              await page.evaluate(()=>document.activeElement.blur());
            }
            const metrics=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,content:document.documentElement.scrollWidth}));
            await page.screenshot({path:`auditoria/${name}-${width}-${theme}.png`,fullPage:true});
            results.push({name,width,theme,...metrics,pass:metrics.content<=metrics.viewport+1});
          }
          // Checkout integral na fixture: nenhum pedido é enviado à loja.
          await openCheckout(page);
          if (width === 390) {
            await page.getByText('Privacidade do pedido', { exact: true }).press('Enter');
            await page.getByText('Se você usar a busca de endereço', { exact: false }).waitFor();
            await page.getByText('Privacidade do pedido', { exact: true }).press('Enter');
          }
          assert.equal(await page.locator('#drawer-postal_code').count(),0);
          assert.ok((await page.locator('.order-panel').innerText()).includes('Condomínio Ipês'));
          await page.locator('button[form="order-delivery-form"]').click();
          await page.locator('#drawer-name-error').waitFor();
          await page.locator('#drawer-name').fill('Cliente fictício de auditoria');
          await page.locator('#drawer-cash').check();
          await page.locator('#drawer-change').fill('Não preciso de troco');
          await page.locator('button[form="order-delivery-form"]').click();
          await page.getByText('Mensagem pronta para o WhatsApp',{exact:true}).waitFor();
          const link=await page.getByRole('link',{name:'Abrir WhatsApp do Revendedor'}).getAttribute('href');
          assert.equal(new URL(link).origin,'https://wa.me');
          assert.match(new URL(link).searchParams.get('text'),/portaria/);
          results.push({name,width,checkout:true,pass:true});
          console.log('Checkout aprovado:',name,width);
          if (width === 390) {
            await verifyDelivery(page, name);
            results.push({name,width,deliveryRecovery:true,pass:true});
            await verifyInvalidLink(page);
            results.push({name,width,invalidLinkRecovery:true,pass:true});
          }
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
  assert.ok(results.length === engines.length * (sizes.length * 4 + 2) && results.every(r=>r.pass),'Falhas na auditoria responsiva/checkout');
})().catch(error=>{console.error(error);process.exitCode=1;});
