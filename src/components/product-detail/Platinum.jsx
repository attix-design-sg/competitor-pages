import { useNavigate } from 'react-router-dom'

const MODULES = [
  ['Options Flow',        'Full sweep, block, and OI data across all tickers. No cap on history depth or filter combinations. Spot institutional urgency before price moves.'],
  ['Dark Pool Feed',      'Complete dark pool print tracking with percentage activity deviation from baseline. See when smart money is moving quietly — and by exactly how much.'],
  ['AI Scanner',         'Full 10,000+ ticker scan powered by TradeGPT. Every conviction-scored opportunity, Large/Mid/Small Cap filterable, across 1H/4H/1D timeframes.'],
  ['TradeGPT',           'Unlimited AI research queries with live data context. Ask the model about any ticker — it draws on live options flow, dark pool data, and price action to answer.'],
  ['Options Chain',       'Full chain view across all strikes and expiries, with live Greeks and open interest. Popular Contracts table with strike, price, volume, and ITM% in one place.'],
  ['Historical Darkflow', 'Replay any ticker\'s dark pool history. Study what the data looked like before previous major moves to build your own pattern recognition library.'],
  ['Trade Alerts',        'Custom threshold alerts via Telegram. Set your own triggers — no cap on alert count, delivered in near real-time from signal to notification.'],
  ['Community',          'Full TradeAlgo trader community access. Live flow discussion, setup sharing, and calibration against other traders using the same data.'],
  ['Priority Refresh',   'Fastest available data refresh rate across all modules. Every screen update reflects the most current market data, not a lagged feed.'],
]

const COURSES = [
  {
    icon: '📊',
    title: 'Fundamental Analysis',
    desc: 'Reading company financials, earnings quality, valuation frameworks, sector dynamics, and macroeconomic drivers. How to assess whether a stock\'s price reflects its underlying business reality — and how that informs options strategy selection.',
  },
  {
    icon: '📈',
    title: 'Technical Analysis',
    desc: 'Chart patterns, momentum indicators, trend identification, support and resistance, volume analysis, and entry/exit timing frameworks. The structural read of price action that complements options flow data in every live session.',
  },
  {
    icon: '🛡️',
    title: 'Risk Management',
    desc: 'Position sizing methodology, stop placement logic, portfolio construction, correlation management, and drawdown recovery frameworks. The discipline layer that separates traders who survive volatility from those who don\'t.',
  },
]

const STEPS = [
  ['Contact our team and confirm fit', 'Platinum is a 12-month subscription for serious, active traders. Our team walks you through what\'s included, what level of experience it\'s designed for, and whether it\'s the right step for where you are. No automated checkout.'],
  ['Dedicated setup and onboarding call', 'A 1-on-1 session to configure your workspace — scanner presets, alert thresholds, flow filters, and dark pool settings — to match your trading style and time horizon before you open the platform for the first time.'],
  ['Platform walkthrough: every module, in sequence', 'A guided tour of every module: how to read the options flow feed, how to interpret dark pool percentage deviations, how to use TradeGPT for research, and how each module connects to the others in a live trading workflow.'],
  ['First live session with Eric — with context', 'On your first morning, you\'ll watch Eric Armenteros read the market live with the benefit of your onboarding walkthrough behind you. You\'ll know what you\'re looking at and why it matters from session one.'],
  ['Priority support throughout your subscription', 'Platinum members have a direct support line — not a ticket queue. Questions about the platform, about specific setups, about how to interpret data — answered directly.'],
]

const FAQ = [
  {
    q: 'Who is Eric Armenteros?',
    a: 'Eric Armenteros is TradeAlgo\'s lead live session analyst for Platinum. He hosts a daily session every weekday from 9:30–10:30am ET — covering pre-market dark pool context, live options flow narration, 0-DTE setup identification, and market structure. He\'s also the analyst for the Everest tier Wealth Series weekly session. Eric specialises in reading options flow, dark pool prints, and 0-DTE mechanics in real time.',
  },
  {
    q: 'What\'s the difference between Platinum and Emerald?',
    a: 'Emerald is options-specific, covering extended flow history, credit spread strategies, broader scanner, priority refresh, and daily sessions with Bronco Anderson. Platinum is the full-platform access tier: every module at priority speed, Eric Armenteros\'s daily live session (broader market focus including market structure, 0-DTE, and pre-market context), and the three foundational courses covering Fundamental Analysis, Technical Analysis, and Risk Management. Platinum is designed for traders who want the complete analytical foundation alongside the data platform.',
  },
  {
    q: 'Is Platinum options-specific?',
    a: 'Platinum includes the options flow and dark pool data tools, but the curriculum is not options-specific. The three structured courses (Fundamental Analysis, Technical Analysis, and Risk Management) cover equities, macro, and general trading methodology. This makes Platinum more of a broad market analytical foundation than a pure options product. If you\'re looking specifically for options mechanics and credit spread strategies at a lower price point, Options Academy and Emerald may be a better starting point.',
  },
  {
    q: 'What does "full platform access" mean exactly?',
    a: 'Every module in the TradeAlgo platform — Options Flow, Dark Pool Feed, AI Scanner (full 10,000+ tickers), TradeGPT (unlimited), Options Chain, Historical Darkflow, Trade Alerts, Community access, and Priority Refresh — is included with no feature caps, no tier restrictions, and no "upgrade to unlock" prompts. Platinum is the complete platform.',
  },
  {
    q: 'What does Eric cover in the daily live session?',
    a: 'Eric opens at 9:30am ET every weekday with pre-market context: what the overnight dark pool flow is showing, which tickers saw unusual activity, and how he\'s framing the open. During the session, he reads the options flow and dark pool feed live, flags setups as they develop, explains the logic behind each one, and takes live Q&A. The session focuses on 0-DTE mechanics, dark pool print interpretation, and market structure. There is no pre-scripted commentary.',
  },
  {
    q: 'Can I place trades directly from the platform?',
    a: 'No. Platinum is a market intelligence and education platform. It gives you the data and analytical framework to make decisions, but does not execute trades. There is no brokerage integration. You use the platform to identify and structure your trades, then execute through your own brokerage account.',
  },
  {
    q: 'How does Platinum compare to a standalone course or coaching program?',
    a: 'A typical professional trading coach costs $200–$500/hour. Platinum gives you live daily analyst access for a full year — every weekday, during market hours, reading real data. The three structured courses are included. Full platform access is included. Priority support is included. The value isn\'t in any single session or module — it\'s in having all of it together, daily, over 12 months.',
  },
  {
    q: 'Is there a price listed for Platinum?',
    a: 'Platinum is priced through our sales team. Contact us and we\'ll walk you through the details — our team will confirm fit and provide full pricing information directly.',
  },
]

const COMPETITORS = [
  { name: 'Platinum',          live: '✓ Daily', courses: '3 structured', platform: 'Full', community: '✓', support: 'Priority', price: 'Contact Sales', highlight: true },
  { name: 'Emerald',           live: '✓ Daily', courses: 'Options focus', platform: 'Extended', community: '✓', support: 'Standard', price: 'Contact Sales', highlight: false },
  { name: 'Options Academy',   live: '✓ Daily', courses: '5 tracks', platform: 'Basic', community: '✗', support: 'Standard', price: '$9.95/mo', highlight: false },
  { name: 'Market Rebellion',  live: '✓ Some', courses: 'Partial', platform: '✗', community: '✓', support: 'Standard', price: '$29+/mo', highlight: false },
  { name: 'Investopedia Academy', live: '✗',  courses: '✓', platform: '✗', community: '✗', support: '✗', price: '$17–42/mo', highlight: false },
]

export default function Platinum() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="dp-hero" style={{ background: 'linear-gradient(135deg,#1c1917 0%,#292524 50%,#44403c 100%)' }}>
        <div className="dp-hero-eyebrow">
          <span className="dp-live-dot" /> Live Sessions Mon–Fri · Full Platform Access · 12-Month Subscription
        </div>
        <h1>Every platform feature included, with Eric Armenteros reading the market live every morning.</h1>
        <p className="dp-hero-sub">
          Platinum is the complete TradeAlgo access tier: every data module at priority speed, Eric Armenteros
          reading the market live alongside you from 9:30am ET every weekday, and three foundational courses
          covering Fundamental Analysis, Technical Analysis, and Risk Management. Not a recording. Not a replay.
          Live, during market hours, every day.
        </p>
        <div className="dp-hero-stats">
          <div className="dp-hs">
            <span className="dp-hs-val g">Daily</span>
            <span className="dp-hs-label">Live session Mon–Fri</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">9:30–10:30am ET</span>
            <span className="dp-hs-label">Eric Armenteros live</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">All</span>
            <span className="dp-hs-label">Platform modules unlocked</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">3</span>
            <span className="dp-hs-label">Structured courses included</span>
          </div>
        </div>
      </div>

      {/* ── 1. THE PROBLEM ───────────────────────────────────────────────── */}
      <div className="dp-problem">
        <h3>Why data alone isn't enough — and why most trading education doesn't help</h3>
        <ul>
          <li><strong>You can see the flow — but interpreting it in today's context takes experience.</strong> Knowing what an unusual sweep looks like in isolation is different from knowing whether it matters on a day when the broader market is pricing in a rate decision. That contextual judgment is what daily live sessions build over time.</li>
          <li><strong>Pre-recorded courses teach patterns from the past, not how to read right now.</strong> Video lessons are useful for building frameworks, but they can't show you what the options chain looks like at 9:35am on a volatile open. Only a live session can do that.</li>
          <li><strong>Most platforms give you data without analytical scaffolding.</strong> Flow feeds, dark pool prints, and AI scanners are tools. Without a foundational understanding of fundamental analysis, technical structure, and risk management, those tools produce noise, not edge.</li>
          <li><strong>The open is the hardest part of the trading day.</strong> 9:30–10:30am ET is when the majority of intraday opportunities — and mistakes — are made. Navigating it alone, with no context from overnight flow and no live analyst read, means you're making your biggest decisions with the least support.</li>
          <li><strong>Generic community advice is worse than no advice.</strong> Trading Discord servers and social media give you opinions from people who don't know your portfolio, your risk tolerance, or your timeframe. Platinum's community is moderated, data-focused, and populated by active traders using the same platform tools you are.</li>
        </ul>
      </div>

      {/* ── 2. DAILY LIVE SESSION ────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">The Daily Session</div>
        <h2>Eric Armenteros — live every morning, without exception.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          Eric Armenteros has been running the Platinum daily session and the Everest Wealth Series weekly livestream
          for the past 18 months. He specialises in options flow interpretation, dark pool print analysis, 0-DTE mechanics,
          and market structure. Every session is live — he's reading the same platform data you have access to, in real time,
          explaining exactly what he sees and why it matters for the next hour of trading.
        </p>
        <div className="dp-dark-band">
          <div className="dp-band-label">
            <span className="dp-live-dot" /> Daily Live Session
          </div>
          <div className="dp-band-val">Mon–Fri · 9:30–10:30am ET · Eric Armenteros</div>
          <div className="dp-band-sub">
            Pre-market dark pool context → live flow narration → 0-DTE setups → live Q&A. Every weekday. No exceptions.
          </div>
        </div>
        <div style={{ marginTop: 32 }}>
          <div className="dp-rows">
            <div className="dp-row">
              <strong>Pre-market dark pool context</strong>
              <span>Eric opens with what the overnight dark pool flow is showing — which tickers had unusual off-exchange activity, what the prints suggest directionally, and how to frame the first 30 minutes of the session. Before the bell, you have a read on where smart money was positioned overnight.</span>
            </div>
            <div className="dp-row">
              <strong>Live options flow narration</strong>
              <span>As the session progresses, Eric reads the flow feed out loud — explaining which sweeps are significant, what block prints of unusual size suggest, and which unusual volume signals are worth tracking. You see the data and hear the interpretation simultaneously.</span>
            </div>
            <div className="dp-row">
              <strong>0-DTE setup identification</strong>
              <span>Eric specialises in same-day expiry options — the highest-velocity, highest-risk/reward category. He walks through how he reads the options chain for 0-DTE setups: which strikes to watch, how to size relative to risk, and what would invalidate the setup within the session.</span>
            </div>
            <div className="dp-row">
              <strong>Market structure context</strong>
              <span>Every session includes a read of broader market structure — what the major indices are showing, where key technical levels sit, and how that context should frame individual ticker reads. Understanding why a flow print matters requires knowing what the broader market is doing around it.</span>
            </div>
            <div className="dp-row">
              <strong>Live Q&A during the session</strong>
              <span>Ask questions directly during the session — specific setups, specific tickers, specific entries. Eric responds in real time, not in a moderated queue. If you're watching the same data and have a different read, you can raise it live.</span>
            </div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 3. THREE COURSES ─────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Structured Courses</div>
        <h2>Three foundational courses. The analytical framework behind every trade.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          Platinum includes three structured courses that build the analytical scaffolding for using the platform
          data effectively. These aren't optional extras — they're how you develop the judgment to interpret
          what the flow, dark pool, and AI scanner are showing you.
        </p>
        <div className="dp-feat-grid">
          {COURSES.map(({ icon, title, desc }) => (
            <div className="dp-feat-card" key={title}>
              <div className="dp-feat-icon">{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
        <div className="dp-callout" style={{ marginTop: 24 }}>
          <strong>Why these three courses?</strong> Options flow tells you what institutions are doing. Technical analysis tells you where price is structurally. Fundamental analysis tells you whether price makes sense relative to the underlying business. Risk management tells you how much to commit. Together, they form the complete analytical framework that separates a data-informed decision from a guess.
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 4. FULL PLATFORM ─────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Full Platform Access</div>
        <h2>Every module. Nothing gated. Priority speed.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          Platinum is the only tier where every feature in the TradeAlgo platform is fully available, with no caps on results,
          no restricted history depth, and no slower refresh rates. This is the complete data environment.
        </p>
        <div className="dp-modules">
          {MODULES.map(([title, desc]) => (
            <div className="dp-module" key={title}>
              <span className="dp-mod-tag">Included</span>
              <h5>{title}</h5>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 5. ONBOARDING ────────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Onboarding</div>
        <h2>Set up properly before your first session.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          Platinum members don't open the platform cold. Every member receives a dedicated setup call,
          a guided platform walkthrough, and priority ongoing support — so the first morning you watch
          Eric live, you know exactly what you're looking at and why.
        </p>
        <div className="dp-steps">
          {STEPS.map(([title, desc], i) => (
            <div className="dp-step" key={i}>
              <div className="dp-step-num">{i + 1}</div>
              <div className="dp-step-body">
                <h5>{title}</h5>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 6. COMPETITOR COMPARISON ─────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">How Platinum Compares</div>
        <h2>Live daily analyst, full platform, and structured curriculum. Most products offer one.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 24, lineHeight: 1.7 }}>
          The platforms below serve overlapping purposes. The table reflects an honest comparison of
          what each includes — so you can assess where Platinum fits relative to alternatives.
        </p>
        <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #1e293b' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#1e293b' }}>
                {['Product', 'Live Analyst Sessions', 'Structured Courses', 'Full Data Platform', 'Community', 'Priority Support', 'Price'].map((h, i) => (
                  <th key={h} style={{ padding: '12px 14px', textAlign: i === 0 ? 'left' : 'center', color: '#e2e8f0', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', borderBottom: '1px solid #334155', whiteSpace: 'nowrap' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPETITORS.map((row, i) => (
                <tr key={row.name} style={{ background: row.highlight ? '#1c1917' : (i % 2 === 0 ? '#0a1628' : '#0c1a30') }}>
                  <td style={{ padding: '12px 14px', color: row.highlight ? '#d4a574' : '#cbd5e1', fontWeight: row.highlight ? 700 : 400, borderBottom: '1px solid #1e293b' }}>
                    {row.name}{row.highlight ? ' ✦' : ''}
                  </td>
                  {[row.live, row.courses, row.platform, row.community, row.support, row.price].map((val, j) => (
                    <td key={j} style={{ padding: '12px 14px', textAlign: 'center', color: val === '✓' || val.startsWith('✓') ? '#22c55e' : val === '✗' ? '#ef4444' : row.highlight ? '#d4a574' : '#94a3b8', fontWeight: row.highlight ? 600 : 400, borderBottom: '1px solid #1e293b' }}>
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: '#475569', fontSize: 12, marginTop: 12, lineHeight: 1.6 }}>
          Competitor data based on publicly available information as of early 2026. Subject to change.
        </p>
      </div>

      <hr className="dp-divider" />

      {/* ── 7. FAQ ───────────────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Common Questions</div>
        <h2>Frequently asked about Platinum.</h2>
        <div style={{ marginTop: 28 }}>
          {FAQ.map((item, i, arr) => (
            <div key={i} style={{ borderBottom: i < arr.length - 1 ? '1px solid #1e293b' : 'none', padding: '20px 0' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: 10, fontSize: 15 }}>{item.q}</div>
              <div style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: 14 }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div className="dp-cta">
        <h3>Full platform. Live analyst. Every morning. One subscription.</h3>
        <p>Talk to our team to review what Platinum includes — they'll confirm whether it's the right fit for your current level and trading style.</p>
        <div className="dp-cta-row">
          <button className="dp-btn-primary">Talk to Sales →</button>
          <button className="dp-btn-secondary" onClick={() => navigate('/products/emerald')}>Start with Emerald</button>
        </div>
      </div>

      {/* ── DISCLAIMER ───────────────────────────────────────────────────── */}
      <div style={{ padding: '32px 0 16px', borderTop: '1px solid #1e293b', marginTop: 8 }}>
        <p style={{ color: '#475569', fontSize: 12, lineHeight: 1.8, maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <strong style={{ color: '#64748b' }}>Important disclaimer:</strong> Platinum is a market data and education product — it does not provide personalised financial advice. Analyst commentary, course content, and trade alerts are for informational and educational purposes only. Options and equity trading involves substantial risk of loss and is not suitable for all investors. Past performance is not indicative of future results. Always consult a licensed financial advisor before making investment decisions. TradeAlgo is not a registered investment advisor.
        </p>
      </div>
    </div>
  )
}
