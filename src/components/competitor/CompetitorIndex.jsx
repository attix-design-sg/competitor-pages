import { Link } from 'react-router-dom'

const PAGES = [
  {
    path: '/competitor/wealth-series-vs-motley-fool',
    label: 'Wealth Series vs. Motley Fool Stock Advisor',
    desc: 'AI-managed portfolios vs. monthly stock tips',
    status: 'live',
  },
  {
    path: '/competitor/wealth-series-vs-betterment',
    label: 'Wealth Series vs. Betterment',
    desc: 'AI portfolios vs. robo-advisor ETF allocation',
    status: 'live',
  },
  {
    path: '/competitor/wealth-series-vs-wealthfront',
    label: 'Wealth Series vs. Wealthfront',
    desc: 'AI portfolios vs. automated tax-loss harvesting',
    status: 'live',
  },
  {
    path: '/competitor/wealth-series-vs-titan',
    label: 'Wealth Series vs. Titan Invest',
    desc: 'AI portfolios vs. human advisor-driven wealth management',
    status: 'live',
  },
  {
    path: '/competitor/terminal-vs-unusual-whales',
    label: 'Terminal vs. Unusual Whales',
    desc: 'Dark pool + AI scanner vs. options flow and congressional tracking',
    status: 'live',
  },
  {
    path: '/competitor/terminal-vs-blackbox-stocks',
    label: 'Terminal vs. BlackBox Stocks',
    desc: 'Dark pool + AI scanner vs. algo-based scanner and community rooms',
    status: 'live',
  },
  {
    path: '/competitor/terminal-vs-benzinga-pro',
    label: 'Terminal vs. Benzinga Pro',
    desc: 'Institutional positioning intelligence vs. financial news platform',
    status: 'live',
  },
  {
    path: '/competitor/terminal-vs-market-chameleon',
    label: 'Terminal vs. Market Chameleon',
    desc: 'Real-time institutional signals vs. historical options research',
    status: 'live',
  },
  {
    path: '/competitor/terminal-vs-thinkorswim',
    label: 'Terminal vs. Thinkorswim',
    desc: 'Intelligence layer vs. brokerage execution platform',
    status: 'live',
  },
  {
    path: '/competitor/ai-options-alerts-vs-cheddar-flow',
    label: 'AI Options Alerts vs. Cheddar Flow',
    desc: 'Complete AI trade structure vs. direction-only Discord flow alerts',
    status: 'live',
  },
  {
    path: '/competitor/ai-options-alerts-vs-flowalgo',
    label: 'AI Options Alerts vs. FlowAlgo',
    desc: 'AI trade recommendations pushed to Telegram vs. raw scanner dashboard',
    status: 'live',
  },
  {
    path: '/competitor/ai-options-alerts-vs-benzinga-options',
    label: 'AI Options Alerts vs. Benzinga Options',
    desc: 'Institutional flow intelligence vs. news-driven partial alerts',
    status: 'live',
  },
  {
    path: '/competitor/ai-options-alerts-vs-market-chameleon',
    label: 'AI Options Alerts vs. Market Chameleon',
    desc: 'Real-time AI trade structures vs. 15-minute delayed research alerts',
    status: 'live',
  },
  {
    path: '/competitor/ai-options-alerts-vs-optionshawk',
    label: 'AI Options Alerts vs. OptionsHawk',
    desc: 'AI-converted trade structures vs. unusual activity detection and reporting',
    status: 'live',
  },
]

export default function CompetitorIndex() {
  return (
    <div className="cp-index-page">
      <div className="cp-index-badge">Internal · Not publicly linked</div>
      <h1 className="cp-index-h1">Competitor Pages</h1>
      <p className="cp-index-sub">Head-to-head comparison pages for review. Each page will be accessible via public search, not accessible from the mega menu. This content page and Comp Pages button in the mega menu is for internal use only.</p>
      <div className="cp-index-list">
        {PAGES.map(page => (
          <div className="cp-index-row" key={page.path}>
            <div>
              <div className="cp-index-label">{page.label}</div>
              <div className="cp-index-desc">{page.desc}</div>
            </div>
            {page.status === 'live' ? (
              <Link to={page.path} className="cp-index-link">View →</Link>
            ) : (
              <span className="cp-index-soon">Coming soon</span>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
