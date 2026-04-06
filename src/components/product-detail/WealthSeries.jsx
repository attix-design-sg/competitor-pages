import { useNavigate } from 'react-router-dom'
import { LAST_UPDATED as WS_LAST_UPDATED } from '../../data/wealthSeries.js'

const PORTFOLIO_HIGHLIGHTS = [
  { name: 'Momentum Ascent',        tier: 'Everest', tierClass: 'ws-te', ytd: '+38.43%', alpha: '+21.61%', bar: 96 },
  { name: 'Midas Link',             tier: 'Everest', tierClass: 'ws-te', ytd: '+23.85%', alpha: 'Sharpe 1.89', bar: 72 },
  { name: 'Steady Climb',           tier: 'Everest', tierClass: 'ws-te', ytd: '+25.21%', alpha: '+8.39%',  bar: 63 },
  { name: 'Hidden Value Discovery',  tier: 'Everest', tierClass: 'ws-te', ytd: '+23.10%', alpha: '+6.28%',  bar: 57 },
  { name: 'Dynamic Upside',          tier: 'Titan',   tierClass: 'ws-tt', ytd: '+21.70%', alpha: '+4.88%',  bar: 54 },
]
const SPY_YTD = '+16.82%'
const TOP_PORTFOLIO_YTD = '+38.43%'
const TOP_PORTFOLIO_NAME = 'Momentum Ascent'


const TIERS = [
  {
    name: 'Atlas', portfolioSize: 'Up to $500K portfolio', portfolioCount: 3, session: 'Monday 4:30 PM ET · 45 min',
    features: ['3 AI-managed equity portfolios', 'Monday 4:30 PM ET live session (45 min)', '32× 1-on-1 mentorship sessions', 'Real-time Telegram + email alerts', 'Full rebalancing rationale (portfolio + stock level)', 'AI Entry Price indicator', 'Multi-timeframe PnL dashboard vs SPY'],
  },
  {
    name: 'Titan', portfolioSize: 'Up to $1.5M portfolio', portfolioCount: 3, session: 'Tuesday 4:30 PM ET · 45 min',
    features: ['3 AI-managed equity portfolios', 'Tuesday 4:30 PM ET live session (45 min)', '32× 1-on-1 mentorship sessions', 'Real-time Telegram + email alerts', 'Full rebalancing rationale (portfolio + stock level)', 'AI Entry Price indicator', 'Multi-timeframe PnL dashboard vs SPY'],
  },
  {
    name: 'Everest', portfolioSize: '$5M+ portfolio', portfolioCount: 5, session: 'Wednesday 4:30 PM ET · 75 min',
    features: ['5 AI-managed equity portfolios', 'Wednesday 4:30 PM ET live session (75 min)', '32× 1-on-1 mentorship sessions', 'Real-time Telegram + email alerts', 'Full rebalancing rationale (portfolio + stock level)', 'AI Entry Price indicator', 'All 5 investment narratives covered'],
  },
]

const FAQ = [
  { q: 'Do I need to execute trades myself?', a: "No. We partner with a Registered Investment Advisor (RIA) to have your trades executed securely and compliantly on your behalf. You don't need to log into a brokerage and place orders manually." },
  { q: 'How often does the AI rebalance?', a: "Rebalancing is threshold-triggered: when the AI's conviction on a position changes materially, it acts. In practice, this is estimated to happen approximately weekly. It's not on a fixed calendar schedule." },
  { q: "What's the difference between Atlas, Titan, and Everest?", a: 'Each tier is designed for a specific portfolio size range — you select one tier. Atlas suits portfolios up to $500K (3 portfolios, Monday session). Titan is for up to $1.5M (3 portfolios, Tuesday session). Everest is for $5M+ (5 portfolios, Wednesday session, 75 min). All three include the same core features.' },
  { q: 'How does Wealth Series compare to a traditional wealth manager?', a: 'A traditional wealth manager at 1% AUM on a $1M portfolio costs $10,000 annually, typically with limited transparency into position changes. Wealth Series provides AI-driven portfolio management, full written rationale for every rebalance, weekly live sessions, and up to 32 one-on-one mentorship sessions at a fixed cost, not AUM-based.' },
  { q: 'Is there a minimum portfolio size?', a: "Atlas is designed for portfolios from roughly $100K to $500K. If you're earlier in your journey, The Signal (free) or Wealth Series Lite may be better starting points. Talk to our sales team — they'll guide you to the right fit without pressure." },
  { q: 'When does Wealth Series Auto launch?', a: 'Wealth Series Auto, the fully automated execution layer, is in development and targeted for launch later in 2026. Current Wealth Series members will have first access.' },
  { q: 'What happens if I want to cancel?', a: 'Wealth Series is structured as a 2-year access agreement. If you need to exit early, contact our team directly — we handle every situation individually and are committed to finding a fair resolution.' },
]

const COMPETITORS = [
  { name: 'Wealth Series',             aiPort: '✓', rebRat: '✓', mentorship: '✓ Up to 32×', live: '✓ Weekly', perf: '✓ Live vs SPY', price: 'Fixed (tier-based)', highlight: true },
  { name: 'Motley Fool Stock Advisor', aiPort: '✗', rebRat: '✗', mentorship: '✗',            live: '✗',         perf: 'Partial',        price: '~$99–199/yr',      highlight: false },
  { name: 'Betterment',                aiPort: 'ETF only', rebRat: '✗', mentorship: '✗',     live: '✗',         perf: 'Limited',        price: '0.25%/yr AUM',    highlight: false },
  { name: 'Wealthfront',               aiPort: 'ETF only', rebRat: '✗', mentorship: '✗',     live: '✗',         perf: 'Limited',        price: '0.25%/yr AUM',    highlight: false },
  { name: 'Titan Invest',              aiPort: 'Partial',  rebRat: '✗', mentorship: '✗',     live: '✗',         perf: 'Partial',        price: '~1%/yr AUM',      highlight: false },
]


const FEATURES = [
  { icon: '⚙️', title: 'AI-Managed Portfolios',          desc: "The AI screens over 10,000 tickers daily against a proprietary conviction scoring model. Each position is selected because the data supports it. Atlas and Titan receive 3 portfolios; Everest receives 5, spanning Growth, Balanced, Low Risk, Defensive, and Deep Value narratives." },
  { icon: '📋', title: 'Full Rebalancing Rationale',      desc: 'Every time the AI changes a position, it generates a written explanation at both the portfolio level and the stock level. The decision is machine-logged and timestamped, so there are no silent changes.' },
  { icon: '🎯', title: 'AI Entry Price Indicator',        desc: "The platform shows the exact price at which the AI entered each position. This is the actual entry, not a target. You can see at any point whether you are above or below the AI's cost basis." },
  { icon: '📊', title: 'Multi-Timeframe PnL vs SPY',      desc: 'Performance is shown across 7-day, 30-day, YTD, and inception-to-date windows, always benchmarked against SPY for the same period. The comparison is automatic and applies to every portfolio.' },
  { icon: '📡', title: 'Key Portfolio Adjustments Feed',  desc: 'Every buy, sell, and trim is pushed to a live feed the moment the AI acts. Each item includes the stock, the portfolio it affects, the rationale behind the change, and the assessed impact level.' },
  { icon: '🎥', title: 'Weekly Analyst Livestreams',      desc: 'Dane and Eric run a live session each week for each tier, embedded directly in the platform. Atlas meets Mondays at 4:30 PM ET (45 min), Titan on Tuesdays, and Everest on Wednesdays for 75 minutes. Recordings are available on Vimeo.' },
  { icon: '👤', title: '32× 1-on-1 Mentorship Sessions', desc: 'Every tier includes up to 32 individual mentorship sessions with Dane and Eric via Calendly. Use them to review portfolio decisions, understand AI logic, or build your investing framework.' },
  { icon: '🔔', title: 'Real-Time Telegram & Email',      desc: "Every rebalance sends an immediate alert via Telegram and email with the full action summary. You find out when the portfolio changes, not after the fact." },
]

const STEPS = [
  ['Select the tier that fits your portfolio', "Talk to our sales team to confirm which tier is the right fit. Atlas covers portfolios up to $500K, Titan up to $1.5M, and Everest is for $5M and above. The team walks you through onboarding. There is no automated checkout."],
  ['Access the platform and join your first live session', "Once onboarded, you can access the Wealth Series dashboard. This includes your AI-managed portfolios, current holdings, AI entry prices, conviction scores, and the adjustments feed."],
  ['The AI monitors your portfolios continuously', 'The AI evaluates every holding against its qualifying criteria on an ongoing basis, covering macro context, sector conditions, and stock-level factors.'],
  ['When the AI rebalances, you get the full written rationale', 'Every position change comes with a written explanation on the platform, by Telegram, and by email. You execute the trades in your own brokerage account.'],
  ['Use mentorship and livestreams to build your understanding', 'Book 1-on-1 sessions with Dane or Eric via Calendly. Attend weekly live sessions for portfolio review and Q&A. Recordings available on Vimeo.'],
]

export default function WealthSeries() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="ws-hero">
        <div className="ws-hero-eyebrow">
          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#22c55e', marginRight: 8, verticalAlign: 'middle', boxShadow: '0 0 6px #22c55e' }} />
          Live AI Portfolio Management · Documented Decisions Since Dec 2024
        </div>
        <h1>AI-managed equity portfolios with full transparency on every decision</h1>
        <p className="ws-hero-sub">
          Wealth Series has been running live AI portfolios since December 2024. Every rebalance is logged
          in writing, every return is benchmarked against the S&P 500, and the full track record is visible
          on the platform from day one.
        </p>
        <div className="ws-hero-stats">
          <div className="ws-hs">
            <span className="ws-hs-val g">{TOP_PORTFOLIO_YTD}</span>
            <span className="ws-hs-label">Top Portfolio YTD ({TOP_PORTFOLIO_NAME})*</span>
          </div>
          <div className="ws-hs">
            <span className="ws-hs-val g">15 mo</span>
            <span className="ws-hs-label">Documented AI decisions in live markets</span>
          </div>
          <div className="ws-hs">
            <span className="ws-hs-val">3</span>
            <span className="ws-hs-label">Tiers: Atlas · Titan · Everest</span>
          </div>
          <div className="ws-hs">
            <span className="ws-hs-val">Weekly</span>
            <span className="ws-hs-label">Estimated rebalancing cadence</span>
          </div>
        </div>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 14, textAlign: 'center' }}>
          * Past performance is not indicative of future results. Top-performing portfolio shown.
        </p>
      </div>

      {/* ── 2. LIVE PERFORMANCE ──────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">Live Performance Track Record</div>
        <h2 className="ws-h2">Live since December 2024, benchmarked against the S&P 500 from day one</h2>
        <p className="ws-lead">
          The portfolios below have been running with real capital through bull runs, volatility spikes, and macro shifts.
          Every number reflects actual performance, not a backtest. Past performance is not indicative of future results.
        </p>

        <div className="ws-chart-wrap">
          <div className="ws-perf-header">
            <div className="ws-chart-legend">
              <div className="ws-legend-item"><svg width="24" height="3"><rect width="24" height="3" rx="1.5" fill="#0d4f8b"/></svg>Momentum Ascent (Everest)</div>
              <div className="ws-legend-item"><svg width="24" height="3"><rect width="24" height="3" rx="1.5" fill="#22c55e"/></svg>Dynamic Upside (Titan)</div>
              <div className="ws-legend-item"><svg width="24" height="3"><rect width="24" height="3" rx="1.5" fill="#94a3b8"/></svg>S&amp;P 500</div>
            </div>
          </div>
          <svg className="ws-chart-svg" viewBox="0 0 720 180" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="wsg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#0d4f8b" stopOpacity="0.18"/><stop offset="100%" stopColor="#0d4f8b" stopOpacity="0"/></linearGradient>
              <linearGradient id="wsg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22c55e" stopOpacity="0.12"/><stop offset="100%" stopColor="#22c55e" stopOpacity="0"/></linearGradient>
            </defs>
            <line x1="0" y1="144" x2="720" y2="144" stroke="#e2e8f0" strokeWidth="1"/>
            <line x1="0" y1="108" x2="720" y2="108" stroke="#e2e8f0" strokeWidth="1"/>
            <line x1="0" y1="72"  x2="720" y2="72"  stroke="#e2e8f0" strokeWidth="1"/>
            <line x1="0" y1="36"  x2="720" y2="36"  stroke="#e2e8f0" strokeWidth="1"/>
            <text x="4" y="148" fontSize="10" fill="#94a3b8">0%</text>
            <text x="4" y="112" fontSize="10" fill="#94a3b8">+10%</text>
            <text x="4" y="76"  fontSize="10" fill="#94a3b8">+25%</text>
            <text x="4" y="40"  fontSize="10" fill="#94a3b8">+40%</text>
            <polyline fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5,3" points="30,144 150,139 270,131 390,123 510,117 630,109 720,100"/>
            <polygon fill="url(#wsg2)" points="30,144 150,137 270,125 390,113 510,103 630,91 720,76 720,144"/>
            <polyline fill="none" stroke="#22c55e" strokeWidth="2" points="30,144 150,137 270,125 390,113 510,103 630,91 720,76"/>
            <polygon fill="url(#wsg1)" points="30,144 150,133 270,117 390,95 510,76 630,55 720,36 720,144"/>
            <polyline fill="none" stroke="#0d4f8b" strokeWidth="2.5" points="30,144 150,133 270,117 390,95 510,76 630,55 720,36"/>
            <text x="662" y="33" fontSize="11" fontWeight="700" fill="#0d4f8b">+38.4%</text>
            <text x="662" y="73" fontSize="11" fontWeight="700" fill="#22c55e">+21.7%</text>
            <text x="662" y="97" fontSize="11" fill="#94a3b8">+16.8%</text>
            {['Dec','Mar','Jun','Sep','Dec','Mar'].map((m, i) => (
              <text key={m + i} x={30 + i * 138} y="170" fontSize="10" fill="#94a3b8" textAnchor="middle">{m}</text>
            ))}
          </svg>
          <div style={{ fontSize: 11, color: '#94a3b8', textAlign: 'center', marginTop: 8 }}>
            Live since Dec 2024 · Updated daily · Illustrative chart — live data on platform dashboard
          </div>
        </div>

        <div className="ws-slabel" style={{ marginBottom: 12 }}>Portfolio Highlights — Top Performers vs S&P 500</div>
        <table className="ws-port-table">
          <thead>
            <tr>
              <th>Portfolio</th><th>Tier</th><th>YTD Return</th><th>vs S&amp;P 500 ({SPY_YTD})</th><th>Alpha</th><th>Relative Bar</th>
            </tr>
          </thead>
          <tbody>
            {PORTFOLIO_HIGHLIGHTS.map(p => (
              <tr key={p.name}>
                <td><span className="ws-pname">{p.name}</span></td>
                <td><span className={`ws-ptier ${p.tierClass}`}>{p.tier}</span></td>
                <td><span className="ws-rp">{p.ytd}</span></td>
                <td><span className="ws-vp" style={{ fontSize: 13 }}>{p.alpha} above SPY</span></td>
                <td><span style={{ color: '#22c55e', fontWeight: 600, fontSize: 12 }}>Beats SPY ✓</span></td>
                <td><div className="ws-bar-bg"><div className="ws-bar-fill" style={{ width: `${p.bar}%` }} /></div></td>
              </tr>
            ))}
            <tr className="ws-spy-row">
              <td colSpan={2}><em>S&amp;P 500 — benchmark</em></td>
              <td colSpan={4}><span style={{ color: '#64748b', fontWeight: 600, fontSize: 13 }}>{SPY_YTD} YTD</span></td>
            </tr>
          </tbody>
        </table>
        <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 10 }}>
          Top-performing portfolios shown — not all portfolios. All shown portfolios are outperforming the S&amp;P 500 benchmark as of the date below.
          Live since Dec 2024. Performance data as of {new Date(WS_LAST_UPDATED).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}.
          Past performance is not indicative of future results. Returns have not been independently audited.
        </p>
      </div>


      {/* ── 4. FEATURES ──────────────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">What's Included</div>
        <h2 className="ws-h2">What you get with Wealth Series</h2>
        <p className="ws-lead">
          Each tier includes the same core set of features. Here is what they are and how they work.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
          {FEATURES.map(({ icon, title, desc }) => (
            <div key={title} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 12, padding: '22px 20px' }}>
              <div style={{ fontSize: 22, marginBottom: 10 }}>{icon}</div>
              <h4 style={{ margin: '0 0 8px', fontSize: 14, fontWeight: 700, color: '#0f172a' }}>{title}</h4>
              <p style={{ margin: 0, fontSize: 13, color: '#64748b', lineHeight: 1.65 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 6. HOW IT WORKS ──────────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">How It Works</div>
        <h2 className="ws-h2">From account setup to daily use in five steps.</h2>
        <div className="ws-steps">
          {STEPS.map(([title, desc], i) => (
            <div className="ws-step" key={i}>
              <div className="ws-step-num">{i + 1}</div>
              <div className="ws-step-body">
                <h5>{title}</h5>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 8. TESTIMONIAL — alt band ────────────────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ws-slabel">Member Experience</div>
        <h2 className="ws-h2">What investors say after using Wealth Series.</h2>
        <blockquote style={{ background: 'white', border: '1px solid #e2e8f0', borderLeft: '4px solid #0d4f8b', borderRadius: '0 12px 12px 0', padding: '28px 32px', margin: '24px 0 12px', fontStyle: 'italic', color: '#1e293b', fontSize: 16, lineHeight: 1.75 }}>
          "Honestly wasn't sure what to expect when I first signed up. I'd tried a few stock screeners before but nothing really stuck. What I like about Wealth Series is that it actually tells you why it's making a move, not just what to buy. Three months in and I feel like I actually understand my portfolio for the first time."
        </blockquote>
        <div style={{ fontSize: 13, color: '#64748b', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', gap: 2 }}>
            {[1,2,3,4,5].map(s => (
              <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill="#f59e0b">
                <path d="M7 0l1.76 5.41H14l-4.62 3.36 1.76 5.42L7 10.96l-4.14 3.23L4.62 8.77 0 5.41h5.24z"/>
              </svg>
            ))}
          </div>
          <span>Trade Algo member · Wealth Series subscriber</span>
        </div>
        <p style={{ fontSize: 12, color: '#92400e', fontWeight: 600, background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 6, padding: '6px 10px', marginTop: 10 }}>
          This result is not typical. Individual results vary significantly and depend on portfolio size, market conditions, and timing of entry. This is not a guarantee of future performance.
        </p>
        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 6 }}>Past performance is not indicative of future results.</p>
      </div>

      {/* ── 9. WHY WS IS BETTER ──────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">The Wealth Series Difference</div>
        <h2 className="ws-h2">Why Wealth Series outperforms traditional wealth management</h2>
        <p className="ws-lead">
          Wealth Series was built around a different premise: you deserve to know exactly what your portfolio holds,
          exactly why it changed, and exactly how it performs against the S&amp;P 500 in real time.
        </p>
        <div className="ws-problem">
          <h3>What Wealth Series does differently</h3>
          <ul>
            <li><span><strong>Full transparency on every rebalance.</strong> Every position change comes with a written explanation at the portfolio and stock level, delivered the moment it happens. No silent changes, no quarterly surprises.</span></li>
            <li><span><strong>Fixed cost, not a percentage of your portfolio.</strong> A 1% AUM fee on a $1M portfolio costs $10,000 per year, which compounds to over $150,000 in foregone returns over 10 years. Wealth Series charges a flat tier fee regardless of how much your portfolio grows.</span></li>
            <li><span><strong>AI picks backed by 5 live data streams, with a written rationale for every decision.</strong> Every entry and exit is data-driven, logged, and explained — not a tip service, not a black box.</span></li>
            <li><span><strong>15 months of live, machine-logged decisions with no backtesting.</strong> Products launched last month have no track record. We've been running live portfolios with real capital since December 2024, benchmarked against SPY from day one.</span></li>
            <li><span><strong>Performance always benchmarked against the S&amp;P 500.</strong> The comparison runs across 7-day, 30-day, YTD, and inception-to-date windows automatically, with no cherry-picked timeframes and no survivorship bias.</span></li>
          </ul>
        </div>
      </div>

      {/* ── 10. COMPARISON ───────────────────────────────────────────────── */}
      <div className="ws-sec" style={{ paddingTop: 0 }}>
        <div className="ws-slabel">Head-to-Head</div>
        <h2 className="ws-h2">How Wealth Series compares to the alternatives</h2>
        <p className="ws-lead">We've tried to represent each product fairly.</p>
        <div style={{ overflowX: 'auto', borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13.5 }}>
            <thead>
              <tr style={{ background: '#0f172a' }}>
                {['Provider','AI Portfolios','Rebalancing Rationale','1-on-1 Mentorship','Live Sessions','Transparent Performance','Price Model'].map(h => (
                  <th key={h} style={{ padding: '13px 14px', textAlign: 'left', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#94a3b8', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map((c, i) => (
                <tr key={c.name} style={{ background: c.highlight ? '#eff6ff' : i % 2 === 0 ? '#fff' : '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '13px 14px', fontWeight: c.highlight ? 700 : 500, color: c.highlight ? '#0d4f8b' : '#1e293b', whiteSpace: 'nowrap' }}>{c.name}</td>
                  {[c.aiPort, c.rebRat, c.mentorship, c.live, c.perf, c.price].map((val, j) => (
                    <td key={j} style={{ padding: '13px 14px', fontSize: 13, color: val === '✓' || val.startsWith('✓') ? '#16a34a' : val === '✗' ? '#dc2626' : '#64748b', fontWeight: val === '✓' || val.startsWith('✓') ? 600 : 400 }}>{val}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 12 }}>Competitor information based on publicly available pricing and product descriptions as of early 2026. Subject to change.</p>
      </div>

      {/* ── 11. AI ENGINE ────────────────────────────────────────────────── */}
      <div className="ws-sec" style={{ paddingTop: 0 }}>
        <div className="ws-slabel">Under the Hood</div>
        <h2 className="ws-h2" style={{ fontSize: 20 }}>How the AI selects and adjusts the portfolio</h2>
        <p style={{ color: '#64748b', marginBottom: 24, maxWidth: 620, fontSize: 14, lineHeight: 1.7 }}>
          Wealth Series uses a factor-based approach. Every stock in a broad universe of U.S. equities is scored
          and classified into factor categories. An AI overlay reads the macro and market environment to decide
          which factors to emphasise. The portfolio is only adjusted when the data justifies a change.
        </p>
        <div className="ws-ai-flow">
          <div className="ws-ai-flow-step">
            <span className="ws-ai-flow-step-label">Step 1</span>
            <span className="ws-ai-flow-step-val">Universe screening</span>
            <span style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>US-listed equities filtered for liquidity and data quality</span>
          </div>
          <div className="ws-ai-flow-arrow">→</div>
          <div className="ws-ai-flow-step">
            <span className="ws-ai-flow-step-label">Step 2</span>
            <span className="ws-ai-flow-step-val">Factor classification</span>
            <span style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Each stock scored and grouped by investment style</span>
          </div>
          <div className="ws-ai-flow-arrow">→</div>
          <div className="ws-ai-flow-step">
            <span className="ws-ai-flow-step-label">Step 3</span>
            <span className="ws-ai-flow-step-val">AI regime overlay</span>
            <span style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Macro, technical, and sentiment data used to tilt toward the factors best suited to current conditions</span>
          </div>
          <div className="ws-ai-flow-arrow">→</div>
          <div className="ws-ai-flow-step">
            <span className="ws-ai-flow-step-label">Step 4</span>
            <span className="ws-ai-flow-step-val">Portfolio construction</span>
            <span style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>Highest-ranked names in each category fill the portfolio to the tier's target breadth</span>
          </div>
        </div>
      </div>

      {/* ── 12. FAQ — alt band ───────────────────────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ws-slabel">Frequently Asked Questions</div>
        <h2 className="ws-h2">Common questions, answered directly.</h2>
        <div style={{ marginTop: 24 }}>
          {FAQ.map((item, i) => (
            <div key={i} style={{ borderBottom: i < FAQ.length - 1 ? '1px solid #e2e8f0' : 'none', padding: '20px 0' }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: '#0f172a', marginBottom: 8 }}>{item.q}</div>
              <div style={{ fontSize: 14, color: '#475569', lineHeight: 1.7 }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 11. TIERS — alt band ─────────────────────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ws-slabel">Choose Your Tier</div>
        <h2 className="ws-h2">There are three tiers, each designed for a different portfolio size</h2>
        <p className="ws-lead">
          You select one tier based on your portfolio size. The AI, rationale, alerts, and mentorship
          are the same across all three. The differences are the number of portfolios and the live session schedule.
        </p>
        <div className="ws-tiers">
          {TIERS.map(tier => (
            <div className="ws-tier-card" key={tier.name}>
              <div className="ws-tname">{tier.name}</div>
              <div className="ws-tperiod" style={{ marginBottom: 4 }}>{tier.portfolioSize}</div>
              <div style={{ fontSize: 12, color: '#0d4f8b', fontWeight: 600, marginBottom: 4 }}>{tier.portfolioCount} AI-managed portfolios</div>
              <div style={{ fontSize: 12, color: '#64748b', marginBottom: 16 }}>Live session: {tier.session}</div>
              <ul className="ws-tfeatures">{tier.features.map(f => <li key={f}>{f}</li>)}</ul>
              <button className="ws-tbtn">Talk to Sales →</button>
            </div>
          ))}
        </div>

        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, padding: '24px 28px', marginTop: 28, display: 'flex', alignItems: 'flex-start', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b', marginBottom: 6 }}>Entry-Level Option</div>
            <h4 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700, color: '#0f172a' }}>Wealth Series Lite</h4>
            <p style={{ margin: 0, fontSize: 14, color: '#64748b', lineHeight: 1.6 }}>Not ready for a full tier? Wealth Series Lite gives access to the AI portfolio rationale feed and rebalancing alerts without the full mentorship package.</p>
          </div>
          <div style={{ flexShrink: 0, alignSelf: 'center' }}>
            <button onClick={() => navigate('/products/wealth-series-lite')} style={{ background: '#0f172a', color: '#fff', border: 'none', borderRadius: 8, padding: '12px 20px', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Learn About Lite →</button>
          </div>
        </div>
      </div>

      {/* ── 12. CTA ──────────────────────────────────────────────────────── */}
      <div className="ws-cta" style={{ marginTop: 0 }}>
        <div className="ws-slabel" style={{ textAlign: 'center' }}>Get Started</div>
        <h2>Start with the tier that matches your portfolio.</h2>
        <p>Talk to our team before committing. They'll show you the live dashboard and answer every question — no pressure.</p>
        <div className="ws-cta-btns">
          <button className="ws-cta-primary">Learn More →</button>
          <button className="ws-cta-secondary">Talk to Sales</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', textAlign: 'center', marginTop: 20 }}>
          Not ready? Start with The Signal — our free weekly market brief.
        </p>
      </div>

      {/* ── DISCLAIMER ───────────────────────────────────────────────────── */}
      <div className="ws-disclaimer">
        <strong>Important disclosures:</strong> Past performance is not indicative of future results.
        All portfolio returns shown are live results since December 2024 inception and have not been independently audited.
        Performance figures are as of the date shown on this page and are subject to change. Only top-performing portfolios
        are displayed — not all portfolios. Investing involves risk, including the possible loss of principal.
        TradeAlgo is not a registered investment adviser and does not provide personalised financial advice.
        Trade execution for Wealth Series members is handled through a partnered Registered Investment Adviser (RIA);
        TradeAlgo itself does not execute trades or hold client funds. This page is for informational and marketing purposes
        only and does not constitute a solicitation to buy or sell any security. Testimonials reflect individual experiences
        and are not typical — results vary significantly. Competitor information is based on publicly available sources as of
        early 2026 and may be subject to change. Consult a licensed financial adviser before making any investment decisions.
        Wealth Series Auto has not launched as of the date of publication.
      </div>
    </div>
  )
}
