/* Independent airline-authored route table. No distance bands are inferred. */
(function(root){
  'use strict';
  var notice={code:'RS',month:'2026-12',currency:'KRW',direction:'unverified',departureCountry:'KR',url:'https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=90302',imageUrl:'https://www.hanjinsabre.com/dext5editordata/2026/11/20261130_14001746_47468.png',noticeDate:'2026-11-30',publishedAtDisplay:'2026-11-30 오후 2:00:43',updatedAtDisplay:'2026-11-30 오후 2:00:57',publicationTimezoneExplicit:false,verifiedAt:'2026-12-01T00:10:57.414Z',ticketingStart:'2026-12-01',ticketingEnd:'2026-12-31',applicationBasis:'ticketing_date',bands:['TAK/YGJ/FUK/KIX','NRT','DYG','DAD','CXR/GUM'],november:[69100,80000,100300,115200,122000],amounts:[64200,73600,91000,104400,112400],status:'airline_gds_original_image_reviewed',scope:'Published destination groups; no new flight schedules or distance bounds asserted'};
  function freeze(v){if(v&&typeof v==='object'){Object.values(v).forEach(freeze);Object.freeze(v);}return v;}
  var copy={
    ko:{title:'에어서울(RS): 12월 1~31일 발권',summary:'에어서울 12월 공시 추가 확인',note:'에어서울 원문은 목적지별 요율표입니다. 거리 구간을 추정하지 않으며, 노선 조회 계산에는 별도 연결되지 않았습니다.',all:'12월 공시 9개사 확인. 아시아나는 1~16일 발권분, 에어프레미아는 결제일 기준입니다.'},
    en:{title:'Air Seoul (RS): tickets issued December 1–31',summary:'Air Seoul December notice additionally verified',note:'The Air Seoul original lists destination groups. No distance bands are inferred; these amounts are not yet connected to route calculations.',all:'December notices verified for nine airlines. Asiana covers issuance December 1–16; Air Premia uses payment date.'},
    ja:{title:'エアソウル（RS）：12月1～31日発券',summary:'エアソウルの12月公示を追加確認',note:'原文は目的地別料金表です。距離区間は推定せず、路線計算には未接続です。',all:'9社の12月公示を確認。アシアナは1～16日発券、エアプレミアは決済日基準です。'},
    zh:{title:'首尔航空（RS）：12月1日至31日出票',summary:'补充核实首尔航空12月公告',note:'首尔航空原文按目的地分组，未推断距离档位；这些金额尚未接入航线计算。',all:'已核实9家航司12月公告。韩亚适用于1日至16日出票；Air Premia按付款日计算。'},
    fr:{title:'Air Seoul (RS) : émission du 1er au 31 décembre',summary:'Avis Air Seoul de décembre vérifié',note:'L’original classe les destinations. Aucune tranche de distance déduite ; montants non encore intégrés au calcul par trajet.',all:'Avis de décembre vérifiés pour neuf compagnies. Asiana : émission du 1er au 16 ; Air Premia : date de paiement.'},
    de:{title:'Air Seoul (RS): Ausstellung 1.–31. Dezember',summary:'Dezember-Mitteilung von Air Seoul zusätzlich geprüft',note:'Das Original nennt Zielgruppen. Keine Distanzbänder abgeleitet; Beträge noch nicht mit der Streckenberechnung verbunden.',all:'Dezember-Mitteilungen für neun Airlines geprüft. Asiana: Ausstellung 1.–16.; Air Premia: Zahlungsdatum.'}
  };
  var scopes={"ko":"한국 출발 · KRW · 원문에 편도/왕복 조건 미명시","en":"Korea origin · KRW · one-way/return basis not explicit in this notice","ja":"韓国発 · KRW · 原文に片道・往復条件の明記なし","zh":"韩国出发 · KRW · 原文未明确单程或往返","fr":"Départ de Corée · KRW · aller simple/retour non précisé dans cet avis","de":"Ab Korea · KRW · Einfach-/Rückflugbezug in dieser Mitteilung nicht ausdrücklich genannt"};Object.keys(copy).forEach(function(l){copy[l].scope=scopes[l];});
  function renderGraph(){
    if(typeof document==='undefined')return;
    var anchor=document.getElementById('officialLinks');if(!anchor)return;
    var l=root.SHARED_STATE&&root.SHARED_STATE.lang||'ko';if(l==='cn')l='zh';var c=copy[l]||copy.en;
    var box=document.getElementById('airSeoulDecemberSource');if(!box){box=document.createElement('section');box.id='airSeoulDecemberSource';anchor.after(box);}
    var labels={ko:['목적지 그룹','11월 KRW','12월 KRW','항공사 원문'],en:['Destination group','November KRW','December KRW','Airline source'],ja:['目的地群','11月 KRW','12月 KRW','航空会社原文'],zh:['目的地组','11月 KRW','12月 KRW','航司原文'],fr:['Destinations','Novembre KRW','Décembre KRW','Source compagnie'],de:['Zielgruppe','November KRW','Dezember KRW','Airline-Quelle']}[l]||['Destination','November KRW','December KRW','Source'];
    box.innerHTML='<h3>'+c.title+'</h3><p>'+c.note+'</p><div class="rs-source-table"><table><thead><tr>'+labels.slice(0,3).map(function(s){return '<th>'+s+'</th>';}).join('')+'</tr></thead><tbody>'+notice.bands.map(function(b,i){return '<tr><th scope="row">'+b+'</th><td>'+notice.november[i].toLocaleString('en-US')+'</td><td>'+notice.amounts[i].toLocaleString('en-US')+'</td></tr>';}).join('')+'</tbody></table></div><a href="'+notice.url+'" target="_blank" rel="noopener noreferrer">'+labels[3]+' ↗</a><p>'+c.scope+' · 2026-12-01 / 2026-12-31</p>';
  }
  var api=freeze({notice:notice,copy:copy,renderGraph:renderGraph});if(typeof module==='object'&&module.exports)module.exports=api;if(root)root.AeroAirSeoulDecember=api;
})(typeof window==='undefined'?null:window);
