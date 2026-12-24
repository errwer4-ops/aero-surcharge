# Aero Surcharge 시장·공시 점검 2026-12-24

## 오전 9시 자료 기준

한국시간 12월 24일 09:00(UTC 12월 24일 00:00)까지 공개된 내용을 대상으로 했다. 요청은 08:55:42에 도착했다. 기준시각 전 수집한 표와 이후 검토한 공시의 공개일을 구분했다. [원문 수집 기록](docs/review-evidence/20261224-market-sources.json)에 URL과 응답 시각, 최종 변경 헤더와 해시를 남겼다. 응답이 화면 틀에 그친 경우 실제 웹 본문을 별도로 확인했다. 시작 main은 3b0660d이며 기존 12/16·17·18·21·22·23 보고서의 로컬 변경은 보존했다.

## 12월 발권과 1월 발권

[에어부산 공식 목록](https://www.airbusan.com/content/common/customercenter/noticeList)의 12월 17일 등록일과 [1월 공시 4442](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4442), [12월 공시 4431](https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431)을 브라우저에서 대조했다. 일반 HTTP 요청은 403이었다. 12월 24일은 사이트 반영일이다.

한국 출발 국제선 1인 편도, 공시 통화 USD. 12월 1~31일 발권과 2027년 1월 1~31일 발권을 비교했다.

| 에어부산 노선 예시 | 12월 | 1월 | 1월 차액 |
|---|---:|---:|---:|
| 부산→나리타, 후쿠오카, 간사이 등 | 40 | 27 | −13 |
| 인천→나리타, 홍콩, 타이베이 등 | 71 | 48 | −23 |
| 부산→코타키나발루, 인천→치앙마이 등 | 84 | 57 | −27 |
| 방콕, 발리 | 98 | 66 | −32 |

최초 출발 국가 기준이 전체 여정에 적용된다. 좌석을 점유하지 않는 만 2세 미만 유아는 면제한다. 발권 후 변경분은 추가 징수·환급하지 않는다. 공시 구간과 기존 출발지 매핑이 맞는 [38개 조회 조건](docs/review-evidence/20261224-bx-january.json)만 연결했다. 운항 일정은 별도 확인이 필요하다. 사이트 왕복 표시는 한국 출발 편도 두 배의 참고값이다. 할증료 차액으로 항공권 총액 차이를 보장할 수 없다.

### 다른 항공사

다음 6개사도 12월 1~31일과 1월 1~31일 한국 출발 국제선 1인 편도 발권분을 다시 확인했다. 금액은 인천→나리타 예시다. 요율을 재사용하기 위해 기존 공시의 확인일을 바꾸지 않았다.

| 항공사 | 12월 공시 | 1월 공시 및 발표일 | 통화와 금액 |
|---|---|---|---|
| 대한항공 | [12월](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel) | [1월](https://www.koreanair.com/contents/footer/customer-support/notice/2027/2701-infuel) 12/16 발표 보도, 표 게시 시각 미표기 | KRW 69,500 → 46,600 |
| 진에어 | [12월](https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147) | [12/16](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=LJ&TAB=3&BID=90455) | USD 50 → 33 |
| 이스타항공 | [12월](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153) | [12/16](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90452) [첨부표](https://cdn.topasweb.com/topas-attach/board/editor/202612/202612161601435529926.png) | USD 51 → 34 |
| 에어서울 | [12월](https://flyairseoul.com/CW/ko/noticeContent.do?seq=11283&pageNo=1) | [12/16](https://flyairseoul.com/CW/ko/noticeContent.do?seq=11363&pageNo=1) 도쿄 구간 | KRW 73,600 → 49,300 |
| 트리니티항공 | [12월](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752) | [12/18](https://www.trinityairways.com/app/customerCenter/notice/retrieve/12763) [GDS 대조](https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=TW&TAB=3&BID=90481) | KRW 69,600 → 46,600 |
| 제주항공 | [12월](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890) | [12/21](https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000909&pageNum=1) 양월 공식 JSON 대조 | USD 51 → 34 |

대한항공의 표 설명과 TW의 본문 표 제목 일부에 과거 월이 남아 있어 적용일과 실제 표 열을 따랐다. TW 6군 공란은 그대로 두었다. [아시아나 통합 안내](https://www.koreanair.com/contents/footer/customer-support/notice/2026/2609-rservation-information)에서 12/17 출발부터 대한항공 운항을 확인했다. 기존 OZ 12/1~16 기록을 보존하고 별도 1월 가격은 추가하지 않았다. [에어프레미아 11/24 공시](https://www.airpremia.com/a/ko/customer/notice/821)는 12월 결제일 기준이다. [공식 목록](https://www.airpremia.com/a/ko/customer/notice)과 [GDS](https://www.hanjinsabre.com/Airlinemain/Main/YP)에서 1월 여객 원문은 확인하지 못했다. [화물 공시](https://cargo.airpremia.com/ko/support/notice/138)는 비교에서 제외했다.

## 시장·항공유

- [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob)의 12/22 Singapore Jet FOB 평가액은 121.76 USD/bbl로 직전 평가보다 1.23달러(+1.0%) 높았다. 평가 범위 121.47~122.56은 일중 고저가가 아니다. 웹 표를 08:58:21 KST까지 확인했고 최초 게시 시각은 미확인이다. 일별 민간 평가와 공식 산정평균을 구분했다.
- [IATA 주간 원표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg)의 12/18 종료 주간 평균은 세계 124.24 USD/bbl(−5.1%), 아시아·오세아니아 121.70(−4.3%)이다. 표 최종 변경은 12/22 10:18:09 UTC다. [EIA 12/23 발표](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_23/download/psw01.2.csv)의 12/18 미국 등유형 항공유 재고는 44,943천 배럴로 [12/11](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_16/download/psw01.2.csv) 44,258천 배럴보다 685천 배럴 증가했다. WKJSTUS1 주간 행을 사용했다.
- [뉴시스](https://mobile.newsis.com/view_amp.html?ar_id=NISX20261216_0003911460)와 [연합뉴스](https://www.yna.co.kr/view/AKR20261216130200003)의 12/16 대한항공 발표 보도에서 11/16~12/15 MOPS 133.61 USD/bbl 및 25→17단계를 확인했다. 원시 시계열과 공식 평균 환율은 미확인이다. 2월 산정평균·단계·금액을 일일 지표로 추산하지 않았다.
- [연합뉴스 12/23 15:31 KST](https://www.yna.co.kr/view/AKR20261223131100002)와 [15:37 환율표](https://www.yna.co.kr/view/AKR20261223132700002)에서 서울 15:30 기준가 1,338.9 KRW/USD(−0.4원)를 확인했다. 장중 시세·야간 종가·발권 환산율과 구분했다.
- [PFL 12/23 21:42:31 UTC](https://pflpetroleum.com/reports/petroleum-daily-report-12-23-2026/)와 [신화통신 12/24 04:34:11 중국시간](https://www.news.cn/20261224/bb43dd8076c647b8a9b91d41cc271886/c.html)에서 12/23 선물 정산가를 대조했다. 두 유종 모두 2027년 2월물로 브렌트 90.65 USD/bbl(−3.25, −3.46%), WTI 81.29(−3.05, −3.62%)다.

## 공급과 해상 안전

- [Windward](https://insights.windward.ai/)의 12/22 18:00~12/23 18:00 UTC 호르무즈 통항 추정은 14건이다. 입항 7·출항 7, AIS 식별 3·비가시 추정 11로 사후 탐지 가능성이 있다. 최종 변경은 12/23 20:49:22 UTC다. [IEA 12/11 월보](https://www.iea.org/reports/oil-market-report-december-2026)의 11월 석유 흐름 추정 1,180만 배럴/일과 단위가 다르다.
- [IMO 12/23 표](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx)는 중동 광역 누계 사고 180건, 선원 사망 30명이다. 08:56:39 KST에 원문을 수집했다. [UKMTO 266](https://www.ukmto.org/-/media/ukmto/products/20261223-ukmto_warning_266-26.pdf?rev=e72d12b4db4b4cffa1783a97c7f6052c)은 12/23 10:48 UTC 이라크 바스라 남쪽 유조선 피해에 관한 회사 보안책임자 신고다. 미상 발사체에 의한 경미한 피해와 선원 안전을 신고한 것으로, 공격 주체를 특정하거나 IMO 집계에 더하지 않았다.
- [OPEC+ 7개국 성명](https://www.opec.org/pr-detail/623-29-november-2026.html)과 [장관회의](https://www.opec.org/pr-detail/628-29-november-2026.html)의 11/29 발표, [12/14 대화 등 공식 목록](https://www.opec.org/press-releases.html)을 확인했다. 기준시각까지 새 공동 생산량 변경 결정은 확인하지 못했다.

## 적용과 운영

[출처 검증](public/source-provenance.js)·[공통 데이터](public/_shared.js)·[피드](public/data/forecast_feed.json)·[6개 언어 기사 5건](public/market-dec24.js)과 [홈](public/index.html)·[전망](public/forecast.html)·[뉴스](public/news.html)·[계산기](public/calculator-platform.js)·[그래프](public/graph-oct20.js)를 갱신했다. 과거 기사 299건과 월별 기록을 유지했다.

기존 비교 화면에서 BX의 1월 가격 공백을 해소하면 유효한 월 비교와 이후 총액 확인이 늘어나는지 본다. 검증 대상 338건 중 324건에서 376건 중 362건으로 비교 가능 범위가 늘었다. 이는 기능 검증 수치다. 제휴 주소·통화·표시·동의·광고 설정은 유지했다. GA4와 검색 실적은 기간이 달라 별도로 기록했다. 링크프라이스는 로그인 화면이 열려 승인 상품과 딥링크 조건, 발생·취소·확정·지급 수익을 확인하지 못했다. 배포 후 전환 효과는 미확인이다.

[블로그](https://aerosurcharge.blogspot.com/) 공개 글 두 편 및 실제 계산기 링크를 확인했다. 관리자 계정을 확인할 수 없어 예약·임시 글 확인과 발행을 보류했다. 차액 환급·좌석 미점유 유아 면제 관련 원고와 운영 실적은 Git 제외 폴더에만 보관했다.


## 로컬 검증과 배포 준비

- 기본 테스트 132개 모두 통과. [일일 화면 검사](scripts/verify_dec24.cjs)에서 전일 재고 증감·발표일과 IMO 대조값을 수정해 다시 실행했다. 홈·전망·뉴스·그래프·계산기·제주항공 × 6개 언어 × 390/1440px의 72개 조합 통과. 12.5초 지연 후 상태, FAQ·구조화 데이터·canonical, 콘솔 오류와 과거 데이터 보존을 확인했다.
- 홈·계산기 376건 대조, 차액 362건, 불일치 0건. 320px와 키보드 이동, BX 나리타 출발지별 차액, 부산발 코타키나발루·울란바토르·발리, 인천발 치앙마이를 확인했다. 그래프와 공시 링크도 6개 언어로 확인했다. 광고·외부 제휴 클릭은 하지 않았다.
- 최초 배포 검사 중 일일 검사 파일을 수정해 소스 변경 감지가 작동했다. 최종 npm run verify:release 재실행 15/15 통과. 시작·종료·일일 검사의 소스 해시 일치. 로컬 증빙은 artifacts/review-verification/2026-12-24T00-15-52-234Z/summary.json과 market-dec24/verification에 보관했다.
- 커밋명 add 20261224 news and forecast. 배포 대상은 Vercel aero-surcharge 및 [운영 도메인](https://aero-surcharge.com/)이다. 배포 후 확인 기록은 이 보고서의 로컬 사본에 추가한다.
