/* Source reconciliation is a reviewed snapshot, not a parser's confidence flag.
 * Evidence receipts and limitations: docs/platform-source-provenance.md.
 * Changing website values never changes this independent snapshot automatically. */
(function (root, factory) {
  'use strict';
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.AeroSourceTrust = factory();
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  var manifest = [
  {
    "airline": "KE",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.koreanair.com/contents/footer/customer-support/notice/2026/2611-infuel",
    "currency": "KRW",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": null,
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "~499 mi",
      "500~999 mi",
      "1,000~1,499 mi",
      "1,500~1,999 mi",
      "2,000~2,999 mi",
      "3,000~3,999 mi",
      "4,000~4,999 mi",
      "5,000~6,499 mi",
      "6,500~9,999 mi"
    ],
    "amounts": [
      55600,
      76000,
      105800,
      132900,
      185800,
      189800,
      254900,
      370100,
      408100
    ],
    "evidence": {
      "id": "KE-2026-11-20261021",
      "method": "official_domain_indexed_notice_body",
      "sha256": "eaaadb20d0af5dc7be4ad2e69db7a5967222ac98cea2e41f4b80f83ab3fa981c",
      "file": "docs/review-evidence/official-web-recheck.json",
      "pages": null
    }
  },
  {
    "airline": "OZ",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202610160002530868&dispCt=all&page=1&searchOption=0&searchText=",
    "currency": "KRW",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-10-16",
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "~499 mi",
      "500~999 mi",
      "1,000~1,499 mi",
      "1,500~1,999 mi",
      "2,000~2,499 mi",
      "2,500~2,999 mi",
      "3,000~3,999 mi",
      "4,000~4,999 mi",
      "5,000~ mi"
    ],
    "amounts": [
      62400,
      92200,
      120600,
      149100,
      178900,
      207400,
      235900,
      294200,
      351100
    ],
    "evidence": {
      "id": "OZ-2026-11-20261021",
      "method": "official_notice_web_body",
      "sha256": null,
      "file": null,
      "pages": null
    }
  },
  {
    "airline": "7C",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000814",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-10-16",
    "effectiveFrom": null,
    "effectiveTo": null,
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "1~500 mi",
      "500~1,000 mi",
      "1,000~1,500 mi",
      "1,500~2,000 mi",
      "2,000~2,500 mi",
      "2,500 mi~"
    ],
    "amounts": [
      43,
      54,
      66,
      79,
      89,
      103
    ],
    "evidence": {
      "id": "7C-2026-11-20261021",
      "method": "saved_official_notice_pdf_visual_review",
      "sha256": "2d9e8c321c8edaff094ac4f67675df165c269364c25ac5404ab7e078d611478f",
      "file": "2026.11 유류할증료/제주항공 11월 유류할증료.pdf",
      "pages": [
        1
      ],
      "dateLimitation": "November title and ticketing basis visible; exact start/end date line not present in saved PDF."
    }
  },
  {
    "airline": "LJ",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.jinair.com/company/announce/announceView?anceSeq=28906&searchWord=&searchKey=titlCtn&page=1",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": null,
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "1~599 mi",
      "600~1,199 mi",
      "1,200~1,799 mi",
      "1,800~2,399 mi",
      "2,400~3,599 mi"
    ],
    "amounts": [
      36,
      54,
      87,
      96,
      115
    ],
    "evidence": {
      "id": "LJ-2026-11-20261021",
      "method": "saved_official_notice_pdf_visual_review",
      "sha256": "0fe7f48570192265b32c8b3c9d7f1a646ce82febecbdb4f6181e3a5434627aa2",
      "file": "2026.11 유류할증료/진에어 11월 유류할증료.pdf",
      "pages": [
        1,
        2
      ]
    }
  },
  {
    "airline": "RS",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://flyairseoul.com/CW/ko/noticeContent.do?seq=11208&pageNo=1",
    "currency": "KRW",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-10-16",
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "300~700 mi (exclusive upper)",
      "700~1,100 mi (exclusive upper)",
      "1,100~1,500 mi (exclusive upper)",
      "1,500~1,900 mi (exclusive upper)",
      "1,900~2,300 mi (exclusive upper)"
    ],
    "amounts": [
      69100,
      80000,
      100300,
      115200,
      122000
    ],
    "evidence": {
      "id": "RS-2026-11-20261021",
      "method": "official_notice_web_body",
      "sha256": null,
      "file": null,
      "pages": null
    }
  },
  {
    "airline": "BX",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4420",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": null,
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "FUK / MYJ / KIX / NRT (PUS) / NGS / TAO / TAK / FSZ",
      "NRT (ICN) / CTS / XIY / YNJ / DYG / HKG / MFM / TPE / KHH",
      "SYX / UBN / CEB / KLO / DAD / CXR / VTE / BKI (PUS) / HAN / TAG / GUM / CNX (ICN)",
      "BKK / DPS"
    ],
    "amounts": [
      43,
      77,
      90,
      106
    ],
    "evidence": {
      "id": "BX-2026-11-20261021",
      "method": "official_notice_web_body",
      "sha256": null,
      "file": null,
      "pages": null
    }
  },
  {
    "airline": "TW",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.trinityairways.com/app/customerCenter/notice/retrieve/12722",
    "currency": "KRW",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-10-19T09:33:00+09:00",
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "0~599 mi",
      "600~1,199 mi",
      "1,200~1,799 mi",
      "1,800~2,399 mi",
      "2,400~3,999 mi",
      "4,000~4,999 mi",
      "5,000+ mi"
    ],
    "amounts": [
      43400,
      76000,
      95000,
      123500,
      133000,
      null,
      299800
    ],
    "evidence": {
      "id": "TW-2026-11-20261021",
      "method": "official_domain_indexed_notice_body",
      "sha256": "eaaadb20d0af5dc7be4ad2e69db7a5967222ac98cea2e41f4b80f83ab3fa981c",
      "file": "docs/review-evidence/official-web-recheck.json",
      "pages": null
    }
  },
  {
    "airline": "ZE",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.eastarjet.com/newstar/PGWCA00002?cId=11&iId=0&bId=680&lang=KR",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-10-20",
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "amounts": [
      43,
      54,
      66,
      79,
      89,
      103
    ],
    "evidence": {
      "id": "ZE-2026-11-20261021",
      "method": "saved_official_notice_pdf_visual_review",
      "sha256": "a1b9dcc4f5aa6fad0dafbdd2391010ef6baf244c9736b17bcbed1653de454ec8",
      "file": "2026.11 유류할증료/이스타 항공 11월 유류할증료.pdf",
      "pages": [
        1,
        2,
        3
      ]
    },
    "routesByGroup": [
      [
        "ICN-FUK",
        "PUS-FUK",
        "PUS-KIX",
        "PUS-KMJ",
        "CJU-PVG",
        "CJJ-YNJ",
        "ICN-YNT",
        "ICN-KOJ"
      ],
      [
        "ICN-NRT",
        "ICN-KIX",
        "ICN-CTS",
        "PUS-CTS",
        "ICN-OKA",
        "PUS-OKA",
        "ICN-TKS",
        "GMP-TSA",
        "ICN-TPE",
        "CJJ-TPE",
        "CJU-TPE",
        "PUS-TPE",
        "ICN-PVG",
        "CJJ-PVG",
        "PUS-YNJ",
        "ICN-CGO",
        "ICN-HET",
        "PUS-XMN",
        "PUS-HGH"
      ],
      [
        "ICN-HKG",
        "CJJ-DYG",
        "ICN-XMN",
        "CJJ-XMN",
        "TAE-DYG",
        "PUS-HKG"
      ],
      [
        "ICN-DAD"
      ],
      [
        "ICN-BKK",
        "ICN-CNX",
        "PUS-CNX",
        "ICN-CXR",
        "ICN-PQC",
        "PUS-PQC",
        "ICN-MDC"
      ],
      [
        "ICN-ALA",
        "PUS-ALA"
      ]
    ]
  },
  {
    "airline": "KE",
    "month": "2026.10",
    "status": "source_reconciled",
    "sourceUrl": "https://www.koreanair.com/contents/footer/customer-support/notice/2026/2610-infuel",
    "currency": "KRW",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": null,
    "effectiveFrom": "2026-10-01",
    "effectiveTo": "2026-10-31",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "~499 mi",
      "500~999 mi",
      "1,000~1,499 mi",
      "1,500~1,999 mi",
      "2,000~2,999 mi",
      "3,000~3,999 mi",
      "4,000~4,999 mi",
      "5,000~6,499 mi",
      "6,500~9,999 mi"
    ],
    "amounts": [
      49000,
      65800,
      98000,
      116200,
      162400,
      168000,
      226800,
      322000,
      362600
    ],
    "evidence": {
      "id": "KE-2026-10-20261021",
      "method": "official_notice_web_body",
      "sha256": "eaaadb20d0af5dc7be4ad2e69db7a5967222ac98cea2e41f4b80f83ab3fa981c",
      "file": "docs/review-evidence/official-web-recheck.json",
      "pages": null
    }
  },
  {
    "airline": "BX",
    "month": "2026.10",
    "status": "source_reconciled",
    "sourceUrl": "https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4407",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": null,
    "effectiveFrom": "2026-10-01",
    "effectiveTo": "2026-10-31",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "FUK / MYJ / KIX / NRT (PUS) / NGS / TAO / TAK / FSZ",
      "NRT (ICN) / CTS / XIY / YNJ / DYG / HKG / MFM / TPE / KHH",
      "SYX / UBN / CEB / KLO / DAD / CXR / VTE / BKI (PUS) / HAN / TAG / GUM / CNX (ICN)",
      "BKK / DPS"
    ],
    "amounts": [
      37,
      66,
      78,
      90
    ],
    "evidence": {
      "id": "BX-2026-10-20261021",
      "method": "official_notice_web_body",
      "sha256": null,
      "file": null,
      "pages": null
    }
  },
  {
    "airline": "ZE",
    "month": "2026.10",
    "status": "source_reconciled",
    "sourceUrl": "https://www.eastarjet.com/newstar/PGWCA00002?cId=11&iId=0&bId=664&lang=KR",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-09-21",
    "effectiveFrom": "2026-10-01",
    "effectiveTo": "2026-10-31",
    "sourceVerifiedAt": "2026-10-21T09:50:01Z",
    "bands": [
      "1",
      "2",
      "3",
      "4",
      "5",
      "6"
    ],
    "amounts": [
      37,
      47,
      57,
      68,
      76,
      87
    ],
    "evidence": {
      "id": "ZE-2026-10-20261021",
      "method": "saved_official_notice_pdf_visual_review",
      "sha256": "eaf1d390e4b85e297cdb68d8dc1b02b1ed5ddd4a731f824d253a405ebb204e07",
      "file": "2026.10 유류할증료/2026.10 이스타 유류할증료.pdf",
      "pages": [
        1,
        2,
        3
      ]
    },
    "routesByGroup": [
      [
        "ICN-FUK",
        "PUS-FUK",
        "PUS-KIX",
        "PUS-KMJ",
        "CJU-PVG",
        "CJJ-YNJ",
        "ICN-YNT",
        "ICN-KOJ"
      ],
      [
        "ICN-NRT",
        "ICN-KIX",
        "ICN-CTS",
        "PUS-CTS",
        "ICN-OKA",
        "PUS-OKA",
        "ICN-TKS",
        "GMP-TSA",
        "ICN-TPE",
        "CJJ-TPE",
        "CJU-TPE",
        "PUS-TPE",
        "ICN-PVG",
        "CJJ-PVG",
        "PUS-YNJ",
        "ICN-CGO",
        "ICN-HET",
        "PUS-XMN",
        "PUS-HGH"
      ],
      [
        "ICN-HKG",
        "CJJ-DYG",
        "ICN-XMN",
        "CJJ-XMN",
        "TAE-DYG",
        "PUS-HKG"
      ],
      [
        "ICN-DAD"
      ],
      [
        "ICN-BKK",
        "ICN-CNX",
        "PUS-CNX",
        "ICN-CXR",
        "ICN-PQC",
        "PUS-PQC",
        "ICN-MDC"
      ],
      [
        "ICN-ALA",
        "PUS-ALA"
      ]
    ]
  },
  {
    "airline": "YP",
    "month": "2026.11",
    "status": "source_reconciled",
    "sourceUrl": "https://www.airpremia.com/a/ko/customer/notice/803",
    "currency": "USD",
    "direction": "one_way",
    "departureCountry": "KR",
    "publishedAt": "2026-10-27T09:18:18+09:00",
    "effectiveFrom": "2026-11-01",
    "effectiveTo": "2026-11-30",
    "sourceVerifiedAt": "2026-10-29T07:54:00+09:00",
    "routeConditions": [
      {
        "route": "ICN-NGB",
        "destinationName": "닝보",
        "effectiveFrom": "2026-11-06",
        "effectiveTo": "2026-11-30",
        "dateBasis": "payment",
        "bandIndex": 0,
        "amount": 48,
        "currency": "USD",
        "direction": "one_way",
        "sourceClause": 7,
        "sourceUpdatedAt": null
      }
    ],
    "conditionReview": {
      "id": "YP-2026-11-NGB-20261110",
      "method": "official_notice_browser_text_review",
      "informationCutoff": "2026-11-10T09:00:00+09:00",
      "reviewWindow": {
        "startedAt": "2026-11-10T08:58:11+09:00",
        "completedBy": "2026-11-10T08:59:45+09:00"
      },
      "sourceUpdatedAt": null,
      "evidenceFile": "docs/review-evidence/20261110-yp-route-condition.json",
      "evidenceSha256": "5a2bdf8d3ee2977b949276643bd8b253b4ea59a097e1e8e17521e0543c614410",
      "evidenceHashEncoding": "utf8_lf"
    },
    "bands": [
      "~999 mi",
      "1,000~1,499 mi",
      "2,000~2,499 mi",
      "4,000~4,999 mi",
      "5,000~6,499 mi",
      "6,500+ mi"
    ],
    "amounts": [
      48,
      64,
      107,
      187,
      236,
      296
    ],
    "evidence": {
      "id": "YP-2026-11-20261029",
      "method": "saved_official_notice_pdf_visual_review",
      "sha256": "8632dfb87882f755d7691db280ccc538b6aa6cc881a42d6dae808c73250e2759",
      "file": "C:/Users/jiwoo/OneDrive/Desktop/사이드/유류할증료/2026.11 유류할증료/에어프레미아 11월 유류할증료.pdf",
      "pages": [
        1,
        2
      ]
    }
  }
,
{
  "airline": "KE",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.koreanair.com/contents/footer/customer-support/notice/2026/2612-infuel",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-16",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-11-16T13:02:58.634Z",
  "bands": [
    "~499 mi",
    "500~999 mi",
    "1,000~1,499 mi",
    "1,500~1,999 mi",
    "2,000~2,999 mi",
    "3,000~3,999 mi",
    "4,000~4,999 mi",
    "5,000~6,499 mi",
    "6,500~9,999 mi"
  ],
  "amounts": [
    50800,
    69500,
    97500,
    120200,
    169600,
    172200,
    231000,
    336400,
    377800
  ],
  "evidence": {
    "id": "KE-2026-12-20261116",
    "method": "official_notice_table_and_conditions_independent_review",
    "sha256": "b1809e2e5d1ede592ece32979cd4352f22c650931ba9022a6b6d07fceb7cf57e",
    "file": "docs/review-evidence/20261116-december-notices.json",
    "pages": null
  }
},
{
  "airline": "OZ",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://flyasiana.com/C/KR/KO/customer/notice/detail?id=CM202611160002531020",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-16",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-16",
  "sourceVerifiedAt": "2026-11-16T13:02:58.634Z",
  "bands": [
    "~499 mi",
    "500~999 mi",
    "1,000~1,499 mi",
    "1,500~1,999 mi",
    "2,000~2,499 mi",
    "2,500~2,999 mi",
    "3,000~3,999 mi",
    "4,000~4,999 mi",
    "5,000~ mi"
  ],
  "amounts": [
    57500,
    84300,
    111000,
    137800,
    164600,
    190000,
    216700,
    270300,
    322400
  ],
  "evidence": {
    "id": "OZ-2026-12-20261116",
    "method": "official_notice_table_and_conditions_independent_review",
    "sha256": "b1809e2e5d1ede592ece32979cd4352f22c650931ba9022a6b6d07fceb7cf57e",
    "file": "docs/review-evidence/20261116-december-notices.json",
    "pages": null
  }
}
,
{
  "airline": "BX",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4431",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": null,
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-11-17T00:00:36Z",
  "bands": [
    "FUK / MYJ / KIX / NRT (PUS) / NGS / TAO / TAK / FSZ",
    "NRT (ICN) / CTS / XIY / YNJ / DYG / HKG / MFM / TPE / KHH",
    "SYX / UBN / CEB / KLO / DAD / CXR / VTE / BKI (PUS) / HAN / TAG / GUM / CNX (ICN)",
    "BKK / DPS"
  ],
  "amounts": [
    40,
    71,
    84,
    98
  ],
  "evidence": {
    "id": "BX-2026-12-20261117",
    "method": "official_notice_search_then_web_open_independent_review",
    "sha256": "582249d6a37df6ef8840010a4f5d26b52f2d5eb44777c4670176baa565a329c5",
    "file": "docs/review-evidence/20261117-bx-december.json",
    "pages": null
  }
}
,
{
  "airline": "LJ",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.hanjinsabre.com/Airlinegroup/BoardView/?CDA=LJ&TAB=3&BID=90147",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-16",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-11-17T11:27:08.139Z",
  "sourceKind": "airline_authored_gds_notice",
  "bands": [
    "1~599 mi",
    "600~1,199 mi",
    "1,200~1,799 mi",
    "1,800~2,399 mi"
  ],
  "amounts": [
    34,
    50,
    81,
    88
  ],
  "routesByGroup": [
    [
      "CJU-PVG",
      "ICN-FUK",
      "PUS-FUK",
      "ICN-KKJ",
      "ICN-KIX",
      "PUS-KIX",
      "ICN-TAK",
      "PUS-NGO",
      "ICN-TAO",
      "ICN-YNT",
      "ICN-UKB"
    ],
    [
      "ICN-OKA",
      "PUS-OKA",
      "ICN-NRT",
      "PUS-NRT",
      "ICN-NGO",
      "ICN-SHI",
      "PUS-SHI",
      "ICN-ISG",
      "ICN-CTS",
      "PUS-CTS",
      "ICN-TPE",
      "PUS-TPE",
      "CJU-TPE",
      "ICN-RMQ",
      "PUS-RMQ",
      "CJU-HKG",
      "ICN-YIH"
    ],
    [
      "ICN-CRK",
      "PUS-CRK",
      "PUS-CEB",
      "PUS-GUM",
      "PUS-UBN",
      "ICN-KWL"
    ],
    [
      "ICN-DAD",
      "PUS-DAD",
      "ICN-CEB",
      "ICN-TAG",
      "ICN-GUM",
      "ICN-BKI",
      "ICN-BKK",
      "PUS-BKK",
      "ICN-CNX",
      "ICN-CXR",
      "PUS-CXR",
      "ICN-PQC",
      "PUS-PQC",
      "ICN-SGN"
    ]
  ],
  "evidence": {
    "id": "LJ-2026-12-20261117",
    "method": "airline_authored_gds_table_and_conditions_independent_review",
    "sha256": "d4dd55331a691d88040d870234639959cf3ad1f967bb9fc93ba5e779a7155d47",
    "hashEncoding": "utf8_lf",
    "file": "docs/review-evidence/20261117-lj-ze-december.json",
    "pages": null
  }
},
{
  "airline": "ZE",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90153",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-17",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-11-17T11:28:06.718Z",
  "sourceKind": "airline_authored_gds_notice",
  "bands": [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6"
  ],
  "amounts": [
    40,
    51,
    61,
    73,
    82,
    95
  ],
  "routesByGroup": [
    [
      "ICN-FUK",
      "PUS-FUK",
      "PUS-KIX",
      "PUS-KMJ",
      "CJU-PVG",
      "CJJ-YNJ",
      "ICN-YNT",
      "ICN-KOJ"
    ],
    [
      "ICN-NRT",
      "ICN-KIX",
      "ICN-CTS",
      "PUS-CTS",
      "ICN-OKA",
      "PUS-OKA",
      "ICN-TKS",
      "GMP-TSA",
      "ICN-TPE",
      "CJJ-TPE",
      "CJU-TPE",
      "PUS-TPE",
      "ICN-PVG",
      "CJJ-PVG",
      "PUS-YNJ",
      "ICN-CGO",
      "ICN-HET",
      "PUS-XMN",
      "PUS-HGH"
    ],
    [
      "ICN-HKG",
      "CJJ-DYG",
      "ICN-XMN",
      "CJJ-XMN",
      "TAE-DYG",
      "PUS-HKG"
    ],
    [
      "ICN-DAD"
    ],
    [
      "ICN-BKK",
      "ICN-CNX",
      "PUS-CNX",
      "ICN-CXR",
      "ICN-PQC",
      "PUS-PQC",
      "ICN-MDC"
    ],
    [
      "ICN-ALA",
      "PUS-ALA"
    ]
  ],
  "evidence": {
    "id": "ZE-2026-12-20261117",
    "method": "airline_authored_gds_table_and_conditions_independent_review",
    "sha256": "d4dd55331a691d88040d870234639959cf3ad1f967bb9fc93ba5e779a7155d47",
    "hashEncoding": "utf8_lf",
    "file": "docs/review-evidence/20261117-lj-ze-december.json",
    "pages": null
  }
}
,
{
  "airline": "TW",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.trinityairways.com/app/customerCenter/notice/retrieve/12752",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": null,
  "sourcePublishedDate": "2026-11-19",
  "publishedAtDisplay": "2026-11-19 09:03",
  "publicationTimezoneExplicit": false,
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-11-19T06:50:02.498Z",
  "bands": [
    "0~599 mi",
    "600~1,199 mi",
    "1,200~1,799 mi",
    "1,800~2,399 mi",
    "2,400~3,999 mi",
    "4,000~4,999 mi",
    "5,000+ mi"
  ],
  "amounts": [
    40100,
    69600,
    86900,
    112400,
    121700,
    null,
    272900
  ],
  "routesByGroup": [
    [
      "ICN-FUK",
      "TAE-FUK",
      "CJJ-FUK",
      "PUS-FUK",
      "CJU-FUK",
      "ICN-HSG",
      "TAE-HSG",
      "PUS-HSG",
      "ICN-OIT",
      "PUS-OIT",
      "ICN-KMJ",
      "TAE-KMJ",
      "ICN-KIX",
      "TAE-KIX",
      "PUS-KIX",
      "CJU-KIX",
      "CJJ-KIX",
      "ICN-KOJ",
      "CJU-NGO",
      "ICN-UKB",
      "ICN-TAO",
      "ICN-TNA",
      "ICN-SHE",
      "TAE-YNJ",
      "CJJ-YNJ",
      "ICN-PKX",
      "ICN-LYI"
    ],
    [
      "ICN-NGO",
      "ICN-OKA",
      "TAE-OKA",
      "ICN-NRT",
      "TAE-NRT",
      "CJU-NRT",
      "PUS-NRT",
      "ICN-CTS",
      "TAE-CTS",
      "PUS-CTS",
      "ICN-AKJ",
      "CJJ-AKJ",
      "GMP-TSA",
      "TAE-TPE",
      "PUS-TPE",
      "CJU-TPE",
      "CJJ-TPE",
      "ICN-RMQ",
      "PUS-RMQ",
      "ICN-KHH",
      "GMP-KHH",
      "PUS-KHH",
      "CJU-KHH",
      "TAE-DYG",
      "TAE-HET",
      "CJU-HKG",
      "CJU-MFM",
      "ICN-WNZ",
      "ICN-WUH"
    ],
    [
      "ICN-HKG",
      "TAE-HKG",
      "PUS-HKG",
      "ICN-MFM",
      "ICN-SYX",
      "PUS-SYX",
      "ICN-HAK",
      "ICN-HAN",
      "TAE-HAN",
      "PUS-HAN",
      "TAE-CEB",
      "ICN-KLO",
      "TAE-KLO",
      "ICN-CRK",
      "TAE-CRK",
      "ICN-UBN",
      "TAE-UBN",
      "CJJ-UBN"
    ],
    [
      "ICN-GUM",
      "TAE-GUM",
      "ICN-SPN",
      "ICN-BKK",
      "ICN-DMK",
      "TAE-BKK",
      "ICN-CNX",
      "TAE-CNX",
      "PUS-CNX",
      "ICN-VTE",
      "TAE-VTE",
      "PUS-VTE",
      "ICN-SGN",
      "ICN-DAD",
      "TAE-DAD",
      "PUS-DAD",
      "CJJ-DAD",
      "ICN-CXR",
      "TAE-CXR",
      "CJJ-CXR",
      "PUS-CXR",
      "ICN-PQC",
      "ICN-CEB",
      "ICN-BKI",
      "TAE-BKI",
      "PUS-BKI",
      "ICN-SAI"
    ],
    [
      "ICN-HKT",
      "ICN-SIN",
      "CJU-SIN",
      "CJJ-DPS",
      "ICN-CGK",
      "ICN-BSZ",
      "ICN-TAS"
    ],
    [],
    [
      "ICN-SYD",
      "ICN-ZAG",
      "ICN-BCN",
      "ICN-FCO",
      "ICN-CDG",
      "ICN-FRA",
      "ICN-YVR"
    ]
  ],
  "evidence": {
    "id": "TW-2026-12-20261119",
    "method": "official_html_table_and_conditions_independent_review_after_morning_cutoff",
    "sha256": "c5c995cceb65ffd8b5766556a05e91640dfc9fee4342d60e8135fb50d2fba6c8",
    "hashEncoding": "utf8_lf",
    "originalSourceSha256": "61f0cd3060de76a4b8f822b598fc84eaf62101b1da375f42820ce86b8c9ddf81",
    "file": "docs/review-evidence/20261119-tw-december.json",
    "pages": null
  },
  "routeReview": {
    "file": "docs/review-evidence/20261221-tw-route-bindings.json",
    "reviewedAt": "2026-12-21T00:22:59.086Z",
    "sha256": "5c0d018099752d1baac6a2060ddd5ba158ba67bc87dbfda5b3bc64007a4ed3b9"
  }
}
,
{
  "airline": "7C",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000890",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-19",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-11-25T00:05:38.660Z",
  "sourceKind": "consumer_official_site",
  "bands": [
    "1~500 mi",
    "500~1,000 mi",
    "1,000~1,500 mi",
    "1,500~2,000 mi",
    "2,000~2,500 mi",
    "2,500 mi~"
  ],
  "amounts": [
    40,
    51,
    61,
    73,
    82,
    95
  ],
  "routesByGroup": [
    [
      "ICN-FUK",
      "ICN-MYJ",
      "ICN-OIT",
      "ICN-HIJ",
      "ICN-KOJ",
      "ICN-NGS",
      "ICN-WEH",
      "ICN-YNT",
      "ICN-YNJ",
      "ICN-TAO",
      "ICN-NTG",
      "ICN-PVG",
      "PUS-FUK",
      "PUS-OIT",
      "CJU-PVG",
      "PUS-KIX"
    ],
    [
      "ICN-NRT",
      "ICN-CTS",
      "ICN-OKA",
      "ICN-NGO",
      "ICN-FSZ",
      "ICN-HKD",
      "ICN-HRB",
      "ICN-TPE",
      "ICN-PEK",
      "GMP-NRT",
      "GMP-TPE",
      "ICN-KIX",
      "GMP-KIX"
    ],
    [
      "ICN-HKG",
      "ICN-MFM",
      "ICN-KHH",
      "ICN-DYG",
      "ICN-KWL",
      "CJU-HKG",
      "PUS-CRK"
    ],
    [
      "ICN-MNL",
      "ICN-CEB",
      "ICN-TAG",
      "ICN-HAN",
      "ICN-DAD",
      "ICN-SPN",
      "ICN-VTE",
      "PUS-GUM",
      "ICN-CRK"
    ],
    [
      "ICN-BKK",
      "ICN-CNX",
      "ICN-DLI",
      "ICN-SGN",
      "ICN-PQC",
      "ICN-BKI",
      "ICN-GUM"
    ],
    [
      "ICN-SIN",
      "ICN-DPS",
      "ICN-BTH"
    ]
  ],
  "evidence": {
    "id": "7C-2026-12-20261125",
    "method": "official_notice_JSON_table_and_conditions_independent_review",
    "sha256": "e00457d8a4b55a4222b1ede40cc46b1b553707226b5170e87ce91e6b8fd3aa9f",
    "hashEncoding": "utf8_lf",
    "file": "docs/review-evidence/20261125-7c-december.json",
    "pages": null
  }
}
,
{
  "airline": "KE",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.koreanair.com/contents/footer/customer-support/notice/2027/2701-infuel",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": null,
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-17T00:12:36.461Z",
  "bands": [
    "~499 mi",
    "500~999 mi",
    "1,000~1,499 mi",
    "1,500~1,999 mi",
    "2,000~2,999 mi",
    "3,000~3,999 mi",
    "4,000~4,999 mi",
    "5,000~6,499 mi",
    "6,500~9,999 mi"
  ],
  "amounts": [
    34600,
    46600,
    65300,
    81200,
    102500,
    103800,
    171700,
    232900,
    256900
  ],
  "routesByGroup": [
    [
      "ICN-SHE",
      "ICN-TAO",
      "ICN-DLC",
      "ICN-YNJ",
      "ICN-CGQ",
      "ICN-YNZ",
      "ICN-FUK",
      "ICN-KMI",
      "PUS-FUK",
      "PUS-PVG"
    ],
    [
      "ICN-PVG",
      "ICN-PEK",
      "ICN-TSN",
      "ICN-CSX",
      "ICN-NKG",
      "ICN-HRB",
      "ICN-NGO",
      "ICN-NRT",
      "ICN-KIX",
      "ICN-SDJ",
      "ICN-TPE",
      "ICN-CTS",
      "ICN-OKA",
      "GMP-HND",
      "PUS-NRT",
      "PUS-TPE"
    ],
    [
      "ICN-CAN",
      "ICN-XIY",
      "ICN-SZX",
      "ICN-XMN",
      "ICN-CKG",
      "ICN-TFU",
      "ICN-HKG",
      "ICN-UBN",
      "ICN-MFM"
    ],
    [
      "ICN-MNL",
      "ICN-HAN",
      "ICN-CEB",
      "ICN-DAD",
      "ICN-CRK"
    ],
    [
      "ICN-BKK",
      "ICN-SIN",
      "ICN-RGN",
      "ICN-KUL",
      "ICN-SGN",
      "ICN-GUM",
      "ICN-DEL",
      "ICN-KTM",
      "ICN-CNX",
      "ICN-HKT",
      "ICN-CXR",
      "ICN-PQC",
      "ICN-ALA"
    ],
    [
      "ICN-CGK",
      "ICN-DPS"
    ],
    [
      "ICN-SVO",
      "ICN-DXB",
      "ICN-HNL",
      "ICN-BNE",
      "ICN-IST"
    ],
    [
      "ICN-LHR",
      "ICN-LAX",
      "ICN-LAS",
      "ICN-YVR",
      "ICN-SFO",
      "ICN-SYD",
      "ICN-SEA",
      "ICN-AMS",
      "ICN-AKL",
      "ICN-CDG",
      "ICN-FRA",
      "ICN-MXP",
      "ICN-VIE",
      "ICN-FCO",
      "ICN-BUD",
      "ICN-PRG",
      "ICN-ZRH",
      "ICN-MAD",
      "ICN-BCN",
      "ICN-LIS"
    ],
    [
      "ICN-JFK",
      "ICN-DFW",
      "ICN-BOS",
      "ICN-ORD",
      "ICN-ATL",
      "ICN-IAD",
      "ICN-YYZ"
    ]
  ],
  "evidence": {
    "id": "KE-2027-01-20261217",
    "method": "official_web_notice_column_review",
    "file": "docs/review-evidence/20261217-market-sources.json",
    "hashEncoding": "utf8_lf",
    "sha256": "fb58e57f261cbe75d8a4f17a44254ba402123cc12cfcb4eb9caa09586200958d"
  }
}
,
{
  "airline": "LJ",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=LJ&TAB=3&BID=90455",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-16",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-18T00:06:59.473Z",
  "bands": [
    "1~599 mi",
    "600~1,199 mi",
    "1,200~1,799 mi",
    "1,800~2,399 mi"
  ],
  "amounts": [
    23,
    33,
    55,
    60
  ],
  "routesByGroup": [
    [
      "CJU-PVG",
      "ICN-FUK",
      "PUS-FUK",
      "ICN-KKJ",
      "ICN-KIX",
      "PUS-KIX",
      "ICN-TAK",
      "PUS-NGO",
      "ICN-TAO",
      "ICN-YNT",
      "ICN-UKB"
    ],
    [
      "ICN-OKA",
      "PUS-OKA",
      "ICN-NRT",
      "PUS-NRT",
      "ICN-NGO",
      "ICN-SHI",
      "PUS-SHI",
      "ICN-ISG",
      "ICN-CTS",
      "PUS-CTS",
      "ICN-TPE",
      "PUS-TPE",
      "CJU-TPE",
      "ICN-RMQ",
      "PUS-RMQ",
      "CJU-HKG",
      "ICN-YIH"
    ],
    [
      "ICN-CRK",
      "PUS-CRK",
      "PUS-CEB",
      "PUS-GUM",
      "PUS-UBN",
      "ICN-KWL"
    ],
    [
      "ICN-DAD",
      "PUS-DAD",
      "ICN-CEB",
      "ICN-TAG",
      "ICN-GUM",
      "ICN-BKI",
      "ICN-BKK",
      "PUS-BKK",
      "ICN-CNX",
      "ICN-CXR",
      "PUS-CXR",
      "ICN-PQC",
      "PUS-PQC",
      "ICN-SGN"
    ]
  ],
  "evidence": {
    "id": "LJ-2027-01-20261218",
    "method": "airline_gds_original_html_review",
    "file": "docs/review-evidence/20261218-market-sources.json",
    "hashEncoding": "utf8_lf",
    "sha256": "d4c2541eef4132710b4adcb168f05682df24b54c94fc26ecfccd5dfd3f300b32"
  }
}
,
{
  "airline": "ZE",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.hanjinsabre.com/Airlinemain/BoardView/?CDA=ZE&TAB=3&BID=90452",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-16",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-18T00:06:59.473Z",
  "bands": [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6"
  ],
  "amounts": [
    27,
    34,
    41,
    49,
    56,
    64
  ],
  "routesByGroup": [
    [
      "ICN-FUK",
      "PUS-FUK",
      "PUS-KIX",
      "PUS-KMJ",
      "CJU-PVG",
      "CJJ-YNJ",
      "ICN-YNT",
      "ICN-KOJ"
    ],
    [
      "ICN-NRT",
      "ICN-KIX",
      "ICN-CTS",
      "PUS-CTS",
      "ICN-OKA",
      "PUS-OKA",
      "ICN-TKS",
      "GMP-TSA",
      "ICN-TPE",
      "CJJ-TPE",
      "CJU-TPE",
      "PUS-TPE",
      "ICN-PVG",
      "CJJ-PVG",
      "PUS-YNJ",
      "ICN-CGO",
      "ICN-HET",
      "PUS-XMN",
      "PUS-HGH"
    ],
    [
      "ICN-HKG",
      "CJJ-DYG",
      "ICN-XMN",
      "CJJ-XMN",
      "TAE-DYG",
      "PUS-HKG"
    ],
    [
      "ICN-DAD"
    ],
    [
      "ICN-BKK",
      "ICN-CNX",
      "PUS-CNX",
      "ICN-CXR",
      "ICN-PQC",
      "PUS-PQC",
      "ICN-MDC"
    ],
    [
      "ICN-ALA",
      "PUS-ALA"
    ]
  ],
  "evidence": {
    "id": "ZE-2027-01-20261218",
    "method": "airline_gds_original_table_image_review",
    "file": "docs/review-evidence/20261218-market-sources.json",
    "hashEncoding": "utf8_lf",
    "sha256": "d4c2541eef4132710b4adcb168f05682df24b54c94fc26ecfccd5dfd3f300b32"
  }
}
,
{
  "airline": "RS",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://flyairseoul.com/CW/ko/noticeContent.do?seq=11283&pageNo=1",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-17",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-12-21T00:08:26.800Z",
  "bands": [
    "300~700 mi (exclusive upper)",
    "700~1,100 mi (exclusive upper)",
    "1,100~1,500 mi (exclusive upper)",
    "1,500~1,900 mi (exclusive upper)",
    "1,900~2,300 mi (exclusive upper)"
  ],
  "amounts": [
    64200,
    73600,
    91000,
    104400,
    112400
  ],
  "routesByGroup": [
    [
      "ICN-TAK",
      "ICN-FUK",
      "ICN-KIX",
      "ICN-YGJ"
    ],
    [
      "ICN-NRT"
    ],
    [
      "ICN-DYG"
    ],
    [
      "ICN-DAD"
    ],
    [
      "ICN-CXR",
      "ICN-GUM"
    ]
  ],
  "evidence": {
    "id": "RS-2026-12-20261221",
    "file": "docs/review-evidence/20261221-market-sources.json",
    "hashEncoding": "utf8_lf",
    "method": "airline_notice_html_review",
    "sha256": "df7b69ffe3a4c99c0a5374b3575d2fd7ea244f2700cda7d77175521627fd750a"
  }
}
,
{
  "airline": "RS",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://flyairseoul.com/CW/ko/noticeContent.do?seq=11363&pageNo=1",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-16",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-21T00:08:26.800Z",
  "bands": [
    "300~700 mi (exclusive upper)",
    "700~1,100 mi (exclusive upper)",
    "1,100~1,500 mi (exclusive upper)",
    "1,500~1,900 mi (exclusive upper)",
    "1,900~2,300 mi (exclusive upper)"
  ],
  "amounts": [
    42600,
    49300,
    62600,
    70600,
    73300
  ],
  "routesByGroup": [
    [
      "ICN-TAK",
      "ICN-FUK",
      "ICN-KIX",
      "ICN-YGJ"
    ],
    [
      "ICN-NRT"
    ],
    [
      "ICN-DYG"
    ],
    [
      "ICN-DAD"
    ],
    [
      "ICN-CXR",
      "ICN-GUM"
    ]
  ],
  "evidence": {
    "id": "RS-2027-01-20261221",
    "file": "docs/review-evidence/20261221-market-sources.json",
    "hashEncoding": "utf8_lf",
    "method": "airline_notice_html_review",
    "sha256": "df7b69ffe3a4c99c0a5374b3575d2fd7ea244f2700cda7d77175521627fd750a"
  }
}
,
{
  "airline": "TW",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.trinityairways.com/app/customerCenter/notice/retrieve/12763",
  "currency": "KRW",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-18",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-21T00:08:26.800Z",
  "bands": [
    "0~599 mi",
    "600~1,199 mi",
    "1,200~1,799 mi",
    "1,800~2,399 mi",
    "2,400~3,999 mi",
    "4,000~4,999 mi",
    "5,000+ mi"
  ],
  "amounts": [
    26700,
    46600,
    58600,
    76000,
    81300,
    null,
    182600
  ],
  "routesByGroup": [
    [
      "ICN-FUK",
      "TAE-FUK",
      "CJJ-FUK",
      "PUS-FUK",
      "CJU-FUK",
      "ICN-HSG",
      "TAE-HSG",
      "PUS-HSG",
      "ICN-OIT",
      "PUS-OIT",
      "ICN-KMJ",
      "TAE-KMJ",
      "ICN-KIX",
      "TAE-KIX",
      "PUS-KIX",
      "CJU-KIX",
      "CJJ-KIX",
      "ICN-KOJ",
      "CJU-NGO",
      "ICN-UKB",
      "ICN-TAO",
      "ICN-TNA",
      "ICN-SHE",
      "TAE-YNJ",
      "CJJ-YNJ",
      "ICN-PKX",
      "ICN-LYI"
    ],
    [
      "ICN-NGO",
      "ICN-OKA",
      "TAE-OKA",
      "ICN-NRT",
      "TAE-NRT",
      "CJU-NRT",
      "PUS-NRT",
      "PUS-HND",
      "ICN-CTS",
      "TAE-CTS",
      "PUS-CTS",
      "GMP-TSA",
      "TAE-TPE",
      "PUS-TPE",
      "CJU-TPE",
      "CJJ-TPE",
      "ICN-RMQ",
      "PUS-RMQ",
      "ICN-KHH",
      "GMP-KHH",
      "PUS-KHH",
      "CJU-KHH",
      "ICN-WNZ",
      "ICN-WUH",
      "TAE-DYG",
      "CJU-HKG",
      "CJU-MFM"
    ],
    [
      "ICN-HKG",
      "TAE-HKG",
      "PUS-HKG",
      "ICN-MFM",
      "ICN-SYX",
      "ICN-HAK",
      "ICN-KLO",
      "ICN-UBN",
      "TAE-UBN",
      "CJJ-UBN"
    ],
    [
      "TAE-GUM",
      "ICN-BKK",
      "ICN-DMK",
      "TAE-BKK",
      "CJJ-BKK",
      "CJJ-DMK",
      "ICN-CNX",
      "TAE-CNX",
      "PUS-CNX",
      "ICN-VTE",
      "TAE-VTE",
      "PUS-VTE",
      "ICN-DAD",
      "TAE-DAD",
      "PUS-DAD",
      "CJJ-DAD",
      "ICN-CXR",
      "TAE-CXR",
      "CJJ-CXR",
      "PUS-CXR",
      "ICN-PQC",
      "ICN-SAI"
    ],
    [
      "ICN-SIN",
      "CJU-SIN",
      "CJJ-DPS",
      "ICN-CGK",
      "ICN-BSZ"
    ],
    [],
    [
      "ICN-SYD",
      "ICN-BCN",
      "ICN-FCO",
      "ICN-CDG",
      "ICN-YVR"
    ]
  ],
  "evidence": {
    "id": "TW-2027-01-20261221",
    "file": "docs/review-evidence/20261221-market-sources.json",
    "hashEncoding": "utf8_lf",
    "method": "airline_notice_html_review",
    "sha256": "df7b69ffe3a4c99c0a5374b3575d2fd7ea244f2700cda7d77175521627fd750a"
  }
}
,
{
  "airline": "7C",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.jejuair.net/ko/customerServiceCenter/noticeDetail.do?billboardNo=0000000909&pageNum=1",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-21",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-22T00:10:34.299Z",
  "sourceKind": "consumer_official_site",
  "bands": [
    "1~500 mi",
    "500~1,000 mi",
    "1,000~1,500 mi",
    "1,500~2,000 mi",
    "2,000~2,500 mi",
    "2,500 mi~"
  ],
  "amounts": [
    27,
    34,
    41,
    49,
    56,
    64
  ],
  "routesByGroup": [
    [
      "ICN-FUK",
      "ICN-MYJ",
      "ICN-OIT",
      "ICN-HIJ",
      "ICN-KOJ",
      "ICN-NGS",
      "ICN-WEH",
      "ICN-YNT",
      "ICN-YNJ",
      "ICN-TAO",
      "ICN-NTG",
      "ICN-PVG",
      "PUS-FUK",
      "PUS-OIT",
      "CJU-PVG",
      "PUS-KIX"
    ],
    [
      "ICN-NRT",
      "ICN-CTS",
      "ICN-OKA",
      "ICN-NGO",
      "ICN-FSZ",
      "ICN-HKD",
      "ICN-HRB",
      "ICN-TPE",
      "ICN-PEK",
      "GMP-NRT",
      "GMP-TPE",
      "ICN-KIX",
      "GMP-KIX"
    ],
    [
      "ICN-HKG",
      "ICN-MFM",
      "ICN-KHH",
      "ICN-DYG",
      "ICN-KWL",
      "CJU-HKG",
      "PUS-CRK"
    ],
    [
      "ICN-MNL",
      "ICN-CEB",
      "ICN-TAG",
      "ICN-HAN",
      "ICN-DAD",
      "ICN-SPN",
      "ICN-VTE",
      "PUS-GUM",
      "ICN-CRK"
    ],
    [
      "ICN-BKK",
      "ICN-CNX",
      "ICN-DLI",
      "ICN-SGN",
      "ICN-PQC",
      "ICN-BKI",
      "ICN-GUM"
    ],
    [
      "ICN-SIN",
      "ICN-DPS",
      "ICN-BTH"
    ]
  ],
  "evidence": {
    "id": "7C-2027-01-20261222",
    "file": "docs/review-evidence/20261222-market-sources.json",
    "hashEncoding": "utf8_lf",
    "method": "official_notice_JSON_table_review",
    "sha256": "cab6407bc46c07680d46ba8a14ce740e0d821539af029d23f2e7b6b82cfc4f40"
  }
},
{
  "airline": "BX",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.airbusan.com/content/common/customercenter/noticeDetail?id=4442",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-17",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-24T00:10:01.000Z",
  "bands": [
    "FUK / MYJ / KIX / NRT (PUS) / NGS / TAO / TAK / FSZ",
    "NRT (ICN) / CTS / XIY / YNJ / DYG / HKG / MFM / TPE / KHH",
    "SYX / UBN / CEB / KLO / DAD / CXR / VTE / BKI (PUS) / HAN / TAG / GUM / CNX (ICN)",
    "BKK / DPS"
  ],
  "amounts": [
    27,
    48,
    57,
    66
  ],
  "routesByGroup": [
    [
      "PUS-FUK",
      "ICN-FUK",
      "PUS-MYJ",
      "PUS-KIX",
      "ICN-KIX",
      "PUS-NRT",
      "PUS-NGS",
      "PUS-TAO",
      "PUS-TAK",
      "PUS-FSZ"
    ],
    [
      "ICN-NRT",
      "PUS-CTS",
      "PUS-XIY",
      "PUS-YNJ",
      "PUS-DYG",
      "PUS-HKG",
      "ICN-HKG",
      "PUS-MFM",
      "PUS-TPE",
      "PUS-KHH"
    ],
    [
      "PUS-SYX",
      "PUS-UBN",
      "PUS-CEB",
      "PUS-KLO",
      "PUS-DAD",
      "PUS-CXR",
      "ICN-CXR",
      "PUS-VTE",
      "ICN-VTE",
      "PUS-BKI",
      "PUS-HAN",
      "PUS-TAG",
      "ICN-TAG",
      "PUS-GUM",
      "ICN-CNX"
    ],
    [
      "PUS-BKK",
      "ICN-BKK",
      "PUS-DPS"
    ]
  ],
  "evidence": {
    "id": "BX-2027-01-20261224",
    "file": "docs/review-evidence/20261224-bx-january.json",
    "hashEncoding": "utf8_lf",
    "method": "official_notice_browser_table_and_list_date",
    "sha256": "d1fe5623ce1118404be748af251c2965bf929cf2de80191d89616750e41ed99b"
  }
},
{
  "airline": "YP",
  "month": "2026.12",
  "status": "source_reconciled",
  "sourceUrl": "https://www.airpremia.com/a/ko/customer/notice/821",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-11-24T15:00:34+09:00",
  "effectiveFrom": "2026-12-01",
  "effectiveTo": "2026-12-31",
  "sourceVerifiedAt": "2026-12-30T00:12:56.304Z",
  "applicationBasis": "payment_date",
  "conversionBasis": "ticketing_date",
  "bands": [
    "~999",
    "1000~1499",
    "2000~2499",
    "4000~4999",
    "5000~6499",
    "6500~"
  ],
  "amounts": [
    45,
    59,
    99,
    173,
    218,
    273
  ],
  "routesByGroup": [
    [
      "ICN-NRT",
      "ICN-CTS",
      "ICN-NGB"
    ],
    [
      "ICN-HKG"
    ],
    [
      "ICN-SGN",
      "ICN-BKK"
    ],
    [
      "ICN-HNL"
    ],
    [
      "ICN-LAX",
      "ICN-SFO"
    ],
    [
      "ICN-IAD",
      "ICN-EWR"
    ]
  ],
  "displayBandIndices": [
    0,
    1,
    null,
    2,
    3,
    4,
    5
  ],
  "evidence": {
    "id": "YP-2026.12",
    "file": "docs/review-evidence/20261230-yp.json",
    "sha256": "72dbc65b940488fdadae49b27bfb89d43351b43065faeab8df78b56e875a2451",
    "hashEncoding": "utf8_lf",
    "method": "official_notice_browser_table_and_list_date"
  }
},
{
  "airline": "YP",
  "month": "2027.01",
  "status": "source_reconciled",
  "sourceUrl": "https://www.airpremia.com/a/ko/customer/notice/837",
  "currency": "USD",
  "direction": "one_way",
  "departureCountry": "KR",
  "publishedAt": "2026-12-29T15:30:34+09:00",
  "effectiveFrom": "2027-01-01",
  "effectiveTo": "2027-01-31",
  "sourceVerifiedAt": "2026-12-30T00:12:56.304Z",
  "applicationBasis": "payment_date",
  "conversionBasis": "ticketing_date",
  "bands": [
    "~999",
    "1000~1499",
    "2000~2499",
    "4000~4999",
    "5000~6499",
    "6500~"
  ],
  "amounts": [
    30,
    40,
    66,
    116,
    146,
    182
  ],
  "routesByGroup": [
    [
      "ICN-NRT",
      "ICN-CTS",
      "ICN-NGB"
    ],
    [
      "ICN-HKG"
    ],
    [
      "ICN-SGN",
      "ICN-BKK"
    ],
    [
      "ICN-HNL"
    ],
    [
      "ICN-LAX",
      "ICN-SFO"
    ],
    [
      "ICN-IAD",
      "ICN-EWR"
    ]
  ],
  "displayBandIndices": [
    0,
    1,
    null,
    2,
    3,
    4,
    5
  ],
  "evidence": {
    "id": "YP-2027.01",
    "file": "docs/review-evidence/20261230-yp.json",
    "sha256": "72dbc65b940488fdadae49b27bfb89d43351b43065faeab8df78b56e875a2451",
    "hashEncoding": "utf8_lf",
    "method": "official_notice_browser_table_and_list_date"
  }
}
]; // REVIEWED_MANIFEST
  function freeze(value) { if (value && typeof value === 'object') { Object.keys(value).forEach(function (key) { freeze(value[key]); }); Object.freeze(value); } return value; }
  freeze(manifest);
  function month(value) { return /^\d{4}[.-](0[1-9]|1[0-2])$/.test(value || '') ? value.replace('-', '.') : null; }
  function urlKey(value) {
    try {
      var url = new URL(value);
      if (url.protocol !== 'https:' || url.username || url.password || (url.port && url.port !== '443')) return null;
      // Search/pagination UI parameters do not identify a notice. All other
      // parameters, including notice IDs and article categories, stay bound.
      ['searchWord','searchKey','searchIndex','page','pageNo','pageNum','dispCt','searchOption','searchText','hl','langCode'].forEach(function (key) { url.searchParams.delete(key); });
      url.hash = ''; url.searchParams.sort();
      return url.href;
    } catch (_) { return null; }
  }
  // The legacy lookup is strictly for ticket issuance. Payment schedules are opt-in.
  function getNotice(airline, targetMonth) {
    var entry = getComparisonNotice(airline, targetMonth);
    return entry && entry.applicationBasis === 'payment_date' ? null : entry;
  }
  function getComparisonNotice(airline, targetMonth) {
    return manifest.find(function (entry) { return entry.airline === airline && entry.month === month(targetMonth); }) || null;
  }
  function unresolved(reason) { return { status:'unresolved', sourceVerificationStatus:'unresolved', sourceVerifiedAt:null, reason:reason }; }
  function reconcile(record, requireRoute) {
    record = record || {};
    if (record.status === 'forecast' || record.dataStatus === 'forecast' || /forecast|prediction/.test(record.sourceType || '')) return unresolved('forecast_is_not_a_notice');
    var entry = getComparisonNotice(record.airline, record.month);
    if (entry && entry.applicationBasis === 'payment_date' && (record.applicationBasis !== entry.applicationBasis || record.conversionBasis !== entry.conversionBasis)) return unresolved('payment_conditions_missing');
    if (!entry) return unresolved('reviewed_source_missing');
    if (entry.status !== 'source_reconciled') return unresolved('source_review_pending');
    if (!urlKey(record.sourceUrl) || urlKey(record.sourceUrl) !== urlKey(entry.sourceUrl)) return unresolved('source_notice_mismatch');
    if (record.currency !== entry.currency || record.direction !== entry.direction || record.departureCountry !== entry.departureCountry) return unresolved('charging_conditions_mismatch');
    var index = record.bandIndex;
    if (!Number.isInteger(index) || index < 0 || index >= entry.bands.length || record.band !== entry.bands[index]) return unresolved('charging_band_mismatch');
    if (typeof record.amount !== 'number' || !Number.isFinite(record.amount) || record.amount < 0 || record.amount !== entry.amounts[index]) return unresolved('amount_missing_or_mismatch');
    if (requireRoute && entry.routesByGroup && (!record.route || !entry.routesByGroup[index].includes(record.route))) return unresolved('route_not_in_reviewed_group');
    if (requireRoute && entry.airline === 'BX') {
      if (!/^(ICN|PUS)-[A-Z]{3}$/.test(record.route || '')) return unresolved('route_not_in_reviewed_group');
      var parts = record.route.split('-'), destination = parts[1];
      var expected = destination === 'NRT' ? (parts[0] === 'PUS' ? 0 : 1)
        : destination === 'BKI' ? (parts[0] === 'PUS' ? 2 : -1)
        : destination === 'CNX' ? (parts[0] === 'ICN' ? 2 : -1)
        : entry.bands.findIndex(function (band) { return band.split(' / ').includes(destination); });
      if (expected !== index) return unresolved('route_not_in_reviewed_group');
    }
    return { status:'verified', sourceVerificationStatus:'source_reconciled', sourceVerifiedAt:entry.sourceVerifiedAt,
      sourcePublishedAt:entry.publishedAt, effectiveFrom:entry.effectiveFrom, effectiveTo:entry.effectiveTo,
      evidenceId:entry.evidence.id, evidenceMethod:entry.evidence.method, reason:'exact_reviewed_source_match' };
  }
  function evaluate(record) { return reconcile(record, true); }
  function evaluateNotice(record) { return reconcile(record, false); }
  function summarize(notices, targetMonth) {
    var verified = [], pending = [];
    (Array.isArray(notices) ? notices : []).forEach(function (notice) {
      var entry = getNotice(notice.code, targetMonth), key = month(targetMonth) === '2026.12' ? 'december' : month(targetMonth) === '2026.11' ? 'november' : 'october';
      var valid = entry && entry.status === 'source_reconciled' && notice.dataStatus !== 'forecast' && !/forecast|prediction/.test(notice.status || '') && (!entry.effectiveFrom || notice.ticketingStart === entry.effectiveFrom) && (!entry.effectiveTo || notice.ticketingEnd === entry.effectiveTo)
        && Array.isArray(notice.bands) && notice.bands.length === entry.bands.length
        && Array.isArray(notice[key]) && notice[key].length === entry.amounts.length
        && JSON.stringify(notice.routesByGroup || null) === JSON.stringify(entry.routesByGroup || null)
        && entry.bands.every(function (_, index) {
          var band = notice.bands[index];
          if (entry.amounts[index] === null && notice[key][index] === null) return band === entry.bands[index] && notice.currency === entry.currency
            && urlKey(notice.url) === urlKey(entry.sourceUrl) && notice.direction === entry.direction && notice.departureCountry === entry.departureCountry;
          return evaluateNotice({ airline:notice.code, month:targetMonth, sourceUrl:notice.url, currency:notice.currency, direction:notice.direction,
            departureCountry:notice.departureCountry, bandIndex:index, band:band, amount:notice[key][index] }).status === 'verified';
        });
      (valid ? verified : pending).push(notice.code);
    });
    return { verified:verified, pending:pending, verifiedCount:verified.length, pendingCount:pending.length };
  }
  var paymentNotes = {
  "ko": "에어프레미아(YP)는 결제일로 요율을 정하고 발권일 환율로 원화로 환산합니다.",
  "en": "Air Premia (YP) uses the payment date for the rate and the ticket issue date for conversion to KRW.",
  "ja": "エアプレミア（YP）は決済日で金額が決まり、発券日の為替レートでウォンに換算します。",
  "zh": "普莱米娅航空（YP）按付款日确定费率，按出票日汇率折算韩元。",
  "fr": "Chez Air Premia (YP), la date de paiement fixe le montant et le taux du jour d’émission sert à la conversion en KRW.",
  "de": "Bei Air Premia (YP) zählt der Zahlungstag für den Zuschlag und der Ausstellungstag für den Wechselkurs in KRW."
};
  function paymentNote(lang) { return paymentNotes[lang] || paymentNotes.en; }
  return freeze({ paymentNote:paymentNote, getComparisonNotice:getComparisonNotice, version:'1', evaluate:evaluate, evaluateNotice:evaluateNotice, getNotice:getNotice, summarize:summarize, manifest:manifest });
});
