// ── ProductsPage ──────────────────────────────────────────────
// To add/edit a product card, update the PRODUCTS data below.
// To change a product detail page, edit the file in /product-detail/

import { useNavigate } from 'react-router-dom'
import { useState } from 'react'
import TradingQuiz from '../guides/TradingQuiz.jsx'

const THE_SIGNAL = [
  {
    id: 'the-signal',
    badge: 'The Signal', badgeClass: 'pg-badge-signal',
    title: 'The Signal — by Cai',
    assets: ['Equities', 'Options'],
    desc: 'Cai\'s daily AI briefing. 2M+ subscribers. 6:30 AM ET. Free forever — or go deeper with paid tiers.',
    bullets: [
      'Market regime call + top trade ideas before the bell — every morning',
      '5 real AI portfolios tracked live: P&L, positions, every rebalance',
      'Free · Premium $149/yr · Pro $499/yr · Elite $2,500/yr',
    ],
  },
]

const MANAGED_PORTFOLIOS = [
  {
    id: 'wealth-series',
    badge: 'Wealth Series', badgeClass: 'pg-badge-port',
    title: 'Wealth Series',
    assets: ['Equities'],
    desc: '+38.43% YTD vs S&P +16.82% — 18 months of live AI decisions, every rebalance explained.',
    bullets: [
      '+21.61% alpha vs SPY · not a backtest',
      'Atlas, Titan & Everest tiers — matched to your portfolio size',
      'Weekly livestreams + up to 32 one-on-one sessions with Dane & Eric',
    ],
  },
  {
    id: 'midas-link',
    badge: 'Midas Link', badgeClass: 'pg-badge-port',
    title: 'Midas Link',
    assets: ['Equities'],
    desc: '+23.85% since Apr 2025 · Sharpe 1.89 · −8.41% max drawdown. You don\'t place a trade.',
    bullets: [
      '3 independent AI models targeting different market regimes',
      'Your capital stays in your name — RIA partner executes daily',
      'Full transparency on every allocation shift',
    ],
  },
]

const INTELLIGENCE = [
  {
    id: 'wealth-series-lite',
    badge: 'WS Lite', badgeClass: 'pg-badge-intel',
    title: 'Wealth Series Lite',
    assets: ['Equities'],
    desc: 'A gamified stock recommendation tool. 4 AI strategy buckets. You build the portfolio. Compete on the leaderboard.',
    bullets: [
      'AI picks across Fundamentals First, Trend Tracker, Sentiment Sentry & Value and Growth',
      'Set your own allocations — portfolio builder with full AI pick rationale',
      'Live leaderboard · Livestreams · Mentorship · Telegram alerts',
    ],
  },
  {
    id: 'terminal',
    badge: 'Terminal', badgeClass: 'pg-badge-intel',
    title: 'Terminal',
    assets: ['Options', 'Equities'],
    desc: 'Dark pool prints before price moves. 10,000+ tickers scanned daily, ranked by AI conviction.',
    bullets: [
      'Real-time dark pool flow with % deviation — AGX +208% → +13.2% stock move',
      'Live options flow: sweeps, blocks, 0-DTE — filtered, not raw',
      'Mon–Fri live sessions with Brian & Eric reading the data in real time',
    ],
  },
  {
    id: 'ai-options-alerts',
    badge: 'AI Options Alerts', badgeClass: 'pg-badge-intel',
    title: 'AI Options Alerts',
    assets: ['Options'],
    desc: '81 live trades tracked. +12.90% aggregate P&L. Every trade public from Day 1.',
    bullets: [
      '48% win rate · winners systematically exceed losers in size',
      'Every alert: entry, take profit, stop loss — nothing left to interpret',
      'Telegram delivery in under 30 seconds',
    ],
  },
]

const EDUCATION = [
  {
    id: 'options-academy',
    badge: 'Options Academy', badgeClass: 'pg-badge-edu',
    title: 'Options Academy',
    assets: ['Options'],
    desc: 'Zero to advanced options in 5 live tracks. $9.95/mo. 0.68% monthly churn.',
    bullets: [
      'Fundamentals → Intermediate → LEAPS → Cash Secured Puts → Advanced Applied',
      'Daily live sessions with Bronco Anderson — real market, not recorded slides',
      '$299 lifetime option — lowest-cost entry into the TradeAlgo ecosystem',
    ],
  },
  {
    id: 'mentorship',
    badge: '1-on-1 Mentorship', badgeClass: 'pg-badge-edu',
    title: '1-on-1 Mentorship',
    assets: ['Options', 'Equities'],
    desc: 'Dane and Eric. Just you. Your portfolio, your trades, your questions.',
    bullets: [
      'Up to 32 sessions included with Wealth Series — or standalone',
      'Dane: equity strategy & AI rebalancing logic · Eric: flow reads & 0-DTE',
      '60-minute sessions via Calendly — your cadence, your agenda',
    ],
  },
  {
    id: 'emerald',
    badge: 'Emerald', badgeClass: 'pg-badge-edu',
    title: 'Emerald',
    assets: ['Options'],
    desc: 'Extended flow history, full scanner, and credit spreads live daily. For traders who\'ve outgrown the free tier.',
    bullets: [
      'Full options flow history — see the complete pattern, not 3 sessions',
      'Bull puts, bear calls, iron condors — taught live every trading day',
      'No scanner caps · full ticker universe · community access',
    ],
  },
  {
    id: 'platinum',
    badge: 'Platinum', badgeClass: 'pg-badge-edu',
    title: 'Platinum',
    assets: ['Options', 'Equities'],
    desc: 'Eric Armenteros live every weekday 9:30–10:30am ET. Every feature unlocked.',
    bullets: [
      'Live dark pool reads & 0-DTE setups Mon–Fri — not recorded',
      'FA · TA · Risk Management — 3 structured courses included',
      'Full platform access · priority refresh · onboarding call',
    ],
  },
]

// Hoisted once — used by both filter counts and Section filtering
const ALL_PRODUCTS = [...THE_SIGNAL, ...MANAGED_PORTFOLIOS, ...INTELLIGENCE, ...EDUCATION]

const ASSET_FILTERS = [
  { label: 'All',      btnClass: 'pg-filter-btn-all',      dotColor: null },
  { label: 'Equities', btnClass: 'pg-filter-btn-equities', dotColor: '#1d4ed8' },
  { label: 'Options',  btnClass: 'pg-filter-btn-options',  dotColor: '#7e22ce' },
]

const ASSET_TAG_CLASS = {
  Equities: 'pg-asset-tag-equities',
  Options:  'pg-asset-tag-options',
}

function AssetTag({ label }) {
  return (
    <span className={`pg-asset-tag ${ASSET_TAG_CLASS[label] || ''}`}>{label}</span>
  )
}

function ProductCard({ product }) {
  const navigate = useNavigate()
  return (
    <div className="pg-card pg-card-flagship" onClick={() => navigate('/products/' + product.id)}>
      <div className="pg-card-top">
        <span className={`pg-card-badge ${product.badgeClass}`}>{product.badge}</span>
        <span className="pg-card-arrow">→</span>
      </div>
      <h3>{product.title}</h3>
      <div className="pg-asset-tags">
        {product.assets.map(a => <AssetTag key={a} label={a} />)}
      </div>
      <p className="pg-card-desc">{product.desc}</p>
      <div className="pg-bullets">
        {product.bullets.map(b => (
          <div className="pg-bullet" key={b}>{b}</div>
        ))}
      </div>
    </div>
  )
}

function Section({ icon, iconClass, name, badge, desc, products, filter }) {
  const visible = products.filter(p => filter === 'All' || p.assets.includes(filter))
  if (visible.length === 0) return null
  const isFlagship = !!badge
  return (
    <div className={`pg-cat${isFlagship ? ' pg-cat-flagship' : ''}`}>
      <div className="pg-cat-header">
        <div className={`pg-cat-icon ${iconClass}`}>{icon}</div>
        <span className="pg-cat-name">{name}</span>
        {badge && <span className="pg-cat-badge-flagship">{badge}</span>}
        <span className="pg-cat-desc">{desc}</span>
      </div>
      <div className={`pg-cards${isFlagship ? ' pg-cards-flagship' : ''}${visible.length === 1 ? ' pg-cards-single' : ''}`}>
        {visible.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  const [filter, setFilter] = useState('All')

  const counts = Object.fromEntries(
    ASSET_FILTERS.map(({ label }) => [
      label,
      label === 'All' ? ALL_PRODUCTS.length : ALL_PRODUCTS.filter(p => p.assets.includes(label)).length,
    ])
  )

  return (
    <div className="page">
      <div className="pg-products">
        <div className="pg-products-header">
          <div className="section-label">Products</div>
          <h1>The Complete TradeAlgo Stack</h1>
          <p>Start with the data. Graduate to managed portfolios. Build the knowledge to do it yourself.</p>
        </div>

        {/* ── Asset class filter tabs ── */}
        <div className="pg-filter-bar">
          {ASSET_FILTERS.map(({ label, btnClass, dotColor }) => (
            <button
              key={label}
              className={`pg-filter-btn ${btnClass}${filter === label ? ' active' : ''}`}
              onClick={() => setFilter(label)}
            >
              {dotColor && <span className="pg-filter-dot" style={{ background: dotColor }} />}
              {label}
              <span className="pg-filter-count">{counts[label]}</span>
            </button>
          ))}
        </div>

        <Section icon="📡" iconClass="signal" name="The Signal Newsletter"
          desc="Start here — free daily intelligence from Cai, with optional paid tiers"
          products={THE_SIGNAL} filter={filter} />
        <Section icon="💼" iconClass="portfolios" name="Managed Portfolios" badge="Flagship"
          desc="AI running real capital — every move explained"
          products={MANAGED_PORTFOLIOS} filter={filter} />
        <Section icon="📊" iconClass="intelligence" name="Market Intelligence"
          desc="Institutional data for traders who want to call their own shots"
          products={INTELLIGENCE} filter={filter} />
        <Section icon="🎓" iconClass="education" name="Education & Support"
          desc="Build the framework to trade with conviction"
          products={EDUCATION} filter={filter} />

        {/* Help me choose — quiz */}
        <section className="pg-quiz-section">
          <span className="home-quiz-eyebrow">Still Deciding?</span>
          <h2 className="home-quiz-title">Find the right product in 2 minutes</h2>
          <p className="home-quiz-sub">10 questions → personalised recommendation based on your experience, goals, and capital.</p>
          <TradingQuiz skipWelcome />
        </section>
      </div>
    </div>
  )
}
