/* November27 09:00 KST: independent observation dates, no synthetic rates. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261127,v=window.AeroDecemberView,api=window.AeroDecemberNotices;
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
      "11월 26일 서울 환율 종가 1,342.7원",
      "15:30 주간 종가가 전일보다 0.5원 내렸습니다.",
      "시장 종가이며 항공사 산정기간 평균환율·사이트 환산율이 아닙니다."
    ],
    "oil": [
      "Brent 상승 정산, WTI는 휴일 정산 없음",
      "Brent 11/26 정산 96.57(+1.96) USD/bbl. WTI는 11/25 정산 83.68을 유지합니다. 모두 2027년 1월물입니다.",
      "WTI 11/26 장중 84.84(18:21 UTC)는 정산가가 아닙니다. 공격·기뢰 피해 보도는 당사자 주장과 구분하며, 다음 달 할증료를 확정하지 않습니다."
    ],
    "jet": [
      "Singapore Jet 11월 24일 참고평가 134.16달러",
      "전 관측일 대비 −5.83 USD/bbl. 전일 확보한 평가를 오늘 원문 이력과 대조했습니다.",
      "낮은 신뢰도의 민간 참고평가입니다. 공식 MOPS 산정평균·체결가가 아닙니다."
    ],
    "iata": [
      "IATA 항공유 주간 평균 하락",
      "11월 20일 종료 주간: 세계 154.76(-8.9%), 아시아·오세아니아 145.10(-5.0%) USD/bbl.",
      "Platts 주간 평균을 IATA가 제공하며, Singapore 일별 평가·항공사 산정평균과 구분합니다."
    ],
    "marine": [
      "Windward, 11월 25일 통항 7척 관측",
      "입항 4·출항 3척, AIS 2·dark 5척입니다. IMO의 11월 23일 누계 141건·사망 25명과는 별개입니다.",
      "지원선 등을 포함한 민간 관측입니다. 전체 통항량·원유 공급량·안전 보장이 아니며 IMO 누계에 더하지 않습니다. IMO 새 누계는 기준시각 전 공개 여부 미확인으로 보류했습니다. 표에는 11/23 과거 참고 누계를 표시합니다."
    ],
    "jeju": [
      "제주항공 12월 유류할증료 인하 공시 확인",
      "한국 출발 1인 편도 USD 40·51·61·73·82·95. 12월 1~31일 발권분에 적용됩니다.",
      "탑승일이 아닌 발권일 기준입니다. 해외 출발 조건은 다르며 왕복을 두 배로 확정하지 않습니다."
    ],
    "dates": "11/27 오전 9시 기준: 환율·Brent는 26일, WTI는 휴일로 25일 정산 유지. Singapore Jet는 24일 평가, IATA·EIA는 20일 종료 주간입니다. IMO는 23일 과거 누계, Windward는 25일 관측입니다.",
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
    "jetNote": "11월 25일 새 평가는 기준시각 전 공개 여부 미확인으로 보류했습니다."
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
      "Seoul USD/KRW closes at 1,342.7 on November 26",
      "The 15:30 daytime close fell KRW 0.5.",
      "A market close, not an airline calculation-period average or the site conversion rate."
    ],
    "oil": [
      "Brent settles higher; no holiday WTI settlement",
      "Brent: 96.57 (+1.96) USD/bbl on November 26. WTI retains its November 25 settlement of 83.68. Both January 2027 contracts.",
      "WTI’s November 26 quote of 84.84 at 18:21 UTC is intraday. Attack and mine claims do not establish confirmed damage or next month’s surcharge."
    ],
    "jet": [
      "Singapore Jet: November 24 reference at USD 134.16",
      "Down USD 5.83/bbl; today’s original history matches the assessment captured yesterday.",
      "A low-confidence private assessment, not official MOPS calculation averages or a traded close."
    ],
    "iata": [
      "IATA weekly jet-fuel averages decline",
      "Week ending November 20: global 154.76 (-8.9%), Asia & Oceania 145.10 (-5.0%) USD/bbl.",
      "IATA publishes Platts weekly averages; these differ from daily Singapore assessments and airline calculation averages."
    ],
    "marine": [
      "Windward observes seven crossings on November 25",
      "Four inbound, three outbound; two AIS, five dark. Separate from IMO’s 141 cumulative incidents and 25 fatalities as of November 23.",
      "Private observations include service vessels. They are not total traffic, oil supply or a safety guarantee; do not add them to IMO totals. The newer IMO count is withheld because pre-cutoff publication is unverified. The table retains the historical November 23 reference."
    ],
    "jeju": [
      "Jeju Air’s lower December surcharges verified",
      "Korea-origin, per person one way: USD 40, 51, 61, 73, 82, 95; tickets issued December 1–31.",
      "Ticketing date applies, not travel date. Overseas-origin rules differ; do not assume a doubled round-trip total."
    ],
    "dates": "November 27, 09:00 KST cutoff: FX and Brent November 26; WTI November 25 settlement retained for the holiday. Singapore Jet November 24; IATA/EIA week ending November 20; IMO historical November 23 count; Windward November 25 observations.",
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
    "jetNote": "The November 25 assessment is withheld: publication before the cutoff is unverified."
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
      "11月26日ソウル終値は1ドル1,342.7ウォン",
      "15時30分の日中終値は前日比0.5ウォン安。",
      "市場終値であり、航空会社の算定期間平均やサイト換算レートではありません。"
    ],
    "oil": [
      "Brentは上昇、WTIは祝日で清算値なし",
      "Brentの11月26日清算値96.57（+1.96）USD/bbl。WTIは25日清算値83.68を維持。ともに2027年1月限。",
      "WTIの26日18:21 UTCの84.84は取引時間中の値です。攻撃・機雷被害の主張を確認済み被害や翌月の加算額と同一視しません。"
    ],
    "jet": [
      "Singapore Jet：11月24日の参考値134.16ドル",
      "前回比−5.83 USD/bbl。前日に取得した評価を本日原文履歴で再確認。",
      "信頼度の低い民間参考評価で、公式MOPS算定平均や取引終値ではありません。"
    ],
    "iata": [
      "IATAの週間航空燃料平均が低下",
      "11月20日終了週：世界154.76（-8.9%）、アジア・オセアニア145.10（-5.0%）USD/bbl。",
      "IATAが提供するPlatts週間平均。Singapore日次評価や航空会社の算定平均とは別です。"
    ],
    "marine": [
      "Windward、11月25日に7隻の通航を観測",
      "入域4・出域3隻、AIS2・dark5隻。IMOの11月23日時点の累計141件・死者25人とは別です。",
      "支援船などを含む民間観測で、全通航量・原油供給量・安全保証ではありません。IMO累計に加算しません。 IMOの新累計は基準時刻前の公表が未確認のため保留。表は11月23日の過去参考値です。"
    ],
    "jeju": [
      "チェジュ航空の12月引き下げ公示を確認",
      "韓国発1人片道USD 40・51・61・73・82・95。12月1～31日の発券に適用。",
      "搭乗日ではなく発券日基準。海外発は条件が異なり、往復を単純に2倍にはできません。"
    ],
    "dates": "11月27日9時（韓国時間）基準。為替・Brentは26日、WTIは祝日のため25日清算値。Singapore Jetは24日、IATA・EIAは20日終了週、IMOは23日の過去累計、Windwardは25日観測。",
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
    "jetNote": "11月25日の評価は基準時刻前の公表を確認できず保留。"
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
      "11月26日首尔汇率收于1,342.7韩元",
      "15:30日间收盘下降0.5韩元。",
      "这是市场收盘价，并非航司计算期平均汇率或网站换算汇率。"
    ],
    "oil": [
      "Brent结算上涨，WTI假日无结算",
      "Brent 11月26日结算96.57（+1.96）USD/bbl；WTI保留25日结算83.68。均为2027年1月合约。",
      "WTI 26日18:21 UTC的84.84是盘中报价。袭击和水雷损害说法不能等同于独立确认损害或下月附加费。"
    ],
    "jet": [
      "Singapore Jet：11月24日参考评估134.16美元",
      "较前次下降5.83 USD/bbl。今日原文历史记录与昨日获取的评估一致。",
      "低置信度的民间参考评估，并非官方MOPS计算平均值或成交收盘价。"
    ],
    "iata": [
      "IATA航空燃油周均价下降",
      "截至11月20日的一周：全球154.76（-8.9%），亚洲及大洋洲145.10（-5.0%）USD/bbl。",
      "IATA提供Platts周均值，须与新加坡日评估和航司计算平均值区分。"
    ],
    "marine": [
      "Windward观测11月25日通航7艘",
      "驶入4、驶出3；AIS 2、dark 5。与IMO截至11月23日累计141起事件、25人死亡分开。",
      "民间观测包含服务船舶，不是全部通航量、原油供应量或安全保证，不能加到IMO累计数据中。 IMO新累计数据无法确认在截止时刻前公开，暂不采用。表内保留11月23日历史参考。"
    ],
    "jeju": [
      "已核实济州航空12月附加费下调公告",
      "韩国出发每人单程USD 40、51、61、73、82、95，适用12月1日至31日出票。",
      "以出票日而非乘机日为准；海外出发条件不同，往返不能直接按两倍确定。"
    ],
    "dates": "11月27日09:00韩国时间截止：汇率及Brent为26日，WTI假日保留25日结算。Singapore Jet为24日；IATA及EIA为20日结束周；IMO为23日历史累计；Windward为25日观察。",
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
    "jetNote": "11月25日评估尚不能确认在截止时刻前公开，暂不采用。"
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
      "USD/KRW : clôture de Séoul à 1 342,7 le 26 novembre",
      "La clôture diurne de 15 h 30 recule de 0,5 KRW.",
      "Clôture de marché, pas moyenne de calcul des compagnies ni taux de conversion du site."
    ],
    "oil": [
      "Brent en hausse, pas de règlement WTI le jour férié",
      "Brent : 96,57 (+1,96) USD/bbl le 26 novembre. WTI : règlement du 25 novembre conservé à 83,68. Contrats janvier 2027.",
      "Le WTI à 84,84 le 26 à 18:21 UTC est intrajournalier. Les revendications d’attaques et de mines ne prouvent ni dégâts confirmés ni surcharge future."
    ],
    "jet": [
      "Singapore Jet : référence du 24 novembre à 134,16 USD",
      "Baisse de 5,83 USD/bbl. L’historique original relu correspond à l’évaluation recueillie hier.",
      "Évaluation privée de faible confiance, pas moyenne officielle MOPS ni clôture négociée."
    ],
    "iata": [
      "Les moyennes hebdomadaires IATA reculent",
      "Semaine terminée le 20 novembre : monde 154,76 (-8,9 %), Asie-Océanie 145,10 (-5,0 %) USD/bbl.",
      "Moyennes hebdomadaires Platts publiées par IATA, distinctes des évaluations quotidiennes et des moyennes des compagnies."
    ],
    "marine": [
      "Windward observe sept passages le 25 novembre",
      "Quatre entrants, trois sortants ; deux AIS, cinq sans AIS. À distinguer des 141 incidents et 25 décès cumulés par l’IMO au 23 novembre.",
      "Observations privées incluant des navires de service, pas trafic exhaustif, flux pétrolier ou garantie de sécurité. Ne pas les ajouter au cumul IMO. Le nouveau cumul IMO est exclu faute de preuve de publication avant la limite. Le tableau conserve la référence historique du 23 novembre."
    ],
    "jeju": [
      "Baisse de décembre de Jeju Air vérifiée",
      "Départ de Corée, par personne et aller simple : USD 40, 51, 61, 73, 82, 95 ; émission du 1er au 31 décembre.",
      "La date d’émission compte. Les règles au départ de l’étranger diffèrent ; ne pas doubler automatiquement pour l’aller-retour."
    ],
    "dates": "Limite : 27 novembre, 09:00 KST. Change et Brent du 26 ; règlement WTI du 25 conservé. Singapore Jet du 24 ; IATA/EIA semaine au 20 ; cumul historique IMO au 23 ; observations Windward du 25.",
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
    "jetNote": "Évaluation du 25 novembre exclue : publication avant la limite non vérifiée."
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
      "USD/KRW: Seoul-Schlusskurs 1.342,7 am 26. November",
      "Der Tageshandel schloss um 15:30 Uhr um 0,5 KRW niedriger.",
      "Marktschluss, kein Airline-Berechnungsdurchschnitt und kein Umrechnungskurs der Website."
    ],
    "oil": [
      "Brent steigt; kein WTI-Settlement am Feiertag",
      "Brent am 26. November: 96,57 (+1,96) USD/bbl. WTI bleibt beim Settlement vom 25. November: 83,68. Beide Januar 2027.",
      "WTI 84,84 am 26. November um 18:21 UTC ist ein Intradaykurs. Angriffs- und Minenbehauptungen belegen weder bestätigte Schäden noch künftige Zuschläge."
    ],
    "jet": [
      "Singapore Jet: Referenz vom 24. November bei 134,16 USD",
      "Minus 5,83 USD/bbl; die heute geprüfte Originalhistorie stimmt mit der gestern erfassten Bewertung überein.",
      "Private Bewertung mit geringer Konfidenz, kein offizieller MOPS-Durchschnitt oder gehandelter Schlusskurs."
    ],
    "iata": [
      "Wöchentliche IATA-Kerosinmittel sinken",
      "Woche bis 20. November: weltweit 154,76 (-8,9 %), Asien/Ozeanien 145,10 (-5,0 %) USD/bbl.",
      "Platts-Wochenmittel von IATA, getrennt von täglichen Singapore-Bewertungen und Airline-Berechnungsdurchschnitten."
    ],
    "marine": [
      "Windward beobachtet sieben Durchfahrten am 25. November",
      "Vier einwärts, drei auswärts; zwei AIS, fünf ohne AIS. Getrennt vom IMO-Gesamtstand von 141 Vorfällen und 25 Toten zum 23. November.",
      "Private Beobachtungen einschließlich Versorgungsschiffen, kein Gesamtverkehr, Ölfluss oder Sicherheitsnachweis. Nicht zu IMO-Zahlen addieren. Die neue IMO-Summe bleibt mangels belegter Veröffentlichung vor Stichtag ausgenommen. Die Tabelle zeigt die historische Referenz vom 23. November."
    ],
    "jeju": [
      "Jeju Air: niedrigere Dezember-Zuschläge bestätigt",
      "Ab Korea pro Person und einfachem Flug: USD 40, 51, 61, 73, 82, 95; Ausstellung 1.–31. Dezember.",
      "Es gilt das Ausstellungsdatum. Auslandsabflüge können abweichen; Hin- und Rückflug nicht automatisch verdoppeln."
    ],
    "dates": "Stichtag 27. November, 09:00 KST: Devisen und Brent vom 26.; WTI-Settlement vom 25. bleibt. Singapore Jet vom 24.; IATA/EIA Woche bis 20.; historische IMO-Summe vom 23.; Windward-Beobachtung vom 25.",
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
    "jetNote": "Bewertung vom 25. November ausgenommen: Veröffentlichung vor Stichtag ungeklärt."
  }
};
var definitions=[
{key:'fx',name:'MoneyToday · ChosunBiz',url:n.fxReferenceSourceUrl,published:n.fxSourcePublishedAt,event:'2026-11-26T15:30:00+09:00',checked:n.fxSourceCheckedAt,extra:[n.fxDaytimeCloseCorroboratingSourceUrl]},
{key:'oil',name:'Reuters · Xinhua',url:n.crudeSourceUrl,published:null,event:'Brent 2026-11-26; WTI 2026-11-25',checked:n.crudeSourceCheckedAt,extra:[n.wtiReferenceSourceUrl,n.brentContractSourceUrl]},
{key:'jet',name:'CommodityScope',url:n.singaporeJetFobReferenceSourceUrl,published:null,event:'2026-11-24',checked:n.singaporeJetSourceCheckedAt}
];
r.modified=n.lastUpdated;r.asOf=n.asOf;r.numbers=n;r.noticeCheckedAt=api.checkedAt;
r.sources=definitions.map(function(d){return[d.name,d.url];}).concat([
['CommodityScope · retained November24 assessment',n.singaporeJetFobReferenceSourceUrl],['IMO · cumulative asatNovember23',n.imoSourceUrl],['IATA / Platts · week ending November20',n.iataJetFuelTableSourceUrl],['Windward · November25 observation',n.windwardSourceUrl],
['OPEC · November1 decision; December targets',n.opecSourceUrl],['EIA · week ending November20; released November25',n.eiaJetInventorySourceUrl],
['IEA · November13 report, October observations','https://www.iea.org/reports/oil-market-report-november-2026']
]).concat(api.notices.map(function(a){return[a.code+' · December airline notice',a.url];}));
Object.keys(copy).forEach(function(lang){
 var b=copy[lang],p=r.packs[lang],c=v.copy[lang];if(!p||!c)return;
 var names=p.rows.map(function(row){return row[0];}),periods=api.notices.map(function(a){return c[a.code.toLowerCase()];}).join(' · ');
 var notice=c.summary+' '+periods+'. '+c.later+' '+c.pending,update=c.checked+': '+v.stamp()+' · '+c.market+': '+n.asOf;
 var jet=b.retained+': Singapore Jet 134.16 (2026-11-24) | IATA '+b.world+' 154.76 / '+b.asia+' 145.10 ('+b.week+' 2026-11-20) USD/bbl';
 var rows=[[c.title,c.summary,periods+'. '+c.later],[names[1],jet,b.jet[2]+' '+b.iata[2]+' '+b.jetNote],
 [names[2],'1,342.7 KRW/USD (2026-11-26 15:30 KST; −0.5)',b.fx[1]+' '+b.fx[2]],
 [names[3],'Brent 96.57 (+1.96 USD; 2026-11-26) / WTI 83.68 (2026-11-25) USD/bbl · 2027-01',b.oil[1]+' '+b.oil[2]],
 [names[4],'IMO 141 / 25 · 2026-11-23 | Windward 7 (4 / 3) · 2026-11-25',b.marine[1]+' '+b.marine[2]]];
 var oldNovember=p.faq[0],foot=b.jet[2]+' '+b.iata[2]+' '+c.officialAverage;
 Object.assign(p,{status:c.count,desc:c.summary+' '+c.guide,sub:update,newsSub:update,updated:update,updatedLabel:b.edited,intro:c.summary,rows:rows,
 summary:[c.count,c.summary,jet,rows[2][1],rows[3][1],b.marine[1]],foot:foot,basisBody:oldNovember.a+' '+c.officialAverage,
 verdict1:c.summary,verdict2:c.guide,verdictLong:c.later+' '+c.pending,note:notice,officialNotice:update+' · '+c.count,
 keyVars:[c.summary,jet,rows[2][1],rows[3][1],b.marine[1]],faq:[oldNovember,{q:c.question,a:notice+' '+c.officialAverage},{q:b.questions[0],a:b.dates},{q:b.questions[1],a:b.jet[2]+' '+c.officialAverage},{q:b.questions[2],a:b.marine[1]+' '+b.marine[2]}]});
 p.forecastOverview=Object.assign({},p.forecastOverview,{modifiedAt:r.modified,informationCutoff:n.informationCutoff,noticeCheckedAt:api.checkedAt,expectation:c.summary,confidence:c.count,basis:periods,risk:rows[4][1],note:c.officialAverage,question:c.question,rows:rows,rowTones:['down','down','down','up','hold']});
 r.rows[lang]=rows;
 p.surface=Object.assign({},p.surface,{'fore.pageSub':update,'fore.intro':p.intro,'fore.summary.updated':update,'fore.indicator.footnote':foot,'fore.verdict.line1':p.verdict1,'fore.verdict.line2':p.verdict2,'fore.verdict.long':p.verdictLong,'fore.basis.body':p.basisBody,'fore.predict.footnote':foot,'fore.aiNotice':notice,'news.pageSub':update,'news.note':notice,'news.surchargeNote':notice,'news.dataRef':update,'news.decisionShort':c.summary,'news.decisionLine1':c.summary,'news.decisionLine2':c.guide,'news.forecastCta.desc':c.guide,'news.summary.updated':update,'news.officialNotice':p.officialNotice,'news.basisBody':foot});
});
var cards=definitions.map(function(d,i){
 var urls=[d.url].concat(d.extra||[]),card={id:'market-20261127-'+d.key,category:d.key==='jeju'?'airline':(d.key==='marine'||d.key==='eia')?'institution':'market',priority:i+1,date:'2026-11-27',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d.published,sourcePublishedAt:d.published,sourceUpdatedAt:d.updated||null,sourceLastModifiedAt:d.lastModified||null,sourcePublicationPrecision:d.published?(d.key==='eia'?'date':'minute'):'unknown',eventDate:d.event,sourceVerifiedAt:d.checked,sourceUrl:d.url,citationUrls:urls,sourceVerificationStatus:d.key==='jet'?'current_original_history_matches_pre_cutoff_saved_candidate':d.key==='oil'?'Reuters_final_body_plus_dated_contract_and_settlement_corroboration':'dated_original_body_rechecked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
 if(d.key==='oil')card.sourcePublicationNote='Reuters local displayed update clock has no explicit offset; dated settlement and January-contract corroboration preceded this cutoff. WTI November26 has no settlement.';
 if(d.key==='jet')card.sourcePublicationNote='Exact source publication clock unavailable. The dated assessment was captured before this cutoff and rechecked today. Do not substitute observation date for publication time.';
 if(d.key==='marine')card.sourceObservationDetails={imoAsAt:'2026-11-23',windwardObservationDate:'2026-11-25',windwardReportDate:'2026-11-26',windwardCheckedAt:n.windwardSourceCheckedAt};
 Object.keys(copy).forEach(function(l){var b=copy[l],a=b[d.key];card.i18n[l]={title:a[0],aiBrief:a[0],summary:b.source+': '+(d.published||b.unknown)+(d.updated?' / '+b.edited+': '+d.updated:'')+'. '+b.observed+': '+d.event+'. '+a[1],impact:a[2],sourceName:d.name,sourceRefs:urls.map(function(url){return{name:new URL(url).hostname,url:url};}),tags:[d.name],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;
});
r.newsCards=cards.concat(r.newsCards.filter(function(card){return !/^market-20261127-/.test(card.id);}));
window.AERO_MARKET_RELEASE=r;window.AERO_MARKET_NUMBERS_LATEST=n;
if(typeof window.AeroApplyNovemberNoticePeriod20261110==='function')window.AeroApplyNovemberNoticePeriod20261110();
})();
