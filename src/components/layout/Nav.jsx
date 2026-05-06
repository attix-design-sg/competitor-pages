import { Link, useLocation } from 'react-router-dom'

const TABS = [
  { path: '/',         label: 'The Signal' },
  { path: '/products', label: 'Products' },
  { path: '/guides',   label: 'Trading Guides' },
  { path: '/referral', label: 'Earn Rewards' },
]

const TOOLS_ITEMS = [
  { path: '/tools/portfolio-grader', label: 'AI Portfolio Grader',      desc: 'Grade your holdings with Cai\'s signals' },
  { path: '/tools/trade-planner',    label: 'Stock Trade Planner',       desc: 'Position size + Cai signal read' },
]

const EXTERNAL_TABS = [
  { href: 'https://news.tradealgo.com/news', label: 'News' },
]

export default function Nav() {
  const { pathname } = useLocation()

  function isActive(path) {
    if (path === '/') return pathname === '/'
    return pathname.startsWith(path)
  }

  const toolsActive = pathname.startsWith('/tools')

  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="nav-logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          △ Trade<span>Algo</span>
        </Link>
        <div className="nav-tabs">
          {TABS.map(tab => (
            <Link
              key={tab.path}
              to={tab.path}
              className={`nav-tab${isActive(tab.path) ? ' active' : ''}`}
            >
              {tab.label}
            </Link>
          ))}
          {EXTERNAL_TABS.map(tab => (
            <a
              key={tab.href}
              href={tab.href}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-tab"
            >
              {tab.label}
            </a>
          ))}

          {/* Free Tools dropdown */}
          <div className="nav-dropdown-wrap">
            <button className={`nav-dropdown-trigger${toolsActive ? ' active' : ''}`}>
              Free Tools ▾
            </button>
            <div className="nav-dropdown">
              <div className="nav-dropdown-inner">
                {TOOLS_ITEMS.map(item => (
                  <Link key={item.path} to={item.path} className="nav-dropdown-item">
                    <span className="nav-dropdown-label">{item.label}</span>
                    <span className="nav-dropdown-desc">{item.desc}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="nav-right">
        <Link to="/competitor" className="btn-competitor">Comp Pages</Link>
        <button className="btn-login">Login</button>
        <button className="btn-subscribe">Subscribe Free</button>
      </div>
    </nav>
  )
}
