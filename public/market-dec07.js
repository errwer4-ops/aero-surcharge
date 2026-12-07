/* December7 observations; no inferred January stage or amount. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261207;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,322.7원 · 1.4원 상승",
      "12/4 15:30 서울 기준 1,322.7 KRW/USD. 전일 1,321.3원 대비 +1.4원.",
      "두 날짜 원문 기준값의 차이입니다. 장중·야간·항공사 평균환율이나 사이트 환산율이 아닙니다."
    ],
    "oil": [
      "원유 정산가 추가 하락",
      "12/4 Brent 2월물 91.63(−1.31), WTI 1월물 83.15(−1.21) USD/bbl.",
      "PFL 발표 변화율 −1.4%·−1.43%. 같은 계약의 전일 비교이며 항공유 가격이 아닙니다."
    ],
    "iata": [
      "IATA 항공유 주간평균 하락",
      "11/27 종료 주간 세계 142.29(−8.1%), 아시아·오세아니아 136.41(−6.0%) USD/bbl.",
      "Platts 주간평균이며 공식 Singapore MOPS 산정평균이 아닙니다."
    ],
    "marine": [
      "호르무즈 통항 10건 관측",
      "Windward 12/3 18:00~12/4 18:00 UTC: 입항4·출항6, AIS1·dark9. IMO 목록은 12/3 누계151건·사망26명입니다.",
      "선박 통항은 원유 물동량이나 안전 보장이 아닙니다. 미확인 공격 주장을 사고 수에 더하지 않습니다."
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
    "dates": "12/7 09:00 KST 기준. 환율·원유·Singapore 민간평가12/4, IATA11/27 종료 주간, EIA11/27 주간(12/2 발표), IMO12/3 누계, Windward12/3~4 18Z. 민간평가의 정확한 기준시각 전 공개 여부는 미확인입니다.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "원유·민간 항공유 평가는 내렸지만 환율은 소폭 올랐고 해상 위험도 남아 있습니다. 1월 국제선 인하를 확정할 수 없습니다.",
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
      "Seoul FX rises to KRW 1,322.7",
      "December 4, 15:30 Seoul reference: 1,322.7 KRW/USD; +1.4 versus 1,321.3 on December 3.",
      "Difference between verified daily references, not intraday, overnight, airline average FX or site conversion."
    ],
    "oil": [
      "Oil settlements fall further",
      "December 4: February Brent 91.63 (−1.31), January WTI 83.15 (−1.21) USD/bbl.",
      "PFL reports −1.4%/−1.43%. Same-contract daily comparison, not jet fuel prices."
    ],
    "iata": [
      "IATA weekly jet fuel averages fall",
      "Week ending November 27: global 142.29 (−8.1%), Asia/Oceania 136.41 (−6.0%) USD/bbl.",
      "Platts weekly averages, not the official Singapore MOPS assessment-period average."
    ],
    "marine": [
      "Ten Hormuz passages observed",
      "Windward December 3 18:00–4 18:00 UTC: 4 inbound/6 outbound, 1 AIS/9 dark. IMO list remains 151 incidents/26 deaths as at December 3.",
      "Vessel passages establish neither oil volume nor safety. Unverified attack claims are not added to incident counts."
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
    "dates": "Cutoff December 7, 09:00 KST. FX/oil/private Singapore December 4; IATA week November 27; EIA same week published December 2; IMO cumulative December 3; Windward December 3–4 18Z. Exact pre-cutoff publication of private assessment unverified.",
    "question": "When were the market values observed?",
    "risk": "Crude and the private jet assessment fell, while FX edged up and maritime risks remain. A January international surcharge cut is unconfirmed.",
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
      "ソウル為替1,322.7ウォン・1.4上昇",
      "12月4日15:30基準1,322.7 KRW/USD。前日1,321.3比+1.4。",
      "確認した日次基準値の差。日中・夜間値、航空会社平均、サイト換算率とは異なります。"
    ],
    "oil": [
      "原油清算値が続落",
      "12月4日：2月限Brent91.63(−1.31)、1月限WTI83.15(−1.21) USD/bbl。",
      "PFL発表−1.4%・−1.43%。同一限月の前日比較で、航空燃料価格ではありません。"
    ],
    "iata": [
      "IATA航空燃料週間平均は下落",
      "11月27日終了週：世界142.29(−8.1%)、アジア・オセアニア136.41(−6.0%) USD/bbl。",
      "Platts週間平均で、公式Singapore MOPS算定平均ではありません。"
    ],
    "marine": [
      "ホルムズ通航10件を観測",
      "Windward12月3日18時〜4日18時UTC：入域4・出域6、AIS1・dark9。IMOは12月3日時点累計151件・死亡26人。",
      "通航数は原油量や安全を保証しません。未確認の攻撃主張を事故数に加えません。"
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
    "dates": "基準12月7日09:00 KST。為替・原油・Singapore民間評価12月4日、IATA11月27日週、EIA同週12月2日公表、IMO12月3日累計、Windward12月3〜4日18Z。民間評価の基準時刻前の正確な公開状態は未確認。",
    "question": "市場値の観測日はいつですか？",
    "risk": "原油・民間航空燃料評価は下落、為替は小幅上昇し海上リスクも残ります。1月国際線の引下げは未確定です。",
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
      "首尔汇率1,322.7韩元，升1.4",
      "12月4日15:30参考值1,322.7 KRW/USD，较3日1,321.3上升1.4。",
      "两日已核实参考值之差，并非盘中、夜间、航司平均汇率或网站换算率。"
    ],
    "oil": [
      "原油结算价继续下降",
      "12月4日：2月Brent91.63(−1.31)、1月WTI83.15(−1.21) USD/bbl。",
      "PFL公布−1.4%及−1.43%；同一合约日比较，并非航油价格。"
    ],
    "iata": [
      "IATA航油周均价下降",
      "截至11月27日当周：全球142.29(−8.1%)、亚太136.41(−6.0%) USD/bbl。",
      "为Platts周均价，并非官方Singapore MOPS计价期均值。"
    ],
    "marine": [
      "观测到霍尔木兹通行10次",
      "Windward12月3日18时至4日18时UTC：入4、出6，AIS1、dark9。IMO截至12月3日累计151起、死亡26人。",
      "通行次数不等于原油运输量或安全保证。未证实的攻击说法不计入事故数。"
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
    "dates": "截至12月7日09:00 KST。汇率、原油、Singapore民间评价12月4日；IATA11月27日周；EIA同周12月2日发布；IMO12月3日累计；Windward12月3至4日18Z。民间评价在截止前的准确发布状态未核实。",
    "question": "市场数据对应什么观测日期？",
    "risk": "原油、民间航油评价下降，但汇率小幅上升且海上风险仍存，1月国际线降费尚未确定。",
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
      "Change à Séoul : hausse à 1 322,7 KRW",
      "4 décembre, 15h30 : 1 322,7 KRW/USD, +1,4 contre 1 321,3 le 3 décembre.",
      "Écart entre références vérifiées, ni cours intrajournalier/nocturne, ni moyenne de compagnie, ni conversion du site."
    ],
    "oil": [
      "Nouvelle baisse des règlements pétroliers",
      "4 décembre : Brent février 91,63 (−1,31), WTI janvier 83,15 (−1,21) USD/bbl.",
      "PFL publie −1,4 %/−1,43 %. Comparaison quotidienne des mêmes échéances, pas du kérosène."
    ],
    "iata": [
      "Baisse des moyennes hebdomadaires IATA",
      "Semaine au 27 novembre : monde 142,29 (−8,1 %), Asie/Océanie 136,41 (−6,0 %) USD/bbl.",
      "Moyennes Platts hebdomadaires, pas la moyenne officielle MOPS de calcul."
    ],
    "marine": [
      "Dix passages observés à Ormuz",
      "Windward du 3 décembre 18h au 4 décembre 18h UTC : 4 entrées/6 sorties, 1 AIS/9 dark. IMO au 3 : 151 incidents/26 décès cumulés.",
      "Les passages ne prouvent ni volume pétrolier ni sécurité. Les attaques non confirmées ne sont pas ajoutées."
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
    "dates": "Référence 7 décembre 09h00 KST. Change/pétrole/Singapore privé le 4 ; IATA semaine au 27 novembre ; EIA même semaine publié le 2 décembre ; IMO cumul au 3 ; Windward 3–4 décembre 18Z. Publication exacte avant le seuil de l’évaluation privée non vérifiée.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Brut et évaluation privée du kérosène baissent, mais change en légère hausse et risques maritimes persistants. Baisse internationale de janvier non confirmée.",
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
      "Seoul-Wechselkurs steigt auf 1.322,7 KRW",
      "4. Dezember, 15:30: 1.322,7 KRW/USD, +1,4 gegenüber 1.321,3 am 3. Dezember.",
      "Differenz geprüfter Tagesreferenzen; kein Intraday-, Nacht-, Airline-Durchschnitts- oder Website-Umrechnungskurs."
    ],
    "oil": [
      "Ölabrechnungen fallen weiter",
      "4. Dezember: Februar-Brent 91,63 (−1,31), Januar-WTI 83,15 (−1,21) USD/bbl.",
      "PFL meldet −1,4 %/−1,43 %. Tagesvergleich gleicher Kontrakte, keine Kerosinpreise."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel gesunken",
      "Woche bis 27. November: weltweit 142,29 (−8,1 %), Asien/Ozeanien 136,41 (−6,0 %) USD/bbl.",
      "Platts-Wochenmittel, kein offizielles MOPS-Berechnungsperiodenmittel."
    ],
    "marine": [
      "Zehn Hormus-Passagen beobachtet",
      "Windward 3. Dezember 18 bis 4. Dezember 18 Uhr UTC: 4 einwärts/6 auswärts, 1 AIS/9 dark. IMO zum 3.: kumuliert 151 Vorfälle/26 Tote.",
      "Passagen belegen weder Ölvolumen noch Sicherheit. Unbestätigte Angriffsbehauptungen werden nicht addiert."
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
    "dates": "Stichtag 7. Dezember 09:00 KST. FX/Öl/private Singapore-Bewertung vom 4.; IATA Woche bis 27. November; EIA gleiche Woche am 2. Dezember veröffentlicht; IMO zum 3.; Windward 3.–4. Dezember 18Z. Exakte Veröffentlichung der Privatbewertung vor dem Stichtag ungeprüft.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Rohöl und private Kerosinbewertung fallen, der Wechselkurs steigt leicht und Seerisiken bleiben. Internationale Januarsenkung unbestätigt.",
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
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL / Schneider',n.crudeSourceUrl,null,'2026-12-04'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-12-04'],['marine','Windward / IMO',n.windwardSourceUrl,null,'Windward 2026-12-03T18Z/2026-12-04T18Z; IMO 2026-12-03'],['gx','General Index',n.generalIndexAnalysisSourceUrl,null,'November 2026 analysis published 2026-12-04']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 131.71 (2026-12-04) | IATA 142.29 / Asia & Oceania 136.41 (2026-11-27) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,322.7 KRW/USD (2026-12-04 15:30 KST; +1.4)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 91.63 (−1.31) / WTI Jan27 83.15 (−1.21) USD/bbl · 2026-12-04';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 151 / 26 · 2026-12-03 | Windward 10 (4 / 6) · 2026-12-03 18Z → 12-04 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.bookingDescription=b.booking;p.officialDesc=b.booking;p.surface=Object.assign({},p.surface,{'aff.myrealtrip.desc':b.booking,'fore.myrealtrip.desc':b.booking,'news.officialDesc':b.booking});
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','hold','up','down','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.imoSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261207-'+d[0],category:d[0]==='rs'?'airline':['marine','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-07',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||'2026-12-04',sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='stocks'?'Reuters_republication_checked; official_raw_dataset_not_obtained':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261207-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
