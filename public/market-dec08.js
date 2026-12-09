/* December8 observations: distinct prices and periods, no inferred January tariff. */
(function(){'use strict';var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261208;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,314.4원으로 하락",
      "12/7 15:30 기준 1,314.4 KRW/USD, 전 거래일 대비 −8.3원.",
      "주간 기준값이며 장중·야간·항공사 평균환율이나 사이트 환산율이 아닙니다."
    ],
    "oil": [
      "원유 선물 정산가 하락",
      "12/7 Brent 2월물 89.89(−1.74, −1.9%), WTI 1월물 81.59(−1.56, −1.88%) USD/bbl.",
      "Reuters 정산 보도와 계약별 Close 열을 대조했습니다. 새 거래일 장중값·항공유 가격과 구분합니다."
    ],
    "iata": [
      "IATA 주간 항공유 평균 상승",
      "12/4 종료 주간 세계 144.61(+1.6%), 아시아·오세아니아 136.82(+0.3%) USD/bbl.",
      "Platts 주간평균입니다. 공식 Singapore MOPS 산정평균이나 1월 확정 요율이 아닙니다."
    ],
    "marine": [
      "호르무즈 통항 22건 · IMO 피해 기록 추가",
      "Windward 12/6 18시~7일 18시 UTC: 입항13·출항9, AIS10·dark12. IMO 12/7 누계154건·사망26명.",
      "IMO는 FOGAS·VISTA III·GAS ELIOT 손상과 VISTA III 선원9명 부상을 등재했습니다. 공격 주체·수단을 추정하지 않으며 통항은 원유 물동량·안전 보장이 아닙니다."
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
    "dates": "12/8 09:00 KST 기준. 환율·원유12/7, IATA12/4 종료 주간, Singapore 민간평가12/4(새 값 미확인), EIA11/27 주간. IMO12/7 누계의 정확한 수정시각은 미확인. Windward12/6~7 18Z.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "환율·원유는 내렸지만 IATA 주간 항공유 평균은 올랐고 해상 위험도 남아 있습니다. 관측기간과 가격 기준이 달라 1월 국제선 인하를 확정할 수 없습니다.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 적용 중이며 1월은 산정 중입니다.",
    "jet": [
      "Singapore 항공유 민간평가 하락",
      "12/4 FOB 평가 131.71 USD/bbl. 12/3 평가 137.47 대비 −5.76(−4.2%).",
      "CommodityScope의 참고평가이며 공식 MOPS·산정평균·체결 종가가 아닙니다. 정확한 공개시각은 미제공입니다."
    ],
    "eia": [
      "미국 항공유 주간 재고 증가",
      "EIA 12/2 발표: 11/27 주간 재고 45.431백만 배럴, 직전43.204 대비 +2.227백만 배럴.",
      "미국 등유형 항공유 재고입니다. Singapore 가격·MOPS 산정평균이나 한국 항공권 인하 확정 근거가 아닙니다."
    ],
    "stocks": [
      "싱가포르 중간유분 재고 증가 보도",
      "Reuters 보도: 12/2 종료 주간 중간유분 재고 862만 배럴, 전주 대비 +4%. 항공유·등유 순수출은 31% 감소.",
      "Enterprise Singapore 자료를 인용한 보도입니다. 공식 원자료는 미확보이며, 중간유분 전체를 항공유 재고로 보거나 수출 감소를 수요 감소로 단정하지 않습니다."
    ],
    "gx": [
      "11월 아시아 항공유 약세 분석",
      "General Index 12/4 분석은 11월 항공유 약세와 중동·한국의 수출 증가를 함께 설명합니다.",
      "평가기관의 시장 해석입니다. 1월 공식 MOPS 평균·단계·항공권 인하 확정 근거로 쓰지 않습니다."
    ],
    "booking": "공식 공지의 적용 기간·통화·노선 조건을 확인한 뒤, 같은 일정의 항공권 총액과 수하물·변경·환불 조건을 비교하세요."
  },
  "en": {
    "fx": [
      "Seoul FX reference falls to KRW 1,314.4",
      "7 Dec, 15:30 KST: 1,314.4 KRW/USD, down 8.3 from the previous session.",
      "Daytime reference, not an intraday, overnight, airline-average or website conversion rate."
    ],
    "oil": [
      "Crude futures settlements fall",
      "7 Dec: February Brent 89.89 (−1.74, −1.9%); January WTI 81.59 (−1.56, −1.88%) USD/bbl.",
      "Reuters settlement report checked against contract Close columns; not new-session intraday or jet fuel prices."
    ],
    "iata": [
      "IATA weekly jet average rises",
      "Week ending 4 Dec: global 144.61 (+1.6%); Asia & Oceania 136.82 (+0.3%) USD/bbl.",
      "Platts weekly averages, not official Singapore MOPS calculation averages or confirmed January tariffs."
    ],
    "marine": [
      "22 Hormuz passages; IMO lists more damage",
      "Windward 6 Dec 18:00–7 Dec 18:00 UTC: 13 inbound/9 outbound, 10 AIS/12 dark. IMO as at 7 Dec: 154 incidents/26 deaths.",
      "IMO lists damage to FOGAS, VISTA III and GAS ELIOT, with nine VISTA III seafarers injured. No weapon or actor inferred; passages are neither oil volumes nor a safety guarantee."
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
    "dates": "Cutoff 8 Dec 09:00 KST. FX/crude 7 Dec; IATA week ending 4 Dec; private Singapore assessment 4 Dec, no newer value verified; EIA week ending 27 Nov. IMO as at 7 Dec, exact revision clock unknown; Windward 6–7 Dec 18Z.",
    "question": "When were the market values observed?",
    "risk": "FX and crude fall while the IATA weekly jet average rises and maritime risks remain. Different periods and price bases do not establish a January international surcharge cut.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices apply; January is under assessment.",
    "jet": [
      "Private Singapore jet assessment falls",
      "December 4 FOB assessment: 131.71 USD/bbl, −5.76 (−4.2%) from December 3 at 137.47.",
      "CommodityScope indication, not official MOPS, assessment-period average or traded close. Exact publication time unavailable."
    ],
    "eia": [
      "US weekly jet fuel stocks increase",
      "EIA December 2 release: week ending November 27 stocks 45.431 million barrels, up 2.227 from 43.204.",
      "US kerosene-type jet stocks, not Singapore prices, official MOPS averages or a confirmed Korean airfare reduction."
    ],
    "stocks": [
      "Singapore middle-distillate stocks reportedly rise",
      "Reuters: stocks in the week ending December 2 reached 8.62 million barrels, up 4%. Jet/kerosene net exports fell 31%.",
      "Reported from Enterprise Singapore data; raw official dataset not obtained. Middle distillates are not jet-only stocks; lower net exports do not establish lower demand."
    ],
    "gx": [
      "Analysis of weaker Asian jet fuel in November",
      "General Index’s December 4 analysis describes November jet weakness alongside rising Middle Eastern and South Korean exports.",
      "Provider analysis, not official January MOPS averages, stages or a confirmed airfare reduction."
    ],
    "booking": "Check the official notice’s validity period, currency and route conditions, then compare total fares, baggage, change and refund terms for the same itinerary."
  },
  "ja": {
    "fx": [
      "ソウル為替1,314.4ウォンに下落",
      "12月7日15:30基準1,314.4 KRW/USD、前営業日比−8.3。",
      "日中基準値であり、場中・夜間・航空会社平均やサイト換算率ではありません。"
    ],
    "oil": [
      "原油先物清算値が下落",
      "12月7日：2月限Brent89.89(−1.74、−1.9%)、1月限WTI81.59(−1.56、−1.88%) USD/bbl。",
      "Reuters清算報道と限月別Close列を照合。新セッションの場中値や航空燃料価格とは区別します。"
    ],
    "iata": [
      "IATA週間航空燃料平均が上昇",
      "12月4日終了週：世界144.61(+1.6%)、アジア・オセアニア136.82(+0.3%) USD/bbl。",
      "Platts週間平均であり、公式Singapore MOPS算定平均や1月確定料金ではありません。"
    ],
    "marine": [
      "ホルムズ通航22件・IMO被害記録追加",
      "Windward12月6日18時〜7日18時UTC：入域13・出域9、AIS10・dark12。IMO7日時点累計154件・死亡26人。",
      "IMOはFOGAS・VISTA III・GAS ELIOTの損傷とVISTA III乗員9人の負傷を掲載。攻撃主体・手段を推定せず、通航数を原油量や安全保証とみなしません。"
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
    "dates": "基準12月8日09:00 KST。為替・原油7日、IATA4日終了週、Singapore民間評価4日(新値未確認)、EIA11月27日週。IMO7日累計の正確な更新時刻は不明。Windward6〜7日18Z。",
    "question": "市場値の観測日はいつですか？",
    "risk": "為替・原油は下落しましたがIATA週間航空燃料平均は上昇し海上リスクも残ります。期間と価格基準が異なり、1月国際線の引下げは確定できません。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示は適用中、1月は算定中です。",
    "jet": [
      "Singapore民間航空燃料評価が下落",
      "12月4日FOB評価131.71 USD/bbl。3日の137.47比−5.76(−4.2%)。",
      "CommodityScope参考評価。公式MOPS・算定平均・約定終値ではなく、正確な公表時刻は不明です。"
    ],
    "eia": [
      "米国の航空燃料週間在庫が増加",
      "EIA12月2日公表：11月27日週45.431百万バレル、前週43.204から+2.227百万。",
      "米国の灯油型航空燃料在庫。Singapore価格・公式MOPS平均・韓国航空券値下げの確定根拠ではありません。"
    ],
    "stocks": [
      "Singapore中間留分在庫増と報道",
      "Reuters：12月2日終了週862万バレル、前週比+4%。航空燃料・灯油の純輸出は31%減。",
      "Enterprise Singapore資料を引用した報道。公式原データは未取得。中間留分は航空燃料だけの在庫ではなく、純輸出減を需要減と断定しません。"
    ],
    "gx": [
      "11月アジア航空燃料の下落分析",
      "General Indexの12月4日分析は11月の航空燃料下落と中東・韓国の輸出増を説明しています。",
      "評価機関の分析であり、1月公式MOPS平均・段階・航空運賃の引下げ確定ではありません。"
    ],
    "booking": "公式告知の適用期間・通貨・路線条件を確認し、同じ旅程の航空券総額と手荷物・変更・払戻条件を比較してください。"
  },
  "zh": {
    "fx": [
      "首尔汇率降至1,314.4韩元",
      "12月7日15:30参考值1,314.4 KRW/USD，较前一交易日下降8.3。",
      "日间参考值，不是盘中、夜间、航司平均汇率或网站换算率。"
    ],
    "oil": [
      "原油期货结算价下降",
      "12月7日：2月Brent89.89(−1.74，−1.9%)；1月WTI81.59(−1.56，−1.88%) USD/bbl。",
      "Reuters结算报道与各合约Close栏核对；区别于新交易时段盘中价及航油价格。"
    ],
    "iata": [
      "IATA航油周均价上涨",
      "截至12月4日一周：全球144.61(+1.6%)，亚洲及大洋洲136.82(+0.3%) USD/bbl。",
      "Platts周均价，不是官方Singapore MOPS计费期间均价或1月确定费率。"
    ],
    "marine": [
      "霍尔木兹通行22次；IMO增加受损记录",
      "Windward12月6日18时至7日18时UTC：入13、出9，AIS10、dark12。IMO截至7日累计154起、死亡26人。",
      "IMO列出FOGAS、VISTA III、GAS ELIOT受损，以及VISTA III船员9人受伤。不推断攻击方及手段；通行数不等于原油运量或安全保证。"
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
    "dates": "截至12月8日09:00 KST。汇率、原油7日；IATA4日当周；Singapore民间评价4日(新值未核实)；EIA11月27日周。IMO7日累计，准确修订时间未知；Windward6至7日18Z。",
    "question": "市场数据对应什么观测日期？",
    "risk": "汇率、原油下降，但IATA航油周均价上涨，海上风险仍存。观察期间与价格口径不同，无法确认1月国际线降费。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告正在适用，1月仍在计价期。",
    "jet": [
      "Singapore民间航油评价下降",
      "12月4日FOB评价131.71 USD/bbl，较3日137.47下降5.76(−4.2%)。",
      "CommodityScope参考评价，并非官方MOPS、计费期间均价或成交收盘价；准确发布时间未知。"
    ],
    "eia": [
      "美国航油周度库存增加",
      "EIA12月2日发布：截至11月27日当周45.431百万桶，较前周43.204增加2.227百万桶。",
      "美国煤油型航油库存，并非Singapore价格、官方MOPS均价或韩国机票确定降价依据。"
    ],
    "stocks": [
      "报道指新加坡中间馏分库存上升",
      "Reuters：截至12月2日当周862万桶，周增4%；航油与煤油净出口下降31%。",
      "报道引用Enterprise Singapore，尚未取得官方原始数据。中间馏分并非纯航油库存，净出口下降不等于需求下降。"
    ],
    "gx": [
      "11月亚洲航油走弱分析",
      "General Index于12月4日分析11月航油走弱及中东、韩国出口增加。",
      "这是评价机构的市场分析，不是1月官方MOPS均价、级别或机票降价确认。"
    ],
    "booking": "核对官方公告的适用期、币种与航线条件，再比较同一行程的机票总价、行李、改签和退款条件。"
  },
  "fr": {
    "fx": [
      "Le change de Séoul baisse à 1 314,4 KRW",
      "7 décembre à 15 h 30 KST : 1 314,4 KRW/USD, −8,3 sur la séance précédente.",
      "Référence de journée, pas de cours intrajournalier, nocturne, de moyenne aérienne ni de taux de conversion du site."
    ],
    "oil": [
      "Baisse des règlements des contrats pétroliers",
      "7 décembre : Brent février 89,89 (−1,74 ; −1,9 %), WTI janvier 81,59 (−1,56 ; −1,88 %) USD/bbl.",
      "Règlements Reuters comparés aux colonnes Close par contrat ; ni cours intrajournaliers de nouvelle séance ni prix du kérosène."
    ],
    "iata": [
      "Hausse du kérosène hebdomadaire IATA",
      "Semaine au 4 décembre : monde 144,61 (+1,6 %), Asie-Océanie 136,82 (+0,3 %) USD/bbl.",
      "Moyennes hebdomadaires Platts, pas de moyenne MOPS officielle de calcul ni de tarif confirmé pour janvier."
    ],
    "marine": [
      "22 passages à Ormuz ; dommages ajoutés par l’OMI",
      "Windward du 6 décembre 18 h au 7 décembre 18 h UTC : 13 entrées/9 sorties, 10 AIS/12 dark. OMI au 7 : cumul154 incidents/26 morts.",
      "L’OMI recense les dommages à FOGAS, VISTA III et GAS ELIOT, dont neuf marins blessés sur VISTA III. Ni arme ni auteur déduits ; passages ne signifient ni volumes pétroliers ni sécurité garantie."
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
    "dates": "Référence 8 décembre 09 h KST. Change/pétrole7 ; IATA semaine au4 ; évaluation privée Singapore4, nouvelle valeur non vérifiée ; EIA semaine au27 novembre. OMI au7, heure de révision inconnue ; Windward6–7 décembre18Z.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Change et pétrole baissent, mais le kérosène hebdomadaire IATA monte et les risques maritimes persistent. Périodes et bases différentes : aucune baisse internationale de janvier confirmée.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Avis de décembre applicables ; janvier en cours de calcul.",
    "jet": [
      "Baisse de l’évaluation privée Singapore",
      "FOB du 4 décembre : 131,71 USD/bbl, −5,76 (−4,2 %) contre 137,47 le 3.",
      "Indication CommodityScope, ni MOPS officiel, ni moyenne de calcul, ni clôture négociée. Heure exacte inconnue."
    ],
    "eia": [
      "Les stocks américains de kérosène augmentent",
      "EIA, publication du 2 décembre : semaine au 27 novembre, 45,431 millions de barils, +2,227 par rapport à 43,204.",
      "Stocks américains de carburéacteur de type kérosène, pas prix Singapore, moyenne MOPS officielle ou baisse confirmée des billets coréens."
    ],
    "stocks": [
      "Hausse rapportée des stocks de distillats moyens à Singapour",
      "Reuters : semaine au 2 décembre, 8,62 millions de barils, +4 %. Exportations nettes de carburéacteur/kérosène : −31 %.",
      "Données Enterprise Singapore citées ; source officielle brute non obtenue. Les distillats moyens ne sont pas uniquement du kérosène ; moins d’exportations nettes ne prouve pas moins de demande."
    ],
    "gx": [
      "Analyse du recul du kérosène asiatique en novembre",
      "L’analyse General Index du 4 décembre décrit la baisse de novembre et la hausse des exportations moyen-orientales et sud-coréennes.",
      "Analyse du fournisseur, pas de moyenne MOPS officielle de janvier, de niveau ni de baisse tarifaire confirmée."
    ],
    "booking": "Vérifiez la période, la devise et les conditions de trajet de l’avis officiel, puis comparez prix total, bagages, modifications et remboursement pour le même itinéraire."
  },
  "de": {
    "fx": [
      "Seoul-Wechselkurs sinkt auf 1.314,4 KRW",
      "7. Dezember, 15:30 KST: 1.314,4 KRW/USD, −8,3 zur vorherigen Sitzung.",
      "Tagesreferenz, kein Intraday-, Nacht-, Airline-Durchschnitts- oder Website-Umrechnungskurs."
    ],
    "oil": [
      "Öl-Futures-Abrechnungen sinken",
      "7. Dezember: Februar-Brent89,89 (−1,74; −1,9 %), Januar-WTI81,59 (−1,56; −1,88 %) USD/bbl.",
      "Reuters-Abrechnungen mit Close-Spalten der Kontrakte abgeglichen; keine Intraday-Werte neuer Sitzung oder Kerosinpreise."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel steigt",
      "Woche bis4. Dezember: weltweit144,61 (+1,6 %), Asien/Ozeanien136,82 (+0,3 %) USD/bbl.",
      "Platts-Wochenmittel, keine offiziellen Singapore-MOPS-Berechnungsdurchschnitte oder bestätigten Januartarife."
    ],
    "marine": [
      "22 Hormus-Passagen; IMO ergänzt Schäden",
      "Windward6. Dezember18 bis7. Dezember18 Uhr UTC: 13 einwärts/9 auswärts, 10 AIS/12 dark. IMO zum7.: kumuliert154 Vorfälle/26 Tote.",
      "IMO listet Schäden an FOGAS, VISTA III und GAS ELIOT sowie neun verletzte Seeleute auf VISTA III. Keine Ableitung von Waffe oder Täter; Passagen belegen weder Ölvolumen noch Sicherheit."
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
    "dates": "Stichtag8. Dezember09:00 KST. FX/Öl7.; IATA-Woche bis4.; private Singapore-Bewertung4., kein neuer Wert geprüft; EIA-Woche bis27. November. IMO zum7., genaue Revisionszeit unbekannt; Windward6.–7. Dezember18Z.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "FX und Rohöl sinken, doch das IATA-Kerosinwochenmittel steigt und Seerisiken bleiben. Unterschiedliche Zeiträume und Preisarten bestätigen keine internationale Januarsenkung.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten; Januar wird berechnet.",
    "jet": [
      "Private Singapore-Kerosinbewertung fällt",
      "FOB vom 4. Dezember: 131,71 USD/bbl, −5,76 (−4,2 %) gegenüber 137,47 am 3.",
      "CommodityScope-Indikation, kein offizielles MOPS-, Periodenmittel oder gehandelter Schlusskurs. Exakte Veröffentlichung unbekannt."
    ],
    "eia": [
      "US-Kerosinwochenbestände gestiegen",
      "EIA am 2. Dezember: Woche bis 27. November 45,431 Mio. Barrel, +2,227 gegenüber 43,204.",
      "US-Bestände an kerosinartigem Flugkraftstoff, keine Singapore-Preise, offiziellen MOPS-Mittel oder bestätigte koreanische Flugpreissenkung."
    ],
    "stocks": [
      "Singapurs Mitteldestillatbestände laut Bericht gestiegen",
      "Reuters: Woche bis 2. Dezember 8,62 Mio. Barrel, +4 %. Nettoexporte von Flugkraftstoff/Kerosin: −31 %.",
      "Bericht nach Enterprise Singapore; amtlicher Rohdatensatz nicht beschafft. Mitteldestillate sind nicht nur Flugkraftstoff; weniger Nettoexporte belegen keinen Nachfragerückgang."
    ],
    "gx": [
      "Analyse schwächerer asiatischer Kerosinpreise im November",
      "General Index beschreibt am 4. Dezember die Novemberschwäche und steigende Exporte aus Nahost und Südkorea.",
      "Anbieteranalyse, keine offiziellen Januar-MOPS-Mittel, Stufen oder bestätigte Flugpreissenkung."
    ],
    "booking": "Prüfen Sie Zeitraum, Währung und Streckenbedingungen der offiziellen Mitteilung und vergleichen Sie Gesamtpreis, Gepäck sowie Umbuchungs- und Erstattungsregeln für dieselbe Reise."
  }
};
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','Reuters / Schneider',n.crudeSourceUrl,n.crudeSourceUpdatedAt,'2026-12-07'],['iata','IATA / Platts',n.iataJetFuelTableSourceUrl,null,'week ending 2026-12-04'],['marine','Windward / IMO',n.windwardSourceUrl,null,'Windward 2026-12-06T18Z/2026-12-07T18Z; IMO asat 2026-12-07']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 131.71 (2026-12-04) | IATA 144.61 / Asia & Oceania 136.82 (2026-12-04) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,314.4 KRW/USD (2026-12-07 15:30 KST; −8.3)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 89.89 (−1.74) / WTI Jan27 81.59 (−1.56) USD/bbl · 2026-12-07';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 154 / 26 · 2026-12-07 | Windward 22 (13 / 9) · 2026-12-06 18Z → 12-07 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.bookingDescription=b.booking;p.officialDesc=b.booking;p.surface=Object.assign({},p.surface,{'aff.myrealtrip.desc':b.booking,'fore.myrealtrip.desc':b.booking,'news.officialDesc':b.booking});
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','up','down','down','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.imoSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261208-'+d[0],category:d[0]==='rs'?'airline':['marine','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-08',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||'2026-12-07',sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='stocks'?'Reuters_republication_checked; official_raw_dataset_not_obtained':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261208-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
