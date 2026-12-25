/* Daily assessments and market closes are separate from ticketing notices. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261225;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  ko:['싱가포르 항공유 평가액 1% 하락','하루치 민간 평가입니다. 1월 공시 금액은 그대로이며 2월 유류할증료는 아직 정해지지 않았습니다.','서울 원·달러 기준가 3.5원 하락','브렌트 2월물 상승, WTI 2월물 하락','오만 시나스 앞바다 피격 신고, 예인선으로 정정','UKMTO는 보안책임자에게 확인한 결과 유조선에 연결된 예인선이 맞았다고 정정했습니다. 통항 추정 건수로 수송량이나 선박 안전을 판단할 수 없습니다.','중동 해역 누적 사고 183건, 선원 사망 30명'],
  en:['Singapore jet fuel assessment falls 1%','This private daily assessment leaves published January rates unchanged. February surcharges remain open.','Seoul reference rate falls by KRW 3.5 per dollar','February Brent rises as WTI falls','UKMTO corrects report of strike near Shinas, Oman','UKMTO says the security officer confirmed the attached tug was struck. Estimated transit counts do not measure oil volumes or safety.','183 incidents and 30 seafarer deaths across the Middle East to date'],
  ja:['シンガポールの航空燃料評価額が1%下落','民間の日次評価です。1月の公示額は変わらず、2月の燃油加算額は未定です。','ソウルの基準レートは1ドル当たり3.5ウォン下落','2月限はブレント上昇、WTI下落','オマーンのシナス沖の被害報告を訂正','UKMTOが保安責任者に確認したところ、被弾したのはタンカーに接続したタグボートでした。推定通航数だけでは輸送量や安全性は分かりません。','中東海域の累計事故183件、船員死亡30人'],
  zh:['新加坡航油评估价下跌1%','这是第三方单日估价。1月已公布的附加费不变，2月金额尚未确定。','首尔美元兑韩元基准价下跌3.5韩元','2月合约布伦特上涨，WTI下跌','UKMTO更正阿曼希纳斯附近的遇袭报告','UKMTO向安保负责人核实后确认，被击中的是与油轮相连的拖船。估计通行次数不能反映运输量或航行安全。','中东海域累计183起事故，30名海员死亡'],
  fr:['Le kérosène à Singapour recule de 1 % selon une estimation privée','Cette estimation quotidienne ne modifie pas les montants publiés pour janvier. Les tarifs de février restent à confirmer.','À Séoul, le taux de référence baisse de 3,5 wons par dollar','Contrats de février en hausse pour le Brent et en baisse pour le WTI','Incident près de Shinas à Oman, le signalement est rectifié','Selon le responsable de la sûreté interrogé par UKMTO, le remorqueur relié au pétrolier a été touché. Les passages estimés ne mesurent ni les volumes ni la sécurité.','Moyen-Orient, bilan cumulé de 183 incidents et 30 marins décédés'],
  de:['Kerosinpreis in Singapur laut privater Bewertung um 1 % gesunken','Die Tagesbewertung ändert die veröffentlichten Januarzuschläge nicht. Die Februarzuschläge stehen noch aus.','Seouls Referenzkurs sinkt um 3,5 Won je Dollar','Februarkontrakte auf Brent steigen, WTI fällt','UKMTO korrigiert Meldung vor Shinas im Oman','Laut UKMTO bestätigte der Sicherheitsbeauftragte einen Treffer am verbundenen Schlepper. Geschätzte Passagen zeigen weder die Ölmenge noch die Sicherheit der Schiffe an.','Nahost insgesamt 183 Vorfälle und 30 Todesfälle unter Seeleuten']
};
var jet='CommodityScope · Singapore FOB 2026-12-23 · 120.59 (−1.0%) USD/bbl',
    fx='2026-12-24 15:30 KST · 1,335.4 KRW/USD (−3.5)',
    oil='2026-12-24 · Brent Feb27 90.80 (+0.15) / WTI Feb27 80.93 (−0.36) USD/bbl',
    sea='Windward 14 (7 / 7) · 2026-12-22 18Z → 12-23 18Z';
var defs=[
  ['jet','CommodityScope',[n.singaporeJetFobReferenceSourceUrl],n.singaporeJetAssessmentDate,null,n.singaporeJetSourceCheckedAt],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxDailyChangeSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt,n.fxSourceCheckedAt],
  ['oil','Infomax / Xinhua',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,n.crudeSourceTimestampAsDisplayed.publishedAt,n.crudeSourceCheckedAt],
  ['marine','UKMTO / IMO / Windward',[n.ukmto267SourceUrl,n.imoSourceUrl,n.windwardSourceUrl],n.ukmto267IncidentAt,null,n.lastUpdated]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261225-'+d[0],category:'market',priority:i+1,date:'2026-12-25',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:d[4]?d[4].slice(0,10):null,sourcePublishedAt:d[4],sourcePublicationPrecision:d[4]?'minute':'date_or_unknown',
    sourceUpdatedAt:i===2?n.crudeSourceTimestampAsDisplayed.updatedAt:null,eventDate:d[3],sourceVerifiedAt:d[5],sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='IMO · 2026-12-24 · '+a[6];
  var texts=[[a[0],jet,a[1]],[a[2],fx,rows[2][2]],[a[3],oil,rows[3][2]],[a[4],'UKMTO 267-26 · Update 001 · 2026-12-24 05:00 UTC',a[5]+' '+safety]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[1][1]=jet;rows[1][2]='IATA · 2026-12-18 · Global 124.24 (−5.1%) / Asia & Oceania 121.70 (−4.3%) USD/bbl · '+a[1];
  rows[2][1]=fx;rows[3][1]=oil;rows[4][1]=sea;rows[4][2]=safety+' · UKMTO 267-26 (12/24) · '+a[5];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','down','down','hold','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.keyVars=[p.status,jet,fx,oil,sea];
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
