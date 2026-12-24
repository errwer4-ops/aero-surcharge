/* 24 December 2026. Keep seven published surcharges separate from weekly market indicators. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261224;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "인천→나리타는 1월에 발권하면 확인된 7개사 모두 편도 할증료가 낮아집니다. 기다릴 여유가 있다면 항공사별 차액부터 확인하세요.",
    "인천 → 나리타 12월·1월 비교",
    "인천에서 나리타까지 1월에 발권하면 얼마나 줄어드나요?",
    "편도 1인당 대한항공은 22,900원, 트리니티항공은 23,000원, 에어서울은 24,300원 내립니다. 진에어·제주항공·이스타항공은 각각 17달러 내립니다. 에어부산은 23달러 내립니다.",
    "1월 공시 확인 · 대한항공, 진에어, 이스타항공, 에어서울, 트리니티항공, 제주항공, 에어부산",
    "에어부산은 23달러 내립니다.",
    "에어부산 1월 나리타행, 부산 출발 27달러·인천 출발 48달러",
    "1월 1~31일 발권하는 한국 출발 국제선 1인 편도 기준입니다. 이미 구매한 항공권의 차액은 환급하지 않습니다.",
    "싱가포르 항공유 평가액 1% 상승",
    "싱가포르 수치는 민간 평가액입니다. 미국 항공유 재고는 12월 18일 기준 4,494만 3천 배럴입니다. 2월 할증료는 미확정입니다.",
    "서울 15시 30분 원·달러 기준가 0.4원 하락",
    "브렌트유·WTI 2월물 정산가 3%대 하락",
    "호르무즈 통항 14건 추정, 이라크 남부 해역 유조선 피격 신고",
    "통항 횟수로 원유 수송량이나 안전을 판단할 수 없습니다. 바스라 남쪽에서 유조선이 경미한 피해를 입었고 선원은 무사하다는 신고가 접수됐습니다.",
    "중동 해역 누계 사고 180건, 선원 사망 30명"
  ],
  "en": [
    "All seven verified airlines charge less for a one-way Incheon–Narita ticket issued in January. If you can wait, check the difference for your airline.",
    "Incheon → Narita · Compare Dec and Jan",
    "How much lower is the January surcharge from Incheon to Narita?",
    "Per person one way, the drop is KRW 22,900 on KE, KRW 23,000 on TW and KRW 24,300 on RS. LJ, 7C and ZE each drop USD 17. The drop on BX is USD 23.",
    "January notices · KE, LJ, ZE, RS, TW, 7C and BX",
    "The drop on BX is USD 23.",
    "Air Busan to Narita in January, USD 27 from Busan and USD 48 from Incheon",
    "Per person one way from Korea for tickets issued January 1–31. No refund of the difference on earlier purchases.",
    "Singapore jet fuel assessment rises 1%",
    "Singapore is a private assessment. US jet fuel stocks were 44.943 million barrels on Dec 18. February surcharges remain unconfirmed.",
    "Seoul’s 15:30 reference rate falls by KRW 0.4",
    "February Brent and WTI settle more than 3% lower",
    "14 estimated Hormuz transits and a tanker strike reported off Iraq",
    "Transit counts do not measure oil volumes or safety. A tanker south of Basra reported minor damage and all crew safe.",
    "180 incidents and 30 seafarer deaths across the Middle East to date"
  ],
  "ja": [
    "仁川発成田行きは、確認済みの7社すべてで1月発券の片道燃油加算額が下がります。待てる場合は航空会社ごとの差額をご確認ください。",
    "仁川 → 成田の12月と1月を比較",
    "仁川発成田行きは1月発券でいくら下がりますか？",
    "1名片道でKEは22,900ウォン、TWは23,000ウォン、RSは24,300ウォン下がります。LJ・7C・ZEは各17米ドル下がります。 BXは23米ドル下がります。",
    "1月の公示を確認 · KE・LJ・ZE・RS・TW・7C・BX",
    "BXは23米ドル下がります。",
    "エアプサンの1月成田行きは釜山発27米ドル、仁川発48米ドル",
    "1月1〜31日発券の韓国発国際線1名片道分です。購入済みの差額は返金されません。",
    "シンガポールの航空燃料評価額が1%上昇",
    "シンガポールは民間評価額です。12月18日の米国航空燃料在庫は4,494万3千バレル。2月の加算額は未確定です。",
    "ソウル15時30分の基準値が0.4ウォン下落",
    "ブレント・WTIの2月限清算値は3%超下落",
    "ホルムズ海峡の推定通航14件、イラク沖でタンカー被害の報告",
    "通航数だけでは輸送量や安全性は分かりません。バスラ南方でタンカーに軽微な損傷、乗員は無事との報告です。",
    "中東海域の累計事故180件、船員死亡30人"
  ],
  "zh": [
    "仁川飞成田，已核实的7家航司在1月出票时单程附加费均会降低。如果时间允许，先比较各航司的差额。",
    "仁川 → 成田 · 对比12月和1月",
    "仁川飞成田，1月出票能少付多少燃油附加费？",
    "每人单程KE降低22,900韩元，TW降低23,000韩元，RS降低24,300韩元。LJ、7C和ZE各降低17美元。 BX降低23美元。",
    "1月已核实公告 · KE、LJ、ZE、RS、TW、7C、BX",
    "BX降低23美元。",
    "釜山航空1月飞成田，釜山出发27美元，仁川出发48美元",
    "1月1日至31日出票的韩国出发国际航班，每人单程。已购机票不退差价。",
    "新加坡航油评估价上涨1%",
    "新加坡数据为第三方估价。12月18日美国航油库存为4,494.3万桶。2月附加费尚未确定。",
    "首尔15时30分汇率基准价下跌0.4韩元",
    "布伦特和WTI二月合约结算价跌逾3%",
    "霍尔木兹海峡估计通行14次，伊拉克近海有油轮报告遇袭",
    "通行次数无法说明运油量或航行安全。巴士拉以南一艘油轮报告轻微受损，船员平安。",
    "中东海域累计180起事故，30名船员死亡"
  ],
  "fr": [
    "D’Incheon à Narita, les sept compagnies vérifiées réduisent la surtaxe aller simple en janvier. Si vous pouvez attendre, vérifiez la baisse pour votre compagnie.",
    "Incheon → Narita · Décembre et janvier",
    "De combien la surtaxe baisse-t-elle en janvier entre Incheon et Narita ?",
    "Par personne et par trajet, la baisse est de 22 900 KRW chez KE, 23 000 KRW chez TW et 24 300 KRW chez RS. Elle atteint 17 USD chez LJ, 7C et ZE. Chez BX, la baisse est de 23 USD.",
    "Avis de janvier vérifiés · KE, LJ, ZE, RS, TW, 7C et BX",
    "Chez BX, la baisse est de 23 USD.",
    "Air Busan vers Narita en janvier, 27 USD de Busan et 48 USD d’Incheon",
    "Aller simple international par personne au départ de Corée, billets émis du 1 au 31 janvier. Aucun remboursement de la différence après achat.",
    "Le kérosène évalué à Singapour gagne 1 %",
    "L’évaluation est privée. Les stocks américains atteignaient 44,943 millions de barils le 18 décembre. La surtaxe de février reste à confirmer.",
    "Le taux de référence de Séoul à 15 h 30 recule de 0,4 KRW",
    "Le Brent et le WTI de février perdent plus de 3 % au règlement",
    "14 passages estimés à Ormuz et un pétrolier touché selon un signalement au large de l’Irak",
    "Le nombre de passages ne mesure ni le volume de pétrole ni la sécurité. Au sud de Bassora, un pétrolier a signalé de légers dégâts. L’équipage est sauf selon le signalement.",
    "Bilan régional au Moyen-Orient de 180 incidents et 30 marins décédés"
  ],
  "de": [
    "Von Incheon nach Narita sinkt bei allen sieben geprüften Airlines der Zuschlag pro Strecke bei Ticketausstellung im Januar. Wenn Sie warten können, prüfen Sie den Unterschied.",
    "Incheon → Narita · Dezember und Januar",
    "Wie stark sinkt der Zuschlag im Januar von Incheon nach Narita?",
    "Pro Person und Strecke sinkt er bei KE um 22.900 KRW, bei TW um 23.000 KRW und bei RS um 24.300 KRW. Bei LJ, 7C und ZE sind es je 17 USD. Bei BX sind es 23 USD.",
    "Bestätigte Januar-Mitteilungen · KE, LJ, ZE, RS, TW, 7C und BX",
    "Bei BX sind es 23 USD.",
    "Air Busan nach Narita im Januar ab Busan 27 USD, ab Incheon 48 USD",
    "Pro Person und Strecke ab Korea bei Ausstellung vom 1. bis 31. Januar. Bei früherem Kauf wird die Differenz nicht erstattet.",
    "Kerosinpreis in Singapur laut Anbieter um 1 % gestiegen",
    "Private Bewertung für Singapur. Die US-Kerosinbestände lagen am 18. Dezember bei 44,943 Mio. Barrel. Der Februarzuschlag steht noch aus.",
    "Referenzkurs in Seoul um 15.30 Uhr sinkt um 0,4 KRW",
    "Abrechnungspreise für Brent und WTI im Februar fallen um über 3 %",
    "14 geschätzte Hormus-Passagen und ein gemeldeter Tankertreffer vor dem Irak",
    "Die Anzahl zeigt weder Ölmenge noch Sicherheit. Südlich von Basra wurden leichte Schäden an einem Tanker gemeldet. Laut Meldung ist die Besatzung wohlauf.",
    "Nahostregion insgesamt 180 Vorfälle und 30 Todesfälle unter Seeleuten"
  ]
};
var fx='2026-12-23 15:30 KST · 1,338.9 KRW/USD (−0.4)';
var oil='2026-12-23 · Brent Feb27 90.65 (−3.25) / WTI Feb27 81.29 (−3.05) USD/bbl';
var sea='Windward 14 (7 / 7) · 2026-12-22 18Z → 12-23 18Z';
var jet='CommodityScope · Singapore FOB 2026-12-22 · 121.76 (+1.0%) USD/bbl';
var weekly='IATA · 2026-12-18 · Global 124.24 (−5.1%) / Asia & Oceania 121.70 (−4.3%) USD/bbl';
var bx=n.januaryNotices.find(function(item){return item.airline==='BX';});
var defs=[
  ['bx','Air Busan',[bx.sourceUrl,'https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431'],'2027-01-01/2027-01-31',bx.publishedAt],
  ['jet','CommodityScope / EIA',[n.singaporeJetFobReferenceSourceUrl,n.eiaJetInventorySourceUrl,n.iataJetFuelTableSourceUrl],n.singaporeJetFobReferenceDate],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxDailyChangeSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt],
  ['oil','PFL / Xinhua',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate,n.crudeSourceTimestampAsDisplayed.publishedAt],
  ['marine','Windward / IMO / UKMTO',[n.windwardSourceUrl,n.imoSourceUrl,n.ukmto266SourceUrl],n.windwardObservationWindowStart+'/'+n.windwardObservationWindowEnd,null,'2026-12-23T20:49:22Z']
];
var cards=defs.map(function(d,i){
  return {id:'market-20261224-'+d[0],category:i===0?'airline':'market',priority:i+1,date:'2026-12-24',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:i===0?bx.publishedAt:i===1?null:'2026-12-23',sourcePublishedAt:d[4]||null,sourcePublicationPrecision:i===3?'second':i===2?'minute':'date_or_unknown',
    sourceUpdatedAt:d[5]||null,eventDate:d[3],sourceVerifiedAt:i===0?bx.sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var safety='IMO · 2026-12-23 · '+a[14];
  var ranges=p.surface['keJan.detail']+' · BX 27–66 USD';
  var texts=[[a[6],'2026.12 → 2027.01 · PUS–NRT 40 → 27 USD · ICN–NRT 71 → 48 USD',a[7]],
    [a[8],jet,a[9]],[a[10],fx,rows[2][2]],[a[11],oil,rows[3][2]],[a[12],sea,a[13]+' '+safety]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url,j){return {name:i===0?'BX · '+(j?'2026.12':'2027.01'):new URL(url).hostname,url:url};}),
      tags:[d[1]],links:[],faq:[]};
  });
  rows[0][1]=p.status=a[4];rows[0][2]=p.verdict1=p.intro=p.surface['keJan.title']+' · '+ranges;
  rows[1][1]=jet;rows[1][2]=weekly+' · '+a[9];rows[2][1]=fx;rows[3][1]=oil;
  rows[4][1]=sea;rows[4][2]=a[13]+' '+safety;
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','up','down','down','hold'];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[0];p.summary=[p.status,p.intro,a[0],p.note];
  p.keyVars=[p.status,jet,fx,oil,sea];p.desc=a[0]+' '+p.note;
  p.faq=[Object.assign({},p.faq[0],{a:a[0]+' '+p.note}),{q:a[2],a:a[3]}].concat(p.faq.slice(2));
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[0],flexibleBody:a[3]+' '+p.note});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,expectation:p.status,confidence:n.januaryConfirmedAirlines.join(' · '),basis:p.intro,risk:a[0],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[0],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[0],
    'fore.compareNarita':a[1],'keJan.detail':ranges,'fore.intro':p.intro,'fore.verdict.line1':p.intro,
    'news.forecastCta.desc':p.intro,'news.decisionShort':p.status,'news.decisionLine1':p.intro});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
