import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import QuizModal from '../quiz/QuizModal.jsx'

const GUIDES = [
  { tag: 'OPTIONS',    author: 'Anthony Scott, Lead Editor & Creative Strategist', date: '2026-02-20', words: '3,278', read: '14', title: 'Covered Call ETFs: QYLD, JEPI, XYLD Compared',                    desc: 'Key strategies, tools, and techniques for traders looking to generate income from covered call ETFs. Compare yield, risk, and suitability for different market conditions.', keywords: 'covered calls, ETFs, income, yield, QYLD, JEPI, XYLD' },
  { tag: 'OPTIONS',    author: 'Anthony Scott',                                    date: '2026-02-18', words: '3,470', read: '11', title: 'How Do Options Work? The Mechanics Behind Every Options Trade',      desc: 'Understand the fundamentals of options trading — from contract structure to execution mechanics. Essential reading for new options traders.',                                keywords: 'options basics, mechanics, contracts, Greeks' },
  { tag: 'OPTIONS',    author: 'Anthony Scott',                                    date: '2026-02-15', words: '2,643', read: '11', title: 'Iron Condor vs Iron Butterfly: Which Options Strategy Fits?',         desc: 'Compare two popular volatility strategies and when to use each for maximum edge. Includes real examples and risk profiles.',                                                keywords: 'iron condor, iron butterfly, volatility, theta' },
  { tag: 'DARK POOLS', author: 'Anthony Scott',                                    date: '2026-02-12', words: '2,890', read: '12', title: 'How to Read Dark Pool Data Like a Pro',                              desc: 'Institutional order flow hides in dark pools. Learn how to interpret block prints and unusual activity for an edge.',                                                       keywords: 'dark pools, block trades, institutional flow' },
  { tag: 'AI TRADING', author: 'Anthony Scott',                                    date: '2026-02-10', words: '2,100', read: '8',  title: 'Using AI Scanners for Momentum Trades',                             desc: 'How Cai and TradeGPT surface actionable picks from 10,000+ tickers. Combine AI conviction with options flow.',                                                             keywords: 'AI, scanners, momentum, Cai, TradeGPT' },
]

export default function GuidesPage() {
  const navigate = useNavigate()
  const [quizOpen, setQuizOpen] = useState(false)
  return (
    <div className="page">
      {quizOpen && <QuizModal onClose={() => setQuizOpen(false)} />}
      <div className="products-header" style={{ marginTop: 32 }}>
        <div className="section-label">Learn</div>
        <h1>Trading Guides</h1>
        <p>Deep dives into options, AI trading, and risk management.</p>
      </div>

      <div className="guides-quiz-banner" onClick={() => setQuizOpen(true)}>
        <div className="guides-quiz-banner-left">
          <span className="guides-quiz-banner-eyebrow">Free · 2 min</span>
          <span className="guides-quiz-banner-text">Not sure where to start? Find your trading path →</span>
        </div>
        <span className="guides-quiz-banner-cta">Take the Quiz →</span>
      </div>

      <div style={{ marginBottom: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <input
          type="text"
          placeholder="Search guides (topic, ticker, strategy…)"
          style={{ width: 280, padding: '10px 14px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', fontSize: 14 }}
        />
        <div style={{ display: 'flex', gap: 8 }}>
          {['All', 'Options', 'Dark Pools', 'AI Trading'].map(f => (
            <span className="guide-tag" key={f}>{f}</span>
          ))}
        </div>
      </div>

      <div className="guides-grid">
        {GUIDES.map(g => (
          <div className="guide-card" key={g.title}>
            <div className="guide-meta">
              <span className="guide-tag">{g.tag}</span>
              <span>{g.author}</span>
              <span>{g.date}</span>
              <span>{g.words} words · {g.read} min read</span>
            </div>
            <h3>{g.title}</h3>
            <p>{g.desc}</p>
            <div className="guide-keywords">Keywords: {g.keywords}</div>
            <button className="guide-cta" onClick={() => navigate('/guides/article')}>▶ View full article</button>
          </div>
        ))}
      </div>

      <section className="final-cta" style={{ marginTop: 48 }}>
        <h2>Get one actionable idea like this, every morning</h2>
        <p>Subscribe to The Signal — free.</p>
        <div className="final-cta-form">
          <input className="final-input" type="email" placeholder="Your email address" />
          <button className="final-btn">Subscribe Free →</button>
        </div>
      </section>
    </div>
  )
}
