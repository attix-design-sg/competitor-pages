import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Product',
    rows: [
      { feature: 'What you receive',       ws: 'Fully constructed, AI-managed equity portfolios',              mf: 'Monthly stock recommendations (2 picks/mo)' },
      { feature: 'Portfolio construction', ws: '3–5 AI portfolios covering distinct investment styles',         mf: 'None — you decide which picks to buy and at what weight' },
      { feature: 'Ongoing management',     ws: 'AI monitors and rebalances continuously',                       mf: 'Picks are one-time; no systematic updates or exits' },
    ],
  },
  {
    category: 'Transparency & Rationale',
    rows: [
      { feature: 'Decision rationale',        ws: 'Written explanation at portfolio + stock level, every change', mf: 'Initial buy write-up at time of pick; no exit rationale' },
      { feature: 'Real-time alerts',          ws: 'Telegram + email the moment a position changes',              mf: 'Monthly newsletter email with new picks' },
      { feature: 'Entry price visibility',    ws: 'AI cost basis shown on platform for every position',          mf: 'Pick price shown in newsletter at time of recommendation' },
      { feature: 'Performance benchmarking',  ws: 'vs. S&P 500 across 7-day, 30-day, YTD, and inception',       mf: 'Not shown per portfolio — overall claims on marketing page' },
    ],
  },
  {
    category: 'Access & Support',
    rows: [
      { feature: '1-on-1 access',  ws: 'Up to 32 sessions/yr with Dane & Eric via Calendly', mf: 'None' },
      { feature: 'Live sessions',  ws: 'Weekly per tier (45–75 min), recordings on Vimeo',   mf: 'None' },
      { feature: 'Execution',      ws: 'Via partnered RIA — you don\'t place trades manually', mf: 'You execute all trades yourself' },
    ],
  },
  {
    category: 'Pricing',
    rows: [
      { feature: 'Price structure', ws: 'Flat tier fee — not AUM-based',                                   mf: '~$99–199/yr subscription (often discounted first year)' },
      { feature: 'Hidden costs',   ws: 'None — fee stays flat regardless of portfolio growth',             mf: 'Brokerage transaction costs + your own time managing the portfolio' },
      { feature: 'Who it scales for', ws: 'Better value as portfolio grows — you pay the same flat fee', mf: 'Low absolute cost, but value decreases as portfolio grows without management' },
    ],
  },
]

const WS_WINS = [
  {
    heading: 'Portfolio management, not just picks',
    body: 'Wealth Series constructs and manages full equity portfolios. Motley Fool gives you a list of tickers — what you do with them, at what size, and when to sell is entirely up to you.',
  },
  {
    heading: 'Written rationale on every rebalance',
    body: "Every position change in Wealth Series comes with a written explanation at the portfolio and stock level, delivered the moment it happens. With Motley Fool, you get an initial buy thesis and typically nothing after that.",
  },
  {
    heading: 'AI-driven decisions, not editorial opinion',
    body: "Wealth Series uses a model that screens 10,000+ tickers daily against a proprietary conviction scoring system. Motley Fool's picks are made by human analysts — there's no systematic entry or exit logic.",
  },
  {
    heading: 'Live benchmarking against the S&P 500',
    body: "Wealth Series tracks every portfolio against SPY across 7-day, 30-day, YTD, and inception windows in real time. Motley Fool's historical performance claims are based on their best-performing picks selected in hindsight — not a constructed portfolio.",
  },
  {
    heading: 'Mentorship and live access included',
    body: 'Every Wealth Series tier includes weekly live sessions with Dane and Eric and up to 32 one-on-one mentorship sessions per year. Motley Fool is a self-service subscription with no personal access.',
  },
]

const PERF_WS = [
  '✓  Live since Dec 2024 — 15+ months of documented decisions',
  '✓  Every portfolio tracked vs. S&P 500 in real time',
  '✓  7-day, 30-day, YTD, and inception windows always visible',
  '✓  All portfolios shown — no cherry-picking',
]

const PERF_MF = [
  '•  Based on all picks since 2002 inception',
  '•  Reflects pick-level returns, not a constructed portfolio',
  '•  Your results depend entirely on which picks you chose to follow',
  '•  No exit signal provided — sell timing is your own call',
]

const FAQ = [
  {
    q: 'What type of investor is Motley Fool Stock Advisor designed for?',
    a: "Stock Advisor is built for investors who enjoy researching individual stocks, making their own buy and sell decisions, and building a portfolio themselves. It delivers two analyst-selected stock ideas per month with a supporting write-up. For investors who prefer a more hands-off approach — where portfolios are constructed and managed by AI, and every rebalancing decision comes with a full written explanation — Wealth Series is structured around exactly that.",
  },
  {
    q: "What's the core difference between these two products?",
    a: "They serve different purposes. Stock Advisor provides stock recommendations that you act on yourself. Wealth Series constructs and manages complete equity portfolios — the AI selects holdings, rebalances when conditions change, and documents every decision in writing. Investors who want guidance on which stocks to research will find Stock Advisor useful; investors who want a portfolio that is actively managed and transparently benchmarked against the S&P 500 will find Wealth Series a better fit.",
  },
  {
    q: 'How does each product report performance?',
    a: "Motley Fool publishes cumulative return data for their recommendations going back to 2002. Individual subscriber outcomes vary based on which recommendations they followed, position sizing, and when they chose to sell. Wealth Series tracks live portfolio performance against the S&P 500 from day one — across all portfolios, in 7-day, 30-day, YTD, and inception windows — so investors can assess the AI's decisions against a consistent benchmark at any point in time.",
  },
  {
    q: 'Which investors is Wealth Series most suited for?',
    a: "Wealth Series is built for investors with a portfolio of $100K or more who want AI-managed equity portfolios, written rationale on every position change, and regular access to the analysts behind the platform. It suits those who want ongoing management and transparency rather than a list of ideas to act on independently. If you have a smaller portfolio and prefer to research and manage stocks yourself, a lower-cost advisory subscription may be a more appropriate starting point.",
  },
  {
    q: "Why is Wealth Series structured differently from a subscription service like Stock Advisor?",
    a: "Wealth Series involves ongoing portfolio management — the AI monitors holdings continuously, rebalances when warranted, and every change is logged and delivered to you in real time. That level of active management is structured as a 2-year access agreement rather than a monthly subscription. The flat tier fee also means your cost stays the same as your portfolio grows, which is a meaningful difference from AUM-based models that charge a percentage of your assets annually.",
  },
]

export default function WealthSeriesVsMotleyFool() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Wealth Series vs. Motley Fool Stock Advisor (2026) | TradeAlgo',
    description: 'Comparing Wealth Series and Motley Fool Stock Advisor: AI-managed equity portfolios with full transparency on every decision vs. monthly stock pick recommendations. See which fits your investing goals.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Wealth Series vs. Motley Fool Stock Advisor</h1>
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
            <div className="cp-badge cp-badge-mf">MF</div>
            <div>
              <div className="cp-vs-name">Motley Fool Stock Advisor</div>
              <div className="cp-vs-by">by The Motley Fool</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Wealth Series and Motley Fool Stock Advisor: AI-managed equity portfolios with full transparency on every decision vs. monthly stock pick recommendations. See which fits your investing goals.</p>
      </div>

      {/* ── HERO CTAs ────────────────────────────────────────────────────── */}
      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Wealth Series</button>
      </div>

      {/* ── 5 WINS ───────────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Where Wealth Series goes further</div>
        <h2 className="cp-h2">5 things Wealth Series does that Motley Fool doesn't</h2>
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
        <h2 className="cp-h2">Managed portfolios vs. stock recommendations</h2>
        <p className="cp-lead">These are different products built for different investors. Understanding the distinction matters before choosing.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Wealth Series</div>
            <h3>You get a portfolio that runs itself</h3>
            <p>Wealth Series constructs and manages full equity portfolios — Growth, Balanced, Low Risk, Defensive, Deep Value — using an AI that scores over 10,000 tickers daily. Every position change is logged, explained in writing, and pushed to you the moment it happens. You're not picking stocks. You're running an AI-managed portfolio.</p>
            <ul>
              <li>3–5 fully constructed AI portfolios</li>
              <li>Threshold-triggered rebalancing, ~weekly cadence</li>
              <li>Written rationale at portfolio and stock level</li>
              <li>Trade execution via a partnered RIA</li>
              <li>Live performance vs. SPY, always visible on platform</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Motley Fool Stock Advisor</div>
            <h3>You get a list of stocks to consider</h3>
            <p>Stock Advisor delivers two analyst-selected stock ideas per month with a supporting write-up. You decide which ones to act on, how much to invest, and when to sell. It is designed as a research input for investors who manage their own portfolio.</p>
            <ul>
              <li>2 new stock picks per month</li>
              <li>"Best Buys Now" list of currently recommended stocks</li>
              <li>Initial buy thesis per pick at time of recommendation</li>
              <li>All trades placed manually by you</li>
              <li>Self-directed — no ongoing portfolio management</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── COMPARISON TABLE ─────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Motley Fool information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Wealth Series</th>
                    <th className="cp-th-mf">Motley Fool SA</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.ws}</td>
                      <td className="cp-td-mf">{row.mf}</td>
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
        <p className="cp-lead">The way performance is measured matters as much as the number itself.</p>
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
            <div className="cp-perf-label-mf">Motley Fool SA</div>
            <div className="cp-perf-stat cp-perf-neutral">600%+</div>
            <div className="cp-perf-ctx-light">Claimed average stock pick return since 2002 vs. ~150% for S&P 500*</div>
            <div className="cp-perf-meta-light">
              {PERF_MF.map((line, i) => <div key={i}>{line}</div>)}
            </div>
          </div>
        </div>
        <p className="cp-disclaimer">* Past performance is not indicative of future results. Wealth Series returns are live results since December 2024, benchmarked against SPY for the same period. Motley Fool figures are from their public marketing materials. Individual subscriber results vary significantly. This is not a guarantee of future performance.</p>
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
              <li>You want the AI to manage your portfolio for you</li>
              <li>You want a written explanation for every position change</li>
              <li>You want performance benchmarked against the S&P 500 in real time</li>
              <li>You want live mentorship and weekly sessions with analysts</li>
              <li>You don't want to pick individual stocks or time your own trades</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Motley Fool SA if...</div>
            <ul>
              <li>You want a low-cost source of stock ideas to research yourself</li>
              <li>You enjoy selecting and managing your own portfolio</li>
              <li>You're comfortable deciding when to buy and sell</li>
              <li>You have a smaller portfolio in the $5K–$50K range</li>
              <li>You don't need ongoing portfolio management</li>
              <li>You prefer a simple monthly or annual subscription</li>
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
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Past performance is not indicative of future results. Wealth Series portfolio returns are live results since December 2024 inception and have not been independently audited. Only the top-performing portfolio YTD is cited — not all portfolios. Investing involves risk, including possible loss of principal. This page is for informational and marketing purposes only and does not constitute investment advice or a solicitation to buy or sell any security. The Motley Fool and Stock Advisor are trademarks of The Motley Fool, LLC and are referenced here for comparative purposes only. TradeAlgo is not affiliated with The Motley Fool, LLC.
      </div>
    </div>
  )
}
