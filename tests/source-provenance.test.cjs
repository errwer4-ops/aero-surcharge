'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const crypto = require('node:crypto');
const vm = require('node:vm');
const trust = require('../public/source-provenance');
const { loadNotices, validateNotices, validateRouteGroupNotices, loadRouteGroupNotices } = require('../scripts/validate_service_data.cjs');
const { normalizeRecord } = require('../lib/validation');
const { reconcileRecord } = require('../lib/validation/provenance');
const notices = loadNotices(fs.readFileSync('public/_shared.js', 'utf8'));
function row(code = '7C', month = '2026.11', index = 0) {
  const entry = trust.getComparisonNotice(code, month);
  return { airline: code, month, currency: entry.currency, sourceUrl: entry.sourceUrl,
    direction: entry.direction, departureCountry: entry.departureCountry,
    bandIndex: index, band: entry.bands[index], amount: entry.amounts[index] };
}
test('original PDF reconciliations cover all November bands of 7C, LJ and ZE', () => {
  for (const code of ['7C', 'LJ', 'ZE']) {
    const entry = trust.getNotice(code, '2026.11');
    assert.equal(entry.evidence.method, 'saved_official_notice_pdf_visual_review');
    assert.match(entry.evidence.sha256, /^[a-f0-9]{64}$/);
    entry.amounts.forEach((_, i) => assert.equal(trust.evaluateNotice(row(code, '2026.11', i)).status, 'verified'));
  }
  assert.equal(trust.getNotice('LJ', '2026.11').publishedAt, null, 'PDF does not provide publication date');
});
test('known October Eastar notice is independently bound to bId664', () => {
  const r = { ...row('ZE', '2026.10'), route: 'PUS-KMJ' };
  assert.equal(trust.evaluate(r).status, 'verified');
  assert.equal(trust.evaluate({ ...r, sourceUrl: trust.getNotice('ZE', '2026.11').sourceUrl }).status, 'unresolved');
  assert.equal(trust.evaluate({ ...r, route: 'ICN-NRT' }).status, 'unresolved');
  assert.equal(trust.evaluate({ ...r, route: null }).status, 'unresolved');
  assert.equal(trust.getNotice('ZE', '2026.10').publishedAt, '2026-09-21');
});

test('Air Premia November has six PDF bands, a non-price display gap and ticketing-day FX conditions', () => {
  const entry=trust.getNotice('YP','2026.11'),notice=notices.find(n=>n.code==='YP');
  assert.deepEqual(entry.amounts,[48,64,107,187,236,296]);
  assert.equal(entry.bands.length,6);assert.deepEqual(Array.from(notice.displayBandIndices),[0,1,null,2,3,4,5]);
  assert.equal(entry.publishedAt,'2026-10-27T09:18:18+09:00');
  assert.equal(entry.effectiveFrom,'2026-11-01');assert.equal(entry.effectiveTo,'2026-11-30');
  entry.amounts.forEach((_,i)=>assert.equal(trust.evaluateNotice(row('YP','2026.11',i)).status,'verified'));
  assert.equal(trust.evaluateNotice({...row('YP','2026.11',5),amount:251}).status,'unresolved');
  for(const lang of ['ko','en','ja','zh','fr','de'])assert(notice.period[lang].length>50);
});
test('Air Premia Ningbo condition has independent pre-cutoff evidence without replacing the monthly PDF review', () => {
  const entry = trust.getNotice('YP', '2026.11'), review = entry.conditionReview;
  const text = fs.readFileSync(review.evidenceFile, 'utf8');
  const receipt = JSON.parse(text);
  assert.equal(review.evidenceHashEncoding, 'utf8_lf');
  for (const copy of [text, text.replace(/\r?\n/g, '\r\n')]) {
    assert.equal(crypto.createHash('sha256').update(copy.replace(/\r\n/g, '\n'), 'utf8').digest('hex'), review.evidenceSha256);
  }
  assert.equal(receipt.id, review.id);
  assert.equal(receipt.sourceUrl, entry.sourceUrl);
  assert.equal(receipt.sourcePublishedAt, entry.publishedAt);
  assert.equal(receipt.sourceUpdatedAt, null);
  assert.equal(review.sourceUpdatedAt, null);
  assert.equal(receipt.informationCutoff, review.informationCutoff);
  assert.equal(receipt.reviewWindow.startedAt, review.reviewWindow.startedAt);
  assert.equal(receipt.reviewWindow.completedBy, review.reviewWindow.completedBy);
  assert(Date.parse(review.reviewWindow.startedAt) <= Date.parse(review.reviewWindow.completedBy));
  assert(Date.parse(review.reviewWindow.completedBy) < Date.parse(review.informationCutoff));
  assert.equal(receipt.access.browserBodyReturned, true);
  assert.equal(receipt.access.directHttpStatus, 403);
  assert.deepEqual(entry.routeConditions, receipt.routeConditions);
  const condition = entry.routeConditions[0];
  assert.equal(condition.route, 'ICN-NGB');
  assert.equal(condition.effectiveFrom, '2026-11-06');
  assert.equal(condition.dateBasis, 'payment');
  assert.equal(condition.sourceUpdatedAt, null);
  assert.equal(receipt.firstBandObservation.bandIndex, condition.bandIndex);
  assert(receipt.firstBandObservation.destinationsInSource.includes('닝보'));
  assert.equal(receipt.firstBandObservation.amount, 48);
  assert.equal(condition.amount, entry.amounts[condition.bandIndex]);
  const original = JSON.parse(fs.readFileSync('docs/review-evidence/source-reconciliation.json', 'utf8')).notices.find(n => n.airline === 'YP' && n.month === '2026.11');
  const { routeConditions, conditionReview, ...monthlyReview } = entry;
  assert.deepEqual(monthlyReview, original, 'all original amounts, dates and PDF evidence stay unchanged');
  assert.equal(trust.evaluateNotice(row('YP', '2026.11', 0)).effectiveFrom, '2026-11-01');
  assert(Object.isFrozen(condition) && Object.isFrozen(review), 'condition evidence remains immutable');
});
test('stale confidence strings cannot bless altered amounts, identity or missing metadata', () => {
  const base = row();
  for (const change of [{ amount: 44 }, { amount: null }, { amount: '43' }, { bandIndex: 1 }, { band: 'arbitrary' },
    { currency: 'KRW' }, { month: '2026.12' }, { sourceUrl: base.sourceUrl.replace('0814', '0751') },
    { sourceUrl: 'https://jejuair.net.evil.invalid' }, { direction: 'round_trip' }, { direction: null },
    { departureCountry: 'JP' }, { bandIndex: null }]) {
    assert.equal(trust.evaluateNotice({ ...base, ...change, status: 'confirmed', sourceVerificationStatus: 'source_reconciled' }).status, 'unresolved');
  }
  assert.equal(trust.evaluateNotice({ ...base, sourceUrl: base.sourceUrl + '&page=2' }).status, 'verified');
  assert.equal(trust.evaluateNotice({ ...base, status: 'forecast' }).status, 'unresolved');
});
test('historical status without reviewed source identity stays unresolved and original amount is preserved', () => {
  const record = normalizeRecord({ amount: 123, label: 'legacy', dataStatus: 'confirmed' }, { airline: 'YP', currency: 'USD', effective_month: '2026.09', sourceVerificationStatus: 'official_verified' });
  assert.equal(reconcileRecord(record).status, 'unresolved'); assert.equal(record.oneWayAmount, 123);
  assert.equal(record.publishedAt, null); assert.equal(record.sourceBand, null); assert.equal(record.bandIndex, null);
});
test('Air Busan departure-qualified groups cannot cross ICN/PUS mappings', () => {
  assert.equal(trust.evaluate({ ...row('BX'), route: 'PUS-NRT' }).status, 'verified');
  assert.equal(trust.evaluate({ ...row('BX'), route: 'ICN-NRT' }).status, 'unresolved');
  assert.equal(trust.evaluate({ ...row('BX', '2026.11', 2), route: 'PUS-BKI' }).status, 'verified');
  assert.equal(trust.evaluate({ ...row('BX', '2026.11', 2), route: 'ICN-BKI' }).status, 'unresolved');
});
test('a null official dash is never a confirmed zero amount', () => {
  assert.equal(trust.evaluateNotice(row('TW', '2026.11', 5)).status, 'unresolved');
  assert.equal(trust.evaluateNotice({ ...row('TW', '2026.11', 5), amount: 0 }).status, 'unresolved');
  assert.equal(trust.summarize(notices, '2026.11').verifiedCount, 9);
});
test('whole notice counts and CI fail closed for any changed route map, band or amount', () => {
  for (const mutate of [all => { all[0].november[0]++; }, all => { all[0].bands[0] = 'new'; }, all => { delete all[0].bands[0]; delete all[0].november[0]; },
    all => { all.find(n => n.code === 'ZE').routesByGroup[0][0] = 'ICN-NRT'; }]) {
    const copy = structuredClone(notices); mutate(copy);
    assert.equal(trust.summarize(copy, '2026.11').verifiedCount, 8);
    assert.equal(validateNotices(copy).passed, false);
  }
  const groups = loadRouteGroupNotices(fs.readFileSync('public/notice-group-source.js', 'utf8'));
  groups.BX.october[0]++; assert.equal(validateRouteGroupNotices(groups, notices).passed, false);
});
test('reviewed manifest is immutable and independent receipts agree', () => {
  assert.throws(() => { trust.getNotice('7C', '2026.11').amounts[0] = 0; });
  const receipt = JSON.parse(fs.readFileSync('docs/review-evidence/source-reconciliation.json', 'utf8'));
  const january = require('../docs/review-evidence/20261217-market-sources.json');
  const janEntries = trust.manifest.filter(entry => entry.month === '2027.01');
  assert.deepEqual(janEntries.map(n=>n.airline), ['KE','LJ','ZE','RS','TW','7C','BX','YP']);
  const extra = require('../docs/review-evidence/20261218-market-sources.json');
  for (const notice of extra.notices) {
    const {evidence, ...reviewed} = trust.getNotice(notice.airline, '2027.01');
    assert.equal(evidence.file,'docs/review-evidence/20261218-market-sources.json');
    assert.deepEqual(reviewed,notice);
    assert.deepEqual(trust.getNotice(notice.airline,'2026.12').amounts,extra.decemberColumns[notice.airline]);
    notice.routesByGroup.forEach((routes,i)=>routes.forEach(route=>{
      const record={...row(notice.airline,'2027.01',i),route};
      assert.equal(trust.evaluate(record).status,'verified');
      assert.equal(trust.evaluate({...record,amount:record.amount+1}).status,'unresolved');
      assert.equal(trust.evaluate({...record,route:'NRT-ICN'}).status,'unresolved');
    }));
  }
  const updates=require('../docs/review-evidence/20261221-market-sources.json');
  for(const notice of updates.notices){
    const {evidence,...actual}=trust.getNotice(notice.airline,notice.month);
    assert.deepEqual(actual,notice);
    assert.equal(evidence.file,'docs/review-evidence/20261221-market-sources.json');
    notice.routesByGroup.forEach((routes,i)=>routes.forEach(route=>{
      const record={...row(notice.airline,notice.month,i),route};
      assert.equal(trust.evaluate(record).status,'verified');
      assert.equal(trust.evaluate({...record,route:'NRT-ICN'}).status,'unresolved');
    }));
  }
  const {evidence:bxProof,...bx}=trust.getNotice('BX','2027.01');
  assert.equal(bxProof.file,'docs/review-evidence/20261224-bx-january.json');
  assert.deepEqual(bx,require('../'+bxProof.file).notices[0]);
  assert.deepEqual(bx.amounts,[27,48,57,66]);
  assert.equal(bx.routesByGroup.flat().length,38);
  bx.routesByGroup.forEach((routes,i)=>routes.forEach(route=>{
    const record={...row('BX','2027.01',i),route};
    assert.equal(trust.evaluate(record).status,'verified');
    assert.equal(trust.evaluate({...record,amount:record.amount+1}).status,'unresolved');
  }));
  for(const [route,i] of [['ICN-NRT',0],['PUS-NRT',1],['ICN-BKI',2],['PUS-CNX',2],['ICN-UBN',2],['CJU-GUM',2]])
    assert.equal(trust.evaluate({...row('BX','2027.01',i),route}).status,'unresolved');
  const {evidence:proof,...jeju}=trust.getNotice('7C','2027.01');
  assert.equal(proof.file,'docs/review-evidence/20261222-market-sources.json');
  assert.deepEqual(jeju,require('../'+proof.file).notices[0]);
  assert.deepEqual(jeju.amounts,[27,34,41,49,56,64]);
  assert.equal(jeju.routesByGroup.flat().length,55);
  assert.deepEqual(jeju.routesByGroup,trust.getNotice('7C','2026.12').routesByGroup);
  jeju.routesByGroup.forEach((routes,i)=>routes.forEach(route=>{
    const record={...row('7C','2027.01',i),route};
    assert.equal(trust.evaluate(record).status,'verified');
    assert.equal(trust.evaluate({...record,amount:record.amount+1}).status,'unresolved');
    assert.equal(trust.evaluate({...record,route:route.split('-').reverse().join('-')}).status,'unresolved');
  }));
  const trinity=trust.getNotice('TW','2027.01');
  assert.equal(trinity.amounts[5],null);
  for(const route of ['CJU-NNG','ICN-ZAG','ICN-FRA','ICN-HKT'])assert(!trinity.routesByGroup.flat().includes(route));
  const { evidence, ...jan } = janEntries[0];
  assert.equal(evidence.file, 'docs/review-evidence/20261217-market-sources.json');
  assert.deepEqual(jan, january.passengerNotice);
  assert.deepEqual(jan.amounts, [34600,46600,65300,81200,102500,103800,171700,232900,256900]);
  assert.deepEqual(january.decemberComparison, trust.getNotice('KE', '2026.12').amounts);
  for (const [route, index] of [['ICN-FUK',0],['ICN-NRT',1],['ICN-HKG',2],['ICN-HAN',3],['ICN-BKK',4],['ICN-DPS',5],['ICN-HNL',6],['ICN-LAX',7],['ICN-JFK',8]]) {
    assert.equal(trust.evaluate({ ...row('KE','2027.01',index), route }).status, 'verified');
    assert.equal(trust.evaluate({ ...row('KE','2027.01',index), route:route.split('-').reverse().join('-') }).status, 'unresolved');
  }
  const monthlyManifest = trust.manifest.filter(entry => !['2026.12','2027.01'].includes(entry.month)).map(entry => {
    if (entry.airline !== 'YP' || entry.month !== '2026.11') return entry;
    // The separate Nov10 condition receipt is checked above; the original
    // monthly reconciliation must still match its complete historical receipt.
    const { routeConditions, conditionReview, ...monthlyReview } = entry;
    return monthlyReview;
  });
  assert.deepEqual(monthlyManifest, receipt.notices);
  const december = JSON.parse(fs.readFileSync('docs/review-evidence/20261116-december-notices.json', 'utf8'));
  const decemberEntries = trust.manifest.filter(entry => entry.month === '2026.12' && ['KE','OZ'].includes(entry.airline));
  assert.equal(decemberEntries.length, 2);
  assert.equal(december.sources.length, 2);
  for (const entry of decemberEntries) {
    const original = december.sources.find(source => source.airline === entry.airline);
    assert(original, `${entry.airline}: separate original-source receipt required`);
    assert.deepEqual(entry.bands, original.bands);
    assert.deepEqual(entry.amounts, original.amounts);
    assert.equal(entry.sourceUrl, original.url);
    for (const key of ['currency', 'direction', 'departureCountry']) assert.equal(entry[key], original[key]);
    assert.equal(entry.publishedAt, original.publishedDate);
    assert.equal(entry.effectiveFrom, original.ticketingStart);
    assert.equal(entry.effectiveTo, original.ticketingEnd);
    assert.equal(entry.sourceVerifiedAt, december.reviewedAt);
    assert(original.rawFiles.length > 0);
    for (const file of original.rawFiles) assert.match(file.sha256, /^[a-f0-9]{64}$/);
  }
  for (const entry of trust.manifest.filter(n => n.evidence.file?.startsWith('docs/'))) {
    const raw = fs.readFileSync(entry.evidence.file);
    const hash = crypto.createHash('sha256').update(entry.evidence.hashEncoding === 'utf8_lf' ? raw.toString('utf8').replace(/\r\n/g, '\n') : raw).digest('hex');
    assert.equal(entry.evidence.sha256, hash);
  }
});
test('common six-language overview counts only source-reconciled notices and keeps unresolved original amounts', () => {
  const shared = fs.readFileSync('public/_shared.js', 'utf8');
  const start = shared.indexOf('window.NOVEMBER_2026_NOTICE_COPY='), end = shared.indexOf('/* October 19 market references', start);
  const copy = structuredClone(notices); copy.find(n => n.code === '7C').november[0] = 44;
  const context = { window: { AeroSourceTrust: trust, NOVEMBER_2026_OFFICIAL_NOTICES: copy } };
  vm.runInNewContext(shared.slice(start, end), context);
  assert.equal(context.window.NOVEMBER_2026_SOURCE_REVIEW.verifiedCount, 8);
  assert.equal(copy.find(n => n.code === '7C').dataStatus, 'unconfirmed');
  assert.equal(copy.find(n => n.code === '7C').november[0], 44);
  for (const lang of ['ko','en','ja','zh','fr','de']) {
    const overview=context.window.NOVEMBER_2026_NOTICE_COPY[lang];
    assert.match(overview.summary, /8/);
    assert.ok(overview.summary.includes(overview.short),'summary includes applicability separately from coverage');
  }
  delete context.window.AeroSourceTrust;
  vm.runInNewContext(shared.slice(start, end), context);
  assert.equal(context.window.NOVEMBER_2026_SOURCE_REVIEW.verifiedCount, 0);
});

test('YP payment periods and ticketing FX apply to exactly the reviewed routes',()=>{
  const receipt=require('../docs/review-evidence/20261230-yp.json');
  for(const item of receipt.notices){
    const {evidence,...notice}=trust.getComparisonNotice('YP',item.month);
    assert.equal(trust.getNotice('YP',item.month),null);
    assert.equal(trust.evaluate({...row('YP',item.month,0),route:'ICN-NRT'}).status,'unresolved');
    const conditions={applicationBasis:'payment_date',conversionBasis:'ticketing_date'};
    assert.deepEqual(notice,item);
    assert.equal(notice.applicationBasis,'payment_date');
    assert.equal(notice.conversionBasis,'ticketing_date');
    assert.deepEqual(notice.displayBandIndices,[0,1,null,2,3,4,5]);
    notice.routesByGroup.forEach((group,i)=>group.forEach(route=>assert.equal(trust.evaluate({...conditions,...row('YP',item.month,i),route}).status,'verified')));
    for(const route of ['ICN-JFK','PUS-NRT','NRT-ICN','ICN-HKG'])assert.equal(trust.evaluate({...conditions,...row('YP',item.month,0),route}).status,'unresolved');
  }
});
