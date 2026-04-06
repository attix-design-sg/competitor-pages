import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../layout/Footer'

// ── Mock signal data ──────────────────────────────────────────────────────────
const MOCK = {
  NVDA: {
    name: 'NVIDIA Corp', score: 88, grade: 'A',
    signals: [
      { name: 'Momentum',            value: 'Bullish',      cls: 'pg-sig-bullish' },
      { name: 'Institutional Flow',  value: 'Accumulation', cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Elevated',     cls: 'pg-sig-positive' },
      { name: 'Narrative Alignment', value: 'Strong',       cls: 'pg-sig-bullish' },
    ],
    verdict: 'Heavy institutional accumulation detected over the past 5 sessions. Setup is constructive — AI infrastructure narrative intact.',
  },
  AAPL: {
    name: 'Apple Inc', score: 71, grade: 'B',
    signals: [
      { name: 'Momentum',            value: 'Neutral',      cls: 'pg-sig-neutral' },
      { name: 'Institutional Flow',  value: 'Accumulation', cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Average',      cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Moderate',     cls: 'pg-sig-neutral' },
    ],
    verdict: 'Steady institutional positioning with neutral short-term momentum. No elevated risk flags — hold thesis is supportable.',
  },
  TSLA: {
    name: 'Tesla Inc', score: 54, grade: 'C',
    signals: [
      { name: 'Momentum',            value: 'Bearish',      cls: 'pg-sig-bearish' },
      { name: 'Institutional Flow',  value: 'Mixed',        cls: 'pg-sig-neutral' },
      { name: 'Dark Pool Activity',  value: 'Below Avg',    cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Weak',         cls: 'pg-sig-weak' },
    ],
    verdict: 'Short-term momentum has deteriorated. Institutional flows are split. Narrative alignment with current AI thesis is weaker than peers — monitor closely.',
  },
  META: {
    name: 'Meta Platforms', score: 82, grade: 'A',
    signals: [
      { name: 'Momentum',            value: 'Bullish',      cls: 'pg-sig-bullish' },
      { name: 'Institutional Flow',  value: 'Accumulation', cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Elevated',     cls: 'pg-sig-positive' },
      { name: 'Narrative Alignment', value: 'Strong',       cls: 'pg-sig-bullish' },
    ],
    verdict: "Strong momentum backed by notable dark pool accumulation. Institutional conviction in Meta's AI infrastructure build-out remains high.",
  },
  AMZN: {
    name: 'Amazon.com Inc', score: 78, grade: 'B',
    signals: [
      { name: 'Momentum',            value: 'Bullish',      cls: 'pg-sig-bullish' },
      { name: 'Institutional Flow',  value: 'Accumulation', cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Average',      cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Moderate',     cls: 'pg-sig-neutral' },
    ],
    verdict: 'Positive momentum with consistent institutional buying. AWS growth narrative is intact — dark pool activity is in line with historical norms.',
  },
  MSFT: {
    name: 'Microsoft Corp', score: 80, grade: 'B',
    signals: [
      { name: 'Momentum',            value: 'Bullish',      cls: 'pg-sig-bullish' },
      { name: 'Institutional Flow',  value: 'Accumulation', cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Elevated',     cls: 'pg-sig-positive' },
      { name: 'Narrative Alignment', value: 'Strong',       cls: 'pg-sig-bullish' },
    ],
    verdict: 'Institutional accumulation is consistent and multi-week. Copilot + Azure AI narrative remains one of the strongest alignment scores in the large-cap space.',
  },
  GOOGL: {
    name: 'Alphabet Inc', score: 66, grade: 'B',
    signals: [
      { name: 'Momentum',            value: 'Neutral',      cls: 'pg-sig-neutral' },
      { name: 'Institutional Flow',  value: 'Mixed',        cls: 'pg-sig-neutral' },
      { name: 'Dark Pool Activity',  value: 'Average',      cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Moderate',     cls: 'pg-sig-neutral' },
    ],
    verdict: 'Mixed signals. Institutional flow is split between buy and sell-side pressure. AI narrative still supportable but momentum has stalled since last earnings.',
  },
  PLTR: {
    name: 'Palantir Technologies', score: 91, grade: 'A',
    signals: [
      { name: 'Momentum',            value: 'Bullish',       cls: 'pg-sig-bullish' },
      { name: 'Institutional Flow',  value: 'Accumulation',  cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Very Elevated', cls: 'pg-sig-positive' },
      { name: 'Narrative Alignment', value: 'Strong',        cls: 'pg-sig-bullish' },
    ],
    verdict: 'One of the strongest signal reads in the current scan. Very elevated dark pool activity and aggressive institutional accumulation — setup is highly constructive.',
  },
  ARM: {
    name: 'Arm Holdings', score: 74, grade: 'B',
    signals: [
      { name: 'Momentum',            value: 'Bullish',      cls: 'pg-sig-bullish' },
      { name: 'Institutional Flow',  value: 'Accumulation', cls: 'pg-sig-positive' },
      { name: 'Dark Pool Activity',  value: 'Average',      cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Strong',       cls: 'pg-sig-bullish' },
    ],
    verdict: 'Strong narrative alignment with the AI chip cycle. Institutional flow is supportive. Dark pool activity is in line — no elevated signals but overall constructive.',
  },
  SMCI: {
    name: 'Super Micro Computer', score: 42, grade: 'D',
    signals: [
      { name: 'Momentum',            value: 'Bearish',      cls: 'pg-sig-bearish' },
      { name: 'Institutional Flow',  value: 'Distribution', cls: 'pg-sig-bearish' },
      { name: 'Dark Pool Activity',  value: 'Below Avg',    cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Weak',         cls: 'pg-sig-weak' },
    ],
    verdict: 'Institutional distribution signals detected over the past 10 sessions. Momentum is negative and narrative alignment has weakened significantly. Elevated risk flag.',
  },
  RDDT: {
    name: 'Reddit Inc', score: 63, grade: 'C',
    signals: [
      { name: 'Momentum',            value: 'Neutral',   cls: 'pg-sig-neutral' },
      { name: 'Institutional Flow',  value: 'Mixed',     cls: 'pg-sig-neutral' },
      { name: 'Dark Pool Activity',  value: 'Below Avg', cls: 'pg-sig-neutral' },
      { name: 'Narrative Alignment', value: 'Moderate',  cls: 'pg-sig-neutral' },
    ],
    verdict: 'Mixed signals across the board. Data monetisation narrative is supportable but institutional conviction is split. Momentum has not confirmed the thesis yet.',
  },
}

const DEFAULT_MOCK = {
  name: 'Unknown Ticker', score: 58, grade: 'C',
  signals: [
    { name: 'Momentum',            value: 'Neutral',  cls: 'pg-sig-neutral' },
    { name: 'Institutional Flow',  value: 'Mixed',    cls: 'pg-sig-neutral' },
    { name: 'Dark Pool Activity',  value: 'Average',  cls: 'pg-sig-neutral' },
    { name: 'Narrative Alignment', value: 'Moderate', cls: 'pg-sig-neutral' },
  ],
  verdict: 'Mixed signals on this ticker. Cai does not have a strong directional read at this time — monitor for developing flow patterns.',
}

const GRADE_CLS = { A: 'pg-grade-a', B: 'pg-grade-b', C: 'pg-grade-c', D: 'pg-grade-d' }
const MAX = 5

// ── Portfolio summary helper ──────────────────────────────────────────────────
function buildSummary(results) {
  const avg = Math.round(results.reduce((s, r) => s + r.data.score, 0) / results.length)
  if (avg >= 80) {
    const strong = results.filter(r => r.data.grade === 'A').map(r => r.ticker)
    return {
      grade: 'A', pillCls: 'pg-pill-a',
      text: `${strong.length > 0
        ? strong.join(', ') + (strong.length === 1 ? ' is' : ' are')
        : 'Most positions are'} showing strong institutional accumulation. Your portfolio's current signal alignment with Cai's thesis is high. The clearest gap between your holdings and a paid signal read is real-time alert delivery — Cai monitors these 24/7.`,
    }
  } else if (avg >= 65) {
    const flags = results.filter(r => ['C', 'D'].includes(r.data.grade)).map(r => r.ticker)
    return {
      grade: 'B', pillCls: 'pg-pill-b',
      text: `Overall portfolio signals are constructive, but ${flags.length > 0
        ? flags.join(', ') + (flags.length === 1 ? ' is' : ' are') + ' showing'
        : 'some positions show'} mixed or weakening flow data. Institutional money is still net-positive across your holdings — monitor the flagged positions closely for deterioration.`,
    }
  } else {
    const risks = results.filter(r => ['C', 'D'].includes(r.data.grade)).map(r => r.ticker)
    return {
      grade: 'C', pillCls: 'pg-pill-c',
      text: `Cai is detecting mixed-to-negative signals across ${risks.length > 0
        ? risks.join(', ')
        : 'several of your positions'}. Institutional flow shows distribution pressure in parts of your portfolio. This grade reflects current signal data — not a directive to sell, but a flag to watch closely.`,
    }
  }
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function PortfolioGraderPage() {
  const [tickers, setTickers]   = useState([])
  const [inputVal, setInputVal] = useState('')
  const [status, setStatus]     = useState('idle')
  const [results, setResults]   = useState([])
  const inputRef = useRef(null)
  const navigate = useNavigate()

  function addTicker(raw) {
    const t = raw.trim().toUpperCase().replace(/[^A-Z.]/g, '')
    if (!t || tickers.includes(t) || tickers.length >= MAX) return
    setTickers(prev => [...prev, t])
    setInputVal('')
  }

  function removeTicker(t) {
    setTickers(prev => prev.filter(x => x !== t))
  }

  function loadExample(set) {
    setTickers(set.slice(0, MAX))
    setInputVal('')
    setStatus('idle')
    setResults([])
  }

  function handleKeyDown(e) {
    if (['Enter', ' ', ','].includes(e.key)) {
      e.preventDefault()
      if (inputVal.trim()) addTicker(inputVal)
    } else if (e.key === 'Backspace' && !inputVal && tickers.length) {
      removeTicker(tickers[tickers.length - 1])
    }
  }

  function handleBlur() {
    if (inputVal.trim()) addTicker(inputVal)
  }

  function runGrader() {
    if (!tickers.length) return
    setStatus('loading')
    setResults([])
    setTimeout(() => {
      const res = tickers.map(t => ({ ticker: t, data: MOCK[t] ?? { ...DEFAULT_MOCK, name: t } }))
      setResults(res)
      setStatus('done')
    }, 1800)
  }

  const summary = status === 'done' && results.length ? buildSummary(results) : null

  return (
    <div className="page">

      {/* ── Hero ── */}
      <section className="rc-hero">
        <div className="rc-hero-left">
          <div className="section-label">Free Tools</div>
          <h1 className="rc-h1">AI Portfolio Grader</h1>
          <p className="rc-hero-sub">
            Enter up to 5 stocks you currently hold and Cai will grade each one
            using live momentum, dark pool, and institutional flow data.
          </p>
          <div className="rc-trust-row">
            <span>📊 No login required</span>
            <span>⚡ Live signal data</span>
            <span>🤖 Cai signal integration</span>
          </div>
        </div>
        <div className="rc-hero-badge">
          <div className="rc-badge-icon">🤖</div>
          <div>
            <div className="rc-badge-title">Powered by Cai</div>
            <div className="rc-badge-sub">Enter your holdings below to see Cai's live signal read on each position</div>
          </div>
        </div>
      </section>

      {/* ── Tool layout ── */}
      <div className="rc-layout" style={{ alignItems: 'start' }}>

        {/* ── Left: input panel ── */}
        <div className="rc-card">
          <div className="rc-card-header">
            <span className="rc-card-title">Your Holdings</span>
            <span className="rc-card-sub">Equity · Up to 5 tickers · No login required</span>
          </div>

          <div
            className="pg-ticker-box"
            onClick={() => inputRef.current?.focus()}
          >
            {tickers.map(t => (
              <span key={t} className="pg-ticker-tag">
                {t}
                <span className="pg-tag-remove" onClick={e => { e.stopPropagation(); removeTicker(t) }}>×</span>
              </span>
            ))}
            {tickers.length < MAX && (
              <input
                ref={inputRef}
                className="pg-ticker-input"
                value={inputVal}
                onChange={e => setInputVal(e.target.value.toUpperCase())}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                placeholder={tickers.length === 0 ? 'Type a ticker…' : ''}
                maxLength={6}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
              />
            )}
          </div>
          <div className="pg-ticker-hint">
            Press <strong>Enter</strong> or <strong>Space</strong> to add ·{' '}
            <span style={{ color: 'var(--text-light)', fontWeight: 600 }}>{tickers.length} / 5 added</span>
          </div>

          <div className="pg-example-label">Try an example:</div>
          <div className="pg-example-row">
            <button className="pg-example-chip" onClick={() => loadExample(['NVDA', 'AAPL', 'TSLA', 'META'])}>NVDA · AAPL · TSLA · META</button>
            <button className="pg-example-chip" onClick={() => loadExample(['AMZN', 'MSFT', 'GOOGL'])}>AMZN · MSFT · GOOGL</button>
            <button className="pg-example-chip" onClick={() => loadExample(['PLTR', 'ARM', 'SMCI', 'RDDT'])}>AI plays</button>
          </div>

          <button
            className="pg-grade-btn"
            onClick={runGrader}
            disabled={tickers.length === 0 || status === 'loading'}
          >
            {status === 'loading' ? 'Analysing…' : 'Grade My Portfolio'}
          </button>
        </div>

        {/* ── Right: results panel ── */}
        <div className="rc-card" style={{ minHeight: 340 }}>
          <div className="rc-card-header">
            <span className="rc-card-title">Cai's Read</span>
            {status === 'done' && <span className="rc-live-pip" title="Live" />}
          </div>

          {status === 'idle' && (
            <div className="pg-empty">
              <div className="pg-empty-icon">📋</div>
              <p>Add your tickers on the left and Cai will grade each position</p>
            </div>
          )}

          {status === 'loading' && (
            <div className="pg-loading">
              <div className="pg-spinner" />
              <p>Cai is reading your positions…</p>
            </div>
          )}

          {status === 'done' && (
            <div className="pg-results">
              {results.map((r, i) => (
                <div key={r.ticker} className="pg-ticker-result" style={{ animationDelay: `${i * 0.07}s` }}>
                  <div className={`pg-score-circle ${GRADE_CLS[r.data.grade] || 'pg-grade-c'}`}>
                    <div className="pg-score-val">{r.data.grade}</div>
                    <div className="pg-score-sub">{r.data.score}/100</div>
                  </div>
                  <div className="pg-ticker-info">
                    <div className="pg-ticker-header">
                      <span className="pg-ticker-sym">{r.ticker}</span>
                      <span className="pg-ticker-name">{r.data.name}</span>
                    </div>
                    <div className="pg-signal-rows">
                      {r.data.signals.map(s => (
                        <div key={s.name} className="pg-signal-row">
                          <span className="pg-signal-name">{s.name}</span>
                          <div className="pg-signal-right">
                            <span className={`pg-signal-badge ${s.cls}`}>{s.value}</span>
                            {s.sub && <span className="pg-signal-sub">{s.sub}</span>}
                          </div>
                        </div>
                      ))}

                      {/* ── Locked 5th signal ── */}
                      <div className="pg-signal-row pg-signal-row-locked">
                        <span className="pg-signal-name">Wealth Series Exposure</span>
                        <div className="pg-signal-right">
                          <span className="pg-signal-badge-locked">
                            <span className="pg-locked-blur">██%</span>
                            <span className="pg-locked-icon">🔒</span>
                          </span>
                          <span className="pg-signal-sub pg-signal-sub-locked">
                            <a className="pg-unlock-cta">See if Cai holds this →</a>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="pg-verdict">
                      <span className="pg-verdict-icon">🤖</span>
                      <span>{r.data.verdict}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Portfolio summary */}
              {summary && (
                <div className="pg-summary">
                  <div className="pg-summary-header">
                    <span className={`pg-summary-pill ${summary.pillCls}`}>{summary.grade}</span>
                    <span className="pg-summary-label">Portfolio Grade</span>
                    <span className="pg-summary-count">{results.length} position{results.length > 1 ? 's' : ''} analysed</span>
                  </div>
                  <p className="pg-summary-text">{summary.text}</p>
                  <button className="rc-cai-btn" onClick={() => navigate('/products/wealth-series')}>See how Wealth Series works →</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Education strip ── */}
      <section className="rc-edu">
        <div className="rc-edu-item">
          <div className="rc-edu-icon">📈</div>
          <h4>What Cai reads</h4>
          <p>Each ticker is scored across four live signals: price momentum, institutional order flow, dark pool accumulation activity, and narrative alignment with Cai's current thematic thesis.</p>
        </div>
        <div className="rc-edu-item">
          <div className="rc-edu-icon">🎯</div>
          <h4>What the grade means</h4>
          <p>A and B grades indicate Cai's signals are constructive for that position. C signals mixed data. D indicates elevated risk signals — not a sell recommendation, but a flag to watch.</p>
        </div>
        <div className="rc-edu-item">
          <div className="rc-edu-icon">🤖</div>
          <h4>Grade + signal = edge</h4>
          <p>Knowing what you hold is half the equation. Knowing whether institutional money is accumulating or distributing those same stocks is the other half. That's what Cai delivers.</p>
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
