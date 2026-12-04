/* December3 dated observations; January INTERNATIONAL outlook remains unconfirmed. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261203;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,326.2원 · 보합권",
      "12/2 15:30 기준 1,326.2 KRW/USD, 전 거래일 대비 +0.1원.",
      "서울 주간 기준값이며 항공사 평균환율·사이트 환산율과 구분합니다."
    ],
    "oil": [
      "원유 정산가 이틀째 상승",
      "12/2 Brent 2월물 95.33(+0.54), WTI 1월물 86.99(+0.58) USD/bbl.",
      "같은 계약월의 전 거래일과 비교합니다. 약 +0.57%·+0.67%는 정산값으로 계산한 변화율입니다."
    ],
    "iata": [
      "IATA 항공유 주간평균 하락",
      "11/27 종료 주간 세계 142.29(−8.1%), 아시아·오세아니아 136.41(−6.0%) USD/bbl.",
      "Platts 주간평균이며 공식 Singapore MOPS 산정평균이 아닙니다."
    ],
    "marine": [
      "통항 9건 관측 · IMO 과거 사건 추가",
      "Windward 12/1 18:00~12/2 18:00 UTC: 9건(입항3·출항6). IMO 12/2 기준 누계150건·선원 사망26명.",
      "IMO 추가 행은 11/22·26 발생분입니다. 목록 수정시각은 미제공이며 통항 건수는 원유 흐름·선박안전 보장이 아닙니다."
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
    "dates": "12/3 09:00 KST 기준. 환율·원유12/2, Singapore 민간평가12/1, IATA11/27 종료 주간, EIA11/27 주간(12/2 발표), IMO12/2 누계, Windward12/1~2 18Z. IMO·Singapore의 정확한 기준시각 전 공개 여부는 미확인입니다.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "항공유 참고평가와 원유는 반등했고 환율은 보합권입니다. 주간 항공유·미국 재고와 해상 위험도 함께 살펴야 하며, 1월 국제선 인하를 단정하지 않습니다.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 적용 중이며 1월은 산정 중입니다.",
    "jet": [
      "Singapore 항공유 참고평가 반등",
      "12/1 민간 FOB 평가 135.96 USD/bbl, 이전 평가 대비 +0.97(+0.7%).",
      "CommodityScope 참고평가입니다. 공식 MOPS·산정평균·체결 종가가 아니며 정확한 공개시각은 미제공입니다."
    ],
    "eia": [
      "미국 항공유 주간 재고 증가",
      "EIA 12/2 발표: 11/27 주간 재고 45.431백만 배럴, 직전43.204 대비 +2.227백만 배럴.",
      "미국 등유형 항공유 재고입니다. Singapore 가격·MOPS 산정평균이나 한국 항공권 인하 확정 근거가 아닙니다."
    ]
  },
  "en": {
    "fx": [
      "Seoul FX at KRW 1,326.2 · nearly flat",
      "December 2, 15:30 reference: 1,326.2 KRW/USD, up 0.1.",
      "Seoul daytime reference, not airline period-average FX or site conversion."
    ],
    "oil": [
      "Oil settlements rise for a second session",
      "December 2: February Brent 95.33 (+0.54), January WTI 86.99 (+0.58) USD/bbl.",
      "Same-contract comparison. Approximately +0.57%/+0.67% calculated from settlements."
    ],
    "iata": [
      "IATA weekly jet fuel averages fall",
      "Week ending November 27: global 142.29 (−8.1%), Asia/Oceania 136.41 (−6.0%) USD/bbl.",
      "Platts weekly averages, not the official Singapore MOPS assessment-period average."
    ],
    "marine": [
      "Nine crossings observed · older IMO events added",
      "Windward December 1 18:00–2 18:00 UTC: 9 crossings, 3 inbound/6 outbound. IMO as at December 2: 150 cumulative incidents, 26 fatalities.",
      "Added IMO rows concern November 22/26 events. Exact revision time unavailable; passage is not oil flow or a safety guarantee."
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
    "dates": "Cutoff December 3, 09:00 KST. FX/oil December 2; private Singapore assessment December 1; IATA week November 27; EIA week November 27 released December 2; IMO cumulative December 2; Windward December 1–2 18Z. Exact pre-cutoff IMO/Singapore publication availability unverified.",
    "question": "When were the market values observed?",
    "risk": "Jet indications and oil rebounded while FX was nearly flat. Weekly jet averages, US stocks and maritime risks also matter; a January international surcharge cut is unconfirmed.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices apply; January is under assessment.",
    "jet": [
      "Singapore jet indication rebounds",
      "December 1 private FOB assessment: 135.96 USD/bbl, up 0.97 (+0.7%).",
      "CommodityScope indication, not official MOPS, a period average or traded close. Exact publication time unavailable."
    ],
    "eia": [
      "US weekly jet fuel stocks increase",
      "EIA December 2 release: week ending November 27 stocks 45.431 million barrels, up 2.227 from 43.204.",
      "US kerosene-type jet stocks, not Singapore prices, official MOPS averages or a confirmed Korean airfare reduction."
    ]
  },
  "ja": {
    "fx": [
      "ソウル為替1,326.2ウォン・ほぼ横ばい",
      "12月2日15:30基準1,326.2 KRW/USD、前日比+0.1。",
      "ソウル日中基準値で、航空会社の期間平均・サイト換算レートとは別です。"
    ],
    "oil": [
      "原油清算値は2営業日続伸",
      "12月2日：2月限Brent 95.33(+0.54)、1月限WTI 86.99(+0.58) USD/bbl。",
      "同じ限月で比較。約+0.57%・+0.67%は清算値から計算した変化率です。"
    ],
    "iata": [
      "IATA航空燃料週間平均は下落",
      "11月27日終了週：世界142.29(−8.1%)、アジア・オセアニア136.41(−6.0%) USD/bbl。",
      "Platts週間平均で、公式Singapore MOPS算定平均ではありません。"
    ],
    "marine": [
      "通航観測9件・IMO過去事案を追加",
      "Windward12月1日18時～2日18時UTC：9件（入航3・出航6）。IMO12月2日累計150件・死者26人。",
      "追加行は11月22・26日発生分。改訂時刻は不明で、通航は原油流量や安全保証ではありません。"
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
    "dates": "12月3日09:00 KST基準。為替・原油12月2日、Singapore民間評価12月1日、IATA11月27日週、EIA11月27日週（12月2日公表）、IMO12月2日累計、Windward12月1～2日18Z。IMO・Singaporeの基準時刻前の正確な公開状況は未確認。",
    "question": "市場値の観測日はいつですか？",
    "risk": "航空燃料参考評価と原油は反発し、為替はほぼ横ばい。週間平均・米国在庫・海上リスクも考慮が必要で、1月国際線の引き下げは未確定です。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示は適用中、1月は算定中です。",
    "jet": [
      "Singapore航空燃料参考評価が反発",
      "12月1日民間FOB評価135.96 USD/bbl、前回比+0.97(+0.7%)。",
      "CommodityScope参考評価。公式MOPS・算定平均・約定終値ではなく、正確な公表時刻は不明です。"
    ],
    "eia": [
      "米国の航空燃料週間在庫が増加",
      "EIA12月2日公表：11月27日週45.431百万バレル、前週43.204から+2.227百万。",
      "米国の灯油型航空燃料在庫。Singapore価格・公式MOPS平均・韓国航空券値下げの確定根拠ではありません。"
    ]
  },
  "zh": {
    "fx": [
      "首尔汇率1,326.2韩元，基本持平",
      "12月2日15:30基准1,326.2 KRW/USD，较前日+0.1。",
      "首尔日间基准，并非航司期间平均汇率或网站换算汇率。"
    ],
    "oil": [
      "原油结算价连续两日上涨",
      "12月2日：2月Brent 95.33(+0.54)，1月WTI 86.99(+0.58) USD/bbl。",
      "比较同一合约月；约+0.57%和+0.67%由结算价计算。"
    ],
    "iata": [
      "IATA航油周均价下降",
      "截至11月27日当周：全球142.29(−8.1%)、亚太136.41(−6.0%) USD/bbl。",
      "为Platts周均价，并非官方Singapore MOPS计价期均值。"
    ],
    "marine": [
      "观测通航9次，IMO新增历史事件",
      "Windward12月1日18时至2日18时UTC：9次（入3、出6）。IMO截至12月2日累计150起、26名船员死亡。",
      "新增IMO记录发生于11月22日和26日。精确修订时间未知；通航不代表原油流量或安全保证。"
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
    "dates": "截至12月3日09:00 KST。汇率、原油12月2日；Singapore民间评价12月1日；IATA11月27日当周；EIA11月27日当周（12月2日发布）；IMO12月2日累计；Windward12月1日至2日18Z。IMO与Singapore在截止前的精确发布状态尚未核实。",
    "question": "市场数据对应什么观测日期？",
    "risk": "航油参考评价和原油反弹，汇率基本持平。还需考虑周均价、美国库存与海上风险，1月国际线降费尚未确定。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告正在适用，1月仍在计价期。",
    "jet": [
      "Singapore航油参考评价反弹",
      "12月1日民间FOB评价135.96 USD/bbl，较前次+0.97(+0.7%)。",
      "CommodityScope参考评价，并非官方MOPS、计价期均值或成交收盘价；精确发布时间未提供。"
    ],
    "eia": [
      "美国航油周度库存增加",
      "EIA12月2日发布：截至11月27日当周45.431百万桶，较前周43.204增加2.227百万桶。",
      "美国煤油型航油库存，并非Singapore价格、官方MOPS均价或韩国机票确定降价依据。"
    ]
  },
  "fr": {
    "fx": [
      "Change à Séoul : 1 326,2 KRW, quasi stable",
      "Référence du 2 décembre à 15h30 : 1 326,2 KRW/USD, +0,1.",
      "Référence de jour, ni moyenne de change de la compagnie ni conversion du site."
    ],
    "oil": [
      "Deuxième hausse des règlements pétroliers",
      "2 décembre : Brent février 95,33 (+0,54), WTI janvier 86,99 (+0,58) USD/bbl.",
      "Même échéance comparée. Environ +0,57 %/+0,67 % calculés à partir des règlements."
    ],
    "iata": [
      "Baisse des moyennes hebdomadaires IATA",
      "Semaine au 27 novembre : monde 142,29 (−8,1 %), Asie/Océanie 136,41 (−6,0 %) USD/bbl.",
      "Moyennes Platts hebdomadaires, pas la moyenne officielle MOPS de calcul."
    ],
    "marine": [
      "Neuf passages observés, anciens incidents IMO ajoutés",
      "Windward du 1er décembre 18h au 2 décembre 18h UTC : 9 passages, 3 entrants/6 sortants. IMO au 2 décembre : 150 incidents cumulés, 26 décès.",
      "Les ajouts concernent les 22 et 26 novembre. Heure de révision inconnue ; les passages ne mesurent ni flux pétrolier ni sécurité."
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
    "dates": "Référence : 3 décembre 09h00 KST. Change/pétrole 2 décembre ; Singapore privé 1er décembre ; IATA semaine au 27 novembre ; EIA même semaine publié le 2 décembre ; IMO cumul au 2 décembre ; Windward 1–2 décembre 18Z. Disponibilité exacte avant le seuil des révisions IMO/Singapore non vérifiée.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Kérosène indicatif et pétrole rebondissent, change quasi stable. Moyennes hebdomadaires, stocks américains et risques maritimes comptent aussi : baisse internationale de janvier non confirmée.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Avis de décembre applicables ; janvier en cours de calcul.",
    "jet": [
      "Rebond de l’indication Singapore kérosène",
      "Évaluation FOB privée du 1er décembre : 135,96 USD/bbl, +0,97 (+0,7 %).",
      "Indication CommodityScope, ni MOPS officiel, ni moyenne de calcul, ni clôture négociée. Heure exacte de publication inconnue."
    ],
    "eia": [
      "Les stocks américains de kérosène augmentent",
      "EIA, publication du 2 décembre : semaine au 27 novembre, 45,431 millions de barils, +2,227 par rapport à 43,204.",
      "Stocks américains de carburéacteur de type kérosène, pas prix Singapore, moyenne MOPS officielle ou baisse confirmée des billets coréens."
    ]
  },
  "de": {
    "fx": [
      "Seoul-Devisen bei 1.326,2 KRW, nahezu stabil",
      "Referenz am 2. Dezember um 15:30 Uhr: 1.326,2 KRW/USD, +0,1.",
      "Tagesreferenz, kein Airline-Periodenmittel oder Website-Umrechnungskurs."
    ],
    "oil": [
      "Ölabrechnungen steigen den zweiten Tag",
      "2. Dezember: Februar-Brent 95,33 (+0,54), Januar-WTI 86,99 (+0,58) USD/bbl.",
      "Gleiche Kontraktmonate verglichen. Rund +0,57 %/+0,67 % aus Abrechnungen berechnet."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel gesunken",
      "Woche bis 27. November: weltweit 142,29 (−8,1 %), Asien/Ozeanien 136,41 (−6,0 %) USD/bbl.",
      "Platts-Wochenmittel, kein offizielles MOPS-Berechnungsperiodenmittel."
    ],
    "marine": [
      "Neun Passagen, ältere IMO-Vorfälle ergänzt",
      "Windward 1. Dezember 18–2. Dezember 18 Uhr UTC: 9 Passagen, 3 einwärts/6 auswärts. IMO zum 2. Dezember: kumuliert 150 Vorfälle, 26 Tote.",
      "Ergänzte Ereignisse stammen vom 22. und 26. November. Revisionszeit unbekannt; Passagen sind weder Ölfluss noch Sicherheitsgarantie."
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
    "dates": "Stichtag 3. Dezember 09:00 KST. FX/Öl 2. Dezember; private Singapore-Bewertung 1. Dezember; IATA Woche bis 27. November; EIA gleiche Woche veröffentlicht am 2. Dezember; IMO kumuliert zum 2.; Windward 1.–2. Dezember 18Z. Exakte Verfügbarkeit der IMO-/Singapore-Revision vor dem Stichtag ungeprüft.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Kerosinindikationen und Öl erholen sich, FX nahezu stabil. Wochenmittel, US-Bestände und Seerisiken zählen ebenfalls; internationale Januarsenkung unbestätigt.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten; Januar wird berechnet.",
    "jet": [
      "Singapore-Kerosinindikation erholt sich",
      "Private FOB-Bewertung vom 1. Dezember: 135,96 USD/bbl, +0,97 (+0,7 %).",
      "CommodityScope-Indikation, kein offizielles MOPS-, Periodenmittel oder gehandelter Schlusskurs. Exakte Veröffentlichung unbekannt."
    ],
    "eia": [
      "US-Kerosinwochenbestände gestiegen",
      "EIA am 2. Dezember: Woche bis 27. November 45,431 Mio. Barrel, +2,227 gegenüber 43,204.",
      "US-Bestände an kerosinartigem Flugkraftstoff, keine Singapore-Preise, offiziellen MOPS-Mittel oder bestätigte koreanische Flugpreissenkung."
    ]
  }
};
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL / Schneider',n.crudeSourceUrl,null,'2026-12-02'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-12-01'],['marine','IMO / Windward',n.imoSourceUrl,null,'IMO 2026-12-02; Windward 2026-12-01T18Z/2026-12-02T18Z'],['eia','EIA',n.eiaJetInventorySourceUrl,null,'week ending 2026-11-27; released 2026-12-02']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 135.96 (2026-12-01) | IATA 142.29 / Asia & Oceania 136.41 (2026-11-27) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,326.2 KRW/USD (2026-12-02 15:30 KST; +0.1)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 95.33 (+0.54) / WTI Jan27 86.99 (+0.58) USD/bbl · 2026-12-02';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 150 / 26 · 2026-12-02 | Windward 9 (3 / 6) · 2026-12-01 18Z → 12-02 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','hold','hold','up','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.windwardSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261203-'+d[0],category:d[0]==='rs'?'airline':['marine','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-03',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||(d[0]==='jet'?'2026-12-01':'2026-12-02'),sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261203-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
