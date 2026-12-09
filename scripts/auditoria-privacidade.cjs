const {chromium} = require('playwright');
const assert = require('node:assert/strict');
(async()=>{
  const browser=await chromium.launch();
  try {
    for(const viewport of [{width:390,height:844},{width:1366,height:768}]){
      const page=await browser.newPage({viewport,reducedMotion:'reduce'});
      await page.goto('http://127.0.0.1:4173/');
      const footer=page.getByRole('navigation',{name:'Privacidade e condições de uso'});
      for(const [href,title] of [['/privacidade','Política de Privacidade'],['/termos','Termos de Uso'],['/meus-dados','Meus dados pessoais']]){
        await footer.getByRole('link',{name:title,exact:true}).click();
        await page.getByRole('heading',{name:title,level:1}).waitFor();
        assert.equal(new URL(page.url()).pathname,href);
        const contact=page.getByRole('link',{name:'Atendimento sobre dados pessoais pelo WhatsApp (nova aba)'});
        await contact.waitFor();
        assert.match(await contact.getAttribute('href'),/^https:\/\/wa\.me\/5500000000000\?text=/);
        await page.getByRole('button',{name:'Tema escuro'}).click();
        assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
        await page.getByRole('button',{name:'Tema claro'}).click();
        assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
        await page.reload();
        await page.getByRole('heading',{name:title,level:1}).waitFor();
        await page.getByRole('link',{name:'Voltar ao catálogo'}).click();
        await footer.waitFor();
      }
      await page.close();
      console.log('Privacidade:',viewport.width,'OK');
    }
  }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
