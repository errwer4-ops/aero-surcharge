/* 21 December 2026. Preserve the existing Korean Air notice and dated articles. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261221;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "1월 공시 확인 · 대한항공, 진에어, 이스타항공, 에어서울, 트리니티항공",
    "일정이 유연하다면 1월 발권도 비교하세요. 인천→나리타 편도는 에어서울 24,300원, 트리니티항공 23,000원 내립니다.",
    "1월 1~31일 발권 · 한국 출발 국제선 1인 편도",
    "12월에 발권하면 12월 요율이 적용됩니다. 다른 항공사의 1월 요율과 귀국편은 별도로 확인하세요.",
    "에어서울 1월 편도 42,600~73,300원",
    "트리니티항공 1월 편도 26,700~182,600원",
    "인천→나리타",
    "공시 원문",
    "서울 주간 환율 6.7원 하락",
    "항공사의 산정기간 평균과 구분하세요.",
    "브렌트유와 WTI 선물 종가 엇갈려",
    "1월 산정기간이 끝난 뒤의 원유 가격입니다.",
    "호르무즈 통항 25건 추정",
    "입항 5건, 출항 20건입니다. 17건은 선박 자동식별 신호가 없어 뒤늦게 집계될 수 있습니다. 통항 건수만으로 수송량이나 안전을 판단할 수 없습니다.",
    "인천에서 나리타로 가는 편도 할증료는 얼마나 줄어드나요?",
    "에어서울은 73,600원에서 49,300원으로, 트리니티항공은 69,600원에서 46,600원으로 내립니다. 진에어와 이스타항공은 각각 17달러 내립니다."
  ],
  "en": [
    "January notices for KE, LJ, ZE, RS and TW",
    "If dates are flexible, compare January ticketing. On Incheon–Narita the surcharge falls by KRW 24,300 on Air Seoul and KRW 23,000 on Trinity Airways.",
    "Issued Jan 1–31 · international departures from Korea, one way per person",
    "December rates apply to December tickets. Check January rates for other airlines and return flights separately.",
    "Air Seoul in January · KRW 42,600–73,300 one way",
    "Trinity Airways in January · KRW 26,700–182,600 one way",
    "Incheon → Narita",
    "Official notice",
    "Seoul daytime rate down KRW 6.7",
    "The airline uses a period average.",
    "Brent and WTI futures close mixed",
    "Crude prices after the January reference period.",
    "25 estimated Hormuz crossings",
    "Five inbound and 20 outbound. The 17 without AIS signals may be detected late. Counts alone cannot establish oil volumes or safety.",
    "How much less is the one-way surcharge from Incheon to Narita?",
    "Air Seoul falls from KRW 73,600 to 49,300 and Trinity Airways from KRW 69,600 to 46,600. Jin Air and Eastar Jet each fall by USD 17."
  ],
  "ja": [
    "1月の公示を確認した航空会社はKE・LJ・ZE・RS・TWです",
    "日程に余裕があれば1月発券も比較しましょう。仁川発成田行き片道はエアソウルで24,300ウォン、トリニティ航空で23,000ウォン下がります。",
    "1月1〜31日発券・韓国発国際線1名片道",
    "12月発券には12月の料金が適用されます。他社の1月分と復路は別途ご確認ください。",
    "エアソウルの1月分は片道42,600～73,300ウォン",
    "トリニティ航空の1月分は片道26,700～182,600ウォン",
    "仁川→成田",
    "公式案内",
    "ソウル昼間終値は6.7ウォン下落",
    "航空会社が使う期間平均とは異なります。",
    "ブレントとWTIの先物終値はまちまち",
    "1月の算定期間終了後の原油価格です。",
    "ホルムズ海峡の通航は推定25件",
    "入域5件、出域20件。AIS信号のない17件は遅れて把握される場合があります。通航件数だけでは輸送量や安全性は判断できません。",
    "仁川から成田までの片道分はいくら下がりますか？",
    "エアソウルは73,600から49,300ウォン、トリニティ航空は69,600から46,600ウォンに下がります。ジンエアーとイースター航空はそれぞれ17米ドル下がります。"
  ],
  "zh": [
    "已核实 KE、LJ、ZE、RS 和 TW 的 1 月公告",
    "如果行程灵活，可比较 1 月出票的价格。仁川至成田单程，首尔航空附加费减少 24,300 韩元，Trinity Airways 减少 23,000 韩元。",
    "1月1日至31日出票 · 韩国出发国际航班每人单程",
    "12月出票适用12月费率。其他航空公司1月费率和回程须另行核实。",
    "首尔航空 1 月单程 42,600–73,300 韩元",
    "Trinity Airways 1 月单程 26,700–182,600 韩元",
    "仁川→成田",
    "官方公告",
    "首尔日间收盘汇率下跌 6.7 韩元",
    "航空公司采用期间平均汇率。",
    "布伦特和 WTI 期货收盘涨跌互现",
    "这是1月计价期结束后的原油价格。",
    "霍尔木兹海峡估计通行 25 次",
    "驶入 5 次，驶出 20 次。17 次没有 AIS 信号，可能延迟发现。无法仅凭次数判断运输量或安全状况。",
    "仁川至成田的单程附加费降了多少？",
    "首尔航空从 73,600 降至 49,300 韩元，Trinity Airways 从 69,600 降至 46,600 韩元。真航空和易斯达航空各降 17 美元。"
  ],
  "fr": [
    "Avis de janvier vérifiés pour KE, LJ, ZE, RS et TW",
    "Si vous pouvez attendre, comparez les prix en janvier. Sur Incheon–Narita, la surcharge baisse de 24 300 KRW chez Air Seoul et de 23 000 KRW chez Trinity Airways.",
    "Émission du 1 au 31 janvier · aller simple international par personne au départ de Corée",
    "Le barème de décembre vaut pour les billets émis en décembre. Vérifiez séparément le retour et les autres compagnies.",
    "Air Seoul en janvier · 42 600 à 73 300 KRW aller simple",
    "Trinity Airways en janvier · 26 700 à 182 600 KRW aller simple",
    "Incheon → Narita",
    "Avis officiel",
    "Clôture de jour à Séoul en baisse de 6,7 KRW",
    "La compagnie applique une moyenne sur la période.",
    "Clôture contrastée pour les contrats Brent et WTI",
    "Prix du brut après la période de référence de janvier.",
    "25 passages estimés à Ormuz",
    "Cinq entrées et 20 sorties. Les 17 passages sans signal AIS peuvent être détectés tardivement. Ces chiffres ne suffisent pas pour évaluer le volume ni la sécurité.",
    "Quelle baisse entre Incheon et Narita pour un aller simple ?",
    "Air Seoul passe de 73 600 à 49 300 KRW et Trinity Airways de 69 600 à 46 600 KRW. La baisse est de 17 USD chez Jin Air comme chez Eastar Jet."
  ],
  "de": [
    "Januar-Mitteilungen für KE, LJ, ZE, RS und TW geprüft",
    "Wenn Sie zeitlich flexibel sind, vergleichen Sie auch die Preise im Januar. Der Zuschlag Incheon–Narita sinkt bei Air Seoul um 24.300 KRW und bei Trinity Airways um 23.000 KRW.",
    "Ausstellung 1.–31. Januar · internationale Flüge ab Korea pro Person und Strecke",
    "Bei Ausstellung im Dezember gelten Dezembertarife. Rückflüge und andere Airlines bitte gesondert prüfen.",
    "Air Seoul im Januar · 42.600–73.300 KRW pro Strecke",
    "Trinity Airways im Januar · 26.700–182.600 KRW pro Strecke",
    "Incheon → Narita",
    "Offizielle Mitteilung",
    "Tagesschlusskurs in Seoul sinkt um 6,7 KRW",
    "Die Airline nutzt einen Zeitraumdurchschnitt.",
    "Brent und WTI schließen uneinheitlich",
    "Rohölpreise nach dem Bemessungszeitraum für Januar.",
    "Geschätzt 25 Durchfahrten durch Hormus",
    "Fünf Einfahrten und 20 Ausfahrten. Die 17 Fahrten ohne AIS-Signal können verspätet erfasst werden. Daraus lassen sich weder Ölmenge noch Sicherheit ableiten.",
    "Um wie viel sinkt der Zuschlag von Incheon nach Narita?",
    "Bei Air Seoul sinkt der Zuschlag von 73.600 auf 49.300 KRW, bei Trinity Airways von 69.600 auf 46.600 KRW. Bei Jin Air und Eastar Jet sinkt er jeweils um 17 USD."
  ]
};
var fx='2026-12-18 15:30 KST · 1,338.1 KRW/USD (−6.7)';
var oil='2026-12-18 · Brent Feb27 90.02 (+0.36) / WTI Jan27 81.25 (−0.26) USD/bbl';
var sea='Windward 25 (5 / 20) · 2026-12-17 18Z → 12-18 18Z';
var ranges='KE 34,600–256,900 KRW · LJ 23–60 USD · ZE 27–64 USD · RS 42,600–73,300 KRW · TW 26,700–182,600 KRW';
var defs=[
  ['rs','Air Seoul',[n.januaryNotices[3].sourceUrl,'https://flyairseoul.com/CW/ko/noticeContent.do?seq=11283&pageNo=1'],'2027-01-01/2027-01-31'],
  ['tw','Trinity Airways',[n.januaryNotices[4].sourceUrl,'https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=TW&TAB=3&BID=90481'],'2027-01-01/2027-01-31'],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxDailyChangeSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt],
  ['oil','Yonhap / Etoday',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,'2026-12-19T05:51:00+09:00'],
  ['marine','Windward / IMO',[n.windwardSourceUrl,n.imoSourceUrl],n.windwardObservationWindowStart+'/'+n.windwardObservationWindowEnd]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261221-'+d[0],category:i<2?'airline':i===4?'institution':'market',priority:i+1,date:'2026-12-21',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:i===0?'2026-12-16':i===3?'2026-12-19':'2026-12-18',sourcePublishedAt:d[4]||null,sourcePublicationPrecision:d[4]?'minute':'date_or_unknown',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:i<2?'airline_original_checked':'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var route=a[6]+' · 2026.12 → 2027.01 · ';
  var texts=[[a[4],a[2]+' · KRW 42,600 / 49,300 / 62,600 / 70,600 / 73,300',route+'KRW 73,600 → 49,300'],[a[5],a[2]+' · KRW 26,700 / 46,600 / 58,600 / 76,000 / 81,300 / — / 182,600',route+'KRW 69,600 → 46,600'],[a[8],fx,a[9]],[a[10],oil,a[11]],[a[12],sea,a[13]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[0][1]=a[0];rows[0][2]=a[2]+' · '+ranges;
  rows[2][1]=fx;rows[2][2]=a[9];rows[3][1]=oil;rows[3][2]=a[11];
  rows[4][1]=sea+' | IMO 171 / 27 · 2026-12-17';rows[4][2]=a[13];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','hold','down','hold','hold'];
  p.status=a[0];p.intro=rows[0][2];p.note=p.notice=p.foot=a[3];
  p.verdict1=p.intro;p.verdict2=a[3];p.desc=a[0]+' '+p.intro+' '+a[3];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[1];p.summary=[p.status,p.intro,a[1],p.note];
  p.keyVars=[p.status,rows[1][1],fx,oil,rows[4][1]];
  p.faq=[Object.assign({},p.faq[0],{a:a[1]+' '+a[3]}),{q:a[14],a:a[15]}].concat(p.faq.slice(2));
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[1],flexibleBody:a[15]+' '+a[3]});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,expectation:p.status,confidence:'KE · LJ · ZE · RS · TW',basis:p.intro,note:a[3],risk:a[1],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[1],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[1],
    'keJan.title':a[2],'keJan.detail':ranges,'jan.source':a[7],
    'fore.indicator.footnote':a[3],'fore.predict.footnote':a[3],'fore.basis.body':a[3],'fore.aiNotice':a[3],
    'fore.intro':p.intro,'fore.verdict.line1':p.intro,'fore.verdict.line2':a[3],
    'news.forecastCta.desc':p.intro,'news.decisionShort':p.status,'news.decisionLine1':p.intro});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
