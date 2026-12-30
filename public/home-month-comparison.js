(function(){
  'use strict';
  var core=window.AeroCalculatorCore, trust=window.AeroSourceTrust;
  if(!core||!trust)return;
  var copy={
    ko:['12월과 1월 발권 비교','예시 · 인천 → 도쿄 나리타','항공사','차액','1인 편도 · 공시 통화','1인 왕복 추정 · 한국발 편도 × 2, 귀국편 실제 금액은 다를 수 있습니다.','금액을 누르면 공시 원문이 열립니다. — 표시는 비교 근거가 부족한 경우입니다.','인원별 계산','월별 그래프','이 노선에서 확인된 12월·1월 금액이 없습니다.','이전 공시와 구간별 근거 보기','발권월'],
    en:['December vs January ticketing','Example · Incheon → Tokyo Narita','Airline','Change','One way per person · original currency','Round-trip estimate per person · Korea departure × 2. Return charges may vary.','Select an amount for its notice. A dash means there is insufficient data.','Calculate for your group','Monthly chart','No verified December or January amounts for this route.','Previous notices and band details','Ticketing month'],
    ja:['12月と1月の発券比較','例 · 仁川 → 東京成田','航空会社','差額','1名片道・公示通貨','1名往復の目安・韓国発片道×2。復路の金額は異なる場合があります。','金額から公示を開けます。— は情報不足を示します。','人数別に計算','月別グラフ','この路線の12月・1月の金額は未確認です。','過去の公示と区間別の根拠','発券月'],
    zh:['12月与1月出票对比','示例 · 仁川 → 东京成田','航司','差额','每人单程 · 公告原币','每人往返估算 · 韩国出发单程 × 2，回程实际金额可能不同。','点击金额查看公告。— 表示资料不足。','按人数计算','月度图表','尚未核实该航线12月或1月的金额。','往期公告及分段依据','出票月'],
    fr:['Émission en décembre ou en janvier','Exemple · Incheon → Tokyo Narita','Compagnie','Écart','Aller simple par personne · devise publiée','Estimation aller-retour par personne · départ de Corée × 2. Le retour peut varier.','Sélectionnez un montant pour lire l’avis. Un tiret indique des données insuffisantes.','Calcul par voyageur','Graphique mensuel','Aucun montant vérifié pour cette liaison en décembre ou en janvier.','Avis précédents et détails par tranche','Mois d’émission'],
    de:['Ticketausstellung im Dezember oder Januar','Beispiel · Incheon → Tokio Narita','Airline','Differenz','Pro Person und Strecke · Originalwährung','Schätzung pro Person · Hinflug ab Korea × 2. Rückflug kann abweichen.','Betrag auswählen, um die Mitteilung zu öffnen. Ein Strich steht für fehlende Daten.','Gruppenbetrag berechnen','Monatsgrafik','Für diese Strecke liegen keine geprüften Beträge für Dezember oder Januar vor.','Frühere Mitteilungen und Tarifstufen','Ausstellungsmonat']
  };
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function routeRow(airline,dep,arr){
    var code=airline.code;
    var next=core.groupedRecord(trust.getComparisonNotice(code,'2027-01'),dep,arr);
    var dec=trust.getComparisonNotice(code,'2026-12'), base=null;
    if(dec&&dec.routesByGroup)base=core.groupedRecord(dec,dep,arr);
    else if(dec&&(code==='KE'||code==='BX')){
      var pos=code==='BX'?core.officialRouteGroupIndex(window.AeroDecemberNotices.getNotice(code),dep,arr):window.AeroHomePlatform.selectedIndex(code,dep,arr);
      base=window.AeroDecemberNotices.record(code,pos,dep,arr);
    }
    if(!core.isConfirmed(base))base=null;
    if(!core.isConfirmed(next))next=null;
    if(!base&&!next)return null;
    var name=code==='TW'?(window.getCurrentLang()==='ko'?'트리니티항공':'Trinity Airways'):window.getAirlineName({name:airline._metaName})||airline.name||code;
    return {code:code,name:name,base:base,next:next,diff:core.compare(base,next),currency:(base||next).currency};
  }
  function render(ctx){
    var example=!ctx, preview=document.getElementById('monthPreview'), result=document.getElementById('monthResult');
    preview.hidden=!example||!!window._unsupportedSearchCtx;
    result.hidden=example;
    if(example)result.replaceChildren();
    if(!window.AeroHomePlatform||!window.KR_AIRLINES.length||window._unsupportedSearchCtx)return;
    var c=copy[window.getCurrentLang()]||copy.en, dep=example?'ICN':ctx.dep, arr=example?'NRT':ctx.arr;
    var mult=ctx&&ctx.isRT?2:1, box=example?preview:result;
    var rows=window.KR_AIRLINES.map(function(al){return routeRow(al,dep,arr);})
      .filter(function(r){return r&&(!example||r.diff.valid);})
      .sort(function(a,b){return Number(b.diff.valid)-Number(a.diff.valid)||a.currency.localeCompare(b.currency);});
    function number(v){return (v*mult).toLocaleString('en-US');}
    function price(r){
      if(!r)return '—';
      var value=number(r.amount);
      return '<a target="_blank" rel="noopener noreferrer" href="'+esc(r.sourceUrl)+'" aria-label="'+esc(r.airline+' '+r.month+' '+r.currency+' '+value)+'">'+value+'</a>';
    }
    var body=rows.map(function(r){
      var d=r.diff,change=d.valid?(d.difference<0?'−':d.difference>0?'+':'')+number(Math.abs(d.difference)):'—';
      return '<tr data-code="'+r.code+'" data-comparable="'+d.valid+'"><th scope="row"><span>'+esc(r.name)+'</span><small>'+r.code+' · '+r.currency+'</small></th>'+
        '<td>'+price(r.base)+'</td><td>'+price(r.next)+'</td><td class="'+(d.valid&&d.difference<0?'decrease':'')+'">'+change+'</td></tr>';
    }).join('');
    document.querySelector('#routeArchive > summary').textContent=c[10];
    box.innerHTML='<h2>'+c[0]+'</h2><p>'+(example?c[1]+' · ':'')+c[mult===2?5:4]+'</p>'+
      (body?'<table><caption class="sr-only">'+dep+' → '+arr+' · '+c[11]+'</caption><thead><tr><th scope="col">'+c[2]+'</th><th scope="col">2026.12</th><th scope="col">2027.01</th><th scope="col">'+c[3]+'</th></tr></thead><tbody>'+body+'</tbody></table><p>'+c[6]+'</p>':'<p>'+c[9]+'</p>')+
      (rows.some(function(r){return r.code==='YP';})?'<p>'+esc(trust.paymentNote(window.getCurrentLang()))+'</p>':'')+
      '<div class="month-links">'+(body?'<a href="fuel-surcharge-calculator.html#compare-'+dep+'-'+arr+'-'+mult+'">'+c[7]+' →</a>':'')+'<a href="fuel-surcharge-graph.html">'+c[8]+' →</a></div>';
    return rows;
  }
  window.renderHomeMonthComparison=render;
  document.addEventListener('DOMContentLoaded',function(){render(window._searchCtx);});
  document.getElementById('backToOverview').addEventListener('click',function(){queueMicrotask(function(){render(null);});});
})();
