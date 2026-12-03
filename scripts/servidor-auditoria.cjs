// Servidor isolado de auditoria. Somente dados fictícios de teste; nunca conecta à produção.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../frontend/dist');
const categories = [
  {id:1,name:'Perfumes Femininos',slug:'perfumes-femininos'},
  {id:2,name:'Perfumes Masculinos',slug:'perfumes-masculinos'},
  {id:3,name:'Cuidados Pessoais',slug:'cuidados-pessoais'},
  {id:4,name:'Óleos e Hidratantes',slug:'oleos-hidratantes'},
  {id:5,name:'Massagem & Alívio',slug:'massagem-alivio'},
  {id:6,name:'Saúde & Cafés',slug:'saude-cafes'}
];
const products = categories.flatMap(c=>Array.from({length:4},(_,i)=>({
  id:c.id*10+i, name:'Produto de teste '+c.id+' '+i+' (100 ml)', category_id:c.id,category_name:c.name,
  description:'Exemplo exclusivo para auditoria automatizada.',price:50,image_url:'/images/atlantica-1.webp',is_active:1,is_featured:i===0?1:0
})));
const address = 'Av. Papa João Paulo, 5444, Vila Aeroporto, Condomínio Ipês — retirada na portaria';
const phone = '5500000000000';
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer(async (req,res)=>{
 const url = new URL(req.url,'http://127.0.0.1');
 const json = (data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
 if(url.pathname==='/api/products') return json(products);
 if(url.pathname==='/api/categories') return json(categories);
 if(url.pathname==='/api/features') return json({customerAccounts:false});
 if(url.pathname==='/api/admin/settings') return json({store_name:'FRANCISCO — Auditoria',whatsapp_number:phone,greeting_message:''});
 if(url.pathname.startsWith('/api/reviews/products/')) return json({total:0,average:0,reviews:[]});
 if(url.pathname==='/api/status') return json({status:'ok',modo_banco:'Fixture de teste'});
 if(url.pathname==='/api/orders' && req.method==='POST'){
   let raw=''; for await (const chunk of req) {raw+=chunk;if(raw.length>100000)return json({erro:'Limite'},413);}
   const data=JSON.parse(raw);
   if(!data.customer_name || data.delivery_address || !data.items?.length)return json({erro:'Pedido inválido'},400);
   const total=data.items.reduce((sum,item)=>sum+50*item.quantity,0);
   return json({id:1,total_amount:total,whatsapp_url:'https://wa.me/'+phone+'?text='+encodeURIComponent('Pedido de teste — '+address)},201);
 }
 if(url.pathname.startsWith('/api/'))return json({erro:'Não autorizado'},401);
 let filename=path.resolve(root,'.'+decodeURIComponent(url.pathname));
 if(filename!==root && !filename.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 if(['/', '/admin','/previa'].includes(url.pathname))filename=path.join(root,'index.html');
 try {const data=fs.readFileSync(filename);res.writeHead(200,{'Content-Type':mime[path.extname(filename)]||'application/octet-stream'});res.end(data);}
 catch{res.writeHead(404);res.end('Not found');}
}).listen(4173,'127.0.0.1',()=>console.log('Servidor de auditoria isolado em 4173'));
