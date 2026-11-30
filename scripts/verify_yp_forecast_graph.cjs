/* Preview-only regression: node scripts/verify_yp_forecast_graph.cjs */
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
const path=require('node:path');
const {chromium}=require('playwright');
const yp=require('../public/air-premia-december.js');
const root=path.join(__dirname,'..');
const port=Number(process.env.AERO_YP_TEST_PORT||4197), origin='http://127.0.0.1:'+port;
async function main(){
 assert.deepEqual(yp.notice.amounts,[45,59,99,173,218,273]);
 assert.deepEqual(yp.notice.november,[48,64,107,187,236,296]);
 assert.equal(yp.notice.displayBandIndices[2],null);
 assert.equal(yp.notice.applicationBasis,'payment_date');
 assert.equal(yp.notice.conversionBasis,'ticketing_date');
 assert.equal(require('../public/december-notices.js').getNotice('YP'),null);
 const server=spawn(process.execPath,[path.join(root,'scripts','serve_local.js')],{cwd:root,env:{...process.env,PORT:String(port)},stdio:['ignore','pipe','pipe']});
 let browser;
 try{
  await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(new Error('Review server start timed out')),10000);server.once('error',reject);server.stdout.on('data',x=>{if(String(x).includes('Local review server')){clearTimeout(timer);resolve();}});});
  browser=await chromium.launch({headless:true});
  for(const [lang,viewport] of [['ko',{width:390,height:844}],['en',{width:1280,height:820}]]){
   const context=await browser.newContext({viewport});
   await context.addInitScript(l=>localStorage.setItem('aero_lang',l),lang);
   await context.route('**/*',r=>r.request().url().startsWith(origin+'/')&&!r.request().url().includes('/api/')?r.continue():r.abort());
   const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto(origin+'/forecast.html');
   await page.waitForFunction(()=>window.AeroDecemberView?.isVerified());
   assert.equal(await page.locator('#decemberNoticePanel article').count(),8);
   const card=page.locator('#decemberNoticePanel article[data-airline="YP"]');
   assert.equal(await card.locator('tbody tr').count(),6);
   assert.match(await card.locator('h3').textContent(),lang==='ko'?/결제/:/payment/i);
   assert.equal(await card.locator('a').getAttribute('href'),yp.notice.url);
   assert.match(await page.locator('#forecastDecisionTitle').textContent(),lang==='ko'?/8개/:/eight/i);
   assert.equal(await page.evaluate(()=>AeroDecemberNotices.record('YP',0,'ICN','NRT')),null);
   assert.deepEqual(await page.evaluate(()=>AeroDecemberNotices.unverifiedAirlines),['RS']);
   assert.match(await page.locator('a[href*="linkmoa.kr"]').first().getAttribute('href'),/linkmoa\.kr/);
   await page.goto(origin+'/fuel-surcharge-graph.html');
   await page.waitForFunction(()=>window.AeroAirPremiaDecember && document.getElementById('officialLinks')?.querySelector('a[href$="/821"]'));
   const graph=await page.evaluate(()=>({yp:AIRLINES.find(a=>a.code==='YP').dec,rs:AIRLINES.find(a=>a.code==='RS').dec,base:!!AeroDecemberNotices.getNotice('YP')}));
   assert.deepEqual(graph.yp,[45,59,null,99,173,218,273]);assert(graph.rs.every(x=>x===null));assert.equal(graph.base,false);
   assert.match(await page.locator('#dataTableBody').textContent(),/273/);
   assert.match(await page.locator('#officialLinks').textContent(),lang==='ko'?/결제/:/payment/i);
   assert.equal(errors.length,0,errors.join('; '));
   console.log(lang+' forecast & graph: PASS');
   await context.close();
  }
 }finally{if(browser)await browser.close();server.kill();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
