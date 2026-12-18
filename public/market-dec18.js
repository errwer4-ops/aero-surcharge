/* 18 December 2026. Preserve the existing Korean Air notice and dated articles. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261218;
if(!r||!n)return;
r.numbers=n;r.modified=n.lastUpdated;r.asOf=n.asOf;
var copy={
  "ko": [
    "대한항공·진에어·이스타항공 1월 공시 확인",
    "세 항공사 모두 1월 할증료가 내립니다. 기다릴 수 있다면 기본 운임도 함께 비교하세요.",
    "1월 1~31일 발권 · 한국 출발 국제선 1인 편도",
    "12월에 발권하면 12월 요율이 적용됩니다. 다른 항공사의 1월 요율과 귀국편은 별도로 확인하세요.",
    "진에어 1월 편도 23~60달러",
    "이스타항공 1월 편도 27~64달러",
    "인천→나리타",
    "공시 원문",
    "서울 주간 환율 5.2원 하락",
    "항공사의 산정기간 평균과 구분하세요.",
    "브렌트유·WTI 선물 정산가 상승",
    "1월 산정기간이 끝난 뒤의 원유 가격입니다.",
    "호르무즈 통항 12건 추정",
    "입항 5건, 출항 7건입니다. 뒤늦게 포착된 선박이 포함될 수 있어 수송량이나 안전 회복을 뜻하지 않습니다.",
    "인천에서 나리타로 가는 편도 할증료는 얼마나 줄어드나요?",
    "진에어는 17달러, 이스타항공도 17달러 내립니다. 원화 결제액은 적용 환율에 따라 달라집니다."
  ],
  "en": [
    "January notices confirmed for Korean Air, Jin Air and Eastar Jet",
    "All three surcharges fall in January. If you can wait, compare base fares too.",
    "Issued Jan 1–31 · international departures from Korea, one way per person",
    "December rates apply to December tickets. Check January rates for other airlines and return flights separately.",
    "Jin Air in January · USD 23–60 one way",
    "Eastar Jet in January · USD 27–64 one way",
    "Incheon → Narita",
    "Official notice",
    "Seoul daytime rate down KRW 5.2",
    "The airline uses a period average.",
    "Brent and WTI settle higher",
    "Crude prices after the January reference period.",
    "12 estimated Hormuz crossings",
    "Five inbound, seven outbound. Late detections are possible. Counts cannot establish oil volumes or safe passage.",
    "How much less is the one-way surcharge from Incheon to Narita?",
    "It falls by USD 17 on both Jin Air and Eastar Jet. The final won amount depends on the applicable exchange rate."
  ],
  "ja": [
    "大韓航空・ジンエアー・イースター航空の1月分を確認",
    "3社とも1月分は下がります。待てる場合は基本運賃も比較しましょう。",
    "1月1〜31日発券・韓国発国際線1名片道",
    "12月発券には12月の料金が適用されます。他社の1月分と復路は別途ご確認ください。",
    "ジンエアーの1月分は片道23〜60米ドル",
    "イースター航空の1月分は片道27〜64米ドル",
    "仁川→成田",
    "公式案内",
    "ソウルの日中終値は5.2ウォン下落",
    "航空会社が使う期間平均とは異なります。",
    "ブレント・WTI先物清算値が上昇",
    "1月の算定期間終了後の原油価格です。",
    "ホルムズ海峡の推定通航は12件",
    "入域5件、出域7件。遅れて検出される船もあり、輸送量や安全は判断できません。",
    "仁川から成田までの片道分はいくら下がりますか？",
    "ジンエアーもイースター航空も17米ドル下がります。ウォンの支払額は適用為替によって変わります。"
  ],
  "zh": [
    "已核实大韩航空、真航空和易斯达航空1月公告",
    "三家航空公司1月附加费均下调。若能等到1月，也请比较基础票价。",
    "1月1日至31日出票 · 韩国出发国际航班每人单程",
    "12月出票适用12月费率。其他航空公司1月费率和回程须另行核实。",
    "真航空1月单程23至60美元",
    "易斯达航空1月单程27至64美元",
    "仁川→成田",
    "官方公告",
    "首尔日间收盘汇率下跌5.2韩元",
    "航空公司采用期间平均汇率。",
    "布伦特和WTI期货结算价上涨",
    "这是1月计价期结束后的原油价格。",
    "霍尔木兹海峡估计通行12次",
    "进入5次、驶出7次。部分船舶可能延迟被发现，次数不能说明运输量或航行安全。",
    "仁川至成田的单程附加费降了多少？",
    "真航空和易斯达航空均下调17美元。韩元实付金额取决于适用汇率。"
  ],
  "fr": [
    "Avis de janvier vérifiés pour Korean Air, Jin Air et Eastar Jet",
    "Les trois compagnies baissent la surcharge en janvier. Si vous pouvez attendre, comparez aussi le tarif de base.",
    "Émission du 1 au 31 janvier · aller simple international par personne au départ de Corée",
    "Le barème de décembre vaut pour les billets émis en décembre. Vérifiez séparément le retour et les autres compagnies.",
    "Jin Air en janvier · 23 à 60 USD par trajet",
    "Eastar Jet en janvier · 27 à 64 USD par trajet",
    "Incheon → Narita",
    "Avis officiel",
    "Le dollar perd 5,2 wons à Séoul",
    "La compagnie applique une moyenne sur la période.",
    "Hausse des cours de règlement du Brent et du WTI",
    "Prix du brut après la période de référence de janvier.",
    "12 passages estimés à Ormuz",
    "Cinq entrées et sept sorties. Les détections peuvent être tardives. Le décompte ne mesure ni les volumes ni la sécurité.",
    "Quelle baisse entre Incheon et Narita pour un aller simple ?",
    "La baisse est de 17 USD chez Jin Air comme chez Eastar Jet. Le montant en wons dépend du taux appliqué."
  ],
  "de": [
    "Januar für Korean Air, Jin Air und Eastar Jet bestätigt",
    "Alle drei Zuschläge sinken im Januar. Wenn Sie warten können, vergleichen Sie auch den Grundpreis.",
    "Ausstellung 1.–31. Januar · internationale Flüge ab Korea pro Person und Strecke",
    "Bei Ausstellung im Dezember gelten Dezembertarife. Rückflüge und andere Airlines bitte gesondert prüfen.",
    "Jin Air im Januar · 23–60 USD je Strecke",
    "Eastar Jet im Januar · 27–64 USD je Strecke",
    "Incheon → Narita",
    "Offizielle Mitteilung",
    "Dollarkurs in Seoul fällt um 5,2 Won",
    "Die Airline nutzt einen Zeitraumdurchschnitt.",
    "Höhere Abrechnungspreise für Brent und WTI",
    "Rohölpreise nach dem Bemessungszeitraum für Januar.",
    "Geschätzt 12 Durchfahrten durch Hormus",
    "Fünf einwärts, sieben auswärts. Verzögerte Erfassungen sind möglich. Die Zahl zeigt weder Ölmenge noch Sicherheit an.",
    "Um wie viel sinkt der Zuschlag von Incheon nach Narita?",
    "Bei Jin Air und Eastar Jet sinkt er je Strecke um 17 USD. Der Betrag in Won hängt vom Wechselkurs ab."
  ]
};
var fx='2026-12-17 15:30 KST · 1,344.8 KRW/USD (−5.2)';
var oil='2026-12-17 · Brent Feb27 89.66 (+3.48) / WTI Jan27 81.51 (+3.17) USD/bbl';
var sea='Windward 12 (5 / 7) · 2026-12-16 18Z → 12-17 18Z';
var ranges='KE 34,600–256,900 KRW · LJ 23–60 USD · ZE 27–64 USD';
var defs=[
  ['lj','Jin Air',[n.januaryNotices[1].sourceUrl],'2027-01-01/2027-01-31'],
  ['ze','Eastar Jet',[n.januaryNotices[2].sourceUrl,'https://cdn.topasweb.com/topas-attach/board/editor/202612/202612161601435529926.png'],'2027-01-01/2027-01-31'],
  ['fx','Yonhap',[n.fxReferenceSourceUrl,n.fxDailyChangeSourceUrl],n.usdKrwReferenceAt,n.fxSourcePublishedAt],
  ['oil','PFL / Schneider',[n.crudeSourceUrl,n.crudeCorroboratingSourceUrl],n.crudePriceDate],
  ['marine','Windward',[n.windwardSourceUrl],n.windwardObservationWindowStart+'/'+n.windwardObservationWindowEnd]
];
var cards=defs.map(function(d,i){
  return {id:'market-20261218-'+d[0],category:i<2?'airline':i===4?'institution':'market',priority:i+1,date:'2026-12-18',
    dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,
    reportedDate:i<2?'2026-12-16':'2026-12-17',sourcePublishedAt:d[4]||null,sourcePublicationPrecision:d[4]?'minute':'date_or_unknown',
    sourceUpdatedAt:null,eventDate:d[3],sourceVerifiedAt:n.lastUpdated,sourceUrl:d[2][0],citationUrls:d[2],
    sourceVerificationStatus:i<2?'airline_gds_original_checked':'original_source_checked',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
});
Object.keys(copy).forEach(function(l){
  var a=copy[l],p=r.packs[l],rows=p.rows.map(function(row){return row.slice();});
  var route=a[6]+' · 2026.12 → 2027.01 · ';
  var texts=[[a[4],a[2]+' · USD 23 / 33 / 55 / 60',route+'USD 50 → 33'],[a[5],a[2]+' · USD 27 / 34 / 41 / 49 / 56 / 64',route+'USD 51 → 34'],[a[8],fx,a[9]],[a[10],oil,a[11]],[a[12],sea,a[13]]];
  texts.forEach(function(t,i){
    var d=defs[i];
    cards[i].i18n[l]={title:t[0],aiBrief:t[0],summary:t[1],impact:t[2],sourceName:d[1],
      sourceRefs:d[2].map(function(url){return {name:new URL(url).hostname,url:url};}),tags:[d[1]],links:[],faq:[]};
  });
  rows[0][1]=a[0];rows[0][2]=a[2]+' · '+ranges;
  rows[2][1]=fx;rows[2][2]=a[9];rows[3][1]=oil;rows[3][2]=a[11];
  rows[4][1]=sea+' | IMO 163 / 27 · 2026-12-15';rows[4][2]=a[13];
  p.rows=rows;r.rows[l]=rows;p.rowTones=['down','hold','down','up','hold'];
  p.status=a[0];p.intro=rows[0][2];p.note=p.notice=p.foot=a[3];
  p.verdict1=p.intro;p.verdict2=a[3];p.desc=a[0]+' '+p.intro+' '+a[3];
  p.sub=p.updated=p.newsSub=n.asOf;p.verdictLong=a[1];p.summary=[p.status,p.intro,a[1],p.note];
  p.keyVars=[p.status,rows[1][1],fx,oil,rows[4][1]];
  p.faq=[Object.assign({},p.faq[0],{a:a[1]+' '+a[3]}),{q:a[14],a:a[15]+' '+route+'LJ USD 50 → 33 · ZE USD 51 → 34'}].concat(p.faq.slice(2));
  p.bookingGuide=Object.assign({},p.bookingGuide,{lead:a[1],flexibleBody:a[15]+' '+a[3]});
  p.forecastOverview=Object.assign({},p.forecastOverview,{informationCutoff:n.informationCutoff,rows:rows,expectation:p.status,confidence:'KE · LJ · ZE',basis:p.intro,note:a[3],risk:a[1],modifiedAt:n.lastUpdated,rowTones:p.rowTones});
  p.surface=Object.assign({},p.surface,{'fore.pageSub':n.asOf,'fore.summary.updated':n.asOf,'fore.verdict.long':a[1],
    'news.pageSub':n.asOf,'news.dataRef':n.asOf,'news.summary.updated':n.asOf,'news.decisionLine2':a[1],
    'keJan.title':a[2],'keJan.detail':ranges,'jan.source':a[7],
    'fore.indicator.footnote':a[3],'fore.predict.footnote':a[3],'fore.basis.body':a[3],'fore.aiNotice':a[3],
    'fore.intro':p.intro,'fore.verdict.line1':p.intro,'fore.verdict.line2':a[3],
    'news.forecastCta.desc':p.intro,'news.decisionShort':p.status,'news.decisionLine1':p.intro});
});
cards.forEach(function(c){c.i18n.cn=c.i18n.zh;});
r.newsCards=cards.concat(r.newsCards);
r.sources=defs.map(function(d){return [d[1],d[2][0]];}).concat(r.sources);
})();
