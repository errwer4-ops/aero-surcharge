/* Official Korean Air passenger surcharge notice; future issuance only. */
(function(){
  'use strict';
  var r=window.AERO_MARKET_RELEASE;
  if(!r || r.numbers.forecastTargetMonth!=='2027-01') return;
  var copy={
  "ko": [
    "대한항공 1월 공시 확정 · 1월 1~31일 발권 적용",
    "한국 출발 국제선 1인 편도 34,600~256,900원. 인천→뉴욕 377,800원(12월) → 256,900원(1월).",
    "12월 발권에는 12월 공시 요율이 적용됩니다. 다른 항공사 1월 요율과 공식 MOPS·평균환율·단계는 이 업데이트에서 확인하지 않았습니다.",
    "대한항공 1월 공식 공시"
  ],
  "en": [
    "Korean Air January rates confirmed · tickets issued 1–31 January",
    "Korea-origin international, per passenger one way: KRW 34,600–256,900. Incheon → New York: KRW 377,800 in December → KRW 256,900 in January.",
    "December ticketing follows the December notice. This update does not verify other airlines’ January rates or the official MOPS, FX averages, or stage.",
    "Official Korean Air January notice"
  ],
  "ja": [
    "大韓航空の1月料金を確認 · 1月1日～31日発券分",
    "韓国発国際線、1名片道34,600～256,900ウォン。仁川→ニューヨークは12月377,800ウォン、1月256,900ウォン。",
    "12月発券には12月の告知料金が適用されます。他社の1月料金、公式MOPS・平均為替・段階は今回未確認です。",
    "大韓航空の1月公式告知"
  ],
  "zh": [
    "大韩航空1月费率已确认 · 适用于1月1日至31日出票",
    "韩国出发国际航线每人单程34,600–256,900韩元。仁川至纽约：12月377,800韩元，1月256,900韩元。",
    "12月出票按12月公告执行。本次未核实其他航司1月费率、官方MOPS及汇率均值或档位。",
    "大韩航空1月官方公告"
  ],
  "fr": [
    "Tarifs de janvier de Korean Air confirmés · billets émis du 1er au 31 janvier",
    "Vols internationaux au départ de Corée, par trajet simple et par personne : 34 600 à 256 900 KRW. Incheon vers New York : 377 800 KRW en décembre, 256 900 KRW en janvier.",
    "Les tarifs de décembre restent applicables aux billets émis en décembre. Les tarifs des autres compagnies, les moyennes officielles MOPS et de change et le palier ne sont pas vérifiés ici.",
    "Annonce officielle de janvier de Korean Air"
  ],
  "de": [
    "Korean-Air-Tarife für Januar bestätigt · Ticketausstellung 1.–31. Januar",
    "Internationale Abflüge aus Korea, pro Person und Strecke: 34.600–256.900 KRW. Incheon nach New York: 377.800 KRW im Dezember, 256.900 KRW im Januar.",
    "Für im Dezember ausgestellte Tickets gilt die Dezember-Mitteilung. Januar-Tarife anderer Airlines, offizielle MOPS- und Wechselkursmittel und die Tarifstufe sind hier nicht bestätigt.",
    "Offizielle Januar-Mitteilung von Korean Air"
  ]
};
  var headings={ko:'한국 출발 국제선 · 1인 편도',en:'International flights from Korea · per person one way',ja:'韓国発国際線 · 1名片道',zh:'韩国出发国际航线 · 每人单程',fr:'Vols au départ de Corée · aller simple par personne',de:'Abflug aus Korea · pro Person und Strecke'};
  var url='https://www.koreanair.com/contents/footer/customer-support/notice/2027/2701-infuel';
  var card={id:'ke-2027-01-official',category:'airline',date:'2026-12-16',dateKind:'site_update',sourceUrl:url,citationUrls:[url],badge:'NEW',priority:0,i18n:{}};
  var copyPending={"ko":"1월 국제선 공식 MOPS 산정평균·평균환율·단계·금액은 미확인입니다.","en":"Official January international MOPS/FX averages, stages and amounts remain unverified.","ja":"1月国際線の公式MOPS・平均為替・段階・金額は未確認です。","zh":"1月国际线官方MOPS、平均汇率、档位和金额尚未核实。","fr":"Moyennes officielles MOPS/change, barèmes et montants internationaux de janvier non vérifiés.","de":"Offizielle internationale Januar-MOPS-/Devisenmittel, Stufen und Beträge ungeprüft."};
  Object.keys(copy).forEach(function(l){
    var c=copy[l],p=r.packs[l];
    if(!p)return;
    var rows=p.rows.map(function(row){return row.slice();});
    rows[0][1]=c[0]; rows[0][2]=c[1];
    p.rows=rows; r.rows[l]=rows;
    p.status=c[0]; p.intro=c[1]; p.note=c[2]; p.foot=c[2]; p.notice=c[2];
    p.verdict1=c[1]; p.verdict2=c[2]; p.verdictLong=p.bookingDescription;
    p.summary=[c[0],c[1],c[2],p.bookingDescription];
    p.keyVars=p.keyVars.slice(); p.keyVars[0]=c[0];
    p.desc=c[0]+' '+c[1]+' '+c[2];
    p.faq=p.faq.map(function(item,i){return i<2?Object.assign({},item,{a:c[1]+' '+c[2]}):i===3?Object.assign({},item,{a:item.a.replace(copyPending[l],'').trim()}):item;});
    p.forecastOverview=Object.assign({},p.forecastOverview,{expectation:c[0],confidence:c[3],basis:c[1],risk:p.bookingDescription,note:c[2],rows:rows});
    p.bookingGuide=Object.assign({},p.bookingGuide,{flexibleBody:p.bookingDescription});
    p.surface=Object.assign({},p.surface,{
      'keJan.title':headings[l],'keJan.detail':c[1],'keJan.source':c[3],
      'fore.indicator.footnote':c[2],'fore.predict.footnote':c[2],'fore.basis.body':c[2],'fore.aiNotice':c[2],
      'fore.intro':c[1],'fore.verdict.line1':c[1],'fore.verdict.line2':c[2],'fore.verdict.long':p.bookingDescription,
      'news.forecastCta.desc':c[1],'news.decisionShort':c[0],'news.decisionLine1':c[1],'news.decisionLine2':p.bookingDescription
    });
    card.i18n[l]={title:c[0],aiBrief:c[0],summary:c[1],impact:c[2],sourceName:c[3],sourceRefs:[{name:c[3],url:url}],tags:['Korean Air'],links:[],faq:[]};
  });
  card.i18n.cn=card.i18n.zh;
  r.newsCards=[card].concat(r.newsCards.filter(function(c){return c.id!==card.id;}));
})();
