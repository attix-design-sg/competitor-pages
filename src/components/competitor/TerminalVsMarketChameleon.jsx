import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Data',
    rows: [
      { feature: 'Dark pool data',     terminal: 'Real-time live prints with % activity change — professional-grade real-time data',         mc: 'Not available' },
      { feature: 'Options flow',        terminal: 'Real-time sweeps, blocks, and OI data across all major tickers',           mc: 'Limited — historical options data; 15-minute delayed live data' },
      { feature: 'Data latency',        terminal: 'Real-time — professional-grade data infrastructure',                     mc: '15-minute delayed standard; real-time not available' },
    ],
  },
  {
    category: 'AI & Intelligence',
    rows: [
      { feature: 'AI stock scanner',    terminal: 'TradeGPT scans 10,000+ tickers daily — ranked picks with conviction scores', mc: 'Not available' },
      { feature: 'Sentiment scores',    terminal: 'Per-ticker bullish/bearish % score with flow, dark pool, and news integrated', mc: 'Not available as a real-time AI feature' },
      { feature: 'Implied volatility',  terminal: 'Integrated within AI sentiment scoring framework',                           mc: 'Core strength — IV percentiles, IV rankings, straddle comparisons back to 2014' },
    ],
  },
  {
    category: 'Live Access & Education',
    rows: [
      { feature: 'Daily live sessions', terminal: '2 analyst sessions every weekday during market hours',        mc: 'No live sessions — self-directed research platform' },
      { feature: 'Trade alerts',         terminal: 'Telegram alerts for flow and dark pool threshold crossings',  mc: 'No real-time trade alerts' },
      { feature: 'Earnings analysis',    terminal: 'Pre-market dark pool context for earnings setups',            mc: 'Core strength — backtested earnings strategies, up to 12 past cycles' },
    ],
  },
  {
    category: 'Platform & Pricing',
    rows: [
      { feature: 'Monthly cost',       terminal: '~$249/mo ($2,995/yr) — all features included',           mc: '$39–99/mo; free tier available (limited)' },
      { feature: 'Data type',          terminal: 'Real-time institutional positioning intelligence',          mc: 'Historical options research and IV analysis (delayed data)' },
      { feature: 'Live sessions',      terminal: 'Included — 2 specialist sessions daily',                   mc: 'Not included — no live analyst access' },
    ],
  },
]

const TERMINAL_WINS = [
  {
    heading: 'Live dark pool data — Market Chameleon has none',
    body: 'Terminal provides real-time dark pool prints with percentage activity change versus baseline on every tracked ticker. Market Chameleon does not offer dark pool data. For traders who want to see institutional off-exchange positioning before it moves price, this is a core capability gap.',
  },
  {
    heading: 'Real-time institutional options flow — not 15-minute delayed data',
    body: "Market Chameleon's standard data is 15-minute delayed — the platform explicitly states that real-time data is not available. Terminal delivers real-time sweeps, blocks, and open interest data. In active trading, 15 minutes of delay makes live institutional flow data operationally unusable for most intraday or same-day setups.",
  },
  {
    heading: 'TradeGPT AI scanner with daily ranked trade picks',
    body: "TradeGPT scans 10,000+ tickers every day and returns ranked picks with bullish/bearish conviction scores across 1H, 4H, and 1D timeframes. Market Chameleon does not offer an AI stock scanner — it is a research and analysis tool for evaluating options strategies historically, not a daily pick generation system.",
  },
  {
    heading: 'Two live analyst sessions every weekday',
    body: "Terminal includes two daily live sessions from analysts who read the dark pool feed and options flow on screen — Eric Armenteros (0-DTE, dark pool) and Brian Mitchell (intraday flow). Market Chameleon is a self-directed research platform with no live sessions or analyst access.",
  },
  {
    heading: 'Pre-market to intraday intelligence, not post-market research',
    body: 'Terminal is built around what is happening now — live dark pool prints, real-time flow, AI-ranked setups for today. Market Chameleon\'s core value is in historical backtesting and options strategy research — it is strong for pre-trade research but is not a live intelligence platform for active intraday decision-making.',
  },
]

const FAQ = [
  {
    q: 'What is Market Chameleon designed for?',
    a: "Market Chameleon is a specialized options research platform built for traders who want to study implied volatility, backtest options strategies across historical earnings cycles, and research IV percentiles before entering a trade. It offers historical options data going back to 2014 — a genuine depth advantage for strategy research. Traders who need live institutional data — real-time dark pool prints, live options flow, and daily AI-ranked setups — will find Terminal structured around exactly that.",
  },
  {
    q: "What's the core difference between Terminal and Market Chameleon?",
    a: "The core difference is live intelligence vs. historical research. Market Chameleon is a research tool — it is best used before you trade, to study IV percentiles, backtest earnings strategies, and analyze historical options data. Terminal is a live platform — it shows you what institutions are doing right now via dark pool prints and options flow, interprets the signals through AI, and provides live analyst sessions to put the data in context every market day. They serve different parts of the trading workflow.",
  },
  {
    q: 'Does Market Chameleon offer real-time data?',
    a: "Market Chameleon explicitly states that real-time data is not available on its platform. Standard data is 15-minute delayed across its plans. This makes it well-suited for pre-trade research and strategy planning, but not for live intraday decision-making. Terminal delivers real-time dark pool prints and options flow data via professional-grade data infrastructure — suited for traders who need live institutional signals during the trading day.",
  },
  {
    q: 'How does the pricing compare given the different capabilities?',
    a: "Market Chameleon Total Access runs ~$99/mo for its full feature set. Terminal runs ~$249/mo and includes dark pool data, real-time institutional options flow, an AI stock scanner, and two live analyst sessions — capabilities that Market Chameleon does not offer. For traders whose needs are limited to historical IV research and earnings backtesting, Market Chameleon is a cost-effective tool. For traders who need live institutional intelligence and daily AI-ranked setups, Terminal serves that need.",
  },
  {
    q: 'Which traders is Terminal most suited for, compared to Market Chameleon?',
    a: "Terminal is built for active traders who need live market intelligence — dark pool prints and options flow in real time, an AI scanner for daily ranked setups, and live analyst sessions during market hours. Market Chameleon is well-suited to options traders who want deep historical data for strategy research — IV backtesting, earnings cycle analysis, and spread screening. If you are primarily researching strategies before the market opens rather than acting on live institutional signals during the day, Market Chameleon serves that use case well.",
  },
]

export default function TerminalVsMarketChameleon() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Terminal vs. Market Chameleon (2026) | TradeAlgo',
    description: 'Comparing Terminal and Market Chameleon: real-time dark pool prints, live options flow, AI scanning, and daily sessions vs. historical options research and IV data. See which fits your trading approach.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Terminal vs. Market Chameleon</h1>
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
            <div className="cp-badge cp-badge-mc">MC</div>
            <div>
              <div className="cp-vs-name">Market Chameleon</div>
              <div className="cp-vs-by">Market Chameleon</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Terminal and Market Chameleon: real-time dark pool prints, live options flow, AI scanning, and daily sessions vs. historical options research and IV data. See which fits your trading approach.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Terminal</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Terminal goes further</div>
        <h2 className="cp-h2">5 things Terminal does that Market Chameleon doesn't</h2>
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
        <h2 className="cp-h2">Live institutional intelligence vs. historical options research</h2>
        <p className="cp-lead">These platforms are built for different parts of the trading process. One is for live decision-making during the trading day. The other is for research and strategy planning before it.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Terminal</div>
            <h3>Live intelligence for active decision-making</h3>
            <p>Terminal delivers real-time dark pool prints and institutional options flow, interpreted by TradeGPT's AI scanner and explained by live analysts every weekday. It is built for traders who need to act on what is happening now — not study what happened historically.</p>
            <ul>
              <li>Real-time dark pool prints — professional-grade real-time data</li>
              <li>Live sweeps, blocks, OI across all major tickers</li>
              <li>TradeGPT AI scanner — daily ranked picks with conviction scores</li>
              <li>2 live analyst sessions every weekday</li>
              <li>Telegram alerts for threshold crossings</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Market Chameleon</div>
            <h3>Historical options research for strategy planning</h3>
            <p>Market Chameleon provides deep historical options data going back to 2014, with strong tools for IV analysis, earnings backtesting, and options strategy research. Its data is 15-minute delayed — the platform is designed for research before the trade, not live signal generation during it. IV percentile analysis and earnings cycle backtesting are genuine strengths.</p>
            <ul>
              <li>Historical options data back to 2014</li>
              <li>IV percentiles, rankings, and straddle comparisons</li>
              <li>Earnings strategy backtesting (up to 12 cycles)</li>
              <li>18 spread strategy screeners</li>
              <li>15-minute delayed data; real-time not available</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Market Chameleon information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Terminal</th>
                    <th className="cp-th-mf">Market Chameleon</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.terminal}</td>
                      <td className="cp-td-mf">{row.mc}</td>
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
              <li>You need live dark pool prints and real-time options flow during the trading day</li>
              <li>You want daily AI-ranked setups across 10,000+ tickers</li>
              <li>You want live analyst sessions to interpret the data as it happens</li>
              <li>Real-time data quality matters to your intraday or swing strategy</li>
              <li>You trade around institutional positioning signals, not historical averages</li>
              <li>You want everything in one integrated platform</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Market Chameleon if...</div>
            <ul>
              <li>You focus on options strategy research — IV, spreads, earnings plays</li>
              <li>Historical data depth (back to 2014) matters to your analysis</li>
              <li>You want to backtest earnings strategies across multiple cycles</li>
              <li>You primarily research before the market opens, not during it</li>
              <li>A lower price point is important ($39–99/mo)</li>
              <li>You don't need real-time institutional flow data</li>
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
        <p>Talk to our team. They'll walk you through the dark pool feed, AI scanner output, and a live session — no pressure.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>5,030 active traders · 4.7★ Trustpilot · professional-grade real-time data</p>
      </div>

      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Terminal is a market data and intelligence platform — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. Market Chameleon is referenced here for comparative purposes only. TradeAlgo is not affiliated with Market Chameleon.
      </div>
    </div>
  )
}
