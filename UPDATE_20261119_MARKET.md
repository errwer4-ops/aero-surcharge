# 2026-11-19 시장·뉴스·전망 업데이트

## 실행 1 — 오전 9시 기준 정기 작업

- 자료 기준시각: **2026-11-19 09:00 KST / 00:00 UTC**. 자동 실행은 09:04:18 KST에 시작했다. 이번 원문 조회는 기준시각 이후이며, 기사 발표시각·날짜가 있는 공식 아카이브·공식 게시물 배포 근거로 기준시각 전 공개 여부를 별도 확인했다. 조회시각을 소급하지 않았다.
- 시작 HEAD/main: `76a2aab75609adf59edce55b611e1783e74d26e1` (`add 20261118 news and forecast`). 작업 트리는 깨끗했고 추적 파일은485개였다. 저장소·상위 경로의 지침 유무, 최신 UPDATE 보고서, 월별 공시 runbook, 원문 검증·pipeline·운영 문서를 읽었다. AGENTS.md는 확인 범위에 없었다.
- **로컬 수정·검증만** 수행한다. 이전 날짜의 배포 승인과 구분하며 commit·push·운영 배포·외부 메시지 발송은 하지 않는다. 환율 API 사용 중단·광고 비활성 상태를 보존하며 mock·수집 실패값은 사용하지 않았다.

## 신규 시장 자료

| 항목 | 값·관측일·가격 성격 | 원문·발표시각·한계 |
|---|---|---|
| USD/KRW | **1,333.0 KRW/USD, 전일 대비 -5.2원**. 11/18 15:30 KST 서울 주간 종가 | [뉴시스](https://www.newsis.com/view/NISX20261118_0003873544), 11/18 16:02:19 KST 발표. [머니투데이](https://www.mt.co.kr/amp/economy/2026/11/18/2026111815393427821), 15:39:58 발표·15:40:03 수정 대조. 조회 11/19 09:05:39 KST. 실시간·야간·NDF·산정기간 평균 및 표시통화 RATES와 구분. |
| 원유 선물 정산 | **Brent 91.95 USD/bbl (-1.19, -1.28%)**, ICE 2027년1월물. **WTI 83.26 (-2.75, -3.20%)**, NYMEX 2026년12월물. 관측일11/18 | [연합인포맥스](https://news.einfomax.co.kr/news/articleView.html?idxno=4445440), 11/19 07:21:37 KST 발표·07:22 분 단위 수정. [Reuters / Business Times](https://www.businesstimes.com.sg/companies-markets/energy-commodities/oil-prices-settle-lower-traders-weigh-surplus-supply-outlook), 11/18 22:01:11 UTC 대조. 조회09:05:39~40. 거래소 표를 직접 검증한 것이 아니라 원문 보도 정산값이다. 더 이른 장중값을 혼합하지 않음. |
| 미국 항공유 재고 | **44.143 million bbl**, 전주41.979 대비 **+2.164 million bbl**, **11/13 종료 주간** | [EIA 11/18 아카이브](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/wpsr_2026_11_18.php), [공식 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/download/table6.csv), [공식 시계열](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=WKJSTUS1&f=W) 대조. 원단위44,143 thousand bbl. 미국 kerosene-type jet fuel 물리적 재고이며 싱가포르 가격·아시아 공급량이 아니다. |

EIA는 발표일11/18까지만 확인했고 정확한 최초 공개시각은 null이다. [공식 일정](https://www.eia.gov/petroleum/supply/weekly/includes/wpsr-calendar.json)의10:30 ET는 예정시각으로 따로 저장했다. 아카이브·시계열의11/18 발표일과 일정, Last-Modified 16:32:20 UTC 및 현재/당일 아카이브 CSV의 동일 해시를 함께 근거로 사용한다. Last-Modified나 일정을 실제 최초 공개시각이라고 표시하지 않는다. CSV SHA256: `24b248077611143f7ce0e46ed9968e756967601eff26046a78917a3060569ac0`.

## 날짜가 있는 참고값과 보류

- [CommodityScope Singapore Jet](https://commodityscope.com/prices/singapore-jet-kerosene): 오늘 웹 원문에서 **11/16 평가151.72 USD/bbl**의 과거 행을 재확인했다. 기존 검증시각과 관측일을 보존하고 최신값이라고 표시하지 않는다. 새 **11/17 평가141.86**은 오늘09시 이후 확인했으며 최초 발표시각을 제공하지 않아 **이번09시 공개 데이터에서 제외**했다. 직접 HTTP403과 웹 원문 접근 성공을 구분한다. 민간 FOB Singapore 참고 평가·낮은 신뢰도이며 공식 MOPS가 아니다. 불확실성 범위는 호가 또는 일중 고저가가 아니다.
- [IATA 원문 주간 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg): **11/13 종료 주간 세계169.82(-5.1%), 아시아·오세아니아152.80(-6.4%) USD/bbl**로 동일하다. 새로 내려받아 시각 대조했고 SHA256 `d3b8177d8c660c256483860f10cc8ab01716b35a4f7e32092c12644f4df7262d`도 동일하다. 당일 새 가격/새 기사로 만들지 않았다.
- [머니투데이](https://www.mt.co.kr/index.php/industry/2026/11/16/2026111615451527605), [뉴시스](https://www.newsis.com/view/NISX20261116_0003869952)의 **대한항공 인용 보도**를 다시 확인했다. 12월 산정기간10/16~11/15,165.66 USD/bbl·394.44 cents/gal·25단계는 보도 참고값이며, **공식 산정평균·공식 단계·기간 평균환율은 미확인/null**이다. 전체 항공사 공통 단계로 확대하지 않는다. 이전11월 보도 참고173.89/414.03/27도 현재 원문에서 재확인했지만 과거 관측기간을 보존한다.
- [OPEC 11/1 결정](https://www.opec.org/pr-detail/620-1-november-2026.html): 12월 생산목표 유지·다음 회의11/29로 동일하며 새로운 생산결정은 검증하지 못했다. 목표와 실제 생산량을 구분한다. [IEA 11/13 OMR](https://www.iea.org/reports/oil-market-report-november-2026)의10월 세계 공급105.4 million bpd 등도 원 관측월을 유지한다. 직접 HTTP403과 웹 원문 확인을 구분한다.

## 신규 해상 소식

| 자료 | 사건·내용 | 공개 근거·해석 제한 |
|---|---|---|
| [UKMTO211 원문](https://pbs.twimg.com/media/HXZjdjYWsAE6rAQ.png?name=orig) | **11/17 사건**, 카사브 북쪽13해리 유조선 피격, 화재 진압·선원1명 실종·수색 중이라는 현지 당국 보고. 정확한 사건시각은 TBC/null | 11/18자 경보. 공식 X게시물 ID 파생시각10:03:06.685 UTC와 [재게시 근거](https://sh1n.org/tweets/ukmto-warning-211-26-click-here-to-view-the-full-product-maritimesecurity-marsec-2122994015788249340)의10:03을 교차확인해10:04 이전 공개 상한을 기록. 공식 최초 공개시각은 null. 선명·공격자·손상 규모 미확인, 다른 실종 보고와 합산하지 않음. |
| [UKMTO212 원문](https://pbs.twimg.com/media/HXcHv7KXYAA5Nsy.png?name=orig) | **11/18 16:45 UTC 사건**, 카사브 북쪽6해리 출항 유조선 기관실에 미상 발사체 명중, 선원 전원 안전하게 확인 | 공식 게시물 ID 파생시각22:30:15.351 UTC와 [재게시 근거](https://sh1n.org/tweets/20261118-ukmto-warning-212-26-maritimesecurity-marsec-2123182042259071347)의22:30을 교차확인해22:31 이전 공개 상한 기록. 선체·환경 영향 미확인. 공격 주체·무기 종류를 추정하지 않음. |
| [JMIC017 원문](https://pbs.twimg.com/media/HXazm6mXYAAPLWC.png?name=orig) | **11/18 봉쇄 안내017-26**, 이란 항만·연안 봉쇄 집행에 관한 안내, 지역 위험SEVERE 유지 | [공식 게시물](https://x.com/UK_MTO/status/2123087225411809593) ID 파생시각16:13:34.248 UTC, [Sicuro](https://www.officialmiddleeastalerts.sicurogroup.com/) 검색 캐시의 UKMTO 배포16:13을 대조해16:14 상한. 현재 변동형 tracker에는 해당 행이 없어 캐시 근거임을 명시했다. 전체 PDF 부록은 직접 읽지 못해 세부 집행 조건을 제외. **기존11/15 JMIC114 위험평가와 별도 시리즈**이며 새 개별 공격·원유량 측정이 아니다. |
| [ADNOC L&S 공식 성명](https://adnocls.ae/en/news-and-media/press-releases/2026/november-17-statement) | **11/17 저녁 사건**을11/18 발표. 회사 선박의 호르무즈 통과 중 피격, 선원1명 실종·11명 부상·나머지 대피라는 **운영사 주장** | URL의November17과 실제 성명 날짜11/18을 구분. [Reuters / Straits Times](https://www.straitstimes.com/world/middle-east/uaes-adnoc-ls-says-one-crew-member-missing-after-attack-on-its-vessel-in-hormuz)의07:45:03 UTC 발표·08:35:04 수정으로 대조. 후자를 보수적 공개 상한으로 기록하되 회사 성명의 최초 발표시각으로 전용하지 않음. 다른 익명 피격·TARA GAS와 동일 선박이라고 단정하지 않음. |

원본 CDN 이미지3개는 HTTP200으로 내려받아 직접 시각 검토했고 출처 해시를 보존했다. 일부 PDF와 X 접근 제한은 해당 전달 방식의 한계로 기록했다. 출처의 주장과 사실 확인 범위를 유지하며, 공격 소식만으로 원유 공급 감소량이나 이미 발표된12월 요율 변화를 계산하지 않는다.

- [IMO](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx)는 **11/17 기준 사고 누계138건·선원 사망25명** 그대로다. 오늘 원문 SHA가 이전 기준시각 전에 저장된 본문과 동일하다. 오늘 발생 건수로 표시하지 않는다.
- [Windward](https://insights.windward.ai/)의 **11/17 관측4척(진입4·출항0, AIS0·dark4)**을 기존 날짜·검증시각으로 남겼다. 오늘 확인한11/18 관측6척은 최초 공개시각 미확인으로 보류했다. Last-Modified만으로 기준시각 전 공개를 단정하지 않는다. 선박 수·원유량·선원 안전을 구분한다.
- [JMIC114](https://www.ukmto.org/-/media/ukmto/products/update-114_jmic_advisory_15-nov.pdf?rev=be65cfbd755a41c4816feba6cef4401c)는11/15 13:00 UTC 기준으로 보존한다. [EIA 호르무즈](https://www.eia.gov/outlooks/steo/report/energysecurity/article.php)의2026년3분기 석유9.1 million bpd는 원래 분기평균이며 현재 원유 흐름/통항 안전의 증거가 아니다.
- Gulf Times 검색 결과는 원문 JSON-LD가8월 기사여서 제외했다. 확인하지 못한 AP 원유흐름 수치도 채워 넣지 않았다.

## 항공사 공시 및 TW 기준시각 이후 발견

- **09시 기준12월 확정5개사·32개 금액 유지**: [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel), [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020), [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431), [LJ 항공사 GDS 공시](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147), [ZE 항공사 GDS 공시](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153). 원 금액·통화·기간·확인시각은 보존한다.
- 모두 한국발 국제선 여객1인 편도·발권 기준. KE/OZ는KRW, BX/LJ/ZE는USD. **OZ는12/1~16만** 확인됐으며17일 이후 통합항공사 기준은 별도 공시 확인 대상이다. 나머지4개사는12/1~31. 출발지/노선군과 USD 공시의 원화환산 조건을 그대로 유지했다.
- **[TW 12월 신규 원문](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752)을 발견했다. 작성시각은11/19 09:03이며 시간대 표시는 없다. 09시 이전 공개로 확인할 수 없어 이번09시 집계에서는 제외한다.** 12/1~31 발권·한국발 편도KRW40,100/69,600/86,900/112,400/121,700/대시/272,900으로, 대시 구간을0으로 만들지 않았다. 원문 HTTP200 HTML·텍스트는 `C:\Users\jiwoo\OneDrive\Desktop\사이드\유류할증료\2026.12\확인 기록\20261119_TW_0903_기준시각이후`에 보관했다. 브라우저는403이라 실제 공시 화면 캡처/PDF를 성공했다고 하지 않았고 차단 증거를 분리했다.
- 7C 공식 목록, RS 항공사 GDS 목록, TW 공식 목록, YP 공식 도메인을 조사했다. 국내선12월을 국제선 공시로 사용하지 않았다. YP 직접 접속403/리다이렉트·목록 앱 셸로 접근이 제한되며 **미공시라고 단정하지 않는다**. 11/17~18 예정 점검이 오늘도 계속된다고 쓰지 않았다.
- 현재11월: KE/OZ/7C/BX/TW 원문, RS 공식 GDS 표, LJ/ZE 12월 공시의 전월 비교 열을 재확인했다. LJ 다섯 번째 구간은 이번에 재검증하지 못해 과거 검증값을 보존했다. YP는 [공식 도메인 공지803](https://www.airpremia.com/a/ko/customer/notice/803)의 검색 회수 본문에서 USD48/64/107/187/236/296,11/1~30 결제일·발권일 환율·닝보11/6부터 조건을 대조했으며 직접 최신 본문 접근과 구분했다.

## 구현과 보존

- `public/_shared.js`: 기존 파일 전체 접두부·54개 원본 스냅샷을 보존하고11/19 날짜/기준시각 키2개를 추가했다. 가격·출처·관측일·확인일의 현재 별칭을 정합화했다. RATES·공시32금액·원검증시각 보존.
- `public/data/forecast_feed.json`: 새 환율·원유·재고와 해상 경보를 반영하고 공통 데이터와 교차검증한다. 기준시각·편집시각·조회시각을 분리하며 미확인 평균/기간환율/보편 미래요율은null이다.
- `public/market-nov19.js`: 6언어 뉴스7건을 추가했다. 기존192개 기사 전필드·순서를 유지해 총199건이다. 발권 결론을 먼저 보여주는 안내·접힌 근거·CTA를 보존하며, 접힌 근거에 기존 IMO/Windward 날짜가 있는 지표·출처도 유지했다. 보도된25단계는 **KE 보도 단계**임을6언어로 명시한다.
- `forecast.html`, `news.html`: 기존12월 공시·11/18 시장 모듈 뒤에 새 모듈 연결. 공통 스크립트 HTML13페이지 자산버전과 정적 스냅샷을 동기화한다. FAQ·SEO/GEO·JSON-LD·canonical·과거 기사 URL을 보존한다. 전날 추가된 홈 상단 `전망` 링크 및6언어 번역도 유지한다.
- `scripts/verify_nov19.cjs`: 시작 커밋의 실제 공개 파일을 독립 기준으로 사용하고, 새 원문에서 따로 전사한 수치/시각/금액을 검사한다. 조회시각이 기준시각 후라는 이유만으로 실패하거나 소급시각을 만들지 않고 실제 공개 근거를 검사한다.
- 출처/해시/한계: `docs/review-evidence/20261119-market-sources.json`. 원문·차단 증거·브라우저 확인은 ignored 경로 `artifacts/review-verification/market-nov19/`에 별도 보관하며 웹 공개 파일에 넣지 않는다.

## 검증 기록

- 구현 단계의 독립 에너지·해상 검토에서 신규 기사7건×6언어와 수치·단위·시각을 대조했다. JMIC017의 검색 캐시 근거 설명, 기존 해상 지표의 접힌 근거 보존, KE 보도 단계 범위 표기를 보완했다. 공식 데이터로 추정치를 채우지 않았다.
- 전체 회귀·화면 검사 결과는 최종 완료 후 아래에 기록한다. 외부 광고·분석·API·제휴 요청은 로컬 브라우저 검사에서 차단하므로 실제 클릭 정산·전환 추적·운영 서버 상태를 검증했다고 주장하지 않는다.

## 실행 1 최종 검증 결과

- **전체 회귀15/15 PASS, 기본 테스트130/130 PASS**. 최종 실행 2026-11-19T00:23:37.883Z~2026-11-19T00:30:41.246Z. 시작·종료·현재 소스 digest 동일: `f482f38e9b6bc52d4cc7d4a3eea8fe74664a0903a6221a4b7f4f576b0ada6224`.
- 독립 검사 2026-11-19T00:23:32.304Z~2026-11-19T00:25:52.183Z: 전망·뉴스·홈·그래프·계산기5페이지×6언어×1440/390px **60조합 PASS**, 12초 지연 후 유지, 콘솔/로컬HTTP/화면 넘침 오류0. 기존192개 기사 전필드와54개 원본 스냅샷, RATES,5개사32금액 및 원검증시각을 보존했다. 홈 전망 링크, FAQ/JSON-LD/canonical, 그래프와 계산기14노선도 확인했다.
- 첫 독립 검사에서는 YP11월 그래프의7칸 구조를6칸으로 가정한 검증기 오류를 발견했다. 공식6개 금액 사이의1500~1999mile 무자료 구간null을 보존하는 기대값으로 수정했다. 제품 데이터는 바꾸지 않았다. 진행 중인 첫 전체 회귀는 중단하고 성공으로 세지 않았으며, 수정 후 독립60조합 및 전체15개 검사를 처음부터 다시 수행했다. 최초 실패/중단 기록을 보존했다.
- 한국어 모바일 전망/UKMTO212, 프랑스어 데스크톱 전망, 독일어 데스크톱 EIA재고 카드를 직접 시각 확인했다. 원 관측일·공시 확인시각, 사건일/발표일,6언어 줄바꿈과 카드 표시 정상. 증거는 market-nov19/visual-review.json 및 focused PNG4개다.
- 정적 HTML13페이지와 런타임 정합성 및 제휴 통합 검사 PASS. 실제 광고 노출·예약 전환·수수료 정산 검증은 아니다. 광고 비활성·환율 API 중단·운영 설정 digest `58fe3f43f77319c5970c8cded41e3d9ef55705e08d59d2e06c3b007507f8de5b`를 보존했다.
- 시작 추적485파일 중470개 바이트 동일·수정15개·삭제0. 신규5개는 보고서·출처/최종검증JSON·시장모듈·일일검증기다. HEAD `76a2aab75609adf59edce55b611e1783e74d26e1` 유지, staged0, **commit·push·운영 배포 없음**.
- 최종 근거: `docs/review-evidence/20261119-market-verification.json`. 검사 통과를 미확인 공식 평균·추가 공시 또는 운영 배포 확인으로 확대하지 않는다.

## 실행 2 — 사용자 요청에 따른 오후 TW 추가·배포

- 사용자 요청: TW도 반영하고 기존 형식으로 커밋·배포. 이번 실행은 오전 작업과 별도이며 커밋 메시지는 `add 20261119 news and forecast`를 사용한다. 오전 완료본20개 변경을 포함해 검토하며 기존 사용자 변경·이전 실행 기록을 보존한다.
- [TW 공식 12월 공시](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752)를 **11/19 15:50:02.498 KST**에 다시 HTTP200으로 확인했다. 공식 명칭은 트리니티항공(Trinity Airways), 코드는TW다. 표시 작성시각은11/19 09:03이나 시간대·초는 명시되지 않아 정확한 최초 공개시각은null로 유지한다. **시장 기준09:00 KST는 바꾸지 않고 오후 공시 확인시각을 별도 표시**한다.
- 한국발 국제선 **12/1~31 발권·1인 편도·KRW**: 0~599mile40,100 / 600~1,199mile69,600 / 1,200~1,799mile86,900 / 1,800~2,399mile112,400 / 2,400~3,999mile121,700 / 4,000~4,999mile금액없음 / 5,000mile이상272,900. 빈 구간은null/대시로 보존하며0원·평균에 포함하지 않는다. 유·무상 항공권, 좌석 없는 만2세 미만 유아 면제, 구매 후 변동에 따른 추가 징수·환급 없음 조건을 반영했다. 여행일·예약일 확정 요율·미공개USD액·기간 평균환율은 추정하지 않았다.
- 원문 표 캡션에11월이 남아 있으나 제목과 명시된12/1~31 발권기간은12월이다. 이 불일치를 출처 기록에 남기고 원문을 수정하지 않았다. 원본HTML90,507bytes의SHA256은 `61f0cd3060de76a4b8f822b598fc84eaf62101b1da375f42820ce86b8c9ddf81`이다.
- 원문119개 노선 중110개를 공항까지 대조해 **111개 IATA노선**에 연결했다(인천–방콕의BKK/DMK를 각각 구분). 인천–오사카·제주–나고야·제주–홍콩·대구–세부 등은 직선거리보다 **공시의 출발지별 노선군**을 우선한다. 비슈케크는 공식 변경 공지를 확인해BSZ로 연결하며BIS/FRU를 사용하지 않는다. 공항 식별 근거가 부족한 인천–다싱·린이·원저우·우한·윈청·하이라얼, 양양–옌지, 제주–난닝, 청주–방콕9개는 조회 확정값에서 제외하고 원문 명칭과 이유를 보존했다.
- 12월 공시 현황은 **6개사·38개 숫자 금액**, 미확인7C/RS/YP3개사다. 기존5개사의 금액·통화·기간·확인시각, 특히OZ12/1~16 제한을 그대로 유지한다. 홈·전망·뉴스·계산기·그래프·TW상세·6언어 안내와 정적HTML/FAQ/구조화 데이터를 동기화한다. TW기사1개를 추가하고 기존199개 기사·56개 원본 스냅샷·오전 시장값·RATES를 보존한다.
- 원문HTML·텍스트·표·HTTP확인 기록과 공항코드 검증 자료는 `C:\Users\jiwoo\OneDrive\Desktop\사이드\유류할증료\2026.12\확인 기록\20261119_오후_TW_추가확인자료`에 저장·해시 대조했다. Chrome의 실제 공식URL접속은403으로 실패하여 차단 화면만 증거로 분리 보관했다. **정상 공시 스크린샷/PDF를 저장했다고 주장하지 않는다.** 오전09:03 발견 자료도 별도로 보존했다.
- 출처·조건·전체 원문노선·검증된 공항코드·보류 이유: `docs/review-evidence/20261119-tw-december.json`. 소스 기준본은 `artifacts/review-verification/december-tw-nov19/start.json`에 기록했다. 아래 최종 검증 결과 및 배포 확인 기록으로 실제 완료 범위를 구분한다.
