# 2026-12-14 시장·뉴스·전망 업데이트

## 실행 범위와 보존

- 자료 기준시각: **2026-12-14 09:00 KST**. 예약은08:55:11 KST, 초기 수집08:58 이후. 기준시각 전 수집본과 관측·발표일을 분리했다.
- 시작 HEAD `20c9497190e485629514fd7a6095c504e99db6f8`. 전일 배포 영수증이 담긴 `UPDATE_20261211_MARKET.md`만 미커밋이었다. 해시로 보존 여부를 확인한다. 상위/저장소 AGENTS.md 검색 결과 없음. 최근 보고서, 수익화 운영 문서, 비공개 블로그 기록을 읽었다.
- 261개 과거 기사,71개 과거 시장 스냅샷, 기존 요율·환산율·공시 조건·URL·6개 언어를 보존한다. 사용자12/4 한시적 위임에 따라 검사 통과 후 관련 파일만 일반 push하고 실제 aero-surcharge 프로젝트를 확인한다.

## 확인한 자료와 반영

| 항목 | 관측값·성격 | 출처와 한계 |
| --- | --- | --- |
| USD/KRW | 12/11 서울15:30 기준1,327.7 KRW/USD, +6.5원 | 연합뉴스12/11 16:05. 장중1,335.3/야간값·항공사 평균·사이트 환산율과 구분 |
| Brent | 12/11 2027년2월물 선물 정산84.77 USD/bbl, −5.41 | PFL PDF 상단 Settle 및 Schneider 동일계약 Close. 하락률−6.00%는 전일90.18 기준 계산 |
| WTI | 12/11 2027년1월물 정산77.20 USD/bbl, −4.71 | PFL Settle 및 새 세션 Schneider Previous. Last77.26, PFL 하단 별도표81.91을 정산값으로 혼용하지 않음. −5.75% 계산 |
| Singapore 항공유 | 12/11 민간FOB평가119.71 USD/bbl,12/10 125.44 대비−5.73(−4.6% 제공자 표기);범위119.22~120.19,confidence medium | CommodityScope 원문 웹 조회. 공식 MOPS·산정평균·체결 종가 아님. 최초 공개시각 미제공 |
| IATA | 12/4 종료 주간 세계144.61,Asia & Oceania136.82 USD/bbl | 새로 받은 원표 이미지 대조. Last-Modified12/7.12/11 종료 주간값은 기준시각까지 확인 못해 갱신하지 않음 |
| IMO | 12/11 기준 중동 사고누계157건·사망27명 |08:58 수집한 공식 목록. 최신 표시 사건은12/7 UMM SLAL.12/5 NAVE ANDROMEDA에 사망1명 표시. 누계 증가를12/11 새 공격으로 단정하지 않음 |
| Windward |12/10 18UTC~12/11 18UTC 통항6건 추정,입4·출2,dark2 | 제공자 추정이며 독립 확인·원유량·안전 회복으로 해석하지 않음. non-dark4는 차감 계산 |
| IEA |12/11 발표한12월 OMR의11월 세계공급103.1million b/d,전월−2.3 | 원문 공개 highlights 확인.11월 호르무즈 원유·제품 흐름11.8million b/d는 일별 선박 수/안전과 별개.2027 전망 공급106.9·수요104.4는 조건부 연간 전망 |
| EIA |12/9 발표,12/4 종료 주간 항공유 재고43.620million bbl,전주45.431,−1.811 | 원 CSV와 시계열 재수집. 관측일 유지.4주평균과 구분 |

OPEC11/29 결정문 및 공식 보도자료 목록을 재확인했다. 목록 상단12/4 대화는 새 생산목표가 아니다. UKMTO 직접403으로 개별 원문 확인에 한계가 있으며 다른 제공자 주장을 독립 확인 사실로 쓰지 않았다. PFL PDF의12/11 16:12 표시는 시간대 미명시, HTTP Last-Modified12/11 21:50:49UTC는 최초 게시시각과 구분한다.

원문 링크:

- [연합뉴스 환율](https://www.yna.co.kr/view/AKR20261211132100002), [PFL 정산 원표 PDF](https://pflpetroleum.com/reports/wp-content/uploads/2026/12/Petroleum_Daily12112026.pdf), [Schneider 계약표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx)
- [Singapore 민간평가](https://commodityscope.com/markets/jet-singapore-fob), [IATA 주간 원표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)
- [IMO 사고 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx), [Windward 관측](https://insights.windward.ai/), [IEA12월 보고서](https://www.iea.org/reports/oil-market-report-december-2026)
- [EIA12/9 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/psw01.2.csv), [OPEC 목록](https://www.opec.org/press-releases.html)

## 항공사 공시와 1월 전망

- KE·OZ·YP·LJ·TW·7C 공식 공지/항공사GDS·JSON,ZE·RS 원본 표 이미지를 재확인했다.12월 확인 요율은 변화 없음. KE12/1~31 발권 편도KRW50,800~377,800;OZ12/1~16 발권 편도KRW57,500~322,400;YP12/1~31 결제 편도USD45/59/99/173/218/273 및 발권일 환율 문구 유지.
- LJ12/1~31 발권·최초출발지·편도USD34/50/81/88;TW12/1~31 발권 편도KRW40,100/69,600/86,900/112,400/121,700/미운항/272,900;7C·ZE 구간별USD40/51/61/73/82/95;RS12/1~31 발권 노선별KRW64,200/73,600/91,000/104,400/112,400 원표 확인. 거리구간은 추론하지 않음.
- BX 직접403 및 웹 원문 접근 실패로 이번 재검증 미완료. 확인일을 새로 붙이지 않았다.
- 9개사 공식 도메인·GDS 검색에서 신규 **2027년1월 국제선 여객** 공시는 검증하지 못했다. 발표 자체가 없다고 단정하지 않는다. 국내선1월·화물12/16~1/15 공시는 국제선 여객에서 제외.
- OZ는12/17 이후 통합항공사 기준이라는 원문만 확인됐다. 기존 금액을16일 이후로 임의 연장하지 않는다.
- 1월 참고 산정기간11/16~12/15는 진행 중. 공식 MOPS·평균환율·단계·금액은 미확인/null. '일정이 정해졌다면 총액 비교부터' 안내를 유지하며, 항공유·원유 하락과 환율 상승·해상 위험을 함께 표시한다. 검증되지 않은 절감액을 제시하지 않는다.

## 변경과 수익화·블로그 점검

- `_shared.js`에12/14 스냅샷, `forecast_feed.json` 최신 입력, `market-dec14.js`에5개 날짜별 기사(환율·원유·항공유·해상·IEA)와6개 언어 설명/FAQ를 반영했다. 기존 기사·노선 요율·제휴 링크·광고 비활성·동의 설정 보존.
- 수익화 우선 병목은 여전히 실제 제휴 원장 접근이다. LinkPrice 새 방문이 로그인 화면으로 이동했다. 발생·취소·확정·지급 최신 실적은 미확인. 전일 값이나 GA4수익을 실제 제휴 수익으로 대체하지 않는다. 기존 딥링크/안내 실험을 유지하고 중복 실험을 추가하지 않는다.
- 가설: 원장 접근 복구와 동일기간별 유효 조회·제휴 클릭 대조가 먼저 있어야 개선 효과를 판단할 수 있다. 오늘 기준값은 접근불가, 성공 지표는 실제 인정·확정 수수료다. 효과 결론 없음. 공개 실험 클릭/자가예약/유료광고/계정·광고 설정 변경 없음.
- Blogger의 Aero Surcharge 계정 창에서 전체2개 글을 확인:12/13 공개1개, 화요일08:30 예약1개. 예약 글과 순서를 유지하고 새 글을 게시하지 않았다. 공개 본문·계산기 링크는 별도 검수하며 상세 기록은 Git 제외 운영폴더에 보관한다.
- 본사이트/블로그 AdSense 승인·실적은 미확인. Blogger 수익 화면의 계정 만들기/사용자추가 안내만으로 승인 여부를 판단하지 않는다. 광고 활성화·심사제출 없음.

## 검증·배포

최종 검사, 커밋 및 실제 운영 확인은 완료 후 구분하여 기록한다.

### 측정 확인 후속

- GA4와 Search Console을 모두12/4~11로 새로 조회했다. Search Console 검색 유입과 동의 후 GA4 이벤트의 집계 범위 차이가 크고, GA4 전체 이벤트 행에 제휴 전용 이벤트는 표시되지 않았다. 같은 날짜를 선택했어도 동의·시간대·지표 정의가 달라 전환율로 나누지 않는다. 로컬 동의/이벤트 검사를 통해 계측 동작을 확인하고 실제 수익 판정은 LinkPrice 원장 접근 후로 보류한다. 집계는 비공개 체크포인트에만 저장했다.

- 출처 시각 메타데이터 보완으로 첫 release 실행은 중단했다. 가격·본문 변경은 없으며 수정된 최종 소스에서 전체 release와 일일72개 검사를 다시 실행했다. 중단된 실행을 통과로 집계하지 않는다.

### 최종 로컬 검증

- release15개 검사 전부 통과(기본 테스트132개 포함), 일일72개 화면 조합 통과. 기존261개 기사·71개 스냅샷·공시·환산율 보존, 신규5개 기사.12.5초 지연 안정성과 오래된 제휴 안내 복구 확인.
- 별도 뉴스/전망6개 언어12개 검사 통과. 모바일390px·데스크톱1440px 전망 첫 화면, 모바일 항공유/해상 기사 화면을 육안 확인. 가로 넘침·페이지 오류 없음. 외부 요청 차단, 제휴 클릭 미발생.
- 최종 소스 SHA256: `c9bc543210fd12ed9bd908b6217e0ae53a2c0ec8a00a44d2851077f5909aa3d9`. 공개 검증 요약: `docs/review-evidence/20261214-market-verification.json`.
- origin/main fetch 후 HEAD와 동일(0 ahead/0 behind) 확인. 시작 시 미커밋 전일 보고서까지 해시 동일하게 보존했고 관련 파일만 명시적으로 스테이징한다.

### 커밋·원격 전송

- 커밋 bdd758b10660f23c2052f73cb5d9f07fc7bbcfe0 — `add 20261214 news and forecast`. 관련22개 파일만 명시적으로 스테이징했다.
- 일반 git push origin main 성공:20c9497..bdd758b. force push 없음. 커밋 직후 작업 트리는 깨끗했다.
- 실제 aero-surcharge 프로젝트 Production 빌드 시작을 확인했다. https://vercel.com/errwer4-8344s-projects/aero-surcharge/Cg8r3EXdqUdsTuomYsm4FknnXM8s . 최종 Ready·운영 반영은 후속 검사로 확인한다.

### 최종 운영 반영 확인

- 실제 aero-surcharge 프로젝트의 bdd758b 배포가 Ready / Production. 운영 도메인 aero-surcharge.com 연결을 화면에서 확인했다. 배포 URL: https://vercel.com/errwer4-8344s-projects/aero-surcharge/Cg8r3EXdqUdsTuomYsm4FknnXM8s .
- GitHub Data validation run49184722002 success 및 실제 운영 프로젝트 Vercel 상태 success. 원격 release 검사 통과.
- 운영21개 파일 HTTP200/정규화SHA256 로컬 일치, 뉴스·전망6개 언어12개 검사 및 모바일390px·데스크톱1440px 홈조회·그래프·계산기6개 검사 통과. 지연 후 화면·가로 넘침·페이지 오류 확인. 운영 모바일 전망·기사도 육안 확인했다. 외부 분석/제휴 요청을 차단한 검증이며 제휴 링크를 누르지 않았다.
- 검증시각 2026-12-14T00:34:15.328Z. 증거는 artifacts/review-verification/market-dec14/deployment-status.json,production-files.json,verification/live-visual-verification.json,verification/live-core.json.
- 배포 완료 영수증만 로컬 보고서에 추가한다. 이를 위한 추가 재배포는 하지 않는다. LinkPrice 재로그인 후 실제 인정/확정/지급 수익 대조와 BX 원문,1월 공식 평균/단계/금액은 남은 항목이다.

### 사용자 재로그인 후 제휴 실적 점검

- 09시 자료 갱신과 별도로 사용자의 재로그인 안내 후 LinkPrice에 접근했다. Aero Surcharge 사이트 필터와 12/4~13 완료일 범위를 선택해 일별·광고주별 전체/취소분 및 커미션 월별·누적 원장을 확인했다. 계정 집계와 상세 조건은 Git 제외 `artifacts/review-verification/revenue-pilot-20261204/linkprice-20261214-followup.json`에만 저장한다. 기존 잔액은 이번 운영 성과에 포함하지 않았다. 별도 지급 영수증은 검증하지 못했으므로 실제 현금 수령과 조회 화면의 수수료를 동일시하지 않는다.
- 마이리얼트립의 승인·국제선 왕복 항공권 인정 범위·보고 지연·여행 완료 후 정산 조건을 다시 확인했다. 보고 지연과 적은 표본 때문에 기존 CTA 실험의 효과를 확정하지 않는다. 새 실험이나 제휴 URL 임의 변경 없이 기존 동선을 유지한다.
- 같은 기간의 LinkPrice 클릭 집계와 동의 기반 GA4 집계는 범위와 정의가 달라 단순 전환율로 계산하지 않는다. 운영 `_analytics.js`와 `_analytics-config.js` HTTP200 및 정규화 SHA256 로컬 일치를 확인했다.
- 분석 전용 검사 `--analytics-only`가 첫 방문 배너 뒤의 푸터 설정 버튼을 누르면서 실패하는 검사 준비 문제를 재현했다. `scripts/verify_platform.cjs`가 배너 표시 여부에 따라 실제 보이는 설정 버튼을 사용하도록 수정했다. 제품의 동의·광고·이벤트 전송 동작은 변경하지 않았다. 실패 실행은 통과로 집계하지 않는다.
- 수정 후 분석 전용 검사 통과: 동의/철회, 허용 필드, 이벤트 중복 방지, 조회 및 제휴 분류, 저장소 차단. 외부 요청을 차단한 로컬 검증이며 실제 제휴/분석 실적을 만들지 않았다. 추가 검사 결과는 아래에 남긴다. 이 후속은 검사 코드·비공개 기록만 수정했으며 운영 사이트는 오전 배포 bdd758b를 유지한다.

- 후속 전체 platform 검사도 통과:9개 페이지 데스크톱/모바일·메타데이터/구조화 데이터 및 동의/이벤트 검사. 결과는 Git 제외 platform-followup-20261214.json에 보존했다. 검사 수정과 후속 보고서는 로컬에 남겼으며 추가 커밋·푸시·배포는 하지 않았다.
