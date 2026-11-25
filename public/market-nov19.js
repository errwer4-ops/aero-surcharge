/* November 19, 09:00 KST cutoff. Retrieved afterward; original publication evidence recorded separately. */
(function(){
"use strict";
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261119_TW||window.AERO_MARKET_NUMBERS_20261119,view=window.AeroDecemberView;
if(!r||!n||!view)return;
var stamp="2026-11-19T00:13:38.031Z";
var labels={
  "ko": [
    "최종 편집",
    "자료 기준",
    "자료 발표",
    "사건·관측",
    "최초 발표시각 미제공",
    "세계",
    "아시아·오세아니아",
    "주간 종료"
  ],
  "en": [
    "Last edited",
    "Information cutoff",
    "Source publication",
    "Event / observation",
    "First publication time unavailable",
    "Global",
    "Asia & Oceania",
    "Week ending"
  ],
  "ja": [
    "最終編集",
    "情報基準",
    "資料発表",
    "事件・観測",
    "初回公表時刻不明",
    "世界",
    "アジア・オセアニア",
    "週終了"
  ],
  "zh": [
    "最后编辑",
    "资料截止",
    "来源发布",
    "事件／观测",
    "首次发布时间未知",
    "全球",
    "亚洲及大洋洲",
    "周截至"
  ],
  "fr": [
    "Dernière modification",
    "Données arrêtées au",
    "Publication de la source",
    "Événement / observation",
    "Heure de première publication inconnue",
    "Monde",
    "Asie et Océanie",
    "Semaine au"
  ],
  "de": [
    "Zuletzt bearbeitet",
    "Datenstand",
    "Quellenveröffentlichung",
    "Ereignis / Beobachtung",
    "Erstveröffentlichungszeit unbekannt",
    "Welt",
    "Asien und Ozeanien",
    "Woche bis"
  ]
};
var copy={
  "ko": {
    "jet": "싱가포르 항공유는 11월 16일 평가값 151.72달러/배럴을 날짜가 있는 참고자료로 유지합니다. 기준시각 전 공개가 확인되지 않은 새 평가는 이번 요약에 반영하지 않았습니다. 공식 MOPS 평균은 아닙니다.",
    "iata": "IATA는 11월 13일 종료 주간 평균입니다. 세계 169.82달러/배럴, 아시아·오세아니아 152.80달러/배럴이며, 같은 주간 자료임을 다시 확인했습니다.",
    "reportedMops": "12월 산정기간 10/16~11/15 · 대한항공(KE) 인용 보도 참고 · 공식 평균·단계 직접 검증 전",
    "reportedStage": "KE 보도 단계 25",
    "marketDates": "시장 자료는 관측일이 서로 다릅니다. 11월 18일 환율·원유, 11월 13일 종료 IATA 주간 평균·미국 항공유 재고, 11월 16일 싱가포르 평가 참고값을 구분해 보세요.",
    "marine": "호르무즈 선박 공격 보고가 이어지고 있습니다. JMIC의 11월 18일 봉쇄 안내는 지역 위험 SEVERE를 유지했습니다. 안전 위험과 실제 원유 공급량은 구분해야 하며, 이 소식만으로 이미 공시된 12월 유류할증료가 바뀌지는 않습니다.",
    "marineReferences": "날짜가 있는 참고자료: IMO 중동 사고 누계 138건·선원 사망 25명(11/17 기준), Windward 선박 4척 통과(11/17 기존 관측)입니다. 새 통항 집계는 기준시각 전 공개 증거가 없어 보류했습니다. 당일 사고·현재 원유량·안전 통항을 뜻하지 않습니다.",
    "questions": [
      "시장 자료의 날짜가 서로 다른 이유는 무엇인가요?",
      "항공유 참고값으로 12월 금액을 확정할 수 있나요?",
      "해상 공격 소식은 발권에 어떤 의미인가요?"
    ]
  },
  "en": {
    "jet": "The dated Singapore jet-fuel reference remains the 16 November assessment of $151.72/bbl. A newer assessment lacks proof of publication before the cutoff and is excluded here. This is not an official MOPS average.",
    "iata": "IATA figures remain weekly averages ending 13 November: world $169.82/bbl and Asia/Oceania $152.80/bbl. The same dated weekly table was checked again.",
    "reportedMops": "December calculation: Oct 16–Nov 15 · media quoting Korean Air (KE) · official average and stage not directly verified",
    "reportedStage": "KE reported stage 25",
    "marketDates": "Market observations have different dates: 18 November FX and crude; IATA weekly averages and U.S. jet stocks ending 13 November; and the dated 16 November Singapore assessment.",
    "marine": "Vessel attacks in Hormuz continue to be reported. JMIC’s November 18 blockade advisory keeps regional risk at SEVERE. Safety risk and actual oil supply are distinct; these reports do not change published December airline surcharges.",
    "marineReferences": "Dated references: IMO totals of 138 Middle East incidents and 25 seafarer deaths as of Nov 17; Windward’s previously verified four vessel crossings on Nov 17. A newer traffic count is withheld without pre-cutoff publication evidence. These are not today’s incidents, current oil volume or proof of safe passage.",
    "questions": [
      "Why do market observations have different dates?",
      "Does the jet-fuel reference confirm a December charge?",
      "What do maritime reports mean for booking?"
    ]
  },
  "ja": {
    "jet": "シンガポール航空燃料は11月16日評価の151.72ドル／バレルを日付付き参考値として維持します。新しい評価の基準時刻前公開を確認できないため、今回の要約には反映していません。公式MOPS平均ではありません。",
    "iata": "IATAは11月13日終了週の平均で、世界169.82ドル／バレル、アジア・オセアニア152.80ドル／バレルです。同じ週の資料を再確認しました。",
    "reportedMops": "12月算定期間10/16～11/15 · 大韓航空(KE)を引用した報道参考 · 公式平均・段階は直接未検証",
    "reportedStage": "KE報道の第25段階",
    "marketDates": "市場データの観測日は異なります。為替・原油は11月18日、IATA週平均と米航空燃料在庫は11月13日週末、シンガポール参考評価は11月16日です。",
    "marine": "ホルムズ海峡での船舶攻撃の報告が続いています。JMICの11月18日付封鎖案内は地域の危険度SEVEREを維持しました。安全上の危険と実際の石油供給量は別であり、この情報だけで公表済みの12月燃油サーチャージは変わりません。",
    "marineReferences": "日付付き参考資料：IMOは11月17日時点の中東の累計138件・船員死亡25人、Windwardは既に確認した11月17日の船舶通過4隻です。新しい通航集計は基準時刻前の公開を確認できず保留しました。当日の事故数、現在の石油量、安全な通航を意味しません。",
    "questions": [
      "市場データの日付が異なるのはなぜですか？",
      "航空燃料の参考値で12月の金額を確定できますか？",
      "海上の攻撃報告は発券にどう影響しますか？"
    ]
  },
  "zh": {
    "jet": "新加坡航油保留11月16日151.72美元／桶的注明日期参考值。新评估未能证实在截止时刻前公开，本次摘要未纳入。此数值并非官方MOPS均价。",
    "iata": "IATA数据仍为截至11月13日的周均价：全球169.82美元／桶，亚洲及大洋洲152.80美元／桶。已重新核对该周资料。",
    "reportedMops": "12月计算期10/16–11/15 · 引述大韩航空(KE)的报道参考 · 官方均价与档位尚未直接核验",
    "reportedStage": "KE报道档位25",
    "marketDates": "市场数据的观测日期不同：汇率及原油为11月18日；IATA周均价和美国航油库存为11月13日当周；新加坡参考评估为11月16日。",
    "marine": "霍尔木兹海峡持续出现船舶遇袭报告。JMIC11月18日封锁通告维持区域SEVERE风险评级。安全风险与实际石油供应量应区分；这些消息不会直接改变已公布的12月燃油附加费。",
    "marineReferences": "注明日期的参考数据：IMO截至11月17日的中东累计事件138起、船员死亡25人；Windward此前核实的11月17日船舶通行4艘。新通行统计缺乏截止前公开证据，暂未采用。这些不是当日事件数、当前石油运量或安全通航的证明。",
    "questions": [
      "市场数据的日期为什么不同？",
      "航油参考值能确定12月附加费吗？",
      "海上袭击消息对购票意味着什么？"
    ]
  },
  "fr": {
    "jet": "La référence datée du kérosène de Singapour reste celle du 16 novembre, à 151,72 $/baril. Une évaluation plus récente est exclue faute de preuve de publication avant l'heure limite. Ce n'est pas la moyenne officielle MOPS.",
    "iata": "Les moyennes IATA restent celles de la semaine au 13 novembre : monde 169,82 $/baril, Asie/Océanie 152,80 $/baril. Ce même tableau hebdomadaire a été vérifié à nouveau.",
    "reportedMops": "Calcul de décembre : 16 oct.–15 nov. · presse citant Korean Air (KE) · moyenne et palier officiels non vérifiés directement",
    "reportedStage": "palier KE 25 selon la presse",
    "marketDates": "Les dates diffèrent : change et brut du 18 novembre, moyennes IATA et stocks américains de la semaine au 13 novembre, référence de Singapour du 16 novembre.",
    "marine": "Les attaques de navires à Ormuz continuent d’être signalées. L’avis JMIC du 18 novembre maintient le risque régional SEVERE. Risque maritime et approvisionnement pétrolier réel sont distincts; ces annonces ne modifient pas les surcharges aériennes publiées pour décembre.",
    "marineReferences": "Références datées : bilan OMI de 138 incidents au Moyen-Orient et 25 marins morts au 17 novembre ; quatre passages de navires observés par Windward le 17 novembre, vérifiés auparavant. Un nouveau relevé est écarté faute de preuve de publication avant la limite. Ces chiffres ne mesurent ni les incidents du jour, ni le volume actuel de pétrole, ni la sécurité du passage.",
    "questions": [
      "Pourquoi les dates des données de marché diffèrent-elles ?",
      "La référence du kérosène confirme-t-elle un montant pour décembre ?",
      "Que signifient les nouvelles maritimes pour la réservation ?"
    ]
  },
  "de": {
    "jet": "Als datierte Referenz für Singapur-Kerosin bleibt die Bewertung vom 16. November mit 151,72 USD/Barrel bestehen. Eine neuere Bewertung ohne belegte Veröffentlichung vor dem Stichtzeitpunkt ist hier ausgeschlossen. Kein offizieller MOPS-Durchschnitt.",
    "iata": "Die IATA-Wochenmittel gelten weiterhin für die Woche bis 13. November: weltweit 169,82 USD/Barrel, Asien/Ozeanien 152,80 USD/Barrel. Dieselbe Wochenübersicht wurde erneut geprüft.",
    "reportedMops": "Dezember-Berechnung: 16. Okt.–15. Nov. · Medien unter Berufung auf Korean Air (KE) · offizieller Mittelwert und Stufe nicht direkt geprüft",
    "reportedStage": "KE-Stufe 25 laut Medien",
    "marketDates": "Die Beobachtungsdaten unterscheiden sich: Devisen und Rohöl vom 18. November, IATA-Wochenmittel und US-Kerosinbestände zum 13. November sowie die Singapur-Referenz vom 16. November.",
    "marine": "Weitere Schiffsangriffe in Hormuz werden gemeldet. JMIC hält im Blockadehinweis vom 18. November das regionale Risiko bei SEVERE. Sicherheitsrisiken und tatsächliche Ölversorgung sind getrennt zu betrachten; veröffentlichte Dezemberzuschläge ändern sich dadurch nicht.",
    "marineReferences": "Datierte Referenzen: IMO mit kumuliert 138 Vorfällen im Nahen Osten und 25 getöteten Seeleuten zum 17. November; Windwards zuvor bestätigte vier Schiffspassagen am 17. November. Eine neuere Verkehrszahl bleibt ohne Veröffentlichungsnachweis vor dem Stichtag unberücksichtigt. Das sind keine Tagesvorfälle, aktuellen Ölmengen oder Belege für sichere Durchfahrt.",
    "questions": [
      "Warum haben Marktdaten unterschiedliche Beobachtungsdaten?",
      "Bestätigt die Kerosinreferenz einen Dezemberzuschlag?",
      "Was bedeuten maritime Meldungen für die Buchung?"
    ]
  }
};
var definitions=[
  {
    "key": "fx",
    "name": "NEWSIS / MoneyToday",
    "url": "https://www.newsis.com/view/NISX20261118_0003873544",
    "published": "2026-11-18T16:02:19+09:00",
    "publishedDate": null,
    "updated": null,
    "event": null,
    "observed": "2026-11-18T15:30:00+09:00",
    "checked": "2026-11-19T00:05:39.980Z",
    "citations": [
      "https://www.newsis.com/view/NISX20261118_0003873544",
      "https://www.mt.co.kr/amp/economy/2026/11/18/2026111815393427821"
    ],
    "locales": {
      "ko": {
        "title": "원·달러 1,333.0원 마감…전일보다 5.2원 하락",
        "summary": "11월 18일 서울 외환시장 오후 3시 30분 주간 종가입니다.",
        "impact": "달러 비용의 원화 부담을 살피는 참고값입니다. 실시간 환율이나 항공사 산정 평균은 아닙니다."
      },
      "en": {
        "title": "USD/KRW closes at 1,333.0, down 5.2 won",
        "summary": "Seoul daytime close at 15:30 KST on 18 November.",
        "impact": "A reference for won-denominated dollar costs, not live FX or an airline calculation average."
      },
      "ja": {
        "title": "ドル・ウォンは1,333.0ウォンで終了、5.2ウォン下落",
        "summary": "11月18日15時30分（韓国時間）のソウル市場日中取引終値です。",
        "impact": "ドル費用のウォン換算負担の参考値です。リアルタイム相場や航空会社の算定平均ではありません。"
      },
      "zh": {
        "title": "美元兑韩元收于1,333.0，下降5.2韩元",
        "summary": "这是11月18日韩国时间15:30首尔市场的日间收盘价。",
        "impact": "可参考美元成本的韩元负担；不代表实时汇率或航司计算均值。"
      },
      "fr": {
        "title": "USD/KRW clôture à 1 333,0, en baisse de 5,2 wons",
        "summary": "Clôture de la séance de jour à Séoul, le 18 novembre à 15 h 30 KST.",
        "impact": "Repère pour le coût en wons des dépenses en dollars, distinct du taux instantané et de la moyenne des compagnies."
      },
      "de": {
        "title": "USD/KRW schließt bei 1.333,0, 5,2 Won niedriger",
        "summary": "Schluss der Tagessitzung in Seoul am 18. November um 15:30 Uhr KST.",
        "impact": "Orientierung für Dollarkosten in Won; kein Livekurs und kein Berechnungsdurchschnitt der Airlines."
      }
    },
    "status": "original_financial_reports_published_before_cutoff_retrieved_after_cutoff",
    "extra": {}
  },
  {
    "key": "oil",
    "name": "Yonhap Infomax / Reuters",
    "url": "https://news.einfomax.co.kr/news/articleView.html?idxno=4445440",
    "published": "2026-11-19T07:21:37+09:00",
    "publishedDate": null,
    "updated": null,
    "event": null,
    "observed": "2026-11-18",
    "checked": "2026-11-19T00:05:40.216Z",
    "citations": [
      "https://news.einfomax.co.kr/news/articleView.html?idxno=4445440",
      "https://www.businesstimes.com.sg/companies-markets/energy-commodities/oil-prices-settle-lower-traders-weigh-surplus-supply-outlook"
    ],
    "locales": {
      "ko": {
        "title": "국제유가 하락 마감…WTI 83.26달러·Brent 91.95달러",
        "summary": "11월 18일 정산에서 WTI 12월물은 3.20%, Brent 2027년 1월물은 1.28% 내렸습니다. 단위는 배럴당 달러입니다.",
        "impact": "원유 하락은 비용 부담 완화 신호지만, 항공유 평균이나 다음 달 할증료 인하를 확정하지는 않습니다."
      },
      "en": {
        "title": "Oil settles lower: WTI $83.26, Brent $91.95",
        "summary": "On 18 November, December WTI fell 3.20% and January 2027 Brent fell 1.28%. Prices are USD per barrel.",
        "impact": "Lower crude can ease cost pressure; it does not establish the jet-fuel average or next month's surcharge."
      },
      "ja": {
        "title": "原油先物が下落、WTI83.26ドル・Brent91.95ドル",
        "summary": "11月18日の清算値はWTI12月限が3.20%、Brent2027年1月限が1.28%下落。単位はドル／バレルです。",
        "impact": "原油安はコスト圧力緩和の材料ですが、航空燃料平均や翌月の燃油サーチャージを確定しません。"
      },
      "zh": {
        "title": "原油期货收跌：WTI 83.26美元、Brent 91.95美元",
        "summary": "11月18日结算，12月WTI下跌3.20%，2027年1月Brent下跌1.28%；单位为美元／桶。",
        "impact": "原油下跌有助缓解成本压力，但不能据此确定航油均价或下月附加费。"
      },
      "fr": {
        "title": "Pétrole en baisse : WTI à 83,26 $, Brent à 91,95 $",
        "summary": "Au règlement du 18 novembre, le WTI décembre a perdu 3,20 % et le Brent janvier 2027, 1,28 %. Prix en dollars par baril.",
        "impact": "Le recul du brut peut alléger les coûts, sans déterminer la moyenne du kérosène ni la prochaine surcharge."
      },
      "de": {
        "title": "Öl schließt niedriger: WTI 83,26 $, Brent 91,95 $",
        "summary": "Am 18. November sank der Dezember-WTI um 3,20 %, der Brent für Januar 2027 um 1,28 %. Preise in USD je Barrel.",
        "impact": "Günstigeres Rohöl kann Kosten entlasten, bestimmt aber weder den Kerosindurchschnitt noch den nächsten Zuschlag."
      }
    },
    "status": "original_financial_reports_published_before_cutoff_retrieved_after_cutoff",
    "extra": {
      "sourceUpdatedMinute": "2026-11-19T07:22+09:00"
    }
  },
  {
    "key": "inventory",
    "name": "EIA",
    "url": "https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/wpsr_2026_11_18.php",
    "published": null,
    "publishedDate": "2026-11-18",
    "updated": null,
    "event": null,
    "observed": "2026-11-13",
    "checked": "2026-11-19T00:08:04.840Z",
    "citations": [
      "https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/wpsr_2026_11_18.php",
      "https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/download/table6.csv",
      "https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=WKJSTUS1&f=W",
      "https://www.eia.gov/petroleum/supply/weekly/includes/wpsr-calendar.json"
    ],
    "locales": {
      "ko": {
        "title": "미국 항공유 재고, 한 주 동안 216.4만 배럴 증가",
        "summary": "EIA의 11월 18일 발표에서 11월 13일 주간 말 재고는 4,414.3만 배럴로, 전주 4,197.9만 배럴보다 늘었습니다.",
        "impact": "미국 내 공급 여건의 참고자료입니다. 아시아 항공유 수급이나 한국 유류할증료와는 구분해서 봐야 합니다."
      },
      "en": {
        "title": "U.S. jet-fuel stocks rise by 2.164 million barrels",
        "summary": "EIA's 18 November release puts stocks for the week ending 13 November at 44.143 million barrels, up from 41.979 million.",
        "impact": "This describes U.S. supply conditions, not Asian jet-fuel availability or Korean airline surcharges."
      },
      "ja": {
        "title": "米航空燃料在庫、1週間で216.4万バレル増",
        "summary": "EIAの11月18日発表では、11月13日週末の在庫は4,414.3万バレル。前週の4,197.9万バレルから増加しました。",
        "impact": "米国内の需給を見る参考資料であり、アジアの航空燃料需給や韓国の燃油サーチャージとは区別が必要です。"
      },
      "zh": {
        "title": "美国航油库存一周增加216.4万桶",
        "summary": "EIA于11月18日公布，截至11月13日当周库存为4,414.3万桶，高于前周的4,197.9万桶。",
        "impact": "这是美国供应状况的参考，应与亚洲航油供应及韩国航司附加费区分。"
      },
      "fr": {
        "title": "Les stocks américains de kérosène gagnent 2,164 millions de barils",
        "summary": "Selon l'EIA le 18 novembre, les stocks au 13 novembre atteignent 44,143 millions de barils, contre 41,979 millions une semaine avant.",
        "impact": "Indicateur de l'offre américaine, à distinguer de la disponibilité du kérosène en Asie et des surcharges coréennes."
      },
      "de": {
        "title": "US-Kerosinbestände steigen um 2,164 Mio. Barrel",
        "summary": "Laut EIA vom 18. November lagen die Bestände am 13. November bei 44,143 Mio. Barrel, nach 41,979 Mio. in der Vorwoche.",
        "impact": "Hinweis zur Versorgung in den USA; getrennt von asiatischem Kerosinangebot und koreanischen Zuschlägen zu betrachten."
      }
    },
    "status": "official_dated_archive_and_series_verified_after_cutoff_release_date_before_cutoff",
    "extra": {
      "sourcePublicationDate": "2026-11-18",
      "scheduledReleaseAt": "2026-11-18T10:30:00-05:00",
      "sourcePublicationEvidence": "Dated EIA archive explicitly states week ending11/13 and release11/18. Calendar schedules10:30ET; do not claim exact actual server publication from calendar. Current CSV exactly matches dated archivedCSV SHA. Independent official dnav series shows44143 thousand bbl11/13 and release11/18.",
      "sourceLastModifiedAt": "2026-11-18T16:32:20Z"
    }
  },
  {
    "key": "adnoc",
    "name": "ADNOC L&S / Reuters",
    "url": "https://adnocls.ae/en/news-and-media/press-releases/2026/november-17-statement",
    "published": null,
    "publishedDate": "2026-11-18",
    "updated": null,
    "event": "2026-11-17",
    "observed": null,
    "checked": "2026-11-19T00:06:01.524Z",
    "citations": [
      "https://adnocls.ae/en/news-and-media/press-releases/2026/november-17-statement",
      "https://www.straitstimes.com/world/middle-east/uaes-adnoc-ls-says-one-crew-member-missing-after-attack-on-its-vessel-in-hormuz"
    ],
    "locales": {
      "ko": {
        "title": "ADNOC, 호르무즈 피격 선박 선원 1명 실종·11명 부상 발표",
        "summary": "ADNOC L&S는 17일 저녁 호르무즈를 통과하던 자사 선박이 공격받았다고 18일 밝혔습니다. 회사에 따르면 선원 1명이 실종됐고 11명이 다쳤으며, 나머지 선원은 대피했습니다.",
        "impact": "회사 발표에 따른 인명 피해입니다. 선박 이름은 공개되지 않아 다른 피격 보고와 동일한 사건으로 단정하지 않습니다."
      },
      "en": {
        "title": "ADNOC reports one missing and 11 injured after vessel attack",
        "summary": "ADNOC L&S said on November 18 that its vessel was attacked in Hormuz the previous evening. The company reported one missing crew member, 11 injured and the others evacuated.",
        "impact": "These are the operator’s figures. The unnamed vessel cannot be conclusively matched to other attack reports."
      },
      "ja": {
        "title": "ADNOC、船舶攻撃で1人行方不明・11人負傷と発表",
        "summary": "ADNOC L&Sは18日、前日夕方にホルムズ海峡を通過中の自社船が攻撃されたと発表しました。同社によると船員1人が行方不明、11人が負傷し、他の船員は避難しました。",
        "impact": "人的被害は運航会社の発表です。船名は公表されておらず、他の攻撃報告と同じ事件とは断定できません。"
      },
      "zh": {
        "title": "ADNOC称船舶遇袭造成1人失踪、11人受伤",
        "summary": "ADNOC L&S于18日表示，旗下船舶于前一晚经过霍尔木兹海峡时遇袭。据公司称，1名船员失踪、11人受伤，其他船员已撤离。",
        "impact": "伤亡数字来自运营方声明。船名未公开，不能断定与其他遇袭报告为同一事件。"
      },
      "fr": {
        "title": "ADNOC annonce un disparu et 11 blessés après une attaque",
        "summary": "ADNOC L&S a déclaré le 18 novembre qu’un de ses navires avait été attaqué la veille au soir dans Ormuz. Selon l’entreprise, un marin est disparu, 11 sont blessés et les autres ont été évacués.",
        "impact": "Ce bilan provient de l’opérateur. Le navire n’est pas nommé: son lien avec d’autres signalements n’est pas établi."
      },
      "de": {
        "title": "ADNOC meldet einen Vermissten und 11 Verletzte nach Angriff",
        "summary": "ADNOC L&S meldete am 18. November einen Angriff auf ein eigenes Schiff in Hormuz am Vorabend. Laut Unternehmen wird ein Seemann vermisst, 11 wurden verletzt und die übrigen evakuiert.",
        "impact": "Die Angaben stammen vom Betreiber. Der Schiffsname fehlt; eine Gleichsetzung mit anderen Angriffsmeldungen ist nicht belegt."
      }
    },
    "status": "operator_statement_with_pre_cutoff_Reuters_corroboration_not_independent_casualty_confirmation",
    "extra": {
      "sourcePublicationDate": "2026-11-18",
      "availabilityUpperBound": "2026-11-18T08:35:04Z",
      "availabilityEvidenceUrl": "https://www.straitstimes.com/world/middle-east/uaes-adnoc-ls-says-one-crew-member-missing-after-attack-on-its-vessel-in-hormuz",
      "sourcePublicationEvidence": "Company originalHTTP200 datedNovember18, despite URLslugNovember17. Reuters article hosted byStraitsTimesHTTP200 corroborates all used counts and eventday; itsJSONLD datePublished2026-11-18T15:45:03+08:00, dateModified16:35:04+08:00. Use the later modification time as conservative availability bound of checked story version; do not transfer it to company sourcePublishedAt.",
      "officialPostCreatedAtDerived": null,
      "eventAt": null,
      "corroboratingPublishedAt": "2026-11-18T07:45:03Z",
      "corroboratingModifiedAt": "2026-11-18T08:35:04Z"
    }
  },
  {
    "key": "ukmto211",
    "name": "UKMTO",
    "url": "https://www.ukmto.org/-/media/ukmto/products/20261118-ukmto_warning_211.pdf?rev=b815af67b1154ddf81387d720c961d0a",
    "published": null,
    "publishedDate": "2026-11-18",
    "updated": null,
    "event": "2026-11-17",
    "observed": null,
    "checked": "2026-11-19T00:06:32.496Z",
    "citations": [
      "https://www.ukmto.org/-/media/ukmto/products/20261118-ukmto_warning_211.pdf?rev=b815af67b1154ddf81387d720c961d0a",
      "https://pbs.twimg.com/media/HXZjdjYWsAE6rAQ.png?name=orig",
      "https://x.com/UK_MTO/status/2122993996255338573",
      "https://sh1n.org/tweets/ukmto-warning-211-26-click-here-to-view-the-full-product-maritimesecurity-marsec-2122994015788249340"
    ],
    "locales": {
      "ko": {
        "title": "UKMTO, 17일 유조선 피격 뒤 선원 1명 수색 보고",
        "summary": "18일 발표된 경보 211은 17일 카사브 북쪽 13해리 유조선 피격을 뒤늦게 보고했습니다. 화재는 진압됐지만 선원 1명이 실종돼 수색·구조가 진행 중이라고 밝혔습니다.",
        "impact": "정확한 사건 시각·선명·피해 규모는 미확인입니다. 다른 기관의 실종자 보고와 같은 사건인지 확인되지 않아 합산하지 않습니다."
      },
      "en": {
        "title": "UKMTO reports search after November 17 tanker attack",
        "summary": "Warning 211, released November 18, gives a late report of a tanker hit 13 NM north of Khasab on November 17. The fire was extinguished; one crew member remained missing.",
        "impact": "Exact incident time, vessel identity and damage remain unconfirmed. Do not add this missing-person report to potentially overlapping accounts."
      },
      "ja": {
        "title": "UKMTO、17日のタンカー被弾後に船員1人を捜索と報告",
        "summary": "18日発表の警報211は、17日にハサブ北方13海里で起きたタンカーへの攻撃を遅れて報告しました。火災は鎮火しましたが、船員1人が行方不明で捜索中です。",
        "impact": "正確な時刻、船名、被害規模は未確認です。他の発表と同じ事件か確認できないため、行方不明者数は合算しません。"
      },
      "zh": {
        "title": "UKMTO报告17日油轮遇袭后搜寻1名失踪船员",
        "summary": "18日发布的警报211迟报了17日发生于海塞卜以北13海里处的油轮遇袭事件。火灾已扑灭，1名船员失踪，搜救仍在进行。",
        "impact": "具体时间、船名及损失规模尚未确认。由于可能与其他报告重叠，不合并计算失踪人数。"
      },
      "fr": {
        "title": "UKMTO rapporte une recherche après l’attaque du 17 novembre",
        "summary": "Publié le 18 novembre, l’avis 211 rapporte tardivement un pétrolier touché le 17 à 13 milles au nord de Khasab. L’incendie est éteint; un marin reste porté disparu.",
        "impact": "L’heure précise, l’identité du navire et les dommages restent inconnus. Ne pas additionner ce bilan à des témoignages potentiellement liés."
      },
      "de": {
        "title": "UKMTO meldet Suche nach Tankerangriff vom 17. November",
        "summary": "Die am 18. November veröffentlichte Warnung 211 berichtet verspätet von einem Treffer 13 Seemeilen nördlich von Khasab am 17. November. Das Feuer ist gelöscht; ein Besatzungsmitglied wird vermisst.",
        "impact": "Genaue Uhrzeit, Schiffsname und Schadensumfang bleiben unbestätigt. Vermisstenzahlen möglicherweise überlappender Berichte dürfen nicht addiert werden."
      }
    },
    "status": "official_bulletin_image_verified_after_cutoff_pre_cutoff_distribution_corroborated",
    "extra": {
      "sourcePublicationDate": "2026-11-18",
      "availabilityUpperBound": "2026-11-18T10:04:00Z",
      "availabilityEvidenceUrl": "https://sh1n.org/tweets/ukmto-warning-211-26-click-here-to-view-the-full-product-maritimesecurity-marsec-2122994015788249340",
      "sourcePublicationEvidence": [
        "X snowflake ID2122993996255338573 encodes10:03:06.685Z; derived creation time, not independently displayed exact publication time.",
        "Sh1 repost page explicitly dated November18 10:03AMUTC links the same official211 PDF. Minute-level timestamp permits conservative upper bound10:04Z.",
        "Official @UK_MTO post mirror links the original211 CDN image; full image downloaded HTTP200 and visually read. OfficialPDF direct access403, isolated to that delivery method."
      ],
      "officialPostCreatedAtDerived": "2026-11-18T10:03:06.685Z",
      "eventAt": null
    }
  },
  {
    "key": "ukmto212",
    "name": "UKMTO",
    "url": "https://x.com/UK_MTO/status/2123182021308559506",
    "published": null,
    "publishedDate": "2026-11-18",
    "updated": null,
    "event": "2026-11-18",
    "observed": null,
    "checked": "2026-11-19T00:06:32.337Z",
    "citations": [
      "https://x.com/UK_MTO/status/2123182021308559506",
      "https://pbs.twimg.com/media/HXcHv7KXYAA5Nsy.png?name=orig",
      "https://sh1n.org/tweets/20261118-ukmto-warning-212-26-maritimesecurity-marsec-2123182042259071347"
    ],
    "locales": {
      "ko": {
        "title": "UKMTO: 호르무즈 출항 유조선 기관실 피격",
        "summary": "경보 212에 따르면 11월 18일 16:45 UTC 카사브 북쪽 6해리에서 출항 유조선 기관실에 미상 발사체가 명중했습니다. 선원 전원은 안전하게 확인됐습니다.",
        "impact": "선체 손상과 환경 영향은 미확인입니다. 통항 중 공격은 공급 경로의 위험을 보여주지만 공급 감소량을 확정하지는 않습니다."
      },
      "en": {
        "title": "UKMTO reports engine-room strike on outbound tanker",
        "summary": "Warning 212 reports an unknown projectile hit a tanker’s engine room 6 NM north of Khasab at 16:45 UTC on November 18. All crew were safe and accounted for.",
        "impact": "Damage and environmental effects remain unknown. An attack during transit indicates route risk, not a quantified supply loss."
      },
      "ja": {
        "title": "UKMTO、ホルムズ海峡を出るタンカーの機関室被弾を報告",
        "summary": "警報212によると、11月18日16:45UTC、ハサブ北方6海里で出航中のタンカーの機関室に不明の飛翔体が命中しました。全乗組員の安全が確認されています。",
        "impact": "船体損傷と環境への影響は未確認です。航行中の攻撃は輸送経路の危険を示しますが、供給減少量は確定できません。"
      },
      "zh": {
        "title": "UKMTO：驶出霍尔木兹海峡的油轮机舱遇袭",
        "summary": "警报212称，11月18日16:45UTC，一艘驶出海峡的油轮在海塞卜以北6海里处机舱被不明弹体击中。全体船员安全并已确认下落。",
        "impact": "船体损伤及环境影响仍未明确。航行途中遇袭反映运输风险，但无法据此计算供应损失。"
      },
      "fr": {
        "title": "UKMTO signale une frappe sur un pétrolier sortant d’Ormuz",
        "summary": "L’alerte 212 rapporte un impact dans la salle des machines, à 6 milles au nord de Khasab le 18 novembre à 16 h 45 UTC. Tout l’équipage est déclaré en sécurité.",
        "impact": "Les dommages et effets environnementaux restent inconnus. Cette attaque révèle un risque de transport, sans chiffrer une perte d’approvisionnement."
      },
      "de": {
        "title": "UKMTO meldet Treffer auf auslaufendem Tanker",
        "summary": "Warnung 212 meldet am 18. November um 16:45 UTC einen unbekannten Geschosstreffer im Maschinenraum, 6 Seemeilen nördlich von Khasab. Alle Besatzungsmitglieder sind sicher und erfasst.",
        "impact": "Schäden und Umweltauswirkungen bleiben unbekannt. Der Angriff zeigt ein Transportrisiko, beziffert aber keinen Versorgungsausfall."
      }
    },
    "status": "official_bulletin_image_verified_after_cutoff_pre_cutoff_distribution_corroborated",
    "extra": {
      "sourcePublicationDate": "2026-11-18",
      "availabilityUpperBound": "2026-11-18T22:31:00Z",
      "availabilityEvidenceUrl": "https://sh1n.org/tweets/20261118-ukmto-warning-212-26-maritimesecurity-marsec-2123182042259071347",
      "sourcePublicationEvidence": [
        "X snowflake ID2123182021308559506 encodes22:30:15.351Z; derived creation time, not independently displayed exact publication time.",
        "Sh1 repost page explicitly dated November18 10:30PMUTC quotes official warning212-26 and links source post. Conservative minute bound22:31Z.",
        "Official post mirror links original212 CDN image. Image fetched HTTP200 and all content visually verified."
      ],
      "officialPostCreatedAtDerived": "2026-11-18T22:30:15.351Z",
      "eventAt": "2026-11-18T16:45:00Z"
    }
  },
  {
    "key": "jmic017",
    "name": "JMIC / UKMTO",
    "url": "https://www.ukmto.org/-/media/ukmto/products/jmic-advisory-note-01726-blockade-update.pdf?rev=ca07d9284c0d484db848d59387f671d0",
    "published": null,
    "publishedDate": "2026-11-18",
    "updated": null,
    "event": null,
    "observed": "2026-11-18",
    "checked": "2026-11-19T00:06:32.203Z",
    "citations": [
      "https://www.ukmto.org/-/media/ukmto/products/jmic-advisory-note-01726-blockade-update.pdf?rev=ca07d9284c0d484db848d59387f671d0",
      "https://pbs.twimg.com/media/HXazm6mXYAAPLWC.png?name=orig",
      "https://x.com/UK_MTO/status/2123087225411809593",
      "https://www.officialmiddleeastalerts.sicurogroup.com/"
    ],
    "locales": {
      "ko": {
        "title": "JMIC 봉쇄 안내 갱신…지역 위험 SEVERE 유지",
        "summary": "11월 18일자 봉쇄 안내 017은 이란 항만·연안에 대한 미국의 봉쇄 집행을 다룹니다. JMIC는 관련 해역의 위험을 SEVERE로 유지하며 추가 적대행위 가능성을 경고했습니다.",
        "impact": "개별 선박 공격 보고나 원유 흐름 측정은 아닙니다. 기존 11월 15일 위험평가 114와 구분해 봐야 합니다."
      },
      "en": {
        "title": "JMIC blockade advisory keeps regional risk at SEVERE",
        "summary": "November 18 advisory 017 addresses U.S. blockade enforcement at Iranian ports and coasts. JMIC retains its SEVERE regional assessment and warns of further hostile activity.",
        "impact": "This is neither a new vessel-attack report nor an oil-flow measure. It is separate from November 15 threat-assessment 114."
      },
      "ja": {
        "title": "JMIC、封鎖情報を更新し地域の危険度SEVEREを維持",
        "summary": "11月18日付の封鎖案内017は、米国によるイランの港湾・沿岸の封鎖執行を扱います。JMICは関連海域の危険度SEVEREを維持し、さらなる敵対行為を警告しました。",
        "impact": "個別船舶への新たな攻撃報告や石油輸送量の指標ではありません。11月15日付の脅威評価114とは別の文書です。"
      },
      "zh": {
        "title": "JMIC更新封锁通告，区域风险维持SEVERE",
        "summary": "11月18日的封锁通告017涉及美国对伊朗港口及沿岸的封锁执法。JMIC维持相关海域SEVERE风险评级，并警告可能出现进一步敌对行动。",
        "impact": "这不是新的船舶遇袭报告，也不是石油流量指标；须与11月15日的威胁评估114区分。"
      },
      "fr": {
        "title": "JMIC maintient le risque régional à SEVERE",
        "summary": "L’avis 017 du 18 novembre concerne le blocus américain des ports et côtes iraniens. JMIC maintient l’évaluation régionale SEVERE et avertit du risque de nouvelles actions hostiles.",
        "impact": "Il ne décrit pas une nouvelle attaque précise et ne mesure pas les flux pétroliers. Il est distinct de l’évaluation 114 du 15 novembre."
      },
      "de": {
        "title": "JMIC hält regionales Risiko auf SEVERE",
        "summary": "Hinweis 017 vom 18. November behandelt die US-Blockade iranischer Häfen und Küsten. JMIC belässt die regionale Bewertung bei SEVERE und warnt vor weiteren feindlichen Handlungen.",
        "impact": "Dies ist weder eine neue konkrete Angriffsmeldung noch eine Ölflussmessung. Die Gefahrenbewertung 114 vom 15. November bleibt ein separates Dokument."
      }
    },
    "status": "official_bulletin_image_verified_after_cutoff_pre_cutoff_distribution_corroborated",
    "extra": {
      "sourcePublicationDate": "2026-11-18",
      "availabilityUpperBound": "2026-11-18T16:14:00Z",
      "availabilityEvidenceUrl": "https://www.officialmiddleeastalerts.sicurogroup.com/",
      "sourcePublicationEvidence": [
        "Official image itself is dated November18. OriginalUKMTO post identifier encodes16:13:34.248Z, labelled as derived timestamp.",
        "Sicuro official-source tracker search-indexed snapshot expressly attributes JMIC017 distribution to UKMTO at November18 16:13UTC and links the exact source post; saved in maritime/web-6.json. Fresh tracker landing page subsequently no longer includes this older item. This indexed mirror is timestamp corroboration only; factual wording comes from official CDN page1 image.",
        "Original CDN page1 downloaded HTTP200 and visually verified. Exact officialPDF indexed text agrees with page1; direct PDF403 and webopen unavailable. Appended U.S.NCAGS details not independently read in full."
      ],
      "officialPostCreatedAtDerived": "2026-11-18T16:13:34.248Z",
      "eventAt": null,
      "advisorySeries": "blockade_advisory_017_26_not_threat_assessment_114"
    }
  }
];

r.modified=Date.parse(r.modified)>Date.parse(stamp)?r.modified:stamp;r.asOf=n.asOf;r.numbers=n;
r.sources=definitions.map(function(d){return [d.name,d.url];}).concat([
 ['CommodityScope · dated November 16 private assessment; newer value withheld','https://commodityscope.com/prices/singapore-jet-kerosene'],
 ['IATA / Platts · unchanged week ending 2026-11-13','https://www.iata.org/en/publications/economics/fuel-monitor/'],
 ['IATA / Platts · original weekly table','https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg'],
 ['MoneyToday · December and November KE reported MOPS; not direct official averages','https://www.mt.co.kr/index.php/industry/2026/11/16/2026111615451527605'],
 ['NEWSIS · December KE reported reference','https://www.newsis.com/view/NISX20261116_0003869952'],
 ['JMIC 114 · 2026-11-15 13:00 UTC; separate assessment','https://www.ukmto.org/-/media/ukmto/products/update-114_jmic_advisory_15-nov.pdf?rev=be65cfbd755a41c4816feba6cef4401c'],
 ['IMO · unchanged cumulative counts as of November 17','https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx'],
 ['Windward · retained November 17 observation; newer edition withheld','https://insights.windward.ai/'],
 ['EIA · historical Q3 2026 petroleum transit','https://www.eia.gov/outlooks/steo/report/energysecurity/article.php'],
 ['OPEC · November 1 December-target decision; unchanged','https://www.opec.org/pr-detail/620-1-november-2026.html'],
 ['IEA · November 13 report, October supply; unchanged','https://www.iea.org/reports/oil-market-report-november-2026']
]).concat(window.AeroDecemberNotices.notices.map(function(notice){return [notice.code+' · December airline notice',notice.url];}));
Object.keys(labels).forEach(function(lang){
 var p=r.packs[lang],c=view.copy[lang],l=labels[lang],b=copy[lang];
 if(!p||!c)return;
 var nov=p.faq[0],names=p.rows.map(function(row){return row[0];});
 var periods=window.AeroDecemberNotices.notices.map(function(notice){return c[notice.code.toLowerCase()];}).join(' · ');
 var notice=c.summary+' '+periods+'. '+c.later+' '+c.pending;
 var update=c.checked+': '+view.stamp()+' · '+c.market+': '+n.asOf;
 var jetValue='Singapore Jet 151.72 (2026-11-16) | IATA '+l[5]+' 169.82 / '+l[6]+' 152.80 ('+l[7]+' 2026-11-13) USD/bbl';
 var fx=definitions[0].locales[lang],oil=definitions[1].locales[lang];
 var rows=[
  [c.title,c.summary,periods+'. '+c.later],
  [names[1],jetValue,b.jet+' · '+b.iata],
  [names[2],'1,333.0 KRW/USD (2026-11-18 15:30 KST; −5.2)',fx.summary+' · '+fx.impact],
  [names[3],'Brent 91.95 (2027-01) / WTI 83.26 (2026-12) USD/bbl · 2026-11-18',oil.summary+' · '+oil.impact],
  [names[4],'JMIC 017 · SEVERE (2026-11-18) · UKMTO 211 / 212',b.marine+' '+b.marineReferences]
 ];
 var foot=b.jet+' · '+b.iata+' · '+b.reportedMops+' (165.66 USD/bbl · 394.44 cents/gal · '+b.reportedStage+')';
 p.status=c.count+' ('+window.AeroDecemberNotices.notices.map(function(notice){return notice.code;}).join(' · ')+')';
 Object.assign(p,{desc:c.summary+' '+c.guide,sub:update,newsSub:update,updated:update,updatedLabel:l[0],
  intro:c.summary,rows:rows,summary:[p.status,c.summary,jetValue,rows[2][1],rows[3][1],b.marine],
  foot:foot,basisBody:nov.a+' '+c.officialAverage+' '+b.reportedMops,
  verdict1:c.summary,verdict2:c.guide,verdictLong:c.later+' '+c.pending,note:notice,
  officialNotice:update+' · '+p.status,keyVars:[c.summary,jetValue,rows[2][1],rows[3][1],b.marine],
  faq:[nov,{q:c.question,a:notice+' '+c.officialAverage},{q:b.questions[0],a:b.marketDates},{q:b.questions[1],a:b.jet+' '+c.officialAverage},{q:b.questions[2],a:b.marine+' '+b.marineReferences}]});
 var overview=p.forecastOverview;
 p.forecastOverview=Object.assign({},overview,{modifiedAt:r.modified,informationCutoff:n.informationCutoff,expectation:c.summary,
  confidence:c.count,basis:periods,risk:rows[4][1],note:c.officialAverage,question:c.question,
  rows:[[c.title,c.summary,periods+'. '+c.later],[names[1],jetValue,b.jet],[names[2],rows[2][1],fx.impact],[names[3],rows[3][1],oil.impact],[names[4],rows[4][1],b.marine+' '+b.marineReferences]],
  rowTones:['down','hold','down','down','hold']});
 r.rows[lang]=rows;
 p.surface=Object.assign({},p.surface,{'fore.pageSub':p.sub,'fore.intro':p.intro,'fore.summary.updated':update,'fore.indicator.footnote':p.foot,
  'fore.verdict.line1':p.verdict1,'fore.verdict.line2':p.verdict2,'fore.verdict.long':p.verdictLong,'fore.basis.body':p.basisBody,'fore.predict.footnote':p.foot,'fore.aiNotice':notice,
  'news.pageSub':p.newsSub,'news.note':notice,'news.surchargeNote':notice,'news.dataRef':p.sub,'news.decisionShort':c.summary,'news.decisionLine1':c.summary,
  'news.decisionLine2':c.guide,'news.forecastCta.desc':c.guide,'news.summary.updated':update,'news.officialNotice':p.officialNotice,'news.basisBody':p.foot});
});
var cards=definitions.map(function(def,i){
 var card={id:'market-20261119-'+def.key,category:['fx','oil','inventory'].indexOf(def.key)>=0?'market':'institution',priority:i+1,
  date:'2026-11-19',dateKind:'site_update',publishedAt:stamp,updatedAt:stamp,informationCutoff:n.informationCutoff,
  reportedDate:def.published||def.publishedDate||null,sourcePublishedAt:def.published,sourceUpdatedAt:def.updated,eventDate:def.event,
  sourceAsAt:def.observed||null,sourceVerifiedAt:def.checked,sourceUrl:def.url,citationUrls:def.citations,
  sourceVerificationStatus:def.status,badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
 if(!def.published)card.sourcePublicationNote='Exact first publication time unavailable; dated source and corroborating availability evidence precede the cutoff. Retrieval occurred afterward.';
 Object.assign(card,def.extra||{});
 Object.keys(labels).forEach(function(lang){
  var l=labels[lang],a=def.locales[lang],publication=def.published||(def.publishedDate+' ('+l[4]+')'),dates=l[2]+': '+publication+'. ';
  if(def.event||def.observed)dates+=l[3]+': '+(def.event||def.observed)+'. ';
  card.i18n[lang]={title:a.title,aiBrief:a.title,summary:dates+a.summary,impact:a.impact,sourceName:def.name,
   sourceRefs:card.citationUrls.map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[def.name],links:[],faq:[]};
 });
 card.i18n.cn=card.i18n.zh;return card;
});
r.newsCards=cards.concat(r.newsCards.filter(function(card){return !/^market-20261119-/.test(card.id);}));
window.AERO_MARKET_RELEASE=r;window.AERO_MARKET_NUMBERS_LATEST=n;
if(typeof window.AeroApplyNovemberNoticePeriod20261110==='function')window.AeroApplyNovemberNoticePeriod20261110();
})();
