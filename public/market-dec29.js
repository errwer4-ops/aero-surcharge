/* December 29. Preserve earlier cards and their original observation dates. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261229;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  ko:['원·달러 환율, 1.7원 오른 1,335.8원','서울 외환시장 오후 3시 30분 기준입니다. 달러로 공시된 할증료는 항공사 적용 환율에 따라 원화 결제액이 달라집니다.','브렌트유와 WTI 2월물 정산가 하락','원유 선물 가격입니다. 1월 공시액은 그대로이고 2월 유류할증료는 아직 정해지지 않았습니다.','호르무즈 해협에서 오션 프리덤호 손상, 선원 1명 부상','중동 해역 누적 사고 187건, 선원 사망 32명','통항 건수만으로 수송량이나 항해 안전을 판단할 수 없습니다.'],
  en:['Dollar rises 1.7 won to KRW 1,335.8','This is the 15:30 Seoul rate. For surcharges quoted in dollars, the airline’s exchange rate determines the amount paid in won.','February Brent and WTI futures settle lower','These are crude futures prices. January surcharges stand and February surcharges are still pending.','Ocean Freedom damaged in Hormuz, one crew member injured','Middle East waters to date: 187 incidents, 32 seafarer deaths','Transit counts alone cannot establish oil volumes or safe passage.'],
  ja:['ドルは1.7ウォン高の1,335.8ウォン','ソウル市場の15時30分の値です。ドル建ての燃油サーチャージは、航空会社の適用レートでウォンの支払額が変わります。','ブレントとWTIの2月限はともに下落','原油先物の清算値です。1月の公示額は変わらず、2月の燃油サーチャージは未定です。','ホルムズ海峡でオーシャン・フリーダム号が損傷、船員1人負傷','中東海域の累計事故187件、船員の死者32人','通航数だけでは輸送量や安全性は判断できません。'],
  zh:['美元兑韩元上涨1.7韩元，报1,335.8韩元','这是首尔市场15时30分的汇率。以美元公布的燃油附加费按航空公司适用的汇率折算成韩元。','布伦特和WTI原油2月合约结算价均下跌','这是原油期货价格。1月已公布的燃油附加费不变，2月金额尚未确定。','Ocean Freedom 号在霍尔木兹海峡受损，一名船员受伤','中东海域累计发生187起事故，32名船员死亡','仅凭通航次数无法判断运输量或航行安全。'],
  fr:['Le dollar gagne 1,7 won et atteint 1 335,8 wons','Cours de Séoul à 15 h 30. Pour une surcharge en dollars, le taux de la compagnie détermine le montant en wons.','Les contrats de février sur le Brent et le WTI reculent','Ces cours concernent le pétrole brut. Les surcharges de janvier restent inchangées. Celles de février restent à déterminer.','Ocean Freedom endommagé dans le détroit d’Ormuz, un marin blessé','Cumul au Moyen-Orient en mer : 187 incidents, 32 marins décédés','Le nombre de passages ne suffit pas à établir les volumes ni la sécurité de la navigation.'],
  de:['Dollar steigt um 1,7 Won auf 1.335,8 Won','Kurs in Seoul um 15:30 Uhr. Bei Zuschlägen in US-Dollar bestimmt der Wechselkurs der Fluggesellschaft den Betrag in Won.','Februar-Kontrakte für Brent und WTI schließen niedriger','Die Preise gelten für Rohöl. Die Januarzuschläge bleiben unverändert. Die Zuschläge für Februar stehen noch aus.','Ocean Freedom in der Straße von Hormus beschädigt, ein Besatzungsmitglied verletzt','Gewässer im Nahen Osten insgesamt: 187 Vorfälle, 32 tote Seeleute','Die Zahl der Durchfahrten allein zeigt weder die Transportmenge noch die Sicherheit der Schifffahrt.']
};
var fx='2026-12-28 15:30 KST · 1,335.8 KRW/USD (+1.7)',
    oil='2026-12-28 · Brent Feb27 90.15 (−0.65) / WTI Feb27 79.89 (−1.04) USD/bbl';
var defs=[
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxPreviousDaySourceUrl],n.fxObservationAt,n.fxSourcePublishedAt,n.fxSourceCheckedAt],
  ['oil','Xinhua / Bloomberg',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,n.crudeSourceTimestampAsDisplayed.publishedAt,n.crudeSourceCheckedAt],
  ['marine','IMO',[n.imoSourceUrl,n.imoOceanFreedomReportUrl],n.imoListEventDate,null,n.imoSourceCheckedAt]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261229-'+d[0],category:'market',priority:i+1,date:'2026-12-29',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:d[4]?d[4].slice(0,10):n.imoListDate,sourcePublishedAt:d[4],sourcePublicationPrecision:d[4]?'second':'date_or_unknown',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:d[5],sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='IMO · 2026-12-28 · '+a[5];
  var texts=[[a[0],fx,a[1]],[a[2],oil,a[3]],[a[4],safety,a[6]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[2][1]=fx;rows[2][2]=a[1];rows[3][1]=oil;rows[3][2]=a[3];rows[4][2]=safety+' · '+a[4]+'. '+a[6];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','hold','up','down','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.keyVars=[p.status,rows[1][1],fx,oil,rows[4][1]];
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
