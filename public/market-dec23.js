/* 23 December 2026. Keep six filed airfares separate from weekly market indicators. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261223;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "인천→나리타는 1월에 발권하면 확인된 6개사 모두 편도 할증료가 낮아집니다. 기다릴 여유가 있다면 항공사별 차액부터 확인하세요.",
    "인천 → 나리타 12월·1월 비교",
    "인천에서 나리타까지 1월에 발권하면 얼마나 줄어드나요?",
    "편도 1인당 대한항공은 22,900원, 트리니티항공은 23,000원, 에어서울은 24,300원 내립니다. 진에어·제주항공·이스타항공은 각각 17달러 내립니다.",
    "세계 항공유 주간 평균 5.1% 하락",
    "아시아·오세아니아는 4.3% 내렸습니다. 싱가포르 항공유 공식 산정평균과 2월 단계는 미확인입니다.",
    "서울 15시 30분 원·달러 기준가 6.9원 상승",
    "브렌트유와 WTI 2월물 정산가 3%대 상승",
    "호르무즈 해협 통항 9건 추정",
    "입항 4건, 출항 5건 중 6건은 AIS 신호가 없었습니다. 통항 횟수로 원유 수송량이나 선박 안전을 판단할 수 없습니다.",
    "중동 해역 누계 사고 175건, 선원 사망 30명"
  ],
  "en": [
    "All six verified airlines charge less for a one-way Incheon–Narita ticket issued in January. If you can wait, check the difference for your airline.",
    "Incheon → Narita · Compare Dec and Jan",
    "How much lower is the January surcharge from Incheon to Narita?",
    "Per person one way, the drop is KRW 22,900 on KE, KRW 23,000 on TW and KRW 24,300 on RS. LJ, 7C and ZE each drop USD 17.",
    "Weekly global jet fuel average falls 5.1%",
    "Asia and Oceania fell 4.3%. The official Singapore MOPS average and February tier remain unverified.",
    "Seoul’s 15:30 reference rate rises by KRW 6.9",
    "February Brent and WTI settle over 3% higher",
    "Nine estimated transits through Hormuz",
    "Four inbound and five outbound, including six without AIS. Counts do not establish oil volumes or vessel safety.",
    "Middle East cumulative totals of 175 incidents and 30 seafarer deaths"
  ],
  "ja": [
    "仁川発成田行きは、確認済みの6社すべてで1月発券の片道燃油加算額が下がります。待てる場合は航空会社ごとの差額をご確認ください。",
    "仁川 → 成田の12月と1月を比較",
    "仁川発成田行きは1月発券でいくら下がりますか？",
    "1名片道でKEは22,900ウォン、TWは23,000ウォン、RSは24,300ウォン下がります。LJ・7C・ZEは各17米ドル下がります。",
    "世界の航空燃料の週間平均が5.1%下落",
    "アジア・オセアニアは4.3%下落しました。公式のMOPS算定平均と2月の段階は未確認です。",
    "ソウル15時30分の基準値は6.9ウォン上昇",
    "ブレントとWTIの2月限清算値が3%超上昇",
    "ホルムズ海峡の通航は推定9件",
    "入域4件、出域5件のうち6件はAIS信号なし。通航件数だけでは原油輸送量や船舶の安全は判断できません。",
    "中東海域の累計事故175件、船員の死者30人"
  ],
  "zh": [
    "仁川飞成田，已核实的6家航司在1月出票时单程附加费均会降低。如果时间允许，先比较各航司的差额。",
    "仁川 → 成田 · 对比12月和1月",
    "仁川飞成田，1月出票能少付多少燃油附加费？",
    "每人单程KE降低22,900韩元，TW降低23,000韩元，RS降低24,300韩元。LJ、7C和ZE各降低17美元。",
    "全球航空燃油周均价下跌5.1%",
    "亚洲和大洋洲下跌4.3%。官方MOPS计价均值和2月等级尚未核实。",
    "首尔15时30分参考汇率上涨6.9韩元",
    "布伦特与WTI的2月期货结算价涨幅均超过3%",
    "霍尔木兹海峡估计通行9次",
    "驶入4次、驶出5次，其中6次无AIS信号。通行次数无法说明原油运输量或船舶安全状况。",
    "中东海域累计175起事故，30名海员死亡"
  ],
  "fr": [
    "D’Incheon à Narita, les six compagnies vérifiées réduisent la surtaxe aller simple en janvier. Si vous pouvez attendre, vérifiez la baisse pour votre compagnie.",
    "Incheon → Narita · Décembre et janvier",
    "De combien la surtaxe baisse-t-elle en janvier entre Incheon et Narita ?",
    "Par personne et par trajet, la baisse est de 22 900 KRW chez KE, 23 000 KRW chez TW et 24 300 KRW chez RS. Elle atteint 17 USD chez LJ, 7C et ZE.",
    "La moyenne mondiale du kérosène baisse de 5,1 % sur la semaine",
    "Recul de 4,3 % en Asie et en Océanie. La moyenne officielle MOPS et le niveau de février restent à vérifier.",
    "Le cours de référence de 15 h 30 à Séoul monte de 6,9 KRW",
    "Les contrats de février sur le Brent et le WTI gagnent plus de 3 %",
    "Neuf passages estimés dans le détroit d’Ormuz",
    "Quatre entrées et cinq sorties, dont six sans signal AIS. Ces chiffres ne renseignent ni sur les volumes de brut ni sur la sécurité des navires.",
    "Cumul au Moyen-Orient de 175 incidents et 30 décès de marins"
  ],
  "de": [
    "Von Incheon nach Narita sinkt bei allen sechs geprüften Airlines der Zuschlag pro Strecke bei Ticketausstellung im Januar. Wenn Sie warten können, prüfen Sie den Unterschied.",
    "Incheon → Narita · Dezember und Januar",
    "Wie stark sinkt der Zuschlag im Januar von Incheon nach Narita?",
    "Pro Person und Strecke sinkt er bei KE um 22.900 KRW, bei TW um 23.000 KRW und bei RS um 24.300 KRW. Bei LJ, 7C und ZE sind es je 17 USD.",
    "Weltweiter Kerosinpreis im Wochenmittel um 5,1 % gesunken",
    "In Asien und Ozeanien sank der Preis um 4,3 %. Der offizielle MOPS-Durchschnitt und die Stufe für Februar sind unbestätigt.",
    "Referenzkurs in Seoul um 15.30 Uhr steigt um 6,9 KRW",
    "Abrechnungspreise für Brent und WTI im Februar-Kontrakt steigen um über 3 %",
    "Geschätzt neun Durchfahrten durch die Straße von Hormus",
    "Vier Einfahrten und fünf Ausfahrten, davon sechs ohne AIS-Signal. Die Zahlen belegen weder Rohölmengen noch die Sicherheit der Schiffe.",
    "Naher Osten insgesamt 175 Vorfälle und 30 Todesfälle unter Seeleuten"
  ]
};
var fx='2026-12-22 15:30 KST · 1,339.3 KRW/USD (+6.9)';
var oil='2026-12-22 · Brent Feb27 93.90 (+3.29) / WTI Feb27 84.34 (+2.67) USD/bbl';
var sea='Windward 9 (4 / 5) · 2026-12-21 18Z → 12-22 18Z';
var jet='IATA · 2026-12-18 · Global 124.24 (−5.1%) / Asia & Oceania 121.70 (−4.3%) USD/bbl';
var defs=[
  ['jet','IATA',[n.iataJetFuelSourceUrl,n.iataJetFuelTableSourceUrl],n.iataJetFuelWeekEnding,null,'2026-12-22T10:18:09Z'],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxDailyChangeSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt],
  ['oil','PFL / Xinhua',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,'2026-12-22T21:02:10Z'],
  ['marine','Windward / IMO',[n.windwardSourceUrl,n.imoSourceUrl],n.windwardObservationWindowStart+'/'+n.windwardObservationWindowEnd,null,'2026-12-22T21:41:13Z']
];
var cards=defs.map(function(d,i){
  return {id:'market-20261223-'+d[0],category:i===0?'institution':'market',priority:i+1,date:'2026-12-23',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:'2026-12-22',sourcePublishedAt:d[4]||null,sourcePublicationPrecision:i===2?'second':d[4]?'minute':'date_or_unknown',
    sourceUpdatedAt:d[5]||null,eventDate:d[3],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='IMO · 2026-12-21 · '+a[10];
  var texts=[[a[4],jet,a[5]],[a[6],fx,rows[2][2]],[a[7],oil,rows[3][2]],[a[8],sea,a[9]+' '+safety]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url,j){return {name:i===0?(j?'IATA · USD/bbl':'IATA'):new URL(url).hostname,url:url};}),
      tags:[d[1]],links:[],faq:[]};
  });
  rows[1][1]=jet;rows[1][2]=a[5];rows[2][1]=fx;rows[3][1]=oil;
  rows[4][1]=sea;rows[4][2]=a[9]+' '+safety;
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','down','up','up','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[0];p.summary=[p.status,p.intro,a[0],p.note];
  p.keyVars=[p.status,jet,fx,oil,sea];p.desc=a[0]+' '+p.note;
  p.faq=[Object.assign({},p.faq[0],{a:a[0]+' '+p.note}),{q:a[2],a:a[3]}].concat(p.faq.slice(2));
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[0],flexibleBody:a[3]+' '+p.note});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:a[0],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[0],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[0],
    'fore.compareNarita':a[1]});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
