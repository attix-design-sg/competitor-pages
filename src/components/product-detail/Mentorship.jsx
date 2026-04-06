import { useNavigate } from 'react-router-dom'

const ANALYSTS = [
  {
    name: 'Dane',
    role: 'Lead Portfolio Strategist',
    focus: 'Wealth Series · Long-Horizon Equity · Portfolio Construction',
    bio: 'Dane runs the Atlas and Titan weekly Wealth Series sessions and leads the portfolio construction methodology behind AI-managed portfolios. His expertise is in long-horizon equity positioning, multi-timeframe portfolio risk frameworks, and rebalancing logic. In mentorship, Dane focuses on what the AI decided and why — helping you build the mental model to evaluate portfolio-level decisions, not just follow signals.',
    bestFor: ['Wealth Series members reviewing AI portfolio logic', 'Long-term equity investors building a structured framework', 'Anyone constructing or rebuilding a multi-position portfolio', 'Traders who want to understand risk-weighting and position sizing at the portfolio level'],
  },
  {
    name: 'Eric Armenteros',
    role: 'Live Session Lead Analyst',
    focus: 'Options Flow · 0-DTE · Dark Pool Reads · Market Structure',
    bio: 'Eric hosts the Platinum daily live session Mon–Fri 9:30–10:30am ET and the Everest Wealth Series Wednesday session. His specialty is reading real-time options flow, identifying 0-DTE setup windows, interpreting dark pool prints, and understanding market microstructure. In mentorship, Eric brings that live-session lens to your specific setups — reviewing the data behind your recent trades, identifying what you read correctly and what you missed.',
    bestFor: ['Active options traders reviewing specific trade decisions', 'Traders learning 0-DTE mechanics and flow interpretation', 'Anyone building a systematic process for reading dark pool + options flow together', 'Platinum or Terminal users who want direct access to Eric outside of group sessions'],
  },
]

const SESSION_FORMATS = [
  {
    title: 'Portfolio Review',
    icon: '📋',
    desc: 'Walk through your current holdings with the analyst — position sizing, thesis strength, where you\'re overexposed, and what the AI or flow data is saying about your existing entries. Not abstract strategy advice; a review of your actual book.',
  },
  {
    title: 'Trade Debrief',
    icon: '🔁',
    desc: 'Replay a recent win or loss with the analyst. Not just "what went wrong" — what did the data look like before entry, what signals you weighted correctly, what you missed, and how to pattern-match it going forward. The fastest learning loop in trading is reviewing a real trade with someone more experienced.',
  },
  {
    title: 'Live Setup Review',
    icon: '📡',
    desc: 'Walk through charts and live flow data together before you enter a position — not after. Get a second read on a setup while the thesis is still live. Having an experienced analyst confirm or challenge your read before you commit is the single highest-value use of a 60-minute session.',
  },
  {
    title: 'Framework Building',
    icon: '🏗️',
    desc: 'Over multiple sessions, build your own conviction criteria, entry checklist, position sizing rules, and exit discipline — customised to your specific risk tolerance, capital size, and trading timeframe. The framework doesn\'t exist until you build it explicitly. These sessions accelerate that process.',
  },
  {
    title: 'AI Decision Review (Wealth Series)',
    icon: '🤖',
    desc: 'For Wealth Series members: walk through recent AI portfolio decisions with Dane. Understand the conviction scoring, what drove each rebalance action, and how to read the AI entry price indicator against current price — building the understanding that lets you evaluate the portfolio rather than just observe it.',
  },
  {
    title: 'Dark Pool + Flow Interpretation',
    icon: '🕳️',
    desc: 'For Terminal and Platinum members: review specific dark pool prints and options flow data with Eric. Walk through what the signals showed before, during, and after a trade. Build the pattern recognition that turns raw data into repeatable edge — with a specialist in live flow analysis guiding the session.',
  },
]

const HOW_IT_WORKS = [
  ['Book directly via Calendly', 'Pick your analyst — Dane or Eric — and choose a time that works for you. No email chains. No waiting for a slot to open. The booking system shows real-time availability and you confirm directly.'],
  ['Prepare what you want to cover', 'The most valuable sessions have a clear focus: a position review, a specific trade debrief, a setup you want a second read on, or a framework you want to build. The broader your question, the broader the answer — the sharper your question, the sharper the value.'],
  ['60 minutes of focused one-on-one time', 'No observers. No other participants. You and the analyst, working through exactly what you brought to the session. Sessions are not recorded by default — if you want a recording, request it when booking.'],
  ['Follow up between sessions', 'Have a quick question in the days between sessions? Reach out. The mentorship relationship isn\'t limited to the 60-minute blocks — though the formal sessions are where the deep work happens.'],
  ['Use sessions at your own pace', 'Sessions don\'t expire on a fixed calendar schedule. Use them when you have something worth working on — which for most active traders means every week or two, but you set the rhythm.'],
]

const FAQ = [
  {
    q: 'Is mentorship included in any other TradeAlgo product?',
    a: 'Yes — up to 32 one-on-one mentorship sessions with Dane and Eric are bundled into every Wealth Series tier (Atlas, Titan, and Everest). If you\'re a Wealth Series member, mentorship is already included in your subscription. If you want standalone access outside of a Wealth Series subscription, contact our team — pricing and availability are handled case by case.',
  },
  {
    q: 'How do I choose between Dane and Eric?',
    a: 'If your focus is Wealth Series portfolio review, long-horizon equity positioning, or understanding AI-driven rebalancing decisions, Dane is the right choice. If your focus is options flow, 0-DTE mechanics, dark pool interpretation, or real-time market structure, Eric is the right choice. Both are available throughout your subscription — many members use both, depending on what they\'re working on.',
  },
  {
    q: 'What should I do before my first session?',
    a: 'Come with something specific. The sessions that produce the most value are the ones where you bring a real situation — a position you\'re unsure about, a trade you want to debrief, a setup you want reviewed, or a specific question you\'ve been unable to answer from the platform data alone. Generic questions produce generic answers. Specific questions produce the insights that change how you trade.',
  },
  {
    q: 'Can I bring live trade setups to a session?',
    a: 'Yes — and this is one of the most valuable uses. If you\'re watching a setup develop and want a second read before committing, you can bring it to the session live. Eric, in particular, is skilled at reading flow data alongside you in real time. Book a session for when you expect to be actively watching a ticker and use the time for a live co-analysis.',
  },
  {
    q: 'Are sessions recorded?',
    a: 'Not by default. If you want a recording for personal review after the session, request it when booking. The benefit of not recording by default is that discussions are more candid — you\'re not managing how you sound on a recording while trying to think through a trade.',
  },
  {
    q: 'What if I want more than 32 sessions?',
    a: 'Wealth Series subscribers have up to 32 sessions included in their tier. If you want additional sessions beyond that, contact our team — additional session access is available. The 32-session allocation is designed to cover a 2-year subscription at roughly one session every three weeks; many members pace them more aggressively in the first months and spread out as they build their frameworks.',
  },
  {
    q: 'How is mentorship different from the live group sessions?',
    a: 'Live group sessions — Dane and Eric\'s weekly Wealth Series sessions, Eric\'s daily Platinum session — are one-to-many. The analyst is covering market conditions and strategy for the whole audience. Mentorship is one-to-one: the session is about your portfolio, your trades, your questions. There is no shared agenda. You bring what matters to you, and the full session is focused on it.',
  },
]

export default function Mentorship() {
  const navigate = useNavigate()

  return (
    <div className="dp">
      <button className="dp-back" onClick={() => navigate('/products')}>← Back to Products</button>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <div className="dp-hero" style={{ background: 'linear-gradient(135deg,#1e3a2f 0%,#166534 55%,#14532d 100%)' }}>
        <div className="dp-hero-eyebrow">👤 Direct Analyst Access · 60-Minute Sessions · Your Portfolio, Your Questions</div>
        <h1>Thousands of Traders Watch Dane and Eric Every Week. In Mentorship, You Get Them Alone.</h1>
        <p className="dp-hero-sub">
          No queue. No generic advice. No group agenda. You bring your portfolio, your recent trades, and your
          hardest questions — and work through them one-on-one with a senior analyst who's been reading the
          same platform data as you every day. This is the fastest learning loop in active trading.
        </p>
        <div className="dp-hero-stats">
          <div className="dp-hs">
            <span className="dp-hs-val g">Up to 32</span>
            <span className="dp-hs-label">Sessions included with Wealth Series</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val g">60 min</span>
            <span className="dp-hs-label">Per session — one-on-one</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">2</span>
            <span className="dp-hs-label">Senior analysts: Dane & Eric</span>
          </div>
          <div className="dp-hs">
            <span className="dp-hs-val">Calendly</span>
            <span className="dp-hs-label">Book at your own cadence</span>
          </div>
        </div>
      </div>

      {/* ── 1. THE PROBLEM ───────────────────────────────────────────────── */}
      <div className="dp-problem">
        <h3>Why generic trading education fails most serious traders</h3>
        <ul>
          <li><strong>Courses teach strategies — not how to apply them to your portfolio.</strong> A module on iron condors explains the structure. It doesn't tell you whether an iron condor makes sense in your specific portfolio given your current positions, your risk budget, and what the flow data is showing on the underlying you're watching.</li>
          <li><strong>Discord communities give you noise, not analysis.</strong> Fifty people sharing opinions in a chat room isn't mentorship. It's a faster way to get influenced by the loudest voice, not the most informed one.</li>
          <li><strong>Webinars are one-to-many.</strong> The analyst can't address your actual P&L, your actual mistakes, or your specific position. You're learning from examples that may or may not resemble your situation.</li>
          <li><strong>You can study theory for years and still hesitate when it's time to act.</strong> The gap between knowing what to do and being able to execute under pressure is closed through direct feedback on real trades — not additional content consumption.</li>
          <li><strong>The most expensive mistakes are preventable.</strong> Most trading losses aren't random — they come from systematic errors in sizing, timing, or thesis construction that a second opinion would have caught. One mentorship session can pay for itself many times over if it prevents a position sizing error or a premature exit.</li>
        </ul>
      </div>

      {/* ── 2. YOUR ANALYSTS ─────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Your Analysts</div>
        <h2>Two specialists. Different strengths. Same level of directness.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          Dane and Eric are not generic trading coaches. They're the analysts who run the live sessions that thousands
          of Wealth Series and Platinum subscribers watch every week. In mentorship, that expertise is yours alone.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {ANALYSTS.map(a => (
            <div key={a.name} style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 14, padding: '28px 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <div style={{ width: 52, height: 52, borderRadius: '50%', background: '#dcfce7', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>👤</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 18, color: '#0f172a' }}>{a.name}</div>
                    <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600 }}>{a.role}</div>
                    <div style={{ fontSize: 11, color: '#16a34a', fontWeight: 600, marginTop: 2 }}>{a.focus}</div>
                  </div>
                </div>
                <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, margin: 0 }}>{a.bio}</p>
              </div>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#64748b', marginBottom: 12 }}>Best for</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {a.bestFor.map(item => (
                    <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: '#475569' }}>
                      <span style={{ color: '#16a34a', marginTop: 1, flexShrink: 0 }}>✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 3. SESSION FORMATS ───────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">What Sessions Cover</div>
        <h2>Every session is built around what you bring to it.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 32, lineHeight: 1.7 }}>
          There's no fixed agenda. You tell the analyst what you want to work on. The six formats below
          represent how most members use their sessions — but combinations are common, and you choose
          the focus.
        </p>
        <div className="dp-feat-grid">
          {SESSION_FORMATS.map(({ title, icon, desc }) => (
            <div className="dp-feat-card" key={title}>
              <div className="dp-feat-icon">{icon}</div>
              <h4>{title}</h4>
              <p>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 4. THE VALUE OF A SECOND OPINION ─────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Why It Matters</div>
        <h2>The fastest learning loop in active trading is reviewing a real trade with someone better than you.</h2>
        <p style={{ color: '#94a3b8', marginBottom: 28, lineHeight: 1.7 }}>
          There are two ways to develop trading judgment: accumulate enough experience over enough time that the patterns
          become obvious, or compress that process by working through real situations with an analyst who's already seen
          those patterns thousands of times. Mentorship is the second path.
        </p>
        <div className="dp-rows">
          <div className="dp-row">
            <strong>Before the trade</strong>
            <span>Bring a setup you're watching before you enter. A second read from an analyst who's been following the same flow data you have — without your position bias — will either validate your thesis or surface a flaw. Either outcome is valuable before you've committed capital.</span>
          </div>
          <div className="dp-row">
            <strong>After the trade</strong>
            <span>Debriefing a recent loss with an analyst isn't about assigning blame — it's about isolating the exact decision where the error occurred. Was it the original thesis? The sizing? The exit? The entry timing? Precision about the failure is what prevents repetition.</span>
          </div>
          <div className="dp-row">
            <strong>During portfolio construction</strong>
            <span>Walk through your current holdings as a portfolio — not individual positions in isolation. Dane reviews sizing across the book, correlation between positions, and whether your current risk is distributed in a way that makes sense for your stated goals and timeframe.</span>
          </div>
          <div className="dp-row">
            <strong>Building long-term frameworks</strong>
            <span>Across multiple sessions, you build a personal playbook — entry criteria, position sizing rules, exit conditions, re-entry logic. Not borrowed from a course; built from your real trades, reviewed against real data, refined over time. This is the work that compounds.</span>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 5. HOW IT WORKS ──────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">How It Works</div>
        <h2>Simple logistics. Flexible schedule. No friction.</h2>
        <div className="dp-steps">
          {HOW_IT_WORKS.map(([title, desc], i) => (
            <div className="dp-step" key={i}>
              <div className="dp-step-num">{i + 1}</div>
              <div className="dp-step-body">
                <h5>{title}</h5>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 6. INCLUDED VS STANDALONE ────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Access Options</div>
        <h2>Included with Wealth Series. Also available standalone.</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20, marginTop: 20 }}>
          <div style={{ background: '#f0fdf4', border: '2px solid #16a34a', borderRadius: 14, padding: '28px 24px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#16a34a', marginBottom: 10 }}>Included with Wealth Series</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>Up to 32 Sessions</div>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, marginBottom: 16 }}>Every Atlas, Titan, and Everest tier Wealth Series subscription includes up to 32 one-on-one mentorship sessions with Dane and Eric. Sessions don't expire — use them at your own pace over your 2-year subscription.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#475569' }}>
              {['60 minutes per session', 'Choose between Dane and Eric', 'Book via Calendly — no scheduling overhead', 'No expiry on sessions within subscription', 'Can be used in any combination across both analysts'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#16a34a', marginTop: 1 }}>✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="dp-btn-primary" style={{ marginTop: 20, width: '100%', background: '#0f172a' }} onClick={() => navigate('/products/wealth-series')}>View Wealth Series →</button>
          </div>
          <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 14, padding: '28px 24px' }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#64748b', marginBottom: 10 }}>Standalone Access</div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>Available Separately</div>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.6, marginBottom: 16 }}>Mentorship is also available as a standalone product for active traders outside of Wealth Series. Pricing and session allocation are handled by our team based on your situation and goals.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#475569' }}>
              {['Same analysts — Dane and Eric', 'Same 60-minute one-on-one format', 'Customised session count based on your goals', 'Available to Terminal and Platinum members', 'Pricing via sales team'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                  <span style={{ color: '#64748b', marginTop: 1 }}>→</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
            <button className="dp-btn-secondary" style={{ marginTop: 20, width: '100%' }}>Talk to Sales →</button>
          </div>
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── 7. FAQ ───────────────────────────────────────────────────────── */}
      <div className="dp-section">
        <div className="dp-eyebrow">Common Questions</div>
        <h2>Frequently asked about mentorship.</h2>
        <div style={{ marginTop: 28 }}>
          {FAQ.map((item, i, arr) => (
            <div key={i} style={{ borderBottom: i < arr.length - 1 ? '1px solid #1e293b' : 'none', padding: '20px 0' }}>
              <div style={{ fontWeight: 700, color: '#e2e8f0', marginBottom: 10, fontSize: 15 }}>{item.q}</div>
              <div style={{ color: '#94a3b8', lineHeight: 1.7, fontSize: 14 }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>

      <hr className="dp-divider" />

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <div className="dp-cta">
        <h3>Your portfolio. Your trades. Your questions. One hour, one analyst, no distractions.</h3>
        <p>Included with Wealth Series — or available as standalone access. Talk to our team to find out which path makes sense for where you are.</p>
        <div className="dp-cta-row">
          <button className="dp-btn-primary">Talk to Sales →</button>
          <button className="dp-btn-secondary" onClick={() => navigate('/products/wealth-series')}>View Wealth Series</button>
        </div>
      </div>

      {/* ── DISCLAIMER ───────────────────────────────────────────────────── */}
      <div style={{ padding: '32px 0 16px', borderTop: '1px solid #1e293b', marginTop: 8 }}>
        <p style={{ color: '#475569', fontSize: 12, lineHeight: 1.8, maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <strong style={{ color: '#64748b' }}>Important disclaimer:</strong> Mentorship sessions are for educational and informational purposes only. Analyst commentary does not constitute personalised financial advice. Individual results vary. Past performance discussed in sessions is not indicative of future results. Always consult a licensed financial advisor before making investment decisions.
        </p>
      </div>
    </div>
  )
}
