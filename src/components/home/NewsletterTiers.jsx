import { useNavigate } from 'react-router-dom'

// TODO: replace checkout hrefs with live beehiiv / payment links when tiers go live
const TIERS = [
  {
    id: 'free',
    name: 'Free',
    price: '$0',
    period: 'forever',
    tagline: 'The scoreboard from across the room',
    badge: null,
    cta: 'Subscribe Free →',
    ctaStyle: 'nt-cta-free',
    href: 'https://thesignalbycai.beehiiv.com/subscribe',
    features: [
      { label: 'Daily P&L summary (all 5 portfolios)', unlocked: true },
      { label: 'One portfolio spotlight per issue', unlocked: true },
      { label: 'Weekly AI market commentary', unlocked: true },
      { label: 'Market regime call (risk-on / risk-off)', unlocked: true },
      { label: 'Full trade history (past buys/sells)', unlocked: false },
      { label: 'Current positions held', unlocked: false },
      { label: 'Real-time SMS trade alerts', unlocked: false },
      { label: 'Exact position sizing', unlocked: false },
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
    ctaStyle: 'nt-cta-waitlist',
    href: 'https://thesignalbycai.beehiiv.com/upgrade?tier=premium',
    features: [
      { label: 'Everything in Free', unlocked: true },
      { label: 'Full trade log across all 5 portfolios', unlocked: true },
      { label: 'Trade history: past buys/sells with timing', unlocked: true },
      { label: 'Weekly performance recap with full data', unlocked: true },
      { label: 'Current positions held', unlocked: false },
      { label: 'Real-time SMS trade alerts', unlocked: false },
      { label: 'Exact position sizing', unlocked: false },
      { label: 'Options overlay data', unlocked: false },
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '$499',
    period: '/year',
    tagline: 'Every stock the AI holds right now + real-time alerts',
    badge: 'Most Popular',
    cta: 'Get Pro →',
    ctaStyle: 'nt-cta-pro',
    href: 'https://thesignalbycai.beehiiv.com/upgrade?tier=pro',
    features: [
      { label: 'Everything in Premium', unlocked: true },
      { label: 'Current positions across all 5 portfolios', unlocked: true },
      { label: 'Real-time SMS trade alerts (2–5/day)', unlocked: true },
      { label: 'Options education content', unlocked: true },
      { label: 'Exact position sizing', unlocked: false },
      { label: 'Options overlay data', unlocked: false },
      { label: 'Weekly video briefing', unlocked: false },
      { label: 'Priority analyst access', unlocked: false },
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
    ctaStyle: 'nt-cta-waitlist',
    href: 'https://thesignalbycai.beehiiv.com/upgrade?tier=elite',
    features: [
      { label: 'Everything in Pro', unlocked: true },
      { label: 'Exact position sizing (dollar allocation)', unlocked: true },
      { label: 'Options overlay data', unlocked: true },
      { label: 'Weekly video briefing of all positions', unlocked: true },
      { label: 'Priority analyst access & Q&A', unlocked: true },
      { label: 'Personalized portfolio analysis PDF', unlocked: true },
      { label: 'Mirror every AI decision precisely', unlocked: true },
      { label: 'Performance-triggered upgrade to Managed', unlocked: true },
    ],
  },
]

export default function NewsletterTiers() {
  const navigate = useNavigate()
  return (
    <section className="nt-section" id="newsletter-tiers">
      <div className="section-label">The Signal — Tiers</div>
      <h2>How Deep Do You Want to Go?</h2>
      <p className="nt-subtitle">
        All tiers follow the same 5 AI portfolios running real capital.
        The difference is how much of Cai's data you see.
      </p>

      <div className="nt-grid">
        {TIERS.map(tier => (
          <div key={tier.id} className={`nt-card${tier.id === 'pro' ? ' nt-card-featured' : ''}`}>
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
            <a href={tier.href} target="_blank" rel="noopener noreferrer" className={`nt-cta ${tier.ctaStyle}`}>{tier.cta}</a>
          </div>
        ))}
      </div>

      <div className="nt-quiz-banner">
        <div className="nt-quiz-banner-text">
          <span className="nt-quiz-banner-eyebrow">Not Sure Where to Start?</span>
          <span className="nt-quiz-banner-headline">Find your trading path in 2 minutes</span>
          <span className="nt-quiz-banner-sub">7 quick questions about your experience, goals, and risk tolerance — get a personalised product and tier recommendation.</span>
        </div>
        <div className="nt-quiz-banner-action">
          <button className="nt-quiz-banner-btn" onClick={() => navigate('/quiz')}>Find My Trading Path →</button>
          <span className="nt-quiz-banner-note">Free · No sign-up required</span>
        </div>
      </div>

      <div className="nt-footnote">
        Paid tiers are in early access — pricing may change before general launch.
        Want Cai to manage your money directly?{' '}
        <a href="/products/wealth-series" className="nt-link">Explore Wealth Series →</a>
      </div>
    </section>
  )
}
