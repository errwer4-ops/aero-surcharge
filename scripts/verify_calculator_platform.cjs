const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {spawn}=require('node:child_process');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..'),port=Number(process.env.CALCULATOR_TEST_PORT||4194),base=`http://127.0.0.1:${port}`;
async function main(){
  const server=spawn(process.execPath,[path.join(__dirname,'serve_local.js')],{cwd:root,env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});let browser;
  try{
    await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Server start timeout')),10000);server.stdout.on('data',data=>{if(String(data).includes('Local review server')){clearTimeout(timer);resolve();}});server.on('error',reject);server.on('exit',code=>reject(Error('Server exit '+code)));});
    browser=await chromium.launch();const context=await browser.newContext({viewport:{width:1280,height:900}});
    await context.route('**/*',r=>r.request().url().startsWith(base)&&!r.request().url().includes('/api/')?r.continue():r.abort());
    await context.addInitScript(()=>{window.AERO_ANALYTICS_CONFIG={allowLocal:true,debug:true};});
    const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.goto(base+'/fuel-surcharge-calculator.html');await page.waitForFunction(()=>window.AeroCalculatorPlatform && window.SAVING_INDEX_ROUTE_MAP && document.querySelector('#savingTableWrap tbody'));
    await page.waitForTimeout(4300);
    async function route(origin,destination){await page.locator('#savingOriginInput').fill(origin);await page.locator('#savingOriginInput').press('Enter');await page.locator('#savingDestinationInput').fill(destination);await page.locator('#savingDestinationInput').press('Enter');}
    assert.equal(await page.locator('#savingBaseMonth').inputValue(),'2026-12','fresh visit starts from December');
    assert.equal(await page.locator('#savingTargetMonth').inputValue(),'2027-01','fresh visit compares January');
    await route('ICN','NRT');await page.selectOption('#savingAirlineFilter','all');
    assert.match(await page.locator('tr[data-airline="KE"]').innerText(),/22,900/);
    assert.equal(await page.locator('#compareDecJan').isVisible(),false);
    await page.locator('#savingBaseMonth').fill('2026-11');
    await page.locator('#savingTargetMonth').fill('2026-12');
    assert(await page.locator('#compareDecJan').isVisible());
    const december=await page.evaluate(()=>{
      const context=AeroCalculatorBridge.contextFor('ICN','NRT');
      return AeroCalculatorPlatform.getRows(context,{airline:'all',baseMonth:'2026-11',targetMonth:'2026-12'}).map(r=>({code:r.code,base:r.base,target:r.target,comparison:r.comparison}));
    });
    assert.deepEqual(december.filter(r=>r.target).map(r=>r.code).sort(),['7C','BX','KE','LJ','OZ','RS','TW','YP','ZE'],'only the nine verified December notices enter the calculator');
    const decemberRS=december.find(r=>r.code==='RS');assert.equal(decemberRS.target.amount,73600);assert.equal(decemberRS.target.direction,'one_way');
    const decemberTW=december.find(r=>r.code==='TW');assert.equal(decemberTW.base.amount,76000);assert.equal(decemberTW.target.amount,69600);assert.equal(decemberTW.target.currency,'KRW');assert.equal(decemberTW.comparison.valid,true);assert.equal(decemberTW.comparison.difference,-6400);assert.equal(decemberTW.target.effectiveTo,'2026-12-31');
    for(const [code,current,next] of [['RS',73600,49300],['TW',69600,46600]]){
      const row=await page.evaluate(code=>AeroCalculatorPlatform.getRows(AeroCalculatorBridge.contextFor('ICN','NRT'),{airline:code,baseMonth:'2026-12',targetMonth:'2027-01'})[0],code);
      assert.equal(row.base.amount,current);assert.equal(row.target.amount,next);assert.equal(row.comparison.valid,true);assert.equal(row.comparison.difference,next-current);
    }
    const jejuCases=[['ICN','PVG',43,40],['PUS','KIX',43,40],['ICN','KIX',54,51],['PUS','CRK',66,61],['ICN','CRK',79,73],['PUS','GUM',79,73],['ICN','GUM',89,82],['ICN','SIN',103,95]];
    for(const [origin,destination,previous,next] of jejuCases){
      const result=await page.evaluate(({origin,destination})=>{const c=AeroCalculatorBridge.contextFor(origin,destination);const base=AeroCalculatorPlatform.recordFor(c,'7C','2026-11'),target=AeroCalculatorPlatform.recordFor(c,'7C','2026-12');return{base,target,comparison:AeroCalculatorCore.compare(base,target)};},{origin,destination});
      assert.equal(result.base.amount,previous,'7C November '+origin+'-'+destination);assert.equal(result.target.amount,next,'7C December '+origin+'-'+destination);assert.equal(result.target.currency,'USD');assert.equal(result.comparison.valid,true);assert.equal(result.comparison.difference,next-previous);
    }
    for(const [code,oldAmount,newAmount]of [['LJ',54,50],['ZE',54,51]]){const row=december.find(r=>r.code===code);assert.equal(row.base.amount,oldAmount);assert.equal(row.target.amount,newAmount);assert.equal(row.target.currency,'USD');assert.equal(row.comparison.valid,true);assert.equal(row.comparison.difference,newAmount-oldAmount);}
    const decemberBX=december.find(r=>r.code==='BX');assert.equal(decemberBX.target.currency,'USD');assert.equal(decemberBX.base.amount,77);assert.equal(decemberBX.target.amount,71);assert.equal(decemberBX.comparison.valid,true);assert.equal(decemberBX.comparison.difference,-6);assert.equal(decemberBX.target.effectiveTo,'2026-12-31');
    const decemberKE=december.find(r=>r.code==='KE'),decemberOZ=december.find(r=>r.code==='OZ');
    assert.equal(decemberKE.base.amount,76000);assert.equal(decemberKE.target.amount,69500);assert.equal(decemberKE.comparison.difference,-6500);assert.equal(decemberKE.comparison.valid,true);
    assert.equal(decemberOZ.base.amount,92200);assert.equal(decemberOZ.target.amount,84300);assert.equal(decemberOZ.comparison.difference,-7900);assert.equal(decemberOZ.comparison.valid,true);
    assert.equal(decemberKE.target.effectiveTo,'2026-12-31');assert.equal(decemberOZ.target.effectiveFrom,'2026-12-01');assert.equal(decemberOZ.target.effectiveTo,'2026-12-16','Asiana is never expanded to a whole-month rate');
    for(const result of december.filter(r=>!['7C','BX','KE','LJ','OZ','RS','TW','YP','ZE'].includes(r.code))){assert.equal(result.target,null);assert.equal(result.comparison.valid,false);}
    assert.equal(await page.locator('#savingBestJune').innerText(),'KRW 69,500 / USD 50','December issuance-based minima stay separate by original currency');
    for(const language of ['ko','en','ja','zh','fr','de']){
      await page.evaluate(language=>{setCurrentLang(language);applyLanguage();AeroCalculatorBridge.update();},language);
      assert.equal(await page.locator('#savingBaseMonth').inputValue(),'2026-11');assert.equal(await page.locator('#savingTargetMonth').inputValue(),'2026-12');
      const asianaText=await page.locator('tr[data-airline="OZ"]').innerText();assert(asianaText.includes('2026-12-01 – 2026-12-16'));assert(asianaText.includes('17'),'each language explains the post-period integration');
    }
    const decemberScreens=path.join(root,'artifacts','review-verification','december-notices-nov16');fs.mkdirSync(decemberScreens,{recursive:true});
    await page.evaluate(()=>{setCurrentLang('ko');applyLanguage();AeroCalculatorBridge.update();});
    await page.screenshot({path:path.join(decemberScreens,'calculator-december-desktop.png'),fullPage:true});
    await page.selectOption('#savingAirlineFilter','OZ');await page.setViewportSize({width:390,height:844});
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'December source and short-period notes fit mobile width');
    await page.screenshot({path:path.join(decemberScreens,'calculator-december-mobile.png'),fullPage:true});
    await page.setViewportSize({width:1280,height:900});await page.selectOption('#savingAirlineFilter','all');
    await page.locator('#savingBaseMonth').fill('2026-09');await page.locator('#savingTargetMonth').fill('2026-10');
    await page.evaluate(()=>{setCurrentLang('ko');setCurrentCurr('USD');applyLanguage();AeroCalculatorBridge.update();});await page.waitForTimeout(4500);
    assert.equal(await page.locator('#savingBaseMonth').inputValue(),'2026-09');assert.equal(await page.locator('#savingTargetMonth').inputValue(),'2026-10','language/currency refresh and delayed render preserve the selected months');
    await page.evaluate(()=>{setCurrentCurr('KRW');document.getElementById('savingBaseMonth').value='2026-10';document.getElementById('savingTargetMonth').value='2026-11';AeroCalculatorBridge.update();dataLayer.length=0;AeroAnalytics.setConsent(true,false);});
    await route('ICN','NRT');await page.selectOption('#savingAirlineFilter','KE');await page.locator('#savingCalcBtn').click();
    const row=page.locator('#savingTableWrap tr[data-airline="KE"]');assert((await row.innerText()).includes('KRW 65,800'));assert((await row.innerText()).includes('KRW 76,000'));assert((await row.innerText()).includes('+KRW 10,200'));assert((await row.innerText()).includes('+15.50%'));assert.equal(await row.locator('a').count(),2);
    const first=await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event').map(x=>({name:x[1],params:x[2]})));assert.equal(first.filter(x=>x.name==='route_search').length,1);assert.equal(first.filter(x=>x.name==='route_result_view').length,1);assert.equal(first.filter(x=>x.name==='month_compare').length,1);assert.equal(first.find(x=>x.name==='month_compare').params.airline,'KE');
    await page.evaluate(()=>{AeroCalculatorBridge.update();AeroCalculatorBridge.update();});assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='route_result_view').length),1);
    await page.locator('#savingTargetMonth').fill('2027-02');assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='month_compare').length),1,'unavailable month is not a comparison');
    await page.locator('#savingTargetMonth').fill('2026-11');assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='month_compare').length),2,'changed valid month emits once after render');
    await page.evaluate(()=>{document.getElementById('savingTargetMonth').dispatchEvent(new Event('change'));AeroCalculatorBridge.update();});assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='month_compare').length),2,'same selection and rerender do not repeat comparison');
    assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='route_search').length),1);assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='route_result_view').length),1);
    await page.locator('#savingRoundTrip').click();assert((await row.innerText()).includes('KRW 152,000'));assert((await page.locator('#calculatorAssumption').innerText()).includes('× 2'));
    await page.locator('#calculatorSave').click();assert.equal(await page.locator('[data-route-load]').count(),1);await page.locator('#savingCalcBtn').click();
    await page.reload();await page.waitForFunction(()=>document.querySelector('[data-route-load]') && document.getElementById('savingDestination').value==='NRT');assert.equal(await page.locator('#savingAirlineFilter').inputValue(),'KE');assert.equal(await page.locator('#savingRoundTrip').getAttribute('aria-pressed'),'true');
    await page.evaluate(()=>{NOVEMBER_2026_OFFICIAL_NOTICES.find(x=>x.code==='KE').url+='#corrected';AeroCalculatorBridge.update();});assert.equal(await page.locator('.calculator-update').count(),0,'URL-only change has no official revision badge');
    await page.evaluate(()=>{NOVEMBER_2026_OFFICIAL_NOTICES.find(x=>x.code==='KE').november[1]+=100;AeroCalculatorBridge.update();});assert.equal(await page.locator('.calculator-update').count(),0,'unreconciled value mutation is not an official revision');assert.equal(await page.locator('#savingBestJune').innerText(),'—');assert((await row.innerText()).includes('확인 중'));await page.locator('[data-route-load]').click();
    await page.evaluate(()=>{NOVEMBER_2026_OFFICIAL_NOTICES.find(x=>x.code==='KE').november[1]-=100;AeroCalculatorBridge.update();});assert.equal(await page.locator('.calculator-update').count(),0,'acknowledging a pending source does not erase the previous verified baseline');
    await page.locator('[data-route-delete]').click();assert.equal(await page.locator('[data-route-load]').count(),0);
    await page.locator('#savingOneWay').click();await page.selectOption('#savingAirlineFilter','YP');assert((await page.locator('#savingTableWrap').innerText()).includes('확인 중'));
    await page.selectOption('#savingAirlineFilter','OZ');await page.locator('#savingTargetMonth').fill('2026-10');assert.equal(await page.locator('#savingBestJune').innerText(),'—','unreconciled October record is excluded from official lowest');assert((await page.locator('tr[data-airline="OZ"]').innerText()).includes('KRW 79,400'),'pending legacy values are preserved');
    await page.selectOption('#savingAirlineFilter','KE');await page.locator('#savingTargetMonth').fill('2027-02');assert(!(await row.innerText()).includes('KRW 76,000'));assert((await row.innerText()).includes('확인 중'));assert(!(await row.innerText()).includes('KRW 0'));
    const originalBase=await page.locator('#savingBaseMonth').inputValue();
    await page.locator('#savingBaseMonth').fill('2026-12');await route('ICN','NRT');await page.selectOption('#savingAirlineFilter','KE');await page.locator('#savingTargetMonth').fill('2027-01');assert.match(await row.innerText(),/KRW 46,600/);assert(await row.locator('a[href*="2701-infuel"]').count());
    assert.match(await row.innerText(),/22,900/);assert.match(await row.innerText(),/-32.95%/);await page.locator('#savingBaseMonth').fill(originalBase);
    await page.locator('#savingTargetMonth').fill('2026-11');await route('PUS','NRT');await page.selectOption('#savingAirlineFilter','BX');const bx=await page.locator('tr[data-airline="BX"]').innerText();assert(bx.includes('USD 37'));assert(bx.includes('USD 43'));assert(bx.includes('+USD 6'));assert(bx.includes('+16.22%'));
    await route('PUS','UBN');const ubn=await page.locator('tr[data-airline="BX"]').innerText();assert(ubn.includes('USD 78'));assert(ubn.includes('USD 90'));assert(ubn.includes('+USD 12'));assert((await page.locator('#calculatorAssumption').innerText()).includes('현재 운항일'));
    assert.equal(await page.evaluate(()=>SAVING_DESTINATIONS.some(r=>(r.code==='CJU-UBN'||r.code==='ICN-UBN')&&r.airlines.includes('BX'))),false,'BX UBN applicability remains restricted to the reviewed PUS origin');
    assert.equal(await page.evaluate(()=>SAVING_DESTINATIONS.some(r=>r.code==='ICN-UBN'&&r.airlines.includes('TW'))),true,'the separately reviewed TW December ICN-UBN route remains available');
    await page.setViewportSize({width:390,height:844});assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert(await page.locator('tr[data-airline="BX"]').isVisible());
    const out=path.join(root,'tmp','platform-verification');fs.mkdirSync(out,{recursive:true});await page.screenshot({path:path.join(out,'calculator-comparison-mobile.png'),fullPage:true});
    await page.evaluate(()=>{document.getElementById('savingOrigin').value='';document.getElementById('savingDestination').value='';});await page.locator('#savingCalcBtn').click();assert.equal(await page.locator('#savingTableWrap').getAttribute('data-result-status'),'no_result');assert.equal(await page.evaluate(()=>dataLayer.filter(x=>x[0]==='event'&&x[1]==='route_no_result').length),1);
    assert.deepEqual(errors,[],'calculator JS errors');
    const migrated=await context.newPage();await migrated.addInitScript(()=>{
      const conditions={origin:'ICN',destination:'NRT',airline:'KE',baseMonth:'2026-10',targetMonth:'2026-11',passengers:1,trip:1};
      localStorage.setItem('aero.calculator.v1',JSON.stringify({version:1,recent:conditions,saved:[{conditions,snapshot:{'KE|2026-11|ICN|NRT':{month:'2026-11',value:JSON.stringify([1,'KRW','500-999','https://www.koreanair.com/old'])}}}]}));
      window.__falseUpdateBadge=false;document.addEventListener('DOMContentLoaded',()=>new MutationObserver(()=>{if(document.querySelector('.calculator-update'))window.__falseUpdateBadge=true;}).observe(document.body,{childList:true,subtree:true}));
    });await migrated.goto(base+'/fuel-surcharge-calculator.html');await migrated.waitForFunction(()=>JSON.parse(localStorage.getItem('aero.calculator.v1')).saved[0].snapshotVersion===2&&document.querySelector('#savingTableWrap tr[data-airline="KE"]'));assert.equal(await migrated.evaluate(()=>window.__falseUpdateBadge),false,'old unproven baseline migrates after data initialization without an official update badge');assert.equal(await migrated.locator('.calculator-update').count(),0);await migrated.close();
    const blocked=await context.newPage();await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new DOMException('blocked','SecurityError');}}));const blockedErrors=[];blocked.on('pageerror',e=>blockedErrors.push(e.message));await blocked.goto(base+'/fuel-surcharge-calculator.html');await blocked.waitForFunction(()=>document.querySelector('#savingTableWrap tbody'));await blocked.locator('#calculatorSave').click();assert((await blocked.locator('#calculatorStorageNote').innerText()).includes('저장소'));assert.deepEqual(blockedErrors,[]);await blocked.close();
    const future=await context.newPage();await future.route('**/data/official_surcharge_feed.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({meta:{},airlines:[{iataCode:'KE',currentPeriod:'2026.12',items:[{current:82500,label:'500~999mi',metadata:{airline:'KE',origin:'ICN',destination:'NRT',effectiveMonth:'2026.12',chargingBasis:'500-999',currency:'KRW',oneWayAmount:82500,direction:'one_way',dataStatus:'confirmed',validationStatus:'passed',validatedAt:'2026-11-16T10:00:00+09:00',collectedAt:'2026-11-16T09:00:00+09:00',sourceVerificationStatus:'official_verified',sourceVerifiedAt:'2026-11-16T09:30:00+09:00',sourceUrl:'https://www.koreanair.com/notice/2612'}}]}]})}));await future.goto(base+'/fuel-surcharge-calculator.html');await future.waitForFunction(()=>window.SAVING_INDEX_ROUTE_MAP && window.AeroCalculatorPlatform);await future.evaluate(()=>{AeroCalculatorBridge.restore({origin:'ICN',destination:'NRT',trip:1,passengers:1});document.getElementById('savingAirlineFilter').value='KE';document.getElementById('savingTargetMonth').value='2026-12';AeroCalculatorBridge.update();});await future.waitForFunction(()=>document.getElementById('savingTableWrap').innerText.includes('KRW 69,500'));assert(!(await future.locator('tr[data-airline="KE"]').innerText()).includes('KRW 82,500'),'unverified December feed cannot replace the independently verified official notice');assert.equal(await future.locator('#savingBestJune').innerText(),'KRW 69,500');assert.equal(await future.evaluate(()=>AeroCalculatorPlatform.recordFor({origin:'ICN',destination:'NRT'},'KE','2026-12').sourceUrl), 'https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel');assert.equal(await future.locator('.calculator-update').count(),0);await future.close();
    async function checkChangedFeed(ambiguous){
      const candidate=await context.newPage();
      const item={current:99,label:'new official band',metadata:{airline:'KE',origin:'ICN',destination:'NRT',effectiveMonth:'2026.11',chargingBasis:'new-official-band',currency:'USD',oneWayAmount:99,direction:'one_way',dataStatus:'confirmed',validationStatus:'passed',validatedAt:'2026-10-21T10:00:00+09:00',collectedAt:'2026-10-21T09:00:00+09:00',sourceVerificationStatus:'official_verified',sourceVerifiedAt:'2026-10-21T09:30:00+09:00',sourceUrl:'https://www.koreanair.com/notice/2611'}};
      await candidate.route('**/data/official_surcharge_feed.json',r=>r.fulfill({contentType:'application/json',body:JSON.stringify({meta:{},airlines:[{iataCode:'KE',currentPeriod:'2026.11',items:ambiguous?[item,JSON.parse(JSON.stringify(item))]:[item]}]})}));
      await candidate.goto(base+'/fuel-surcharge-calculator.html');await candidate.waitForFunction(()=>window.SAVING_INDEX_ROUTE_MAP && window.AeroCalculatorPlatform);
      await candidate.waitForFunction(ambiguous=>{const r=AeroCalculatorPlatform.recordFor({origin:'ICN',destination:'NRT'},'KE','2026-11');return ambiguous?r===null:r&&r.currency==='USD'&&r.basis==='new-official-band';},ambiguous);
      await candidate.evaluate(()=>{AeroCalculatorBridge.restore({origin:'ICN',destination:'NRT',trip:1,passengers:1});document.getElementById('savingAirlineFilter').value='KE';document.getElementById('savingBaseMonth').value='2026-10';document.getElementById('savingTargetMonth').value='2026-11';AeroCalculatorBridge.update();});
      const text=await candidate.locator('tr[data-airline="KE"]').innerText();assert(!text.includes('KRW 76,000'),'new conflicting feed never silently falls back to embedded November amount');
      if(ambiguous)assert(text.includes('확인 중'));else{assert(text.includes('USD 99'));assert(text.includes('확인 중'));assert.equal(await candidate.locator('#savingBestJune').innerText(),'—');}
      await candidate.close();
    }
    await checkChangedFeed(false);await checkChangedFeed(true);
    const home=await context.newPage();await home.goto(base+'/index.html');await home.waitForFunction(()=>window.OFFICIAL_ROUTE_MAP && OFFICIAL_ROUTE_MAP.BX['PUS-UBN'] && document.getElementById('destSelect').querySelector('option[value="UBN"]'));
    const comparisons=await home.evaluate(()=>['KE','LJ','ZE','RS','TW','7C','BX','YP'].flatMap(code=>
      AeroSourceTrust.getComparisonNotice(code,'2027-01').routesByGroup.flat().map(pair=>{
        const [dep,arr]=pair.split('-');
        if(!document.querySelector('#destSelect option[value="'+arr+'"]'))throw Error('missing destination '+arr);
        const row=renderHomeMonthComparison({dep,arr}).find(r=>r.code===code);
        return {code,pair,dec:row.base?.amount,jan:row.next.amount,diff:row.diff.difference};
      })));
    const calculator=await page.evaluate(rows=>rows.map(({code,pair})=>{
      const [dep,arr]=pair.split('-');
      const row=AeroCalculatorPlatform.getRows(AeroCalculatorBridge.contextFor(dep,arr),{baseMonth:'2026-12',targetMonth:'2027-01',airline:code})[0];
      return {code,pair,dec:row.base?.amount,jan:row.target.amount,diff:row.comparison.difference};
    }),comparisons);
    assert.deepEqual(calculator,comparisons,'home and calculator agree on every January route, including missing baselines');
    assert.equal(comparisons.length,387);
    assert.equal(comparisons.filter(x=>x.diff!==undefined).length,373);
    await home.locator('#originAirportInput').fill('PUS');await home.locator('#destAirportInput').fill('UBN');await home.locator('#searchBtn').click();
    await home.locator('#routeArchive > summary').click();
    const homeBx=home.locator('#cardsGrid .al-card').filter({has:home.locator('a[href*="noticeDetail?id=4407"]')});
    assert.equal(await homeBx.locator('.route-details').getAttribute('open'),null,'full charging bands start collapsed');
    assert((await homeBx.locator('.route-summary-metric-primary').innerText()).includes('USD 90'),'selected route amount remains visible');
    await homeBx.locator('.route-details > summary').click();
    const homeUbN=await homeBx.locator('tr.highlighted').innerText();assert(homeUbN.includes('USD 78'));assert(homeUbN.includes('USD 90'));assert(homeUbN.includes('공시 확인 완료'));assert((await homeBx.locator('.notice-route-scope').innerText()).includes('현재 운항일'));assert.equal(await home.evaluate(()=>!!OFFICIAL_ROUTE_MAP.BX['CJU-UBN']||!!OFFICIAL_ROUTE_MAP.BX['ICN-UBN']),false);
    await home.evaluate(()=>{NOVEMBER_2026_OFFICIAL_NOTICES.find(n=>n.code==='BX').november[2]=1;renderCards('all');});
    // A new card render starts with its detailed evidence closed again.
    await homeBx.locator('.route-details > summary').click();
    const homeMutated=homeBx.locator('tr.highlighted');assert((await homeMutated.innerText()).includes('확인 중'));assert.equal((await homeMutated.locator('td').nth(3).innerText()).trim(),'—');assert.equal(await home.evaluate(()=>_trendBadgeHtml('BX',null,'PUS','UBN')),'');await home.close();
    console.log('PASS calculator: December partial notices, Asiana December 1–16 boundary, six-language and delayed month preservation, reconciled official values, month arithmetic, source mutation rejection, group change, pending/absent data, storage lifecycle, non-spurious update badges, month-action events, mobile, blocked storage, unique validated feed and ambiguous-data fallback blocking');
  }finally{if(browser)await browser.close();server.kill();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
