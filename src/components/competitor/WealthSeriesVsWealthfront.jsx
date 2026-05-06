import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Product',
    rows: [
      { feature: 'What you receive',    ws: 'Fully constructed, AI-managed equity portfolios',          wf: 'Automated ETF portfolio with tax optimization built in' },
      { feature: 'Asset type',          ws: 'Individual equities selected by AI conviction model',      wf: 'Low-cost index ETFs; direct indexing available at $100K+' },
      { feature: 'Management approach', ws: 'AI actively selects and rebalances based on data signals', wf: 'Automated rebalancing and dividend reinvestment; tax-loss harvesting daily' },
    ],
  },
  {
    category: 'Transparency & Rationale',
    rows: [
      { feature: 'Decision rationale',        ws: 'Written explanation at portfolio + stock level, every change', wf: 'No per-decision rationale — changes are automated and systematic' },
      { feature: 'Real-time alerts',          ws: 'Telegram + email the moment a position changes',              wf: 'App notifications for significant account events' },
      { feature: 'Performance benchmarking',  ws: 'vs. S&P 500 across 7-day, 30-day, YTD, and inception',       wf: 'Returns shown in app; benchmark comparisons available' },
    ],
  },
  {
    category: 'Access & Support',
    rows: [
      { feature: '1-on-1 access',  ws: 'Up to 32 sessions/yr with Dane & Eric via Calendly', wf: 'No human advisor access — platform is fully automated' },
      { feature: 'Live sessions',  ws: 'Weekly per tier (45–75 min), recordings on Vimeo',   wf: 'None' },
      { feature: 'Execution',      ws: 'Via partnered RIA — you don\'t place trades manually', wf: 'Fully automated — zero commissions, no manual trades needed' },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { feature: 'Price structure',           ws: 'Flat tier fee — not AUM-based',                              wf: '0.25%/yr AUM on automated accounts; zero fee on stock investing accounts' },
      { feature: 'Cost on a $500K portfolio', ws: 'Same flat fee regardless of portfolio size',                  wf: '~$1,250/yr at 0.25% — increases every year the portfolio grows' },
      { feature: 'Human advisor access',      ws: 'Included — up to 32 sessions/yr with Dane & Eric',           wf: 'Not available — Wealthfront is designed to operate without advisors' },
    ],
  },
]

const WS_WINS = [
  {
    heading: 'Active AI conviction vs. automated passive rebalancing',
    body: "Wealth Series uses an AI that screens over 10,000 tickers daily to actively select individual equity positions. Wealthfront automates the management of a diversified ETF portfolio — its goal is to track the market efficiently, not to outperform it through active stock selection.",
  },
  {
    heading: 'Written rationale on every position change',
    body: "Every rebalance in Wealth Series comes with a written explanation at the portfolio and stock level, delivered the moment it happens. Wealthfront operates on automated rules — rebalancing and tax-loss harvesting happen systematically without per-decision documentation.",
  },
  {
    heading: 'Dedicated analyst access and weekly live sessions',
    body: "Wealthfront is built to operate entirely without human advisors — the platform is designed so you 'don't need to talk to anyone.' Wealth Series includes weekly live sessions with Dane and Eric and up to 32 one-on-one mentorship sessions per year, all within the tier fee.",
  },
  {
    heading: 'Individual equity portfolios benchmarked against the S&P 500',
    body: "Wealth Series tracks every AI-selected equity portfolio against SPY across 7-day, 30-day, YTD, and inception windows in real time — with a goal of outperforming the market. Wealthfront holds index ETFs designed to deliver market-rate returns for a given risk profile.",
  },
  {
    heading: 'Flat fee that doesn\'t compound against your returns',
    body: "Wealth Series charges a flat tier fee regardless of how much your portfolio appreciates. Wealthfront's 0.25% annual AUM fee means a $500K portfolio costs $1,250/yr and a $1M portfolio costs $2,500/yr — the dollar cost grows every year your portfolio grows.",
  },
]

const PERF_WS = [
  '✓  Live since Dec 2024 — 15+ months of documented decisions',
  '✓  Every portfolio tracked vs. S&P 500 in real time',
  '✓  7-day, 30-day, YTD, and inception windows always visible',
  '✓  All portfolios shown — not just top performers',
]

const PERF_WF = [
  '•  9.67% average annual return since inception (per public materials)',
  '•  1-year: 28.23% | 5-year: 9.55% | 10-year: 10.95% annualized',
  '•  Designed to deliver market-rate returns for a given risk level',
  '•  Additional value through tax-loss harvesting, not outperformance',
]

const FAQ = [
  {
    q: 'What type of investor is Wealthfront designed for?',
    a: "Wealthfront is built for investors who want fully automated, tax-efficient investing with no human involvement required. The platform is designed around the idea that you shouldn't need to talk to an advisor — it handles portfolio management, rebalancing, and tax-loss harvesting automatically. Investors who want an actively managed approach — where an AI selects individual equities and explains every decision in writing, with direct access to the analysts behind it — will find Wealth Series structured around exactly that.",
  },
  {
    q: "What's the core difference between Wealth Series and Wealthfront?",
    a: "The core difference is active vs. passive management. Wealthfront builds a diversified ETF portfolio designed to deliver market-rate returns for your risk level, then manages it automatically with a focus on tax efficiency. Wealth Series actively selects individual equities based on AI conviction signals, rebalances when those signals change, and documents every decision in writing. One is built around minimising cost and tax drag; the other is built around actively trying to outperform the market with full transparency.",
  },
  {
    q: 'How do the two products approach performance and benchmarking?',
    a: "Wealthfront publishes annualized return figures for its model portfolios and manages to a benchmark that reflects its target asset allocation. Its reported 9.67% average annual return since inception reflects performance consistent with broad market index exposure. Wealth Series tracks every live portfolio against SPY continuously — across 7-day, 30-day, YTD, and inception windows — with a goal of outperformance. Every portfolio is included in the comparison, not just selected time windows.",
  },
  {
    q: "Wealthfront emphasizes tax-loss harvesting. Does Wealth Series offer that?",
    a: "Wealth Series does not position tax-loss harvesting as a primary feature. Wealthfront's tax-loss harvesting is a genuine strength for investors with taxable accounts — the platform estimates it can offset the annual advisory fee through tax savings. If tax efficiency is your primary concern, that feature is worth evaluating carefully. Wealth Series focuses on active AI portfolio management with full decision transparency and mentorship — a different set of priorities for a different investor profile.",
  },
  {
    q: 'Which investors is Wealth Series most suited for, compared to Wealthfront?',
    a: "Wealth Series is built for investors with $100K or more who want active AI management of individual equities, written rationale on every rebalancing decision, and regular access to the analysts behind the platform. Wealthfront suits investors who want a low-cost, fully automated approach to diversified index investing with strong tax optimization and no need for human involvement. If knowing why your portfolio changes — and having direct access to the people making those decisions — matters to you, Wealth Series is the more appropriate fit.",
  },
]

export default function WealthSeriesVsWealthfront() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Wealth Series vs. Wealthfront (2026) | TradeAlgo',
    description: 'Comparing Wealth Series and Wealthfront: AI-managed equity portfolios with full decision transparency vs. automated tax-efficient ETF investing. Find out which fits your investing goals.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Wealth Series vs. Wealthfront</h1>
        <div className="cp-vs-bar">
          <div className="cp-vs-product">
            <div className="cp-badge cp-badge-ws">WS</div>
            <div>
              <div className="cp-vs-name">Wealth Series</div>
              <div className="cp-vs-by">by TradeAlgo</div>
            </div>
          </div>
          <div className="cp-vs-vs">vs</div>
          <div className="cp-vs-product">
            <div className="cp-badge cp-badge-wealthfront">WF</div>
            <div>
              <div className="cp-vs-name">Wealthfront</div>
              <div className="cp-vs-by">Wealthfront Inc.</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Wealth Series and Wealthfront: AI-managed equity portfolios with full decision transparency vs. automated tax-efficient ETF investing. Find out which fits your investing goals.</p>
      </div>

      {/* ── HERO CTAs ────────────────────────────────────────────────────── */}
      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Wealth Series</button>
      </div>

      {/* ── 5 WINS ───────────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Where Wealth Series goes further</div>
        <h2 className="cp-h2">5 things Wealth Series does that Wealthfront doesn't</h2>
        <div className="cp-wins">
          {WS_WINS.map((item, i) => (
            <div className="cp-win" key={i}>
              <div className="cp-win-check">✓</div>
              <div>
                <div className="cp-win-heading">{item.heading}</div>
                <div className="cp-win-body">{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── PHILOSOPHY ───────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">The Core Difference</div>
        <h2 className="cp-h2">Active AI management vs. tax-optimized passive investing</h2>
        <p className="cp-lead">Both products automate portfolio management — but the underlying philosophy and what you receive as an investor are fundamentally different.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Wealth Series</div>
            <h3>Active AI selection with full transparency</h3>
            <p>Wealth Series uses a proprietary AI model to actively select individual equities based on conviction signals across distinct portfolio styles. Every change is logged, explained in writing, and delivered to you the moment it happens. The platform is benchmarked against the S&P 500 continuously, with a goal of outperformance.</p>
            <ul>
              <li>Individual equities, not ETFs</li>
              <li>AI screens 10,000+ tickers daily</li>
              <li>Written rationale at portfolio and stock level</li>
              <li>Live performance vs. SPY, always visible</li>
              <li>Up to 32 mentorship sessions + weekly live sessions</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Wealthfront</div>
            <h3>Automated ETF investing with tax efficiency</h3>
            <p>Wealthfront builds a globally diversified ETF portfolio and manages it automatically — rebalancing, reinvesting dividends, and applying daily tax-loss harvesting. It is designed to deliver market-rate returns for a given risk profile, with the primary value-add coming from tax optimization rather than active stock selection.</p>
            <ul>
              <li>Index ETFs; direct indexing at $100K+</li>
              <li>Daily automated tax-loss harvesting</li>
              <li>No human advisor access — fully software-driven</li>
              <li>Customizable allocation within automated model</li>
              <li>0.25%/yr AUM on automated accounts</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── COMPARISON TABLE ─────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Wealthfront information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Wealth Series</th>
                    <th className="cp-th-mf">Wealthfront</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.ws}</td>
                      <td className="cp-td-mf">{row.wf}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* ── PERFORMANCE ──────────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Performance Transparency</div>
        <h2 className="cp-h2">How each product represents its track record</h2>
        <p className="cp-lead">The investment objectives differ — so performance is measured and communicated differently too.</p>
        <div className="cp-perf-split">
          <div className="cp-perf-card cp-perf-dark">
            <div className="cp-perf-label-ws">Wealth Series</div>
            <div className="cp-perf-stat cp-perf-green">+38.4%</div>
            <div className="cp-perf-ctx-dark">Top portfolio YTD (Momentum Ascent, Everest tier)*</div>
            <div className="cp-perf-meta-dark">
              {PERF_WS.map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
          <div className="cp-perf-card cp-perf-light">
            <div className="cp-perf-label-mf">Wealthfront</div>
            <div className="cp-perf-stat cp-perf-neutral">9.67%</div>
            <div className="cp-perf-ctx-light">Reported average annual return since inception — designed to track market performance for a given risk level*</div>
            <div className="cp-perf-meta-light">
              {PERF_WF.map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
        </div>
        <p className="cp-disclaimer">* Past performance is not indicative of future results. Wealth Series returns are live results since December 2024, benchmarked against SPY for the same period. Wealthfront figures are from their public marketing materials as of late 2025. Individual results vary. This is not a guarantee of future performance.</p>
      </div>

      {/* ── WHO IS IT FOR ────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Right product, right investor</div>
        <h2 className="cp-h2">Who should choose each?</h2>
        <div className="cp-audience-split">
          <div className="cp-audience cp-audience-ws">
            <div className="cp-audience-label">Choose Wealth Series if...</div>
            <ul>
              <li>Your portfolio is $100K or larger</li>
              <li>You want active AI management of individual equities</li>
              <li>You want written rationale on every position change</li>
              <li>You want performance benchmarked against the S&P 500 in real time</li>
              <li>You want live mentorship and weekly sessions with analysts</li>
              <li>You prefer a flat fee that doesn't grow with your portfolio</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Wealthfront if...</div>
            <ul>
              <li>You want fully automated, hands-off index investing</li>
              <li>Tax-loss harvesting on taxable accounts is a core priority</li>
              <li>You don't want or need human advisor access</li>
              <li>You prefer broad ETF diversification over individual equities</li>
              <li>You want a low annual cost and are comfortable with market-rate returns</li>
              <li>You're looking for broader financial planning tools alongside investing</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Common Questions</div>
        <h2 className="cp-h2">What investors ask before deciding</h2>
        <div className="cp-faq">
          {FAQ.map((item, i) => (
            <div className="cp-faq-item" key={i}>
              <div className="cp-faq-q">{item.q}</div>
              <div className="cp-faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div className="cp-cta">
        <div className="cp-cta-eyebrow">Get Started</div>
        <h2>See Wealth Series live before deciding</h2>
        <p>Talk to our team. They'll walk you through the live platform, show you the current portfolios and their rationale, and answer every question — no pressure.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>
          Not ready? Start with The Signal — our free weekly market brief.
        </p>
      </div>

      {/* ── LEGAL ────────────────────────────────────────────────────────── */}
      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Past performance is not indicative of future results. Wealth Series portfolio returns are live results since December 2024 inception and have not been independently audited. Only the top-performing portfolio YTD is cited — not all portfolios. Investing involves risk, including possible loss of principal. This page is for informational and marketing purposes only and does not constitute investment advice or a solicitation to buy or sell any security. Wealthfront is a trademark of Wealthfront Inc. and is referenced here for comparative purposes only. TradeAlgo is not affiliated with Wealthfront Inc.
      </div>
    </div>
  )
}
