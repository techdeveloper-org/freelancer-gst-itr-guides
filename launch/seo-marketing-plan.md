# SEO & Marketing Plan — Freelancer Tax Check

Built from the Marketing & SEO domain playbook: technical audit, on-page optimization, keyword research, content clusters, answer-engine optimization (AEO), generative-engine optimization (GEO) and landing-page CRO.

**Site:** https://freelancer-tax-check.sandboxes.club
**Goal:** 1,000 organic sessions/month by month 3; 3–6 toolkit sales in week 1; 25+ by month 2.

---

## 1. Keyword map (one primary intent per page)

| Page | Primary keyword | Secondary / long-tail | Intent | Funnel |
|---|---|---|---|---|
| `/` | freelancer tax india | gst for freelancers india, itr for freelancers | Informational | Top |
| `/checker.html` | freelancer tax check | gst itr calculator freelancer, which itr for freelancer | Tool | Mid |
| `/gst-registration-for-freelancers.html` | gst registration for freelancers | gst threshold for services, gst for consultants india | Informational | Top |
| `/section-44ada.html` | section 44ada | 44ada limit, 44ada for software developers, 44ada for designers | Informational | Mid |
| `/itr-4-vs-itr-3.html` | itr 4 vs itr 3 | which itr for freelancer, itr 4 for upwork income | Comparison | Mid |
| `/lut-export-of-services.html` | lut for export of services | export invoice without igst, lut for freelancers | How-to | Mid |
| `/advance-tax-for-freelancers.html` | advance tax for freelancers | 44ada advance tax date, advance tax due date | How-to | Mid |
| `/checklist.html` | freelancer tax documents checklist | itr documents for freelancers | Tool | Mid |
| `/toolkit.html` | freelancer tax toolkit india | gst itr toolkit, freelancer tax templates | Commercial | Bottom |
| `/about.html` | freelancer tax check about | — | Trust | Support |

**Rule:** one page per intent. Never publish a second page targeting a keyword that already has one — improve the existing page instead.

---

## 2. Topic cluster architecture

```
Pillar: / (freelancer tax in India)
├── GST cluster
│   ├── gst-registration-for-freelancers
│   ├── lut-export-of-services
│   └── gst-for-consultants            (next)
├── Income-tax cluster
│   ├── section-44ada
│   ├── itr-4-vs-itr-3
│   └── 44ada-for-designers            (next)
├── Cash-flow cluster
│   ├── advance-tax-for-freelancers
│   └── tds-reconciliation             (next)
└── Tool cluster
    ├── checker
    └── checklist
```

Every spoke links up to `/guides.html` and sideways to 1–2 related spokes. The pillar links down to every spoke. This is the internal-linking mesh already implemented in the article-nav blocks.

---

## 3. Content calendar (next 12 pieces)

Publish one per week. Each is 900–1,400 words, with a 40–60 word answer block at the top, a table, and 3 FAQs.

| Week | Title | Primary keyword |
|---|---|---|
| 1 | GST for Indian consultants: the ₹20 lakh question | gst for consultants india |
| 2 | 44ADA for designers and creators: why the list matters | 44ada for designers |
| 3 | ITR-4 for Upwork and Fiverr income | itr 4 for upwork income |
| 4 | TDS reconciliation: when a client deducts but 26AS is empty | tds not reflecting in 26as freelance |
| 5 | GST on foreign clients: LUT vs refund, with numbers | gst on export of services freelancer |
| 6 | Presumptive taxation vs regular books: a worked comparison | 44ada vs regular books |
| 7 | The ₹75 lakh 44ADA limit and the 5% cash test | 44ada 75 lakh limit |
| 8 | Advance tax for freelancers with irregular income | advance tax freelancer india |
| 9 | Freelancer tax in Hindi: GST aur ITR ka decision | freelancer tax hindi |
| 10 | Invoice format for Indian freelancers (3 templates) | freelance invoice format india |
| 11 | Foreign assets and Schedule FA for freelancers | schedule fa freelancer |
| 12 | The annual freelancer tax calendar | freelancer tax calendar india |

---

## 4. Technical SEO — already shipped

| Item | Status |
|---|---|
| Unique title + meta description per page (30–60 / 140–160 chars) | ✅ |
| One H1 per page, logical H2/H3 hierarchy | ✅ |
| Canonical tags on every page | ✅ |
| `sitemap.xml` with all 11 URLs, `robots.txt` | ✅ |
| JSON-LD: WebSite, Organization, WebApplication, Article, FAQPage, BreadcrumbList, Product, HowTo, AboutPage, Person | ✅ |
| Open Graph + Twitter cards with a 1200×630 image | ✅ |
| `llms.txt` for AI search crawlers | ✅ |
| Internal links: hub, spokes, breadcrumbs, prev/next | ✅ |
| No external fonts or images — CSS is ~16KB, one request | ✅ |
| Mobile viewport, responsive at 320/375/768/1024 | ✅ |
| Print stylesheet for the checklist and guides | ✅ |
| No broken internal links (audited) | ✅ |

**Remaining technical work**
- [ ] Add a custom domain (`.in` or `.com`) — the sandbox subdomain limits brand and email trust.
- [ ] Add `hreflang` only if a Hindi edition ships. Do not add it before.
- [ ] Compress the OG image to WebP if a CDN is added.
- [ ] Re-run the audit after every new page: titles, descriptions, H1, canonicals, JSON-LD, broken links.

---

## 5. Answer-engine and AI-search optimization (AEO/GEO)

Already implemented:
- 40–60 word direct answers under a "short answer" block on every guide.
- Question-shaped H2/H3 headings for the FAQ sections.
- Tables for thresholds and comparisons — easy for AI to extract.
- Specific numbers, dates and section references rather than vague qualifiers.
- `llms.txt` plus explicit allow rules for GPTBot, PerplexityBot, ClaudeBot and Google-Extended.
- Author and methodology page for entity/E-E-A-T signals.

Next:
- [ ] After 4 weeks, test 10 target questions in ChatGPT, Perplexity and Google AI Overviews. Record whether the site is cited.
- [ ] For each uncited question, add a tighter 40-word answer block at the top of the matching page.
- [ ] Keep the "verified" month current on every page. Stale dates suppress citation.

---

## 6. Link building (white-hat only)

| Tactic | Effort | Expected |
|---|---|---|
| Answer real GST/ITR questions on r/developersIndia, r/IndiaTax, r/IndiaFinance — link only when asked | Low | First 10–30 visits/day |
| Indie Hackers build-in-public post with the checker | Low | 1–2 backlinks, early users |
| Product Hunt launch of the free checker | Medium | Traffic spike + 1 authority link |
| Quora answers on "GST for freelancers India" | Medium | Long-tail traffic |
| Guest post on a freelance/CA blog (offer the checklist as the asset) | Medium | 1 contextual link |
| Partner with 2–3 CAs: they review, you credit them, they share | High | Trust + distribution |
| GitHub README links from the product repo | Low | Crawl + referral |

Do **not** buy links, use link exchanges at scale, or spin up directory spam. This is a YMYL-adjacent niche; a manual action would be expensive.

---

## 7. Conversion optimization (CRO)

Funnel events already captured in the site database:

| Event | Collection | Where |
|---|---|---|
| Email saved | `leads` | Checker result |
| Check completed | `events` (`check_complete`) | Checker result |
| Buy clicked | `events` (`buy_click`) | Toolkit page |
| Order / UTR submitted | `orders` | Toolkit checkout |
| Contact / correction | `messages` | About page |

Targets and experiments:

| Metric | Baseline to beat | Experiment |
|---|---|---|
| Checker completion | 55% of starts | Shorten Q1–Q3 copy; add "2 min" progress cue |
| Email save | 20% of completions | Test "Save my result" vs "Email me the checklist" |
| Checker → toolkit click | 8% | Add a result-specific CTA ("Your answer is ITR-3 — get the document list") |
| Toolkit page → buy click | 12% | Test ₹499 vs ₹399 early-bird |
| Buy click → order submitted | 40% | Reduce form to name + email; make WhatsApp optional |

Run one experiment at a time, with at least 200 sessions per variant. Do not call a winner on 20 clicks.

---

## 8. Launch sequence (14 days)

| Day | Action |
|---|---|
| 1 | Publish, submit sitemap in Google Search Console, request indexing for the 5 guides |
| 1 | Post the LinkedIn story (see `posts.md`) |
| 2 | Answer 3 questions in r/developersIndia without linking |
| 3 | Post the X thread |
| 4 | Post the checklist as a standalone resource |
| 5 | 20 DMs to people who publicly asked a GST/ITR question |
| 7 | Review: tool completions, emails, sales, top landing page |
| 8 | Publish guide #1 from the calendar |
| 10 | Product Hunt / Indie Hackers launch of the free checker |
| 12 | Publish guide #2 |
| 14 | Decide: double down on the best channel, drop the worst |

---

## 9. Measurement

- **Google Search Console** — impressions, clicks, average position, queries. Add after the custom domain is live.
- **Site database** — the only analytics the sandbox allows. Read `events`, `leads` and `orders` with the site management tool.
- **Weekly scorecard:** sessions (from GSC), check completions, email saves, orders, revenue.

**Kill criteria:** if 30 days after launch there are zero organic impressions and fewer than 10 check completions from distribution, the problem is the channel or the promise — not the number of pages. Fix the message before writing more content.

---

## 10. What not to do

- Do not publish AI-generated pages at volume. The niche is already flooded and Google's helpful-content systems punish it.
- Do not add fake testimonials, fake user counts or a fake author.
- Do not chase "passive income" keywords. They attract the wrong buyer and destroy trust.
- Do not target health, legal or investment advice queries. The liability is not worth the traffic.
- Do not add ads before there is traffic. They slow the page and pay almost nothing at this scale.
