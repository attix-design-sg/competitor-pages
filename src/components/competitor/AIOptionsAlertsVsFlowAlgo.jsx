import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'What You Receive',
    rows: [
      { feature: 'Entry price',            aoa: 'Defined entry price on every alert',                          fa: 'Not provided — you determine your own entry from the dashboard' },
      { feature: 'Take profit target',     aoa: 'Defined TP on every alert',                                   fa: 'Not provided — no exit targets' },
      { feature: 'Stop loss level',        aoa: 'Defined SL on every alert',                                   fa: 'Not provided — risk management is on the subscriber' },
    ],
  },
  {
    category: 'Signal & Delivery',
    rows: [
      { feature: 'Delivery model',         aoa: 'Push alerts to Telegram — trade structure delivered in under 30 seconds', fa: 'Web dashboard — you monitor it; no push trade structure' },
      { feature: 'Signal processing',      aoa: 'AI correlates dark pool + options flow; majority of signals filtered out', fa: 'Threshold-based scanning — if volume hits parameters, it appears on screen' },
      { feature: 'Dark pool integration',  aoa: 'Dark pool + options flow correlation is the highest-conviction signal type', fa: 'Dark pool feed ("dark bar") — raw prints on dashboard, no AI layer' },
    ],
  },
  {
    category: 'AI & Conviction',
    rows: [
      { feature: 'AI conviction scoring',  aoa: 'Yes — AI determines whether combined signal meets send threshold',  fa: 'No — dashboard displays what meets detection parameters; no AI conviction scoring' },
      { feature: 'Signal frequency',       aoa: '~2–3 high-conviction alerts per week',                               fa: 'Continuous — you watch the scanner; volume of activity determines what you see' },
      { feature: 'Subscriber action required', aoa: 'Minimal — alert arrives with full trade structure ready to act on', fa: 'High — subscriber monitors dashboard and decides their own structure' },
    ],
  },
  {
    category: 'Track Record & Pricing',
    rows: [
      { feature: 'Public trade log',       aoa: 'Yes — every trade logged since Aug 20, 2025; wins and losses',   fa: 'Not applicable — FlowAlgo is a scanner, not a trade recommendation service' },
      { feature: 'Performance accountability', aoa: 'Full entry, TP, SL, and outcome on public record',           fa: 'No trade record — results depend entirely on subscriber interpretation' },
      { feature: 'Monthly cost',           aoa: 'Available on request',                                            fa: '~$297/mo' },
    ],
  },
]

const AOA_WINS = [
  {
    heading: 'An alert service vs. a dashboard you have to watch',
    body: 'FlowAlgo is a scanner — it displays real-time sweeps, blocks, unusual volume, and dark pool prints on a web dashboard. You monitor it. Neural is an alert service — the AI watches the data, determines conviction, and pushes a complete trade structure to your Telegram in under 30 seconds. The difference is active monitoring vs. passive receipt of high-conviction recommendations.',
  },
  {
    heading: 'Entry, TP, and SL already determined — not left to the subscriber',
    body: 'Neural alerts include specific entry price, take profit target, stop loss level, contract symbol, direction, and expiry. With FlowAlgo, the subscriber sees raw flow data and must determine their own entry, exit, and risk parameters before placing a trade. That\'s a significant decision burden that Neural eliminates.',
  },
  {
    heading: 'AI conviction filtering that rejects most signals before they reach you',
    body: 'FlowAlgo detection is threshold-based — activity that meets size or volume parameters appears on the dashboard. Neural applies an AI layer that correlates dark pool and options flow simultaneously and filters out the majority of signals before sending. Fewer alerts, higher conviction per alert, is a deliberate design choice — not a limitation.',
  },
  {
    heading: 'A public track record that can be evaluated before subscribing',
    body: 'Neural has logged every trade since August 20, 2025 — entry, TP, SL, and result. Because FlowAlgo is a scanner rather than a trade recommendation service, there is no equivalent performance log. Subscriber outcomes depend entirely on how they interpret the data, so no apples-to-apples comparison of results is possible.',
  },
  {
    heading: 'Dark pool correlation used as a signal input — not just a raw feed',
    body: 'FlowAlgo includes dark pool data as a feed on the dashboard. Neural uses dark pool activity as one half of a correlation signal — when dark pool and options flow align on the same ticker simultaneously, that is Neural\'s highest-conviction signal type. The raw data and the AI-interpreted correlation are different inputs for different purposes.',
  },
]

const FAQ = [
  {
    q: 'What is FlowAlgo designed for?',
    a: 'FlowAlgo is a real-time options and dark pool scanning platform. It displays unusual sweeps, block trades, and dark pool prints on a web dashboard, allowing subscribers to monitor institutional activity as it occurs across the market. It suits traders who want to build their own thesis from raw flow data and who are comfortable monitoring a dashboard during market hours. Traders who want a structured trade delivered to them — with entry, TP, and SL already defined — will find Neural is a different type of product.',
  },
  {
    q: "What's the fundamental difference between a scanner and an alert service?",
    a: "A scanner like FlowAlgo surfaces data you then interpret. An alert service like Neural interprets the data for you and delivers a structured trade recommendation. With FlowAlgo, after you see an unusual sweep appear on the dashboard, you still need to decide: Is this worth acting on? What is my entry? Where is my stop? What contract? What expiry? Neural's AI answers those questions before the alert is sent.",
  },
  {
    q: 'Does FlowAlgo use AI to filter or score its signals?',
    a: 'FlowAlgo uses threshold-based detection — activity that meets certain volume, size, or sweep parameters is displayed on the dashboard. There is no AI conviction layer that cross-references dark pool and options flow on the same ticker and decides whether the combined signal is worth sending. Neural applies that filtering step, which is why it sends approximately 2–3 alerts per week rather than continuously surfacing detections.',
  },
  {
    q: 'Can you evaluate FlowAlgo\'s performance before subscribing?',
    a: "Because FlowAlgo is a scanner rather than a trade recommendation service, there is no public performance log of its alerts. Subscriber outcomes vary entirely based on how individuals interpret the data — their entry timing, contract selection, position sizing, and exit decisions. Neural logs every alert sent since August 20, 2025 — entry, TP, SL, and outcome — so prospective subscribers can evaluate the AI's track record directly.",
  },
  {
    q: 'Which type of trader suits each product better?',
    a: "FlowAlgo suits experienced options traders who want maximum raw data — real-time sweeps, blocks, and dark pool prints — and who enjoy building their own trade structures from that data. It requires active monitoring during market hours and significant decision-making after each detection. Neural suits traders who want high-conviction structured recommendations delivered directly to Telegram, with entry, TP, and SL already defined, and who prefer fewer, more selective alerts over continuous data streams.",
  },
]

export default function AIOptionsAlertsVsFlowAlgo() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'AI Options Alerts vs. FlowAlgo (2026) | TradeAlgo',
    description: 'Comparing AI Options Alerts (Neural) and FlowAlgo: AI-structured trade recommendations pushed to Telegram vs. a real-time options and dark pool scanner dashboard you monitor yourself.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">AI Options Alerts vs. FlowAlgo</h1>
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
            <div className="cp-badge cp-badge-fa">FA</div>
            <div>
              <div className="cp-vs-name">FlowAlgo</div>
              <div className="cp-vs-by">FlowAlgo</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing AI Options Alerts (Neural) and FlowAlgo: AI-structured trade recommendations pushed to Telegram in under 30 seconds vs. a real-time options and dark pool scanning dashboard you monitor and interpret yourself. Two fundamentally different approaches to acting on institutional flow data.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about AI Options Alerts</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Neural goes further</div>
        <h2 className="cp-h2">5 things AI Options Alerts does that FlowAlgo doesn't</h2>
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
        <h2 className="cp-h2">Raw scanner data vs. AI-structured trade delivered to Telegram</h2>
        <p className="cp-lead">FlowAlgo and Neural both draw on institutional options and dark pool data. The gap is in what happens between the data and your trading decision.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">AI Options Alerts (Neural)</div>
            <h3>AI converts flow data into a trade structure before you see it</h3>
            <p>Neural monitors dark pool and options flow continuously, identifies simultaneous correlation on the same ticker, applies AI conviction filtering to reject the majority of signals, and pushes a complete trade structure to Telegram. By the time an alert reaches you, the AI has already determined entry, take profit, stop loss, contract, direction, and expiry.</p>
            <ul>
              <li>Entry price, take profit, and stop loss on every alert</li>
              <li>AI conviction filtering — majority of signals are not sent</li>
              <li>Dark pool + options flow correlation — highest-conviction signal type</li>
              <li>Telegram delivery in under 30 seconds</li>
              <li>Public track record since Aug 2025 — every trade, every result</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">FlowAlgo</div>
            <h3>A scanner that surfaces data — the trade structure is up to you</h3>
            <p>FlowAlgo displays real-time sweeps, block trades, unusual volume, and dark pool prints on a web dashboard. When you see a detection, you decide whether it is worth acting on, what your entry is, where your stop goes, and which contract to use. The platform surfaces the data; the trade structure is entirely your own construction. It is a research and monitoring tool, not a recommendation service.</p>
            <ul>
              <li>Real-time sweeps, blocks, and unusual volume on dashboard</li>
              <li>Dark pool prints ("dark bar") included in the feed</li>
              <li>Threshold-based detection — no AI conviction scoring</li>
              <li>Web-based — active monitoring required during market hours</li>
              <li>No entry, TP, or SL provided — subscriber determines trade structure</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">FlowAlgo information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">AI Options Alerts</th>
                    <th className="cp-th-mf">FlowAlgo</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.aoa}</td>
                      <td className="cp-td-mf">{row.fa}</td>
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
              <li>You want a complete trade structure — entry, TP, SL — without doing the analysis yourself</li>
              <li>You can't monitor a dashboard during market hours</li>
              <li>You want AI to pre-filter signals down to high-conviction plays only</li>
              <li>Telegram push delivery fits your trading workflow</li>
              <li>You want to evaluate a public track record before subscribing</li>
              <li>You prefer 2–3 structured alerts per week over continuous data streams</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider FlowAlgo if...</div>
            <ul>
              <li>You want maximum raw flow data to build your own trade thesis</li>
              <li>You're comfortable monitoring a dashboard during market hours</li>
              <li>You have a systematic process for converting flow detections into trades</li>
              <li>You want broader market coverage across all unusual activity</li>
              <li>You prefer to control every aspect of your entry, sizing, and exit</li>
              <li>A web-based research platform suits your existing workflow</li>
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
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. AI Options Alerts is a market data and intelligence product — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. FlowAlgo is referenced here for comparative purposes only. TradeAlgo is not affiliated with FlowAlgo.
      </div>
    </div>
  )
}
