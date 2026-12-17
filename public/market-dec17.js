/* 17 December 2026. Preserve the existing Korean Air notice and dated articles. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261217;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "대한항공 1월 할증료가 내립니다. 기다릴 수 있다면 기본 운임과 변경 수수료까지 비교하세요.",
    "1월 산정 기간의 항공유 평균",
    "보도에 따르면 11월 16일~12월 15일 싱가포르 항공유 평균은 배럴당 133.61달러로, 적용 단계는 25에서 17로 내려갔습니다.",
    "보도 인용입니다. 발권 금액은 대한항공 공시에서 확인하세요.",
    "서울 주간 환율 5.6원 상승",
    "항공사가 적용한 기간 평균환율과 다릅니다.",
    "브렌트유와 WTI 선물 정산가 상승",
    "1월 산정기간이 끝난 뒤의 원유 가격입니다.",
    "호르무즈 통항 14건 추정",
    "입항 7건, 출항 7건입니다. 통항 건수만으로 원유 수송량이나 선박 안전을 판단할 수 없습니다.",
    "미국 항공유 재고 증가",
    "미국 주간 재고로, 싱가포르 항공유 가격과 구분합니다.",
    "아시아나 예약은 어디에서 확인하나요?",
    "12월 17일 출발편부터 대한항공 편명으로 전환됩니다. 변경된 편명과 발권일을 확인하세요. 아시아나의 12월 공시는 16일 발권분까지만 적용됩니다."
  ],
  "en": [
    "Korean Air’s January surcharge falls. If you can wait, compare the base fare and change fees too.",
    "Jet fuel average for January tickets",
    "Reports put Singapore jet fuel at USD 133.61 per barrel for Nov 16–Dec 15, with the tier falling from 25 to 17.",
    "These are press figures. Use the Korean Air notice for ticket amounts.",
    "Seoul daytime rate up KRW 5.6",
    "The airline uses a period average.",
    "Brent and WTI futures settle higher",
    "Crude prices after the January reference period.",
    "14 estimated Hormuz crossings",
    "Seven inbound and seven outbound. Counts alone cannot establish oil flows or safe passage.",
    "US jet fuel stocks rise",
    "Weekly US stocks are separate from Singapore prices.",
    "What about an Asiana booking?",
    "Flights departing from Dec 17 use Korean Air numbers. Check the new flight number and issue date. The Asiana notice covers tickets issued through Dec 16."
  ],
  "ja": [
    "大韓航空の1月分は下がります。待てる場合は基本運賃と変更手数料も比較しましょう。",
    "1月発券分の航空燃料平均",
    "報道によると11月16日〜12月15日の平均は1バレル133.61米ドルで、段階は25から17に下がりました。",
    "報道値です。適用額は大韓航空の公式案内をご確認ください。",
    "ソウルの日中終値が5.6ウォン上昇",
    "航空会社が使う期間平均とは異なります。",
    "ブレント・WTI先物の清算値が上昇",
    "1月の算定期間終了後の原油価格です。",
    "ホルムズ海峡の推定通航は14件",
    "入域7件、出域7件。原油輸送量や航行の安全性は判断できません。",
    "米国の航空燃料在庫が増加",
    "米国の週間在庫とシンガポールの価格は別の指標です。",
    "アシアナの予約はどうなりますか？",
    "12月17日出発分から大韓航空の便名になります。便名と発券日をご確認ください。アシアナの公示は12月16日発券分までです。"
  ],
  "zh": [
    "大韩航空1月附加费下调。若时间允许，也请比较基础票价和改签费。",
    "1月出票采用的航油均价",
    "据报道，11月16日至12月15日新加坡航油均价为每桶133.61美元，档位从25降至17。",
    "以上为媒体报道，出票金额请查大韩航空公告。",
    "首尔日间收盘汇率上涨5.6韩元",
    "航空公司采用期间平均汇率。",
    "布伦特与WTI期货结算价上涨",
    "这是1月计价期结束后的原油价格。",
    "霍尔木兹海峡估计通行14次",
    "进出各7次。次数无法说明石油运输量或航行安全。",
    "美国航油库存增加",
    "美国周度库存与新加坡价格是不同指标。",
    "韩亚航空的预订怎么办？",
    "12月17日起出发的航班改用大韩航空航班号。请核对航班号和出票日。韩亚公告仅适用于12月16日及以前出票的12月机票。"
  ],
  "fr": [
    "La surcharge de Korean Air baisse en janvier. Si vous pouvez attendre, comparez aussi le tarif de base et les frais de modification.",
    "Kérosène de référence pour janvier",
    "Selon la presse, la moyenne du 16 novembre au 15 décembre atteint 133,61 USD par baril à Singapour. Le palier passe de 25 à 17.",
    "Pour le montant applicable, consultez l’avis de Korean Air.",
    "Le dollar gagne 5,6 wons à Séoul",
    "La compagnie utilise une moyenne sur la période.",
    "Hausse des cours de règlement du Brent et du WTI",
    "Cours du brut après la période de référence de janvier.",
    "14 passages estimés à Ormuz",
    "Sept entrées et sept sorties. Leur nombre ne mesure ni le flux pétrolier ni la sécurité maritime.",
    "Hausse des stocks américains de kérosène",
    "Ces stocks hebdomadaires sont distincts des prix à Singapour.",
    "Et ma réservation Asiana ?",
    "Dès les départs du 17 décembre, vérifiez le nouveau numéro Korean Air et la date d’émission. L’avis Asiana couvre les émissions jusqu’au 16 décembre."
  ],
  "de": [
    "Bei Korean Air sinkt der Zuschlag im Januar. Wenn Sie warten können, vergleichen Sie auch Grundpreis und Umbuchungsgebühren.",
    "Kerosinmittel für Januar",
    "Laut Medien lag der Durchschnitt in Singapur vom 16. November bis 15. Dezember bei 133,61 USD je Barrel. Die Stufe sank von 25 auf 17.",
    "Die gültigen Beträge stehen in der Mitteilung von Korean Air.",
    "Tageskurs in Seoul steigt um 5,6 Won",
    "Die Airline verwendet einen Zeitraumdurchschnitt.",
    "Höhere Abrechnungspreise für Brent und WTI",
    "Rohölpreise nach dem Bemessungszeitraum für Januar.",
    "Geschätzt 14 Durchfahrten durch Hormus",
    "Sieben einwärts und sieben auswärts. Daraus lassen sich weder Ölmenge noch Sicherheit ableiten.",
    "US-Kerosinbestände steigen",
    "US-Wochenbestände und Preise in Singapur sind getrennte Kennzahlen.",
    "Was gilt für Asiana-Buchungen?",
    "Ab Abflug am 17. Dezember gelten Flugnummern von Korean Air. Prüfen Sie Flugnummer und Ausstellungsdatum. Die Asiana-Mitteilung gilt bis zur Ausstellung am 16. Dezember."
  ]
};
var fx='2026-12-16 15:30 KST · 1,350.0 KRW/USD (+5.6)';
var oil='2026-12-16 · Brent Feb27 86.18 (+3.01) / WTI Jan27 78.34 (+2.26) USD/bbl';
var sea='Windward 14 (7 / 7) · 2026-12-15 18Z → 12-16 18Z';
var eia='2026-12-11 · 44,258 (+638) × 1,000 bbl';
var jet='IATA 2026-12-11 · 130.86 / Asia & Oceania 127.14 USD/bbl';
var defs=[
  ['mops','Newsis / Yonhap',n.januaryReportedSourceUrls,n.januaryCalculationPeriod,n.januaryReportedAt],
  ['fx','ChosunBiz',[n.fxReferenceSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt],
  ['oil','PFL / Schneider',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate],
  ['marine','Windward',[n.windwardSourceUrl],n.windwardObservationWindowStart+'/'+n.windwardObservationWindowEnd],
  ['eia','EIA',[n.eiaJetInventorySourceUrl],n.eiaJetInventoryWeekEnded]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261217-'+d[0],category:i>=3?'institution':'market',priority:i+2,date:'2026-12-17',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:'2026-12-16',sourcePublishedAt:d[4]||null,sourcePublicationPrecision:d[4]?'minute':'date_or_unknown',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:i===0?'press_attribution':'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:0.99-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var texts=[[a[1],a[2],a[3]],[a[4],fx,a[5]],[a[6],oil,a[7]],[a[8],sea,a[9]],[a[10],eia,a[11]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[1][1]=jet;rows[1][2]=a[2]+' '+a[3];
  rows[2][1]=fx;rows[2][2]=a[5];rows[3][1]=oil;rows[3][2]=a[7];
  rows[4][1]=sea+' | IMO 163 / 27 · 2026-12-15';rows[4][2]=a[9];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','hold','up','up','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[0];p.summary=[p.status,p.intro,a[0],p.note];
  p.keyVars=[p.status,jet,fx,oil,rows[4][1]];
  p.faq=[p.faq[0],Object.assign({},p.faq[1],{a:p.intro+' '+a[0]}),p.faq[2],{q:a[12],a:a[13]},{q:a[1]+'?',a:a[2]+' '+a[3]}];
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[0],flexibleBody:p.intro});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:a[0],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[0],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[0]});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=r.newsCards.slice(0,1).concat(cards,r.newsCards.slice(1));
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat([['Korean Air','https://www.koreanair.com/contents/footer/customer-support/notice/2026/2609-rservation-information']],r.sources);
})();
