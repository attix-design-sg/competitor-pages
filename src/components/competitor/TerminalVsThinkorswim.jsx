import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Data',
    rows: [
      { feature: 'Dark pool data',      terminal: 'Real-time prints with % activity change vs baseline — powered by dxFeed', tos: 'Not available — no dark pool visibility' },
      { feature: 'Institutional flow',   terminal: 'Real-time sweeps, blocks, and OI data across all major tickers',          tos: 'Basic options chain data — not institutional flow or sweep detection' },
      { feature: 'Data infrastructure',  terminal: 'dxFeed — professional-grade provider used by institutional desks',         tos: 'Charles Schwab market data feeds — standard brokerage data' },
    ],
  },
  {
    category: 'AI & Intelligence',
    rows: [
      { feature: 'AI stock scanner',     terminal: 'TradeGPT scans 10,000+ tickers daily — ranked picks with conviction scores', tos: 'Not available — technical scanners available, not AI conviction scoring' },
      { feature: 'Sentiment scores',     terminal: 'Per-ticker bullish/bearish % score integrating flow, dark pool, news, price', tos: 'Not available as a per-ticker AI feature' },
      { feature: 'Swing trade signals',  terminal: 'AI-generated swing trade candidates with multi-day conviction scores',        tos: 'Not available — self-directed charting and analysis' },
    ],
  },
  {
    category: 'Live Access & Education',
    rows: [
      { feature: 'Daily live sessions',  terminal: '2 analyst sessions every weekday during market hours',           tos: 'Not included — Schwab offers separate educational webinars' },
      { feature: 'Trade alerts',          terminal: 'Telegram alerts for flow and dark pool threshold crossings',     tos: 'Customizable alerts based on price levels and technical indicators' },
      { feature: 'Purpose',              terminal: 'Market intelligence — what to trade and why',                     tos: 'Execution platform — charting, analysis, and order placement' },
    ],
  },
  {
    category: 'Platform & Pricing',
    rows: [
      { feature: 'Cost',             terminal: '~$249/mo ($2,995/yr)',                                         tos: 'Free — included with any Charles Schwab brokerage account' },
      { feature: 'Primary function', terminal: 'Institutional data intelligence and AI stock scanning',         tos: 'Brokerage trading platform with advanced charting and execution' },
      { feature: 'Relationship',     terminal: 'Intelligence layer — tells you what to trade',                   tos: 'Execution layer — lets you place the trade' },
    ],
  },
]

const TERMINAL_WINS = [
  {
    heading: 'Dark pool data — Thinkorswim has none',
    body: "Terminal provides real-time dark pool prints with percentage activity change versus baseline, powered by dxFeed. Thinkorswim does not offer dark pool data on any configuration. If reading institutional off-exchange positioning is part of your strategy, this capability doesn't exist within Thinkorswim.",
  },
  {
    heading: 'Institutional options flow detection — not just a basic options chain',
    body: "Thinkorswim includes an options chain and technical analysis tools, but it does not detect or surface institutional sweeps, large blocks, or unusual open interest changes as a dedicated flow feed. Terminal's options flow module is built specifically to identify when institutional money is positioning — by size, direction, expiry, and ticker — in real time.",
  },
  {
    heading: 'TradeGPT AI scanner with daily ranked picks',
    body: "Terminal includes TradeGPT, which scans 10,000+ tickers daily and surfaces ranked picks with AI conviction scores across three timeframes. Thinkorswim includes technical scanners that filter based on price, volume, and indicator conditions — these are rule-based filters, not AI conviction scoring.",
  },
  {
    heading: 'Two live analyst sessions every weekday',
    body: 'Terminal includes two structured live sessions from flow and dark pool specialists every weekday during market hours. Thinkorswim is a self-directed platform — Charles Schwab offers educational content separately, but live daily interpretation of market data is not built into the product.',
  },
  {
    heading: 'The intelligence layer Thinkorswim is missing',
    body: "Thinkorswim is an exceptional execution and charting platform. What it doesn't provide is the intelligence layer: dark pool prints showing where institutions are moving quietly, options flow revealing how they're positioning, and AI scanning 10,000+ tickers to surface what's worth watching. Terminal is built precisely around that gap. Many Terminal users also use Thinkorswim to execute the trades Terminal helps them identify.",
  },
]

const FAQ = [
  {
    q: 'What is Thinkorswim designed for?',
    a: "Thinkorswim is a professional-grade brokerage trading platform by Charles Schwab, designed for executing trades with advanced charting, technical analysis, options analysis, and backtesting capabilities. It is free with any Schwab account and is one of the most capable charting platforms available to retail traders. It does not, however, provide institutional dark pool data, real-time options flow detection, or an AI stock scanner. Traders who want those capabilities alongside their execution platform will find Terminal built specifically around that intelligence layer.",
  },
  {
    q: "What's the core difference between Terminal and Thinkorswim?",
    a: "Terminal and Thinkorswim serve different functions and are more complementary than competing. Thinkorswim is an execution platform — it gives you the tools to analyze charts, evaluate options, and place trades. Terminal is an intelligence platform — it shows you dark pool prints, institutional options flow, and AI-ranked setups so you have more context before deciding what to trade. Many active traders use both: Terminal to identify what to trade, Thinkorswim to execute it.",
  },
  {
    q: 'Can I use Terminal and Thinkorswim together?',
    a: "Yes — and many Terminal subscribers do. Terminal provides the market intelligence layer: dark pool prints, institutional options flow, and daily AI-ranked setups. Thinkorswim provides the execution layer: your brokerage account, charting, and order placement. Since Terminal does not execute trades directly, using a robust platform like Thinkorswim for execution is a natural complement. The two platforms do not overlap in function.",
  },
  {
    q: 'Thinkorswim is free — how does Terminal justify its price?',
    a: "Thinkorswim is free because it is a brokerage platform — Charles Schwab provides it to account holders as part of the brokerage relationship. Terminal is a paid market intelligence subscription. The value it provides — real-time dark pool data via dxFeed, institutional options flow, TradeGPT scanning 10,000+ tickers daily, and two live analyst sessions every weekday — is not replicated anywhere within Thinkorswim at any price. The comparison is similar to asking why a Bloomberg terminal costs money when a brokerage platform is free: they do fundamentally different things.",
  },
  {
    q: 'Which traders is Terminal most suited for, compared to Thinkorswim users?',
    a: "Terminal is suited for active traders who want institutional market intelligence as part of their daily workflow — particularly those who trade based on dark pool activity, options flow, or AI-generated setups. Thinkorswim suits traders who need an advanced charting and execution environment with deep technical analysis capabilities, at no cost. If you are already using Thinkorswim for execution and want to add an intelligence layer for your trade ideas, Terminal is built to serve exactly that need.",
  },
]

export default function TerminalVsThinkorswim() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Terminal vs. Thinkorswim (2026) | TradeAlgo',
    description: 'Comparing Terminal and Thinkorswim: a dedicated market intelligence platform with dark pool data, AI scanner, and live sessions vs. a free brokerage charting and execution tool.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Terminal vs. Thinkorswim</h1>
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
            <div className="cp-badge cp-badge-tos">TOS</div>
            <div>
              <div className="cp-vs-name">Thinkorswim</div>
              <div className="cp-vs-by">by Charles Schwab</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Terminal and Thinkorswim: a dedicated market intelligence platform with dark pool data, AI scanner, and live sessions vs. a free brokerage charting and execution tool.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Terminal</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Terminal goes further</div>
        <h2 className="cp-h2">5 things Terminal does that Thinkorswim doesn't</h2>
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
        <h2 className="cp-h2">Market intelligence vs. brokerage execution — different tools, different jobs</h2>
        <p className="cp-lead">Terminal and Thinkorswim are not direct substitutes. They serve different functions in an active trader's stack — and many traders use both.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Terminal</div>
            <h3>The intelligence layer — what to trade and why</h3>
            <p>Terminal surfaces real-time dark pool prints, institutional options flow, and AI-ranked setups every day. It tells you what institutions are positioning before it shows up on a chart. Two live analyst sessions every weekday put the signals in context. Terminal does not execute trades — it gives you the intelligence to make better ones.</p>
            <ul>
              <li>Real-time dark pool prints — dxFeed</li>
              <li>Institutional sweeps, blocks, and OI data</li>
              <li>TradeGPT AI scanner — daily ranked picks</li>
              <li>2 live specialist sessions Mon–Fri</li>
              <li>Pre-market dark pool context every morning</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Thinkorswim</div>
            <h3>The execution layer — charting, analysis, and order placement</h3>
            <p>Thinkorswim is one of the most capable brokerage platforms available to retail traders — free with a Schwab account. It includes 400+ technical studies, an options analysis tab widely considered best-in-class for retail, paper trading, and full execution. What it doesn't provide is institutional dark pool data, options flow detection, or an AI scanner.</p>
            <ul>
              <li>400+ technical studies and 20 drawing tools</li>
              <li>Best-in-class options analysis tab</li>
              <li>Paper trading and strategy backtesting</li>
              <li>Full trade execution — stocks, options, futures</li>
              <li>Free with any Charles Schwab brokerage account</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Thinkorswim information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Terminal</th>
                    <th className="cp-th-mf">Thinkorswim</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.terminal}</td>
                      <td className="cp-td-mf">{row.tos}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Right platform, right purpose</div>
        <h2 className="cp-h2">How to think about using each</h2>
        <div className="cp-audience-split">
          <div className="cp-audience cp-audience-ws">
            <div className="cp-audience-label">Use Terminal for...</div>
            <ul>
              <li>Reading dark pool prints before institutional moves show up on charts</li>
              <li>Monitoring real-time options flow for sweep and block activity</li>
              <li>Getting daily AI-ranked setups across 10,000+ tickers each morning</li>
              <li>Live analyst interpretation of the data every weekday</li>
              <li>Pre-market dark pool context to frame the trading day</li>
              <li>Telegram alerts when significant threshold activity is detected</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Use Thinkorswim for...</div>
            <ul>
              <li>Executing the trades you've identified through Terminal or other research</li>
              <li>In-depth technical charting with 400+ studies</li>
              <li>Options chain analysis and strategy evaluation</li>
              <li>Paper trading and backtesting strategies before going live</li>
              <li>Managing your brokerage account and positions</li>
              <li>Free access for Schwab account holders — no additional cost</li>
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
        <h2>Add the intelligence layer to your trading stack</h2>
        <p>Talk to our team. They'll show you what Terminal adds to a workflow that already includes a solid execution platform — dark pool, AI scanner, and live sessions, no pressure.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>5,030 active traders · 4.7★ Trustpilot · dxFeed professional data</p>
      </div>

      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Terminal is a market data and intelligence platform — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. Thinkorswim is a trademark of Charles Schwab Corporation and is referenced here for comparative purposes only. TradeAlgo is not affiliated with Charles Schwab Corporation.
      </div>
    </div>
  )
}
