# Freelancer GST & ITR India

A decision tool and annual guide that tells an Indian freelancer exactly which GST, ITR and 44ADA path applies to them — then gives them the templates to execute it.

## Status

| | |
|---|---|
| **Market** | India |
| **Tier** | **1 — re-scoped, not cancelled** |
| **Portfolio score** | **81 / 100 — demand re-confirmed, supply gap downgraded** |
| **Price** | Free checker · ₹499 launch toolkit (₹999 regular) · annual edition later |
| **Status** | **v1 shipped 2026-12-08.** Live decision checker, paid toolkit, order flow and launch kit are in this repo. |

## Live product

**https://freelancer-tax-check.sandboxes.club**

Free 9-question checker. Captures leads and orders in the site database. No signup to see the result.

## What is built

| Asset | File | Status |
|---|---|---|
| Decision checker (9 questions, source-linked result) | [`site/index.html`](site/index.html) | Live |
| Lead + order capture | [`site/freepi.json`](site/freepi.json) | Live |
| Multi-page site: home, checker, guides hub, 5 SEO guides, checklist, toolkit, about | [`site/`](site/) | Live |
| Technical SEO: canonicals, sitemap, robots, llms.txt, JSON-LD (Article, FAQPage, BreadcrumbList, Product, HowTo, Organization, Person) | [`site/`](site/) | Done |
| SEO and marketing plan: keyword map, content calendar, link building, AEO/GEO, CRO | [`launch/seo-marketing-plan.md`](launch/seo-marketing-plan.md) | Done |
| OG card and favicon source (not published — see note) | [`assets-source/`](assets-source/) | Repo only |
| Paid toolkit (6 decisions, 12 checklists, 3 invoices, advance tax, 8 CA emails) | [`toolkit/freelancer-tax-toolkit.html`](toolkit/freelancer-tax-toolkit.html) | Done |
| Expense tracker | [`toolkit/expense-tracker.csv`](toolkit/expense-tracker.csv) | Done |
| 7-day launch plan | [`launch/README.md`](launch/README.md) | Done |
| Post and DM copy | [`launch/posts.md`](launch/posts.md) | Done |
| Payment, delivery and follow-up emails | [`launch/delivery.md`](launch/delivery.md) | Done |

## The problem

Explanations are free and current. The expensive part is deciding which of five conflicting guides applies to your situation, then executing it without paying a CA a five-figure annual fee.

The long version — demand evidence, buyer, competitive read, unit economics, moat and go-to-market — is in [`PLAYBOOK.md`](PLAYBOOK.md).

## What we are building

A free decision checker, a ₹1,999 filing toolkit and an annually re-issued edition with a dated source line behind every number.

## Repo layout

| Path | Purpose |
|---|---|
| [`PLAYBOOK.md`](PLAYBOOK.md) | Full product playbook and validation gates |
| [`site/`](site/) | The live decision checker and database schema |
| [`toolkit/`](toolkit/) | The paid deliverables |
| [`launch/`](launch/) | 7-day sales plan, post copy, delivery emails |
| `research/` | Source corpus, competitor notes, interviews, search data |
| `drafts/` | Manuscript and chapter drafts |
| `assets/` | Covers, sales copy, screenshots, pricing sheets |


## Next action

Sell it. Open [`launch/README.md`](launch/README.md) and run Day 0 today: publish, create the ₹499 payment link, test your own order end to end, then post Day 1.

Gate: 3–6 sales in the first 7 days. Fewer, and the message or channel is wrong — not the product.

## Evidence legend

- **[S]** sourced — named primary or reputable secondary source
- **[D]** directional — vendor blog, aggregator, forum signal
- **[A]** assumption — our own planning figure

## Working rules

1. Every checkable claim gets a source line and a checked-on date.
2. No production starts until the demand gate passes: 100+ emails in 14 days from a free artefact, organic only.
3. Do not ship a title without a direct-sale companion.

## License

All rights reserved. This is a business playbook, not an open-source release.
