/* November30 09:00 KST: dated market evidence, unchanged airline amounts. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261130,v=window.AeroDecemberView,api=window.AeroDecemberNotices;
if(!r||!n||!v||!api||!v.isVerified())return;
var copy={
  "ko": {
    "edited": "최종 편집",
    "cutoff": "자료 기준",
    "source": "자료 발표",
    "observed": "사건·관측",
    "unknown": "최초 발표시각 미제공",
    "world": "세계",
    "asia": "아시아·오세아니아",
    "week": "주간 종료",
    "fx": [
      "11월 27일 서울 환율 종가 1,337.9원",
      "15:30 주간 종가는 전일 대비 4.8원 하락했습니다.",
      "시장 종가이며 항공사 산정기간 평균환율·사이트 환산율이 아닙니다."
    ],
    "oil": [
      "11월 27일 원유 정산가 하락",
      "2027년 1월물 Brent 95.44(−1.2%), WTI 83.08(−0.7%) USD/bbl. WTI 등락은 휴일 전 수요일 대비입니다.",
      "사우디 에너지부는 26일 공격으로 자잔 정유시설 일부 가동이 중단됐다고 밝혔습니다. 공급 차질 주장과 독립 확인된 선박안전을 구분합니다."
    ],
    "jet": [
      "Singapore Jet 참고평가 137.11달러",
      "11월 27일 민간 평가로 전 평가 대비 2.71 USD/bbl 상승했습니다.",
      "낮은 신뢰도의 민간 참고평가입니다. 공식 MOPS 산정평균·체결가가 아닙니다."
    ],
    "iata": [
      "IATA 항공유 주간 평균 하락",
      "11월 20일 종료 주간: 세계 154.76(-8.9%), 아시아·오세아니아 145.10(-5.0%) USD/bbl.",
      "Platts 주간 평균을 IATA가 제공하며, Singapore 일별 평가·항공사 산정평균과 구분합니다."
    ],
    "marine": [
      "통항 관측과 선박안전은 별개입니다",
      "IMO 11/27 기준 중동 누계 사고 146건·선원 사망 25명. Windward는 11/26 통항 11건(입항 6·출항 5, AIS 6·dark 5)을 관측했습니다.",
      "IMO 누계는 호르무즈만의 사고 건수가 아닙니다. 관측 통항은 전체 물동량이나 안전한 통과를 보장하지 않습니다."
    ],
    "jeju": [
      "제주항공 12월 유류할증료 인하 공시 확인",
      "한국 출발 1인 편도 USD 40·51·61·73·82·95. 12월 1~31일 발권분에 적용됩니다.",
      "탑승일이 아닌 발권일 기준입니다. 해외 출발 조건은 다르며 왕복을 두 배로 확정하지 않습니다."
    ],
    "dates": "11/30 오전 9시 기준: 환율·원유·Singapore Jet는 27일, IATA·EIA는 20일 종료 주간, IMO는 27일 누계, Windward는 26일 관측, OPEC+는 29일 발표입니다.",
    "questions": [
      "시장 자료는 언제 기준인가요?",
      "Singapore Jet와 공식 MOPS 평균은 같은가요?",
      "통항이 보이면 안전해졌다는 뜻인가요?"
    ],
    "eia": [
      "미국 항공유 주간 재고 감소",
      "EIA 11월 25일 발표: 20일 종료 주간 43.204백만 배럴, 전주 44.143 대비 0.939백만 배럴 감소.",
      "미국 등유형 항공유 재고입니다. Singapore 가격·공식 MOPS 평균·현재 전 세계 공급량과 구분합니다."
    ],
    "retained": "이전 관측일 참고값",
    "jetNote": "민간 일일 평가이며 공식 MOPS 산정평균이나 거래 종가가 아닙니다.",
    "opec": [
      "OPEC+ 11월 29일 회의: 생산량 협의 지속",
      "생산능력 평가를 2027년 기준량 논의의 참고로 승인했지만, 후속 기간의 새 수치 생산목표는 발표하지 않았습니다.",
      "일부 재검토는 2027년 3월 말까지 진행하며 차기 장관회의는 6월 6일로 제시했습니다. 조기 결정 가능성은 열려 있습니다."
    ]
  },
  "en": {
    "edited": "Last edited",
    "cutoff": "Information cutoff",
    "source": "Source publication",
    "observed": "Event / observation",
    "unknown": "First publication time unavailable",
    "world": "Global",
    "asia": "Asia & Oceania",
    "week": "Week ending",
    "fx": [
      "Seoul USD/KRW closes at 1,337.9 on November 27",
      "The 15:30 daytime close fell KRW 4.8.",
      "A market close, not an airline calculation-period average or the site conversion rate."
    ],
    "oil": [
      "November 27 crude settlements decline",
      "January 2027 Brent: 95.44 (−1.2%); WTI: 83.08 (−0.7%) USD/bbl. WTI compares with Wednesday before the holiday.",
      "Saudi Arabia’s energy ministry reported a partial Jazan refinery shutdown after the November 26 attack. Supply claims and independently confirmed vessel safety remain distinct."
    ],
    "jet": [
      "Singapore Jet indicative assessment at USD 137.11",
      "The November 27 private assessment rose USD 2.71/bbl from the previous assessment.",
      "A low-confidence private assessment, not official MOPS calculation averages or a traded close."
    ],
    "iata": [
      "IATA weekly jet-fuel averages decline",
      "Week ending November 20: global 154.76 (-8.9%), Asia & Oceania 145.10 (-5.0%) USD/bbl.",
      "IATA publishes Platts weekly averages; these differ from daily Singapore assessments and airline calculation averages."
    ],
    "marine": [
      "Observed transits do not establish safe passage",
      "IMO as of November 27: 146 regional incidents and 25 seafarer fatalities. Windward observed 11 transits on November 26: 6 inbound, 5 outbound; 6 AIS and 5 dark.",
      "The IMO total covers the Middle East, not only Hormuz. Observed crossings are neither total cargo flow nor a safety guarantee."
    ],
    "jeju": [
      "Jeju Air’s lower December surcharges verified",
      "Korea-origin, per person one way: USD 40, 51, 61, 73, 82, 95; tickets issued December 1–31.",
      "Ticketing date applies, not travel date. Overseas-origin rules differ; do not assume a doubled round-trip total."
    ],
    "dates": "November 30, 09:00 KST cutoff: FX, crude and Singapore Jet November 27; IATA/EIA week ending November 20; IMO November 27 cumulative; Windward November 26 observations; OPEC+ November 29 statements.",
    "questions": [
      "Which dates do market inputs refer to?",
      "Is Singapore Jet the official MOPS average?",
      "Do observed crossings mean safe passage?"
    ],
    "eia": [
      "US weekly jet-fuel inventories fall",
      "EIA’s November 25 release: 43.204 million barrels for the week ending November 20, down 0.939 from 44.143 million.",
      "US kerosene-type jet-fuel stocks, not Singapore prices, official MOPS averages or current global supply."
    ],
    "retained": "Earlier dated reference",
    "jetNote": "Private daily indication, not an official MOPS assessment-period average or traded close.",
    "opec": [
      "OPEC+ November 29: production consultations continue",
      "Capacity assessments were endorsed as a reference for 2027 baselines; no new numeric production targets for the subsequent period were announced.",
      "Some reviews run through March 2027. The next ministerial meeting is June 6, with an earlier decision possible."
    ]
  },
  "ja": {
    "edited": "最終編集",
    "cutoff": "情報基準",
    "source": "資料発表",
    "observed": "事件・観測",
    "unknown": "初回公表時刻不明",
    "world": "世界",
    "asia": "アジア・オセアニア",
    "week": "週終了",
    "fx": [
      "11月27日ソウル終値は1ドル1,337.9ウォン",
      "15時30分の日中終値は前日比4.8ウォン安。",
      "市場終値であり、航空会社の算定期間平均やサイト換算レートではありません。"
    ],
    "oil": [
      "11月27日の原油清算値は下落",
      "2027年1月限Brent 95.44（−1.2%）、WTI 83.08（−0.7%）USD/bbl。WTIは祝日前の水曜日比。",
      "サウジのエネルギー省は26日の攻撃でジーザーン製油所の一部停止を発表。供給に関する発表と独立確認された船舶安全を区別します。"
    ],
    "jet": [
      "Singapore Jet参考評価137.11ドル",
      "11月27日の民間評価は前回比2.71 USD/bbl上昇。",
      "信頼度の低い民間参考評価で、公式MOPS算定平均や取引終値ではありません。"
    ],
    "iata": [
      "IATAの週間航空燃料平均が低下",
      "11月20日終了週：世界154.76（-8.9%）、アジア・オセアニア145.10（-5.0%）USD/bbl。",
      "IATAが提供するPlatts週間平均。Singapore日次評価や航空会社の算定平均とは別です。"
    ],
    "marine": [
      "通航観測は安全の保証ではありません",
      "IMOは11月27日時点で中東の累計事故146件・船員死亡25人。Windwardの26日観測は11件（入航6・出航5、AIS6・dark5）。",
      "IMO累計はホルムズだけの件数ではありません。観測通航は総輸送量や安全を保証しません。"
    ],
    "jeju": [
      "チェジュ航空の12月引き下げ公示を確認",
      "韓国発1人片道USD 40・51・61・73・82・95。12月1～31日の発券に適用。",
      "搭乗日ではなく発券日基準。海外発は条件が異なり、往復を単純に2倍にはできません。"
    ],
    "dates": "11月30日9時（韓国時間）基準。為替・原油・Singapore Jetは27日、IATA/EIAは20日終了週、IMOは27日累計、Windwardは26日観測、OPEC+は29日発表。",
    "questions": [
      "市場データの基準日は？",
      "Singapore Jetと公式MOPS平均は同じ？",
      "通航があれば安全ですか？"
    ],
    "eia": [
      "米国の週間航空燃料在庫が減少",
      "EIAの11月25日発表：20日終了週は43.204百万バレル、前週44.143から0.939百万バレル減少。",
      "米国の灯油型航空燃料在庫です。Singapore価格・公式MOPS平均・現在の世界供給量とは区別します。"
    ],
    "retained": "過去観測日の参考値",
    "jetNote": "民間の日次参考評価であり、公式MOPS算定平均や取引終値ではありません。",
    "opec": [
      "OPEC+：11月29日も生産量協議を継続",
      "生産能力評価を2027年基準量の参考として承認しましたが、次期の新たな数値目標は公表していません。",
      "一部の再検討は2027年3月末まで。次回閣僚会合は6月6日で、早期決定の可能性もあります。"
    ]
  },
  "zh": {
    "edited": "最后编辑",
    "cutoff": "资料截止",
    "source": "来源发布",
    "observed": "事件／观测",
    "unknown": "首次发布时间未知",
    "world": "全球",
    "asia": "亚洲及大洋洲",
    "week": "周结束",
    "fx": [
      "11月27日首尔汇率收于1,337.9韩元",
      "15:30日间收盘较前日下降4.8韩元。",
      "这是市场收盘价，并非航司计算期平均汇率或网站换算汇率。"
    ],
    "oil": [
      "11月27日原油结算价下降",
      "2027年1月合约：Brent 95.44（−1.2%），WTI 83.08（−0.7%）USD/bbl。WTI与假日前周三比较。",
      "沙特能源部称26日袭击导致吉赞炼厂部分停产。供应声明与独立确认的船舶安全需分别判断。"
    ],
    "jet": [
      "Singapore Jet参考评估137.11美元",
      "11月27日民间评估较前次上涨2.71 USD/bbl。",
      "低置信度的民间参考评估，并非官方MOPS计算平均值或成交收盘价。"
    ],
    "iata": [
      "IATA航空燃油周均价下降",
      "截至11月20日的一周：全球154.76（-8.9%），亚洲及大洋洲145.10（-5.0%）USD/bbl。",
      "IATA提供Platts周均值，须与新加坡日评估和航司计算平均值区分。"
    ],
    "marine": [
      "观察到通航并不代表安全",
      "IMO截至11月27日中东累计事故146起、海员死亡25人。Windward观察到26日11次通航：入6、出5；AIS6、dark5。",
      "IMO累计不只涵盖霍尔木兹。通航观察既非全部运输量，也非安全保证。"
    ],
    "jeju": [
      "已核实济州航空12月附加费下调公告",
      "韩国出发每人单程USD 40、51、61、73、82、95，适用12月1日至31日出票。",
      "以出票日而非乘机日为准；海外出发条件不同，往返不能直接按两倍确定。"
    ],
    "dates": "11月30日09:00韩国时间截止：汇率、原油及Singapore Jet为27日；IATA/EIA为20日结束周；IMO为27日累计；Windward为26日观察；OPEC+为29日声明。",
    "questions": [
      "市场资料对应哪些日期？",
      "Singapore Jet就是官方MOPS均值吗？",
      "观测到通航就代表安全吗？"
    ],
    "eia": [
      "美国航空燃油周库存下降",
      "EIA于11月25日发布：截至20日的一周库存43.204百万桶，较前周44.143减少0.939百万桶。",
      "这是美国煤油型航空燃油库存，并非新加坡价格、官方MOPS均值或当前全球供应量。"
    ],
    "retained": "较早观测日参考值",
    "jetNote": "民间每日参考评估，并非官方MOPS计价期均值或交易收盘价。",
    "opec": [
      "OPEC+ 11月29日：继续产量磋商",
      "产能评估获批准作为2027年基准的参考，但未公布后续时期新的数值产量目标。",
      "部分复核持续至2027年3月底；下一次部长会议定于6月6日，也可能提前决定。"
    ]
  },
  "fr": {
    "edited": "Dernière modification",
    "cutoff": "Date limite des informations",
    "source": "Publication",
    "observed": "Événement / observation",
    "unknown": "Heure initiale inconnue",
    "world": "Monde",
    "asia": "Asie et Océanie",
    "week": "Semaine terminée",
    "fx": [
      "USD/KRW : clôture de Séoul à 1 337,9 le 27 novembre",
      "La clôture diurne de 15 h 30 baisse de 4,8 KRW.",
      "Clôture de marché, pas moyenne de calcul des compagnies ni taux de conversion du site."
    ],
    "oil": [
      "Les règlements pétroliers reculent le 27 novembre",
      "Contrats janvier 2027 : Brent 95,44 (−1,2 %), WTI 83,08 (−0,7 %) USD/bbl. Le WTI est comparé au mercredi précédant le jour férié.",
      "Le ministère saoudien de l’Énergie signale un arrêt partiel de la raffinerie de Jazan après l’attaque du 26. Distinguer déclarations sur l’offre et sécurité maritime confirmée."
    ],
    "jet": [
      "Singapore Jet : indication à 137,11 USD",
      "L’évaluation privée du 27 novembre augmente de 2,71 USD/bbl.",
      "Évaluation privée de faible confiance, pas moyenne officielle MOPS ni clôture négociée."
    ],
    "iata": [
      "Les moyennes hebdomadaires IATA reculent",
      "Semaine terminée le 20 novembre : monde 154,76 (-8,9 %), Asie-Océanie 145,10 (-5,0 %) USD/bbl.",
      "Moyennes hebdomadaires Platts publiées par IATA, distinctes des évaluations quotidiennes et des moyennes des compagnies."
    ],
    "marine": [
      "Des passages observés ne garantissent pas la sécurité",
      "IMO au 27 novembre : cumul régional de 146 incidents et 25 marins morts. Windward observe 11 passages le 26 : 6 entrants, 5 sortants ; 6 AIS et 5 dark.",
      "Le cumul IMO ne se limite pas à Ormuz. Ces passages ne mesurent ni tous les flux ni la sécurité."
    ],
    "jeju": [
      "Baisse de décembre de Jeju Air vérifiée",
      "Départ de Corée, par personne et aller simple : USD 40, 51, 61, 73, 82, 95 ; émission du 1er au 31 décembre.",
      "La date d’émission compte. Les règles au départ de l’étranger diffèrent ; ne pas doubler automatiquement pour l’aller-retour."
    ],
    "dates": "Limite du 30 novembre, 09:00 KST : change, brut et Singapore Jet du 27 ; IATA/EIA semaine au 20 ; cumul IMO au 27 ; Windward du 26 ; déclarations OPEP+ du 29.",
    "questions": [
      "Quelles dates couvrent les données ?",
      "Singapore Jet est-il la moyenne officielle MOPS ?",
      "Les passages observés prouvent-ils la sécurité ?"
    ],
    "eia": [
      "Les stocks américains de kérosène baissent",
      "Publication EIA du 25 novembre : 43,204 millions de barils pour la semaine au 20 novembre, contre 44,143, soit −0,939 million.",
      "Stocks américains de carburéacteur de type kérosène, distincts des prix Singapore, des moyennes MOPS et de l’offre mondiale actuelle."
    ],
    "retained": "Référence datée antérieure",
    "jetNote": "Indication privée quotidienne, ni moyenne officielle MOPS de période ni cours de clôture négocié.",
    "opec": [
      "OPEP+ : consultations poursuivies le 29 novembre",
      "Les évaluations de capacité servent de référence aux bases 2027 ; aucun nouvel objectif chiffré pour la période suivante n’a été annoncé.",
      "Certaines révisions vont jusqu’à fin mars 2027. Prochaine réunion ministérielle le 6 juin ; une décision anticipée reste possible."
    ]
  },
  "de": {
    "edited": "Zuletzt bearbeitet",
    "cutoff": "Informationsstand",
    "source": "Veröffentlichung",
    "observed": "Ereignis / Beobachtung",
    "unknown": "Erste Veröffentlichungszeit unbekannt",
    "world": "Welt",
    "asia": "Asien und Ozeanien",
    "week": "Woche bis",
    "fx": [
      "USD/KRW: Seoul-Schlusskurs 1.337,9 am 27. November",
      "Der Tageshandel schloss um 15:30 Uhr um 4,8 KRW niedriger.",
      "Marktschluss, kein Airline-Berechnungsdurchschnitt und kein Umrechnungskurs der Website."
    ],
    "oil": [
      "Öl-Settlements sinken am 27. November",
      "Januar 2027: Brent 95,44 (−1,2 %), WTI 83,08 (−0,7 %) USD/bbl. WTI wird mit Mittwoch vor dem Feiertag verglichen.",
      "Das saudische Energieministerium meldete einen Teilstillstand der Jazan-Raffinerie nach dem Angriff am 26. Angebotsaussagen und unabhängig bestätigte Schiffssicherheit bleiben getrennt."
    ],
    "jet": [
      "Singapore Jet: Referenzbewertung 137,11 USD",
      "Die private Bewertung vom 27. November stieg um 2,71 USD/bbl.",
      "Private Bewertung mit geringer Konfidenz, kein offizieller MOPS-Durchschnitt oder gehandelter Schlusskurs."
    ],
    "iata": [
      "Wöchentliche IATA-Kerosinmittel sinken",
      "Woche bis 20. November: weltweit 154,76 (-8,9 %), Asien/Ozeanien 145,10 (-5,0 %) USD/bbl.",
      "Platts-Wochenmittel von IATA, getrennt von täglichen Singapore-Bewertungen und Airline-Berechnungsdurchschnitten."
    ],
    "marine": [
      "Beobachtete Durchfahrten garantieren keine Sicherheit",
      "IMO zum 27. November: regional kumuliert 146 Vorfälle und 25 getötete Seeleute. Windward am 26.: 11 Durchfahrten, 6 einwärts und 5 auswärts; 6 AIS und 5 dark.",
      "Die IMO-Summe betrifft nicht nur Hormus. Beobachtungen sind weder Gesamttransportmenge noch Sicherheitsgarantie."
    ],
    "jeju": [
      "Jeju Air: niedrigere Dezember-Zuschläge bestätigt",
      "Ab Korea pro Person und einfachem Flug: USD 40, 51, 61, 73, 82, 95; Ausstellung 1.–31. Dezember.",
      "Es gilt das Ausstellungsdatum. Auslandsabflüge können abweichen; Hin- und Rückflug nicht automatisch verdoppeln."
    ],
    "dates": "Stichtag 30. November, 09:00 KST: Devisen, Öl und Singapore Jet vom 27.; IATA/EIA Woche bis 20.; IMO-Summe zum 27.; Windward vom 26.; OPEC+-Mitteilungen vom 29.",
    "questions": [
      "Welche Daten gelten für die Marktwerte?",
      "Ist Singapore Jet der offizielle MOPS-Durchschnitt?",
      "Bedeuten beobachtete Durchfahrten sichere Passage?"
    ],
    "eia": [
      "Wöchentliche US-Kerosinbestände sinken",
      "EIA-Veröffentlichung vom 25. November: 43,204 Mio. Barrel in der Woche bis 20. November, nach 44,143, also −0,939 Mio.",
      "US-Bestände an Kerosin-Flugkraftstoff, keine Singapore-Preise, offiziellen MOPS-Mittel oder aktuelle Weltversorgung."
    ],
    "retained": "Frühere datierte Referenz",
    "jetNote": "Private tägliche Indikation, kein offizieller MOPS-Periodenmittelwert oder gehandelter Schlusskurs.",
    "opec": [
      "OPEC+ am 29. November: Beratungen dauern an",
      "Kapazitätsbewertungen wurden als Referenz für Basiswerte 2027 bestätigt; neue numerische Förderziele für die Folgeperiode fehlen.",
      "Einige Überprüfungen dauern bis Ende März 2027. Nächste Ministerkonferenz am 6. Juni; eine frühere Entscheidung ist möglich."
    ]
  }
};
var definitions=[
{key:'fx',name:'연합뉴스 · Yonhap',url:n.fxReferenceSourceUrl,published:n.fxSourcePublishedAt,event:n.usdKrwReferenceAt,checked:n.fxSourceCheckedAt},
{key:'oil',name:'Reuters · PFL',url:n.crudeSourceUrl,published:n.crudeSourcePublishedAt,event:'2026-11-27',checked:n.crudeSourceCheckedAt,extra:[n.crudeCorroboratingSourceUrl,n.brentContractSourceUrl]},
{key:'jet',name:'CommodityScope',url:n.singaporeJetFobReferenceSourceUrl,published:null,event:'2026-11-27',checked:n.singaporeJetSourceCheckedAt},
{key:'marine',name:'IMO · Windward',url:n.imoSourceUrl,published:null,event:'IMO 2026-11-27; Windward 2026-11-26',checked:n.imoSourceCheckedAt,extra:[n.windwardSourceUrl]},
{key:'opec',name:'OPEC',url:n.opecSourceUrl,published:'2026-11-29',event:'2026-11-29',checked:n.opecSourceCheckedAt,lastModified:n.opecSourceLastModifiedAt,extra:[n.opecMaritimeStatementUrl]}
];
r.modified=n.lastUpdated;r.asOf=n.asOf;r.numbers=n;r.noticeCheckedAt=api.checkedAt;
r.sources=definitions.map(function(d){return[d.name,d.url];}).concat([
['CommodityScope · November27 assessment',n.singaporeJetFobReferenceSourceUrl],['IMO · cumulative asatNovember27',n.imoSourceUrl],['IATA / Platts · week ending November20',n.iataJetFuelTableSourceUrl],['Windward · November26 observation',n.windwardSourceUrl],
['OPEC · November29 ministerial statement',n.opecSourceUrl],['EIA · week ending November20; released November25',n.eiaJetInventorySourceUrl],
['IEA · November13 report, October observations','https://www.iea.org/reports/oil-market-report-november-2026']
]).concat(api.notices.map(function(a){return[a.code+' · December airline notice',a.url];}));
Object.keys(copy).forEach(function(lang){
 var b=copy[lang],p=r.packs[lang],c=v.copy[lang];if(!p||!c)return;
 var names=p.rows.map(function(row){return row[0];}),periods=api.notices.map(function(a){return c[a.code.toLowerCase()];}).join(' · ');
 var notice=c.summary+' '+periods+'. '+c.later+' '+c.pending,update=c.checked+': '+v.stamp()+' · '+c.market+': '+n.asOf;
 var jet='Singapore Jet 137.11 (2026-11-27) | IATA '+b.world+' 154.76 / '+b.asia+' 145.10 ('+b.week+' 2026-11-20) USD/bbl';
 var rows=[[c.title,c.summary,periods+'. '+c.later],[names[1],jet,b.jet[2]+' '+b.iata[2]+' '+b.jetNote],
 [names[2],'1,337.9 KRW/USD (2026-11-27 15:30 KST; −4.8)',b.fx[1]+' '+b.fx[2]],
 [names[3],'Brent 95.44 (−1.2%) / WTI 83.08 (−0.7%) USD/bbl · 2027-01 · 2026-11-27',b.oil[1]+' '+b.oil[2]+' '+b.opec[0]+' · '+b.opec[1]],
 [names[4],'IMO 146 / 25 · 2026-11-27 | Windward 11 (6 / 5) · 2026-11-26',b.marine[1]+' '+b.marine[2]]];
 var oldNovember=p.faq[0],foot=b.jet[2]+' '+b.iata[2]+' '+c.officialAverage;
 Object.assign(p,{status:c.count,desc:c.summary+' '+c.guide,sub:update,newsSub:update,updated:update,updatedLabel:b.edited,intro:c.summary,rows:rows,
 summary:[c.count,c.summary,jet,rows[2][1],rows[3][1],b.marine[1]],foot:foot,basisBody:oldNovember.a+' '+c.officialAverage,
 verdict1:c.summary,verdict2:c.guide,verdictLong:c.later+' '+c.pending,note:notice,officialNotice:update+' · '+c.count,
 keyVars:[c.summary,jet,rows[2][1],rows[3][1],b.marine[1]],faq:[oldNovember,{q:c.question,a:notice+' '+c.officialAverage},{q:b.questions[0],a:b.dates},{q:b.questions[1],a:b.jet[2]+' '+c.officialAverage},{q:b.questions[2],a:b.marine[1]+' '+b.marine[2]}]});
 p.forecastOverview=Object.assign({},p.forecastOverview,{modifiedAt:r.modified,informationCutoff:n.informationCutoff,noticeCheckedAt:api.checkedAt,expectation:c.summary,confidence:c.count,basis:periods,risk:rows[4][1],note:c.officialAverage,question:c.question,rows:rows,rowTones:['down','up','down','down','hold']});
 r.rows[lang]=rows;
 p.surface=Object.assign({},p.surface,{'fore.pageSub':update,'fore.intro':p.intro,'fore.summary.updated':update,'fore.indicator.footnote':foot,'fore.verdict.line1':p.verdict1,'fore.verdict.line2':p.verdict2,'fore.verdict.long':p.verdictLong,'fore.basis.body':p.basisBody,'fore.predict.footnote':foot,'fore.aiNotice':notice,'news.pageSub':update,'news.note':notice,'news.surchargeNote':notice,'news.dataRef':update,'news.decisionShort':c.summary,'news.decisionLine1':c.summary,'news.decisionLine2':c.guide,'news.forecastCta.desc':c.guide,'news.summary.updated':update,'news.officialNotice':p.officialNotice,'news.basisBody':foot});
});
var cards=definitions.map(function(d,i){
 var urls=[d.url].concat(d.extra||[]),card={id:'market-20261130-'+d.key,category:d.key==='jeju'?'airline':(d.key==='marine'||d.key==='eia'||d.key==='opec')?'institution':'market',priority:i+1,date:'2026-11-30',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d.published,sourcePublishedAt:d.published,sourceUpdatedAt:d.updated||null,sourceLastModifiedAt:d.lastModified||null,sourcePublicationPrecision:d.published?((d.key==='eia'||d.key==='opec')?'date':'minute'):'unknown',eventDate:d.event,sourceVerifiedAt:d.checked,sourceUrl:d.url,citationUrls:urls,sourceVerificationStatus:'original_rechecked_with_pre_cutoff_availability_evidence',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
 if(d.key==='oil')card.sourcePublicationNote='Reuters publication clock from explicit EST republication. January contracts; WTI daily comparison is November25 after the holiday.';
 if(d.key==='jet'||d.key==='marine')card.sourcePublicationNote='Initial original web read completed before 2026-11-29T23:59:59.497Z (collector start upper bound). Exact first publication clock unknown. Later HTTP receipt is separate.';
 if(d.key==='marine')card.sourceObservationDetails={imoAsAt:'2026-11-27',windwardObservationDate:'2026-11-26',windwardReportDate:'2026-11-27',windwardCheckedAt:n.windwardSourceCheckedAt};
 Object.keys(copy).forEach(function(l){var b=copy[l],a=b[d.key];card.i18n[l]={title:a[0],aiBrief:a[0],summary:b.source+': '+(d.published||b.unknown)+(d.updated?' / '+b.edited+': '+d.updated:'')+'. '+b.observed+': '+d.event+'. '+a[1],impact:a[2],sourceName:d.name,sourceRefs:urls.map(function(url){return{name:new URL(url).hostname,url:url};}),tags:[d.name],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;
});
r.newsCards=cards.concat(r.newsCards.filter(function(card){return !/^market-20261130-/.test(card.id);}));
window.AERO_MARKET_RELEASE=r;window.AERO_MARKET_NUMBERS_LATEST=n;
if(typeof window.AeroApplyNovemberNoticePeriod20261110==='function')window.AeroApplyNovemberNoticePeriod20261110();
})();
