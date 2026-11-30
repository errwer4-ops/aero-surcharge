# 2026-11-30 아침 시장·공시 점검

## 실행 1 — 자료 기준 2026-11-30 09:00 KST

예약 신호는 08:59:14 KST에 도착했다. 첫 웹 원문 조회 묶음 완료 후 수집기를 실행했으며 첫 HTTP 요청은 `2026-11-29T23:59:59.497Z`였다. 이 시각은 첫 웹 조회의 **완료 상한**이며 개별 요청의 정확한 시각이나 최초 발표시각이 아니다. 이후 재조회는 관측일·발표일·Last-Modified·수신시각을 별도로 기록했다. 특히 IMO 직접 HTTP 수신은 09:00:00.598 KST로 기준시각 뒤이므로 그 수신만으로 기준시각 전 공개를 주장하지 않는다. 먼저 읽은 웹 결과에 같은 146건이 있었음을 사용한다.

시작 HEAD는 `2a8d0f839c791d8b4a0c99c32dc6dd4ff78c21d8` (`add 20261127 news and forecast`). 기존 미커밋 그래프 검증 수정, 11/26·27 보고서·근거·검증 스크립트를 보존했다. 시작 사본과 해시는 `artifacts/review-verification/market-nov30/start.json` 및 `start-files/`에 있다. 저장소와 상위 경로의 AGENTS.md를 검색했고 발견하지 못했다. 월별 업데이트 운영 지침과 출처 검증 문서를 읽었다.

## 검증하여 반영한 변경

| 항목 | 관측·발표와 값 | 성격·출처 |
|---|---|---|
| USD/KRW | 11/27 15:30 주간 종가 **1,337.9원**, 전일 대비 −4.8원. 기사 11/27 16:19 KST | [연합뉴스 원문](https://www.yna.co.kr/view/AKR20261127127600002). 장중·야간/NDF·은행 고시·항공사 산정기간 평균과 구분. 사이트 통화 환산율은 그대로 유지 |
| Brent | 11/27 **95.44 USD/bbl**, −1.13달러(Reuters 반올림 −1.2%) | **2027년 1월물 정산**. [Reuters/Euronext](https://live.euronext.com/en/financial-news/oil-notches-first-weekly-gain-november-supply-fears), [PFL 정산 보고서](https://pflpetroleum.com/reports/petroleum-daily-report-11-27-2026/), [계약월 대조](https://energynow.ca/2026/11/oil-prices-fall-friday-as-markets-await-opec-decision-brent-posts-first-weekly-gain-in-november-wti-extends-losing-streak/) |
| WTI | 11/27 **83.08 USD/bbl**, −0.60달러(−0.7%) | **2027년 1월물 정산**, 추수감사절로 26일 정산이 없어 25일 대비. 동일 Reuters/PFL 원문. 26일 장중값을 정산으로 승격하지 않음 |
| Singapore Jet | 11/27 **137.11 USD/bbl**, 전 평가 26일134.40 대비 +2.71(+2.0%). 평가 범위136.48~137.74 | [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob) 민간 FOB 참고평가, 낮은 신뢰도. **공식 Platts MOPS·산정기간 평균·체결 종가 아님**. 범위는 불확실성 구간이지 매수/매도 호가나 장중 고저가가 아님 |
| IMO | **11/27 기준 중동 누계 사고146건·선원 사망25명** | [공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx). 호르무즈만의 당일 사고가 아니며 UKMTO·당사자 주장과 합산하지 않음 |
| Windward | **11/26 관측11건: 입항6·출항5, AIS6·dark5**. 보고서11/27, Last-Modified11/27 22:09:43 UTC | [원문](https://insights.windward.ai/). 27일13:25 UTC까지의 부분 관측9건은 별도 메타데이터이며 일일11건과 합산하지 않음. 관측 통항은 전체 원유 물동량·안전 보장이 아님 |
| OPEC+ | **11/29 제42차 장관회의**는 생산능력 평가를 2027년 기준량 논의의 참고로 승인. 후속 기간 새 수치 생산목표는 공표하지 않음 | [장관회의 공식 발표](https://www.opec.org/pr-detail/628-29-november-2026.html). 일부 추가 검토는2027년3월 말, 다음 장관회의는6/6 또는 시장여건에 따라 조기 결정 가능. 사전 보도의 ‘Q1 동결 예상’을 확정 결과로 옮기지 않음 |

Reuters의 Euronext 표시21:12에는 시간대가 없으므로, 동일 Reuters 배포본의 [Yahoo 명시 EST 15:12](https://finance.yahoo.com/energy/articles/oil-track-snap-3-week-082519990.html)를 사용해20:12 UTC로 기록했다. 별도 수정시각은 미확인이다. 검색 중 확인된 Brent90.84와 비교하지 않고 계약월을 대조하여 1월물95.44를 유지했다. 거래소 원정산 파일을 직접 확보한 검증은 아니다.

[OPEC+ 7개국 별도 성명](https://www.opec.org/pr-detail/623-29-november-2026.html)은 해상 수송과 에너지 설비 피해에 대한 우려를 밝혔다. 운송·보험비 주장도 해당 국가들의 주장이지 독립 측정된 모든 항로의 비용이 아니다. 공급 회복을 선박 안전 개선으로 해석하지 않았다. Reuters에 인용된 자잔 정유시설 일부 중단은 **사우디 에너지부 발표**로 귀속했다. 군사·기뢰 주장을 독립 확인 사고로 재분류하지 않았다.

환율·원유·항공유·해상·OPEC+ **5개 뉴스, 6개 언어**를 추가했다. 전망 시장 표·설명·FAQ·구조화 데이터와 피드의 값·관측일·출처 별칭을 맞췄다. 기존 발권 판단 안내와 디자인은 유지했다.

## 재확인 후 유지

- [IATA 원본 이미지](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg): **11/20 종료 주간**, 세계154.76·아시아/오세아니아145.10 USD/bbl. 새 다운로드를 육안 확인했으며 같은 이미지 해시다. 11/27 주간평균으로 날짜를 바꾸지 않았다.
- [EIA 11/25 발표 표6](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_25/download/table6.csv): **11/20 주간 미국 등유형 항공유 재고43.204백만 배럴**, 전주44.143 대비−0.939. Singapore 가격이나 전 세계 당일 공급량이 아니다.
- [IEA 11월 보고서](https://www.iea.org/reports/oil-market-report-november-2026)의 공개 Highlights를 다시 확인했다. 11/13 발표의 10월 공급 관측 및 향후 전망을 오늘 실제 공급량으로 승격하지 않았다. 별도 유료 전문 접근은 하지 않았다.
- 공식 MOPS 산정평균·공식 단계·산정기간 평균환율은 이번에도 확보하지 못했다. 관련 null을 유지하며 민간 항공유 평가나 원유·종가로 역산하지 않았다. 과거 미디어 평균·단계 필드는 과거 기록이며 오늘 새로 확인했다고 하지 않는다.

## 항공사 공식 공시 점검

현재 적용은 **11월**, 12월은 적용 예정이다. 아래 금액은 한국 출발 국제선 여객 **1인 편도·원통화**이며 자동으로 왕복 두 배를 확정하지 않는다. 기존 공시 확인일을 오늘로 일괄 덮어쓰지 않았다.

| 항공사 | 이번 재조회 결과 |
|---|---|
| [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | 공식 웹 본문 11월/12월 비교표 확인. 12/1~31 발권, KRW9구간50,800~377,800. 직접 HTTP 앱 껍데기는 근거에서 제외 |
| [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020) | 공식 HTML 비교표 확인. **12/1~16 발권** KRW9구간57,500~322,400. 17일 이후 통합항공사 금액은 별도 미확인 |
| [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) | 직접403·웹 본문 접근 실패. 공식 색인에서 제목은 확인했으나 이번 실행에서 전체 금액을 다시 확인하지 못함. **기존 검증 요율 유지**, 오늘 재검증한 값이라고 하지 않음 |
| [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | 항공사 GDS 비교표 확인. 12/1~31 발권 USD34/50/81/88, 출발공항 조건 유지. 없는5번째 구간은 미확인 |
| [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) | 공지와 [첨부 원본 표](https://cdn.topasweb.com/topas-attach/board/editor/202611/202611171247168542590.png) 새 수신·육안 확인. USD40/51/61/73/82/95, 비교월과 노선 조건 유지 |
| [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | 11월·12월 HTML 각각 확인. 12/1~31 발권 KRW40,100/69,600/86,900/112,400/121,700/대시/272,900. 대시는0원이 아님 |
| [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | GET 오류 응답은 제외. 읽기 전용 POST의 code0000에서 월·원통화·6개 노선 비교행 확인. USD40/51/61/73/82/95 유지. 공항 별칭 미해결3건도 임의 매핑하지 않음 |
| [RS 목록](https://www.hanjinsabre.com/Airlinemain/Main/RS) | 항공사 GDS 공개 목록은11월 공시만 확인. 11월 첨부표 KRW69,100/80,000/100,300/115,200/122,000 재확인. 12월 인하를 다룬 [11/19 보도](https://www.topstarnews.net/news/articleView.html?idxno=16280731)는 찾았으나 **공식 원문을 확보하지 못해 요율 미반영**. 미발표로 단정하지 않음 |
| [YP](https://www.airpremia.com/a/en/customer/notice/821) | 공식 색인 전체12월 표·조건 재확인. USD45/59/99/173/218/273, **12/1~31 결제일**, 환율은 발권일 기준. 직접403. [11월 원문](https://www.airpremia.com/a/en/customer/notice/803)도 확인 |

YP는 기존 **전망·그래프 별도 구현**을 유지했다. 공통 홈·뉴스·계산기는 기존7개사 연결 범위이며 YP까지 공통 계산기에 연결한 작업은 아니다. 피드의 공통7개사와 별도 공시 확인8개사 범위를 보존했다. RS·OZ12/17 이후·YP 공통계산기 연결 범위의 기존 제한이 남는다.

## 파일과 검증

- `public/_shared.js`, `public/data/forecast_feed.json`: 11/30 스냅샷·출처·관측 메타데이터 및 별칭.
- `public/market-nov30.js`: 6개 언어 최신 시장 표·FAQ·뉴스5건.
- `public/forecast.html`, `public/news.html`, `public/index.html` 및 연결 HTML: 스크립트와 초기 SEO 스냅샷·캐시 버전. URL·canonical·과거 기사 유지.
- `scripts/verify_nov30.cjs`: 소스값, 기존213기사·60스냅샷 보존, 화면·지연 회귀 확인.
- `docs/review-evidence/20261130-market-sources.json`: 출처와 HTTP 기록, 실패 및 보류 항목.

기존 자동 검사와6개 페이지×6개 언어×모바일/데스크톱 화면 검증을 실행한다. 최종 결과는 아래 완료 기록에 추가한다. 화면 테스트는 외부 API·광고·분석 요청을 차단하므로 실제 제휴 전환이나 운영 분석 수신까지 검증한 것은 아니다. UKMTO 직접 접근403은 사고0건을 의미하지 않는다.

새 라이브러리 설치·commit·push·운영 배포·제3자 메시지 발송 없음.

## 실행 1 완료 기록

- `npm run verify:release`: **15개 검사 전부 통과**, 내부 단위 검사132개 통과. 출처·데이터·정적본문·URL·제휴 보안·플랫폼·홈 월전환·홈 상호작용·뉴스 로딩·그래프·언어·여행계획·계산기·SEO 스냅샷 포함.
- `node scripts/verify_nov30.cjs`: **72개 화면/언어 조합 통과**, 12.5초 지연 후 상태 유지, 예상 밖 로컬 콘솔/스크립트/자산 오류 없음. 기존213기사와60스냅샷 보존.
- 그래프 기존 검사: 12월8개사 원액·YP 빈 구간·RS 미확인·OZ12/16~17 경계, 6개 언어·9개 통화, 그래프/툴팁·320px·12초 안정성 통과.
- 홈 월전환: KST3개 월 경계 및 열린 탭의 자정 타이머 통과. 날짜 변경이 공시 확인일을 새로 만들지 않음.
- 전망 데스크톱/모바일·뉴스 모바일·시장 표·OPEC 카드 캡처 육안 확인. 가로 넘침 없음. 모바일의 긴 기존 표 구조와 화면별 공시 연결 범위는 유지.
- 검증 시작/완료 및 최종 소스 digest 일치: `ed2b6b88037b8bb39be2892247432ce8a00cee1fecbeea7f89a03b3195317579`. HEAD와 기존 미커밋 스크립트/보고서/근거 파일 바이트 보존 확인.
- [검증 기록](docs/review-evidence/20261130-market-verification.json), [출처 기록](docs/review-evidence/20261130-market-sources.json). 로컬 원문·화면: `artifacts/review-verification/market-nov30`. 통합 검사 로그: `artifacts/review-verification/2026-11-30T00-10-07-722Z`.
- 광고 비활성/환율 API 중단 상태 유지. 외부 제휴 전환·운영 GA4 수신·배포 검증은 수행하지 않음. commit/push/배포 없음.

## 실행 2 — 사용자 요청: 2027년 1월 전망으로 전환

오늘 아침 시장 업데이트 이후 사용자가 1월 예상에 맞춘 수정을 요청했다. 이 작업은 **전망 대상·표현·연결 화면의 전환**이며 시장 수치를 새로 수집하거나 12월 공시를 1월 공시로 재분류한 작업이 아니다. 시장 기준시각은 계속 **2026-11-30 09:00 KST**, 실제 가격·사건 관측일과 공시 확인일도 그대로다. 편집시각은 별도 `forecastEditorialUpdatedAt`에 기록했다.

### 변경

- 전망 제목·메타·OG·FAQ·구조화 데이터·표·요약·홈/뉴스 링크를 **2027년 1월**로 전환했다. 상단은 발권 판단 안내와 **1월 단계·금액 미확정 / 산정기간 진행 중**을 표시한다.
- 기존 디자인의 접기/펼치기를 재사용해 **12월 확정 공시**는 비교 자료로 접었다. 기존8개사 전망 공시표·원통화·노선·발권/결제 조건은 보존했다. 12월 확정 상태를 1월에 복사하지 않았다.
- 1월 참고 산정기간은 **11/16~12/15**로 구분한다. 이는 [SBS의 월별 국제선 여객 산정 방식 설명](https://www.youtube.com/watch?v=Gg_R-Klovjc)의 전전달16일~전달15일 주기를 다음 달에 적용한 **참고 기간**이다. [12월 산정기간 보도](https://www.yna.co.kr/view/AKR20261116121200003?section=culture%2Flife-information)의10/16~11/15와도 구분한다. 각 항공사의 1월 공시 원문으로 확정된 개별 적용 조건이라고 하지 않는다.
- 당일 종가 하락과 항공유 참고평가 반등·해상 위험을 별개 요인으로 설명한다. 공식 MOPS 평균·평균환율·단계·예상 금액·절감액은 추정하지 않고 null로 유지한다. 따라서 인하 기대만으로 발권을 미루라고 권하지 않는다.
- 피드 `meta/latest/forecasts`의 대상은1월, 비교 기준은12월이다. 현재 적용월은11/30 기준11월로 유지한다. 기존12월 전망은 `archive`로 옮기고 `announcedNotices`의12월 공시는 바이트 내용 그대로 보존한다.
- 새 전망 모듈은 이후 시장 업데이트의 값을 덮어쓰지 않게 **대상 월 메타데이터만 결합**한다. 더 나중의 전망 대상이 들어오면1월로 되돌리지 않는다. 다음 아침 작업도 12월 확정 공시와1월 전망을 분리해야 한다.

### 수정 파일

- `public/january-outlook.js`: 6개 언어1월 전망과 시장표·FAQ·뉴스 연결 문구.
- `public/_shared.js`, `public/data/forecast_feed.json`: 전망 메타데이터·이전 전망 아카이브. 오전 시장 스냅샷 보존.
- `public/forecast-guide.js`: 대상 연도를 포함한 제목과 대상월별 발권 안내.
- `public/home-sep20.js`: 검토된 전망 대상월로 홈 링크 표시. 달력 전환만으로2월 전망을 만들지 않음.
- `public/forecast.html`, `public/news.html`, `public/index.html` 및 연결 HTML 캐시 버전·초기 SEO 본문.
- `scripts/verify_january_outlook.cjs`, `scripts/verify_home_period.cjs`, `tests/december-notices.test.cjs`: 1월 미확정/12월 확정 분리, 아카이브 보존, 월경계·UI 검증.

### 검증 중 발견하고 수정한 사항

- 피드 보관 객체가 편집 객체를 공유해12월 `latest`가1월로 바뀌는 것을 보존 검사에서 잡았다. 시작 전 사본으로12월 보관본을 복구하고 깊은 비교로 확인한다.
- 기존 테스트는 전망을 항상12월로 가정했다. 확인된12월 공시 검증을 유지하면서1월 전망은 확정 항공사0개·금액null을 검증하도록 분리했다.
- 뉴스의 숨겨진 기존 CTA도1월 문구로 맞추고, 실제 보이는 관련 링크에서1월 진입을 확인한다.
- 중국어의 연도 포함 날짜 형식은 `1月`이므로 기존 월 단독 형식(`一月`)을 가정하던 검사 기대값을 맞췄다.

작업 전 사본: `artifacts/review-verification/january-outlook/before/`. 최종 검증 결과는 아래 추가한다. 기존 아침 작업과 사용자 변경을 보존했으며 commit/push/배포는 요청받지 않아 수행하지 않는다.

추가로 열린 탭의 자정 전환 검사에 남아 있던 `1월 전망 없음` 기대값을 수정했다. 날짜 변경이 전망을 만들어내는 것이 아니라 이번에 명시적으로 검토한 2027년 1월 전망을 유지하는지 확인하며, 2월 전망을 자동 생성하지 않는 검사와 원래 공시 확인일 보존 검사는 계속 유지한다. 수정 후 타이머 단독 검사와 전체 홈 월전환 검사가 통과했다.


### 실행 2 최종 소스 검증

- 전체 검사 15개와 단위 검사 132개 통과.
- 소스 digest: 31efe46b98de3469f28a0f9a2bce67c44e75220fa96c44c287096af7a24e663d
- 검증 로그: artifacts/review-verification/2026-11-30T01-02-43-869Z/summary.json

- 최종 `npm run verify:release`: 15개 검사 전부 통과, 내부 단위 검사 132/132 통과. 홈 월전환·뉴스·그래프·언어·제휴 링크·여행계획·계산기·SEO 정적 스냅샷 포함.
- `node scripts/verify_january_outlook.cjs`: 6개 언어 × 3개 폭(1440/390/320), 18개 조합 통과. 55초 후 화면 유지, 키보드 접기/펼치기, FAQ·구조화 데이터, JS 없는 초기 화면, 홈/뉴스 연결 확인. 예상 밖 오류 없음.
- 한국어 데스크톱·390px 모바일, 프랑스어320px 캡처 육안 확인. 제목·상단 발권 안내가 2027년1월로 표시되고 가로 넘침 없음.
- 기존218기사·61스냅샷·12월 공시 및 피드 아카이브 보존 검사 통과. 시장 값과 관측시각 유지. 후속 시장 업데이트의 가격·시각을 전망 모듈이 되돌리지 않는 검사 통과.
- 최종 전체 검사 시작·종료, 1월 전용 검사, 현재 소스 digest 모두 일치. `git diff --check` 통과.
- [1월 전환 검증 기록](docs/review-evidence/20261130-january-outlook-verification.json). 전용 화면: `artifacts/review-verification/january-outlook/screens`.
- 시장 자료 기준은 2026-11-30 09:00 KST. 1월 공식 평균·단계·금액 미확인 상태이며, 외부 제휴 전환·운영 분석 수신은 검증 범위 밖이다. commit/push/운영 배포 없음.
