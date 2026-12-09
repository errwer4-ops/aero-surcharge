# 2026-12-07 아침 시장·공시 및 수익화 점검

## 실행 1 — 자료 기준 2026-12-07 09:00 KST

시작 HEAD `0bbb2decf7f6bf763bc52f6ee246ca4ccfa29617`. 미커밋 변경은 12/4 배포 완료를 기록한 `UPDATE_20261204_MARKET.md` 9줄뿐이었으며 그대로 보존했다. 저장소/상위 AGENTS 검색, 최신 보고서, 월별 공시 운영 문서와 수익화 위임 문서를 읽었다. 시작 파일·해시는 `artifacts/review-verification/market-dec07/start.json` 및 `start-files`에 보관했다.

적용 월은 **2026년 12월**, 전망은 **2027년 1월 국제선**이다. 모든 아래 관측값과 출처를 오늘 다시 조회했다. 수신은 09시 이후이며 수신 시각과 발표·관측 시각을 구분했다. [출처·HTTP·해시·한계 기록](docs/review-evidence/20261207-market-sources.json).

## 시장 변경과 유지

| 항목 | 확인값과 시점 | 성격·출처 |
|---|---|---|
| USD/KRW | **1,322.7원**, 12/4 15:30 서울 기준 | [연합뉴스 12/4 15:35](https://www.yna.co.kr/view/AKR20261204125200002). 전일 [1,321.3원 원문](https://www.yna.co.kr/view/AKR20261203145800002)도 재조회. +1.4원은 두 기준값의 계산 차이. 장중·야간·항공사 산정평균·사이트 환산율과 구분 |
| Brent / WTI | **91.63 / 83.15 USD/bbl**, 12/4 정산. 변동 −1.31/−1.21, 원문 −1.4%/−1.43% | [PFL 12/4](https://pflpetroleum.com/reports/petroleum-daily-report-12-4-2026/). [계약별 표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx)의 Brent2027년2월 Close91.63, WTI2027년1월 Previous83.15로 대조. 다음 세션 Last83.05를 정산으로 사용하지 않음. 거래소 원정산 파일은 미확보 |
| Singapore Jet | **131.71 USD/bbl**, 12/4 평가, −5.76(−4.2%) | [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob) 원문에서 직전12/3 137.47도 확인. 범위130.73~132.30, confidence low. **민간 FOB 참고평가**, 공식 MOPS·기간평균·체결 종가 아님. 직접 요청403, 웹 원문 확인. 정확한 공개시각 미제공으로 09시 이전 같은 버전 공개 여부 미확인 |
| IATA | 11/27 종료 주간 세계142.29(−8.1%), 아시아·오세아니아136.41(−6.0%) USD/bbl 유지 | [공식 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg) 새 다운로드·육안 확인. Last-Modified11/30 09:20:16UTC. 최신 확인일을 관측 주간으로 바꾸지 않음 |
| IMO | 12/3 기준 누계151건·선원 사망26명 유지 | [공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx) 새 조회. 새 사고 추가 없음. 최신 등재12/2 GLASGOW 손상. 정확한 수정시각 미제공; 별도 엄격한 기준시각 필드는 null 유지 |
| Windward | **10건**, 입항4·출항6, AIS1·dark9 | [12/4판](https://insights.windward.ai/), 관측12/3 18:00~12/4 18:00UTC. Last-Modified12/4 22:05:25UTC. 관측 선박 수이며 전체 원유 물동량·안전 보장 아님 |
| EIA 항공유 재고 | 11/27 주간45.431백만 배럴, 직전43.204 대비+2.227 유지 | [12/2 발표 공식 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_02/download/table6.csv) 새 조회. 미국 등유형 항공유 재고. 짧은 latest URL404는 데이터로 사용하지 않음 |

[General Index의 12/4 분석](https://www.general-index.com/analytics-posts/november-pricing-analysis-asia-middle-distillates)을 신규 참고 기사로 추가했다. 11월 아시아 항공유 약세와 중동·한국 수출 증가를 설명하는 평가기관의 해석이다. 이 기관의 평가와 CommodityScope·Platts 수치를 합치거나 공식 MOPS 평균으로 사용하지 않았다.

OPEC [11/29 장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html), [해상 공급안전 성명](https://www.opec.org/pr-detail/623-29-november-2026.html), [12/1 IEA–IEF–OPEC 워크숍](https://www.opec.org/pr-detail/631-1-december-2026.html)을 새 조회했다. 새로운 수치 생산목표를 확인하지 못했다. 워크숍을 증산·감산 결정으로 바꾸지 않았다. UKMTO 직접403·웹 동적 목록0 reports, IEA403은 자료 접근 한계이며 사고0건·새 전망 없음의 증거가 아니다. PFL의 공격 주체 서술과 Windward의 기뢰 주장/선박 화재 해석을 독립 확인된 신규 사고나 원유 공급 중단으로 반영하지 않았다.

## 항공사 공시

- KE: 공식 웹 본문으로 12/1~31 발권·한국 출발·편도·KRW9개 구간 재확인. 직접HTTP200 응답은 JS 셸이므로 단순 상태코드만으로 확인하지 않았다.
- OZ: 12/1~16 발권·편도·KRW9개 구간 재확인. 12/17 이후는 이 표로 확대하지 않는다.
- LJ: 항공사 GDS 공지의 발권12/1~31·편도·USD34/50/81/88 재확인. 없는5번째 구간은 빈값 유지.
- ZE: 항공사 GDS 공지와 새로 받은 표 이미지를 육안 확인. 발권12/1~31·1인편도·USD40/51/61/73/82/95 유지.
- TW: 공식 공지의 발권12/1~31·편도·KRW40,100/69,600/86,900/112,400/121,700/미공시/272,900 유지. 6군 대시는0원으로 바꾸지 않음.
- RS: 항공사 GDS 공지와 표 이미지 재확인. 5개 목적지 그룹, KRW64,200/73,600/91,000/104,400/112,400, 12/1~31 발권. 원문 편도/왕복 명시 없음과 거리 계산 연결 제한 유지.
- 7C: 공식 noticeDetail 응답의12월·한국 출발·편도·발권 기준을 재확인. 기존 금액·노선 유지.
- BX: 공식 원문 직접403, 웹 접근 실패. 기존 검증값·관측일 보존.
- YP: 직접403, 한국어 웹 페이지는12월 공지 제목만 반환. 새 금액 검증 완료로 처리하지 않음. 기존 결제일 기준·구간 및 검증일 보존.

1월 국제선은 KE/OZ 및 일반 검색, 7C·항공사 GDS·TW·BX 검색에서 새 확정 공시를 확인하지 못했다. KE·7C 1월 **국내선** 안내와 화물·운송업체 공지는 국제선 여객에 반영하지 않았다. 공식 MOPS 산정평균·평균환율·단계·금액은 미확인으로 유지한다.

## 수익화 개선 1건

- 관측 문제: 뉴스 제휴 설명과 공식 안내 보조 문구가 `11월 공시…12월 금액 미확정`으로 남아 있었다. 원인은 현재 release가 11/4의 `bookingDescription`·`officialDesc`·surface 번역을 이어받는 것이었다.
- 변경: 6개 언어로 공식 적용기간·통화·노선 확인 후 같은 여정의 항공권 총액·수하물·변경·환불 조건을 비교하도록 수정했다. 월별 단정과 오래된 미확정 안내를 제거하고 정적 HTML도 맞췄다.
- 가설: 공시와 모순되는 안내를 없애 발권 판단의 혼란을 줄인다. 실제 제휴 주문·확정 수수료가 성공 지표이며 문구 수정 자체를 수익 성과로 주장하지 않는다.
- 제휴 URL·식별자·목적지·동의·광고 비활성 상태·화면 디자인 유지. 지연/언어 전환과 과거 문구 강제 삽입 후 복구를 검증한다.
- LinkPrice는 오늘 로그인 화면으로 이동해12/4~6 실적을 조회하지 못했다. **미확인, 0 아님**. 기존28일 집계를 최신값처럼 재사용하지 않았다. GA4/Search Console 실적도 미확인이다. 비공개 상태 기록은 Git 제외된 `artifacts/review-verification/market-dec07/revenue-status.json`에 보관했다.

## 수정·검증·배포

- `_shared.js`에 날짜별 스냅샷 추가, `market-dec07.js`에 신규5개 기사와6개 언어 시장 설명·FAQ·제휴 안내 추가. 이전 기사·스냅샷·공시·환산율을 보존한다.
- `forecast_feed.json`, news/forecast 정적 본문·구조화 데이터 동기화. 공통 파일을 읽는13개 HTML의 캐시 버전을 갱신한다.
- `scripts/verify_dec07.cjs`는 날짜별 수치·과거 자료 보존·6페이지×6언어×2화면·지연 안정성과 오래된 제휴 문구 복구를 확인한다.
- 최종 검증 및 배포 결과는 아래에 추가한다. 한시적 위임 기간 내이므로 통과 시 관련 파일만 커밋·일반 push 후 실제 aero-surcharge.com을 확인한다.

### 추가 SEO 정합성 수정

- 최종 diff 검토에서 전망 BreadcrumbList의 headline이 2026년 10월로 남아 있음을 발견했다. 기존 전망 구조화 데이터 동기화에 BreadcrumbList를 포함해 현재 화면 제목·언어·설명과 일치시켰다. URL과 경로 항목은 유지한다. 정적 HTML도 갱신했다.
- 일일 검사에 6개 언어별 화면 제목/구조화 데이터 일치와 지연 후 스키마 안정성 검증을 추가했다. 새 검사의 비교 기준은 내부 원본 팩 제목이 아닌 실제 여행자용 화면 h1이다.

### 최종 로컬 검증

- 첫 release 실행은 홈페이지 정적 시장 기준일(12/4)과 동적 표시(12/7)의 차이를 검출했다. statusText의 시장 기준일만 동기화하고 전체 release 및 일일 검사를 다시 실행했다.
- 최종 release 15개 검사 전부 통과, 일일 72개 화면 조합 통과. 기사 238개·과거 스냅샷 66개·공시와 환산율 보존, 신규 기사 5개. 12.5초 지연 안정성과 오래된 제휴 안내 복구 확인.
- 모바일 390px·데스크톱 1440px의 뉴스/전망 화면과 제휴 안내를 확인했다. 6개 언어 전환과 가로 넘침 없음, 페이지 오류 없음. 외부 요청을 차단하고 제휴 클릭을 발생시키지 않았다.
- 최종 소스 SHA256: `1ae4aacc796e8f489a832806af8b4bdb7c4cbd39ff62c25029561502cbe612de`. 공개 검증 요약: `docs/review-evidence/20261207-market-verification.json`.
- 사용자가 로그인 완료를 알린 뒤 연결된 Chrome의 링크프라이스를 새로고침했지만 로그인 화면이 유지됐다. 보고서·확정 수수료 조회 성공으로 처리하지 않았다.

### 커밋·푸시와 배포 진행

- 커밋 `eb70dfff188cc5c77cb4d914ae157cb84403345d`: `add 20261207 news and forecast`. main 일반 push 완료. 비공개 계정 실적이나 원본 다운로드는 포함하지 않았다.
- Vercel에서 같은 커밋의 aero-v36 중복 빌드가 먼저 실행되어 운영 aero-surcharge가 대기 중이었다. 이번 aero-v36 빌드 `GjaiVD9tudQgiPkHW6RA8MUmStm4`만 취소했고, 실제 운영 프로젝트 `GVTXRfTeJyGmCKoGmqambWHBWZ9M`의 Building 진입을 확인했다. 프로젝트 설정·요금제·도메인·기존 배포는 변경하지 않았다.
- 운영 확인 대상: https://vercel.com/errwer4-8344s-projects/aero-surcharge/GVTXRfTeJyGmCKoGmqambWHBWZ9M 및 https://aero-surcharge.com . 최종 결과는 아래에 기록한다.

### 운영 검증 완료

- 2026-12-07T00:41:40.926Z에 실제 운영 프로젝트의 GitHub Vercel 상태 success를 확인했다. aero-v36 failure 표시는 이번 중복 빌드 취소 결과이며 운영 실패가 아니다.
- 실제 aero-surcharge.com의 변경된 공개 파일 17개가 HTTP200이며 로컬과 정규화 SHA256이 모두 일치했다. BOM을 보존한 비교다.
- 운영 뉴스/전망 6개 언어 12회 확인, 390px/1440px 화면 검증 통과. 최신 시장 기준일, 제휴 문구, 화면 제목과 구조화 데이터 일치, 페이지 오류 없음. 외부 제휴 요청을 차단해 자체 클릭을 만들지 않았다.
- 배포 증빙: artifacts/review-verification/market-dec07/deployment-receipt.json, production-files.json, verification/live-visual-verification.json. 이 배포 후 영수증은 로컬 보고서에 추가했으며 별도 재배포를 유발하는 커밋은 하지 않았다.
- 링크프라이스 실적 주소 직접 이동도 로그인 화면으로 리디렉션됐다. 현재 연결된 Chrome에서 사용자 재로그인이 필요하며 수익 성과는 미확인이다.
