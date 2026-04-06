#!/usr/bin/env node
/**
 * refresh-midas-link.js
 *
 * Runs daily via GitHub Actions at ~10 AM ET (after daily market-open rebalance).
 * Reads live performance metrics from Google Sheets, generates a Claude narrative,
 * and writes src/data/midasLink.js.
 *
 * Required env vars:
 *   GOOGLE_SHEETS_API_KEY  — restricted to Sheets API v4, read-only
 *   ANTHROPIC_API_KEY      — for narrative generation
 *
 * Sheet: https://docs.google.com/spreadsheets/d/1EKvMmj-F9dLGenG5k6c64YOLz6DCA959FW_Sk1hb7wA
 * GID:   811611953
 */

import Anthropic from '@anthropic-ai/sdk'
import { writeFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ML_FILE         = join(__dirname, '../src/data/midasLink.js')
const ML_SUMMARY_FILE = '/tmp/midas-link-summary.json'

const SHEET_ID  = '1EKvMmj-F9dLGenG5k6c64YOLz6DCA959FW_Sk1hb7wA'
const SHEET_GID = '811611953'

const SHEETS_KEY    = process.env.GOOGLE_SHEETS_API_KEY
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY

if (!SHEETS_KEY)    throw new Error('GOOGLE_SHEETS_API_KEY env var is required')
if (!ANTHROPIC_KEY) throw new Error('ANTHROPIC_API_KEY env var is required')

const anthropic = new Anthropic({ apiKey: ANTHROPIC_KEY })

async function askClaude(prompt) {
  const msg = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 400,
    messages: [{ role: 'user', content: prompt }],
  })
  return JSON.parse(msg.content[0].text)
}

// ── Google Sheets API v4 ───────────────────────────────────────────────────

async function getSheetName() {
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}?key=${SHEETS_KEY}&fields=sheets.properties`
  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Sheets metadata error ${res.status}: ${body}`)
  }
  const data = await res.json()
  const sheet = data.sheets.find(s => String(s.properties.sheetId) === SHEET_GID)
  if (!sheet) {
    const available = data.sheets.map(s => `${s.properties.title} (${s.properties.sheetId})`).join(', ')
    throw new Error(`Sheet GID ${SHEET_GID} not found. Available: ${available}`)
  }
  return sheet.properties.title
}

async function fetchSheetValues(sheetName) {
  const range = encodeURIComponent(`${sheetName}!A:D`)
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${range}?key=${SHEETS_KEY}`
  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.text()
    throw new Error(`Sheets values error ${res.status}: ${body}`)
  }
  const data = await res.json()
  return data.values ?? []
}

// ── Metric parsing ─────────────────────────────────────────────────────────
// Rows are expected to have a label in column A and the value in column B (or C/D).
// Parser uses keyword matching so it is resilient to row order and extra rows.

function findMetric(rows, ...keywords) {
  for (const row of rows) {
    const label = String(row[0] ?? '').toLowerCase().trim()
    if (keywords.some(kw => label.includes(kw.toLowerCase()))) {
      for (let i = 1; i < row.length; i++) {
        const v = String(row[i] ?? '').trim()
        if (v) return v
      }
    }
  }
  return null
}

function parseMetrics(rows) {
  return {
    overallReturn: findMetric(rows, 'overall return', 'total return', 'inception return', 'cumulative return', 'portfolio return'),
    cagr:          findMetric(rows, 'cagr', 'annualised return', 'annualized return', 'annual return'),
    sharpe:        findMetric(rows, 'sharpe'),
    vol:           findMetric(rows, 'annualised vol', 'annualized vol', 'volatility'),
    maxDrawdown:   findMetric(rows, 'max drawdown', 'maximum drawdown', 'drawdown'),
    maxRunUp:      findMetric(rows, 'max run-up', 'max runup', 'run-up', 'run up'),
    winRate:       findMetric(rows, 'win rate', 'daily win', 'winning days'),
    spyReturn:     findMetric(rows, 'spy', 's&p 500', 'benchmark return', 'spx'),
    inception:     findMetric(rows, 'inception date', 'start date', 'launch date', 'live since'),
  }
}

// ── Narrative (Claude) ─────────────────────────────────────────────────────

async function generateNarrative(m) {
  const prompt = `You are writing live performance copy for the Midas Link product page (TradeAlgo — AI-managed portfolio using 3 reinforcement learning models).

Today's performance metrics from the daily rebalance (source: Google Sheets, updated at market open):
- Overall Return (since inception): ${m.overallReturn ?? 'N/A'}
- Annualised Return (CAGR): ${m.cagr ?? 'N/A'}
- Sharpe Ratio: ${m.sharpe ?? 'N/A'}
- Annualised Volatility: ${m.vol ?? 'N/A'}
- Max Drawdown: ${m.maxDrawdown ?? 'N/A'}
- Max Run-Up: ${m.maxRunUp ?? 'N/A'}
- Daily Win Rate: ${m.winRate ?? 'N/A'}
${m.spyReturn ? `- S&P 500 return over same period: ${m.spyReturn}` : ''}
${m.inception ? `- Inception: ${m.inception}` : ''}

Write:
1. "headline": One punchy line (max 12 words) anchored to the strongest metric. No fluff.
2. "body": 2–3 sentences. Reference specific numbers. Explain what the Sharpe + drawdown combination means for risk-adjusted returns.
3. "signal": One of: "Peak Performance" | "Steady Growth" | "Risk-Adjusted Edge" | "Monitoring" — most accurate.

Return ONLY valid JSON, no markdown:
{"headline":"...","body":"...","signal":"..."}`

  return askClaude(prompt)
}

// ── Write output files ─────────────────────────────────────────────────────

function buildMetricRow(label, value, note) {
  if (!value) return null
  return `  { label: ${JSON.stringify(label)}, value: ${JSON.stringify(value)}, note: ${JSON.stringify(note)} },`
}

function writeFiles(m, narrative) {
  const now = new Date().toISOString()
  const incLabel = m.inception ?? 'Apr 2025'

  const riskRows = [
    buildMetricRow('Overall Return (Since Inception)', m.overallReturn, incLabel),
    buildMetricRow('Annualised Return (CAGR)',          m.cagr,         'Annualised from inception'),
    buildMetricRow('Sharpe Ratio',                      m.sharpe,       'Return / Vol (no risk-free deducted)'),
    buildMetricRow('Annualised Volatility',             m.vol,          'Std of daily returns × √252'),
    buildMetricRow('Max Drawdown',                      m.maxDrawdown,  'Worst peak-to-trough decline'),
    buildMetricRow('Max Run-Up',                        m.maxRunUp,     'Best peak-to-trough advance'),
    buildMetricRow('Win Rate (Daily)',                   m.winRate,      '% of trading days with positive return'),
  ].filter(Boolean).join('\n')

  const content = `// ─────────────────────────────────────────────────────────────────────────────
// AUTO-GENERATED by scripts/refresh-midas-link.js
// Last updated: ${now}
// Source: Google Sheets ${SHEET_ID} (GID ${SHEET_GID})
// Updated daily at market open by the internal pipeline → Google Sheets → this script.
// Do not edit manually — changes will be overwritten on next daily refresh.
// ─────────────────────────────────────────────────────────────────────────────

export const LAST_UPDATED = '${now}'

// Risk metrics — sourced from Google Sheets daily rebalance output
export const RISK_METRICS = [
${riskRows}
]

// Performance table — inception to date
export const PERF_TABLE = [
  { window: 'Since Inception (${incLabel})', ml: '${m.overallReturn ?? 'N/A'}', spy: '${m.spyReturn ?? 'Benchmark'}', alpha: '${m.sharpe ?? 'N/A'}' },
]

// Hero stats shorthand
export const HERO_STATS = {
  oret:   ${JSON.stringify(m.overallReturn ?? 'N/A')},
  sharpe: ${JSON.stringify(m.sharpe ?? 'N/A')},
  maxDD:  ${JSON.stringify(m.maxDrawdown ?? 'N/A')},
}

// Strategic narrative — regenerated each refresh by Claude based on live data
export const NARRATIVE = {
  headline: ${JSON.stringify(narrative.headline)},
  body:     ${JSON.stringify(narrative.body)},
  signal:   ${JSON.stringify(narrative.signal)},
}
`
  writeFileSync(ML_FILE, content, 'utf8')
  console.log(`✓ Written to ${ML_FILE}`)

  writeFileSync(ML_SUMMARY_FILE, JSON.stringify({
    overallReturn: m.overallReturn,
    sharpe:        m.sharpe,
    maxDrawdown:   m.maxDrawdown,
    winRate:       m.winRate,
    cagr:          m.cagr,
    signal:        narrative.signal,
    headline:      narrative.headline,
  }), 'utf8')
  console.log(`✓ Summary written to ${ML_SUMMARY_FILE}`)
}

// ── Main ───────────────────────────────────────────────────────────────────

async function main() {
  console.log('── Midas Link refresh ────────────────────────────────────────')
  console.log(`Time: ${new Date().toISOString()}`)

  const sheetName = await getSheetName()
  console.log(`  Sheet: "${sheetName}"`)

  const rows = await fetchSheetValues(sheetName)
  console.log(`  Rows fetched: ${rows.length}`)

  const metrics = parseMetrics(rows)
  console.log(`  Return: ${metrics.overallReturn ?? '(not found)'}`)
  console.log(`  Sharpe: ${metrics.sharpe ?? '(not found)'}`)
  console.log(`  MaxDD:  ${metrics.maxDrawdown ?? '(not found)'}`)

  console.log('  Generating narrative…')
  const narrative = await generateNarrative(metrics)
  console.log(`  Signal: ${narrative.signal}`)

  writeFiles(metrics, narrative)
  console.log('Done.')
}

main().catch(err => {
  console.error('Midas Link refresh failed:', err)
  process.exit(1)
})
