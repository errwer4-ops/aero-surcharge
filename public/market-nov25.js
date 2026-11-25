/* November 25, 09:00 KST cutoff. Source publication, observation and retrieval remain separate. */
(function(){
'use strict';
var r=window.AERO_MARKET_RELEASE,n=window.AERO_MARKET_NUMBERS_20261125,v=window.AeroDecemberView,api=window.AeroDecemberNotices;
if(!r||!n||!v||!api||!v.isVerified())return;
var copy={
ko:{edited:'최종 편집',cutoff:'자료 기준',source:'자료 발표',observed:'사건·관측',unknown:'최초 발표시각 미제공',world:'세계',asia:'아시아·오세아니아',week:'주간 종료',
fx:['원·달러, 11월 24일 서울 종가 1,342.4원','15:30 주간 종가는 전일보다 3.5원 하락했습니다.','시장 종가이며 항공사 산정기간 평균환율·사이트 환산율이 아닙니다.'],
oil:['11월 24일 원유 선물 상승 마감','Brent 91.40(+2.03·2.27%), WTI 82.05(+1.88·2.35%) USD/bbl. 모두 2027년 1월물 정산가입니다.','하루 정산가 상승을 항공유 산정평균이나 다음 달 할증료 인상으로 단정하지 않습니다.'],
jet:['Singapore Jet 참고평가 139.99달러','CommodityScope의 11월 23일 평가는 전 관측일보다 1.66달러 낮습니다.','낮은 신뢰도의 민간 참고평가입니다. 공식 MOPS 산정평균·체결가가 아닙니다.'],
iata:['IATA 항공유 주간 평균 하락','11월 20일 종료 주간: 세계 154.76(-8.9%), 아시아·오세아니아 145.10(-5.0%) USD/bbl.','Platts 주간 평균을 IATA가 제공하며, Singapore 일별 평가·항공사 산정평균과 구분합니다.'],
marine:['통항 관측과 선박 안전은 별개','IMO는 11월 23일 기준 누계 141건·사망 25명을 제시합니다. Windward는 11월 23일 통항 5척(입항 4·출항 1)을 관측했습니다.','통항은 공급량이나 안전 보장이 아닙니다. IMO 누계에 다른 기관 보고를 더하지 않습니다.'],
jeju:['제주항공 12월 유류할증료 인하 공시 확인','한국 출발 1인 편도 USD 40·51·61·73·82·95. 12월 1~31일 발권분에 적용됩니다.','탑승일이 아닌 발권일 기준입니다. 해외 출발 조건은 다르며 왕복을 두 배로 확정하지 않습니다.'],
dates:'환율·원유는 11월 24일, Singapore Jet는 23일, IATA는 20일 종료 주간, IMO·Windward 관측은 23일입니다.',
questions:['시장 자료는 언제 기준인가요?','Singapore Jet와 공식 MOPS 평균은 같은가요?','통항이 보이면 안전해졌다는 뜻인가요?']},
en:{edited:'Last edited',cutoff:'Information cutoff',source:'Source publication',observed:'Event / observation',unknown:'First publication time unavailable',world:'Global',asia:'Asia & Oceania',week:'Week ending',
fx:['USD/KRW closes at 1,342.4 on November 24','The Seoul 15:30 daytime close fell KRW 3.5 from the previous session.','A market close, not an airline calculation-period average or the site conversion rate.'],
oil:['Oil futures settle higher on November 24','Brent 91.40 (+2.03; 2.27%), WTI 82.05 (+1.88; 2.35%) USD/bbl; both January 2027 contracts.','One settlement increase does not establish an aviation-fuel average or a future surcharge increase.'],
jet:['Singapore Jet indicative assessment: USD 139.99','CommodityScope’s November 23 assessment was USD 1.66 below the preceding observation.','A low-confidence private assessment, not official MOPS calculation averages or a traded close.'],
iata:['IATA weekly jet-fuel averages decline','Week ending November 20: global 154.76 (-8.9%), Asia & Oceania 145.10 (-5.0%) USD/bbl.','IATA publishes Platts weekly averages; these differ from daily Singapore assessments and airline calculation averages.'],
marine:['Observed transits do not establish safe passage','IMO lists 141 cumulative incidents and 25 fatalities as of November 23. Windward observed five November 23 crossings: four inbound, one outbound.','Crossings do not measure oil supply or guarantee safety. Do not add other reports to IMO totals.'],
jeju:['Jeju Air’s lower December surcharges verified','Korea-origin, per person one way: USD 40, 51, 61, 73, 82, 95; tickets issued December 1–31.','Ticketing date applies, not travel date. Overseas-origin rules differ; do not assume a doubled round-trip total.'],
dates:'FX and oil: November 24; Singapore Jet: November 23; IATA: week ending November 20; IMO and Windward observations: November 23.',questions:['Which dates do market inputs refer to?','Is Singapore Jet the official MOPS average?','Do observed crossings mean safe passage?']},
ja:{edited:'最終編集',cutoff:'情報基準',source:'資料発表',observed:'事件・観測',unknown:'初回公表時刻不明',world:'世界',asia:'アジア・オセアニア',week:'週終了',
fx:['11月24日、ウォン終値は1ドル1,342.4ウォン','ソウル15時30分の日中終値は前日比3.5ウォン下落。','市場終値であり、航空会社の算定期間平均やサイト換算レートではありません。'],
oil:['11月24日の原油先物は上昇','Brent 91.40（+2.03・2.27%）、WTI 82.05（+1.88・2.35%）USD/bbl。ともに2027年1月限の清算値です。','1日の上昇から航空燃料平均や翌月のサーチャージ上昇を断定できません。'],
jet:['Singapore Jet参考評価139.99ドル','CommodityScopeの11月23日評価は前回観測比1.66ドル低下。','信頼度の低い民間参考評価で、公式MOPS算定平均や取引終値ではありません。'],
iata:['IATAの週間航空燃料平均が低下','11月20日終了週：世界154.76（-8.9%）、アジア・オセアニア145.10（-5.0%）USD/bbl。','IATAが提供するPlatts週間平均。Singapore日次評価や航空会社の算定平均とは別です。'],
marine:['通航観測と安全性は別の情報','IMOは11月23日時点で累計141件・死者25人。Windwardの11月23日観測は5隻（入域4・出域1）。','通航数は原油供給量や安全を保証しません。IMO累計に他機関の報告を加算しません。'],
jeju:['チェジュ航空の12月引き下げ公示を確認','韓国発1人片道USD 40・51・61・73・82・95。12月1～31日の発券に適用。','搭乗日ではなく発券日基準。海外発は条件が異なり、往復を単純に2倍にはできません。'],
dates:'為替・原油は11月24日、Singapore Jetは23日、IATAは20日終了週、IMO・Windward観測は23日です。',questions:['市場データの基準日は？','Singapore Jetと公式MOPS平均は同じ？','通航があれば安全ですか？']},
zh:{edited:'最后编辑',cutoff:'资料截止',source:'来源发布',observed:'事件／观测',unknown:'首次发布时间未知',world:'全球',asia:'亚洲及大洋洲',week:'周结束',
fx:['11月24日美元兑韩元收于1,342.4','首尔15:30日间收盘较前一交易日下降3.5韩元。','这是市场收盘价，并非航司计算期平均汇率或网站换算汇率。'],
oil:['11月24日原油期货结算上涨','Brent 91.40（+2.03、2.27%），WTI 82.05（+1.88、2.35%）USD/bbl，均为2027年1月合约。','单日结算价上涨不能确定航空燃油平均价或下月附加费会增加。'],
jet:['Singapore Jet参考评估139.99美元','CommodityScope的11月23日评估较前次观测下降1.66美元。','低置信度的民间参考评估，并非官方MOPS计算平均值或成交收盘价。'],
iata:['IATA航空燃油周均价下降','截至11月20日的一周：全球154.76（-8.9%），亚洲及大洋洲145.10（-5.0%）USD/bbl。','IATA提供Platts周均值，须与新加坡日评估和航司计算平均值区分。'],
marine:['观测到通航不等于安全恢复','IMO截至11月23日累计141起事件、25人死亡。Windward观测11月23日通航5艘：驶入4、驶出1。','通航量不是原油供应量或安全保证；不能将其他机构报告加到IMO累计数据中。'],
jeju:['已核实济州航空12月附加费下调公告','韩国出发每人单程USD 40、51、61、73、82、95，适用12月1日至31日出票。','以出票日而非乘机日为准；海外出发条件不同，往返不能直接按两倍确定。'],
dates:'汇率与原油为11月24日，Singapore Jet为23日，IATA为20日结束周，IMO及Windward观测为23日。',questions:['市场资料对应哪些日期？','Singapore Jet就是官方MOPS均值吗？','观测到通航就代表安全吗？']},
fr:{edited:'Dernière modification',cutoff:'Date limite des informations',source:'Publication',observed:'Événement / observation',unknown:'Heure initiale inconnue',world:'Monde',asia:'Asie et Océanie',week:'Semaine terminée',
fx:['USD/KRW : clôture à 1 342,4 le 24 novembre','La clôture de Séoul à 15 h 30 baisse de 3,5 KRW sur la séance.','Clôture de marché, pas moyenne de calcul des compagnies ni taux de conversion du site.'],
oil:['Les futures pétroliers remontent le 24 novembre','Brent 91,40 (+2,03 ; 2,27 %), WTI 82,05 (+1,88 ; 2,35 %) USD/bbl ; contrats janvier 2027.','Une hausse quotidienne ne détermine ni la moyenne du kérosène ni une future hausse des surcharges.'],
jet:['Évaluation indicative Singapore Jet : 139,99 USD','L’évaluation CommodityScope du 23 novembre baisse de 1,66 USD depuis l’observation précédente.','Évaluation privée de faible confiance, pas moyenne officielle MOPS ni clôture négociée.'],
iata:['Les moyennes hebdomadaires IATA reculent','Semaine terminée le 20 novembre : monde 154,76 (-8,9 %), Asie-Océanie 145,10 (-5,0 %) USD/bbl.','Moyennes hebdomadaires Platts publiées par IATA, distinctes des évaluations quotidiennes et des moyennes des compagnies.'],
marine:['Les passages observés ne garantissent pas la sécurité','IMO : cumul de 141 incidents et 25 décès au 23 novembre. Windward : cinq passages le 23, quatre entrants et un sortant.','Ces passages ne mesurent pas les flux pétroliers. Ne pas additionner d’autres signalements au cumul IMO.'],
jeju:['Baisse de décembre de Jeju Air vérifiée','Départ de Corée, par personne et aller simple : USD 40, 51, 61, 73, 82, 95 ; émission du 1er au 31 décembre.','La date d’émission compte. Les règles au départ de l’étranger diffèrent ; ne pas doubler automatiquement pour l’aller-retour.'],
dates:'Change et pétrole : 24 novembre ; Singapore Jet : 23 ; IATA : semaine terminée le 20 ; observations IMO et Windward : 23.',questions:['Quelles dates couvrent les données ?','Singapore Jet est-il la moyenne officielle MOPS ?','Les passages observés prouvent-ils la sécurité ?']},
de:{edited:'Zuletzt bearbeitet',cutoff:'Informationsstand',source:'Veröffentlichung',observed:'Ereignis / Beobachtung',unknown:'Erste Veröffentlichungszeit unbekannt',world:'Welt',asia:'Asien und Ozeanien',week:'Woche bis',
fx:['USD/KRW schließt am 24. November bei 1.342,4','Der Seouler Tagesschluss um 15:30 Uhr fällt um 3,5 KRW gegenüber der vorherigen Sitzung.','Marktschluss, kein Airline-Berechnungsdurchschnitt und kein Umrechnungskurs der Website.'],
oil:['Ölfutures steigen am 24. November','Brent 91,40 (+2,03; 2,27 %), WTI 82,05 (+1,88; 2,35 %) USD/bbl; jeweils Januar-2027-Kontrakte.','Ein Tagesanstieg bestimmt weder den Kerosindurchschnitt noch eine künftige Zuschlagserhöhung.'],
jet:['Singapore Jet: indikative Bewertung 139,99 USD','Die CommodityScope-Bewertung vom 23. November liegt 1,66 USD unter der vorherigen Beobachtung.','Private Bewertung mit geringer Konfidenz, kein offizieller MOPS-Durchschnitt oder gehandelter Schlusskurs.'],
iata:['Wöchentliche IATA-Kerosinmittel sinken','Woche bis 20. November: weltweit 154,76 (-8,9 %), Asien/Ozeanien 145,10 (-5,0 %) USD/bbl.','Platts-Wochenmittel von IATA, getrennt von täglichen Singapore-Bewertungen und Airline-Berechnungsdurchschnitten.'],
marine:['Beobachtete Durchfahrten garantieren keine Sicherheit','IMO: kumuliert 141 Vorfälle und 25 Tote zum 23. November. Windward: fünf Durchfahrten am 23., vier einwärts und eine auswärts.','Durchfahrten sind kein Maß für Ölversorgung oder Sicherheit. Andere Meldungen nicht zum IMO-Gesamtstand addieren.'],
jeju:['Jeju Air: niedrigere Dezember-Zuschläge bestätigt','Ab Korea pro Person und einfachem Flug: USD 40, 51, 61, 73, 82, 95; Ausstellung 1.–31. Dezember.','Es gilt das Ausstellungsdatum. Auslandsabflüge können abweichen; Hin- und Rückflug nicht automatisch verdoppeln.'],
dates:'Devisen und Öl: 24. November; Singapore Jet: 23.; IATA: Woche bis 20.; IMO/Windward-Beobachtungen: 23.',questions:['Welche Daten gelten für die Marktwerte?','Ist Singapore Jet der offizielle MOPS-Durchschnitt?','Bedeuten beobachtete Durchfahrten sichere Passage?']}
};
var definitions=[
{key:'fx',name:'NEWSIS',url:n.fxReferenceSourceUrl,published:n.fxSourcePublishedAt,event:'2026-11-24T15:30:00+09:00',checked:n.fxSourceCheckedAt},
{key:'oil',name:'Reuters / The Business Times · Xinhua',url:n.crudeSourceUrl,published:n.crudeSourcePublishedAt,event:'2026-11-24',checked:n.crudeSourceCheckedAt,extra:[n.brentContractSourceUrl]},
{key:'jet',name:'CommodityScope',url:n.singaporeJetFobReferenceSourceUrl,published:null,event:'2026-11-23',checked:null},
{key:'iata',name:'IATA / Platts',url:n.iataJetFuelSourceUrl,published:null,event:'2026-11-20',checked:n.iataJetFuelSourceCheckedAt,extra:[n.iataJetFuelTableSourceUrl]},
{key:'marine',name:'IMO · Windward',url:n.imoSourceUrl,published:null,event:'2026-11-23',checked:n.imoSourceCheckedAt,extra:[n.windwardSourceUrl]},
{key:'jeju',name:'Jeju Air',url:api.getNotice('7C').url,published:'2026-11-19',event:'2026-12-01/2026-12-31',checked:api.getNotice('7C').verifiedAt}
];
r.modified=n.lastUpdated;r.asOf=n.asOf;r.numbers=n;r.noticeCheckedAt=api.checkedAt;
r.sources=definitions.map(function(d){return[d.name,d.url];}).concat([
['IATA / Platts · week ending November20',n.iataJetFuelTableSourceUrl],['Windward · November23 observation',n.windwardSourceUrl],
['OPEC · November1 decision; December targets',n.opecSourceUrl],['EIA · week ending November13; released November18',n.eiaJetInventorySourceUrl],
['IEA · November13 report, October observations','https://www.iea.org/reports/oil-market-report-november-2026']
]).concat(api.notices.map(function(a){return[a.code+' · December airline notice',a.url];}));
Object.keys(copy).forEach(function(lang){
 var b=copy[lang],p=r.packs[lang],c=v.copy[lang];if(!p||!c)return;
 var names=p.rows.map(function(row){return row[0];}),periods=api.notices.map(function(a){return c[a.code.toLowerCase()];}).join(' · ');
 var notice=c.summary+' '+periods+'. '+c.later+' '+c.pending,update=c.checked+': '+v.stamp()+' · '+c.market+': '+n.asOf;
 var jet='Singapore Jet 139.99 (2026-11-23) | IATA '+b.world+' 154.76 / '+b.asia+' 145.10 ('+b.week+' 2026-11-20) USD/bbl';
 var rows=[[c.title,c.summary,periods+'. '+c.later],[names[1],jet,b.jet[2]+' '+b.iata[2]],
 [names[2],'1,342.4 KRW/USD (2026-11-24 15:30 KST; −3.5)',b.fx[1]+' '+b.fx[2]],
 [names[3],'Brent 91.40 (+2.27%) / WTI 82.05 (+2.35%) USD/bbl · 2027-01 · 2026-11-24',b.oil[2]],
 [names[4],'IMO 141 / 25 · 2026-11-23 | Windward 5 (4 / 1) · 2026-11-23',b.marine[1]+' '+b.marine[2]]];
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
 var urls=[d.url].concat(d.extra||[]),card={id:'market-20261125-'+d.key,category:d.key==='jeju'?'airline':d.key==='marine'?'institution':'market',priority:i+1,date:'2026-11-25',dateKind:'site_update',publishedAt:n.lastUpdated,updatedAt:n.lastUpdated,informationCutoff:n.informationCutoff,reportedDate:d.published,sourcePublishedAt:d.published,sourcePublicationPrecision:d.published?(d.key==='jeju'?'date':'second'):'unknown',eventDate:d.event,sourceVerifiedAt:d.checked,sourceUrl:d.url,citationUrls:urls,sourceVerificationStatus:d.key==='jeju'?'official_JSON_table_and_conditions_verified_after_cutoff_prior_dated_publication':d.key==='jet'?'original_web_reader_pre_cutoff_success_direct_HTTP403_separate':'dated_original_observed_before_cutoff',badge:'NEW',aiSummary:true,relevanceScore:1-i/100,i18n:{}};
 if(!d.published)card.sourcePublicationNote='Exact first publication clock unavailable; source was observed in research before the cutoff. Source observation date is not its publication time.';
 if(d.key==='marine')card.sourceObservationDetails={imoAsAt:'2026-11-23',windwardObservationDate:'2026-11-23',windwardReportDate:'2026-11-24',windwardCheckedAt:n.windwardSourceCheckedAt};
 Object.keys(copy).forEach(function(l){var b=copy[l],a=b[d.key];card.i18n[l]={title:a[0],aiBrief:a[0],summary:b.source+': '+(d.published||b.unknown)+'. '+b.observed+': '+d.event+'. '+a[1],impact:a[2],sourceName:d.name,sourceRefs:urls.map(function(url){return{name:new URL(url).hostname,url:url};}),tags:[d.name],links:[],faq:[]};});card.i18n.cn=card.i18n.zh;return card;
});
r.newsCards=cards.concat(r.newsCards.filter(function(card){return !/^market-20261125-/.test(card.id);}));
window.AERO_MARKET_RELEASE=r;window.AERO_MARKET_NUMBERS_LATEST=n;
if(typeof window.AeroApplyNovemberNoticePeriod20261110==='function')window.AeroApplyNovemberNoticePeriod20261110();
})();
