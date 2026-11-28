/* CarProbe regional pricing (proposal — change the numbers here).
   Prices are set by local purchasing power, the way Spotify/Netflix/YouTube price by country.
   m = monthly, y = yearly, p = one-time 30-day pass. */
const PRICE_REGIONS = {
  US:   { name: 'United States',            cur: 'USD', m: 4.99,  y: 39.99, p: 2.99 },
  CA:   { name: 'Canada',                   cur: 'CAD', m: 6.49,  y: 49.99, p: 3.99 },
  GB:   { name: 'United Kingdom',           cur: 'GBP', m: 3.99,  y: 29.99, p: 2.49 },
  EU:   { name: 'Europe (euro)',            cur: 'EUR', m: 4.49,  y: 34.99, p: 2.79 },
  AU:   { name: 'Australia',                cur: 'AUD', m: 7.49,  y: 59.99, p: 4.49 },
  AE:   { name: 'United Arab Emirates',     cur: 'AED', m: 14.99, y: 119,   p: 9.99 },
  SA:   { name: 'Saudi Arabia',             cur: 'SAR', m: 14.99, y: 119,   p: 9.99 },
  GULF: { name: 'Kuwait, Qatar, Bahrain, Oman', cur: 'USD', m: 3.99, y: 31.99, p: 2.49 },
  EG:   { name: 'Egypt',                    cur: 'EGP', m: 59,    y: 499,   p: 39 },
  TR:   { name: 'Türkiye',                  cur: 'TRY', m: 69.99, y: 549.99, p: 44.99 },
  IN:   { name: 'India',                    cur: 'INR', m: 99,    y: 799,   p: 59 },
  PK:   { name: 'Pakistan',                 cur: 'PKR', m: 299,   y: 2499,  p: 199 },
  MID:  { name: 'Other countries (mid)',    cur: 'USD', m: 1.99,  y: 15.99, p: 1.29 },
  LOW:  { name: 'Other countries (low)',    cur: 'USD', m: 0.99,  y: 7.99,  p: 0.69 }
};
const TZ_REGION = {
  'Africa/Cairo': 'EG',
  'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA', 'Asia/Kuwait': 'GULF', 'Asia/Qatar': 'GULF', 'Asia/Bahrain': 'GULF', 'Asia/Muscat': 'GULF',
  'Europe/London': 'GB', 'Europe/Istanbul': 'TR', 'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN', 'Asia/Karachi': 'PK',
  'Asia/Amman': 'MID', 'Asia/Beirut': 'MID', 'Africa/Casablanca': 'MID', 'Africa/Tunis': 'MID', 'Africa/Algiers': 'MID', 'Asia/Baghdad': 'MID',
  'America/Mexico_City': 'MID', 'America/Sao_Paulo': 'MID', 'America/Bogota': 'MID', 'America/Argentina/Buenos_Aires': 'MID', 'America/Lima': 'MID', 'America/Santiago': 'MID',
  'Europe/Warsaw': 'MID', 'Europe/Bucharest': 'MID', 'Europe/Sofia': 'MID', 'Europe/Belgrade': 'MID', 'Europe/Kyiv': 'MID', 'Europe/Kiev': 'MID', 'Europe/Moscow': 'MID',
  'Asia/Bangkok': 'MID', 'Asia/Kuala_Lumpur': 'MID', 'Africa/Johannesburg': 'MID',
  'Africa/Lagos': 'LOW', 'Africa/Nairobi': 'LOW', 'Africa/Accra': 'LOW', 'Africa/Addis_Ababa': 'LOW', 'Africa/Khartoum': 'LOW', 'Asia/Dhaka': 'LOW', 'Asia/Manila': 'LOW', 'Asia/Jakarta': 'LOW', 'Asia/Ho_Chi_Minh': 'LOW', 'Asia/Kathmandu': 'LOW', 'Asia/Colombo': 'LOW'
};
const EURO_TZ = ['Berlin','Paris','Madrid','Rome','Amsterdam','Brussels','Vienna','Lisbon','Athens','Helsinki','Dublin','Luxembourg','Bratislava','Ljubljana','Tallinn','Riga','Vilnius','Malta','Zagreb'];
function detectPriceRegion(){
  try { const saved = localStorage.getItem('cp_region'); if (saved && PRICE_REGIONS[saved]) return saved; } catch(e) {}
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch(e) {}
  if (TZ_REGION[tz]) return TZ_REGION[tz];
  if (tz.startsWith('Europe/') && EURO_TZ.includes(tz.split('/')[1])) return 'EU';
  if (tz.startsWith('Australia/')) return 'AU';
  if (/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|St_Johns)/.test(tz)) return 'CA';
  if (/^(America\/(New_York|Chicago|Denver|Los_Angeles|Phoenix|Anchorage|Detroit|Indiana)|Pacific\/Honolulu)/.test(tz)) return 'US';
  const lang = (navigator.language || '').toUpperCase();
  if (lang.endsWith('-EG')) return 'EG';
  return 'US';
}
function savePriceRegion(r){ try { localStorage.setItem('cp_region', r); } catch(e) {} }
function fmtPrice(amount, cur){
  const whole = Math.round(amount) === amount;
  try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: cur, currencyDisplay: cur === 'USD' ? 'symbol' : 'code', minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 }).format(amount); }
  catch(e) { return cur + ' ' + amount; }
}
function yearlySaving(r){ return Math.round((1 - r.y / (r.m * 12)) * 100); }
const PRO_FEATURES = ['Unlimited cars in your garage', 'Full "dig deeper" symptom guide', 'Part finder with saved parts', 'VIN lookup and exact-engine matching', 'AI diagnosis in your own words (coming soon)'];
const FREE_FEATURES = ['Your car\'s known weak points', 'Quick checks for each one', 'Basic symptom guide', 'Part names'];
function pricingHTML(regionId, opts){
  const r = PRICE_REGIONS[regionId], o = opts || {};
  const sel = `<label class="pr-region">Prices for <select data-region>${Object.keys(PRICE_REGIONS).map(k => `<option value="${k}" ${k===regionId?'selected':''}>${PRICE_REGIONS[k].name}</option>`).join('')}</select></label>`;
  const card = (key, title, price, per, note, best) => `<div class="pr-card${best?' best':''}">${best?'<span class="pr-badge">Best value</span>':''}<h3>${title}</h3><div class="pr-price">${price}<span>${per}</span></div><p class="pr-note">${note}</p>${o.button ? o.button(key) : ''}</div>`;
  return `${sel}<div class="pr-grid">
    ${card('free', 'Free', fmtPrice(0, r.cur), '', FREE_FEATURES.join(' · '), false)}
    ${card('monthly', 'Pro monthly', fmtPrice(r.m, r.cur), ' / month', 'Everything in Free, plus: ' + PRO_FEATURES.join(' · '), false)}
    ${card('yearly', 'Pro yearly', fmtPrice(r.y, r.cur), ' / year', 'All Pro features. Save ' + yearlySaving(r) + '% compared with monthly.', true)}
    ${card('pass', '30-day pass', fmtPrice(r.p, r.cur), ' once', 'All Pro features for 30 days. No subscription — for when you have one problem to fix.', false)}
  </div>`;
}
