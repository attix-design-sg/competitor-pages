import { useNavigate } from 'react-router-dom'

const TIERS = [
  {
    id: 'alpha',
    refs: 5,
    label: 'Alpha',
    reward: '$25 credit',
    detail: '$25 toward any paid product. Redeem against any TradeAlgo product — Wealth Series, Midas Link, Terminal, or Options Academy.',
    type: 'credit',
    typeLabel: '$25 Credit',
    icon: '💳',
  },
  {
    id: 'power',
    refs: 10,
    label: 'Power Reader',
    reward: '$75 + Premium month',
    detail: '$75 in credits plus one free month of Premium — full portfolio positions, Sharpe ratios, and risk analysis.',
    type: 'credit',
    typeLabel: '$75 Credit',
    icon: '⚡',
  },
  {
    id: 'ambassador',
    refs: 25,
    label: 'Ambassador',
    reward: '$200 + Pro month',
    detail: '$200 in credits plus one free month of Pro — top portfolio moves, sector attribution, conviction rankings.',
    type: 'credit',
    typeLabel: '$200 Credit',
    icon: '🏅',
  },
  {
    id: 'champion',
    refs: 50,
    label: 'Champion',
    reward: '$500 + analyst call',
    detail: '$500 in credits plus a 30-minute strategy call with the TradeAlgo analyst team.',
    type: 'call',
    typeLabel: '$500 Credit',
    icon: '🏆',
  },
]

const STEPS = [
  {
    n: '01',
    title: 'Share your unique link',
    body: "Every edition of The Signal includes your personal referral link at the bottom. Share it however you like — a text, a tweet, a forwarded email. There's no quota, no pressure.",
  },
  {
    n: '02',
    title: 'Your friend actually reads it',
    body: 'A referral only counts when the person you referred opens 3 editions within 14 days. No fake signups. No spam lists. If they read it — it counts. If they don\'t — it doesn\'t.',
  },
  {
    n: '03',
    title: 'You earn toward the upgrade you want',
    body: 'Credits start accumulating from 5 verified referrals. They apply directly against any Wealth Series, Midas Link, Terminal, or Options Academy product.',
  },
]

export default function ReferralPage() {
  const navigate = useNavigate()

  return (
    <div className="rf-page">

      {/* ── HERO ── */}
      <div className="rf-hero">
        <div className="rf-hero-eyebrow">
          <span className="rf-live-dot" />
          The Signal · Referral Program
        </div>
        <h1>Share The Signal.<br />Earn toward the products you want.</h1>
        <p className="rf-hero-sub">
          Every verified reader you refer earns you credits that apply directly
          against Wealth Series, Midas Link, Terminal, and Options Academy.
          No swag. No points. Real product discounts.
        </p>
        <div className="rf-hero-stats">
          <div className="rf-hs">
            <span className="rf-hs-val">4 Tiers</span>
            <span className="rf-hs-label">Credits → Analyst Call</span>
          </div>
          <div className="rf-hs">
            <span className="rf-hs-val rf-gold">$500</span>
            <span className="rf-hs-label">Max Credit Value</span>
          </div>
          <div className="rf-hs">
            <span className="rf-hs-val">3 Opens</span>
            <span className="rf-hs-label">= 1 Verified Referral</span>
          </div>
          <div className="rf-hs">
            <span className="rf-hs-val">12 Months</span>
            <span className="rf-hs-label">Credit Validity</span>
          </div>
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <div className="rf-sec">
        <div className="rf-slabel">How It Works</div>
        <h2 className="rf-h2">Three steps. No gimmicks.</h2>
        <p className="rf-lead">
          The referral program is built around one principle: referrals only count when
          the person you referred actually reads. That keeps the list clean and the
          rewards meaningful.
        </p>
        <div className="rf-steps">
          {STEPS.map(s => (
            <div className="rf-step" key={s.n}>
              <div className="rf-step-n">{s.n}</div>
              <div className="rf-step-body">
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── TIER TRACK ── */}
      <div className="rf-sec-alt">
        <div className="rf-slabel">Reward Tiers</div>
        <h2 className="rf-h2">Four milestones. Rewards that compound.</h2>
        <p className="rf-lead">
          Milestones are cumulative — hit Tier 4 and you've earned $800 in total credits,
          not just the last tier. Credits are applied at the point of upgrade, never as cash.
        </p>

        {/* Unified tier track — dot + card in one column */}
        <div className="rf-tiers">
          {TIERS.map((tier, i) => (
            <div className="rf-tier-col" key={tier.id}>
              {/* Dot + connector row */}
              <div className="rf-tier-connector">
                <div className="rf-track-line-left" style={{ visibility: i === 0 ? 'hidden' : 'visible' }} />
                <div className="rf-track-dot"><span>{tier.icon}</span></div>
                <div className="rf-track-line-right" style={{ visibility: i === TIERS.length - 1 ? 'hidden' : 'visible' }} />
              </div>
              {/* Card */}
              <div className={`rf-tier-card${i === TIERS.length - 1 ? ' rf-tier-top' : ''}`}>
                <div className="rf-tier-refs">{tier.refs} referrals</div>
                <div className="rf-tier-label">{tier.label}</div>
                <div className="rf-tier-reward">{tier.reward}</div>
                <div className="rf-tier-detail">{tier.detail}</div>
                <div className={`rf-tier-type-badge ${tier.type === 'call' ? 'rf-badge-call' : 'rf-badge-credit'}`}>
                  {tier.typeLabel}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rf-credit-note">
          Credits are non-cashable, non-transferable, and expire 12 months from issuance.
          Applied as a discount at the point of upgrade — automatically surfaced by our team.
        </div>
      </div>

      {/* ── QUALITY PROMISE ── */}
      <div className="rf-sec">
        <div className="rf-slabel">Why the Engagement Gate</div>
        <h2 className="rf-h2">Referrals only count when they actually read.</h2>
        <p className="rf-lead">
          Most referral programs count signups. We count readers. There's a difference.
        </p>
        <div className="rf-quality-grid">
          <div className="rf-quality-card">
            <div className="rf-qc-icon">✓</div>
            <h4>3 opens in 14 days</h4>
            <p>The referred subscriber must open at least 3 editions of The Signal within 14 days of signup. Below that threshold, the referral doesn't count — for you or for us.</p>
          </div>
          <div className="rf-quality-card">
            <div className="rf-qc-icon">✓</div>
            <h4>No fake email gaming</h4>
            <p>Disposable emails are blocked before signup completes. Gmail aliases are normalized and checked for duplicates. Velocity limits cap credits at 5 verified referrals per week.</p>
          </div>
          <div className="rf-quality-card">
            <div className="rf-qc-icon">✓</div>
            <h4>Credits only at upgrade</h4>
            <p>Credits don't exist as cash or store credit. They're applied as a discount when you upgrade — and only then. The minimum qualifying threshold is 5 verified referrals, keeping fraud ROI deeply negative.</p>
          </div>
        </div>
        <div className="rf-callout">
          <strong>The result:</strong> someone actively recruiting 25+ engaged readers is,
          statistically, an Atlas prospect. The referral program isn't a growth hack —
          it's a lead qualification signal with a reward attached.
        </div>
      </div>

      {/* ── WHERE CREDITS APPLY ── */}
      <div className="rf-sec-dark">
        <div className="rf-slabel" style={{ color: '#86efac' }}>Where Credits Apply</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, color: 'white', marginBottom: 12, lineHeight: 1.2 }}>
          Your credits work on every paid product.
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 15, lineHeight: 1.7, marginBottom: 28, maxWidth: 580 }}>
          Earned credit applies against any product at the point of upgrade.
          No restrictions on which product — stack credits toward whichever you're considering.
        </p>
        <div className="rf-product-grid">
          {[
            { name: 'Wealth Series', desc: 'Atlas / Titan / Everest tiers', color: '#1d4ed8', bg: '#eff6ff' },
            { name: 'Midas Link', desc: 'AI-managed SMA portfolio', color: '#d97706', bg: '#fef9f0' },
            { name: 'Terminal', desc: 'Institutional data workspace', color: '#0d4f8b', bg: '#eff6ff' },
            { name: 'Options Academy', desc: '362+ structured guides', color: '#7e22ce', bg: '#faf5ff' },
          ].map(p => (
            <div key={p.name} style={{ background: p.bg, borderRadius: 10, padding: '16px 18px', border: `1px solid ${p.color}22` }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: p.color, marginBottom: 3 }}>{p.name}</div>
              <div style={{ fontSize: 12, color: '#64748b' }}>{p.desc}</div>
            </div>
          ))}
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', marginTop: 20 }}>
          Credits applied as discount at point of purchase. Non-cashable. 12-month validity.
        </p>
      </div>

      {/* ── CTA ── */}
      <div className="rf-cta">
        <div className="rf-slabel" style={{ textAlign: 'center', color: '#86efac' }}>Get Started</div>
        <h2>Subscribe to The Signal to get your referral link.</h2>
        <p>Your unique link appears in every edition. No dashboard to set up.</p>
        <div className="rf-cta-form">
          <input className="rf-cta-input" type="email" placeholder="Your email address" />
          <button className="rf-cta-btn">Subscribe Free →</button>
        </div>
        <p className="rf-cta-note">
          Already subscribed? Your referral link is at the bottom of today's edition.
        </p>
      </div>

    </div>
  )
}
