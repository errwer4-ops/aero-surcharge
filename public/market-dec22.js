/* 22 December 2026. Preserve the existing Korean Air notice and dated articles. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261222;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "1월 공시 확인 · 대한항공, 진에어, 이스타항공, 에어서울, 트리니티항공, 제주항공",
    "제주항공 오사카행은 1월에 발권하면 편도 할증료가 인천·김포 출발은 17달러, 부산 출발은 13달러 낮습니다. 기다리기 전에 항공권 총액도 비교하세요.",
    "1월 1~31일 발권 · 한국 출발 국제선 1인 편도",
    "탑승일이 1월이어도 12월 발권에는 12월 요율이 적용됩니다. 공시 미확인 항공사는 비교에서 제외했습니다.",
    "제주항공, 1월 국제선 편도 할증료 27~64달러",
    "공시 원문",
    "서울 오후 3시 30분 기준 환율 5.7원 하락",
    "항공사의 산정기간 평균과 구분하세요.",
    "브렌트유·WTI 선물 정산가 동반 상승",
    "1월 산정기간이 끝난 뒤의 원유 가격입니다.",
    "호르무즈 해협 통항 12건 추정",
    "입항 11건, 출항 1건입니다. 10건은 AIS 신호가 없었습니다. 통항 건수로 원유 수송량이나 선박 안전을 판단할 수 없습니다.",
    "제주항공 오사카행은 출발 공항에 따라 얼마나 달라지나요?",
    "12월에서 1월로 발권월이 바뀌면 인천·김포 출발은 51→34달러, 부산 출발은 40→27달러입니다. 이미 산 표는 차액을 환급하지 않습니다.",
    "주간 항공유 평가액입니다. 공식 MOPS 산정평균은 미확인입니다."
  ],
  "en": [
    "January notices · KE, LJ, ZE, RS, TW and 7C",
    "For Osaka on Jeju Air, January ticketing cuts the one-way surcharge by $17 from Incheon or Gimpo and $13 from Busan. Check the full fare before waiting.",
    "Issued Jan 1–31 · international departures from Korea, one way per person",
    "December rates apply to December ticket issues even for January travel. Only verified notices are compared.",
    "Jeju Air sets January one-way surcharges at USD 27–64",
    "Official notice",
    "Seoul’s 15:30 reference rate falls by KRW 5.7",
    "The airline uses a period average.",
    "Brent and WTI futures settle higher",
    "Crude prices after the January reference period.",
    "12 estimated Hormuz transits",
    "11 inbound and 1 outbound, including 10 without AIS signals. Counts do not establish oil volumes or vessel safety.",
    "How does the departure airport affect Jeju Air flights to Osaka?",
    "From December to January, Incheon and Gimpo fall from $51 to $34 and Busan from $40 to $27. Earlier purchases receive no refund of the difference.",
    "Weekly jet fuel assessment. The official MOPS average remains unverified."
  ],
  "ja": [
    "1月の公示を確認 · KE・LJ・ZE・RS・TW・7C",
    "チェジュ航空の大阪行きは1月発券で片道の加算額が仁川・金浦発で17米ドル、釜山発で13米ドル下がります。待つ前に総額も比べましょう。",
    "1月1〜31日発券・韓国発国際線1名片道",
    "1月搭乗でも12月発券なら12月の料金です。確認済みの公示のみ比較しています。",
    "チェジュ航空の1月の燃油加算額は片道27〜64米ドル",
    "公式案内",
    "ソウル15時30分の基準値は5.7ウォン下落",
    "航空会社が使う期間平均とは異なります。",
    "ブレント・WTI先物の清算値が上昇",
    "1月の算定期間終了後の原油価格です。",
    "ホルムズ海峡の通航は推定12件",
    "入域11件、出域1件。うち10件はAIS信号なし。通航件数だけでは原油輸送量や船舶の安全は判断できません。",
    "チェジュ航空の大阪行きは出発空港でどう変わりますか？",
    "12月から1月にかけて仁川・金浦発は51→34米ドル、釜山発は40→27米ドルです。購入済みの差額は払い戻されません。",
    "週間の航空燃料評価額です。公式のMOPS算定平均は未確認です。"
  ],
  "zh": [
    "1月已核实公告 · KE、LJ、ZE、RS、TW、7C",
    "济州航空飞大阪，1月出票的单程附加费从仁川或金浦出发降17美元，从釜山出发降13美元。决定等待前请比较机票总价。",
    "1月1日至31日出票 · 韩国出发国际航班每人单程",
    "即使1月乘机，12月出票仍按12月费率收取。仅比较已核实的公告。",
    "济州航空1月单程燃油附加费为27至64美元",
    "官方公告",
    "首尔15时30分参考汇率下降5.7韩元",
    "航空公司采用期间平均汇率。",
    "布伦特与WTI期货结算价均上涨",
    "这是1月计价期结束后的原油价格。",
    "霍尔木兹海峡估计通行12次",
    "驶入11次、驶出1次，其中10次无AIS信号。通行次数无法说明原油运输量或船舶安全状况。",
    "济州航空飞大阪，出发机场对附加费有何影响？",
    "从12月到1月，仁川或金浦出发从51降至34美元，釜山出发从40降至27美元。已购机票不退差价。",
    "航空燃油周评估价，官方MOPS计价均值尚未核实。"
  ],
  "fr": [
    "Avis de janvier vérifiés · KE, LJ, ZE, RS, TW et 7C",
    "Pour Osaka avec Jeju Air, la surtaxe aller simple baisse en janvier de 17 USD depuis Incheon ou Gimpo et de 13 USD depuis Busan. Comparez le prix total avant d’attendre.",
    "Émission du 1 au 31 janvier · aller simple international par personne au départ de Corée",
    "Le tarif de décembre vaut pour toute émission en décembre, même pour un vol en janvier. Seuls les avis vérifiés sont comparés.",
    "Jeju Air en janvier · 27 à 64 USD par trajet",
    "Avis officiel",
    "Le cours de référence à Séoul à 15 h 30 recule de 5,7 KRW",
    "La compagnie applique une moyenne sur la période.",
    "Hausse des prix de règlement du Brent et du WTI",
    "Prix du brut après la période de référence de janvier.",
    "12 passages estimés dans le détroit d’Ormuz",
    "11 entrées et 1 sortie, dont 10 sans signal AIS. Le nombre de passages ne renseigne ni sur le volume de brut ni sur la sécurité des navires.",
    "Que change l’aéroport de départ pour Osaka avec Jeju Air ?",
    "De décembre à janvier, la surtaxe passe de 51 à 34 USD depuis Incheon ou Gimpo et de 40 à 27 USD depuis Busan. La différence sur un billet déjà acheté n’est pas remboursée.",
    "Évaluation hebdomadaire du kérosène. Moyenne officielle MOPS non vérifiée."
  ],
  "de": [
    "Bestätigte Januar-Mitteilungen · KE, LJ, ZE, RS, TW und 7C",
    "Bei Jeju Air nach Osaka sinkt der Zuschlag im Januar je Strecke ab Incheon oder Gimpo um 17 USD und ab Busan um 13 USD. Vergleichen Sie vor dem Warten den Gesamtpreis.",
    "Ausstellung 1.–31. Januar · internationale Flüge ab Korea pro Person und Strecke",
    "Für im Dezember ausgestellte Tickets gilt auch bei Januarflügen der Dezembertarif. Nur geprüfte Angaben werden verglichen.",
    "Jeju Air im Januar · 27 bis 64 USD je Strecke",
    "Offizielle Mitteilung",
    "Referenzkurs in Seoul um 15.30 Uhr sinkt um 5,7 KRW",
    "Die Airline nutzt einen Zeitraumdurchschnitt.",
    "Abrechnungspreise für Brent und WTI steigen",
    "Rohölpreise nach dem Bemessungszeitraum für Januar.",
    "Geschätzt 12 Durchfahrten durch die Straße von Hormus",
    "11 Einfahrten und 1 Ausfahrt, davon 10 ohne AIS-Signal. Daraus lassen sich weder Rohölmengen noch die Sicherheit der Schiffe ableiten.",
    "Wie wirkt sich der Abflughafen bei Jeju Air nach Osaka aus?",
    "Von Dezember auf Januar sinkt der Zuschlag ab Incheon oder Gimpo von 51 auf 34 USD und ab Busan von 40 auf 27 USD. Bereits gekaufte Tickets erhalten keine Erstattung der Differenz.",
    "Wöchentliche Kerosinbewertung. Der offizielle MOPS-Durchschnitt ist unbestätigt."
  ]
};
var fx='2026-12-21 15:30 KST · 1,332.4 KRW/USD (−5.7)';
var oil='2026-12-21 · Brent Feb27 90.61 (+0.59) / WTI Jan27 81.94 (+0.69) USD/bbl';
var sea='Windward 12 (11 / 1) · 2026-12-20 18Z → 12-21 18Z';
var jet='IATA · 2026-12-11 · Global 130.86 / Asia & Oceania 127.14 USD/bbl';
var ranges='KE 34,600–256,900 KRW · LJ 23–60 USD · ZE 27–64 USD · RS 42,600–73,300 KRW · TW 26,700–182,600 KRW · 7C 27–64 USD';
var defs=[
  ['7c','Jeju Air',[n.januaryNotices[5].sourceUrl,'https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890'],'2027-01-01/2027-01-31'],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxDailyChangeSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt],
  ['oil','PFL / Yonhap',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,'2026-12-21T21:39:47Z'],
  ['marine','Windward',[n.windwardSourceUrl],n.windwardObservationWindowStart+'/'+n.windwardObservationWindowEnd]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261222-'+d[0],category:i===0?'airline':'market',priority:i+1,date:'2026-12-22',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:'2026-12-21',sourcePublishedAt:d[4]||null,sourcePublicationPrecision:i===2?'second':d[4]?'minute':'date_or_unknown',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:i===0?'airline_original_checked':'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var texts=[[a[4],'Jeju Air · 2026-12-21 · '+a[2]+' · USD 27 / 34 / 41 / 49 / 56 / 64',a[13]],[a[6],fx,a[7]],[a[8],oil,a[9]],[a[10],sea,a[11]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url,j){
        var label=i===0?'Jeju Air '+(j?'2026.12':'2027.01'):new URL(url).hostname;
        return {name:label,url:url};
      }),tags:[d[1]],links:[],faq:[]};
  });
  rows[0][1]=a[0];rows[0][2]=a[2]+' · '+ranges;
  rows[1][1]=jet;rows[1][2]=a[14];rows[2][1]=fx;rows[2][2]=a[7];
  rows[3][1]=oil;rows[3][2]=a[9];rows[4][1]=sea;rows[4][2]=a[11];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','hold','down','up','hold'];
  p.status=a[0];p.intro=rows[0][2];p.note=p.notice=p.foot=a[3];
  p.verdict1=p.intro;p.verdict2=a[3];p.desc=a[0]+' '+p.intro+' '+a[3];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[1];p.summary=[p.status,p.intro,a[1],p.note];
  p.keyVars=[p.status,rows[1][1],fx,oil,rows[4][1]];
  p.faq=[Object.assign({},p.faq[0],{a:a[1]+' '+a[3]}),{q:a[12],a:a[13]}].concat(p.faq.slice(2));
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[1],flexibleBody:a[13]+' '+a[3]});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,expectation:p.status,confidence:'KE · LJ · ZE · RS · TW · 7C',basis:p.intro,note:a[3],risk:a[1],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[1],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[1],
    'keJan.title':a[2],'keJan.detail':ranges,'jan.source':a[5],
    'fore.indicator.footnote':a[3],'fore.predict.footnote':a[3],'fore.basis.body':a[3],'fore.aiNotice':a[3],
    'fore.intro':p.intro,'fore.verdict.line1':p.intro,'fore.verdict.line2':a[3],
    'news.forecastCta.desc':p.intro,'news.decisionShort':p.status,'news.decisionLine1':p.intro});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
