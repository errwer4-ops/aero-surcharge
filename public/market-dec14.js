/* December14: dated observations, separate January official calculation. */
(function(){'use strict';var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261214;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,327.7원으로 상승",
      "12/11 15:30 기준 1,327.7 KRW/USD, 전 거래일 대비 +6.5원.",
      "서울 주간 기준값입니다. 장중·야간·항공사 평균환율·사이트 환산율과 구분합니다."
    ],
    "oil": [
      "원유 하락: Brent 84.77·WTI 77.20달러",
      "12/11 Brent 2월물 84.77(−5.41), WTI 1월물 77.20(−4.71) USD/bbl 정산.",
      "PFL 정산표와 Schneider 계약별 값을 대조했습니다. 새 거래일 장중값이나 항공유 가격이 아닙니다."
    ],
    "iata": [
      "IATA 주간 항공유 평균 상승",
      "12/4 종료 주간 세계 144.61(+1.6%), 아시아·오세아니아 136.82(+0.3%) USD/bbl.",
      "Platts 주간평균입니다. 공식 Singapore MOPS 산정평균이나 1월 확정 요율이 아닙니다."
    ],
    "marine": [
      "해상 통항과 사고 누계는 따로 확인",
      "Windward 12/10 18Z~12/11 18Z 통항 추정 6건(입항 4·출항 2, dark 2). IMO 12/11 기준 누계 사고 157건·사망 27명.",
      "통항은 제공자 추정이며 원유량·안전 회복을 뜻하지 않습니다. IMO 최신 표시 사건은 12/7이며 누계 증가를 새 공격으로 해석하지 않습니다."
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
    "dates": "12/14 09:00 KST 기준. 환율·원유·Singapore 민간평가 12/11, IATA 12/4 종료 주간. IMO 12/11 기준 목록, Windward 12/10~11 18Z. IEA 12/11 발표·11월 관측, EIA 12/9 발표·12/4 종료 주간.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "항공유 민간평가와 원유는 하락했지만 환율 상승과 해상 위험이 남아 있습니다. 1월 인하나 절감액은 아직 확정할 수 없습니다. 일정이 정해졌다면 같은 조건의 항공권 총액부터 비교하세요.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 적용 중이며 1월은 산정 중입니다.",
    "jet": [
      "Singapore 항공유 민간평가 하락",
      "12/11 FOB 평가 119.71 USD/bbl, 직전 12/10 대비 −5.73(−4.6%, 제공자 표기).",
      "CommodityScope 평가, 신뢰도 medium·범위 119.22~120.19. 공식 MOPS·산정평균·체결 종가가 아니며 최초 공개시각은 미제공입니다."
    ],
    "eia": [
      "미국 항공유 재고 감소, 원유 재고는 증가",
      "EIA 12/9 발표·12/4 종료 주간: 항공유 재고 4,362만 배럴, 전주 대비 181만1천 배럴 감소.",
      "같은 주 상업 원유 재고(SPR 제외)는 약 240만 배럴 증가했습니다. 미국 재고를 Singapore 가격이나 한국 항공사 요율로 환산하지 않습니다."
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
    "booking": "공식 공지의 적용 기간·통화·노선 조건을 확인한 뒤, 같은 일정의 항공권 총액과 수하물·변경·환불 조건을 비교하세요.",
    "outlook": [
      "IATA: 2027년에도 높은 연료비 가정",
      "12/8 발표한 2027년 연간 전망의 평균가격 가정은 Brent 102, 항공유 162 USD/bbl입니다.",
      "연간 전망의 가정이며 현재 가격·주간 항공유 평균·1월 공식 MOPS 또는 확정 할증료가 아닙니다. 일일 하락만으로 다음 달 인하를 단정할 수 없습니다."
    ],
    "iea": [
      "IEA: 11월 공급 감소",
      "12/11 보고서의 11월 세계 공급 추정은 103.1 million b/d, 전월 대비 −2.3.",
      "월간 공급 추정이며 오늘의 통항·선박안전·1월 할증료를 뜻하지 않습니다."
    ]
  },
  "en": {
    "fx": [
      "Seoul FX rises to KRW 1,327.7",
      "11 Dec, 15:30 KST: 1,327.7 KRW/USD, +6.5 versus the prior session.",
      "Daytime reference, distinct from intraday, overnight, airline averages and website conversion rates."
    ],
    "oil": [
      "Crude falls: Brent 84.77, WTI 77.20",
      "11 Dec settlements: February Brent 84.77 (−5.41), January WTI 77.20 (−4.71) USD/bbl.",
      "PFL settlement table checked against Schneider contract values. Not new-session intraday quotes or jet fuel."
    ],
    "iata": [
      "IATA weekly jet average rises",
      "Week ending 4 Dec: global 144.61 (+1.6%); Asia & Oceania 136.82 (+0.3%) USD/bbl.",
      "Platts weekly averages, not official Singapore MOPS calculation averages or confirmed January tariffs."
    ],
    "marine": [
      "Separate vessel estimates from incident totals",
      "Windward estimates 6 crossings, 4 inbound/2 outbound, including 2 dark, from 10 Dec 18Z to 11 Dec 18Z. IMO as at 11 Dec: 157 incidents/27 fatalities cumulatively.",
      "Provider estimates are not oil volume or restored safety. The newest displayed IMO event remains 7 Dec; a higher cumulative total does not establish a new attack."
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
    "dates": "Cutoff 14 Dec 09:00 KST. FX/crude/private Singapore assessment 11 Dec; IATA week ending 4 Dec. IMO list dated 11 Dec; Windward 10–11 Dec 18Z. IEA released 11 Dec, November observations; EIA released 9 Dec, week ending 4 Dec.",
    "question": "When were the market values observed?",
    "risk": "Private jet assessments and crude fell, but FX rose and maritime risks remain. January cuts or savings are not confirmed. If your plans are fixed, compare total fares under the same conditions.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices apply; January is under assessment.",
    "jet": [
      "Private Singapore jet assessment falls",
      "11 Dec FOB 119.71 USD/bbl, −5.73 (−4.6%, provider-reported) versus 10 Dec.",
      "CommodityScope assessment, medium confidence, range 119.22–120.19. Not official MOPS, a calculation average or traded close; initial publication time unavailable."
    ],
    "eia": [
      "US jet stocks fall while crude stocks build",
      "EIA release 9 Dec, week ending 4 Dec: jet stocks 43.620 million barrels, down 1.811 million week on week.",
      "Commercial crude stocks excluding SPR rose about 2.4 million barrels in the same week. US inventories are not Singapore prices or Korean airline tariffs."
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
    "booking": "Check the official notice’s validity period, currency and route conditions, then compare total fares, baggage, change and refund terms for the same itinerary.",
    "outlook": [
      "IATA assumes high fuel costs in 2027",
      "The annual 2027 outlook released 8 Dec assumes average Brent of 102 and jet fuel of 162 USD/bbl.",
      "Annual assumptions, not current prices, weekly jet averages, January official MOPS or confirmed surcharges. A daily decline does not establish a cut next month."
    ],
    "iea": [
      "IEA estimates lower November supply",
      "The 11 Dec report estimates November global supply at 103.1 million b/d, down 2.3 monthly.",
      "Monthly supply, not today’s crossings, safety or January surcharges."
    ]
  },
  "ja": {
    "fx": [
      "ソウル為替は1,327.7ウォンへ上昇",
      "12月11日15:30 KST：1,327.7 KRW/USD、前営業日比+6.5。",
      "日中基準値です。場中・夜間・航空会社平均・サイト換算レートとは区別します。"
    ],
    "oil": [
      "原油下落：Brent 84.77、WTI 77.20",
      "12月11日清算値：2月Brent 84.77(−5.41)、1月WTI 77.20(−4.71) USD/bbl。",
      "PFL清算表とSchneider契約値を照合。新取引日の場中価格や航空燃料ではありません。"
    ],
    "iata": [
      "IATA週間航空燃料平均が上昇",
      "12月4日終了週：世界144.61(+1.6%)、アジア・オセアニア136.82(+0.3%) USD/bbl。",
      "Platts週間平均であり、公式Singapore MOPS算定平均や1月確定料金ではありません。"
    ],
    "marine": [
      "通航推定と事故累計は別に確認",
      "Windward推定：12月10日18Z～11日18Zに6件(入航4・出航2、dark2)。IMOの11日付累計は事故157件・死者27人。",
      "提供者推定は原油量や安全回復を示しません。IMOの最新表示事件は7日で、累計増は新たな攻撃を意味しません。"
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
    "dates": "基準12月14日09:00 KST。為替・原油・Singapore民間評価11日、IATA4日終了週。IMO11日付、Windward10～11日18Z。IEA11日発表・11月観測、EIA9日発表・4日終了週。",
    "question": "市場値の観測日はいつですか？",
    "risk": "航空燃料の民間評価と原油は下落しましたが、為替上昇と海上リスクは残ります。1月の値下げや節約額は未確定です。日程が決まっていれば同じ条件の航空券総額を比較してください。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示は適用中、1月は算定中です。",
    "jet": [
      "Singapore航空燃料の民間評価が下落",
      "12月11日FOB 119.71 USD/bbl、10日比−5.73(−4.6%、提供者表記)。",
      "CommodityScope評価、信頼度medium、範囲119.22～120.19。公式MOPS・算定平均・約定終値ではなく、最初の公開時刻は不明です。"
    ],
    "eia": [
      "米国航空燃料在庫は減少、原油は増加",
      "EIA 12月9日公表・4日終了週：航空燃料在庫4,362万バレル、前週比181万1千バレル減。",
      "同じ週の商業原油在庫(SPR除く)は約240万バレル増加。米国在庫はSingapore価格や韓国航空会社の料金ではありません。"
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
    "booking": "公式告知の適用期間・通貨・路線条件を確認し、同じ旅程の航空券総額と手荷物・変更・払戻条件を比較してください。",
    "outlook": [
      "IATA：2027年も高い燃料費を想定",
      "12月8日公表の2027年年間見通しは平均Brent 102、航空燃料162 USD/bblを想定。",
      "年間の想定であり、現在価格・週平均・1月公式MOPSや確定料金ではありません。日次下落だけで翌月の値下げは判断できません。"
    ],
    "iea": [
      "IEA：11月の供給減少",
      "12月11日報告の11月世界供給推定は日量103.1百万バレル、前月比−2.3。",
      "月間供給であり、今日の通航・安全・1月料金ではありません。"
    ]
  },
  "zh": {
    "fx": [
      "首尔汇率升至1,327.7韩元",
      "12月11日15:30 KST：1,327.7 KRW/USD，较前一交易日+6.5。",
      "日间参考值，区别于盘中、夜间、航司平均及网站换算率。"
    ],
    "oil": [
      "原油下跌：Brent 84.77、WTI 77.20",
      "12月11日结算：2月Brent 84.77(−5.41)，1月WTI 77.20(−4.71) USD/bbl。",
      "PFL结算表与Schneider合约值核对。不是新交易时段盘中价或航油价格。"
    ],
    "iata": [
      "IATA航油周均价上涨",
      "截至12月4日一周：全球144.61(+1.6%)，亚洲及大洋洲136.82(+0.3%) USD/bbl。",
      "Platts周均价，不是官方Singapore MOPS计费期间均价或1月确定费率。"
    ],
    "marine": [
      "区分通航估计与事故累计",
      "Windward估计12月10日18Z至11日18Z通航6次(入4、出2，其中dark2)。IMO截至11日累计157起事故、27人死亡。",
      "提供方估计不是原油流量或安全恢复证明。IMO最新显示事件仍为7日，累计增加不等于新袭击。"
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
    "dates": "截至12月14日09:00 KST。汇率、原油、Singapore民间评估11日；IATA4日当周。IMO11日列表，Windward10～11日18Z。IEA11日发布、11月观察；EIA9日发布、4日当周。",
    "question": "市场数据对应什么观测日期？",
    "risk": "航油民间评估和原油下跌，但汇率上涨与海上风险仍存。1月降费和节省金额尚未确定。行程已定时，先比较同等条件的机票总价。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告正在适用，1月仍在计价期。",
    "jet": [
      "Singapore航油民间评估下跌",
      "12月11日FOB 119.71 USD/bbl，较10日−5.73(−4.6%，提供方标注)。",
      "CommodityScope评估，置信度medium，范围119.22～120.19。不是官方MOPS、计费均价或成交收盘价；首次发布时间未知。"
    ],
    "eia": [
      "美国航油库存减少，原油库存增加",
      "EIA于12月9日发布：截至4日当周航油库存4,362万桶，较前周减少181.1万桶。",
      "同周商业原油库存(不含SPR)增加约240万桶。美国库存不能直接换算为Singapore价格或韩国航司费率。"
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
    "booking": "核对官方公告的适用期、币种与航线条件，再比较同一行程的机票总价、行李、改签和退款条件。",
    "outlook": [
      "IATA：2027年燃料成本仍将偏高",
      "12月8日发布的2027年年度展望假设Brent均价102、航油均价162 USD/bbl。",
      "这是全年假设，不是当前价格、周均价、1月官方MOPS或已确定的附加费。单日下跌不能确定下月降费。"
    ],
    "iea": [
      "IEA：11月供应下降",
      "12月11日报告估计11月全球供应为103.1百万桶/日，环比−2.3。",
      "月度供应不是今日通航、安全状况或1月附加费。"
    ]
  },
  "fr": {
    "fx": [
      "Le change de Séoul monte à 1 327,7 KRW",
      "11 décembre, 15 h 30 KST : 1 327,7 KRW/USD, +6,5 sur la séance précédente.",
      "Référence de journée, distincte des cours intrajournaliers, nocturnes, moyennes aériennes et taux du site."
    ],
    "oil": [
      "Le brut baisse : Brent 84,77, WTI 77,20",
      "Règlements du 11 décembre : Brent février 84,77 (−5,41), WTI janvier 77,20 (−4,71) USD/bbl.",
      "Table PFL comparée aux contrats Schneider. Ni cours de nouvelle séance ni kérosène."
    ],
    "iata": [
      "Hausse du kérosène hebdomadaire IATA",
      "Semaine au 4 décembre : monde 144,61 (+1,6 %), Asie-Océanie 136,82 (+0,3 %) USD/bbl.",
      "Moyennes hebdomadaires Platts, pas de moyenne MOPS officielle de calcul ni de tarif confirmé pour janvier."
    ],
    "marine": [
      "Distinguer passages estimés et cumul des incidents",
      "Windward estime 6 passages, 4 entrants/2 sortants, dont 2 dark, du 10 décembre 18Z au 11 décembre 18Z. OMI au 11 : cumul de 157 incidents et 27 décès.",
      "Estimations du fournisseur, ni volume pétrolier ni sécurité rétablie. Dernier événement affiché par l’OMI : 7 décembre. Un cumul accru ne prouve pas une nouvelle attaque."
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
    "dates": "Référence 14 décembre 09 h KST. Change/brut/Singapore privé : 11 ; IATA : semaine au 4. OMI : 11 ; Windward : 10–11 décembre 18Z. AIE publiée le 11, observations de novembre ; EIA publiée le 9, semaine au 4.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Les évaluations privées du kérosène et le brut baissent, mais le change monte et les risques maritimes persistent. Ni baisse ni économies de janvier confirmées. Dates fixées : comparez le total à conditions identiques.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Avis de décembre applicables ; janvier en cours de calcul.",
    "jet": [
      "Baisse de l’évaluation privée du kérosène Singapore",
      "11 décembre : FOB 119,71 USD/bbl, −5,73 (−4,6 %, fournisseur) par rapport au 10.",
      "CommodityScope, confiance medium, plage 119,22–120,19. Ni MOPS officiel, moyenne de calcul ou clôture négociée ; heure initiale inconnue."
    ],
    "eia": [
      "Stocks américains de kérosène en baisse, brut en hausse",
      "EIA publiée le 9 décembre, semaine au 4 : kérosène 43,620 millions de barils, baisse hebdomadaire de 1,811 million.",
      "Le brut commercial hors SPR augmente d’environ 2,4 millions de barils sur la même semaine. Ces stocks ne sont ni des prix Singapore ni des tarifs aériens coréens."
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
    "booking": "Vérifiez la période, la devise et les conditions de trajet de l’avis officiel, puis comparez prix total, bagages, modifications et remboursement pour le même itinéraire.",
    "outlook": [
      "IATA prévoit des coûts de carburant élevés en 2027",
      "Les hypothèses annuelles 2027 publiées le 8 décembre sont de 102 USD/bbl pour le Brent et 162 pour le kérosène.",
      "Hypothèses annuelles, ni prix actuels, ni moyennes hebdomadaires, ni MOPS officiel de janvier ou suppléments confirmés. Une baisse quotidienne ne garantit pas celle du mois suivant."
    ],
    "iea": [
      "AIE : baisse de l’offre en novembre",
      "Rapport du 11 décembre : offre mondiale de novembre estimée à 103,1 millions b/j, −2,3 mensuellement.",
      "Ni passages actuels, sécurité, ni surcharge de janvier."
    ]
  },
  "de": {
    "fx": [
      "Seoul-Wechselkurs steigt auf 1.327,7 KRW",
      "11. Dezember, 15:30 KST: 1.327,7 KRW/USD, +6,5 zur vorherigen Sitzung.",
      "Tagesreferenz, getrennt von Intraday-, Nacht-, Airline-Durchschnitts- und Website-Umrechnungskursen."
    ],
    "oil": [
      "Rohöl fällt: Brent 84,77, WTI 77,20",
      "Abrechnung 11. Dezember: Februar-Brent 84,77 (−5,41), Januar-WTI 77,20 (−4,71) USD/bbl.",
      "PFL-Tabelle mit Schneider-Kontrakten abgeglichen. Keine neuen Intraday-Kurse oder Kerosinpreise."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel steigt",
      "Woche bis4. Dezember: weltweit144,61 (+1,6 %), Asien/Ozeanien136,82 (+0,3 %) USD/bbl.",
      "Platts-Wochenmittel, keine offiziellen Singapore-MOPS-Berechnungsdurchschnitte oder bestätigten Januartarife."
    ],
    "marine": [
      "Passagenschätzungen und Vorfallssummen trennen",
      "Windward schätzt 6 Passagen, 4 einwärts/2 auswärts, davon 2 dark, vom 10. Dezember 18Z bis 11. Dezember 18Z. IMO zum 11.: kumuliert 157 Vorfälle und 27 Tote.",
      "Anbieterschätzungen sind weder Ölvolumen noch Sicherheitsbeleg. Jüngstes angezeigtes IMO-Ereignis: 7. Dezember. Höhere Summen belegen keinen neuen Angriff."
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
    "dates": "Stichtag 14. Dezember 09:00 KST. FX/Öl/Singapore privat: 11.; IATA-Woche bis 4. IMO-Liste: 11.; Windward: 10.–11. Dezember 18Z. IEA veröffentlicht am 11., November-Beobachtungen; EIA am 9., Woche bis 4.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Private Kerosinbewertungen und Rohöl fallen, doch Wechselkurs und Seerisiken belasten weiter. Januarsenkungen oder Einsparungen sind unbestätigt. Bei festen Reisedaten Gesamtpreise unter gleichen Bedingungen vergleichen.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten; Januar wird berechnet.",
    "jet": [
      "Private Singapore-Kerosinbewertung fällt",
      "11. Dezember: FOB 119,71 USD/bbl, −5,73 (−4,6 %, Anbieterangabe) gegenüber dem 10.",
      "CommodityScope, Vertrauen medium, Spanne 119,22–120,19. Kein offizieller MOPS, Berechnungsdurchschnitt oder gehandelter Schlusskurs; erste Veröffentlichungszeit unbekannt."
    ],
    "eia": [
      "US-Kerosinbestände sinken, Rohölbestände steigen",
      "EIA-Veröffentlichung 9. Dezember, Woche bis 4.: Kerosin 43,620 Mio. Barrel, wöchentlich −1,811 Mio. Barrel.",
      "Kommerzielle Rohölbestände ohne SPR stiegen in derselben Woche um rund 2,4 Mio. Barrel. US-Bestände sind keine Singapore-Preise oder koreanischen Airline-Tarife."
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
    "booking": "Prüfen Sie Zeitraum, Währung und Streckenbedingungen der offiziellen Mitteilung und vergleichen Sie Gesamtpreis, Gepäck sowie Umbuchungs- und Erstattungsregeln für dieselbe Reise.",
    "outlook": [
      "IATA erwartet 2027 hohe Treibstoffkosten",
      "Der am 8. Dezember veröffentlichte Jahresausblick 2027 unterstellt durchschnittlich 102 USD/bbl für Brent und 162 für Kerosin.",
      "Jahresannahmen, keine aktuellen Preise, Wochenmittel, offiziellen Januar-MOPS oder bestätigten Zuschläge. Ein Tagesrückgang belegt keine Senkung im Folgemonat."
    ],
    "iea": [
      "IEA: Ölangebot im November gesunken",
      "Bericht vom 11. Dezember: November-Angebot geschätzt 103,1 Mio. Barrel/Tag, monatlich −2,3.",
      "Keine heutigen Passagen, Sicherheitsbewertung oder Januar-Zuschläge."
    ]
  }
};
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL / Schneider',n.crudeSourceUrl,null,'2026-12-11 settlement'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-12-11 assessment'],['marine','Windward / IMO',n.windwardSourceUrl,null,'2026-12-10T18:00Z to 2026-12-11T18:00Z; IMO as at 2026-12-11'],['iea','IEA',n.ieaOmrSourceUrl,null,'2026-11 monthly observations']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 119.71 (2026-12-11) | IATA 144.61 / Asia & Oceania 136.82 (2026-12-04) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,327.7 KRW/USD (2026-12-11 15:30 KST; +6.5)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 84.77 (−5.41) / WTI Jan27 77.20 (−4.71) USD/bbl · 2026-12-11';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 157 / 27 · 2026-12-11 | Windward 6 (4 / 2) · 2026-12-10 18Z → 12-11 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.bookingDescription=b.booking;p.officialDesc=b.booking;p.surface=Object.assign({},p.surface,{'aff.myrealtrip.desc':b.booking,'fore.myrealtrip.desc':b.booking,'news.officialDesc':b.booking});
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','down','up','down','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.imoSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='fx'?[n.fxDailyChangeSourceUrl]:d[0]==='eia'?[n.eiaJetInventorySeriesSourceUrl,n.eiaCommercialCrudeInventorySourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261214-'+d[0],category:d[0]==='rs'?'airline':['marine','eia','iea','outlook','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-14',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||'2026-12-11',sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='stocks'?'Reuters_republication_checked; official_raw_dataset_not_obtained':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261214-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
