# 2026-11-27 아침 시장·공시 점검

## 실행 1 — 자료 기준 2026-11-27 09:00 KST

자동 실행은 09:01:42 KST에 시작했다. 실제 자료 검색·수신은 기준시각 이후이며 발표시각, 이전에 저장한 관측 기록, HTTP Last-Modified를 구분했다. 관측일만으로 기준시각 전 공개를 주장하지 않는다. 시작 HEAD는 `451ab171805e3bccca3d9727bedae55a9e5c3757`이며, 전일 시장 수정과 YP 전망·그래프 추가 등 미커밋 변경이 있었다. 시작 파일 사본·해시는 `artifacts/review-verification/market-nov27/start.json`과 `start-files/`에 보존했다. 저장소·상위 경로에서 AGENTS.md를 찾지 못했고 월별 운영 지침과 출처 검증 문서를 읽었다.

## 이번 반영

- 서울 USD/KRW **11/26 15:30 주간 종가 1,342.7원**, 전일 대비 −0.5원. [머니투데이](https://www.mt.co.kr/index.php/economy/2026/11/26/2026112615402025857)의 11/26 15:40 기사와 [조선비즈](https://biz.chosun.com/policy/policy_sub/2026/11/26/PENYN6DR6JHAXLDU76YGOUP4MU/) 본문을 대조했다. 장중·야간/NDF·항공사 기간 평균·사이트 통화 환산율과 구분한다.
- **Brent 11/26 정산 96.57 USD/bbl, +1.96 USD**. [Reuters 원문 배포 기사](https://au.investing.com/news/commodities-news/oil-rises-on-supply-concerns-as-iran-claims-mine-strikes-on-ships-4797270)를 읽었다. 기사 증감률 1.2%는 가격·전일 대비 증감과 맞지 않아 **퍼센트는 반영하지 않았다**. [MT Newswires 공개 제목](https://ca.marketscreener.com/news/january-wti-crude-oil-contract-last-seen-trading-up-1-28-or-1-5-to-84-96-per-barrel-in-electron-ce7851d9d88bf12c)의 11/26 14:38 EST 기록으로 2027년 1월물을 대조했다. 유료 본문을 읽었다고 하지 않는다. 18:17 UTC 정산 속보 색인도 대조했으나 해당 속보 직접 접근은 실패했다. Reuters 호주판 표시 시각에는 시간대가 명시되지 않아 임의로 UTC 오프셋을 붙이지 않았다.
- **WTI는 11/26 미국 추수감사절로 정산 없음**. [Xinhua/The Star](https://www.thestar.com.my/news/world/2026/11/26/crude-futures-settle-higher)의 원문을 다시 읽어 **11/25 1월물 정산 83.68**을 날짜와 함께 유지했다. Reuters의 11/26 18:21 UTC **84.84는 장중값**으로 별도 기록했다. Brent와 WTI의 정산 관측일이 다르도록 공통 데이터·화면·FAQ·피드를 맞췄다.
- [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob)의 **11/24 Singapore Jet 참고평가 134.16 USD/bbl, 전 평가 대비 −5.83(−4.2%)**를 반영했다. 오늘 원문 이력에서 값을 다시 확인했고, 11/26 저장 기록으로 이번 기준시각 전 공개도 확인했다. 낮은 신뢰도의 민간 FOB 참고평가이며 공식 Platts MOPS 산정평균·체결가가 아니다. 평가 범위 133.06~134.78은 매수/매도호가나 장중 고저가가 아니다.
- 위 환율·원유·항공유를 **각각 별도 뉴스 3개, 6개 언어**로 추가했다. 과거 기사·스냅샷은 새 날짜로 덮어쓰지 않는다.
- YP 추가 구현에서 결제일 설명을 공통 `basis`에 덮어써 다른 항공사 기사에도 섞이는 문제를 발견했다. YP 전용 `ypBasis`로 분리하고 공통 설명 뒤에는 예외를 병기했다. **요율·노선·기존 YP 전망/그래프 반영 범위는 유지**한다. 원래 정상인 뉴스 페이지의 과거 카드 내용과 대조해 다른 항공사에 YP 조건이 붙지 않는지 검사한다.

## 재확인 후 유지한 자료

| 항목 | 새 접근으로 확인한 내용 | 해석 범위 |
|---|---|---|
| [IATA 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg) | 11/20 종료 주간 세계 154.76, 아시아·오세아니아 145.10 USD/bbl. 이미지 새 수신·육안 확인, 전일과 해시 동일 | 주간 평균; Singapore 일별 평가·항공사 산정평균 아님 |
| [EIA Table 6](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_25/download/table6.csv) | 11/25 발표, 11/20 종료 주간 항공유 43.204백만 배럴, 전주 44.143 대비 −0.939 | 미국 등유형 항공유 재고; 원유 생산·통항량 아님 |
| [Windward](https://insights.windward.ai/) | 11/26판, 11/25 관측 7척(입항4/출항3, AIS2/dark5). 서버 Last-Modified 11/26 23:39:07 UTC | 지원선 포함 민간 관측. 전체 통항량·원유 배럴 흐름·안전 보장 아님 |
| [OPEC+](https://www.opec.org/pr-detail/620-1-november-2026.html) | 11/1 결정: 12월에도 9월 요구 생산량 유지. 다음 회의 11/29 | 향후 회의·언론의 유지 전망을 새 결정으로 간주하지 않음 |
| [IEA 11월 보고서](https://www.iea.org/reports/oil-market-report-november-2026) | 11/13 발간 공개 Highlights 재확인 | 10월 관측과 2027년 전망을 오늘 실제 공급량으로 바꾸지 않음 |

MOPS 보도 참고자료도 [NEWSIS 10/16](https://mobile.newsis.com/view_amp.html?ar_id=NISX20261016_0003828757), [머니투데이 11/16](https://www.mt.co.kr/index.php/industry/2026/11/16/2026111615451527605)를 다시 읽었다. 각각 9/16~10/15의 173.89 USD/bbl·414.03 cents/gal·KE 27단계 보도와 10/16~11/15의 165.66·394.44·25단계 보도다. 공식 산정 원자료를 확보한 것은 아니므로 공식 평균·단계 필드는 null을 유지한다. 당사자의 공격·기뢰 주장을 독립 확인 피해로 바꾸거나 원유 흐름 회복을 선박 안전으로 해석하지 않는다.

## 항공사 점검

12월은 적용 예정, 11월은 현재 적용이다. 모두 한국 출발 국제선 여객·원통화·편도 조건을 따른다. 편도 금액을 자동으로 왕복 확정액으로 만들지 않는다.

| 항공사 | 확인 방식·결과 |
|---|---|
| [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | 공식 웹 리더의 11월/12월 비교표. 직접 HTTP는 앱 껍데기여서 검증 근거에서 제외. 12월 9구간 KRW, 12/1~31 발권 조건 유지 |
| [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020) | 공식 HTML 9구간·KRW·12/1~16 발권 재확인. 17일 이후 통합항공사 금액은 별도 미확인 |
| [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) | 직접403. 공식 도메인 색인 본문의 4개 USD 비교행 및 출발공항 예외 확인. 12월40/71/84/98 유지 |
| [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | 항공사 작성 GDS HTML 4개 비교행. 12월 USD34/50/81/88. 공지에 없는 5번째 금액은 채우지 않음 |
| [ZE 원본 표](https://cdn.topasweb.com/topas-attach/board/editor/202611/202611171247168542590.png) | 원본 PNG 새 수신·육안 확인. 6개 USD값40/51/61/73/82/95와 노선 조건 유지 |
| [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | 12월과11월 공식 HTML 별도 확인. 12월 KRW40,100/69,600/86,900/112,400/121,700/대시/272,900. 대시는0원 아님 |
| [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | GET의 오류 JSON은 제외. 공식 읽기 전용 POST 응답 code0000의 6개 비교행·조건 대조. USD40/51/61/73/82/95 유지. 미해결 공항 별칭3개도 임의 연결하지 않음 |
| [RS 목록](https://www.hanjinsabre.com/Airlinemain/Main/RS) | 원본 목록은11월 공시. [11월 공지](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=89808)와 원본 이미지 재수신·확인. 12월 금액 미확인; 미발표라고 단정하지 않음 |
| [YP 12월](https://www.airpremia.com/a/ko/customer/notice/821) | 공식 색인 전체 표·조건: USD45/59/99/173/218/273, 11/24 15:00:34 KST 게시, 12/1~31 **결제일** 기준, 원화 환산은 **발권일 환율**. 기존 추가 구현과 일치. 직접403. [11월 원문](https://www.airpremia.com/a/en/customer/notice/803)도 재확인 |

기존 YP는 전망·그래프에만 연결된 별도 구현이다. 공통 계산기 요율 7개사 범위를 이번 시장 작업에서 임의 확장하지 않았고, 피드에 `commonRateCoverage`와 `verifiedNoticeCoverage` 및 YP 별도 검증을 구분했다. **홈·뉴스·공통 계산기까지 YP를 일괄 연결한 작업은 아니다.** 화면별 공시 수의 기존 범위 차이는 남아 있다.

## 보류한 항목

- Singapore Jet 11/25 평가130.92 USD/bbl: 원문에서 확인했으나 최초 공개시각·이번09시 이전 관측 근거가 없다. 더 오래된 검증 가능 기준값134.16을 관측일과 함께 사용한다.
- [IMO 원문](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx)은 11/26 기준145건·선원 사망25명으로 바뀌었다. 원문 새 수신은09시 이후, Last-Modified·발표시각 없음. **관측 기준일을 발표시각으로 간주하지 않고145는 보류**한다. 기존141/25는11/23 과거 참고 누계로 명시했다. 최신 페이지의 현재 값이141이라고 주장하지 않는다.
- [UKMTO](https://www.ukmto.org/recent-incidents) 직접403, 웹 리더의0reports는 사건0건 근거가 아니다.
- 공식 MOPS 산정평균·공식 단계·기간 평균환율, RS12월 금액, OZ12/17 이후 금액, Brent의 모순된 증감률은 추정으로 채우지 않았다.

## 변경과 검증 기록

- `public/_shared.js`, `public/data/forecast_feed.json`: 새 날짜 스냅샷 및 관측일·성격·출처 메타데이터. 환율/항공유 피드 별칭의 오래된 값도 동기화.
- `public/market-nov27.js`: 6개 언어의 시장 표·요약·FAQ·뉴스3개.
- `public/december-update.js`: YP 적용일 설명이 다른 항공사에 섞이는 버그만 수정.
- `public/forecast.html`, `public/news.html`, `public/index.html` 및 직접 연결 HTML: 스크립트 캐시 버전·초기 SEO 본문 동기화. 디자인·canonical·경로 유지.
- `scripts/verify_nov27.cjs`: 날짜·출처 기대값, 과거210개 기사·59개 스냅샷, YP 원액·표시 범위, 6개 언어·데스크톱/모바일·12.5초 지연 안정성.
- `docs/review-evidence/20261127-market-sources.json`: 단위·발표/관측/확인시각·원문URL·HTTP 실패·보류 사유·원문 해시.
- 첫 화면 검사에서 뉴스와 전망의 YP 공통 문구 오염 차이를 발견했다. 위 수정 후 정상 뉴스 원본을 기준으로 보존 검사를 통과하도록 대조했다. 잘못된 과거 조건을 그대로 복제하지 않았다.
- YP 전용 검사 첫 실행은 로컬 서버 시작 대기로 실패했다. 다른 포트4431로 실행해 한국어·영어 전망/그래프 검사를 통과했다. 운영 사이트 오류로 판정하지 않았다.

최종 통합 검사·화면 검사 결과는 아래 완료 기록에 추가한다. 로컬 검증에서는 외부 API·광고·분석 요청을 차단한다. 실제 제휴 전환·운영 GA4 수신을 검증한 것은 아니다. 광고 비활성·환율 API 중단 설정을 유지하며 새 라이브러리 설치·commit·push·배포는 하지 않는다.

## 추가 발견 — 기존 그래프 통합 검사와 YP 반영 불일치

첫 통합 실행에서 `verify_graph_notices.cjs`가 YP 12월 값을 전부 null로 기대해 실패했다. 실제 화면의 45/59/99/173/218/273은 오늘 공식 공시와 일치한다. 런타임 배열에서 정답을 만들지 않고 독립 전사한 `docs/review-evidence/20261127-yp-december-graph.json`을 추가했다. 그래프 통합 검사에 8개사·50개 금액, YP 결제일 조건, 비공시 거리 구간 null, 6개 언어·9개 통화·표·막대·툴팁 비교를 포함했다. 공통 계산기 검증 스냅샷은 변경하지 않았다. 실패한 통합 실행은 통과 근거로 삼지 않고, 이 실행의 확인된 프로세스 트리만 종료한 후 최종 검사를 다시 실행한다.

## 실행 1 완료 기록

- 완료: 2026-11-27T00:30:07.566Z (UTC). 자료 기준시각은 2026-11-27 09:00 KST.
- 최종 `npm run verify:release`: **15/15 통과, 종료코드0**. 기본 자동 테스트 **132/132** 통과.
- 최종 `node scripts/verify_nov27.cjs`: **72/72** 화면 검사 통과. 6개 언어·1440/390px·12.5초 지연 후 상태, 로컬 콘솔·스크립트·자산 오류 없음.
- 통합 그래프 검사: 8개사12월50개 금액·6개 언어·9개 통화, 원통화·표·막대·툴팁·320px, 비공시 구간과 YP 결제일 조건 확인.
- 검증 시작/종료/72개 화면 검사 소스 해시 동일: `8fee0634756b6a41470c8a650cf9be5fb830a4e229ee62ff76be66441db0e739`.
- 통합 결과: `artifacts/review-verification/2026-11-27T00-22-20-629Z/summary.json`. 화면·펼친 지표·신규 뉴스 캡처: `artifacts/review-verification/market-nov27/verification/`. 육안 검토 완료.
- 과거210개 기사와59개 스냅샷 보존. 공통 공시·기존 YP 데이터 및 그래프 구현 파일 바이트 동일. YP 조건의 다른 항공사 오염만 정정했다.
- HEAD·index 변경 없음. 운영 설정 digest `58fe3f43f77319c5970c8cded41e3d9ef55705e08d59d2e06c3b007507f8de5b` 동일. commit·push·운영 배포 미실행. 직접 실행한 로컬 서버·브라우저는 종료했다.
- 실행 환경: Node v24.14.0, Playwright 1.59.1, Windows. 운영 환경 검증을 대신하지 않는다.
- 검증 요약: `docs/review-evidence/20261127-market-verification.json`.
