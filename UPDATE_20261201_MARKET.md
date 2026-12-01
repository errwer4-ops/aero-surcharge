# 2026-12-01 아침 시장·공시 점검

## 실행 1 — 기준 2026-12-01 09:00 KST

시작 HEAD `b2c4df4` (`add 20261130 news and forecast`), 작업 트리는 깨끗했다. 저장소 및 상위 지침을 검색하고 월별 운영 문서·최신 11/30 보고서를 읽었다. 시작 원본/해시는 `artifacts/review-verification/market-dec01/start-files` 및 `start.json`에 보존했다. 11/30에 완료한 **2027년 1월 전망 전환**을 유지한다. 오늘은 **12월 적용 시작일**이다. 자료 수신은 기준시각 이후이며, 원문의 발표·관측일과 HTTP Last-Modified를 별도 기록했다. 수신시각을 발표시각으로 간주하지 않았다.

## 변경 및 자료

| 항목 | 확인값·관측 시점 | 출처·성격 |
|---|---|---|
| USD/KRW | 11/30 15:30 주간 종가 **1,324.8원**, −13.1원 | [연합뉴스](https://www.yna.co.kr/view/AKR20261130136900002), 11/30 16:06 KST 기사. 항공사 산정평균·사이트 환산율과 구분 |
| 원유 | 11/30 **1월물 Brent95.66(+0.22, +0.23%), 1월물 WTI82.40(−0.68, −0.82%) USD/bbl** | [PFL 원문](https://pflpetroleum.com/reports/petroleum-daily-report-11-30-2026/). 만기 1월 Brent와 **활성 2월 Brent90.44(−0.40)**를 구분. 계약 교체 차이를 하루 하락으로 계산하지 않음 |
| IATA | **11/27 종료 주간 세계142.29(−8.1%), 아시아/오세아니아136.41(−6.0%) USD/bbl** | [IATA 원본 이미지](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg) 새 수신·육안 확인. Last-Modified11/30 09:20:16 UTC. Platts 주간평균이며 공식 Singapore MOPS 산정평균 아님 |
| Singapore Jet | **11/27 137.11 USD/bbl** 유지 | [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob) 재조회에서 새 11/30 평가를 확인하지 못함. 민간 FOB 평가·낮은 신뢰도. 기존 관측일 유지, 새 가격 기사로 만들지 않음 |
| IMO | **11/30 표기 누계146건·사망26명** | [공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx). 최신 사건일과 수정일은 다름. 사망26명은 당일 신규 사망이 아님. **정확한 수정시각 미제공·09시 이후 수신으로 엄격한 기준시각 이전 버전 여부는 미확인**임을 화면/메타데이터에 남김 |
| Windward | **11/29 18:00~11/30 18:00 UTC**, 통항15건(입항6/출항9, AIS9/dark6) | [원문](https://insights.windward.ai/), 11/30 보고서·Last-Modified22:29:57 UTC. 관측 선박 통항이며 전체 원유 물동량·안전 보장 아님 |
| OPEC | **11/30 OPEC–EU 에너지 대화** | [공식 원문](https://www.opec.org/pr-detail/2065629-30-november-2026.html), 시장·수급 전망·에너지 안보 논의. 새 OPEC+ 수치 생산목표 발표로 해석하지 않음 |

원유는 PFL 자체 보고서의 정산값이다. [AP/중개사 선물표](https://raymondjames.websol.barchart.com/?module=topNews&region=US&selected=news&storyID=9058360&symbol=)에서 1월 WTI82.40을 대조했으며 이 표를 Brent 검증으로 사용하지 않는다. 거래소 원정산 파일은 확보하지 못했다. PFL 첫 발표시각은 미확인, Last-Modified11/30 21:48:37 UTC를 별도 기록했다.

[11/29 OPEC+ 장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html) 원문 재조회: 생산능력 평가는 2027년 기준량 논의의 참고이며 후속 기간 새 수치 목표 발표는 확인되지 않았다. [7개국 해상 성명](https://www.opec.org/pr-detail/623-29-november-2026.html)의 주장과 독립 확인 사건·선박 안전을 구분한다. EIA 11/25 발표·11/20 주간 항공유 재고 표는 유지, IEA·UKMTO 직접 접근403으로 새 사실을 덧붙이지 않았다.

## 항공사 공시

기존 검증 기록을 오늘 날짜로 일괄 갱신하지 않았다. 금액은 원통화이며 왕복 합계로 환산하지 않았다.

| 항공사 | 오늘 확인·반영 |
|---|---|
| [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | 웹 원문 12/1~31 발권 9구간 KRW50,800~377,800 재확인. 직접 앱 껍데기는 근거에서 제외 |
| [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020) | HTML 표 12/1~16 발권 KRW57,500~322,400 재확인. **17일 이후 미확인** 유지 |
| [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) | 403으로 이번 전체 요율 재검증 불가. 기존 검증값·확인일 유지 |
| [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | GDS 원문 USD34/50/81/88, 12/1~31 발권 재확인 |
| [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) | 원문 및 첨부 표 새 수신·육안 확인, USD40/51/61/73/82/95와 출발지 조건 유지 |
| [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | KRW40,100/69,600/86,900/112,400/121,700/미제시/272,900 재확인. 현재 표 제목은 12월로 수정돼 있음. 과거 확인 당시 제목 충돌 기록은 보존 |
| [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | 공식 읽기 전용 noticeDetail.json POST, billboardNo0000000890 응답 code0000 확인. 6개 USD 구간·출발지 예외 유지 |
| [YP](https://www.airpremia.com/a/en/customer/notice/821) | 직접403, 웹 원문에서 USD45/59/99/173/218/273 및 **12/1~31 결제일 기준** 재확인. 전망·그래프 별도 반영 유지 |
| [RS 신규](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=90302) | **11/30 게시, 12/1~31 발권**, 한국 출발 KRW 목적지별 5구간 추가. 원문 화면과 첨부 이미지 저장 |

RS 목적지 그룹과 원문 비교:

| 목적지 | 11월 KRW | 12월 KRW |
|---|---:|---:|
| TAK/YGJ/FUK/KIX | 69,100 | 64,200 |
| NRT | 80,000 | 73,600 |
| DYG | 100,300 | 91,000 |
| DAD | 115,200 | 104,400 |
| CXR/GUM | 122,000 | 112,400 |

RS [원본 표](https://www.hanjinsabre.com/dext5editordata/2026/11/20261130_14001746_47468.png)는 목적지 그룹만 제공한다. 거리 경계·1인·편도/왕복 조건을 이 공지에서 명시적으로 확인하지 못해 **direction=unverified**, 편도 확정 문구를 제거했다. 앞선 진행 메시지의 ‘편도’ 설명도 정정했다. 새 운항 스케줄을 주장하지 않는다. **공통 거리 계산기·그래프 거리별 막대에는 임의 매핑하지 않았다.** 대신 홈/전망/뉴스/계산기 공시 패널과 그래프 별도 표에 원문 금액을 추가했다. YP까지 로드하는 전망·그래프는 9개 공시, 뉴스 등 공통 패널은 7개+RS(8개)와 YP 별도 안내이며 공통 계산 데이터는 기존 7개를 유지한다.

RS 저장 위치: `C:\Users\jiwoo\OneDrive\Desktop\사이드\유류할증료\2026.12\원본 캡처\RS_202612_notice_GDS_original.png`, 같은 폴더 원본 HTML·요율표 PNG, `확인 기록\RS_202612_source_verification.json`. 실제 원격 GDS 화면을 Playwright로 캡처했다.

## 사이트 변경

- `public/_shared.js`, `public/data/forecast_feed.json`: Dec1 스냅샷·시장 출처/관측일, 12월 현재 적용/2027년 1월 전망 분리. 공식 1월 MOPS 평균·단계·금액은 null 유지.
- `public/market-dec01.js`: 6개 언어 시장 표·FAQ·뉴스6개. 기존 과거 기사·수치 스냅샷 보존.
- `public/air-seoul-december.js`, `december-update.js`, `graph-oct20.js`: RS 원문 표와 계산 미연결 한계 표시. 기존 뉴스 생성 경로에 RS가 섞여 잘못된 날짜/빈 번역이 생기지 않도록 제외하고 새 기사로 별도 추가.
- `public/home-sep20.js`: 12월 공시 적용 중 안내. 기존 11월 카드는 과거 기록임을 명시. 현재 12월 표와 혼동 방지.
- 연결 HTML 캐시 버전·정적 SEO/FAQ/구조화 데이터 스냅샷 동기화. 디자인·canonical·URL·제휴·광고 설정 유지.

## 검증

최종 검증 완료. 결과 및 소스 해시는 아래 최종 기록에 확정했다.

[자료 수신·출처 기록](docs/review-evidence/20261201-market-sources.json), [RS 원문 검증](docs/review-evidence/20261201-rs-december.json). 로컬 원문/화면은 `artifacts/review-verification/market-dec01`.

commit·push·운영 배포 및 제3자 메시지 발송은 하지 않았다. 외부 제휴 전환·운영 GA4 수신의 성공은 로컬 검사로 보증하지 않는다.

## 검증 중 발견하여 수정한 추가 문제

- `sep04-update.js`의 11월 한정 분기가 12월에 뉴스 제목과 Twitter 공유 메타데이터를 과거 일반/8월 정보로 되돌렸다. 11월 이후 최신 릴리스에 같은 동기화를 적용하도록 두 조건을 고쳐, 1월 전망 제목과 현재 설명이 유지되게 했다. 기존 뉴스 로딩/요약 복구 테스트로 재검증한다.
- RS 새 원문 표가 기존 그래프 표와 같은 클래스를 쓰면서 자동검사가 두 표를 혼동했고, 모바일에서는 12월 열이 가로 스크롤 밖으로 밀렸다. RS 표에 독립 클래스를 적용하고 세 열을 화면 폭 안에 배치했다. 390px 원문 표 화면을 다시 육안 확인했다.
- IATA 별칭 `globalJetFuelUsdPerBbl`의 이전 값도142.29로 일치시켰다. IMO 엄격한 기준시각 당시 사망 누계 필드는 정확한 수정시각을 확인할 수 없으므로 `imoLatestFatalitiesAtCutoff=null`로 구분했다. 11/30 날짜 표기 원문 누계26과 혼동하지 않는다.
- 피드의 공시 확인 범위에 RS 목적지별 표를 추가했으며, 공통 계산기 미연결과 편도/왕복 미명시를 함께 기록했다.

중간 실행에서 진단 VM 100ms 제한 1건, 수정 전 뉴스 공유 메타데이터/그래프 선택자 오류, 정적 동기화 병행 시 로컬 서버 포트 경합이 발생했다. 원인과 수정 내역을 보존하고, 최종 소스 고정 후 통합 검사를 별도로 다시 수행한다. 일시적 진단 시간초과는 단독 native 재검사132/132 통과했다. 이 중간 통과를 최종 전체 통과로 대체하지 않는다.

## 최종 검증 결과

- 통합 `npm run verify:release`: **15/15 통과**, native **132/132**. 최종 실행에서는 오류 없이 완료했다.
- 일일 데이터/브라우저 검증: **6페이지 × 6언어 × 2화면 =72조합 통과**. 모바일390px/데스크톱1440px, 12.5초 지연 후 상태 유지, 스크립트·콘솔·로컬 자산 오류0. 외부 요청/API는 차단한 로컬 검증이다.
- 기존 기사218개·과거 스냅샷62개·환산율·공통 공시 금액 바이트/구조 보존 검사 통과. 새 기사6개를 추가했다.
- 기존 통합 검사는 월초/자정 전환, 언어·통화 전환, 그래프 전체 구간·그려진 점, 계산기·노선 조회·플래너, 뉴스 필터·페이지·키보드·지연 로딩, URL/canonical/SEO 정적 스냅샷을 검증했다.
- 새 RS 표와 펼친 시장 근거, 홈/전망 모바일 화면을 육안 확인. 최종 RS 그래프 표는 가로 스크롤 없이 11월·12월 값이 함께 보인다.
- 일일 검사와 통합 검사 시작/종료/최종 소스 해시 모두 `f9e4a85ae376c905211d3089b1fa44cbeefb1de9c879046218537045150419e8`로 일치. `git diff --check` 통과. HEAD `b2c4df4` 유지.
- [최종 검증 기록](docs/review-evidence/20261201-market-verification.json). 로그: `artifacts/review-verification/2026-12-01T00-33-39-410Z`; 화면: `artifacts/review-verification/market-dec01/verification`.

공식 1월 평균·단계·금액, OZ12/17 이후 요율, BX 오늘 원문 재확인, RS 편도/왕복 조건과 거리 계산기 연결은 확인 한계로 미반영했다. 운영 배포·외부 전환 성공은 검증 범위가 아니다. **커밋·푸시·배포 없음**.

## 실행 2 — 사용자 요청: 그래프 전체 항공사 표시 감사

운영 URL `https://aero-surcharge.com/fuel-surcharge-graph`와 현재 로컬 수정본을 실제 브라우저에서 비교했다. 이번 감사는 원문 공시를 다시 수집하는 작업이 아니라 **현재 화면에 로드되는 데이터·그려진 12월 막대·공식 링크·RS 별도 표**를 점검한 작업이다. 공개 페이지 GET만 수행했으며 제3자/API 요청은 차단했다.

- 두 화면 모두 항공사 목록9개: KE/OZ/YP/7C/LJ/ZE/TW/RS/BX. 기본 선택월은9~12월, 11월 데이터는9개사에 존재한다.
- 12월 그래프 막대는 두 화면 모두 **8개사**: KE9구간, OZ9, YP6, 7C6, LJ4, ZE6, TW6, BX4개 유효 금액. **RS 12월 배열은5개 모두null**, 12월 막대 없음.
- 운영 화면은 RS를 여전히 `12월 공시 미확인`으로 표시하고12월 원문 링크·별도 표가 없다. 오늘 로컬 수정은 아직 배포되지 않았다.
- 로컬은 RS의 목적지별5개 요율과11월/12월 비교를 별도 표에 표시한다. 개별 항공사 공지 목록의 RS행에는11월 링크만 있고,12월 원문 링크는 위의 RS 별도 표에 있다. 거리 구간 미연결이라는 한계가 명시돼 있다.
- YP는11월·12월 모두6개 유효 구간이 들어 있으며 기존 누락 문제는 현재 두 화면에서 재현되지 않는다. 1,500~1,999마일은 원문 금액 없음으로null 유지.
- LJ12월2,400~3,599마일, TW4,000~4,999마일도null이다. 근거 없이0원이나 인접 구간 금액으로 채우지 않았다.
- OZ12월1~16일 발권, YP12월1~31일 결제 기준과통화 USD 안내가 표시된다.
- 최초1440px 페이지 가로 넘침없음, 페이지 스크립트 오류없음. 390px 화면도 캡처했다. 앞선6개언어·전체 구간 회귀검증 결과와 구분한다.

결론: **항공사 이름은9개사 모두 표시되지만, 12월 그래프 금액까지9개사 전부 완성된 상태는 아니다.** RS의 운영 반영과 그래프 표시 방식이 남아 있다. 이번 감사에서 사이트 소스 수정·커밋·푸시·배포는 하지 않았다.

[운영/로컬 감사 기록](docs/review-evidence/20261201-graph-coverage.json), 화면 증거 `artifacts/review-verification/graph-coverage-dec01`.

## 실행 3 — 사용자 요청: 에어서울 원문 재확인·그래프 반영

사용자가 에어서울을 찾아 반영하도록 요청했다. 10:21 KST 무렵 항공사 GDS 공지90302와 첨부 표를 다시 직접 수신(모두HTTP200)했고 이미지를 육안 재확인했다. 표 이미지 SHA256은 아침 원본과 동일하다. 웹 검색 도구와 flyairseoul 공지 목록은 접근 실패했으나 항공사 GDS 원문 직접 조회는 성공했다. 기존 아침 기준시각·공시 최초 확인일을 새 시각으로 덮어쓰지 않았다.

12월 공시 표는 각 목적지 그룹의11월·12월 금액을 함께 제공한다. **그 11월 비교 금액69,100/80,000/100,300/115,200/122,000이 기존 그래프의 RS11월5개 행과 순서까지 일치**한다. 따라서 거리 경계를 추정하지 않고 원문 목적지별 비교 행으로12월64,200/73,600/91,000/104,400/112,400을 연결했다. 앞선 ‘거리 구간 미연결’ 상태를 이 방식으로 해결했다.

- `public/graph-oct20.js`: RS12월 배열·발권기간12/1~31·공식 링크 연결. 11월 비교값이 전부 일치하고12월 값이 유효할 때만 반영하는 검사 포함. RS 단독5개 막대와 전체9개 항공사 평균 막대, 전월 대비 변화율에 반영.
- `public/fuel-surcharge-graph.html`: 상세 표·툴팁에 목적지 그룹과 확인된 비교월(2026.11–12)을 표시. 과거 월의 금액·원래 행번호는 그대로 유지.12월 공식 링크 추가와캐시버전·정적 SEO/FAQ 동기화.
- 편도/왕복 조건 미명시는 그대로 노출한다. 공통 거리 계산기에 새 노선을 추정 연결한 변경은 아니다.
- `scripts/verify_graph_notices.cjs`: 독립 원문 검증 기록으로RS5개 금액·11월 비교값·발권기간·출처·목적지 라벨을 검사.12월 유효 공시 금액55개/9개사로 검사 범위 확대.

검증: 기존 그래프 회귀 검사 통과(6언어·9통화·전체/개별 항공사·월별 금액·그려진 막대·증감률·과거배열·모바일320/390px·12초 지연), 공시 단위검사10/10, 그래프 정적 스냅샷 검사 및 git diff --check 통과. RS 데스크톱1440/모바일390px에서5개 막대·64,200원 툴팁·목적지그룹·조건 안내·원문 링크를 추가 검증하고 화면을 육안 확인했다. 이번 후속 수정에는 영향받은 검사를 재실행했으며, 앞선 아침 전체 통합 검사15항목 결과를 새 소스 전체검사 결과로 주장하지 않는다.

[RS 원문·그래프 검증 기록](docs/review-evidence/20261201-rs-graph.json). 소스 해시`97337a8d4275d9f1077fcb32d1be9b06d6bfac71d3d3380781b63ab64538a16e`. 원문·화면은`artifacts/review-verification/rs-graph-dec01`. HEAD b2c4df4 유지. **로컬 반영 완료, 커밋·푸시·운영 배포는 수행하지 않음.**
