import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'Alert Structure',
    rows: [
      { feature: 'Entry price per alert',  aoa: 'Yes — specific entry price on every alert',                   cf: 'No — direction only; entry is your own call' },
      { feature: 'Take profit target',     aoa: 'Yes — defined TP on every alert',                             cf: 'No — no exit targets provided' },
      { feature: 'Stop loss level',        aoa: 'Yes — defined SL on every alert',                             cf: 'No — no stop loss provided' },
    ],
  },
  {
    category: 'Signal Intelligence',
    rows: [
      { feature: 'Signal source',          aoa: 'Dark pool + options flow correlation — AI identifies simultaneous signal on same ticker', cf: 'Unusual options flow detection — sweeps and large volume' },
      { feature: 'AI conviction filtering',aoa: 'Yes — majority of signals filtered out before delivery; only high-conviction alerts sent', cf: 'No AI filtering — threshold-based detection; volume defines a "hit"' },
      { feature: 'Signal frequency',       aoa: '~2–3 high-conviction alerts per week',                        cf: 'Multiple alerts per day — lower selectivity' },
    ],
  },
  {
    category: 'Delivery & Speed',
    rows: [
      { feature: 'Delivery channel',       aoa: 'Telegram — under 30 seconds from signal detection',           cf: 'Discord — delivery speed subject to platform notification lag' },
      { feature: 'Alert latency',          aoa: 'Under 30 seconds',                                            cf: 'Discord push notification timing — not guaranteed sub-30s' },
      { feature: 'Platform dependency',    aoa: 'Telegram — lightweight, push-native, no community noise',     cf: 'Discord — community chat runs alongside alerts; noise factor high' },
    ],
  },
  {
    category: 'Track Record & Pricing',
    rows: [
      { feature: 'Public trade log',       aoa: 'Yes — every trade logged since Aug 20, 2025; wins and losses', cf: 'No publicly verified complete trade record' },
      { feature: 'Performance transparency',aoa: 'Full entry, TP, SL, and outcome on record — no cherry-picking', cf: 'No structured performance log; community results vary' },
      { feature: 'Pricing',                aoa: 'Available on request',                                        cf: '~$49–99/mo' },
    ],
  },
]

const AOA_WINS = [
  {
    heading: 'Complete trade structure — not just a direction call',
    body: 'Every Neural alert includes a specific entry price, take profit target, stop loss level, contract symbol, direction, and expiry. Cheddar Flow alerts tell you direction and contract — what you pay, where you exit if it works, and where you cut if it doesn\'t are your own problem to solve. That\'s not a complete trade, it\'s a prompt to start researching one.',
  },
  {
    heading: 'AI conviction filtering that rejects the majority of signals',
    body: 'Neural uses AI to correlate dark pool prints and options flow on the same ticker simultaneously — a higher-conviction signal than either source alone. The majority of potential signals are filtered out before any alert is sent. Cheddar Flow uses threshold-based detection: if unusual volume is detected, an alert fires. There is no AI layer deciding whether the signal is worth acting on.',
  },
  {
    heading: 'Telegram delivery in under 30 seconds — no Discord noise',
    body: 'Neural alerts arrive via Telegram in under 30 seconds from signal detection. Cheddar Flow delivers through Discord, where notification speed depends on platform lag and your device notification settings — and where alerts compete visually with community discussion in the same interface.',
  },
  {
    heading: 'A public track record that shows every trade — including losses',
    body: 'Every Neural trade has been logged since August 20, 2025 — entry, TP, SL, outcome. Wins and losses. Cheddar Flow does not publish a structured, verified performance log. Knowing what actually happened on past trades, not just the ones that worked, is the only honest basis for evaluating an alert service.',
  },
  {
    heading: 'Dark pool and options flow correlation — the highest-conviction signal type',
    body: 'Neural\'s highest-conviction alerts are triggered when dark pool activity and options flow align on the same ticker at the same time. Cheddar Flow tracks unusual options flow, but does not layer dark pool data into its signal logic. The correlation of two independent institutional signals simultaneously is a meaningfully different input than either signal alone.',
  },
]

const FAQ = [
  {
    q: 'What is Cheddar Flow designed for?',
    a: 'Cheddar Flow is a Discord-based community platform that alerts members to unusual options activity — large sweeps, high-volume plays, and notable flow on individual tickers. It suits traders who want to see what options flow is doing in real time and interpret those signals themselves within a community setting. Traders who want a complete trade structure with defined entry, take profit, and stop loss on every alert, delivered directly to Telegram without community noise, will find Neural structured differently.',
  },
  {
    q: "What's the core difference between the alert quality?",
    a: 'Cheddar Flow alerts indicate that unusual options activity was detected — direction and contract are included, but entry price, take profit, and stop loss are not. Neural alerts are complete trade structures: every alert includes entry price, TP, SL, contract symbol, direction, and expiry. The AI has already determined that the signal meets a conviction threshold before it is sent. These are different products: one surfaces flow data, the other delivers structured trade recommendations derived from that data.',
  },
  {
    q: 'Does Cheddar Flow use AI to filter its signals?',
    a: 'Cheddar Flow detects unusual options activity using threshold-based logic — if volume or sweep size meets certain criteria, an alert fires. There is no AI conviction scoring that compares dark pool data against options flow on the same ticker to determine whether the combined signal is worth sending. Neural applies that AI layer before delivery, which is why it sends approximately 2–3 alerts per week rather than multiple per day.',
  },
  {
    q: 'Does either service have a public performance record?',
    a: 'Neural has logged every trade since August 20, 2025 — entry, TP, SL, and outcome, including losses. Cheddar Flow does not publish a structured, independently verifiable trade log. Community discussion of outcomes exists, but that is not the same as a complete, consistent record of every alert sent and its result.',
  },
  {
    q: 'Which service suits a trader who wants to act quickly on alerts?',
    a: 'Neural is designed for fast execution: alerts arrive via Telegram in under 30 seconds, and every alert already contains everything needed to place a trade — entry, TP, SL, and contract details. Cheddar Flow alerts arrive via Discord and do not include entry or exit parameters. A Cheddar Flow subscriber still needs to decide their own entry price, size, stop, and target before placing a trade. Neural shortens that decision loop significantly.',
  },
]

export default function AIOptionsAlertsVsCheddarFlow() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'AI Options Alerts vs. Cheddar Flow (2026) | TradeAlgo',
    description: 'Comparing AI Options Alerts (Neural) and Cheddar Flow: AI-structured trade recommendations with entry, TP, and SL vs. Discord-based unusual options flow detection. See which suits active options traders best.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">AI Options Alerts vs. Cheddar Flow</h1>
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
            <div className="cp-badge cp-badge-cf">CF</div>
            <div>
              <div className="cp-vs-name">Cheddar Flow</div>
              <div className="cp-vs-by">Cheddar Flow</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing AI Options Alerts (Neural) and Cheddar Flow: AI-structured trade recommendations with defined entry, take profit, and stop loss vs. Discord-based unusual options flow detection with direction-only alerts. See which is the better fit for your trading workflow.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about AI Options Alerts</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Neural goes further</div>
        <h2 className="cp-h2">5 things AI Options Alerts does that Cheddar Flow doesn't</h2>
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
        <h2 className="cp-h2">A complete trade structure vs. a direction-only flow alert</h2>
        <p className="cp-lead">Both products use options flow data. The difference is what you receive from it — and how much work remains on your side before you can place a trade.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">AI Options Alerts (Neural)</div>
            <h3>The AI does the structure work before the alert fires</h3>
            <p>Neural identifies dark pool and options flow correlation on the same ticker simultaneously — then AI conviction filtering determines whether the combined signal meets the threshold to send. What arrives in your Telegram is a complete trade: entry price, take profit, stop loss, contract, direction, and expiry. You don't need to make those decisions after the alert.</p>
            <ul>
              <li>Entry price, take profit, and stop loss on every alert</li>
              <li>AI conviction filtering — majority of signals are not sent</li>
              <li>Dark pool + options flow correlation — highest-conviction signal type</li>
              <li>Telegram delivery in under 30 seconds</li>
              <li>Public track record since Aug 2025 — every trade, every result</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">Cheddar Flow</div>
            <h3>Flow detection that tells you what happened — not what to do</h3>
            <p>Cheddar Flow identifies unusual options activity — large sweeps, high-volume plays — and alerts the Discord community. Direction and contract are included. Entry price, take profit, and stop loss are not. Interpreting the signal, deciding your entry, sizing, and exit plan is still your job after the alert arrives. The platform also doubles as a community discussion space, which means alerts arrive in a noisy environment.</p>
            <ul>
              <li>Unusual options flow detection — sweeps and large volume</li>
              <li>Direction and contract symbol provided per alert</li>
              <li>No entry price, TP, or SL — exit planning is on the subscriber</li>
              <li>Discord delivery — community chat alongside alerts</li>
              <li>No structured public performance log</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">Cheddar Flow information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">AI Options Alerts</th>
                    <th className="cp-th-mf">Cheddar Flow</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.aoa}</td>
                      <td className="cp-td-mf">{row.cf}</td>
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
              <li>You want a complete trade structure — entry, TP, SL — on every alert</li>
              <li>You trade options and want to act fast without additional decision-making</li>
              <li>You want AI to filter signals before they reach you — not just detect volume</li>
              <li>Telegram delivery in under 30 seconds fits your workflow</li>
              <li>You want a public, verified track record you can evaluate before subscribing</li>
              <li>You prefer fewer, high-conviction alerts over a high volume of flow detections</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider Cheddar Flow if...</div>
            <ul>
              <li>You want to see raw unusual options flow and interpret signals yourself</li>
              <li>You're comfortable determining your own entry, TP, and stop loss</li>
              <li>You enjoy a community environment where other traders discuss the flow</li>
              <li>Discord fits naturally into your existing trading workflow</li>
              <li>You want more frequent alerts and broader flow coverage</li>
              <li>A lower monthly price point is an important constraint</li>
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
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. AI Options Alerts is a market data and intelligence product — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. Cheddar Flow is referenced here for comparative purposes only. TradeAlgo is not affiliated with Cheddar Flow.
      </div>
    </div>
  )
}
