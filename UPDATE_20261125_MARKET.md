# 2026-11-25 아침 시장·뉴스·전망 업데이트

## 실행 1 — 한국시간 09:00 자료 기준

- 자동화: `aero-surcharge`, 트리거 `2026-11-24T23:56:30.215Z`.
- 자료 기준: **2026-11-25 09:00 KST**. 실제 수집·검토·편집 시각을 기준시각으로 소급하지 않았다.
- 시작 HEAD: `76a2aab75609adf59edce55b611e1783e74d26e1`. 11월 19일의 기존 미커밋 수정 26개와 미추적 파일 7개를 확인하고 보존했다.
- 저장소/상위 경로의 AGENTS.md 유무, git 상태, `UPDATE_20261119_MARKET.md`, 월별 업데이트 runbook, source-provenance 운영 문서를 확인했다.
- 작업 시작 시 492개 파일을 SHA-256과 함께 `artifacts/review-verification/market-nov25/start-files/`에 별도 보존했다. 시작 상태는 같은 경로의 `start.json`에 있다.
- 이번 실행은 **로컬 수정·검증만** 수행한다. 커밋·푸시·운영 배포·제3자 메시지 발송은 하지 않는다.

## 반영 내용

1. **제주항공 12월 공시 추가**: 한국 출발, 1인 편도, USD **40 / 51 / 61 / 73 / 82 / 95**, 12월 1~31일 발권분. 공지 발표일은 11월 19일이며 오늘 발표된 기사로 표시하지 않는다.
2. 12월 확인 범위는 KE·OZ·BX·LJ·ZE·TW·7C **7개사, 44개 숫자 금액**이다. TW 6군의 원문 대시는 계속 null이다. OZ는 12월 1~16일만 적용하며 17일 이후 금액은 미확인이다.
3. 7C를 전망·뉴스·그래프·계산기·공통 데이터·항공사 상세 화면에 연결했다. 6개 언어의 확인 수, 적용기간, FAQ, SEO/구조화 데이터와 정적 화면을 맞췄다. 11월 현재 적용과 12월 발표 요율을 구분한다.
4. 최신 날짜가 확인된 환율·원유·항공유·IMO·Windward 자료를 반영했다. 뉴스 카드 6개를 추가하며 기존 200개 기사와 57개 원시 시장 스냅샷은 내용·순서를 보존한다.
5. 재렌더링 시 `jeju`가 들어간 최신 기사 ID가 과거 항공사 예외 처리에 걸려 중복 삽입되는 버그를 수정했다. 현재 기사 중복 제거를 과거 항공사 이름 예외보다 먼저 수행한다. 느린 로딩·요약 영역 복구 테스트가 이 문제를 검출했다.
6. 기존 결론 중심 전망 구조, 카드·그래프·URL·canonical·홈 상단 전망 연결을 유지했다. 날짜만 갱신하거나 mock/수집 실패값을 확정 데이터로 넣지 않았다.

## 새 시장 자료와 시간·가격 성격

| 항목 | 반영값 | 관측·발표 구분 | 성격 및 한계 |
|---|---|---|---|
| USD/KRW | **1,342.4 KRW/USD, 전일 대비 -3.5원** | 11/24 15:30 KST 서울 주간 종가. NEWSIS 최초 발표 11/24 15:32:08 KST, 수정 16:44:23 | 종가이며 장중·NDF·항공사 기간 평균·사이트 환산율이 아님 |
| Brent | **91.40 USD/bbl, +2.03 / +2.27%** | 11/24 정산. Reuters/Business Times 11/25 05:54:26 +08:00 = 06:54:26 KST 발표 | 2027년 1월물 선물 정산가. 장중 저점과 구분 |
| WTI | **82.05 USD/bbl, +1.88 / +2.35%** | 같은 11/24 정산, 2027년 1월물 | 원유 선물이며 항공유·공식 MOPS가 아님. 계약월은 Xinhua/NAMPA의 11/24 보도와 대조 |
| Singapore Jet | **139.99 USD/bbl, -1.66 / -1.2%** | CommodityScope 11/23 평가, 비교 관측일 11/20의 141.65 | 낮은 신뢰도의 민간 참고평가. 범위 139.06~140.61은 평가 범위이며 매수·매도호가/일중 고저가가 아님 |
| IATA/Platts | **세계 154.76(-8.9%), 아시아·오세아니아 145.10(-5.0%) USD/bbl** | 11/20 종료 주간. 공식 원본 표를 09시 전 다운로드하고 육안 확인 | 세계·지역 주간 평균이며 Singapore 일별 평가/항공사 산정기간 평균과 구분 |
| IMO | **누계 141건, 선원 사망 25명** | 공식 목록 `as at 23 November 2026` | 중동 지역 누계. 오늘 발생한 사고 수·호르무즈만의 피격 수가 아님. 다른 기관 보고와 합산하지 않음 |
| Windward | **통항 5척: 입항 4 / 출항 1, AIS 3 / dark 2** | 11/24 발행 화면의 11/23 관측 | 민간 제공자의 관측 집계. 전체 선박·원유 bpd·안전 통항 보장이 아님. 11/20~23의 dark 8척과 혼용하지 않음 |

환율·원유·IATA 이미지·IMO·Windward·OPEC 원문은 `2026-11-24T23:59:02~06Z`에 직접 HTTP 수신하여 09시 전 가용성을 기록했다. Singapore Jet는 기준시각 전 원문 web reader에서 확인했으나 직접 HTTP는 403이었다. 해당 web 요청의 정확한 초 단위 시각은 없으므로 꾸며 넣지 않았다. IATA·IMO·Windward의 최초 게시 시각도 미제공인 경우 null로 유지했다.

출처:

- 환율: [NEWSIS 원문](https://www.newsis.com/view/NISX20261124_0003881299), [뉴스1 교차 확인](https://www.news1.kr/finance/market-exr/6364489)
- 원유: [Reuters / The Business Times](https://www.businesstimes.com.sg/companies-markets/energy-commodities/oil-settles-us2-traders-weigh-continued-hormuz-ship-attacks), [Xinhua / NAMPA 계약월 확인](https://www.nampa.org/text/23074306)
- 항공유: [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob), [IATA 모니터](https://www.iata.org/en/publications/economics/fuel-monitor/), [IATA 원본 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)
- 해상: [IMO 공식 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx), [Windward 원문](https://insights.windward.ai/)

## 확인했으나 새 값으로 갱신하지 않은 항목

- [OPEC+ 11/1 결정](https://www.opec.org/pr-detail/620-1-november-2026.html): 12월 요구 생산량을 9월 수준으로 유지하는 원문을 재확인했다. 11/29 예정 회의는 이미 결정된 추가 증산으로 쓰지 않았다. 검색 범위에서 이를 대체하는 새 결정을 확인하지 못했다.
- [EIA 공식 주간 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_11_18/download/table6.csv): 11/18 발표, 11/13 종료 주간 미국 항공유 재고 **44.143백만 배럴**, 직전 **41.979**, 증가 **2.164**를 새로 내려받아 확인했다. 관측주와 발표일은 바꾸지 않았다. [공식 시계열](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?f=W&n=PET&s=WKJSTUS1)도 일치했다.
- [IEA 11/13 OMR](https://www.iea.org/reports/oil-market-report-november-2026): 공개 원문을 다시 읽었다. 10월 공급·수출 관측 및 2027년 전망을 11/25 실측 공급량으로 쓰지 않았다.
- UKMTO 219-26 최초 공지와 검색에 잡힌 UPDATE001 사이에 사건일·3건 재분류 차이가 있었다. [현재 incident 화면](https://www.ukmto.org/recent-incidents)은 본문을 0건으로 반환했다. 새 공격 날짜·건수를 확정하거나 IMO 누계에 더하지 않았다. [원 공지](https://www.ukmto.org/-/media/ukmto/products/20261124-ukmto_warning_219-26.pdf?rev=8d57662b37b844e3a680cf462d2cdac1)와 색인 결과는 연구 기록에 남겼다.
- 공식 MOPS 산정평균, 12월 공식 단계, 산정기간 평균 USD/KRW는 새 직접 자료를 얻지 못했다. 기존 보도 참고값을 공식 데이터로 승격하지 않았으며 새 단계·금액 전망을 추정하지 않았다.
- 선박 피격 당사자 주장, 공급 전망, 실제 원유 흐름, 선박 안전을 서로 대체하지 않았다. 최신 총 원유 통과량은 미확인이다.

## 항공사 확인 범위

| 항공사 | 12월 원문 확인 결과 | 조치 |
|---|---|---|
| KE | 공식 web 원문 9개 금액, 한국 출발 편도 KRW, 12/1~31 확인. 직접 HTML은 shell | 기존 금액 유지, 최초 확인일 보존 |
| OZ | 공식 원문 9개 금액, 한국 출발 편도 KRW, 12/1~16 및 17일부터 통합항공사 조건 재확인 | 이후 금액 미확인 유지 |
| BX | 기존 12월 원문 직접/web 접근 403 | 과거 검토 근거와 확인일 보존, 오늘 새로 검증한 것처럼 표시하지 않음 |
| LJ | 항공사 작성 GDS HTML 직접 수신. 12/1~31 편도 USD34/50/81/88 및 11월 비교값 확인 | 기존 4개 금액 유지, 없는 5번째 구간 미확인 |
| ZE | GDS 원문 조건 및 내장 원본 이미지 직접 다운로드·육안 대조. 12/1~31 편도 USD40/51/61/73/82/95 | 기존 값 유지 |
| TW | 11/19 게시 원문 12/1~31, 편도 KRW 6개 숫자·6군 대시와 노선 조건 재확인 | 원문 표 소제목의 11월 잔존 불일치 기록 유지 |
| 7C | 11/19 게시. 공식 스크립트가 사용하는 읽기 전용 JSON에서 표 6행과 조건 직접 확인 | 신규 반영 |
| RS | 항공사 GDS 목록과 공식 검색에서 12월 국제선 여객 금액 검증 불가 | 미확인 유지. 미발표라고 단정하지 않음 |
| YP | 공식 홈페이지 색인에서 12월 여객 공지 제목 확인. 목록/본문 직접 접근 403, web 목록은 내용 미노출 | 금액 미확인 유지. 화물 kg당 공지는 여객 요율에서 제외 |

원문 링크:

- [KE](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel), [OZ](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020), [BX](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431)
- [LJ](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147), [ZE](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153), [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752)
- [7C](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890), [RS GDS 목록](https://www.hanjinsabre.com/Airlinemain/Main/RS), [YP 목록](https://www.airpremia.com/a/ko/customer/notice)

7C의 실제 JSON 재수신 시각은 **2026-11-25T00:05:38.660Z = 09:05:38.660 KST**다. 11/19 발표 및 기준시각 전 공식 검색 본문과 대조한 것이며 09시 전에 직접 JSON 검증을 끝냈다고 기록하지 않았다. 제목·월·통화·편도·발권 기준·유아 면제·구매 후 차액 미조정 조건을 함께 보존했다.

7C 노선은 기존 공항 코드 매핑 중 원문 목적지·출발지 예외와 일치하는 **55개**로 제한했다. 부산/인천의 오사카·클락·괌 구간 차이를 확인했다. `ICN-ULN`, `CJU-XIY`, `ICN-NHA`는 별칭을 임의 변환하거나 원문에 없는 목적지를 추가하지 않고 12월 계산 미확인으로 둔다. 유류할증료 적용 노선 정보는 현재 운항일·좌석 공급 확인을 뜻하지 않는다.

현재 11월 값도 비교표 및 원문을 다시 확인했다. KE·OZ·7C·LJ·ZE는 12월 원문의 11월 비교값과 대조했고, [TW 11월 원문](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12722) 및 [YP 11월 원문](https://www.airpremia.com/a/ko/customer/notice/803)을 다시 열었다. YP는 USD48/64/107/187/236/296, 11/1~30 결제 기준, 11월부터 발권일 환율, 닝보 11/6부터 조건을 재확인했다. [RS 11월](https://flyairseoul.com/CW/ko/noticeContent.do?seq=11208&pageNo=1)·[BX 11월](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4420)은 403으로 재검증하지 못했으며 기존 값·기존 근거·확인일을 유지했다.

## 주요 수정·근거 파일

- `public/market-nov25.js`: 6개 언어 시장·뉴스·FAQ·전망 표시 및 신규 기사 6개.
- `public/_shared.js`, `public/data/forecast_feed.json`: 날짜·가격 성격을 구분한 새 스냅샷과 feed.
- `public/december-notices.js`, `public/source-provenance.js`: 제주항공 원문 대조 데이터와 독립 근거 해시.
- `public/december-update.js`, `public/graph-oct20.js`, `public/graph-interface.js`, `public/calculator-oct20.js`, `public/calculator-platform.js`: 7개사 안내, 그래프, 계산기와 노선 예외.
- `public/fuel-surcharge-jejuair.html`: 12월 공시 패널 추가. 11월 본문과 canonical은 유지.
- `public/sep04-update.js`: 기사 중복 삽입 원인 수정.
- 연결된 HTML: 변경 스크립트 캐시 버전 및 정적 본문·메타데이터 동기화.
- `docs/review-evidence/20261125-7c-december.json`: 공식 JSON 원문, 수신 시각, 비교 금액·조건, 55개 노선 검토 및 미해결 별칭.
- `docs/review-evidence/20261125-market-sources.json`: 출처별 단위·관측일·발표일·가용성·원본 해시·접근 실패.
- `scripts/verify_nov25.cjs`: 시작 dirty 상태 대비 기사·스냅샷 보존, 실제 소스 기대값, 6개 언어 및 모바일·데스크톱 검증.
- 기존 service-data/December/graph/calculator 검증은 **7개사·44개 금액** 계약으로 확장했다. BX의 UBN 출발지 제한 검증은 BX 범위로 유지하고 이미 별도로 확인된 TW의 ICN-UBN을 제거하지 않도록 했다.

## 검증 기록

- 기본 자동 테스트 `npm test`: **132/132 통과**.
- 개별 뉴스 검증: 느린 로딩, 재렌더링 중복 제거, 요약 영역 복구, 6개 언어, 필터·페이지 이동, 원문 링크·구조화 데이터, 모바일·지연 안정성 통과.
- 개별 그래프 검증: 7개사 12월 값, YP 11월 데이터, LJ/TW 공시 공란, OZ 기간 경계, 6개 언어·9개 통화, 실제 막대·툴팁·320px·12초 지연 검사 통과.
- 개별 계산기 검증: 제주항공 8개 출발지/목적지 예외의 11월→12월 금액·차액, 6개 언어, 기간 경계, 저장·복구, 변조된 금액 거부·미확인 상태 보존 통과.
- 최종 통합 검증 및 72개 화면 검사까지 통과했다. 실제 완료 시각·해시·근거 경로는 아래 완료 기록에 남겼다.
- 원문 요청은 읽기 전용이다. 로컬 UI 검증의 외부 요청은 차단했다. 실제 제휴 전환·GA4 수신·외부 계정·운영 배포 완료를 검증한 것은 아니다.
- 광고 비활성 및 환율 API 중단 상태를 유지했다. 운영 범위 digest는 기존 `58fe3f43f77319c5970c8cded41e3d9ef55705e08d59d2e06c3b007507f8de5b`와 같다.

## 한계와 후속 확인

RS·YP 12월 여객 금액, OZ 12/17 이후 금액, 공식 MOPS 평균·단계·기간 평균환율, 7C의 미해결 공항 별칭 3개는 확정하지 않았다. BX의 접근 실패는 BX의 당일 재확인 범위에만 한정했다. 최근 UKMTO 사건 재분류는 원문 전체를 확실히 대조하기 전까지 추가 사고 수로 반영하지 않는다.

11월 19일 미커밋 작업과 오늘 변경을 보존한 상태다. 이번 정기 작업에서 커밋·푸시·배포를 실행하지 않았으며 운영 사이트 반영 완료를 주장하지 않는다.

## 추가 정합성 확인

- 공통 feed의 `forecasts` 배열에 남아 있던 이전 시장 요약을 현재 `latest` 및 `announcedNotices`와 맞췄다. 확인 항공사·미확인 항공사·기준시각·요약의 일치 검사를 기존 자동 테스트에 추가했다.
- MOPS 관련 보도도 다시 열었다. [NEWSIS 10/16 원문](https://mobile.newsis.com/view_amp.html?ar_id=NISX20261016_0003828757)의 11월 참고값은 9/16~10/15 평균 USD173.89/bbl·414.03 cents/gal, 대한항공 27단계 보도다. [머니투데이 11/16 원문](https://www.mt.co.kr/index.php/industry/2026/11/16/2026111615451527605)의 12월 참고값은 10/16~11/15 평균 USD165.66/bbl·394.44 cents/gal, 25단계 보도다. 원문을 재확인했어도 언론 보도를 항공사 공식 산정 데이터로 바꾸지 않았다. 사이트의 공식 평균·공식 단계 필드는 미확인으로 유지한다.
- 시작 시 존재하던 미추적 파일 7개는 모두 바이트 단위로 보존됐다. HEAD는 `76a2aab75609adf59edce55b611e1783e74d26e1`, Git index 변경 없음. 오늘 변경한 기존 파일은 27개이며 시작 시 사용자 변경을 포함한 파일 기준으로 비교했다.
- 중간 통합 실행은 개별 검사 15개가 모두 통과했지만 실행 중 feed 정합성 수정으로 소스 해시가 바뀌어 전체 실패로 기록됐다. 이 결과를 최종 통과 근거로 사용하지 않고 고정된 최종 소스로 재실행한다.

## 실행 1 완료 기록

- 완료 시각: **2026-11-25 09:40:33 KST**. 자료 기준시각은 09:00 KST로 유지.
- 최종 `npm run verify:release`: **15/15 항목 통과, 종료코드 0**. 기본 자동 테스트 **132/132** 통과. URL/canonical, 제휴 코드, 플랫폼, 홈 월/상호작용, 뉴스, 그래프, 다국어 적용기간, 예약 플래너, 계산기, SEO 정적 스냅샷 포함.
- `scripts/verify_nov25.cjs`: **6개 페이지 × 6개 언어 × 2개 폭 = 72개 화면 검사 통과**. 12.5초 후 표시 안정성, 로컬 콘솔 오류·자산 실패 없음. 외부 서비스 호출은 차단.
- 최종 검증 시작·종료 및 72개 화면 검사의 소스 SHA-256 일치: `e45708e3fd6a7466fd6e916fe4396750325fe35258be975145d4485953438ebb`.
- 통합 검증 근거: `artifacts/review-verification/2026-11-25T00-32-17-105Z/summary.json` (시작 2026-11-25T00:32:17.107Z, 종료 2026-11-25T00:39:18.947Z).
- 화면·콘솔 검증 근거 및 PNG: `artifacts/review-verification/market-nov25/verification/verification.json`와 같은 폴더. 한국어 모바일 전망/제주항공 상세, 데스크톱 그래프 스크린샷을 육안으로도 확인했다.
- 검증 요약: `docs/review-evidence/20261125-market-verification.json`.
- 기존 기사 200개·원시 시장 스냅샷 57개 및 시작 시 미추적 파일 7개 보존. Git HEAD와 index 변경 없음. 운영 digest도 이전 값과 같음. 검토용으로 직접 시작한 4426 포트 서버는 종료했다.
- 커밋·푸시·운영 배포는 실행하지 않았다. 운영 사이트나 제휴 전환의 정상 동작을 이번 로컬 검사로 보증하지 않는다.
