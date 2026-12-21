(function(){
  'use strict';
  var stamp='2026-11-17';
  var october={
    KE:[49000,65800,98000,116200,162400,168000,226800,322000,362600],
    OZ:[53400,79400,104000,128700,153300,178000,202600,251900,301200],
    LJ:[32,46,74,81,97],BX:[37,66,78,90],
    TW:[37000,65900,82300,105700,113900,null,256600],
    '7C':[37,47,57,68,76,87],RS:[60300,69900,87800,98700,108300]
  };
  var links={
    KE:'https://www.koreanair.com/contents/footer/customer-support/notice/2026/2610-infuel?pageNum=1',
    OZ:'https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202609160002530627',
    LJ:'https://www.jinair.com/company/announce/announceView?anceSeq=28742&searchWord=&searchKey=titlCtn&page=1',
    BX:'https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4407',
    TW:'https://www.trinityairways.com/app/customerCenter/notice/retrieve/12703',
    '7C':'https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000762',
    RS:'https://flyairseoul.com/CW/ko/noticeContent.do?seq=11103&pageNo=1'
  };
  var packs={
    ko:{title:'유류할증료 데이터 아카이브 | 2026년 4월~10월 항공사별 비교',desc:'2026년 4월부터 10월까지 한국 출발 국제선 유류할증료 공식 공시 금액을 항공사·거리구간별로 비교하는 데이터 아카이브입니다. 9월 대비 10월 변화를 확인할 수 있습니다.',sub:'2026년 4월 · 5월 · 6월 · 7월 · 8월 · 9월 · 10월 항공사별 공식 공시 비교',h1:'2026년 4~10월 국제선 유류할증료 데이터 아카이브',notice:'<strong>안내:</strong> 과거 월 데이터는 삭제하지 않고 보존합니다. 10월은 대한항공·아시아나·진에어·에어부산·트리니티(티웨이)·제주항공·에어서울 공식 공시를 반영하며, 이스타항공·에어프레미아는 공시값이 없어 표시하지 않습니다.',intro:'2026년 4월부터 10월까지 적용되는 한국 출발 국제선 유류할증료를 항공사별로 비교합니다. 월별 공식 금액과 9월 대비 10월 증감률을 확인할 수 있습니다.',answerTitle:'9월 대비 10월 유류할증료는 어떻게 변했나?',answerBody:'10월은 23단계로 확정됐지만 산정기간 평균환율 영향으로 항공사·거리구간별 원화 금액 변화가 서로 다릅니다. 항공사를 선택하면 4월부터 10월까지의 공식 금액을 구간별로 비교할 수 있습니다.',card1:'4월~10월 공식 공시 추이',card1Body:'5월 고점 이후 하락했던 금액이 9월에 반등했고, 10월에는 항공사와 구간에 따라 추가 인상 또는 일부 인하가 나타났습니다.',card2:'9월 → 10월 비교',card2Body:'변화율 열은 9월 공식 공시 금액 대비 10월 공식 공시 금액의 증감률입니다.',note:'기본값은 최근 4개월(7월·8월·9월·10월)입니다. 전체를 선택하면 4월부터의 아카이브를 볼 수 있습니다. USD 공시 항공사는 선택 통화 기준으로 환산합니다.',table:'데이터는 각 항공사 공식 공지의 2026년 4월~10월 금액 기준입니다. 10월 표시 없음은 공식 공시 금액이 반영되지 않았다는 의미입니다.',faq1:'2026년 4월부터 10월까지 항공사별 국제선 유류할증료 공식 공시 금액을 비교합니다.',faqQ:'10월 유류할증료는 9월보다 어떻게 변했나요?',faqA:'10월 공식 공시는 KE·OZ·LJ·BX·TW·7C·RS를 반영했습니다. 단계는 올랐지만 환율 영향으로 일부 원화 구간은 인하됐습니다.',oct:'2026년 10월',thOct:'10월',change:'9월 대비',related:'9월·10월 비교'},
    en:{title:'Fuel Surcharge Data Archive | April-October 2026 by Airline',desc:'Archive of official Korea-departure international fuel surcharge amounts from April through October 2026 by airline and distance band.',sub:'April · May · June · July · August · September · October 2026 official airline comparison',h1:'April-October 2026 International Fuel Surcharge Data Archive',notice:'<strong>Notice:</strong> Historical months remain archived. October reflects confirmed notices for KE, OZ, LJ, BX, TW, 7C and RS; no October value is shown for Eastar Jet or Air Premia.',intro:'Compare official Korea-departure international fuel surcharges from April through October 2026 by airline and distance band, including October changes versus September.',answerTitle:'How did October surcharges change versus September?',answerBody:'October is confirmed at Level 23, but period-average FX produces different KRW changes by airline and band. Select an airline to compare official amounts from April through October.',card1:'April-October official trend',card1Body:'After falling from the May peak and rebounding in September, October shows further increases in many bands and decreases in a few KRW bands.',card2:'September → October',card2Body:'The change column compares confirmed October amounts with September official amounts.',note:'The default view shows July, August, September and October. Select All for the archive from April. USD filings are converted to the selected currency.',table:'Data is based on official airline notices from April through October 2026. No October display means no official amount has been reflected.',faq1:'This archive compares official international fuel surcharge amounts by airline from April through October 2026.',faqQ:'How did October change versus September?',faqA:'October notices are reflected for KE, OZ, LJ, BX, TW, 7C and RS. Despite the higher level, some KRW bands declined due to FX.',oct:'October 2026',thOct:'October',change:'vs. September',related:'September vs October'},
    ja:{title:'燃油サーチャージデータアーカイブ | 2026年4月～10月',desc:'2026年4月から10月までの韓国発国際線燃油サーチャージ公式金額を航空会社・距離区分別に比較します。',sub:'2026年4月・5月・6月・7月・8月・9月・10月 公式公示比較',h1:'2026年4月～10月 国際線燃油サーチャージデータアーカイブ',notice:'<strong>お知らせ:</strong> 過去データを保存し、10月はKE・OZ・LJ・BX・TW・7C・RSの公示を反映します。',intro:'2026年4月から10月までの公式金額と9月比の10月変化を比較します。',answerTitle:'10月は9月比でどう変わりましたか？',answerBody:'10月は23段階ですが、平均為替の影響で航空会社・距離区分ごとのウォン額は増減が異なります。',card1:'4月～10月公式推移',card1Body:'9月に反発した後、10月は多くの区分で上昇し、一部KRW区分では低下しました。',card2:'9月 → 10月比較',card2Body:'変化率は9月公式金額に対する10月公式金額です。',note:'初期表示は7月・8月・9月・10月。全てを選ぶと4月から表示します。',table:'2026年4月～10月の公式公示に基づきます。10月表示なしは未反映です。',faq1:'2026年4月から10月までの公式金額を比較します。',faqQ:'10月は9月よりどう変わりましたか？',faqA:'10月はKE・OZ・LJ・BX・TW・7C・RSを反映。為替により一部KRW区分は低下しました。',oct:'2026年10月',thOct:'10月',change:'9月比',related:'9月・10月比較'},
    zh:{title:'燃油附加费数据档案 | 2026年4月至10月',desc:'按航空公司和距离档比较2026年4月至10月韩国出发国际线燃油附加费官方金额。',sub:'2026年4月至10月航空公司官方公告比较',h1:'2026年4月至10月国际线燃油附加费数据档案',notice:'<strong>说明:</strong> 保留历史月份，10月已反映KE、OZ、LJ、BX、TW、7C和RS公告。',intro:'比较2026年4月至10月官方金额及10月相对9月的变化。',answerTitle:'10月相比9月如何变化？',answerBody:'10月确定为第23档，但平均汇率使不同航空公司和距离档的韩元金额变化不同。',card1:'4月至10月官方趋势',card1Body:'9月反弹后，10月多数档位继续上涨，部分韩元档位下降。',card2:'9月 → 10月比较',card2Body:'变化率按10月官方金额与9月官方金额计算。',note:'默认显示7月、8月、9月和10月。选择全部可查看4月起的档案。',table:'数据来自2026年4月至10月航空公司官方公告。10月无显示表示尚未反映。',faq1:'比较2026年4月至10月航空公司官方金额。',faqQ:'10月相比9月如何变化？',faqA:'10月已反映KE、OZ、LJ、BX、TW、7C和RS。受汇率影响，部分韩元档位下降。',oct:'2026年10月',thOct:'10月',change:'较9月',related:'9月·10月比较'}
  };
  packs.fr=Object.assign({},packs.en,{title:'Archives des surtaxes | avril-octobre 2026',h1:'Archives des surtaxes internationales d’avril à octobre 2026',oct:'Octobre 2026',thOct:'Octobre',change:'vs septembre',related:'Septembre vs octobre'});
  packs.de=Object.assign({},packs.en,{title:'Kerosinzuschlag-Datenarchiv | April-Oktober 2026',h1:'Datenarchiv internationaler Kerosinzuschläge April-Oktober 2026',oct:'Oktober 2026',thOct:'Oktober',change:'ggü. September',related:'September vs Oktober'});
  var novemberCopy={
  "ko": [
    "유류할증료 데이터 아카이브 | 2026년 4월~11월 항공사별 비교",
    "2026년 4월부터 11월까지 공식 공시를 보존합니다. 11월은 대한항공·아시아나·제주항공·진에어·에어서울 5개사만 반영하며, 나머지 4개사는 공시 전입니다. 10월은 현재 적용 금액, 11월은 11월 1~30일 발권분입니다.",
    "2026년 4~11월 국제선 유류할증료 데이터 아카이브",
    "10월 → 11월 공식 공시 비교",
    "11월 증감률은 같은 항공사·같은 거리 구간의 10월 공식 금액과 비교합니다. 미공시 값은 0원이나 이전 달 금액으로 채우지 않습니다.",
    "최근 4개월은 8월·9월·10월·11월입니다. 전체를 선택하면 4월부터 표시합니다. 원화 환산 표시는 사이트의 비교용 환율이며 항공사 월간 산정환율·실제 결제액이 아닙니다.",
    "11월 공시 전",
    "2026년 11월",
    "11월",
    "10월 대비",
    "10월 공식 공지",
    "11월 공식 공지"
  ],
  "en": [
    "Fuel Surcharge Data Archive | April-November 2026 by Airline",
    "Official monthly notices from April through November are preserved. November includes KE/OZ/7C/LJ/RS only; four other carriers are pending. October currently applies; November is for ticketing November 1–30.",
    "April-November 2026 International Fuel Surcharge Archive",
    "October to November official comparison",
    "November changes compare the same airline and distance band with October. Missing notices are not zero or replaced with a previous month.",
    "Latest four months: August, September, October and November. All includes April onward. Converted amounts use site comparison rates, not airline monthly calculation FX or actual payment prices.",
    "November notice pending",
    "November 2026",
    "November",
    "vs October",
    "October official notice",
    "November official notice"
  ],
  "ja": [
    "燃油サーチャージアーカイブ | 2026年4月～11月",
    "4月から11月までの公式公示を保存。11月はKE・OZ・7C・LJ・RSの5社のみ反映し、他4社は公示前です。10月は現在適用額、11月は11月1～30日発券分です。",
    "2026年4月～11月国際線燃油サーチャージアーカイブ",
    "10月→11月公式公示比較",
    "11月変化率は同じ航空会社・距離区間の10月額との比較です。未公示値をゼロや前月額で補いません。",
    "直近4か月は8・9・10・11月。全てで4月から表示。換算額はサイト比較用レートで、航空会社の月間平均為替や決済額ではありません。",
    "11月公示前",
    "2026年11月",
    "11月",
    "10月比",
    "10月公式公示",
    "11月公式公示"
  ],
  "zh": [
    "燃油附加费档案 | 2026年4月至11月",
    "保留4月至11月官方公告。11月仅反映KE/OZ/7C/LJ/RS共5家，其余4家为公告前。10月为当前收费，11月适用11月1日至30日出票。",
    "2026年4月至11月国际线燃油附加费档案",
    "10月→11月官方公告比较",
    "11月变化率比较同一航司、距离档的10月金额。未公告值不填零或用前月金额代替。",
    "最近4个月为8、9、10、11月；全部包含4月起资料。换算额使用网站比较汇率，不是航司月平均汇率或实际支付金额。",
    "11月公告前",
    "2026年11月",
    "11月",
    "较10月",
    "10月官方公告",
    "11月官方公告"
  ],
  "fr": [
    "Archives des surtaxes | avril-novembre 2026",
    "Avis officiels conservés d’avril à novembre. Novembre inclut seulement KE/OZ/7C/LJ/RS ; quatre autres compagnies en attente. Octobre en vigueur, novembre pour émission du 1er au 30 novembre.",
    "Archives des surtaxes internationales avril-novembre 2026",
    "Comparaison officielle octobre → novembre",
    "Variation novembre par rapport à octobre pour la même compagnie et tranche. Aucun avis manquant remplacé par zéro ou un mois précédent.",
    "Quatre derniers mois : août, septembre, octobre, novembre. Tout affiche depuis avril. Conversions au taux comparatif du site, pas au taux mensuel de compagnie ou au prix de paiement.",
    "Avis novembre en attente",
    "Novembre 2026",
    "Novembre",
    "vs octobre",
    "Avis officiel octobre",
    "Avis officiel novembre"
  ],
  "de": [
    "Kerosinzuschlag-Archiv | April-November 2026",
    "Offizielle Mitteilungen von April bis November bleiben erhalten. November nur KE/OZ/7C/LJ/RS; vier andere Airlines ausstehend. Oktober gilt aktuell, November für Ausstellung 1.–30. November.",
    "Internationales Kerosinzuschlag-Archiv April-November 2026",
    "Offizieller Vergleich Oktober → November",
    "November-Änderung gegenüber Oktober bei gleicher Airline und Entfernungsband. Fehlende Mitteilungen nicht durch null oder Vormonat ersetzen.",
    "Letzte vier Monate: August, September, Oktober, November. Alle zeigt ab April. Umrechnungen zum Vergleichskurs der Website, nicht Airline-Monatskurs oder Zahlungsbetrag.",
    "November-Mitteilung ausstehend",
    "November 2026",
    "November",
    "ggü. Oktober",
    "Offizielle Oktober-Mitteilung",
    "Offizielle November-Mitteilung"
  ]
};
  Object.keys(novemberCopy).forEach(function(l){var t=novemberCopy[l];t[1]=window.NOVEMBER_2026_NOTICE_COPY[l].summary;Object.assign(packs[l],{
    title:t[0],desc:t[1],sub:t[1],h1:t[2],notice:t[1],intro:t[1],answerTitle:t[3],answerBody:t[4],
    card1:t[2],card1Body:t[1],card2:t[3],card2Body:t[4],note:t[5],table:t[1]+' '+t[4],faq1:t[1],
    faqQ:t[3]+'?',faqA:t[4],change:t[9],related:t[3],nov:t[7],thNov:t[8],pending:t[6],octNotice:t[10],novNotice:t[11]
  });});
  october.ZE=[37,47,57,68,76,87];october.YP=[41,54,null,91,159,200,251];
  links.ZE='https://www.eastarjet.com/newstar/PGWCA00002?cId=11&iId=0&bId=664&lang=KR';
  links.YP='https://www.airpremia.com/a/ko/customer/notice/791';
  AIRLINES.forEach(function(a){var n=(window.NOVEMBER_2026_OFFICIAL_NOTICES||[]).find(function(n){return n.code===a.code;});a.nov=n?(n.displayBandIndices?n.displayBandIndices.map(function(i){return i===null?null:n.november[i];}):n.november.slice()):a.bands.map(function(){return null;});a.novemberNoticeUrl=n?n.url:null;});
  AIRLINES.forEach(function(a){a.oct=october[a.code]?october[a.code].slice():a.bands.map(function(){return null;});if(links[a.code])a.url=links[a.code];});
  var yp=window.AeroAirPremiaDecember;
  // Only the independently reviewed December notices can populate this month.
  // Keep every historical array and unpublished December band unchanged/null.
  AIRLINES.forEach(function(a){
    var source=window.AeroDecemberNotices,n=a.code==='YP'&&yp?yp.notice:source&&source.getNotice(a.code);
    var indices=n&&(n.displayBandIndices||n.amounts.map(function(_,i){return i;}));
    var valid=n&&((yp&&n===yp.notice)||(source&&window.AeroSourceTrust&&window.AeroSourceTrust.summarize([n],source.month).verifiedCount===1))&&n.currency===a.currency&&Array.isArray(n.amounts)&&indices.length===a.bands.length;
    a.dec=valid?indices.map(function(i){var value=i===null?null:n.amounts[i];return typeof value==='number'&&Number.isFinite(value)?value:null;}):a.bands.map(function(){return null;});
    a.decemberNoticeUrl=valid?n.url:null;
    a.decemberTicketingStart=valid?n.ticketingStart:null;
    a.decemberTicketingEnd=valid?n.ticketingEnd:null;
  });
  // Keep the December archive intact. January is a separate, partially filed month.
  var janLabels={
  "ko": [
    "2027년 1월",
    "1월 공시 확인 중",
    "1월 1~31일 발권 · 한국 출발 1인 편도",
    "1월은 대한항공·진에어·이스타항공·에어서울·트리니티항공만 확인했습니다. 12월과 비교하려면 월에서 2027년 1월을 선택하세요."
  ],
  "en": [
    "January 2027",
    "January unverified",
    "Issued Jan 1–31 · one way from Korea per person",
    "January covers KE, LJ, ZE, RS and TW only. Select January 2027 to compare with December."
  ],
  "ja": [
    "2027年1月",
    "1月は未確認",
    "1月1〜31日発券・韓国発1名片道",
    "1月はKE・LJ・ZE・RS・TWのみ確認済みです。2027年1月を選ぶと12月と比較できます。"
  ],
  "zh": [
    "2027年1月",
    "1月待核实",
    "1月1日至31日出票 · 韩国出发每人单程",
    "1月仅核实了 KE、LJ、ZE、RS、TW。选择2027年1月可与12月比较。"
  ],
  "fr": [
    "Janvier 2027",
    "Janvier non vérifié",
    "Billets émis du 1 au 31 janvier · aller simple par personne au départ de Corée",
    "Janvier couvre uniquement KE, LJ, ZE, RS et TW. Sélectionnez janvier 2027 pour comparer avec décembre."
  ],
  "de": [
    "Januar 2027",
    "Januar ungeprüft",
    "Ausstellung 1.–31. Januar · ab Korea pro Person und Strecke",
    "Für Januar sind nur KE, LJ, ZE, RS und TW bestätigt. Wählen Sie Januar 2027 für den Vergleich mit Dezember."
  ]
};
  AIRLINES.forEach(function(a){
    var jan=window.AeroSourceTrust&&window.AeroSourceTrust.getNotice(a.code,'2027-01');
    var dec=window.AeroSourceTrust&&window.AeroSourceTrust.getNotice(a.code,'2026-12');
    if(a.code!=='RS')dec=window.AeroDecemberNotices&&window.AeroDecemberNotices.getNotice(a.code);
    var valid=jan&&dec&&jan.status==='source_reconciled'&&jan.currency===a.currency&&
      jan.bands.length===dec.bands.length&&jan.bands.every(function(b,i){return b===dec.bands[i];});
    var indices=valid&&(dec.displayBandIndices||jan.amounts.map(function(_,i){return i;}));
    a.jan=a.bands.map(function(_,i){
      var idx=valid?indices[i]:null;
      return idx!=null&&Number.isFinite(jan.amounts[idx])?jan.amounts[idx]:null;
    });
    a.januaryNoticeUrl=valid?jan.sourceUrl:null;
  });
  var decemberCopy={
  "ko": {
    "title": "유류할증료 데이터 아카이브 | 2026년 4월~12월 항공사별 비교",
    "h1": "2026년 4~12월 국제선 유류할증료 데이터 아카이브",
    "summary": "KE·OZ·BX·LJ·ZE·TW·7C는 12월 유류할증료 인하를 공시했습니다. RS·YP의 12월 국제선 여객 금액은 이번 확인에서 검증하지 못했습니다. YP는 12월 공지 제목만 확인했습니다.",
    "period": "대한항공·에어부산·진에어·이스타항공·TW는 12월 1~31일, 아시아나는 1~16일 발권 기준입니다. 한국 출발 편도이며 BX·LJ·ZE 원문은 USD, TW는 KRW입니다. 아시아나 17일 이후 금액은 별도 확인이 필요합니다. 제주항공(7C): 12월 1~31일 발권 · 한국 출발 1인 편도 · USD",
    "answerTitle": "12월 공시 금액은 11월보다 어떻게 달라지나요?",
    "answerBody": "확인된 7개사 12월 금액은 11월보다 낮습니다. 같은 항공사·노선군·원통화끼리 비교합니다. 진에어는 4개 구간만 공시되어 전체 평균 증감률을 표시하지 않습니다. TW의 4,000~4,999마일 구간은 공시 금액이 없습니다.",
    "note": "최근 4개월은 9월·10월·11월·12월입니다. 전체를 선택하면 4월부터 표시합니다. 과거 월을 선택하면 해당 월과 직전 월을 비교합니다. 환산액은 사이트 비교용 환율 기준입니다.",
    "pending": "12월 공시 미확인",
    "dec": "2026년 12월",
    "thDec": "12월",
    "decNotice": "12월 공식 공지",
    "compare": "{previous} 대비 {current}",
    "kePeriod": "발권 2026.12.01~12.31 · 한국 출발 편도",
    "ozPeriod": "발권 2026.12.01~12.16 · 한국 출발 편도. 12.17 이후 통합 항공사 금액 별도 확인",
    "bxPeriod": "발권 2026.12.01~12.31 · 한국 출발 편도 · 공시 USD",
    "ljPeriod": "발권 2026.12.01~12.31 · 한국 출발 편도 · USD · 항공사 GDS 공지",
    "zePeriod": "발권 2026.12.01~12.31 · 한국 출발 편도 · USD · 항공사 GDS 공지",
    "twPeriod": "발권 2026.12.01~12.31 · 한국 출발 편도 · 공시 KRW",
    "jejuPeriod": "12월 1~31일 발권 · 한국 출발 1인 편도 · USD"
  },
  "en": {
    "title": "Fuel Surcharge Archive | April–December 2026 by Airline",
    "h1": "April–December 2026 International Fuel Surcharge Archive",
    "summary": "KE, OZ, BX, LJ, ZE, TW and 7C have announced lower December surcharges. December passenger amounts for RS and YP remain unverified. Only the December notice title was accessible for YP.",
    "period": "Korean Air, Air Busan, Jin Air, Eastar Jet and TW: tickets issued December 1–31; Asiana: December 1–16. One-way from Korea; BX/LJ/ZE publish in USD and TW in KRW. Check Asiana rates from December 17 separately. Jeju Air (7C): Tickets issued December 1–31 · one person, one way from Korea · USD",
    "answerTitle": "How do December notices compare with November?",
    "answerBody": "Verified December amounts for seven airlines are lower than November. Compare matching airline, route group and original currency. Jin Air publishes only four bands, so its overall average change is not shown. TW has no published amount for the 4,000–4,999-mile band.",
    "note": "Latest four months: September, October, November and December. All shows April onward. Selecting a past month compares it with its preceding month. Conversions use site comparison rates.",
    "pending": "December notice unverified",
    "dec": "December 2026",
    "thDec": "December",
    "decNotice": "December official notice",
    "compare": "{current} vs {previous}",
    "kePeriod": "Ticketing Dec 1–31, 2026 · one-way from Korea",
    "ozPeriod": "Ticketing Dec 1–16, 2026 · one-way from Korea. From Dec 17, check the integrated airline’s rates separately",
    "bxPeriod": "Ticketing Dec 1–31, 2026 · one-way from Korea · published USD",
    "ljPeriod": "Ticketing Dec 1–31, 2026 · one-way from Korea · USD · airline GDS notice",
    "zePeriod": "Ticketing Dec 1–31, 2026 · one-way from Korea · USD · airline GDS notice",
    "twPeriod": "Ticketing Dec 1–31, 2026 · one-way from Korea · published KRW",
    "jejuPeriod": "Tickets issued December 1–31 · one person, one way from Korea · USD"
  },
  "ja": {
    "title": "燃油サーチャージアーカイブ | 2026年4月～12月",
    "h1": "2026年4月～12月 国際線燃油サーチャージアーカイブ",
    "summary": "KE・OZ・BX・LJ・ZE・TW・7Cは12月の燃油サーチャージ引き下げを公示しました。 RS・YPの12月国際線旅客金額は未確認です。YPは12月公示の見出しのみ確認しました。",
    "period": "大韓航空・エアプサン・ジンエアー・イースター航空・TWは12月1～31日、アシアナ航空は1～16日発券分。韓国発片道でBX・LJ・ZEはUSD、TWはKRWです。アシアナの17日以降は別途確認が必要です。 チェジュ航空（7C）: 12月1～31日発券・韓国発1人片道・USD",
    "answerTitle": "12月の公示金額は11月よりどう変わりますか？",
    "answerBody": "確認済み7社の12月額は11月より低下。同じ航空会社・路線区分・公示通貨で比較します。ジンエアーは4区分のみ公示のため全体平均の増減率は表示しません。TWの4,000～4,999マイル区分には公示金額がありません。",
    "note": "直近4か月は9・10・11・12月。全てで4月から表示。過去の月を選ぶと直前月と比較します。換算額はサイト比較用レートです。",
    "pending": "12月公示未確認",
    "dec": "2026年12月",
    "thDec": "12月",
    "decNotice": "12月公式公示",
    "compare": "{current}（{previous}比）",
    "kePeriod": "発券2026年12月1～31日・韓国発片道",
    "ozPeriod": "発券2026年12月1～16日・韓国発片道。12月17日以降は統合航空会社の金額を別途確認",
    "bxPeriod": "2026年12月1～31日発券・韓国発片道・公示USD",
    "ljPeriod": "2026年12月1～31日発券・韓国発片道・USD・航空会社GDS公示",
    "zePeriod": "2026年12月1～31日発券・韓国発片道・USD・航空会社GDS公示",
    "twPeriod": "2026年12月1～31日発券・韓国発片道・公示KRW",
    "jejuPeriod": "12月1～31日発券・韓国発1人片道・USD"
  },
  "zh": {
    "title": "燃油附加费档案 | 2026年4月至12月",
    "h1": "2026年4月至12月国际线燃油附加费档案",
    "summary": "KE、OZ、BX、LJ、ZE、TW及7C已公告下调12月燃油附加费。 RS、YP的12月国际客运金额尚未核实；YP仅确认了12月公告标题。",
    "period": "大韩、釜山、真航空、易斯达及TW为12月1日至31日出票，韩亚为1日至16日。均为韩国出发单程；BX、LJ、ZE以USD公告，TW以KRW公告。韩亚17日起金额须另行核实。 济州航空（7C）: 12月1日至31日出票·韩国出发每人单程·USD",
    "answerTitle": "12月公告金额比11月如何变化？",
    "answerBody": "已核实7家航司12月金额低于11月。按相同航司、航线组及原币种比较。真航空仅公布4个区间，因此不显示整体平均变化率。TW的4,000至4,999英里区间没有公告金额。",
    "note": "最近4个月为9、10、11、12月；全部显示4月起档案。选择历史月份时与其上月比较。换算金额使用网站比较汇率。",
    "pending": "12月公告尚未核实",
    "dec": "2026年12月",
    "thDec": "12月",
    "decNotice": "12月官方公告",
    "compare": "{current}较{previous}",
    "kePeriod": "出票2026年12月1日至31日 · 韩国出发单程",
    "ozPeriod": "出票2026年12月1日至16日 · 韩国出发单程。12月17日起查阅合并后航空公司的金额（须另行确认）",
    "bxPeriod": "2026年12月1日至31日出票·韩国出发单程·公告USD",
    "ljPeriod": "2026年12月1日至31日出票·韩国出发单程·USD·航司GDS公告",
    "zePeriod": "2026年12月1日至31日出票·韩国出发单程·USD·航司GDS公告",
    "twPeriod": "2026年12月1日至31日出票·韩国出发单程·公告KRW",
    "jejuPeriod": "12月1日至31日出票·韩国出发每人单程·USD"
  },
  "fr": {
    "title": "Archives des surtaxes | avril–décembre 2026",
    "h1": "Archives des surtaxes internationales avril–décembre 2026",
    "summary": "KE, OZ, BX, LJ, ZE, TW et 7C ont annoncé une baisse des surcharges de décembre. Les montants passagers de décembre pour RS et YP restent non vérifiés. Seul le titre de l’avis YP était accessible.",
    "period": "Émission du 1er au 31 décembre pour Korean Air, Air Busan, Jin Air, Eastar Jet et TW ; du 1er au 16 pour Asiana. Aller simple depuis la Corée ; BX/LJ/ZE publient en USD et TW en KRW. Vérifier séparément Asiana dès le 17. Jeju Air (7C): Émission du 1er au 31 décembre · une personne, aller simple de Corée · USD",
    "answerTitle": "Comment décembre évolue-t-il par rapport à novembre ?",
    "answerBody": "Les montants vérifiés des sept compagnies baissent en décembre. Comparer la même compagnie, le même groupe de lignes et la devise d’origine. Jin Air ne publie que quatre tranches : la variation moyenne globale reste non affichée. TW ne publie aucun montant pour la tranche de 4 000 à 4 999 miles.",
    "note": "Quatre derniers mois : septembre, octobre, novembre, décembre. Tout affiche depuis avril. Un mois historique est comparé au précédent. Les conversions utilisent les taux comparatifs du site.",
    "pending": "Avis de décembre non vérifié",
    "dec": "Décembre 2026",
    "thDec": "Décembre",
    "decNotice": "Avis officiel de décembre",
    "compare": "{current} vs {previous}",
    "kePeriod": "Émission du 1er au 31 déc. 2026 · aller simple depuis la Corée",
    "ozPeriod": "Émission du 1er au 16 déc. 2026 · aller simple depuis la Corée. Dès le 17 déc., vérifier séparément les montants de la compagnie intégrée",
    "bxPeriod": "Émission du 1er au 31 déc. 2026 · aller simple depuis la Corée · publication en USD",
    "ljPeriod": "Émission du 1er au 31 déc. 2026 · aller simple depuis la Corée · USD · avis GDS de la compagnie",
    "zePeriod": "Émission du 1er au 31 déc. 2026 · aller simple depuis la Corée · USD · avis GDS de la compagnie",
    "twPeriod": "Émission du 1er au 31 déc. 2026 · aller simple depuis la Corée · publication en KRW",
    "jejuPeriod": "Émission du 1er au 31 décembre · une personne, aller simple de Corée · USD"
  },
  "de": {
    "title": "Kerosinzuschlag-Archiv | April–Dezember 2026",
    "h1": "Internationales Kerosinzuschlag-Archiv April–Dezember 2026",
    "summary": "KE, OZ, BX, LJ, ZE, TW und 7C haben niedrigere Dezember-Zuschläge veröffentlicht. Die Dezember-Passagierbeträge für RS und YP bleiben ungeprüft. Bei YP war nur der Titel der Dezember-Mitteilung zugänglich.",
    "period": "Ausstellung vom 1.–31. Dezember für Korean Air, Air Busan, Jin Air, Eastar Jet und TW; vom 1.–16. für Asiana. Einfach ab Korea; BX/LJ/ZE veröffentlichen in USD, TW in KRW. Asiana ab dem 17. gesondert prüfen. Jeju Air (7C): Ausstellung 1.–31. Dezember · eine Person, einfach ab Korea · USD",
    "answerTitle": "Wie verändert sich Dezember gegenüber November?",
    "answerBody": "Die geprüften Dezemberbeträge der sieben Airlines sind niedriger als im November. Gleiche Airline, Streckengruppe und Originalwährung vergleichen. Jin Air veröffentlicht nur vier Gruppen; eine Änderung des Gesamtdurchschnitts wird deshalb nicht angezeigt. TW veröffentlicht keinen Betrag für die Gruppe von 4.000 bis 4.999 Meilen.",
    "note": "Letzte vier Monate: September, Oktober, November, Dezember. Alle zeigt ab April. Historische Monate werden mit dem jeweiligen Vormonat verglichen. Umrechnungen nutzen Vergleichskurse der Website.",
    "pending": "Dezember-Mitteilung ungeprüft",
    "dec": "Dezember 2026",
    "thDec": "Dezember",
    "decNotice": "Offizielle Dezember-Mitteilung",
    "compare": "{current} ggü. {previous}",
    "kePeriod": "Ausstellung 1.–31.12.2026 · einfach ab Korea",
    "ozPeriod": "Ausstellung 1.–16.12.2026 · einfach ab Korea. Ab 17.12. Beträge der integrierten Airline gesondert prüfen",
    "bxPeriod": "Ausstellung 1.–31.12.2026 · einfach ab Korea · veröffentlicht in USD",
    "ljPeriod": "Ausstellung 1.–31. Dez. 2026 · einfacher Flug ab Korea · USD · GDS-Mitteilung der Airline",
    "zePeriod": "Ausstellung 1.–31. Dez. 2026 · einfacher Flug ab Korea · USD · GDS-Mitteilung der Airline",
    "twPeriod": "Ausstellung 1.–31. Dez. 2026 · einfacher Flug ab Korea · veröffentlicht in KRW",
    "jejuPeriod": "Ausstellung 1.–31. Dezember · eine Person, einfach ab Korea · USD"
  }
};
  if(yp)Object.keys(decemberCopy).forEach(function(lang){
    var a=yp.copy[lang],d=decemberCopy[lang];
    d.summary=a.graph;d.period+=' '+a.yp+' · USD. '+a.basis;
    d.answerBody=d.answerBody.replace(a.seven,a.eight);
  });
  var rs=window.AeroAirSeoulDecember;
  // Join the source's November/December destination rows only after matching
  // every November comparator. Never infer distance thresholds or change history.
  var rsAirline=AIRLINES.find(function(a){return a.code==='RS';});
  if(rs&&rsAirline&&rs.notice.currency===rsAirline.currency&&rs.notice.amounts.length===rsAirline.bands.length&&rsAirline.nov.every(function(value,i){return value===rs.notice.november[i];})&&rs.notice.amounts.every(function(value){return typeof value==='number'&&Number.isFinite(value)&&value>0;})){
    rsAirline.dec=rs.notice.amounts.slice();
    rsAirline.decemberRouteGroups=rs.notice.bands.slice();
    rsAirline.decemberNoticeUrl=rs.notice.url;
    rsAirline.decemberTicketingStart=rs.notice.ticketingStart;
    rsAirline.decemberTicketingEnd=rs.notice.ticketingEnd;
  }
  if(rs)Object.keys(decemberCopy).forEach(function(l){var d=decemberCopy[l],a=rs.copy[l];d.summary=a.all;d.answerBody=a.all+' '+a.note;d.rsPeriod=a.title+' · '+a.scope;d.period+=' '+d.rsPeriod;});
  var graphLabels={
    ko:['공시 구간 없음','환산 기준 없음','금액 없음','유류할증료 전망','사이트 비교용 참고환율','실시간 시장환율·항공사 산정평균·실제 결제환율이 아닙니다.'],
    en:['No published band','Conversion rate unavailable','No amount','Fuel surcharge outlook','Site comparison reference rate','Not live market FX, an airline calculation average or a payment rate.'],
    ja:['公示区間なし','換算レートなし','金額なし','燃油サーチャージ見通し','サイト比較用参考レート','リアルタイム市場レート・航空会社の算定平均・決済レートではありません。'],
    zh:['无公告区间','无换算汇率','无金额','燃油附加费展望','网站比较参考汇率','并非实时市场汇率、航司计算期均值或实际支付汇率。'],
    fr:['Aucune tranche publiée','Taux de conversion indisponible','Aucun montant','Perspectives des surtaxes','Taux indicatif de comparaison du site','Ni taux de marché en temps réel, ni moyenne de calcul de compagnie, ni taux de paiement.'],
    de:['Kein veröffentlichtes Band','Umrechnungskurs nicht verfügbar','Kein Betrag','Ausblick auf Kerosinzuschläge','Vergleichsreferenzkurs der Website','Kein Echtzeit-Marktkurs, Airline-Berechnungsdurchschnitt oder Zahlungskurs.']
  };
  function installCopy(){Object.keys(packs).forEach(function(lang){var p=packs[lang];GRAPH_I18N[lang]=GRAPH_I18N[lang]||{};window.I18N[lang]=window.I18N[lang]||{};var values={
    'graph.metaTitle':p.title,'graph.metaDesc':p.desc,'graph.pageSub':p.sub,'graph.h1':p.h1,'graph.notice':p.notice,'graph.intro':p.intro,
    'graph.answer.title':p.answerTitle,'graph.answer.body':p.answerBody,'graph.card1.title':p.card1,'graph.card1.body':p.card1Body,
    'graph.card2.title':p.card2,'graph.card2.body':p.card2Body,'graph.filter.oct':p.oct,'graph.th.oct':p.thOct,'graph.th.change':p.change,
    'graph.chartNote':p.note,'graph.tableNote':p.table,'graph.faq.a1':p.faq1,'graph.faq.q2':p.faqQ,'graph.faq.a2':p.faqA,'graph.related.may':p.related,
    'graph.filter.nov':p.nov,'graph.th.nov':p.thNov,'graph.pending.nov':p.pending,'graph.notice.oct':p.octNotice,'graph.notice.nov':p.novNotice,
    'graph.filter.jan':janLabels[lang][0],'graph.th.jan':janLabels[lang][0],'graph.pending.jan':janLabels[lang][1],
    'graph.period.jan':janLabels[lang][2],'graph.jan.note':janLabels[lang][3],
    'graph.filter.dec':decemberCopy[lang].dec,'graph.th.dec':decemberCopy[lang].thDec,'graph.pending.dec':decemberCopy[lang].pending,
    'graph.notice.dec':decemberCopy[lang].decNotice,'graph.change.template':decemberCopy[lang].compare,
    'graph.period.dec.RS':decemberCopy[lang].rsPeriod,'graph.period.dec.KE':decemberCopy[lang].kePeriod,'graph.period.dec.OZ':decemberCopy[lang].ozPeriod,'graph.period.dec.BX':decemberCopy[lang].bxPeriod,'graph.period.dec.LJ':decemberCopy[lang].ljPeriod,'graph.period.dec.ZE':decemberCopy[lang].zePeriod,'graph.period.dec.TW':decemberCopy[lang].twPeriod,'graph.period.dec.7C':decemberCopy[lang].jejuPeriod,
    'graph.period.dec.YP':yp?yp.copy[lang].yp+' · USD. '+yp.copy[lang].basis:'',
    'graph.noBand':graphLabels[lang][0],'graph.rateUnavailable':graphLabels[lang][1],'graph.noData':graphLabels[lang][2],
    'graph.related.june':graphLabels[lang][3]
  };if(lang==='zh')values['airline.YP']='Air Premia (YP)';
  Object.assign(GRAPH_I18N[lang],values);Object.assign(window.I18N[lang],values);});}
  function syncPeriodCopy(){
    var missing={ko:'11월 금액 없음',en:'No November amount',ja:'11月金額なし',zh:'无11月金额',fr:'Aucun montant pour novembre',de:'Kein November-Betrag'};
    Object.keys(packs).forEach(function(lang){
      var copy=window.AeroNoticePeriod?window.AeroNoticePeriod.copy(lang):window.NOVEMBER_2026_NOTICE_COPY[lang],p=packs[lang],t=novemberCopy[lang];
      var rate=window.RATES&&window.RATES.USD;
      var rateNote=typeof rate==='number'&&Number.isFinite(rate)&&rate>0?' '+graphLabels[lang][4]+': 1 USD = '+(1/rate).toLocaleString('en-US',{maximumFractionDigits:2})+' KRW. '+graphLabels[lang][5]:'';
      if(copy)Object.assign(p,{desc:copy.summary,sub:copy.short,notice:copy.summary,intro:copy.period,card1Body:t[5],note:t[5]+rateNote,table:copy.period+' '+t[4],faq1:copy.summary,pending:missing[lang]});
      var d=decemberCopy[lang];
      Object.assign(p,{title:d.title,h1:d.h1,desc:d.summary+' '+d.period,sub:d.summary,notice:d.summary,intro:d.period,
        answerTitle:d.answerTitle,answerBody:d.answerBody,card1:d.h1,card1Body:d.note,card2:d.answerTitle,card2Body:d.answerBody,
        note:d.note+rateNote,table:d.period+' '+d.answerBody,faq1:d.summary+' '+d.period,faqQ:d.answerTitle,faqA:d.answerBody,
        related:d.answerTitle,change:d.compare.replace('{previous}',novemberCopy[lang][8]).replace('{current}',d.thDec)});
    });
    installCopy();
  }
  syncPeriodCopy();
  var stray=document.getElementById('octoberGraphSummary');if(stray)stray.remove();
  document.title=packs.ko.title;
  var desc=document.querySelector('meta[name="description"]');if(desc)desc.content=packs.ko.desc;
  var ogTitle=document.querySelector('meta[property="og:title"]');if(ogTitle)ogTitle.content=packs.ko.title;
  var ogDesc=document.querySelector('meta[property="og:description"]');if(ogDesc)ogDesc.content=packs.ko.desc;
  document.querySelectorAll('script[type="application/ld+json"]').forEach(function(node){try{var data=JSON.parse(node.textContent);data.dateModified=stamp;if(data['@type']==='WebPage'){data.name=packs.ko.title;data.description=packs.ko.desc;}node.textContent=JSON.stringify(data);}catch(e){}});
  var renderBase=renderPage;
  renderPage=function(){
    syncPeriodCopy();
    renderBase();
    if(rs&&rs.renderGraph)rs.renderGraph();
    var l=(window.SHARED_STATE&&SHARED_STATE.lang)||'ko',p=packs[l]||packs.en;
    document.title=p.title;
    document.querySelectorAll('meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]').forEach(function(el){el.content=p.desc;});
    document.querySelectorAll('meta[property="og:title"],meta[name="twitter:title"]').forEach(function(el){el.content=p.title;});
    document.querySelectorAll('script[type="application/ld+json"]').forEach(function(el){try{var d=JSON.parse(el.textContent);function update(x){if(!x||typeof x!=='object')return;if(x['@type']==='WebPage'){x.name=p.title;x.description=p.desc;x.dateModified=stamp;x.inLanguage=l;}if(x['@type']==='FAQPage'){x.mainEntity=[{'@type':'Question',name:p.h1+'?',acceptedAnswer:{'@type':'Answer',text:p.faq1}},{'@type':'Question',name:p.faqQ,acceptedAnswer:{'@type':'Answer',text:p.faqA}}];x.dateModified=stamp;x.inLanguage=l;}if(Array.isArray(x['@graph']))x['@graph'].forEach(update);}update(d);el.textContent=JSON.stringify(d);}catch(e){}});
  };
  window.addEventListener('aero:notice-period-change',function(){renderPage();});
  filterState.month='recent4';
  renderPage();
})();
