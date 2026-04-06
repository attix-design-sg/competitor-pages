import { useNavigate } from 'react-router-dom'

const CURRICULUM = [
  {
    track: 'Fundamentals',
    color: '#4a9eff',
    topics: [
      'Intro to Options',
      'Basic Strategies',
      'Options Pricing',
      'Options Trading Risks',
      'Basic Technical Analysis',
      'Fundamental Analysis',
      'Trading Tools & Platforms',
      'Trading Psychology',
      'Building Trading Plans',
      'Putting It Together',
    ],
  },
  {
    track: 'Intermediate',
    color: '#7c3aed',
    topics: [
      'Order Entry for Options',
      'Options Greeks',
      'Mergers & Acquisitions',
      'Economic Events',
      'Volatility Trading',
      'Trading Psychology',
      'Portfolio Management',
      'Option Tweaks',
      'Synthetics',
      'Advanced Trading Tactics',
    ],
  },
  {
    track: 'LEAPS',
    color: '#059669',
    topics: [
      'Intro to LEAPS',
      'ETP LEAPS',
      'ETP LEAPS Plus',
      'Best Market for LEAPS',
    ],
  },
  {
    track: 'Cash Secured Puts',
    color: '#d97706',
    topics: [
      'Cash Secured Puts',
      'Benefits',
      'Risks & Safety Measures',
      'Enhanced Cash Secured Puts',
      'Tools for Trading',
    ],
  },
  {
    track: 'Advanced Applied Options',
    color: '#e11d48',
    topics: [
      'Moneyness',
      "The VIX's TA",
      'Advanced Trading Strategies Comparisons',
      'Sector Options Analysis TA',
      'Heuristics and Options Trading',
      'Building a Trading System',
      'Fair Price for an Option',
      'Trading Journals & Performance Metrics',
      'Advanced Options Indicators',
      'Advanced Options Scanning',
    ],
  },
]

const EBOOKS = [
  {
    title: 'Options Mastery System',
    desc: 'A structured framework for approaching options trades — from setup criteria to sizing and exit rules.',
  },
  {
    title: '2k to 83k',
    desc: 'A case study in compounding a small account using options strategies — covering the methodology, the trades, and the mindset.',
  },
  {
    title: 'Computer Trading for Retail Investors',
    desc: 'How algorithmic and systematic approaches work, and how retail traders can apply structure to their own process.',
  },
  {
    title: 'Hidden Power of Dark Pools',
    desc: 'What dark pool data reveals about institutional positioning — and how to read it alongside options flow.',
  },
]

const FAQS = [
  {
    q: 'Do I need any prior trading experience?',
    a: "No. The Fundamentals track starts from the very beginning — what an options contract is, how it works, and why it behaves the way it does. You can start with zero background and build from there. The five tracks are designed to take you from first principles to advanced strategies in a structured order.",
  },
  {
    q: "What's the difference between Options Academy and Emerald?",
    a: "Options Academy is the education layer: structured video courses, daily live sessions with Bronco Anderson, and real-time trade alerts. Emerald is the next step up in the TradeAlgo ecosystem — it adds access to credit spread strategies and deeper platform features. Options Academy members get a clear upgrade path to Emerald when they're ready.",
  },
  {
    q: 'How often are the live sessions?',
    a: "Every trading day. Bronco Anderson hosts a live session on each market day. These aren't pre-recorded replays — they're live, which means you can watch Bronco analyze real market conditions in real time and ask questions during the session.",
  },
  {
    q: 'Can I access the courses on mobile?',
    a: 'Yes. The course library and livestreams are accessible from any device with a browser. Note: autoplay between videos is an improvement currently in progress — you may need to manually navigate between lessons.',
  },
  {
    q: 'What happens if I want to upgrade to Emerald or Platinum?',
    a: 'Options Academy sits at the entry point of the TradeAlgo upgrade path. From there you can move to Emerald (2-year subscription), then Platinum (1-year, daily live market analysis), then Terminal (full data platform), then Wealth Series. Each step builds on the last. Your Options Academy subscription credit can be applied toward the upgrade.',
  },
  {
    q: 'Are the trade alerts real trades I should copy?',
    a: "Trade alerts show you what professional analysts are watching and acting on — with context. They are not personalised financial advice and are not instructions to copy. The goal is to show you real-world setups in real time so you can learn from actual trades, not hypothetical examples. Always apply your own judgment and risk management.",
  },
  {
    q: "What's included in the $10 e-books?",
    a: 'Each e-book is a standalone educational resource covering a specific topic in depth: the Options Mastery System, 2k to 83k (account-building case study), Computer Trading for Retail Investors, and Hidden Power of Dark Pools. They are add-ons to the main membership — not required, but designed to complement the curriculum.',
  },
]

export default function OptionsAcademy() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── Section 1: Hero ───────────────────────────────────────────── */}
      <div
        className="dp-hero"
        style={{ background: 'linear-gradient(135deg,#1a0533 0%,#2d1060 50%,#1a0d4a 100%)' }}
      >
        <div className="dp-hero-eyebrow">Options Education</div>
        <h1>From Zero to Advanced Options. Structured, Live, and Under $10 a Month.</h1>
        <p className="dp-hero-sub">
          Five progressive tracks. 30+ topics. Daily live sessions with a professional analyst.
          Real-time trade alerts. Structured to take you from reading about options to placing
          real trades with a clear framework behind each decision.
        </p>
        <div className="dp-hero-stats">
          <div className="dp-hs">
            <span className="dp-hs-val g">0.68%</span>
            <span className="dp-hs-label">Monthly churn (Feb 2025)</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">30+</span>
            <span className="dp-hs-label">Structured topics</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">$9.95</span>
            <span className="dp-hs-label">Per month</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">Daily</span>
            <span className="dp-hs-label">Live sessions</span>
          </div>
        </div>
      </div>

      {/* ── Section 2: The Problem ────────────────────────────────────── */}
      <div className="dp-problem">
        <h3>Why most options education fails traders</h3>
        <ul>
          <li>
            <strong>YouTube is fragmented with no clear progression.</strong> You watch a video
            on delta, then a video on iron condors, then a video on earnings plays — with no
            framework connecting them. You learn pieces but never build a complete picture.
          </li>
          <li>
            <strong>Courses teach theory but never show live market conditions.</strong> Knowing
            what theta means in a textbook is different from watching how an option's premium
            decays during a real session when volatility shifts.
          </li>
          <li>
            <strong>No trade alerts means no real-world anchoring.</strong> Theory without
            examples is abstract. Seeing what a professional analyst is actually trading — and
            why — is how conceptual knowledge becomes executable skill.
          </li>
          <li>
            <strong>Most platforms force you to learn in isolation.</strong> No community, no
            Q&amp;A, no one to ask when the market does something unexpected.
          </li>
          <li>
            <strong>Expensive 1-on-1 coaching ($200+/hr) is the only way to get real-time
            analyst access.</strong> Live access to an experienced analyst has historically
            required either a very expensive coaching program or a brokerage-embedded service
            that ties your education to your account.
          </li>
        </ul>
      </div>

      {/* ── Section 3: The Curriculum ─────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">The Curriculum</div>
        <h2>Five tracks. One clear progression.</h2>
        <p>
          Options Academy is built around five structured tracks that take you from first
          principles to advanced applied strategies. Each track has a defined scope — you can
          start at Fundamentals and work through in order, or jump to the track that matches
          your current level.
        </p>

        <div className="dp-modules">
          {CURRICULUM.map((track) => (
            <div className="dp-module" key={track.track}>
              <div
                className="dp-mod-tag"
                style={{ background: track.color + '22', color: track.color, borderColor: track.color + '44' }}
              >
                {track.track}
              </div>
              <div className="dp-rows" style={{ marginTop: 12 }}>
                {track.topics.map((topic) => (
                  <div className="dp-row" key={topic} style={{ padding: '8px 0' }}>
                    <span style={{ color: '#94a3b8', fontSize: 13 }}>→</span>
                    <span style={{ marginLeft: 10, fontSize: 14, color: '#cbd5e1' }}>{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 4: Screenshot Placeholder ────────────────────────── */}
      <div className="dp-section">
        <div
          style={{
            background: '#0a1628',
            borderRadius: 12,
            padding: '64px 24px',
            textAlign: 'center',
            marginBottom: 24,
            border: '1px solid #1e3a5f',
            color: '#4a9eff',
            fontSize: 13,
          }}
        >
          Options Academy Course Library — 5 Tracks View [Screenshot]
        </div>
      </div>

      {/* ── Section 5: Daily Live Sessions ───────────────────────────── */}
      <div
        className="dp-dark-band"
        style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '40px 32px' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
          <span className="dp-live-dot" />
          <span className="dp-band-label" style={{ color: '#4a9eff', fontWeight: 700, fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Live Every Trading Day
          </span>
        </div>
        <div className="dp-band-val" style={{ fontSize: 24, fontWeight: 700, color: '#f1f5f9', marginBottom: 6 }}>
          Daily live sessions hosted by Bronco Anderson
        </div>
        <div className="dp-band-sub" style={{ color: '#94a3b8', fontSize: 14, maxWidth: 640, lineHeight: 1.6, marginBottom: 24 }}>
          Bronco Anderson leads all Options Academy and Emerald livestreams. Every trading day,
          he covers live market conditions — not slides, not hypotheticals, but actual market
          analysis as it unfolds. Members can ask questions during the session and get answers
          in real time.
        </div>
        <div className="dp-rows">
          <div className="dp-row">
            <strong style={{ color: '#f1f5f9' }}>Pre-market setup</strong>
            <span style={{ color: '#94a3b8' }}>
              Before the open: key levels, expected volatility, and which setups Bronco is
              watching and why. Gives you a framework for the day before the market moves.
            </span>
          </div>
          <div className="dp-row">
            <strong style={{ color: '#f1f5f9' }}>Live options analysis</strong>
            <span style={{ color: '#94a3b8' }}>
              Real-time read of options flow, unusual activity, and technical levels as the
              session progresses. Not a replay — you're watching analysis happen live.
            </span>
          </div>
          <div className="dp-row">
            <strong style={{ color: '#f1f5f9' }}>Real trades explained in real time</strong>
            <span style={{ color: '#94a3b8' }}>
              When a trade alert goes out, Bronco walks through the reasoning: why this ticker,
              why this strike, what would invalidate the setup, where the exit is.
            </span>
          </div>
          <div className="dp-row">
            <strong style={{ color: '#f1f5f9' }}>Live Q&amp;A — ask during the session</strong>
            <span style={{ color: '#94a3b8' }}>
              Members can submit questions in the live chat during the session. Bronco addresses
              them directly — specific questions about specific setups, not generic answers.
            </span>
          </div>
        </div>
      </div>

      {/* ── Section 6: Real-Time Trade Alerts ────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Trade Alerts</div>
        <h2>See what professionals are acting on. In real time.</h2>
        <p>
          Options Academy members receive real-time trade alerts from professional analysts.
          Alerts are delivered via Telegram (integration in progress — Telegram delivery is
          live; platform-native notification improvements are ongoing). Each alert includes the
          ticker, the strategy, the entry context, and the reasoning — so you're not just seeing
          the trade, you're understanding it.
        </p>

        <div
          style={{
            background: '#0d1f35',
            border: '1px solid #1e3a5f',
            borderRadius: 10,
            padding: '20px 24px',
            marginTop: 24,
            maxWidth: 480,
          }}
        >
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: '#4a9eff',
              textTransform: 'uppercase',
              marginBottom: 14,
            }}
          >
            Example Alert Format — Not Financial Advice
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e3a5f', paddingBottom: 8 }}>
              <span style={{ color: '#64748b' }}>Ticker</span>
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>XYZ</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e3a5f', paddingBottom: 8 }}>
              <span style={{ color: '#64748b' }}>Strategy</span>
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>Call Debit Spread</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e3a5f', paddingBottom: 8 }}>
              <span style={{ color: '#64748b' }}>Expiry</span>
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>30–45 days out</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #1e3a5f', paddingBottom: 8 }}>
              <span style={{ color: '#64748b' }}>Entry context</span>
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>Breakout from consolidation</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#64748b' }}>Invalidation</span>
              <span style={{ color: '#f1f5f9', fontWeight: 600 }}>Close below support level</span>
            </div>
          </div>
          <div style={{ marginTop: 16, fontSize: 11, color: '#475569', fontStyle: 'italic' }}>
            This is an illustrative format only. Past alerts are not indicative of future
            results. Not personalised financial advice.
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 7: Screenshot Placeholder 2 ──────────────────────── */}
      <div className="dp-section">
        <div
          style={{
            background: '#0a1628',
            borderRadius: 12,
            padding: '64px 24px',
            textAlign: 'center',
            marginBottom: 24,
            border: '1px solid #1e3a5f',
            color: '#4a9eff',
            fontSize: 13,
          }}
        >
          Daily Livestream with Bronco Anderson [Screenshot]
        </div>
      </div>

      {/* ── Section 8: The Learning Path ─────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">The Learning Path</div>
        <h2>Options Academy is the starting point. Not the ceiling.</h2>
        <p>
          Every level of the TradeAlgo ecosystem builds on the one before it. Options Academy
          gives you the foundation. Each upgrade adds capability — more data, more strategies,
          more platform depth.
        </p>
        <div className="dp-steps">
          <div className="dp-step">
            <div className="dp-step-num">1</div>
            <div className="dp-step-body">
              <strong>Options Academy — $9.95/month</strong>
              <span>
                The full curriculum (5 tracks, 30+ topics), daily live sessions with Bronco
                Anderson, real-time trade alerts, live Q&amp;A. Your entry point.
              </span>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">2</div>
            <div className="dp-step-body">
              <strong>Emerald — 2-year subscription</strong>
              <span>
                Adds credit spread strategies, deeper platform features, and broader coverage.
                The next logical step after you've completed the Options Academy curriculum and
                want to expand your strategy toolkit.
              </span>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">3</div>
            <div className="dp-step-body">
              <strong>Platinum — 1-year subscription</strong>
              <span>
                Daily live market analysis at a higher level — broader market context, more
                advanced strategy discussions, and access to Platinum-tier analyst sessions.
              </span>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">4</div>
            <div className="dp-step-body">
              <strong>Terminal — full data platform</strong>
              <span>
                TradeAlgo's complete institutional-grade data platform. Dark pool data, options
                flow, AI scanners, real-time analytics. The full toolkit for independent traders
                who want to work with the same data as professionals.
              </span>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">5</div>
            <div className="dp-step-body">
              <strong>Wealth Series — AI-managed portfolios</strong>
              <span>
                For members who want a fully managed portfolio approach rather than active
                self-directed trading. AI-driven portfolio construction with human oversight.
              </span>
            </div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 9: e-Books ────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Add-Ons</div>
        <h2>e-Books — $10 each</h2>
        <p>
          Four standalone educational resources, available as low-cost add-ons to your
          membership. Each covers a specific topic in depth that complements the main
          curriculum.
        </p>
        <div className="dp-feat-grid">
          {EBOOKS.map((book) => (
            <div className="dp-feat" key={book.title}>
              <div className="dp-feat-icon">📖</div>
              <div className="dp-feat-title">{book.title}</div>
              <p style={{ fontSize: 13, color: '#94a3b8', margin: 0 }}>{book.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 10: Competitor Comparison ────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Competitive Landscape</div>
        <h2>How Options Academy compares</h2>
        <p>
          At $9.95/month, no comparable platform bundles a structured multi-track curriculum,
          daily live analyst sessions, and real-time trade alerts together.
        </p>
        <div
          style={{
            borderRadius: 10,
            overflow: 'hidden',
            border: '1px solid #1e3a5f',
            marginTop: 24,
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#0d1f35' }}>
                {[
                  'Platform',
                  'Structured Curriculum',
                  'Daily Live Sessions',
                  'Trade Alerts',
                  'Price / Month',
                  'Upgrade Path',
                ].map((h, i) => (
                  <th
                    key={h}
                    style={{
                      padding: '12px 14px',
                      textAlign: i === 0 ? 'left' : 'center',
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.07em',
                      color: '#64748b',
                      borderBottom: '1px solid #1e3a5f',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                {
                  name: 'Options Academy',
                  highlight: true,
                  curriculum: '✓',
                  live: '✓',
                  alerts: '✓',
                  price: '$9.95',
                  path: '✓',
                },
                {
                  name: 'Option Alpha',
                  highlight: false,
                  curriculum: '✓',
                  live: '✗',
                  alerts: '✗',
                  price: 'Free*',
                  path: '✗',
                },
                {
                  name: 'tastytrade',
                  highlight: false,
                  curriculum: '~',
                  live: '~',
                  alerts: '✗',
                  price: 'Free†',
                  path: '✗',
                },
                {
                  name: 'Market Rebellion',
                  highlight: false,
                  curriculum: '~',
                  live: '✓',
                  alerts: '✓',
                  price: '$29+',
                  path: '✗',
                },
                {
                  name: 'Investopedia Academy',
                  highlight: false,
                  curriculum: '✓',
                  live: '✗',
                  alerts: '✗',
                  price: '$17–$42‡',
                  path: '✗',
                },
              ].map((row, i) => (
                <tr
                  key={row.name}
                  style={{
                    background: row.highlight ? '#0d1f35' : i % 2 === 0 ? '#080f1a' : '#060d17',
                    borderLeft: row.highlight ? '3px solid #4a9eff' : '3px solid transparent',
                  }}
                >
                  <td
                    style={{
                      padding: '12px 14px',
                      color: row.highlight ? '#4a9eff' : '#cbd5e1',
                      fontWeight: row.highlight ? 700 : 400,
                      borderBottom: '1px solid #0f1f33',
                    }}
                  >
                    {row.name}
                    {row.highlight && (
                      <span
                        style={{
                          marginLeft: 8,
                          fontSize: 10,
                          background: '#4a9eff22',
                          color: '#4a9eff',
                          padding: '2px 6px',
                          borderRadius: 4,
                          fontWeight: 600,
                        }}
                      >
                        YOU ARE HERE
                      </span>
                    )}
                  </td>
                  {[row.curriculum, row.live, row.alerts, row.price, row.path].map((val, j) => (
                    <td
                      key={j}
                      style={{
                        padding: '12px 14px',
                        textAlign: 'center',
                        borderBottom: '1px solid #0f1f33',
                        color:
                          val === '✓'
                            ? '#4ade80'
                            : val === '✗'
                            ? '#f87171'
                            : val === '~'
                            ? '#fbbf24'
                            : row.highlight
                            ? '#4a9eff'
                            : '#94a3b8',
                        fontWeight: row.highlight ? 600 : 400,
                      }}
                    >
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p
          style={{
            fontSize: 11,
            color: '#475569',
            marginTop: 12,
            lineHeight: 1.6,
          }}
        >
          * Option Alpha is free but requires a Tradier or TradeStation brokerage account.
          No live sessions or direct alerts on the free tier. &nbsp;
          † tastytrade education is embedded in a brokerage platform ($1/contract to open). &nbsp;
          ‡ Investopedia Academy priced per course ($199–$499 one-time); monthly equivalent
          estimate shown. All competitor information sourced from public pricing pages. Subject
          to change. ✓ = available, ✗ = not available, ~ = partial or embedded in brokerage.
        </p>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 11: FAQ ───────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">FAQ</div>
        <h2>Common questions</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: 20 }}>
          {FAQS.map((item, i) => (
            <div
              key={i}
              style={{
                borderBottom: i < FAQS.length - 1 ? '1px solid #1e3a5f' : 'none',
                padding: '20px 0',
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  color: '#f1f5f9',
                  marginBottom: 8,
                  fontSize: 15,
                }}
              >
                {item.q}
              </div>
              <div
                style={{
                  color: '#94a3b8',
                  fontSize: 14,
                  lineHeight: 1.7,
                }}
              >
                {item.a}
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 12: Pricing ───────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Pricing</div>
        <h2>Two ways to access Options Academy</h2>
        <p>
          Same curriculum, same daily live sessions, same trade alerts — choose monthly
          flexibility or lock in lifetime access at a fixed cost.
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
            gap: 20,
            marginTop: 28,
          }}
        >
          {/* Monthly */}
          <div
            style={{
              background: '#0d1f35',
              border: '1px solid #1e3a5f',
              borderRadius: 12,
              padding: '28px 24px',
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#64748b',
                marginBottom: 12,
              }}
            >
              Monthly
            </div>
            <div
              style={{ fontSize: 36, fontWeight: 800, color: '#f1f5f9', marginBottom: 4 }}
            >
              $9.95
              <span style={{ fontSize: 16, fontWeight: 400, color: '#64748b' }}> /month</span>
            </div>
            <div style={{ fontSize: 13, color: '#64748b', marginBottom: 20 }}>
              $119.40 billed annually
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                fontSize: 13,
                color: '#94a3b8',
                marginBottom: 24,
              }}
            >
              {[
                'Full 5-track course library',
                'Daily live sessions with Bronco Anderson',
                'Real-time trade alerts',
                'Live Q&A access',
                'Cancel anytime',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#4ade80', marginTop: 1 }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="dp-btn-secondary" style={{ width: '100%' }}>
              Start Monthly
            </button>
          </div>

          {/* Lifetime */}
          <div
            style={{
              background: '#0d1f35',
              border: '2px solid #4a9eff',
              borderRadius: 12,
              padding: '28px 24px',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -12,
                left: 24,
                background: '#4a9eff',
                color: '#0a1628',
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '3px 10px',
                borderRadius: 20,
              }}
            >
              Best Value
            </div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#4a9eff',
                marginBottom: 12,
              }}
            >
              Lifetime
            </div>
            <div
              style={{ fontSize: 36, fontWeight: 800, color: '#f1f5f9', marginBottom: 4 }}
            >
              $299
              <span style={{ fontSize: 16, fontWeight: 400, color: '#64748b' }}> one-time</span>
            </div>
            <div style={{ fontSize: 13, color: '#64748b', marginBottom: 20 }}>
              Break-even vs monthly at ~2.5 years
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                fontSize: 13,
                color: '#94a3b8',
                marginBottom: 24,
              }}
            >
              {[
                'Everything in Monthly',
                'No recurring charges',
                'Access as long as the platform exists',
                'Future curriculum additions included',
                'Priority consideration for upgrade pricing',
              ].map((item) => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#4ade80', marginTop: 1 }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="dp-btn-primary" style={{ width: '100%' }}>
              Get Lifetime Access
            </button>
          </div>
        </div>

        <div
          style={{
            background: '#060d17',
            border: '1px solid #1e3a5f',
            borderRadius: 8,
            padding: '14px 18px',
            marginTop: 20,
            fontSize: 13,
            color: '#64748b',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span style={{ color: '#4a9eff' }}>ℹ</span>
          <span>
            Monthly membership runs $119.40/year. Lifetime is $299 — you break even in about
            2.5 years and pay nothing after that. Both tiers include identical features.
          </span>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 13: What's Not Included ──────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">What to Know</div>
        <h2>What Options Academy does not include</h2>
        <p>
          We'd rather be direct about limitations than have you discover them after signing up.
        </p>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>No personalised financial advice</strong>
            <span>
              Analyst commentary and trade alerts are educational and informational. They are
              not personalised recommendations for your portfolio. Always make your own
              assessment and consult a licensed financial advisor if needed.
            </span>
          </div>
          <div className="dp-row">
            <strong>No 1-on-1 mentorship</strong>
            <span>
              Live Q&amp;A happens during group sessions. If you want dedicated 1-on-1 coaching
              with a TradeAlgo analyst, that's covered by the Mentorship program — a separate
              offering.
            </span>
          </div>
          <div className="dp-row">
            <strong>Does not cover crypto or futures</strong>
            <span>
              Options Academy focuses on equity options. It does not cover cryptocurrency
              derivatives, commodity futures, or forex options.
            </span>
          </div>
          <div className="dp-row">
            <strong>No fully managed portfolios</strong>
            <span>
              Options Academy is a self-directed education product. If you want AI-driven
              portfolio management, that's the Wealth Series — at the top of the upgrade path.
            </span>
          </div>
          <div className="dp-row">
            <strong>Chat has had downtime</strong>
            <span>
              Live chat integration (Telegram-based) has experienced downtime periods.
              Improvements are in progress. This is a known issue, not hidden.
            </span>
          </div>
        </div>
      </div>

      {/* ── Section 13: Final CTA ─────────────────────────────────────── */}
      <div className="dp-cta">
        <h3>Start learning options the right way.</h3>
        <p>
          Five structured tracks. Taught live, every trading day. Starting at $9.95/month.
        </p>
        <div className="dp-cta-row">
          <button className="dp-btn-primary">Get Lifetime Access — $299</button>
          <button className="dp-btn-secondary">Start Monthly — $9.95</button>
        </div>
      </div>

      {/* ── Section 14: Compliance Disclaimer ────────────────────────── */}
      <div
        style={{
          borderTop: '1px solid #1e3a5f',
          padding: '24px 0 8px',
          fontSize: 11,
          color: '#475569',
          lineHeight: 1.7,
        }}
      >
        <strong style={{ color: '#64748b' }}>Disclaimer:</strong> Options Academy is an
        educational product. Content provided — including course materials, live sessions, and
        trade alerts — is for informational and educational purposes only and does not
        constitute personalised financial advice. Past performance is not indicative of future
        results. Options trading involves substantial risk of loss and is not suitable for
        all investors. You may lose more than your initial investment. Always consult a
        licensed financial advisor before making investment decisions. TradeAlgo does not
        manage client funds or provide discretionary investment advice.
      </div>
    </div>
  )
}
