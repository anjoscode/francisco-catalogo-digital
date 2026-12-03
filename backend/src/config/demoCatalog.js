const { products } = require('./demoCatalog.json');
const { normalizeName } = require('./bortolettoCatalog');
const migrationKey = 'demo_catalog_20261203_v1';
const categoryKey = (slug, name) => slug + ':' + normalizeName(name);

function addDemoToMemory(data) {
  const categories = new Map(data.categories.map(c => [c.slug,c]));
  const known = new Set(data.products.map(p => categoryKey(data.categories.find(c=>c.id===p.category_id)?.slug,p.name)));
  let id = Math.max(0,...data.products.map(p=>Number(p.id)||0));
  for (const row of products) {
    const category=categories.get(row.category);
    if (!category || known.has(categoryKey(row.category,row.name))) continue;
    data.products.push({id:++id,category_id:category.id,category_name:category.name,name:row.name,description:row.description,price:row.price,image_url:row.image_url,is_active:1,is_featured:0,created_at:new Date()});
    known.add(categoryKey(row.category,row.name));
  }
}

// Importação explícita e única. Não reativa, altera preço ou recria produtos que o gestor editou/deletou após a migração.
async function importDemoCatalog(pool) {
  await pool.query('CREATE TABLE IF NOT EXISTS francisco_migrations (name VARCHAR(150) PRIMARY KEY, applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)');
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();
    const [marker] = await connection.execute('INSERT IGNORE INTO francisco_migrations (name) VALUES (?)',[migrationKey]);
    if (!marker.affectedRows) { await connection.rollback(); return { inserted:0, alreadyApplied:true }; }
    const [categories]=await connection.query('SELECT id, slug FROM categories');
    const ids=new Map(categories.map(c=>[c.slug,c.id]));
    if (!ids.has('oleos-e-hidratantes') && ids.has('oleos-hidratantes')) ids.set('oleos-e-hidratantes',ids.get('oleos-hidratantes'));
    const [existing]=await connection.query('SELECT p.name, c.slug FROM products p JOIN categories c ON p.category_id=c.id');
    const known=new Set(existing.map(p=>categoryKey(p.slug==='oleos-hidratantes'?'oleos-e-hidratantes':p.slug,p.name)));
    let inserted=0;
    for (const row of products) {
      if (!ids.has(row.category)) throw Error('Categoria não encontrada: '+row.category);
      if (known.has(categoryKey(row.category,row.name))) continue;
      await connection.execute('INSERT INTO products (category_id, name, description, price, image_url, is_featured, is_active) VALUES (?, ?, ?, ?, ?, 0, 1)',[ids.get(row.category),row.name,row.description,row.price,row.image_url]);
      known.add(categoryKey(row.category,row.name));
      inserted++;
    }
    await connection.commit();
    return {inserted,alreadyApplied:false};
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally { connection.release(); }
}
module.exports={products,addDemoToMemory,importDemoCatalog};
