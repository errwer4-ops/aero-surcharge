/* December16: ended January reference window; dated source observations. */
(function(){'use strict';var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261216;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,344.4원으로 상승",
      "12/15 15:30 기준 1,344.4 KRW/USD, 전일 대비 +22.1원.",
      "연합뉴스의 서울 주간 기준값입니다. 장중·야간·항공사 평균환율·사이트 환산율과 다릅니다."
    ],
    "oil": [
      "원유 하락: Brent 83.17·WTI 76.08달러",
      "12/15 정산: Brent 2월물 83.17(−1.61), WTI 1월물 76.08(−1.44) USD/bbl.",
      "PFL 기사와 Schneider 계약값 대조. 원유 선물이며 항공유·다음 달 요율이 아닙니다."
    ],
    "iata": [
      "IATA 주간 항공유 평균 하락",
      "12/11 종료 주간 세계 평균 130.86 USD/bbl(전주 대비 −9.5%), 아시아·오세아니아 127.14(−7.1%).",
      "지역별 주간평균입니다. Singapore 일일 평가나 항공사 공식 MOPS 산정평균과 다릅니다."
    ],
    "marine": [
      "IMO 누계 163건·27명, 통항 추정 15건",
      "IMO 12/15 목록에 12/14 ACERS·AL KHARSAAH 손상 기록. Windward는 12/14 18Z~15일 18Z 통항 15건(입5·출10, dark 13)을 추정했습니다.",
      "누계 증가를 하루 새 공격 수로 해석하지 않습니다. 통항 추정은 원유량·안전 회복과 별개이며 IMO 수정시각은 미확인입니다."
    ],
    "opec": [
      "사우디 장관, 안보·수출 문제 해소와 쿼터 연계",
      "Reuters 보도: 사우디 에너지 장관은 안보·수출 제약 해결 전 쿼터 설정에 유보적 입장을 밝혔습니다.",
      "당사자 발언입니다. 새로운 OPEC+ 공동 생산량 결정으로 해석하지 않습니다."
    ],
    "rs": [
      "에어서울 12월 공시 추가 확인",
      "한국 출발 KRW 64,200·73,600·91,000·104,400·112,400. 12/1~31 발권분.",
      "원문 목적지 그룹을 유지합니다. 거리 구간이나 왕복 총액을 추정하지 않습니다."
    ],
    "dates": "12/16 09:00 KST 기준. 환율·원유 12/15, Singapore 민간평가 12/14, IATA 12/11 종료 주간. IMO 12/15 목록·사건일 12/14, Windward 12/14~15 18Z. Singapore·IMO 최초 공개시각 미확인, 조회는 기준시각 이후입니다.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "원유·민간 항공유 평가는 내렸지만 환율은 상승했고 해상 위험도 남아 있습니다. 1월 인하·절감액은 미확정입니다. 일정이 정해졌다면 같은 조건의 항공권 총액부터 비교하세요.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 현재 적용 중입니다. 1월 참고 산정기간은 12/15 종료됐으며 공식 평균·단계·금액은 미확인입니다.",
    "jet": [
      "Singapore 민간 항공유 평가 소폭 하락",
      "12/14 FOB 평가 119.59 USD/bbl, 직전 12/11 대비 −0.12(−0.1%).",
      "CommodityScope: 신뢰도 medium, 범위 118.75~120.42. 공식 MOPS·산정평균·거래 종가가 아닙니다. 최초 공개시각은 미확인입니다."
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
    ],
    "status": "1월 단계·금액 미확정 · 공식 공시 확인 대기",
    "basis": "1월 참고 산정기간 2026.11.16~12.15 종료. 공식 평균과 항공사별 공시 확인을 기다리고 있습니다."
  },
  "en": {
    "fx": [
      "Seoul FX rises to KRW 1,344.4",
      "15 Dec, 15:30 KST: 1,344.4 KRW/USD, up 22.1 on the day.",
      "Yonhap daytime reference; not intraday, overnight, airline averages or website conversion rates."
    ],
    "oil": [
      "Crude falls: Brent 83.17, WTI 76.08",
      "15 Dec settlements: February Brent 83.17 (−1.61), January WTI 76.08 (−1.44) USD/bbl.",
      "PFL article checked against Schneider contracts; crude futures, not jet fuel or next-month surcharges."
    ],
    "iata": [
      "IATA weekly jet fuel averages fall",
      "Week ending 11 Dec: global 130.86 USD/bbl (−9.5% weekly), Asia & Oceania 127.14 (−7.1%).",
      "Regional weekly averages, distinct from Singapore daily assessments and official airline MOPS calculation averages."
    ],
    "marine": [
      "IMO: 163 incidents, 27 fatalities; 15 estimated crossings",
      "IMO list dated 15 Dec includes damage to ACERS and AL KHARSAAH on 14 Dec. Windward estimates 15 crossings (5 in/10 out, 13 dark), 14 Dec 18Z–15 Dec 18Z.",
      "Cumulative growth is not a daily attack count. Crossings do not establish oil volume or restored safety; IMO revision time unknown."
    ],
    "opec": [
      "Saudi minister links quotas to security and export constraints",
      "Reuters reports the Saudi energy minister opposed setting quotas before security and export issues are resolved.",
      "Attributed remarks, not a new collective OPEC+ production decision."
    ],
    "rs": [
      "Air Seoul December notice verified",
      "Korea-origin KRW 64,200/73,600/91,000/104,400/112,400; issuance December 1–31.",
      "Preserve published destination groups; no inferred distance bands or round-trip totals."
    ],
    "dates": "Cutoff 16 Dec 09:00 KST. FX/crude: 15 Dec; private Singapore: 14 Dec; IATA week ending 11 Dec. IMO list: 15 Dec, events: 14 Dec; Windward: 14–15 Dec 18Z. Singapore/IMO initial publication clocks unknown; retrieved after cutoff.",
    "question": "When were the market values observed?",
    "risk": "Crude and private jet assessments fell, but FX rose and maritime risks remain. January cuts and savings are unconfirmed. With fixed dates, compare total fares under the same conditions.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices apply. The January reference window ended on 15 Dec; official averages, stages and amounts remain unverified.",
    "jet": [
      "Private Singapore jet assessment edges down",
      "14 Dec FOB assessment: 119.59 USD/bbl, −0.12 (−0.1%) versus 11 Dec.",
      "CommodityScope: medium confidence, range 118.75–120.42. Not official MOPS, a calculation average or traded close; first publication time unknown."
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
    ],
    "status": "January stages and amounts unconfirmed · awaiting official notices",
    "basis": "January reference window: 16 Nov–15 Dec 2026, now ended. Official averages and airline notices await verification."
  },
  "ja": {
    "fx": [
      "ソウル為替は1,344.4ウォンへ上昇",
      "12月15日15:30 KST：1,344.4 KRW/USD、前日比+22.1。",
      "聯合ニュースの日中基準値。場中・夜間・航空会社平均・サイト換算率とは異なります。"
    ],
    "oil": [
      "原油下落：Brent 83.17、WTI 76.08",
      "12月15日清算：2月Brent 83.17(−1.61)、1月WTI 76.08(−1.44) USD/bbl。",
      "PFL記事とSchneider契約値を照合。原油先物であり航空燃料や翌月料金ではありません。"
    ],
    "iata": [
      "IATA航空燃料の週間平均が下落",
      "12月11日終了週：世界130.86 USD/bbl(前週比−9.5%)、アジア・オセアニア127.14(−7.1%)。",
      "地域別週間平均です。Singaporeの日次評価や航空会社の公式MOPS算定平均とは異なります。"
    ],
    "marine": [
      "IMO累計163件・死者27人、通航推定15件",
      "12月15日付リストに14日のACERS・AL KHARSAAH損傷。Windwardは14日18Z～15日18Zに15件(入5・出10、dark13)を推定。",
      "累計増は1日の攻撃数ではありません。通航は原油量・安全回復の証明とは別。IMO更新時刻は不明です。"
    ],
    "opec": [
      "サウジ大臣、割当と安全・輸出制約に言及",
      "Reutersによると、サウジのエネルギー相は安全・輸出問題解決前の割当設定に慎重姿勢。",
      "当事者発言であり、新たなOPEC+共同生産決定ではありません。"
    ],
    "rs": [
      "エアソウル12月公示を確認",
      "韓国発KRW 64,200・73,600・91,000・104,400・112,400。12月1～31日発券。",
      "原文の目的地群を維持。距離区間・往復総額は推定しません。"
    ],
    "dates": "基準12月16日09:00 KST。為替・原油15日、Singapore民間評価14日、IATA11日終了週。IMO15日付・事件14日、Windward14～15日18Z。Singapore・IMO初回公開時刻不明、取得は基準時刻後。",
    "question": "市場値の観測日はいつですか？",
    "risk": "原油と民間航空燃料評価は下落しましたが、為替は上昇し海上リスクも残ります。1月の値下げや節約額は未確定。日程が決まっていれば同条件の航空券総額を比較してください。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示が適用中。1月参考算定期間は12月15日に終了し、公式平均・段階・金額は未確認です。",
    "jet": [
      "Singapore民間航空燃料評価が小幅下落",
      "12月14日FOB評価119.59 USD/bbl、11日比−0.12(−0.1%)。",
      "CommodityScope：信頼度medium、範囲118.75～120.42。公式MOPS・算定平均・取引終値ではなく、初回公開時刻は不明です。"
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
    ],
    "status": "1月の段階・金額は未確定 · 公式告知の確認待ち",
    "basis": "1月参考算定期間2026年11月16日～12月15日は終了。公式平均と航空会社告知の確認待ちです。"
  },
  "zh": {
    "fx": [
      "首尔汇率升至1,344.4韩元",
      "12月15日15:30 KST：1,344.4 KRW/USD，较前日上涨22.1。",
      "韩联社日间参考值，不是盘中、夜间、航司均价或网站换算率。"
    ],
    "oil": [
      "原油下跌：Brent 83.17、WTI 76.08",
      "12月15日结算：2月Brent 83.17(−1.61)，1月WTI 76.08(−1.44) USD/bbl。",
      "核对PFL报道与Schneider合约值。原油期货不是航油或下月附加费。"
    ],
    "iata": [
      "IATA航油周均价下降",
      "截至12月11日一周：全球130.86 USD/bbl(环比−9.5%)，亚太127.14(−7.1%)。",
      "地区周均价，区别于Singapore每日评估和航司官方MOPS计费均价。"
    ],
    "marine": [
      "IMO累计163起、27人死亡，估计通航15次",
      "IMO12月15日名单包含14日ACERS及AL KHARSAAH受损。Windward估计14日18Z至15日18Z通航15次(入5、出10，dark13)。",
      "累计增加不是单日袭击数。通航不等于原油量或安全恢复，IMO更新时间未核实。"
    ],
    "opec": [
      "沙特部长谈安全、出口限制与配额",
      "据Reuters，沙特能源部长对安全和出口问题解决前设定配额持保留态度。",
      "这是当事人表态，不是OPEC+新的集体产量决定。"
    ],
    "rs": [
      "核实首尔航空12月公告",
      "韩国出发KRW 64,200/73,600/91,000/104,400/112,400；12月1日至31日出票。",
      "保留原文目的地分组，不推断距离档位或往返总额。"
    ],
    "dates": "截至12月16日09:00 KST。汇率、原油15日；Singapore民间评估14日；IATA11日当周。IMO15日名单、事件14日；Windward14～15日18Z。Singapore及IMO首次发布时间未核实，查阅在截止时刻后。",
    "question": "市场数据对应什么观测日期？",
    "risk": "原油与民间航油估价下降，但汇率上涨，海上风险仍存。1月降费和节省金额未定。行程已定时先比较相同条件的机票总价。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告正在适用。1月参考计费期间已于12月15日结束，官方均价、档位和金额仍未核实。",
    "jet": [
      "Singapore民间航油估价小幅下降",
      "12月14日FOB评估119.59 USD/bbl，较11日下降0.12(−0.1%)。",
      "CommodityScope：置信度medium，区间118.75～120.42。不是官方MOPS、计费均价或成交收盘价，首次发布时间未核实。"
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
    ],
    "status": "1月档位及金额未定 · 等待核实官方公告",
    "basis": "1月参考计费期间2026年11月16日至12月15日已结束，等待核实官方均价及各航司公告。"
  },
  "fr": {
    "fx": [
      "Le change de Séoul monte à 1 344,4 KRW",
      "15 décembre, 15 h 30 KST : 1 344,4 KRW/USD, +22,1 sur la journée.",
      "Référence de journée Yonhap ; ni cours intrajournalier ou nocturne, ni moyenne aérienne ou taux du site."
    ],
    "oil": [
      "Repli du brut : Brent 83,17, WTI 76,08",
      "Règlements du 15 décembre : Brent février 83,17 (−1,61), WTI janvier 76,08 (−1,44) USD/bbl.",
      "Article PFL comparé aux contrats Schneider. Brut à terme, pas kérosène ni surcharges futures."
    ],
    "iata": [
      "Baisse des moyennes hebdomadaires IATA",
      "Semaine au 11 décembre : monde 130,86 USD/bbl (−9,5 %), Asie-Océanie 127,14 (−7,1 %).",
      "Moyennes régionales hebdomadaires, distinctes des évaluations quotidiennes Singapore et des moyennes MOPS officielles des compagnies."
    ],
    "marine": [
      "OMI : cumul de 163 incidents, 27 décès ; 15 passages estimés",
      "Liste du 15 décembre : dommages du 14 sur ACERS et AL KHARSAAH. Windward estime 15 passages (5 entrants/10 sortants, 13 dark), du 14 à 18Z au 15 à 18Z.",
      "Le cumul n’est pas un nombre d’attaques quotidiennes. Passages, volume pétrolier et sécurité sont distincts ; heure de révision OMI inconnue."
    ],
    "opec": [
      "Le ministre saoudien évoque sécurité, exportations et quotas",
      "Selon Reuters, le ministre saoudien attend la résolution des contraintes de sécurité et d’exportation avant de fixer des quotas.",
      "Déclaration attribuée, pas nouvelle décision collective OPEP+ de production."
    ],
    "rs": [
      "Avis Air Seoul de décembre vérifié",
      "Départ de Corée : KRW 64 200/73 600/91 000/104 400/112 400 ; émission du 1er au 31 décembre.",
      "Groupes de destinations d’origine conservés ; aucune tranche de distance ni somme aller-retour déduite."
    ],
    "dates": "Référence 16 décembre 09 h KST. Change/brut : 15 ; Singapore privé : 14 ; IATA : semaine au 11. OMI : liste du 15, événements du 14 ; Windward : 14–15 à 18Z. Heures initiales Singapore/OMI inconnues ; consultation après la référence.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Le brut et l’évaluation privée du kérosène baissent, mais le change monte et les risques maritimes persistent. Baisse et économies de janvier non confirmées. Dates fixées : comparez les totaux à conditions identiques.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Les avis de décembre s’appliquent. La fenêtre de référence de janvier a pris fin le 15 décembre ; moyennes, paliers et montants officiels non vérifiés.",
    "jet": [
      "Légère baisse de l’évaluation privée Singapore",
      "Évaluation FOB du 14 décembre : 119,59 USD/bbl, −0,12 (−0,1 %) depuis le 11.",
      "CommodityScope : confiance medium, intervalle 118,75–120,42. Ni MOPS officiel, ni moyenne de calcul, ni clôture négociée ; heure initiale inconnue."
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
    ],
    "status": "Janvier : paliers et montants non confirmés · avis officiels attendus",
    "basis": "Fenêtre de référence de janvier achevée : 16 novembre–15 décembre 2026. Moyennes officielles et avis des compagnies à vérifier."
  },
  "de": {
    "fx": [
      "Seoul-Wechselkurs steigt auf 1.344,4 KRW",
      "15. Dezember, 15:30 KST: 1.344,4 KRW/USD, +22,1 zum Vortag.",
      "Yonhap-Tagesreferenz; keine Intraday-, Nacht-, Airline-Durchschnitts- oder Website-Umrechnungskurse."
    ],
    "oil": [
      "Rohöl fällt: Brent 83,17, WTI 76,08",
      "Abrechnung 15. Dezember: Februar-Brent 83,17 (−1,61), Januar-WTI 76,08 (−1,44) USD/bbl.",
      "PFL-Bericht mit Schneider-Kontrakten abgeglichen. Rohölfutures, keine Kerosinpreise oder künftigen Zuschläge."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel sinken",
      "Woche bis 11. Dezember: weltweit 130,86 USD/bbl (−9,5 %), Asien/Ozeanien 127,14 (−7,1 %).",
      "Regionale Wochenmittel, getrennt von täglichen Singapore-Bewertungen und offiziellen MOPS-Berechnungsmitteln der Airlines."
    ],
    "marine": [
      "IMO: kumuliert 163 Vorfälle, 27 Tote; 15 geschätzte Passagen",
      "Liste vom 15. Dezember: Schäden an ACERS und AL KHARSAAH am 14. Windward schätzt 15 Passagen (5 ein/10 aus, 13 dark), 14. bis 15. jeweils 18Z.",
      "Kumulierte Zunahme ist keine tägliche Angriffszahl. Passagen belegen weder Ölvolumen noch Sicherheit; IMO-Änderungszeit unbekannt."
    ],
    "opec": [
      "Saudi-Minister zu Sicherheit, Exporten und Quoten",
      "Laut Reuters will der saudische Energieminister Quoten erst nach Lösung der Sicherheits- und Exportprobleme festlegen.",
      "Zugeschriebene Aussage, kein neuer gemeinsamer OPEC+-Förderbeschluss."
    ],
    "rs": [
      "Air-Seoul-Dezembermitteilung geprüft",
      "Ab Korea: KRW 64.200/73.600/91.000/104.400/112.400; Ausstellung 1.–31. Dezember.",
      "Originale Zielgruppen beibehalten; keine Distanzbänder oder Hin-und-Rückbeträge abgeleitet."
    ],
    "dates": "Stichtag 16. Dezember 09:00 KST. FX/Öl: 15.; Singapore privat: 14.; IATA-Woche bis 11. IMO-Liste: 15., Ereignisse: 14.; Windward: 14.–15. jeweils 18Z. Erstveröffentlichungszeiten Singapore/IMO unbekannt; Abruf nach Stichtag.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Rohöl und private Kerosinbewertung fallen, doch Devisenkurs und Seerisiken bleiben belastend. Januarsenkungen und Einsparungen unbestätigt. Bei festen Reisedaten Gesamtpreise zu gleichen Bedingungen vergleichen.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten. Der Januar-Referenzzeitraum endete am 15. Dezember; offizielle Mittelwerte, Stufen und Beträge bleiben ungeprüft.",
    "jet": [
      "Private Singapore-Kerosinbewertung leicht gesunken",
      "FOB-Bewertung vom 14. Dezember: 119,59 USD/bbl, −0,12 (−0,1 %) gegenüber dem 11.",
      "CommodityScope: Vertrauen medium, Spanne 118,75–120,42. Kein offizieller MOPS, Berechnungsmittel oder gehandelter Schlusskurs; Erstveröffentlichungszeit unbekannt."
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
    ],
    "status": "Januar-Stufen und Beträge unbestätigt · offizielle Mitteilungen ausstehend",
    "basis": "Januar-Referenzzeitraum 16. November–15. Dezember 2026 beendet. Offizielle Mittelwerte und Airline-Mitteilungen noch zu prüfen."
  }
};
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var defs=[['fx','Yonhap',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','PFL / Schneider',n.crudeSourceUrl,null,'2026-12-15 settlement'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-12-14 assessment'],['marine','IMO / Windward',n.imoSourceUrl,null,'IMO as at 2026-12-15; events 2026-12-14; Windward 2026-12-14T18Z to 2026-12-15T18Z'],['opec','Reuters / ZAWYA',n.opecMinisterRemarksSourceUrl,n.opecMinisterRemarksPublishedAt,'2026-12-15 report of minister remarks']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 119.59 (2026-12-14) | IATA 130.86 / Asia & Oceania 127.14 (2026-12-11) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,344.4 KRW/USD (2026-12-15 15:30 KST; +22.1)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 83.17 (−1.61) / WTI Jan27 76.08 (−1.44) USD/bbl · 2026-12-15';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 163 / 27 · 2026-12-15 | Windward 15 (5 / 10) · 2026-12-14 18Z → 12-15 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
rows[0][1]=b.status;rows[0][2]=b.basis;p.status=b.status;p.verdict2=b.basis;p.faq=p.faq.map(function(x,i){return i===1?Object.assign({},x,{a:b.basis+' '+b.pending}):x;});
p.bookingDescription=b.booking;p.officialDesc=b.booking;p.surface=Object.assign({},p.surface,{'aff.myrealtrip.desc':b.booking,'fore.myrealtrip.desc':b.booking,'news.officialDesc':b.booking});
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','down','up','down','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,expectation:b.status,basis:b.basis,modifiedAt:n.lastUpdated,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.verdict.line2':b.basis,'news.decisionShort':b.status,'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.windwardSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='fx'?[]:d[0]==='eia'?[n.eiaJetInventorySeriesSourceUrl,n.eiaCommercialCrudeInventorySourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261216-'+d[0],category:d[0]==='rs'?'airline':['marine','eia','iea','outlook','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-16',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||(d[0]==='jet'?null:'2026-12-15'),sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='opec'?'Reuters_ZAWYA_attributed_minister_remarks; not_collective_OPEC_decision':d[0]==='jet'||d[0]==='marine'?'dated_original_read_after_cutoff; initial_publication_clock_unknown':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261216-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
