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
const phone = '5500000000000';
// Injeta dados descartáveis no mesmo controlador usado pela API, sem criar pool MySQL.
const database = require.resolve('../backend/src/config/database');
require.cache[database] = {
  id: database,
  filename: database,
  loaded: true,
  exports: {
    isUsingFallback: () => true,
    mockData: { products, orders: [], order_items: [], store_settings: { whatsapp_number: phone } },
  },
};
const { createOrder, recoverOrder } = require('../backend/src/controllers/ordersController');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.woff2':'font/woff2'};
http.createServer(async (req,res)=>{
 const url = new URL(req.url,'http://127.0.0.1');
 const json = (data,status=200)=>{res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data));};
 if(url.pathname==='/api/products') return json(products);
 if(url.pathname==='/api/categories') return json(categories);
 if(url.pathname==='/api/features') return json({customerAccounts:false, commercialOrders:true});
 if(url.pathname==='/api/admin/settings') return json({store_name:'FRANCISCO — Auditoria',whatsapp_number:phone,greeting_message:''});
 if(url.pathname.startsWith('/api/reviews/products/')) return json({total:0,average:0,reviews:[]});
 if(url.pathname==='/api/status') return json({status:'ok',modo_banco:'Fixture de teste'});
 if (req.method === 'POST' && ['/api/orders', '/api/orders/recover'].includes(url.pathname)) {
   let raw = '';
   for await (const chunk of req) {
     raw += chunk;
     if (raw.length > 100000) return json({ erro: 'Limite' }, 413);
   }
   let body;
   try { body = JSON.parse(raw); } catch { return json({ erro: 'JSON inválido' }, 400); }
   let status = 200;
   const response = { status(code) { status = code; return this; }, json(data) { return json(data, status); } };
   const handler = url.pathname.endsWith('/recover') ? recoverOrder : createOrder;
   return handler({ body }, response);
 }
 if(url.pathname.startsWith('/api/'))return json({erro:'Não autorizado'},401);
 let filename=path.resolve(root,'.'+decodeURIComponent(url.pathname));
 if(filename!==root && !filename.startsWith(root+path.sep)){res.writeHead(403);return res.end();}
 if(['/', '/admin', '/admin/', '/previa', '/privacidade', '/privacidade/', '/termos', '/termos/', '/meus-dados', '/meus-dados/'].includes(url.pathname))filename=path.join(root,'index.html');
 try {const data=fs.readFileSync(filename);res.writeHead(200,{'Content-Type':mime[path.extname(filename)]||'application/octet-stream'});res.end(data);}
 catch {
   const fallback = fs.readFileSync(path.join(root, '404.html'));
   res.writeHead(404, { 'Content-Type': mime['.html'] });
   res.end(fallback);
 }
}).listen(4173,'127.0.0.1',()=>console.log('Servidor de auditoria isolado em 4173'));
