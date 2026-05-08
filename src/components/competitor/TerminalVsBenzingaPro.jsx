import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Data',
    rows: [
      { feature: 'Dark pool data',      terminal: 'Real-time prints with % activity change vs baseline — professional-grade real-time data', bp: 'Not available' },
      { feature: 'Options flow',         terminal: 'Sweeps, blocks, and OI data across all major tickers in real time',       bp: 'Partial — options squawk available as an add-on ($281/mo annual)' },
      { feature: 'Primary data type',   terminal: 'Institutional market positioning signals — dark pool, flow, AI',           bp: 'Breaking financial news — 900,000+ stories analyzed daily' },
    ],
  },
  {
    category: 'AI & Intelligence',
    rows: [
      { feature: 'AI stock scanner',    terminal: 'TradeGPT scans 10,000+ tickers daily — ranked picks with conviction scores', bp: 'Benzinga AI available on Essential tier ($197/mo) only' },
      { feature: 'Sentiment scores',    terminal: 'Per-ticker bullish/bearish % integrating flow, dark pool, news, and price',  bp: 'News sentiment indicators — primarily news-driven signals' },
      { feature: 'Data focus',          terminal: 'Institutional positioning before it moves price',                            bp: 'News and earnings that explain why price moved' },
    ],
  },
  {
    category: 'Live Access & Alerts',
    rows: [
      { feature: 'Daily live sessions', terminal: '2 analyst sessions every weekday during market hours',   bp: 'No dedicated live analyst sessions — chat rooms available' },
      { feature: 'Alert type',          terminal: 'Flow and dark pool threshold alerts via Telegram',        bp: 'Real-time news alerts via squawk (audio) and email' },
      { feature: 'Pre-market context',  terminal: 'Dark pool overnight activity analysis before the open',   bp: 'Pre-market news coverage and breaking stories' },
    ],
  },
  {
    category: 'Platform & Pricing',
    rows: [
      { feature: 'Monthly cost',   terminal: '~$249/mo ($2,995/yr) — all features included',                    bp: '$37–197/mo; options squawk is a separate add-on at ~$281/mo annual' },
      { feature: 'Dark pool',      terminal: 'Included — real-time, professional-grade data',                                  bp: 'Not available on any plan' },
      { feature: 'Live sessions',  terminal: 'Included — 2 specialist sessions daily, Mon–Fri',                  bp: 'Not included — chat rooms only' },
    ],
  },
]

const TERMINAL_WINS = [
  {
    heading: 'Real-time dark pool data — Benzinga Pro has none',
    body: 'Terminal provides live dark pool prints with percentage activity change versus baseline on every tracked ticker. Benzinga Pro does not offer dark pool data on any plan. For traders whose strategy depends on reading institutional off-exchange activity before it shows up in price, this is a fundamental gap.',
  },
  {
    heading: 'Full institutional options flow — not just news-driven alerts',
    body: 'Terminal delivers real-time sweeps, blocks, and open interest data across all major tickers. Benzinga Pro offers a limited options squawk as a separate add-on at ~$281/mo (annual) — it is not included in its core plans and is not a full institutional flow feed.',
  },
  {
    heading: 'TradeGPT AI scanner producing daily ranked trade picks',
    body: 'TradeGPT scans 10,000+ tickers daily and returns ranked picks with bullish/bearish conviction scores across 1H, 4H, and 1D timeframes. Benzinga offers Benzinga AI on its highest-tier plan ($197/mo) — it is a different tool designed around news analysis and market summaries, not a daily ranked trade scanner.',
  },
  {
    heading: 'Two live specialist sessions every weekday',
    body: 'Terminal subscribers get two daily live sessions from analysts who read the dark pool feed and options flow on screen — Eric Armenteros (9:30–10:30am ET) and Brian Mitchell (10:30–11:30am ET). Benzinga Pro does not include live analyst sessions; its real-time news squawk is an audio feed of breaking news, not analyst-led trade interpretation.',
  },
  {
    heading: 'Institutional positioning data, not news reaction data',
    body: "Terminal and Benzinga Pro are built around fundamentally different signals. Benzinga tells you what happened and why — breaking news, earnings, analyst ratings. Terminal shows you what institutions are positioning before it becomes news. Both have value, but they serve different points in a trader's workflow.",
  },
]

const FAQ = [
  {
    q: 'What is Benzinga Pro designed for?',
    a: "Benzinga Pro is a financial news and research platform built for traders who need to react quickly to breaking market news — earnings surprises, drug trial results, M&A announcements, and analyst rating changes. It is well-suited to news-driven traders and those who want early access to market-moving information. Traders who want to see institutional positioning signals — dark pool prints, options flow, and AI-ranked trade setups — before the news breaks will find Terminal structured around exactly that.",
  },
  {
    q: "What's the core difference between Terminal and Benzinga Pro?",
    a: "The core difference is the type of signal. Benzinga Pro is a news platform — it tells you what happened and helps you react to it quickly. Terminal is an institutional intelligence platform — it shows you where dark pool activity is spiking and what options flow is positioning, which can precede price moves before news breaks. Many active traders find value in both for different parts of their workflow, but they are not substitutes for each other.",
  },
  {
    q: 'Does Benzinga Pro offer dark pool or institutional options flow data?',
    a: "Benzinga Pro does not offer dark pool data on any plan. It offers an options squawk as a separate add-on (at approximately $281/mo on annual billing) which provides audio alerts for notable options activity — this is different from a full institutional flow feed with sweeps, blocks, open interest filtering, and real-time dark pool prints. Traders who need institutional flow data will find Terminal's options flow and dark pool feed significantly more comprehensive.",
  },
  {
    q: 'How does the pricing compare when you factor in what\'s included?',
    a: "Benzinga Pro's Essential plan runs $197/mo. To add options data, the add-on runs approximately $281/mo annually — and dark pool data is not available on any plan. Terminal at ~$249/mo includes dark pool data, full institutional options flow, TradeGPT AI scanner, and two live analyst sessions, all in one subscription. For traders who need dark pool and flow as core features, Terminal's all-in price compares well against stacking Benzinga with additional data tools.",
  },
  {
    q: 'Which traders is Terminal most suited for, compared to Benzinga Pro?',
    a: "Terminal is built for active traders who want to read institutional positioning — dark pool prints, options flow, and AI-ranked setups — and want those signals interpreted live by analysts every weekday. Benzinga Pro is better suited to traders whose edge comes from reacting quickly to news, earnings data, and breaking market events. The two serve different trading styles, and some traders use both for different parts of their process.",
  },
]

export default function TerminalVsBenzingaPro() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Terminal vs. Benzinga Pro (2026) | TradeAlgo',
    description: 'Comparing Terminal and Benzinga Pro: live dark pool data, institutional options flow, AI scanning, and daily analyst sessions vs. financial news and research tools. See which suits active traders best.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Terminal vs. Benzinga Pro</h1>
        <div className="cp-vs-bar">
          <div className="cp-vs-product">
            <div className="cp-badge cp-badge-terminal">T</div>
            <div>
              <div className="cp-vs-name">Terminal</div>
              <div className="cp-vs-by">by TradeAlgo</div>
            </div>
          </div>
          <div className="cp-vs-vs">vs</div>
          <div className="cp-vs-product">
            <div className="cp-badge cp-badge-benzinga">BZ</div>
            <div>
              <div className="cp-vs-name">Benzinga Pro</div>
              <div className="cp-vs-by">Benzinga</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Terminal and Benzinga Pro: live dark pool data, institutional options flow, AI scanning, and daily analyst sessions vs. financial news and research tools. See which suits active traders best.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Terminal</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Terminal goes further</div>
        <h2 className="cp-h2">5 things Terminal does that Benzinga Pro doesn't</h2>
        <div className="cp-wins">
          {TERMINAL_WINS.map((item, i) => (
            <div className="cp-win" key={i}>
              <div className="cp-win-check">✓</div>
              <div>
                <div className="cp-win-heading">{item.heading}</div>
                <div className="cp-win-body">{item.body}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">The Core Difference</div>
        <h2 className="cp-h2">Institutional positioning data vs. financial news intelligence</h2>
        <p className="cp-lead">These products serve different points in an active trader's workflow. Understanding the distinction helps you decide what you actually need.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Terminal</div>
            <h3>What institutions are doing before it becomes news</h3>
            <p>Terminal shows you dark pool prints, options flow positioning, and AI-ranked setups — signals that can precede price moves before news breaks. The data is institutional positioning intelligence, from professional-grade real-time data infrastructure. Two daily live sessions help you interpret what the signals mean in real time.</p>
            <ul>
              <li>Dark pool prints — real-time, % activity change</li>
              <li>Sweeps, blocks, OI data across all major tickers</li>
              <li>TradeGPT AI scanner — 10,000+ tickers, daily ranked picks</li>
              <li>2 live specialist sessions Mon–Fri</li>
              <li>Pre-market dark pool context before the open</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Benzinga Pro</div>
            <h3>Breaking financial news as fast as possible</h3>
            <p>Benzinga Pro monitors over 900,000 news stories daily and delivers breaking market news — earnings, drug trials, M&A, analyst upgrades — to traders in real time via audio squawk and alerts. It is a news intelligence platform. It does not provide dark pool data, full institutional options flow, or an AI stock scanner in its core plans.</p>
            <ul>
              <li>Real-time breaking financial news and audio squawk</li>
              <li>Analyst ratings and earnings coverage</li>
              <li>Stock screener and opportunity scanner</li>
              <li>Daily trade picks from professional traders</li>
              <li>Options data as a separate paid add-on only</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Benzinga Pro information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Terminal</th>
                    <th className="cp-th-mf">Benzinga Pro</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.terminal}</td>
                      <td className="cp-td-mf">{row.bp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Right platform, right trader</div>
        <h2 className="cp-h2">Who should choose each?</h2>
        <div className="cp-audience-split">
          <div className="cp-audience cp-audience-ws">
            <div className="cp-audience-label">Choose Terminal if...</div>
            <ul>
              <li>Your edge comes from reading institutional positioning signals</li>
              <li>Dark pool prints and real-time options flow are core to your strategy</li>
              <li>You want daily AI-ranked trade setups across 10,000+ tickers</li>
              <li>You want live analyst sessions focused on interpreting flow data</li>
              <li>You trade around what institutions are doing, not just news events</li>
              <li>Professional-grade real-time data quality is important</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Benzinga Pro if...</div>
            <ul>
              <li>Your strategy depends on reacting quickly to breaking news</li>
              <li>Earnings, drug trials, and M&A events are your primary setups</li>
              <li>You want news coverage distributed to Bloomberg and MarketWatch</li>
              <li>Audio squawk alerts fit your trading environment</li>
              <li>You want a lower-cost entry point ($37/mo) for news intelligence</li>
              <li>You don't need dark pool data as a core feature</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Common Questions</div>
        <h2 className="cp-h2">What traders ask before deciding</h2>
        <div className="cp-faq">
          {FAQ.map((item, i) => (
            <div className="cp-faq-item" key={i}>
              <div className="cp-faq-q">{item.q}</div>
              <div className="cp-faq-a">{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="cp-cta">
        <div className="cp-cta-eyebrow">Get Started</div>
        <h2>See Terminal live before deciding</h2>
        <p>Talk to our team. They'll show you the dark pool feed, the AI scanner output, and what a live session looks like — no pressure.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>5,030 active traders · 4.7★ Trustpilot · professional-grade real-time data</p>
      </div>

      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Terminal is a market data and intelligence platform — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. Benzinga Pro is a trademark of Benzinga and is referenced here for comparative purposes only. TradeAlgo is not affiliated with Benzinga.
      </div>
    </div>
  )
}
