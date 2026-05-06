import { useNavigate } from 'react-router-dom'
import { usePageMeta } from '../../hooks/usePageMeta'

const COMPARISON = [
  {
    category: 'What You Receive',
    rows: [
      { feature: 'Entry price per alert',  aoa: 'Yes — specific entry price on every alert',                   oh: 'No — anomaly reporting does not include structured trade entry' },
      { feature: 'Take profit target',     aoa: 'Yes — defined TP on every alert',                             oh: 'No — not provided' },
      { feature: 'Stop loss level',        aoa: 'Yes — defined SL on every alert',                             oh: 'No — not provided' },
    ],
  },
  {
    category: 'Signal Processing',
    rows: [
      { feature: 'Signal source',          aoa: 'Dark pool + options flow correlation — AI identifies simultaneous signal on same ticker', oh: 'Volume and size threshold detection — flags large or unusual options plays' },
      { feature: 'AI conviction scoring',  aoa: 'Yes — AI filters majority of signals; only high-conviction alerts sent', oh: 'No AI filtering — threshold-based detection; qualifying activity is reported' },
      { feature: 'Signal output',          aoa: 'Structured trade recommendation — AI converts signal to full trade structure', oh: 'Anomaly report — flags that unusual activity was detected; interpretation is on subscriber' },
    ],
  },
  {
    category: 'Delivery',
    rows: [
      { feature: 'Delivery channel',       aoa: 'Telegram — push alerts in under 30 seconds',                 oh: 'Web and email — no Telegram' },
      { feature: 'Alert latency',          aoa: 'Under 30 seconds from signal detection',                     oh: 'Web and email delivery timing — not guaranteed sub-30s' },
      { feature: 'Alert frequency',        aoa: '~2–3 high-conviction alerts per week',                       oh: 'Multiple reports per day — broader coverage of unusual activity across the market' },
    ],
  },
  {
    category: 'Track Record & Pricing',
    rows: [
      { feature: 'Public trade log',       aoa: 'Yes — every trade logged since Aug 20, 2025; wins and losses', oh: 'No publicly verified complete trade record' },
      { feature: 'Performance accountability', aoa: 'Full entry, TP, SL, and outcome on public record',        oh: 'No structured performance log — anomaly detection, not trade recommendation service' },
      { feature: 'Monthly cost',           aoa: 'Available on request',                                        oh: '~$150–299/mo (approximate)' },
    ],
  },
]

const AOA_WINS = [
  {
    heading: 'AI converts institutional signals into trade structures — not just anomaly reports',
    body: 'OptionsHawk identifies and reports large, unusual options plays across the market. Neural does something different: it takes dark pool and options flow data, applies AI correlation and conviction filtering, and converts the signal into a complete trade structure — entry, TP, SL, contract, direction, expiry — before the alert is sent. Detection and recommendation are different outputs from the same raw data.',
  },
  {
    heading: 'Entry price, take profit, and stop loss on every alert — not an anomaly flag',
    body: 'OptionsHawk alerts tell you that unusual options activity was detected. Neural alerts tell you how to act on what was detected: entry price, take profit target, stop loss level, contract, and expiry are all included. If you receive an OptionsHawk report, you still need to determine all of those parameters yourself before placing a trade.',
  },
  {
    heading: 'Dark pool correlation makes the signal type meaningfully different',
    body: 'OptionsHawk focuses on detecting notable options activity — large plays, sweeps, and blocks. Neural\'s highest-conviction signal type requires dark pool activity and options flow to align on the same ticker simultaneously. The correlation of two independent institutional signals is a more selective filter than either source alone — and is the specific condition Neural is designed to detect.',
  },
  {
    heading: 'Telegram delivery in under 30 seconds — not web or email',
    body: 'Neural alerts arrive via Telegram in under 30 seconds. OptionsHawk delivers via web and email. For traders who need to act quickly on a structured recommendation, delivery channel and latency are material. An email notification of an unusual play that happened several minutes ago may still be interesting research but is rarely suitable for fast execution.',
  },
  {
    heading: 'A public track record with wins and losses on record — not just detections',
    body: 'Neural has logged every trade since August 20, 2025 — entry, TP, SL, and result, including losses. OptionsHawk does not publish a structured, verified performance log. Because OptionsHawk reports anomalies rather than making structured trade recommendations, a meaningful apples-to-apples track record is difficult to construct — outcomes depend entirely on how each subscriber chooses to act on the reported activity.',
  },
]

const FAQ = [
  {
    q: 'What is OptionsHawk designed for?',
    a: 'OptionsHawk tracks and reports large unusual options activity across the market — identifying and describing significant plays by volume, open interest, and trade size. It is designed for traders and researchers who want to know what institutional-sized options activity is occurring across the market and who enjoy building their own thesis around that information. It is an anomaly detection and reporting service. Traders who want an AI to process that data and deliver a complete, structured trade recommendation — with entry, TP, and SL already determined — will find Neural is built for exactly that purpose.',
  },
  {
    q: "What's the difference between anomaly detection and a trade recommendation?",
    a: "Anomaly detection identifies that something unusual occurred — a large sweep, an oversized block, significant open interest change. A trade recommendation tells you what to do about it: which contract, at what entry, where to take profit, and where to stop out. OptionsHawk is an anomaly detection and reporting service. Neural is a trade recommendation service. Both draw on unusual options activity data, but what the subscriber receives — and the decision burden remaining — is fundamentally different.",
  },
  {
    q: 'Does OptionsHawk use AI to filter or prioritize its signals?',
    a: "OptionsHawk's detection is based on volume and size thresholds — activity that meets qualifying criteria is reported. There is no AI conviction layer that cross-references dark pool data against options flow on the same ticker and filters out signals that don't meet a combined quality threshold. Neural applies that filtering step, which is why it produces approximately 2–3 alerts per week rather than reporting all notable activity across the market.",
  },
  {
    q: 'Can I evaluate OptionsHawk\'s performance before subscribing?',
    a: "OptionsHawk does not publish a structured, independently verifiable log of its reported plays and their outcomes. Because subscriber results depend entirely on how they interpret and act on the anomaly reports — including their choice of entry, contract, size, and exit — a consistent performance comparison across all subscribers is not possible. Neural logs every alert sent since August 20, 2025, including entry price, TP, SL, and outcome, so prospective subscribers can evaluate the AI's track record directly.",
  },
  {
    q: 'Which service is better for a trader who wants to learn from the signals?',
    a: "Both products expose institutional options activity, but in different formats. OptionsHawk provides context around the unusual plays it detects — often with descriptive commentary on what was seen — which can be educational for traders studying how institutional activity manifests. Neural is structured around execution: every alert includes a trade structure the AI determined was worth sending. If learning to read and interpret unusual options activity yourself is the goal, OptionsHawk provides more raw material. If acting quickly on high-conviction, pre-structured recommendations is the goal, Neural is designed for that.",
  },
]

export default function AIOptionsAlertsVsOptionsHawk() {
  const navigate = useNavigate()

  usePageMeta({
    title: 'AI Options Alerts vs. OptionsHawk (2026) | TradeAlgo',
    description: 'Comparing AI Options Alerts (Neural) and OptionsHawk: AI-converted trade structures with entry, TP, and SL vs. unusual options activity detection and reporting. See which fits your trading approach.',
  })

  return (
    <div className="cp-page">
      <button className="cp-back" onClick={() => navigate('/competitor')}>← All competitor pages</button>

      <div className="cp-hero">
        <div className="cp-hero-eyebrow">Head-to-Head Comparison · 2026</div>
        <h1 className="cp-hero-h1">AI Options Alerts vs. OptionsHawk</h1>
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
            <div className="cp-badge cp-badge-oh">OH</div>
            <div>
              <div className="cp-vs-name">OptionsHawk</div>
              <div className="cp-vs-by">OptionsHawk</div>
            </div>
          </div>
        </div>
        <p className="cp-hero-desc">Comparing AI Options Alerts (Neural) and OptionsHawk: AI-converted structured trade recommendations with defined entry, take profit, and stop loss vs. unusual options activity detection and reporting without structured trade parameters. Detection vs. recommendation — two different products from the same signal space.</p>
      </div>

      <div className="cp-hero-ctas">
        <button className="cp-hero-cta-primary">Talk to a representative →</button>
        <button className="cp-hero-cta-secondary">Learn about AI Options Alerts</button>
      </div>

      <div className="cp-sec">
        <div className="cp-eyebrow">Where Neural goes further</div>
        <h2 className="cp-h2">5 things AI Options Alerts does that OptionsHawk doesn't</h2>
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
        <h2 className="cp-h2">Unusual activity detection and reporting vs. AI-converted trade structures</h2>
        <p className="cp-lead">Both products operate in the unusual options activity space. The difference is what happens between the detection and what the subscriber receives.</p>
        <div className="cp-split">
          <div className="cp-split-card cp-split-ws">
            <div className="cp-split-label">AI Options Alerts (Neural)</div>
            <h3>The AI converts the signal — you receive a trade, not a report</h3>
            <p>When dark pool and options flow align on the same ticker, Neural's AI evaluates the combined signal against a conviction threshold. If it qualifies, a complete trade structure is pushed to Telegram in under 30 seconds: entry price, take profit, stop loss, contract symbol, direction, and expiry. The subscriber receives a recommendation ready to evaluate and act on — not a report of what was detected.</p>
            <ul>
              <li>Entry price, take profit, and stop loss on every alert</li>
              <li>AI conviction filtering — majority of signals are not sent</li>
              <li>Dark pool + options flow correlation — highest-conviction signal type</li>
              <li>Telegram delivery in under 30 seconds</li>
              <li>Public track record since Aug 2025 — every trade, every result</li>
            </ul>
          </div>
          <div className="cp-split-card cp-split-mf">
            <div className="cp-split-label">OptionsHawk</div>
            <h3>Systematic reporting of what institutional options activity is occurring</h3>
            <p>OptionsHawk identifies and reports large, unusual options plays across the market — tracking significant sweeps, notable open interest changes, and oversized blocks. It provides descriptive coverage of what is happening in institutional options flow. The subscriber uses that information to form their own thesis, determine their own entry, and manage their own risk. It is an informed starting point for your own research and trade construction.</p>
            <ul>
              <li>Unusual options activity detection — volume and size thresholds</li>
              <li>Descriptive reporting on notable institutional plays</li>
              <li>No entry price, TP, or SL — trade construction is on the subscriber</li>
              <li>Web and email delivery — no Telegram</li>
              <li>No structured public performance record</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="cp-sec-alt">
        <div className="cp-eyebrow">Feature Comparison</div>
        <h2 className="cp-h2">Side by side</h2>
        <p className="cp-lead">OptionsHawk information is based on publicly available product descriptions as of early 2026.</p>
        {COMPARISON.map(group => (
          <div className="cp-table-group" key={group.category}>
            <div className="cp-table-group-label">{group.category}</div>
            <div className="cp-table-wrap">
              <table className="cp-table">
                <thead>
                  <tr>
                    <th></th>
                    <th className="cp-th-ws">AI Options Alerts</th>
                    <th className="cp-th-mf">OptionsHawk</th>
                  </tr>
                </thead>
                <tbody>
                  {group.rows.map(row => (
                    <tr key={row.feature}>
                      <td className="cp-td-feature">{row.feature}</td>
                      <td className="cp-td-ws">{row.aoa}</td>
                      <td className="cp-td-mf">{row.oh}</td>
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
              <li>You want a complete trade structure — entry, TP, SL — without constructing it yourself</li>
              <li>You want AI to distinguish high-conviction signals from routine unusual activity</li>
              <li>Telegram push delivery fits your execution workflow</li>
              <li>Dark pool and options flow correlation matters to your signal criteria</li>
              <li>You want a public, verifiable track record to evaluate before subscribing</li>
              <li>Fewer, higher-conviction alerts suit your trading style better than broad coverage</li>
            </ul>
          </div>
          <div className="cp-audience cp-audience-mf">
            <div className="cp-audience-label">Consider OptionsHawk if...</div>
            <ul>
              <li>You want broad coverage of unusual options activity across the market</li>
              <li>You enjoy researching institutional plays and building your own trade thesis</li>
              <li>You're comfortable determining your own entry, TP, and stop loss</li>
              <li>Descriptive context around unusual activity is valuable to your process</li>
              <li>Web and email delivery suits your existing monitoring setup</li>
              <li>You want to cover a wider range of unusual plays rather than 2–3 per week</li>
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
        Competitor information is based on publicly available pricing and product descriptions as of early 2026 and is subject to change. AI Options Alerts is a market data and intelligence product — it does not provide personalised financial advice. Past performance is not indicative of future results. Trading involves significant risk of loss. This page is for informational and marketing purposes only. OptionsHawk is referenced here for comparative purposes only. TradeAlgo is not affiliated with OptionsHawk.
      </div>
    </div>
  )
}
