import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Core Data',
    rows: [
      { feature: 'Dark pool data',      terminal: 'Real-time prints with % activity change vs baseline — professional-grade real-time data',  uw: 'Dark pool data via FINRA ATS public record — real-time on paid tiers' },
      { feature: 'Options flow',         terminal: 'Sweeps, blocks, and OI data — filter by size, sentiment, expiry, ticker', uw: 'Real-time options flow tracking — filtered by type, sector, expiry, volume' },
      { feature: 'Data infrastructure',  terminal: 'Professional-grade real-time data infrastructure',    uw: 'Proprietary infrastructure; FINRA ATS public record for dark pool' },
    ],
  },
  {
    category: 'AI & Intelligence',
    rows: [
      { feature: 'AI stock scanner',     terminal: 'TradeGPT scans 10,000+ tickers daily — ranked picks with conviction scores across 1H, 4H, 1D', uw: 'Not available' },
      { feature: 'Sentiment scores',     terminal: 'Per-ticker bullish/bearish % score with news sentiment integration',                              uw: 'Partial — some sentiment indicators available' },
      { feature: 'Swing trade signals',  terminal: 'AI-generated swing trade candidates with multi-day conviction scores',                            uw: 'Not available as a dedicated AI feature' },
    ],
  },
  {
    category: 'Live Access & Alerts',
    rows: [
      { feature: 'Daily live sessions',  terminal: '2 analyst sessions every weekday during market hours — 9:30–10:30am + 10:30–11:30am ET', uw: 'No live analyst sessions included' },
      { feature: 'Trade alerts',         terminal: 'Telegram alerts when flow or dark pool activity crosses significant thresholds',           uw: 'Alerts available — Discord bot integration' },
      { feature: 'Historical data',      terminal: 'Historical Darkflow — replay any ticker\'s dark pool history to build pattern recognition', uw: 'Historical data exports not fully available' },
    ],
  },
  {
    category: 'Platform & Pricing',
    rows: [
      { feature: 'Monthly cost',        terminal: '~$249/mo ($2,995/yr) — all features, no add-ons',                   uw: '~$50–99/mo depending on tier; free tier available with delays' },
      { feature: 'AI scanner',          terminal: 'Included in base subscription',                                       uw: 'Not available — would require a separate tool' },
      { feature: 'Live analyst access', terminal: 'Included — 2 daily sessions Mon–Fri',                                 uw: 'Not included — Discord community only' },
    ],
  },
]

const TERMINAL_WINS = [
  {
    heading: 'TradeGPT AI scanner — Unusual Whales doesn\'t have one',
    body: 'Terminal includes TradeGPT, which scans over 10,000 tickers daily and returns ranked picks with AI conviction scores across 1H, 4H, and 1D timeframes. Unusual Whales provides raw flow and dark pool data — there is no AI layer that interprets the data and surfaces the highest-conviction setups for you.',
  },
  {
    heading: 'Two live analyst sessions every weekday',
    body: 'Terminal subscribers get two daily live sessions during market hours — Eric Armenteros at 9:30–10:30am ET covering dark pool context and 0-DTE setups, and Brian Mitchell at 10:30–11:30am ET for intraday flow reads and trade discipline. Unusual Whales has no live analyst sessions.',
  },
  {
    heading: 'Per-ticker AI sentiment scores with news integration',
    body: 'Every ticker in Terminal carries a bullish/bearish percentage score that integrates options flow activity, dark pool data, price action, and news sentiment into a single conviction metric. Unusual Whales offers partial sentiment indicators — the full AI scoring layer is not available.',
  },
  {
    heading: 'Professional-grade real-time data infrastructure',
    body: 'Terminal is powered by professional-grade real-time data infrastructure — the same calibre used by institutional trading desks. Unusual Whales sources its dark pool data from FINRA ATS public records, which is a different data path with different latency characteristics.',
  },
  {
    heading: 'One platform with the full intelligence stack',
    body: 'To approximate what Terminal includes — dark pool data, options flow, an AI scanner, and daily live sessions — you would need Unusual Whales plus a separate AI stock scanner and a separate live trading room subscription, running across multiple platforms. Terminal integrates all three in one workspace.',
  },
]

const TERMINAL_STACK = [
  '✓  Dark pool data — professional-grade real-time prints',
  '✓  Options flow — sweeps, blocks, OI, full filter set',
  '✓  TradeGPT AI scanner — 10,000+ tickers daily',
  '✓  2 live analyst sessions every weekday',
  '✓  Per-ticker AI sentiment scores',
  '✓  Telegram alerts + Historical Darkflow',
]

const UW_STACK = [
  '•  Unusual Whales (dark pool + flow): ~$50–99/mo',
  '•  + Separate AI scanner subscription: ~$100/mo',
  '•  + Live trading room subscription: ~$100–150/mo',
  '•  = Estimated total: ~$250–350/mo across 3 platforms',
  '•  = No unified AI intelligence layer',
  '•  = Congressional trading data (unique UW feature) included',
]

const FAQ = [
  {
    q: 'What is Unusual Whales designed for?',
    a: "Unusual Whales is built for traders who want to track institutional options flow and dark pool activity, with a particular strength in congressional trading data — a feature unique to the platform. It suits traders who are comfortable interpreting raw flow data themselves and are interested in a broader view of institutional activity including government portfolio disclosures. Traders who want the flow data interpreted for them through an AI scanner — and who want live analyst guidance alongside the data every weekday — will find Terminal structured around exactly that.",
  },
  {
    q: "What's the core difference between Terminal and Unusual Whales?",
    a: "Both platforms provide real-time dark pool data and options flow. The core difference is what happens on top of that data. Unusual Whales gives you the raw flow to interpret yourself, with strong community tools and unique congressional trading data. Terminal adds an AI layer — TradeGPT scans 10,000+ tickers daily and surfaces ranked picks with per-ticker conviction scores — plus two live analyst sessions every weekday where Brian Mitchell and Eric Armenteros read the same data live and walk through how they interpret it.",
  },
  {
    q: 'How does the pricing compare when you factor in what\'s included?',
    a: "Unusual Whales starts at ~$50/mo for real-time data access. To add an AI stock scanner and daily live trading sessions to match Terminal's full feature set, you would need to subscribe to additional platforms — an AI scanner runs approximately $100/mo and a live trading room subscription runs $100–150/mo, bringing the estimated total to $250–350/mo across multiple platforms. Terminal includes all three in one subscription at ~$249/mo, with professional-grade real-time data infrastructure.",
  },
  {
    q: 'Does Unusual Whales have live analyst sessions?',
    a: "Unusual Whales does not include live analyst sessions. The platform provides a Discord community for traders to interact. Terminal includes two structured live sessions every weekday during market hours — Eric Armenteros covers pre-market dark pool context and 0-DTE setups at the open, and Brian Mitchell runs live flow reads and intraday setups through midday. For traders who want data plus daily analyst interpretation, Terminal includes that directly.",
  },
  {
    q: 'Which traders is Terminal most suited for, compared to Unusual Whales?',
    a: "Terminal is built for active traders who want the full intelligence stack in one platform — dark pool data, institutional options flow, an AI scanner interpreting 10,000+ tickers daily, and live analyst sessions every weekday to put it in context. Unusual Whales suits traders who are comfortable analyzing raw flow independently, value congressional trading data as part of their research, and prefer a lower price point. If you want the data interpreted for you — by AI and by analysts, every market day — Terminal is the more appropriate fit.",
  },
]

export default function TerminalVsUnusualWhales() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'Terminal vs. Unusual Whales (2026) | TradeAlgo',
    description: 'Comparing Terminal and Unusual Whales: dark pool data, options flow, AI stock scanner, and live daily sessions vs. institutional flow and dark pool data tools. See which gives active traders more edge.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">Terminal vs. Unusual Whales</h1>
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
            <div className="cp-badge cp-badge-uw">UW</div>
            <div>
              <div className="cp-vs-name">Unusual Whales</div>
              <div className="cp-vs-by">Unusual Whales Inc.</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing Terminal and Unusual Whales: dark pool data, options flow, AI stock scanner, and live daily sessions vs. institutional flow and dark pool data tools. See which gives active traders more edge.</p>
      </div>

      {/* ── HERO CTAs ────────────────────────────────────────────────────── */}
      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about Terminal</button>
      </div>

      {/* ── 5 WINS ───────────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Where Terminal goes further</div>
        <h2 className="cp-h2">5 things Terminal does that Unusual Whales doesn't</h2>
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

      {/* ── CORE DIFFERENCE ──────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">The Core Difference</div>
        <h2 className="cp-h2">Raw flow data vs. an interpreted intelligence platform</h2>
        <p className="cp-lead">Both platforms surface dark pool prints and options flow. The difference is whether the data is interpreted for you — through AI and live analysts — or handed to you to analyze independently.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">Terminal</div>
            <h3>Dark pool + options flow + AI + live sessions, integrated</h3>
            <p>Terminal combines real-time dark pool prints and institutional options flow with TradeGPT — an AI that scans 10,000+ tickers daily and surfaces ranked picks with conviction scores. Two live analysts read the same data every weekday and explain how to act on it.</p>
            <ul>
              <li>Professional-grade real-time data</li>
              <li>Dark pool prints with % activity change vs baseline</li>
              <li>Options flow — sweeps, blocks, OI across all major tickers</li>
              <li>TradeGPT AI scanner — 10,000+ tickers daily</li>
              <li>2 live analyst sessions every weekday, during market hours</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Unusual Whales</div>
            <h3>Institutional flow and dark pool data with congressional tracking</h3>
            <p>Unusual Whales delivers real-time options flow and dark pool data, with a standout feature set around congressional and government portfolio tracking. Traders who want to monitor what elected officials are buying and selling will find Unusual Whales particularly strong in that area. The platform is self-directed — there is no AI scanner or daily live analyst interpretation.</p>
            <ul>
              <li>Real-time options flow and dark pool data</li>
              <li>Congressional and government portfolio tracking (unique feature)</li>
              <li>Whale feed (large equity transactions)</li>
              <li>Discord community and bot integration</li>
              <li>Free tier available (with data delays)</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── COMPARISON TABLE ─────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Unusual Whales information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">Terminal</th>
                    <th className="cp-th-mf">Unusual Whales</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.terminal}</td>
                      <td className="cp-td-mf">{row.uw}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      {/* ── PLATFORM VALUE ───────────────────────────────────────────────── */}
      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Platform Value</div>
        <h2 className="cp-h2">What it would cost to replicate Terminal's feature set</h2>
        <p className="cp-lead">Terminal's price point reflects what's included. Here's how the numbers compare when you stack the tools you'd need to match its full feature set.</p>
        <div className="cp-stack">
          <div className="cp-stack-card cp-stack-terminal">
            <div className="cp-stack-label">Terminal — one subscription</div>
            <div className="cp-stack-price">~$249/mo</div>
            <div className="cp-stack-subtitle">All features included, one platform</div>
            {TERMINAL_STACK.map((line, i) => <div className="cp-stack-line" key={i}>{line}</div>)}
          </div>
          <div className="cp-stack-card cp-stack-comp">
            <div className="cp-stack-label">To replicate with Unusual Whales</div>
            <div className="cp-stack-price">~$250–350/mo</div>
            <div className="cp-stack-subtitle">Estimated cost across multiple platforms</div>
            {UW_STACK.map((line, i) => <div className="cp-stack-line-comp" key={i}>{line}</div>)}
          </div>
        </div>
        <p className="cp-disclaimer">Estimates based on publicly available pricing as of early 2026. Actual costs depend on tier selection. AI scanner pricing based on common market alternatives. This is illustrative, not a guarantee of specific competitor pricing.</p>
      </div>

      {/* ── WHO IS IT FOR ────────────────────────────────────────────────── */}
      <div className="cp-sec">
        <div className="cp-eyebrow">Right platform, right trader</div>
        <h2 className="cp-h2">Who should choose each?</h2>
        <div className="cp-audience-split">
          <div className="cp-audience cp-audience-ws">
            <div className="cp-audience-label">Choose Terminal if...</div>
            <ul>
              <li>You want dark pool + options flow + AI scanner in one platform</li>
              <li>You want the data interpreted for you — not just surfaced</li>
              <li>You want live analyst sessions every weekday to put the data in context</li>
              <li>You trade intraday or swing and want daily ranked AI picks</li>
              <li>You want a single workspace with everything integrated</li>
              <li>Professional-grade real-time data quality matters to you</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Unusual Whales if...</div>
            <ul>
              <li>You want a lower entry price for flow and dark pool data</li>
              <li>Congressional and government portfolio tracking is important to you</li>
              <li>You're comfortable analyzing raw flow data independently</li>
              <li>You want a free tier to test the platform before committing</li>
              <li>Discord community integration fits your workflow</li>
              <li>You don't need an AI scanner or live analyst sessions</li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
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

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div className="cp-cta">
        <div className="cp-cta-eyebrow">Get Started</div>
        <h2>See Terminal live before deciding</h2>
        <p>Talk to our team. They'll walk you through the platform — the dark pool feed, the AI scanner, and what the live sessions look like in practice. No pressure.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>
          5,030 active traders · 4.7★ Trustpilot · professional-grade real-time data
        </p>
      </div>

      {/* ── LEGAL ────────────────────────────────────────────────────────── */}
      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. Terminal is a market data and intelligence platform — it does not provide personalised financial advice. Dark pool data, options flow, and AI-generated sentiment scores are research tools, not trade recommendations. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. Unusual Whales is a trademark of Unusual Whales Inc. and is referenced here for comparative purposes only. TradeAlgo is not affiliated with Unusual Whales Inc.
      </div>
    </div>
  )
}
