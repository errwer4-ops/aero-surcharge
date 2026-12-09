/* December9: separate observed prices, assessments and conditional forecasts. */
(function(){'use strict';var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261209;if(!r||!n)return;
var copy={
  "ko": {
    "fx": [
      "서울 환율 1,320.2원으로 반등",
      "12/8 15:30 기준 1,320.2 KRW/USD, 전 거래일 대비 +5.8원.",
      "서울 주간 기준값입니다. 장중·야간·항공사 평균환율·사이트 환산율과 구분합니다."
    ],
    "oil": [
      "원유 선물 정산가 반등",
      "12/8 Brent 2월물 90.75(+0.86, +1.0%), WTI 1월물 82.29(+0.70, +0.9%) USD/bbl.",
      "Reuters 정산 보도와 계약별 Close를 대조했습니다. 재게시 기사 최종 수정시각은 미확인입니다. 항공유·새 거래일 장중값과 구분합니다."
    ],
    "iata": [
      "IATA 주간 항공유 평균 상승",
      "12/4 종료 주간 세계 144.61(+1.6%), 아시아·오세아니아 136.82(+0.3%) USD/bbl.",
      "Platts 주간평균입니다. 공식 Singapore MOPS 산정평균이나 1월 확정 요율이 아닙니다."
    ],
    "marine": [
      "호르무즈 통항 18건 · IMO 손상 기록 추가",
      "Windward12/7 18시~8일18시 UTC: 입항5·출항13, AIS2·dark16. IMO12/8 누계155건·사망26명.",
      "IMO는12/7 UMM SLAL(오만 Khasab 북동쪽9NM) 손상을 등재했습니다. 공격 주체·수단을 추정하지 않으며 통항 수는 원유 물동량·안전 보장이 아닙니다."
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
    "dates": "12/9 09:00 KST 기준. 환율·원유12/8, Singapore 민간평가12/7, IATA12/4 종료 주간, Windward12/7~8 18Z, IMO12/8 누계. Singapore·IMO 및 원유 재게시 최종 수정시각은 미확인. EIA12/8 발표·12/3 전망 작성.",
    "question": "시장 자료는 어느 시점의 값인가요?",
    "risk": "Singapore 항공유 민간평가는 내렸지만 환율·원유는 반등했고 해상 위험도 남아 있습니다. 1월 인하를 전제로 기다리기보다 같은 일정의 항공권 총액을 비교하세요.",
    "pending": "1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.",
    "current": "12월 공시는 적용 중이며 1월은 산정 중입니다.",
    "jet": [
      "Singapore 항공유 민간평가 하락",
      "12/7 FOB 평가 130.57 USD/bbl, 직전12/4 대비 −1.14(−0.9%).",
      "CommodityScope 참고평가이며 신뢰도 low, 범위130.01~131.13입니다. 공식 MOPS·산정평균·체결 종가가 아니며 정확한 공개시각은 미제공입니다."
    ],
    "eia": [
      "EIA 12월 전망: 공급 차질과 재고 증가 병존",
      "12/8 발표·12/3 전망 작성: 중동11월 생산 차질 약320만 배럴/일, 세계4분기 재고 증가120만 배럴/일 초과 추정.",
      "EIA는12월 Brent 현물 월평균을 약95달러로 전망합니다. 조건부 전망이며 일일 선물 정산가·공식 MOPS·1월 요율이 아닙니다."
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
      "Seoul FX reference rebounds to KRW 1,320.2",
      "8 Dec, 15:30 KST: 1,320.2 KRW/USD, +5.8 versus the previous session.",
      "Seoul daytime reference, not intraday, overnight, airline-average or website conversion rates."
    ],
    "oil": [
      "Crude futures settlements rebound",
      "8 Dec: February Brent90.75 (+0.86, +1.0%); January WTI82.29 (+0.70, +0.9%) USD/bbl.",
      "Reuters settlements checked against contract Close columns. Final republication revision time is unverified; not jet fuel or new-session intraday prices."
    ],
    "iata": [
      "IATA weekly jet average rises",
      "Week ending 4 Dec: global 144.61 (+1.6%); Asia & Oceania 136.82 (+0.3%) USD/bbl.",
      "Platts weekly averages, not official Singapore MOPS calculation averages or confirmed January tariffs."
    ],
    "marine": [
      "18 Hormuz crossings; IMO adds damage entry",
      "Windward7 Dec18:00–8 Dec18:00 UTC: 5 inbound/13 outbound, 2 AIS/16 dark. IMO as at8 Dec: cumulative155 incidents/26 fatalities.",
      "IMO lists UMM SLAL damaged on7 Dec, 9NM northeast of Khasab, Oman. No weapon or actor inferred; crossings are neither oil volume nor a safety guarantee."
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
    "dates": "Cutoff9 Dec09:00 KST. FX/oil8 Dec; private Singapore assessment7 Dec; IATA week ending4 Dec; Windward7–8 Dec18Z; IMO as at8 Dec. Exact Singapore/IMO publication and final oil-republication revision times unverified. EIA released8 Dec, forecast completed3 Dec.",
    "question": "When were the market values observed?",
    "risk": "Private Singapore jet fell, but FX and crude rebounded and maritime risks remain. Compare total fares for the same trip rather than counting on a January surcharge cut.",
    "pending": "Official January international MOPS/FX averages, stages and amounts remain unverified.",
    "current": "December notices apply; January is under assessment.",
    "jet": [
      "Private Singapore jet assessment falls",
      "7 Dec FOB assessment130.57 USD/bbl, −1.14 (−0.9%) versus4 Dec.",
      "CommodityScope indicative assessment; low confidence, range130.01–131.13. Not official MOPS, calculation-period average or traded close; exact publication time unavailable."
    ],
    "eia": [
      "EIA December outlook: outages and inventory builds",
      "Released8 Dec, forecast completed3 Dec: November Middle East shut-ins about3.2 million b/d; Q4 global inventory build estimated above1.2 million b/d.",
      "EIA forecasts December Brent spot around95 USD/bbl on a monthly-average basis. Conditional outlook, not daily futures settlements, official MOPS or January tariffs."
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
      "ソウル為替が1,320.2ウォンに反発",
      "12月8日15:30 KST：1,320.2 KRW/USD、前営業日比+5.8。",
      "日中の基準値です。場中・夜間・航空会社平均・サイト換算レートとは区別します。"
    ],
    "oil": [
      "原油先物清算値が反発",
      "12月8日：2月Brent90.75(+0.86、+1.0%)、1月WTI82.29(+0.70、+0.9%) USD/bbl。",
      "Reuters清算報道と各契約のClose欄を照合。再掲載の最終更新時刻は未確認。航空燃料や新取引日の場中値ではありません。"
    ],
    "iata": [
      "IATA週間航空燃料平均が上昇",
      "12月4日終了週：世界144.61(+1.6%)、アジア・オセアニア136.82(+0.3%) USD/bbl。",
      "Platts週間平均であり、公式Singapore MOPS算定平均や1月確定料金ではありません。"
    ],
    "marine": [
      "ホルムズ通航18件・IMO損傷記録追加",
      "Windward12月7日18時～8日18時UTC：入域5・出域13、AIS2・dark16。IMO8日時点累計155件・死亡26人。",
      "IMOは7日、オマーンKhasab北東9NMのUMM SLAL損傷を掲載。攻撃主体・手段を推定せず、通航数を原油量や安全保証とみなしません。"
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
    "dates": "基準12月9日09:00 KST。為替・原油8日、Singapore民間評価7日、IATA4日終了週、Windward7～8日18Z、IMO8日累計。Singapore・IMOと原油再掲載の正確な更新時刻は未確認。EIA8日公表・3日予測作成。",
    "question": "市場値の観測日はいつですか？",
    "risk": "Singapore民間航空燃料評価は下落しましたが為替・原油は反発し海上リスクも残ります。1月の引下げを前提にせず、同じ旅程の総額を比較してください。",
    "pending": "1月国際線の公式MOPS・平均為替・段階・金額は未確認です。",
    "current": "12月公示は適用中、1月は算定中です。",
    "jet": [
      "Singapore航空燃料の民間評価が下落",
      "12月7日FOB評価130.57 USD/bbl、4日比−1.14(−0.9%)。",
      "CommodityScope参考評価、信頼度low、範囲130.01～131.13。公式MOPS・算定期間平均・約定終値ではなく、正確な公開時刻は不明です。"
    ],
    "eia": [
      "EIA12月見通し：供給障害と在庫増",
      "8日公表・3日予測作成：中東11月生産停止約320万b/d、世界第4四半期在庫増120万b/d超を推定。",
      "12月Brent現物月平均を約95 USD/bblと予測。条件付き見通しで、日次先物清算値・公式MOPS・1月料金ではありません。"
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
      "首尔汇率反弹至1,320.2韩元",
      "12月8日15:30 KST：1,320.2 KRW/USD，较上一交易日+5.8。",
      "首尔日间参考值，区别于盘中、夜间、航司平均汇率及网站换算率。"
    ],
    "oil": [
      "原油期货结算价反弹",
      "12月8日：2月Brent90.75(+0.86，+1.0%)，1月WTI82.29(+0.70，+0.9%) USD/bbl。",
      "Reuters结算报道与合约Close栏核对。转载最终更新时间未核实；不是航油或新交易时段盘中价。"
    ],
    "iata": [
      "IATA航油周均价上涨",
      "截至12月4日一周：全球144.61(+1.6%)，亚洲及大洋洲136.82(+0.3%) USD/bbl。",
      "Platts周均价，不是官方Singapore MOPS计费期间均价或1月确定费率。"
    ],
    "marine": [
      "霍尔木兹通行18次；IMO增加受损记录",
      "Windward12月7日18时至8日18时UTC：入5、出13，AIS2、dark16。IMO截至8日累计155起、死亡26人。",
      "IMO列出7日阿曼Khasab东北9NM处UMM SLAL受损。不推断攻击方或手段；通行数不等于原油运量或安全保证。"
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
    "dates": "截至12月9日09:00 KST。汇率、原油8日；Singapore民间评估7日；IATA4日当周；Windward7～8日18Z；IMO8日累计。Singapore、IMO及原油转载的准确更新时间未核实。EIA8日发布、3日完成预测。",
    "question": "市场数据对应什么观测日期？",
    "risk": "Singapore民间航油评估下降，但汇率和原油反弹，海上风险仍存。不要以1月必然降费为前提，应比较同一行程的机票总价。",
    "pending": "1月国际线官方MOPS、平均汇率、档位和金额尚未核实。",
    "current": "12月公告正在适用，1月仍在计价期。",
    "jet": [
      "Singapore航油民间评估下降",
      "12月7日FOB评估130.57 USD/bbl，较4日−1.14(−0.9%)。",
      "CommodityScope参考评估，置信度low，范围130.01～131.13。不是官方MOPS、计费期间均价或成交收盘价；准确发布时间未知。"
    ],
    "eia": [
      "EIA12月展望：供应中断与库存增加并存",
      "8日发布、3日完成预测：中东11月停产约320万桶/日，全球第四季度库存增量估计超过120万桶/日。",
      "EIA预计12月Brent现货月均约95美元/桶。这是有条件的预测，不是每日期货结算价、官方MOPS或1月费率。"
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
      "Le change de Séoul remonte à 1 320,2 KRW",
      "8 décembre à15 h30 KST : 1 320,2 KRW/USD, +5,8 sur la séance précédente.",
      "Référence de journée, pas de cours intrajournalier, nocturne, de moyenne aérienne ni de taux de conversion du site."
    ],
    "oil": [
      "Rebond des règlements des contrats pétroliers",
      "8 décembre : Brent février90,75 (+0,86 ; +1,0 %), WTI janvier82,29 (+0,70 ; +0,9 %) USD/bbl.",
      "Règlements Reuters comparés aux colonnes Close. Heure finale de révision de la republication non vérifiée ; ni kérosène ni cours intrajournalier de nouvelle séance."
    ],
    "iata": [
      "Hausse du kérosène hebdomadaire IATA",
      "Semaine au 4 décembre : monde 144,61 (+1,6 %), Asie-Océanie 136,82 (+0,3 %) USD/bbl.",
      "Moyennes hebdomadaires Platts, pas de moyenne MOPS officielle de calcul ni de tarif confirmé pour janvier."
    ],
    "marine": [
      "18 passages à Ormuz ; dommage ajouté par l’OMI",
      "Windward du7 décembre18 h au8 décembre18 h UTC : 5 entrées/13 sorties, 2 AIS/16 dark. OMI au8 : cumul155 incidents/26 morts.",
      "L’OMI recense UMM SLAL endommagé le7 à9NM au nord-est de Khasab, Oman. Ni arme ni auteur déduits ; passages ne signifient ni volumes pétroliers ni sécurité garantie."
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
    "dates": "Référence9 décembre09 h KST. Change/pétrole8 ; Singapore privé7 ; IATA semaine au4 ; Windward7–8 décembre18Z ; OMI au8. Heures exactes Singapore/OMI et révision finale du pétrole non vérifiées. EIA publiée le8, prévision établie le3.",
    "question": "À quelles dates les valeurs ont-elles été observées ?",
    "risk": "Le kérosène privé Singapore baisse, mais change et pétrole rebondissent, avec des risques maritimes persistants. Comparez le total pour le même voyage sans présumer une baisse en janvier.",
    "pending": "Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.",
    "current": "Avis de décembre applicables ; janvier en cours de calcul.",
    "jet": [
      "Baisse de l’évaluation privée du kérosène Singapore",
      "7 décembre : évaluation FOB130,57 USD/bbl, −1,14 (−0,9 %) par rapport au4.",
      "Référence CommodityScope, confiance low, plage130,01–131,13. Ni MOPS officiel, ni moyenne de calcul, ni clôture négociée ; heure de publication inconnue."
    ],
    "eia": [
      "EIA décembre : interruptions et stocks en hausse",
      "Publication8 décembre, prévision établie le3 : arrêts au Moyen-Orient estimés à3,2 millions b/j en novembre ; hausse des stocks mondiaux supérieure à1,2 million b/j auT4.",
      "L’EIA prévoit le Brent au comptant autour de95 USD/bbl en moyenne en décembre. Prévision conditionnelle, pas de règlement quotidien, de MOPS officiel ou de tarif de janvier."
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
      "Seoul-Wechselkurs steigt auf 1.320,2 KRW",
      "8. Dezember15:30 KST: 1.320,2 KRW/USD, +5,8 zur vorherigen Sitzung.",
      "Tagesreferenz, kein Intraday-, Nacht-, Airline-Durchschnitts- oder Website-Umrechnungskurs."
    ],
    "oil": [
      "Öl-Futures-Abrechnungen steigen",
      "8. Dezember: Februar-Brent90,75 (+0,86; +1,0 %), Januar-WTI82,29 (+0,70; +0,9 %) USD/bbl.",
      "Reuters-Abrechnungen mit Close-Spalten abgeglichen. Letzte Aktualisierungszeit der Wiederveröffentlichung ungeprüft; keine Kerosin- oder neuen Intraday-Preise."
    ],
    "iata": [
      "IATA-Kerosinwochenmittel steigt",
      "Woche bis4. Dezember: weltweit144,61 (+1,6 %), Asien/Ozeanien136,82 (+0,3 %) USD/bbl.",
      "Platts-Wochenmittel, keine offiziellen Singapore-MOPS-Berechnungsdurchschnitte oder bestätigten Januartarife."
    ],
    "marine": [
      "18 Hormus-Passagen; IMO ergänzt Schaden",
      "Windward7. Dezember18 bis8. Dezember18 Uhr UTC: 5 einwärts/13 auswärts, 2 AIS/16 dark. IMO zum8.: kumuliert155 Vorfälle/26 Tote.",
      "IMO listet UMM SLAL am7. beschädigt, 9NM nordöstlich Khasab, Oman. Keine Ableitung von Waffe oder Täter; Passagen belegen weder Ölvolumen noch Sicherheit."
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
    "dates": "Stichtag9. Dezember09:00 KST. FX/Öl8.; private Singapore-Bewertung7.; IATA-Woche bis4.; Windward7.–8. Dezember18Z; IMO zum8. Exakte Singapore-/IMO-Zeit und letzte Öl-Artikelrevision ungeprüft. EIA veröffentlicht am8., Prognose erstellt am3.",
    "question": "Wann wurden die Marktwerte beobachtet?",
    "risk": "Private Singapore-Kerosinbewertung sinkt, FX und Rohöl steigen jedoch und Seerisiken bleiben. Vergleichen Sie den Gesamtpreis derselben Reise, ohne eine Januarsenkung vorauszusetzen.",
    "pending": "Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft.",
    "current": "Dezember-Mitteilungen gelten; Januar wird berechnet.",
    "jet": [
      "Private Singapore-Kerosinbewertung fällt",
      "7. Dezember: FOB-Bewertung130,57 USD/bbl, −1,14 (−0,9 %) gegenüber dem4.",
      "CommodityScope-Referenz, Vertrauen low, Spanne130,01–131,13. Kein offizieller MOPS, Berechnungsdurchschnitt oder gehandelter Schlusskurs; genaue Veröffentlichung unbekannt."
    ],
    "eia": [
      "EIA-Dezemberausblick: Ausfälle und Lageraufbau",
      "Veröffentlicht am8., Prognose erstellt am3. Dezember: Nahost-Ausfälle im November etwa3,2 Mio. b/Tag; globaler Lageraufbau im4. Quartal über1,2 Mio. b/Tag geschätzt.",
      "EIA erwartet im Dezember Brent-Spotpreise um95 USD/bbl im Monatsmittel. Bedingte Prognose, keine tägliche Abrechnung, kein offizieller MOPS oder Januartarif."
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
var defs=[['fx','Yonhap / Newsis',n.fxReferenceSourceUrl,n.fxSourcePublishedAt,n.usdKrwReferenceAt],['oil','Reuters / Schneider',n.crudeSourceUrl,null,'2026-12-08 settlement'],['jet','CommodityScope',n.singaporeJetFobReferenceSourceUrl,null,'2026-12-07 assessment'],['marine','Windward / IMO',n.windwardSourceUrl,null,'Windward 2026-12-07T18Z/2026-12-08T18Z; IMO asat 2026-12-08'],['eia','EIA',n.eiaSteoArchiveSourceUrl,null,'released 2026-12-08; forecast completed 2026-12-03']];
Object.keys(copy).forEach(function(l){var b=copy[l],p=r.packs[l];if(!p)return;
var rows=p.rows.map(function(row){return row.slice();});rows[1][1]='Singapore Jet 130.57 (2026-12-07) | IATA 144.61 / Asia & Oceania 136.82 (2026-12-04) USD/bbl';rows[1][2]=b.jet[1]+' '+b.jet[2]+' '+b.iata[1]+' '+b.iata[2];rows[2][1]='1,320.2 KRW/USD (2026-12-08 15:30 KST; +5.8)';rows[2][2]=b.fx[1]+' '+b.fx[2];rows[3][1]='Brent Feb27 90.75 (+0.86) / WTI Jan27 82.29 (+0.70) USD/bbl · 2026-12-08';rows[3][2]=b.oil[1]+' '+b.oil[2];rows[4][1]='IMO 155 / 26 · 2026-12-08 | Windward 18 (5 / 13) · 2026-12-07 18Z → 12-08 18Z';rows[4][2]=b.marine[1]+' '+b.marine[2];
p.bookingDescription=b.booking;p.officialDesc=b.booking;p.surface=Object.assign({},p.surface,{'aff.myrealtrip.desc':b.booking,'fore.myrealtrip.desc':b.booking,'news.officialDesc':b.booking});
p.rows=rows;r.rows[l]=rows;p.rowTones=['hold','hold','up','up','hold'];p.sub=n.asOf;p.updated=n.asOf;p.newsSub=n.asOf;p.verdictLong=b.risk;p.summary=[p.status,b.current,b.risk,b.pending];p.keyVars=[p.status,rows[1][1],rows[2][1],rows[3][1],rows[4][1]];
p.faq=p.faq.slice(0,3).concat([{q:b.question,a:b.dates+' '+b.iata[2]+' '+b.pending},{q:b.marine[0]+'?',a:b.marine[1]+' '+b.marine[2]}]);
p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,risk:b.risk,rowTones:p.rowTones});
p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':b.risk,'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf});
});
var cards=defs.map(function(d,i){var urls=[d[2]].concat(d[0]==='marine'?[n.imoSourceUrl]:d[0]==='oil'?[n.crudeCorroboratingSourceUrl]:d[0]==='fx'?[n.fxDailyChangeSourceUrl]:d[0]==='eia'?[n.eiaSteoGlobalOilSourceUrl]:d[0]==='rs'?[window.AeroAirSeoulDecember.notice.imageUrl]:[]),card={id:'market-20261209-'+d[0],category:d[0]==='rs'?'airline':['marine','eia','opec'].includes(d[0])?'institution':'market',priority:i+1,date:'2026-12-09',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d[3]||(d[0]==='jet'?'2026-12-07':'2026-12-08'),sourcePublishedAt:d[3],sourcePublicationPrecision:d[3]?'minute':'date_or_unknown',sourceUpdatedAt:null,eventDate:d[4],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2],citationUrls:urls,sourceVerificationStatus:d[0]==='stocks'?'Reuters_republication_checked; official_raw_dataset_not_obtained':'original_source_checked; publication_and_retrieval_separate',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};Object.keys(copy).forEach(function(l){var a=copy[l][d[0]].slice();if(d[0]==='rs')a[2]+=' '+window.AeroAirSeoulDecember.copy[l].scope;card.i18n[l]={title:a[0],aiBrief:a[0],summary:a[1],impact:a[2],sourceName:d[1],sourceRefs:urls.map(function(u){return{name:new URL(u).hostname,url:u};}),tags:[d[1]],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;});
r.newsCards=cards.concat(r.newsCards.filter(function(c){return !c.id.startsWith('market-20261209-');}));r.sources=defs.map(function(d){return[d[1],d[2]];}).concat(r.sources);window.AERO_MARKET_NUMBERS_LATEST=n;
})();
