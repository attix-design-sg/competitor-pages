#!/usr/bin/env node
/**
 * refresh-performance.js
 *
 * Runs daily via GitHub Actions. Refreshes performance data for all flagship products:
 *   - AI Options Alerts (NEURAL tier only)
 *   - Wealth Series (all portfolios via /performance-summary)
 *   - Terminal (daily snapshot zip → top picks, market sentiment, swing trades)
 *   - Midas Link: NO public API — src/data/midasLink.js is manually maintained
 *
 * Required env vars:
 *   TRADEALGO_API_KEY        — for AI Alerts + Terminal
 *   ANTHROPIC_API_KEY        — for narrative generation
 *   WEALTH_SERIES_API_TOKEN  — Bearer token for Wealth Series API
 */

import Anthropic from '@anthropic-ai/sdk'
import AdmZip from 'adm-zip'
import { writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))

const AI_ALERTS_FILE         = join(__dirname, '../src/data/aiAlerts.js')
const AI_ALERTS_SUMMARY_FILE = '/tmp/ai-alerts-summary.json'
const WS_FILE                = join(__dirname, '../src/data/wealthSeries.js')
const TERMINAL_FILE          = join(__dirname, '../src/data/terminal.js')

const TRADEALGO_KEY   = process.env.TRADEALGO_API_KEY
const ANTHROPIC_KEY   = process.env.ANTHROPIC_API_KEY

if (!TRADEALGO_KEY)  throw new Error('TRADEALGO_API_KEY env var is required')
if (!ANTHROPIC_KEY)  throw new Error('ANTHROPIC_API_KEY env var is required')

const anthropic = new Anthropic({ apiKey: ANTHROPIC_KEY })

// ── Helper: call Claude ────────────────────────────────────────────────────
async function askClaude(prompt) {
  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 400,
    messages: [{ role: 'user', content: prompt }],
  })
  return JSON.parse(message.content[0].text)
}

// ─────────────────────────────────────────────────────────────────────────────
// AI OPTIONS ALERTS
// ─────────────────────────────────────────────────────────────────────────────

async function fetchAIAlertsTier(tier) {
  const res = await fetch(`https://presentation.tradealgo.com/ai-alerts/past/all?tier=${tier}`, {
    headers: {
      'x-auth-provider': 'apikey',
      'x-api-key': TRADEALGO_KEY,
      'Content-Type': 'application/json',
    },
  })
  if (!res.ok) throw new Error(`AI Alerts API error for ${tier}: ${res.status} ${res.statusText}`)
  return res.json()
}

function flattenAlerts(data) {
  return data.alertGroups.flatMap(g => g.alerts)
}

function computeTrend(allAlerts) {
  if (allAlerts.length < 10) return { winRateTrend: 'stable', plTrend: 'stable' }
  const recent = allAlerts.slice(-10)
  const older  = allAlerts.slice(-20, -10)
  const winRate = arr => arr.filter(a => a.isWinner).length / arr.length
  const avgPL   = arr => arr.reduce((s, a) => s + a.profitLoss, 0) / arr.length
  const wrDelta = winRate(recent) - winRate(older)
  const plDelta = avgPL(recent)   - avgPL(older)
  return {
    winRateTrend: wrDelta > 0.05 ? 'improving' : wrDelta < -0.05 ? 'declining' : 'stable',
    plTrend:      plDelta > 5     ? 'improving' : plDelta < -5    ? 'declining' : 'stable',
  }
}

function recentTrades(allAlerts, n = 8) {
  return allAlerts.slice(-n).reverse().map(a => ({
    ticker:       a.ticker,
    contract:     a.contractSymbol,
    optionType:   a.optionType,
    strikePrice:  a.strikePrice,
    strategy:     a.strategy,
    aiBuyPrice:   a.aiBuyPrice,
    aiExitPrice:  a.aiExitPrice,
    profitLoss:   a.profitLoss,
    isWinner:     a.isWinner,
  }))
}

async function generateAIAlertsNarrative(stats, allAlerts, trends) {
  const recentWins = allAlerts.slice(-10).filter(a => a.isWinner).length
  const topWinner  = allAlerts.length ? [...allAlerts].sort((a, b) => b.profitLoss - a.profitLoss)[0] : null
  const lastTrade  = allAlerts.length ? allAlerts[allAlerts.length - 1] : null

  const prompt = `You are writing live performance copy for the AI Options Alerts product page on tradealgo-landing.vercel.app.

Here is today's performance data for the NEURAL tier:

- Total closed trades: ${stats.tradeCount}
- Overall aggregate P/L: ${stats.overallPL.toFixed(2)}%
- Win rate (hourly close): ${stats.hourlyWinRate}%
- Last 10 trades: ${recentWins}/10 winners
- Win rate trend: ${trends.winRateTrend}
- P/L trend: ${trends.plTrend}
${topWinner ? `- Top performing trade ever: ${topWinner.ticker} ${topWinner.optionType} +${topWinner.profitLoss.toFixed(2)}%` : '- Top performing trade: no closed trades yet'}
${lastTrade ? `- Most recent closed trade: ${lastTrade.ticker} ${lastTrade.optionType} ${lastTrade.profitLoss > 0 ? '+' : ''}${lastTrade.profitLoss.toFixed(2)}% (${lastTrade.isWinner ? 'winner' : 'loss'})` : '- Most recent trade: none yet'}

Write:
1. "headline": A single punchy line (max 12 words) that honestly frames the performance. No fluff.
2. "body": 2–3 sentences of strategic narrative. Reference specific data points. Do not repeat the headline.
3. "signal": One of exactly these four labels — choose the most accurate:
   - "Peak Performance" (win rate improving AND P/L improving)
   - "Positive Expectancy" (win rate 45–55%, P/L positive, stable)
   - "On Trend" (win rate or P/L improving from a lower base)
   - "Recovery Mode" (recent losses but overall P/L still positive)

Return ONLY valid JSON, no markdown, no explanation:
{"headline":"...","body":"...","signal":"..."}`

  return askClaude(prompt)
}

function writeAIAlertsFile(tierStats, narrative, trades, trends) {
  const now = new Date().toISOString()
  const tradesJs = JSON.stringify(trades, null, 2)
    .replace(/\"([^\"]+)\":/g, '$1:')

  const content = `// ─────────────────────────────────────────────────────────────────────────────
// AUTO-GENERATED by scripts/refresh-performance.js
// Last updated: ${now}
// Do not edit manually — changes will be overwritten on next daily refresh.
// ─────────────────────────────────────────────────────────────────────────────

export const LAST_UPDATED = '${now}'

// Neural tier stats from GET /ai-alerts/past/all?tier=NEURAL
export const TIER_STATS = {
  NEURAL: {
    overallPL:     ${tierStats.NEURAL.overallPL},
    hourlyWinRate: ${tierStats.NEURAL.hourlyWinRate},
    tradeCount:    ${tierStats.NEURAL.tradeCount},
  },
}

// Strategic narrative — regenerated each refresh by Claude based on live data
export const NARRATIVE = {
  headline: ${JSON.stringify(narrative.headline)},
  body: ${JSON.stringify(narrative.body)},
  signal: ${JSON.stringify(narrative.signal)},
  winRateTrend: ${JSON.stringify(trends.winRateTrend)},
  plTrend: ${JSON.stringify(trends.plTrend)},
}

// Recent closed trades — last 8 from the NEURAL alertGroups feed
export const RECENT_TRADES = ${tradesJs}
`
  writeFileSync(AI_ALERTS_FILE, content, 'utf8')
  console.log(`✓ Written to ${AI_ALERTS_FILE}`)

  // Write summary for Telegram notification step
  const summary = {
    overallPL:     tierStats.NEURAL.overallPL,
    hourlyWinRate: tierStats.NEURAL.hourlyWinRate,
    tradeCount:    tierStats.NEURAL.tradeCount,
    signal:        narrative.signal,
    headline:      narrative.headline,
    winRateTrend:  trends.winRateTrend,
    plTrend:       trends.plTrend,
    recentTrades:  trades.slice(0, 3).map(t => ({
      ticker:     t.ticker,
      optionType: t.optionType,
      profitLoss: t.profitLoss,
      isWinner:   t.isWinner,
    })),
  }
  writeFileSync(AI_ALERTS_SUMMARY_FILE, JSON.stringify(summary), 'utf8')
}

async function refreshAIAlerts() {
  console.log('\n── AI Options Alerts ─────────────────────────────────────────')
  const neuralData   = await fetchAIAlertsTier('NEURAL')
  const neuralAlerts = flattenAlerts(neuralData)
  const trends       = computeTrend(neuralAlerts)
  const trades       = recentTrades(neuralAlerts)

  const tierStats = {
    NEURAL: {
      overallPL:     neuralData.overallPL ?? 0,
      hourlyWinRate: neuralData.hourlyWinRate ?? 0,
      tradeCount:    neuralAlerts.length,
    },
  }

  if (neuralAlerts.length === 0) {
    console.log('  NEURAL: no closed trades yet — writing no-trades state')
    const noTradesNarrative = {
      headline: 'No closed trades yet — monitoring live markets.',
      body:     'The AI is actively scanning for high-conviction options setups. No trades have been closed yet. Check back after market hours.',
      signal:   'Monitoring',
    }
    writeAIAlertsFile(tierStats, noTradesNarrative, [], { winRateTrend: 'stable', plTrend: 'stable' })
    return
  }

  console.log(`  NEURAL: ${tierStats.NEURAL.tradeCount} trades, ${tierStats.NEURAL.hourlyWinRate}% win rate, ${tierStats.NEURAL.overallPL}% P/L`)
  console.log(`  Trends: win rate ${trends.winRateTrend}, P/L ${trends.plTrend}`)
  console.log('  Generating narrative…')

  const narrative = await generateAIAlertsNarrative(tierStats.NEURAL, neuralAlerts, trends)
  console.log(`  Signal: ${narrative.signal}`)
  writeAIAlertsFile(tierStats, narrative, trades, trends)
}

// ─────────────────────────────────────────────────────────────────────────────
// WEALTH SERIES
// API: GET https://presentation.tradealgo.com/wealth-series/portfolios?tier=
//      GET https://presentation.tradealgo.com/wealth-series/portfolios/{id}/adjustments
// Auth: x-auth-provider: apikey, x-api-key: TRADEALGO_API_KEY (same key)
// Refreshes: recent rebalance activity + narrative (no P/L data in this API)
// ─────────────────────────────────────────────────────────────────────────────

const WS_BASE  = 'https://presentation.tradealgo.com/wealth-series'
const WS_TIERS = ['core', 'atlas', 'titan', 'everest']

const WS_HEADERS = {
  'x-auth-provider': 'apikey',
  'x-api-key': TRADEALGO_KEY,
  'Content-Type': 'application/json',
}

// Display tier label from API tier string (e.g. "Everest_Auto" → "Everest")
function parseTierLabel(tier) {
  return tier?.split('_')[0] ?? 'Unknown'
}

async function fetchWSPortfolios(tier) {
  const res = await fetch(`${WS_BASE}/portfolios?tier=${tier}`, { headers: WS_HEADERS })
  if (!res.ok) throw new Error(`WS portfolios error (${tier}): ${res.status}`)
  return res.json()
}

async function fetchWSAdjustments(portfolioId) {
  const res = await fetch(`${WS_BASE}/portfolios/${portfolioId}/adjustments`, { headers: WS_HEADERS })
  if (!res.ok) throw new Error(`WS adjustments error (${portfolioId}): ${res.status}`)
  return res.json()
}

function buildFeedItem(portfolio, adj) {
  const tierLabel = parseTierLabel(portfolio.tier)
  const strategyName = portfolio.strategy

  // Determine the single biggest adjustment for the title
  const entries = Object.entries(adj.adjustments ?? {})
  if (!entries.length) return null

  const sorted = entries.sort((a, b) => Math.abs(b[1].diff) - Math.abs(a[1].diff))
  const [topTicker, topData] = sorted[0]
  const action = topData.diff > 0 ? 'BUY' : (topData.new === 0 ? 'SELL' : 'TRIM')
  const actionClass = action === 'BUY' ? 'ws-buy' : action === 'SELL' ? 'ws-sell' : 'ws-trim'

  const date = new Date(adj.rebalance_date ?? portfolio.last_rebalance_created_at)
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  const impactMag = Math.abs(topData.diff)
  const impact = impactMag > 0.05 ? 'High' : impactMag > 0.02 ? 'Medium' : 'Low'

  // Use the AI reason for this ticker, or fall back to the portfolio-level reason
  const rationale = topData.ai_rebalance_reason
    || (adj.reason ? adj.reason.slice(0, 280).replace(/\n/g, ' ') : 'AI-driven rebalance based on current market conditions.')

  return {
    action,
    actionClass,
    title: `${topTicker} — ${action === 'BUY' ? 'Added to' : action === 'SELL' ? 'Exited' : 'Reduced in'} ${strategyName} (${tierLabel})`,
    body: rationale.trim().slice(0, 300),
    meta: `${dateStr} · ${strategyName} (${tierLabel}) · Impact: ${impact}`,
  }
}

async function generateWSNarrative(feedItems, portfolioCount, rebalanceCount) {
  const summary = feedItems.slice(0, 3).map(f => `${f.action}: ${f.title}`).join('\n')
  const prompt = `You are writing live rebalance activity copy for the Wealth Series product page (TradeAlgo — AI-managed equity portfolios).

Recent rebalance data:
- Total portfolios across all tiers: ${portfolioCount}
- Portfolios with recent rebalances: ${rebalanceCount}
- Most significant recent moves:
${summary}

Write:
1. "headline": One punchy line (max 12 words) summarising recent AI portfolio activity. No fluff.
2. "body": 2 sentences explaining what recent rebalancing signals about the AI's current market view. Reference specific portfolio names or tickers if available.
3. "signal": One of: "Active Rebalancing" | "Defensive Rotation" | "Growth Positioning" | "Risk Reduction" — choose the most accurate based on the moves.

Return ONLY valid JSON, no markdown:
{"headline":"...","body":"...","signal":"..."}`

  return askClaude(prompt)
}

function writeWSFile(feedItems, narrative) {
  const now = new Date().toISOString()
  const feedJs = JSON.stringify(feedItems, null, 2)
    .replace(/\"([^\"]+)\":/g, '$1:')

  const content = `// ─────────────────────────────────────────────────────────────────────────────
// AUTO-GENERATED by scripts/refresh-performance.js
// Last updated: ${now}
// Do not edit manually — changes will be overwritten on next daily refresh.
// Source: GET /wealth-series/portfolios + /adjustments per portfolio
// ─────────────────────────────────────────────────────────────────────────────

export const LAST_UPDATED = '${now}'

// Recent AI rebalance activity — sourced from /portfolios/{id}/adjustments
// Sorted by rebalance date descending, top 4 most impactful moves shown
export const REBALANCE_FEED = ${feedJs}

// Strategic narrative — regenerated each refresh by Claude based on live rebalance data
export const NARRATIVE = {
  headline: ${JSON.stringify(narrative.headline)},
  body: ${JSON.stringify(narrative.body)},
  signal: ${JSON.stringify(narrative.signal)},
}
`
  writeFileSync(WS_FILE, content, 'utf8')
  console.log(`✓ Written to ${WS_FILE}`)
}

async function refreshWealthSeries() {
  console.log('\n── Wealth Series ─────────────────────────────────────────────')

  // Fetch all tiers in parallel
  const tierResults = await Promise.all(
    WS_TIERS.map(t => fetchWSPortfolios(t).catch(err => {
      console.warn(`  Warning: could not fetch tier ${t}: ${err.message}`)
      return []
    }))
  )
  const allPortfolios = tierResults.flat()
  console.log(`  Found ${allPortfolios.length} portfolios across ${WS_TIERS.length} tiers`)

  // Sort by most recent rebalance, take top 4
  const sorted = allPortfolios
    .filter(p => p.last_rebalance_created_at)
    .sort((a, b) => new Date(b.last_rebalance_created_at) - new Date(a.last_rebalance_created_at))
    .slice(0, 4)

  // Fetch adjustments for each (sequential to avoid rate limiting)
  const feedItems = []
  for (const p of sorted) {
    try {
      const adj = await fetchWSAdjustments(p.portfolio_id)
      const item = buildFeedItem(p, adj)
      if (item) {
        feedItems.push(item)
        console.log(`  ${item.action}: ${p.strategy} (${parseTierLabel(p.tier)})`)
      }
    } catch (err) {
      console.warn(`  Warning: adjustments failed for ${p.strategy}: ${err.message}`)
    }
  }

  if (!feedItems.length) throw new Error('No rebalance feed items — cannot continue')

  console.log('  Generating narrative…')
  const narrative = await generateWSNarrative(feedItems, allPortfolios.length, sorted.length)
  console.log(`  Signal: ${narrative.signal}`)
  writeWSFile(feedItems, narrative)
}

// ─────────────────────────────────────────────────────────────────────────────
// TERMINAL
// ─────────────────────────────────────────────────────────────────────────────

async function fetchTerminalSnapshot() {
  const res = await fetch('https://presentation.tradealgo.com/reports/snapshot', {
    method: 'POST',
    headers: {
      'x-api-key': TRADEALGO_KEY,
      'x-auth-provider': 'apikey',
      'user-agent': 'Mozilla/5.0 (compatible; TradeAlgo-Refresh/1.0)',
    },
  })
  if (!res.ok) throw new Error(`Terminal snapshot API error: ${res.status} ${res.statusText}`)

  const buf = Buffer.from(await res.arrayBuffer())
  const zip = new AdmZip(buf)

  const parseEntry = (path) => {
    const entry = zip.getEntry(path)
    if (!entry) { console.warn(`  Warning: missing zip entry ${path}`); return null }
    return JSON.parse(entry.getData().toString('utf8'))
  }

  return {
    topPicks24h:  parseEntry('dashboard/ai-top-picks-24h.json'),
    liveOptions:  parseEntry('live-options/snapshot.json'),
    swingTrades:  parseEntry('swing-trades/swing-trades.json'),
  }
}

function processTerminalSnapshot({ topPicks24h, liveOptions, swingTrades }) {
  // ai-top-picks-24h is an array of pick objects
  const picks = (Array.isArray(topPicks24h) ? topPicks24h : [])
    .filter(p => p.aiSentiment?.['24h']?.ai_score != null)
    .sort((a, b) => Math.abs(b.aiSentiment['24h'].ai_score) - Math.abs(a.aiSentiment['24h'].ai_score))
    .slice(0, 5)
    .map(p => ({
      symbol:    p.aiSentiment['24h'].symbol,
      fullName:  p.fullCompanyName || p.aiSentiment['24h'].symbol,
      sentiment: p.aiSentiment['24h'].sentiment,
      ai_score:  Math.round(p.aiSentiment['24h'].ai_score * 100) / 100,
      lastPrice: p.lastPrice ?? 0,
    }))

  // live options snapshot
  const mkt = liveOptions || {}
  const marketSnapshot = {
    call_count:      mkt.call_count      ?? 0,
    put_count:       mkt.put_count       ?? 0,
    call_total_prem: mkt.call_total_prem ?? 0,
    put_total_prem:  mkt.put_total_prem  ?? 0,
    put_to_call:     mkt.put_to_call     ?? 1,
    call_flow:       mkt.call_flow       ?? 0.5,
    flow_sentiment:  mkt.flow_sentiment  ?? 0.5,
    sentiment_label: (mkt.call_flow ?? 0.5) > 0.5 ? 'Bullish' : 'Bearish',
  }

  // swing trades — top 3
  const swings = (Array.isArray(swingTrades) ? swingTrades : [])
    .slice(0, 3)
    .map(t => ({
      ticker:     t.ticker,
      company:    t.company || t.ticker,
      price:      t.price,
      date_added: t.date_added?.slice(0, 10) ?? '',
    }))

  return { picks, marketSnapshot, swings }
}

async function generateTerminalNarrative(picks, mkt) {
  const topPick = picks[0]
  const prompt = `You are writing live market intelligence copy for the Terminal product page (TradeAlgo's AI data platform for traders).

Today's data from the Daily Snapshot API:
- Market options sentiment: ${(mkt.call_flow * 100).toFixed(1)}% call flow, put-to-call ${mkt.put_to_call.toFixed(3)}, overall bias: ${mkt.sentiment_label}
- Top AI pick (24H): ${topPick?.symbol ?? 'N/A'} at ${topPick?.ai_score ?? 0}% ${topPick?.sentiment ?? 'N/A'} conviction
- All top picks: ${picks.map(p => `${p.symbol} ${p.ai_score}% ${p.sentiment}`).join(', ')}

Write:
1. "headline": One punchy line (max 12 words) summarising today's market intelligence. Reference the top pick or overall sentiment.
2. "body": 2 sentences of context — what the options flow and AI picks mean for a trader watching the market today.
3. "signal": One of: "Bullish Bias" | "Bearish Bias" | "Mixed Signals" | "Neutral" — based on call_flow vs put flow.

Return ONLY valid JSON, no markdown:
{"headline":"...","body":"...","signal":"..."}`

  return askClaude(prompt)
}

function writeTerminalFile(picks, marketSnapshot, swings, narrative) {
  const now = new Date().toISOString()
  const picksJs  = JSON.stringify(picks, null, 2).replace(/\"([^\"]+)\":/g, '$1:')
  const swingsJs = JSON.stringify(swings, null, 2).replace(/\"([^\"]+)\":/g, '$1:')

  const content = `// ─────────────────────────────────────────────────────────────────────────────
// AUTO-GENERATED by scripts/refresh-performance.js
// Last updated: ${now}
// Do not edit manually — refreshed daily after 4:30 PM ET via POST /reports/snapshot.
// ─────────────────────────────────────────────────────────────────────────────

export const LAST_UPDATED = '${now}'

// Top AI picks — 24H timeframe from dashboard/ai-top-picks-24h.json
export const TOP_PICKS_24H = ${picksJs}

// Market-wide options snapshot from live-options/snapshot.json
export const MARKET_SNAPSHOT = {
  call_count:      ${marketSnapshot.call_count},
  put_count:       ${marketSnapshot.put_count},
  call_total_prem: ${marketSnapshot.call_total_prem},
  put_total_prem:  ${marketSnapshot.put_total_prem},
  put_to_call:     ${marketSnapshot.put_to_call},
  call_flow:       ${marketSnapshot.call_flow},
  flow_sentiment:  ${marketSnapshot.flow_sentiment},
  sentiment_label: ${JSON.stringify(marketSnapshot.sentiment_label)},
}

// Active swing trade setups from swing-trades/swing-trades.json
export const TOP_SWING_TRADES = ${swingsJs}

// Strategic narrative — regenerated each refresh by Claude
export const NARRATIVE = {
  headline: ${JSON.stringify(narrative.headline)},
  body: ${JSON.stringify(narrative.body)},
  signal: ${JSON.stringify(narrative.signal)},
}
`
  writeFileSync(TERMINAL_FILE, content, 'utf8')
  console.log(`✓ Written to ${TERMINAL_FILE}`)
}

async function refreshTerminal() {
  console.log('\n── Terminal ──────────────────────────────────────────────────')
  const raw = await fetchTerminalSnapshot()
  const { picks, marketSnapshot, swings } = processTerminalSnapshot(raw)
  console.log(`  Options: ${(marketSnapshot.call_flow * 100).toFixed(1)}% calls, P/C ${marketSnapshot.put_to_call.toFixed(3)} → ${marketSnapshot.sentiment_label}`)
  console.log(`  Top pick: ${picks[0]?.symbol ?? '—'} ${picks[0]?.ai_score ?? 0}% ${picks[0]?.sentiment ?? '—'}`)
  console.log('  Generating narrative…')
  const narrative = await generateTerminalNarrative(picks, marketSnapshot)
  console.log(`  Signal: ${narrative.signal}`)
  writeTerminalFile(picks, marketSnapshot, swings, narrative)
}

// ─────────────────────────────────────────────────────────────────────────────
// MAIN
// ─────────────────────────────────────────────────────────────────────────────

async function main() {
  console.log('Starting daily performance refresh…')
  console.log(`Time: ${new Date().toISOString()}`)

  // AI Options Alerts (NEURAL only)
  await refreshAIAlerts().catch(err => console.error('AI Alerts refresh failed:', err.message))

  // Wealth Series (uses same TRADEALGO_API_KEY)
  await refreshWealthSeries().catch(err => console.error('Wealth Series refresh failed:', err.message))

  // Terminal daily snapshot
  await refreshTerminal().catch(err => console.error('Terminal refresh failed:', err.message))

  // Midas Link: no public API — src/data/midasLink.js is manually maintained
  console.log('\n── Midas Link — SKIPPED (no public API; update midasLink.js manually)')

  console.log('\nDone. Commit and push will trigger Vercel rebuild.')
}

main().catch(err => {
  console.error('Refresh failed:', err)
  process.exit(1)
})
