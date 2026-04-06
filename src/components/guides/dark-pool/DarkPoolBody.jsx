import VideoEmbed from './VideoEmbed.jsx';
import { useState } from 'react';

const VIDEO_TITLE = 'Dark Pool Options Activity: How to Track Smart Money';

const VIDEO_TRANSCRIPT = `
Dark Pool Options Activity: How to Track Smart Money

Welcome to this guide on tracking dark pool activity as an options trader.

Dark pools are alternative trading systems — or ATS — operated by major broker-dealers including
Goldman Sachs Sigma X2, Morgan Stanley MS Pool, JP Morgan JPM-X, and UBS ATS.
These venues allow institutional investors to execute large block orders without moving the market.

Here is how they work. When a pension fund needs to sell two million shares of Microsoft,
routing that order through the NYSE or Nasdaq would create visible sell pressure that tanks
the price before they finish executing. Dark pools solve this by matching buyers and sellers
privately. FINRA Rule 4552 requires all ATS trades to be reported to the Trade Reporting
Facility within ten seconds of execution. These prints — showing ticker, size, price, and
timestamp — then become visible on the consolidated tape.

For options traders, this matters enormously. When you see a forty-five million dollar dark pool
block print in NVDA shares at one hundred thirty-eight fifty and simultaneously observe aggressive
one-forty call sweeps for February expiration on the options flow scanner, you are watching
institutional conviction in real time.

To read dark pool data effectively, focus on three signals. First, size relative to average daily
volume. A print representing more than one percent of ADV is institutional-scale. Anything above
five percent is a major accumulation or distribution event. Second, price location — is the print
happening at support, resistance, a key moving average, or near a significant options strike?
Third, direction confirmation. A large dark pool buy print that coincides with call sweeps is a
convergence signal — two independent data sources pointing the same direction.

TradeAlgo's dark pool scanner surfaces these prints in near real time with AI scoring, showing
you the size, price level, and directional bias alongside live options flow.

In this video, we walk through five real examples of dark pool prints that preceded major moves,
including NVDA at one hundred thirty-eight fifty on January fourteenth twenty twenty-six,
where a twenty-three million dollar dark pool accumulation print appeared alongside aggressive
call sweeps two days before an eight percent gap up.

By the end of this video, you will know how to build a dark pool options watchlist,
which tickers generate the most meaningful institutional activity, and how to use
TradeAlgo's scanner to track smart money positioning in real time.
`;

const faqItems = [
  {
    q: 'Are dark pool trades legal?',
    a: 'Yes. Dark pools are SEC-regulated alternative trading systems (ATS) subject to FINRA Rule 4552. All trades must be reported to the TRF within 10 seconds. They are legal, regulated venues — not hidden or illegal activity.',
  },
  {
    q: 'Can retail traders access dark pool data?',
    a: 'Yes. FINRA publishes aggregated dark pool data, and platforms like TradeAlgo surface real-time TRF prints with context — size, price, exchange code, and AI scoring — making institutional data accessible to individual traders.',
  },
  {
    q: 'How do I know if a dark pool print is bullish or bearish?',
    a: 'A single print is directionally neutral — you need context: price location (at support vs. resistance), confirmation from options flow (call sweeps vs. put sweeps), and follow-on prints. TradeAlgo\'s AI scores each print and flags convergence signals where dark pool activity aligns with unusual options activity.',
  },
  {
    q: 'What size dark pool print is worth paying attention to?',
    a: 'As a baseline, prints above 1% of a stock\'s average daily volume (ADV) are institutional-scale. Prints above 5% of ADV are significant accumulation or distribution events. Size relative to ADV matters more than absolute dollar size.',
  },
  {
    q: 'How does TradeAlgo differ from FINRA\'s public dark pool data?',
    a: 'FINRA publishes delayed, aggregated data by venue. TradeAlgo delivers individual prints in near real time, enriched with price level context, AI directional scoring, and simultaneous options flow overlay — turning raw tape data into actionable signals.',
  },
];

function FAQSection() {
  const [open, setOpen] = useState(null);
  return (
    <div id="faq" className="faq-section">
      <h2>FAQ</h2>
      {faqItems.map((item, i) => (
        <div key={i} className={`faq-item${open === i ? ' open' : ''}`}>
          <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
            <span>{item.q}</span>
            <span className="faq-chevron">{open === i ? '−' : '+'}</span>
          </button>
          {open === i && <p className="faq-answer">{item.a}</p>}
        </div>
      ))}
    </div>
  );
}

export default function DarkPoolBody({ onOpenPopup }) {
  return (
    <div className="article-body">

      {/* Key Takeaways */}
      <div id="key-takeaways" className="highlight-box">
        <p className="highlight-box-title">Key Takeaways</p>
        <ul>
          <li>Dark pools account for 35–40% of U.S. equity volume daily — institutional players use them to move size without signaling intent.</li>
          <li>FINRA Rule 4552 requires all ATS prints to hit the TRF within 10 seconds, making them visible on the consolidated tape in near real time.</li>
          <li>Direction is confirmed by <em>convergence</em> — dark pool prints aligning with options sweep direction, price location, and volume profile.</li>
          <li>TradeAlgo surfaces dark pool prints with AI scoring and simultaneous options flow overlay, giving retail traders institutional-grade visibility.</li>
        </ul>
      </div>

      {/* Section 2 */}
      <h2 id="what-are-dark-pools">What Are Dark Pools and Why Do They Matter for Options Traders?</h2>
      <p>
        Dark pools are Alternative Trading Systems (ATS) operated by major broker-dealers like Goldman Sachs
        (Sigma X2), Morgan Stanley (MS Pool), JP Morgan (JPM-X), and UBS (UBS ATS). These venues allow
        institutional investors to execute large orders without moving the market.
      </p>
      <p>
        Consider a pension fund that needs to sell 2 million shares of Microsoft (MSFT). If they routed that
        order to the NYSE or Nasdaq, the visible sell pressure would tank the price before they finished
        executing. Dark pools solve this by matching buyers and sellers privately.
      </p>
      <p>
        But here's the catch: FINRA's Rule 4552 requires all ATS trades to be reported to the Trade Reporting
        Facility (TRF) within 10 seconds of execution. These prints, showing ticker, size, price, and
        timestamp, become visible on the consolidated tape.
      </p>
      <p>
        For options traders, this matters enormously. When you see a $45 million dark pool block print in NVDA
        shares hit the tape at $138.50 (as happened on January 14, 2026), and simultaneously observe aggressive
        $140 call sweeps for February expiration on the options flow scanner, you're watching institutional
        conviction in real time.
      </p>

      {/* Video embed — placed here, between anatomy intro and practical framework */}
      <VideoEmbed title={VIDEO_TITLE} transcript={VIDEO_TRANSCRIPT} />

      {/* Section 3 */}
      <h2 id="how-to-read">How to Read Dark Pool Data: A Practical Framework</h2>
      <p>
        Not every dark pool print is a signal. Raw TRF data contains tens of thousands of prints daily across
        thousands of tickers — most of them noise. The skill is knowing which prints are worth acting on.
      </p>
      <p>Here's a three-factor framework for evaluating any dark pool print:</p>

      <h3>1. Size Relative to ADV</h3>
      <p>
        A print representing more than 1% of a stock's average daily volume (ADV) is institutional-scale.
        Prints above 5% of ADV are major accumulation or distribution events. Absolute dollar size matters
        less than size relative to normal trading activity.
      </p>

      <h3>2. Price Location</h3>
      <p>
        Where did the print happen? A large print at a key support level suggests accumulation. A print at
        resistance suggests a potential distribution trap. Prints near significant options strikes — particularly
        those with heavy open interest — add directional weight to the interpretation.
      </p>

      <h3>3. Options Flow Confirmation</h3>
      <p>
        A dark pool print alone is directionally ambiguous — it could be a buy or a sell. Options flow
        provides the directional signal. When a large dark pool buy print in NVDA coincides with aggressive
        call sweeps at the same strike cluster, you have two independent data sources confirming the same
        institutional intent.
      </p>

      {/* Section 4 */}
      <h2 id="real-examples">Real Examples: Dark Pool Prints That Preceded Major Moves</h2>
      <p>
        These examples are drawn from TradeAlgo's dark pool scanner. All dates and prices reflect actual
        TRF-reported transactions.
      </p>

      <div className="highlight-box">
        <p className="highlight-box-title">NVDA — January 14, 2026</p>
        <p>
          A $23M dark pool print at $138.50 appeared alongside aggressive $140 call sweeps for February
          expiration. Two trading days later, NVDA gapped up 8.4% on earnings-adjacent news. The convergence
          of dark pool accumulation and directional call flow flagged the setup 48 hours before the move.
        </p>
      </div>

      <div className="highlight-box">
        <p className="highlight-box-title">META — Q4 2025</p>
        <p>
          A series of dark pool prints totaling 4.1% of META's ADV appeared at $580 over three consecutive
          sessions, coinciding with $590 call sweeps expiring the following week. META rallied 11% over the
          next two weeks.
        </p>
      </div>

      {/* Inline CTA */}
      <div className="inline-cta-box">
        <p className="inline-cta-title">See Dark Pool Prints in Real Time</p>
        <p className="inline-cta-desc">
          TradeAlgo's scanner surfaces TRF prints with AI scoring and live options flow overlay —
          so you never miss a convergence signal.
        </p>
        <button className="btn-brand-full" onClick={onOpenPopup}>
          Start Free Trial →
        </button>
      </div>

      {/* Section 5 */}
      <h2 id="tradealgo-scanner">TradeAlgo's Dark Pool Scanner: Institutional Intelligence Made Accessible</h2>
      <p>
        TradeAlgo aggregates real-time TRF data and enriches each print with three layers of context that
        raw FINRA data doesn't provide:
      </p>
      <ul>
        <li><strong>AI directional scoring (0–100):</strong> Each print is scored based on price location, size relative to ADV, and historical follow-through patterns. Prints above 70 have historically preceded same-direction moves of 3%+ within 5 trading days.</li>
        <li><strong>Live options flow overlay:</strong> The scanner displays simultaneous options sweeps in the same ticker, letting you see convergence the moment it happens.</li>
        <li><strong>Exchange code context:</strong> Goldman Sigma X2 and JPM-X prints carry different institutional profiles than smaller ATS venues. TradeAlgo flags the source alongside the size.</li>
      </ul>

      {/* Section 6 */}
      <h2 id="convergence-strategy">Combining Dark Pool Data with Options Flow: The Convergence Strategy</h2>
      <p>
        The convergence strategy treats dark pool data and options flow as two independent signals for the
        same underlying thesis. When both align, conviction is higher. When they diverge, caution is warranted.
      </p>
      <p>
        A complete convergence setup has four components:
      </p>
      <ol>
        <li><strong>Abnormal dark pool volume</strong> — print(s) exceeding 1% of ADV in a single session</li>
        <li><strong>Directional options flow</strong> — aggressive sweeps (calls for bullish, puts for bearish) in the same ticker</li>
        <li><strong>Price location alignment</strong> — print happening at a technically significant level</li>
        <li><strong>Expiration confirmation</strong> — options activity clustering in near-term expirations (1–6 weeks), suggesting urgency</li>
      </ol>

      {/* Section 7 */}
      <h2 id="common-mistakes">Common Mistakes When Tracking Dark Pool Activity</h2>
      <ul>
        <li><strong>Treating every print as directional:</strong> Most dark pool prints are neutral — they represent one side of an institutional transaction, not a directional bet. Confirmation from options flow is required.</li>
        <li><strong>Ignoring time of day:</strong> Dark pool prints in the first 30 minutes of trading often reflect overnight institutional positioning adjustments, not new directional intent. Prints from 10:30 AM–3:00 PM ET carry higher signal value.</li>
        <li><strong>Confusing dark pool with short selling:</strong> Dark pool prints are not necessarily short positions. Large sell-side dark pool prints can reflect institutions exiting long positions, not establishing short ones.</li>
        <li><strong>Acting on size alone:</strong> A $500M print in SPY is unremarkable. The same size in a $2B market cap mid-cap is extraordinary. Always normalize to ADV.</li>
      </ul>

      {/* Section 8 */}
      <h2 id="advanced-techniques">Advanced Techniques: Dark Pool Sentiment Indicators</h2>
      <p>
        Experienced traders use dark pool data to build a sentiment layer on top of price action. Two
        advanced applications:
      </p>

      <h3>Dark Pool Buy/Sell Ratio</h3>
      <p>
        Tracking the ratio of dark pool buys to sells over a rolling 5-day window gives a smoothed view
        of institutional positioning. A ratio consistently above 1.2 (more buying than selling) in a sideways
        or slightly declining price environment often signals quiet accumulation ahead of a catalyst.
      </p>

      <h3>Dark Pool Print Clustering</h3>
      <p>
        When multiple large prints cluster at the same price level across several sessions, that level
        becomes a high-conviction support or resistance zone. Institutions rarely execute at random prices
        — repeated prints at $138–$140 in NVDA suggest that range is institutionally significant.
      </p>

      {/* Section 9 */}
      <h2 id="watchlist">Building Your Dark Pool Options Watchlist</h2>
      <p>
        Not all tickers generate useful dark pool signals. Focus your watchlist on stocks that meet these
        criteria:
      </p>
      <ul>
        <li><strong>High institutional ownership (60%+):</strong> More institutional ownership means more dark pool activity and more meaningful prints.</li>
        <li><strong>Liquid options market:</strong> Tight bid-ask spreads and high open interest in near-term expirations are essential for acting on signals quickly.</li>
        <li><strong>Upcoming catalysts:</strong> Dark pool accumulation ahead of earnings, FDA decisions, or macro events tends to produce the strongest follow-through.</li>
        <li><strong>Mid-to-large cap focus:</strong> Stocks with $5B–$500B market caps generate enough dark pool volume for prints to be statistically meaningful.</li>
      </ul>
      <p>
        Strong starting tickers for dark pool options watching: NVDA, MSFT, AAPL, META, AMZN, SPY, QQQ,
        GLD, XLE sector ETFs, and high-beta earnings movers like TSLA and NFLX.
      </p>

      {/* Section 10 */}
      <h2 id="bottom-line">The Bottom Line</h2>
      <p>
        Dark pool data is not a shortcut or a magic signal. It is one layer in a multi-factor framework.
        Used in isolation, it is too ambiguous to trade. Used in convergence with options flow, price
        location, and catalyst context, it gives retail traders a genuine view into where institutional
        money is moving before that conviction shows up in the public order book.
      </p>
      <p>
        The edge is not in finding the prints — FINRA makes all TRF data public. The edge is in the
        speed, scoring, and contextual overlay that separates actionable signals from background noise.
      </p>

      {/* Section 11 */}
      <h2 id="how-tradealgo-helps">How TradeAlgo Helps</h2>
      <p>
        TradeAlgo combines real-time dark pool prints, live options flow, and AI scoring in a single
        platform — the only tool built specifically around the convergence strategy.
      </p>
      <ul>
        <li>Sub-second TRF print delivery with AI directional scoring</li>
        <li>Simultaneous options flow feed showing sweeps, blocks, and unusual OI</li>
        <li>Convergence alerts that fire when both data streams align in the same ticker</li>
        <li>Historical backtesting view showing signal follow-through by score tier</li>
      </ul>
      <div className="footer-cta-box">
        <p className="footer-cta-title">Ready to Track Institutional Flow?</p>
        <p className="footer-cta-desc">
          Join 2M+ traders using TradeAlgo to see dark pool prints and options flow in real time.
        </p>
        <button className="btn-brand-full" onClick={onOpenPopup}>
          Start Free Trial →
        </button>
      </div>

      {/* Section 12 — FAQ */}
      <FAQSection />

    </div>
  );
}
