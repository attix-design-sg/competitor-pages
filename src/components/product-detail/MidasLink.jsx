import { useNavigate } from 'react-router-dom'
import { RISK_METRICS, PERF_TABLE, HERO_STATS, LAST_UPDATED as ML_LAST_UPDATED } from '../../data/midasLink.js'

const SLEEVES = [
  {
    id: 'RL Momentum',
    icon: '📈',
    title: 'RL Momentum',
    type: 'Reinforcement Learning',
    intent: 'Participates in sustained market trends while moderating risk during unstable conditions.',
    universe: 'SPY · QQQ · AGG',
    method: 'Actor-critic RL evaluates trend persistence, rate-of-change indicators, and current positioning. Updates daily.',
    risk: 'Inclusion of AGG (investment-grade bonds) provides capital preservation capacity during elevated volatility.',
  },
  {
    id: 'RL Mean Reversion',
    icon: '🔄',
    title: 'RL Mean Reversion',
    type: 'Reinforcement Learning',
    intent: 'Captures price dislocations and short-term reversals in volatile or range-bound markets.',
    universe: 'GLD · SLV · EEM · UUP · BSV',
    method: 'Actor-critic RL analyzes oscillator-based indicators to identify extreme price deviations. May rotate toward lower-volatility assets under stress.',
    risk: 'Diversification across commodities, currencies, and bonds reduces correlation to U.S. equities during drawdown periods.',
  },
  {
    id: 'Price Momentum',
    icon: '⚡',
    title: 'Price Momentum',
    type: 'Supervised Machine Learning',
    intent: 'Captures cross-sectional stock momentum and fundamental strength in the U.S. equity market.',
    universe: '~1,500 Largest U.S. Equities',
    method: 'Supervised ML forecasts 10-day forward return probabilities using momentum indicators and fundamental metrics. Stocks above defined ranking thresholds are selected and weighted daily.',
    risk: 'Large equity universe reduces company-specific risk while maintaining systematic exposure to growth opportunities.',
  },
]

const REBALANCE_FEED = [
  {
    sleeve: 'RL Momentum', sleeveClass: 'ml-long',
    title: 'Allocation shift: SPY 30% → 45%, QQQ 25% → 18%',
    body: 'Trend persistence signal confirmed upward regime in large-cap equities. Rate-of-change indicators aligned. AGG exposure reduced accordingly.',
    meta: 'Mar 6, 2026 · RL Momentum · Daily model update',
  },
  {
    sleeve: 'RL Mean Reversion', sleeveClass: 'ml-short',
    title: 'Rotated 12% toward GLD + SLV',
    body: 'Oscillator indicators signalling extreme mean deviation in commodities. Portfolio state inputs confirm reversion setup. Partial BSV exit.',
    meta: 'Mar 3, 2026 · RL Mean Reversion · Adverse condition response',
  },
  {
    sleeve: 'Price Momentum', sleeveClass: 'ml-long',
    title: '8 equities added, 5 removed from universe selection',
    body: 'Daily ranking update revised momentum scores across 1,500+ tickers. 8 stocks exceeded entry threshold; 5 fell below exit threshold. Weights rebalanced accordingly.',
    meta: 'Feb 28, 2026 · Price Momentum (SML) · Daily ranking cycle',
  },
]


const FAQ = [
  { q: 'How do I invest in Midas Link?', a: 'Midas Link is offered as a separately managed account (SMA) strategy through our RIA partner. Your capital is held in your own brokerage account; the RIA partner is granted limited trading authority to execute the strategy on your behalf. You retain full ownership and visibility of your assets at all times.' },
  { q: 'Do I need to do anything once I\'m invested?', a: "No. The three AI models run and rebalance daily. The RIA partner handles all execution. You don't receive trade signals or make investment decisions — the strategy is fully managed on your behalf." },
  { q: 'Why three models instead of one?', a: "Markets move between trending, range-bound, and risk-off regimes — and no single strategy works equally well across all of them. RL Momentum performs in trending markets. RL Mean Reversion captures dislocations and adverse conditions. Price Momentum finds cross-sectional equity edge. Combining three uncorrelated models is intended to reduce return variability over time." },
  { q: 'Is this different from Wealth Series?', a: "Yes. Wealth Series is a signal-alert product that uses AI to identify trades — you (or your broker) execute them. Midas Link is a fully managed strategy: three AI models run continuously, and an RIA partner handles all execution automatically. Different product structure, different investor profile." },
  { q: 'How is risk managed without fixed stop-losses?', a: 'Risk is managed at the portfolio level through allocation diversification across the three model sleeves, exposure to multiple asset classes (equities, ETFs, bonds, commodities, currencies), dynamic sleeve weighting, and drawdown monitoring relative to the portfolio\'s high-water mark. The models rotate toward lower-volatility assets under adverse conditions rather than applying fixed individual stop-losses.' },
  { q: 'What is the minimum investment?', a: 'Minimum investment requirements are set by our RIA partner and may vary. Contact our team for current minimums and onboarding details.' },
]

const STEPS = [
  ['Speak with our team', 'We walk you through the strategy, performance history, and suitability. Midas Link is designed for investors seeking systematic, actively managed equity and multi-asset exposure.'],
  ['Account setup via RIA partner', 'Your brokerage account is set up with our RIA partner granted limited trading authority. Your capital stays in your name — the RIA executes the Midas Link strategy on your behalf.'],
  ['Three AI models begin running daily', 'RL Momentum, RL Mean Reversion, and Price Momentum each independently generate target allocations daily. These are aggregated into a unified portfolio and executed by the RIA.'],
  ['Portfolio rebalances automatically', 'When model signals shift — trend regime changes, mean reversion opportunities, or revised momentum rankings — allocations adjust. No manual action required from you.'],
  ['Monitor your portfolio', 'You retain full visibility of your brokerage account. Performance is tracked against the S&P 500 benchmark and updated regularly.'],
]

export default function MidasLink() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="ml-hero">
        <div className="ml-hero-eyebrow">
          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#fbbf24', marginRight: 8, verticalAlign: 'middle' }} />
          Multi-Strategy AI Portfolio · RIA-Managed · Live Since Apr 2025
        </div>
        <h1>Three AI models running one disciplined portfolio, fully managed on your behalf.</h1>
        <p className="ml-hero-sub">
          Midas Link is a systematically managed multi-strategy portfolio combining three independent
          AI/ML models — each designed to capture a different market regime. Your capital is managed
          by an RIA partner; the models handle all allocation decisions daily.
        </p>
        <div className="ml-hero-stats">
          <div className="ml-hs">
            <span className="ml-hs-val g">{HERO_STATS.oret}</span>
            <span className="ml-hs-label">Return Since Inception (Apr 2025)</span>
          </div>
          <div className="ml-hs">
            <span className="ml-hs-val g">{HERO_STATS.sharpe}</span>
            <span className="ml-hs-label">Sharpe Ratio (Live)</span>
          </div>
          <div className="ml-hs">
            <span className="ml-hs-val">{HERO_STATS.maxDD}</span>
            <span className="ml-hs-label">Max Drawdown</span>
          </div>
          <div className="ml-hs">
            <span className="ml-hs-val">Fully Managed</span>
            <span className="ml-hs-label">RIA executes · No action required</span>
          </div>
        </div>
      </div>

      {/* ── 1. THE PROBLEM ───────────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ml-slabel">The Problem</div>
        <h2 className="ws-h2">Systematic equity management is harder than it looks — unless the system is built right.</h2>
        <p className="ws-lead">
          Most portfolio strategies either rely too heavily on discretion, or optimise for a single
          market regime and underperform when conditions shift. Getting the allocation right requires
          consistency, speed, and independence from emotional bias, three things algorithms do better than humans.
        </p>
        <div className="ws-problem">
          <h3>What breaks most systematic strategies</h3>
          <ul>
            <li><span><strong>Single-factor strategies fail in regime changes.</strong> A momentum-only model in a range-bound market, or a mean-reversion model in a trend — both will underperform. Midas Link runs three models simultaneously across different regimes.</span></li>
            <li><span><strong>Discretionary overrides undermine systematic edge.</strong> When humans override model signals based on opinion or fear, the statistical edge disappears. Midas Link has no human discretionary layer — the models run.</span></li>
            <li><span><strong>Risk management is often an afterthought.</strong> Many strategies define risk as a single stop-loss. Midas Link manages risk through portfolio-level allocation, multi-asset diversification, and drawdown monitoring against a high-water mark.</span></li>
            <li><span><strong>Most retail investors can't access institutional-quality quantitative strategies.</strong> RL-based portfolio management has historically been the domain of institutional funds. Midas Link makes it accessible as a separately managed account.</span></li>
          </ul>
        </div>
      </div>

      {/* ── 2. THE THREE MODEL SLEEVES — dark amber band ──────────────────── */}
      <div className="ml-sec-dark">
        <div className="ml-slabel" style={{ color: '#fbbf24' }}>Strategy Construction</div>
        <h2 className="ws-h2" style={{ color: '#fef3c7' }}>Three independent AI models. One unified portfolio.</h2>
        <p style={{ color: '#a8996a', marginBottom: 8, maxWidth: 660, fontSize: 15, lineHeight: 1.7 }}>
          Each sleeve operates independently, with its own asset universe and signal logic. Allocations
          are aggregated daily into a single portfolio — balancing conviction across models and
          managing concentration risk through diversification.
        </p>
        <p style={{ color: '#78716c', marginBottom: 32, maxWidth: 660, fontSize: 14, lineHeight: 1.7 }}>
          The three-sleeve design means no single market regime dominates the portfolio.
          Trending markets favour RL Momentum. Range-bound and volatile conditions engage RL Mean Reversion.
          Cross-sectional equity selection runs continuously via Price Momentum.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {SLEEVES.map(s => (
            <div key={s.id} style={{ background: '#241808', border: '1px solid #3d2a0a', borderRadius: 12, padding: '24px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
              <div>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{s.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#fcd34d', marginBottom: 4 }}>{s.title}</div>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#d97706', marginBottom: 10 }}>{s.type}</div>
                <div style={{ fontSize: 13, color: '#a8996a', lineHeight: 1.6 }}>{s.intent}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#57534e', marginBottom: 8 }}>Asset Universe</div>
                <div style={{ fontSize: 13, color: '#fbbf24', fontWeight: 600, marginBottom: 16, fontFamily: 'SF Mono, Fira Code, monospace' }}>{s.universe}</div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#57534e', marginBottom: 8 }}>Methodology</div>
                <div style={{ fontSize: 12, color: '#78716c', lineHeight: 1.6 }}>{s.method}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#57534e', marginBottom: 8 }}>Risk Orientation</div>
                <div style={{ fontSize: 12, color: '#78716c', lineHeight: 1.6 }}>{s.risk}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="ml-flow" style={{ marginTop: 32 }}>
          <div className="ml-flow-step">
            <span className="ml-flow-label">3 Independent Models</span>
            <span className="ml-flow-val">Generate target allocations</span>
          </div>
          <div className="ml-flow-arrow">→</div>
          <div className="ml-flow-step">
            <span className="ml-flow-label">Aggregation</span>
            <span className="ml-flow-val">Balances conviction + diversification</span>
          </div>
          <div className="ml-flow-arrow">→</div>
          <div className="ml-flow-step">
            <span className="ml-flow-label">Unified Portfolio</span>
            <span className="ml-flow-val">Single set of weights</span>
          </div>
          <div className="ml-flow-arrow">→</div>
          <div className="ml-flow-step">
            <span className="ml-flow-label">RIA Executes</span>
            <span className="ml-flow-val">Daily · Your account</span>
          </div>
        </div>
      </div>

      {/* ── 3. LIVE PERFORMANCE ──────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ml-slabel">Live Performance Track Record</div>
        <h2 className="ws-h2">Live Since Apr 2025. Real Models. Real Capital.</h2>
        <p className="ws-lead">
          Midas Link has been running live since April 2025. The returns below reflect actual portfolio
          performance under RIA management — not a backtest. Benchmarked against the S&amp;P 500.
        </p>

        <div className="ws-chart-wrap">
          <div className="ws-perf-header">
            <div className="ws-chart-legend">
              <div className="ws-legend-item">
                <svg width="24" height="3"><rect width="24" height="3" rx="1.5" fill="#d97706"/></svg>
                Midas Link
              </div>
              <div className="ws-legend-item">
                <svg width="24" height="3"><rect width="24" height="3" rx="1.5" fill="#94a3b8"/></svg>
                S&amp;P 500
              </div>
            </div>
          </div>
          <svg className="ws-chart-svg" viewBox="0 0 720 180" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="mlg2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#d97706" stopOpacity="0.2"/>
                <stop offset="100%" stopColor="#d97706" stopOpacity="0"/>
              </linearGradient>
            </defs>
            {[144,108,72,36].map(y => <line key={y} x1="0" y1={y} x2="720" y2={y} stroke="#e2e8f0" strokeWidth="1"/>)}
            <text x="4" y="148" fontSize="10" fill="#94a3b8">0%</text>
            <text x="4" y="112" fontSize="10" fill="#94a3b8">+10%</text>
            <text x="4" y="76"  fontSize="10" fill="#94a3b8">+25%</text>
            <text x="4" y="40"  fontSize="10" fill="#94a3b8">+35%</text>
            <polyline fill="none" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5,3" points="30,144 180,138 330,128 480,116 630,103 720,91"/>
            <polygon fill="url(#mlg2)" points="30,144 180,132 330,112 480,86 630,62 720,44 720,144"/>
            <polyline fill="none" stroke="#d97706" strokeWidth="2.5" points="30,144 180,132 330,112 480,86 630,62 720,44"/>
            <text x="652" y="41" fontSize="11" fontWeight="700" fill="#d97706">{HERO_STATS.oret}</text>
            <text x="652" y="88" fontSize="11" fill="#94a3b8">SPY</text>
            {['Apr','Jun','Aug','Oct','Dec','Mar'].map((m, i) => (
              <text key={m+i} x={30 + i * 138} y="170" fontSize="10" fill="#94a3b8" textAnchor="middle">{m}</text>
            ))}
          </svg>
          <div className="ws-chart-note">Live since Apr 2025 inception · Illustrative chart — actual performance figures on request</div>
        </div>

        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#fef9f0' }}>
                {['Window','Midas Link','S&P 500','Sharpe'].map(h => (
                  <th key={h} style={{ padding: '10px 14px', textAlign: 'left', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.7px', color: '#92400e', borderBottom: '1px solid #fde68a' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERF_TABLE.map((row, i) => (
                <tr key={i} style={{ borderBottom: i < PERF_TABLE.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                  <td style={{ padding: '12px 14px', color: '#64748b', fontWeight: 500 }}>{row.window}</td>
                  <td style={{ padding: '12px 14px', color: '#0d6b4a', fontWeight: 700 }}>{row.ml}</td>
                  <td style={{ padding: '12px 14px', color: '#64748b' }}>{row.spy}</td>
                  <td style={{ padding: '12px 14px', color: '#0d6b4a', fontWeight: 700 }}>{row.alpha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div style={{ marginTop: 28 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#92400e', marginBottom: 14 }}>Full Risk Metrics — Live Since Apr 2025</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
            {RISK_METRICS.map(m => (
              <div key={m.label} style={{ background: '#fef9f0', border: '1px solid #fde68a', borderRadius: 8, padding: '14px 16px' }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.7px', color: '#92400e', marginBottom: 6 }}>{m.label}</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: m.value.startsWith('−') ? '#dc2626' : '#0d6b4a', fontFamily: 'SF Mono, Fira Code, monospace', marginBottom: 4 }}>{m.value}</div>
                <div style={{ fontSize: 11, color: '#94a3b8' }}>{m.note}</div>
              </div>
            ))}
          </div>
        </div>
        <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 10 }}>
          Live since Apr 2025. Past performance is not indicative of future results. Returns are gross of fees unless otherwise stated.
          Updated {new Date(ML_LAST_UPDATED).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}.
        </p>
      </div>

      {/* ── 4. SAMPLE REBALANCE FEED — alt band ──────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ml-slabel">Sample Portfolio Activity</div>
        <h2 className="ws-h2">What daily model-driven rebalancing looks like.</h2>
        <p className="ws-lead">
          Each of the three model sleeves updates daily and may adjust allocations when
          market conditions shift. Execution is handled by the RIA partner — you see the results
          in your portfolio, not a list of signals.
        </p>

        <div className="ml-signal-feed">
          {REBALANCE_FEED.map(item => (
            <div className="ml-signal-item" key={item.title}>
              <span className={`ml-sbadge ${item.sleeveClass}`} style={{ fontFamily: 'inherit', fontSize: 9, whiteSpace: 'nowrap' }}>{item.sleeve}</span>
              <div className="ml-signal-body">
                <h5>{item.title}</h5>
                <p style={{ fontFamily: 'inherit' }}>{item.body}</p>
                <div className="ml-signal-meta">{item.meta}</div>
              </div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 16 }}>
          Illustrative examples. Actual allocation decisions are determined by live model outputs and may differ materially.
        </p>
      </div>

      {/* ── 5. HOW IT WORKS ──────────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ml-slabel">How It Works</div>
        <h2 className="ws-h2">From onboarding to fully managed portfolio.</h2>
        <p className="ws-lead">
          Midas Link requires no ongoing action from investors. Once set up, the three AI models
          run continuously and the RIA partner handles all execution.
        </p>
        <div className="ws-steps">
          {STEPS.map(([title, desc], i) => (
            <div className="ws-step" key={i}>
              <div className="ml-step-num">{i + 1}</div>
              <div className="ws-step-body">
                <h5>{title}</h5>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── 6. FAQ — alt band ────────────────────────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ml-slabel">Frequently Asked Questions</div>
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

      {/* ── 7. CTA ───────────────────────────────────────────────────────── */}
      <div className="ml-cta">
        <div className="ml-slabel" style={{ textAlign: 'center', color: '#fbbf24' }}>Get Started</div>
        <h2>Three AI models. Fully managed. Live since Apr 2025.</h2>
        <p>Talk to our team to review performance history and understand how Midas Link fits your portfolio.</p>
        <div className="ml-cta-btns">
          <button className="ml-cta-primary">Talk to Sales →</button>
          <button className="ml-cta-secondary">Start with The Signal (Free)</button>
        </div>
      </div>

      {/* ── DISCLAIMER ───────────────────────────────────────────────────── */}
      <div className="ws-disclaimer">
        <strong>Important disclosures:</strong> Past performance is not indicative of future results.
        Returns shown are live since April 2025 and have not been independently audited.
        Midas Link is offered as a separately managed account (SMA) strategy through a licensed RIA partner.
        Investment involves risk, including the possible loss of principal. The strategy may not achieve its
        investment objective. Model-based strategies carry additional risks, including the possibility that
        algorithms may not perform as expected in live market conditions.
        Foreign market and currency risks apply through certain ETF exposures.
        This page is for informational and marketing purposes only and does not constitute a solicitation
        to buy or sell any security. Consult a licensed financial adviser before making any investment decisions.
      </div>
    </div>
  )
}
