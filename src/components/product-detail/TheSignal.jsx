import { useNavigate } from 'react-router-dom'

// TODO: replace href values with live beehiiv checkout links when tiers go live
const TIERS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    tagline: 'The scoreboard from across the room',
    badge: null,
    cta: 'Subscribe Free →',
    href: 'https://thesignalbycai.beehiiv.com/subscribe',
    featured: false,
    features: [
      { label: 'Daily P&L summary (all 5 portfolios)',     unlocked: true },
      { label: 'One portfolio spotlight per issue',         unlocked: true },
      { label: 'Weekly AI market commentary',              unlocked: true },
      { label: 'Market regime call (risk-on / risk-off)',  unlocked: true },
      { label: 'Full trade history (past buys/sells)',     unlocked: false },
      { label: 'Current positions held',                   unlocked: false },
      { label: 'Real-time SMS trade alerts',               unlocked: false },
      { label: 'Exact position sizing',                    unlocked: false },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$149',
    period: '/year',
    tagline: 'The full trade history — what was bought, sold, and when',
    badge: null,
    cta: 'Get Premium →',
    href: 'https://thesignalbycai.beehiiv.com/upgrade?tier=premium',
    featured: false,
    features: [
      { label: 'Everything in Free',                             unlocked: true },
      { label: 'Full trade log across all 5 portfolios',         unlocked: true },
      { label: 'Trade history: past buys/sells with timing',     unlocked: true },
      { label: 'Weekly performance recap with full data',        unlocked: true },
      { label: 'Current positions held',                         unlocked: false },
      { label: 'Real-time SMS trade alerts',                     unlocked: false },
      { label: 'Exact position sizing',                          unlocked: false },
      { label: 'Options overlay data',                           unlocked: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$499',
    period: '/year',
    tagline: "Every stock the AI holds right now + real-time alerts",
    badge: 'Most Popular',
    cta: 'Get Pro →',
    href: 'https://thesignalbycai.beehiiv.com/upgrade?tier=pro',
    featured: true,
    features: [
      { label: 'Everything in Premium',                          unlocked: true },
      { label: 'Current positions across all 5 portfolios',      unlocked: true },
      { label: 'Real-time SMS trade alerts (2–5/day)',            unlocked: true },
      { label: 'Options education content',                      unlocked: true },
      { label: 'Exact position sizing',                          unlocked: false },
      { label: 'Options overlay data',                           unlocked: false },
      { label: 'Weekly video briefing',                          unlocked: false },
      { label: 'Priority analyst access',                        unlocked: false },
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    price: '$2,500',
    period: '/year',
    tagline: 'Exact position sizing — enough to mirror the AI precisely',
    badge: null,
    cta: 'Get Elite →',
    href: 'https://thesignalbycai.beehiiv.com/upgrade?tier=elite',
    featured: false,
    features: [
      { label: 'Everything in Pro',                                      unlocked: true },
      { label: 'Exact position sizing (dollar allocation)',              unlocked: true },
      { label: 'Options overlay data',                                   unlocked: true },
      { label: 'Weekly video briefing of all positions',                 unlocked: true },
      { label: 'Priority analyst access & Q&A',                         unlocked: true },
      { label: 'Personalized portfolio analysis PDF',                    unlocked: true },
      { label: 'Mirror every AI decision precisely',                     unlocked: true },
      { label: 'Performance-triggered upgrade to Managed',              unlocked: true },
    ],
  },
]

export default function TheSignal() {
  const navigate = useNavigate()

  return (
    <div className="page dp-page">
      <div className="dp-back" onClick={() => navigate('/products')}>← All Products</div>

      {/* Header */}
      <div className="dp-header">
        <div className="dp-badge dp-badge-signal">The Signal</div>
        <h1 className="dp-title">The Signal — by Cai</h1>
        <p className="dp-subtitle">
          Every morning at 6:30 AM ET, Cai analyzes 50 billion events across dark pools, options flow,
          and 250+ data sources, then surfaces what's actually worth your attention. Free to start,
          with paid tiers that give you more of Cai's data as you go.
        </p>
        <div className="dp-stats">
          <div className="dp-stat"><div className="dp-stat-val">2M+</div><div className="dp-stat-label">Subscribers</div></div>
          <div className="dp-stat"><div className="dp-stat-val">6:30 AM</div><div className="dp-stat-label">Daily ET</div></div>
          <div className="dp-stat"><div className="dp-stat-val">5</div><div className="dp-stat-label">Real AI Portfolios</div></div>
          <div className="dp-stat"><div className="dp-stat-val">100%</div><div className="dp-stat-label">Transparent</div></div>
        </div>
      </div>

      {/* What's in every issue */}
      <div className="dp-section">
        <div className="dp-section-label">Every Issue Includes</div>
        <div className="dp-features-grid">
          {[
            { icon: '🎯', title: 'Market Regime Call', desc: 'Risk-on, risk-off, or transition — one clear read from Cai before the bell. Based on dark pool flow, options sentiment, and macro signals.' },
            { icon: '💼', title: '5 Real AI Portfolios', desc: 'Atlas, Titan, Everest, and two more — running real capital. Every trade, every P&L, every rebalance explained. No hypotheticals.' },
            { icon: '⚡', title: 'Top Trade Ideas', desc: 'Specific setups from options flow, unusual volume, and AI conviction scores. Not vague commentary — real tickers with reasoning.' },
            { icon: '🌊', title: 'Dark Pool Signals', desc: 'Block prints, institutional accumulation patterns, and flow deviations that show up before price moves. The data most traders never see.' },
          ].map(f => (
            <div className="dp-feature-card" key={f.title}>
              <div className="dp-feature-icon">{f.icon}</div>
              <div className="dp-feature-title">{f.title}</div>
              <div className="dp-feature-desc">{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Sample Edition */}
      <div className="dp-section">
        <div className="dp-section-label">See What You'll Get</div>
        <h2 className="dp-section-title">A Real Edition of The Signal</h2>
        <p className="dp-section-desc">Here's what landed in 2M+ inboxes this morning.</p>
        <div className="sample-wrapper">
          <div className="sample-email">
            <div className="sample-email-header">
              <div className="from">📡 The Signal — by Cai</div>
              <div className="date">Monday, Mar 10, 2026 · 6:30 AM ET</div>
            </div>
            <div className="sample-email-body">
              <div className="regime">🟢 RISK-ON — Institutional accumulation accelerating</div>
              <h4>AMD +5.3% on Dark Pool Block Buys — Smart Money Front-Running Earnings?</h4>
              <p>Three separate dark pool prints over $50M hit AMD between 2:30-3:15 PM Friday. This pattern — clustered blocks ahead of catalyst — has preceded a positive move 73% of the time over the last 18 months.</p>
              <div className="sample-positions">
                <h5>Portfolio Snapshot — Atlas Growth</h5>
                <div className="position-row"><span>NVDA</span><span className="position-return">+12.4%</span></div>
                <div className="position-row"><span>AMD</span><span className="position-return">+8.7%</span></div>
                <div className="position-row"><span>GOOGL</span><span className="position-return">+5.2%</span></div>
                <div className="position-row"><span>TSLA</span><span className="position-return neg">-2.1%</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="sample-tease">
          <strong>Also inside:</strong> Three Things (oil, PCE, buybacks) · Sector rotation breakdown ·
          Portfolio scoreboard (Everest highlight vs S&P) · The Number (18 trading days) · Tomorrow's Signal watchlist
        </div>
        <div className="sample-cta">
          <a href="https://thesignalbycai.beehiiv.com/subscribe" target="_blank" rel="noopener noreferrer" className="btn">
            Get This Every Morning — Subscribe Free →
          </a>
        </div>
      </div>

      {/* Tiers */}
      <div className="dp-section">
        <div className="dp-section-label">Choose Your Tier</div>
        <h2 className="dp-section-title">How Deep Do You Want to Go?</h2>
        <p className="dp-section-desc">
          All tiers follow the same 5 AI portfolios running real capital.
          The difference is how much of Cai's data you see.
        </p>

        <div className="nt-grid">
          {TIERS.map(tier => (
            <div key={tier.id} className={`nt-card${tier.featured ? ' nt-card-featured' : ''}`}>
              {tier.badge && <div className="nt-badge">{tier.badge}</div>}
              <div className="nt-tier-name">{tier.name}</div>
              <div className="nt-price">
                <span className="nt-price-amount">{tier.price}</span>
                <span className="nt-price-period">{tier.period}</span>
              </div>
              <div className="nt-tagline">"{tier.tagline}"</div>
              <ul className="nt-features">
                {tier.features.map(f => (
                  <li key={f.label} className={`nt-feature${f.unlocked ? '' : ' nt-feature-locked'}`}>
                    <span className="nt-feature-icon">{f.unlocked ? '✓' : '–'}</span>
                    {f.label}
                  </li>
                ))}
              </ul>
              <a href={tier.href} target="_blank" rel="noopener noreferrer"
                className={`nt-cta ${tier.featured ? 'nt-cta-pro' : tier.id === 'free' ? 'nt-cta-free' : 'nt-cta-waitlist'}`}>
                {tier.cta}
              </a>
            </div>
          ))}
        </div>

        <p className="dp-tier-footnote">
          Paid tiers are in early access — pricing may change before general launch.
          Want Cai to manage your money directly?{' '}
          <button className="dp-inline-link" onClick={() => navigate('/products/wealth-series')}>
            Explore Wealth Series →
          </button>
        </p>
      </div>

      {/* Upgrade path */}
      <div className="dp-section">
        <div className="dp-section-label">The Natural Path</div>
        <div className="dp-upgrade-path">
          <div className="dp-upgrade-step">
            <div className="dp-upgrade-num">1</div>
            <div><strong>Start Free</strong><br /><span>Get the daily signal. See the portfolios. Build context.</span></div>
          </div>
          <div className="dp-upgrade-arrow">→</div>
          <div className="dp-upgrade-step">
            <div className="dp-upgrade-num">2</div>
            <div><strong>Go Pro</strong><br /><span>See current positions and get SMS alerts when Cai acts.</span></div>
          </div>
          <div className="dp-upgrade-arrow">→</div>
          <div className="dp-upgrade-step">
            <div className="dp-upgrade-num">3</div>
            <div><strong>Mirror or Delegate</strong><br /><span>Elite lets you mirror exactly. Wealth Series lets Cai manage it for you.</span></div>
          </div>
        </div>
      </div>

    </div>
  )
}
