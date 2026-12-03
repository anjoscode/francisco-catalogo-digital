import { useState } from 'react';

const palette = ['#428162','#b99a62','#80958a','#a56d5b','#727b9c','#b5b5a0'];
const money = value => value.toLocaleString('pt-BR', {style:'currency',currency:'BRL'});
function ChartPanel({ title, data, types, initial, currency = false }) {
  const [kind, setKind] = useState(initial);
  const total = data.reduce((sum, row) => sum + row.value, 0);
  const maximum = Math.max(1, ...data.map(row => row.value));
  const format = value => currency ? money(value) : value.toLocaleString('pt-BR');
  const width = Math.max(320, data.length * 62);
  const labelEvery = Math.max(1, Math.ceil(data.length / 12));
  const x = i => 38 + (width - 68) * (i + .5) / Math.max(1,data.length);
  const y = value => 140 - value / maximum * 110;
  const positiveRows = data.filter(row => row.value > 0);
  const segments = positiveRows.map((row,i) => {
    const start = positiveRows.slice(0,i).reduce((sum,item) => sum + item.value,0) / total * 100;
    const end = start + row.value / total * 100;
    return palette[i % palette.length] + ' ' + start + '% ' + end + '%';
  });
  const circular = kind === 'pie' || kind === 'donut';
  return <section className="admin-surface admin-chart-panel">
    <div className="admin-chart-heading"><h3>{title}</h3><label><span>Visualização</span><select value={kind} onChange={e => setKind(e.target.value)}>{types.map(([value,label]) => <option key={value} value={value}>{label}</option>)}</select></label></div>
    {!data.length || (circular && !total) ? <p className="admin-chart-empty">Sem dados para exibir neste período.</p> : circular ? <div className="admin-chart-circle-row">
      <div className={'admin-chart-circle '+(kind === 'donut' ? 'is-donut' : '')} style={{background:'conic-gradient('+segments.join(',')+')'}} aria-hidden="true">{kind === 'donut' && <strong>{format(total)}</strong>}</div>
      <ul className="admin-chart-legend">{data.filter(row => row.value > 0).map((row,i) => <li key={row.label}><i style={{background:palette[i%palette.length]}}/><span>{row.label}</span><b>{format(row.value)} · {(100*row.value/total).toLocaleString('pt-BR',{maximumFractionDigits:1})}%</b></li>)}</ul>
    </div> : <div className="admin-chart-scroll"><svg viewBox={'0 0 '+width+' 176'} style={{minWidth:width+'px'}} role="img" aria-label={title}>
      {[0,.25,.5,.75,1].map(f => <line key={f} x1="30" x2={width-15} y1={y(maximum*f)} y2={y(maximum*f)} stroke="var(--panel-edge)" strokeWidth="1"/>)}
      {kind === 'line' && <polyline points={data.map((row,i)=>x(i)+','+y(row.value)).join(' ')} fill="none" stroke="var(--panel-graph)" strokeWidth="2.5"/>}
      {data.map((row,i)=><g key={row.label}>
        {kind === 'bar' ? <rect x={x(i)-12} y={y(row.value)} width="24" height={140-y(row.value)} fill="var(--panel-graph)"/> : <circle cx={x(i)} cy={y(row.value)} r="4" fill="var(--panel-graph)"/>}
        <text x={x(i)} y={y(row.value)-7} textAnchor="middle" fill="currentColor" fontSize="10">{row.value > 0 ? format(row.value) : ''}</text>
        {(i % labelEvery === 0 || i === data.length - 1) && <text x={x(i)} y="158" textAnchor="middle" fill="currentColor" fontSize="10">{/^\d{2}\/\d{2}\/\d{4}$/.test(row.label) ? row.label.slice(0,5) : row.label}</text>}
        <title>{row.label}: {format(row.value)}</title>
      </g>)}
    </svg></div>}
    <details className="admin-chart-data"><summary>Dados do gráfico</summary><dl>{data.map(row=><div key={row.label}><dt>{row.label}</dt><dd>{format(row.value)}</dd></div>)}</dl></details>
  </section>;
}

export default function AdminCharts({ dates, products, activeCount, orders, orderLabels }) {
  const statusData = Object.entries(orders.reduce((result,order)=>{
    const label = orderLabels[order.status] || 'Não informado';
    result[label] = (result[label] || 0) + 1;
    return result;
  },{})).map(([label,value])=>({label,value}));
  const delivered = orders.filter(order=>order.status === 'entregue');
  const deliveredValue = delivered.reduce((sum,order)=>sum+(Number.isFinite(Number(order.total_amount)) ? Number(order.total_amount) : 0),0);
  const timeTypes = [['bar','Barras'],['line','Linhas']];
  const shareTypes = [['donut','Rosca'],['pie','Pizza'],['bar','Barras']];
  return <div className="admin-analytics admin-analytics-refined">
    <ChartPanel title="Pedidos por data" data={dates.map(([label,value])=>({label,value}))} types={timeTypes} initial="bar"/>
    <ChartPanel title="Produtos por situação no catálogo" data={[{label:'Ativos',value:activeCount},{label:'Inativos',value:products.length-activeCount}]} types={shareTypes} initial="donut"/>
    <ChartPanel title="Pedidos por situação" data={statusData} types={shareTypes} initial="pie"/>
    <section className="admin-surface admin-delivered-summary"><h3>Valor dos pedidos retirados</h3><strong>{money(deliveredValue)}</strong><p>{delivered.length} pedidos retirados no período selecionado. Não representa confirmação de pagamento ou lucro.</p></section>
  </div>;
}
