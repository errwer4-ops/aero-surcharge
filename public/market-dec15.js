/* December15: dated observations, separate January official calculation. */
(function(){'use strict';var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261215;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,322.3원으로 하락",
      "12/14 15:30 기준 1,322.3 KRW/USD. 12/11의 1,327.7원과 비교하면 5.4원 하락입니다.",
      "연합뉴스의 두 날짜 기준값으로 계산했습니다. 장중·야간·항공사 산정평균·사이트 환산율과 구분합니다."
    ],
    "oil": [
      "원유 소폭 반등: Brent 84.78·WTI 77.52달러",
      "12/14 정산: Brent 2월물 84.78(+0.01), WTI 1월물 77.52(+0.32) USD/bbl.",
      "PFL 정산표와 Schneider 계약값을 대조했습니다. 원유 선물이며 항공유 가격이나 다음 달 요율은 아닙니다."
    ],
    "iata": [
      "IATA 주간 항공유 평균 하락",
      "12/11 종료 주간 세계 평균 130.86 USD/bbl(전주 대비 −9.5%), 아시아·오세아니아 127.14(−7.1%).",
      "지역별 주간평균입니다. Singapore 일일 평가나 항공사 공식 MOPS 산정평균과 다릅니다."
    ],
    "marine": [
      "IMO 사고 누계 160건, 사망 27명",
      "IMO 12/14 기준 중동 누계. 새로 확인한 목록에는 12/13 AL SIDDEEQ와 12/11 CAPTAIN LEON 손상이 표시됩니다.",
      "누계 증가를 하루 새 공격 3건으로 해석하지 않습니다. Windward 통항 추정은 12/10 18Z~12/11 18Z의 6건(입4·출2)으로 남아 있으며 원유 흐름·안전 회복과 별개입니다."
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
    "dates": "12/15 09:00 KST 기준. 환율·원유 12/14, IATA 12/11 종료 주간, Singapore 민간평가 12/11. IMO 12/14 목록·사건일 12/13 및 12/11, Windward 12/10~11 18Z. 확인일과 관측일은 다릅니다.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "항공유 주간평균과 환율은 하락했지만 원유는 소폭 반등했고 해상 위험도 남아 있습니다. 1월 인하·절감액은 미확정입니다. 일정이 정해졌다면 같은 조건의 항공권 총액부터 비교하세요.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 현재 적용 중입니다. 1월 참고 산정기간은 오늘(12/15)까지이며 공식 평균·단계·금액은 미확인입니다.",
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
      "Seoul FX falls to KRW 1,322.3",
      "14 Dec, 15:30 KST: 1,322.3 KRW/USD, down 5.4 from 1,327.7 on 11 Dec.",
      "Calculated from two Yonhap daytime references; not intraday, overnight, airline averages or website conversion rates."
    ],
    "oil": [
      "Small crude rebound: Brent 84.78, WTI 77.52",
      "14 Dec settlements: February Brent 84.78 (+0.01), January WTI 77.52 (+0.32) USD/bbl.",
      "PFL settlements checked against Schneider contracts. Crude futures, not jet fuel or next-month surcharges."
    ],
    "iata": [
      "IATA weekly jet fuel averages fall",
      "Week ending 11 Dec: global 130.86 USD/bbl (−9.5% weekly), Asia & Oceania 127.14 (−7.1%).",
      "Regional weekly averages, distinct from Singapore daily assessments and official airline MOPS calculation averages."
    ],
    "marine": [
      "IMO cumulative total: 160 incidents, 27 fatalities",
      "IMO list as at 14 Dec includes newly reviewed damage entries for AL SIDDEEQ on 13 Dec and CAPTAIN LEON on 11 Dec.",
      "The increase does not establish three attacks in one day. Windward remains at 6 estimated crossings (4 in/2 out), 10 Dec 18Z–11 Dec 18Z, separate from oil flows or restored safety."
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
    "dates": "Cutoff 15 Dec 09:00 KST. FX/crude 14 Dec; IATA week ending 11 Dec; private Singapore assessment 11 Dec. IMO list 14 Dec, events 13 and 11 Dec; Windward 10–11 Dec 18Z. Retrieval and observation dates differ.",
    "question": "When were the market values observed?",
    "risk": "Weekly jet averages and FX fell, but crude edged up and maritime risks remain. January cuts and savings are unconfirmed. With fixed plans, compare total fares under the same conditions.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices currently apply. The January reference window runs through today, 15 Dec; official averages, stages and amounts remain unverified.",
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
      "ソウル為替は1,322.3ウォンへ下落",
      "12月14日15:30 KST：1,322.3 KRW/USD。11日の1,327.7から5.4下落。",
      "聯合ニュースの2日分の日中基準値で計算。場中・夜間・航空会社平均・サイト換算レートとは区別します。"
    ],
    "oil": [
      "原油は小幅反発：Brent 84.78、WTI 77.52",
      "12月14日清算：2月Brent 84.78(+0.01)、1月WTI 77.52(+0.32) USD/bbl。",
      "PFL清算表とSchneider契約値を照合。原油先物であり航空燃料や翌月料金ではありません。"
    ],
    "iata": [
      "IATA航空燃料の週間平均が下落",
      "12月11日終了週：世界130.86 USD/bbl(前週比−9.5%)、アジア・オセアニア127.14(−7.1%)。",
      "地域別週間平均です。Singaporeの日次評価や航空会社の公式MOPS算定平均とは異なります。"
    ],
    "marine": [
      "IMO累計：事故160件・死者27人",
      "12月14日付の中東リスト。新たに確認した損傷記録は13日のAL SIDDEEQと11日のCAPTAIN LEON。",
      "累計増を1日の攻撃3件と解釈しません。Windward通航推定は10日18Z～11日18Zの6件(入4・出2)のまま。原油流量や安全回復とは別です。"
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
    "dates": "基準12月15日09:00 KST。為替・原油14日、IATA11日終了週、Singapore民間評価11日。IMO14日付・事件日13日と11日、Windward10～11日18Z。確認日と観測日は異なります。",
    "question": "市場値の観測日はいつですか？",
    "risk": "航空燃料の週間平均と為替は下落しましたが、原油は小幅反発し海上リスクも残ります。1月の値下げや節約額は未確定です。日程が決まっていれば同条件の航空券総額を比較してください。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示が現在適用中です。1月の参考算定期間は本日12月15日まで。公式平均・段階・金額は未確認です。",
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
      "首尔汇率降至1,322.3韩元",
      "12月14日15:30 KST：1,322.3 KRW/USD，较11日1,327.7下降5.4。",
      "依据韩联社两天的日间参考值计算，不是盘中、夜间、航司均价或网站换算率。"
    ],
    "oil": [
      "原油小幅反弹：Brent 84.78、WTI 77.52",
      "12月14日结算：2月Brent 84.78(+0.01)，1月WTI 77.52(+0.32) USD/bbl。",
      "核对PFL结算表与Schneider合约值。原油期货不是航油价格或下月附加费。"
    ],
    "iata": [
      "IATA航油周均价下降",
      "截至12月11日一周：全球130.86 USD/bbl(环比−9.5%)，亚太127.14(−7.1%)。",
      "地区周均价，区别于Singapore每日评估和航司官方MOPS计费均价。"
    ],
    "marine": [
      "IMO累计160起事故、27人死亡",
      "IMO截至12月14日的中东名单，新核对的受损记录为13日AL SIDDEEQ和11日CAPTAIN LEON。",
      "累计增加不等于一天发生3次袭击。Windward仍为10日18Z至11日18Z估计通航6次(入4、出2)，与原油流量及安全恢复不同。"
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
    "dates": "截至12月15日09:00 KST。汇率、原油14日；IATA11日当周；Singapore民间评估11日。IMO14日名单、事件13日及11日；Windward10～11日18Z。核对日与观察日不同。",
    "question": "市场数据对应什么观测日期？",
    "risk": "航油周均价和汇率下降，但原油小幅反弹，海上风险仍存。1月降费和节省金额未定。行程已定时先比较相同条件的机票总价。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告目前适用。1月参考计费区间截至今天12月15日，官方均价、档位及金额仍未核实。",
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
      "Le change de Séoul baisse à 1 322,3 KRW",
      "14 décembre, 15 h 30 KST : 1 322,3 KRW/USD, soit −5,4 par rapport aux 1 327,7 du 11.",
      "Calcul entre deux références de journée Yonhap, distinctes des cours intrajournaliers, nocturnes, moyennes aériennes et taux du site."
    ],
    "oil": [
      "Léger rebond du brut : Brent 84,78, WTI 77,52",
      "Règlements du 14 décembre : Brent février 84,78 (+0,01), WTI janvier 77,52 (+0,32) USD/bbl.",
      "PFL comparé aux contrats Schneider. Contrats de brut, ni kérosène ni surcharge du mois suivant."
    ],
    "iata": [
      "Baisse des moyennes hebdomadaires IATA",
      "Semaine au 11 décembre : monde 130,86 USD/bbl (−9,5 %), Asie-Océanie 127,14 (−7,1 %).",
      "Moyennes régionales hebdomadaires, distinctes des évaluations quotidiennes Singapore et des moyennes MOPS officielles des compagnies."
    ],
    "marine": [
      "OMI : cumul de 160 incidents et 27 décès",
      "Liste du 14 décembre : dommages nouvellement examinés sur AL SIDDEEQ le 13 et CAPTAIN LEON le 11.",
      "La hausse du cumul ne signifie pas trois attaques en un jour. Windward reste à 6 passages estimés (4 entrants/2 sortants), du 10 à 18Z au 11 à 18Z, sans prouver un volume pétrolier ou une sécurité rétablie."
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
    "dates": "Référence 15 décembre 09 h KST. Change/brut : 14 ; IATA : semaine au 11 ; Singapore privé : 11. OMI : liste du 14, événements des 13 et 11 ; Windward : 10–11 à 18Z. Dates de consultation et d’observation distinctes.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Les moyennes hebdomadaires du kérosène et le change baissent, mais le brut remonte légèrement et les risques maritimes persistent. Baisse et économies de janvier non confirmées. Dates fixées : comparez les totaux à conditions identiques.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Les avis de décembre s’appliquent. La période de référence de janvier se termine aujourd’hui, le 15 décembre ; moyennes, paliers et montants officiels non vérifiés.",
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
      "Seoul-Wechselkurs sinkt auf 1.322,3 KRW",
      "14. Dezember, 15:30 KST: 1.322,3 KRW/USD, −5,4 gegenüber 1.327,7 am 11.",
      "Aus zwei Yonhap-Tagesreferenzen berechnet; keine Intraday-, Nacht-, Airline-Durchschnitts- oder Website-Umrechnungskurse."
    ],
    "oil": [
      "Kleine Rohölerholung: Brent 84,78, WTI 77,52",
      "Abrechnung 14. Dezember: Februar-Brent 84,78 (+0,01), Januar-WTI 77,52 (+0,32) USD/bbl.",
      "PFL mit Schneider-Kontrakten abgeglichen. Rohölfutures, keine Kerosinpreise oder Zuschläge des Folgemonats."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel sinken",
      "Woche bis 11. Dezember: weltweit 130,86 USD/bbl (−9,5 %), Asien/Ozeanien 127,14 (−7,1 %).",
      "Regionale Wochenmittel, getrennt von täglichen Singapore-Bewertungen und offiziellen MOPS-Berechnungsmitteln der Airlines."
    ],
    "marine": [
      "IMO: kumuliert 160 Vorfälle, 27 Tote",
      "Liste zum 14. Dezember: neu geprüfte Schadenseinträge für AL SIDDEEQ am 13. und CAPTAIN LEON am 11.",
      "Der Anstieg belegt nicht drei Angriffe an einem Tag. Windward bleibt bei 6 geschätzten Passagen (4 ein/2 aus), 10. bis 11. Dezember jeweils 18Z; kein Beleg für Ölvolumen oder wiederhergestellte Sicherheit."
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
    "dates": "Stichtag 15. Dezember 09:00 KST. FX/Öl: 14.; IATA-Woche bis 11.; Singapore privat: 11. IMO-Liste: 14., Ereignisse: 13. und 11.; Windward: 10.–11. jeweils 18Z. Abruf- und Beobachtungsdatum getrennt.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Kerosinwochenmittel und Wechselkurs sinken, doch Rohöl erholt sich leicht und Seerisiken bleiben. Januarsenkungen und Einsparungen sind unbestätigt. Bei festen Reisedaten Gesamtpreise unter gleichen Bedingungen vergleichen.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten. Der Januar-Referenzzeitraum läuft bis heute, 15. Dezember; offizielle Mittelwerte, Stufen und Beträge sind ungeprüft.",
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
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL / Schneider',n.crudeSourceUrl,null,'2026-12-14 settlement'],['iata','IATA',n.iataJetFuelTableSourceUrl,null,'week ending 2026-12-11'],['marine','IMO / Windward',n.imoSourceUrl,null,'IMO as at 2026-12-14; incidents 2026-12-13 and 2026-12-11; Windward 2026-12-10T18Z to 2026-12-11T18Z']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 119.71 (2026-12-11) | IATA 130.86 / Asia & Oceania 127.14 (2026-12-11) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,322.3 KRW/USD (2026-12-14 15:30 KST; −5.4)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 84.78 (+0.01) / WTI Jan27 77.52 (+0.32) USD/bbl · 2026-12-14';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 160 / 27 · 2026-12-14 | Windward 6 (4 / 2) · 2026-12-10 18Z → 12-11 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.bookingDescription=b.booking;p.officialDesc=b.booking;p.surface=Object.assign({},p.surface,{'aff.myrealtrip.desc':b.booking,'fore.myrealtrip.desc':b.booking,'news.officialDesc':b.booking});
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','down','down','up','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.windwardSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='fx'?[n.fxPreviousDaySourceUrl]:d[0]==='eia'?[n.eiaJetInventorySeriesSourceUrl,n.eiaCommercialCrudeInventorySourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261215-'+d[0],category:d[0]==='rs'?'airline':['marine','eia','iea','outlook','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-15',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||(d[0]==='iata'?'2026-12-14':'2026-12-14'),sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='stocks'?'Reuters_republication_checked; official_raw_dataset_not_obtained':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261215-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
