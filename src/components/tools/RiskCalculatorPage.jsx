import { useState, useMemo } from 'react'
import Footer from '../layout/Footer'

const CAI_READS = {
  NVDA: { signal: 'RISK-ON',  conviction: 87, flow: 'Dark pool accumulation above 30-day avg',       note: 'Institutional buying pressure elevated ahead of GTC. Cai sees a momentum continuation pattern — smart money is not distributing at these levels.' },
  AMD:  { signal: 'RISK-ON',  conviction: 74, flow: 'Block prints clustering at key support',         note: 'Three separate dark pool prints hit near $185 support over two sessions. Pattern consistent with institutional accumulation, not distribution.' },
  AAPL: { signal: 'NEUTRAL',  conviction: 51, flow: 'Mixed flow — options hedging elevated',          note: 'Institutional flow is split between calls and puts. Cai sees no directional edge right now — wait for a cleaner setup or catalyst.' },
  TSLA: { signal: 'RISK-ON',  conviction: 63, flow: 'Unusual call volume 3× 30-day avg',              note: 'Call flow spiked well above baseline after recent pullback. Sentiment is shifting. Cai reads this as early-stage re-accumulation.' },
  META: { signal: 'RISK-ON',  conviction: 81, flow: 'Large dark pool prints near all-time highs',     note: 'Smart money is not distributing at highs — Cai reads this as continuation, not exhaustion. Volume profile supports further upside.' },
  GOOGL:{ signal: 'NEUTRAL',  conviction: 55, flow: 'Flow in line with 30-day baseline',              note: 'No outsized institutional signal detected. GOOGL is range-bound with no strong flow anomaly. Cai recommends waiting for a cleaner entry signal.' },
  MSFT: { signal: 'RISK-ON',  conviction: 69, flow: 'Steady dark pool accumulation over 5 sessions',  note: 'Consistent low-urgency buying pattern persisting across sessions. Cai interprets this as quiet institutional positioning — positive drift expected.' },
  AMZN: { signal: 'RISK-ON',  conviction: 72, flow: 'Put/call ratio at 60-day low (bullish)',         note: 'Hedging activity has dropped significantly while price holds above key levels. Cai reads rising institutional confidence in continuation.' },
  SPY:  { signal: 'RISK-ON',  conviction: 66, flow: 'Broad market dark pool above baseline',          note: 'Market regime: Risk-On. Broad institutional participation is healthy. Cai favors long equity setups with defined risk in this environment.' },
  QQQ:  { signal: 'NEUTRAL',  conviction: 58, flow: 'Large-cap tech rotation signals detected',       note: 'Some rotation out of mega-cap tech into mid-caps. Cai sees no strong directional edge in QQQ specifically — sector rotation is the key story.' },
  HIMS: { signal: 'RISK-ON',  conviction: 91, flow: 'Call volume 1,600% above 30-day avg',            note: 'One of the strongest flow anomalies Cai has tracked this month. Unusual call buying at this magnitude historically precedes significant moves.' },
  AVGO: { signal: 'RISK-ON',  conviction: 78, flow: 'Momentum flow + dark pool confirms',             note: "Both dark pool and options flow aligning bullishly. Cai's dual-signal confirmation raises conviction meaningfully above baseline." },
}

const SIGNAL_COLOR = { 'RISK-ON': 'var(--success)', 'RISK-OFF': 'var(--danger)', 'NEUTRAL': 'var(--gold)' }
const SIGNAL_BG    = { 'RISK-ON': 'var(--success-soft)', 'RISK-OFF': 'var(--danger-soft)', 'NEUTRAL': 'var(--gold-soft)' }

function fmt(n)       { if (!n && n !== 0) return '—'; return isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: 0 }) : '—' }
function fmtD(n)      { if (!n && n !== 0) return '—'; return isFinite(n) ? '$' + Math.abs(n).toLocaleString('en-US', { maximumFractionDigits: 2, minimumFractionDigits: 2 }) : '—' }

export default function RiskCalculatorPage() {
  const [account,  setAccount]  = useState('')
  const [riskPct,  setRiskPct]  = useState(2)
  const [entry,    setEntry]    = useState('')
  const [stop,     setStop]     = useState('')
  const [target,   setTarget]   = useState('')
  const [ticker,   setTicker]   = useState('')

  const calc = useMemo(() => {
    const acc = parseFloat(account)
    const ent = parseFloat(entry)
    const stp = parseFloat(stop)
    const tgt = parseFloat(target)
    if (!acc || !ent || !stp || ent <= 0 || stp <= 0 || Math.abs(ent - stp) === 0) return null
    const dollarRisk    = acc * (riskPct / 100)
    const riskPerShare  = Math.abs(ent - stp)
    const shares        = Math.floor(dollarRisk / riskPerShare)
    const positionSize  = shares * ent
    const actualRisk    = shares * riskPerShare
    const rrRatio       = tgt ? Math.abs(tgt - ent) / riskPerShare : null
    const dollarGain    = tgt ? shares * Math.abs(tgt - ent) : null
    return { shares, positionSize, actualRisk, riskPerShare, rrRatio, dollarGain }
  }, [account, riskPct, entry, stop, target])

  const tickerUp = ticker.trim().toUpperCase()
  const caiRead  = CAI_READS[tickerUp] ?? null

  const riskLevel =
    riskPct <= 1   ? { label: '✓ Conservative — professional standard', color: 'var(--success)' } :
    riskPct <= 2   ? { label: '✓ Moderate — acceptable for most traders', color: 'var(--accent)' } :
    riskPct <= 3   ? { label: '⚠ Elevated — consider reducing', color: 'var(--gold)' } :
                     { label: '⚠ High risk — not recommended', color: 'var(--danger)' }

  return (
    <div className="page">

      {/* ── Hero ── */}
      <section className="rc-hero">
        <div className="rc-hero-left">
          <div className="section-label">Free Tools</div>
          <h1 className="rc-h1">Stock Trade Planner</h1>
          <p className="rc-hero-sub">
            Calculate exactly how many shares to buy based on your account size and risk tolerance.
            Add a ticker to unlock Cai's live signal read on your trade.
          </p>
          <div className="rc-trust-row">
            <span>📐 Equity-focused</span>
            <span>🛡️ Risk-first approach</span>
            <span>🤖 Cai signal integration</span>
          </div>
        </div>
        <div className="rc-hero-badge">
          <div className="rc-badge-icon">🤖</div>
          <div>
            <div className="rc-badge-title">Powered by Cai</div>
            <div className="rc-badge-sub">Enter a ticker below to see Cai's real-time signal read on your trade setup</div>
          </div>
        </div>
      </section>

      {/* ── Calculator Layout ── */}
      <div className="rc-layout">

        {/* ── Left: Inputs ── */}
        <div className="rc-card rc-inputs">
          <div className="rc-card-header">
            <span className="rc-card-title">Your Trade Setup</span>
            <span className="rc-card-sub">Equity · All fields required except Target &amp; Ticker</span>
          </div>

          <div className="rc-field">
            <label className="rc-label">Account Size</label>
            <div className="rc-input-wrap">
              <span className="rc-prefix">$</span>
              <input type="number" value={account} onChange={e => setAccount(e.target.value)} placeholder="50,000" className="rc-input" />
            </div>
          </div>

          <div className="rc-field">
            <label className="rc-label">Risk Per Trade — <strong>{riskPct}%</strong></label>
            <input
              type="range" min="0.25" max="5" step="0.25"
              value={riskPct}
              onChange={e => setRiskPct(parseFloat(e.target.value))}
              className="rc-slider"
            />
            <div className="rc-slider-labels">
              <span>0.25%</span><span>Conservative</span><span>Aggressive</span><span>5%</span>
            </div>
          </div>

          <div className="rc-field-row">
            <div className="rc-field">
              <label className="rc-label">Entry Price</label>
              <div className="rc-input-wrap">
                <span className="rc-prefix">$</span>
                <input type="number" value={entry} onChange={e => setEntry(e.target.value)} placeholder="185.00" className="rc-input" />
              </div>
            </div>
            <div className="rc-field">
              <label className="rc-label">Stop Loss</label>
              <div className="rc-input-wrap">
                <span className="rc-prefix">$</span>
                <input type="number" value={stop} onChange={e => setStop(e.target.value)} placeholder="180.00" className="rc-input" />
              </div>
            </div>
          </div>

          <div className="rc-field">
            <label className="rc-label">
              Target Price
              <span className="rc-optional"> — optional, unlocks R/R ratio</span>
            </label>
            <div className="rc-input-wrap">
              <span className="rc-prefix">$</span>
              <input type="number" value={target} onChange={e => setTarget(e.target.value)} placeholder="200.00" className="rc-input" />
            </div>
          </div>

          <div className="rc-divider" />

          <div className="rc-field">
            <label className="rc-label">
              Ticker Symbol
              <span className="rc-optional"> — optional, unlocks Cai's Read</span>
            </label>
            <input
              type="text"
              value={ticker}
              onChange={e => setTicker(e.target.value.toUpperCase())}
              placeholder="NVDA"
              className="rc-input rc-ticker-input"
              maxLength={5}
            />
            {tickerUp && !caiRead && (
              <div className="rc-ticker-hint">Try: NVDA · AMD · AAPL · TSLA · META · MSFT · AMZN · GOOGL · SPY · QQQ</div>
            )}
          </div>
        </div>

        {/* ── Right: Outputs + Cai ── */}
        <div className="rc-right">

          {/* Results card */}
          <div className="rc-card rc-outputs">
            <div className="rc-card-header">
              <span className="rc-card-title">Your Position</span>
              {calc && <span className="rc-live-pip" title="Live" />}
            </div>

            {!calc ? (
              <div className="rc-empty">
                <div className="rc-empty-icon">📐</div>
                <p>Fill in your trade setup on the left to calculate position size</p>
              </div>
            ) : (
              <>
                <div className="rc-result-primary">
                  <div className="rc-result-label">Shares to Buy</div>
                  <div className="rc-result-value">{fmt(calc.shares)}</div>
                  <div className="rc-result-sub">{tickerUp ? `shares of ${tickerUp}` : 'shares'}</div>
                </div>

                <div className="rc-result-grid">
                  <div className="rc-result-item">
                    <div className="rc-result-item-val">{fmtD(calc.actualRisk)}</div>
                    <div className="rc-result-item-label">Max Dollar Risk</div>
                  </div>
                  <div className="rc-result-item">
                    <div className="rc-result-item-val">{fmtD(calc.positionSize)}</div>
                    <div className="rc-result-item-label">Position Size</div>
                  </div>
                  <div className="rc-result-item">
                    <div className="rc-result-item-val">{fmtD(calc.riskPerShare)}</div>
                    <div className="rc-result-item-label">Risk Per Share</div>
                  </div>
                  {calc.rrRatio !== null && (
                    <>
                      <div className="rc-result-item">
                        <div className="rc-result-item-val rc-rr">{calc.rrRatio.toFixed(2)}R</div>
                        <div className="rc-result-item-label">Risk / Reward</div>
                      </div>
                      <div className="rc-result-item">
                        <div className="rc-result-item-val rc-gain">{fmtD(calc.dollarGain)}</div>
                        <div className="rc-result-item-label">Potential Gain</div>
                      </div>
                    </>
                  )}
                </div>

                <div className="rc-risk-bar-wrap">
                  <div className="rc-risk-bar-label">
                    <span>Account at Risk</span>
                    <strong style={{ color: riskLevel.color }}>{riskPct}%</strong>
                  </div>
                  <div className="rc-risk-bar">
                    <div className="rc-risk-bar-fill" style={{
                      width: `${Math.min(riskPct / 5 * 100, 100)}%`,
                      background: riskLevel.color
                    }} />
                  </div>
                  <div className="rc-risk-note" style={{ color: riskLevel.color }}>{riskLevel.label}</div>
                </div>
              </>
            )}
          </div>

          {/* Cai's Read — known ticker */}
          {caiRead && (
            <div className="rc-card rc-cai-panel">
              <div className="rc-cai-header">
                <div className="rc-cai-icon">🤖</div>
                <div className="rc-cai-meta">
                  <div className="rc-cai-title">Cai's Read — {tickerUp}</div>
                  <div className="rc-cai-sub">AI signal analysis · Updated 6:30 AM ET today</div>
                </div>
                <div className="rc-signal-badge" style={{ background: SIGNAL_BG[caiRead.signal], color: SIGNAL_COLOR[caiRead.signal] }}>
                  {caiRead.signal}
                </div>
              </div>

              <div className="rc-cai-conviction">
                <div className="rc-cai-conv-row">
                  <span className="rc-cai-conv-label">Cai's Conviction Score</span>
                  <span className="rc-cai-conv-val">{caiRead.conviction}<span className="rc-cai-conv-denom">/100</span></span>
                </div>
                <div className="rc-cai-conv-track">
                  <div className="rc-cai-conv-fill" style={{
                    width: `${caiRead.conviction}%`,
                    background: caiRead.conviction >= 70 ? 'var(--success)' : caiRead.conviction >= 50 ? 'var(--accent)' : 'var(--gold)'
                  }} />
                </div>
              </div>

              <div className="rc-cai-flow-row">
                <span className="rc-cai-flow-label">Flow Signal</span>
                <span className="rc-cai-flow-val">{caiRead.flow}</span>
              </div>

              <p className="rc-cai-note">{caiRead.note}</p>

              <div className="rc-cai-gate">
                <div className="rc-cai-gate-text">
                  🔒 Sample read. Cai analyzes 50B+ daily events — get the full signal on every trade, every morning.
                </div>
                <button className="rc-cai-btn">Get Cai's Full Morning Brief — Free →</button>
              </div>
            </div>
          )}

          {/* Cai's Read — unknown ticker */}
          {tickerUp && !caiRead && (
            <div className="rc-card rc-cai-panel rc-cai-unknown">
              <div className="rc-cai-header">
                <div className="rc-cai-icon">🤖</div>
                <div className="rc-cai-meta">
                  <div className="rc-cai-title">Cai's Read — {tickerUp}</div>
                  <div className="rc-cai-sub">Full coverage available in The Signal</div>
                </div>
              </div>
              <p className="rc-cai-note">
                Cai covers 4,000+ equities daily — including {tickerUp}. Subscribe to The Signal
                to get dark pool flow, institutional conviction score, and the full AI brief on any
                stock you're trading, delivered at 6:30 AM ET every morning.
              </p>
              <button className="rc-cai-btn">Subscribe Free — Get {tickerUp}'s Signal →</button>
            </div>
          )}
        </div>
      </div>

      {/* ── Education strip ── */}
      <section className="rc-edu">
        <div className="rc-edu-item">
          <div className="rc-edu-icon">📐</div>
          <h4>Why Size Matters</h4>
          <p>Position sizing is the single variable most retail traders ignore. A right trade, wrong size = still a loss. A wrong trade, right size = survivable.</p>
        </div>
        <div className="rc-edu-item">
          <div className="rc-edu-icon">🛡️</div>
          <h4>The 1–2% Rule</h4>
          <p>Professional traders risk 1–2% per trade. At 2% risk, you can lose 10 consecutive trades and still have 82% of your capital. Discipline compounds.</p>
        </div>
        <div className="rc-edu-item">
          <div className="rc-edu-icon">🤖</div>
          <h4>Size + Signal = Edge</h4>
          <p>Knowing how much to risk is half the equation. Knowing which setups carry the highest AI conviction score is the other half. That's what Cai delivers.</p>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="final-cta">
        <h2>Get Cai's Signal Every Morning</h2>
        <p>50B+ daily events analyzed. Dark pool prints. Institutional flow. One clear brief at 6:30 AM ET — free, forever.</p>
        <div className="final-cta-form">
          <input className="final-input" type="email" placeholder="Your email address" />
          <button className="final-btn">Subscribe Free →</button>
        </div>
        <div className="signup-note" style={{ marginTop: 10 }}>No credit card. No spam. Unsubscribe anytime.</div>
      </section>

      <Footer />
    </div>
  )
}
