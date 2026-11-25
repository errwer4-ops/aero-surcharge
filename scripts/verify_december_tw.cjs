/* Independent November 19 afternoon TW notice regression; morning market evidence stays immutable. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {spawn}=require('node:child_process'),{createHash}=require('node:crypto'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),port=Number(process.env.TW_TEST_PORT||4439);
const origin=process.env.AERO_QA_ORIGIN||'http://127.0.0.1:'+port,live=!!process.env.AERO_QA_ORIGIN;
const evidence=path.join(root,'artifacts/review-verification/december-tw-nov19');
const allPages=['forecast','news','index','fuel-surcharge-graph','fuel-surcharge-calculator'];
const pages=process.env.TW_TEST_PAGES?process.env.TW_TEST_PAGES.split(','):allPages;
assert(pages.length&&pages.every(p=>allPages.includes(p)),'supported test pages');
const output=path.join(evidence,(live?'production':'local')+(process.env.TW_TEST_PAGES?'-'+pages.join('-'):''));
const languages=['ko','en','ja','zh','fr','de'],confirmed=['BX','KE','LJ','OZ','TW','ZE'],pending=['7C','RS','YP'];
const cutoff='2026-11-19T09:00:00+09:00',verifiedAt='2026-11-19T06:50:02.498Z';
const sourceUrl='https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752';
const amounts={KE:[50800,69500,97500,120200,169600,172200,231000,336400,377800],OZ:[57500,84300,111000,137800,164600,190000,216700,270300,322400],BX:[40,71,84,98],LJ:[34,50,81,88],ZE:[40,51,61,73,82,95],TW:[40100,69600,86900,112400,121700,null,272900]};
const priorTW=[43400,76000,95000,123500,133000,null,299800];
const routeCases=[['ICN','KIX',0,40100],['CJU','NGO',0,40100],['ICN','NGO',1,69600],['GMP','TSA',1,69600],['CJU','HKG',1,69600],['ICN','HKG',2,86900],['TAE','CEB',2,86900],['ICN','CEB',3,112400],['ICN','BKK',3,112400],['ICN','DMK',3,112400],['ICN','CXR',3,112400],['ICN','BSZ',4,121700],['CJJ','DPS',4,121700],['ICN','SIN',4,121700],['ICN','YVR',6,272900]];
const absentRoutes=[['ICN','DPS'],['ICN','TPE'],['PUS','SIN'],['ICN','FRU'],['ICN','BIS']];
const normalize=x=>String(x||'').replace(/\s+/g,' ').trim(),sha=b=>createHash('sha256').update(b).digest('hex');
const scriptSha256=sha(fs.readFileSync(__filename));
const sourceDigest=()=>require(path.join(root,'lib/release-readiness.cjs')).sourceDigest(root),startDigest=sourceDigest();
const manifest=JSON.parse(fs.readFileSync(path.join(evidence,'start.json'),'utf8'));
assert.equal(manifest.head,'76a2aab75609adf59edce55b611e1783e74d26e1');
const baselineFiles=new Map(manifest.files.filter(f=>f.path.startsWith('public/')).map(f=>[f.path,f]));
assert.equal(baselineFiles.size,121,'complete captured pre-TW public tree');
const blobs=new Map();
function baselineBlob(name){const f=baselineFiles.get(name);if(!f)return null;if(!blobs.has(name)){const b=fs.readFileSync(path.join(evidence,'start-files',name));assert.equal(sha(b),f.sha256,'baseline byte hash '+name);blobs.set(name,b);}return blobs.get(name);}
for(const name of baselineFiles.keys())baselineBlob(name);
const mime={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.woff':'font/woff','.woff2':'font/woff2'};
// Capture original shared snapshots before page-specific overlays can alter references.
const captureShared='\n;window.__TW_QA_SHARED_STATE=JSON.parse(JSON.stringify({snapshots:window.AERO_MARKET_SNAPSHOTS,morning:window.AERO_MARKET_NUMBERS_20261119,latest:window.AERO_MARKET_NUMBERS_LATEST}));';
fs.mkdirSync(output,{recursive:true});
async function openPage(browser,baseline=false){
 const page=await browser.newPage({viewport:{width:1440,height:1000}});await page.clock.setFixedTime(new Date('2026-11-19T16:00:00+09:00'));
 page.qa={blocked:new Set(),errors:[],consoleErrors:[],failed:[],badResponses:[]};
 await page.route('**/*',async route=>{const req=route.request(),u=new URL(req.url()),clean=u.origin+u.pathname;
  if(u.origin!==origin||/^\/api(?:\/|$)/.test(u.pathname)||!['GET','HEAD'].includes(req.method())){page.qa.blocked.add(clean);return route.abort();}
  if(baseline){let p=decodeURIComponent(u.pathname);if(p==='/')p='/index.html';if(!path.extname(p))p+='.html';let b=baselineBlob('public'+p);if(b&&p==='/_shared.js')b=Buffer.concat([b,Buffer.from(captureShared)]);return route.fulfill({status:b?200:404,contentType:mime[path.extname(p)]||'application/octet-stream',body:b||'Absent from captured baseline'});}
  if(u.pathname==='/_shared.js'){const response=await route.fetch();return route.fulfill({response,body:await response.text()+captureShared});}
  return route.continue();
 });
 page.on('pageerror',e=>page.qa.errors.push(e.message));page.on('console',m=>{if(m.type()==='error')page.qa.consoleErrors.push({text:m.text(),url:m.location().url});});
 page.on('requestfailed',r=>{const u=new URL(r.url());if(!page.qa.blocked.has(u.origin+u.pathname))page.qa.failed.push({url:r.url(),error:r.failure()?.errorText});});
 page.on('response',r=>{if(r.status()>=400&&new URL(r.url()).origin===origin)page.qa.badResponses.push({url:r.url(),status:r.status()});});return page;
}
async function state(page){return page.evaluate(()=>{
 const flatten=x=>Array.isArray(x)?x.flatMap(flatten):x?.['@graph']?flatten(x['@graph']):[x];
 return {body:document.body.innerText,title:document.title,h1:[...document.querySelectorAll('h1')].map(e=>e.textContent),description:document.querySelector('meta[name="description"]')?.content,canonical:document.querySelector('link[rel="canonical"]')?.href,language:typeof getCurrentLang==='function'?getCurrentLang():document.documentElement.lang,overflow:document.documentElement.scrollWidth>innerWidth,
 notices:window.AeroDecemberNotices?.notices,pending:window.AeroDecemberNotices?.unverifiedAirlines,noticeChecked:window.AeroDecemberNotices?.checkedAt,verifiedCount:window.AeroDecemberNotices&&window.AeroSourceTrust?.summarize(window.AeroDecemberNotices.notices,'2026-12').verifiedCount,
 n:window.AERO_MARKET_NUMBERS_LATEST,morning:window.AERO_MARKET_NUMBERS_20261119,shared:window.__TW_QA_SHARED_STATE,release:window.AERO_MARKET_RELEASE,noticeCopy:window.AeroDecemberView?.copy,snapshots:window.AERO_MARKET_SNAPSHOTS,rates:window.RATES,
 schemas:[...document.querySelectorAll('script[type="application/ld+json"]')].flatMap(e=>flatten(JSON.parse(e.textContent))),faq:[...document.querySelectorAll('#forecastFaqBox li')].map(li=>({q:li.querySelector('strong')?.textContent,a:li.textContent.slice(li.querySelector('strong')?.textContent.length||0)})),decision:document.querySelector('#forecastDecisionTitle')?.innerText,panel:document.querySelector('#decemberNoticePanel')?.innerText,
 noticeCards:[...document.querySelectorAll('#decemberNoticePanel article[data-airline]')].map(a=>({code:a.dataset.airline,text:a.innerText,hrefs:[...a.querySelectorAll('a[href]')].map(x=>x.href),rows:[...a.querySelectorAll('tbody tr')].map(tr=>[...tr.cells].map(x=>x.textContent))})),
 visibleNews:[...document.querySelectorAll('.news-card')].map(c=>({id:c.id,title:c.querySelector('.news-title')?.textContent,summary:c.querySelector('.news-summary')?.textContent,impact:c.querySelector('.news-impact')?.textContent,hrefs:[...c.querySelectorAll('a[href]')].map(a=>a.href)}))};
 });}
function checkAmounts(notices){
 assert.deepEqual(notices.map(n=>n.code).sort(),confirmed);let count=0;
 for(const n of notices){assert.deepEqual(n.amounts,amounts[n.code],n.code+' independently transcribed original');count+=n.amounts.filter(v=>v!==null).length;
  assert.equal(n.currency,['KE','OZ','TW'].includes(n.code)?'KRW':'USD');assert.equal(n.direction,'one_way');assert.equal(n.departureCountry,'KR');assert.equal(n.ticketingStart,'2026-12-01');assert.equal(n.ticketingEnd,n.code==='OZ'?'2026-12-16':'2026-12-31');assert.equal(n.officialStage,null);}
 assert.equal(count,38);const tw=notices.find(n=>n.code==='TW');assert.deepEqual(tw.november,priorTW);assert.deepEqual(tw.routesByGroup[5],[]);assert.equal(tw.url,sourceUrl);
 assert.equal(tw.noticeDate,'2026-11-19');assert.equal(tw.noticePublishedAt,null);assert.equal(tw.sourcePublishedDisplay??tw.publishedAtDisplay,'2026-11-19 09:03');assert.equal(tw.publicationTimezoneExplicit,false);assert.equal(tw.publicationTimePrecision,'minute_timezone_unspecified');assert.equal(tw.verifiedAt,verifiedAt);assert(Date.parse(tw.collectedAt)>Date.parse(cutoff));
}
function common(s,name,lang,width){
 assert.equal(s.language,lang);assert.equal(s.overflow,false,name+' '+lang+' '+width+' overflow');assert.equal(s.h1.length,1);assert(s.title&&s.description);assert.equal(s.canonical,'https://aero-surcharge.com/'+(name==='index'?'':name));assert.doesNotMatch(s.body,/undefined|\?\?\?\?|\ufffd/);
 checkAmounts(s.notices);assert.deepEqual(s.pending.slice().sort(),pending);assert.equal(s.verifiedCount,6);assert.equal(s.noticeChecked,verifiedAt);
 if(s.noticeCards.length){assert.deepEqual(s.noticeCards.map(x=>x.code).sort(),confirmed);for(const card of s.noticeCards){const n=s.notices.find(n=>n.code===card.code);assert(card.hrefs.includes(n.url));assert.deepEqual(card.rows.map(r=>/\d/.test(r[2])?Number(r[2].replace(/[^\d.-]/g,'')):null),amounts[card.code],card.code+' rendered table');}}
}
function checkMarket(s,old,name,lang){
 const pack=s.release.packs[lang],copy=s.noticeCopy[lang];assert(pack.status.startsWith(copy.count));assert(pack.summary[0].startsWith(copy.count));assert(pack.officialNotice.includes(copy.count));
 assert.equal(s.n.informationCutoff,cutoff);assert.deepEqual(s.rates,old.rates,'FX references unchanged');assert.deepEqual(s.n.decemberConfirmedAirlines.slice().sort(),confirmed);assert.deepEqual(s.n.decemberPendingAirlines.slice().sort(),pending);
 assert.deepEqual(s.shared.morning,old.shared.morning,'immutable 09:00 market object');assert.equal(Object.keys(old.shared.snapshots).length,56);
 for(const [key,value] of Object.entries(old.shared.snapshots))assert.deepEqual(s.shared.snapshots[key],value,'preserve all morning raw snapshot fields '+key);
 for(const [key,value] of Object.entries(old.snapshots))assert.deepEqual(s.snapshots[key],value,'preserve all morning runtime snapshot fields '+key);
 assert.deepEqual(Object.keys(s.shared.snapshots).sort(),[...Object.keys(old.shared.snapshots),'2026-12-notices-TW-20261119'].sort(),'one separately dated notice snapshot added');
 const cards=s.release.newsCards,prior=old.release.newsCards,ids=new Set(prior.map(c=>c.id));assert.equal(prior.length,199);assert.equal(cards.length,200);assert.equal(new Set(cards.map(c=>c.id)).size,200);
 assert.deepEqual(cards.filter(c=>ids.has(c.id)),prior,'all 199 prior article objects and order preserved');
 const added=cards.filter(c=>!ids.has(c.id));assert.equal(added.length,1);const c=added[0];assert.equal(c.sourceUrl,sourceUrl);assert.equal(c.sourcePublishedAt,null);assert.equal(c.eventDate,'2026-12-01');assert.equal(c.sourceVerifiedAt,verifiedAt);assert.notEqual(c.informationCutoff,cutoff,'afternoon notice is not morning information');
 for(const l of languages)for(const key of ['title','summary','impact'])assert(normalize(c.i18n[l]?.[key]));
 if(name==='news'){const visible=s.visibleNews.find(v=>v.id===c.id);assert(visible,'new TW article rendered');assert.equal(normalize(visible.title),normalize(c.i18n[lang].title));assert.equal(normalize(visible.summary),normalize(c.i18n[lang].summary));assert(visible.hrefs.includes(sourceUrl));const schema=s.schemas.find(x=>x['@type']==='NewsArticle'&&x.url?.endsWith('#'+c.id));assert(schema);assert.equal(schema.headline,c.i18n[lang].title);}
 assert.match(s.body,/09:00/);
 if(name==='forecast'){assert(s.decision);const faq=s.schemas.find(x=>x['@type']==='FAQPage');assert(faq);assert.equal(faq.inLanguage,lang);assert.deepEqual(faq.mainEntity.map(x=>({q:normalize(x.name),a:normalize(x.acceptedAnswer.text)})),s.faq.map(x=>({q:normalize(x.q),a:normalize(x.a)})));}
}
function clean(page,name){const unexpected=page.qa.consoleErrors.filter(e=>!(/Failed to load resource: net::ERR_(FAILED|BLOCKED_BY_CLIENT)/.test(e.text)&&page.qa.blocked.has(String(e.url).split('?')[0])));assert.deepEqual(page.qa.errors,[],name+' JS errors');assert.deepEqual(page.qa.failed,[],name+' local request errors');assert.deepEqual(page.qa.badResponses,[],name+' HTTP errors');assert.deepEqual(unexpected,[],name+' unexpected console');return {errors:[],unexpectedConsole:[],blockedExternalRequests:page.qa.blocked.size};}
async function graph(page){
 const g=await page.evaluate(()=>({airlines:AIRLINES.map(a=>({code:a.code,currency:a.currency,dec:a.dec,nov:a.nov})),hits:_hitAreas.map(p=>({code:p.airline.code,month:p.month,index:p.bandIdx,raw:p.origVal})),ink:(()=>{const c=document.querySelector('#graphCanvas');return c&&c.width>0&&c.height>0&&c.getContext('2d').getImageData(0,0,c.width,c.height).data.some((v,i)=>i%4===3&&v>0);})()}));assert(g.ink);
 for(const a of g.airlines){if(confirmed.includes(a.code)){assert.deepEqual(a.dec.filter(v=>v!==null),amounts[a.code].filter(v=>v!==null));assert.equal(a.currency,['KE','OZ','TW'].includes(a.code)?'KRW':'USD');}else assert(a.dec===null||a.dec.every(v=>v===null));}
 const tw=g.airlines.find(a=>a.code==='TW');assert.deepEqual(tw.dec,amounts.TW);assert.deepEqual(tw.nov,priorTW);
 const hits=g.hits.filter(h=>h.code==='TW'&&h.month==='dec');assert.deepEqual(hits.map(h=>h.index),[0,1,2,3,4,6]);assert.deepEqual(hits.map(h=>h.raw),amounts.TW.filter(v=>v!==null));return g;
}
async function calculator(page){
 const results=await page.evaluate(cases=>cases.map(([origin,destination,index,amount])=>({origin,destination,index,amount,rows:AeroCalculatorPlatform.getRows(AeroCalculatorBridge.contextFor(origin,destination),{airline:'all',baseMonth:'2026-11',targetMonth:'2026-12'})})),routeCases);
 for(const c of results){const row=c.rows.find(r=>r.code==='TW');assert(row?.target,'TW calculator '+c.origin+'-'+c.destination);assert.equal(row.target.amount,c.amount,c.origin+'-'+c.destination);assert.equal(row.target.status,'confirmed');assert.equal(row.target.currency,'KRW');assert.equal(row.target.sourceUrl,sourceUrl);assert.equal(row.target.effectiveTo,'2026-12-31');}
 const absent=await page.evaluate(routes=>routes.map(([origin,destination])=>({origin,destination,rows:AeroCalculatorPlatform.getRows(AeroCalculatorBridge.contextFor(origin,destination),{airline:'all',baseMonth:'2026-11',targetMonth:'2026-12'})})),absentRoutes);
 for(const c of absent)assert.notEqual(c.rows.find(r=>r.code==='TW')?.target?.status,'confirmed','no invented mileage fallback '+c.origin+'-'+c.destination);
 assert(await page.locator('#savingTableWrap').isVisible());
 const shown=await page.locator('#savingTableWrap').innerText();assert(shown.includes('40,100'),'actual selected ICN-KIX UI contains TW December KRW 40,100');
}
async function home(page){
 const summary=page.locator('#cardsGrid .december-route-summary').filter({has:page.locator('a[href="'+sourceUrl+'"]')});
 assert.equal(await summary.count(),1,'TW December route summary rendered in actual home results');
 const text=await summary.innerText();assert(text.includes('ICN → KIX'));assert(text.includes('0~599 mi'));assert(text.includes('KRW 40,100'));assert(text.includes('43,400'));
}
function stable(s){return {title:s.title,h1:s.h1,description:s.description,notices:s.notices,pending:s.pending,noticeChecked:s.noticeChecked,n:s.n,decision:s.decision,faq:s.faq,panel:s.panel,cards:s.release?.newsCards};}
async function serve(){if(live)return null;const server=spawn(process.execPath,[path.join(__dirname,'serve_local.js')],{cwd:root,env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});await new Promise((resolve,reject)=>{const t=setTimeout(()=>reject(Error('Local server timeout')),10000);server.stdout.on('data',b=>{if(String(b).includes('Local review server')){clearTimeout(t);resolve();}});server.on('error',e=>{clearTimeout(t);reject(e);});});return server;}
(async()=>{let server,browser,activePage,activeName;const startedAt=new Date().toISOString(),reports=[];
 try{server=await serve();browser=await chromium.launch();const baseline={};
  for(const name of ['forecast','news']){const p=await openPage(browser,true);await p.goto(origin+'/'+name);await p.waitForTimeout(1800);baseline[name]=await state(p);assert.equal(baseline[name].release.newsCards.length,199);assert.equal(Object.keys(baseline[name].shared.snapshots).length,56);await p.close();}
  assert.deepEqual(baseline.forecast.release.newsCards,baseline.news.release.newsCards);
  for(const name of pages){activeName=name;const p=activePage=await openPage(browser);await p.goto(origin+(name==='index'?'/':'/'+name));await p.waitForTimeout(1800);const market=['forecast','news'].includes(name);
   if(name==='index'){const fold=p.locator('#decemberNoticePanel > details');if(!await fold.evaluate(el=>el.open))await fold.locator(':scope > summary').click();await p.fill('#originAirportInput','ICN');await p.press('#originAirportInput','Enter');await p.fill('#destAirportInput','KIX');await p.press('#destAirportInput','Enter');await p.locator('#searchBtn').click();await p.waitForFunction(()=>window._searchCtx?.dep==='ICN'&&window._searchCtx?.arr==='KIX'&&document.querySelector('#cardsGrid .al-card'));await p.locator('#ftabData').click();await p.selectOption('#navCurr','KRW');}
   if(name==='news'){await p.locator('#filterRow [data-f="airline"]').click();await p.waitForTimeout(300);}
   if(name==='fuel-surcharge-graph'){await p.selectOption('#filterMonth','dec');await p.selectOption('#filterAirline','TW');await p.selectOption('#navCurr','KRW');}
   if(name==='fuel-surcharge-calculator'){await p.fill('#savingBaseMonth','2026-11');await p.dispatchEvent('#savingBaseMonth','change');await p.fill('#savingTargetMonth','2026-12');await p.dispatchEvent('#savingTargetMonth','change');await p.fill('#savingOriginInput','ICN');await p.press('#savingOriginInput','Enter');await p.fill('#savingDestinationInput','KIX');await p.press('#savingDestinationInput','Enter');await p.selectOption('#savingAirlineFilter','all');await p.selectOption('#navCurr','KRW');}
   for(const lang of languages){await p.selectOption('#navLang',lang);await p.waitForTimeout(650);for(const width of [1440,390]){await p.setViewportSize({width,height:width===390?844:1000});await p.waitForTimeout(200);const s=await state(p);common(s,name,lang,width);if(market)checkMarket(s,baseline[name],name,lang);if(name==='fuel-surcharge-graph')await graph(p);if(name==='fuel-surcharge-calculator')await calculator(p);if(name==='index')await home(p);await p.evaluate(()=>scrollTo(0,0));await p.screenshot({path:path.join(output,name+'-'+lang+'-'+width+'.png')});}}
   await p.selectOption('#navLang','ko');await p.waitForTimeout(650);const before=await state(p);await p.waitForTimeout(12000);const after=await state(p);assert.deepEqual(stable(after),stable(before),name+' 12-second stability');common(after,name,'ko',390);if(market)checkMarket(after,baseline[name],name,'ko');if(name==='fuel-surcharge-graph')await graph(p);if(name==='fuel-surcharge-calculator')await calculator(p);if(name==='index')await home(p);
   reports.push({page:name,languages,widths:[1440,390],delayedStabilitySeconds:12,...clean(p,name)});console.log(name+': 6 languages, 2 widths, delayed stability PASS');await p.close();activePage=null;
  }
  const feed=await(await fetch(origin+'/data/forecast_feed.json')).json(),oldFeed=JSON.parse(baselineBlob('public/data/forecast_feed.json'));
  assert.equal(feed.meta.informationCutoff,cutoff);checkAmounts(feed.announcedNotices.notices);assert.deepEqual(feed.announcedNotices.unverifiedAirlines.slice().sort(),pending);assert.equal(feed.announcedNotices.checkedAt,verifiedAt);
  const omit=(value,keys)=>Object.fromEntries(Object.entries(value).filter(([k])=>!keys.includes(k)));
  const noticeFields=['decemberNoticeVerificationStatus','decemberOfficialAmounts','decemberConfirmedAirlines','decemberPendingAirlines','decemberDirectionDrivers','decemberDirectionLabelKo','decemberNoticesCheckedAt','noticeCheckedAt','noticeUpdateScope','noticeUpdateAirlines'];
  assert.deepEqual(omit(feed.meta.inputs,noticeFields),omit(oldFeed.meta.inputs,noticeFields),'every non-notice market input preserved');
  for(const [code,notice] of Object.entries(oldFeed.meta.inputs.decemberOfficialAmounts))assert.deepEqual(feed.meta.inputs.decemberOfficialAmounts[code],notice,'five prior official notice amounts preserved');
  assert.deepEqual(omit(feed.latest,['summary','lastUpdated','confirmedAirlines','unverifiedAirlines','noticeCheckedAt']),omit(oldFeed.latest,['summary','lastUpdated','confirmedAirlines','unverifiedAirlines','noticeCheckedAt']),'latest non-notice market fields preserved');
  assert.equal(feed.forecasts.length,oldFeed.forecasts.length);
  feed.forecasts.forEach((f,i)=>assert.deepEqual(omit(f,['drivers','disclaimer','summary','officialAmountsScope','confirmedAirlines','unverifiedAirlines','noticeCheckedAt']),omit(oldFeed.forecasts[i],['drivers','disclaimer','summary','officialAmountsScope','confirmedAirlines','unverifiedAirlines','noticeCheckedAt']),'forecast non-notice fields preserved'));
  assert.deepEqual(feed.forecasts[0].drivers.slice(1),oldFeed.forecasts[0].drivers.slice(1),'non-notice forecast drivers preserved');
  assert.equal(sha(fs.readFileSync(__filename)),scriptSha256);assert.equal(sourceDigest(),startDigest,'source files unchanged during verification');
  fs.writeFileSync(path.join(output,'verification.json'),JSON.stringify({status:'PASS',startedAt,finishedAt:new Date().toISOString(),scriptSha256,sourceDigest:startDigest,origin,mode:live?'production':'local',baseline:{head:manifest.head,capturedAt:manifest.at,files:baselineFiles.size,articleCount:199,rawSnapshotKeys:56},expectations:{amounts,priorTW,routeCases,absentRoutes,cutoff,verifiedAt,sourceUrl},reports,scope:'Actual current-page response plus read-only shared-snapshot capture hook; baseline is the complete SHA-checked public tree captured before TW changes. All 199 earlier article objects and 56 morning snapshots preserved. External APIs/ads/analytics/affiliate destinations and non-GET/HEAD blocked. Source capture separate; no transaction or settlement test.'},null,2)+'\n');console.log('PASS '+output);
 }catch(error){let failureState;try{if(activePage)failureState=await state(activePage);}catch{}fs.writeFileSync(path.join(output,'failure.json'),JSON.stringify({status:'FAIL',startedAt,failedAt:new Date().toISOString(),activeName,error:{message:error.message,stack:error.stack},reports,failureState},null,2)+'\n');throw error;
 }finally{if(browser)await browser.close();if(server)server.kill();}
})().catch(e=>{console.error(e);process.exitCode=1;});
