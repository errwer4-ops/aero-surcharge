/* January 1. Preserve earlier cards and their original observation dates. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20270101;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": {
    "title": "2027년 2월 유류할증료 전망",
    "lead": "2월 인하를 기대해 발권을 미룰 근거는 아직 부족합니다. 일정이 정해졌다면 1월 요율을 포함한 항공권 총액부터 비교하세요.",
    "status": "2월 산정 중 · 단계와 금액 미확정",
    "basis": "싱가포르 항공유 산정 기간은 2026년 12월 16일부터 2027년 1월 15일까지입니다. 공식 평균과 노선별 요율은 아직 확인되지 않았습니다.",
    "issue": "2월에 출발해도 1월 발권이면 1월 요율을 적용합니다. 에어프레미아는 결제일로 요율을 고르고 발권일 환율로 환산합니다.",
    "flexible": "2월 공시가 나오면 같은 항공편의 운임과 수하물·변경 조건을 함께 비교하세요.",
    "archive": "12월 공시 기록 보기",
    "indicator": "항공유·환율·원유와 해상 안전",
    "questions": [
      "2월까지 기다리면 더 저렴할까요?",
      "2월 요율은 언제 결정되나요?",
      "2월 출발 항공권을 1월에 사면 어떤 요율인가요?"
    ],
    "current": "1월 요율 적용 · 8개사 확인",
    "jet": "싱가포르 항공유 일별 평가액 4.3% 하락",
    "daily": "민간 일별 평가액과 IATA 주간 평균은 산정 기간과 대상이 다릅니다.",
    "fx": "원·달러 환율 7.1원 하락",
    "conversion": "서울 오후 3시 30분 기준입니다. 항공사의 원화 환산에는 별도 적용 환율이 쓰입니다.",
    "oil": "브렌트유 3월물과 WTI 2월물 정산가 상승",
    "roll": "전일 같은 계약과 비교했습니다. 브렌트유 3월물의 전일 정산가는 배럴당 84.32달러였습니다.",
    "ship": "오만만에서 차량운반선 피격 신고",
    "report": "JMIC에 따르면 푸자이라 동쪽에서 피격 후 불이 났고 선원 대피가 보고됐습니다. 선원 상태와 공격 주체는 확인되지 않았습니다.",
    "traffic": "통항 추적 건수로 원유 수송량이나 안전을 판단할 수 없습니다.",
    "button": "2월 전망 보기 →"
  },
  "en": {
    "title": "February 2027 fuel surcharge outlook",
    "lead": "There is little reason to wait for a lower February surcharge. If your dates are fixed, compare total fares including the January surcharge.",
    "status": "February rates and tier still pending",
    "basis": "The Singapore jet fuel window runs from 16 Dec 2026 to 15 Jan 2027. The official average and route charges are unconfirmed.",
    "issue": "A ticket issued in January for February travel uses January rates. Air Premia uses the payment date for the rate and the issue date for currency conversion.",
    "flexible": "When notices appear, compare the same flight, baggage and change terms.",
    "archive": "December notice archive",
    "indicator": "Jet fuel, exchange rates, crude and maritime safety",
    "questions": [
      "Will waiting until February cost less?",
      "When will February rates be known?",
      "Which rate applies in January for a February trip?"
    ],
    "current": "January rates apply for eight airlines",
    "jet": "Daily Singapore jet assessment falls 4.3%",
    "daily": "The private daily assessment and IATA weekly average differ in scope and period.",
    "fx": "Dollar falls 7.1 won",
    "conversion": "Seoul rate at 15:30. Airlines use their own rates for conversion to won.",
    "oil": "March Brent and February WTI settle higher",
    "roll": "Changes use the same contract. March Brent previously settled at USD 84.32 per barrel.",
    "ship": "Vehicle carrier reportedly struck in Gulf of Oman",
    "report": "JMIC reports a fire east of Fujairah and a reported evacuation. Crew condition and responsibility remain unconfirmed.",
    "traffic": "Tracked crossings do not establish oil volume or safety.",
    "button": "February outlook →"
  },
  "ja": {
    "title": "2027年2月の燃油サーチャージ見通し",
    "lead": "2月の値下がりを期待して待つ根拠はまだ乏しい状況です。日程が決まったら1月分を含む総額を比較しましょう。",
    "status": "2月分は算定中・段階と金額は未確定",
    "basis": "シンガポール航空燃料の算定期間は2026年12月16日から2027年1月15日までです。公式平均と路線別金額は未確認です。",
    "issue": "2月出発でも1月発券なら1月分です。エアプレミアは決済日で料金を決め、発券日の為替で換算します。",
    "flexible": "2月の発表後に同じ便の総額、手荷物、変更条件を比べてください。",
    "archive": "12月の公示記録",
    "indicator": "航空燃料・為替・原油・海上安全",
    "questions": [
      "2月まで待つと安くなりますか？",
      "2月分はいつ決まりますか？",
      "2月の旅行を1月に購入した場合は？"
    ],
    "current": "1月は8社の料金を適用",
    "jet": "シンガポール航空燃料の日次評価額が4.3％下落",
    "daily": "民間の日次評価とIATAの週平均は対象と期間が異なります。",
    "fx": "ドルが7.1ウォン下落",
    "conversion": "ソウル市場15時30分の値です。換算は航空会社の適用レートによります。",
    "oil": "ブレント3月限とWTI2月限の清算値が上昇",
    "roll": "同一限月の前日比です。ブレント3月限の前日清算値は1バレル84.32ドルでした。",
    "ship": "オマーン湾で自動車運搬船への攻撃の通報",
    "report": "JMICによるとフジャイラ東方で火災が発生し、乗組員の退避が報告されました。安否と攻撃主体は未確認です。",
    "traffic": "通航件数だけで輸送量や安全性は判断できません。",
    "button": "2月の見通し →"
  },
  "zh": {
    "title": "2027年2月燃油附加费展望",
    "lead": "目前还没有充分依据为等2月降价而推迟购票。行程确定后，先比较包含1月附加费的机票总价。",
    "status": "2月仍在计算中，档位和金额未定",
    "basis": "新加坡航油计价期为2026年12月16日至2027年1月15日。官方均价与各航线金额尚未核实。",
    "issue": "2月出发的机票若在1月出票，按1月标准。Air Premia 按付款日确定费用，按出票日汇率换算。",
    "flexible": "2月公告发布后，比较同一航班总价、行李和改签条件。",
    "archive": "12月公告存档",
    "indicator": "航油、汇率、原油与海上安全",
    "questions": [
      "等到2月会更便宜吗？",
      "2月费用何时确定？",
      "1月购买2月出发的机票适用哪个月？"
    ],
    "current": "1月适用8家航司的公告",
    "jet": "新加坡航油日评估价下跌4.3%",
    "daily": "第三方日评估价和IATA周均价的范围与周期不同。",
    "fx": "美元兑韩元下跌7.1韩元",
    "conversion": "首尔市场15时30分的参考价。航空公司使用各自适用的汇率。",
    "oil": "布伦特3月与WTI 2月合约结算价上涨",
    "roll": "按同一合约比较。布伦特3月合约前一日结算价为每桶84.32美元。",
    "ship": "据报阿曼湾一艘汽车运输船遭袭",
    "report": "据JMIC报告，富查伊拉以东发生火灾，船员据报已撤离。船员状况和袭击方尚未确认。",
    "traffic": "通航次数不能证明石油运量或安全状况。",
    "button": "查看2月展望 →"
  },
  "fr": {
    "title": "Supplément carburant de février 2027",
    "lead": "Rien ne justifie pour l’instant d’attendre une baisse en février. Si vos dates sont fixes, comparez les prix avec le supplément de janvier.",
    "status": "Février en cours de calcul, palier et montants à confirmer",
    "basis": "La période de calcul du kérosène à Singapour va du 16 décembre 2026 au 15 janvier 2027. La moyenne officielle et les tarifs par ligne restent à confirmer.",
    "issue": "Un billet émis en janvier pour février relève du tarif de janvier. Air Premia retient la date de paiement pour le tarif et celle de l’émission pour le change.",
    "flexible": "Après publication, comparez le prix du même vol, les bagages et les conditions de modification.",
    "archive": "Archives de décembre",
    "indicator": "Kérosène, change, pétrole et sécurité maritime",
    "questions": [
      "Attendre février coûtera-t-il moins cher ?",
      "Quand les montants de février seront-ils connus ?",
      "Quel tarif en janvier pour un voyage en février ?"
    ],
    "current": "Tarifs de janvier pour huit compagnies",
    "jet": "Le kérosène à Singapour recule de 4,3 % sur la journée",
    "daily": "L’évaluation privée quotidienne et les moyennes hebdomadaires de l’IATA ont des périmètres différents.",
    "fx": "Le dollar perd 7,1 wons",
    "conversion": "Cours de Séoul à 15 h 30. La compagnie applique son propre taux de conversion.",
    "oil": "Le Brent de mars et le WTI de février en hausse à la clôture",
    "roll": "Comparaison à échéance identique. Le Brent de mars avait clôturé à 84,32 USD le baril.",
    "ship": "Un transporteur de véhicules signalé touché dans le golfe d’Oman",
    "report": "Le JMIC fait état d’un incendie à l’est de Fujairah et d’une évacuation signalée. L’état de l’équipage et les responsables restent inconnus.",
    "traffic": "Le nombre de passages ne mesure ni les volumes de pétrole ni la sécurité.",
    "button": "Perspectives de février →"
  },
  "de": {
    "title": "Kerosinzuschläge im Februar 2027",
    "lead": "Für niedrigere Zuschläge im Februar gibt es noch keine ausreichenden Anhaltspunkte. Bei festen Reisedaten vergleichen Sie Gesamtpreise mit dem Januarzuschlag.",
    "status": "Februar in Berechnung, Stufe und Beträge noch offen",
    "basis": "Der Zeitraum für Kerosin in Singapur reicht vom 16. Dezember 2026 bis 15. Januar 2027. Der offizielle Mittelwert und die Streckenbeträge sind unbestätigt.",
    "issue": "Für ein im Januar ausgestelltes Ticket gilt auch bei Abflug im Februar der Januarpreis. Bei Air Premia zählt der Zahlungstag für den Zuschlag und der Ausstellungstag für den Wechselkurs.",
    "flexible": "Vergleichen Sie nach Veröffentlichung denselben Flug mit Gepäck und Umbuchungsbedingungen.",
    "archive": "Archiv der Dezembermeldungen",
    "indicator": "Kerosin, Wechselkurs, Rohöl und Sicherheit auf See",
    "questions": [
      "Lohnt es sich, bis Februar zu warten?",
      "Wann stehen die Zuschläge für Februar fest?",
      "Welcher Tarif gilt im Januar für einen Flug im Februar?"
    ],
    "current": "Januartarife für acht Fluggesellschaften",
    "jet": "Kerosin in Singapur im Tagesvergleich 4,3 % günstiger",
    "daily": "Die private Tagesbewertung und die IATA-Wochenmittel erfassen unterschiedliche Märkte und Zeiträume.",
    "fx": "Dollar sinkt um 7,1 Won",
    "conversion": "Kurs in Seoul um 15:30 Uhr. Fluggesellschaften rechnen zu eigenen Kursen um.",
    "oil": "März-Brent und Februar-WTI schließen höher",
    "roll": "Verglichen wird derselbe Liefermonat. März-Brent schloss am Vortag bei 84,32 USD je Barrel.",
    "ship": "Treffer auf Autotransporter im Golf von Oman gemeldet",
    "report": "JMIC meldet einen Brand östlich von Fudschaira und berichtet von einer Evakuierung. Zustand der Besatzung und Verantwortliche sind unbestätigt.",
    "traffic": "Aus der Zahl der Durchfahrten lässt sich weder Ölmenge noch Sicherheit ableiten.",
    "button": "Ausblick Februar →"
  }
};
var jet='CommodityScope · Singapore FOB 2026-12-30 · 111.31 (−4.3%) USD/bbl';
var fx='2026-12-31 15:30 KST · 1,325.9 KRW/USD (−7.1)';
var oil='2026-12-31 · Brent Mar27 90.33 (+6.01) / WTI Feb27 80.87 (+4.51) USD/bbl';
var marine='JMIC 127 · 2026-12-30 07:00 UTC · Gulf of Oman';
var defs=[
  ['jet','CommodityScope / IATA',[n.singaporeJetFobReferenceSourceUrl,n.iataJetFuelTableSourceUrl],n.singaporeJetFobReferenceDate,null,n.singaporeJetSourceCheckedAt],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxPreviousDaySourceUrl],n.fxObservationAt,n.fxSourcePublishedAt,n.fxSourceCheckedAt],
  ['oil','Xinhua / AP',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl,n.brentPreviousSameContractSettlement.sourceUrl],n.crudePriceDate,n.crudeSourceTimestampAsDisplayed.publishedAt,n.crudeSourceCheckedAt],
  ['marine','JMIC / IMO',[n.jmic127Url,n.imoSourceUrl],n.ukmto281IncidentAt,n.jmic127Date,n.jmic127CheckedAt]
];
var cards=defs.map(function(d,i){
  return {id:'market-20270101-'+d[0],category:'market',priority:i+1,date:'2027-01-01',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:d[4]?d[4].slice(0,10):null,sourcePublishedAt:d[4],sourcePublicationPrecision:!d[4]?'unknown':d[4].length===10?'date':'second',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:d[5],sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var weekly=rows[1][2].split(' USD/bbl')[0]+' USD/bbl';
  var totals=rows[4][2].split('IMO 2026-12-29').pop();
  var texts=[[a.jet,jet,a.daily],[a.fx,fx,a.conversion],[a.oil,oil,a.roll],[a.ship,marine,a.report]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  p.th=[p.th[0],p.th[1],({ko:'2월 전망에서 볼 점',en:'What to watch for February',ja:'2月の見通しのポイント',zh:'2月关注要点',de:'Ausblick auf Februar',fr:'Points à suivre pour février'})[l]];
  rows[0]=[a.title,a.status,a.basis];
  rows[1][1]=jet;rows[1][2]=weekly+' · '+a.daily;
  rows[2][1]=fx;rows[2][2]=a.conversion;
  rows[3][1]=oil;rows[3][2]=a.roll;
  rows[4][2]=marine+' · '+a.ship+' · '+a.traffic+' IMO 2026-12-29'+totals;
  p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','down','down','up','hold'];
  p.title=p.verdictTitle=p.summaryTitle=a.title;p.meta=a.title+' | Aero Surcharge';
  p.ui=p.ui.slice();p.ui[5]=a.indicator;p.ui[7]=p.forecastBtn=a.button;
  p.newsTitle=p.newsMeta=a.current+' · '+a.title+' | Aero Surcharge';
  p.indicator=a.indicator;p.sub=p.updated=p.newsSub=n.asOf;
  p.keyVars=[a.status,jet,fx,oil,rows[4][1]];
  p.status=p.verdictShort=a.status;p.verdictLong=a.lead;
  p.intro=p.verdict1=a.issue;p.desc=a.lead+' '+a.basis;
  p.foot=p.verdict2=p.basisBody=p.notice=a.basis;
  p.officialNotice=a.issue;p.routeDescription=a.current;
  p.summary=[a.status,a.lead,a.basis,a.issue];
  p.faq=a.questions.map(function(q,i){return {q:q,a:[a.lead,a.basis,a.issue][i]};}).concat(p.faq.slice(3));
  p.bookingGuide={targetMonth:n.forecastTargetMonth,lead:a.lead,flexibleBody:a.flexible};
  p.forecastOverview={informationCutoff:n.informationCutoff,targetMonth:n.forecastTargetMonth,expectation:a.status,confidence:a.current,basis:a.basis,risk:a.daily,note:a.flexible,question:a.questions[1],rows:rows,columns:p.th,modifiedAt:n.lastUpdated,rowTones:p.rowTones};
  p.surface=Object.assign({},p.surface,{
    'fore.h1':a.title,'fore.pageTitle':a.title,'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,
    'fore.decemberReference':a.archive,'fore.intro':a.issue,'fore.notice':a.issue,'fore.summary.title':a.title,
    'fore.verdict.title':a.title,'fore.verdict.line1':a.status,'fore.verdict.line2':a.basis,
    'fore.verdict.long':a.lead,'fore.verdict.short':a.status,'fore.predict.subtitle':a.status,
    'fore.basis.body':a.basis,'fore.indicator.footnote':a.basis,'fore.predict.footnote':a.basis,'fore.aiNotice':a.basis,
    'news.pageTitle':p.newsTitle,'news.note':a.issue,'news.surchargeNote':a.issue,'news.officialNotice':a.issue,
    'news.decisionTitle':a.title,'news.decisionShort':a.status,'news.decisionLong':a.lead,
    'news.forecastCta.title':a.title,'news.forecastCta.desc':a.lead,'news.decisionLine1':a.status,
    'news.decisionLine2':a.basis,'news.basisBody':a.basis,
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
