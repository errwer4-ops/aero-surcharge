# 2026-12-11 시장·뉴스·전망 업데이트

## 실행 범위와 보존

- 자료 기준시각: **2026-12-11 09:00 KST**. 예약 실행은 09:00:50 KST에 시작됐으며 최초 수집은 09:01 이후다. 관측일·공개일·수집일을 분리하고 정확한 기준시각 전 공개를 입증하지 못한 자료는 그 한계를 표시했다.
- 시작 HEAD/main: `92d36642862adb6980eb8608414881dd121e66b3` (`add 20261210 news and forecast`). 시작 시 `UPDATE_20261210_MARKET.md`에 전일 배포·측정 확인 내역이 미커밋으로 남아 있었다. 해당 내용을 보존한다.
- 저장소 운영 지침, 전일 보고서 및 `docs/ops/revenue-pilot-20261204.md`를 읽었다. 사용자 한시적 위임에 따라 검증된 관련 변경만 커밋·일반 push·실제 aero-surcharge 프로젝트 운영 반영까지 확인한다. 로컬 `.vercel`의 다른 프로젝트는 배포 대상으로 사용하지 않는다.
- 기존 항공사 요율, 사이트 환산율, 공시의 적용 조건, 257개 과거 뉴스, 70개 과거 시장 스냅샷, URL/canonical과 6개 언어를 보존한다. mock/수집 실패값을 가격에 반영하지 않는다.

## 확인·반영한 시장 자료

| 항목 | 관측값과 성격 | 공개·검증 근거 |
| --- | --- | --- |
| USD/KRW | 12/10 서울15:30 기준 1,321.2 KRW/USD, 전일 대비 +1.3원 | 연합뉴스 외국환표 12/10 15:36, BusinessKorea 17:44·수정18:20 보도 대조. 장중·야간·항공사 평균 및 사이트 환산율과 별개 |
| Brent | 12/10 2027년2월물 선물 정산 90.18 USD/bbl, +0.48(+0.5%, 제공자 표기) | PFL 12/10 일일 보고서와 Schneider Feb27 Close90.18/Previous89.70 대조 |
| WTI | 12/10 2027년1월물 선물 정산81.91 USD/bbl, −0.10(−0.12%) | PFL 및 Schneider Jan27 Close81.91 대조. 새 세션 Last81.14는 제외 |
| Singapore jet | CommodityScope 12/9 FOB 민간평가126.91 USD/bbl, 직전12/8 125.77 대비 +1.14(+0.9%, 제공자 표기), 범위125.54~127.45, confidence low | 원문 웹 조회. 직접 HTTP는403. 정확한 최초 공개시각 미제공. 공식 Platts MOPS·산정기간 평균·체결 종가로 사용하지 않음 |
| IATA 주간 | 12/4 종료 주간 세계144.61, Asia & Oceania136.82 USD/bbl, 변화 없음 | 오늘 받은 공식 표 이미지 육안 대조. 12/7 08:00:42UTC Last-Modified. 일일 Singapore MOPS가 아님 |
| IMO | 12/10 기준 중동지역 사고 누계156건·사망26명 | 오늘 읽은 공식 목록. 최신 표시 사건은 여전히12/7 UMM SLAL 손상. 이전155→156의 증가를12/10 신규 공격으로 해석하지 않음. 정확한 수정시각/09시 전 공개 여부 미확인, 엄격한 cutoff 수치 필드는 null 유지 |
| Windward | 12/9 18:00UTC~12/10 18:00UTC 실제 통항4건 추정(입항3·출항1, dark3) | 12/10판, Last-Modified12/10 20:26:23UTC. 나머지1건은 합계−dark로 계산. 원문 AIS신호21건 중18건 spoofing 설명을 실제 통항21건으로 혼동하지 않음 |
| EIA | 12/4 종료 주간 항공유 재고43.620million bbl, 이전45.431, 변화−1.811;12/9 발표 | 새로 받은 psw01.2 CSV Weekly WKJSTUS1과 시계열 대조. 4주평균44.099를 주간값으로 사용하지 않음. 새 관측치가 없어 기존 날짜·기사 유지 |

PFL 응답 Last-Modified는12/10 20:28:33UTC로 기준시각 전이지만 최초 기사 발표시각을 뜻하지 않는다. 제공자의 해상 공격·공급 전망 설명을 독립 확인 사실로 확대하지 않았다. 통항 건수는 원유 수송량·선박 안전·항공유 가격을 대체하지 않는다.

OPEC 공식11/29 두 결정문과 보도자료 목록을 다시 확인했다. 목록 최상단12/4 Energy Dialogue는 신규 생산 목표 발표가 아니다. 새 수치 발표를 확인하지 못해 기존 근거를 유지한다. IEA 홈페이지는12/11 December OMR 일정을 표시했으나09시 전 본문 공개·수치는 검증하지 못해 반영하지 않는다. UKMTO 직접 요청403은 해당 원문 확인에만 제한했다.

주요 원문:

- [연합뉴스 외국환표](https://www.yna.co.kr/view/AKR20261210149500002), [환율 변화 대조](https://www.businesskorea.co.kr/news/articleView.html?idxno=283448)
- [PFL12/10 보고서](https://pflpetroleum.com/reports/petroleum-daily-report-12-10-2026/), [Schneider 계약별 Close](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx)
- [CommodityScope Singapore FOB](https://commodityscope.com/markets/jet-singapore-fob), [IATA 주간 원표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)
- [IMO 공식 사고 목록](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx), [Windward 원문](https://insights.windward.ai/)
- [EIA 주간 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/psw01.2.csv), [EIA 항공유 시계열](https://www.eia.gov/dnav/pet/pet_stoc_wstk_a_EPJK_sae_mbbl_w.htm)
- [OPEC 42차 회의](https://www.opec.org/pr-detail/628-29-november-2026.html), [7개국 결정문](https://www.opec.org/pr-detail/623-29-november-2026.html), [OPEC 목록](https://www.opec.org/press-releases.html), [IEA 일정](https://www.iea.org/)

## 항공사 공시 확인

- KE:12/1~31 발권·한국 출발·편도 KRW50,800~377,800을 공식 웹 원문 재확인. 공지 내부의 낡은2025년9월 표제는 본문 적용기간과 구분했다.
- OZ: 직접502 후 웹 원문으로12/1~16 발권·편도 KRW57,500~322,400과12/17 통합항공사 기준 전환 문구를 재확인. 이후 요율을 임의 연장하지 않았다.
- YP: 직접403 후 웹 원문으로12/1~31 결제·편도 USD45/59/99/173/218/273,12월부터 발권일 기준 원달러환율 적용 문구 확인.
- LJ: GDS 항공사 공지12/1~31 발권·최초 출발지/편도 USD34/50/81/88 확인.
- TW: 공식12월 공지·12/1~31 발권·편도 KRW40,100/69,600/86,900/112,400/121,700/미운항/272,900 확인.
- 7C: 공식 JSON billboardNo0000000890의12월 구간별 USD40/51/61/73/82/95 확인.
- ZE: 항공사 GDS 공지와 원본 표 이미지 USD40/51/61/73/82/95 확인.
- RS: 항공사 GDS12월 공지·발권12/1~31, 원본 노선별 표 KRW64,200/73,600/91,000/104,400/112,400 확인. 거리 구간을 추론해 계산기 항목을 만들지 않음.
- BX: 공지 직접403으로 이번 실행의 원문 재확인은 미완료. 기존 확인일/요율을 유지하며 새 확인으로 표시하지 않음.
- 9개사 관련 공식 도메인/GDS 검색에서 새로운 **2027년1월 국제선 여객** 요율을 검증하지 못했다. 검색 누락 가능성이 있으므로 '발표가 없다'고 단정하지 않는다. 이미 나온 국내선1월·화물12월하반기/1월상반기 공시는 국제선 여객 산정 자료에서 제외한다.
- 1월 참고 산정기간11/16~12/15는 진행 중이다. 공식 MOPS/평균환율·단계·확정금액 미확인/null 유지.

항공사 원문 URL·HTTP 결과·수집시각·SHA256은 `docs/review-evidence/20261211-market-sources.json`에 기록했다.

## 변경과 금요일 수익화 점검

- `_shared.js`에12/11 스냅샷 추가, `forecast_feed.json` 최신 입력 동기화, `market-dec11.js`에4개 날짜별 뉴스와6개 언어 전망·근거·FAQ 반영. 첫 안내는 '일정이 정해졌다면 총액 비교부터'를 유지하고 일일 상승을1월 확정 인상으로 표현하지 않는다.
- news/forecast 정적 본문·FAQ·구조화 데이터 동기화 및 직접 연결13개 HTML의 공통 데이터 버전 갱신. 과거 기사/공시·제휴 링크·광고 비활성·동의 구조 유지.
- 우선 병목: 검색 유입→노선 조회→제휴 클릭→실제 인정 실적을 같은 기간·정의로 연결하는 측정 부족. 가설은 제휴 동선 변경의 효과를 판단하기 전에 측정 차이를 분리해야 한다는 것이다. 기준값은 비공개 체크포인트에 관측기간별 저장한다.
- 오늘 LinkPrice 기존 탭에는 전일 보고서가 남아 있었지만12/4~10 새 조회 시 로그인 화면으로 이동했다. 전일 화면을 최신 실적으로 재사용하지 않는다. 발생·취소·확정·지급의 최신 상태는 미확인. 사용자 재로그인이 필요하다.
- GA4 이벤트 보고서를 새로 읽고12/4~10 필터로 실제 조회·이벤트를 확인했다. Search Console은 완료기간12/2~8이므로 날짜·동의·집계 정의가 다른 값을 나누어 전환율을 만들지 않는다. GA4 총수익은 제휴 정산 원장이 아니다.
- 결과: 확정 수익 발생을 입증하지 못했다. 제휴 실험 클릭/자가 예약/계정 변경/광고 활성화 없음. 표본과 정산 지연 때문에 기존12/4 항공검색 딥링크 및12/7 안내 실험의 성과를 단정하지 않고 유지한다.
- 다음 주 우선순위: LinkPrice 최신 발생·취소·확정·지급 보고서 복구, 동의 후 실제 사용자 이벤트와 검색 유입 측정 차이 점검,1월 국제선 공시 및OZ12/17 전환 적용기간 검증. 신규 실험은 이 측정 확인 후 한 곳씩 진행한다.
- 계정 집계 원본은 Git 제외 `artifacts/review-verification/revenue-pilot-20261204/checkpoint-20261211.json`에 보관한다. 공개 문서에 계정 식별자·주문정보·인증정보를 넣지 않는다.

## 검증 및 배포

검증과 실제 배포 결과는 완료 후 아래에 구분하여 추가한다.

### 최종 로컬 검증

- release15개 검사 전부 통과(기본 테스트132개 포함), 일일72개 화면 조합 통과. 기존257개 기사·70개 스냅샷·공시·환산율 보존, 신규4개 기사.12.5초 지연 안정성과 오래된 제휴 안내 복구 확인.
- 별도 뉴스/전망6개 언어12개 검사 통과. 모바일390px·데스크톱1440px 전망 첫 화면, 모바일 항공유/해상 기사 화면을 육안 확인. 가로 넘침·페이지 오류 없음. 외부 요청 차단, 제휴 클릭 미발생.
- 최종 소스 SHA256: `d3f4a248b544cad1b1db10f7efc61e380904b1c8be3fdce3e4d9185c55e96a93`. 공개 검증 요약: `docs/review-evidence/20261211-market-verification.json`.
- origin/main fetch 후 HEAD와 동일(0 ahead/0 behind) 확인. 시작 시 미커밋 전일 보고서까지 해시 동일하게 보존했고 관련 파일만 명시적으로 스테이징한다.

### 커밋·원격 전송

- 커밋: `20c9497190e485629514fd7a6095c504e99db6f8` — `add 20261211 news and forecast`. 관련22개 파일만 명시적으로 스테이징했다.
- 일반 `git push origin main` 성공: `92d3664..20c9497`. force push 없음.
- 실제 운영 프로젝트 배포: https://vercel.com/errwer4-8344s-projects/aero-surcharge/FdxaGKHF8r3y6uRPJj1fHKEoFj7j — 최초 확인 pending. 최종 상태/운영 파일 검증은 아래 후속 기록과 구분한다.

### 최종 운영 반영 확인

- 실제 운영 프로젝트 `aero-surcharge`의 커밋20c9497 배포가 **Ready / Production**. 완료시각2026-12-11 09:27:06 KST, 소요8분53초. 사용자 운영 도메인 `https://aero-surcharge.com`이 이 배포에 연결됨을 화면에서 확인했다. Vercel 원격 release15개 검사와 브라우저 설치 모두 통과. Node22 우선 적용 경고는 기존 설정이며 실패가 아니다.
- GitHub Data validation run48680348932 completed/success. Vercel GitHub 상태도 aero-surcharge success(별도aero-v36도success).
- 운영20개 파일 HTTP200 및 정규화SHA256 로컬 일치. 뉴스/전망6개 언어12개 운영검사, 모바일390px·데스크톱1440px 홈ICN→NRT 조회·YP12월 그래프·에어서울 원문표·KE계산기6개 화면검사 통과. 가로 넘침/페이지 오류 없음, 외부 요청은 차단해 제휴·분석 실적을 만들지 않았다. 운영 모바일 전망/해상 기사도 육안 확인했다.
- 배포 증거: `artifacts/review-verification/market-dec11/deployment-status.json`, `production-files.json`, `verification/live-visual-verification.json`, `verification/live-core.json`.
- HEAD와origin/main은 동일(0 ahead/0 behind). 코드 변경은 모두 배포됐고, 이 최종 배포 영수증만 로컬 보고서에 추가했다. 영수증을 위한 불필요한 재배포는 하지 않았다.
- 남은 항목: BX 직접원문 접근,1월 공식MOPS/단계/금액,일부 자료의 정확한 공개시각,LinkPrice 재로그인 후 최신확정/지급 조회. 이것들을 완료로 처리하지 않는다.
