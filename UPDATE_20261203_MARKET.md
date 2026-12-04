# 2026-12-03 아침 시장·공시 점검

## 실행 1 — 자료 기준 2026-12-03 09:00 KST

시작 HEAD `042d61223d2b043f007e4fcc8d4cc29799d685b4` (`add 20261201 news and forecast`). **12/2 작업 20개 경로가 미커밋 상태**여서 시작 파일·해시를 `artifacts/review-verification/market-dec03/start-files`, `start.json`에 보존하고 그 위에 추가했다. 저장소·상위 지침 검색, 최신 보고서와 `docs/ops/monthly-surcharge-update-runbook.md`를 확인했다. 현재 적용은 **2026년 12월**, 전망은 **2027년 1월 국제선**이다.

자료 수신은 기준시각 이후이므로 관측일·발표일·수신시각을 구분했다. IMO 목록과 Singapore 민간평가의 정확한 최초 공개/수정시각은 미제공으로, 09시 이전 동일 버전이 공개됐는지는 확정하지 않는다. [출처·수신·해시 기록](docs/review-evidence/20261203-market-sources.json)에 직접 접근 결과, 웹 원문 확인, 미반영 사유를 남겼다.

## 새로 반영한 시장 자료

| 항목 | 관측값·단위 | 발표·가격 성격·출처 |
|---|---|---|
| USD/KRW | **12/2 15:30, 1,326.2원**, 전 거래일 +0.1원 | [연합뉴스](https://www.yna.co.kr/view/AKR20261202141400002) 12/2 15:35 KST. [조선비즈](https://biz.chosun.com/policy/policy_sub/2026/12/02/VL3P3XK6S5GHZBQ7WICHKKRFIU/) 15:35 게시·15:44 수정으로 교차 확인. 서울 주간 종가이며 항공사 산정평균·사이트 환산율 아님 |
| Brent / WTI | **12/2 정산 95.33 / 86.99 USD/bbl**, +0.54 / +0.58 | [PFL 원문](https://pflpetroleum.com/reports/petroleum-daily-report-12-2-2026/) 12/2판, Last-Modified21:56:46 UTC. 최초 게시 시각 미제공. **Brent 2027년2월물 / WTI 2027년1월물** |
| Singapore Jet | **12/1, 135.96 USD/bbl**, +0.97(원문 +0.7%) | [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob) 민간 FOB 참고평가, 신뢰도 low. 범위134.79~136.54는 평가범위. 직접403·웹 원문 전체 확인. 정확한 공개시각 미제공 |
| EIA 항공유 재고 | **11/27 종료 주간 45.431백만 배럴**, 직전43.204 대비 **+2.227백만 배럴** | **12/2 발표**, [공식 보관 CSV Table6](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_02/download/table6.csv), Last-Modified17:10:31 UTC. [공식 시계열](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=WKJSTUS1&f=W)의45,431/43,204천 배럴과 대조. 미국 등유형 항공유 재고, 다음 발표12/9 |
| IMO | **12/2 기준 누계150건·선원 사망26명** | [공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx). 추가 행은 **11/22 GM2(IMO9194660), 11/26 PACIFIC ARCHER(IMO9222510)** 손상. 12/2 발생사고나 호르무즈만의 공격 수 아님 |
| Windward | **12/1 18:00~12/2 18:00 UTC**, 통항9건(입항3·출항6), AIS6·dark3 | [원문](https://insights.windward.ai/) Last-Modified12/2 20:27:20 UTC. dark3건은 출항. 전일과 총9건은 같지만 관측구간·방향이 다른 새 관측. 전체 원유 물동량·안전 보장 아님 |

원유는 [Schneider 선물표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx)의 해당 계약 **Close**를 대조했다. 다음 세션 Last와 만기된 1월 Brent95.66은 오늘 값에 사용하지 않았다. Brent 약+0.57%·WTI 약+0.67%는 같은 계약의 전일 정산값과 변동액으로 **직접 계산한 변화율**이며 원문 발표 백분율로 표시하지 않았다.

EIA 재고는 미국의 물량 통계다. Singapore MOPS 가격·공식 산정평균이나 1월 한국 항공권 인하 확정 근거로 사용하지 않는다. 실패한 EIA 현재 CSV 경로404 대신 공식 발표 보관 페이지에서 연결된12/2 CSV200을 확인했다.

**유지한 관측:** [IATA/Platts 공식 이미지](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)를 새 수신·육안 대조했다. **11/27 종료 주간 세계142.29(−8.1%), 아시아·오세아니아136.41(−6.0%) USD/bbl**. 이미지 해시가 전일과 같고 Last-Modified는11/30이므로 관측일을 유지하고 새 기사로 중복 생성하지 않았다.

## 항공사 공시 재확인

신규 국제선 요율 변경은 확인하지 못했다. 오늘의 재확인과 기존 공시 확인일을 구분하고, 금액·원통화·노선 조건·아카이브는 유지했다.

| 항공사 | 재확인 범위·조건 |
|---|---|
| [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | 웹 원문 12월 한국발 편도9구간 KRW50,800/69,500/97,500/120,200/169,600/172,200/231,000/336,400/377,800. 12/1~31 발권. 직접 앱 껍데기 응답은 근거 제외. 오래된 표 캡션과 12월 제목·열의 충돌 기록 유지 |
| [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020) | 한국발 편도9구간 KRW57,500~322,400. **12/1~16 발권**, 12/17 이후는 미확인 유지 |
| [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) | 직접403으로 오늘 전체 표 재검증 불가. 기존 검증값·날짜 유지 |
| [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | 12/1~31 발권·최초 출발지·편도. USD34/50/81/88의 원문4구간, 추가5구간은null 유지 |
| [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) | 원문·표 이미지 새 수신 및 육안 대조, USD40/51/61/73/82/95와 목적지 그룹 유지 |
| [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | 12/1~31 발권·한국발 편도 KRW40,100/69,600/86,900/112,400/121,700/미제시/272,900. 6군 대시를0으로 추정하지 않음 |
| [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | 공식 읽기 전용 JSON 요청code0000. USD40/51/61/73/82/95와 출발지 예외·원문 해시 동일 |
| [YP](https://www.airpremia.com/a/en/customer/notice/821) | 직접403·웹 원문 전체 확인. USD45/59/99/173/218/273, **12/1~31 결제일 기준**, 당일환율 적용과 비연속 거리 구간 유지 |
| [RS](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=90302) | 원문·표 이미지 새 수신 및 육안 대조. 12/1~31 발권 KRW64,200/73,600/91,000/104,400/112,400, 목적지5그룹·11월 비교값 동일. 편도/왕복 원문 명시 미확인, 거리 계산기 임의 연결 없음 |

## 미확인·미반영 범위

- **1월 국제선** 공식 MOPS 산정평균·평균환율·단계·금액은 미확인. 공식 평균·확률·절감액을 추정하지 않았다. Singapore 달력월 평균·MTD·strip·선도 가격은 공식 산정평균에서 제외했다.
- 검색에서 [KE 1월 국내선 공지](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2701-domfuel)가 발견됐으나 전체 원문 열기와 정확한 공개시각 확인이 불가했다. 검색 결과의 국내선 VAT 포함 편도20,900원은 국제선 표·전망에 반영하지 않았다. 따라서 ‘1월 여객 공시가 전혀 없다’고 단정하지 않고 **국제선 미확인**으로 범위를 명시했다. 화물12/16~1/15 MYC(KRW/kg) 안내도 여객 자료에서 제외했다.
- [UKMTO229-26 공식 PDF](https://www.ukmto.org/-/media/ukmto/products/20261202-ukmto_warning_229-26.pdf?rev=4159e6c35bbe467b90e52e4bd0b3401d)의 검색 색인과 Windward에서12/2 LNG선 피격 보고를 찾았으나 PDF직접403·웹열기 실패. 사건시각·피해는 미확인이고 Windward도 독립 확인하지 못했다고 명시한다. 새 독립 확인 사건·사상자 수로 합산하지 않았다. 다운로드된403 응답은 PDF 증거로 취급하지 않는다.
- PFL에 인용된 이란 측 유조선 기뢰 주장은 가격 정보와 분리했다. 독립 확인 사건으로 기사화하거나 IMO 누계에 더하지 않았다.
- IMO 목록의 정확한 수정시각이 없어 `imoLatestConfirmedIncidentsAtCutoff`, `imoLatestFatalitiesAtCutoff`는null이다. 목록 기준일과 실제 사건일·수신시각을 표시했다.
- [OPEC11/29 장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html), [7개국 성명](https://www.opec.org/pr-detail/623-29-november-2026.html), [11/30 EU 대화](https://www.opec.org/pr-detail/2065629-30-november-2026.html)를 재조회했다. 새 수치 생산목표는 확인하지 못했다. 서버12/2 수정일을 정책 발표일로 바꾸지 않았다. IEA 직접403으로 새 사실은 추가하지 않았다.

## 사이트 변경

- `public/_shared.js`: 12/3 시장 스냅샷 추가. 관측일·공개시각·확인시각·가격 성격과 EIA 단위/발표 주기 구분. 기존 스냅샷·RATES 보존.
- `public/market-dec03.js`: 6개 언어 지표·FAQ·요약 및 기사5건(환율·원유·Singapore항공유·해상관측·EIA재고) 추가. 1월 전망의 결론 우선 안내와 접힌 근거 구조 유지.
- `public/data/forecast_feed.json`: 동일 지표·기준시각 연결. 항공사 공시·과거 아카이브 및 1월 미확인 단계·금액 보존.
- `public/forecast.html`, `public/news.html`: 새 스크립트 연결, 정적 본문·FAQ·구조화 데이터 동기화. 공유 파일을 쓰는 기존13개 HTML 캐시 버전 갱신. URL·canonical 유지.
- `scripts/verify_dec03.cjs`: 오늘 값·관측창·과거 기사/스냅샷·공시 보존과 지연 후 화면 안정성 확인.

## 검증

최종 완료: 2026-12-03T00:17:09.181Z. [검증 기록](docs/review-evidence/20261203-market-verification.json).

- 기존 통합 검증 `node scripts/verify_release.cjs`: **15/15 통과**. native **132/132**, static/data/service-data/URL/제휴 연결/platform/홈 적용월·상호작용/news-loading/graph-notices/locale-period/planner/calculator/SEO.
- 일일 검증 `node scripts/verify_dec03.cjs`: **6페이지 × 6언어 × 2화면 = 72개 조합 통과**. 12.5초 후 화면/데이터 되돌림, 콘솔·페이지 오류, 로컬 자원404 없음.
- 과거 **64개 스냅샷·228개 기사**와 기존 환산율·공시·아카이브 동일성 확인. 스냅샷1개·기사5건 추가. 12/2 신규 스크립트·검증 스크립트·보고서·증거2개 파일의 원본 해시도 동일.
- 그래프9개 항공사·6언어·9통화, 표/차트/툴팁, 320px 및 모바일, RS5그룹과 LJ·TW·YP 빈값, OZ12/16~17 경계를 기존 검증으로 확인.
- 정적13페이지 본문·FAQ·SEO 구조화 데이터 동기화. 전망 첫 안내·펼친 시장표·에어서울 표를 모바일/데스크톱에서 육안 확인. 긴 요소 전체 캡처의 고정 메뉴 겹침은 실제 viewport 캡처와 구분.
- 통합 검증 시작/종료·일일 검증·최종 sourceDigest 일치: `c5d5f8871df24946e904d57a545e3c6a3315f2a00bc294f25faed1de6a1b8620`. 검증 중 소스 변경 없음.
- 증거 폴더: `artifacts/review-verification/2026-12-03T00-09-57-581Z`, `artifacts/review-verification/market-dec03/verification`.
- `git diff --check` 통과. HEAD 유지. 커밋·푸시·운영 배포 없음. 로컬 검증은 실제 제휴 전환·광고 승인·운영 반영을 보장하지 않는다.
