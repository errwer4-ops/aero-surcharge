# Aero Surcharge 2026-12-22 시장·공시 점검

## 평일 오전 9시 실행

기준시각은 2026-12-22 09:00 KST(00:00 UTC)다. 09:01:57 KST 실행 요청을 받아 이후 수집한 원문에서 기준시각 전 공개가 확인되는 내용만 사용했다. 시작 버전은 main f9b6ec69. 기존 12/16·17·18·21 보고서의 로컬 변경은 제외했다. [원문 응답 시각·해시와 7C 요율 및 노선](docs/review-evidence/20261222-market-sources.json)은 확인 시각과 게시 시각을 구분한다. HTTP 성공만으로 공시 확인 처리하지 않았다.

## 12월과 1월 발권 비교

한국 출발 국제선 1인 편도, 공시 통화 기준. 2026년 12월 1~31일 발권분이 현재 적용된다. 아래 1월은 2027년 1월 1~31일 발권분이다. OZ의 종료일과 YP 결제 기준은 별도로 적용한다. 외국 출발 귀국편은 이 자료로 확정할 수 없다.

- **신규 7C** [제주항공 공지 목록](https://www.jejuair.net/ko/customerServiceCenter/notice.do?limit=25&pageNum=1)과 [12/21 게시 1월 공시](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000909&pageNum=1), [11/19 게시 12월 공시](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890)를 확인했다. 동적 본문은 공식 noticeDetail.json의 공지번호 909·890 응답에서 6개 구간의 노선 문구와 금액을 대조했다. 유상·무상 항공권에 적용하며 좌석을 쓰지 않는 만 2세 미만 유아는 면제한다. 발권 후 차액 징수·환급은 없다.

| 제주항공 예시 | 12월 USD | 1월 USD | 차이 USD |
|---|---:|---:|---:|
| 부산 → 오사카 간사이 | 40 | 27 | −13 |
| 인천·김포 → 오사카 간사이 | 51 | 34 | −17 |
| 부산 → 클락 | 61 | 41 | −20 |
| 인천 → 클락, 부산 → 괌 | 73 | 49 | −24 |
| 인천 → 괌 | 82 | 56 | −26 |
| 인천 → 싱가포르 | 95 | 64 | −31 |

표의 차이는 유류할증료에 한정한다. 기존 공항 매핑 중 동일 구간을 확인한 55쌍에 적용했고 운항 여부를 보증하지 않는다. 월별 보관함의 2027.01에 공식 표 응답과 인쇄용 재구성 PDF·PNG, 확인 기록을 저장했다. 항공사 발행 PDF가 아니다.

| 항공사 | 확인 근거와 적용 범위 |
|---|---|
| KE | [12월](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) 50,800~377,800원 → [1월](https://www.koreanair.com/contents/footer/customer-support/notice/2027/2701-infuel) 34,600~256,900원. 12/16 발표 보도, 상세표에 게시 시각 미표기 |
| LJ | [11/16 공지](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) → [12/16 항공사 GDS](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=LJ&TAB=3&BID=90455) 1월 23·33·55·60 USD |
| ZE | [11/17 공지](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) → [12/16 항공사 GDS](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90452)와 [표](https://cdn.topasweb.com/topas-attach/board/editor/202612/202612161601435529926.png) 1월 27~64 USD |
| RS | [11/17 공지](https://flyairseoul.com/CW/ko/noticeContent.do?seq=11283&pageNo=1) → [12/16 공지](https://flyairseoul.com/CW/ko/noticeContent.do?seq=11363&pageNo=1) 1월 42,600~73,300원 |
| TW | [11/19 공지](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) → [12/18 공지](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12763) 1월 26,700~182,600원. 6군은 계속 공란 |
| OZ | [기존 공시](https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020)가 통합 페이지로 이동한다. 종전 기록은 12/1~16에 한정한다. 독립 1월 요율로 이월하지 않았다 |
| BX | [12월 공지](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431) 색인 확인. [12/21 여행사 안내](https://help.myrealtrip.com/hc/ko/articles/51235412658317-2027%EB%85%84-1%EC%9B%94-1%EC%9D%BC-%EB%B6%80-%EC%9C%A0%EB%A5%98%ED%95%A0%EC%A6%9D%EB%A3%8C-%EB%B3%80%EB%8F%99-%EC%95%88%EB%82%B4)에 1월 표가 있으나 공식 목록 403 및 [GDS](https://www.hanjinsabre.com/Airlinemain/Main/BX)에서 원문 미확인. 차기 요율 보류 |
| YP | [11/24 공지](https://www.airpremia.com/a/ko/customer/notice/821) 12/1~31 결제 기준 45~273 USD. 공식 목록 직접 접근 403. [12/16~1/15 화물](https://cargo.airpremia.com/ko/support/notice/138)은 kg 기준으로 제외. 1월 여객 원문 미확인 |

## 시장과 선박 안전

- [연합뉴스 12/21 15시 30분 KST](https://www.yna.co.kr/view/AKR20261221121400002)와 [통화표](https://www.yna.co.kr/view/AKR20261221123400002)에서 USD당 1,332.4원, 5.7원 하락을 확인했다. 서울 15시 30분 기준가이며 야간 종가나 항공사 환산율로 사용하지 않는다.
- [PFL 12/21 보고서](https://pflpetroleum.com/reports/petroleum-daily-report-12-21-2026/)의 공개 메타데이터는 21:39:47 UTC다. [연합 보도 전재](https://www.koreadaily.com/article/20261221125134535)와 [직전 거래일](https://www.yna.co.kr/view/AKR20261219007200072)을 비교했다. 21일 ICE 브렌트 2027년 2월물 90.61(+0.59, +0.66%), NYMEX WTI 1월물 81.94(+0.69, +0.85%) USD/bbl 정산가다. WTI 2월물 81.64는 분리했다.
- [12/16 뉴시스](https://mobile.newsis.com/view_amp.html?ar_id=NISX20261216_0003911460)와 [연합뉴스](https://www.yna.co.kr/view/AKR20261216130200003)의 대한항공 11/16~12/15 MOPS 133.61 USD/bbl, 25→17단계는 보도 인용으로 한정한다. 공식 산정 원자료와 평균 환율을 직접 검증하지 못했다. 1월 공개 요율과 차기 2월 전망을 구분하고 2월 단계·금액을 산출하지 않았다.
- [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob) 12/18 싱가포르 FOB 122.30(121.70~123.65) USD/bbl은 제3자 평가다. 최초 게시 시각 미확인으로 최신값 승격을 보류했다. [IATA](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg) 원본 수정 12/14 07:54 UTC, 12/11 종료 주간 세계 130.86, 아시아·오세아니아 127.14 USD/bbl로 관측 기간을 유지했다. [EIA 12/16 발표](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_16/download/psw01.2.csv) 12/11 미국 등유형 항공유 재고 44,258천 배럴은 가격과 별개다.
- [Windward](https://insights.windward.ai/) 12/20 18:00~21 18:00 UTC에 호르무즈 통항 추정 12건(입항 11, 출항 1), AIS 신호 2건과 비가시 추정 10건. 최종 수정 21일 20:07:34 UTC. 지연 탐지 가능. [IEA 12/11 월보](https://www.iea.org/reports/oil-market-report-december-2026)는 11월 해협 석유 흐름을 일평균 1,180만 배럴로 추산한다. 통항 횟수만으로 원유 수송량·선박 안전을 단정하지 않았다.
- [IMO](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx) 12/21 표기 누계 175건·선원 사망 30명과 12/20 SHENG HAI LONG·SHT2 피해 기록은 페이지 공개 시각을 확인하지 못해 최신 지표에서 보류했다. 12/17 누계 171건·27명은 기준 전 저장 원문에서 재확인한 과거 값이다. [UKMTO](https://www.ukmto.org/recent-incidents) 직접 조회 403. [12/21 보도](https://kr.investing.com/news/commodities-news/article-2215432)의 벌크선 피격은 가해 주체를 독립 검증하지 못해 따로 집계하지 않았다.
- [11/29 OPEC+ 7개국](https://www.opec.org/pr-detail/623-29-november-2026.html)의 해상 운송·보험 비용 우려와 [장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html)의 2027년 생산 기준 논의를 재확인했다. [발표 목록](https://www.opec.org/press-releases.html)에서 기준 전 추가 생산 변경 결정을 확인하지 못했다.

## 구현과 운영

[공시 원장](public/source-provenance.js), [공통 수치](public/_shared.js), [피드](public/data/forecast_feed.json), [다국어 뉴스와 전망](public/market-dec22.js), [홈](public/index.html), [제주항공](public/fuel-surcharge-jejuair.html), [전망](public/forecast.html), [뉴스](public/news.html), [그래프](public/fuel-surcharge-graph.html), [계산기](public/fuel-surcharge-calculator.html)를 갱신했다. 291개 기존 기사와 과거 수치, 12월 공시 자료를 보존했다. 오늘 추가한 카드 4건의 사이트 갱신일과 원문 날짜를 분리했다.

이번 수익화 과제는 제주항공 조회에서 생기던 1월 비교 공백을 줄이는 것이다. 공시를 대조할 수 있으면 발권월 판단을 마치는 비율이 올라간다는 가설이다. 공시 5→6사, 항공사별 공항 쌍 283→338건, 양월 차액 비교 269→324건으로 늘었다. 나머지 KE 11건과 TW 3건은 근거가 부족해 차액을 비웠다. 유효 조회 중 비교 완료 비율과 이후 승인 수수료를 따로 본다. 제휴 링크·조건·광고 설정은 유지했다. 실제 방문·전환·승인·지급 효과는 미확인이다.

[블로그](https://aerosurcharge.blogspot.com/) 공개 글 2건과 계산기 링크는 정상이다. 계정 선택 단계에서 관리자 확인이 되지 않아 예약·임시 글 조회와 새 글 발행을 보류했다. 원고와 운영 지표는 Git 제외 경로에만 보관했다. 본사이트 소개·문의와 개인정보·쿠키 안내는 응답을 확인했다. 블로그의 별도 안내 경로, 양쪽 AdSense 심사·정책·인증 CMP와 수익 상태는 미확인이다.

## 검증

[일일 검증](scripts/verify_dec22.cjs)에서 6개 화면 × 6개 언어 × 2개 폭(390/1440px), 언어 전환, 12.5초 후 상태, canonical·구조화 데이터, 기사 보존, 그래프와 스크립트 오류를 점검했다. 72개 화면 조건과 이전 공시·기사 보존 검사가 통과했다. 홈과 계산기의 338개 조합 불일치 0건. 비교에서 계산기로 이동할 때 ICN–NRT·2명·두 발권월 유지, 공란과 왕복 추정 표시도 점검했다. 외부 광고와 실제 제휴 클릭은 차단했다.


초기 검증에서 직전 기사 수 기준을 291건으로 바로잡고 제주항공의 11월 시점에서 1월 설명이 나타나는 문제를 수정했다. 기존 11월 아카이브는 유지하고 한국시간 12/1과 1/1에 각각 현재 요율 40~95, 27~64 USD가 안내되는지 검사했다. 중간 실행의 로컬 포트 충돌 후 최종본에서 npm run verify:release 15/15, 기본 테스트 132/132, 일일 72개 화면 조건, 제주항공 출발지 7건 검색·공시 링크와 콘솔 검사를 통과했다. 최종 검증 기록은 로컬 artifacts/review-verification/2026-12-22T00-21-58-201Z/summary.json에 보관했다.

운영 대상은 [aero-surcharge.com](https://aero-surcharge.com/)에 연결된 aero-surcharge다. 커밋명은 add 20261222 news and forecast. 커밋과 배포 후 확인 결과는 로컬 보고서에 후속 기록한다.
