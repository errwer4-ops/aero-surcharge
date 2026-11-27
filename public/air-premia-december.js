/* Scoped Air Premia official-notice addendum: forecast and graph only. */
(function(root){
  'use strict';
  function freeze(value){if(value&&typeof value==='object'){Object.values(value).forEach(freeze);Object.freeze(value);}return value;}
  var notice=freeze({
    code:'YP',month:'2026-12',currency:'USD',direction:'one_way',departureCountry:'KR',
    url:'https://www.airpremia.com/a/ko/customer/notice/821',
    novemberUrl:'https://www.airpremia.com/a/ko/customer/notice/803',
    noticePublishedAt:'2026-11-24T15:00:34+09:00',
    verifiedAt:'2026-11-26T09:25:50Z',status:'official_notice_verified_against_browser_capture',
    paymentStart:'2026-12-01',paymentEnd:'2026-12-31',applicationBasis:'payment_date',conversionBasis:'ticketing_date',
    bands:['~999','1000~1499','2000~2499','4000~4999','5000~6499','6500~'],
    displayBandIndices:[0,1,null,2,3,4,5],
    routes:['ICN–NRT / CTS / NGB','ICN–HKG','ICN–SGN / BKK','ICN–HNL','ICN–LAX / SFO','ICN–IAD / New York'],
    november:[48,64,107,187,236,296], amounts:[45,59,99,173,218,273]
  });
  var copy=freeze({
  "ko": {
    "summary": "8개 항공사가 12월 유류할증료 인하를 공시했습니다.",
    "count": "9개사 중 8개사 공시 확인",
    "pending": "에어서울(RS) 12월 국제선 여객 금액은 미확인입니다.",
    "yp": "에어프레미아(YP): 12월 1~31일 결제",
    "basis": "에어프레미아는 결제일로 요율을, 발권일 환율로 원화 환산액을 정합니다.",
    "guide": "기다릴 수 있다면 항공사별 적용일(발권일 또는 결제일)과 항공권 총액을 함께 비교하세요.",
    "graph": "12월 공시 확인 8개사: KE·OZ·BX·LJ·ZE·TW·7C·YP. 에어서울(RS) 12월 여객 금액은 미확인입니다.",
    "intro": "11월·12월 공시 금액을 비교하세요. 아시아나 12월 요율은 16일까지 발권분, 에어프레미아는 결제일 기준입니다.",
    "eight": "확인된 8개사",
    "seven": "확인된 7개사"
  },
  "en": {
    "summary": "Eight airlines have announced lower December fuel surcharges.",
    "count": "8 of 9 airline notices verified",
    "pending": "December international passenger amounts for Air Seoul (RS) remain unverified.",
    "yp": "Air Premia (YP): payments December 1–31",
    "basis": "Air Premia uses payment date for the surcharge schedule and the ticket-issuance exchange rate for KRW conversion.",
    "guide": "If you can wait, compare each airline’s applicable issuance or payment date and the total fare.",
    "graph": "December decreases verified for KE, OZ, BX, LJ, ZE, TW, 7C and YP. Air Seoul (RS) December passenger amounts remain unverified.",
    "intro": "Compare November and December notices. Asiana’s December rates apply to tickets issued through December 16; Air Premia uses the payment date.",
    "eight": "eight airlines",
    "seven": "seven airlines"
  },
  "ja": {
    "summary": "8社が12月の燃油サーチャージ引き下げを公示しました。",
    "count": "9社中8社の公示を確認",
    "pending": "エアソウル（RS）の12月国際線旅客額は未確認です。",
    "yp": "エアプレミア（YP）：12月1～31日決済",
    "basis": "エアプレミアは決済日で適用額を、発券日の為替レートでウォン換算額を決めます。",
    "guide": "待てる場合は、航空会社ごとの適用日（発券日または決済日）と航空券総額を比較してください。",
    "graph": "KE・OZ・BX・LJ・ZE・TW・7C・YPの12月引き下げを確認。エアソウル（RS）の12月旅客額は未確認です。",
    "intro": "11月と12月の公示額を比較します。アシアナの12月額は16日までの発券分、エアプレミアは決済日が基準です。",
    "eight": "確認済み8社",
    "seven": "確認済み7社"
  },
  "zh": {
    "summary": "8家航空公司已公告下调12月燃油附加费。",
    "count": "已核实9家中的8家公告",
    "pending": "首尔航空（RS）12月国际客运金额尚未核实。",
    "yp": "Air Premia（YP）：12月1日至31日付款",
    "basis": "Air Premia 按付款日选择费率，并按出票日汇率折算韩元。",
    "guide": "如可等待，请比较航空公司的适用日期（出票日或付款日）及机票总价。",
    "graph": "已核实KE、OZ、BX、LJ、ZE、TW、7C和YP下调12月附加费。首尔航空（RS）12月客运金额尚未核实。",
    "intro": "比较11月和12月公告金额。韩亚12月费率适用于截至16日出票；Air Premia 以付款日为准。",
    "eight": "已核实8家",
    "seven": "已核实7家"
  },
  "fr": {
    "summary": "Huit compagnies ont annoncé une baisse des surcharges de décembre.",
    "count": "8 avis de compagnies sur 9 vérifiés",
    "pending": "Les montants passagers internationaux de décembre d’Air Seoul (RS) restent non vérifiés.",
    "yp": "Air Premia (YP) : paiements du 1er au 31 décembre",
    "basis": "Chez Air Premia, la date du paiement détermine le barème et le taux à l’émission détermine la conversion en KRW.",
    "guide": "Si vous pouvez attendre, comparez la date applicable (émission ou paiement) et le prix total du billet.",
    "graph": "Baisses de décembre vérifiées pour KE, OZ, BX, LJ, ZE, TW, 7C et YP. Les montants passagers d’Air Seoul (RS) restent non vérifiés.",
    "intro": "Comparez les avis de novembre et décembre. Le tarif de décembre d’Asiana vaut pour une émission jusqu’au 16 décembre ; Air Premia retient la date de paiement.",
    "eight": "huit compagnies",
    "seven": "sept compagnies"
  },
  "de": {
    "summary": "Acht Fluggesellschaften haben niedrigere Dezember-Zuschläge angekündigt.",
    "count": "8 von 9 Airline-Mitteilungen geprüft",
    "pending": "Die internationalen Passagierbeträge im Dezember von Air Seoul (RS) bleiben ungeprüft.",
    "yp": "Air Premia (YP): Zahlung vom 1.–31. Dezember",
    "basis": "Bei Air Premia bestimmt das Zahlungsdatum den Tarif; der Wechselkurs am Ausstellungstag bestimmt den KRW-Betrag.",
    "guide": "Wenn Sie warten können, vergleichen Sie den maßgeblichen Ausstellungs- oder Zahlungstag und den gesamten Ticketpreis.",
    "graph": "Dezember-Senkungen für KE, OZ, BX, LJ, ZE, TW, 7C und YP bestätigt. Die Passagierbeträge von Air Seoul (RS) sind noch ungeprüft.",
    "intro": "Vergleichen Sie die Mitteilungen für November und Dezember. Asiana gilt im Dezember für Ausstellungen bis zum 16.; bei Air Premia zählt der Zahlungstag.",
    "eight": "acht Airlines",
    "seven": "sieben Airlines"
  }
});
  var addendum=freeze({notice:notice,copy:copy});
  if(typeof module==='object'&&module.exports)module.exports=addendum;
  if(!root)return;
  root.AeroAirPremiaDecember=addendum;
  // Opt-in only on forecast: do not inject a payment-date tariff into ticketing-date calculators.
  var prior=root.AeroDecemberNotices;
  if(typeof document==='undefined'||!document.getElementById('forecastDecisionTitle')||!prior||prior.month!==notice.month||prior.getNotice('YP'))return;
  root.AeroDecemberNotices=Object.freeze(Object.assign({},prior,{
    checkedAt:Date.parse(prior.checkedAt)>Date.parse(notice.verifiedAt)?prior.checkedAt:notice.verifiedAt,
    notices:Object.freeze(prior.notices.concat(notice)),
    unverifiedAirlines:Object.freeze(prior.unverifiedAirlines.filter(function(code){return code!=='YP';})),
    getNotice:function(code){return code==='YP'?notice:prior.getNotice(code);}
  }));
})(typeof window==='undefined'?null:window);

