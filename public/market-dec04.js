/* December4 dated market observations; January international amounts remain unverified. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261204;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,321.3원 · 4.9원 하락",
      "12/3 15:30 기준 1,321.3 KRW/USD, 전 거래일 대비 −4.9원.",
      "주간 기준값입니다. 장중 저점이나 항공사 평균환율·사이트 환산율과 구분합니다."
    ],
    "oil": [
      "원유 정산가 하락",
      "12/3 Brent 2월물 92.94(−2.39), WTI 1월물 84.36(−2.63) USD/bbl.",
      "같은 계약의 전일 대비 변화입니다. PFL 발표 변화율은 −2.5%·−3.0%이며 항공유 가격이 아닙니다."
    ],
    "iata": [
      "IATA 항공유 주간평균 하락",
      "11/27 종료 주간 세계 142.29(−8.1%), 아시아·오세아니아 136.41(−6.0%) USD/bbl.",
      "Platts 주간평균이며 공식 Singapore MOPS 산정평균이 아닙니다."
    ],
    "marine": [
      "통항 11건 관측 · GLASGOW 손상 등재",
      "Windward 12/2 18:00~12/3 18:00 UTC: 11건(입항6·출항5). IMO 12/3 누계151건·선원 사망26명.",
      "IMO에 12/2 GLASGOW 손상이 추가됐습니다. 공격 수단·주체를 추정하지 않습니다. 통항은 원유 물동량·안전 보장이 아닙니다."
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
    "dates": "12/4 09:00 KST 기준. 환율·원유12/3, Singapore 민간평가12/2, IATA11/27 종료 주간, EIA11/27 주간(12/2 발표), IMO12/3 누계, Windward12/2~3 18Z. IMO·민간평가의 정확한 기준시각 전 공개 여부는 미확인입니다.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "환율·원유는 내렸지만 민간 항공유 평가는 올라 방향이 엇갈립니다. 해상 위험도 남아 있어 1월 국제선 인하를 확정할 수 없습니다.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 적용 중이며 1월은 산정 중입니다.",
    "jet": [
      "Singapore 항공유 민간평가 상승",
      "12/2 민간 FOB 평가 140.09 USD/bbl, 이전 평가 대비 +4.13(+3.0%).",
      "CommodityScope 참고평가입니다. 공식 MOPS·산정평균·체결 종가가 아니며 정확한 공개시각은 미제공입니다."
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
    ]
  },
  "en": {
    "fx": [
      "Seoul FX falls to KRW 1,321.3",
      "December 3, 15:30 reference: 1,321.3 KRW/USD, down 4.9.",
      "Daytime reference, not the intraday low, airline average FX or site conversion."
    ],
    "oil": [
      "Oil settlements decline",
      "December 3: February Brent 92.94 (−2.39), January WTI 84.36 (−2.63) USD/bbl.",
      "Same-contract daily changes. PFL reports −2.5%/−3.0%; these are crude, not jet fuel prices."
    ],
    "iata": [
      "IATA weekly jet fuel averages fall",
      "Week ending November 27: global 142.29 (−8.1%), Asia/Oceania 136.41 (−6.0%) USD/bbl.",
      "Platts weekly averages, not the official Singapore MOPS assessment-period average."
    ],
    "marine": [
      "Eleven passages observed; GLASGOW damage listed",
      "Windward December 2 18:00–3 18:00 UTC: 11 crossings, 6 inbound/5 outbound. IMO as at December 3: 151 cumulative incidents, 26 fatalities.",
      "IMO added GLASGOW damage dated December 2. Weapon and responsibility are not inferred. Passage counts establish neither oil volume nor safety."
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
    "dates": "Cutoff December 4, 09:00 KST. FX/oil December 3; private Singapore assessment December 2; IATA week November 27; EIA same week released December 2; IMO cumulative December 3; Windward December 2–3 18Z. Exact pre-cutoff publication of IMO/private assessment unverified.",
    "question": "When were the market values observed?",
    "risk": "FX and crude fell while the private jet assessment rose. Signals differ and maritime risks remain; a January international surcharge cut is unconfirmed.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices apply; January is under assessment.",
    "jet": [
      "Private Singapore jet assessment rises",
      "December 2 private FOB assessment: 140.09 USD/bbl, +4.13 (+3.0%).",
      "CommodityScope indication, not official MOPS, an assessment-period average or a traded close. Exact publication time unavailable."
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
    ]
  },
  "ja": {
    "fx": [
      "ソウル為替1,321.3ウォンへ下落",
      "12月3日15:30基準1,321.3 KRW/USD、前日比−4.9。",
      "日中基準値です。日中安値、航空会社の平均為替、サイト換算とは区別します。"
    ],
    "oil": [
      "原油清算値が下落",
      "12月3日：2月限Brent92.94(−2.39)、1月限WTI84.36(−2.63) USD/bbl。",
      "同一限月の前日比較。PFL発表は−2.5%・−3.0%。航空燃料価格ではありません。"
    ],
    "iata": [
      "IATA航空燃料週間平均は下落",
      "11月27日終了週：世界142.29(−8.1%)、アジア・オセアニア136.41(−6.0%) USD/bbl。",
      "Platts週間平均で、公式Singapore MOPS算定平均ではありません。"
    ],
    "marine": [
      "通航11件観測・GLASGOW損傷を掲載",
      "Windward12月2日18時〜3日18時UTC：入域6・出域5。IMO12月3日時点累計151件、船員死亡26人。",
      "IMOに12月2日のGLASGOW損傷を追加。攻撃手段や主体は推定しません。通航数は原油輸送量や安全保証ではありません。"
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
    "dates": "基準12月4日09:00 KST。為替・原油12月3日、Singapore民間評価12月2日、IATA11月27日週、EIA同週12月2日発表、IMO12月3日累計、Windward12月2〜3日18Z。IMO・民間評価の基準時刻前の正確な公開状態は未確認。",
    "question": "市場値の観測日はいつですか？",
    "risk": "為替・原油は下落、民間航空燃料評価は上昇しました。海上リスクも残り、1月国際線の引下げは未確定です。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示は適用中、1月は算定中です。",
    "jet": [
      "Singapore民間航空燃料評価が上昇",
      "12月2日FOB民間評価140.09 USD/bbl、前回比+4.13(+3.0%)。",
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
    ]
  },
  "zh": {
    "fx": [
      "首尔汇率降至1,321.3韩元",
      "12月3日15:30参考值1,321.3 KRW/USD，较前日−4.9。",
      "日间参考值，并非盘中低点、航司平均汇率或网站换算率。"
    ],
    "oil": [
      "原油结算价下跌",
      "12月3日：2月Brent92.94(−2.39)，1月WTI84.36(−2.63) USD/bbl。",
      "同一合约前日比较。PFL公布−2.5%及−3.0%；不是航油价格。"
    ],
    "iata": [
      "IATA航油周均价下降",
      "截至11月27日当周：全球142.29(−8.1%)、亚太136.41(−6.0%) USD/bbl。",
      "为Platts周均价，并非官方Singapore MOPS计价期均值。"
    ],
    "marine": [
      "观测通行11次；GLASGOW损坏入列",
      "Windward12月2日18时至3日18时UTC：入6、出5。IMO截至12月3日累计151起、船员死亡26人。",
      "IMO新增12月2日GLASGOW损坏记录。不推断武器或责任方。通行次数并非原油运输量或安全保证。"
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
    "dates": "截至12月4日09:00 KST。汇率、原油12月3日；Singapore民间评价12月2日；IATA11月27日周；EIA同周12月2日发布；IMO12月3日累计；Windward12月2日至3日18Z。IMO与民间评价在截止前的准确发布状态未核实。",
    "question": "市场数据对应什么观测日期？",
    "risk": "汇率、原油下跌，民间航油评价上升，信号不一且海上风险仍存，1月国际线降费尚未确定。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告正在适用，1月仍在计价期。",
    "jet": [
      "Singapore民间航油评价上升",
      "12月2日民间FOB评价140.09 USD/bbl，较前次+4.13(+3.0%)。",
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
    ]
  },
  "fr": {
    "fx": [
      "Change à Séoul : baisse à 1 321,3 KRW",
      "Référence du 3 décembre à 15h30 : 1 321,3 KRW/USD, −4,9.",
      "Référence de jour, ni plus bas intrajournalier, ni moyenne de compagnie, ni conversion du site."
    ],
    "oil": [
      "Baisse des règlements pétroliers",
      "3 décembre : Brent février 92,94 (−2,39), WTI janvier 84,36 (−2,63) USD/bbl.",
      "Mêmes échéances comparées. PFL publie −2,5 %/−3,0 % ; ce ne sont pas des prix du kérosène."
    ],
    "iata": [
      "Baisse des moyennes hebdomadaires IATA",
      "Semaine au 27 novembre : monde 142,29 (−8,1 %), Asie/Océanie 136,41 (−6,0 %) USD/bbl.",
      "Moyennes Platts hebdomadaires, pas la moyenne officielle MOPS de calcul."
    ],
    "marine": [
      "Onze passages observés ; dommages au GLASGOW inscrits",
      "Windward du 2 décembre 18h au 3 décembre 18h UTC : 6 entrées/5 sorties. IMO au 3 décembre : 151 incidents cumulés, 26 décès.",
      "IMO ajoute les dommages du 2 décembre au GLASGOW. Arme et responsabilité non déduites. Les passages ne prouvent ni volume pétrolier ni sécurité."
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
    "dates": "Référence : 4 décembre 09h00 KST. Change/pétrole le 3 ; Singapore privé le 2 ; IATA semaine au 27 novembre ; EIA même semaine publié le 2 ; IMO cumul au 3 ; Windward du 2 au 3 décembre 18Z. Disponibilité exacte avant le seuil des révisions IMO/privées non vérifiée.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Change et brut baissent, mais l’évaluation privée du kérosène monte. Signaux divergents et risques maritimes persistants : baisse internationale de janvier non confirmée.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Avis de décembre applicables ; janvier en cours de calcul.",
    "jet": [
      "Hausse de l’évaluation privée Singapore",
      "Évaluation FOB du 2 décembre : 140,09 USD/bbl, +4,13 (+3,0 %).",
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
    ]
  },
  "de": {
    "fx": [
      "Seoul-Devisenkurs sinkt auf 1.321,3 KRW",
      "Referenz am 3. Dezember um 15:30: 1.321,3 KRW/USD, −4,9.",
      "Tagesreferenz, kein Tagestief, Airline-Durchschnitt oder Website-Umrechnungskurs."
    ],
    "oil": [
      "Ölabrechnungen fallen",
      "3. Dezember: Februar-Brent 92,94 (−2,39), Januar-WTI 84,36 (−2,63) USD/bbl.",
      "Gleiche Kontrakte verglichen. PFL meldet −2,5 %/−3,0 %; keine Kerosinpreise."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel gesunken",
      "Woche bis 27. November: weltweit 142,29 (−8,1 %), Asien/Ozeanien 136,41 (−6,0 %) USD/bbl.",
      "Platts-Wochenmittel, kein offizielles MOPS-Berechnungsperiodenmittel."
    ],
    "marine": [
      "Elf Passagen; GLASGOW-Schaden aufgenommen",
      "Windward 2. Dezember 18 bis 3. Dezember 18 Uhr UTC: 6 einwärts/5 auswärts. IMO zum 3. Dezember: 151 Vorfälle, 26 Tote kumuliert.",
      "IMO ergänzt GLASGOW-Schaden vom 2. Dezember. Waffe und Verantwortliche nicht abgeleitet. Passagen belegen weder Ölvolumen noch Sicherheit."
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
    "dates": "Stichtag 4. Dezember 09:00 KST. FX/Öl vom 3.; private Singapore-Bewertung vom 2.; IATA Woche bis 27. November; EIA gleiche Woche am 2. veröffentlicht; IMO kumuliert zum 3.; Windward 2.–3. Dezember 18Z. Exakte Veröffentlichung vor dem Stichtag für IMO/private Bewertung ungeprüft.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "FX und Rohöl fallen, die private Kerosinbewertung steigt. Unterschiedliche Signale und anhaltende Seerisiken: internationale Januarsenkung unbestätigt.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten; Januar wird berechnet.",
    "jet": [
      "Private Singapore-Kerosinbewertung steigt",
      "FOB-Bewertung vom 2. Dezember: 140,09 USD/bbl, +4,13 (+3,0 %).",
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
    ]
  }
};
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL / Schneider',n.crudeSourceUrl,null,'2026-12-03'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-12-02'],['marine','IMO / Windward',n.imoSourceUrl,null,'IMO 2026-12-03; GLASGOW event 2026-12-02; Windward 2026-12-02T18Z/2026-12-03T18Z'],['stocks','Reuters / Offshore Engineer',n.singaporeStocksSourceUrl,null,'week ending 2026-12-02']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 140.09 (2026-12-02) | IATA 142.29 / Asia & Oceania 136.41 (2026-11-27) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,321.3 KRW/USD (2026-12-03 15:30 KST; −4.9)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 92.94 (−2.39) / WTI Jan27 84.36 (−2.63) USD/bbl · 2026-12-03';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 151 / 26 · 2026-12-03 | Windward 11 (6 / 5) · 2026-12-02 18Z → 12-03 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','hold','down','down','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.windwardSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261204-'+d[0],category:d[0]==='rs'?'airline':['marine','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-04',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||(d[0]==='jet'?'2026-12-02':'2026-12-03'),sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='stocks'?'Reuters_republication_checked; official_raw_dataset_not_obtained':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261204-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
