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
| `src/components/layout/` | Nav, Ticker, Footer, PageFooter |
| `src/components/home/` | The Signal landing page |
| `src/components/products/` | Products grid page |
| `src/components/guides/` | GuidesPage, ArticlePage, Breadcrumb, Sidebar, EmailPopup |
| `src/components/guides/article/` | Article sub-components (header, body, TOC, table, FAQ, CTAs) |
| `src/components/guides/dark-pool/` | Dark Pool Options Activity article — DarkPoolPage, DarkPoolBody, VideoEmbed |
| `src/components/product-detail/` | One file per product (8 total) |
| `src/data/` | article.js (articleMeta, platforms, faqItems), related.js (relatedGuides, categories), aiAlerts.js (NEURAL tier stats + trades, auto-refreshed daily), wealthSeries.js (rebalance feed + narrative, auto-refreshed daily), terminal.js (top picks + market snapshot + swing trades, auto-refreshed daily), midasLink.js (static risk metrics + perf table, manually updated) |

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

## Key Conventions
- CSS lives in `src/index.css` only — no CSS modules, no Tailwind
- Product detail pages use `.dp-*` CSS classes; Wealth Series also uses `.ws-*`
- Nav active state driven by `useLocation` — no manual `active` prop needed
- Detail pages navigate back via `useNavigate()` → `/products`; no `onBack` prop
- SPA — add `_redirects` or `vercel.json` rewrites when deploying
- Article page uses `PageFooter` (richer footer in `src/components/layout/PageFooter.jsx`) — other pages do not yet use a footer
- Article page CSS uses `.article-*`, `.toc-*`, `.sidebar-*`, `.popup-*`, `.page-footer-*`, `.breadcrumb-*`, `.faq-*` prefixes
- Article `Breadcrumb` uses React Router `Link` for `/` and `/guides`; sidebar category chips link externally to tradealgo.com
