# 2026-12-17 아침 시장·공시 검토

기준은 한국시간 09:00. 이후 조회 시 원자료의 관측일과 당시 공개 근거를 따로 확인했다. [당일 출처·응답 시각·해시와 KE 대조표](docs/review-evidence/20261217-market-sources.json)에 원문 주소와 확인 범위를 기록했다. 응답 성공만으로 유효한 공시로 보지 않았다.

## 발권 판단

[대한항공 국제선 공시](https://www.koreanair.com/contents/footer/customer-support/notice/2027/2701-infuel?pageNum=1)에서 본문·두 열·적용 기간을 대조했다. 표의 과거 접근성 캡션은 적용월 판단에서 제외했다. 12/16 보도로 공개 사실을 확인했다. 공지 자체에 게시 시각이 없어 공시일 필드는 비워 뒀다. 직접 HTTP는 본문 없는 셸, 별도 모델은 403이어서 웹에서 공개된 표를 읽었다.

한국 출발 1인 편도 KRW. 2026년 12월 발권은 12월 요율, 2027년 1월 1~31일 발권은 아래 차기 요율을 적용한다. 좌석 없는 만 2세 미만 면제, 별도 할인 없음. 탑승 시점 요율 차이는 사후 정산하지 않는다. 해외 출발편과 항공권 총액은 따로 확인한다.

| 거리(mi) | 12월 | 1월 | 대표 노선 |
|---|---:|---:|---|
| ~499 | 50,800 | 34,600 | ICN–FUK |
| 500~999 | 69,500 | 46,600 | ICN–NRT |
| 1,000~1,499 | 97,500 | 65,300 | ICN–HKG |
| 1,500~1,999 | 120,200 | 81,200 | ICN–HAN |
| 2,000~2,999 | 169,600 | 102,500 | ICN–BKK |
| 3,000~3,999 | 172,200 | 103,800 | ICN–DPS |
| 4,000~4,999 | 231,000 | 171,700 | ICN–HNL |
| 5,000~6,499 | 336,400 | 232,900 | ICN–LAX |
| 6,500~9,999 | 377,800 | 256,900 | ICN–JFK |

- [아시아나 12월 공지](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020)는 대한항공으로 이동해 본문 재확인 불가. 기존 12월 1~16일 발권 기록만 보존했다. [통합 안내](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2609-rservation-information)상 17일은 출발일 기준 편명 전환이다. OZ 독립 1월 요율 또는 기존 발권분의 소급 변경으로 처리하지 않았다.
- [진에어](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) 11/16 공지, [TW](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) 11/19 공지의 12/1~31 발권 편도 각각 USD·KRW 확인. [제주항공](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) 12월 USD 편도 응답과 [이스타](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153)·[에어서울](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=RS&TAB=3&BID=90302) 12월 표 이미지 해시가 직전 보관본과 동일했다. RS는 방향이 명시되지 않아 거리별 왕복 계산에 넣지 않았다. [에어부산](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431)은 403으로 재검증 제한.
- [에어프레미아](https://www.airpremia.com/a/ko/customer/notice/821) 11/24 공지. 직접 요청은 403, 공개 웹에서 12/1~31 결제일 기준 편도 USD 45·59·99·173·218·273과 발권일 환율 조건을 대조했다. [화물 운임](https://cargo.airpremia.com/ko/support/notice/138)과 국내선 자료는 제외했다. KE 외 8개사 1월 한국발 국제선 여객 요율은 미확인이다. 미발표로 단정하지 않는다.

## 시장과 해상 안전

- [뉴시스](https://mobile.newsis.com/view_amp.html?ar_id=NISX20261216_0003911460) 12/16 14:20:54 KST와 [연합뉴스](https://www.yna.co.kr/view/AKR20261216130200003) 15:04 KST의 보도 기준 11/16~12/15 MOPS 평균은 133.61 USD/bbl, 직전 165.66, 적용 단계 25→17이다. 보도 인용 필드로 구분했다. 공시 본문에서 확인할 수 없는 원자료 평균·적용 환율·공식 단계 및 전사 공통 예상액은 비웠다.
- [조선비즈](https://biz.chosun.com/policy/policy_sub/2026/12/16/2DOBLKHVZVCSPM32XL27HSN4VE/) 12/16 16:05 KST 보도. 서울 15:30 주간 종가 1,350.0원/달러, 전일 대비 +5.6원. 장중 호가나 항공사 환산 평균에 사용하지 않았다.
- [PFL](https://pflpetroleum.com/reports/petroleum-daily-report-12-16-2026/) 12/16 정산, HTTP 최종 수정 21:25:58 UTC. 2027년 2월 Brent 86.18(+3.01), 1월 WTI 78.34(+2.26) USD/bbl. [Schneider](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx) 월물 대조, 새 세션 Last 제외. HTTP 수정 시각은 최초 발표 시각과 구분했다.
- [IATA](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)는 원본 동일, 12/11 종료 주간 세계 130.86·아시아/오세아니아 127.14 USD/bbl 유지. [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob)의 12/15 FOB 민간 평가 117.45 USD/bbl은 최초 공개 시각 미확인. 12/14 이력도 119.24로 달라 과거 스냅샷을 유지하고 신규 지표에서는 제외했다.
- [미 EIA 12/16 주간 자료](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_16/download/psw01.2.csv) 최종 수정 16:04:32 UTC. WKJSTUS1 12/11 종료 주간 미국 항공유 재고 44,258천 배럴, 전주 43,620 대비 +638천 배럴. 4주 평균과 구분했다.
- [Windward](https://insights.windward.ai/) 12/16판 최종 수정 22:21:01 UTC. 12/15 18시~16일 18시 UTC 호르무즈 추정 14건, 입·출 각 7건. [IMO](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx) 12/16 표기 누계 167건·사망 27명은 수정 시각을 확인할 수 없어 지표에는 12/15자 기록을 날짜와 함께 남겼다. 마지막 표시 사건일은 12/14이다. [UKMTO](https://www.ukmto.org/recent-incidents) 403. 누계 차이를 일일 공격 수로, 선박 통항을 공급량·안전 회복으로 해석하지 않았다.
- [IEA 12/11 보고서](https://www.iea.org/reports/oil-market-report-december-2026)의 11월 호르무즈 석유 흐름 추정 1,180만 배럴/일은 월간 참고치다. [OPEC 발표 목록](https://www.opec.org/press-releases.html)과 11/29 [7개국](https://www.opec.org/pr-detail/623-29-november-2026.html)·[장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html) 원문 확인. 12/14 대화와 개별 발언을 새 공동 생산 쿼터로 반영하지 않았다.

## 변경과 운영

원격 main c33c0e2까지 fast-forward 후 기존 대한항공 안내와 기사 보존. 별도 로컬 전일 보고서는 제외했다. 공통 데이터와 피드의 1월 확인 항공사를 KE로 맞추고 12월 공시 묶음과 보관 자료를 분리했다. 뉴스 5건, 전망과 FAQ, 정적 HTML, 스크립트 버전, 계산기 원문 검증과 회귀 검사를 갱신했다.

1월 조회에서 공시가 있어도 계산기에는 확인 중으로 남았던 문제 하나에 집중했다. 공시상 주요 노선 중 87개 조합을 대조표에 등록했고 기존 선택기가 KE를 지원하는 76개 조합에 한해 조회 가능하다. 전체 운항 스케줄을 뜻하지 않는다. 유효한 발권월 비교와 후속 승인 수수료 변화를 관찰한다. 당일 변경의 수익 효과는 미확인이다. 제휴 링크·동의·광고 설정은 유지했다. 관리자용 수치와 원고는 버전 관리에서 제외했다.

[블로그](https://aerosurcharge.blogspot.com/) 공개 글 두 건과 계산기 링크 확인. 관리자 계정 일치 및 중복 여부 확인이 어려워 새 글은 비공개 초안으로 보류했다. LinkPrice 승인·취소·지급과 사이트별 GA4 방문·제휴 실적은 확인할 수 없었다.


## 로컬 검증 및 배포 기준

기존 두 테스트의 고정 전제(1월 공시 없음, 12월 외 전부 이전 원장)를 독립 1월 증빙·과거 원장 대조로 갱신했다. 초기 검사 실패와 비교 기준 수정 중 실행한 검사는 배포 근거에서 제외했다. 다른 조건일 때 비교를 막는 로직은 유지했다. 같은 노선은 기존 비교 기준을 사용하고 원문 구간을 별도로 대조하도록 수정했다.

- 최종 npm run verify:release 15/15 통과. 단위 테스트 132건, URL·정적 스냅샷·홈·뉴스·그래프·계산기·제휴 검사 포함. 소스 해시 일치 확인. 광고는 비활성, 운영 검토 대기 상태 유지.
- scripts/verify_dec17.cjs 6페이지 × 6언어 × 390/1440px 72조합. 기사 276건 및 이전 스냅샷 74건 보존, 신규 5건, canonical·구조화 데이터·12.5초 후 되돌림·콘솔 오류 검사 통과. 15초 후 전망 및 뉴스 추가 확인. 외부 요청을 차단해 광고·제휴 실적을 발생시키지 않았다.
- ICN→NRT·BKK·JFK 12월→1월 1인 편도 차액 각각 −22,900원, −67,100원, −120,900원 및 원문 링크를 데스크톱과 모바일에서 검증했다. 항공권 총액 절감으로 해석하지 않는다.
- 배포 대상은 main의 add 20261217 news and forecast, Vercel aero-surcharge 및 https://aero-surcharge.com/ 이다. 커밋 이후의 실제 배포 영수증은 동일 일자 로컬 보고서에 추가한다.
