# 2026-12-02 아침 시장·공시 점검

## 실행 1 — 자료 기준 2026-12-02 09:00 KST

시작 HEAD `042d61223d2b043f007e4fcc8d4cc29799d685b4` (`add 20261201 news and forecast`), 작업 트리 깨끗함. 저장소·상위 지침 검색, 최신 `UPDATE_20261201_MARKET.md` 및 `docs/ops/monthly-surcharge-update-runbook.md` 확인. 시작 파일·해시는 `artifacts/review-verification/market-dec02/start-files`, `start.json`에 보존했다. 현재 적용은 **2026년 12월**, 전망은 **2027년 1월**이다.

자료를 기준시각 이후 조회했으므로 수신시각과 공개시각을 구분했다. 아래 관측일은 원문을 새로 확인했다. IMO·Singapore는 정확한 최초 공개/수정시각이 없어 09시 이전 동일 버전의 공개를 확정하지 않는다. 상세 출처·HTTP 상태·수신시각·해시는 [출처 기록](docs/review-evidence/20261202-market-sources.json)에 남겼다.

## 변경 자료

| 항목 | 확인값·관측일 | 성격·공개 정보 |
|---|---|---|
| USD/KRW | **12/1 15:30, 1,326.1원**, +1.3원 | [연합뉴스](https://www.yna.co.kr/view/AKR20261201145600002) 15:47 KST, [종가 속보](https://www.yna.co.kr/view/AKR20261201142100002) 15:35. 서울 주간 종가, 항공사 산정기간 평균·사이트 환산율 아님 |
| Brent / WTI | **12/1 정산 94.79 / 86.41 USD/bbl**, +4.35(+4.81%) / +4.01(+4.87%) | [PFL 원문](https://pflpetroleum.com/reports/petroleum-daily-report-12-1-2026/), 12/1 게시·Last-Modified21:03:32 UTC. 최초 발표시각은 미제공 |
| Singapore Jet | **11/30, 134.99 USD/bbl**, 전 평가 대비 −2.12(원문 −1.5%) | [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob), 민간 FOB 참고평가·신뢰도 low. 평가범위134.39~135.59는 매수/매도나 장중 고저 아님. 직접403, 웹 원문 전체 확인. 정확한 공개시각 미제공 |
| IATA / Platts | **11/27 종료 주간**, 세계142.29(−8.1%), 아시아·오세아니아136.41(−6.0%) USD/bbl | [공식 표 이미지](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)를 새로 받아 육안 대조. 전일과 이미지 해시 동일. 관측일 유지, 새 기사로 중복 생성하지 않음 |
| IMO | **12/1 기준 누계148건·선원 사망26명** | [공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx). 추가 행은 **11/28 BRITOIL80, 11/27 LEADER**, 각각 손상. 12/1 발생사고나 호르무즈만의 공격 수가 아님 |
| Windward | **11/30 18:00~12/1 18:00 UTC**, 9건(입항6·출항3, AIS6·dark3) | [원문](https://insights.windward.ai/), 12/1판·Last-Modified22:03:58 UTC. 관측 선박 통항이며 전체 원유 물동량·안전 보장 아님 |

**원유 계약월 교체:** [11/30 PFL 원문](https://pflpetroleum.com/reports/petroleum-daily-report-11-30-2026/)도 다시 읽어, 1월 Brent 만기95.66과 2월 Brent90.44를 확인했다. 12/1의94.79는 같은 2월물90.44와 비교한다. 1월 만기95.66과 단순 비교한 하락률을 만들지 않았다. 계약월은 전일 만기와 동일 계약 비교에 근거한 식별이며 거래소 원정산 파일은 미확보다. [Schneider 선물표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx)의 Jan27 **Close86.41**로 WTI 계약월을 대조했다. 다음 세션 Last 값은 사용하지 않았다. [Reuters 재게시](https://gvwire.com/2026/12/01/oil-prices-rise-nearly-5-as-demand-rebounds-middle-east-supply-disrupted/)에서 가격을 교차 확인했으나 정확한 기사 공개시각은 확인하지 못했다.

IMO 목록의 기준일과 사건일을 분리하고, 엄격한 기준시각 값 `imoLatestConfirmedIncidentsAtCutoff`와 `imoLatestFatalitiesAtCutoff`는 null로 두었다. 이란 측의 별도 ‘유조선3척 기뢰’ 주장은 독립 확인된 사건으로 기사화하거나 IMO 누계에 더하지 않았다. Singapore의 달력월 평균146.41과 MOPS strip 표시는 **1월 여객 유류할증료 공식 산정평균으로 사용하지 않았다**.

## 항공사·기관 재확인

기존 공시 금액·확인일을 오늘 날짜로 일괄 치환하지 않았다. 아래 표는 **오늘의 재확인 범위**이며 신규 금액 변경은 없다. 원통화를 유지하고 왕복 총액을 추정하지 않았다.

| 항공사 | 확인 결과 |
|---|---|
| [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | 웹 원문 12월 한국발 편도9구간 KRW50,800~377,800 확인. 직접 응답 앱 껍데기는 근거에서 제외. 오래된 표 캡션 충돌은 별도 제한 기록 |
| [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020) | 한국발 편도9구간 KRW57,500~322,400, **12/1~16 발권**. 12/17 이후 금액은 미확인 유지 |
| [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) | 직접403. 이번 전체 금액 재검증 불가. 이전 검증값·날짜 유지 |
| [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | 12/1~31 발권, 최초 출발지·편도, USD34/50/81/88. 원문의4구간만 유지 |
| [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) | 공지·표 이미지를 새 수신·육안 대조, USD40/51/61/73/82/95와 목적지 그룹 유지 |
| [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | 한국발 편도, 12/1~31 발권 KRW40,100/69,600/86,900/112,400/121,700/미제시/272,900. 6군 대시를0으로 바꾸지 않음 |
| [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | 공식 읽기 전용 noticeDetail.json POST 응답code0000, 12월6구간 USD40/51/61/73/82/95 및 출발지 예외 유지 |
| [YP](https://www.airpremia.com/a/en/customer/notice/821) | 직접403, 웹 원문 USD45/59/99/173/218/273, **12/1~31 결제일 기준**과 당일환율 적용 확인. 전망·그래프 별도 구현 유지 |
| [RS](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=90302) | 원문·첨부 표 새 수신·육안 확인. 12/1~31 발권, KRW64,200/73,600/91,000/104,400/112,400. 원문 목적지5그룹·11월 비교값 보존. 편도/왕복 명시 미확인, 거리 계산기 임의 연결 안 함 |

[OPEC 11/29 장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html), [7개국 성명](https://www.opec.org/pr-detail/623-29-november-2026.html), [11/30 EU 대화](https://www.opec.org/pr-detail/2065629-30-november-2026.html) 원문을 재조회했다. 새 수치 생산목표는 확인하지 못했으며 HTTP Last-Modified가12/1인 것을 새 정책 발표일로 취급하지 않았다. EIA11/20 주간 항공유 재고 CSV는 동일 관측자료, 12/2 예정 발표는 기준시각 이후이므로 선반영하지 않았다. IEA·UKMTO 직접403으로 새 사실은 추가하지 않았다.

1월 여객 공식 MOPS 산정평균·평균환율·단계·금액과 신규 공시는 확인하지 못했다. 검색된 12/16~1/15 **화물 MYC(KRW/kg)** 안내는 여객 자료에서 제외했다.

## 사이트 반영

- `public/_shared.js`: 12/2 스냅샷 추가. 이전 스냅샷·환산율·항공사 요율 보존. 원유 계약월·동일 계약 전일값과 관측/확인 날짜를 구분.
- `public/market-dec02.js`: 6개 언어 지표·FAQ·요약 정합성, 새 기사4건(환율·원유·항공유·해상 관측). 기존 기사 보존. 전망 첫 판단은 총액 비교·일정 여유에 따른 공시 확인을 유지.
- `public/data/forecast_feed.json`: 같은 지표를 연결하고, 남아 있던 latest의11월 기준일·현재월과 이전 시장 방향 설명을 수정. 1월 산정 중·미확인 단계/금액 유지. 공시·아카이브 원본 불변.
- `public/forecast.html`, `public/news.html`: 새 스크립트·정적 본문/구조화 데이터 동기화. 공유 스크립트를 읽는 기존13개 HTML 캐시 버전 변경. URL·canonical·디자인 유지.
- `scripts/verify_dec02.cjs`: 기존 검증을 오늘의 값·동일 계약 비교·피드 시점·과거 기사 보존 확인으로 확장.

## 검증

최종 완료: 2026-12-02T00:22:36.788Z. [검증 기록](docs/review-evidence/20261202-market-verification.json).

- 기존 통합 검증 `node scripts/verify_release.cjs`: **15/15 통과**. native **132/132**, static/data/service-data/URL/제휴 연결/platform/홈 적용월·상호작용/news-loading/graph-notices/locale-period/planner/calculator/SEO.
- 일일 검증 `node scripts/verify_dec02.cjs`: **6페이지 × 6언어 × 2화면 = 72개 조합 통과**, 12.5초 후 화면/데이터 되돌림 없음, 콘솔·페이지 오류 및 로컬 자원404 없음.
- 과거 **63개 스냅샷**, **224개 기사**, 기존 환산율·공시·아카이브 동일성 확인. 새 스냅샷1개·기사4건 추가.
- 그래프: 9개 항공사·6개 언어·9개 통화, 표/차트/툴팁, 320px 및 모바일, RS5그룹, LJ·TW·YP 미공시 빈값, OZ12/16~17 경계 통과.
- 정적13페이지 본문·FAQ·SEO 구조화 데이터 모두 동기화. 변경 화면을 데스크톱/모바일로 직접 육안 확인. 확장 표의 요소 전체 캡처에는 sticky navigation이 겹쳐 보일 수 있으므로 실제 viewport 캡처도 별도로 확인.
- 검증 시작/종료 및 일일 검증의 sourceDigest 일치: `55835031b02de53f9a47c149f3f8fac90e63ccd875499bce14af9a93db2974a8`. 검증 중 소스 변경 없음.
- 증거 폴더: `artifacts/review-verification/2026-12-02T00-14-32-318Z`, `artifacts/review-verification/market-dec02/verification`.
- `git diff --check` 통과. HEAD 유지, 커밋·푸시·배포 없음.

커밋·푸시·운영 배포는 실행하지 않는다. 로컬 정적 검증은 외부 실거래·제휴 전환·광고 승인을 의미하지 않는다.
