# 2026-12-10 시장·뉴스·1월 전망 업데이트

## 실행 기준과 보존

- 자료 기준시각: **2026-12-10 09:00 KST**. 08:57 KST에 첫 원문 수집을 진행했고, 사용자 `이어서 진행해` 이후 추가 원문을 대조했다. 관측일·발표일·실제 조회시각을 구분한다. 정확한 최초 공개시각이 없는 민간평가는 그 한계를 표시한다.
- 시작 HEAD/origin/main: `866e85c91571fcf37488b881d63c333d8790e951`. 기존 미커밋 `UPDATE_20261209_MARKET.md`의 로그인·배포 후속 기록을 보존한다. 저장소/상위 AGENTS 없음. 월별 운영 문서와 한 달 수익화 위임 문서를 읽었다.
- 과거 기사 252개, 스냅샷 69개, 12월 공시/아카이브, 사이트 통화 환산율을 유지한다. 신규 시장 기사 5개만 추가한다. 1월은 2027-01이며 공식 산정 평균·단계·금액을 추정해 채우지 않는다.

## 새 자료 및 가격 성격

| 항목 | 검증 내용 | 관측/발표·한계 |
| --- | --- | --- |
| USD/KRW | **1,319.9 KRW/USD, −0.3원** | 12/9 서울 15:30 기준. News1 15:51 보도와 Newsis 대조. 야간·장중·항공사 산정 평균·사이트 환산율과 다름. |
| 원유 | **Brent 2027-02 89.70(−1.05, −1.16%), WTI 2027-01 82.01(−0.28, −0.34%) USD/bbl** | 12/9 선물 정산가. PFL 원문과 Schneider 계약별 Close 대조. WTI 새 세션 Last 82.36 제외. PFL HTTP Last-Modified 12/9 20:44:52 UTC, 최초 발행시각과 구분. 거래소 원시 정산파일은 미확보. |
| Singapore Jet FOB | **12/8 민간평가 125.77 USD/bbl**, 12/7 130.57 대비 −4.80(약 −3.7%, 직접 계산) | CommodityScope 원문 웹 읽기. low 신뢰도, 평가 범위 125.21~126.33. 공식 Platts MOPS·기간 평균·체결 종가가 아님. 정확한 공개시각 미제공, 직접 HTTP 요청 403. |
| 미국 항공유 재고 | **43.620 million bbl**, 전주45.431 대비 **−1.811 million bbl** | 12/4 종료 주간, 12/9 EIA 발표. CSV Weekly WKJSTUS1=43,620 thousand bbl와 주간 시계열 대조. 4주 평균44,099는 제외. |
| 미국 상업 원유 재고 | 424.6 million bbl, 약 +2.4 million bbl | 같은 12/4 주간, SPR 제외·요약표 반올림 값. 항공유 재고 감소와 원유 재고 증가를 구분. |
| IATA 연간 전망 | 2027년 평균가격 가정 Brent102 / 항공유162 USD/bbl | 12/8 공식 발표. 연간 전망 가정이며 1월 MOPS/요율·현재 가격·주간평균이 아님. |

출처: [News1 환율](https://www.news1.kr/finance/market-exr/6381404), [Newsis 환율](https://files.newsis.com/view/NISX20261209_0003902233), [PFL 12/9 일일 보고서](https://pflpetroleum.com/reports/petroleum-daily-report-12-9-2026/), [Schneider 계약 표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx), [CommodityScope Singapore Jet](https://commodityscope.com/markets/jet-singapore-fob), [EIA 12/9 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/psw01.2.csv), [EIA 항공유 주간 시계열](https://www.eia.gov/dnav/pet/pet_stoc_wstk_a_EPJK_sae_mbbl_w.htm), [EIA 주간 요약](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/summary.txt), [IATA 2027년 연간 전망](https://www.iata.org/en/pressroom/2026-releases/08-12-airline-margins-will-be-squeezed-in-2027/).

EIA 보관 페이지 상단은 과거 주간을 표시하고 종전 table6.csv 경로는404였다. 실제 제공된 psw01.2.csv의 Release_Date=12/9, Date=12/4와 공식 시계열을 확인했다. CSV Last-Modified12/9 18:20:01UTC, 시계열12/9 16:32:07UTC로 기준시각 이전이다. 실패 경로를 수집값0으로 바꾸지 않았다. 다음 발표일은 공식 시계열 표시12/16이다.

## 재확인한 유지 항목

- [IATA 주간 원본 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg): 12/4 종료 주간 global144.61(+1.6%), Asia/Oceania136.82(+0.3%) USD/bbl. 새로 내려받아 육안 확인했고 표 해시는 전일과 같다. 관측일을12/10으로 바꾸지 않았다.
- [IMO 공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx): as at12/8 누계155건·사망26명. 최신 등재는12/7 UMM SLAL 손상이며 새 사건 추가는 없었다. 08:57KST에 원문 확인. 누계와 당일 사건, 당사자 주장·공격 귀속을 섞지 않는다.
- [Windward](https://insights.windward.ai/): 여전히12/8판, 관측12/7 18UTC~12/8 18UTC. 통항18(입5/출13), AIS2/dark16. 제공자 통항 관측을 실제 원유량·안전 보장으로 해석하지 않는다.
- [OPEC 발표 목록](https://www.opec.org/press-releases.html), [11/29 회의문](https://www.opec.org/pr-detail/628-29-november-2026.html), [7개국 발표](https://www.opec.org/pr-detail/623-29-november-2026.html)을 재확인했다. 최신 목록12/4 대화는 새 생산목표가 아니다. IEA/UKMTO 직접 접근403은 해당 출처에만 한계로 남긴다.
- [EIA 12월 STEO](https://www.eia.gov/outlooks/steo/archives/dec26.pdf)는12/8 발표·12/3 전망 작성 자료 유지. 기존 기사를 새 기사로 중복 발행하지 않는다.

## 항공사 공시

- KE 공식 웹 원문, OZ·LJ·TW 본문, ZE·RS 공식 게시판 표 이미지, 7C 공식 JSON, YP 공식 웹 원문을 다시 확인했다. 12월 요율 변경 및 새1월 국제선 여객 공시는 확인되지 않았다. 검색 결과의1월 국내선·화물 공지는 제외했다.
- KE: 12/1~31 발권·편도KRW 9구간. OZ: **12/1~16 발권**·편도KRW 9구간. 이후 통합 항공사 안내를 임의로12월 전기간 요율로 확장하지 않는다.
- LJ: 12/1~31 발권·최초 출발지 기준 편도USD. TW: 12/1~31 발권·편도KRW. YP: 12/1~31 **결제일 기준** 편도USD, 발권일 환율 조건. RS는 노선별KRW표를 보존하며 거리 단계표를 만들어 계산기에 넣지 않는다.
- BX 기존 공식 경로403으로 오늘 본문 재검증 불가. 기존 검증일/값을 유지하고 오늘 검증 완료로 표시하지 않는다. 출처 URL·응답·표 이미지 해시는 `docs/review-evidence/20261210-market-sources.json`에 기록했다.

## 화면 반영

- `public/_shared.js`: 12/10 스냅샷 추가. FX·원유·민간 항공유·EIA 재고·IATA 연간 전망을 각기 다른 필드와 날짜로 기록.
- `public/data/forecast_feed.json`: 1월 공식 단계/금액은 null 유지. 일일 하락과 항공유 재고 감소·해상 위험을 함께 설명.
- `public/market-dec10.js`: 환율·원유·항공유 평가·EIA 주간 재고·IATA 연간 전망5개 기사와 한국어/영어/일본어/중국어/프랑스어/독일어 갱신.
- 뉴스·전망·홈 정적 스냅샷과 공통 스크립트 버전을 동기화. 결론 먼저 보는 전망 구성·접힌 근거·기존 FAQ/URL/canonical/그래프/계산기/제휴 동선을 보존.

## 수익화 점검

- 로그인된 LinkPrice에서 Aero Surcharge 사이트 필터,12/4~9 완료 일자,전체 실적상태의 일별 집계를 새로 조회했다. 계정 집계는 Git 제외 `artifacts/review-verification/revenue-pilot-20261204/checkpoint-20261210.json`에만 저장한다. 구매 발생·확정·지급을 같은 것으로 취급하지 않는다.
- 마이리얼트립 승인·국제선 왕복만 인정·항공권 실적 최대15일 전송 지연·이용 완료 후 정산 조건을 계정 화면에서 다시 확인했다. 추적 링크를 클릭하거나 테스트 구매를 만들지 않았다.
- 이번 실행에서 GA4의 aero-surcharge.com 데이터 스트림과 사이트 측정ID 일치를 확인했고, Search Console의 해당 도메인 최근 완료7일 보고서도 읽었다. 따라서 이전의 계정 접근 미확인 상태는 해소됐다. 집계 기간과 지표가 서로 달라 단순 나눗셈으로 전환율을 만들지 않는다.
- 우선 병목: **검색 유입 이후 노선 조회·제휴 클릭·실제 구매까지 연결되는 측정의 부족**. Search Console에서는 전망/그래프 유입이 확인되지만 GA4의 작은 동의 기반 표본만으로 CTA 전환을 판단할 수 없다. 유효 노선 조회와 개별 CTA 전환은 아직 보고서 차원에서 검증하지 않았다.
- 가설/변경: 12/4 항공 검색 화면 딥링크 및12/7 안내 정리 실험을 유지하고, 오늘은 실제 원장·검색/방문 기준값 확보만 진행했다. 동시에 새로운 UI 실험을 추가하지 않는다. 성공 지표는 귀속 가능한 확정 수수료이며 클릭 증가 자체를 수익으로 보고하지 않는다. 계정 설정·동의 요건·광고 비활성 상태는 유지한다.

## 검증 및 배포

로컬 일일 검증,release검사,모바일/데스크톱 육안 확인 후 결과를 이 실행의 후속 항목에 기록한다. 한시적 위임에 따라 검증 통과 시 `add 20261210 news and forecast`로 관련 파일만 커밋하고 main 일반push한다. 실제 운영 프로젝트 aero-surcharge 및 https://aero-surcharge.com 파일/화면 일치까지 확인한다.

### 최종 로컬 검증

- release15개 검사 전부 통과(기본 테스트132개 포함), 일일72개 화면 조합 통과. 기존252개 기사·69개 스냅샷·공시·환산율 보존, 신규5개 기사.12.5초 지연 안정성과 오래된 제휴 안내 복구 확인.
- 별도 뉴스/전망6개 언어12개 검사 통과. 모바일390px·데스크톱1440px 전망 첫 화면, 모바일 항공유/EIA/연간전망 기사 화면을 육안 확인. 가로 넘침·페이지 오류 없음. 외부 요청 차단, 제휴 클릭 미발생.
- 최종 소스 SHA256: `0c4b0124037eecc72113bddb802081525552fa4df4cb9d50b957e9cb2fb51347`. 공개 검증 요약: `docs/review-evidence/20261210-market-verification.json`.
- origin/main fetch 후 HEAD와 동일(0 ahead/0 behind) 확인. 시작 시 미커밋 전일 보고서까지 해시 동일하게 보존했고 관련 파일만 명시적으로 스테이징한다.

### 배포 대기 중 추가 측정 확인

- GA4 참여도 이벤트 보고서의11/12~12/9 전체10개 행을 읽어 route_search와 route_result_view 수신을 확인했다. 개별 결과의 유효성 매개변수·기기별 CTA 전환까지 검증한 것은 아니다. affiliate_click/cta_fare_compare는 해당 보고서 목록에 없었으며 이를 실제 클릭0건이나 수집 장애로 단정하지 않는다. 기존 동의 조건을 유지하고 LinkPrice 원장과 기간·측정범위가 다른 점을 기록했다. 세부 집계는 비공개 checkpoint에 보관한다.

### 운영 배포 완료 — 12/10 11:15 KST 이후 검증

- 커밋 `92d36642862adb6980eb8608414881dd121e66b3`, 제목 `add 20261210 news and forecast`. 관련22개 파일을 명시적으로 스테이징하고 origin/main에 일반push했다. 시작 시 존재하던 전일 보고서 추가 기록도 보존했다.
- GitHub Actions Data validation #32(run48453775855) 및 validate job 전체 success. 실제 운영 Vercel aero-surcharge 배포 `GfuM5e6wX6W69gG6M7HYmFUCnERi`는 Ready/success, 화면 완료시각11:15:38KST, 빌드9분29초. 중복 aero-v36는 확인 당시pending이며 운영 완료 판정에 사용하지 않는다.
- 배포 상세: https://vercel.com/errwer4-8344s-projects/aero-surcharge/GfuM5e6wX6W69gG6M7HYmFUCnERi . 운영 https://aero-surcharge.com 의19개 대상 파일 모두HTTP200 및 로컬 정규화SHA256 일치. 새 market-dec10.js·공통 데이터·feed와 연결 화면 포함.
- 운영 뉴스/전망6개 언어12개 검사,15초 지연 후 기준시각·제휴 안내·제목/구조화 데이터 정합성 통과.390px/1440px 가로 넘침과 페이지 오류 없음. 실제 운영 전망 모바일·데스크톱 및 EIA 기사 모바일 화면을 육안 확인했다. 외부 요청 차단으로 검증 과정의 분석/제휴 클릭 실적을 만들지 않았다.
- 운영 파일/화면 검증 원본은 Git 제외 `artifacts/review-verification/market-dec10/production-files.json`, `verification/live-visual-verification.json` 및 스크린샷에 저장했다. 배포 후 이 후속 기록만 로컬 보고서에 추가했으며 추가 배포를 만들지 않았다. HEAD와 origin/main은 동일하다.
