import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Product',
    rows: [
      { feature: 'What you receive',    ws: 'AI-managed equity portfolios with documented decisions',         ti: 'Human advisor-managed portfolios across multiple asset classes' },
      { feature: 'Management approach', ws: 'Proprietary AI model screens 10,000+ tickers daily',            ti: 'Dedicated human advisors (ex-JPMorgan, Goldman Sachs, BoA)' },
      { feature: 'Asset coverage',      ws: 'U.S. equities across Growth, Value, Defensive, and more',       ti: 'Stocks, bonds, VC, crypto, private credit, real estate' },
    ],
  },
  {
    category: 'Transparency & Rationale',
    rows: [
      { feature: 'Decision rationale',        ws: 'Written explanation at portfolio + stock level, every change', ti: 'Advisor-led communication; no per-trade written rationale' },
      { feature: 'Real-time alerts',          ws: 'Telegram + email the moment a position changes',              ti: 'App notifications; advisor-scheduled check-ins' },
      { feature: 'Performance benchmarking',  ws: 'vs. S&P 500 across 7-day, 30-day, YTD, and inception',       ti: 'Interactive Performance Tool; benchmark comparisons available' },
    ],
  },
  {
    category: 'Access & Support',
    rows: [
      { feature: '1-on-1 access',  ws: 'Up to 32 sessions/yr with Dane & Eric — portfolio-focused',   ti: 'Dedicated human advisor included; focus on comprehensive wealth management' },
      { feature: 'Live sessions',  ws: 'Weekly per tier (45–75 min), recordings on Vimeo',             ti: 'None — advisor relationship managed through scheduled meetings' },
      { feature: 'Execution',      ws: 'Via partnered RIA — you don\'t place trades manually',         ti: 'Titan executes on your behalf via Apex Clearing (FINRA/SIPC)' },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { feature: 'Price structure',           ws: 'Flat tier fee — not AUM-based',                             ti: '0.4%/yr AUM — grows as your portfolio grows' },
      { feature: 'Cost on a $500K portfolio', ws: 'Same flat fee regardless of portfolio size',                 ti: '~$2,000/yr at 0.4% — increases every year the portfolio appreciates' },
      { feature: 'Minimum',                   ws: 'Portfolio size from ~$100K (Atlas tier)',                    ti: '$500 minimum to start' },
    ],
  },
]

const WS_WINS = [
  {
    heading: 'AI-driven decisions with written rationale per change',
    body: "Wealth Series uses a proprietary AI model to select and rebalance equity portfolios, with a written explanation at the portfolio and stock level every time a position changes. Titan uses dedicated human advisors who manage your portfolio based on your individual circumstances — advisor communication is personalised but not systematically documented per trade.",
  },
  {
    heading: 'Flat fee that doesn\'t grow with your portfolio',
    body: "Wealth Series charges a flat tier fee regardless of how much your portfolio appreciates. Titan charges 0.4%/yr AUM — on a $500K portfolio that's $2,000/yr, and on a $1M portfolio it's $4,000/yr. Over a 10-year horizon with a growing portfolio, the compounding difference between a flat fee and an AUM fee becomes material.",
  },
  {
    heading: 'Weekly live sessions included within the tier fee',
    body: "Every Wealth Series tier includes weekly live sessions with Dane and Eric (45–75 min depending on tier) and up to 32 one-on-one mentorship sessions per year. Titan's advisor relationship is managed through scheduled meetings as needed — there are no structured weekly sessions.",
  },
  {
    heading: 'Live S&P 500 benchmarking across all timeframes',
    body: "Wealth Series tracks every portfolio against SPY continuously — 7-day, 30-day, YTD, and inception windows — all visible on the platform at any time. Titan provides an Interactive Performance Tool for historical returns, but continuous real-time benchmarking against the S&P 500 across all timeframes is not a stated feature.",
  },
  {
    heading: 'Focused purely on AI equity management — no complexity',
    body: "Wealth Series is purpose-built for AI-managed equity portfolios with full transparency. Titan serves a broader wealth management remit — equity compensation, RSUs, liquidity events, alternative investments — which suits investors with more complex financial situations but adds scope beyond what most equity-focused investors need.",
  },
]

const PERF_WS = [
  '✓  Live since Dec 2024 — 15+ months of documented decisions',
  '✓  Every portfolio tracked vs. S&P 500 in real time',
  '✓  7-day, 30-day, YTD, and inception windows always visible',
  '✓  All portfolios shown — not just top performers',
]

const PERF_TI = [
  '•  Interactive Performance Tool available for historical returns',
  '•  Specific annualized return figures not publicly disclosed',
  '•  Performance varies by strategy (equities, VC, crypto, private credit)',
  '•  Human advisor relationships — results depend on individual portfolio',
]

const FAQ = [
  {
    q: 'What type of investor is Titan designed for?',
    a: "Titan is built for investors who want a comprehensive wealth management relationship with a dedicated human advisor. It is particularly well-suited to tech employees managing RSUs and equity compensation, individuals facing liquidity events like IPOs or acquisitions, and those with complex financial situations that go beyond straightforward portfolio management. Investors who want AI-driven equity portfolio management with written rationale on every decision — without the broader wealth advisory scope — will find Wealth Series structured around exactly that.",
  },
  {
    q: "What's the core difference between Wealth Series and Titan?",
    a: "The core difference is how portfolio decisions are made and documented. Titan uses dedicated human advisors (with backgrounds at JPMorgan, Goldman Sachs, and Bank of America) who manage portfolios across multiple asset classes including stocks, bonds, VC, crypto, and private credit. Wealth Series uses a proprietary AI model that selects and rebalances equity portfolios, with a written explanation delivered to you every time a position changes. One is a full-service human advisory relationship; the other is AI-driven equity management with documented transparency.",
  },
  {
    q: 'How do the two products approach transparency on investment decisions?',
    a: "Wealth Series produces a written explanation at the portfolio and stock level every time the AI changes a position — delivered via Telegram and email the moment it happens, and logged permanently on the platform. Titan's transparency comes through the advisor relationship — your dedicated advisor communicates reasoning during scheduled interactions. For investors who want a systematic, written record of every decision available at any point in time, Wealth Series provides that as a core feature.",
  },
  {
    q: 'How do the pricing models compare for a growing portfolio?',
    a: "Titan charges 0.4%/yr AUM. On a $500K portfolio that's $2,000/yr; on a $1M portfolio it's $4,000/yr — and the dollar cost grows every year your portfolio appreciates. Wealth Series charges a flat tier fee that stays fixed regardless of portfolio growth, meaning the same cost per year whether your portfolio grows from $500K to $1M or beyond. For investors focused on keeping a larger share of their returns over time, the flat fee model is worth factoring into the comparison.",
  },
  {
    q: 'Both products offer 1-on-1 access — how is Wealth Series different?',
    a: "Titan provides a dedicated human advisor as part of its wealth management service, focused on your broader financial picture: equity compensation, tax planning, retirement, and alternative investments. Wealth Series provides up to 32 one-on-1 mentorship sessions per year with Dane and Eric, specifically focused on the AI portfolio decisions, investment rationale, and helping you understand the platform — plus weekly live sessions per tier. If your primary goal is understanding and engaging with your equity portfolio decisions, Wealth Series provides a more focused structure for that.",
  },
]

export default function WealthSeriesVsTitan() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Wealth Series vs. Titan Invest (2026) | TradeAlgo',
    description: 'Comparing Wealth Series and Titan Invest: AI-managed equity portfolios with written rationale on every decision vs. human advisor-driven wealth management. See which is right for your portfolio.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Wealth Series vs. Titan Invest</h1>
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
            <div className="cp-badge cp-badge-titan">TI</div>
            <div>
              <div className="cp-vs-name">Titan Invest</div>
              <div className="cp-vs-by">Titan Global Technologies</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Wealth Series and Titan Invest: AI-managed equity portfolios with written rationale on every decision vs. human advisor-driven wealth management. See which is right for your portfolio.</p>
      </div>

      {/* ── HERO CTAs ────────────────────────────────────────────────────── */}
      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Wealth Series</button>
      </div>

      {/* ── 5 WINS ───────────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Where Wealth Series goes further</div>
        <h2 className="cp-h2">5 things Wealth Series does that Titan doesn't</h2>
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
        <h2 className="cp-h2">AI equity management vs. human advisor wealth management</h2>
        <p className="cp-lead">Both products actively manage your money and include personal access. The difference is who makes the decisions, how those decisions are communicated, and what scope of service you receive.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Wealth Series</div>
            <h3>AI-driven equity portfolios with documented decisions</h3>
            <p>Wealth Series uses a proprietary AI model to select and rebalance individual equity portfolios across distinct investment styles. Every position change is logged, explained in writing at the portfolio and stock level, and delivered to you via Telegram and email the moment it happens. The platform is benchmarked against the S&P 500 continuously.</p>
            <ul>
              <li>AI screens 10,000+ tickers daily</li>
              <li>Written rationale per change, portfolio + stock level</li>
              <li>Up to 32 mentorship sessions + weekly live sessions</li>
              <li>Flat tier fee — not AUM-based</li>
              <li>Live performance vs. SPY, always on platform</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Titan Invest</div>
            <h3>Human advisor-driven comprehensive wealth management</h3>
            <p>Titan provides a dedicated human advisor — with backgrounds at JPMorgan, Goldman Sachs, and Bank of America — to manage your portfolio and broader financial picture. It covers equity compensation, RSUs, tax planning, retirement, and access to alternative investments including VC, crypto, and private credit. It is built for complex financial situations, not just equity portfolio management.</p>
            <ul>
              <li>Dedicated human advisor (not a rotating support team)</li>
              <li>Multiple strategies: stocks, bonds, VC, crypto, real estate</li>
              <li>Equity compensation and RSU management</li>
              <li>Support for liquidity events (IPOs, acquisitions)</li>
              <li>0.4%/yr AUM fee</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── COMPARISON TABLE ─────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Titan information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Wealth Series</th>
                    <th className="cp-th-mf">Titan Invest</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.ws}</td>
                      <td className="cp-td-mf">{row.ti}</td>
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
        <p className="cp-lead">Both products actively manage portfolios — but their approach to reporting performance differs significantly.</p>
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
            <div className="cp-perf-label-mf">Titan Invest</div>
            <div className="cp-perf-stat cp-perf-neutral">Varies</div>
            <div className="cp-perf-ctx-light">Returns vary by strategy — Titan does not publish a single headline performance figure across its product range</div>
            <div className="cp-perf-meta-light">
              {PERF_TI.map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
        </div>
        <p className="cp-disclaimer">* Past performance is not indicative of future results. Wealth Series returns are live results since December 2024, benchmarked against SPY for the same period. Titan performance information is based on publicly available descriptions. Individual results vary significantly. This is not a guarantee of future performance.</p>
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
              <li>You want AI-driven equity management with written rationale</li>
              <li>You want performance benchmarked against the S&P 500 in real time</li>
              <li>You want structured weekly sessions and mentorship on portfolio decisions</li>
              <li>You prefer a flat fee that doesn't compound against your returns</li>
              <li>Your primary goal is equity portfolio management and transparency</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Titan if...</div>
            <ul>
              <li>You want a dedicated human advisor for comprehensive wealth management</li>
              <li>You have complex equity compensation (RSUs, stock options)</li>
              <li>You're navigating a liquidity event like an IPO or acquisition</li>
              <li>You want exposure to alternative assets (VC, private credit, real estate)</li>
              <li>You have broader financial planning needs beyond equity portfolio management</li>
              <li>You prefer a human-led relationship over an AI-driven one</li>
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
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Past performance is not indicative of future results. Wealth Series portfolio returns are live results since December 2024 inception and have not been independently audited. Only the top-performing portfolio YTD is cited — not all portfolios. Investing involves risk, including possible loss of principal. This page is for informational and marketing purposes only and does not constitute investment advice or a solicitation to buy or sell any security. Titan and Titan Invest are trademarks of Titan Global Technologies LLC and are referenced here for comparative purposes only. TradeAlgo is not affiliated with Titan Global Technologies LLC.
      </div>
    </div>
  )
}
