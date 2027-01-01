/* Independently checked December notices; preserve market timestamps and archived articles. */
(function(){
  'use strict';
  var api=window.AeroDecemberNotices, editedAt='2026-11-17T11:44:43Z', twEditedAt='2026-11-19T06:53:34.408Z';
  if(!api)return;
  var rs=window.AeroAirSeoulDecember;
  if(rs){var priorApi=api;api=Object.assign({},api,{notices:api.notices.concat(rs.notice),checkedAt:rs.notice.verifiedAt,getNotice:function(code){return code==='RS'?rs.notice:priorApi.getNotice(code);}});}
  var legacyCopy={
  "ko": {
    "scope": "한국 출발 · 1인 편도 · KRW",
    "keNews": "대한항공, 12월 국제선 유류할증료 인하 공시",
    "ozNews": "아시아나, 12월 1~16일 국제선 유류할증료 공시",
    "keBody": "한국 출발 편도 9개 거리 구간은 50,800~377,800원입니다. 12월 1~31일 발권분에 적용됩니다.",
    "ozBody": "한국 출발 편도 9개 거리 구간은 57,500~322,400원입니다. 12월 1~16일 발권분에 적용되며, 17일부터 통합 항공사 기준으로 바뀝니다.",
    "basis": "탑승일이 아닌 발권일 기준입니다. 해외 출발 금액은 다를 수 있어 왕복 총액을 단순 확정할 수 없습니다.",
    "later": "아시아나는 12월 17일부터 통합 항공사 기준이 적용됩니다. 이후 금액은 별도 확인이 필요합니다.",
    "title": "12월 공시 확인"
  },
  "en": {
    "scope": "Departing Korea · one person, one way · KRW",
    "keNews": "Korean Air announces lower December international surcharges",
    "ozNews": "Asiana publishes international surcharges for December 1–16",
    "keBody": "Nine Korea-origin one-way distance bands range from KRW 50,800 to 377,800, for tickets issued December 1–31.",
    "ozBody": "Nine Korea-origin one-way distance bands range from KRW 57,500 to 322,400, for tickets issued December 1–16. Integrated-airline rules apply from December 17.",
    "basis": "Ticketing date, not travel date, determines the charge. Overseas-origin charges may differ; a round-trip total cannot simply be assumed.",
    "later": "From December 17, Asiana applies the integrated airline’s surcharge. Check the subsequent amounts separately.",
    "title": "December notices verified"
  },
  "ja": {
    "scope": "韓国発・1人片道・KRW",
    "keNews": "大韓航空、12月国際線燃油サーチャージ引き下げを公示",
    "ozNews": "アシアナ航空、12月1～16日国際線燃油サーチャージを公示",
    "keBody": "韓国発片道9区分は50,800～377,800ウォン。12月1～31日の発券に適用されます。",
    "ozBody": "韓国発片道9区分は57,500～322,400ウォン。12月1～16日の発券に適用され、17日から統合航空会社の基準になります。",
    "basis": "搭乗日ではなく発券日が基準です。海外発の金額は異なる場合があり、往復総額を単純に確定できません。",
    "later": "アシアナ航空は12月17日から統合航空会社の基準を適用します。それ以降の金額は別途確認が必要です。",
    "title": "12月の公示を確認"
  },
  "zh": {
    "scope": "韩国出发·每人单程·韩元 KRW",
    "keNews": "大韩航空公告下调12月国际线燃油附加费",
    "ozNews": "韩亚航空公布12月1日至16日国际线燃油附加费",
    "keBody": "韩国出发单程9个距离区间为50,800至377,800韩元，适用于12月1日至31日出票。",
    "ozBody": "韩国出发单程9个距离区间为57,500至322,400韩元，适用于12月1日至16日出票。17日起适用整合后航司标准。",
    "basis": "以出票日而非乘机日为准。海外出发金额可能不同，不能直接认定往返总额。",
    "later": "韩亚航空自12月17日起适用整合后航空公司的标准。之后的金额须另行确认。",
    "title": "12月公告已核实"
  },
  "fr": {
    "scope": "Départ de Corée · une personne, aller simple · KRW",
    "keNews": "Korean Air annonce une baisse des surcharges internationales de décembre",
    "ozNews": "Asiana publie les surcharges internationales du 1er au 16 décembre",
    "keBody": "Les neuf tranches au départ de Corée vont de 50 800 à 377 800 KRW par aller simple, pour une émission du 1er au 31 décembre.",
    "ozBody": "Les neuf tranches au départ de Corée vont de 57 500 à 322 400 KRW par aller simple, pour une émission du 1er au 16 décembre. Les règles de la compagnie intégrée s’appliquent dès le 17.",
    "basis": "La date d’émission compte, pas celle du vol. Les départs de l’étranger peuvent être tarifés différemment ; le total aller-retour ne peut être présumé.",
    "later": "À partir du 17 décembre, Asiana applique les règles de la compagnie intégrée. Les montants ultérieurs restent à vérifier.",
    "title": "Annonces de décembre vérifiées"
  },
  "de": {
    "scope": "Ab Korea · eine Person, einfacher Flug · KRW",
    "keNews": "Korean Air kündigt niedrigere internationale Dezember-Zuschläge an",
    "ozNews": "Asiana veröffentlicht internationale Zuschläge für den 1. bis 16. Dezember",
    "keBody": "Die neun Entfernungsgruppen ab Korea reichen von 50.800 bis 377.800 KRW pro einfachem Flug, gültig bei Ausstellung vom 1. bis 31. Dezember.",
    "ozBody": "Die neun Entfernungsgruppen ab Korea reichen von 57.500 bis 322.400 KRW pro einfachem Flug, gültig bei Ausstellung vom 1. bis 16. Dezember. Ab dem 17. gelten die Regeln der integrierten Airline.",
    "basis": "Maßgeblich ist das Ausstellungsdatum, nicht der Reisetag. Zuschläge ab dem Ausland können abweichen; Hin- und Rückflug dürfen nicht einfach gleichgesetzt werden.",
    "later": "Ab dem 17. Dezember gelten bei Asiana die Regeln der integrierten Fluggesellschaft. Die späteren Beträge sind gesondert zu prüfen.",
    "title": "Dezember-Mitteilungen geprüft"
  }
};
  var copy={
  "ko": {
    "title": "12월 공시 확인",
    "summary": "7개 항공사가 12월 유류할증료 인하를 공시했습니다.",
    "ke": "대한항공: 12월 1~31일 발권",
    "oz": "아시아나: 12월 1~16일 발권",
    "later": "아시아나는 12월 17일부터 통합 항공사 기준이 적용됩니다. 이후 금액은 별도 확인이 필요합니다.",
    "pending": "RS·YP의 12월 국제선 여객 금액은 이번 확인에서 검증하지 못했습니다. YP는 12월 공지 제목만 확인했습니다.",
    "scope": "한국 출발 · 1인 편도 · {currency}",
    "basis": "탑승일이 아닌 발권일 기준입니다. 해외 출발 금액은 다를 수 있어 왕복 총액을 단순 확정할 수 없습니다.",
    "checked": "공시 확인",
    "market": "시장 자료 기준",
    "details": "구간별 11월 → 12월 금액",
    "source": "공식 공시 원문",
    "band": "거리·노선 구간",
    "change": "차액",
    "guide": "기다릴 수 있다면 이용 항공사의 적용 발권일과 항공권 총액을 함께 비교하세요.",
    "question": "12월 유류할증료는 확정됐나요?",
    "count": "9개사 중 7개사 공시 확인",
    "sourceNote": "항공사별 확인일은 각 카드에 표시합니다. 제주항공은 11월 19일 발표 원문을 11월 25일 대조했습니다.",
    "officialAverage": "공시 금액은 확인했지만 공식 MOPS 산정평균·기간 평균환율·단계는 이 공시에서 확인하지 못했습니다.",
    "nov": "11월",
    "dec": "12월",
    "keNews": "대한항공, 12월 국제선 유류할증료 인하 공시",
    "ozNews": "아시아나, 12월 1~16일 국제선 유류할증료 공시",
    "keBody": "한국 출발 편도 9개 거리 구간은 50,800~377,800원입니다. 12월 1~31일 발권분에 적용됩니다.",
    "ozBody": "한국 출발 편도 9개 거리 구간은 57,500~322,400원입니다. 12월 1~16일 발권분에 적용되며, 17일부터 통합 항공사 기준으로 바뀝니다.",
    "bx": "에어부산: 12월 1~31일 발권",
    "bxNews": "에어부산, 12월 국제선 유류할증료 인하 공시",
    "bxBody": "한국 출발 편도 4개 노선군은 USD 40·71·84·98입니다. 12월 1~31일 발권분에 적용되며, 나리타·코타키나발루·치앙마이는 출발공항 조건을 확인해야 합니다.",
    "sourceGds": "항공사 배포 공시 원문",
    "lj": "진에어: 12월 1~31일 발권",
    "ze": "이스타항공: 12월 1~31일 발권",
    "ljNews": "진에어, 12월 국제선 유류할증료 인하 공시 확인",
    "zeNews": "이스타항공, 12월 국제선 유류할증료 인하 공시",
    "ljBody": "한국 출발 편도 4개 거리 구간은 USD 34·50·81·88입니다. 12월 1~31일 발권분에 적용됩니다. 11월 16일 항공사 배포 공시를 추가 확인했습니다.",
    "zeBody": "한국 출발 편도 6개 노선군은 USD 40·51·61·73·82·95입니다. 12월 1~31일 발권분에 적용되며, 같은 도착지도 출발공항에 따라 노선군이 다를 수 있습니다.",
    "ljLimit": "공시에 실린 4개 거리 구간만 확인했습니다. 2,400마일 이상 구간은 별도 확인이 필요합니다.",
    "tw": "트리니티항공(TW): 12월 1~31일 발권",
    "twNews": "트리니티항공(TW), 12월 국제선 유류할증료 공시 추가 확인",
    "twBody": "12월 1~31일 발권하는 한국 출발 편도 금액은 KRW 40,100·69,600·86,900·112,400·121,700·272,900입니다. 11월 19일 오후 공식 원문을 추가 확인했습니다.",
    "twLimit": "4,000마일 이상~5,000마일 미만 구간은 공시의 ‘—’를 유지하며 0원으로 계산하지 않습니다. 좌석을 점유하지 않는 만 2세 미만 유아는 면제이며, 구매 후 유류할증료가 바뀌어도 차액을 추가 징수하거나 환급하지 않습니다. 공지 제목·적용기간은 12월이지만 표 소제목에 11월이 남아 있어 이를 함께 기록했습니다.",
    "7c": "제주항공(7C): 12월 1~31일 발권"
  },
  "en": {
    "title": "December notices verified",
    "summary": "Seven airlines have announced lower December fuel surcharges.",
    "ke": "Korean Air: tickets issued December 1–31",
    "oz": "Asiana: tickets issued December 1–16",
    "later": "From December 17, Asiana applies the integrated airline’s surcharge. Check the subsequent amounts separately.",
    "pending": "December passenger amounts for RS and YP remain unverified. Only the December notice title was accessible for YP.",
    "scope": "Departing Korea · one person, one way · {currency}",
    "basis": "Ticketing date, not travel date, determines the charge. Overseas-origin charges may differ; a round-trip total cannot simply be assumed.",
    "checked": "Notices checked",
    "market": "Market information cutoff",
    "details": "Amounts by band: November → December",
    "source": "Official notice",
    "band": "Distance or route group",
    "change": "Difference",
    "guide": "If you can wait, compare your airline’s applicable ticketing dates and total ticket prices together.",
    "question": "Are December surcharges confirmed?",
    "count": "7 of 9 airline notices verified",
    "sourceNote": "Each card retains its verification date. Jeju Air’s November 19 notice was reconciled on November 25.",
    "officialAverage": "Published amounts are verified. These notices did not establish the official MOPS calculation average, period-average FX or a surcharge stage.",
    "nov": "November",
    "dec": "December",
    "keNews": "Korean Air announces lower December international surcharges",
    "ozNews": "Asiana publishes international surcharges for December 1–16",
    "keBody": "Nine Korea-origin one-way distance bands range from KRW 50,800 to 377,800, for tickets issued December 1–31.",
    "ozBody": "Nine Korea-origin one-way distance bands range from KRW 57,500 to 322,400, for tickets issued December 1–16. Integrated-airline rules apply from December 17.",
    "bx": "Air Busan: tickets issued December 1–31",
    "bxNews": "Air Busan announces lower December international surcharges",
    "bxBody": "Four Korea-origin one-way route groups are USD 40, 71, 84 and 98 for tickets issued December 1–31. Check origin-airport restrictions for Narita, Kota Kinabalu and Chiang Mai.",
    "sourceGds": "Airline-distributed original notice",
    "lj": "Jin Air: tickets issued December 1–31",
    "ze": "Eastar Jet: tickets issued December 1–31",
    "ljNews": "Jin Air’s lower December international surcharges verified",
    "zeNews": "Eastar Jet announces lower December international surcharges",
    "ljBody": "Four Korea-origin one-way distance bands are USD 34, 50, 81 and 88 for tickets issued December 1–31. The airline-distributed November 16 notice was additionally verified.",
    "zeBody": "Six Korea-origin one-way route groups are USD 40, 51, 61, 73, 82 and 95 for tickets issued December 1–31. The group for a destination can depend on the origin airport.",
    "ljLimit": "Only the four published distance bands were verified. Bands from 2,400 miles require separate confirmation.",
    "tw": "Trinity Airways (TW): tickets issued December 1–31",
    "twNews": "Trinity Airways (TW) December international surcharge notice verified",
    "twBody": "Korea-origin one-way amounts are KRW 40,100, 69,600, 86,900, 112,400, 121,700 and 272,900 for tickets issued December 1–31. The official original was additionally checked on the afternoon of November 19.",
    "twLimit": "The published dash for 4,000 to under 5,000 miles remains unavailable, not a zero charge. Infants under two without a seat are exempt. Later surcharge changes do not trigger an extra charge or refund after purchase. The notice title and effective period say December; the table subheading still says November, a source inconsistency retained in the record.",
    "7c": "Jeju Air (7C): tickets issued December 1–31"
  },
  "ja": {
    "title": "12月の公示を確認",
    "summary": "7社が12月の燃油サーチャージ引き下げを公示しました。",
    "ke": "大韓航空：12月1～31日の発券",
    "oz": "アシアナ航空：12月1～16日の発券",
    "later": "アシアナ航空は12月17日から統合航空会社の基準を適用します。それ以降の金額は別途確認が必要です。",
    "pending": "RS・YPの12月国際線旅客金額は未確認です。YPは12月公示の見出しのみ確認しました。",
    "scope": "韓国発・1人片道・{currency}",
    "basis": "搭乗日ではなく発券日が基準です。海外発の金額は異なる場合があり、往復総額を単純に確定できません。",
    "checked": "公示確認",
    "market": "市場資料の基準時刻",
    "details": "距離区分別の11月 → 12月金額",
    "source": "公式公示",
    "band": "距離・路線区分",
    "change": "差額",
    "guide": "購入を待てる場合は、利用する航空会社の適用発券日と航空券総額を合わせて比較しましょう。",
    "question": "12月の燃油サーチャージは確定しましたか？",
    "count": "9社中7社の公示を確認",
    "sourceNote": "各カードに確認日を記載。チェジュ航空の11月19日公示は11月25日に照合しました。",
    "officialAverage": "公示金額は確認済みですが、公式MOPS算定平均・期間平均為替・段階はこの公示から確認できませんでした。",
    "nov": "11月",
    "dec": "12月",
    "keNews": "大韓航空、12月国際線燃油サーチャージ引き下げを公示",
    "ozNews": "アシアナ航空、12月1～16日国際線燃油サーチャージを公示",
    "keBody": "韓国発片道9区分は50,800～377,800ウォン。12月1～31日の発券に適用されます。",
    "ozBody": "韓国発片道9区分は57,500～322,400ウォン。12月1～16日の発券に適用され、17日から統合航空会社の基準になります。",
    "bx": "エアプサン：12月1～31日の発券",
    "bxNews": "エアプサン、12月国際線燃油サーチャージ引き下げを公示",
    "bxBody": "韓国発片道4路線区分はUSD 40・71・84・98。12月1～31日の発券に適用されます。成田・コタキナバル・チェンマイは出発空港の条件をご確認ください。",
    "sourceGds": "航空会社配信の公示原文",
    "lj": "ジンエアー：12月1～31日の発券",
    "ze": "イースター航空：12月1～31日の発券",
    "ljNews": "ジンエアーの12月国際線燃油サーチャージ引き下げを確認",
    "zeNews": "イースター航空、12月国際線燃油サーチャージ引き下げを公示",
    "ljBody": "韓国発片道4距離区分はUSD 34・50・81・88。12月1～31日の発券に適用されます。11月16日に航空会社が配信した公示を追加確認しました。",
    "zeBody": "韓国発片道6路線区分はUSD 40・51・61・73・82・95。12月1～31日の発券に適用され、同じ到着地でも出発空港によって区分が異なる場合があります。",
    "ljLimit": "公示された4距離区分のみ確認済みです。2,400マイル以上の区分は別途確認が必要です。",
    "tw": "Trinity Airways（TW）：12月1～31日発券",
    "twNews": "Trinity Airways（TW）、12月国際線燃油サーチャージの公示を追加確認",
    "twBody": "12月1～31日の発券に適用される韓国発片道料金は40,100・69,600・86,900・112,400・121,700・272,900ウォンです。11月19日午後に公式原文を追加確認しました。",
    "twLimit": "4,000マイル以上5,000マイル未満の区間は公示の「—」を維持し、0ウォンとは扱いません。座席を使用しない2歳未満の幼児は免除され、購入後の燃油サーチャージ変更による差額の追加徴収・払い戻しはありません。告知の題名と適用期間は12月ですが、表の小見出しに11月が残る相違も記録しました。",
    "7c": "チェジュ航空（7C）：12月1～31日の発券"
  },
  "zh": {
    "title": "12月公告已核实",
    "summary": "7家航空公司已公告下调12月燃油附加费。",
    "ke": "大韩航空：12月1日至31日出票",
    "oz": "韩亚航空：12月1日至16日出票",
    "later": "韩亚航空自12月17日起适用整合后航空公司的标准。之后的金额须另行确认。",
    "pending": "RS、YP的12月国际客运金额尚未核实；YP仅确认了12月公告标题。",
    "scope": "韩国出发·每人单程·{currency}",
    "basis": "以出票日而非乘机日为准。海外出发金额可能不同，不能直接认定往返总额。",
    "checked": "公告核实",
    "market": "市场资料截至",
    "details": "各距离区间11月 → 12月金额",
    "source": "官方公告",
    "band": "距离或航线区间",
    "change": "差额",
    "guide": "如果可以等待，请结合所选航司的适用出票日期与机票总价进行比较。",
    "question": "12月燃油附加费确定了吗？",
    "count": "已核实9家中的7家公告",
    "sourceNote": "各卡片保留核实日期。济州航空11月19日公告于11月25日完成核对。",
    "officialAverage": "公告金额已核实，但这些公告未确认官方MOPS计算均价、期间平均汇率或档位。",
    "nov": "11月",
    "dec": "12月",
    "keNews": "大韩航空公告下调12月国际线燃油附加费",
    "ozNews": "韩亚航空公布12月1日至16日国际线燃油附加费",
    "keBody": "韩国出发单程9个距离区间为50,800至377,800韩元，适用于12月1日至31日出票。",
    "ozBody": "韩国出发单程9个距离区间为57,500至322,400韩元，适用于12月1日至16日出票。17日起适用整合后航司标准。",
    "bx": "釜山航空：12月1日至31日出票",
    "bxNews": "釜山航空公告下调12月国际线燃油附加费",
    "bxBody": "韩国出发单程4组航线为USD 40、71、84、98，适用于12月1日至31日出票。成田、亚庇和清迈须核对出发机场条件。",
    "sourceGds": "航司发布的公告原文",
    "lj": "真航空：12月1日至31日出票",
    "ze": "易斯达航空：12月1日至31日出票",
    "ljNews": "已核实真航空12月国际线燃油附加费下调公告",
    "zeNews": "易斯达航空公告下调12月国际线燃油附加费",
    "ljBody": "韩国出发单程4个距离区间为USD 34、50、81、88，适用于12月1日至31日出票。本次补充核实了航司于11月16日发布的公告。",
    "zeBody": "韩国出发单程6组航线为USD 40、51、61、73、82、95，适用于12月1日至31日出票。同一目的地可能因出发机场不同而属于不同组别。",
    "ljLimit": "仅核实公告列出的4个距离区间。2,400英里及以上区间须另行确认。",
    "tw": "Trinity Airways（TW）：12月1日至31日出票",
    "twNews": "追加核实Trinity Airways（TW）12月国际线燃油附加费公告",
    "twBody": "适用于12月1日至31日出票的韩国出发单程金额为40,100、69,600、86,900、112,400、121,700及272,900韩元。已于11月19日下午追加核实官方原文。",
    "twLimit": "4,000英里以上、未满5,000英里区间保留公告中的“—”，不视为0韩元。不占座的未满2岁婴儿豁免；购买后燃油附加费变动，不补收或退还差额。公告标题和适用期间为12月，但表格小标题仍写11月，已保留并记录该原文差异。",
    "7c": "济州航空（7C）：12月1日至31日出票"
  },
  "fr": {
    "title": "Annonces de décembre vérifiées",
    "summary": "Sept compagnies ont annoncé une baisse des surcharges de décembre.",
    "ke": "Korean Air : billets émis du 1er au 31 décembre",
    "oz": "Asiana : billets émis du 1er au 16 décembre",
    "later": "À partir du 17 décembre, Asiana applique les règles de la compagnie intégrée. Les montants ultérieurs restent à vérifier.",
    "pending": "Les montants passagers de décembre pour RS et YP restent non vérifiés. Seul le titre de l’avis YP était accessible.",
    "scope": "Départ de Corée · une personne, aller simple · {currency}",
    "basis": "La date d’émission compte, pas celle du vol. Les départs de l’étranger peuvent être tarifés différemment ; le total aller-retour ne peut être présumé.",
    "checked": "Annonces vérifiées",
    "market": "Données de marché arrêtées au",
    "details": "Montants par tranche : novembre → décembre",
    "source": "Annonce officielle",
    "band": "Tranche de distance ou de ligne",
    "change": "Écart",
    "guide": "Si vous pouvez attendre, comparez les dates d’émission applicables et les prix totaux des billets.",
    "question": "Les surcharges de décembre sont-elles confirmées ?",
    "count": "7 avis de compagnies sur 9 vérifiés",
    "sourceNote": "Chaque fiche conserve sa date de vérification. L’avis Jeju Air du 19 novembre a été rapproché le 25 novembre.",
    "officialAverage": "Les montants publiés sont vérifiés. Ces annonces ne confirment ni la moyenne officielle MOPS, ni le change moyen de la période, ni un palier.",
    "nov": "Novembre",
    "dec": "Décembre",
    "keNews": "Korean Air annonce une baisse des surcharges internationales de décembre",
    "ozNews": "Asiana publie les surcharges internationales du 1er au 16 décembre",
    "keBody": "Les neuf tranches au départ de Corée vont de 50 800 à 377 800 KRW par aller simple, pour une émission du 1er au 31 décembre.",
    "ozBody": "Les neuf tranches au départ de Corée vont de 57 500 à 322 400 KRW par aller simple, pour une émission du 1er au 16 décembre. Les règles de la compagnie intégrée s’appliquent dès le 17.",
    "bx": "Air Busan : billets émis du 1er au 31 décembre",
    "bxNews": "Air Busan annonce une baisse des surcharges internationales de décembre",
    "bxBody": "Quatre groupes de lignes au départ de Corée sont à 40, 71, 84 et 98 USD par aller simple, pour une émission du 1er au 31 décembre. Vérifier l’aéroport de départ pour Narita, Kota Kinabalu et Chiang Mai.",
    "sourceGds": "Annonce originale diffusée par la compagnie",
    "lj": "Jin Air : billets émis du 1er au 31 décembre",
    "ze": "Eastar Jet : billets émis du 1er au 31 décembre",
    "ljNews": "Baisse des surcharges internationales de décembre de Jin Air vérifiée",
    "zeNews": "Eastar Jet annonce une baisse des surcharges internationales de décembre",
    "ljBody": "Les quatre tranches de distance au départ de Corée sont à 34, 50, 81 et 88 USD par aller simple, pour une émission du 1er au 31 décembre. L’annonce diffusée par la compagnie le 16 novembre a été vérifiée lors de ce contrôle complémentaire.",
    "zeBody": "Six groupes de lignes au départ de Corée sont à 40, 51, 61, 73, 82 et 95 USD par aller simple, pour une émission du 1er au 31 décembre. Le groupe peut varier selon l’aéroport de départ pour une même destination.",
    "ljLimit": "Seules les quatre tranches publiées sont vérifiées. Les tranches à partir de 2 400 miles restent à confirmer séparément.",
    "tw": "Trinity Airways (TW) : émission du 1er au 31 décembre",
    "twNews": "Annonce de décembre de Trinity Airways (TW) vérifiée en complément",
    "twBody": "Les montants par aller simple au départ de Corée sont de 40 100, 69 600, 86 900, 112 400, 121 700 et 272 900 KRW, pour une émission du 1er au 31 décembre. L’original officiel a été vérifié l’après-midi du 19 novembre.",
    "twLimit": "Le tiret publié pour 4 000 à moins de 5 000 miles reste sans montant confirmé, jamais assimilé à zéro. Les enfants de moins de deux ans sans siège sont exemptés. Les variations de surcharge après achat ne donnent lieu ni à supplément ni à remboursement. Le titre et la période indiquent décembre, mais le sous-titre du tableau mentionne encore novembre ; cette incohérence de la source est conservée.",
    "7c": "Jeju Air (7C): billets émis du 1er au 31 décembre"
  },
  "de": {
    "title": "Dezember-Mitteilungen geprüft",
    "summary": "Sieben Fluggesellschaften haben niedrigere Dezember-Zuschläge angekündigt.",
    "ke": "Korean Air: Ticketausstellung vom 1. bis 31. Dezember",
    "oz": "Asiana: Ticketausstellung vom 1. bis 16. Dezember",
    "later": "Ab dem 17. Dezember gelten bei Asiana die Regeln der integrierten Fluggesellschaft. Die späteren Beträge sind gesondert zu prüfen.",
    "pending": "Die Dezember-Passagierbeträge für RS und YP bleiben ungeprüft. Bei YP war nur der Titel der Dezember-Mitteilung zugänglich.",
    "scope": "Ab Korea · eine Person, einfacher Flug · {currency}",
    "basis": "Maßgeblich ist das Ausstellungsdatum, nicht der Reisetag. Zuschläge ab dem Ausland können abweichen; Hin- und Rückflug dürfen nicht einfach gleichgesetzt werden.",
    "checked": "Mitteilungen geprüft",
    "market": "Stichtag der Marktdaten",
    "details": "Beträge je Entfernung: November → Dezember",
    "source": "Offizielle Mitteilung",
    "band": "Entfernungs- oder Streckengruppe",
    "change": "Differenz",
    "guide": "Wenn Sie warten können, vergleichen Sie die geltenden Ausstellungsdaten und die Gesamtpreise der Tickets.",
    "question": "Sind die Dezember-Zuschläge bestätigt?",
    "count": "7 von 9 Airline-Mitteilungen geprüft",
    "sourceNote": "Jede Karte behält ihr Prüfdatum. Die Jeju-Air-Mitteilung vom 19. November wurde am 25. November abgeglichen.",
    "officialAverage": "Die veröffentlichten Beträge sind geprüft. Diese Mitteilungen belegen weder den offiziellen MOPS-Mittelwert noch den mittleren Wechselkurs des Zeitraums oder eine Stufe.",
    "nov": "November",
    "dec": "Dezember",
    "keNews": "Korean Air kündigt niedrigere internationale Dezember-Zuschläge an",
    "ozNews": "Asiana veröffentlicht internationale Zuschläge für den 1. bis 16. Dezember",
    "keBody": "Die neun Entfernungsgruppen ab Korea reichen von 50.800 bis 377.800 KRW pro einfachem Flug, gültig bei Ausstellung vom 1. bis 31. Dezember.",
    "ozBody": "Die neun Entfernungsgruppen ab Korea reichen von 57.500 bis 322.400 KRW pro einfachem Flug, gültig bei Ausstellung vom 1. bis 16. Dezember. Ab dem 17. gelten die Regeln der integrierten Airline.",
    "bx": "Air Busan: Ticketausstellung vom 1. bis 31. Dezember",
    "bxNews": "Air Busan kündigt niedrigere internationale Dezember-Zuschläge an",
    "bxBody": "Vier Streckengruppen ab Korea kosten je einfachem Flug 40, 71, 84 und 98 USD, gültig bei Ausstellung vom 1.–31. Dezember. Für Narita, Kota Kinabalu und Chiang Mai gelten Bedingungen zum Abflughafen.",
    "sourceGds": "Von der Airline verbreitete Originalmitteilung",
    "lj": "Jin Air: Ticketausstellung vom 1. bis 31. Dezember",
    "ze": "Eastar Jet: Ticketausstellung vom 1. bis 31. Dezember",
    "ljNews": "Niedrigere internationale Dezember-Zuschläge von Jin Air bestätigt",
    "zeNews": "Eastar Jet kündigt niedrigere internationale Dezember-Zuschläge an",
    "ljBody": "Vier Entfernungsgruppen ab Korea kosten je einfachem Flug 34, 50, 81 und 88 USD bei Ticketausstellung vom 1.–31. Dezember. Die von der Airline am 16. November verbreitete Mitteilung wurde zusätzlich geprüft.",
    "zeBody": "Sechs Streckengruppen ab Korea kosten je einfachem Flug 40, 51, 61, 73, 82 und 95 USD bei Ausstellung vom 1.–31. Dezember. Die Gruppe kann für dasselbe Ziel je nach Abflughafen abweichen.",
    "ljLimit": "Nur die vier veröffentlichten Entfernungsgruppen sind bestätigt. Gruppen ab 2.400 Meilen müssen gesondert geprüft werden.",
    "tw": "Trinity Airways (TW): Ausstellung vom 1. bis 31. Dezember",
    "twNews": "Dezember-Mitteilung von Trinity Airways (TW) zusätzlich geprüft",
    "twBody": "Für einfache Flüge ab Korea betragen die Zuschläge 40.100, 69.600, 86.900, 112.400, 121.700 und 272.900 KRW bei Ausstellung vom 1. bis 31. Dezember. Das offizielle Original wurde am Nachmittag des 19. November zusätzlich geprüft.",
    "twLimit": "Der veröffentlichte Strich für 4.000 bis unter 5.000 Meilen bleibt ohne bestätigten Betrag und wird nicht als 0 KRW berechnet. Kinder unter zwei Jahren ohne eigenen Sitz sind befreit. Spätere Zuschlagsänderungen führen nach dem Kauf weder zu Nachzahlungen noch zu Erstattungen. Titel und Gültigkeitszeitraum nennen Dezember; die Tabellenüberschrift nennt weiterhin November. Dieser Quellenwiderspruch bleibt dokumentiert.",
    "7c": "Jeju Air (7C): Ticketausstellung vom 1. bis 31. Dezember"
  }
};
  var airPremia=window.AeroAirPremiaDecember, yp=airPremia&&api.getNotice('YP')===airPremia.notice?airPremia:null;
  // The home archive may show YP without registering it as an issuance-based fare.
  if(!yp&&airPremia&&document.getElementById('monthPreview')){
    var receipt=window.AeroSourceTrust.getComparisonNotice('YP','2026.12');
    if(receipt&&receipt.applicationBasis==='payment_date'&&receipt.sourceUrl===airPremia.notice.url&&JSON.stringify(receipt.amounts)===JSON.stringify(airPremia.notice.amounts)){
      yp=airPremia;
      var issuanceApi=api;
      api=Object.assign({},api,{notices:api.notices.concat(yp.notice),getNotice:function(code){return code==='YP'?yp.notice:issuanceApi.getNotice(code);}});
    }
  }
  if(yp)Object.keys(copy).forEach(function(lang){
    var c=copy[lang],a=yp.copy[lang];
    Object.assign(c,{summary:a.summary,count:a.count,pending:a.pending,yp:a.yp,guide:a.guide,ypBasis:a.basis});
  });
  if(rs)Object.keys(copy).forEach(function(l){var c=copy[l],a=rs.copy[l];c.rs=a.title;c.summary=yp?a.all:c.summary+' '+a.summary;c.count=yp?a.all:c.count+' · RS';c.pending=a.note+(yp?'':' '+({ko:'YP 공시는 전망·그래프에서 별도 확인할 수 있습니다.',en:'YP is separately available on outlook and graph pages.',ja:'YPは見通し・グラフで別途確認できます。',zh:'YP可在展望和图表页另行查看。',fr:'YP est disponible sur les pages prévisions et graphique.',de:'YP ist separat unter Ausblick und Grafik verfügbar.'})[l]);});
  function language(){var l=window.getCurrentLang?window.getCurrentLang():localStorage.getItem('aero_lang')||'ko';return copy[l]?l:'en';}
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function verified(n){if(rs&&n===rs.notice)return true;if(yp&&n===yp.notice)return true;return window.AeroSourceTrust&&window.AeroSourceTrust.summarize([n],api.month).verifiedCount===1;}
  function finiteAmount(value){return typeof value==='number'&&Number.isFinite(value);}
  function numbers(value){return finiteAmount(value)?value.toLocaleString('en-US'):'—';}
  function difference(previous,current){if(!finiteAmount(previous)||!finiteAmount(current))return '—';var change=current-previous;return (change<0?'−':change>0?'+':'')+numbers(Math.abs(change));}
  function stamp(value){return new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date(value||api.checkedAt))+' KST';}
  function scope(c,n){if(n.code==='RS')return rs.copy[language()].scope;return c.scope.replace('{currency}',n.currency);}
  function title(c,n){return c[n.code.toLowerCase()];}
  function airlinePeriods(c){return api.notices.map(function(n){return title(c,n);}).join(' · ');}
  function sourceLabel(c,n){return n.code==='LJ'||n.code==='ZE'||n.code==='RS'?c.sourceGds:c.source;}
  function panel(){
    var box=document.getElementById('decemberNoticePanel');if(!box)return;
    var c=copy[language()],only=box.getAttribute('data-airline');
    var html='<h2>'+esc(c.title)+'</h2>'+(!document.getElementById('forecastDecisionTitle')?'<p>'+esc(c.summary)+'</p>':'')+'<div class="december-notice-cards">'+api.notices.filter(function(n){return verified(n)&&(!only||n.code===only);}).map(function(n){
      return '<article data-airline="'+esc(n.code)+'"><h3>'+esc(title(c,n))+'</h3><p class="december-notice-range">'+esc(n.currency)+' '+numbers(Math.min.apply(null,n.amounts.filter(finiteAmount)))+'–'+numbers(Math.max.apply(null,n.amounts.filter(finiteAmount)))+'</p><p>'+esc(scope(c,n))+'</p>'+(n.code==='OZ'?'<p>'+esc(c.later)+'</p>':'')+'<a href="'+esc(n.url)+'" target="_blank" rel="noopener noreferrer">'+esc(sourceLabel(c,n))+' ↗</a><details><summary>'+esc(c.details)+'</summary><div class="december-notice-table"><table><thead><tr><th>'+esc(c.band)+'</th><th>'+esc(c.nov)+'</th><th>'+esc(c.dec)+'</th><th>'+esc(c.change)+'</th></tr></thead><tbody>'+n.bands.map(function(b,i){return '<tr><th scope="row">'+esc(b+(yp&&n===yp.notice?' mi · '+n.routes[i]:''))+'</th><td>'+numbers(n.november[i])+'</td><td>'+numbers(n.amounts[i])+'</td><td>'+difference(n.november[i],n.amounts[i])+'</td></tr>';}).join('')+'</tbody></table></div>'+(n.code==='RS'?'<p>'+esc(rs.copy[language()].note)+'</p>':n.code==='LJ'?'<p>'+esc(c.ljLimit)+'</p>':n.code==='TW'?'<p>'+esc(c.twLimit)+'</p>':yp&&n===yp.notice?'<p>'+esc(c.ypBasis)+'</p>':'')+'</details><small>'+esc(c.checked)+': '+stamp(n.verifiedAt)+'</small></article>';
    }).join('')+'</div><p>'+esc(c.basis)+(yp?' '+esc(c.ypBasis):'')+'</p>'+(!only?'<p>'+esc(c.pending)+'</p>':'')+'<small>'+esc(c.checked)+': '+stamp()+' · '+esc(c.sourceNote)+'</small>';
    if(box.hasAttribute('data-compact'))html='<details class="december-notice-fold"><summary>'+esc(({"ko":"12월 공시 기록 보기","en":"December notice archive","ja":"12月の公示記録","zh":"12月公告存档","fr":"Archives de décembre","de":"Archiv der Dezembermeldungen"})[language()]||c.title)+'</summary>'+html+'</details>';
    if(box.innerHTML!==html){var open=Array.from(box.querySelectorAll('details')).map(function(d){return d.open;});box.innerHTML=html;box.querySelectorAll('details').forEach(function(d,i){d.open=!!open[i];});}
  }
  function routeSummary(code,index,origin,destination){
    var n=api.getNotice(code),c=copy[language()];if(!n||!verified(n)||code==='RS')return '';
    if(n.routesByGroup&&window.AeroCalculatorCore)index=window.AeroCalculatorCore.officialRouteGroupIndex(n,origin,destination);
    if(!n.bands[index])return '';
    var record=api.record(code,index,origin,destination);if(!record||record.status!=='confirmed')return '';
    return '<section class="december-route-summary"><strong>'+esc(title(c,n))+'</strong><p>'+esc(origin+' → '+destination)+' · '+esc(n.bands[index])+' · '+esc(scope(c,n))+'</p><p>'+esc(c.nov)+' '+esc(n.currency)+' '+numbers(n.november[index])+' → '+esc(c.dec)+' <strong>'+esc(n.currency)+' '+numbers(n.amounts[index])+'</strong> ('+difference(n.november[index],n.amounts[index])+')</p>'+(code==='OZ'?'<p>'+esc(c.later)+'</p>':'')+'<a href="'+esc(n.url)+'" target="_blank" rel="noopener noreferrer">'+esc(sourceLabel(c,n))+' ↗</a></section>';
  }
  window.AeroDecemberView={isVerified:function(){var expected=['KE','OZ','BX','LJ','ZE','TW','7C'].concat(yp?['YP']:[]).concat(rs?['RS']:[]);return api.notices.length===expected.length&&expected.every(function(code){var notice=api.getNotice(code);return !!notice&&verified(notice);});},copy:copy,render:panel,routeSummary:routeSummary,stamp:stamp};
  var r=window.AERO_MARKET_RELEASE;
  if(r&&window.AeroDecemberView.isVerified()){
    r.numbers=Object.assign({},r.numbers,window.AERO_DECEMBER_NOTICE_UPDATE_20261119_TW||window.AERO_DECEMBER_NOTICE_UPDATE_20261117||{decemberConfirmedAirlines:api.notices.map(function(n){return n.code;}),decemberPendingAirlines:api.unverifiedAirlines.slice(),decemberNoticesCheckedAt:api.checkedAt});
    window.AERO_MARKET_NUMBERS_LATEST=r.numbers;
    r.noticeCheckedAt=api.checkedAt;var viewEditedAt=api.getNotice('TW')?twEditedAt:editedAt;r.modified=Date.parse(r.modified)>Date.parse(viewEditedAt)?r.modified:viewEditedAt;
    Object.keys(copy).forEach(function(l){
      var p=r.packs[l],c=copy[l];if(!p)return;
      p.ui[2]=({ko:'발권월별 공식 공시 금액 비교',en:'Compare notice amounts by ticketing month',ja:'発券月別の公示金額を比較',zh:'按出票月份比较公告金额',fr:'Comparer les montants par mois d’émission',de:'Veröffentlichte Beträge je Ausstellungsmonat vergleichen'})[l];
      var periods=airlinePeriods(c),answer=c.summary+' '+periods+'. '+c.later+' '+c.pending;
      var sub=c.checked+': '+stamp()+' · '+c.market+': '+r.numbers.asOf;
      p.status=c.count;p.summary[0]=p.status;p.keyVars[0]=c.summary;p.officialNotice=sub+' · '+p.status;
      p.surface=Object.assign({},p.surface,{'news.officialNotice':p.officialNotice});
      p.desc=c.summary+' '+periods+'. '+c.later;p.sub=sub;p.newsSub=sub;p.updated=sub;
      p.intro=c.summary;p.note=answer;p.verdict1=c.summary;p.verdictLong=c.later;p.summary[1]=answer;
      p.rows[0]=[c.title,c.summary,periods+'. '+c.later];r.rows[l]=p.rows;
      p.faq[1]={q:c.question,a:answer+' '+c.officialAverage};
      p.forecastOverview=Object.assign({},p.forecastOverview,{modifiedAt:r.modified,noticeCheckedAt:api.checkedAt,expectation:c.summary,confidence:c.count,basis:periods,risk:c.later,note:c.officialAverage,question:c.question});
      p.forecastOverview.rows[0]=[c.title,c.summary,periods+'. '+c.later];
      p.forecastOverview.rowTones[0]='down';
      p.surface=Object.assign({},p.surface,{'fore.pageSub':sub,'fore.summary.updated':sub,'fore.intro':c.summary,'fore.aiNotice':answer,'news.pageSub':sub,'news.note':answer,'news.surchargeNote':answer,'news.dataRef':sub,'news.decisionShort':c.summary,'news.decisionLine1':c.summary,'news.forecastCta.desc':c.guide,'news.summary.updated':sub});
    });
    var cards=api.notices.filter(function(n){return n.code!=='7C'&&n.code!=='YP'&&n.code!=='RS';}).map(function(n){
      var added=n.code==='LJ'||n.code==='ZE',bx=n.code==='BX',tw=n.code==='TW',id='notice-202612-'+n.code.toLowerCase()+'-'+(tw?'20261119':added||bx?'20261117':'20261116');
      var existing=r.newsCards.find(function(card){return card.id===id;});if(existing)return existing;
      var date=tw?'2026-11-19':added||bx?'2026-11-17':'2026-11-16',edit=tw?twEditedAt:added?editedAt:bx?'2026-11-17T00:04:09.746Z':'2026-11-16T22:10:24+09:00',checked=added||bx||tw?n.verifiedAt:'2026-11-16T13:02:58.634Z';
      var card={id:id,category:'airline',priority:1,date:date,dateKind:'site_update',publishedAt:edit,updatedAt:edit,informationCutoff:bx?'2026-11-17T09:00:00+09:00':checked,reportedDate:n.noticeDate,sourcePublishedAt:n.noticePublishedAt,sourcePublicationPrecision:n.publicationTimePrecision,sourceUpdatedAt:null,eventDate:n.ticketingStart,sourceVerifiedAt:checked,sourceUrl:n.url,citationUrls:[n.url],sourceVerificationStatus:added?'airline_distributed_notice_table_and_conditions_verified':'official_notice_table_and_conditions_verified',badge:'NEW',aiSummary:true,relevanceScore:1,i18n:{}};
      if(tw)Object.assign(card,{sourcePublishedAt:null,sourcePublicationDate:n.noticeDate,sourcePublishedAtDisplayed:n.publishedAtDisplay,sourcePublishedTimezoneExplicit:false,marketInformationCutoff:'2026-11-19T09:00:00+09:00',noticeUpdateScope:'user_requested_afternoon_notice_update_not_part_of_0900_market_snapshot',sourceCaptionConflict:n.sourceCaptionConflict||'Notice title and effective period say December; table subheading still says November.',sourceVerificationStatus:'official_original_December_title_ticketing_period_six_numeric_amounts_and_one_published_dash_verified'});
      if(added)card.citationUrls=[n.url,n.corroboratingUrl,n.tableSourceUrl].filter(function(url,index,urls){return url&&urls.indexOf(url)===index;});
      Object.keys(copy).forEach(function(l){var c=added||bx||tw?copy[l]:legacyCopy[l],key=n.code.toLowerCase();card.i18n[l]={title:c[key+'News'],summary:c[key+'Body'],aiBrief:added||bx||tw?scope(c,n):c.scope,impact:tw?c.twLimit+' '+c.basis:n.code==='OZ'?c.later:c.basis,sourceName:({KE:'Korean Air',OZ:'Asiana Airlines',BX:'Air Busan',LJ:'Jin Air · Hanjin Sabre',ZE:'Eastar Jet · Hanjin Sabre',TW:'Trinity Airways (TW)'})[n.code],tag:c.title};});return card;});
    var cardIds=cards.map(function(card){return card.id;});r.newsCards=cards.concat(r.newsCards.filter(function(card){return cardIds.indexOf(card.id)<0;}));
    r.sources.push(['Korean Air · December1–31 ticketing',api.getNotice('KE').url],['Asiana · December1–16 ticketing only',api.getNotice('OZ').url],['Air Busan · December1–31 ticketing · USD',api.getNotice('BX').url],['Jin Air · December1–31 ticketing · airline-distributed original · USD',api.getNotice('LJ').url],['Eastar Jet · December1–31 ticketing · airline-distributed original · USD',api.getNotice('ZE').url],['Trinity Airways (TW) · December1–31 ticketing · KRW',api.getNotice('TW').url]);
  }
  var prior=window.applyLanguage;
  if(typeof prior==='function')window.applyLanguage=function(){var result=prior.apply(this,arguments);panel();return result;};
  document.addEventListener('change',function(e){if(e.target&&e.target.tagName==='SELECT')setTimeout(panel,0);});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',panel,{once:true});else panel();
})();
