import { useNavigate } from 'react-router-dom'

const FEATURES = [
  {
    icon: '📈',
    title: 'Extended Options Flow History',
    desc: 'Go back further on any ticker to study the pattern before the move, not just the last few sessions. Spot recurring sweep signatures, block accumulation windows, and institutional rotation patterns that are invisible with limited history depth.',
  },
  {
    icon: '🔍',
    title: 'Broader Scanner Coverage',
    desc: 'The free tier caps scanner results. Emerald removes that cap, giving you more tickers, more screener presets, and deeper filter combinations. If a setup is forming in a mid-cap you\'ve never watched, the scanner will find it before you notice the chart move.',
  },
  {
    icon: '⚡',
    title: 'Priority Data Refresh',
    desc: 'Flow data and dark pool prints update at priority rates. The difference between standard and priority refresh isn\'t academic — when an unusual print occurs and you see it in real time vs 90 seconds later, you have a meaningfully different decision to make.',
  },
  {
    icon: '🤝',
    title: 'Trader Community Access',
    desc: 'Join a community of active traders using the same tools and data. Share flow reads, second-guess setups before committing, and calibrate your interpretation against traders who are reading the same signals you are, rather than a generic Reddit thread.',
  },
  {
    icon: '📊',
    title: 'Credit Spread Strategies',
    desc: 'Emerald adds structured credit spread strategies to your toolkit: defined-risk approaches that go beyond directional calls and puts. Bronco Anderson covers these live in every session, with real entries, exits, and adjustments shown on screen.',
  },
  {
    icon: '🔔',
    title: 'Real-Time Alerts via Telegram',
    desc: 'Emerald members receive trade alerts via Telegram with no inbox lag. Alerts include the ticker, strategy, entry context, and reasoning. Not just a direction, but a setup you can evaluate and act on.',
  },
]

const SESSIONS = [
  {
    title: 'Pre-Market Setup',
    body: 'Before the open, Bronco covers which tickers saw unusual overnight activity, what the dark pool prints are showing, and how he\'s framing the first 30 minutes of the session. You start the day with a plan, not a question mark.',
  },
  {
    title: 'Live Flow Narration',
    body: 'Bronco reads the options flow and scanner data out loud as it comes in during the session — calling out what\'s significant, what\'s noise, and why. You\'re not watching a pre-scripted lesson; you\'re watching live analysis unfold.',
  },
  {
    title: 'Credit Spread Trade Walkthroughs',
    body: 'When Bronco executes a credit spread, he walks through the entire logic on screen: why this ticker, why this expiry, how the strikes were chosen, what would invalidate the setup, and where the position exits. Real-time applied learning.',
  },
  {
    title: 'Live Q&A — Ask During the Session',
    body: 'Submit questions in the live chat during the session. Bronco responds directly to specific setups, specific tickers, specific entries. This is not moderated FAQ — it\'s a real two-way session.',
  },
]

const COMPARISON_ROWS = [
  ['Options flow access',        'Standard',   'Extended'],
  ['Flow history depth',         'Limited',    'Deep — full look-back'],
  ['Scanner coverage',           'Capped',     'Broad — full universe'],
  ['Data refresh rate',          'Standard',   'Priority'],
  ['Credit spread strategies',   '✗',          '✓'],
  ['Community access',           '✗',          '✓'],
  ['Analyst sessions',           'Partial',    'Daily — Bronco Anderson'],
]

const STEPS = [
  ['Contact our sales team', 'Emerald is a 2-year subscription. Our team walks you through what\'s included, confirms fit, and handles setup. No automated checkout — every Emerald member is onboarded personally.'],
  ['Platform walkthrough', 'A guided setup call where we configure your scanner presets, alert thresholds, and flow filters to match your trading style. You don\'t start cold.'],
  ['Join your first live session with Bronco', 'Emerald sessions run every trading day. From day one, you\'re watching Bronco Anderson read real flow in real time — with the context from your onboarding walkthrough behind you.'],
  ['Set up Telegram alerts', 'Connect your Telegram account to receive real-time flow-based alerts. Delivery is near-instant — no inbox lag, no missed entries from delayed notification systems.'],
  ['Build your edge over time', 'The deeper history and broader scanner coverage aren\'t features you exhaust in a week. The longer you use Emerald, the more patterns you\'ll have seen — and the sharper your edge becomes.'],
]

const FAQ = [
  {
    q: 'What does Emerald include that the free tier doesn\'t?',
    a: 'Extended options flow history, broader scanner coverage (more tickers, more presets, no result caps), priority data refresh rates, credit spread strategies covered in daily sessions, and full community access. The daily live sessions with Bronco Anderson are available to Emerald members — not the free tier.',
  },
  {
    q: 'Who is Bronco Anderson?',
    a: 'Bronco Anderson is the lead analyst for Options Academy and Emerald sessions. He hosts a live session every trading day covering real options flow, market conditions as they develop, and credit spread strategy walkthroughs. He\'s not presenting slides — he\'s reading the market live alongside you.',
  },
  {
    q: 'Is Emerald options-specific?',
    a: 'Emerald is options-focused at its core — it\'s designed for traders who are actively using options (or learning to) and want deeper platform access, better data depth, and live credit spread sessions. If you\'re looking for a broader market foundation that covers equities, macro, and risk management, Platinum may be a better fit.',
  },
  {
    q: 'What\'s the difference between Emerald and Options Academy?',
    a: 'Options Academy is the structured curriculum entry point — five progressive tracks, daily live sessions, and trade alerts at $9.95/month. Emerald builds on that foundation with deeper platform access, extended flow history, priority refresh, credit spread strategies, and community. Emerald members typically move there after completing Options Academy or when they\'re ready to trade with more data depth.',
  },
  {
    q: 'What\'s the difference between Emerald and Platinum?',
    a: 'Emerald is options-specific — it extends your data tools and adds credit spread strategies. Platinum is the broader platform access tier: every module included, Eric Armenteros\'s daily live session covering options flow, 0-DTE, dark pool reads, and market structure, and premium onboarding. Platinum is the step up from Emerald when you want full platform access and a different analyst focus.',
  },
  {
    q: 'Does Emerald include the AI Options Alerts product?',
    a: 'No. AI Options Alerts (Neural) is a separate product that delivers complete trade structures (entry, take profit, stop loss) via Telegram. Emerald gives you access to the platform and community for self-directed trading. They serve different needs and can be used together.',
  },
  {
    q: 'How is Emerald priced?',
    a: 'Emerald is available as a 2-year subscription. Pricing is handled through our sales team — contact us and we\'ll walk you through the details.',
  },
]

export default function Emerald() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="dp-hero" style={{ background: 'linear-gradient(135deg,#064e3b 0%,#065f46 55%,#047857 100%)' }}>
        <div className="dp-hero-eyebrow">⚡ Extended Platform Access · 2-Year Subscription</div>
        <h1>The Free Tier Shows You the Signal. Emerald Gives You the Depth to Act on It.</h1>
        <p className="dp-hero-sub">
          Extended options flow history, broader scanner coverage, priority data refresh, credit spread strategies
          covered live every day, and access to a community of traders using the same tools. Not a beginner product
          and a meaningful step up for active traders who've already outgrown their current data access.
        </p>
        <div className="dp-hero-stats">
          <div className="dp-hs">
            <span className="dp-hs-val g">Daily</span>
            <span className="dp-hs-label">Live sessions with Bronco Anderson</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">Priority</span>
            <span className="dp-hs-label">Data refresh rate</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">Deeper</span>
            <span className="dp-hs-label">Flow history depth</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">Broader</span>
            <span className="dp-hs-label">Scanner coverage</span>
          </div>
        </div>
      </div>

      {/* ── 1. THE PROBLEM ───────────────────────────────────────────────── */}
      <div className="dp-problem">
        <h3>Where the free tier stops working for you</h3>
        <ul>
          <li><strong>You can't look back far enough.</strong> Flow history is limited on the free tier. You see the last few sessions — but the pattern that matters formed three weeks ago. Without that context, you're reading the last line of a paragraph.</li>
          <li><strong>Scanner results are capped.</strong> When the screener stops showing results mid-list, you're not seeing the full universe of setups that are forming right now. The one you miss could be the one that moves.</li>
          <li><strong>Data refresh lags.</strong> The difference between standard and priority refresh on a fast-moving print is measurable in trades. By the time your screen updates, the entry has already moved.</li>
          <li><strong>Credit spread strategies are inaccessible.</strong> The free tier doesn't include the credit spread content — bull put spreads, bear call spreads, iron condors. Defined-risk strategies that professional traders use daily.</li>
          <li><strong>You're calibrating alone.</strong> No community means every flow read you make, you make without a second opinion. Other traders using the same data can help you tell the difference between a real signal and noise.</li>
          <li><strong>No daily live market sessions.</strong> Watching an experienced analyst read real flow in real time is fundamentally different from reviewing a recorded lesson after the market closes. Emerald gives you that — every trading day.</li>
        </ul>
      </div>

      {/* ── 2. WHAT EMERALD UNLOCKS ───────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">What Emerald Adds</div>
        <h2>Every constraint on the free tier, addressed.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          Emerald is a 2-year subscription designed for active options traders who want to work with real
          data depth — not capped, delayed, or filtered results. Each feature below was built in response
          to a specific limitation that traders hit on the free tier.
        </p>
        <div className="dp-feat-grid">
          {FEATURES.map(({ icon, title, desc }) => (
            <div className="dp-feat-card" key={title}>
              <div className="dp-feat-icon">{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 3. PLATFORM COMPARISON ───────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Platform Comparison</div>
        <h2>Free tier vs Emerald — what actually changes.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 24, lineHeight: 1.7 }}>
          The table below shows every meaningful difference. The goal isn't to upsell you —
          it's to give you an honest read on whether the upgrade solves the specific limitations you're hitting.
        </p>
        <div style={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 10, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Feature', 'Free Tier', 'Emerald'].map((h, i) => (
                  <th key={h} style={{ padding: '12px 14px', textAlign: i === 0 ? 'left' : 'center', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.7px', color: i === 2 ? '#065f46' : '#64748b', borderBottom: '1px solid #e2e8f0' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map(([feat, free, emerald], i) => (
                <tr key={feat}>
                  <td style={{ padding: '12px 14px', borderBottom: i < COMPARISON_ROWS.length - 1 ? '1px solid #e2e8f0' : 'none', color: '#1e293b', fontWeight: 500 }}>{feat}</td>
                  <td style={{ padding: '12px 14px', borderBottom: i < COMPARISON_ROWS.length - 1 ? '1px solid #e2e8f0' : 'none', textAlign: 'center', color: free === '✗' ? '#b91c1c' : '#64748b' }}>{free}</td>
                  <td style={{ padding: '12px 14px', borderBottom: i < COMPARISON_ROWS.length - 1 ? '1px solid #e2e8f0' : 'none', textAlign: 'center', color: '#065f46', fontWeight: 600 }}>{emerald}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 4. LIVE SESSIONS ─────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Daily Live Sessions</div>
        <h2>Bronco Anderson — live every trading day.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          Bronco Anderson leads all Emerald live sessions. Every trading day, he covers real market conditions
          as they unfold — not a slide deck, not a replay, not a recorded lesson. You watch him read live
          flow data and walk through credit spread setups in the same market environment you're trading.
        </p>
        <div className="dp-dark-band">
          <div className="dp-band-label">
            <span className="dp-live-dot" /> Live Every Trading Day
          </div>
          <div className="dp-band-val">Daily Emerald Session with Bronco Anderson</div>
          <div className="dp-band-sub">
            Real flow reads, credit spread walkthroughs, and live Q&A — every market day.
          </div>
        </div>
        <div style={{ marginTop: 28 }}>
          <div className="dp-rows">
            {SESSIONS.map(({ title, body }) => (
              <div className="dp-row" key={title}>
                <strong>{title}</strong>
                <span>{body}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 5. CREDIT SPREAD STRATEGIES ──────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Credit Spread Strategies</div>
        <h2>Defined-risk. Professional structures. Taught live, not in theory.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          Credit spreads are how professional options traders control risk while generating income — bull put spreads,
          bear call spreads, iron condors, and their variations. These are not beginner concepts, but they're also
          not inaccessible. Emerald builds them into the curriculum through live daily sessions, not a theoretical module
          you watch once and never revisit.
        </p>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>Bull Put Spread</strong>
            <span>A credit-generating strategy that profits when a stock stays above a defined level. Bronco walks through entry selection, strike choice relative to support levels, and how to manage the position if the underlying approaches the short strike.</span>
          </div>
          <div className="dp-row">
            <strong>Bear Call Spread</strong>
            <span>Captures premium when a stock stays below resistance. Bronco covers how to read options flow to confirm directional bias before entering a bear call, and how to time entry relative to IV levels.</span>
          </div>
          <div className="dp-row">
            <strong>Iron Condor</strong>
            <span>Profits from range-bound stocks — combining a bull put and bear call spread to collect premium from both sides. One of the most widely used income strategies among professional traders, covered live with real position sizing in Emerald sessions.</span>
          </div>
          <div className="dp-row">
            <strong>Position Management</strong>
            <span>Credit spreads require active management when price approaches a strike. Bronco covers when to hold, when to roll, when to close for a partial loss, and how to think about the risk/reward of each choice — in real conditions, not hypothetical examples.</span>
          </div>
        </div>
        <div className="dp-callout" style={{ marginTop: 24 }}>
          <strong>Why credit spreads matter:</strong> Most traders start with directional calls and puts. Credit spreads let you generate income on range-bound stocks, reduce cost basis on existing positions, and structure risk in ways that pure directional trades don't allow. Emerald covers that transition inside the daily live session, not behind a separate course.
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 6. COMMUNITY ─────────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Trader Community</div>
        <h2>Trade with context. Not in isolation.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          Most traders make every decision alone — no second opinion, no sanity check, no one to ask when
          the flow data looks ambiguous. Emerald's community access connects you with active traders using
          the same tools and data in real time.
        </p>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>Flow read calibration</strong>
            <span>When you see an unusual print and aren't sure if it's institutional accumulation or noise, the community is reading the same data. A second read from someone using the same platform often clarifies what a solo interpretation would miss.</span>
          </div>
          <div className="dp-row">
            <strong>Setup sharing before entry</strong>
            <span>Share setups you're watching before committing. The community provides a filter that removes confirmation bias — people who don't have your positions will give you an honest read on whether the setup is as clean as you think it is.</span>
          </div>
          <div className="dp-row">
            <strong>Real-time ticker discussion</strong>
            <span>Intraday discussion of live tickers as flow comes in. Not after-the-fact commentary — active conversation during the session about what the data is showing right now and what it implies for the next hour.</span>
          </div>
          <div className="dp-row">
            <strong>Moderated, focused, high-signal</strong>
            <span>Not a generic Discord with 50 unrelated conversations. Emerald's community is focused on the platform data — flow reads, scanner hits, trade setups. Moderated to keep signal quality high.</span>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 7. WHO IT'S FOR ──────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Who It's For</div>
        <h2>Emerald is for traders who've outgrown their current setup.</h2>
        <div className="dp-callout">
          <strong>Emerald is the right step</strong> if you're actively trading options, using the platform daily, and running into the ceiling of what the free tier gives you — whether that's flow history depth, scanner coverage, data refresh speed, or missing the credit spread layer of the strategy toolkit.
        </div>
        <div style={{ marginTop: 24 }}>
          <div className="dp-rows">
            <div className="dp-row">
              <strong>Active options traders</strong>
              <span>You're using options regularly and want more data depth to support better decisions — not just more ideas, but a clearer picture of the setups you're already watching. Extended flow history is the core upgrade here.</span>
            </div>
            <div className="dp-row">
              <strong>Directional traders expanding to income strategies</strong>
              <span>You've been trading long calls and puts and want to add credit spreads — defined-risk income strategies — to your approach. Bronco Anderson teaches these live every day in Emerald sessions.</span>
            </div>
            <div className="dp-row">
              <strong>Scanner-intensive traders</strong>
              <span>If you're running screeners and constantly hitting the results cap, you're not seeing the full universe of setups. Emerald's broader scanner coverage removes that ceiling.</span>
            </div>
            <div className="dp-row">
              <strong>Traders who want community calibration</strong>
              <span>If you want to sanity-check your flow reads against other traders using the same data before you commit to a position, Emerald's community access is exactly that infrastructure.</span>
            </div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 8. HOW IT WORKS ──────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">How It Works</div>
        <h2>From contact to first live session in a few steps.</h2>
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

      {/* ── 9. WHERE EMERALD SITS IN THE STACK ───────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">The Upgrade Path</div>
        <h2>Every level builds on the last. Emerald is the options depth tier.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          TradeAlgo's product stack is designed so each level adds something meaningful on top of the previous one.
          You don't need to start at the top — you start where you are and step up when you're ready.
        </p>
        <div className="aoa-upgrade-row">
          <div className="aoa-upgrade-card" onClick={() => navigate('/products/options-academy')} style={{ cursor: 'pointer' }}>
            <div className="aoa-upgrade-badge">Entry point</div>
            <div className="aoa-upgrade-name">Options Academy</div>
            <div className="aoa-upgrade-desc">Structured curriculum. 5 tracks. Daily live sessions with Bronco. $9.95/month.</div>
          </div>
          <div className="aoa-upgrade-arrow">→</div>
          <div className="aoa-upgrade-card aoa-upgrade-active">
            <div className="aoa-upgrade-badge">You are here</div>
            <div className="aoa-upgrade-name">Emerald</div>
            <div className="aoa-upgrade-desc">Extended flow, broader scanner, priority refresh, credit spreads, community.</div>
          </div>
          <div className="aoa-upgrade-arrow">→</div>
          <div className="aoa-upgrade-card" onClick={() => navigate('/products/platinum')} style={{ cursor: 'pointer' }}>
            <div className="aoa-upgrade-badge aoa-badge-top">Step up</div>
            <div className="aoa-upgrade-name">Platinum</div>
            <div className="aoa-upgrade-desc">Full platform included. Eric Armenteros live Mon–Fri 9:30 AM ET. Broad market foundation.</div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 10. FAQ ──────────────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Common Questions</div>
        <h2>Frequently asked about Emerald.</h2>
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
        <h3>Deeper data. Daily live sessions. Credit spreads. Community.</h3>
        <p>Talk to our team — we'll walk you through what Emerald includes and whether it's the right next step for where you are.</p>
        <div className="dp-cta-row">
          <button className="dp-btn-primary">Talk to Sales →</button>
          <button className="dp-btn-secondary" onClick={() => navigate('/products/options-academy')}>Start with Options Academy</button>
        </div>
      </div>

      {/* ── DISCLAIMER ───────────────────────────────────────────────────── */}
      <div style={{ padding: '32px 0 16px', borderTop: '1px solid #1e293b', marginTop: 8 }}>
        <p style={{ color: '#475569', fontSize: 12, lineHeight: 1.8, maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <strong style={{ color: '#64748b' }}>Important disclaimer:</strong> Emerald is an educational and market data product — it does not provide personalised financial advice. Trade alerts and analyst commentary are for informational and educational purposes only. Options trading involves substantial risk of loss and is not suitable for all investors. Past performance is not indicative of future results. Always consult a licensed financial advisor before making investment decisions.
        </p>
      </div>
    </div>
  )
}
