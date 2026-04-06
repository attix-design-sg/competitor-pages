import { useNavigate } from 'react-router-dom'
import { TOP_PICKS_24H, MARKET_SNAPSHOT, TOP_SWING_TRADES, NARRATIVE as T_NARRATIVE, LAST_UPDATED as T_LAST_UPDATED } from '../../data/terminal.js'

export default function Terminal() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── Section 1: Hero ── */}
      <div className="dp-hero" style={{ background: 'linear-gradient(135deg,#0a1628 0%,#0d2044 50%,#0a2d5e 100%)' }}>
        <div className="dp-hero-eyebrow">
          <span className="dp-live-dot" /> Real-Time Market Intelligence
        </div>
        <h1>The same data institutional desks use, in one dashboard built for active traders.</h1>
        <p className="dp-hero-sub">
          Dark pool prints, institutional options flow, and AI scanning 10,000+ tickers every day, in one platform built for traders who want more than what the market shows on the surface.
        </p>
        <div className="dp-hero-stats">
          <div className="dp-hs">
            <span className="dp-hs-val g">5,030</span>
            <span className="dp-hs-label">Active traders</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">4.7★</span>
            <span className="dp-hs-label">Trustpilot rating</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">10,000+</span>
            <span className="dp-hs-label">Tickers scanned daily</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">dxFeed</span>
            <span className="dp-hs-label">Professional data</span>
          </div>
        </div>
      </div>

      {/* ── Today's Market Intelligence ── */}
      <div className="t-intel-section">
        <div className="t-intel-header">
          <div className="t-intel-left">
            <div className="t-intel-badge">
              <span className="dp-live-dot" /> Live Intelligence
            </div>
            <div className="t-intel-narrative">{T_NARRATIVE.headline}</div>
            <p className="t-intel-body">{T_NARRATIVE.body}</p>
          </div>
          <div className="t-intel-right">
            <div className="t-intel-sentiment">
              <div className="t-sent-label">Market Sentiment</div>
              <div className={`t-sent-val ${MARKET_SNAPSHOT.flow_sentiment > 0.5 ? 't-sent-bull' : 't-sent-bear'}`}>
                {MARKET_SNAPSHOT.sentiment_label}
              </div>
              <div className="t-sent-meta">
                {Math.round(MARKET_SNAPSHOT.call_flow * 100)}% call flow · P/C {MARKET_SNAPSHOT.put_to_call.toFixed(3)}
              </div>
            </div>
          </div>
        </div>
        <div className="t-intel-grid">
          <div className="t-intel-col">
            <div className="t-intel-col-title">Today's AI Top Picks (24H)</div>
            {TOP_PICKS_24H.slice(0, 5).map(p => (
              <div className="t-pick-row" key={p.symbol}>
                <span className="t-pick-ticker">{p.symbol}</span>
                <span className="t-pick-name">{p.fullName}</span>
                <span className={`t-pick-score ${p.sentiment === 'Bullish' ? 't-bull' : 't-bear'}`}>
                  {p.ai_score.toFixed(1)}% {p.sentiment}
                </span>
              </div>
            ))}
          </div>
          <div className="t-intel-col">
            <div className="t-intel-col-title">Active Swing Setups</div>
            {TOP_SWING_TRADES.map(t => (
              <div className="t-pick-row" key={t.ticker}>
                <span className="t-pick-ticker">{t.ticker}</span>
                <span className="t-pick-name">{t.company}</span>
                <span className="t-pick-price">${t.price}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="t-intel-footer">
          Updated {new Date(T_LAST_UPDATED).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} · Data from Daily Snapshot API · Refreshed after 4:30 PM ET each trading day
        </div>
      </div>

      {/* ── Section 2: The Problem ── */}
      <div className="dp-problem">
        <h3>Why most retail traders are trading blind</h3>
        <ul>
          <li>Dark pool activity — where institutions move billions — is invisible on every standard brokerage platform</li>
          <li>Retail traders see delayed or incomplete options flow, missing the sweeps and blocks that telegraph institutional intent</li>
          <li>No AI exists inside most platforms to surface what actually moved and why — you're left interpreting noise</li>
          <li>Live market news is high-volume and low-signal: it tells you what happened, not what it means for your next trade</li>
          <li>By the time a setup becomes obvious on a chart, you're looking at 20% of the data the other side already acted on</li>
        </ul>
      </div>

      {/* ── Section 3: What Terminal Gives You ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">The Platform</div>
        <h2>One workspace. Every signal that matters.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          Terminal was built on one question: what data do institutional traders have that retail traders don't? The answer turned out to be three things: dark pool prints, real-time options flow, and AI-driven stock screening. Terminal puts all three in one place, powered by dxFeed, the same professional data infrastructure used by institutional desks.
        </p>
        <div className="dp-feat-grid">
          <div className="dp-feat">
            <div className="dp-feat-icon">📊</div>
            <div className="dp-feat-title">Options Flow</div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              Live sweep, block, and open interest data across every major ticker. See what institutional desks are positioning (size, direction, expiry) before it shows up in price.
            </p>
          </div>
          <div className="dp-feat">
            <div className="dp-feat-icon">🕳️</div>
            <div className="dp-feat-title">Dark Pool Feed</div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              Real-time dark pool prints with percentage activity change. Spot when smart money is moving quietly, and by how much, before the move appears on any public exchange.
            </p>
          </div>
          <div className="dp-feat">
            <div className="dp-feat-icon">🤖</div>
            <div className="dp-feat-title">TradeGPT AI Scanner</div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              AI scans 10,000+ tickers every day and returns ranked picks with sentiment scores across 1H, 4H, and 1D timeframes, showing interpreted conviction rather than raw data.
            </p>
          </div>
          <div className="dp-feat">
            <div className="dp-feat-icon">📡</div>
            <div className="dp-feat-title">AI Sentiment Scoring</div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              Per-ticker AI sentiment score with bullish/bearish weighting and news sentiment integration. You see exactly what the model thinks and why, not just a directional arrow.
            </p>
          </div>
          <div className="dp-feat">
            <div className="dp-feat-icon">🎙️</div>
            <div className="dp-feat-title">Live Sessions</div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              Two daily live analyst sessions during market hours — every weekday. Brian Mitchell and Eric Armenteros read the Terminal data live and walk through exactly how they interpret it.
            </p>
          </div>
          <div className="dp-feat">
            <div className="dp-feat-icon">📅</div>
            <div className="dp-feat-title">Historical Darkflow</div>
            <p style={{ color: '#94a3b8', fontSize: 14, lineHeight: 1.6, margin: 0 }}>
              Go back on any ticker and replay its dark pool flow history. Build pattern recognition by studying what the data looked like before major moves — then apply that going forward.
            </p>
          </div>
        </div>
      </div>

      {/* ── Section 4: Screenshot Placeholder 1 ── */}
      <div className="dp-section">
        <div style={{ background: '#0f1829', borderRadius: 12, padding: '64px 24px', textAlign: 'center', marginBottom: 24, border: '1px solid #1e3a5f', color: '#4a9eff', fontSize: 13 }}>
          Dashboard Home — Top Picks of the Day with AI Sentiment Scores [Screenshot]
        </div>
      </div>

      {/* ── Section 5: Dark Pool Data Explained ── */}
      <div className="dp-section">
        <div className="dp-dark-band">
          <div className="dp-band-label">Dark Pool Intelligence</div>
          <div className="dp-band-val">See what moves before the market moves.</div>
          <div className="dp-band-sub">
            Dark pools are private trading venues where institutional investors execute large block orders away from public exchanges. Because these trades don't show up in real-time lit market data, retail traders have historically had no visibility into them. Terminal changes that.
          </div>
        </div>
        <div className="dp-eyebrow" style={{ marginTop: 32 }}>How to read dark pool data</div>
        <h2>What the numbers actually mean.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          Dark pool prints become meaningful when you look at two things together: the absolute volume of off-exchange activity, and the percentage change in that activity relative to its historical baseline. A spike in dark pool activity that precedes a price move on the lit exchange is one of the clearest signals of institutional accumulation or distribution available to retail traders.
        </p>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>What dark pool prints show</strong>
            <span>Large block transactions executed off public exchanges. When institutions move significant size, they often route through dark pools to avoid moving the market. Terminal surfaces these prints in real time.</span>
          </div>
          <div className="dp-row">
            <strong>How to read the % activity change</strong>
            <span>The percentage change reflects how much dark pool activity on a ticker has deviated from its recent baseline. A +200% reading means dark pool volume is three times its normal level — a statistically unusual signal worth investigating.</span>
          </div>
          <div className="dp-row">
            <strong>Why +200% dark pool activity matters</strong>
            <span>When dark pool activity spikes sharply before a price move, it suggests informed positioning. The print itself doesn't tell you direction, but combined with options flow and AI sentiment, it narrows your read significantly.</span>
          </div>
          <div className="dp-row">
            <strong>Real example: AGX and LNTH</strong>
            <span>AGX saw +208.24% dark pool activity spike preceding a +13.20% stock move. LNTH showed +299.44% dark pool activity before a +8.70% move. These are real prints from the Terminal feed — not modeled data.</span>
          </div>
        </div>
      </div>

      {/* ── Section 6: Screenshot Placeholder 2 ── */}
      <div className="dp-section">
        <div style={{ background: '#0f1829', borderRadius: 12, padding: '64px 24px', textAlign: 'center', marginBottom: 24, border: '1px solid #1e3a5f', color: '#4a9eff', fontSize: 13 }}>
          Stocks Performance Summary — Dark Pool Activity Feed [Screenshot]
        </div>
      </div>

      {/* ── Section 7: TradeGPT ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">AI Intelligence</div>
        <h2>10,000 tickers analyzed. Your top picks waiting.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          TradeGPT runs continuously across the full market universe — over 10,000 tickers — applying TradeAlgo's AI model to score each one by directional conviction and timeframe. Every morning you open Terminal, the Top Picks of the Day module is populated with the highest-scoring opportunities, ranked and ready.
        </p>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>Daily AI scan</strong>
            <span>TradeGPT refreshes its analysis every day across 10,000+ tickers. You don't screen — it screens for you, then surfaces only what clears the conviction threshold.</span>
          </div>
          <div className="dp-row">
            <strong>Multi-timeframe views</strong>
            <span>Top Picks are presented in 1H, 4H, and 1D views. Choose your timeframe based on how you trade — intraday, swing, or positional — and see the AI's ranked picks for that horizon.</span>
          </div>
          <div className="dp-row">
            <strong>Filter by market cap</strong>
            <span>The AI Scanner filters by Large Cap, Mid Cap, and Small Cap so the picks match your risk parameters and liquidity requirements.</span>
          </div>
          <div className="dp-row">
            <strong>Sentiment score per ticker</strong>
            <span>Every pick includes a bullish/bearish percentage score and a news sentiment score. Example from the live feed: AMD — 77.78% Bullish on 1H, News Sentiment +39.19. You see the model's work, not just its conclusion.</span>
          </div>
        </div>
        <div className="dp-callout" style={{ marginTop: 24 }}>
          <strong>Example AI output from the live feed:</strong> AMD — AI Sentiment Score 77.78% Bullish (1H timeframe) · News Sentiment Score +39.19. The score reflects the model's read on options flow, dark pool activity, price action, and news context — integrated into a single conviction metric.
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 8: Live Sessions ── */}
      <div className="dp-section">
        <div className="dp-dark-band">
          <div className="dp-band-label">
            <span className="dp-live-dot" /> Live Every Weekday
          </div>
          <div className="dp-band-val">Two analyst sessions. Five days a week. During market hours.</div>
          <div className="dp-band-sub">
            Terminal subscribers get access to two daily live sessions with senior analysts who are reading the same platform data you are — and walking through exactly how they interpret it in real time.
          </div>
        </div>

        <div style={{ marginTop: 36 }}>
          <div style={{ background: '#0f1829', border: '1px solid #1e3a5f', borderRadius: 10, padding: '24px 28px', marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
              <div style={{ background: '#1e3a5f', borderRadius: 8, padding: '8px 14px', color: '#4a9eff', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' }}>
                10:30–11:30am ET · Mon–Fri
              </div>
              <div>
                <div style={{ color: '#e2e8f0', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>DayTrade with Brian Mitchell</div>
                <div style={{ color: '#64748b', fontSize: 13 }}>Intraday trading session — live flow reads, setups, and discipline</div>
              </div>
            </div>
            <div className="dp-rows">
              <div className="dp-row">
                <strong>Live intraday setups</strong>
                <span>Brian reads Terminal's options flow and dark pool feed live, calling out tickers and setups with the data on screen — not commentary after the fact.</span>
              </div>
              <div className="dp-row">
                <strong>Trade discipline framework</strong>
                <span>Brian is known for his disciplined approach to managing entries and exits. He's described by subscribers as a "master knife catcher" — skilled at identifying high-risk/reward entries others miss.</span>
              </div>
              <div className="dp-row">
                <strong>FOMO and journaling tools</strong>
                <span>Part of each session covers the behavioral side of trading — avoiding FOMO, journaling trades, and building consistent process alongside technical reads.</span>
              </div>
              <div className="dp-row">
                <strong>Open chat during session</strong>
                <span>Brian runs an open chat throughout the trading day where subscribers share flow reads and insights — active, moderated, and specific to what's happening in the market that day.</span>
              </div>
            </div>
          </div>

          <div style={{ background: '#0f1829', border: '1px solid #1e3a5f', borderRadius: 10, padding: '24px 28px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 16 }}>
              <div style={{ background: '#1e3a5f', borderRadius: 8, padding: '8px 14px', color: '#4a9eff', fontSize: 12, fontWeight: 700, whiteSpace: 'nowrap' }}>
                9:30–10:30am ET · Mon–Fri
              </div>
              <div>
                <div style={{ color: '#e2e8f0', fontWeight: 700, fontSize: 16, marginBottom: 4 }}>Platinum Daily Livestream with Eric Armenteros</div>
                <div style={{ color: '#64748b', fontSize: 13 }}>Options and dark pool specialist — 0-DTE focus, pre-market context</div>
              </div>
            </div>
            <div className="dp-rows">
              <div className="dp-row">
                <strong>Pre-market dark pool analysis</strong>
                <span>Eric opens with what the overnight dark pool flow is showing — which tickers saw unusual activity, what the prints suggest, and how to frame the open.</span>
              </div>
              <div className="dp-row">
                <strong>0-DTE options strategy</strong>
                <span>Eric specialises in same-day expiry options. He walks through how he reads the options chain, selects strikes, and sizes positions using the Terminal data — live, every morning.</span>
              </div>
              <div className="dp-row">
                <strong>Options flow interpretation</strong>
                <span>As a dark pool and options flow specialist, Eric explains what each unusual print means in context — not just flagging it, but explaining the likely institutional logic behind it.</span>
              </div>
              <div className="dp-row">
                <strong>Market structure context</strong>
                <span>Each session covers broader market structure: what the major indices are showing, where key levels sit, and how that context should frame individual ticker reads.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 9: All Modules Grid ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Platform Modules</div>
        <h2>Everything included in Terminal.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          Terminal is not a single tool. It's an integrated workspace. Every module below is included in your 12-month subscription, accessible from one dashboard, with no add-ons required.
        </p>
        <div className="dp-modules">
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Options Flow</h5>
            <p>Sweep, block, and OI data across all major tickers. Filter by size, sentiment, expiry, and strike. Institutional positioning in real time.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Dark Pool Feed</h5>
            <p>Live dark pool prints with percentage activity change versus baseline. See when off-exchange volume is surging — and by how much — before price reacts.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>TradeGPT</h5>
            <p>AI assistant that scans 10,000+ tickers daily and surfaces top picks with bullish/bearish sentiment scores across 1H, 4H, and 1D timeframes.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>AI Scanner</h5>
            <p>Top Picks of the Day module with Large/Mid/Small Cap filters. Ranked by AI conviction, not just volume or price movement.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Options Chain</h5>
            <p>Full strike and expiry grid view. Popular Contracts table showing Contract, C/P, Strike, Price, Expiry, Volume, and ITM% in one place.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Historical Darkflow</h5>
            <p>Go back on any ticker's dark pool history. Replay flow activity around past moves to build your own pattern recognition library.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Trade Alerts</h5>
            <p>Alerts delivered via Telegram when flow or dark pool activity crosses significant thresholds. Covers pre-market through close.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Swing Trades AI</h5>
            <p>AI-generated swing trade candidates with multi-day conviction scores. Separate from intraday picks — designed for overnight and multi-day holds.</p>
          </div>
          <div className="dp-module">
            <span className="dp-mod-tag">Included</span>
            <h5>Cap Movement</h5>
            <p>Market-wide cap movement tracking. See where institutional money is rotating across large, mid, and small cap segments in real time.</p>
          </div>
        </div>

        <div style={{ marginTop: 32 }}>
          <div className="dp-eyebrow">Also Included</div>
          <div className="dp-rows">
            <div className="dp-row">
              <strong>Stocks Performance Summary</strong>
              <span>Three-tab view: Intraday Activity, Weekly Activity, and Popular Stocks — a snapshot of what's moving across the full market.</span>
            </div>
            <div className="dp-row">
              <strong>Chart Grid</strong>
              <span>Multi-ticker chart grid view so you can monitor several setups simultaneously without switching tabs.</span>
            </div>
            <div className="dp-row">
              <strong>News Sentiment Scores</strong>
              <span>Per-ticker news sentiment scoring integrated alongside AI conviction — so you see both the data signal and the news context in one place.</span>
            </div>
            <div className="dp-row">
              <strong>Pre-Market Analysis</strong>
              <span>Daily pre-market analysis from the analyst team — dark pool activity from the overnight session, key levels, and flow context before the open.</span>
            </div>
            <div className="dp-row">
              <strong>dxFeed Real-Time Data</strong>
              <span>All data is powered by dxFeed — a professional-grade financial data provider used by institutional desks. Not a delayed consumer feed.</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Section 10: Testimonial ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Verified Trustpilot Review · 5 Stars</div>
        <h2>From a subscriber who recovered the cost in month one.</h2>
        <blockquote style={{ borderLeft: '4px solid #3b82f6', paddingLeft: 24, margin: '28px 0', fontStyle: 'italic', color: '#cbd5e1', lineHeight: 1.8, fontSize: 15 }}>
          "I've been with Trade Algo for about a year now. I'll admit I was skeptical at first — investing $5,000 for a one-year membership isn't a small decision. But after reading the reviews and taking a moment to quiet my emotions, my gut told me to go for it. That decision paid off quickly: I recovered the full cost of the membership within the first month. After a few months in the community, upgrading to a lifetime membership was an easy choice.
          <br /><br />
          Trade Algo teaches proven rules and frameworks that help you trade with structure instead of emotion. The platform itself is incredibly rich in information, and I learn something new every day from outstanding analysts like Brian, Dane, Bronco, Mike, Eric, and Mr. Confluence. Brian 'Axelrod' deserves special mention — his open chat is a valuable space where members share insights throughout the trading day. Brian is highly experienced, extremely disciplined, and refreshingly direct. He's a master 'knife catcher,' and he provides powerful tools to help you avoid FOMO, journal your trades, and stay consistent."
        </blockquote>
        <div style={{ color: '#64748b', fontSize: 13, paddingLeft: 28 }}>
          — Verified Trustpilot Review · 5 Stars · TradeAlgo subscriber
        </div>
        <div className="dp-stats" style={{ marginTop: 36 }}>
          <div className="dp-stat-item">
            <div className="dp-stat-val">4.7★</div>
            <div className="dp-stat-label">Trustpilot rating</div>
          </div>
          <div className="dp-stat-item">
            <div className="dp-stat-val">5.0★</div>
            <div className="dp-stat-label">App Store rating</div>
          </div>
          <div className="dp-stat-item">
            <div className="dp-stat-val">1,000+</div>
            <div className="dp-stat-label">Google Play downloads</div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 11: How to Get Started ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Getting Started</div>
        <h2>From signup to live data in five steps.</h2>
        <div className="dp-steps">
          <div className="dp-step">
            <div className="dp-step-num">1</div>
            <div className="dp-step-body">
              <h5>Subscribe to Terminal</h5>
              <p>Terminal is a 12-month subscription at $2,995 USD. Once your order is confirmed, you receive access credentials for the Terminal dashboard and the Telegram alerts channel.</p>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">2</div>
            <div className="dp-step-body">
              <h5>Get the platform walkthrough</h5>
              <p>New subscribers receive an onboarding walkthrough covering each module — how to read options flow, how to interpret dark pool prints, and how to use TradeGPT's Top Picks of the Day.</p>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">3</div>
            <div className="dp-step-body">
              <h5>Join the live sessions</h5>
              <p>Brian Mitchell's DayTrade session runs 10:30–11:30am ET and Eric Armenteros's Platinum Daily runs 9:30–10:30am ET — both every weekday. Join from day one. No waiting period.</p>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">4</div>
            <div className="dp-step-body">
              <h5>Set up your Telegram alerts</h5>
              <p>Trade alerts are delivered via Telegram. Follow the setup instructions to connect your account and start receiving real-time flow and dark pool alerts during market hours.</p>
            </div>
          </div>
          <div className="dp-step">
            <div className="dp-step-num">5</div>
            <div className="dp-step-body">
              <h5>Build your daily workflow</h5>
              <p>Most experienced Terminal users start with pre-market dark pool context, review the AI Scanner's Top Picks, watch the opening session with Eric, then monitor the flow feed and Brian's session through midday.</p>
            </div>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 12: Competitor Comparison Table ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">How Terminal Compares</div>
        <h2>Dark pool + options flow + AI — most platforms offer one. Terminal offers all three.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          The platforms below are all legitimate tools. The comparison is meant to show what each focuses on — so you can make an honest assessment of where Terminal fits.
        </p>
        <div style={{ overflowX: 'auto', borderRadius: 10, border: '1px solid #1e293b' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: '#1e293b' }}>
                {['Platform', 'Dark Pool Data', 'Options Flow', 'AI Stock Scanner', 'Live Analyst Sessions', 'Sentiment Scores', 'Price / Month'].map((h, i) => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: i === 0 ? 'left' : 'center', color: '#e2e8f0', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.6px', borderBottom: '1px solid #334155' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                { platform: 'Terminal', dp: '✓', flow: '✓', ai: '✓', sessions: '✓', sentiment: '✓', price: '~$249', highlight: true },
                { platform: 'Unusual Whales', dp: '✓', flow: '✓', ai: '✗', sessions: '✗', sentiment: '~', price: '~$50', highlight: false },
                { platform: 'BlackBoxStocks', dp: '✓', flow: '✓', ai: '✗', sessions: '~', sentiment: '✗', price: '~$99', highlight: false },
                { platform: 'Benzinga Pro', dp: '✗', flow: '~', ai: '✗', sessions: '✗', sentiment: '~', price: '$79–$199', highlight: false },
                { platform: 'Market Chameleon', dp: '✗', flow: '~', ai: '✗', sessions: '✗', sentiment: '✗', price: 'Free–$99', highlight: false },
                { platform: 'Thinkorswim (Schwab)', dp: '✗', flow: '~', ai: '✗', sessions: '✗', sentiment: '✗', price: 'Free*', highlight: false },
              ].map((row, i) => (
                <tr key={row.platform} style={{ background: row.highlight ? '#0d2044' : (i % 2 === 0 ? '#0a1628' : '#0c1a30') }}>
                  <td style={{ padding: '12px 16px', color: row.highlight ? '#4a9eff' : '#cbd5e1', fontWeight: row.highlight ? 700 : 400, borderBottom: '1px solid #1e293b' }}>
                    {row.platform}{row.highlight ? ' ✦' : ''}
                  </td>
                  {[row.dp, row.flow, row.ai, row.sessions, row.sentiment].map((val, j) => (
                    <td key={j} style={{ padding: '12px 16px', textAlign: 'center', color: val === '✓' ? '#22c55e' : val === '✗' ? '#ef4444' : '#94a3b8', fontWeight: val === '✓' ? 700 : 400, borderBottom: '1px solid #1e293b' }}>
                      {val}
                    </td>
                  ))}
                  <td style={{ padding: '12px 16px', textAlign: 'center', color: row.highlight ? '#4a9eff' : '#94a3b8', fontWeight: row.highlight ? 700 : 400, borderBottom: '1px solid #1e293b' }}>
                    {row.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ color: '#475569', fontSize: 12, marginTop: 12, lineHeight: 1.6 }}>
          ✓ Full capability included · ~ Partial or limited capability · ✗ Not available · * Requires Schwab brokerage account. Competitor data based on publicly available information as of early 2026 and may change.
        </p>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 13: FAQ ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Common Questions</div>
        <h2>Frequently asked about Terminal.</h2>
        <div style={{ marginTop: 28 }}>
          {[
            {
              q: 'What is dark pool data and why does it matter for retail traders?',
              a: 'Dark pools are private trading venues where institutional investors execute large block orders away from public stock exchanges. Because these trades are off-exchange, they don\'t appear in real-time lit market data — which means retail traders using standard platforms have no visibility into them. Terminal receives dark pool prints via dxFeed and surfaces them in real time, including a percentage change versus baseline activity. When dark pool volume on a ticker spikes significantly before a price move, it suggests institutional positioning was occurring — which is exactly the kind of signal that\'s invisible without a platform like Terminal.'
            },
            {
              q: 'Is Terminal suitable for beginners?',
              a: 'Terminal is a data-dense platform designed for active traders who want more information than standard platforms provide. It is not a beginner course or a managed portfolio product. That said, the daily live sessions with Brian Mitchell and Eric Armenteros are designed to walk through how to read the data — so new users are not left to interpret flow and dark pool prints in isolation. If you are brand new to trading, TradeAlgo\'s Options Academy may be a better starting point before moving to Terminal.'
            },
            {
              q: 'How is Terminal different from Unusual Whales or BlackBoxStocks?',
              a: 'Unusual Whales and BlackBoxStocks are solid tools with genuine options flow and dark pool data. The core difference with Terminal is the AI layer. TradeGPT scans 10,000+ tickers daily and returns ranked picks with per-ticker sentiment scores — not raw flow data you interpret yourself. Terminal also includes two daily live analyst sessions embedded in the product, and runs on dxFeed, a professional-grade data infrastructure. If you want dark pool and options flow data plus an AI stock scanner and daily live analyst sessions in one platform, Terminal is the only product that currently combines all three.'
            },
            {
              q: 'Can I place trades directly from Terminal?',
              a: 'No. Terminal is a market intelligence and data platform — it surfaces signals, not order tickets. There is no brokerage integration and no automated trade execution. You use Terminal to identify what to trade, then execute through your existing brokerage. This is intentional: Terminal is built to give you better information, not to manage your trades for you.'
            },
            {
              q: 'What does the live session schedule look like?',
              a: 'There are two sessions every weekday during market hours. Eric Armenteros runs the Platinum Daily Livestream from 9:30–10:30am ET, which covers pre-market dark pool context, options flow, and 0-DTE setups at the open. Brian Mitchell runs DayTrade with Brian from 10:30–11:30am ET, covering intraday setups, live flow reads, and trade discipline. Both sessions are included in your Terminal subscription with no additional cost.'
            },
            {
              q: 'How does TradeGPT pick stocks?',
              a: 'TradeGPT scans over 10,000 tickers daily using TradeAlgo\'s AI model, which integrates options flow activity, dark pool data, price action, and news sentiment into a per-ticker conviction score. The output is a ranked list of Top Picks of the Day across 1H, 4H, and 1D timeframes, filterable by market cap. Every pick includes a bullish/bearish percentage score and a news sentiment score — so you see the model\'s reasoning, not just its output. TradeGPT is a research and screening tool; it does not provide personalised financial advice and past performance is not indicative of future results.'
            },
            {
              q: 'Is there a mobile app?',
              a: 'Yes. TradeAlgo has a mobile app available on the App Store (rated 5.0 stars) and Google Play (1,000+ downloads). The app gives you access to your Terminal data on the go. Trade alerts are delivered via Telegram, which is available on all mobile platforms. Note that Telegram is currently the only alerts channel — there are no in-app push notifications at this time.'
            },
          ].map((item, i, arr) => (
            <div key={i} style={{ borderBottom: i < arr.length - 1 ? '1px solid #1e293b' : 'none', padding: '20px 0' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: 10, fontSize: 15 }}>{item.q}</div>
              <div style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: 14 }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── Section 14: Pricing & CTA ── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Pricing</div>
        <h2>One subscription. Everything included.</h2>
        <div className="dp-dark-band" style={{ marginBottom: 32 }}>
          <div className="dp-band-label">Terminal — 12-Month Subscription</div>
          <div className="dp-band-val">$2,995 / year</div>
          <div className="dp-band-sub">
            Equivalent to ~$249.58/month. Includes all platform modules, both daily live analyst sessions, dxFeed real-time data, Telegram trade alerts, and the mobile app. No add-ons. No upsells within the product tier.
          </div>
        </div>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>What's included</strong>
            <span>Options Flow · Dark Pool Feed · TradeGPT · AI Scanner · Options Chain · Historical Darkflow · Trade Alerts (Telegram) · Swing Trades AI · Cap Movement · Chart Grid · Live Sessions · Pre-Market Analysis · dxFeed Data · Mobile App</span>
          </div>
          <div className="dp-row">
            <strong>What's not included</strong>
            <span>Brokerage integration, automated trade execution, personalised financial advice, and in-platform push notifications (alerts via Telegram only).</span>
          </div>
          <div className="dp-row">
            <strong>Subscription term</strong>
            <span>12 months. There are no monthly payment options listed for Terminal. Contact sales if you have questions about billing.</span>
          </div>
        </div>
      </div>

      <div className="dp-cta">
        <h3>Join 5,030 traders who already have the data edge.</h3>
        <p>Dark pool prints, institutional options flow, and AI scanning 10,000+ tickers every day. One platform. One subscription.</p>
        <div className="dp-cta-row">
          <button className="dp-btn-primary">Get Terminal →</button>
          <button className="dp-btn-secondary">Talk to Sales</button>
        </div>
      </div>

      {/* ── Section 15: Compliance Disclaimer ── */}
      <div style={{ padding: '32px 0 16px', borderTop: '1px solid #1e293b', marginTop: 8 }}>
        <p style={{ color: '#475569', fontSize: 12, lineHeight: 1.8, maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <strong style={{ color: '#64748b' }}>Important disclaimer:</strong> Past performance is not indicative of future results. Trading involves significant risk of loss and may not be suitable for all investors. Terminal is a market data and intelligence platform — it does not provide personalised financial advice. Dark pool data, options flow, and AI-generated sentiment scores are research tools, not trade recommendations. Always consult a licensed financial advisor before making investment decisions. TradeAlgo is not a registered investment advisor.
        </p>
      </div>
    </div>
  )
}
