# 2026-12-15 시장·뉴스·전망 업데이트

## 실행 범위

- 사용자의 재실행·검증·커밋·배포 요청에 따른 지연 실행. 자료 기준은 **2026-12-15 09:00 KST**이며 실제 수집·수정 시각과 구분했다. 오전 트래픽 비교는 이 작업의 완료로 집계하지 않는다.
- 시작 HEAD `bdd758b10660f23c2052f73cb5d9f07fc7bbcfe0`. 미커밋 `UPDATE_20261214_MARKET.md`, `scripts/verify_platform.cjs`를 시작 사본과 해시로 보존했다. 후자는 전일 검증에서 확인한 첫 방문 배너의 설정 버튼 선택 수정이며 오늘 release 검사에 포함한다.
- 저장소·상위 AGENTS.md 검색 결과 없음. 운영 문서와 최신 보고서, 비공개 블로그 기록을 확인했다. 기존 266개 기사·72개 시장 스냅샷·공시 요율·환산율·제휴 식별자·동의·광고 상태를 보존한다.

## 검증된 자료

| 항목 | 관측값·성격 | 발표 및 확인 한계 |
| --- | --- | --- |
| USD/KRW | 12/14 서울15:30 1,322.3 KRW/USD | 연합뉴스15:35 발표. 재확인한12/11 1,327.7과 비교한 −5.4원은 계산값. 야간·장중·항공사 평균과 구분 |
| Brent | 12/14 2027년2월물 정산84.78 USD/bbl, +0.01 | PFL PDF 및 Schneider 계약별 Close 대조. +0.01%는 계산·반올림 |
| WTI | 12/14 2027년1월물 정산77.52 USD/bbl, +0.32 | PFL Settle 및 Schneider 새 세션 Previous 대조. 장중77.40 제외; +0.41% 계산 |
| IATA 항공유 | 12/11 종료 주간 세계130.86 USD/bbl, −9.5%; 아시아·오세아니아127.14, −7.1% | 원표 이미지 육안 확인. Last-Modified12/14 07:54:30UTC. 공식 MOPS 산정평균 아님 |
| Singapore 항공유 | 민간 FOB 평가12/11 119.71 USD/bbl 유지 | CommodityScope 원문은 여전히12/11.12/14 새 평가 미확인, 날짜를 오늘로 바꾸지 않음 |
| IMO | 12/14 기준 중동 누계160건·사망27명 | 새 확인 행은12/13 AL SIDDEEQ와12/11 CAPTAIN LEON 손상. 누계+3을 하루 신규 공격3건으로 쓰지 않음. 정확한 수정시각 미제공 |
| Windward |12/10 18UTC~12/11 18UTC 통항6건 추정(입4·출2,dark2) 유지 | 새 원문도12/11판. 오늘 통항량·원유 흐름·안전 회복으로 해석하지 않음 |

- PFL PDF의12/14 3:48PM 표시는 시간대 미명시. HTTP Last-Modified12/14 21:13:50UTC는 기준시각 이전이지만 최초 게시시각과 동일시하지 않는다.
- OPEC12/14 GECF 대화 원문은 협력·장기 전망이며 새 수치 생산목표가 아니다.11/29 결정문을 재수집했다. IEA12/11 보고서의11월 공급103.1million b/d(−2.3),호르무즈 월간흐름11.8은 원문에서 재확인했으며 새 기사로 복제하지 않는다.
- EIA12/9 발표·12/4 종료 주간 항공유 재고43.620million bbl(전주45.431)은 새 CSV와 시계열에서 재확인. 잘못된 table6 요청404는 수집 실패로 제외했다. UKMTO403, IEA 직접403은 웹 원문 확인 가능 여부와 나누어 기록한다.

원문: [환율12/14](https://www.yna.co.kr/view/AKR20261214128300002), [전 거래일12/11](https://www.yna.co.kr/view/AKR20261211132100002), [PFL PDF](https://pflpetroleum.com/reports/wp-content/uploads/2026/12/Petroleum_Daily12142026.pdf), [계약별 원유표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx), [IATA 원표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg), [Singapore 평가](https://commodityscope.com/markets/jet-singapore-fob), [IMO](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx), [Windward](https://insights.windward.ai/), [OPEC12/14](https://www.opec.org/pr-detail/633-14-december-2026.html), [IEA12월](https://www.iea.org/reports/oil-market-report-december-2026), [EIA CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/psw01.2.csv).

## 공시·1월 전망·화면

- KE·YP 공식 웹 본문, LJ·TW 본문,7C 공식JSON,ZE·RS 원본 표 이미지를 다시 확인했다. 검증된12월 요율 변경 없음. OZ는 제목 조회 뒤 본문 접근 실패, BX403으로 이번 실행의 상세 재검증은 미완료. 기존 금액·검증일 유지.
- 9개사 공식 도메인·GDS 검색에서 기준시각까지 공개된 **1월 국제선 여객 공시**를 새로 검증하지 못했다. 공시가 없다고 단정하지 않는다.1월 국내선·12/16~1/15 화물 공시는 국제선 여객에서 제외했다. OZ12/17 이후 금액을 기존12/1~16 값으로 연장하지 않는다.
- 1월 참고 산정기간11/16~12/15는 오늘까지이며 오전9시에 완료됐다고 표시하지 않는다. 공식 MOPS·평균환율·단계·금액은 null/미확인 유지.
- `market-dec15.js`에 환율·원유·IATA·IMO 기사4개와6개 언어 설명·FAQ, `_shared.js` 날짜별 스냅샷, `forecast_feed.json` 입력을 갱신한다. 여행자 안내는 총액 비교와 공식 공시 확인을 우선하며 검증되지 않은 인하·절감액을 제시하지 않는다. 기존 디자인·URL·canonical·과거 기사 유지.

## 수익화·블로그

- 오늘 사용자 요청으로 수행한 동일기간 Search Console/GA4 비교는 Git 제외 기록에 보관했다. 전망 유입 증가와 GA4 측정 격차가 확인돼 오늘은 새 CTA 실험을 추가하지 않는다. 성공 지표는 실제 인정·확정 수수료이며 검색 클릭을 매출로 계산하지 않는다. 오늘 LinkPrice 원장을 새로 열자 로그인 화면으로 이동했다. 최신 실적은 미확인으로 두고 전일 수치를 오늘 수익으로 갱신하지 않는다.
- 예약 글 ID7063451553555271112가 [공개 주소](https://aerosurcharge.blogspot.com/2026/12/blog-post.html)에 나타났다. 공개 목록·본문·계산기 링크의 후속 화면 검증과 자세한 운영 기록은 비공개 경로에 보관한다. 새 글 작성·중복 발행 없음.
- 광고·계정·동의 설정 변경 없음. AdSense 승인·확정 수익은 미확인.

## 검증 및 배포

검사·커밋·실제 운영 반영 결과는 완료 후 아래에 구분해 기록한다.

### 최종 로컬 검증

- release 15개 검사 전부 통과. 일일 72개 화면 조합 통과. 기존 266개 기사·72개 스냅샷·공시·환산율 보존, 신규 4개 기사. 12.5초 지연 안정성과 제휴 안내 복구 확인.
- 별도 뉴스/전망 6개 언어 12개 검사 통과. 모바일 390px·데스크톱 1440px 전망 첫 화면, 모바일 IATA/IMO 기사 화면을 육안 확인. 가로 넘침·페이지 오류 없음. 외부 요청 차단, 제휴 클릭 미발생.
- 블로그 예약 글 공개 주소에서 본문·모바일 390px 줄바꿈·가로 넘침 없음·계산기 링크 도착을 확인했다. 관리자 예약/임시보관함은 이번 실행에서 새로 열람하지 못했으며, 공개 글이 확인돼 중복 게시하지 않았다. 상세 기록은 Git 제외 경로에만 보관한다.
- 최종 소스 SHA256: `c7ef2057336dd2393cf7072ec6c2ea1ad80ea603582a9efe62c0696bae4830d7`. 공개 검증 요약: `docs/review-evidence/20261215-market-verification.json`.
- origin/main fetch 후 HEAD와 동일(0 ahead/0 behind) 확인. 시작 시 미커밋 전일 보고서와 검증 스크립트는 해시 동일하게 보존했다. 관련 파일만 명시적으로 스테이징한다.

### 원격 배포 시작

- 커밋 `74dc4c00611f2faaa5a9ff48a62e5929ee851815` (`add 20261215 news and forecast`)를 main에 일반 push했다. 커밋 직후 작업 트리는 깨끗했다.
- Vercel 실제 운영 프로젝트 배포 https://vercel.com/errwer4-8344s-projects/aero-surcharge/AN9CrCmor95qGdEu6sLPJArC4ds8 는 동일 커밋의 aero-v36 빌드 뒤에서 대기한다. 선행 빌드의 home-interactions 통과 로그를 확인했으며 단순 대기를 실패나 성공으로 보고하지 않는다.
- GitHub Data validation run49435013685는 서버에서 변경 데이터 검사와 설치를 완료하고 release 검증 중이다. 최종 완료 상태와 운영 파일 대조는 별도 후속 기록한다.

### 커밋·배포 및 운영 반영

- 커밋 `74dc4c00611f2faaa5a9ff48a62e5929ee851815` — `add 20261215 news and forecast`. 관련 22개 파일만 스테이징, main 일반 push 완료. 시작 시 변경사항을 보존했다.
- 실제 `aero-surcharge` 프로젝트 Production 배포 성공. 배포 URL: https://vercel.com/errwer4-8344s-projects/aero-surcharge/AN9CrCmor95qGdEu6sLPJArC4ds8 . GitHub Data validation run49435013685 success. 중복 프로젝트 aero-v36를 운영 완료의 근거로 쓰지 않았다.
- 운영 도메인 https://aero-surcharge.com 에서 22개 파일 HTTP200/정규화 SHA256 일치. 뉴스·전망 6개 언어 12개 검사와 모바일390px·데스크톱1440px 홈조회·그래프·계산기 6개 검사 통과. 지연 후 표시 안정성·가로 넘침·페이지 오류 확인. 외부 분석/제휴 요청 차단, 제휴 클릭 없음.
- 최종 확인 시각: 2026-12-15T01:24:42.013Z. 근거: Git 제외 market-dec15/deployment-status.json,production-files.json,verification/live-visual-verification.json,verification/live-core.json.
- 배포 영수증은 로컬 보고서에 추가하며 이 문서 기록만으로 추가 재배포하지 않는다. 남은 항목: 1월 국제선 여객 공식 요율·MOPS/평균환율/단계, OZ/BX 상세 원문 재검증, 재로그인이 필요한 LinkPrice 최신 수익.
