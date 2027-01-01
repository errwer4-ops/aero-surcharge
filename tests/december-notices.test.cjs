'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs');
const api = require('../public/december-notices.js');
const vm = require('node:vm');
const trust = require('../public/source-provenance.js');
const { loadNotices, validateDecemberNotices } = require('../scripts/validate_service_data.cjs');
const november = loadNotices(fs.readFileSync('public/_shared.js', 'utf8'));
const clone = () => JSON.parse(JSON.stringify(api));

test('TW December source preserves six prices, a seventh unpriced group and time-zone uncertainty', () => {
  const tw = api.getNotice('TW'), core = require('../public/calculator-platform-core.js');
  assert(tw);
  assert.deepEqual(tw.amounts, [40100,69600,86900,112400,121700,null,272900]);
  assert.deepEqual(tw.november, [43400,76000,95000,123500,133000,null,299800]);
  assert.equal(tw.currency, 'KRW'); assert.equal(tw.direction, 'one_way'); assert.equal(tw.departureCountry, 'KR');
  assert.equal(tw.ticketingStart, '2026-12-01'); assert.equal(tw.ticketingEnd, '2026-12-31');
  assert.equal(tw.url, 'https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752');
  assert.equal(tw.noticeDate, '2026-11-19'); assert.equal(tw.noticePublishedAt, null);
  assert.equal(tw.publicationTimePrecision, 'minute_timezone_unspecified'); assert.equal(tw.publicationTimezoneExplicit, false);
  assert.equal(tw.sourcePublishedDisplay ?? tw.publishedAtDisplay, '2026-11-19 09:03');
  assert.equal(tw.verifiedAt, '2026-11-19T06:50:02.498Z');
  assert(Date.parse(tw.collectedAt) > Date.parse('2026-11-19T09:00:00+09:00'));
  assert.equal(tw.infantExemption, 'under_2_without_seat'); assert.equal(tw.officialStage, null);
  assert.deepEqual(tw.routesByGroup.map(r=>r.length),[27,29,18,27,7,0,7]);
  assert.deepEqual(tw.routesByGroup[5], [], 'the original sixth group has neither price nor routes');
  for (const [origin,destination,index,amount] of [
    ['ICN','KIX',0,40100], ['CJU','NGO',0,40100], ['ICN','NGO',1,69600],
    ['CJU','HKG',1,69600], ['ICN','HKG',2,86900], ['TAE','CEB',2,86900],
    ['ICN','CEB',3,112400], ['ICN','BKK',3,112400], ['ICN','DMK',3,112400], ['ICN','CXR',3,112400], ['ICN','BSZ',4,121700],
    ['CJJ','DPS',4,121700], ['ICN','SIN',4,121700], ['ICN','YVR',6,272900]
  ]) {
    assert.equal(core.officialRouteGroupIndex(tw,origin,destination),index,origin+'-'+destination);
    const record=api.record('TW',index,origin,destination);
    assert.equal(record.amount,amount); assert.equal(record.status,'confirmed'); assert.equal(record.publishedAt,null);
    assert.notEqual(api.record('TW',index,destination,origin)?.status,'confirmed','foreign origin is not covered');
    assert.notEqual(api.record('TW',(index+1)%7,origin,destination)?.status,'confirmed','wrong group is not confirmed');
  }
  for (const [origin,destination] of [['ICN','DPS'],['PUS','SIN'],['ICN','TPE'],['ICN','FRU'],['ICN','BIS']]) {
    assert.equal(core.officialRouteGroupIndex(tw,origin,destination),-1,origin+'-'+destination+' absent from original');
    for(let i=0;i<7;i++)assert.notEqual(api.record('TW',i,origin,destination)?.status,'confirmed');
  }
  const missing=api.record('TW',5,'ICN','SYD');
  assert.notEqual(missing?.status,'confirmed'); assert.notEqual(missing?.amount,0);
  for (const mutate of [
    n=>{n.amounts[5]=n.december[5]=0;}, n=>{n.amounts[0]=n.december[0]=43400;},
    n=>{n.routesByGroup[4].push('ICN-DPS');}, n=>{n.routesByGroup[5]=['ICN-SYD'];},
    n=>{n.currency='USD';}, n=>{n.ticketingEnd='2026-12-16';},
    n=>{n.noticePublishedAt='2026-11-19T09:03:00+09:00';}, n=>{n.publicationTimezoneExplicit=true;},
    n=>{n.publicationTimePrecision='date';}, n=>{n.verifiedAt='2026-11-19T09:00:00+09:00';},
    n=>{n.url=n.url.replace('12752','12628');}
  ]) {const data=clone();mutate(data.notices.find(n=>n.code==='TW'));assert.equal(validateDecemberNotices(data,november).passed,false,mutate.toString());}
});

test('TW independent receipt binds source prices, literal Korean routes and retrieval precision', () => {
  const receipt=JSON.parse(fs.readFileSync('docs/review-evidence/20261119-tw-december.json','utf8'));
  assert.equal(receipt.reviewedAt,'2026-11-19T06:50:02.498Z'); assert.equal(receipt.sources.length,1);
  const source=receipt.sources[0],notice=api.getNotice('TW'),entry=trust.getNotice('TW','2026.12');
  assert.equal(source.airline,'TW');
  for(const field of ['bands','amounts']) {assert.deepEqual(notice[field],source[field]);assert.deepEqual(entry[field],source[field]);}
  const proof=fs.readFileSync('docs/review-evidence/20261221-tw-route-bindings.json','utf8').replace(/\r\n/g,'\n');
  assert.equal(require('crypto').createHash('sha256').update(proof).digest('hex'),entry.routeReview.sha256);
  assert.deepEqual(notice.routeReview,entry.routeReview);
  const {mappings,receipts}=JSON.parse(proof), groups=structuredClone(source.routesByGroup);
  assert.deepEqual(mappings.map(m=>m.pair),['ICN-PKX','ICN-LYI','ICN-WNZ','ICN-WUH']);
  for(const m of mappings){
    assert(source.originalRoutesKo[m.group-1].includes(m.literal));
    assert(receipts.some(r=>r.id===m.code&&r.url.startsWith('https://ourairports.com/airports/')));
    assert(!notice.routeMappingUnresolved.some(r=>r.literal===m.literal));
    groups[m.group-1].push(m.pair);
    assert.equal(api.record('TW',m.group-1,'ICN',m.code).amount,m.group===1?40100:69600);
  }
  assert.deepEqual(notice.routesByGroup,groups);assert.deepEqual(entry.routesByGroup,groups);
  assert.deepEqual(notice.november,source.november); assert.deepEqual(notice.majorRoutesKo,source.majorRoutesKo);
  assert.equal(source.originalRoutesKo.reduce((n,r)=>n+r.length,0),119,'all literal original routes retained');
  assert.equal(notice.url,source.url); assert.equal(entry.sourceUrl,source.url);
  assert.equal(notice.verifiedAt,source.sourceVerifiedAt); assert.equal(entry.sourceVerifiedAt,source.sourceVerifiedAt);
  assert.equal(source.publishedDate,'2026-11-19'); assert.equal(source.publishedAt,null);
  assert.equal(source.publishedAtDisplay,'2026-11-19 09:03'); assert.equal(source.publicationTimezoneExplicit,false);
  assert.equal(source.publicationTimePrecision,'minute_timezone_unspecified');
  assert(source.rawFiles.length>=1); assert.equal(source.rawFiles.find(f=>f.path.endsWith('TW_202612_official_notice.html'))?.sha256,'61f0cd3060de76a4b8f822b598fc84eaf62101b1da375f42820ce86b8c9ddf81'); for(const file of source.rawFiles)assert.match(file.sha256,/^[a-f0-9]{64}$/);
});

test('LJ and ZE December notices preserve GDS identity, exact origin groups and unpublished gaps', () => {
  const core = require('../public/calculator-platform-core.js');
  const lj = api.getNotice('LJ'), ze = api.getNotice('ZE');
  assert.deepEqual(lj.amounts, [34, 50, 81, 88]);
  assert.deepEqual(ze.amounts, [40, 51, 61, 73, 82, 95]);
  assert.deepEqual(lj.displayBandIndices, [0, 1, 2, 3, null]);
  assert.equal(api.record('LJ', 4, 'ICN', 'DPS'), null);
  assert.equal(lj.noticeDate, '2026-11-16'); assert.equal(ze.noticeDate, '2026-11-17');
  for (const n of [lj, ze]) {
    assert.equal(n.currency, 'USD'); assert.equal(n.officialStage, null);
    assert.equal(n.sourceKind, 'airline_authored_gds_notice');
    assert.equal(n.publicationTimePrecision, 'date'); assert.equal(n.publicationTimezoneExplicit, false);
    assert.equal(n.ticketingStart, '2026-12-01'); assert.equal(n.ticketingEnd, '2026-12-31');
    n.routesByGroup.forEach((group, index) => group.forEach(route => {
      const [origin, destination] = route.split('-');
      assert.equal(core.officialRouteGroupIndex(n, origin, destination), index, route);
      assert.equal(api.record(n.code, index, origin, destination).status, 'confirmed', route);
      assert.equal(api.record(n.code, index, destination, origin).status, 'unconfirmed', route + ' reverse');
      const wrong = (index + 1) % n.bands.length;
      assert.equal(api.record(n.code, wrong, origin, destination).status, 'unconfirmed', route + ' wrong group');
    }));
  }
  for (const [code, origin, destination, index, amount] of [
    ['LJ', 'ICN', 'NRT', 1, 50], ['LJ', 'PUS', 'CEB', 2, 81], ['LJ', 'ICN', 'CEB', 3, 88],
    ['LJ', 'PUS', 'NGO', 0, 34], ['LJ', 'ICN', 'NGO', 1, 50],
    ['ZE', 'PUS', 'KIX', 0, 40], ['ZE', 'ICN', 'KIX', 1, 51],
    ['ZE', 'ICN', 'CXR', 4, 82], ['ZE', 'ICN', 'ALA', 5, 95]
  ]) assert.equal(api.record(code, index, origin, destination).amount, amount);
  for (const [code, origin, destination] of [['LJ','ICN','DPS'],['LJ','ICN','HKG'],['ZE','PUS','DAD'],['ZE','ICN','KMJ']]) {
    const n = api.getNotice(code);
    assert.equal(core.officialRouteGroupIndex(n, origin, destination), -1);
    for (let i = 0; i < n.bands.length; i++) assert.equal(api.record(code, i, origin, destination).status, 'unconfirmed');
  }
  for (const mutate of [
    n => { n.routesByGroup[0].push('ICN-DPS'); }, n => { n.currency = 'KRW'; },
    n => { n.sourceKind = 'consumer_official_site'; }, n => { n.publicationTimezoneExplicit = true; },
    n => { n.displayBandIndices[4] = 3; }, n => { n.url = n.url.replace('90147','90148'); }
  ]) { const c = clone(); mutate(c.notices.find(n => n.code === 'LJ')); assert.equal(validateDecemberNotices(c, november).passed, false); }
});

test('LJ and ZE independent source receipts bind amounts, dates, routes and original evidence', () => {
  const receipt = JSON.parse(fs.readFileSync('docs/review-evidence/20261117-lj-ze-december.json', 'utf8'));
  assert.equal(receipt.reviewedAt, '2026-11-17T11:28:06.718Z');
  assert.deepEqual(receipt.sources.map(s => s.airline), ['LJ','ZE']);
  for (const s of receipt.sources) {
    const n = api.getNotice(s.airline), entry = trust.getNotice(s.airline, '2026.12');
    for (const field of ['bands','amounts','routesByGroup']) {
      assert.deepEqual(n[field], s[field]); assert.deepEqual(entry[field], s[field]);
    }
    assert.deepEqual(n.november, s.november); assert.equal(n.url, s.url);
    assert.equal(n.verifiedAt, s.sourceVerifiedAt); assert.equal(entry.sourceVerifiedAt, s.sourceVerifiedAt);
    assert.equal(n.noticePublishedAt, s.publishedDate); assert.equal(n.publishedAtDisplay, s.publishedAtDisplay);
    assert.equal(s.publicationTimezoneExplicit, false); assert.equal(n.publicationTimezoneExplicit, false);
    assert(s.rawFiles.length >= 3); for (const file of s.rawFiles) assert.match(file.sha256, /^[a-f0-9]{64}$/);
    assert.equal(n.ticketingStart, s.ticketingStart); assert.equal(n.ticketingEnd, s.ticketingEnd);
  }
});

test('Air Busan December retains USD, unknown publication date and origin-specific route groups', () => {
  const bx = api.getNotice('BX');
  assert.deepEqual(bx.amounts, [40, 71, 84, 98]);
  assert.deepEqual(bx.november, [43, 77, 90, 106]);
  assert.equal(bx.currency, 'USD');
  assert.equal(bx.noticeDate, null);
  assert.equal(bx.noticePublishedAt, null);
  assert.equal(bx.publicationTimePrecision, 'unknown');
  assert.equal(bx.ticketingEnd, '2026-12-31');
  assert.equal(bx.officialStage, null);
  for (const [index, origin, destination, amount] of [[0,'PUS','NRT',40],[1,'ICN','NRT',71],[2,'PUS','BKI',84],[2,'ICN','CNX',84],[3,'PUS','BKK',98]]) {
    const record = api.record('BX', index, origin, destination);
    assert.equal(record.status, 'confirmed');
    assert.equal(record.currency, 'USD'); assert.equal(record.amount, amount);
    assert.equal(record.sourceUrl, bx.url); assert.equal(record.publishedAt, null);
  }
  for (const [index, origin, destination] of [[0,'ICN','NRT'],[1,'PUS','NRT'],[2,'ICN','BKI'],[2,'PUS','CNX'],[0,'NRT','PUS']]) {
    assert.equal(api.record('BX', index, origin, destination).status, 'unconfirmed');
  }
  for (const mutate of [
    n=>{n.currency='KRW';},n=>{n.noticeDate=n.noticePublishedAt='2026-11-17';},
    n=>{n.publicationTimePrecision='date';},n=>{n.ticketingEnd='2026-12-16';},
    n=>{n.amounts[0]=n.december[0]=43;},n=>{n.bands[0]=n.bands[0].replace('NRT (PUS)','NRT');}
  ]) { const changed=clone();mutate(changed.notices.find(n=>n.code==='BX'));assert.equal(validateDecemberNotices(changed,november).passed,false); }
});

test('Air Busan independent receipt separates pre-cutoff availability from later verification', () => {
  const receipt=JSON.parse(fs.readFileSync('docs/review-evidence/20261117-bx-december.json','utf8'));
  const original=receipt.sources[0],entry=trust.getNotice('BX','2026.12');
  assert.equal(receipt.sources.length,1);assert.equal(original.airline,'BX');
  assert.deepEqual(entry.bands,original.bands);assert.deepEqual(entry.amounts,original.amounts);
  assert.equal(entry.sourceUrl,original.url);assert.equal(entry.publishedAt,null);
  assert.equal(entry.sourceVerifiedAt,receipt.reviewedAt);assert.equal(entry.effectiveTo,original.ticketingEnd);
  assert(Date.parse(receipt.availability.savedSearchObservedWindow[1])<Date.parse('2026-11-17T09:00:00+09:00'));
  assert(Date.parse(receipt.reviewedAt)>Date.parse('2026-11-17T09:00:00+09:00'));
  assert(original.rawFiles.length>=2);
});


test('December confirms 44 independently reviewed KE/OZ/BX/LJ/ZE/TW/7C amounts and preserves November', () => {
  const feed = JSON.parse(fs.readFileSync('public/data/forecast_feed.json', 'utf8'));
  assert.match(feed.meta.informationCutoff, /^(?:2026-(?:11|12)|2027-01)-\d{2}T09:00:00\+09:00$/);
  assert.equal(feed.announcedNotices.checkedAt, api.checkedAt);
  assert.deepEqual(feed.announcedNotices.notices, JSON.parse(JSON.stringify(api.notices)));
  assert.deepEqual(feed.announcedNotices.unverifiedAirlines, api.unverifiedAirlines);
  const januaryArchive=feed.archive.find(x=>x.latest.forecastTargetMonth==='2027-01');
  const february=feed.latest.forecastTargetMonth==='2027-02';
  if(february){
    assert(januaryArchive,'January outlook stays archived');
    assert.equal(feed.latest.currentMonthNotice,'2027-01');
    assert.deepEqual(feed.latest.currentConfirmedAirlines,januaryArchive.latest.confirmedAirlines);
    assert.deepEqual(feed.latest.confirmedAirlines,[]);
    assert.equal(feed.forecasts.length,1);
    const next=feed.forecasts[0];
    assert.equal(next.targetPeriod,'2027.02');
    assert.equal(next.calculationPeriod,'2026-12-16/2027-01-15');
    assert.equal(next.calculationStatus,'window_open_no_verified_notices');
    assert.equal(next.noticeCheckedAt,null);
    assert.deepEqual(next.confirmedAirlines,[]);
    assert.deepEqual([...next.unverifiedAirlines].sort(),['7C','BX','KE','LJ','OZ','RS','TW','YP','ZE']);
    for(const key of ['officialAmounts','officialStage','predictedMin','predictedMax'])assert.equal(next[key],null);
    assert.equal(next.summary,feed.latest.summary);
  }
  const reviewed=february?januaryArchive:feed;
  assert(reviewed.forecasts.length);
  for (const forecast of reviewed.forecasts) {
    if(forecast.targetPeriod==='2026.12'){
      assert.deepEqual(forecast.confirmedAirlines, api.notices.map(n=>n.code), 'December outlook uses December confirmations');
      assert.deepEqual(forecast.unverifiedAirlines, api.unverifiedAirlines);
      assert.equal(forecast.noticeCheckedAt, api.checkedAt);
    } else {
      assert.equal(forecast.targetPeriod,'2027.01');
      const january = require('../public/source-provenance.js').getNotice('KE','2027.01');
      assert.deepEqual(feed.meta.inputs.januaryNotice, january);
      assert.deepEqual(feed.meta.inputs.januaryNotices,['KE','LJ','ZE','RS','TW','7C','BX','YP'].map(code=>require('../public/source-provenance.js').getComparisonNotice(code,'2027.01')));
      assert.deepEqual(feed.meta.inputs.januaryOfficialAmounts, {KE:january.amounts,LJ:[23,33,55,60],ZE:[27,34,41,49,56,64],RS:[42600,49300,62600,70600,73300],TW:[26700,46600,58600,76000,81300,null,182600],'7C':[27,34,41,49,56,64],BX:[27,48,57,66],YP:[30,40,66,116,146,182]});
      assert.deepEqual(forecast.confirmedAirlines,['KE','LJ','ZE','RS','TW','7C','BX','YP'], 'only independently reviewed January notices apply');
      assert.deepEqual(reviewed.latest.confirmedAirlines,forecast.confirmedAirlines);
      assert.deepEqual([...forecast.unverifiedAirlines].sort(),['OZ']);
      assert.equal(forecast.noticeCheckedAt,feed.meta.inputs.januaryNotices[7].sourceVerifiedAt);
      for(const key of ['officialAmounts','officialStage','predictedMin','predictedMax'])assert.equal(forecast[key],null);
      const archive=feed.archive.find(x=>x.latest.forecastTargetMonth==='2026-12');
      assert(archive,'December outlook remains archived');
      assert.deepEqual(archive.forecasts[0].confirmedAirlines,api.notices.map(n=>n.code));
      assert.equal(archive.forecasts[0].noticeCheckedAt,api.checkedAt);
    }
    assert.equal(forecast.summary, reviewed.latest.summary, 'forecast rows cannot retain an older market summary');
  }
  const before = JSON.stringify(november);
  const result = validateDecemberNotices(api, november);
  assert.equal(result.passed, true, result.errors.join('; '));
  assert.equal(result.amountCount, 44);
  assert.equal(result.airlineCount, 7);
  assert.equal(result.sourceReconciliation.verifiedCount, 7);
  assert.equal(trust.summarize(november, '2026.11').verifiedCount, 9);
  assert.equal(api.getNotice('KE').ticketingEnd, '2026-12-31');
  assert.equal(api.getNotice('OZ').ticketingEnd, '2026-12-16');
  assert.equal(JSON.stringify(november), before);
  assert(Object.isFrozen(api.notices) && Object.isFrozen(api.getNotice('OZ').amounts));
});

test('unverified December airlines and the OZ post-merger period never receive invented rates', () => {
  assert.equal(api.unverifiedAirlines.length, 2);
  for (const code of api.unverifiedAirlines) {
    assert.equal(api.getNotice(code), null);
    assert.equal(api.record(code, 0, 'ICN', 'NRT'), null);
    if(code==='RS')assert.deepEqual(trust.getNotice(code,'2026.12').amounts,[64200,73600,91000,104400,112400]);
    else assert.equal(trust.getNotice(code, '2026.12'), null);
  }
  assert.equal(api.getNotice('OZ').postPeriodRateConfirmed, false);
  assert.match(api.getNotice('OZ').postPeriodRule, /12월 17일.*통합항공사/);
  assert.equal(api.getNotice('KE').officialStage, null);
  assert.equal(api.getNotice('OZ').officialStage, null);
  for (const invalidIndex of [-1, 9, null, '0']) assert.equal(api.record('KE', invalidIndex, 'ICN', 'NRT'), null);
});

test('five omitted lookup routes match both original monthly notices instead of estimated mileage', () => {
  const receipt = JSON.parse(fs.readFileSync('docs/review-evidence/20261116-ke-oz-routes.json', 'utf8'));
  const index = fs.readFileSync('public/index.html', 'utf8');
  const declaration = index.match(/var OFFICIAL_ROUTE_MAP\s*=\s*\{[\s\S]*?\n\};/);
  assert(declaration);
  const context = {};
  vm.runInNewContext(declaration[0], context, { timeout: 1000 });
  assert.equal(receipt.routes.length, 5);
  for (const route of receipt.routes) {
    assert.equal(context.OFFICIAL_ROUTE_MAP[route.airline][`${route.origin}-${route.destination}`], route.range);
    const current = november.find(n => n.code === route.airline), upcoming = api.getNotice(route.airline);
    assert.equal(current.bands[route.bandIndex], upcoming.bands[route.bandIndex]);
    assert.equal(current.november[route.bandIndex], upcoming.november[route.bandIndex]);
    assert.equal(upcoming.url, receipt.sourceUrls[route.airline].december);
    assert.equal(trust.evaluateNotice({ airline:route.airline, month:'2026.12', sourceUrl:upcoming.url,
      currency:upcoming.currency, direction:upcoming.direction, departureCountry:upcoming.departureCountry,
      bandIndex:route.bandIndex, band:upcoming.bands[route.bandIndex], amount:upcoming.amounts[route.bandIndex] }).status, 'verified');
  }
});

test('December audit rejects altered prices, source identity, applicability and invented verification', () => {
  for (const mutate of [
    data => { data.notices[0].amounts[0]++; },
    data => { data.notices[0].amounts[0]++; data.notices[0].december[0]++; },
    data => { data.notices[0].november[0]++; },
    data => { data.notices[0].bands[0] = '500~999 mi'; },
    data => { data.notices[0].amounts[0] = data.notices[0].december[0] = null; },
    data => { data.notices[0].amounts[0] = data.notices[0].december[0] = 0; },
    data => { data.notices[0].amounts[0] = data.notices[0].december[0] = '50800'; },
    data => { data.notices[0].url = data.notices[0].url.replace('2612', '2611'); },
    data => { data.notices[0].currency = 'USD'; },
    data => { data.notices[0].direction = 'round_trip'; },
    data => { data.notices[0].departureCountry = 'JP'; },
    data => { data.notices[0].dataStatus = 'forecast'; },
    data => { data.notices[0].month = '2026-11'; },
    data => { data.notices[1].ticketingEnd = '2026-12-31'; },
    data => { data.notices[1].postPeriodRateConfirmed = true; },
    data => { data.notices[1].postPeriodRule = null; },
    data => { data.notices[0].officialStage = 25; },
    data => { data.notices[0].noticePublishedAt = '2026-11-16T00:00:00+09:00'; },
    data => { data.notices[0].verifiedAt = '2026-11-16T09:00:00+09:00'; },
    data => { data.checkedAt = '2026-11-16T09:00:00+09:00'; },
    data => { data.unverifiedAirlines.pop(); },
    data => { data.notices.push({ ...data.notices[0], code: 'YP' }); },
    data => { data.notices.pop(); },
    data => { data.notices.push(data.notices[0]); },
  ]) {
    const data = clone(); mutate(data);
    const result = validateDecemberNotices(data, november);
    assert.equal(result.passed, false, mutate.toString());
  }
  assert.equal(validateDecemberNotices(null, november).passed, false);
  assert.equal(validateDecemberNotices(api, []).passed, false);
});
