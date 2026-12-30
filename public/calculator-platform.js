(function () {
  'use strict';
  var core=window.AeroCalculatorCore, bridge=window.AeroCalculatorBridge;
  if (!core || !bridge) return;
  var storage=null; try { storage=window.localStorage; } catch (_) {}
  var store=core.createStore(storage), lastContext=null, searchSequence=0, restored=false, feedRecords=[], feedLoaded=false, renderedMonths=null;
  var el=function(id){return document.getElementById(id);};
  // The operational controls have their own copy, separate from the page intro.
  var localizedCopy = [
    ['Checking','確認中','核实中','Vérification en cours','Prüfung läuft'],
    ['Asiana: tickets issued December 1–16 only. The integrated airline’s rates from December 17 require separate confirmation. This amount does not cover the whole of December.','アシアナは12月1～16日発券分のみです。12月17日以降の統合航空会社の料金は別途確認が必要です。この金額は12月全期間には適用されません。','韩亚仅适用于12月1日至16日出票。12月17日起合并航司的费率须另行确认，此金额不适用于整个12月。','Asiana : billets émis du 1er au 16 décembre uniquement. Les tarifs de la compagnie intégrée à partir du 17 décembre restent à confirmer séparément. Ce montant ne couvre pas tout décembre.','Asiana: nur für Ticketausstellungen vom 1.–16. Dezember. Die Tarife der integrierten Airline ab 17. Dezember müssen separat bestätigt werden. Dieser Betrag gilt nicht für den gesamten Dezember.'],
    ['Notice confirmed','公示確認済み','公告已核实','Avis confirmé','Mitteilung bestätigt'],
    ['Original notice','公示原文','公告原文','Avis original','Originalmitteilung'],
    ['Checking source','出典確認中','来源核实中','Source en vérification','Quelle wird geprüft'],
    ['Published: ','発表日：','发布日期：','Publication : ','Veröffentlicht: '],
    ['not recorded','記録なし','未记录','non consigné','nicht erfasst'],
    ['Checked: ','確認日：','核实日期：','Vérifié : ','Geprüft: '],
    ['Collected: ','取得日：','采集日期：','Collecté : ','Erfasst: '],
    ['Ticketing: ','発券適用：','出票适用：','Émission : ','Ausstellung: '],
    ['Per person, one way ','1人片道 ','每人单程 ','Par personne, aller simple ','Pro Person, einfacher Flug '],
    ['Cannot compare · different conditions','比較不可・条件が異なります','无法比较·条件不同','Comparaison impossible · conditions différentes','Nicht vergleichbar · andere Bedingungen'],
    ['Choose different months','異なる発券月を選択してください','请选择不同出票月份','Choisissez des mois différents','Verschiedene Monate wählen'],
    ['Cannot compare · checking','比較不可・確認中','无法比较·核实中','Comparaison impossible · vérification en cours','Nicht vergleichbar · Prüfung läuft'],
    ['Zero baseline: percentage unavailable','基準額0：変化率は計算できません','基准金额为0：无法计算变化率','Base nulle : pourcentage indisponible','Basisbetrag null: Prozentsatz nicht verfügbar'],
    ['Simple round-trip estimate','単純往復試算','简单往返估算','Estimation simple aller-retour','Einfache Hin-und-Rückflug-Schätzung'],
    ['Simple round-trip estimate = Korea-origin one-way amount × 2 × passengers. Return country, airline, currency and ticket conditions may change the charge. This is not the ticket price or final payment.','単純往復試算＝韓国発片道金額×2×人数。復路出発国・航空会社・通貨・発券条件で実際の料金は異なります。航空券価格や最終決済額ではありません。','简单往返估算＝韩国出发单程金额×2×人数。返程出发国、航司、币种及出票条件可能影响实际收费。此金额不是机票价格或最终付款金额。','Estimation aller-retour = montant aller simple au départ de Corée × 2 × voyageurs. Le pays de retour, la compagnie, la devise et les conditions peuvent modifier la surtaxe. Ce n’est ni le prix du billet ni le paiement final.','Hin-und-Rückflug-Schätzung = einfacher Flug ab Korea × 2 × Personen. Rückflugland, Airline, Währung und Ticketbedingungen können den Zuschlag ändern. Kein Ticketpreis oder endgültiger Zahlbetrag.'],
    ['Korea-origin one-way amount × passengers. Amounts still being checked are excluded from comparisons and minimums. Currencies are shown separately.','韓国発片道金額×人数です。確認中の金額は比較・最安値から除外し、通貨別に表示します。','韩国出发单程金额×人数。核实中的金额不计入比较及最低金额，各币种分别显示。','Montant aller simple au départ de Corée × voyageurs. Les montants en vérification sont exclus des comparaisons et minima. Les devises sont séparées.','Einfacher Flug ab Korea × Personen. Noch ungeprüfte Beträge sind von Vergleichen und Mindestwerten ausgeschlossen. Währungen werden getrennt angezeigt.'],
    [' This is a PUS–UBN surcharge lookup, not confirmation of operating dates or seat availability. ',' 釜山発UBNの公示料金検索であり、現在の運航日や空席を確認するものではありません。 ',' 这是釜山至UBN附加费查询，不代表已确认当前航班日期或余位。 ',' Recherche de surtaxe PUS–UBN, sans confirmation des dates de vol ni des places disponibles. ',' Zuschlagsabfrage PUS–UBN; keine Bestätigung aktueller Flugtage oder freier Plätze. '],
    ['Airline route source','航空会社の路線資料','航司航线来源','Source de la ligne aérienne','Streckenquelle der Airline'],
    [' This route is listed in the December TW surcharge notice; this does not confirm flight schedules or seat availability. ',' この路線はTWの12月燃油サーチャージ公示の対象です。運航日や空席の確認を意味しません。 ',' 此航线列于TW十二月燃油附加费公告，不代表已确认航班日期或余位。 ',' Cette ligne figure dans l’avis TW de décembre ; cela ne confirme ni les horaires ni les places disponibles. ',' Diese Strecke steht in der TW-Zuschlagsmitteilung für Dezember; Flugzeiten und freie Plätze sind damit nicht bestätigt. '],
    ['Compare fuel surcharges by route, airline and ticketing month','路線・航空会社・発券月別の燃油サーチャージ比較','按航线、航司及出票月份比较燃油附加费','Comparer les surtaxes par ligne, compagnie et mois d’émission','Zuschläge nach Strecke, Airline und Ausstellungsmonat vergleichen'],
    ['Compare monthly notices for the same airline, band and currency.','同じ航空会社・区分・通貨の公示を月別に比較します。','按月比较同一航司、区间及币种的公告。','Comparez les avis mensuels d’une même compagnie, tranche et devise.','Monatliche Mitteilungen derselben Airline, Tarifgruppe und Währung vergleichen.'],
    ['“Checking” refers to this site’s review, not whether the airline has published a notice. Confirm the final amount when booking.','「確認中」は当サイトの確認状況であり、航空会社が未発表という意味ではありません。最終金額は予約時に確認してください。','“核实中”指本站核实状态，不代表航司尚未发布公告。最终金额请在预订时确认。','« Vérification en cours » décrit notre examen, pas l’absence d’un avis de la compagnie. Confirmez le montant final à la réservation.','„Prüfung läuft“ beschreibt unsere Prüfung, nicht eine fehlende Airline-Mitteilung. Endbetrag bei der Buchung bestätigen.'],
    ['Lowest by currency','通貨別最安額','各币种最低金额','Minimum par devise','Niedrigster Betrag je Währung'],
    ['Airline · route · charging basis','航空会社・路線・課金基準','航司·航线·收费依据','Compagnie · ligne · base tarifaire','Airline · Strecke · Berechnungsbasis'],
    ['Monthly difference · change','月別差額・変化率','月度差额·变化率','Écart mensuel · variation','Monatsdifferenz · Veränderung'],
    ['Baseline ticketing month','基準発券月','基准出票月份','Mois d’émission de référence','Basis-Ausstellungsmonat'],
    ['Comparison ticketing month','比較発券月','比较出票月份','Mois d’émission comparé','Vergleichs-Ausstellungsmonat'],
    ['Airline','航空会社','航空公司','Compagnie','Airline'],
    ['Save route','路線を保存','保存航线','Enregistrer la ligne','Strecke speichern'],
    ['Restore recent search','最近の検索を復元','恢复最近搜索','Restaurer la recherche récente','Letzte Suche wiederherstellen'],
    ['Saved routes','保存した路線','已保存航线','Lignes enregistrées','Gespeicherte Strecken'],
    ['Up to 20 routes are stored in this browser, without email or server submission.','このブラウザに最大20路線を保存します。メールやサーバーには送信しません。','最多在此浏览器保存20条航线，不通过邮件或服务器发送。','Jusqu’à 20 lignes sont conservées dans ce navigateur, sans envoi par e-mail ni au serveur.','Bis zu 20 Strecken werden in diesem Browser gespeichert, ohne E-Mail- oder Serverübertragung.'],
    ['Browser storage is unavailable; saved routes last only for this page. The calculator still works.','ブラウザ保存を利用できないため、この画面内だけで保持します。計算機は利用できます。','浏览器存储不可用，航线仅在当前页面保留。计算器仍可使用。','Stockage du navigateur indisponible : les lignes restent sur cette page uniquement. Le calculateur fonctionne.','Browserspeicher nicht verfügbar: Strecken bleiben nur auf dieser Seite erhalten. Der Rechner funktioniert weiterhin.'],
    ['A simple round-trip estimate is the Korea-origin one-way notice × 2 × passengers. The return-origin country, airline, currency and ticket conditions can change the actual surcharge. This is not the ticket price or final payment.','単純往復試算は韓国発片道公示額×2×人数です。復路出発国・航空会社・通貨・発券条件により実際の料金は異なります。航空券価格や最終決済額ではありません。','简单往返估算为韩国出发单程公告金额×2×人数。返程出发国、航司、币种及出票条件可能影响实际收费。此金额不是机票价格或最终付款金额。','L’estimation aller-retour est le montant publié pour un aller simple de Corée × 2 × voyageurs. Le pays de retour, la compagnie, la devise et les conditions peuvent modifier la surtaxe. Ce n’est ni le prix du billet ni le paiement final.','Die Hin-und-Rückflug-Schätzung beträgt den veröffentlichten einfachen Flug ab Korea × 2 × Personen. Rückflugland, Airline, Währung und Ticketbedingungen können den Zuschlag ändern. Kein Ticketpreis oder endgültiger Zahlbetrag.'],
    ['Choose a route','路線を選択してください','请选择航线','Choisissez une ligne','Strecke wählen'],
    ['Compare airlines within each currency. Monthly difference = comparison month − baseline month.','航空会社間の比較は同じ通貨内で行ってください。月別差額＝比較月−基準月。','请在同一币种内比较航司。月度差额＝比较月份−基准月份。','Comparez les compagnies dans chaque devise. Écart mensuel = mois comparé − mois de référence.','Airlines innerhalb derselben Währung vergleichen. Monatsdifferenz = Vergleichsmonat − Basismonat.'],
    ['No official data for this route. Please select an origin and destination.','この路線の公式資料が見つかりません。出発地と目的地を選び直してください。','未找到此航线的官方资料，请重新选择出发地和目的地。','Aucune donnée officielle pour cette ligne. Sélectionnez un départ et une destination.','Keine offiziellen Daten für diese Strecke. Abflug und Ziel auswählen.'],
    ['Fuel surcharges and ticket sale prices differ. Check the total fare, taxes and seat conditions with the affiliate.','燃油サーチャージと航空券販売価格は異なります。運賃・税金・座席条件を含む総額を提携先で確認してください。','燃油附加费与机票售价不同。请在合作方查看包含票价、税费和座位条件的总额。','La surtaxe diffère du prix de vente du billet. Vérifiez le total, les taxes et les conditions de place chez le partenaire.','Zuschlag und Ticketverkaufspreis unterscheiden sich. Gesamtpreis, Steuern und Sitzbedingungen beim Partner prüfen.'],
    ['New official notice','新しい公式公示','新增官方公告','Nouvel avis officiel','Neue offizielle Mitteilung'],
    ['Official revision','公式公示の修正','官方公告修订','Avis officiel révisé','Offizielle Mitteilung geändert'],
    ['Historical notice added','過去公示の追加','新增历史公告','Avis historique ajouté','Historische Mitteilung ergänzt'],
    ['Historical revision','過去公示の修正','历史公告修订','Avis historique révisé','Historische Mitteilung geändert'],
    ['All airlines','すべての航空会社','所有航空公司','Toutes les compagnies','Alle Airlines'],
    ['Delete','削除','删除','Supprimer','Löschen'],
    ['No saved routes yet.','保存した路線はありません。','尚无已保存航线。','Aucune ligne enregistrée.','Noch keine gespeicherten Strecken.'],
    ['Choose a valid route. Up to 20 routes can be saved.','有効な路線を選択してください。最大20路線まで保存できます。','请选择有效航线，最多可保存20条。','Choisissez une ligne valide. Vous pouvez en enregistrer 20 au maximum.','Gültige Strecke wählen. Höchstens 20 Strecken können gespeichert werden.'],
    ['Route saved.','路線を保存しました。','航线已保存。','Ligne enregistrée.','Strecke gespeichert.'],
    ['Saved for this page only; browser storage is unavailable.','ブラウザ保存を利用できないため、この画面内だけに保存しました。','浏览器存储不可用，仅在当前页面保存。','Enregistré sur cette page uniquement ; stockage du navigateur indisponible.','Nur für diese Seite gespeichert; Browserspeicher nicht verfügbar.']
  ];
  var translationByEnglish={};localizedCopy.forEach(function(row){translationByEnglish[row[0]]=row;});
  var t=function(ko,en){var lang=(window.SHARED_STATE&&window.SHARED_STATE.lang)||'ko';if(lang==='ko')return ko;var row=translationByEnglish[en],index={en:0,ja:1,zh:2,cn:2,fr:3,de:4}[lang];return row&&index!==undefined?row[index]:en;};
  function esc(value){return String(value == null ? '' : value).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
  function amount(value,currency){return currency+' '+value.toLocaleString('en-US',{maximumFractionDigits:2});}
  function currentMonth(){var parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit'}).formatToParts(new Date());return parts.find(function(p){return p.type==='year';}).value+'-'+parts.find(function(p){return p.type==='month';}).value;}
  function conditions(context){return {origin:context.origin,destination:context.destination,airline:el('savingAirlineFilter').value,baseMonth:el('savingBaseMonth').value,targetMonth:el('savingTargetMonth').value,passengers:context.passengers,trip:context.trip};}
  function decemberPeriodNote(){return t('아시아나는 12월 1~16일 발권분만 해당합니다. 12월 17일 이후 통합항공사 요율은 별도 확인이 필요합니다. 이 금액은 12월 전체에 적용되지 않습니다.','Asiana: tickets issued December 1–16 only. The integrated airline’s rates from December 17 require separate confirmation. This amount does not cover the whole of December.');}
  function installNoticeRouteSupport(){
    if(!window.SAVING_INDEX_ROUTE_MAP || !Array.isArray(window.SAVING_DESTINATIONS))return;
    core.noticeRouteApplicability.forEach(function(route){
      var notice=(window.NOVEMBER_2026_OFFICIAL_NOTICES||[]).find(function(n){return n.code===route.airline;}),data=window.SAVING_COMPARE_DATA[route.airline];
      var index=core.officialRouteGroupIndex(notice,route.origin,route.destination);
      if(!notice || !data || index<0 || !data.rows[index])return;
      var key=route.origin+'-'+route.destination;
      window.SAVING_INDEX_ROUTE_MAP[route.airline]=window.SAVING_INDEX_ROUTE_MAP[route.airline]||{};
      window.SAVING_INDEX_ROUTE_MAP[route.airline][key]=data.rows[index].range;
      if(!window.SAVING_DESTINATIONS.some(function(item){return item.code===key;}))window.SAVING_DESTINATIONS.push({code:key,name:key,dep:route.origin,arr:route.destination,airlines:[route.airline],scope:route.scope});
    });
    // December applicability adds lookup choices without changing older route bands.
    var twDecember=window.AeroDecemberNotices&&window.AeroDecemberNotices.getNotice('TW');
    var trust=window.AeroSourceTrust;
    var january=['KE','LJ','ZE','TW','RS','7C','BX','YP'].map(function(code){return trust&&trust.getComparisonNotice(code,'2027-01');});
    [twDecember].concat(january).forEach(function(notice){
      var airline=notice&&(notice.airline||notice.code);
      if(notice&&Array.isArray(notice.routesByGroup))notice.routesByGroup.forEach(function(group,index){
        if(!core.money(notice.amounts[index]))return;
        group.forEach(function(key){
          var pair=key.split('-');
          if(pair.length!==2||!pair.every(function(code){return /^[A-Z]{3}$/.test(code);}))return;
          var item=window.SAVING_DESTINATIONS.find(function(route){return route.code===key||(route.dep===pair[0]&&route.arr===pair[1]);});
          if(item){if(item.airlines.indexOf(airline)<0)item.airlines.push(airline);}
          else window.SAVING_DESTINATIONS.push({code:key,name:key,dep:pair[0],arr:pair[1],airlines:[airline],scope:'surcharge_applicability',scheduleVerified:false});
        });
      });
    });
    if(window.renderSavingCalculator)window.renderSavingCalculator();
  }
  function noticeIndex(notice,route,matched,data){
    if (!route || !matched || !data) return -1;
    if (Array.isArray(notice.routesByGroup) || notice.code === 'BX') return core.officialRouteGroupIndex(notice,route.split('-')[0],route.split('-')[1]);
    var index=data.rows.indexOf(matched.row);
    return notice.displayBandIndices?(notice.displayBandIndices[index]===null?-1:notice.displayBandIndices[index]):index;
  }
  function recordFor(context,code,month){
    if(month==='2027-01'||((code==='RS'||code==='YP')&&month==='2026-12')){
      var jan=window.AeroSourceTrust&&window.AeroSourceTrust.getComparisonNotice(code,month);
      var rowMatch=bridge.findRow(code,context.origin+'-'+context.destination);
      var basis=rowMatch&&(rowMatch.row.range||rowMatch.row.label);
      if(code==='BX'&&jan)basis='route-group-'+(core.officialRouteGroupIndex(jan,context.origin,context.destination)+1);
      return core.groupedRecord(jan,context.origin,context.destination,basis);
    }
    var selected=month==='2026-12'?{present:false}:core.selectFeedRecord(feedRecords,{airline:code,origin:context.origin,destination:context.destination,month:month,direction:'one_way'});
    if(selected.present)return core.reconcile(selected.record);
    var route=context.origin+'-'+context.destination, matched=bridge.findRow(code,route), data=window.SAVING_COMPARE_DATA[code];
    if(month==='2026-12'&&(code==='TW'||code==='7C'||code==='LJ')){
      var twApi=window.AeroDecemberNotices,twNotice=twApi&&twApi.getNotice(code);
      var twIndex=core.officialRouteGroupIndex(twNotice,context.origin,context.destination);
      if(twIndex<0)return null;
      var twRecord=twApi.record(code,twIndex,context.origin,context.destination);
      if(!twRecord||!core.isConfirmed(twRecord))return null;
      return core.reconcile(Object.assign({},twRecord,{basis:matched?(matched.row.range||matched.row.label):twRecord.basis}));
    }
    if (!matched || !data) return null;
    var row=matched.row,index=data.rows.indexOf(row),notice=(window.NOVEMBER_2026_OFFICIAL_NOTICES||[]).find(function(n){return n.code===code;});
    var record={airline:code,origin:context.origin,destination:context.destination,month:month,currency:data.currency,direction:'one_way',basis:row.range || row.label,band:row.label,
      amount:null,status:'unconfirmed',validationStatus:'passed',verificationStatus:'unverified',sourceUrl:null,publishedAt:null,verifiedAt:null,collectedAt:null,effectiveFrom:null,effectiveTo:null,sourceBand:null,bandIndex:null,departureCountry:null};
    if(month==='2026-12'){
      var december=window.AeroDecemberNotices,decemberNotice=december&&december.getNotice(code);
      if(!decemberNotice)return null;
      var decemberIndex=noticeIndex(decemberNotice,route,matched,data);
      var decemberRecord=december.record(code,decemberIndex,context.origin,context.destination);
      if(!decemberRecord)return null;
      return core.reconcile(Object.assign(record,decemberRecord,{basis:(code==='BX'||code==='ZE')?'route-group-'+(decemberIndex+1):record.basis}));
    }
    if(month==='2026-11' && notice){
      var ni=noticeIndex(notice,route,matched,data);
      if(ni<0 || !core.money(notice.november[ni]))return null;
      Object.assign(record,{amount:notice.november[ni],currency:notice.currency,sourceUrl:core.safeUrl(notice.url),direction:notice.direction,departureCountry:notice.departureCountry,bandIndex:ni,sourceBand:notice.bands[ni],
        publishedAt:notice.noticePublishedAt||notice.noticeDate||null,collectedAt:notice.collectedAt||null,effectiveFrom:notice.ticketingStart,effectiveTo:notice.ticketingEnd,band:notice.bands[ni]});
      // The published route groups take precedence over the older distance aliases.
      if(code==='BX' || code==='ZE')record.basis='route-group-'+(ni+1);
      return core.reconcile(record);
    }
    if(month==='2026-10'){
      var verifiedOld=window.OCTOBER_2026_ROUTE_GROUP_NOTICES && window.OCTOBER_2026_ROUTE_GROUP_NOTICES[code];
      if(verifiedOld){
        var oldIndex=core.officialRouteGroupIndex(verifiedOld,context.origin,context.destination),oldAmounts=verifiedOld.amounts||verifiedOld.october;
        if(oldIndex<0 || !oldAmounts || !core.money(oldAmounts[oldIndex]))return null;
        Object.assign(record,{amount:oldAmounts[oldIndex],currency:verifiedOld.currency,sourceUrl:core.safeUrl(verifiedOld.url),direction:verifiedOld.direction,departureCountry:verifiedOld.departureCountry,bandIndex:oldIndex,sourceBand:verifiedOld.bands[oldIndex],publishedAt:verifiedOld.noticePublishedAt||verifiedOld.noticeDate||null,collectedAt:verifiedOld.collectedAt||null,effectiveFrom:verifiedOld.ticketingStart||null,effectiveTo:verifiedOld.ticketingEnd||null,band:verifiedOld.bands[oldIndex],basis:'route-group-'+(oldIndex+1)});
        return core.reconcile(record);
      }
      var old=window.AERO_CALCULATOR_OCTOBER;
      var reviewedOld=window.AeroSourceTrust&&window.AeroSourceTrust.getNotice(code,month);
      if(reviewedOld&&reviewedOld.routesByGroup&&old&&old.amounts[code]){
        var reviewedIndex=core.officialRouteGroupIndex({code:code,bands:reviewedOld.bands,routesByGroup:reviewedOld.routesByGroup},context.origin,context.destination);
        if(reviewedIndex<0||!core.money(old.amounts[code][reviewedIndex]))return null;
        Object.assign(record,{amount:old.amounts[code][reviewedIndex],sourceUrl:core.safeUrl(old.sources[code.toLowerCase()]),sourceBand:reviewedOld.bands[reviewedIndex],band:reviewedOld.bands[reviewedIndex],bandIndex:reviewedIndex,basis:'route-group-'+(reviewedIndex+1),direction:reviewedOld.direction,departureCountry:reviewedOld.departureCountry,publishedAt:reviewedOld.publishedAt,effectiveFrom:reviewedOld.effectiveFrom,effectiveTo:reviewedOld.effectiveTo});
        return core.reconcile(record);
      }
      if(!old || !old.amounts[code] || !core.money(old.amounts[code][index]))return null;
      Object.assign(record,{amount:old.amounts[code][index],sourceUrl:core.safeUrl(old.sources[code.toLowerCase()]),verificationStatus:'legacy_record'});
      if(reviewedOld&&String(row.label).replace(/\s+/g,'')===String(reviewedOld.bands[index]).replace(/\s+/g,'')){
        Object.assign(record,{sourceBand:reviewedOld.bands[index],bandIndex:index,direction:reviewedOld.direction,departureCountry:reviewedOld.departureCountry,publishedAt:reviewedOld.publishedAt,effectiveFrom:reviewedOld.effectiveFrom,effectiveTo:reviewedOld.effectiveTo});
      }
      if(code==='BX' || code==='ZE')record.basis='route-group-'+(index+1);
      if(code==='ZE')record.status='unconfirmed';
      return core.reconcile(record);
    }
    // Historical records are only used when the exact original charging basis is present.
    var historical=window.MANUAL_OVERRIDES && window.MANUAL_OVERRIDES[code] && window.MANUAL_OVERRIDES[code][month.replace('-','.')];
    if(!historical || historical.sourceType!=='official_notice' || historical.status!=='official_verified' || !Array.isArray(historical.items))return null;
    var item=historical.items.find(function(v){return v.distanceRange===row.range;});
    if(!item || !core.money(item.amount) || !core.safeUrl(historical.officialNoticeUrl))return null;
    Object.assign(record,{amount:item.amount,currency:item.currency||historical.currency,sourceUrl:core.safeUrl(historical.officialNoticeUrl),direction:item.direction||historical.direction||null,departureCountry:item.departureCountry||historical.departureCountry||null,sourceBand:item.sourceBand||null,bandIndex:Number.isInteger(item.bandIndex)?item.bandIndex:null,publishedAt:historical.publishedAt||null,collectedAt:historical.collectedAt||null,effectiveFrom:historical.applicableFrom||null,effectiveTo:historical.applicableTo||null});
    if(code==='BX' || code==='ZE')record.basis='historical-'+item.distanceRange;
    return core.reconcile(record);
  }
  function getRows(context,value){
    if(!context.route)return [];
    return context.route.airlines.filter(function(code){return value.airline==='all'||value.airline===code;}).map(function(code){
      var base=recordFor(context,code,value.baseMonth),target=recordFor(context,code,value.targetMonth);
      return {code:code,name:code==='TW'&&[value.baseMonth,value.targetMonth].includes('2027-01')?(window.getCurrentLang()==='ko'?'트리니티항공':'Trinity Airways'):bridge.airlineName(code).replace(/\s*\([A-Z0-9]{2}\)$/, ''),base:base,target:target,comparison:core.compare(base,target)};
    });
  }
  function allRecords(value){
    var context=bridge.contextFor(value.origin,value.destination);
    if(!context.route)return [];
    var months=['2026-10','2026-11'];
    if(window.AeroDecemberNotices)months.push('2026-12');
    if(window.AeroSourceTrust&&window.AeroSourceTrust.getNotice('KE','2027-01'))months.push('2027-01');
    feedRecords.forEach(function(record){if(months.indexOf(record.month)<0)months.push(record.month);});
    Object.keys(window.MANUAL_OVERRIDES||{}).forEach(function(code){Object.keys(window.MANUAL_OVERRIDES[code]||{}).forEach(function(m){m=m.replace('.','-');if(core.month(m)&&months.indexOf(m)<0)months.push(m);});});
    return context.route.airlines.filter(function(code){return value.airline==='all'||code===value.airline;}).flatMap(function(code){return months.map(function(month){return recordFor(context,code,month);}).filter(Boolean);});
  }
  function info(record){
    if(!record)return '<span class="calculator-pending">'+t('확인 중','Checking')+'</span>';
    var verified=core.isConfirmed(record);
    function shownDate(value){return record.applicationBasis==='payment_date'&&value?value.slice(0,10):value;}
    var status=verified?t('공시 확인 완료','Notice confirmed'):t('확인 중','Checking');
    return '<span class="calculator-status">'+status+'</span><div class="calculator-source">'+(record.sourceUrl?'<a href="'+esc(record.sourceUrl)+'" target="_blank" rel="noopener noreferrer">'+t('공시 원문','Original notice')+'</a>':t('출처 확인 중','Checking source'))+
      '<span>'+t('발표일: ','Published: ')+esc(shownDate(record.publishedAt)||t('미기록','not recorded'))+'</span><span>'+t('확인일: ','Checked: ')+esc(verified&&shownDate(record.verifiedAt)||t('미기록','not recorded'))+'</span><span>'+t('수집일: ','Collected: ')+esc(shownDate(record.collectedAt)||t('미기록','not recorded'))+'</span>'+
      (record.effectiveFrom?'<span>'+(record.applicationBasis==='payment_date'?({ko:'결제일 기준 ',en:'Payment dates ',ja:'決済日 ',zh:'付款日期 ',fr:'Paiement ',de:'Zahlung '})[window.getCurrentLang()]:t('발권 적용: ','Ticketing: '))+esc(record.effectiveFrom)+' – '+esc(record.effectiveTo)+'</span>':'')+
      (record.airline==='OZ'&&record.month==='2026-12'?'<span>'+esc(decemberPeriodNote())+'</span>':'')+'</div>';
  }
  function nativeCell(record,multiplier){return record?'<strong>'+esc(amount(record.amount*multiplier,record.currency))+'</strong><span class="calculator-unit">'+t('1인 편도 ','Per person, one way ')+esc(amount(record.amount,record.currency))+'</span>'+info(record):info(null);}
  function delta(row,multiplier){
    var comparison=row.comparison;
    if(!comparison.valid)return '<span class="calculator-pending">'+(comparison.reason==='conditions'?t('비교 불가 · 조건 다름','Cannot compare · different conditions'):comparison.reason==='same_month'?t('다른 발권월을 선택하세요','Choose different months'):t('비교 불가 · 확인 중','Cannot compare · checking'))+'</span>';
    return '<strong>'+esc((comparison.difference>0?'+':'')+amount(comparison.difference*multiplier,comparison.currency))+'</strong><span class="calculator-unit">'+(comparison.percent===null?t('기준액 0: 변동률 계산 불가','Zero baseline: percentage unavailable'):(comparison.percent>0?'+':'')+comparison.percent.toFixed(2)+'%')+'</span>';
  }
  function refreshSurface(){
    if(!lastContext)return;
    var value=conditions(lastContext),trip=lastContext.trip===2;
    el('savingRoundTrip').textContent=t('단순 왕복 추정','Simple round-trip estimate');
    el('savingOneWay').setAttribute('aria-pressed',String(!trip));el('savingRoundTrip').setAttribute('aria-pressed',String(trip));
    el('calculatorAssumption').textContent=trip?t('단순 왕복 추정액 = 한국 출발 편도 금액 × 2 × 인원. 귀국편 국가·항공사·통화·발권 조건에 따라 실제 부과액은 달라집니다. 항공권 가격이나 최종 결제액이 아닙니다.','Simple round-trip estimate = Korea-origin one-way amount × 2 × passengers. Return country, airline, currency and ticket conditions may change the charge. This is not the ticket price or final payment.'):t('한국 출발 편도 금액 × 인원입니다. 확인 중인 금액은 비교·최저액에서 제외하며, 통화별로 표시합니다.','Korea-origin one-way amount × passengers. Amounts still being checked are excluded from comparisons and minimums. Currencies are shown separately.');
    var applicability=core.noticeRouteApplicability.find(function(route){return route.origin===value.origin&&route.destination===value.destination&&(value.airline==='all'||value.airline===route.airline);});
    if(applicability){
      el('calculatorAssumption').appendChild(document.createTextNode(t(' 부산 출발 UBN 공시 금액 조회이며 현재 운항일·좌석 제공을 뜻하지 않습니다. ',' This is a PUS–UBN surcharge lookup, not confirmation of operating dates or seat availability. ')));
      var routeLink=document.createElement('a');routeLink.href=applicability.routeSourceUrl;routeLink.target='_blank';routeLink.rel='noopener noreferrer';routeLink.textContent=t('항공사 노선 근거','Airline route source');el('calculatorAssumption').appendChild(routeLink);
    }
    var twNotice=window.AeroDecemberNotices&&window.AeroDecemberNotices.getNotice('TW');
    if((value.baseMonth==='2026-12'||value.targetMonth==='2026-12')&&(value.airline==='all'||value.airline==='TW')&&core.officialRouteGroupIndex(twNotice,value.origin,value.destination)>=0){
      el('calculatorAssumption').appendChild(document.createTextNode(t(' TW 12월 유류할증료 공시에 명시된 노선 조회이며 운항일·좌석 제공을 확인한 정보는 아닙니다. ',' This route is listed in the December TW surcharge notice; this does not confirm flight schedules or seat availability. ')));
    }
    var title=document.querySelector('.saving-tool-title'),sub=document.querySelector('.saving-tool-sub'),badge=document.querySelector('.saving-tool-badge');
    title.textContent=t('노선·항공사·발권월별 유류할증료 비교','Compare fuel surcharges by route, airline and ticketing month');
    sub.textContent=t('같은 항공사·구간·통화의 공시를 월별로 비교합니다.','Compare monthly notices for the same airline, band and currency.');
    var shortcut=el('compareDecJan');
    shortcut.hidden=value.baseMonth==='2026-12'&&value.targetMonth==='2027-01';
    shortcut.textContent=({ko:'12월과 1월 비교',en:'Compare Dec and Jan',ja:'12月と1月を比較',zh:'对比12月和1月',fr:'Comparer décembre et janvier',de:'Dezember und Januar vergleichen'})[window.getCurrentLang()]||'Compare Dec and Jan';
    badge.textContent=value.baseMonth+' → '+value.targetMonth;
    var note=document.querySelector('.saving-note');if(note)note.textContent=t('‘확인 중’은 사이트의 확인 상태이며 항공사의 미공시를 뜻하지 않습니다. 최종 금액은 예약 화면에서 확인하세요.','“Checking” refers to this site’s review, not whether the airline has published a notice. Confirm the final amount when booking.');
    if(note&&(value.baseMonth==='2026-12'||value.targetMonth==='2026-12')&&(value.airline==='all'||value.airline==='OZ'))note.appendChild(document.createTextNode(' '+decemberPeriodNote()));
    document.querySelectorAll('.saving-metric-label')[1].textContent={"ko":"발권 기준 통화별 최저액","en":"Lowest by currency on issue","ja":"発券基準の通貨別最低額","zh":"按出票日计各币种最低额","fr":"Minimum à l’émission par devise","de":"Minimum je Währung bei Ausstellung"}[window.getCurrentLang()];
    var headers=el('savingTableWrap').querySelectorAll('thead th');
    [t('항공사 · 노선 · 부과 기준','Airline · route · charging basis'),value.baseMonth,value.targetMonth,t('월별 차액 · 변동률','Monthly difference · change')].forEach(function(label,i){if(headers[i])headers[i].textContent=label;});
    el('savingTableWrap').querySelectorAll('tbody tr').forEach(function(row){row.children[1].setAttribute('data-month',value.baseMonth);row.children[2].setAttribute('data-month',value.targetMonth);row.children[3].setAttribute('data-label',t('월별 차액 · 변동률','Monthly difference · change'));});
    var labels={calculatorBaseLabel:t('기준 발권월','Baseline ticketing month'),calculatorTargetLabel:t('비교 발권월','Comparison ticketing month'),calculatorAirlineLabel:t('관심 항공사','Airline'),calculatorSave:t('관심 노선 저장','Save route'),calculatorRecent:t('최근 검색 복원','Restore recent search'),calculatorSavedTitle:t('저장한 관심 노선','Saved routes')};
    Object.keys(labels).forEach(function(id){el(id).textContent=labels[id];});
    var allAirlines=el('savingAirlineFilter').querySelector('option[value="all"]');if(allAirlines)allAirlines.textContent=t('전체 항공사','All airlines');
    el('calculatorStorageNote').textContent=store.available()?t('이 브라우저에 최대 20개 노선을 저장합니다. 이메일·서버 전송 없이 이 기기에서만 유지됩니다.','Up to 20 routes are stored in this browser, without email or server submission.'):t('브라우저 저장소를 사용할 수 없어 현재 화면에서만 유지됩니다. 계산은 정상 이용할 수 있습니다.','Browser storage is unavailable; saved routes last only for this page. The calculator still works.');
    el('calculatorRecent').disabled=!store.state.recent;
    var answer=document.querySelectorAll('#calculatorFaq .faq-a')[3];if(answer)answer.textContent=t('단순 왕복 추정액은 한국 출발 편도 공시액 × 2 × 인원으로 계산합니다. 귀국편 출발 국가·항공사·통화·발권 조건에 따라 실제 부과액은 달라집니다. 항공권 가격이나 최종 결제액이 아닙니다.','A simple round-trip estimate is the Korea-origin one-way notice × 2 × passengers. The return-origin country, airline, currency and ticket conditions can change the actual surcharge. This is not the ticket price or final payment.');
  }
  function render(context){
    lastContext=context;
    var value=conditions(context),rows=getRows(context,value),multiplier=context.passengers*context.trip;
    rows.sort(function(a,b){return Number(b.comparison.valid)-Number(a.comparison.valid);});
    var available=rows.filter(function(row){return row.base||row.target;});
    // The headline compares issuance-based amounts only. YP has a separate payment schedule.
    var paymentBased=available.some(function(row){return row.code==='YP';})&&[value.baseMonth,value.targetMonth].some(function(m){return m==='2026-12'||m==='2027-01';});
    var lowest=core.lowestVerified(rows.filter(function(row){return row.code!=='YP'||!['2026-12','2027-01'].includes(value.targetMonth);}).map(function(row){return row.target;}));
    el('savingCarrierCount').textContent=String(available.length);
    el('savingBestJune').textContent=Object.keys(lowest).map(function(currency){return amount(lowest[currency]*multiplier,currency);}).join(' / ')||'—';
    el('savingHeadline').textContent=context.route?context.origin+' → '+context.destination:t('노선을 선택하세요','Choose a route');
    el('savingImpact').textContent=t('항공사 간 차이는 같은 통화 안에서 확인하세요. 월별 차액 = 비교 월 − 기준 월.','Compare airlines within each currency. Monthly difference = comparison month − baseline month.');
    if(paymentBased)el('savingImpact').textContent+=' '+window.AeroSourceTrust.paymentNote(window.getCurrentLang());
    var table=el('savingTableWrap');
    table.innerHTML=rows.length?'<table class="saving-table calculator-month-table"><caption>'+esc(context.origin+' → '+context.destination+' · '+value.baseMonth+' → '+value.targetMonth)+'</caption><thead><tr><th></th><th></th><th></th><th></th></tr></thead><tbody>'+rows.map(function(row){return '<tr data-airline="'+esc(row.code)+'"><td><span class="saving-airline-name">'+esc(row.name)+' ('+row.code+')</span><span class="saving-route-note">'+esc(context.origin+' → '+context.destination)+'</span><span class="calculator-unit">'+esc(row.base&&row.base.band||'—')+' → '+esc(row.target&&row.target.band||'—')+'</span></td><td>'+nativeCell(row.base,multiplier)+'</td><td>'+nativeCell(row.target,multiplier)+'</td><td>'+delta(row,multiplier)+'</td></tr>';}).join('')+'</tbody></table>':'<div class="saving-empty">'+t('선택한 노선의 공식 데이터를 찾을 수 없습니다. 출발지와 도착지를 다시 선택하세요.','No official data for this route. Please select an origin and destination.')+'</div>';
    table.dataset.resultStatus=available.length?'valid':'no_result';
    el('savingAffiliateDesc').textContent=t('유류할증료와 항공권 판매 가격은 다릅니다. 실제 운임·세금·좌석 조건이 포함된 항공권 총액을 제휴사에서 확인하세요.','Fuel surcharges and ticket sale prices differ. Check the total fare, taxes and seat conditions with the affiliate.');
    refreshSurface();renderSaved();renderedMonths=value.baseMonth+'|'+value.targetMonth;
    return {rows:rows,available:available};
  }
  function renderSaved(){
    var current=currentMonth();
    el('calculatorSavedList').innerHTML=store.state.saved.map(function(entry){
      var c=entry.conditions,id=core.identity(c),records=allRecords(c);
      // Old snapshots were based on status strings, not source reconciliation.
      // Establish a new baseline silently; do not manufacture revision badges.
      if(entry.snapshotVersion!==core.SNAPSHOT_VERSION&&restored&&feedLoaded)store.acknowledge(id,records);
      var changes=entry.snapshotVersion===core.SNAPSHOT_VERSION?core.changes(entry.snapshot,core.snapshot(records),current,entry.observed):[];
      var badges={new_notice:t('새 공식 공시','New official notice'),notice_revision:t('공식 공시 수정','Official revision'),historical_added:t('과거 공시 추가','Historical notice added'),historical_revision:t('과거 공시 수정','Historical revision')};
      return '<li><button type="button" data-route-load="'+esc(id)+'">'+esc(c.origin+' → '+c.destination+' · '+(c.airline==='all'?t('전체 항공사','All airlines'):c.airline))+'<small>'+esc(c.baseMonth+' → '+c.targetMonth)+'</small></button>'+changes.map(function(kind){return '<span class="calculator-update">'+badges[kind]+'</span>';}).join('')+'<button type="button" data-route-delete="'+esc(id)+'" aria-label="'+esc(c.origin+' '+c.destination+' '+t('삭제','Delete'))+'">'+t('삭제','Delete')+'</button></li>';
    }).join('')||'<li>'+t('저장한 관심 노선이 없습니다.','No saved routes yet.')+'</li>';
  }
  function restore(value){
    if(!core.normalizeConditions(value))return false;
    el('savingAirlineFilter').value=value.airline;el('savingBaseMonth').value=value.baseMonth;el('savingTargetMonth').value=value.targetMonth;
    return bridge.restore(value);
  }
  function track(name,params,key){if(window.AeroAnalytics)window.AeroAnalytics.track(name,params,key);}
  function search(action){
    ['Origin','Destination'].forEach(function(kind){var select=el('saving'+kind),input=el('saving'+kind+'Input'),option=select.selectedOptions[0],typed=input.value.trim();if(!option || (typed!==option.textContent.trim() && typed!==select.value))select.value='';});
    var context=bridge.getContext(),value=conditions(context),id='calculator-'+(++searchSequence);
    var params={origin:/^[A-Z]{3}$/.test(value.origin)?value.origin:undefined,destination:/^[A-Z]{3}$/.test(value.destination)?value.destination:undefined,airline:value.airline==='all'?undefined:value.airline,base_month:value.baseMonth,compare_month:value.targetMonth,placement:'calculator',result_status:'requested',trip_type:context.trip===2?'round_trip_estimate':'one_way'};
    if(action==='search')track('route_search',params,id+'-request');
    bridge.update();
    var result=getRows(bridge.getContext(),value),valid=result.filter(function(row){return row.base||row.target;});
    params.result_status=valid.length?'valid':'no_result';params.result_count=valid.length;
    if(action==='search'){
      track(valid.length?'route_result_view':'route_no_result',params,id+'-result');
      if(valid.length>1)track('airline_compare',params,id+'-airlines');
      if(result.some(function(row){return row.comparison.valid;}))track('month_compare',params,id+'-months');
    }
    if(action==='month' && result.some(function(row){return row.comparison.valid;}))track('month_compare',params,id+'-months');
    if(core.normalizeConditions(value) && context.route)store.recent(value);
    refreshSurface();
  }
  window.AeroCalculatorPlatform={render:render,refreshSurface:refreshSurface,recordFor:recordFor,getRows:getRows,search:search};
  el('calculatorSave').addEventListener('click',function(){
    var value=conditions(bridge.getContext());
    if(!bridge.getContext().route || !store.save(value,allRecords(value))){el('calculatorSaveStatus').textContent=t('유효한 노선을 선택하세요. 최대 20개까지 저장할 수 있습니다.','Choose a valid route. Up to 20 routes can be saved.');return;}
    el('calculatorSaveStatus').textContent=store.available()?t('관심 노선을 저장했습니다.','Route saved.'):t('이번 화면에 저장했습니다. 브라우저 저장소를 사용할 수 없습니다.','Saved for this page only; browser storage is unavailable.');renderSaved();refreshSurface();
  });
  el('calculatorRecent').addEventListener('click',function(){if(store.state.recent)restore(store.state.recent);});
  el('calculatorSavedList').addEventListener('click',function(event){
    var button=event.target.closest('button');if(!button)return;
    var id=button.dataset.routeDelete||button.dataset.routeLoad;
    if(button.dataset.routeDelete){store.remove(id);renderSaved();return;}
    var entry=store.state.saved.find(function(item){return core.identity(item.conditions)===id;});
    if(entry && restore(entry.conditions)){store.acknowledge(id,allRecords(entry.conditions));renderSaved();}
  });
  el('savingAirlineFilter').addEventListener('change',function(){bridge.update();});
  ['savingBaseMonth','savingTargetMonth'].forEach(function(id){el(id).addEventListener('change',function(){
    var next=el('savingBaseMonth').value+'|'+el('savingTargetMonth').value;
    if(next===renderedMonths){bridge.update();return;}
    search('month');
  });});
  el('compareDecJan').addEventListener('click',function(){
    el('savingBaseMonth').value='2026-12';
    el('savingTargetMonth').value='2027-01';
    search('month');
    el('savingBaseMonth').focus();
  });
  // Direct opens, restored history and reloads are not new comparison actions.
  function trackLinkedComparison(){
    var navigation=window.performance?.getEntriesByType?.('navigation')[0];
    if(navigation?.type!=='navigate'||!document.referrer||!window.AeroAnalytics?.consent?.()?.analytics)return;
    var from=new URL(document.referrer);
    if(from.origin!==location.origin)return;
    var placement={'/forecast':'forecast_compare','/fuel-surcharge-graph':'graph_compare'}[from.pathname.replace(/\.html$/,'')];
    if(!placement)return;
    var context=bridge.getContext(),value=conditions(context);
    var compared=getRows(context,value).filter(function(row){return row.comparison.valid;});
    if(!compared.length||!el('savingTableWrap').querySelector('tr[data-airline]'))return;
    track('month_compare',{origin:value.origin,destination:value.destination,placement:placement,
      base_month:value.baseMonth,compare_month:value.targetMonth,result_status:'valid',
      result_count:compared.length,trip_type:value.trip===2?'round_trip_estimate':'one_way'},'linked-comparison');
  }
  function initializeConditions(){
    installNoticeRouteSupport();
    var linked=false;
    if(!restored){
      restored=true;
      var pair=/^#compare-([A-Z]{3})-([A-Z]{3})-([12])$/.exec(location.hash);
      linked=pair&&restore({origin:pair[1],destination:pair[2],airline:'all',passengers:1,trip:Number(pair[3]),baseMonth:'2026-12',targetMonth:'2027-01'});
      if(!linked&&store.state.recent)restore(store.state.recent);
    }
    bridge.update();
    if(linked)trackLinkedComparison();
  }
  document.addEventListener('aero:calculator-ready',initializeConditions);
  document.addEventListener('aero:source-provenance-ready',function(){bridge.update();});
  if(window.renderSavingCalculator)initializeConditions();
  else installNoticeRouteSupport();
  fetch('data/official_surcharge_feed.json',{credentials:'same-origin'}).then(function(response){return response.ok?response.json():null;}).then(function(feed){feedRecords=core.validatedFeedRecords(feed);feedLoaded=true;bridge.update();}).catch(function(){feedLoaded=true;bridge.update();/* Keep source-reconciled embedded notices if the feed is unavailable. */});
  bridge.update();
})();
