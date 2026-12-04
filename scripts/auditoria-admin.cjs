// Testes de interface com API simulada exclusivamente no endereço local.
// Nenhuma credencial, pedido ou cadastro comercial é usado.
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const origin='http://127.0.0.1:4173';
async function scenario(browser,width,height) {
 const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
 page.setDefaultTimeout(12000);
 const user={id:1,name:'Gestor fictício',email:'auditoria@example.invalid',role:'admin'};
 const token='fixture.'+Buffer.from(JSON.stringify({exp:Math.floor(Date.now()/1000)+3600})).toString('base64url')+'.fixture';
 let categories=[{id:1,name:'Perfumes Femininos',slug:'perfumes-femininos'}];
 let products=[{id:1,name:'Produto teste 100 ml',category_id:1,category_name:categories[0].name,price:50,description:'Fixture',image_url:'/images/atlantica-1.webp',is_active:1,is_featured:0}];
 const commonOrder={customer_phone:'Direto no WhatsApp',payment_method:'pix',total_amount:50,status:'pendente',created_at:new Date().toISOString(),notes:''};
 const orders=[
   {...commonOrder,id:1,customer_name:'Cliente fictício',fulfillment_method:'pickup',delivery_address:'Retirada na portaria'},
   {...commonOrder,id:2,customer_name:'Cliente fictício da entrega',fulfillment_method:'delivery',delivery_address:'Rua Fictícia, 10'},
   {...commonOrder,id:3,customer_name:'Registro fictício anterior',delivery_address:'Local anterior'},
 ];
 let settings={store_name:'FRANCISCO — Auditoria',whatsapp_number:'5500000000000',greeting_message:'Fixture'};
 let reviews=[{id:1,product_name:products[0].name,rating:5,comment:'Comentário fictício',updated_at:new Date().toISOString(),status:'pending'}];
 const observed=[];
 page.on('dialog',d=>d.accept());
 await page.route(origin+'/api/**',async route=>{
   const r=route.request(),u=new URL(r.url()),p=u.pathname,m=r.method(),body=r.postDataJSON?.();
   const send=(data,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
   const authorized=r.headers().authorization==='Bearer '+token;
   if(p==='/api/features')return send({customerAccounts:false});
   if(p==='/api/status')return send({status:'ok',modo_banco:'Fixture de teste'});
   if(p==='/api/categories'&&m==='GET')return send(categories);
   if(p==='/api/auth/login'&&m==='POST')return body?.email===user.email&&body?.password==='teste-isolado'?send({user,token}):send({erro:'Credenciais inválidas'},401);
   if(p==='/api/products'&&m==='GET')return send(products);
   if(p==='/api/admin/settings'&&m==='GET')return send(settings);
   if(!authorized)return send({erro:'Não autorizado'},401);
   if(p==='/api/auth/me')return send({user});
   if(p==='/api/orders'&&m==='GET')return send(orders);
   if(p==='/api/products'&&m==='POST'){const row={...body,id:2,category_name:categories.find(c=>c.id===body.category_id)?.name,is_active:Number(body.is_active),is_featured:Number(body.is_featured)};products.push(row);observed.push('create');return send(row,201);}
   if(/^\/api\/products\/\d+$/.test(p)){const id=Number(p.split('/').pop());if(m==='PUT'){products=products.map(row=>row.id===id?{...row,...body,is_active:Number(body.is_active),is_featured:Number(body.is_featured)}:row);observed.push('edit');return send({ok:true});}if(m==='DELETE'){products=products.filter(row=>row.id!==id);observed.push('delete');return send({ok:true});}}
   if(p==='/api/categories'&&m==='POST'){const row={id:2,name:body.name,slug:'categoria-teste'};categories.push(row);observed.push('category');return send(row,201);}
   if(p==='/api/orders/1/items')return send([{id:1,quantity:1,product_name:'Produto teste 100 ml',unit_price:50}]);
   if(/^\/api\/orders\/\d+\/status$/.test(p)&&m==='PATCH'){
     const id=Number(p.split('/')[3]);
     const order=orders.find(row=>row.id===id);
     order.status=body.status;observed.push('order');return send({ok:true});
   }
   if(p==='/api/admin/settings'&&m==='PUT'){settings={...settings,...body};observed.push('settings');return send(settings);}
   if(p==='/api/reviews/moderation'&&m==='GET')return send(reviews.filter(x=>x.status===u.searchParams.get('status')));
   if(p==='/api/reviews/moderation/1'&&m==='PATCH'){reviews[0].status=body.status;observed.push('review');return send({ok:true});}
   return send({erro:'Rota de teste não prevista'},404);
 });
 async function nav(name){const menu=page.locator('.admin-sidebar-toggle');if(await menu.isVisible()&&await menu.getAttribute('aria-expanded')!=='true')await menu.click();await page.locator('#admin-navigation').getByRole('button',{name,exact:name!=='Pedidos'}).click();}
 async function submitLogin(password){await page.locator('#admin-email').fill(user.email);await page.locator('#admin-password').fill(password);await page.locator('.btn-admin-login-submit').click();}
 try {
   await page.goto(origin+'/admin');
   await page.getByRole('heading',{name:'Login Administrativo'}).waitFor();
   await submitLogin('incorreta');
   await page.getByText('Credenciais inválidas',{exact:true}).first().waitFor();
   await submitLogin('teste-isolado');
   await page.getByRole('heading',{name:'Painel Administrativo'}).waitFor();
   await page.getByText('Visão geral da loja',{exact:true}).waitFor();
   await page.getByText('Cliente fictício',{exact:true}).waitFor();
   await nav('Produtos');
   await page.getByText('Produto teste 100 ml',{exact:true}).waitFor();
   await page.locator('.admin-tab-pane').getByRole('button',{name:/Cadastrar|Novo Produto/i}).first().click();
   await page.locator('#prod-name').fill('Cadastro fictício 15 ml');
   await page.locator('#prod-price').fill('25');
   await page.locator('#prod-desc').fill('Produto exclusivo do teste.');
   await page.locator('.btn-modal-save').click();
   const row=page.getByRole('row').filter({hasText:'Cadastro fictício 15 ml'});
   await row.waitFor();
   await row.getByRole('button',{name:'Editar',exact:true}).click();
   await page.locator('#prod-price').fill('30');
   await page.locator('.btn-modal-save').click();
   await page.getByRole('button',{name:'Confirmar novo preço'}).click();
   await row.getByText(/30,00/).waitFor();
   await row.locator('.switch-toggle').click();
   await row.getByText('Pausado',{exact:true}).waitFor();
   await row.locator('.switch-toggle').click();
   await row.getByText('Ativo',{exact:true}).waitFor();
   await row.locator('.btn-toggle-featured').click();
   await row.getByText('★ Destaque',{exact:true}).waitFor();
   await row.getByRole('button',{name:'Excluir Cadastro fictício 15 ml'}).click();
   await row.waitFor({state:'detached'});
   await nav('Categorias');
   await page.getByLabel('Nome da nova categoria').fill('Categoria fictícia');
   await page.getByRole('button',{name:'Cadastrar categoria'}).click();
   await page.getByText('Categoria fictícia',{exact:true}).waitFor();
   await nav('Pedidos');
   const fulfillment=page.getByLabel('Recebimento',{exact:true});
   await fulfillment.selectOption('legacy');
   await page.getByText('Local anterior',{exact:false}).waitFor();
   await fulfillment.selectOption('pickup');
   await page.getByRole('button',{name:'Ver itens',exact:true}).click();
   await page.getByRole('heading',{name:'Itens do pedido #1'}).waitFor();
   await page.getByText(/Produto teste 100 ml.*por unidade/).waitFor();
   await page.getByRole('button',{name:'Fechar',exact:true}).click();
   const pickupStatus=page.getByLabel('Situação do pedido 1');
   assert.equal(await pickupStatus.locator('option[value="saiu_entrega"]').count(),0);
   await pickupStatus.selectOption('pronto_retirada');
   await page.waitForFunction(()=>document.querySelector('.select-status')?.value==='pronto_retirada',null,{polling:100});
   await fulfillment.selectOption('delivery');
   await page.getByText('Rua Fictícia, 10',{exact:false}).waitFor();
   const deliveryStatus=page.getByLabel('Situação do pedido 2');
   assert.equal(await deliveryStatus.locator('option[value="pronto_retirada"]').count(),0);
   await deliveryStatus.selectOption('saiu_entrega');
   await page.waitForFunction(()=>document.querySelector('.select-status')?.value==='saiu_entrega',null,{polling:100});
   await nav('Avaliações');
   await page.getByText('Comentário fictício',{exact:true}).waitFor();
   await page.getByRole('button',{name:'Aprovar',exact:true}).click();
   await page.getByText('Avaliação aprovada.',{exact:true}).waitFor();
   await nav('Configurações');
   await page.locator('#setting-store-name').fill('FRANCISCO — Teste');
   await page.locator('#setting-whatsapp').fill('5500000000001');
   await page.getByRole('button',{name:'Salvar Alterações de Configuração'}).click();
   await page.getByText('Configurações da loja e WhatsApp salvas com sucesso!',{exact:true}).waitFor();
   assert.ok(['create','edit','delete','category','order','review','settings'].every(action=>observed.includes(action)));
   assert.equal(orders[0].status,'pronto_retirada');
   assert.equal(orders[1].status,'saiu_entrega');
   assert.equal(reviews[0].status,'approved');
   assert.equal(settings.store_name,'FRANCISCO — Teste');
   assert.equal(settings.whatsapp_number,'5500000000001');
   await page.getByRole('button',{name:'Sair',exact:true}).click();
   await page.waitForURL(origin+'/');
   assert.equal(await page.evaluate(() => localStorage.getItem('francisco_auth_token')),null);
   await page.goto(origin+'/admin');
   await page.getByRole('heading',{name:'Login Administrativo'}).waitFor();
   const expired = 'fixture.' + Buffer.from(JSON.stringify({ exp: 1 })).toString('base64url') + '.fixture';
   await page.evaluate(({ user, expired }) => {
     localStorage.setItem('francisco_auth_user', JSON.stringify(user));
     localStorage.setItem('francisco_auth_token', expired);
   }, { user, expired });
   await page.reload();
   await page.getByRole('heading',{name:'Login Administrativo'}).waitFor();
   await page.waitForFunction(() => !localStorage.getItem('francisco_auth_token'));
   console.log('ADMIN_APROVADO',width,observed.join(','));
   return {width,pass:true,observed};
 }catch(error){console.error('ADMIN_FALHA',width,error.message);await page.screenshot({path:'auditoria/admin-falha-'+width+'.png',fullPage:true}).catch(()=>{});return {width,pass:false,error:error.message,observed};}
 finally{await page.close();}
}
(async()=>{fs.mkdirSync('auditoria',{recursive:true});const browser=await chromium.launch({ executablePath: process.env.AUDIT_CHROMIUM_EXECUTABLE });try{const results=[];for(const [width,height] of [[1366,768],[390,844]])results.push(await scenario(browser,width,height));fs.writeFileSync('auditoria/admin-resultados.json',JSON.stringify(results,null,2));assert.ok(results.every(r=>r.pass),'Falha na auditoria administrativa');}finally{await browser.close();}})().catch(e=>{console.error(e);process.exitCode=1;});
