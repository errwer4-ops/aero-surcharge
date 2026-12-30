/* Separate YP payment dates from exchange rates on issue. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261230;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "인천→나리타는 8개사 모두 1월 할증료가 낮습니다. 에어프레미아는 1월에 결제하면 편도 15달러 줄어듭니다. 기다리기 전에 항공권 총액도 비교하세요.",
    "인천 → 나리타 12월·1월 비교",
    "인천에서 나리타까지 1월 할증료는 얼마나 줄어드나요?",
    "편도 1인당 대한항공은 22,900원, 트리니티항공은 23,000원, 에어서울은 24,300원 내립니다. 진에어·제주항공·이스타항공은 각각 17달러 내립니다. 에어부산은 23달러 내립니다. 에어프레미아는 1월 결제 시 15달러 내립니다.",
    "1월 공시 확인 · 대한항공, 진에어, 이스타항공, 에어서울, 트리니티항공, 제주항공, 에어부산, 에어프레미아",
    "에어프레미아(YP)는 결제일로 요율을 정하고 발권일 환율로 원화로 환산합니다.",
    "에어프레미아 1월 결제분, 인천→나리타 편도 30달러",
    "에어프레미아(YP)는 결제일로 요율을 정하고 발권일 환율로 원화로 환산합니다.",
    "싱가포르 항공유 민간 평가액 1.1% 하락",
    "일별 평가와 주간 평균은 산정 기간이 다릅니다. 2월 유류할증료는 미확정입니다.",
    "서울 오후 3시 30분 원·달러 환율 5.5원 하락",
    "브렌트유·WTI 2월물 정산가 하락",
    "IMO, 오션 프리덤호 선원 1명 사망으로 갱신",
    "12월 28일 호르무즈에서 두 선박이 손상됐습니다. IMO는 오션 프리덤호 인명 피해를 부상에서 사망으로 갱신했습니다. 통항 추적 건수로 수송량이나 안전을 판단할 수 없습니다.",
    "중동 해역 누계 사고 191건, 선원 사망 33명"
  ],
  "en": [
    "January surcharges are lower on all eight carriers from Incheon to Narita. Paying Air Premia in January cuts the one-way surcharge by USD 15. Check the full fare before waiting.",
    "Incheon → Narita · Compare Dec and Jan",
    "How much lower is the January surcharge from Incheon to Narita?",
    "Per person one way, the drop is KRW 22,900 on KE, KRW 23,000 on TW and KRW 24,300 on RS. LJ, 7C and ZE each drop USD 17. The drop on BX is USD 23. Air Premia drops USD 15 for January payments.",
    "January notices · KE, LJ, ZE, RS, TW, 7C, BX and YP",
    "Air Premia (YP) uses the payment date for the rate and the ticket issue date for conversion to KRW.",
    "Air Premia charges USD 30 one way to Narita from Incheon for January payments",
    "Air Premia (YP) uses the payment date for the rate and the ticket issue date for conversion to KRW.",
    "Private Singapore jet assessment falls 1.1%",
    "Daily assessments and weekly averages cover different periods. February surcharges are unconfirmed.",
    "Dollar down 5.5 won at 15:30 in Seoul",
    "February Brent and WTI settle lower",
    "IMO now lists one death on Ocean Freedom",
    "Two ships were damaged in Hormuz on Dec 28. The IMO entry for Ocean Freedom changed from an injury to a fatality. Transit counts alone cannot establish oil volumes or safety.",
    "191 regional incidents, 33 seafarer deaths"
  ],
  "ja": [
    "仁川発成田行きは8社とも1月の加算額が下がります。エアプレミアは1月決済で片道15米ドル減。待つ前に航空券の総額も比べましょう。",
    "仁川 → 成田の12月と1月を比較",
    "仁川発成田行きは1月にいくら下がりますか？",
    "1名片道でKEは22,900ウォン、TWは23,000ウォン、RSは24,300ウォン下がります。LJ・7C・ZEは各17米ドル下がります。 BXは23米ドル下がります。 エアプレミアは1月決済で15米ドル下がります。",
    "1月の公示を確認 · KE・LJ・ZE・RS・TW・7C・BX・YP",
    "エアプレミア（YP）は決済日で金額が決まり、発券日の為替レートでウォンに換算します。",
    "エアプレミア、1月決済の仁川発成田行きは片道30米ドル",
    "エアプレミア（YP）は決済日で金額が決まり、発券日の為替レートでウォンに換算します。",
    "シンガポール航空燃料の民間評価額が1.1%下落",
    "日次評価と週平均では対象期間が異なります。2月分は未確定です。",
    "ソウル15時30分、ドルは5.5ウォン安",
    "ブレント・WTIの2月限清算値は下落",
    "IMO、オーシャン・フリーダム号の船員1人死亡と更新",
    "12月28日にホルムズ海峡で2隻が損傷。IMOは同船の記載を負傷から死亡に更新しました。通航数だけでは輸送量や安全性は判断できません。",
    "中東海域で累計191件、船員33人死亡"
  ],
  "zh": [
    "仁川飞成田的8家航空公司1月附加费均下调。Air Premia 1月付款单程少15美元。等到下月前，请先比较机票总价。",
    "仁川 → 成田 · 对比12月和1月",
    "仁川飞成田，1月燃油附加费降多少？",
    "每人单程KE降低22,900韩元，TW降低23,000韩元，RS降低24,300韩元。LJ、7C和ZE各降低17美元。 BX降低23美元。 Air Premia 1月付款少15美元。",
    "1月已核实公告 · KE、LJ、ZE、RS、TW、7C、BX、YP",
    "普莱米娅航空（YP）按付款日确定费率，按出票日汇率折算韩元。",
    "Air Premia 仁川飞成田，1月付款单程30美元",
    "普莱米娅航空（YP）按付款日确定费率，按出票日汇率折算韩元。",
    "新加坡航油民间估价下跌1.1%",
    "日估价与周均价的统计期不同。2月附加费尚未确定。",
    "首尔15时30分，美元下跌5.5韩元",
    "布伦特和WTI二月合约结算价下跌",
    "IMO更新记录，Ocean Freedom号一名船员死亡",
    "12月28日两艘船在霍尔木兹海峡受损。IMO将该船伤亡记录从一人受伤更新为一人死亡。通行次数无法说明运油量或安全程度。",
    "中东海域累计191起事件，33名船员死亡"
  ],
  "fr": [
    "Les huit compagnies baissent leur surcharge en janvier entre Incheon et Narita. Chez Air Premia, payer en janvier réduit la surcharge de 15 USD par trajet. Comparez le prix total avant d’attendre.",
    "Incheon → Narita · Décembre et janvier",
    "De combien la surtaxe baisse-t-elle en janvier entre Incheon et Narita ?",
    "Par personne et par trajet, la baisse est de 22 900 KRW chez KE, 23 000 KRW chez TW et 24 300 KRW chez RS. Elle atteint 17 USD chez LJ, 7C et ZE. Chez BX, la baisse est de 23 USD. Chez Air Premia, elle baisse de 15 USD pour un paiement en janvier.",
    "Avis de janvier vérifiés · KE, LJ, ZE, RS, TW, 7C, BX et YP",
    "Chez Air Premia (YP), la date de paiement fixe le montant et le taux du jour d’émission sert à la conversion en KRW.",
    "Air Premia, Incheon–Narita à 30 USD de surcharge par trajet pour un paiement en janvier",
    "Chez Air Premia (YP), la date de paiement fixe le montant et le taux du jour d’émission sert à la conversion en KRW.",
    "Le kérosène à Singapour recule de 1,1 % selon une estimation privée",
    "Les périodes des relevés quotidiens et hebdomadaires diffèrent. La surcharge de février reste inconnue.",
    "Le dollar cède 5,5 wons à Séoul à 15 h 30",
    "Le Brent et le WTI de février reculent au règlement",
    "L’OMI signale un décès à bord de l’Ocean Freedom",
    "Deux navires ont été endommagés à Ormuz le 28 décembre. Pour l’Ocean Freedom, l’OMI indique désormais un décès après avoir signalé un blessé. Les passages ne mesurent ni les volumes ni la sécurité.",
    "191 incidents dans la région, 33 marins décédés"
  ],
  "de": [
    "Im Januar sinkt der Zuschlag von Incheon nach Narita bei allen acht Airlines. Wer bei Air Premia im Januar bezahlt, zahlt pro Strecke 15 USD weniger Zuschlag. Prüfen Sie vor dem Warten den Gesamtpreis.",
    "Incheon → Narita · Dezember und Januar",
    "Wie stark sinkt der Zuschlag im Januar von Incheon nach Narita?",
    "Pro Person und Strecke sinkt er bei KE um 22.900 KRW, bei TW um 23.000 KRW und bei RS um 24.300 KRW. Bei LJ, 7C und ZE sind es je 17 USD. Bei BX sind es 23 USD. Bei Air Premia sinkt er bei Zahlung im Januar um 15 USD.",
    "Bestätigte Januar-Mitteilungen · KE, LJ, ZE, RS, TW, 7C, BX und YP",
    "Bei Air Premia (YP) zählt der Zahlungstag für den Zuschlag und der Ausstellungstag für den Wechselkurs in KRW.",
    "Air Premia erhebt bei Zahlung im Januar 30 USD Zuschlag von Incheon nach Narita",
    "Bei Air Premia (YP) zählt der Zahlungstag für den Zuschlag und der Ausstellungstag für den Wechselkurs in KRW.",
    "Private Kerosinbewertung in Singapur sinkt um 1,1 %",
    "Tageswerte und Wochenmittel haben unterschiedliche Bezugszeiträume. Der Februarzuschlag ist noch offen.",
    "Dollar um 15:30 Uhr in Seoul 5,5 Won niedriger",
    "Abrechnungspreise für Brent und WTI im Februar fallen",
    "IMO meldet einen Todesfall auf der Ocean Freedom",
    "Am 28. Dezember wurden in der Straße von Hormus zwei Schiffe beschädigt. Bei der Ocean Freedom verzeichnet die IMO nun einen Todesfall nach einer Verletztenmeldung. Durchfahrten belegen weder Transportvolumen noch Sicherheit.",
    "191 Vorfälle in der Region, 33 verstorbene Seeleute"
  ]
};
var fx='2026-12-29 15:30 KST · 1,330.3 KRW/USD (−5.5)';
var oil='2026-12-29 · Brent Feb27 89.37 (−0.78) / WTI Feb27 78.93 (−0.96) USD/bbl';
var sea='Windward 14 (7 / 7) · 2026-12-22 18Z → 12-23 18Z';
var jet='CommodityScope · Singapore FOB 2026-12-28 · 116.63 (−1.1%) USD/bbl';
var weekly='IATA · 2026-12-25 · Global 125.77 (+1.2%) / Asia & Oceania 122.23 (+0.4%) USD/bbl';
var yp=n.januaryNotices.find(function(item){return item.airline==='YP';});
var defs=[
  ['yp','Air Premia',[yp.sourceUrl,'https://www.airpremia.com/a/ko/customer/notice/821'],'2027-01-01/2027-01-31',yp.publishedAt,yp.sourceVerifiedAt],
  ['jet','CommodityScope / IATA',[n.singaporeJetFobReferenceSourceUrl,n.iataJetFuelTableSourceUrl],n.singaporeJetFobReferenceDate,null,n.singaporeJetSourceCheckedAt],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxPreviousDaySourceUrl],n.fxObservationAt,n.fxSourcePublishedAt,n.fxSourceCheckedAt],
  ['oil','Xinhua / Bloomberg',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,n.crudeSourceTimestampAsDisplayed.publishedAt,n.crudeSourceCheckedAt],
  ['marine','IMO',[n.imoSourceUrl,n.imoOceanFreedomReportUrl],n.imoListEventDate,null,n.imoSourceCheckedAt]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261230-'+d[0],category:i===0?'airline':'market',priority:i+1,date:'2026-12-30',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:d[4]?d[4].slice(0,10):i===1?null:n.imoListDate,sourcePublishedAt:d[4],sourcePublicationPrecision:d[4]?'second':'date_or_unknown',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:d[5],sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='IMO · 2026-12-29 · '+a[14];
  var ranges=p.surface['keJan.detail']+' · YP 30–182 USD · '+a[5];
  var texts=[[a[6],'2026.12 → 2027.01 · ICN–NRT 45 → 30 USD · ICN–HKG 59 → 40 USD',a[7]],
    [a[8],jet,weekly+' · '+a[9]],[a[10],fx,rows[2][2]],[a[11],oil,rows[3][2]],[a[12],safety,a[13]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url,j){return {name:i===0?'YP · '+(j?'2026.12':'2027.01'):new URL(url).hostname,url:url};}),
      tags:[d[1]],links:[],faq:[]};
  });
  rows[0][1]=p.status=a[4];rows[0][2]=p.verdict1=p.intro=p.surface['keJan.title']+' · '+ranges;
  rows[1][1]=jet;rows[1][2]=weekly+' · '+a[9];rows[2][1]=fx;rows[3][1]=oil;
  rows[4][1]=sea;rows[4][2]=a[13]+' '+safety;
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','down','down','down','hold'];
  p.note=a[5];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[0];p.summary=[p.status,p.intro,a[0],p.note];
  p.keyVars=[p.status,jet,fx,oil,sea];p.desc=a[0]+' '+p.note;
  p.faq=[Object.assign({},p.faq[0],{a:a[0]+' '+p.note}),{q:a[2],a:a[3]}].concat(p.faq.slice(2));
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[0],flexibleBody:a[3]+' '+p.note});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,expectation:p.status,confidence:n.januaryConfirmedAirlines.join(' · '),basis:p.intro,risk:a[0],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[0],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[0],
    'fore.compareNarita':a[1],'keJan.detail':ranges,'fore.intro':p.intro,'fore.verdict.line1':p.intro,
    'news.forecastCta.desc':p.intro,'news.decisionShort':p.status,'news.decisionLine1':p.intro});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
