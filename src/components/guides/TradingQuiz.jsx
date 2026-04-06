import { useState } from 'react'

/* ─── Question bank ──────────────────────────────────────────────────────── */
const QUESTIONS = [
  {
    id: 'q1',
    question: 'How would you describe your trading experience?',
    options: [
      { label: "I'm brand new — haven't made a trade yet",          score: 1, tags: ['experience:none',          'segment:new-to-trading'] },
      { label: "I've made a few trades but I'm still learning",     score: 2, tags: ['experience:beginner',      'segment:early-learner'] },
      { label: 'I trade regularly and understand the basics',       score: 3, tags: ['experience:intermediate',  'segment:active-trader'] },
      { label: "I'm an experienced trader looking for an edge",     score: 4, tags: ['experience:advanced',      'segment:edge-seeker'] },
    ],
  },
  {
    id: 'q2',
    question: 'What are you most interested in trading?',
    options: [
      { label: 'Stocks (buying & selling shares)',  score: 1, tags: ['interest:stocks',             'product-fit:wealth-series'],    zohoRouteTag: 'ws_interest' },
      { label: 'Options (calls, puts, spreads)',    score: 3, tags: ['interest:options',            'product-fit:options-academy'],  zohoRouteTag: 'aoa_interest' },
      { label: 'Both stocks and options',           score: 2, tags: ['interest:stocks-and-options', 'product-fit:options-academy'],  zohoRouteTag: 'aoa_interest' },
      { label: 'Crypto / Forex / Futures',          score: 2, tags: ['interest:alt-assets',         'product-fit:signal-newsletter'],zohoRouteTag: 'signal_interest' },
    ],
  },
  {
    id: 'q3',
    question: "What's your primary goal with trading?",
    options: [
      { label: 'Learn the fundamentals before I start',          score: 1, tags: ['goal:education',    'intent:learn-first'] },
      { label: 'Build a consistent income stream',               score: 3, tags: ['goal:income',       'intent:monetize',   'product-fit:emerald'],       zohoRouteTag: 'em_interest',   bonusPoints: 2 },
      { label: 'Grow my portfolio over time',                    score: 2, tags: ['goal:growth',       'intent:long-term',  'product-fit:wealth-series'],  zohoRouteTag: 'ws_interest' },
      { label: 'Maximize short-term gains with active trading',  score: 4, tags: ['goal:active-gains', 'intent:short-term', 'product-fit:platinum'],       zohoRouteTag: 'plat_interest', bonusPoints: 2 },
    ],
  },
  {
    id: 'q4',
    question: 'How would you describe your risk tolerance?',
    options: [
      { label: "Very conservative — I don't want to lose money",              score: 1, tags: ['risk:conservative',    'strategy-fit:covered-calls'] },
      { label: 'Moderate — willing to take small, calculated risks',          score: 2, tags: ['risk:moderate',        'strategy-fit:spreads'] },
      { label: 'Aggressive — comfortable with higher risk for higher reward', score: 3, tags: ['risk:aggressive',      'strategy-fit:directional'],   bonusPoints: 1 },
      { label: 'Very aggressive — I want maximum leverage and upside',        score: 4, tags: ['risk:very-aggressive', 'strategy-fit:naked-options'],  bonusPoints: 1 },
    ],
  },
  {
    id: 'q5',
    question: 'How much time can you dedicate to trading per week?',
    options: [
      { label: 'Less than 1 hour — I need something hands-off',     score: 1, tags: ['time:minimal',   'style:passive',      'product-fit:wealth-series'],     zohoRouteTag: 'ws_interest' },
      { label: '1–5 hours — I can check in a few times a week',     score: 2, tags: ['time:part-time', 'style:swing',        'product-fit:signal-newsletter'], zohoRouteTag: 'signal_interest' },
      { label: '5–20 hours — I want to actively manage positions',  score: 3, tags: ['time:active',    'style:swing-to-day', 'product-fit:emerald'],            zohoRouteTag: 'em_interest',   bonusPoints: 2 },
      { label: '20+ hours — trading is my primary focus',           score: 4, tags: ['time:full-time', 'style:day-trader',   'product-fit:platinum'],           zohoRouteTag: 'plat_interest', bonusPoints: 2 },
    ],
  },
  {
    id: 'q6',
    question: "What does 'implied volatility' mean in options trading?",
    options: [
      { label: 'I have no idea',                                                                score: 1, tags: ['knowledge:pre-beginner',    'needs:fundamentals'] },
      { label: 'Something to do with how much a stock moves',                                   score: 2, tags: ['knowledge:basic-awareness', 'needs:options-education'] },
      { label: "The market's expectation of future price movement, reflected in option prices", score: 4, tags: ['knowledge:intermediate-plus','needs:advanced-strategies'] },
      { label: 'I understand IV, IV rank, and how to trade volatility',                         score: 5, tags: ['knowledge:advanced',        'needs:edge-tools'] },
    ],
  },
  {
    id: 'q7',
    question: 'Which of these would be most valuable to you today?',
    options: [
      { label: 'Step-by-step courses to learn options from scratch',     score: 1, tags: ['need:structured-learning'], ctaTag: 'cta:options-academy',   zohoRouteTag: 'aoa_interest' },
      { label: 'Daily market analysis and trade ideas delivered to me',  score: 2, tags: ['need:daily-intel'],         ctaTag: 'cta:signal-newsletter', zohoRouteTag: 'signal_interest' },
      { label: 'Real-time alerts for credit spreads and income trades',  score: 3, tags: ['need:trade-alerts'],        ctaTag: 'cta:emerald',           zohoRouteTag: 'em_interest' },
      { label: 'Advanced tools, darkflow data, and AI-powered analysis', score: 4, tags: ['need:pro-tools'],           ctaTag: 'cta:terminal',          zohoRouteTag: 'term_interest' },
    ],
  },
  {
    id: 'q8',
    question: 'How much do you currently have invested in the market?',
    options: [
      { label: 'Less than $5,000',    score: 1, tags: ['invested:under-5k',  'capital:low'] },
      { label: '$5,000 – $25,000',    score: 2, tags: ['invested:5k-25k',    'capital:moderate'] },
      { label: '$25,000 – $100,000',  score: 3, tags: ['invested:25k-100k',  'capital:significant'] },
      { label: '$100,000+',           score: 4, tags: ['invested:100k-plus', 'capital:high', 'sales-qualified:capital'] },
    ],
  },
  {
    id: 'q9',
    question: 'How much cash do you have available to invest or trade with?',
    options: [
      { label: 'Less than $1,000',   score: 1, tags: ['cash:under-1k', 'liquidity:low'] },
      { label: '$1,000 – $10,000',   score: 2, tags: ['cash:1k-10k',   'liquidity:moderate'] },
      { label: '$10,000 – $50,000',  score: 3, tags: ['cash:10k-50k',  'liquidity:high'] },
      { label: '$50,000+',           score: 4, tags: ['cash:50k-plus', 'liquidity:very-high', 'sales-qualified:cash'] },
    ],
  },
  {
    id: 'q10',
    question: 'What percentage of your portfolio could you access or liquidate if needed?',
    options: [
      { label: 'Very little — most is locked in retirement accounts or long-term holdings', score: 1, tags: ['portfolio:mostly-locked',  'flexibility:low'] },
      { label: 'About 25% — some is available but most is tied up',                        score: 2, tags: ['portfolio:quarter-liquid', 'flexibility:moderate'] },
      { label: 'About 50% — a good mix of liquid and locked',                              score: 3, tags: ['portfolio:half-liquid',    'flexibility:good'] },
      { label: '75% or more — most of my portfolio is liquid and accessible',              score: 4, tags: ['portfolio:mostly-liquid',  'flexibility:high', 'sales-qualified:liquidity'] },
    ],
  },
]

/* ─── Recommendation matrix ─────────────────────────────────────────────── */
const PRODUCT_DETAILS = {
  'Options Academy':    { url: '/products/options-academy', badge: 'Education' },
  'The Signal':         { url: '/',                         badge: 'Newsletter' },
  'Emerald':            { url: '/products/emerald',         badge: 'Income Alerts' },
  'TradeAlgo Terminal': { url: '/products/terminal',        badge: 'Pro Tools' },
}

function getRecommendation(path, answers) {
  const ctaTag = answers[6]?.ctaTag ?? ''
  if (path === 'Beginner') return { primary: 'Options Academy', secondary: 'The Signal' }
  const intMap = {
    'cta:options-academy':   { primary: 'Options Academy',    secondary: 'The Signal' },
    'cta:signal-newsletter': { primary: 'The Signal',         secondary: 'Options Academy' },
    'cta:emerald':           { primary: 'Emerald',            secondary: 'The Signal' },
    'cta:terminal':          { primary: 'TradeAlgo Terminal', secondary: 'The Signal' },
  }
  if (path === 'Intermediate') return intMap[ctaTag] ?? { primary: 'The Signal', secondary: 'Options Academy' }
  const advMap = {
    'cta:options-academy':   { primary: 'Options Academy',    secondary: 'The Signal' },
    'cta:signal-newsletter': { primary: 'The Signal',         secondary: 'Emerald' },
    'cta:emerald':           { primary: 'Emerald',            secondary: 'The Signal' },
    'cta:terminal':          { primary: 'TradeAlgo Terminal', secondary: 'The Signal' },
  }
  return advMap[ctaTag] ?? { primary: 'The Signal', secondary: 'Emerald' }
}

/* ─── Results copy ───────────────────────────────────────────────────────── */
const PATH_COPY = {
  Beginner:     { headline: 'Your Trading Journey Starts Here',       body: "You're in the perfect position to build a strong foundation. The most successful traders started exactly where you are — with the right education." },
  Intermediate: { headline: 'Ready to Level Up Your Trading',         body: "You've got the basics down — now it's time to sharpen your strategy. The right tools can turn your knowledge into consistent results." },
  Advanced:     { headline: "Get the Edge You've Been Looking For",   body: "You know what you're doing — you just need better data, faster signals, and smarter tools to stay ahead of the market." },
}

/* ─── Component ─────────────────────────────────────────────────────────── */
// Flow: welcome → lead (gated) → quiz → results
// skipWelcome: skip the welcome card and start at lead capture (for inline embeds)
export default function TradingQuiz({ skipWelcome = false }) {
  const [phase, setPhase]       = useState(skipWelcome ? 'lead' : 'welcome')
  const [qIndex, setQIndex]     = useState(0)
  const [answers, setAnswers]   = useState([])
  const [selected, setSelected] = useState(null)
  const [lead, setLead]         = useState({ firstName: '', email: '', phone: '' })
  const [submitting, setSubmitting] = useState(false)

  const pathScore    = answers.reduce((s, a) => s + (a.score ?? 0), 0)
  const learningPath = pathScore <= 17 ? 'Beginner' : pathScore <= 28 ? 'Intermediate' : 'Advanced'
  const recommendation  = getRecommendation(learningPath, answers)
  const primaryDetail   = PRODUCT_DETAILS[recommendation.primary]
  const secondaryDetail = PRODUCT_DETAILS[recommendation.secondary]

  /* ── Lead submit — captured immediately before quiz starts ── */
  async function handleLeadSubmit(e) {
    e.preventDefault()
    if (!lead.firstName || !lead.email) return
    setSubmitting(true)
    const leadPayload = {
      first_name: lead.firstName,
      email: lead.email,
      phone: lead.phone || null,
      quiz_source_url: window.location.href,
      quiz_started_at: new Date().toISOString(),
      status: 'lead_captured',
    }
    // TODO: POST leadPayload to webhook
    console.log('[TradeAlgo Quiz] Lead captured:', leadPayload)
    await new Promise(r => setTimeout(r, 600))
    setSubmitting(false)
    setPhase('quiz')
    setQIndex(0)
    setAnswers([])
    setSelected(null)
  }

  function handleNext() {
    if (!selected) return
    const newAnswers = [...answers, selected]
    if (qIndex < QUESTIONS.length - 1) {
      setAnswers(newAnswers)
      setQIndex(qIndex + 1)
      setSelected(null)
    } else {
      setAnswers(newAnswers)
      // TODO: POST full completion payload to webhook
      console.log('[TradeAlgo Quiz] Quiz completed')
      setPhase('results')
    }
  }

  function handleBack() {
    if (qIndex === 0) {
      setPhase('lead')
    } else {
      setSelected(answers[qIndex - 1])
      setAnswers(answers.slice(0, qIndex - 1))
      setQIndex(qIndex - 1)
    }
  }

  /* ── Welcome ── */
  if (phase === 'welcome') return (
    <div className="quiz-wrap">
      <div className="quiz-welcome">
        <span className="quiz-eyebrow">2–3 min · Free</span>
        <h2 className="quiz-title">Find Your Trading Path</h2>
        <p className="quiz-subtitle">10 quick questions → personalised product recommendation based on your experience, goals, and risk tolerance.</p>
        <div className="quiz-welcome-pills">
          <span className="quiz-pill">10 Questions</span>
          <span className="quiz-pill">3 Learning Paths</span>
          <span className="quiz-pill">Personalised CTA</span>
        </div>
        <button className="quiz-btn-primary" onClick={() => setPhase('lead')}>Start the Quiz →</button>
      </div>
    </div>
  )

  /* ── Lead capture — gated, required before quiz unlocks ── */
  if (phase === 'lead') return (
    <div className="quiz-wrap">
      <div className="quiz-card">
        <button className="quiz-btn-ghost" onClick={() => setPhase('welcome')} style={{ marginBottom: 16 }}>← Back</button>
        <h3 className="quiz-question">First, tell us a little about yourself</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24, fontSize: 14, lineHeight: 1.6 }}>
          We'll send your personalised recommendation and learning path summary to your inbox.
        </p>
        <form onSubmit={handleLeadSubmit} className="quiz-lead-form">
          <div className="quiz-field-row">
            <div className="quiz-field">
              <label className="quiz-label">First Name *</label>
              <input className="quiz-input" type="text" required placeholder="Alex"
                value={lead.firstName} onChange={e => setLead({ ...lead, firstName: e.target.value })} />
            </div>
            <div className="quiz-field">
              <label className="quiz-label">Email *</label>
              <input className="quiz-input" type="email" required placeholder="alex@email.com"
                value={lead.email} onChange={e => setLead({ ...lead, email: e.target.value })} />
            </div>
          </div>
          <div className="quiz-field">
            <label className="quiz-label">
              Phone{' '}
              <span style={{ color: 'var(--text-light)', fontWeight: 400 }}>(optional — want a strategist to reach out?)</span>
            </label>
            <input className="quiz-input" type="tel" placeholder="+1 555 000 0000"
              value={lead.phone} onChange={e => setLead({ ...lead, phone: e.target.value })} />
          </div>
          <button className="quiz-btn-primary" type="submit" disabled={submitting} style={{ width: '100%', marginTop: 4 }}>
            {submitting ? 'Starting…' : 'Start My Quiz →'}
          </button>
          <p className="quiz-fine-print">No spam. Unsubscribe anytime.</p>
        </form>
      </div>
    </div>
  )

  /* ── Quiz ── */
  if (phase === 'quiz') {
    const q = QUESTIONS[qIndex]
    return (
      <div className="quiz-wrap">
        <div className="quiz-card">
          <div className="quiz-progress-bar">
            <div className="quiz-progress-fill" style={{ width: `${(qIndex / QUESTIONS.length) * 100}%` }} />
          </div>
          <div className="quiz-step-label">Question {qIndex + 1} of {QUESTIONS.length}</div>
          <h3 className="quiz-question">{q.question}</h3>
          <div className="quiz-options">
            {q.options.map(opt => (
              <button
                key={opt.label}
                className={`quiz-option${selected === opt ? ' quiz-option-selected' : ''}`}
                onClick={() => setSelected(opt)}
              >
                <span className="quiz-option-radio">{selected === opt ? '●' : '○'}</span>
                {opt.label}
              </button>
            ))}
          </div>
          <div className="quiz-nav">
            <button className="quiz-btn-ghost" onClick={handleBack}>← Back</button>
            <button className="quiz-btn-primary" onClick={handleNext} disabled={!selected} style={{ marginLeft: 'auto' }}>
              {qIndex === QUESTIONS.length - 1 ? 'See my results →' : 'Next →'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  /* ── Results ── */
  return (
    <div className="quiz-wrap">
      <div className="quiz-card">
        <div className={`quiz-path-badge quiz-path-${learningPath.toLowerCase()}`}>{learningPath} Trader</div>
        <h3 className="quiz-question" style={{ marginTop: 12 }}>{PATH_COPY[learningPath].headline}</h3>
        <p style={{ color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.7 }}>{PATH_COPY[learningPath].body}</p>

        <div className="quiz-recs">
          <div className="quiz-rec quiz-rec-primary">
            <span className="quiz-rec-label">Recommended for you</span>
            <span className="quiz-rec-badge">{primaryDetail?.badge}</span>
            <div className="quiz-rec-name">{recommendation.primary}</div>
            <a href={primaryDetail?.url} className="quiz-btn-primary" style={{ display: 'inline-block', textDecoration: 'none', marginTop: 12 }}>
              Explore {recommendation.primary} →
            </a>
          </div>
          <div className="quiz-rec quiz-rec-secondary">
            <span className="quiz-rec-label">Also worth exploring</span>
            <div className="quiz-rec-name quiz-rec-name-sm">{recommendation.secondary}</div>
            <a href={secondaryDetail?.url} className="quiz-btn-ghost" style={{ display: 'inline-block', textDecoration: 'none', marginTop: 8 }}>
              Learn more →
            </a>
          </div>
        </div>

        <div className="quiz-score-row">
          <span>Path score: <strong>{pathScore} / 41</strong></span>
          <span>·</span>
          <span>{learningPath === 'Beginner' ? 'Education-first path' : learningPath === 'Intermediate' ? 'Strategy-building path' : 'Edge & tools path'}</span>
        </div>

        <button className="quiz-btn-outline" onClick={() => { setAnswers([]); setSelected(null); setQIndex(0); setPhase('quiz') }} style={{ marginTop: 20, width: '100%' }}>
          Retake the quiz
        </button>
      </div>
    </div>
  )
}
