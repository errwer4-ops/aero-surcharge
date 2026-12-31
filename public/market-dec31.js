/* December 31. Preserve earlier cards and their original observation dates. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261231;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "1월 1~31일 한국 출발 1인 편도 · 7개사 발권일 기준, 에어프레미아는 결제일 기준",
    "싱가포르 항공유 일별 평가액 0.2% 하락",
    "일별 평가와 주간 평균은 서로 다른 지표입니다. 2월 공식 산정평균은 아직 확인되지 않았습니다.",
    "미국 항공유 재고, 한 주간 47만 8천 배럴 증가",
    "미국 내 등유형 항공유의 기말 재고입니다. 싱가포르 항공유 가격과는 구분해 보세요.",
    "원·달러 환율 2.7원 상승",
    "서울 오후 3시 30분 기준입니다. 달러로 공시된 요율은 항공사 적용 환율에 따라 원화 결제액이 달라집니다.",
    "브렌트유·WTI 2월물 정산가 하락",
    "원유 선물 정산가만으로 2월 유류할증료를 계산할 수 없습니다.",
    "호르무즈 진입 중 유조선 피격 신고",
    "영국 해사무역기구는 미상 발사체에 유조선이 맞았고 선원은 안전하다는 신고를 받았습니다. 이 신고를 IMO 누계에 더하지 않았습니다.",
    "중동 해역 누계 사고 191건, 선원 사망 33명"
  ],
  "en": [
    "1–31 Jan · One way from Korea, per person · Ticket issue date for seven carriers, payment date for Air Premia",
    "Singapore jet fuel assessment down 0.2%",
    "The daily assessment and weekly averages cover different periods. The official average for February is unconfirmed.",
    "US jet fuel stocks rise by 478,000 barrels in a week",
    "US ending stocks of kerosene-type jet fuel measure inventory, separate from Singapore pricing.",
    "Dollar gains 2.7 won",
    "Seoul rate at 15:30. For USD charges, the airline’s exchange rate determines the amount in won.",
    "February Brent and WTI futures settle lower",
    "Crude settlements alone cannot determine the February surcharge.",
    "Tanker reportedly hit on inbound transit through Hormuz",
    "UKMTO received a report of an unidentified projectile striking a tanker. The crew were reported safe. We have kept this report separate from the IMO totals.",
    "Regional total of 191 incidents and 33 seafarer deaths"
  ],
  "ja": [
    "1月1～31日・韓国発1人片道・7社は発券日、エアプレミアは決済日が基準",
    "シンガポールの航空燃料の日次評価額が0.2％下落",
    "日次評価額と週平均は対象期間が異なります。2月分の公式算定平均は未確認です。",
    "米国の航空燃料在庫が前週比47万8千バレル増加",
    "米国のケロシン系航空燃料の週末在庫です。シンガポールの燃料価格とは別の指標です。",
    "ドルが2.7ウォン上昇",
    "ソウル市場の15時30分時点の値です。ドル建ての料金は航空会社の適用レートでウォン換算されます。",
    "ブレントとWTIの2月限の清算値が下落",
    "原油先物の清算値だけでは2月の燃油サーチャージは決まりません。",
    "ホルムズ海峡に入るタンカーに被弾の通報",
    "UKMTOによると、タンカーに正体不明の飛翔体が命中し、乗組員は無事との通報がありました。IMOの累計には加えていません。",
    "中東海域の累計事故191件、船員の死者33人"
  ],
  "zh": [
    "1月1日至31日，韩国出发每人单程。7家按出票日，Air Premia 按付款日",
    "新加坡航油日评估价下跌0.2%",
    "日评估价和周均价的统计周期不同。2月的官方计费均价尚未核实。",
    "美国航油库存一周增加47.8万桶",
    "这是美国煤油型航空燃料的期末库存，与新加坡航油价格是不同指标。",
    "美元兑韩元上涨2.7韩元",
    "首尔市场15时30分的汇率。以美元公布的附加费按航空公司适用的汇率折算成韩元。",
    "布伦特和WTI原油2月合约结算价下跌",
    "仅凭原油期货结算价无法确定2月的燃油附加费。",
    "据报一艘油轮驶入霍尔木兹海峡时遭击中",
    "英国海上贸易行动办公室收到报告称，一艘油轮被不明飞行物击中，船员安全。此报告未另行计入国际海事组织的累计数据。",
    "中东海域累计191起事件，33名船员死亡"
  ],
  "fr": [
    "Du 1er au 31 janvier · Aller simple par personne au départ de Corée · Date d’émission pour sept compagnies, date de paiement pour Air Premia",
    "Le prix quotidien estimé du kérosène à Singapour baisse de 0,2 %",
    "Les moyennes hebdomadaires couvrent une autre période. La moyenne officielle pour février reste à confirmer.",
    "Les stocks américains de kérosène augmentent de 478 000 barils en une semaine",
    "Le volume en stock aux États-Unis en fin de semaine et le prix du kérosène à Singapour sont deux indicateurs distincts.",
    "Le dollar gagne 2,7 wons",
    "Cours de Séoul à 15 h 30. La compagnie applique son propre taux pour convertir les suppléments en dollars.",
    "Les contrats de février sur le Brent et le WTI terminent en baisse",
    "Les cours de compensation du brut ne suffisent pas pour calculer le supplément de février.",
    "Pétrolier signalé touché à l’entrée du détroit d’Ormuz",
    "Selon un signalement reçu par l’UKMTO, un projectile non identifié a touché un pétrolier. L’équipage serait indemne. Ce signalement est présenté séparément du bilan de l’OMI.",
    "Bilan régional de 191 incidents et 33 marins décédés"
  ],
  "de": [
    "1.–31. Januar · Ab Korea pro Person und Strecke · Bei sieben Airlines zählt das Ausstellungsdatum, bei Air Premia der Zahlungstag",
    "Tagesbewertung für Kerosin in Singapur sinkt um 0,2 %",
    "Die Wochenmittel beziehen sich auf einen anderen Zeitraum. Der offizielle Durchschnitt für Februar ist noch unbestätigt.",
    "US-Kerosinbestände steigen in einer Woche um 478.000 Barrel",
    "Die US-Bestände zum Wochenende und der Kerosinpreis in Singapur sind unterschiedliche Kennzahlen.",
    "Dollar legt um 2,7 Won zu",
    "Kurs in Seoul um 15:30 Uhr. Bei Zuschlägen in US-Dollar bestimmt der Umrechnungskurs der Fluggesellschaft den Betrag in Won.",
    "Abrechnungspreise der Februarkontrakte für Brent und WTI gesunken",
    "Die Abrechnungspreise für Rohöl allein bestimmen den Februarzuschlag nicht.",
    "Treffer auf Tanker bei der Einfahrt in die Straße von Hormus gemeldet",
    "Laut einer Meldung an UKMTO traf ein unbekanntes Geschoss einen Tanker. Die Besatzung sei in Sicherheit. Die Meldung wird getrennt von der IMO-Statistik ausgewiesen.",
    "Regional insgesamt 191 Vorfälle und 33 tote Seeleute"
  ]
};
var jet='CommodityScope · Singapore FOB 2026-12-29 · 116.35 (−0.2%) USD/bbl';
var weekly='IATA · 2026-12-25 · Global 125.77 (+1.2%) / Asia & Oceania 122.23 (+0.4%) USD/bbl';
var inventory='EIA · 2026-12-25 · 44.943 → 45.421 (+0.478) million bbl';
var fx='2026-12-30 15:30 KST · 1,333.0 KRW/USD (+2.7)';
var oil='2026-12-30 · Brent Feb27 87.03 (−2.34) / WTI Feb27 76.36 (−2.57) USD/bbl';
var defs=[
  ['jet','CommodityScope / IATA',[n.singaporeJetFobReferenceSourceUrl,n.iataJetFuelTableSourceUrl],n.singaporeJetFobReferenceDate,null,n.singaporeJetSourceCheckedAt],
  ['inventory','EIA',[n.eiaJetInventorySourceUrl,n.eiaJetInventoryPreviousSourceUrl],n.eiaJetInventoryWeekEnded,n.eiaJetInventoryReportDate,n.eiaJetInventorySourceCheckedAt],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxPreviousDaySourceUrl],n.fxObservationAt,n.fxSourcePublishedAt,n.fxSourceCheckedAt],
  ['oil','Xinhua / Reuters',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,n.crudeSourceTimestampAsDisplayed.publishedAt,n.crudeSourceCheckedAt],
  ['marine','UKMTO / IMO',[n.ukmto279SourceUrl,n.imoSourceUrl],n.ukmto279IncidentAt,null,n.ukmto279CheckedAt]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261231-'+d[0],category:'market',priority:i+1,date:'2026-12-31',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:d[4]?d[4].slice(0,10):null,sourcePublishedAt:d[4],sourcePublicationPrecision:!d[4]?'unknown':d[4].length===10?'date':'second',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:d[5],sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='UKMTO 279-26 · 2026-12-29 20:30 UTC · '+a[9];
  var texts=[[a[1],jet,a[2]],[a[3],inventory,a[4]],[a[5],fx,a[6]],[a[7],oil,a[8]],[a[9],safety,a[10]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[0][2]=p.intro=p.verdict1=a[0]+' · '+p.surface['keJan.detail'];
  rows[1][1]=jet;rows[1][2]=weekly+' · '+a[2]+' '+inventory;
  rows[2][1]=fx;rows[2][2]=a[6];rows[3][1]=oil;rows[3][2]=a[8];
  rows[4][2]=safety+' · IMO 2026-12-29 · '+a[11];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','down','up','down','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.keyVars=[p.status,jet,fx,oil,rows[4][1]];
  p.summary=[p.status,p.intro,p.verdictLong,p.note];
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,basis:p.intro,modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'keJan.title':a[0],'fore.intro':p.intro,'fore.verdict.line1':p.intro,
    'news.forecastCta.desc':p.intro,'news.decisionLine1':p.intro,'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
