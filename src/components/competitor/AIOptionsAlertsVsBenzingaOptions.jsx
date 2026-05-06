import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Signal Source',
    rows: [
      { feature: 'Primary signal',         aoa: 'Dark pool + options flow correlation — institutional positioning data', bo: 'Breaking financial news and analyst coverage — news-driven signals' },
      { feature: 'Dark pool data',         aoa: 'Yes — core signal input, correlated with options flow',               bo: 'Not included in any plan' },
      { feature: 'AI signal processing',   aoa: 'AI identifies dark pool + flow correlation; filters majority of signals', bo: 'No AI conviction scoring on options signals; news-based detection' },
    ],
  },
  {
    category: 'Alert Structure',
    rows: [
      { feature: 'Entry price per alert',  aoa: 'Yes — specific entry price on every alert',                   bo: 'Generally not provided — news-driven alerts lack structured entry' },
      { feature: 'Take profit target',     aoa: 'Yes — defined TP on every alert',                             bo: 'Not provided' },
      { feature: 'Stop loss level',        aoa: 'Yes — defined SL on every alert',                             bo: 'Not provided' },
    ],
  },
  {
    category: 'Delivery',
    rows: [
      { feature: 'Alert channel',          aoa: 'Telegram — push alerts in under 30 seconds',                  bo: 'Audio squawk + web browser — not Telegram' },
      { feature: 'Alert latency',          aoa: 'Under 30 seconds from signal detection',                      bo: 'Real-time news delivery; options squawk speed varies' },
      { feature: 'Standalone availability',aoa: 'Yes — standalone product',                                    bo: 'Add-on to Benzinga Essential (~$281/mo annual); requires ~$197/mo Essential base' },
    ],
  },
  {
    category: 'Track Record & Pricing',
    rows: [
      { feature: 'Public trade log',       aoa: 'Yes — every trade logged since Aug 20, 2025; wins and losses', bo: 'No publicly verified complete performance record' },
      { feature: 'Signal frequency',       aoa: '~2–3 high-conviction alerts per week',                        bo: 'Varies with news cycle — volume driven by market events' },
      { feature: 'Effective monthly cost', aoa: 'Available on request',                                        bo: '~$478/mo combined (Essential ~$197/mo + options add-on ~$281/mo annual)' },
    ],
  },
]

const AOA_WINS = [
  {
    heading: 'Institutional flow intelligence vs. news reaction signals',
    body: 'Neural\'s signals come from dark pool and options flow correlation — institutional positioning data that can precede price moves before news breaks. Benzinga Options alerts are driven by breaking financial news and analyst coverage: they tell you what just happened in the market and prompt a reaction to it. These are fundamentally different signal sources that serve different trading strategies.',
  },
  {
    heading: 'Complete trade structure with entry, TP, and SL — not partial alerts',
    body: 'Every Neural alert includes a specific entry price, take profit, stop loss, contract symbol, direction, and expiry. Benzinga options alerts are news-driven and generally do not include a structured entry price, take profit, or stop loss. The subscriber is expected to make those determinations after receiving the alert.',
  },
  {
    heading: 'Telegram delivery in under 30 seconds — no audio squawk required',
    body: 'Neural delivers to Telegram in under 30 seconds. Benzinga\'s options squawk uses an audio feed and web browser delivery. For traders who aren\'t set up for audio squawk during market hours — or who work in environments where audio isn\'t practical — Telegram is a meaningfully more accessible delivery mechanism.',
  },
  {
    heading: 'A standalone product — not a bundled add-on',
    body: 'Neural is a standalone product. Benzinga\'s options squawk requires a Benzinga Essential subscription (~$197/mo) as the base plan, with the options add-on at approximately $281/mo on annual billing — a combined cost of approximately $478/mo for options alerts access. Neural is available independently of any other subscription.',
  },
  {
    heading: 'A public track record that logs wins and losses transparently',
    body: 'Neural has logged every trade since August 20, 2025 — entry, TP, SL, and outcome. Losses are included. Benzinga does not publish a structured, verified log of its options alert outcomes. For news-driven alerts without structured exit parameters, a meaningful track record is difficult to construct even in principle.',
  },
]

const FAQ = [
  {
    q: 'What is Benzinga Options designed for?',
    a: 'The Benzinga options squawk is an add-on feature within the Benzinga Pro platform that alerts subscribers to notable options activity — typically tied to breaking news, earnings events, and analyst activity. It is designed for traders who want to react quickly to news-driven options moves and who are already using Benzinga Pro for financial news. It requires both an Essential plan subscription and the options add-on to access. Traders who want AI-driven flow intelligence with a complete trade structure delivered to Telegram will find Neural is a different kind of product.',
  },
  {
    q: "What's the core difference in signal source?",
    a: "Benzinga options alerts are anchored to financial news — earnings, analyst upgrades, M&A, and breaking market events. The signal is: something happened in the news that matters for options traders. Neural alerts are anchored to institutional positioning data — dark pool prints and options flow correlation that can appear before news events, not in response to them. Both can be useful, but they capture different types of opportunities and serve different trading approaches.",
  },
  {
    q: 'Does Benzinga Options include entry price, take profit, and stop loss per alert?',
    a: 'Benzinga options alerts are generally structured around the news event or unusual activity being flagged — they do not consistently include a defined entry price, take profit target, or stop loss level. The subscriber determines those parameters independently. Neural provides entry, TP, and SL as part of every alert structure — the AI has already made those determinations before the alert is sent.',
  },
  {
    q: 'What does Benzinga Options actually cost?',
    a: "Access to Benzinga's options squawk requires a Benzinga Essential subscription at approximately $197/mo, plus the options add-on at approximately $281/mo on annual billing — a combined cost of approximately $478/mo. The options squawk is not available as a standalone product. Neural pricing is available on request and is a standalone subscription.",
  },
  {
    q: 'Which trader is each product better suited for?',
    a: "Benzinga Options suits traders who are already using Benzinga Pro for financial news and want options alert coverage layered on top — particularly those whose strategy depends on reacting to earnings, analyst ratings, or breaking market events. Neural suits traders who want AI-processed institutional flow intelligence with a complete trade structure — entry, TP, SL — delivered to Telegram, independent of news events. If your edge is news-driven reaction, Benzinga is a natural fit. If your edge is reading institutional positioning before it becomes news, Neural is built for that.",
  },
]

export default function AIOptionsAlertsVsBenzingaOptions() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'AI Options Alerts vs. Benzinga Options (2026) | TradeAlgo',
    description: 'Comparing AI Options Alerts (Neural) and Benzinga Options: AI-driven institutional flow intelligence with complete trade structure vs. news-driven options squawk requiring a Benzinga Essential subscription.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">AI Options Alerts vs. Benzinga Options</h1>
        <div className="cp-vs-bar">
          <div className="cp-vs-product">
            <div className="cp-badge cp-badge-aoa">N</div>
            <div>
              <div className="cp-vs-name">AI Options Alerts</div>
              <div className="cp-vs-by">by TradeAlgo</div>
            </div>
          </div>
          <div className="cp-vs-vs">vs</div>
          <div className="cp-vs-product">
            <div className="cp-badge cp-badge-benzinga">BZ</div>
            <div>
              <div className="cp-vs-name">Benzinga Options</div>
              <div className="cp-vs-by">by Benzinga</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing AI Options Alerts (Neural) and Benzinga Options: AI-driven institutional flow intelligence with a complete trade structure vs. news-driven options squawk available as a paid add-on to Benzinga Essential. Two different signal sources, two different delivery models.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about AI Options Alerts</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Neural goes further</div>
        <h2 className="cp-h2">5 things AI Options Alerts does that Benzinga Options doesn't</h2>
        <div className="cp-wins">
          {AOA_WINS.map((item, i) => (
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
        <h2 className="cp-h2">Institutional flow intelligence vs. news-driven partial alerts</h2>
        <p className="cp-lead">These products use different signal sources and serve different trading approaches. The distinction matters more than price when evaluating which fits your strategy.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">AI Options Alerts (Neural)</div>
            <h3>Institutional positioning before the news, not after</h3>
            <p>Neural correlates dark pool activity and options flow on the same ticker simultaneously. When both signals align, AI conviction filtering determines whether the combined signal meets the threshold to send. The result is a complete trade structure — entry, TP, SL, contract, direction, expiry — pushed to Telegram in under 30 seconds. The signal source is institutional activity, not news reaction.</p>
            <ul>
              <li>Entry price, take profit, and stop loss on every alert</li>
              <li>AI conviction filtering — majority of signals are not sent</li>
              <li>Dark pool + options flow correlation — highest-conviction signal type</li>
              <li>Telegram delivery in under 30 seconds</li>
              <li>Public track record since Aug 2025 — every trade, every result</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Benzinga Options</div>
            <h3>News-driven options squawk — a layer on top of a news platform</h3>
            <p>Benzinga's options squawk surfaces notable options activity tied to breaking financial news, analyst activity, and earnings events. It is an add-on to Benzinga Pro — not a standalone product — and requires both an Essential plan and the options add-on to access (approximately $478/mo combined). Alerts are delivered via audio squawk and web browser, not Telegram. Trade structure parameters are not included per alert.</p>
            <ul>
              <li>News and analyst activity as the primary signal source</li>
              <li>Audio squawk + web delivery</li>
              <li>No entry price, TP, or SL per alert</li>
              <li>Requires Benzinga Essential + separate options add-on</li>
              <li>No publicly verified complete performance record</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Benzinga Options information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">AI Options Alerts</th>
                    <th className="cp-th-mf">Benzinga Options</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.aoa}</td>
                      <td className="cp-td-mf">{row.bo}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Right service, right trader</div>
        <h2 className="cp-h2">Who should choose each?</h2>
        <div className="cp-audience-split">
          <div className="cp-audience cp-audience-ws">
            <div className="cp-audience-label">Choose AI Options Alerts if...</div>
            <ul>
              <li>You want institutional flow intelligence — not news-driven signals</li>
              <li>You need a complete trade structure: entry, TP, and SL per alert</li>
              <li>Telegram delivery suits your trading environment</li>
              <li>You want AI to pre-filter signals — not fire on every news event</li>
              <li>A standalone product (no required base subscription) fits your setup</li>
              <li>You want to evaluate a verified public track record before subscribing</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Benzinga Options if...</div>
            <ul>
              <li>You're already a Benzinga Pro user and want options alerts layered on</li>
              <li>Your strategy is driven by earnings, analyst ratings, and breaking news</li>
              <li>Audio squawk fits your trading environment during market hours</li>
              <li>You're comfortable determining your own entry, TP, and stop loss</li>
              <li>News-driven options reactions are your primary setup type</li>
              <li>You want broader market news coverage alongside options alerts</li>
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
        <h2>See a Neural alert before deciding</h2>
        <p>Talk to our team. They'll walk you through a real alert structure — entry, TP, SL, rationale — and show you the live track record. No pressure.</p>
        <div className="cp-cta-btns">
          <button className="cp-cta-primary">Talk to Sales →</button>
          <button className="cp-cta-secondary">Learn More</button>
        </div>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', marginTop: 20, textAlign: 'center' }}>Neural AI · Live since Aug 2025 · Every trade publicly tracked · Telegram delivery</p>
      </div>

      <div className="cp-legal">
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. AI Options Alerts is a market data and intelligence product — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. Benzinga Options and Benzinga Pro are trademarks of Benzinga and are referenced here for comparative purposes only. TradeAlgo is not affiliated with Benzinga.
      </div>
    </div>
  )
}
