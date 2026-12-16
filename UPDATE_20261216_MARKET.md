# 2026-12-16 아침 시장·뉴스·전망 갱신

## 실행 범위

- 자료 기준: **2026-12-16 09:00 KST**. 실제 원문 조회는 09시 이후이며 발표일·관측일과 구분했다.
- 시작 HEAD `74dc4c00611f2faaa5a9ff48a62e5929ee851815`. 시작 시 수정된 `UPDATE_20261215_MARKET.md`의 전일 배포 기록을 보존한다.
- 사용자는 검증 후 커밋·푸시·배포를 명시적으로 요청했다. **커밋 메시지는 요청 그대로 `add 20261215 news and forecast`**, 실제 자료·보고서·화면 기준일은 12월 16일이다.
- 저장소/상위 AGENTS 없음. 최근 보고서·수익화 운영 문서·블로그 운영 기록을 읽었다. 새 라이브러리나 관련 없는 리팩터링 없음.

## 반영 내용과 근거

| 항목 | 이번 확인 | 구분·한계 |
| --- | --- | --- |
| 1월 전망 | 참고 산정기간 11/16~12/15 종료 → 공식 공시 확인 대기 | 공식 MOPS·평균환율·단계·금액은 null 유지. 확정 인하·절감액 없음 |
| USD/KRW | 12/15 서울 15:30 **1,344.4**, 전일 대비 **+22.1원** | [연합뉴스](https://www.yna.co.kr/view/AKR20261215148500002), 12/15 16:13 KST 발표. 장중·야간·환산율과 분리 |
| 원유 | 12/15 Brent 2027년2월물 **83.17(−1.61)**, WTI 1월물 **76.08(−1.44) USD/bbl** | [PFL 기사](https://pflpetroleum.com/reports/petroleum-daily-report-12-15-2026/)와 [Schneider 계약표](https://pricing.ems.schneider-electric.com/cme/ngco/default.aspx) 대조. 원유 선물 정산이며 항공유 아님. PFL Last-Modified 20:57:59 UTC; 최초 발표시각은 별도 미확인 |
| Singapore 항공유 | 12/14 민간 FOB **119.59 USD/bbl**, 직전12/11 대비 −0.12(−0.1%); 범위118.75~120.42, medium | [CommodityScope](https://commodityscope.com/markets/jet-singapore-fob). 공식 MOPS·산정평균·거래 종가 아님. 최초 공개시각 미제공으로 09시 이전 공개 여부를 독립 입증하지 못한 날짜부 참고값 |
| IATA | 12/11 종료 주간 세계 **130.86(−9.5%)**, 아시아·오세아니아 **127.14(−7.1%) USD/bbl** | [원본 표](https://www.iata.org/contentassets/9036deaf9c984009a3515fd6aa1c5e24/fuel_price_analysis.jpg) 재수신·육안 확인. 전일 값과 같아 새 관측으로 위장하지 않음 |
| IMO | 12/15 기준 누계 **163건·사망27명**. 12/14 ACERS·AL KHARSAAH 손상 기록 | [IMO 원문](https://www.imo.org/en/mediacentre/hottopics/pages/middle-east-highlighted-incidents.aspx). 누계+3을 당일 새 공격3건으로 해석하지 않음. 수정시각 미제공·09시 이후 조회 한계 표시 |
| 통항 | Windward 12/14 18Z~12/15 18Z **15건(입5·출10), dark13·AIS2** | [제공자 원문](https://insights.windward.ai/). 12/15 23:00:40UTC Last-Modified. 제공자 추정이며 원유량·선박안전·정상화 증거와 다름 |
| OPEC+ | 사우디 장관의 안보·수출 제약과 쿼터 관련 발언 | [Reuters/ZAWYA](https://www.zawya.com/en/business/opec-to-set-output-quotas-when-security-issues-resolved-saudi-arabia-says-2945585), 12/15 11:09UTC. 당사자 발언이며 새 공동 수치 결정 아님. 원 인터뷰 미확보 |

- EIA 12/9 공개·12/4 종료 주간 항공유 재고43.620백만배럴을 공식 CSV에서 재확인했다. 4주 평균44.099와 구분. 12/16 미국 발표는 기준시각 이후이므로 선반영하지 않았다. [공식 CSV](https://www.eia.gov/petroleum/supply/weekly/archive/2026/2026_12_09/download/psw01.2.csv)
- [IEA 12월 원문](https://www.iea.org/reports/oil-market-report-december-2026)의 11월 공급 추정은 변동 없음. OPEC 11/29 결정과 12/14 대화도 새 수치 쿼터로 바꾸지 않았다. UKMTO 접근 실패는 해당 항목에만 제한했다.
- 6개 언어 신규 기사5개(환율·원유·민간 항공유·해상·OPEC 발언), 전망 상태·지표·FAQ·구조화 데이터 정합성을 함께 검증한다. 과거 기사270개 및 과거 스냅샷을 보존한다.
- feed에 남아 있던 현재 IMO 사망자 별칭26→27, 민간 항공유 신뢰도 별칭low→medium도 현재 원문과 맞췄다. 과거 스냅샷은 변경하지 않는다.

## 항공사 공시

- KE·YP 공식 웹 본문, OZ·LJ·TW 본문, 7C 공식 JSON, ZE·RS 원본 이미지 재확인. 국내선·화물·2026년1월 검색 결과를 2027년1월 국제선으로 오인하지 않았다.
- BX는 직접403·웹 본문 접근 실패. 검색 결과 일부만으로 새 검증일을 붙이지 않았다.
- **9개사 1월 국제선 여객 공시를 이번 확인 범위에서 검증하지 못했다. ‘공시 없음’으로 단정하지 않는다.** 기존 12월 금액·노선·편도/통화·공시 확인일 유지.
- OZ 12월 공시는 **12/1~16 발권, 한국 출발 편도 KRW**. 12/17 이후 통합 항공사 조건을 확인해야 하며 기존 요율을 임의 연장하지 않는다. YP는 결제일 기준·USD 원액, RS는 공식 목적지 묶음으로 유지한다.
- 검증 출처 및 시각·HTTP 상태·해시: `docs/review-evidence/20261216-market-sources.json`. 원본은 Git 제외 검증 폴더 보관.

## 수익화·블로그

- 오늘 우선 병목은 산정기간이 끝났는데도 진행 중으로 보이는 전망 상태다. 가설: 정확한 공시 대기 안내가 발권 판단의 혼선을 줄인다. 성공 지표는 유효 노선 조회→제휴 전환 및 LinkPrice 확정 수수료이며 클릭 증가만으로 수익을 단정하지 않는다.
- 새로운 CTA 실험이나 딥링크 변경 없이 기존 실험을 유지한다. 제휴 자기 클릭·광고 활성화·유료 지출 없음. 실제 실적·블로그 점검은 아래 실행 기록에 추가하며 비공개 원본은 기존 Git 제외 경로에만 보관한다.

## 검증·배포

진행 중. 검사 결과와 실제 운영 반영 확인을 아래에 추가한다.

### 블로그·실적 확인 결과

- [12/15 예약 글](https://aerosurcharge.blogspot.com/2026/12/blog-post.html)과 [첫 글](https://aerosurcharge.blogspot.com/2026/12/fuel-surcharge-ticketing-month-guide.html)의 공개 본문 유지 확인. 모바일390px 문단·가로 넘침 없음, 계산기 링크의 운영 페이지 도착 확인. 새 공시가 검증되지 않아 중복 글을 발행하지 않았다.
- LinkPrice는 로그인 폼, Blogger 관리자는 로그인 안내 화면이다. 최신 수익·예약/임시보관 상태는 미확인이다. 기존 개인정보/문의 안내 초안·광고 비활성 상태 유지. 블로그 정책의 12/16 변경 예고 링크를 읽었으나 광고 승인이나 계정 상태로 해석하지 않았다.
- 비공개 기록은 Git 제외 `artifacts/review-verification/revenue-pilot-20261204/`에만 보관한다. GA4/GSC 새 기간 비교 및 수익 증가를 주장하지 않는다.

### 최종 로컬 검증

- release 15개 검사 전부 통과. 일일 72개 화면 조합 통과. 기존 270개 기사·73개 스냅샷·공시·환산율 보존, 신규5개 기사. 12.5초 지연 안정성·6개 언어 전환·SEO 제목/구조화 데이터 정합성 확인.
- 별도 뉴스/전망6개 언어12개 검사 통과. 모바일390px·데스크톱1440px 전망 첫 화면, 민간 항공유/IMO 기사 화면을 육안 확인. 가로 넘침·페이지 오류 없음. 제휴 클릭 없음.
- 최종 소스 SHA256: `7d1cc7a5c50f79249cdaed954bd2b39102581f5d39f6fec5ac8dea172c04b9b3`. 공개 검증 요약: `docs/review-evidence/20261216-market-verification.json`.
- 시작 시 수정된 전일 배포 보고서와 전일 기사·검증 스크립트·공시 원본 코드는 SHA256 동일하게 보존했다.
