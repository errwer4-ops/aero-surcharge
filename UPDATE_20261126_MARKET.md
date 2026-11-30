# 2026-11-26 아침 시장·뉴스·전망 업데이트

## 실행 1 — 09:00 KST 자료 기준

- 자동화 `aero-surcharge`, 트리거 `2026-11-26T00:02:54.124Z`.
- 자료 기준시각은 **2026-11-26 09:00 KST**. 시작 자체가 09시 이후이므로 오늘 자료 수신을 09시 이전으로 소급하지 않았다. 발표·수정 시각, HTTP Last-Modified 또는 이전에 저장한 원문과 동일한 해시를 기준시각 전 가용성 근거로 구분했다.
- 시작 HEAD `451ab171805e3bccca3d9727bedae55a9e5c3757` (`add 20261125 news and forecast`), 작업 트리와 index가 깨끗했다. 저장소/상위 AGENTS.md 유무, 최신 11/25 보고서, 월별 업데이트 runbook, 출처 검증 운영 문서를 확인했다.
- 451개 파일과 SHA-256을 `artifacts/review-verification/market-nov26/start.json` 및 `start-files/`에 보존했다.
- 이번 실행은 **로컬 수정·검증만** 수행한다. 커밋·푸시·배포·제3자 메시지 발송을 하지 않는다.

## 반영 내용

1. 11/25 서울 환율 종가와 원유 선물 정산가, EIA의 새 항공유 주간 재고, Windward의 새 통항 관측을 공통 데이터·전망·뉴스에 반영했다.
2. 6개 언어 뉴스 카드 4개를 추가했다. 기존 206개 기사와 58개 시장 스냅샷은 그대로 보존한다. 현재 11월 적용 요율, 발표된 12월 요율과 미확인 전망을 구분한다.
3. 12월 확인 범위는 기존 **7개사·44개 숫자 금액**을 유지한다. 항공사 공시 금액과 최초 검증일, 기존 노선 예외·공란·통화·편도·기간 조건은 바꾸지 않았다.
4. 공통 feed의 `meta`에 남아 있던 **11/19 기준시각·6개사 안내**를 현재 본문·7개사 공시 목록과 맞췄다. `latest`, `forecasts`, `meta.inputs`, `meta` 사이의 기준시각·시장 편집일·공시 검증일·요약을 대조하는 검사를 추가했다.
5. 전망의 결론 우선 구조, 기존 지표 5행·카드·그래프·URL·canonical·제휴 링크와 다국어 기능을 유지했다. FAQ·SEO·구조화 데이터·초기 HTML을 동기화했다.

## 확인된 시장 자료

| 항목 | 반영값 | 관측·발표·가격 성격 |
|---|---|---|
| USD/KRW | **1,343.2원, +0.8원** | 11/25 15:30 KST 서울 주간 종가. 시장 종가이며 장중·NDF·기간 평균·사이트 환산율이 아님 |
| Brent | **94.61 USD/bbl, +3.21 / +3.51%** | 11/25 정산, 2027년 1월물 선물 |
| WTI | **83.68 USD/bbl, +1.63 / +1.99%** | 11/25 정산, 2027년 1월물 선물 |
| 미국 항공유 재고 | **43.204백만 배럴**, 전주 44.143, **-0.939** | EIA 11/25 발표, 11/20 종료 주간 등유형 항공유 재고. 세계 공급량·원유 재고·Singapore 가격과 구분 |
| Windward | **통항 7척 = 입항 4 + 출항 3**, AIS 2 + dark 5 | 11/26 발행 화면의 11/25 관측. 지원선 등 포함, 전체 통항·원유 bpd·안전 통항 보장이 아님 |

출처와 가용성:

- [세계비즈 원문](https://segyebiz.com/newsView/20261125515316): 11/25 16:43:42 KST 게시. 원문 수정시각은 16:43:41로 1초 앞서는 메타데이터 불일치가 있어 그대로 기록했다. [뉴스핌 원문](https://www.newspim.com/news/view/20261125001100) 16:05 KST 발표도 주간 종가·전일 대비를 확인한다.
- [Reuters / MarketScreener](https://www.marketscreener.com/news/oil-slips-over-1-as-supply-glut-prospect-offsets-middle-east-disruption-fears-ce7851dbdf80ff2c): 최초 11/24 23:23 EST, 최종 수정 **11/25 15:24 EST = 11/26 05:24 KST**. web reader에서 본문을 확인했다. 직접 HTTP가 200이어도 반환된 challenge HTML은 원문 근거로 쓰지 않았다.
- [Xinhua / The Star](https://www.thestar.com.my/news/world/2026/11/26/crude-futures-settle-higher): 본문과 HTML JSON-LD에서 1월물·정산가·두 자리 백분율을 대조했다. 최초 11/25 20:13Z, 수정 21:30:37Z, 모두 기준시각 전이다. Reuters의 3.5%·2% 반올림 표현과 구분했다.
- [EIA 날짜별 원본 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_25/download/table6.csv): 열 날짜 11/20·11/13과 Kerosene-Type Jet Fuel 행을 확인했다. [공식 시계열](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=W&n=PET&s=WKJSTUS1)의 **43,204천 배럴**과 일치한다. CSV Last-Modified는 11/25 16:27:16Z로 기준시각 전이다. 이를 최초 게시시각으로 단정하지 않았다. 시계열의 다음 발표일은 12/2이며 시각은 미확인이다.
- [Windward 원문](https://insights.windward.ai/): HTTP Last-Modified **11/25 20:02:53Z = 11/26 05:02:53 KST**. 실제 수신은 09시 이후다. 화면 발행일·관측일·서버 수정시각을 구분했다.

후티의 Ras Tanura 정유시설 공격은 Reuters에 인용된 **당사자 주장**으로 표시했다. 이 작업에서 피해 규모나 생산 중단을 독립 확인한 사실로 다루지 않았다. 선박 통항 수에서 원유 물동량이나 안전 회복을 도출하지 않았다.

## 재확인 후 기존 관측값 유지 / 보류

- [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob): 오늘 공개 원문 역사표에서 **11/23 139.99 USD/bbl**을 다시 확인했다. 새 **11/24 134.16(-5.83·-4.2%)**, 평가 범위 133.06~134.78도 보이지만 최초 발표시각·09시 전 공개 근거가 없다. 새 값은 보류하고 11/23 값을 **이전 관측일 참고값**으로 표시한다. 직접 HTTP는 403이다. 어느 값도 공식 MOPS 산정평균·체결가·결제가격으로 쓰지 않는다. 평가 범위는 불확실성 범위이며 일중 고저가나 매수·매도호가가 아니다.
- [IATA / Platts 주간 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg): 새로 내려받아 육안 확인했다. **11/20 종료 주간 세계 154.76(-8.9%), 아시아·오세아니아 145.10(-5.0%) USD/bbl**로 동일하다. Last-Modified 11/23 07:06:32Z. 세계/지역 주간 평균이며 항공사 산정기간 평균과 다르다.
- [IMO 공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx): **11/23 기준 누계 141건·선원 사망 25명**으로 동일하고 이전 저장 원문과 SHA-256도 같다. 최신 목록 사건은 11/20 CAPTAIN LEON 손상·오염 없음이다. 오늘 신규 사고 수로 바꾸지 않았다.
- [UKMTO 최근 사건](https://www.ukmto.org/recent-incidents): 직접 403, web 본문은 0 reports. 자료 접근 결과가 사고 부재를 뜻하지 않으므로 새 공격 건수·날짜를 확정하거나 IMO 누계와 합산하지 않았다.
- [OPEC+ 11/1 공식 결정](https://www.opec.org/pr-detail/620-1-november-2026.html): 12월 요구 생산량을 9월 수준으로 유지한다는 원문과 11/29 예정 회의를 재확인했다. 더 새로운 채택 결정을 확인하지 못했으며 회의 전망을 결정으로 쓰지 않았다.
- [IEA 11/13 OMR](https://www.iea.org/reports/oil-market-report-november-2026): 공개 Highlights를 다시 읽었다. 10월 원유 흐름과 2027년 전망은 과거 관측·모형 전망이며 현재 해상 안전의 증거가 아니다. 직접 HTTP403은 별도로 기록했다.
- [NEWSIS 10/16](https://mobile.newsis.com/view_amp.html?ar_id=NISX20261016_0003828757)과 [머니투데이 11/16](https://www.mt.co.kr/index.php/industry/2026/11/16/2026111615451527605) 보도 원문도 재확인했다. 11월 참고 평균 173.89 USD/bbl·414.03 cents/gal·KE 27단계, 12월 보도 평균 165.66·394.44·25단계는 **보도 참고값**이다. 공식 평균·공식 단계·기간 평균환율 필드를 임의로 채우지 않았다.

## 항공사별 확인 범위

| 항공사 | 이번 확인 | 처리 |
|---|---|---|
| KE | 공식 web 본문 11월/12월 9개 비교행, 한국 출발 KRW 편도, 12/1~31 발권 | 동일 값·기존 검증일 유지 |
| OZ | 공식 HTML 9개 비교행, KRW 편도, 12/1~16 및 17일부터 통합 조건 | 이후 금액 미확인 유지 |
| BX | 공식 색인의 11월/12월 4개 비교행 확인. 직접·web open은 403 | 새 직접 검증으로 표시하지 않고 기존 검토 근거 유지 |
| LJ | 항공사 작성 GDS HTML 4개 비교행, USD 편도, 12/1~31 | 원문에 없는 5번째 12월 금액은 미확인. 11월 5번째 값도 오늘 표로 재검증했다고 하지 않음 |
| ZE | 항공사 GDS 조건·원본 표 PNG 새 수신 및 육안 확인, 6개 비교행 | 동일 값·노선 조건 유지 |
| TW | 12월과 11월 공식 HTML 각각 확인. KRW 편도·발권기간·노선군 | 6군 대시/null 유지. 12월 표의 과거 소제목 불일치 기록 유지 |
| 7C | 공식 읽기 전용 JSON, billboard 0000000890의 6개 비교행·출발지·편도·발권·유아 면제·구매 후 차액 미조정 조건 | 전일 확인된 USD40/51/61/73/82/95와 같음 |
| RS | GDS 목록에서는 11월 공시 확인. 해당 공식 항공사 작성 공지 및 원본 이미지에서 11월 KRW69,100/80,000/100,300/115,200/122,000 확인 | 12월 금액은 미확인, 미발표라고 단정하지 않음 |
| YP | 공식 색인에 11/24 게시 12월 여객 공지 제목 존재, 직접 403 및 본문 미확보. 11월 803의 공식 색인 본문 6개 USD값·결제일·발권일 환율·닝보 11/6 조건 확인 | 12월 금액 미확인. 화물 kg당 요율·왕복 전체 운임 공지는 제외 |

공시 원문:

- [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel), [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020), [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431)
- [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147), [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153), [ZE 원본 표](https://cdn.topasweb.com/topas-attach/board/editor/202611/202611171247168542590.png)
- [TW 12월](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752), [TW 11월](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12722), [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890)
- [RS 목록](https://www.hanjinsabre.com/Airlinemain/Main/RS), [RS 11월 공지](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=89808), [RS 원본 표](https://www.hanjinsabre.com/dext5editordata/2026/10/20261019_082112861_82591.png)
- [YP 공지 목록](https://www.airpremia.com/a/ko/customer/notice?page=3), [YP 11월](https://www.airpremia.com/a/en/customer/notice/803)

## 수정 파일과 검증

- `public/_shared.js`: 새 날짜별 시장 스냅샷. 이전 58개 보존, 항공사 공시·사이트 환산율은 변경하지 않음.
- `public/market-nov26.js`: 6개 언어의 시장 요약·FAQ·표·새 뉴스 4개. 기존 206개 기사 내용·순서 보존.
- `public/data/forecast_feed.json`: 최신 관측값 및 부가 메타데이터 정합성 수정.
- `public/forecast.html`, `public/news.html`, `public/index.html`: 연결 스크립트·초기 본문·SEO 동기화. 나머지 직접 연결 HTML은 공통 스크립트 캐시 버전만 갱신.
- `scripts/verify_nov26.cjs`: 실제 시작 상태 대비 기사·스냅샷·공시 보존, 검증 원문 기대값·미확인 상태·메타데이터 정합성, 6개 언어·두 화면 폭·12.5초 후 안정성 검사.
- `docs/review-evidence/20261126-market-sources.json`: 단위·관측일·발표일·원문 URL·수신 시각·해시·접근 실패·미반영 사유.
- 원문과 화면 검증 PNG는 `artifacts/review-verification/market-nov26/`에 저장. 원본 HTTP 200 여부만으로 진짜 본문이나 공식 검증 완료를 판정하지 않았다.
- 기본 자동 테스트 **132/132 통과**. 최종 통합 검사와 최종 소스로 재실행한 화면 검사도 통과했다. 실제 완료 기록은 아래와 같다.
- 중간 통합 실행은 부가 메타데이터 정합성 수정 직전에 직접 시작한 프로세스 트리만 종료했다. 이 중단 실행은 통과 근거로 사용하지 않고 최종 소스로 새로 실행했다.

로컬 UI 검사에서는 외부 API·광고·분석 요청을 차단한다. 실제 제휴 전환·GA4 수신·운영 배포를 검증한 것이 아니다. 광고 비활성 및 환율 API 중단 설정을 유지하며 새 라이브러리를 설치하지 않았다.

## 남은 확인 사항

RS·YP 12월 여객 금액, OZ 12/17 이후 금액, 공식 MOPS 산정평균·공식 단계·기간 평균환율은 미확인이다. Singapore Jet의 더 새로운 평가값은 기준시각 전 공개 여부를 검증하지 못해 보류했다. 기존 7C 공항 별칭 3개 미해결 상태도 유지한다. 어느 미확인 항목도 추정값이나 mock으로 채우지 않았다.

## 실행 1 완료 기록

- 완료: **2026-11-26 09:20:46 KST**. 자료 기준시각은 09:00 KST로 유지.
- 최종 `npm run verify:release`: **15/15 항목 통과, 종료코드 0**. 기본 자동 테스트 **132/132** 통과. 홈 월 전환·상호작용, 뉴스 중복/로딩, 그래프·툴팁·9개 통화, 언어·기간 전환, 계산기·플래너, URL/canonical, 제휴 코드, SEO 정적 본문 포함.
- `node scripts/verify_nov26.cjs`: **6개 페이지 × 6개 언어 × 2개 화면 폭 = 72개 검사 통과**. 12.5초 후 표시 안정성, 로컬 콘솔 오류·자산 실패 없음. 최종 메타데이터 수정 후 재실행한 결과다.
- 기존 기사 **206개**, 과거 스냅샷 **58개**, 항공사 공시 파일과 사이트 환산율 보존. 새 기사4개, 새 스냅샷1개만 추가.
- 검증 시작·종료 및 72개 화면 검사 소스 해시 일치: `d467f721d4852fab3c5fc155d888128cb9c7d5c7807cd32e6a0b84486187f227`.
- 통합 결과: `artifacts/review-verification/2026-11-26T00-13-00-819Z/summary.json` (종료 2026-11-26T00:20:07.780Z).
- 화면 결과: `artifacts/review-verification/market-nov26/verification/verification.json`. 같은 폴더에 72개 화면 PNG 및 펼친 시장 지표·갱신 뉴스 확대 확인 PNG를 저장했다.
- 최초 추가 캡처는 접힌 근거 영역의 비표시 표를 직접 캡처하려다 대기 시간 초과했다. 실제 근거 요약을 클릭해 펼친 후 정상 캡처했고 화면을 육안 검토했다. 제품 오류로 판정하지 않았다.
- 검증 요약: `docs/review-evidence/20261126-market-verification.json`.
- HEAD `451ab171805e3bccca3d9727bedae55a9e5c3757` 및 index 변경 없음. 운영 설정 digest 동일, 커밋·푸시·배포 미실행. 검사 스크립트가 직접 생성한 로컬 서버·브라우저는 종료했다.
