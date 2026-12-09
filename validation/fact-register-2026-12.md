# Fact register — December 2026

Every material claim on the site and in the toolkit, the authority behind it, and its status.
Built after a line-by-line pass over all 15 pages, the checker logic and the paid toolkit.

Status values: **P** = primary source (statute, portal, notification) · **L** = CA-suite library
reference · **C** = corrected in this pass · **H** = hedged because practice varies.

---

## 1. GST registration

| Claim | Source | Status |
|---|---|---|
| Services threshold ₹20 lakh; ₹10 lakh in Manipur, Mizoram, Nagaland, Tripura | CGST Act s.22; CBIC "Registration under GST Law" flyer; GST Council PIB 07.03.2019 | P |
| ₹40 lakh applies to exclusive suppliers of goods only | CGST Act s.22 fourth proviso; Notif. 10/2019-CT | P |
| Aggregate turnover under s.2(6) includes exempt supplies, exports, inter-state supplies, PAN-India | CGST Act s.2(6) | P |
| Section 24 overrides the threshold (e-commerce operator, reverse charge, inter-state goods) | CGST Act s.24 | P |
| Voluntary registration under s.25(3) | CGST Act s.25(3) | P |
| Composition for services: 6% (3%+3%), ₹50 lakh, no ITC | Notif. 2/2019-CT(Rate); PIB 07.03.2019 | P |
| Exports zero-rated under s.16 IGST; LUT route avoids paying IGST first | IGST Act s.16; CGST Rule 96A | P |
| LUT is filed per financial year and must be renewed | Rule 96A / RFD-11 | P |

**Library discrepancy flagged:** `gst-compliance-core/SKILL.md` line 56 states that Arunachal
Pradesh, Meghalaya, Puducherry, Sikkim, Uttarakhand, J&K and Himachal Pradesh also carry a ₹10 lakh
*services* threshold. The CBIC flyer and the GST Council release name only the four states
(Manipur, Mizoram, Nagaland, Tripura) for services. The site follows the primary source.
The extra states appear in Notif. 10/2019-CT in the context of **goods** and intra-state supplies.

## 2. Section 44ADA

| Claim | Source | Status |
|---|---|---|
| 50% of gross receipts is deemed professional income | Income-tax Act s.44ADA(1) | P |
| Applies to professions in s.44AA(1) only | s.44ADA(1) read with s.44AA(1) | P |
| Ceiling ₹50 lakh; ₹75 lakh where cash receipts ≤5% | s.44ADA(1) proviso, Finance Act 2023 | P + L |
| LLP excluded | s.44ADA(1) "individual or partnership firm other than LLP" | P |
| No books under s.44AA and no audit under s.44AB while eligible | s.44ADA(3)/(4) | P |
| Declaring below 50% brings books and audit back; no five-year lock-in (unlike 44AD) | s.44ADA(4); contrast s.44AD(4)/(5) | P |
| Non-account-payee cheque or draft generally treated as cash for the test | Practice, CBDT Circular 8/2006 reasoning extended to 44AD/44ADA | **H** |

Wording on site: "generally treated as cash … practitioners differ at the margin". Deliberately not
stated as bare statute.

## 3. Section 44AD

| Claim | Source | Status |
|---|---|---|
| 6% of digital receipts, 8% of cash | s.44AD(1) | P |
| Turnover limit ₹2 crore, ₹3 crore where cash ≤5% | s.44AD(1) proviso, Finance Act 2023 | P + L |
| Opting out after declaring below the minimum bars 44AD for five assessment years | s.44AD(4)/(5) | P + L |

## 4. ITR-4 eligibility (AY 2026-27)

| Claim | Source | Status |
|---|---|---|
| Resident individual / HUF / firm (not LLP), presumptive income, total income ≤ ₹50 lakh | ITR-4 form AY 2026-27; incometax.gov.in ITR-4 FAQ | P |
| LTCG u/s 112A up to ₹1.25 lakh allowed, with no brought-forward or carry-forward capital loss | Same | P |
| Up to **two** house properties allowed (new for AY 2026-27) | Same, "Key changes in ITR-4 for AY 2026-27" | P |
| Agricultural income up to ₹5,000 allowed | Same | P |
| Excluded: RNOR/NRI, STCG, LTCG >₹1.25L, director, unlisted equity shares, deferred ESOP tax, agri income >₹5,000, >2 house properties, lottery/racehorses, 115BBDA/115BBE, foreign assets | Same | P |
| Brought-forward losses disqualify | ITR-4 conditions / ITD checklist | **C** (was missing) |

## 5. Advance tax and TDS

| Claim | Source | Status |
|---|---|---|
| Advance tax once liability after TDS ≥ ₹10,000 | s.208 | P + L |
| 15 June 15%, 15 September 45%, 15 December 75%, 15 March 100% (cumulative) | s.211(1) | P + L |
| 44ADA / 44AD assessees may pay the whole amount by 15 March | s.211(1) proviso | P + L |
| Interest: 234B (shortfall below 90%), 234C (deferment) | ss.234B, 234C | P |
| 194J: 10% professional, 2% technical, threshold ₹50,000 per payee per year | s.194J; Finance Act 2025 | P + L |
| 206AA: 20% where PAN not furnished | s.206AA | P |

## 6. GST returns

| Claim | Source | Status |
|---|---|---|
| GSTR-1 11th; GSTR-3B 20th (monthly) | CGST Rules; GST portal | P + L |
| QRMP for AATO ≤ ₹5 crore; PMT-06 on the 25th; quarterly GSTR-1 on the 13th; GSTR-3B 22nd/24th by state | Rule 61; GST Council | P + L |
| IFF optional on the 13th; GSTR-2B generated on the 14th | GST portal | P + L |
| GSTR-9 above ₹2 crore; GSTR-9C above ₹5 crore; due 31 December | Rule 80 | P + L |
| CMP-08 on the 18th after the quarter | Rule 62 | P + L |
| Interest on unpaid tax 18% p.a. | s.50 | P |

## 7. Rates used in the comparison tables

New regime, FY 2025-26 (AY 2026-27), Finance Act 2025: nil to ₹4L, 5% to ₹8L, 10% to ₹12L,
15% to ₹16L, 20% to ₹20L, 25% to ₹24L, 30% above. Section 87A rebate up to ₹60,000 where total
income ≤ ₹12 lakh. Cess 4%. No surcharge below ₹50 lakh.

Recomputed by hand for the 44ADA vs books table:

- ₹15,00,000 → 20,000 + 40,000 + 45,000 = **₹1,05,000**
- ₹18,00,000 → 20,000 + 40,000 + 60,000 + 40,000 = **₹1,60,000**
- ₹21,00,000 → 20,000 + 40,000 + 60,000 + 80,000 + 25,000 = **₹2,25,000**
- ₹9,00,000 and ₹12,00,000 → nil after 87A rebate

**C** — the advance-tax worked example previously showed ₹1,95,000 as the tax on ₹18 lakh. That
figure was wrong; it is now ₹1,66,000, which is ₹1,60,000 plus 4% cess.

## 8. Corrections shipped in this pass

| # | Where | Was | Now |
|---|---|---|---|
| 1 | Checker logic | Any non-44ADA profession was pushed to ITR-3 | Added the 44AD route: business income under the 44AD ceiling can still file ITR-4 |
| 2 | Checker copy | "₹300 lakh" ceiling | "₹3 crore" / "₹2 crore" by cash share |
| 3 | Checker copy | "Past ₹75 lakh the presumptive route closes" fired for 44AD filers at ₹90 lakh, contradicting the 44AD card | Restricted to 44ADA-eligible assessees |
| 4 | Checker copy | A registered user was told "registration is not mandatory" | Registered users now get a registered-specific card |
| 5 | Toolkit, Decision 3 | "no capital gains … more than one house property" | LTCG u/s 112A up to ₹1.25 lakh and up to two house properties allowed |
| 6 | Toolkit, cover and sales page | "twelve document checklists" | Four checklists, nineteen items |
| 7 | Advance tax example | ₹1,95,000 tax on ₹18 lakh | ₹1,66,000 including cess |
| 8 | Home page sample result | "4 instalments" on a 44ADA profile | "1 instalment, 15 Mar" |
| 9 | ITR-4 guide | RNOR and brought-forward losses not listed | Both added to the exclusions |
| 10 | Toolkit, Decision 6 | 44ADA ceiling stated as ₹75 lakh only | ₹75 lakh, or ₹50 lakh where cash exceeds 5% |

## 9. Known limits, stated on the site

- Resident individuals only. Companies, LLPs, non-residents and HUF-specific positions are out of scope.
- State professional tax is not covered.
- Thresholds and dates change by notification; every page carries the month it was verified.
- Foreign-asset positions (Schedule FA scope for wallets) are routed to a CA rather than answered.
