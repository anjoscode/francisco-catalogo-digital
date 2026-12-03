const test=require('node:test');
const assert=require('node:assert/strict');
const {products,addDemoToMemory,importDemoCatalog}=require('../src/config/demoCatalog');
const categories=[...new Set(products.map(p=>p.category))].map((slug,i)=>({id:i+1,slug,name:slug}));
test('16 produtos reais para demonstração com fontes e sem estoque inventado',()=>{
 assert.equal(products.length,16);
 for(const p of products){assert.ok(p.price>0);assert.ok(p.price_source.startsWith('https://'));assert.equal(p.is_active,1);assert.equal('stock' in p,false);assert.ok(!/sensual/i.test(p.name));}
 const data={categories,products:[]};addDemoToMemory(data);assert.equal(data.products.length,16);data.products[0].price=42;addDemoToMemory(data);assert.equal(data.products.length,16);assert.equal(data.products[0].price,42);
});
test('migração insere uma vez e preserva os produtos existentes',async()=>{
 let applied=false,committed=0,inserted=0;
 const connection={beginTransaction:async()=>{},rollback:async()=>{},release:()=>{},commit:async()=>{applied=true;committed++;},
 query:async sql=>[sql.startsWith('SELECT id')?categories:[{name:products[0].name,slug:products[0].category}]],
 execute:async(sql,args)=>{if(sql.startsWith('INSERT IGNORE'))return [{affectedRows:applied?0:1}];assert.equal(args.length,5);inserted++;return [{affectedRows:1}];}};
 const pool={query:async()=>{},getConnection:async()=>connection};
 assert.deepEqual(await importDemoCatalog(pool),{inserted:15,alreadyApplied:false});
 assert.deepEqual(await importDemoCatalog(pool),{inserted:0,alreadyApplied:true});assert.equal(committed,1);assert.equal(inserted,15);
});
