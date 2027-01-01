'use strict';
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('node:assert/strict'),{spawn}=require('child_process'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),dir=path.join(root,'artifacts/review-verification/market-jan01'),out=path.join(dir,'verification'),origin='http://127.0.0.1:4457',langs=['ko','en','ja','zh','fr','de'];fs.mkdirSync(out,{recursive:true});
function raw(file){let w={};w.window=w;vm.runInNewContext(fs.readFileSync(file,'utf8'),w);return JSON.parse(JSON.stringify({snapshots:w.AERO_MARKET_SNAPSHOTS,n:w.AERO_MARKET_NUMBERS_LATEST,rates:w.RATES}));}
const old=raw(path.join(dir,'start-files/public/_shared.js')),now=raw('public/_shared.js');for(const [k,v]of Object.entries(old.snapshots))assert.deepEqual(now.snapshots[k],v,k+' historical snapshot');assert.deepEqual(old.rates,now.rates);
const expected={"brentDailyChangePct":7.13,"wtiDailyChangePct":5.91,"singaporeJetDailyChangePct":-4.3,"currentAppliedMonth":"2027-01","forecastTargetMonth":"2027-02","informationCutoff":"2027-01-01T09:00:00+09:00","fxKind":"Seoul_15:30_reference_KRW_per_USD","usdKrw":1325.9,"usdKrwDailyChange":-7.1,"brentUsdPerBbl":90.33,"wtiUsdPerBbl":80.87,"brentFebruarySettlementUsdPerBbl":87.03,"crudePriceDate":"2026-12-31","brentContractMonth":"2027-03","iataJetFuelGlobalUsdPerBbl":125.77,"globalJetFuelUsdPerBbl":125.77,"imoLatestFatalitiesAtCutoff":33,"iataJetFuelAsiaOceaniaUsdPerBbl":122.23,"iataJetFuelWeekEnding":"2026-12-25","singaporeJetFobReferenceUsdPerBbl":111.31,"singaporeJetFobReferenceDate":"2026-12-30","imoCumulativeConfirmedIncidents":191,"imoCumulativeFatalities":33,"imoListUpdated":"2026-12-29","windwardTrackedCrossings":14,"windwardInboundCrossings":7,"windwardOutboundCrossings":7,"windwardObservationWindowStart":"2026-12-22T18:00:00Z","windwardObservationWindowEnd":"2026-12-23T18:00:00Z","eiaJetInventoryMillionBarrels":45.421,"eiaJetInventoryPreviousMillionBarrels":44.943,"eiaJetInventoryWeekEnded":"2026-12-25","singaporeStocksMiddleDistillatesMillionBarrels":8.62,"windwardAisTrackedCrossings":3,"windwardDarkCrossings":11,"januaryStageEstimate":null,"januaryMopsUsdPerBbl":null,"singaporeJetDailyChangeUsd":-5.04,"singaporeJetDailyChangeUSD":-5.04,"singaporeJetPreviousAssessmentDate":"2026-12-29","eiaSteoReportDate":"2026-12-08","eiaSteoForecastCompletedDate":"2026-12-03","eiaSteoBrentSpotDecember2026ApproxUsdPerBbl":95,"eiaSteoBrentSpotNovemberDecember2026ApproxUsdPerBbl":null,"eiaSteoMiddleEastShutInsNovemberMillionBpd":3.2,"eiaJetInventoryWeeklyChangeMillionBarrels":0.478,"eiaJetInventoryReportDate":"2026-12-30","iataAnnualOutlookYear":2027,"iataAnnualOutlookJetUsdPerBbl":162,"iataAnnualOutlookBrentUsdPerBbl":102,"ieaOmrReportDate":"2026-12-11","ieaOmrObservationMonth":"2026-11","ieaOmrGlobalOilSupplyMillionBpd":103.1,"ieaOmrGlobalOilSupplyMonthlyChangeMillionBpd":-2.3,"singaporeJetReferenceConfidence":"medium","imoLatestConfirmedIncidentsAtCutoff":191,"januaryCalculationStatus":"partial_notices_KE_LJ_ZE_RS_TW_7C_BX_YP_confirmed","januaryCalculationPeriodEnded":true,"singaporeJetConfidence":"medium","imoFatalities":33,"januaryReportedStage":17,"januaryReportedMopsUsdPerBbl":133.61,"januaryConfirmedAirlines":["KE","LJ","ZE","RS","TW","7C","BX","YP"],"januaryOfficialAmounts":{"KE":[34600,46600,65300,81200,102500,103800,171700,232900,256900],"LJ":[23,33,55,60],"ZE":[27,34,41,49,56,64],"RS":[42600,49300,62600,70600,73300],"TW":[26700,46600,58600,76000,81300,null,182600],"7C":[27,34,41,49,56,64],"BX":[27,48,57,66],"YP":[30,40,66,116,146,182]},"imoLatestCandidateWithheldAtCutoff":false,"wtiContractMonth":"2027-02","iataJetFuelGlobalWeeklyChangePct":1.2,"iataJetFuelAsiaOceaniaWeeklyChangePct":0.4,"fxSourcePublishedAt":"2026-12-31T15:32:09+09:00","wtiDailyChangeUsd":4.51,"ukmto279SourceUrl":"https://www.ukmto.org/-/media/ukmto/products/20261229-ukmto_warning_279_26.pdf?rev=0a2db7c551c94303a03f6ac5969332c6","ukmto279IncidentAt":"2026-12-29T20:30:00Z","brentMarchSettlementUsdPerBbl":90.33,"ukmto281IncidentAt":"2026-12-30T07:00:00Z","februaryCalculationStatus":"window_open_no_verified_notices","februaryStageEstimate":null,"februaryMopsUsdPerBbl":null,"februaryOfficialAmounts":null};for(const[k,v]of Object.entries(expected))assert.deepEqual(now.n[k],v,k);
const feed=JSON.parse(fs.readFileSync('public/data/forecast_feed.json')),prior=JSON.parse(fs.readFileSync(path.join(dir,'start-files/public/data/forecast_feed.json')));
assert.deepEqual(feed.announcedNotices,prior.announcedNotices);assert.deepEqual(feed.archive.slice(0,-1),prior.archive);assert.deepEqual(feed.archive.at(-1).latest,prior.latest);assert.deepEqual(feed.archive.at(-1).forecasts,prior.forecasts);assert.equal(feed.meta.currentMonthNotice,'2027-01');assert.equal(feed.latest.forecastTargetMonth,'2027-02');assert.equal(feed.latest.currentMonthNotice,'2027-01');assert.equal(feed.latest.asOf,now.n.asOf);assert.equal(feed.forecasts[0].informationCutoff,now.n.informationCutoff);assert.equal(feed.meta.inputs.brentContract,'2027-03');assert.equal(feed.meta.inputs.imoConfirmedIncidents,191);assert.equal(feed.meta.inputs.imoListDate,'2026-12-29');assert.equal(feed.meta.inputs.singaporeJetDailyChangeUSD,-5.04);assert.equal(now.n.imoLatestConfirmedIncidentsAtCutoff,191);assert.deepEqual(feed.forecasts[0].confirmedAirlines,[]);assert.deepEqual(feed.latest.currentConfirmedAirlines,['KE','LJ','ZE','RS','TW','7C','BX','YP']);assert.equal(feed.latest.status,now.n.februaryCalculationStatus);assert.equal(feed.forecasts[0].calculationStatus,now.n.februaryCalculationStatus);assert.equal(feed.meta.inputs.imoFatalities,33);assert.equal(feed.meta.inputs.singaporeJetConfidence,'medium');
const rs=require('../public/air-seoul-december.js').notice;assert.deepEqual(rs.amounts,[64200,73600,91000,104400,112400]);assert.deepEqual(rs.bands,['TAK/YGJ/FUK/KIX','NRT','DYG','DAD','CXR/GUM']);assert.equal(rs.ticketingEnd,'2026-12-31');assert.equal(rs.publicationTimezoneExplicit,false);assert.equal(require('../public/december-notices.js').getNotice('RS'),null,'RS remains separate from the December core module');assert.deepEqual(feed.supplementalNotices.RS.amounts,rs.amounts);
for(const k of ['crudeSourceUrl','wtiReferenceSourceUrl','crudeDailyChangeUsdSourceUrl','airSeoulDecemberSourceUrl','decemberOfficialAmounts','sources'])assert.deepEqual(feed.meta.inputs[k],now.n[k]);
assert.equal(now.n.crudeSourceUrl,now.n.wtiReferenceSourceUrl);assert.equal(now.n.crudeSourceUrl,'https://www.xinhuanet.com/world/20270101/64f6986a60594250900045415c770bfe/c.html');
let server,browser;const results=[],errors=[];
async function page(baseline=false,noJS=false,nativeClock=false){const p=await browser.newPage({viewport:{width:1440,height:1000},javaScriptEnabled:!noJS});if(!noJS&&!nativeClock)await p.clock.setFixedTime(new Date('2027-01-01T09:30:00+09:00'));p.qa=[];p.on('pageerror',e=>p.qa.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/net::ERR_FAILED|net::ERR_BLOCKED_BY_CLIENT/.test(m.text()))p.qa.push('console: '+m.text());});p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origin)&&!r.url().includes('/api/'))p.qa.push('HTTP '+r.status()+' '+r.url());});await p.route('**/*',async r=>{const u=new URL(r.request().url());if(u.origin!==origin||u.pathname.startsWith('/api/'))return r.abort();if(baseline){let name=decodeURIComponent(u.pathname);if(name==='/')name='/index.html';if(!path.extname(name))name+='.html';const file=path.join(dir,'start-files/public',name),type={'.html':'text/html','.js':'application/javascript','.json':'application/json','.css':'text/css'}[path.extname(file)]||'application/octet-stream';return r.fulfill({status:fs.existsSync(file)?200:404,body:fs.existsSync(file)?fs.readFileSync(file):'missing',contentType:type});}return r.continue();});return p;}
async function state(p){return p.evaluate(()=>({title:document.title,desc:document.querySelector('meta[name="description"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,overflow:document.documentElement.scrollWidth>innerWidth,body:document.body.innerText,n:window.AERO_MARKET_NUMBERS_LATEST,cards:window.AERO_MARKET_RELEASE?.newsCards,rows:window.AERO_MARKET_RELEASE?.packs?.[window.getCurrentLang?.()||'ko']?.rows,faq:window.AERO_MARKET_RELEASE?.packs?.[window.getCurrentLang?.()||'ko']?.faq,rs:[...document.querySelectorAll('#decemberNoticePanel article[data-airline="RS"] tbody tr')].map(e=>e.cells[2].textContent),rsGraph:[...document.querySelectorAll('#airSeoulDecemberSource tbody tr')].map(e=>e.cells[2].textContent),schemas:[...document.querySelectorAll('script[type="application/ld+json"]')].map(e=>JSON.parse(e.textContent)),decision:document.querySelector('#decisionList li')?.textContent,lang:window.getCurrentLang?.()}));}
async function checkLinkedComparison(width,source,selector,placement){
  // A mocked clock removes browser navigation timing entries.
  const p=await page(false,false,true);
  await p.setViewportSize({width,height:900});
  await p.addInitScript(()=>{window.AERO_ANALYTICS_CONFIG={allowLocal:true};});
  const events=()=>p.evaluate(()=>window.dataLayer.filter(e=>e[0]==='event'&&['month_compare','route_search','route_result_view','affiliate_click','cta_fare_compare'].includes(e[1])).map(e=>[e[1],e[2].placement,e[2].result_count]));
  async function follow(){
    await p.goto(origin+source);
    const link=p.locator(selector);
    await link.focus();
    await p.keyboard.press('Enter');
    await p.waitForSelector('#savingTableWrap tr[data-airline="KE"]');
    const ypRow=p.locator('#savingTableWrap tr[data-airline="YP"]');
    assert.match(await ypRow.innerText(),/결제일 기준/);
    assert.doesNotMatch(await ypRow.innerText(),/발권 적용/);
    assert.equal(await ypRow.locator('a[href$="/837"]').count(),1);
    assert.match(await p.locator('#savingTableWrap tr[data-airline="KE"]').innerText(),/-22,900/);
  }
  await follow();
  assert.deepEqual(await events(),[]);
  await p.click('#aeroConsentSettings');
  await p.check('#aeroConsentAnalytics');
  await p.click('#aeroConsentSave');
  assert.deepEqual(await events(),[]);
  await follow();
  await p.selectOption('#navLang','en');
  await p.waitForTimeout(1200);
  assert.deepEqual(await events(),[['month_compare',placement,8]]);
  await p.reload();
  await p.waitForSelector('#savingTableWrap tr[data-airline="KE"]');
  assert.deepEqual(await events(),[]);
  await p.goto(origin+'/fuel-surcharge-calculator#compare-ICN-NRT-1');
  await p.waitForSelector('#savingTableWrap tr[data-airline="KE"]');
  assert.deepEqual(await events(),[]);
  assert.deepEqual(p.qa,[]);
  await p.close();
  console.log('PASS linked comparison consent, attribution and reload',source,width);
}
async function main(){server=spawn(process.execPath,['scripts/serve_local.js'],{cwd:root,env:{...process.env,PORT:'4457'},windowsHide:true,stdio:'ignore'});for(let i=0;i<100;i++){try{if((await fetch(origin)).ok)break;}catch{}await new Promise(r=>setTimeout(r,100));}browser=await chromium.launch();for(const width of [390,1440]){
  await checkLinkedComparison(width,'/forecast','#compareNarita','forecast_compare');
  await checkLinkedComparison(width,'/fuel-surcharge-graph','#graphExample a','graph_compare');
}
const base=await page(true);await base.goto(origin+'/news');await base.waitForTimeout(1800);const priorState=await state(base);assert.equal(priorState.cards.length,324);await base.close();
for(const name of ['forecast','news','index','fuel-surcharge-graph','fuel-surcharge-calculator','fuel-surcharge-jejuair']){const p=await page();await p.goto(origin+'/'+(name==='index'?'':name));await p.waitForTimeout(1800);for(const lang of langs){await p.evaluate(l=>{localStorage.setItem('aero_lang',l);applyLanguage(l);},lang);await p.waitForTimeout(200);for(const width of [1440,390]){await p.setViewportSize({width,height:width===390?844:1000});await p.waitForTimeout(150);const s=await state(p);assert.equal(s.overflow,false,name+lang+width);assert.equal(s.lang,lang);assert(s.title&&s.desc);assert.equal(s.canonical,'https://aero-surcharge.com/'+(name==='index'?'':name));assert.doesNotMatch(s.body,/undefined|\ufffd/);
if(['forecast','news'].includes(name)){for(const[k,v]of Object.entries(expected))assert.deepEqual(s.n[k],v,name+k);assert.equal(s.cards.length,328);for(const c of priorState.cards)assert.deepEqual(s.cards.find(x=>x.id===c.id),c,'archived card '+c.id);assert(s.rows[1][1].includes('111.31')&&s.rows[1][2].includes('125.77'));assert(s.rows[1][2].includes('122.23'));assert(s.cards.some(x=>x.id==='market-20261231-inventory'));assert(s.rows[4][2].includes('JMIC 127'));assert(s.rows[4][1].includes('14 (7 / 7)'));for(const id of ['jet','fx','oil','marine']){const c=s.cards.find(x=>x.id==='market-20270101-'+id);assert(c&&c.i18n[lang].summary&&c.i18n[lang].impact);}assert(s.rows[2][1].includes('1,325.9'));assert(s.rows[3][1].includes('90.33 (+6.01)')&&s.rows[3][1].includes('80.87 (+4.51)')&&s.rows[4][2].includes('191'));assert(s.rows[0][2].includes('2027'));if(name==='forecast'){for(const range of ['7C 27–64 USD','YP 30–182 USD','BX 27–66 USD'])assert(s.body.includes(range));}if(name==='forecast')assert(await p.locator('a[href*="id=4442"]').count());assert.equal(s.rs.length,5);assert(s.title.includes('2027'));}
if(['forecast','news'].includes(name)){assert.doesNotMatch(s.body,/산정기간 진행 중|assessment period underway|Berechnungszeitraum läuft/);assert.equal(s.rows[0][1],await p.evaluate(()=>AERO_MARKET_RELEASE.packs[getCurrentLang()].forecastOverview.expectation));}
if(name==='forecast'){assert((await p.locator('.forecast-reason').innerText()).length>15);assert.equal(s.schemas.find(x=>x['@type']==='FAQPage').mainEntity[0].name,s.faq[0].q);assert(s.rows[4][2].includes('33')&&s.rows[4][2].includes('191'));const currentTitle=await p.locator('h1').innerText();for(const schema of s.schemas){if(schema.headline)assert.equal(schema.headline,currentTitle,'forecast schema headline '+lang);}}if(name==='forecast'||name==='fuel-surcharge-jejuair')assert(await p.locator('a[href*="0000000909"]').count());if(name==='forecast'){const a=p.locator('#compareNarita');assert.equal(await a.getAttribute('href'),'fuel-surcharge-calculator.html#compare-ICN-NRT-1');assert.match(await a.innerText(),/나리타|Narita|成田/);if(lang!=='ko')assert.doesNotMatch(await a.innerText(),/[가-힣]/);}
if(s.rs.length)assert.deepEqual(s.rs,['64,200','73,600','91,000','104,400','112,400']);if(name==='fuel-surcharge-graph')assert.deepEqual(s.rsGraph,['64,200','73,600','91,000','104,400','112,400']);if(name==='index'&&lang==='ko'){assert.match(s.decision,/1월 공시는 현재 적용 중/);assert.match(s.decision,/11월 카드는 과거 기록/);}
if(name==='fuel-surcharge-graph'){
  const sample=p.locator('#graphExample');
  assert(await sample.isVisible(),lang+' graph example');
  assert.match(await sample.innerText(),/23.*13/);
  if(lang!=='ko')assert.doesNotMatch(await sample.innerText(),/[가-힣]/);
  assert.equal(await sample.locator('a').getAttribute('href'),'fuel-surcharge-calculator.html#compare-ICN-NRT-1');
}
await p.screenshot({path:path.join(out,name+'-'+lang+'-'+width+'.png')});results.push({name,lang,width});}}
if(name==='fuel-surcharge-graph'){
  await p.selectOption('#filterAirline','KE');
  assert(await p.locator('#graphExample').isHidden());
  await p.selectOption('#filterAirline','BX');
  assert(await p.locator('#graphExample').isVisible());
  await p.selectOption('#filterAirline','all');
  await p.selectOption('#filterMonth','jan');
  const g=await p.evaluate(()=>({
    keys:getSelectedMonthKeys(),
    data:Object.fromEntries(AIRLINES.map(a=>[a.code,a.jan])),
    bars:_hitAreas.filter(x=>x.month==='jan').length
  }));
  assert.deepEqual(g.keys,['dec','jan']);
  assert.equal(g.bars,8);
  for(const [code,values] of Object.entries(g.data)){
    if(code==='LJ')assert.deepEqual(values,[23,33,55,60,null]);
    else if(code==='YP')assert.deepEqual(values,[30,40,null,66,116,146,182]);
    else if(['ZE','KE','RS','TW','7C','BX'].includes(code))assert.deepEqual(values,expected.januaryOfficialAmounts[code]);
    else assert(values.every(v=>v===null),code+' must stay unconfirmed');
  }
}
if(name==='news'){
  await p.locator('#navLang').selectOption('ko');await p.waitForTimeout(300);
  const booking=p.locator('[data-i18n="aff.myrealtrip.desc"]');
  assert.match(await booking.innerText(),/공식 공지의 적용 기간/);assert.doesNotMatch(await booking.innerText(),/11월|12월 금액은 아직/);
  await p.evaluate(()=>{document.querySelector('[data-i18n="aff.myrealtrip.desc"]').textContent='11월 공시. 12월 금액은 아직 미확정';});
  await p.waitForFunction(()=>document.querySelector('[data-i18n="aff.myrealtrip.desc"]').textContent===AERO_MARKET_RELEASE.packs.ko.bookingDescription);
}
const first=await state(p);await p.waitForTimeout(12500);const last=await state(p);for(const key of ['title','desc','n','cards','rows','rs','rsGraph','decision','schemas'])assert.deepEqual(last[key],first[key],name+' delayed '+key);assert.deepEqual(p.qa,[],name+' script errors');errors.push({name,errors:p.qa});await p.close();console.log('PASS '+name+' six languages, desktop/mobile, delayed stability');}
const example=await page();
await example.goto(origin+'/forecast');
const link=example.locator('#compareNarita');
await link.focus();
await example.keyboard.press('Enter');
await example.waitForFunction(()=>window.AeroCalculatorBridge && document.querySelector('#savingTableWrap tr[data-airline="KE"]') && savingBaseMonth.value==='2026-12' && savingTargetMonth.value==='2027-01');
assert.deepEqual(await example.evaluate(()=>{
  const {origin,destination,trip}=AeroCalculatorBridge.getContext();
  return [origin,destination,trip];
}),['ICN','NRT',1]);
for(const [code,amount] of Object.entries({KE:'22,900',TW:'23,000',RS:'24,300',LJ:'17',ZE:'17','7C':'17',BX:'23',YP:'15'})){
  const row=example.locator('#savingTableWrap tr[data-airline="'+code+'"]');
  assert((await row.innerText()).includes('-'+amount),code+' one-way decrease');
}
assert.deepEqual(example.qa,[]);
await example.close();
const p=await page(false,true);await p.goto(origin+'/');const staticState=await state(p);assert.match(staticState.decision,/1월 공시는 현재 적용 중/);await p.close();
fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify({passed:true,at:new Date().toISOString(),sourceDigest:require('../lib/release-readiness.cjs').sourceDigest(root),results,errors,priorArticles:308,newArticles:3,priorSnapshots:Object.keys(old.snapshots).length,externalRequestsBlocked:true,delaySeconds:12.5},null,2));
}
main().catch(e=>{console.error(e.stack);process.exitCode=1;}).finally(async()=>{await browser?.close();server?.kill();});
