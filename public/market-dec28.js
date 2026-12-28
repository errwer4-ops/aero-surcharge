/* Keep the daily FOB assessment separate from the weekly regional benchmarks. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261228;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  ko:['싱가포르 항공유 하루 평가액 2.3% 하락','싱가포르 하루 평가액과 지역별 주간 평균은 기준이 다릅니다. 1월 공시액은 그대로이며 2월 할증료는 미정입니다.','IATA 주간 항공유 가격, 세계 1.2%·아시아와 오세아니아 0.4% 상승','지역별 정유소 가격의 주간 평균입니다. 한국발 할증료를 정하는 싱가포르 항공유 산정 평균과 구분하세요.','호르무즈 진입 중 유조선 피격 신고, 선원 전원 안전 보고','선장이 미확인 발사체에 맞았다고 신고했습니다. IMO 누계에 따로 더하지 않았습니다. 통항 건수로 수송량이나 안전을 판단할 수 없습니다.','중동 해역 누적 사고 185건, 선원 사망 32명'],
  en:['Singapore jet fuel assessment falls 2.3% in a day','Daily Singapore and weekly regional prices cover different markets and periods. January notices stand. February charges are pending.','IATA weekly jet fuel prices rise 1.2% globally and 0.4% in Asia and Oceania','These weekly refinery averages differ from the Singapore fuel average used for Korean surcharges.','Tanker reports a strike entering Hormuz, crew reported safe','The master reported an unidentified projectile. We have not added this report to IMO totals. Crossing counts do not measure volume or safety.','185 incidents and 32 seafarer deaths across the Middle East to date'],
  ja:['シンガポールの航空燃料評価額が前日比2.3%下落','シンガポールの日次評価と地域別週平均は対象が異なります。1月の公示額は変わらず、2月分は未定です。','IATAの航空燃料週平均、世界で1.2%、アジア・オセアニアで0.4%上昇','地域別の製油所価格の週平均です。韓国発の燃油サーチャージ算定に使うシンガポールの平均とは異なります。','ホルムズ海峡に入るタンカーから被弾の通報、乗組員は全員無事と報告','船長が正体不明の飛来物の衝突を報告。IMOの累計に別途加算していません。通航件数だけでは輸送量や安全性は分かりません。','中東海域で累計185件、船員32人死亡'],
  zh:['新加坡航油单日估价下降2.3%','新加坡单日估价和区域周均价的范围不同。1月公告金额不变，2月附加费待定。','IATA航油周均价全球上涨1.2%，亚洲及大洋洲上涨0.4%','这是各地区炼厂价格的周平均值，与韩国出发航班附加费所用的新加坡航油计价期均价不同。','油轮驶入霍尔木兹海峡时报告遇袭，据报船员全员安全','船长报告船只被不明飞行物击中。该报告未另行计入IMO累计数字。通行次数不能反映运输量或安全程度。','中东海域累计185起事件，32名海员死亡'],
  fr:['Le kérosène à Singapour recule de 2,3 % en un jour selon une estimation privée','Les périodes et les marchés diffèrent. Les montants de janvier restent inchangés. Ceux de février restent à fixer.','IATA : le kérosène progresse de 1,2 % sur la semaine dans le monde et de 0,4 % en Asie et Océanie','Ces moyennes hebdomadaires en raffinerie diffèrent de la moyenne de Singapour utilisée pour les départs de Corée.','Un pétrolier signale un impact à l’entrée du détroit d’Ormuz, équipage déclaré sain et sauf','Le capitaine signale un projectile non identifié. Ce signalement n’a pas été ajouté au bilan de l’OMI. Les passages ne mesurent ni les volumes ni la sécurité.','Moyen-Orient, bilan cumulé de 185 incidents et 32 marins décédés'],
  de:['Kerosin in Singapur laut Tagesschätzung 2,3 % günstiger','Tageswert und regionale Wochenmittel betreffen verschiedene Märkte und Zeiträume. Januar bleibt unverändert, Februar ist offen.','IATA meldet im Wochenmittel 1,2 % höhere Kerosinpreise weltweit und 0,4 % mehr in Asien und Ozeanien','Die regionalen Wochenmittel ab Raffinerie unterscheiden sich vom Durchschnitt in Singapur für Zuschläge ab Korea.','Tanker meldet Treffer bei der Einfahrt in die Straße von Hormus, Besatzung laut Bericht wohlauf','Der Kapitän meldete ein unbekanntes Geschoss. Die Meldung wurde nicht zusätzlich zur IMO-Bilanz gezählt. Durchfahrten messen weder Menge noch Sicherheit.','Naher Osten insgesamt 185 Vorfälle und 32 getötete Seeleute']
};
var jet='CommodityScope · Singapore FOB 2026-12-24 · 117.87 (−2.3%) USD/bbl',
    weekly='IATA · 2026-12-25 · Global 125.77 (+1.2%) / Asia & Oceania 122.23 (+0.4%) USD/bbl';
var defs=[
  ['jet','CommodityScope',[n.singaporeJetFobReferenceSourceUrl],n.singaporeJetAssessmentDate,n.singaporeJetSourceCheckedAt],
  ['iata','IATA',[n.iataJetFuelTableSourceUrl,n.iataJetFuelSourceUrl],n.iataJetFuelWeekEnding,n.iataJetFuelSourceCheckedAt],
  ['marine','UKMTO / IMO',[n.ukmto273SourceUrl,n.imoSourceUrl],n.ukmto273IncidentAt,n.lastUpdated]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261228-'+d[0],category:'market',priority:i+1,date:'2026-12-28',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:null,sourcePublishedAt:null,sourcePublicationPrecision:'date_or_unknown',
    sourceUpdatedAt:d[0]==='iata'?new Date(n.iataJetFuelSourceLastModifiedAt).toISOString():null,eventDate:d[3],sourceVerifiedAt:d[4],sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='IMO · 2026-12-27 · '+a[6];
  var texts=[[a[0],jet,a[1]],[a[2],weekly,a[3]],[a[4],'UKMTO 273-26 · 2026-12-27 19:02 UTC',a[5]+' '+safety]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[1][1]=jet;rows[1][2]=weekly+' · '+a[1];
  rows[4][2]=safety+' · UKMTO 273-26 (12/27) · '+a[5];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','hold','down','hold','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.keyVars=[p.status,jet,rows[2][1],rows[3][1],rows[4][1]];
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
