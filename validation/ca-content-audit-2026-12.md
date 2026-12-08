# CA-Suite Content Audit — December 2026

**Purpose:** audit the published tax content against the CA-suite reference skills in the global library, rather than against general web summaries.
**Reference library:** `claude-global-library/domains/ca-suite/`
**Date:** 2026-12-08

## References used

| Skill / agent | What it was used for |
|---|---|
| `skills/business-taxation-india-core` | 44ADA eligibility, limits, 50% deemed profit, ITR-4, no 5-year lock-in |
| `skills/indian-income-tax-core` | ITR form map, section 112A LTCG ₹1.25L, advance tax, 234B/234C |
| `skills/indian-income-tax-core/references/itr-forms.md` | ITR-1 to ITR-7 mapping |
| `skills/gst-compliance-core` | Registration thresholds, special category states, zero-rated exports |
| `skills/gst-compliance-core/references/composition-scheme.md` | Composition scheme for service providers: ₹50L, 6% (3% + 3%) |
| `agents/gst-master-agent`, `agents/tax-optimizer-agent` | Cross-check framing and anti-patterns |
| Primary statute (verified by web search) | Finance Act 2023 s.17; Income-tax Act ss.44ADA, 211; CGST Act s.22; ITR-4 user manual AY 2026-27 |

## What matched (no change needed)

| Claim on the site | CA-suite reference | Result |
|---|---|---|
| GST registration threshold for services ₹20L (₹10L in Manipur, Mizoram, Nagaland, Tripura) | `gst-compliance-core` §2.1 | ✅ |
| ₹40L threshold is goods-only | `gst-compliance-core` §2.1 | ✅ |
| Aggregate turnover includes exports and is PAN-India | `gst-compliance-core` | ✅ |
| Composition for service providers: ₹50L, 6% (3% CGST + 3% SGST), no ITC | `composition-scheme.md` §8.1–8.2 | ✅ |
| 44ADA: 50% of gross receipts, ₹50L, ₹75L where cash ≤5% | `business-taxation-india-core` §1.2 | ✅ |
| 44ADA: no books, no audit, file ITR-4 | `business-taxation-india-core` §1.2 | ✅ |
| 44ADA: no 5-year lock-in (unlike 44AD) | `business-taxation-india-core` §1.2 | ✅ |
| 44AD/44ADA: advance tax in a single instalment by 15 March | `indian-income-tax-core` §advance tax; s.211(1)(b) | ✅ |
| Advance tax threshold: liability after TDS ≥ ₹10,000 | `indian-income-tax-core` | ✅ |
| LTCG u/s 112A: ₹1.25 lakh annual exemption | `indian-income-tax-core` §capital gains | ✅ |
| Exports are zero-rated, not exempt (ITC available, refund route) | `gst-compliance-core` anti-patterns | ✅ |

## What was corrected

| Issue | Before | After | Source |
|---|---|---|---|
| ITR-4 and capital gains | "Any capital gain forces ITR-3" | LTCG u/s 112A up to ₹1.25 lakh is allowed in ITR-4 with no carry-forward loss. Short-term gains, other gains, or LTCG above ₹1.25L require ITR-3 | ITR-4 user manual AY 2026-27; `indian-income-tax-core` |
| Number of house properties | "More than one house property disqualifies" | ITR-4 allows up to **two** house properties for AY 2026-27 | ITR-4 FAQs, AY 2026-27 |
| Structural exclusions | Director / unlisted shares / one property | Director, unlisted equity shares, agricultural income above ₹5,000, deferred ESOP tax; two properties allowed | ITR-4 user manual |
| 44ADA cash test | Cash only | A cheque or bank draft that is not account-payee is also treated as cash | Finance Act 2023 s.17 proviso |
| 44ADA entity scope | "Non-residents and most non-individual entities" | LLPs explicitly excluded, even if all partners are professionals | `business-taxation-india-core` §1.2 |
| Advance tax for 44ADA | Four instalments (generic) | Single instalment by 15 March for 44AD/44ADA; four dates for everyone else | s.211(1)(b); `indian-income-tax-core` |
| ITR-4 short answer | "No capital gains" | "No short-term or large capital gains" | as above |

## Where the CA suite and the statute differ

The CA suite uses the shorthand **"≥95% digital"** for the ₹75 lakh 44ADA limit. The statute and the Finance Act 2023 proviso are stated as **cash receipts not exceeding 5% of gross receipts**, and they add that a non-account-payee cheque or bank draft is deemed to be cash.

The site uses the statutory wording and adds the non-account-payee rule, because "95% digital" can mislead a reader who receives a bearer cheque. This is a deliberate, documented deviation from the shorthand — not a factual disagreement.

## Open items (not resolved by the CA suite)

| Item | Status |
|---|---|
| Filing due date for AY 2026-27 | Sources conflict (31 July vs 31 August, with CBDT extensions). The site says "July–August — confirm on the portal" rather than asserting one date. Correct to leave open. |
| Foreign wallet balances and Schedule FA | The statute is broad; the practical treatment of a Payoneer/Wise balance needs a CA's view on the specific facts. The site flags it as a review item, not a settled rule. |
| State-specific professional tax | Out of scope. Not covered by the CA suite references used. |

## Rule going forward

Before publishing any new tax page:

1. Read the matching CA-suite skill and its `references/` file.
2. Check the claim against the primary statute or the official ITR manual.
3. If the two disagree, prefer the statute and document the deviation here.
4. Update the page's "verified" month and the site's `sitemap.xml` lastmod.

---

## Questionnaire audit (same date)

The checker was re-read against the same CA-suite references. Four gaps were found and fixed.

| Gap | Why it mattered | Fix |
|---|---|---|
| **Total income above ₹50 lakh** was never asked | ITR-4 is capped at ₹50 lakh total income; the tool only looked at receipts | New "disqualifiers" question covers total income above ₹50 lakh |
| **Director / unlisted shares / deferred ESOP / agricultural income above ₹5,000** were not asked | Each disqualifies ITR-4 independently | Added to the same disqualifiers question |
| **E-commerce operator sales** were not asked | Section 24 can make GST registration compulsory below ₹20 lakh | Added as a GST-status option; it now forces the "mandatory" branch |
| **`gstReg` answer was collected but never used** | The LUT advice ignored whether the reader was already registered | LUT card now branches: registered → file LUT; above threshold → register then LUT; below threshold → keep FIRC |

Additional logic changes:

- **Non-resident / non-individual early exit.** The tool now returns an out-of-scope result instead of computing GST and 44ADA cards for an HUF, LLP or NRI.
- **Expenses vs deemed profit.** If the reader says their real expenses are large and 44ADA applies, a new card explains that 44ADA taxes 50% regardless and regular books may be lower.
- **44AD note.** For a profession outside the 44ADA list, the result now mentions 44AD's own limits and its five-year lock-in on opting out.
- **Cash note.** The questionnaire now states that a non-account-payee cheque or bank draft is treated as cash.
- **Question count.** The flow is now 10 questions, and every "nine questions" string on the site was updated.

Files changed: `site/assets/checker.js`, `site/checker.html`, `site/index.html`, `site/guides.html`, `site/about.html`.

~~Still missing: a dedicated TDS u/s 194J and 26AS reconciliation guide.~~ **Added 2026-12-08** at `site/tds-reconciliation.html`, with 194J rates (10% professional / 2% technical), the ₹50,000 threshold, 194C classification, 206AA, Form 16A and the 26AS/AIS reconciliation steps, plus FAQPage and BreadcrumbList schema. Linked from the home page, the guides hub, the advance-tax guide and the sitemap.
