import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Data',
    rows: [
      { feature: 'Dark pool data',      terminal: 'Real-time prints with % activity change vs baseline — professional-grade real-time data', bbs: 'Real-time dark pool data included (varies by tier)' },
      { feature: 'Options flow',         terminal: 'Sweeps, blocks, and OI data — filter by size, sentiment, expiry, ticker', bbs: 'Algorithm-driven options flow scanner — 5 alert categories' },
      { feature: 'Data infrastructure',  terminal: 'Professional-grade real-time data infrastructure',          bbs: 'Proprietary algorithm-based scanning infrastructure' },
    ],
  },
  {
    category: 'AI & Intelligence',
    rows: [
      { feature: 'AI stock scanner',     terminal: 'TradeGPT scans 10,000+ tickers daily — ranked picks with conviction scores', bbs: 'Not available — algo-based scanner, not AI-driven' },
      { feature: 'Sentiment scores',     terminal: 'Per-ticker bullish/bearish % score with news sentiment integration',        bbs: 'Not available' },
      { feature: 'Swing trade signals',  terminal: 'AI-generated swing trade candidates with multi-day conviction scores',     bbs: 'Not available as an AI feature' },
    ],
  },
  {
    category: 'Live Access & Education',
    rows: [
      { feature: 'Daily live sessions',   terminal: '2 analyst sessions every weekday — flow and dark pool specialists',          bbs: 'Live trading rooms + team trader guidance (community-oriented)' },
      { feature: 'Session focus',          terminal: 'Dark pool context, options flow reads, 0-DTE setups, intraday discipline', bbs: 'Community-driven trading rooms; content varies by session' },
      { feature: 'Trade alerts',           terminal: 'Telegram alerts for significant flow and dark pool threshold crossings',    bbs: 'Options alert system — 5 categories (Swift Bullish, Repeater, etc.)' },
    ],
  },
  {
    category: 'Platform & Pricing',
    rows: [
      { feature: 'Monthly cost',        terminal: '~$249/mo ($2,995/yr) — all features included',                      bbs: '~$59–99/mo depending on tier (Options Basic to Premium)' },
      { feature: 'AI scanner',          terminal: 'Included in base subscription',                                       bbs: 'Not available — would require a separate tool' },
      { feature: 'Sentiment scoring',   terminal: 'Included — per ticker with news sentiment integration',               bbs: 'Not included' },
    ],
  },
]

const TERMINAL_WINS = [
  {
    heading: 'TradeGPT AI scanner — BlackBoxStocks doesn\'t have one',
    body: 'Terminal includes TradeGPT, an AI that scans over 10,000 tickers daily and returns ranked picks with conviction scores across 1H, 4H, and 1D timeframes. BlackBoxStocks uses an algorithm-based scanner that monitors for options flow activity — it is not an AI model that produces ranked picks with sentiment scores.',
  },
  {
    heading: 'Per-ticker AI sentiment scores',
    body: 'Every ticker in Terminal carries a bullish/bearish percentage score integrating options flow, dark pool data, price action, and news sentiment into a single conviction metric. BlackBoxStocks does not offer per-ticker AI sentiment scoring.',
  },
  {
    heading: 'Professional-grade real-time data infrastructure',
    body: 'Terminal is powered by professional-grade real-time data infrastructure — the same calibre used by institutional trading desks. BlackBoxStocks uses a proprietary algorithm-based scanning infrastructure. For traders where data quality and latency matter, the difference in data infrastructure is worth evaluating.',
  },
  {
    heading: 'Structured daily sessions from flow and dark pool specialists',
    body: "Terminal's two daily live sessions are run by analysts who specialize specifically in reading dark pool data and options flow — Eric Armenteros (0-DTE and dark pool) and Brian Mitchell (intraday flow and discipline). BlackBoxStocks offers live trading rooms and community sessions, but the focus and format is different.",
  },
  {
    heading: 'AI scanner + professional-grade data included — no separate subscription needed',
    body: 'To add an AI stock scanner to BlackBoxStocks you would need a separate tool (~$100/mo). Terminal includes TradeGPT, professional-grade real-time data, and daily live sessions all within the same subscription. The per-feature cost breakdown works in Terminal\'s favour for traders who need the full stack.',
  },
]

const TERMINAL_STACK = [
  '✓  Dark pool data — professional-grade real-time prints',
  '✓  Options flow — sweeps, blocks, OI, full filter set',
  '✓  TradeGPT AI scanner — 10,000+ tickers daily',
  '✓  2 specialist live sessions every weekday',
  '✓  Per-ticker AI sentiment scores',
  '✓  Telegram alerts + Historical Darkflow',
]

const BBS_STACK = [
  '•  BlackBoxStocks Premium (flow + dark pool + rooms): ~$99/mo',
  '•  + Separate AI scanner subscription: ~$100/mo',
  '•  = Estimated total: ~$200/mo across 2 platforms',
  '•  = Proprietary data (not professional-grade real-time data)',
  '•  = No AI sentiment scoring layer',
  '•  = Community rooms included — strong for peer interaction',
]

const FAQ = [
  {
    q: 'What is BlackBoxStocks designed for?',
    a: "BlackBoxStocks is built for active day traders who want a combination of options flow scanning, dark pool data, and a live community trading room environment. The platform's algorithmic scanner monitors for options flow patterns across categories like Swift Bullish and Repeater alerts. It suits traders who value community-based learning and peer discussion alongside data. Traders who want an AI layer on top of the data — with per-ticker conviction scores and specialist-led live sessions focused specifically on dark pool and flow interpretation — will find Terminal structured around that.",
  },
  {
    q: "What's the core difference between Terminal and BlackBoxStocks?",
    a: "Both platforms provide real-time dark pool data and options flow. The core difference is the intelligence layer. BlackBoxStocks uses a proprietary algorithm to scan for options activity patterns and offers community trading rooms. Terminal adds TradeGPT — an AI that scans 10,000+ tickers daily and produces ranked picks with per-ticker sentiment scores — and two daily live sessions run by analysts who specialize specifically in dark pool and flow interpretation. Terminal also uses professional-grade real-time data infrastructure used by institutional desks.",
  },
  {
    q: 'How does the pricing compare when you factor in what\'s included?',
    a: "BlackBoxStocks Premium runs ~$99/mo. To add an AI stock scanner to that, you'd need a separate subscription at approximately $100/mo, bringing the estimated total to around $200/mo — though without Terminal's professional-grade data quality or per-ticker sentiment scoring. Terminal at ~$249/mo includes the AI scanner, professional-grade real-time data, sentiment scores, and two daily live sessions from specialist analysts, all in one platform. For traders who need the full stack, the all-in pricing compares well.",
  },
  {
    q: 'Does BlackBoxStocks have live analyst sessions?',
    a: "BlackBoxStocks includes live trading rooms and team trader guidance as part of its subscription. These are community-oriented sessions where traders share ideas and discuss setups. Terminal's two daily sessions are structured around reading the Terminal data specifically — Eric Armenteros covers pre-market dark pool context and 0-DTE setups at the open (9:30–10:30am ET), and Brian Mitchell runs live intraday flow reads and discipline (10:30–11:30am ET). The sessions are included in every Terminal subscription with no add-on fee.",
  },
  {
    q: 'Which traders is Terminal most suited for, compared to BlackBoxStocks?',
    a: "Terminal is best suited for active traders who want dark pool data and options flow interpreted by AI — not just surfaced as raw alerts — combined with daily live analyst sessions from flow specialists. BlackBoxStocks suits traders who value a community trading room environment alongside their flow data, and who are comfortable with algorithm-based scanning without an AI conviction layer. If per-ticker sentiment scores, professional-grade real-time data quality, and structured daily interpretation matter to you, Terminal is the more appropriate fit.",
  },
]

export default function TerminalVsBlackBoxStocks() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Terminal vs. BlackBoxStocks (2026) | TradeAlgo',
    description: 'Comparing Terminal and BlackBoxStocks: professional-grade dark pool data, options flow, AI scanner, and daily live sessions vs. algorithmic flow scanning and community trading rooms.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Terminal vs. BlackBoxStocks</h1>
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
            <div className="cp-badge cp-badge-bbs">BB</div>
            <div>
              <div className="cp-vs-name">BlackBoxStocks</div>
              <div className="cp-vs-by">BlackBoxStocks Inc. (BLBX)</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Terminal and BlackBoxStocks: professional-grade dark pool data, options flow, AI scanner, and daily live sessions vs. algorithmic flow scanning and community trading rooms.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Terminal</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Terminal goes further</div>
        <h2 className="cp-h2">5 things Terminal does that BlackBoxStocks doesn't</h2>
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
        <h2 className="cp-h2">AI-interpreted intelligence vs. algorithmic scanning with community</h2>
        <p className="cp-lead">Both platforms surface dark pool and options flow data. The difference is the intelligence layer on top and how the data is delivered to you.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Terminal</div>
            <h3>Flow data + AI interpretation + specialist live sessions</h3>
            <p>Terminal layers TradeGPT's AI scanner and per-ticker sentiment scores on top of real-time dark pool and options flow data. Two daily live sessions from dark pool and flow specialists put the data in context every market day.</p>
            <ul>
              <li>Professional-grade real-time data</li>
              <li>TradeGPT AI scanner — 10,000+ tickers, daily ranked picks</li>
              <li>Per-ticker sentiment scores (flow + dark pool + news integrated)</li>
              <li>2 specialist live sessions daily, Mon–Fri</li>
              <li>Telegram alerts + Historical Darkflow</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">BlackBoxStocks</div>
            <h3>Algorithmic scanning with live community trading rooms</h3>
            <p>BlackBoxStocks scans 11,000+ stocks multiple times per second using a proprietary algorithm and flags options flow in five alert categories. Its live trading rooms and Discord community are a genuine strength for traders who want to learn alongside others and discuss setups in real time.</p>
            <ul>
              <li>Algo-based scanner (not AI conviction scoring)</li>
              <li>5 options alert categories including Repeater and Swift Bullish</li>
              <li>Dark pool volume profile charting</li>
              <li>Live community trading rooms + Discord</li>
              <li>BlackBox Bootcamp (3-hour intro course)</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">BlackBoxStocks information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Terminal</th>
                    <th className="cp-th-mf">BlackBoxStocks</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.terminal}</td>
                      <td className="cp-td-mf">{row.bbs}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Platform Value</div>
        <h2 className="cp-h2">What it would cost to replicate Terminal's feature set</h2>
        <p className="cp-lead">BlackBoxStocks covers dark pool and options flow well. Adding the AI scanner layer Terminal includes requires a separate subscription.</p>
        <div className="cp-stack">
          <div className="cp-stack-card cp-stack-terminal">
            <div className="cp-stack-label">Terminal — one subscription</div>
            <div className="cp-stack-price">~$249/mo</div>
            <div className="cp-stack-subtitle">All features included, one platform</div>
            {TERMINAL_STACK.map((line, i) => <div className="cp-stack-line" key={i}>{line}</div>)}
          </div>
          <div className="cp-stack-card cp-stack-comp">
            <div className="cp-stack-label">To replicate with BlackBoxStocks</div>
            <div className="cp-stack-price">~$200/mo+</div>
            <div className="cp-stack-subtitle">Estimated cost to match core features</div>
            {BBS_STACK.map((line, i) => <div className="cp-stack-line-comp" key={i}>{line}</div>)}
          </div>
        </div>
        <p className="cp-disclaimer">Estimates based on publicly available pricing as of early 2026. Actual costs depend on tier selection. This is illustrative, not a guarantee of specific competitor pricing.</p>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Right platform, right trader</div>
        <h2 className="cp-h2">Who should choose each?</h2>
        <div className="cp-audience-split">
          <div className="cp-audience cp-audience-ws">
            <div className="cp-audience-label">Choose Terminal if...</div>
            <ul>
              <li>You want dark pool + flow + AI scanner in one integrated platform</li>
              <li>Per-ticker AI sentiment scoring matters to your decision-making</li>
              <li>You want specialist-led daily sessions focused on flow interpretation</li>
              <li>Professional-grade real-time data quality is important to you</li>
              <li>You trade intraday or swing and want ranked AI picks daily</li>
              <li>You prefer a structured daily workflow over a community chat format</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider BlackBoxStocks if...</div>
            <ul>
              <li>You value a community trading room environment as part of your process</li>
              <li>Algorithm-based flow alerts (without an AI layer) suit your workflow</li>
              <li>You're at an earlier stage and want peer-driven learning alongside data</li>
              <li>A lower price point is a priority</li>
              <li>Dark pool volume profile charting fits your technical approach</li>
              <li>Discord community integration is part of how you trade</li>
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
        <p>Talk to our team. They'll walk you through the dark pool feed, the AI scanner, and what the daily live sessions look like in practice.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>5,030 active traders · 4.7★ Trustpilot · professional-grade real-time data</p>
      </div>

      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Terminal is a market data and intelligence platform — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. BlackBoxStocks is a trademark of BlackBoxStocks Inc. (Nasdaq: BLBX) and is referenced here for comparative purposes only. TradeAlgo is not affiliated with BlackBoxStocks Inc.
      </div>
    </div>
  )
}
