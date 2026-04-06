import { useState } from 'react' // used by email inputs
import { useNavigate } from 'react-router-dom'
import Footer from '../layout/Footer'
import TradingQuiz from '../guides/TradingQuiz.jsx'

const FLOW_CARDS = [
  {
    title: 'Most Actively Traded',
    screenerPath: '/options-flow-screener/most-active',
    rows: [
      { ticker: 'AMZN', contract: '$215 Put',    ret: '+125%', volOi: '0.39', power: 97,  ivRank: 37, aiScore: 33, bullish: false },
      { ticker: 'MSFT', contract: '$390 Put',    ret: '+122%', volOi: '0.89', power: 100, ivRank: 50, aiScore: 35, bullish: false },
      { ticker: 'AMD',  contract: '$202.5 Call', ret: '+70%',  volOi: '2.70', power: 59,  ivRank: 43, aiScore: 37, bullish: true  },
      { ticker: 'TSLA', contract: '$395 Put',    ret: '+57%',  volOi: '3.17', power: 96,  ivRank: 13, aiScore: 36, bullish: false },
      { ticker: 'PLTR', contract: '$152.5 Put',  ret: '+57%',  volOi: '1.39', power: 96,  ivRank: 21, aiScore: 37, bullish: false },
    ],
  },
  {
    title: '0-DTE Edge',
    screenerPath: '/options-flow-screener/zero-dte',
    rows: [
      { ticker: 'AVGO',  contract: '$340 Call',   ret: '+278%', volOi: '1.24', power: 88, ivRank: 29, aiScore: 41, bullish: true },
      { ticker: 'GOOGL', contract: '$297.5 Call', ret: '+135%', volOi: '0.91', power: 92, ivRank: 44, aiScore: 38, bullish: true },
      { ticker: 'QQQ',   contract: '$596 Call',   ret: '+77%',  volOi: '2.10', power: 74, ivRank: 31, aiScore: 36, bullish: true },
      { ticker: 'SPY',   contract: '$590 Call',   ret: '+62%',  volOi: '1.87', power: 81, ivRank: 22, aiScore: 39, bullish: true },
      { ticker: 'NVDA',  contract: '$950 Call',   ret: '+44%',  volOi: '3.05', power: 65, ivRank: 55, aiScore: 34, bullish: true },
    ],
  },
  {
    title: 'Unusual Options Volume',
    screenerPath: '/options-flow-screener/unusual-volume',
    rows: [
      { ticker: 'VLO',  contract: '$210 Put',   ret: '–', volOi: '8.21', power: 91, ivRank: 18, aiScore: 40, bullish: false },
      { ticker: 'DOCN', contract: '$56 Call',   ret: '–', volOi: '6.74', power: 83, ivRank: 33, aiScore: 36, bullish: true  },
      { ticker: 'APLD', contract: '$25.5 Call', ret: '–', volOi: '5.90', power: 78, ivRank: 47, aiScore: 35, bullish: true  },
      { ticker: 'HIMS', contract: '$25 Call',   ret: '–', volOi: '4.83', power: 95, ivRank: 12, aiScore: 42, bullish: true  },
      { ticker: 'XENE', contract: '$65 Call',   ret: '–', volOi: '4.20', power: 70, ivRank: 38, aiScore: 33, bullish: true  },
    ],
  },
  {
    title: 'Momentum Close Strength',
    screenerPath: '/options-flow-screener/most-profitable',
    rows: [
      { ticker: 'HIMS', contract: '$25 Call',  ret: '+1550%', volOi: '4.83', power: 95, ivRank: 12, aiScore: 42, bullish: true },
      { ticker: 'XENE', contract: '$65 Call',  ret: '+106%',  volOi: '4.20', power: 70, ivRank: 38, aiScore: 33, bullish: true },
      { ticker: 'LITE', contract: '$700 Call', ret: '+77%',   volOi: '1.65', power: 82, ivRank: 26, aiScore: 37, bullish: true },
      { ticker: 'MRNA', contract: '$55 Call',  ret: '+64%',   volOi: '2.10', power: 88, ivRank: 41, aiScore: 35, bullish: true },
      { ticker: 'AVGO', contract: '$340 Call', ret: '+51%',   volOi: '1.24', power: 91, ivRank: 29, aiScore: 40, bullish: true },
    ],
  },
  {
    title: 'Highest IV',
    screenerPath: '/options-flow-screener/highest-iv',
    rows: [
      { ticker: 'MSTR', contract: '$350 Call', ret: '+89%', volOi: '1.92', power: 62, ivRank: 94, aiScore: 38, bullish: true  },
      { ticker: 'SMCI', contract: '$45 Call',  ret: '+74%', volOi: '3.10', power: 58, ivRank: 91, aiScore: 35, bullish: true  },
      { ticker: 'COIN', contract: '$220 Call', ret: '+61%', volOi: '2.44', power: 71, ivRank: 88, aiScore: 36, bullish: true  },
      { ticker: 'RIVN', contract: '$12 Put',   ret: '+55%', volOi: '1.78', power: 55, ivRank: 85, aiScore: 33, bullish: false },
      { ticker: 'SOFI', contract: '$13 Call',  ret: '+48%', volOi: '2.05', power: 60, ivRank: 82, aiScore: 34, bullish: true  },
    ],
  },
  {
    title: 'Fast Movers',
    screenerPath: '/options-flow-screener/fast-movers',
    rows: [
      { ticker: 'NVDA', contract: '$950 Call', ret: '+183%', volOi: '3.05', power: 89, ivRank: 55, aiScore: 43, bullish: true  },
      { ticker: 'META', contract: '$620 Call', ret: '+97%',  volOi: '1.61', power: 84, ivRank: 48, aiScore: 40, bullish: true  },
      { ticker: 'AAPL', contract: '$225 Call', ret: '+68%',  volOi: '0.77', power: 78, ivRank: 35, aiScore: 37, bullish: true  },
      { ticker: 'NFLX', contract: '$980 Call', ret: '+52%',  volOi: '1.33', power: 82, ivRank: 42, aiScore: 39, bullish: true  },
      { ticker: 'SPOT', contract: '$430 Put',  ret: '+44%',  volOi: '0.95', power: 66, ivRank: 30, aiScore: 34, bullish: false },
    ],
  },
]

const RADAR_CARDS = [
  {
    label: 'Most Active',
    path: '/ai-options-radar/most-active',
    rows: [
      { ticker: 'HIMS', contract: '$25 Call',    ret: '+1,600%', aiScore: 94, bullish: true  },
      { ticker: 'AMD',  contract: '$202.5 Call', ret: '+70%',    aiScore: 88, bullish: true  },
      { ticker: 'AVGO', contract: '$340 Call',   ret: '+278%',   aiScore: 85, bullish: true  },
      { ticker: 'AMZN', contract: '$215 Put',    ret: '+125%',   aiScore: 78, bullish: false },
      { ticker: 'TSLA', contract: '$395 Put',    ret: '+57%',    aiScore: 72, bullish: false },
    ],
  },
  {
    label: '0-DTE',
    path: '/ai-options-radar/zero-dte',
    rows: [
      { ticker: 'AVGO',  contract: '$340 Call',   ret: '+278%', aiScore: 91, bullish: true },
      { ticker: 'GOOGL', contract: '$297.5 Call', ret: '+135%', aiScore: 87, bullish: true },
      { ticker: 'QQQ',   contract: '$596 Call',   ret: '+77%',  aiScore: 82, bullish: true },
      { ticker: 'SPY',   contract: '$590 Call',   ret: '+62%',  aiScore: 79, bullish: true },
      { ticker: 'NVDA',  contract: '$950 Call',   ret: '+44%',  aiScore: 74, bullish: true },
    ],
  },
  {
    label: 'Unusual Vol',
    path: '/ai-options-radar/unusual-volume',
    rows: [
      { ticker: 'VLO',  contract: '$210 Put',   ret: '–', aiScore: 90, bullish: false },
      { ticker: 'DOCN', contract: '$56 Call',   ret: '–', aiScore: 86, bullish: true  },
      { ticker: 'APLD', contract: '$25.5 Call', ret: '–', aiScore: 83, bullish: true  },
      { ticker: 'XENE', contract: '$65 Call',   ret: '–', aiScore: 77, bullish: true  },
      { ticker: 'LITE', contract: '$700 Call',  ret: '–', aiScore: 71, bullish: true  },
    ],
  },
]

export default function HomePage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [bottomEmail, setBottomEmail] = useState('')

  return (
    <div className="page">

      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge">📡 The Signal — by Cai</div>
          <h1>Your AI Analyst.<br />Every Morning.<br /><span className="highlight">Before the Bell.</span></h1>
          <p className="subtitle">
            Cai analyzes 50 billion events daily across dark pools, options flow, and 250+ data sources —
            then distills it into what matters most. Every morning at 6:30 AM ET, you get the signal, not the noise.
          </p>
          <div className="hero-stats">
            <span><strong>2M+</strong> Subscribers</span>
            <span><strong>6:30 AM</strong> Daily</span>
            <span><strong>5 Real</strong> AI Portfolios</span>
            <span><strong>100%</strong> Transparent</span>
          </div>
        </div>
        <div className="signup-card">
          <div className="label">Free — Forever</div>
          <h3>Get The Signal</h3>
          <div className="sub">Join 2M+ investors who start their day with Cai.</div>
          <input className="signup-input" type="email" placeholder="Your email address"
            value={email} onChange={e => setEmail(e.target.value)} />
          <button className="signup-btn">Subscribe to The Signal →</button>
          <div className="signup-note">Free forever. No spam. Unsubscribe anytime.</div>
          <div className="signup-preview">
            <div className="label">Every morning you'll get:</div>
            <div className="preview-item">📊 Market regime analysis</div>
            <div className="preview-item">🤖 Cai's top trade ideas</div>
            <div className="preview-item">💼 Real portfolio updates</div>
            <div className="preview-item">⚡ Dark pool & flow alerts</div>
          </div>
          <div className="signup-tiers">
            <div className="signup-tiers-label">Want more data?</div>
            <button className="signup-tiers-link" onClick={() => navigate('/products/the-signal')}>
              See all tiers — Free through Elite →
            </button>
          </div>
        </div>
      </section>

      {/* ── What You Get ── */}
      <section className="section section-centered">
        <div className="section-label">What Cai Sends You Every Morning</div>
        <h2>Not Another Generic Market Recap</h2>
        <p>Cai doesn't summarize headlines. It analyzes institutional data and tells you what actually matters.</p>
        <div className="ai-edge-banner">
          50 billion events daily.{' '}
          <span>Cai filters the noise so you see the signal — what matters most, before the bell.</span>
        </div>
        <div className="wyg-grid">
          <div className="wyg-card">
            <div className="icon">🎯</div>
            <h4>Market Regime Analysis</h4>
            <p>Cai reads dark pool flow, options sentiment, and macro data at scale — then distills it into one clear call: risk-on, risk-off, or transition. Before the market opens.</p>
          </div>
          <div className="wyg-card">
            <div className="icon">💼</div>
            <h4>5 Real AI Portfolios</h4>
            <p>Cai runs 5 portfolios with real capital. Every trade, every P&L, fully transparent. No hypotheticals. No hindsight bias. Technology you can verify.</p>
          </div>
          <div className="wyg-card">
            <div className="icon">⚡</div>
            <h4>Actionable Trade Ideas</h4>
            <p>Specific setups from options flow, unusual volume, and AI conviction scores. Not vague commentary — real contracts with real data behind them.</p>
          </div>
        </div>
      </section>

      {/* ── Options Flow & AI Radar ── */}
      <section className="options-section">
        <div className="section-label">The Data Behind The Signal</div>
        <div className="options-header">
          <div className="options-icon">📊</div>
          <h2>Options Flow Screener &amp; AI Options Radar</h2>
        </div>
        <div className="options-subtitle">This is the data Cai analyzes every day · OPRA delayed 15 min</div>

        {/* ── Options Flow Screener: 3-col grid ── */}
        <div className="screener-subsection-label">
          <span>Options Flow Screener</span>
          <a className="screener-subsection-link" href="https://www.tradealgo.com/options-flow-screener/most-active" target="_blank" rel="noopener noreferrer">View full screener →</a>
        </div>
        <div className="options-grid-3">
          {FLOW_CARDS.map(card => (
            <div className="options-card" key={card.title}>
              <div className="options-card-header">
                <div className="options-card-title">{card.title}</div>
              </div>
              <div className="options-table-header">
                <span className="col-contract">Contract</span>
                <span className="col-ret">% Returns</span>
                <span className="col-voloi">Vol/OI</span>
                <span className="col-power">Power</span>
                <span className="col-iv">IV Rank</span>
                <span className="col-ai">AI Score</span>
              </div>
              {card.rows.map(row => (
                <div className="options-table-row" key={row.ticker + row.contract}>
                  <span className="col-contract">
                    <a className="ticker-chip" href={`https://www.tradealgo.com/company-ticker/${row.ticker}`} target="_blank" rel="noopener noreferrer">{row.ticker}</a>
                    <span className="contract-label">{row.contract}</span>
                  </span>
                  <span className={`col-ret ${row.ret === '–' ? '' : 'metric-up'}`}>{row.ret}</span>
                  <span className="col-voloi">{row.volOi}</span>
                  <span className="col-power">
                    <span className="power-bars">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`power-bar ${i < Math.round(row.power / 20) ? (row.power >= 80 ? 'bar-green' : 'bar-yellow') : 'bar-empty'}`} />
                      ))}
                    </span>
                    <span className="power-pct">{row.power}%</span>
                  </span>
                  <span className="col-iv">{row.ivRank}</span>
                  <span className="col-ai metric-ai">{row.aiScore}</span>
                </div>
              ))}
              <a className="see-more" href={`https://www.tradealgo.com${card.screenerPath}`} target="_blank" rel="noopener noreferrer">See more →</a>
            </div>
          ))}
        </div>

        {/* ── AI Options Radar: 3-col grid ── */}
        <div className="screener-subsection-label" style={{ marginTop: 28 }}>
          <span>AI Options Radar</span>
          <span className="screener-subsection-desc">Cai's top conviction picks · updated daily</span>
          <a className="screener-subsection-link" href="https://www.tradealgo.com/ai-options-radar/most-active" target="_blank" rel="noopener noreferrer">View full radar →</a>
        </div>
        <div className="options-grid-3">
          {RADAR_CARDS.map(card => (
            <div className="options-card radar-card" key={card.label}>
              <div className="options-card-header">
                <div className="options-card-title">{card.label}</div>
                <span className="radar-card-badge">AI Radar</span>
              </div>
              <div className="radar-table-header">
                <span className="rcol-ticker">Ticker</span>
                <span className="rcol-contract">Contract</span>
                <span className="rcol-ret">Ret.</span>
                <span className="rcol-score">AI Score</span>
                <span className="rcol-dir">Dir.</span>
              </div>
              {card.rows.map(row => (
                <div className="radar-table-row" key={row.ticker + row.contract}>
                  <span className="rcol-ticker">
                    <a className="ticker-chip" href={`https://www.tradealgo.com/company-ticker/${row.ticker}`} target="_blank" rel="noopener noreferrer">{row.ticker}</a>
                  </span>
                  <span className="rcol-contract">{row.contract}</span>
                  <span className={`rcol-ret ${row.ret === '–' ? '' : 'metric-up'}`}>{row.ret}</span>
                  <span className="rcol-score">
                    <span className="radar-score-bar" style={{ width: `${row.aiScore}%` }} />
                    <span className="radar-score-num">{row.aiScore}</span>
                  </span>
                  <span className={`rcol-dir ${row.bullish ? 'dir-bull' : 'dir-bear'}`}>{row.bullish ? '▲' : '▼'}</span>
                </div>
              ))}
              <a className="see-more" href={`https://www.tradealgo.com${card.path}`} target="_blank" rel="noopener noreferrer">See full radar →</a>
            </div>
          ))}
        </div>

        <div className="options-locked">
          <p>🔒 Want real-time data, full screener, and AI alerts?{' '}
            <span className="gate-tier-badge">Signal Pro</span> subscribers get SMS alerts when Cai acts.{' '}
            <button className="gate-tier-link" style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
              onClick={() => navigate('/products/the-signal')}>See tiers →</button>
          </p>
          <button className="btn" onClick={() => navigate('/products/terminal')}>Explore Terminal →</button>
        </div>
      </section>

      {/* ── Quiz — inline, after data gate ── */}
      <section className="home-quiz-section">
        <span className="home-quiz-eyebrow">Not Sure Where to Start?</span>
        <h2 className="home-quiz-title">Find Your Trading Path in 2 Minutes</h2>
        <p className="home-quiz-sub">10 questions → personalised product recommendation.</p>
        <TradingQuiz skipWelcome />
      </section>

      {/* ── Guides preview ── */}
      <section className="section">
        <div className="section-label">Learn</div>
        <h2>Trading Guides</h2>
        <p>From dark pool analytics to 0DTE strategies — learn what the pros know.</p>
        <div className="guides-grid">
          {[
            { tag: 'OPTIONS', author: 'Anthony Scott', date: '2026-02-20', read: '14 min', title: 'Covered Call ETFs: QYLD, JEPI, XYLD Compared', desc: 'Key strategies, tools, and techniques for traders looking to generate income from covered call ETFs.' },
            { tag: 'OPTIONS', author: 'Anthony Scott', date: '2026-02-18', read: '11 min', title: 'How Do Options Work? The Mechanics Behind Every Options Trade', desc: 'Understand the fundamentals of options trading — from contract structure to execution mechanics.' },
          ].map(g => (
            <div className="guide-card" key={g.title}>
              <div className="guide-meta">
                <span className="guide-tag">{g.tag}</span>
                <span>{g.author}</span>
                <span>{g.date}</span>
                <span>{g.read} read</span>
              </div>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
              <button className="guide-cta" onClick={() => navigate('/guides')}>▶ View full article</button>
            </div>
          ))}
        </div>
        <p style={{ marginTop: 16, textAlign: 'center' }}>
          <button className="guide-cta" onClick={() => navigate('/guides')}>View all 362+ guides →</button>
        </p>
      </section>

      {/* ── Final CTA ── */}
      <section className="final-cta">
        <h2>Start Tomorrow Morning with Cai</h2>
        <p>Join 2M+ investors. Free forever. Delivered 6:30 AM ET.</p>
        <div className="final-cta-form">
          <input className="final-input" type="email" placeholder="Your email address"
            value={bottomEmail} onChange={e => setBottomEmail(e.target.value)} />
          <button className="final-btn">Subscribe Free →</button>
        </div>
        <div className="signup-note" style={{ marginTop: 10 }}>No credit card. No spam. Unsubscribe anytime.</div>
      </section>

      <Footer />
    </div>
  )
}
