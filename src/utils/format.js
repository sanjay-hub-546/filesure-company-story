export const num = v => typeof v === 'number' && Number.isFinite(v);
export function parseDate(s) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s ?? '')) return null;
  const d = new Date(s + 'T00:00:00Z');
  return !isNaN(d) && d.toISOString().startsWith(s) ? d : null;
}
export const fmtDate = s => parseDate(s)?.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) ?? `Invalid date (${s || 'blank'})`;
export const money = v => num(v) ? `₹${v.toLocaleString('en-IN')} L` : 'Not reported';
export const pct = v => num(v) ? `${v > 0 ? '+' : ''}${v.toFixed(1)}%` : 'Not comparable';
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
