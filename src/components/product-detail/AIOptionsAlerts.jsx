import { useNavigate } from 'react-router-dom'
import { TIER_STATS, NARRATIVE, RECENT_TRADES, LAST_UPDATED } from '../../data/aiAlerts.js'

const TIERS = [
  {
    id: 'neural',
    name: 'Neural',
    tagline: 'Complete AI options alert service',
    featured: true,
    features: [
      'Dark pool + options flow AI signals',
      'Complete trade structure per alert (entry, TP, SL)',
      'Telegram delivery in under 30 seconds',
      'Full live trade history, every result public',
      '~2–3 high-conviction alerts per week',
      'Alert rationale: why the AI triggered',
    ],
    cta: 'Get Neural →',
  },
]

export default function AIOptionsAlerts() {
  const navigate = useNavigate()
  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── Hero ── */}
      <div className="dp-hero" style={{ background: 'linear-gradient(135deg,#0d1117 0%,#1a1050 45%,#0d4f8b 100%)' }}>
        <div className="dp-hero-eyebrow"><span className="dp-live-dot" /> Neural AI · Live Since Aug 2025</div>
        <h1 className="dp-hero-h1">A complete trade,<br />not a direction.</h1>
        <p className="dp-hero-sub">
          Every AI Options Alert includes direction, contract, entry price, take profit, and stop loss,
          delivered to your Telegram in under 30 seconds. Every result tracked live. Every result public.
        </p>
        <div className="dp-hero-stats">
          <div className="dp-hs">
            <span className="dp-hs-val g">{TIER_STATS.NEURAL.overallPL > 0 ? '+' : ''}{TIER_STATS.NEURAL.overallPL.toFixed(2)}%</span>
            <span className="dp-hs-label">Aggregate P&amp;L</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">{TIER_STATS.NEURAL.hourlyWinRate}%</span>
            <span className="dp-hs-label">Win rate</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">&lt;30s</span>
            <span className="dp-hs-label">Signal to Telegram</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">{TIER_STATS.NEURAL.tradeCount}</span>
            <span className="dp-hs-label">Closed trades tracked</span>
          </div>
        </div>
      </div>

      {/* ── What you receive — real alert card ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">What You Receive</div>
        <h2>Every alert is a complete trade structure.</h2>
        <p>
          Most alert services tell you a ticker and a direction. AI Options Alerts gives you
          a contract, an entry price, a take profit, and a stop loss with every alert. The only
          decision left is whether to take the trade.
        </p>
        <div className="aoa-alert-demo">
          <div className="aoa-demo-label">Live alert example · Delivered via Telegram</div>
          <div className="aoa-alert-card">
            <div className="aoa-alert-tags">
              <span className="aoa-tag aoa-tag-bullish">Bullish</span>
              <span className="aoa-tag aoa-tag-type">Long Call</span>
              <span className="aoa-tag-expiry">Expires in 7d · 0-DTE eligible</span>
            </div>
            <div className="aoa-alert-ticker">HIMS $25 Call · Mar 7 2026</div>
            <div className="aoa-alert-contract">O:HIMS260307C00025000</div>
            <div className="aoa-alert-grid">
              <div className="aoa-alert-field">
                <span className="aoa-field-label">AI Entry Price</span>
                <span className="aoa-field-val">$0.85</span>
              </div>
              <div className="aoa-alert-field">
                <span className="aoa-field-label">Take Profit</span>
                <span className="aoa-field-val aoa-val-green">$2.65</span>
              </div>
              <div className="aoa-alert-field">
                <span className="aoa-field-label">Stop Loss</span>
                <span className="aoa-field-val aoa-val-red">$0.265</span>
              </div>
              <div className="aoa-alert-field">
                <span className="aoa-field-label">Days to Expiry</span>
                <span className="aoa-field-val">7</span>
              </div>
            </div>
            <div className="aoa-alert-exit">
              <span className="aoa-exit-label">AI Exit · $3.60</span>
              <span className="aoa-exit-pl aoa-exit-win">+323.53%</span>
            </div>
          </div>
          <div className="aoa-demo-note">Ticker · Contract symbol · Entry · Take Profit · Stop Loss · Days to Expiry — nothing left to interpret</div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Live trade log ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Live Trade History</div>
        <h2>Every trade. Every result. From Day 1.</h2>
        <p>
          The full trade log is public to all subscribers. Below is a sample from the live record.
        </p>
        <div className="aoa-trade-log">
          <div className="aoa-log-header">
            <span>Ticker</span>
            <span>Strategy</span>
            <span>Entry</span>
            <span>Exit</span>
            <span>P/L</span>
            <span>Result</span>
          </div>
          {RECENT_TRADES.map(t => (
            <div className={`aoa-log-row${t.isWinner ? '' : ' aoa-log-loss'}`} key={t.contract}>
              <span className="aoa-log-ticker">
                <span className="ticker-chip" style={{ cursor: 'default' }}>{t.ticker}</span>
                <span className="aoa-log-contract">${t.strikePrice} {t.optionType}</span>
              </span>
              <span className="aoa-log-strategy">{t.strategy}</span>
              <span className="aoa-log-price">${t.aiBuyPrice.toFixed(2)}</span>
              <span className="aoa-log-price">${t.aiExitPrice.toFixed(2)}</span>
              <span className={`aoa-log-pl ${t.isWinner ? 'aoa-pl-win' : 'aoa-pl-loss'}`}>
                {t.profitLoss > 0 ? '+' : ''}{t.profitLoss.toFixed(2)}%
              </span>
              <span className={`aoa-log-badge ${t.isWinner ? 'aoa-badge-win' : 'aoa-badge-loss'}`}>
                {t.isWinner ? 'Win' : 'Loss'}
              </span>
            </div>
          ))}
          <div className="aoa-log-footer">
            <span>Showing {RECENT_TRADES.length} of {TIER_STATS.NEURAL.tradeCount} closed trades · <strong>{TIER_STATS.NEURAL.overallPL > 0 ? '+' : ''}{TIER_STATS.NEURAL.overallPL.toFixed(2)}% aggregate P&amp;L · {TIER_STATS.NEURAL.hourlyWinRate}% win rate</strong></span>
            <span style={{ float: 'right', color: 'var(--text-light)', fontSize: 11 }}>Updated {new Date(LAST_UPDATED).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Performance ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Live Forward Performance</div>
        <div className="aoa-narrative-signal">{NARRATIVE.signal}</div>
        <h2>{NARRATIVE.headline}</h2>
        <p>{NARRATIVE.body}</p>
        <div className="aoa-perf-stats">
          <div className="aoa-perf-stat aoa-perf-primary">
            <span className="aoa-perf-val aoa-perf-green">{TIER_STATS.NEURAL.overallPL > 0 ? '+' : ''}{TIER_STATS.NEURAL.overallPL.toFixed(2)}%</span>
            <span className="aoa-perf-label">Aggregate P&amp;L</span>
            <span className="aoa-perf-sub">All {TIER_STATS.NEURAL.tradeCount} closed positions</span>
          </div>
          <div className="aoa-perf-stat">
            <span className="aoa-perf-val">{TIER_STATS.NEURAL.tradeCount}</span>
            <span className="aoa-perf-label">Trades tracked</span>
            <span className="aoa-perf-sub">Since Aug 20, 2025</span>
          </div>
          <div className="aoa-perf-stat">
            <span className="aoa-perf-val">{TIER_STATS.NEURAL.hourlyWinRate}%</span>
            <span className="aoa-perf-label">Win rate</span>
            <span className="aoa-perf-sub">Measured at hourly close</span>
          </div>
        </div>
        <div className="aoa-expectancy">
          <div className="aoa-exp-header">
            <span className="aoa-exp-icon">📐</span>
            <strong>Why 48% win rate + positive P&amp;L is the professional structure</strong>
          </div>
          <p className="aoa-exp-body">
            A system that wins 80% of the time with tiny gains and one catastrophic loss destroys accounts.
            A system with defined risk on every trade, where winners consistently exceed losers in size,
            produces positive P&amp;L at a 48% win rate. That is positive expectancy: the math that separates
            sustainable trading systems from lottery tickets.
          </p>
          <div className="aoa-exp-formula">
            <div className="aoa-exp-side aoa-exp-win">
              <span className="aoa-exp-label">When right (48%)</span>
              <span className="aoa-exp-arrow">Winners sized to exceed losses</span>
            </div>
            <span className="aoa-exp-equals">→</span>
            <div className="aoa-exp-result">
              <span className="aoa-exp-result-val">+12.90%</span>
              <span className="aoa-exp-result-label">Positive aggregate P&amp;L</span>
            </div>
          </div>
        </div>
        <div className="aoa-backtest">
          <div className="aoa-backtest-header">
            <span className="aoa-backtest-label">Validation Sample — Aug 1 to Oct 31, 2025 (pre-live backtest)</span>
          </div>
          <div className="aoa-backtest-stats">
            <div><span className="aoa-bt-val">13</span><span className="aoa-bt-sub">Trades detected</span></div>
            <div><span className="aoa-bt-val">69%</span><span className="aoa-bt-sub">Win rate</span></div>
            <div><span className="aoa-bt-val aoa-bt-green">93%</span><span className="aoa-bt-sub">P&amp;L</span></div>
          </div>
          <p className="aoa-backtest-note">
            <strong>Why do these numbers differ from live?</strong> Backtest results reflect historical pattern
            detection without real-world execution constraints. Live trading introduces genuine bid/ask spreads,
            execution latency, and market impact, which always reduces performance vs backtest for any system.
            We disclose both because the gap is expected, explainable, and honest. The live record is what matters.
          </p>
        </div>
        <p className="aoa-disclaimer">
          Past performance is not indicative of future results. Win rate measured on hourly close.
          P&amp;L represents aggregate closed position performance across all tracked alerts since Aug 20, 2025.
        </p>
      </div>

      <hr className="dp-divider" />

      {/* ── How it works ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">How Alerts Are Generated</div>
        <h2>Signal → Score → Trade structure → Telegram.</h2>
        <div className="dp-steps">
          {[
            ['Neural detects a signal',
             'Dark pool accumulation, unusual call/put volume, or 0-DTE momentum crosses a threshold. Signal must meet minimum size and conviction criteria; the majority of signals are filtered out before reaching subscribers.'],
            ['AI scores conviction',
             'The signal is evaluated against historical pattern data and assigned a conviction score. Only alerts meeting the minimum score threshold are sent. No noise, no marginal setups.'],
            ['Full trade structure calculated',
             'Entry price, take profit, and stop loss are determined and attached to every alert. Every alert also includes ticker, contract symbol, option type, expiration date, sentiment, and strategy. That is the complete dataset.'],
            ['Delivered via Telegram in under 30 seconds',
             'Available on desktop and mobile. From signal detection to alert delivery in under 30 seconds. No inbox lag. No missed entries from delayed notifications.'],
            ['Every result logged publicly',
             'Win rate, P&L, and trade count are tracked from Day 1 via the live alertGroups feed and visible to all subscribers. No selective reporting. No removing losing trades from the record.'],
          ].map(([title, desc], i) => (
            <div className="dp-step" key={i}>
              <div className="dp-step-num">{i + 1}</div>
              <div className="dp-step-body"><h5>{title}</h5><p>{desc}</p></div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Tier ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Subscription</div>
        <h2>Neural, the complete AI options alert service.</h2>
        <p>One tier, one signal source, one complete trade structure per alert. Dark pool + options flow AI, every high-conviction setup, full public track record.</p>
        <div className="aoa-tiers">
          {TIERS.map(tier => (
            <div key={tier.id} className={`aoa-tier-card${tier.featured ? ' aoa-tier-featured' : ''}`}>
              {tier.featured && <div className="aoa-tier-badge">Most Popular</div>}
              <div className="aoa-tier-name">{tier.name}</div>
              <div className="aoa-tier-tagline">{tier.tagline}</div>
              <ul className="aoa-tier-features">
                {tier.features.map(f => (
                  <li key={f}><span className="aoa-tier-check">✓</span>{f}</li>
                ))}
              </ul>
              <button className={`aoa-tier-cta${tier.featured ? ' aoa-tier-cta-featured' : ''}`}>{tier.cta}</button>
            </div>
          ))}
        </div>
        <p style={{ color: '#475569', fontSize: 12, marginTop: 16, textAlign: 'center' }}>
          Pricing available on request. Talk to our team to find the right tier for your trading style.
        </p>
      </div>

      <hr className="dp-divider" />

      {/* ── Signal types ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Signal Types</div>
        <h2>Four sources of institutional edge.</h2>
        <div className="dp-feat-grid">
          {[
            ['⚡', '0-DTE Momentum',
             'Same-day expiry setups triggered by rapid options flow acceleration. Highest potential return. Tightest time window. Delivered the moment the threshold breaks.'],
            ['🌊', 'Options Sweeps',
             'Large, aggressive multi-leg buys crossing the ask, signaling institutional urgency. Filtered by size and cross-referenced with dark pool activity before alerting.'],
            ['📊', 'Unusual Volume',
             'Volume spikes exceeding the 30-day average by a statistically significant margin. Historically precede earnings moves, news catalysts, and institutional accumulation.'],
            ['🕳️', 'Dark Pool + Options Correlation',
             'The highest-conviction category: unusual options flow and dark pool block prints occurring simultaneously on the same ticker. Neural flags this combination specifically.'],
          ].map(([icon, title, desc]) => (
            <div className="dp-feat-card" key={title}>
              <div className="dp-feat-icon">{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Competitor comparison ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">How Neural Compares</div>
        <h2>Complete trade structure. Transparent track record. No generic directions.</h2>
        <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #1e293b' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#1e293b' }}>
                {['Service', 'Entry Price', 'Take Profit', 'Stop Loss', 'Live Track Record', 'Signal Source', 'Delivery'].map((h, i) => (
                  <th key={h} style={{ padding: '11px 14px', textAlign: i === 0 ? 'left' : 'center', color: '#e2e8f0', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', borderBottom: '1px solid #334155', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'AI Options Alerts (Neural)', entry: '✓', tp: '✓', sl: '✓', record: '✓ Public', source: 'Dark pool + flow AI', delivery: 'Telegram <30s', highlight: true },
                { name: 'Typical Discord Alert Group', entry: '✗', tp: '~', sl: '~', record: '✗', source: 'Analyst discretion', delivery: 'Discord (variable lag)', highlight: false },
                { name: 'Benzinga Options Alerts', entry: '~', tp: '✗', sl: '✗', record: 'Partial', source: 'News + analyst', delivery: 'Web / email', highlight: false },
                { name: 'Market Chameleon Alerts', entry: '~', tp: '✗', sl: '✗', record: '✗', source: 'Flow scanning', delivery: 'Web / email', highlight: false },
                { name: 'Generic "Signal" services', entry: '✗', tp: '✗', sl: '✗', record: '✗', source: 'Undisclosed', delivery: 'Variable', highlight: false },
              ].map((row, i) => (
                <tr key={row.name} style={{ background: row.highlight ? '#0d1f35' : (i % 2 === 0 ? '#0a1628' : '#0c1a30') }}>
                  <td style={{ padding: '11px 14px', color: row.highlight ? '#4a9eff' : '#cbd5e1', fontWeight: row.highlight ? 700 : 400, borderBottom: '1px solid #1e293b' }}>
                    {row.name}{row.highlight ? ' ✦' : ''}
                  </td>
                  {[row.entry, row.tp, row.sl, row.record, row.source, row.delivery].map((val, j) => (
                    <td key={j} style={{ padding: '11px 14px', textAlign: j < 4 ? 'center' : 'left', color: val === '✓' || val.startsWith('✓') ? '#22c55e' : val === '✗' ? '#ef4444' : row.highlight ? '#4a9eff' : '#94a3b8', fontWeight: row.highlight ? 600 : 400, borderBottom: '1px solid #1e293b', fontSize: j >= 4 ? 12 : 13 }}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: '#475569', fontSize: 12, marginTop: 12 }}>
          ✓ Full capability · ~ Partial · ✗ Not available. Competitor data based on publicly available information as of early 2026.
        </p>
      </div>

      <hr className="dp-divider" />

      {/* ── Upgrade path ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">The Options Stack</div>
        <h2>Neural delivers the alert. The platform gives you the full picture.</h2>
        <p>AI Options Alerts works as a standalone product. If you want the underlying data and live sessions behind every signal, the TradeAlgo platform goes deeper.</p>
        <div className="aoa-upgrade-row">
          <div className="aoa-upgrade-card aoa-upgrade-active">
            <div className="aoa-upgrade-badge">You are here</div>
            <div className="aoa-upgrade-name">AI Options Alerts</div>
            <div className="aoa-upgrade-desc">Complete trade structures via Telegram. Entry, TP, SL — dark pool + flow AI, every alert.</div>
          </div>
          <div className="aoa-upgrade-arrow">→</div>
          <div className="aoa-upgrade-card" onClick={() => navigate('/products/terminal')} style={{ cursor: 'pointer' }}>
            <div className="aoa-upgrade-badge aoa-badge-next">Data platform</div>
            <div className="aoa-upgrade-name">Terminal</div>
            <div className="aoa-upgrade-desc">Read the raw dark pool and options flow data behind every Neural signal. 10,000+ tickers, live.</div>
          </div>
          <div className="aoa-upgrade-arrow">→</div>
          <div className="aoa-upgrade-card" onClick={() => navigate('/products/platinum')} style={{ cursor: 'pointer' }}>
            <div className="aoa-upgrade-badge aoa-badge-top">Full access</div>
            <div className="aoa-upgrade-name">Platinum</div>
            <div className="aoa-upgrade-desc">Eric Armenteros live Mon–Fri 9:30 AM ET. Full platform. Structured courses. Priority support.</div>
          </div>
        </div>
      </div>

      {/* ── CTA ── */}
      <div className="dp-cta">
        <h3>Institutional flow intelligence. Complete trade structure. Public track record.</h3>
        <p>Talk to our team to learn more about AI Options Alerts: how the Neural AI works, current performance data, and which tier fits your trading style.</p>
        <div className="dp-cta-row">
          <button className="dp-btn-primary">Talk to Sales →</button>
          <button className="dp-btn-secondary" onClick={() => navigate('/')}>Start with The Signal (Free)</button>
        </div>
      </div>

      <div className="dp-disclaimer">
        Past performance is not indicative of future results. All alert performance data represents live forward-tracked results
        since Aug 20, 2025 across 81 closed positions. Backtest results (Aug 1–Oct 31, 2025) are historical validation samples only
        and are not performance projections. Win rate is measured at hourly close intervals.
      </div>
    </div>
  )
}
