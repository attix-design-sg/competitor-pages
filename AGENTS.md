# Agent Instructions

## Package Manager
Use **npm**: `npm install`, `npm run dev`, `npm run build`

## Commit Attribution
AI commits MUST include:
```
Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>
```

## Before Every Commit
Update `AGENTS.md` to reflect any structural changes made in that session:
- New components added → add to Project Structure
- New routes added → update Routes
- New dependencies → update Package Manager section if notable
- Conventions changed → update Key Conventions

## Project Structure
| Path | Purpose |
|------|---------|
| `src/App.jsx` | Route definitions — add new routes here |
| `src/index.css` | All styles — `:root` tokens at top |
| `src/hooks/usePageMeta.js` | Sets `<title>`, meta description, and OG tags per page |
| `src/components/layout/` | Nav, Ticker, Footer, PageFooter |
| `src/components/home/` | The Signal landing page |
| `src/components/products/` | Products grid page |
| `src/components/guides/` | GuidesPage, ArticlePage, Breadcrumb, Sidebar, EmailPopup |
| `src/components/guides/article/` | Article sub-components (header, body, TOC, table, FAQ, CTAs) |
| `src/components/guides/dark-pool/` | Dark Pool Options Activity article — DarkPoolPage, DarkPoolBody, VideoEmbed |
| `src/components/product-detail/` | One file per product (8 total) |
| `src/components/competitor/` | Competitor comparison pages — one file per matchup + CompetitorIndex |
| `src/data/` | article.js, related.js, aiAlerts.js, wealthSeries.js, terminal.js, midasLink.js |

## Routes
| URL | Component |
|-----|-----------|
| `/` | `HomePage` |
| `/products` | `ProductsPage` |
| `/guides` | `GuidesPage` |
| `/guides/article` | `ArticlePage` |
| `/products/terminal` | `Terminal` |
| `/products/wealth-series` | `WealthSeries` |
| `/products/midas-link` | `MidasLink` |
| `/products/ai-options-alerts` | `AIOptionsAlerts` |
| `/products/options-academy` | `OptionsAcademy` |
| `/products/mentorship` | `Mentorship` |
| `/products/emerald` | `Emerald` |
| `/products/platinum` | `Platinum` |
| `/trading-guides/options/dark-pool-options-activity` | `DarkPoolPage` |
| `/competitor` | `CompetitorIndex` — internal index, not publicly linked |
| `/competitor/wealth-series-vs-motley-fool` | `WealthSeriesVsMotleyFool` |

## Key Conventions
- CSS lives in `src/index.css` only — no CSS modules, no Tailwind
- Product detail pages use `.dp-*` CSS classes; Wealth Series also uses `.ws-*`
- Competitor pages use `.cp-*` CSS classes
- Nav active state driven by `useLocation` — no manual `active` prop needed
- Detail pages navigate back via `useNavigate()` → `/products`; no `onBack` prop
- SPA — add `_redirects` or `vercel.json` rewrites when deploying
- Article page uses `PageFooter` (richer footer in `src/components/layout/PageFooter.jsx`) — other pages do not yet use a footer
- Article page CSS uses `.article-*`, `.toc-*`, `.sidebar-*`, `.popup-*`, `.page-footer-*`, `.breadcrumb-*`, `.faq-*` prefixes
- Article `Breadcrumb` uses React Router `Link` for `/` and `/guides`; sidebar category chips link externally to tradealgo.com

---

## Competitor Pages

Competitor pages are SEO-targeted comparison landing pages. They are **publicly accessible via URL and search engines** but are **not linked from the nav or mega menu**. The only internal access point is the "Comp Pages" button in the nav, which links to `/competitor` (the internal index) — this button is for team review only.

### Nav access
The "Comp Pages" button in `Nav.jsx` uses the `.btn-competitor` CSS class (amber, small, subtle). It links to `/competitor`. Do not add competitor pages to `TABS` or any public nav structure.

### Existing pages
| URL slug | File | Status |
|----------|------|--------|
| `wealth-series-vs-motley-fool` | `WealthSeriesVsMotleyFool.jsx` | Live |
| `wealth-series-vs-betterment` | — | Planned |
| `wealth-series-vs-wealthfront` | — | Planned |
| `wealth-series-vs-titan` | — | Planned |

When a new page is built, add it to this table, register it in `App.jsx`, and add it to the `PAGES` array in `CompetitorIndex.jsx`.

---

### Development checklist — every competitor page

#### 1. SEO (required)
- Call `usePageMeta` at the top of the component (import from `../../hooks/usePageMeta`)
- Title format: `[TradeAlgo Product] vs. [Competitor Name] ([Year]) | TradeAlgo`
  - Example: `Wealth Series vs. Motley Fool Stock Advisor (2026) | TradeAlgo`
- Description: 1–2 sentences, include both product names, focus on the key distinction, end with a benefit or prompt
  - Example: `Comparing Wealth Series and Motley Fool Stock Advisor: AI-managed equity portfolios with full transparency on every decision vs. monthly stock pick recommendations. See which fits your investing goals.`
- The page must have an `<h1>` inside the hero that exactly matches the title (minus the `| TradeAlgo` suffix)
  - Use className `cp-hero-h1`

#### 2. Page structure (required — in this order)
1. Back button → `/competitor`
2. Hero (dark gradient) — eyebrow, H1, vs. bar with both product badges, description
3. Hero CTAs — "Talk to a representative →" (primary) + "Learn about [TradeAlgo Product]" (secondary)
4. "Where [TradeAlgo Product] goes further" — 5 key differentiators using `.cp-win` cards
5. **The Core Difference** — side-by-side split cards explaining what each product fundamentally is
6. **Feature Comparison** — full table broken into categories (Core Product, Transparency & Rationale, Access & Support, Pricing)
7. Performance Transparency — how each product reports its track record
8. "Right product, right investor" — audience split: who should choose each
9. FAQ — see content rules below
10. Bottom CTA block (dark blue gradient)
11. Legal disclaimer

#### 3. CSS
- All styles use `.cp-*` prefix — add new classes to `src/index.css` under the `/* ── COMPETITOR PAGES ──` section
- Do not create per-component CSS files

#### 4. Routing
- Route pattern: `/competitor/[tradealgo-product]-vs-[competitor-slug]`
- Register in `App.jsx` and add to `CompetitorIndex.jsx` PAGES array

---

### Content rules — every competitor page

#### Tone
- Write as a fair, informed third party — not as a salesperson
- Acknowledge what the competitor does well before explaining the difference
- Never use superlatives about TradeAlgo ("best", "only", "unmatched")
- Competitor descriptions must be factually accurate and based on publicly available information
- Add a footer disclaimer: "Competitor information is based on publicly available pricing and product descriptions as of [year] and is subject to change."

#### FAQ section (critical)
- **Do not use dismissive or disdainful language about the competitor** — this is a legal and brand risk
- Do not say: "not suitable", "misleading", "cherry-picked", "marketing claims", "inferior"
- Frame answers around **investor fit**, not product criticism
  - ✓ "Investors who prefer a more hands-off approach may find Wealth Series better suited..."
  - ✗ "Motley Fool is not suitable for investors who want real portfolio management"
- Every FAQ answer must **close by linking back to how the TradeAlgo product serves a specific investor profile better**
- Acceptable neutral framing: "X is designed for investors who...", "Individual outcomes depend on...", "For investors who prefer Y, [TradeAlgo product] is structured around exactly that"

#### CTA buttons
- Immediately below the hero, always include two buttons:
  - Primary: "Talk to a representative →"
  - Secondary: "Learn about [TradeAlgo Product]" — personalise the product name per page
- Use classes `.cp-hero-cta-primary` and `.cp-hero-cta-secondary`

#### Competitor badge colour convention
| Competitor | Badge class | Colour |
|------------|-------------|--------|
| Motley Fool | `cp-badge-mf` | `#b45309` (amber-brown) |
| Betterment | `cp-badge-betterment` | Add to CSS when building |
| Wealthfront | `cp-badge-wealthfront` | Add to CSS when building |
| Titan Invest | `cp-badge-titan` | Add to CSS when building |
| TradeAlgo products | `cp-badge-ws` (or product-specific) | `#0d4f8b` (TradeAlgo blue) |

#### Performance claims
- TradeAlgo performance figures must match the live data in `src/data/wealthSeries.js` (or relevant data file)
- Always include: "Past performance is not indicative of future results"
- Do not state competitor performance figures as fact — attribute them: "According to their public marketing materials..."
- Include the full legal disclaimer block at the bottom of every page (see `WealthSeriesVsMotleyFool.jsx` for the template)
