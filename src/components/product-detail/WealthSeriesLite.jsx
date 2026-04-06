import { useNavigate } from 'react-router-dom'

const BUCKETS = [
  {
    icon: '📊',
    name: 'Fundamentals First',
    desc: 'Focuses on strong financials, revenue growth, and profitability.',
    edge: 'Best for investors who want quality companies with durable earnings.',
  },
  {
    icon: '📈',
    name: 'Trend Tracker',
    desc: 'Uses technical indicators to spot short-term momentum.',
    edge: 'Best for investors who want to ride emerging price trends early.',
  },
  {
    icon: '🔍',
    name: 'Sentiment Sentry',
    desc: 'Tracks market sentiment via social media, news, and analyst ratings.',
    edge: 'Best for investors who follow the narrative behind price moves.',
  },
  {
    icon: '🚀',
    name: 'Value and Growth',
    desc: 'Combines undervalued stocks with high growth potential.',
    edge: 'Best for investors looking for asymmetric upside at reasonable prices.',
  },
]

const FEATURES = [
  {
    icon: '🤖',
    title: 'AI Stock Picks Across 4 Strategies',
    desc: 'The AI surfaces top picks inside each bucket daily. Every pick comes with a written narrative — the "Why [TICKER]" — explaining the thesis, market context, and key data behind the recommendation.',
  },
  {
    icon: '🏗️',
    title: 'Build Your Own Portfolio',
    desc: 'Pick stocks from any bucket and set your own allocation percentages. Mix strategies. Go all-in on one. The portfolio is yours to construct — the AI gives you the ingredients.',
  },
  {
    icon: '🏆',
    title: 'Portfolio Leaderboard',
    desc: 'Every member\'s portfolio is ranked by performance — 1D, 5D, 1M, 6M, 1Y. See where you rank, what the top portfolios hold, and which strategy is winning right now. Compete, learn, adjust.',
  },
  {
    icon: '🎥',
    title: 'Interactive Livestreams',
    desc: 'Live sessions with the TradeAlgo team covering strategy, portfolio review, and AI pick rationale. Engage in real-time discussion and get your questions answered.',
  },
  {
    icon: '👤',
    title: 'Mentorship',
    desc: 'Access to mentorship sessions to help you build your investing framework — understanding how to read AI picks, construct a portfolio, and think about allocation.',
  },
  {
    icon: '🔔',
    title: 'Telegram Trade Alerts',
    desc: 'Biweekly AI pick updates delivered directly to your phone via Telegram. Stay on top of changes to the AI\'s recommended picks across all four strategy buckets.',
  },
]

const HOW_IT_WORKS = [
  ['Explore the 4 AI strategy buckets', 'Browse Fundamentals First, Trend Tracker, Sentiment Sentry, and Value and Growth. Each bucket surfaces the AI\'s current top picks with full written rationale for every ticker.'],
  ['Pick stocks and build your portfolio', 'Add tickers from any bucket to your portfolio. Adjust allocation percentages yourself — 10% each, or overweight your highest-conviction ideas. Total must reach 100%.'],
  ['Compete on the leaderboard', 'Your portfolio is ranked daily against all other WS Lite members. See who\'s winning, what they hold, and which strategy bucket is outperforming. Filter by 1D, 5D, 1M, 6M, or 1Y.'],
  ['Learn how the AI thinks', 'Every pick comes with the AI\'s thesis — the narrative behind the recommendation. Over time, you build intuition for how the Wealth Series AI evaluates stocks. That\'s the point.'],
  ['Upgrade to a full tier when ready', 'WS Lite is the on-ramp. When you\'re ready to move from "following AI picks" to "AI managing portfolios automatically," talk to our team about Atlas, Titan, or Everest.'],
]

const LEADERBOARD_PREVIEW = [
  { rank: 1,  user: 'User01', focus: 'Value and Growth',    perf: '+25%', pos: true },
  { rank: 2,  user: 'User02', focus: 'Mixed',               perf: '+18%', pos: true },
  { rank: 3,  user: 'User03', focus: 'Fundamentals First',  perf: '+15%', pos: true },
  { rank: 4,  user: 'User04', focus: 'Sentiment Sentry',    perf: '+13%', pos: true },
  { rank: 5,  user: 'User05', focus: 'Trend Tracker',       perf: '+6%',  pos: true },
]

export default function WealthSeriesLite() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products/wealth-series')}>← Back to Wealth Series</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="ws-hero">
        <div className="ws-hero-eyebrow">
          <span style={{ display: 'inline-block', width: 8, height: 8, borderRadius: '50%', background: '#22c55e', marginRight: 8, verticalAlign: 'middle', boxShadow: '0 0 6px #22c55e' }} />
          Meet Wealth Series Lite · Gamified · AI-Powered · Competitive
        </div>
        <h1>A <span style={{ color: '#d97706' }}>gamified</span> stock recommendation tool to help you build your investments.</h1>
        <p className="ws-hero-sub">
          WS Lite surfaces AI stock picks across four distinct strategy buckets. You choose which stocks to include,
          set your own allocations, and compete on a live leaderboard against other members.
          It's how you learn to think the way Wealth Series AI thinks — before you hand the wheel over.
        </p>
        <div className="ws-hero-stats">
          <div className="ws-hs">
            <span className="ws-hs-val g">4</span>
            <span className="ws-hs-label">AI Strategy Buckets</span>
          </div>
          <div className="ws-hs">
            <span className="ws-hs-val g">Live</span>
            <span className="ws-hs-label">Portfolio Leaderboard</span>
          </div>
          <div className="ws-hs">
            <span className="ws-hs-val g">Full</span>
            <span className="ws-hs-label">AI Pick Rationale</span>
          </div>
          <div className="ws-hs">
            <span className="ws-hs-val g">You</span>
            <span className="ws-hs-label">Control Allocation</span>
          </div>
        </div>
      </div>

      {/* ── 4 STRATEGY BUCKETS ───────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">AI Strategy Buckets</div>
        <h2 className="ws-h2">Four approaches. One platform. You pick your strategy.</h2>
        <p className="ws-lead">
          The AI surfaces stock picks inside four distinct lenses — each targeting a different type of opportunity.
          Every ticker comes with a written narrative explaining the AI's thesis. Browse all four, or focus on the one that matches your style.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginTop: 24 }}>
          {BUCKETS.map(b => (
            <div key={b.name} style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, padding: '22px 24px' }}>
              <div style={{ fontSize: 24, marginBottom: 10 }}>{b.icon}</div>
              <div style={{ fontWeight: 800, fontSize: 16, color: '#0f172a', marginBottom: 6 }}>{b.name}</div>
              <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, margin: '0 0 12px' }}>{b.desc}</p>
              <p style={{ fontSize: 12, color: '#94a3b8', lineHeight: 1.5, margin: 0, fontStyle: 'italic' }}>{b.edge}</p>
            </div>
          ))}
        </div>

        <div style={{ background: '#fef9f0', border: '1px solid #fde68a', borderRadius: 10, padding: '16px 20px', marginTop: 20 }}>
          <p style={{ margin: 0, fontSize: 13, color: '#92400e', lineHeight: 1.6 }}>
            <strong>Tickers shown are illustrative examples from the Figma mockup and may not reflect current AI picks.</strong> Live picks are updated regularly on the platform based on current market conditions.
          </p>
        </div>
      </div>

      {/* ── PLATFORM FEATURES ────────────────────────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ws-slabel">What's Included</div>
        <h2 className="ws-h2">AI picks, a portfolio builder, a live leaderboard, and analyst sessions in one place.</h2>
        <p className="ws-lead">WS Lite includes the AI picks, the portfolio builder, the leaderboard, livestreams, mentorship, and Telegram alerts — all in one platform.</p>

        <div className="ws-features">
          {FEATURES.map(f => (
            <div className="ws-feat" key={f.title}>
              <div className="ws-feat-icon">{f.icon}</div>
              <div>
                <h5>{f.title}</h5>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── LEADERBOARD PREVIEW ───────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">Portfolio Leaderboard</div>
        <h2 className="ws-h2">Build your portfolio. Compete in real time.</h2>
        <p className="ws-lead">
          Every WS Lite member's portfolio is ranked by performance. See where you stand, what the top portfolios are holding,
          and which AI strategy bucket is winning right now. Filter by 1D, 5D, 1M, 6M, or 1Y.
        </p>

        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, overflow: 'hidden', marginTop: 24 }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid #f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>🏆</span>
              <span style={{ fontWeight: 700, fontSize: 16, color: '#0f172a' }}>Portfolio Leaderboard</span>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              {['1D', '5D', '1M', '6M', '1Y'].map(t => (
                <span key={t} style={{ padding: '4px 10px', borderRadius: 6, fontSize: 12, fontWeight: 600, background: t === '1D' ? '#0f172a' : '#f1f5f9', color: t === '1D' ? '#fff' : '#64748b', cursor: 'pointer' }}>{t}</span>
              ))}
            </div>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Rank', 'User', 'Focus', '1D Performance'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.7px', color: '#94a3b8', borderBottom: '1px solid #e2e8f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {LEADERBOARD_PREVIEW.map((row, i) => (
                <tr key={row.rank} style={{ borderBottom: '1px solid #f8fafc' }}>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: row.rank <= 3 ? '#d97706' : '#64748b' }}>#{row.rank}</td>
                  <td style={{ padding: '12px 16px', color: '#0f172a', fontWeight: 500 }}>{row.user}</td>
                  <td style={{ padding: '12px 16px', color: '#64748b' }}>{row.focus}</td>
                  <td style={{ padding: '12px 16px', fontWeight: 700, color: '#16a34a' }}>{row.perf}</td>
                </tr>
              ))}
              <tr style={{ background: '#f0fdf4', borderTop: '2px solid #bbf7d0' }}>
                <td style={{ padding: '12px 16px', fontWeight: 700, color: '#64748b' }}>#12</td>
                <td style={{ padding: '12px 16px', color: '#0f172a', fontWeight: 600 }}>You</td>
                <td style={{ padding: '12px 16px', color: '#64748b' }}>Trend Tracker</td>
                <td style={{ padding: '12px 16px', fontWeight: 700, color: '#16a34a' }}>+4%</td>
              </tr>
            </tbody>
          </table>
          <div style={{ padding: '10px 16px', borderTop: '1px solid #f1f5f9' }}>
            <p style={{ margin: 0, fontSize: 11, color: '#94a3b8' }}>Illustrative example. Live leaderboard reflects actual member portfolio performance on the platform.</p>
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <div className="ws-sec-alt">
        <div className="ws-slabel">How It Works</div>
        <h2 className="ws-h2">From your first pick to your first leaderboard rank.</h2>
        <div className="ws-steps">
          {HOW_IT_WORKS.map(([title, desc], i) => (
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

      {/* ── BRIDGE TO FULL WS ────────────────────────────────────────────── */}
      <div className="ws-sec">
        <div className="ws-slabel">The Bigger Picture</div>
        <h2 className="ws-h2">WS Lite is how you learn to think in AI portfolios.</h2>
        <p className="ws-lead">
          The four strategy buckets in Lite — Fundamentals First, Trend Tracker, Sentiment Sentry, Value and Growth —
          are the same lenses the full Wealth Series AI uses to build managed portfolios for Atlas, Titan, and Everest members.
          WS Lite teaches you the logic. The full tiers hand you the outcome.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 24 }}>
          <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: '20px 24px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#15803d', marginBottom: 12 }}>WS Lite</div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#166534' }}>
              <li>✓ AI picks across 4 strategy buckets</li>
              <li>✓ You choose stocks + set allocations</li>
              <li>✓ Compete on live leaderboard</li>
              <li>✓ Full pick rationale + mentorship</li>
              <li>✓ Livestreams + Telegram alerts</li>
            </ul>
          </div>
          <div style={{ background: '#fef9f0', border: '1px solid #fde68a', borderRadius: 10, padding: '20px 24px' }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#92400e', marginBottom: 12 }}>Full Wealth Series (Atlas / Titan / Everest)</div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#78350f' }}>
              <li>✓ Everything in Lite, plus:</li>
              <li>✓ AI manages portfolios automatically</li>
              <li>✓ RIA executes trades on your behalf</li>
              <li>✓ 3–5 fully managed portfolios</li>
              <li>✓ 32× 1-on-1 mentorship sessions</li>
            </ul>
          </div>
        </div>
        <div style={{ marginTop: 16, textAlign: 'center' }}>
          <button onClick={() => navigate('/products/wealth-series')} style={{ background: 'none', border: '1px solid #e2e8f0', borderRadius: 8, padding: '10px 20px', fontSize: 13, fontWeight: 600, color: '#0f172a', cursor: 'pointer' }}>
            Compare all Wealth Series tiers →
          </button>
        </div>
      </div>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div className="ws-cta">
        <div className="ws-slabel" style={{ textAlign: 'center', color: '#94a3b8' }}>Get Started</div>
        <h2>Build a portfolio, compete on the leaderboard, and learn how the AI evaluates stocks.</h2>
        <p>Talk to our team about WS Lite — access, pricing, and what to expect from day one on the platform.</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="ws-cta-primary">Talk to Sales →</button>
          <button className="ws-cta-secondary" onClick={() => navigate('/products/wealth-series')}>View Full Tiers</button>
        </div>
      </div>

      {/* ── DISCLAIMER ───────────────────────────────────────────────────── */}
      <div className="ws-disclaimer">
        <strong>Important disclosures:</strong> Wealth Series Lite provides AI-generated stock pick recommendations for informational and educational purposes only.
        It does not constitute investment advice. You are solely responsible for any trades you place in your own brokerage account.
        AI stock picks are not guarantees of future performance. Past leaderboard performance is not indicative of future results.
        Ticker examples shown are for illustrative purposes based on historical platform mockups and may not reflect current AI picks.
        Consult a licensed financial adviser before making any investment decisions.
      </div>
    </div>
  )
}
