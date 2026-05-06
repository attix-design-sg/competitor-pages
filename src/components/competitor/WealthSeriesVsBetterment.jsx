import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Product',
    rows: [
      { feature: 'What you receive',       ws: 'Fully constructed, AI-managed equity portfolios',                bt: 'Diversified ETF portfolio built to your risk tolerance and goals' },
      { feature: 'Asset type',             ws: 'Individual equities selected by AI conviction model',            bt: 'Low-cost index ETFs across stocks, bonds, and real estate' },
      { feature: 'Management approach',    ws: 'AI actively selects and rebalances based on data signals',       bt: 'Rule-based automatic rebalancing to maintain target allocation' },
    ],
  },
  {
    category: 'Transparency & Rationale',
    rows: [
      { feature: 'Decision rationale',        ws: 'Written explanation at portfolio + stock level, every change', bt: 'No per-decision rationale — rebalancing is automated and systematic' },
      { feature: 'Real-time alerts',          ws: 'Telegram + email the moment a position changes',              bt: 'Email notifications for deposits, withdrawals, and tax events' },
      { feature: 'Performance benchmarking',  ws: 'vs. S&P 500 across 7-day, 30-day, YTD, and inception',       bt: 'Returns shown in app; portfolio-level comparison available' },
    ],
  },
  {
    category: 'Access & Support',
    rows: [
      { feature: '1-on-1 access',  ws: 'Up to 32 sessions/yr with Dane & Eric via Calendly',          bt: 'None on standard plans; unlimited advisor access on Premium (0.65%/yr, $100K min)' },
      { feature: 'Live sessions',  ws: 'Weekly per tier (45–75 min), recordings on Vimeo',             bt: 'None' },
      { feature: 'Execution',      ws: 'Via partnered RIA — you don\'t place trades manually',         bt: 'Fully automated — no manual trades needed' },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { feature: 'Price structure',           ws: 'Flat tier fee — not AUM-based',                                    bt: '0.25%/yr AUM ($24K–$1M); 0.65%/yr for Premium advisory tier' },
      { feature: 'Cost on a $500K portfolio', ws: 'Same flat fee regardless of portfolio size',                        bt: '~$1,250/yr at 0.25% — increases every year the portfolio grows' },
      { feature: 'Fee compounding effect',    ws: 'Flat fee — you keep 100% of portfolio appreciation',               bt: 'AUM fee grows in dollar terms as your portfolio grows' },
    ],
  },
]

const WS_WINS = [
  {
    heading: 'Active AI conviction vs. passive index rebalancing',
    body: 'Wealth Series uses an AI that screens over 10,000 tickers daily to actively select equity positions based on conviction signals. Betterment holds a fixed mix of index ETFs and rebalances automatically when your allocation drifts — it is designed to track the market, not outperform it.',
  },
  {
    heading: 'Written rationale on every position change',
    body: 'Every rebalance in Wealth Series comes with a written explanation at both the portfolio and stock level, delivered the moment it happens. Betterment rebalances algorithmically as part of its rule-based system — the changes are systematic, so there is no per-decision rationale.',
  },
  {
    heading: 'Individual equity portfolios, not index ETFs',
    body: 'Wealth Series holds individual stocks selected by the AI across distinct portfolio styles: Growth, Balanced, Low Risk, Defensive, and Deep Value. Betterment holds diversified index ETFs — the goal is broad market exposure at low cost, not conviction-based stock selection.',
  },
  {
    heading: 'Mentorship and weekly live analyst access',
    body: "Every Wealth Series tier includes weekly live sessions and up to 32 one-on-one mentorship sessions per year with Dane and Eric. Betterment's standard plans have no advisor access. Its Premium tier ($100K minimum, 0.65%/yr) provides access to licensed advisors for an additional fee.",
  },
  {
    heading: 'Flat fee that doesn\'t scale with your portfolio',
    body: "Wealth Series charges a flat tier fee regardless of how much your portfolio grows. Betterment's 0.25% annual fee means a $500K portfolio costs $1,250/yr — and that cost increases every year as the portfolio appreciates. On a $1M portfolio, the same rate is $2,500/yr.",
  },
]

const PERF_WS = [
  '✓  Live since Dec 2024 — 15+ months of documented decisions',
  '✓  Every portfolio tracked vs. S&P 500 in real time',
  '✓  7-day, 30-day, YTD, and inception windows always visible',
  '✓  All portfolios shown — not just top performers',
]

const PERF_BT = [
  '•  ~10% annual composite return reported since launch',
  '•  Designed to track index performance for a given risk level',
  '•  Returns visible in the app across historical time windows',
  '•  Tax-loss harvesting estimated to recover ~70% of advisory fees',
]

const FAQ = [
  {
    q: 'What type of investor is Betterment designed for?',
    a: "Betterment is built for investors who want a simple, low-cost, automated approach to diversified index investing. It suits those who are comfortable with market-rate returns, prefer a hands-off experience, and value tax efficiency on taxable accounts. Investors who want active AI management of individual equities — with written rationale on every decision and regular access to the analysts behind the platform — will find Wealth Series structured around exactly that.",
  },
  {
    q: "What's the core difference between Wealth Series and Betterment?",
    a: "The fundamental difference is investment philosophy. Betterment is a passive index strategy — it builds a diversified ETF portfolio to match market returns for your risk level, then rebalances automatically. Wealth Series is active AI portfolio management — the AI selects individual equities, rebalances when conviction signals change, and documents every decision in writing. Both automate execution, but the underlying approaches and what you receive as an investor are quite different.",
  },
  {
    q: 'How do the fee structures compare over a longer time horizon?',
    a: "Betterment charges 0.25% of your assets annually, which means the dollar cost grows every year your portfolio appreciates — $1,250/yr on $500K, $2,500/yr on $1M. Wealth Series charges a flat tier fee that stays the same regardless of portfolio growth. For investors with larger or growing portfolios, the flat fee structure means more of the appreciation stays with you rather than going toward a growing management cost.",
  },
  {
    q: 'Does Betterment offer personalized guidance or mentorship?',
    a: "Betterment's standard plans do not include human advisor access. Its Premium tier requires a $100K minimum and 0.65%/yr AUM, giving you access to licensed advisors for broader financial planning questions. Wealth Series includes up to 32 one-on-one mentorship sessions per year with Dane and Eric — focused specifically on the AI portfolios, investment rationale, and your investing framework — as well as weekly live sessions, all included within the tier fee.",
  },
  {
    q: 'Which investors is Wealth Series most suited for, compared to Betterment?',
    a: "Wealth Series is built for investors with $100K or more who want active AI management of individual equities, written rationale on every decision, and regular access to the analysts behind the platform. Betterment suits investors who want low-cost automated diversification with no ongoing involvement required. If understanding why your portfolio changes and having direct access to the people managing it matters to you, Wealth Series is the more appropriate fit.",
  },
]

export default function WealthSeriesVsBetterment() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Wealth Series vs. Betterment (2026) | TradeAlgo',
    description: 'Comparing Wealth Series and Betterment: AI-managed equity portfolios with written rationale on every decision vs. automated ETF investing. See which approach fits your portfolio goals.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Wealth Series vs. Betterment</h1>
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
            <div className="cp-badge cp-badge-betterment">BT</div>
            <div>
              <div className="cp-vs-name">Betterment</div>
              <div className="cp-vs-by">Betterment LLC</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Wealth Series and Betterment: AI-managed equity portfolios with written rationale on every decision vs. automated ETF investing. See which approach fits your portfolio goals.</p>
      </div>

      {/* ── HERO CTAs ────────────────────────────────────────────────────── */}
      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Wealth Series</button>
      </div>

      {/* ── 5 WINS ───────────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Where Wealth Series goes further</div>
        <h2 className="cp-h2">5 things Wealth Series does that Betterment doesn't</h2>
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
        <h2 className="cp-h2">Active AI management vs. passive index investing</h2>
        <p className="cp-lead">These products are built around different investment philosophies. Understanding which approach fits your goals is the starting point.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Wealth Series</div>
            <h3>Active AI selection with full decision transparency</h3>
            <p>Wealth Series uses a proprietary AI model to actively screen and select individual equities across distinct portfolio styles. Every position change is logged, explained in writing, and delivered to you in real time. The goal is to outperform the S&P 500 — and every portfolio is measured against it continuously from day one.</p>
            <ul>
              <li>Individual equities, not ETFs</li>
              <li>AI screens 10,000+ tickers daily</li>
              <li>Written rationale at portfolio and stock level</li>
              <li>Live performance vs. SPY, always visible</li>
              <li>Up to 32 mentorship sessions + weekly live sessions</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Betterment</div>
            <h3>Automated ETF diversification at low cost</h3>
            <p>Betterment builds a diversified portfolio of index ETFs based on your risk tolerance and goals. It rebalances automatically when your allocation drifts from target and applies tax-loss harvesting on taxable accounts. It is designed to deliver market-rate returns through broad diversification — not to outperform the market through active selection.</p>
            <ul>
              <li>Index ETFs across stocks, bonds, and real estate</li>
              <li>Automatic rebalancing to maintain target allocation</li>
              <li>Tax-loss harvesting on taxable accounts</li>
              <li>Goal-based planning tools</li>
              <li>0.25%/yr AUM — no advisor access on standard plans</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── COMPARISON TABLE ─────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Betterment information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Wealth Series</th>
                    <th className="cp-th-mf">Betterment</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.ws}</td>
                      <td className="cp-td-mf">{row.bt}</td>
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
        <p className="cp-lead">The investment objectives differ — so performance is measured and reported differently too.</p>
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
            <div className="cp-perf-label-mf">Betterment</div>
            <div className="cp-perf-stat cp-perf-neutral">~10%</div>
            <div className="cp-perf-ctx-light">Reported annual composite return since launch — tracks market performance for a given risk level*</div>
            <div className="cp-perf-meta-light">
              {PERF_BT.map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
        </div>
        <p className="cp-disclaimer">* Past performance is not indicative of future results. Wealth Series returns are live results since December 2024, benchmarked against SPY for the same period. Betterment figures are from their public marketing materials. Individual results vary. This is not a guarantee of future performance.</p>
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
              <li>You want a written explanation for every position change</li>
              <li>You want performance benchmarked against the S&P 500 in real time</li>
              <li>You want live mentorship and weekly sessions with analysts</li>
              <li>You prefer a flat fee that doesn't grow with your portfolio</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Betterment if...</div>
            <ul>
              <li>You want simple, low-cost automated index investing</li>
              <li>You're comfortable with market-rate returns</li>
              <li>You want a fully hands-off, set-it-and-forget-it experience</li>
              <li>Tax-loss harvesting on taxable accounts is a priority</li>
              <li>You don't need mentorship or active analyst involvement</li>
              <li>You prefer ETF-based diversification over individual equities</li>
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
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Past performance is not indicative of future results. Wealth Series portfolio returns are live results since December 2024 inception and have not been independently audited. Only the top-performing portfolio YTD is cited — not all portfolios. Investing involves risk, including possible loss of principal. This page is for informational and marketing purposes only and does not constitute investment advice or a solicitation to buy or sell any security. Betterment is a trademark of Betterment LLC and is referenced here for comparative purposes only. TradeAlgo is not affiliated with Betterment LLC.
      </div>
    </div>
  )
}
