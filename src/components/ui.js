import { esc, money, pct, fmtDate, num } from '../utils/format.js';
import { financialSeries } from '../services/analysis.js';
import { generateCompanyTimeline, summarise } from '../services/story.js';
const $ = s => document.querySelector(s);
const tone = v => !num(v) ? '' : v >= 0 ? 'up' : 'down';
const empty = t => `<p class="empty">${t}</p>`;
let charts = [];
export function render(d, issues) {
  const c = d.company, series = financialSeries(d.filings);
  const years = [...new Set(d.filings.map(f => f.financialYear))].sort();
  const crit = issues.filter(i => i.severity === 'Critical').length;
  $('#name').textContent = c.name ?? 'Unnamed company';
  $('#summary').textContent = summarise(d, issues);
  $('#facts').innerHTML = [['CIN', c.cin], ['Industry', c.industry], ['Incorporated', fmtDate(c.incorporationDate)], ['Company status', c.status],
    ['Years covered', years.length ? `FY ${years[0]} to ${years.at(-1)}` : 'None'], ['Filing records', d.filings.length],
    ['Data quality', crit ? `Needs verification (${crit} critical)` : issues.length ? 'Review advised' : 'No issues detected']]
    .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v ?? 'Not available')}</dd></div>`).join('');
  const z = series.at(-1);
  $('#cards').innerHTML = z ? [['Revenue', z.revenue, z.revenueChange], ['Total expenses', z.totalExpenses], ['Profit before tax', z.profitBeforeTax], ['Profit after tax', z.profitAfterTax, z.patChange]]
    .map(([k, v, ch]) => `<article><h3>${k}, FY ${z.fy}</h3><b>${money(v)}</b>${ch === undefined ? '' : `<span class="${tone(ch)}">${pct(ch)} year on year</span>`}</article>`).join('') : empty('No financial statements to show.');
  drawCharts(series);
  $('#yoy').innerHTML = series.map(r => `<tr><td data-label="Year">${r.fy}</td><td data-label="Revenue">${money(r.revenue)}</td><td data-label="Revenue change" class="${tone(r.revenueChange)}">${pct(r.revenueChange)}</td><td data-label="Profit after tax">${money(r.profitAfterTax)}</td><td data-label="Profit change" class="${tone(r.patChange)}">${pct(r.patChange)}</td></tr>`).join('');
  const groups = {};
  generateCompanyTimeline(d).forEach(e => (groups[e.fy] ??= []).push(e));
  $('#events').innerHTML = Object.keys(groups).sort().map(fy => `<li><h3>${fy === 'Undated' ? fy : `FY ${esc(fy)}`}</h3><ul>${groups[fy].map(e => `<li class="${e.type === 'Late filing' ? 'late' : ''}"><time>${esc(fmtDate(e.date))}</time><span><strong>${e.type}:</strong> ${esc(e.text)}</span></li>`).join('')}</ul></li>`).join('') || empty('No events recorded.');
  for (const [id, key, label] of [['#fy', 'financialYear', 'All years'], ['#form', 'formType', 'All forms'], ['#status', 'status', 'All statuses']])
    $(id).innerHTML = `<option value="">${label}</option>` + [...new Set(d.filings.map(f => f[key]))].sort().map(v => `<option>${esc(v)}</option>`).join('');
  const drawTable = () => {
    const q = $('#q').value.toLowerCase();
    const rows = d.filings.filter(f => [['#fy', 'financialYear'], ['#form', 'formType'], ['#status', 'status']].every(([id, k]) => !$(id).value || String(f[k]) === $(id).value) && Object.values(f).join(' ').toLowerCase().includes(q));
    $('#rows').innerHTML = rows.map(f => {
      const n = issues.filter(i => i.affected === `${f.formType} FY ${f.financialYear}` || (f.formType === 'AOC-4' && i.affected === `FY ${f.financialYear}`)).length;
      return `<tr><td data-label="Year">${esc(f.financialYear)}</td><td data-label="Form">${esc(f.formType)}</td><td data-label="Filed">${esc(fmtDate(f.filingDate))}</td><td data-label="Status">${esc(f.status)}</td><td data-label="Description">${esc(f.description)} <small>${esc(f.id)}, ref ${esc(f.srn)}</small></td><td data-label="Data quality" class="${n ? 'down' : 'up'}">${n ? `${n} to review` : 'No issues found'}</td></tr>`;
    }).join('') || `<tr><td colspan="6">No filings match. Clear a filter to see more.</td></tr>`;
  };
  ['#q', '#fy', '#form', '#status'].forEach(id => $(id).oninput = drawTable);
  $('#q').value = '';
  drawTable();
  $('#issuelist').innerHTML = issues.map(i => `<article class="${i.severity}"><h3>${i.title}</h3><p class="meta"><b>${i.severity}</b>, ${i.kind}. Affects ${esc(i.affected)}.</p><dl>${[['What was detected', i.detected], ['Why it matters', i.why], ['How it was handled', i.handled], ['Manual verification', i.verify ? 'Recommended' : 'Not needed']].map(([k, v]) => `<dt>${k}</dt><dd>${esc(v)}</dd>`).join('')}</dl></article>`).join('') || empty('No issues detected by these checks. This is not an audit.');
}
function drawCharts(s) {
  charts.forEach(c => c.destroy()); charts = [];
  if (!window.Chart) { $('#chartnote').textContent = 'Charts could not load. The figures are in the table below.'; return; }
  const make = (id, type, sets) => charts.push(new Chart($(id), { type, data: { labels: s.map(r => r.fy), datasets: sets.map(([label, key, color]) => ({ label, data: s.map(r => r[key]), backgroundColor: color, borderColor: color, spanGaps: false })) }, options: { maintainAspectRatio: false, animation: false } }));
  make('#c1', 'bar', [['Revenue (₹ lakh)', 'revenue', '#2457c5'], ['Expenses (₹ lakh)', 'totalExpenses', '#9aabc8']]);
  make('#c2', 'line', [['Profit after tax (₹ lakh)', 'profitAfterTax', '#0f2344']]);
  make('#c3', 'bar', [['Revenue change %', 'revenueChange', '#2457c5'], ['Profit change %', 'patChange', '#1c7c54']]);
}
