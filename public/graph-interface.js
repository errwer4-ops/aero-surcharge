(function(){
  'use strict';
  var keys=['graph.interface.nav','graph.interface.title','graph.interface.intro','graph.interface.guide'];
  var copy={
    ko:['월별 추이','월별 유류할증료 추이','2026년 12월과 2027년 1월 발권분을 비교하세요.','표시 기준과 데이터 안내'],
    en:['Monthly trends','Monthly fuel surcharges','Compare tickets issued in December 2026 and January 2027.','Display basis and data notes'],
    ja:['月別推移','燃油サーチャージの月別推移','2026年12月と2027年1月の発券分を比較します。','表示基準とデータの説明'],
    zh:['月度趋势','燃油附加费月度趋势','比较2026年12月与2027年1月出票的燃油附加费。','显示依据与数据说明'],
    fr:['Évolution mensuelle','Évolution des surtaxes carburant','Comparez les billets émis en décembre 2026 et en janvier 2027.','Base d’affichage et informations sur les données'],
    de:['Monatsverlauf','Monatliche Kerosinzuschläge','Vergleichen Sie die Ausstellung im Dezember 2026 und Januar 2027.','Darstellungsgrundlage und Datenhinweise']
  };
  Object.keys(copy).forEach(function(lang){
    window.I18N[lang]=window.I18N[lang]||{};
    keys.forEach(function(key,index){window.I18N[lang][key]=copy[lang][index];});
  });
})();
