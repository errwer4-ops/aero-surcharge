# 2026-12-04 아침 시장·공시 점검

## 실행 1 — 자료 기준 2026-12-04 09:00 KST

시작 HEAD `042d61223d2b043f007e4fcc8d4cc29799d685b4` (`add 20261201 news and forecast`). 12/2·12/3 작업이 미커밋 상태여서 기존 변경을 보존하고 추가했다. 저장소·상위 AGENTS 검색, 최신 보고서와 `docs/ops/monthly-surcharge-update-runbook.md` 확인. 시작 상태·파일 해시는 `artifacts/review-verification/market-dec04/start.json`, 원본은 `start-files`에 저장했다. 현재 적용 **2026년 12월**, 전망 **2027년 1월 국제선**을 유지한다.

모든 아래 자료는 오늘 새로 조회했다. 자료 수신은 기준시각 이후이며 관측일·발표일·수신시각을 구분했다. IMO·민간 Singapore 평가의 정확한 최초 공개/수정시각이 없어 09시 이전 동일 버전의 공개 여부는 확정하지 않는다. [출처·HTTP·해시·검증 한계](docs/review-evidence/20261204-market-sources.json)를 별도 기록했다. 자동 수집기의 과거 URL 응답이나 실패값은 최신 사실로 사용하지 않았다.

## 검증된 변경

| 자료 | 새 확인값 | 관측·발표·성격 |
|---|---|---|
| USD/KRW | **1,321.3원, −4.9원** | **12/3 15:30 서울 기준가**. [연합뉴스 속보](https://www.yna.co.kr/view/AKR20261203145800002) 15:38 게시, [종합 원문](https://www.yna.co.kr/view/AKR20261203150700002) 15:53로 대조. 장중 저점1,318.5원·야간 종가·항공사 평균환율과 구분 |
| Brent / WTI | **92.94 / 84.36 USD/bbl**, −2.39 / −2.63 | **12/3 정산, Brent2027년2월물 / WTI2027년1월물**. [PFL12/3 원문](https://pflpetroleum.com/reports/petroleum-daily-report-12-3-2026/), Last-Modified20:55:36 UTC. 원문 변화율−2.5%/−3.0%. 최초 게시 시각은 미제공 |
| Singapore Jet | **140.09 USD/bbl**, +4.13(원문+3.0%) | **12/2 민간 FOB 평가**, 범위139.48~140.70·신뢰도low. [CommodityScope 원문](https://commodityscope.com/markets/jet-singapore-fob) 웹 전체 확인·직접403. 정확한 공개시각 미제공. 공식 MOPS·기간평균·체결 종가 아님 |
| IMO | **12/3 기준 누계151건·선원 사망26명** | [IMO 공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx)에 **12/2 GLASGOW(IMO9687021), 호르무즈, 손상** 추가. 12/3 발생사고로 바꾸지 않고 무기·책임 주체를 추정하지 않음 |
| Windward | **11건, 입항6·출항5, AIS2·dark9** | [12/3판](https://insights.windward.ai/), 관측창 **12/2 18:00~12/3 18:00 UTC**, Last-Modified12/3 21:59:01 UTC. 입항AIS1/dark5·출항AIS1/dark4. 전체 원유 물동량·안전 보장 아님 |
| Singapore 중간유분 재고 | **12/2 종료 주간862만 배럴, +4%**, 항공유·등유 순수출−31% | [Reuters 원문 재게시](https://energynews.oedigital.com/jet-fuel/2026/12/03/singapore-oil-product-stocks-jump-to-6month-highs), 12/3 04:27 AM 표기·시간대 미제공. Enterprise Singapore 자료를 인용한 보도이며 **공식 원시 데이터는 미확보**. 중간유분은 항공유만의 재고가 아니며 순수출 감소를 수요 감소로 단정하지 않음 |

원유 계약은 [Schneider 원문 표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx)의 Feb27 Brent **Close92.94 / Previous95.33**, Jan27 WTI **Close84.36**로 대조했다. WTI 표의 다음 세션 Change0.00을 일간 변화로 사용하지 않았고, PFL의 같은 계약 정산 변동−2.63을 사용했다. 거래소 원정산 파일 자체는 확보하지 못했다. PFL의 이란 측 유조선 기뢰·폭발 서술은 독립 확인 사실이나 IMO 추가 사고로 합산하지 않았다.

민간 항공유 평가는 상승한 반면 원유·환율은 하락했다. 이 차이를 그대로 설명하며 1월 인하 확정·확률·절감액을 만들지 않았다. 싱가포르 재고 보도의 총 석유제품42.74백만 배럴은 중간유분8.62백만과 구분해 공통 데이터에 저장했다.

## 최신 여부를 다시 확인하고 유지한 자료

- [IATA/Platts 공식 표 이미지](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg): 오늘 새 수신·육안 확인, 전일 해시 동일. **11/27 종료 주간 세계142.29(−8.1%), 아시아·오세아니아136.41(−6.0%) USD/bbl**. 관측일을 오늘로 바꾸지 않았다.
- [EIA12/2 발표 보관 Table6](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_02/download/table6.csv): 새 HTTP200 응답으로 **11/27 주간 항공유 재고45.431백만 배럴, 이전43.204, 증가2.227** 대조. 11/25 과거 CSV·현재경로404 응답은 제외. 시계열 교차 검증은 어제의 확인일을 보존했다. 미국 재고는 Singapore 가격이 아니다.
- [OPEC11/29 장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html), [7개국 성명](https://www.opec.org/pr-detail/623-29-november-2026.html), [11/30 EU 대화](https://www.opec.org/pr-detail/2065629-30-november-2026.html) 재조회. [12/1 IEA–IEF–OPEC 워크숍](https://www.opec.org/pr-detail/631-1-december-2026.html) 원문도 확인했다. 변동성·선도곡선·투자 논의이며 새 수치 생산목표 발표가 아니다. 관측·행사 날짜를 유지하고 중복 기사를 생성하지 않았다.

## 항공사 재확인

아래는 오늘의 확인 범위다. **기존 금액·공시 확인일·환산율·노선 그룹은 변경하지 않았다.** 기존 월별 아카이브도 보존했다.

| 항공사 | 확인 결과 |
|---|---|
| [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | 웹 원문 12/1~31 발권·한국발 편도9구간 KRW50,800/69,500/97,500/120,200/169,600/172,200/231,000/336,400/377,800. 직접 앱 껍데기 제외. 과거 표 캡션과12월 제목·열의 충돌 한계 유지 |
| [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020) | 한국발 편도9구간 KRW57,500/84,300/111,000/137,800/164,600/190,000/216,700/270,300/322,400. **12/1~16 발권**, 12/17 이후 통합항공사 금액 미확인 유지 |
| [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) | 직접403·웹 열기 실패. 오늘 전체 표 재검증 불가. 기존값·검증일 유지 |
| [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | 12/1~31 발권, 최초 출발지·편도. USD34/50/81/88의4구간, 추가 구간 추정 없음 |
| [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) | 원문과 표 이미지 새 수신·육안 확인. USD40/51/61/73/82/95 및 노선 그룹 동일 |
| [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | 12/1~31 발권·편도. KRW40,100/69,600/86,900/112,400/121,700/미제시/272,900. 6군 대시는null 보존 |
| [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | 공식 읽기 전용 JSON 응답code0000 전체 대조. 12월 USD40/51/61/73/82/95·노선별 출발지 예외·편도/발권 기준 동일 |
| [YP](https://www.airpremia.com/a/en/customer/notice/821) | 직접403·웹 전체 원문 확인. USD45/59/99/173/218/273, **12/1~31 결제일**, 발권일 환율 적용. 원문 게시11/24 15:00:34 KST. 비연속 거리 구간 유지 |
| [RS](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=90302) | 원문·표 이미지 새 수신·육안 확인. 12/1~31 발권 KRW64,200/73,600/91,000/104,400/112,400, 목적지5그룹·11월 비교값 동일. 편도/왕복 명시 미확인, 거리 계산기 임의 연결 없음 |

일반 검색과 KE·OZ·YP·TW·7C·BX·한진세이버 공시 검색에서 새 **1월 국제선** 요율을 확인하지 못했다. 자체 사이트 검색 결과는 순환 출처라 제외했다. 국내선·화물 공지는 국제선 여객 확정 자료로 사용하지 않았다. 1월 국제선 공식 MOPS 평균·기간 평균환율·단계·금액은null/미확인 유지.

## 접근·해석 한계

- IMO의 정확한 수정시각과 민간 항공유 평가의 최초 공개시각이 미제공이다. 엄격한 기준시각 IMO 건수·사망자 필드는null 유지하며, 화면에 목록 기준일과 한계를 표시했다.
- UKMTO229-26 PDF 직접403, IEA 직접403. 실패 응답을 공식 새 자료로 반영하지 않았다. IMO의 GLASGOW 손상 등재는 확인했으나 이를 기뢰 피격·가해자 확인과 동일시하지 않는다.
- Reuters 재게시에서 확인한 Singapore 재고는 보도 기반 참고 정보다. 공식 원자료 확보 여부를 별도 표시했고 MOPS 산정평균이나 1월 단계 계산에 넣지 않았다.
- IATA 주간 평균, 민간 일별 FOB 평가, EIA 미국 재고, Singapore 중간유분 재고, 원유 선물 정산, 서울 환율 기준가를 각각 구분했다.

## 수정 파일

- `public/_shared.js`: 12/4 스냅샷·출처 메타데이터 추가, 이전 스냅샷 보존.
- `public/market-dec04.js`: 6개 언어 지표·요약·FAQ, 기사5건(환율·원유·민간 항공유·해상·Singapore 재고). 기존 결론 우선 전망 구조 유지.
- `public/data/forecast_feed.json`: 동일 관측·전망 상태 연결, 공시·아카이브·환산율 보존.
- `public/forecast.html`, `public/news.html`: 새 스크립트와 정적 본문·FAQ·구조화 데이터 동기화. 공유 파일을 쓰는13개 HTML의 캐시 버전 갱신. 디자인·URL·canonical 유지.
- `scripts/verify_dec04.cjs`: 오늘 값·과거 기록·6개 언어·화면 크기·지연 안정성 확인.

## 검증

최종 완료: 2026-12-04T00:19:23.539Z. [검증 기록](docs/review-evidence/20261204-market-verification.json).

- `node scripts/verify_release.cjs`: **15/15 통과**. native **132/132**, static/data/service-data/URL/제휴 연결/platform/홈 적용월·상호작용/news-loading/graph-notices/locale-period/planner/calculator/SEO.
- `node scripts/verify_dec04.cjs`: **6페이지 × 6언어 × 2화면 = 72개 조합 통과**. 12.5초 후 데이터·화면 되돌림 없음, 콘솔·페이지 오류 및 로컬 자원404 없음.
- 과거 **65개 스냅샷·233개 기사**, 환산율·공시·아카이브 동일성 확인. 새 스냅샷1개·기사5건 추가. 12/2·12/3 신규 보고서·스크립트·증거10개 파일의 원본 해시도 동일.
- 그래프9개 항공사·6언어·9통화, 320px·모바일, 표·차트·툴팁, RS5그룹, LJ/TW/YP 미공시 빈값, OZ12/16~17 적용 경계 통과.
- 정적13페이지·FAQ·SEO 구조화 데이터 정합성 통과. 전망 첫 안내·펼친 시장표·에어서울 표·신규 해상/재고 기사를 육안 확인. 초기 뉴스 요소 캡처는 DOM 교체와 겹쳐 한 번 실패했고15초 안정화 후 성공했다. 지연 안정성·뉴스 로딩 검사는 별도 통과.
- 검증 시작/종료·일일 검증·최종 sourceDigest 일치: `d47f7ea6d986edf7d4a39b4a62e286cd94a54a5839df778d2fe26edae0b316b8`. 검증 중 소스 변경 없음.
- 증거 폴더: `artifacts/review-verification/2026-12-04T00-12-03-151Z`, `artifacts/review-verification/market-dec04/verification`.
- `git diff --check` 통과. HEAD 유지, 커밋·푸시·운영 배포 없음. 외부 실거래·제휴 전환·광고 승인은 이 로컬 검증 범위가 아니다.

## 추가 실행 — 한 달 수익화 위임 및 제휴 검색 동선

아침 작업 이후 사용자가 2026-12-04~2027-01-03 한 달간 개선·커밋·푸시·배포를 위임했다. 기존 평일 09시 자동 작업을 갱신하고 만료 후 로컬 작업 범위로 복귀하도록 설정했다. 운영 기준은 `docs/ops/revenue-pilot-20261204.md`에 기록했다. 유료 집행·지출·외부 메시지는 포함하지 않는다.

- 사용자가 로그인한 링크프라이스에서 Aero Surcharge 사이트의 기준 기간 리포트와 마이리얼트립 광고주 승인·커미션 조건을 확인했다. 실적은 실제 보고서로 측정하고 정산 지연을 별도로 고려한다. 비공개 집계는 Git 제외된 `artifacts/review-verification/revenue-pilot-20261204/baseline.json`에 보관했다.
- 공식 광고주 페이지: https://ac.linkprice.net/merchants/cps/myrealtrip/info 및 https://ac.linkprice.net/merchants/cps/myrealtrip/program . 광고주별 현재 조건은 다음 운영에서도 다시 확인해야 한다.
- 링크프라이스의 딥링크 변환기로 생성한 주소를 홈·전망의 항공권 비교 CTA에 반영했다. 기존 제휴 식별자와 각 도메인은 보존했다. 목적지는 공식 마이리얼트립 내비게이션에서 확인한 `https://www.myrealtrip.com/main/flights?routeType=oversea`다. 직접 목적지 방문으로 항공 검색 화면을 확인했으며 추적 링크 자체의 클릭·예약 실적을 만들지 않았다. 공항·날짜 자동 전달은 미지원 상태로 유지한다.
- GA4 클릭과 링크프라이스 실제 실적은 구분한다. Windsor.ai는 계정 미연결 응답이므로 실 방문·검색 유입·버튼별 전환율을 확보했다고 간주하지 않는다. 광고는 계속 비활성 상태다.

### 배포 검증 오류 수정

사용자가 먼저 푸시한 f2be751의 Vercel aero-surcharge 빌드에서 `seo-snapshot`의 news 1개 내용 차이로 실패한 것을 확인했다. 검사 조건을 완화하지 않았다. UTC 및 CPU 6배 감속 환경에서 과거 뉴스 타이머가 `newsKeyVariables`, `newsRelatedLinksBox`의 최신 레이아웃을 덮어쓰는 현상을 재현했다. 15초 대기로도 두 영역 차이가 남았다.

`sep04-update.js`의 기존 최신 화면 동기화 단계가 이 두 영역의 현재 구조·문구·링크를 일관되게 유지하도록 수정했다. DOM 직렬화를 비교해 동일 내용의 반복 변경을 막고, 다국어 인용부호·엔티티로 인한 observer 반복도 방지했다. 정적 뉴스 스냅샷과 캐시 버전을 맞췄다. 최신 데이터 수치·과거 기사·단위·발권 조건은 이 추가 실행에서 바꾸지 않았다.

기존 `verify_news_loading.cjs`에 과거 마크업 강제 덮어쓰기 후 복구와 키보드 초점 유지 회귀 검사를 추가했다. `verify_analytics_privacy.cjs`의 제휴 fixture는 공식 생성 링크와 HTML 엔티티를 반영했다. 최초 전체 검증은 이전 대표 링크를 찾는 fixture에서 실패했고, 수정 후 전체 검증을 새로 시작했다. 최초 실행 결과를 성공 증거로 사용하지 않는다.

최종 검증·배포 결과는 아래에 별도로 기록한다.

### 추가 실행 최종 로컬 검증

- 2026-12-04 10:03 KST 완료: `npm run verify:release` **15/15 통과**, native 132/132. 증거: `artifacts/review-verification/2026-12-04T00-56-08-257Z/summary.json`.
- 시작·종료 sourceDigest 동일: `6cd6a310c5ccad2a74f81df43ed0c307c0c0bea40acef02b991fe1fe02cc2897`. 운영 설정 검토와 `git diff --check` 통과. 광고는 비활성 유지.
- 홈·전망 항공권 CTA 6언어 × 2화면 × 2페이지 = **24개 조합 통과**. 공식 목적지·제휴 식별자·sponsored·가시성·가로 넘침·페이지 오류를 검증하고 모바일/데스크톱 화면을 확인했다. 외부 추적 요청과 제휴 링크 클릭은 실행하지 않았다.
- 다음 확인 항목: 뉴스의 기존 보조 제휴 설명에 11월/12월 미확정 문구가 남아 있다. 현재 공시 카드와 별도인 문구로, 후속 개선에서 정적·동적 번역의 월 의존성을 함께 수정해야 한다. 이번 두 CTA 목적지 변경의 수익 효과는 아직 측정되지 않았다.
- 승인된 한 달 범위로 관련 8개 파일을 커밋·푸시한다. 원격 성공 및 실제 운영 도메인 검증 결과는 완료 후 추가한다.

### 추가 실행 운영 배포 완료 기록 (로컬 후속 기록)

- 커밋 `0bbb2decf7f6bf763bc52f6ee246ca4ccfa29617`: `add 20261204 flight search links and stable news snapshots`. main 일반 push 완료.
- Vercel 실제 운영 프로젝트 **aero-surcharge**, 배포 `A2fpGjqZWwxQYeNRR9ezF3BidCys`: 2026-12-04 **10:11:44 KST Ready / Production Current**. https://vercel.com/errwer4-8344s-projects/aero-surcharge/A2fpGjqZWwxQYeNRR9ezF3BidCys . 도메인 https://aero-surcharge.com 확인. 별도 aero-v36 빌드는 확인 시점 pending이며 운영 완료 판정 근거가 아니다.
- 운영 7개 파일(index/forecast/news/sep04-update/market-dec04/_shared/forecast_feed) HTTP200 및 줄바꿈 정규화 SHA256 일치. 최초 HTML 비교 차이는 Response.text()의 UTF-8 BOM 제거 때문이었으며 원본 응답 바이트 비교로 모두 일치했다. 증거: `artifacts/review-verification/revenue-pilot-20261204/production-files.json`.
- 실제 운영 홈·전망 CTA **24/24 조합 통과**. 6언어·모바일390px·데스크톱1280px, 지연 후 링크·제휴 식별자·sponsored·가시성·페이지 오류·가로 넘침 확인. 외부 요청 차단과 추적 링크 미클릭을 유지했다. 화면도 확인했다. 증거: 같은 폴더 `live-cta-verification.json`, `live-*.png`.
- 오늘 자료와 첫 수익 개선 배포는 완료했다. 실제 구매 전환·확정 수수료 증가를 입증한 것은 아니다. 위 후속 문구 점검과 분석 데이터 접근 한계는 남는다.
- 이 완료 문단은 배포 이후의 로컬 기록이며 위 커밋에 포함되지 않는다. 다음 승인 범위의 작업에 함께 보존한다.
