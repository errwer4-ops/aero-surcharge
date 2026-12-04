/* December 2 09:00 KST: dated observations, no inferred January amounts. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261202;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 종가 1,326.1원",
      "12/1 15:30 주간 종가, 전 거래일 대비 1.3원 상승.",
      "항공사 산정기간 평균환율·사이트 환산율과 구분합니다."
    ],
    "oil": [
      "원유 정산가 상승 · Brent 2월물 기준",
      "12/1 Brent 2월물 94.79(+4.81%), WTI 1월물 86.41(+4.87%) USD/bbl.",
      "Brent는 같은 2월물의 전일 90.44와 비교합니다. 만기 1월물 95.66과 비교한 하락률이 아닙니다."
    ],
    "iata": [
      "IATA 항공유 주간평균 하락",
      "11/27 종료 주간 세계 142.29(−8.1%), 아시아·오세아니아 136.41(−6.0%) USD/bbl.",
      "Platts 주간평균이며 공식 Singapore MOPS 산정평균이 아닙니다."
    ],
    "marine": [
      "통항 관측 9건 · 선박안전과 구분",
      "Windward는 11/30 18:00~12/1 18:00 UTC에 9건(입항6·출항3)을 관측했습니다. IMO 12/1 누계는 148건·선원 사망 26명입니다.",
      "추가된 IMO 사건은 11/27~28 발생분입니다. 목록 수정시각은 미제공이며, 통항 건수는 전체 원유 흐름이나 안전 보장이 아닙니다."
    ],
    "opec": [
      "OPEC–EU 에너지 대화 개최",
      "11/30 회의에서 시장·수급 전망과 에너지 안보를 논의했습니다.",
      "OPEC+의 새로운 수치 생산목표 발표가 아닙니다. 11/29 장관회의 결과와 구분합니다."
    ],
    "rs": [
      "에어서울 12월 공시 추가 확인",
      "한국 출발 KRW 64,200·73,600·91,000·104,400·112,400. 12/1~31 발권분.",
      "원문 목적지 그룹을 유지합니다. 거리 구간이나 왕복 총액을 추정하지 않습니다."
    ],
    "dates": "12/2 09:00 KST 기준. 환율·원유 12/1, IATA 11/27 종료 주간, Singapore 민간평가 11/30, IMO 12/1 누계, Windward 11/30~12/1 18Z 관측. IMO·Singapore의 기준시각 전 정확한 공개 여부는 미확인입니다.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "항공유 참고평가는 하락했지만 원유와 환율은 올랐습니다. 해상 위험도 남아 있어 1월 인하를 단정하지 않습니다.",
    "pending": "공식 1월 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 적용 중이며 1월은 산정 중입니다.",
    "jet": [
      "Singapore 항공유 참고평가 하락",
      "11/30 민간 FOB 평가 134.99 USD/bbl, 이전 평가 대비 2.12달러 하락.",
      "CommodityScope의 참고평가이며 공식 MOPS·산정평균·체결 종가가 아닙니다. 정확한 공개시각은 미제공입니다."
    ]
  },
  "en": {
    "fx": [
      "Seoul FX closes at KRW 1,326.1",
      "December 1, 15:30 daytime close; up KRW 1.3.",
      "Not an airline period-average FX rate or site conversion rate."
    ],
    "oil": [
      "Oil settlements rise · February Brent",
      "December 1: February Brent 94.79 (+4.81%), January WTI 86.41 (+4.87%) USD/bbl.",
      "Brent compares with 90.44 for the same February contract, not the expired January contract at 95.66."
    ],
    "iata": [
      "IATA weekly jet fuel averages fall",
      "Week ending November 27: global 142.29 (−8.1%), Asia/Oceania 136.41 (−6.0%) USD/bbl.",
      "Platts weekly averages, not the official Singapore MOPS assessment-period average."
    ],
    "marine": [
      "Nine observed crossings · safety remains separate",
      "Windward: 9 crossings, 6 inbound/3 outbound, November 30 18:00–December 1 18:00 UTC. IMO as at December 1: 148 cumulative incidents, 26 fatalities.",
      "Added IMO events occurred November 27–28. Exact list revision time unavailable; crossings are not total oil flows or safety guarantees."
    ],
    "opec": [
      "OPEC–EU energy dialogue held",
      "The November 30 meeting discussed markets, supply/demand prospects and energy security.",
      "Not new numerical OPEC+ production targets; separate from the November 29 ministerial decision."
    ],
    "rs": [
      "Air Seoul December notice verified",
      "Korea-origin KRW 64,200/73,600/91,000/104,400/112,400; issuance December 1–31.",
      "Preserve published destination groups; no inferred distance bands or round-trip totals."
    ],
    "dates": "Cutoff December 2, 09:00 KST. FX/oil December 1; IATA week ending November 27; private Singapore assessment November 30; IMO cumulative December 1; Windward November 30–December 1 18Z. Exact pre-cutoff availability of IMO/Singapore revisions is unverified.",
    "question": "When were the market values observed?",
    "risk": "Jet fuel indications fell, but oil and FX rose. Maritime risk persists; a January reduction is not confirmed.",
    "pending": "Official January MOPS and average FX, stages and amounts remain unverified.",
    "current": "December notices apply; January is under assessment.",
    "jet": [
      "Singapore jet fuel indication falls",
      "November 30 private FOB assessment: 134.99 USD/bbl, down 2.12 from the previous assessment.",
      "CommodityScope indication, not official MOPS, a period average or traded close. Exact publication time unavailable."
    ]
  },
  "ja": {
    "fx": [
      "ソウル為替終値1,326.1ウォン",
      "12月1日15:30の日中終値、前営業日比1.3ウォン上昇。",
      "航空会社の期間平均・サイト換算レートとは別です。"
    ],
    "oil": [
      "原油清算値は上昇・Brentは2月限",
      "12月1日：2月限Brent 94.79(+4.81%)、1月限WTI 86.41(+4.87%) USD/bbl。",
      "Brentは同じ2月限の前日90.44と比較。満期1月限95.66との差ではありません。"
    ],
    "iata": [
      "IATA航空燃料週間平均は下落",
      "11月27日終了週：世界142.29(−8.1%)、アジア・オセアニア136.41(−6.0%) USD/bbl。",
      "Platts週間平均で、公式Singapore MOPS算定平均ではありません。"
    ],
    "marine": [
      "通航観測9件・安全とは別",
      "Windwardは11月30日18時～12月1日18時UTCに9件（入航6・出航3）。IMOは12月1日累計148件・死者26人。",
      "追加されたIMO事案は11月27～28日発生分。正確な改訂時刻は不明で、通航は原油総量や安全保証ではありません。"
    ],
    "opec": [
      "OPEC–EUエネルギー対話",
      "11月30日に市場・需給見通し・エネルギー安全保障を協議。",
      "OPEC+の新たな数量目標ではなく、29日の閣僚決定と区別します。"
    ],
    "rs": [
      "エアソウル12月公示を確認",
      "韓国発KRW 64,200・73,600・91,000・104,400・112,400。12月1～31日発券。",
      "原文の目的地群を維持。距離区間・往復総額は推定しません。"
    ],
    "dates": "12月2日09:00 KST基準。為替・原油12月1日、IATA11月27日終了週、Singapore民間評価11月30日、IMO12月1日累計、Windward11月30日～12月1日18Z。IMO・Singaporeの基準時刻前の正確な公開状況は未確認。",
    "question": "市場値の観測日はいつですか？",
    "risk": "航空燃料の参考評価は下落しましたが、原油と為替は上昇。海上リスクも残り、1月の引き下げは未確定です。",
    "pending": "1月の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示は適用中、1月は算定中です。",
    "jet": [
      "Singapore航空燃料の参考評価は下落",
      "11月30日民間FOB評価134.99 USD/bbl、前回比2.12ドル下落。",
      "CommodityScope参考評価で、公式MOPS・算定平均・約定終値ではありません。正確な公表時刻は不明です。"
    ]
  },
  "zh": {
    "fx": [
      "首尔汇率收于1,326.1韩元",
      "12月1日15:30日间收盘，较前一交易日上涨1.3韩元。",
      "并非航司期间平均汇率或网站换算汇率。"
    ],
    "oil": [
      "原油结算价上涨，Brent采用2月合约",
      "12月1日：2月Brent 94.79(+4.81%)，1月WTI 86.41(+4.87%) USD/bbl。",
      "Brent与同一2月合约前日90.44比较，不与已到期1月合约95.66比较。"
    ],
    "iata": [
      "IATA航油周均价下降",
      "截至11月27日当周：全球142.29(−8.1%)、亚太136.41(−6.0%) USD/bbl。",
      "为Platts周均价，并非官方Singapore MOPS计价期均值。"
    ],
    "marine": [
      "观测通航9次，与安全区分",
      "Windward在11月30日18时至12月1日18时UTC观测9次（入6、出3）。IMO截至12月1日累计148起、26名船员死亡。",
      "新增IMO记录发生于11月27日至28日。精确修订时间未提供；通航并不代表全部原油流量或安全保证。"
    ],
    "opec": [
      "OPEC–EU能源对话举行",
      "11月30日讨论市场、供需展望与能源安全。",
      "不代表OPEC+新公布产量数值目标，与29日部长会议区分。"
    ],
    "rs": [
      "核实首尔航空12月公告",
      "韩国出发KRW 64,200/73,600/91,000/104,400/112,400；12月1日至31日出票。",
      "保留原文目的地分组，不推断距离档位或往返总额。"
    ],
    "dates": "截至12月2日09:00 KST。汇率、原油12月1日；IATA11月27日当周；Singapore民间评价11月30日；IMO12月1日累计；Windward11月30日至12月1日18Z。IMO与Singapore在截止前的精确发布状态尚未核实。",
    "question": "市场数据对应什么观测日期？",
    "risk": "航油参考评价下降，但原油和汇率上涨，海上风险仍在，1月降费尚未确定。",
    "pending": "1月官方MOPS、平均汇率、档位及金额尚未核实。",
    "current": "12月公告正在适用，1月仍在计价期。",
    "jet": [
      "Singapore航油参考评价下降",
      "11月30日民间FOB评价134.99 USD/bbl，较前次下降2.12美元。",
      "CommodityScope参考评价，并非官方MOPS、计价期均值或成交收盘价；精确发布时间未提供。"
    ]
  },
  "fr": {
    "fx": [
      "Le change à Séoul clôture à 1 326,1 KRW",
      "Clôture de jour du 1er décembre à 15h30 ; hausse de 1,3 KRW.",
      "Ni moyenne de change de la compagnie, ni taux de conversion du site."
    ],
    "oil": [
      "Hausse des règlements pétroliers · Brent février",
      "1er décembre : Brent février 94,79 (+4,81 %), WTI janvier 86,41 (+4,87 %) USD/bbl.",
      "Brent comparé à 90,44 pour le même contrat février, pas au contrat janvier expiré à 95,66."
    ],
    "iata": [
      "Baisse des moyennes hebdomadaires IATA",
      "Semaine au 27 novembre : monde 142,29 (−8,1 %), Asie/Océanie 136,41 (−6,0 %) USD/bbl.",
      "Moyennes Platts hebdomadaires, pas la moyenne officielle MOPS de calcul."
    ],
    "marine": [
      "Neuf passages observés · sécurité distincte",
      "Windward : 9 passages, 6 entrants/3 sortants, du 30 novembre 18h au 1er décembre 18h UTC. IMO au 1er décembre : 148 incidents cumulés, 26 décès.",
      "Les événements ajoutés datent des 27–28 novembre. Heure de révision IMO inconnue ; les passages ne mesurent ni le flux pétrolier total ni la sécurité."
    ],
    "opec": [
      "Dialogue énergétique OPEP–UE",
      "Le 30 novembre : échanges sur les marchés, les perspectives d’offre/demande et la sécurité énergétique.",
      "Pas de nouveaux objectifs chiffrés OPEP+ ; distinct de la réunion ministérielle du 29."
    ],
    "rs": [
      "Avis Air Seoul de décembre vérifié",
      "Départ de Corée : KRW 64 200/73 600/91 000/104 400/112 400 ; émission du 1er au 31 décembre.",
      "Groupes de destinations d’origine conservés ; aucune tranche de distance ni somme aller-retour déduite."
    ],
    "dates": "Référence : 2 décembre 09h00 KST. Change/pétrole 1er décembre ; IATA semaine au 27 novembre ; évaluation privée Singapore 30 novembre ; IMO cumul au 1er décembre ; Windward 30 novembre–1er décembre 18Z. Disponibilité exacte des révisions IMO/Singapore avant le seuil non vérifiée.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Les indications du kérosène baissent, mais pétrole et change montent. Le risque maritime persiste ; baisse de janvier non confirmée.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants de janvier non vérifiés.",
    "current": "Avis de décembre applicables ; janvier en cours de calcul.",
    "jet": [
      "Baisse de l’indication Singapore kérosène",
      "Évaluation FOB privée du 30 novembre : 134,99 USD/bbl, moins 2,12 que la précédente.",
      "Indication CommodityScope, ni MOPS officiel, ni moyenne de calcul, ni clôture négociée. Heure exacte de publication inconnue."
    ]
  },
  "de": {
    "fx": [
      "Seoul-Devisenschluss bei 1.326,1 KRW",
      "Tagesschluss am 1. Dezember um 15:30 Uhr; plus 1,3 KRW.",
      "Kein Airline-Periodenmittel oder Website-Umrechnungskurs."
    ],
    "oil": [
      "Ölabrechnungen steigen · Februar-Brent",
      "1. Dezember: Februar-Brent 94,79 (+4,81 %), Januar-WTI 86,41 (+4,87 %) USD/bbl.",
      "Brent mit 90,44 desselben Februar-Kontrakts vergleichen, nicht mit dem abgelaufenen Januar-Kontrakt bei 95,66."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel gesunken",
      "Woche bis 27. November: weltweit 142,29 (−8,1 %), Asien/Ozeanien 136,41 (−6,0 %) USD/bbl.",
      "Platts-Wochenmittel, kein offizielles MOPS-Berechnungsperiodenmittel."
    ],
    "marine": [
      "Neun beobachtete Passagen · Sicherheit getrennt",
      "Windward: 9 Passagen, 6 einwärts/3 auswärts, 30. November 18–1. Dezember 18 Uhr UTC. IMO zum 1. Dezember: kumuliert 148 Vorfälle, 26 Tote.",
      "Ergänzte IMO-Ereignisse stammen vom 27.–28. November. Exakte Revisionszeit fehlt; Passagen sind weder gesamter Ölfluss noch Sicherheitsgarantie."
    ],
    "opec": [
      "OPEC–EU-Energiedialog",
      "Am 30. November wurden Märkte, Angebots-/Nachfrageausblick und Energiesicherheit diskutiert.",
      "Keine neuen numerischen OPEC+-Förderziele; getrennt von der Ministerkonferenz am 29."
    ],
    "rs": [
      "Air-Seoul-Dezembermitteilung geprüft",
      "Ab Korea: KRW 64.200/73.600/91.000/104.400/112.400; Ausstellung 1.–31. Dezember.",
      "Originale Zielgruppen beibehalten; keine Distanzbänder oder Hin-und-Rückbeträge abgeleitet."
    ],
    "dates": "Stichtag 2. Dezember 09:00 KST. FX/Öl 1. Dezember; IATA Woche bis 27. November; private Singapore-Bewertung 30. November; IMO kumuliert zum 1. Dezember; Windward 30. November–1. Dezember 18Z. Exakte Verfügbarkeit der IMO-/Singapore-Revision vor dem Stichtag ungeprüft.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Kerosinindikationen fallen, aber Öl und Wechselkurs steigen. Seerisiken bleiben; Januarsenkung unbestätigt.",
    "pending": "Offizielle Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten; Januar wird berechnet.",
    "jet": [
      "Singapore-Kerosinindikation gesunken",
      "Private FOB-Bewertung vom 30. November: 134,99 USD/bbl, minus 2,12 gegenüber der vorherigen Bewertung.",
      "CommodityScope-Indikation, kein offizielles MOPS-, Periodenmittel oder gehandelter Schlusskurs. Exakte Veröffentlichungszeit fehlt."
    ]
  }
};
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL Petroleum',n.crudeSourceUrl,null,'2026-12-01'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-11-30'],['marine','IMO / Windward',n.imoSourceUrl,null,'IMO 2026-12-01; Windward 2026-11-30T18Z/2026-12-01T18Z']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 134.99 (2026-11-30) | IATA 142.29 / Asia & Oceania 136.41 (2026-11-27) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,326.1 KRW/USD (2026-12-01 15:30 KST; +1.3)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 94.79 (+4.81%) / WTI Jan27 86.41 (+4.87%) USD/bbl · 2026-12-01';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 148 / 26 · 2026-12-01 | Windward 9 (6 / 3) · 2026-11-30 18Z → 12-01 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','down','up','up','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.windwardSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261202-'+d[0],category:d[0]==='rs'?'airline':['marine','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-02',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||(d[0]==='jet'?'2026-11-30':'2026-12-01'),sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261202-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
