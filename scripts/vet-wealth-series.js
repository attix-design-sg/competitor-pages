#!/usr/bin/env node
/**
 * vet-wealth-series.js
 *
 * Runs three specialised Claude agents against WealthSeries.jsx and wealthSeries.js
 * before every push that touches those files. Each agent has a distinct mandate:
 *
 *   1. Accuracy Agent    — date/duration claims, number consistency, staleness
 *   2. Compliance Agent  — disclaimer proximity, financial-claim language, testimonials, RIA refs
 *   3. Narrative Agent   — internal consistency, claim substantiation, live-data vs static claims
 *
 * Exit codes:
 *   0 — all agents passed (no errors; warnings printed but not blocking)
 *   1 — one or more errors found (blocks the push)
 *
 * Usage:
 *   node scripts/vet-wealth-series.js
 *
 * Required env vars:
 *   ANTHROPIC_API_KEY
 */

import Anthropic from '@anthropic-ai/sdk'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')

const JSX_FILE  = join(ROOT, 'src/components/product-detail/WealthSeries.jsx')
const DATA_FILE = join(ROOT, 'src/data/wealthSeries.js')

const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY
if (!ANTHROPIC_KEY) throw new Error('ANTHROPIC_API_KEY env var is required')

const anthropic = new Anthropic({ apiKey: ANTHROPIC_KEY })

// ── Helpers ────────────────────────────────────────────────────────────────────

function readFile(path) {
  try { return readFileSync(path, 'utf8') }
  catch { return `[FILE NOT FOUND: ${path}]` }
}

async function runAgent(agentName, systemPrompt, userPrompt) {
  console.log(`\n  Running ${agentName}…`)
  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 1200,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  })
  const raw = message.content[0].text.trim()
  // Strip markdown fences if present
  const json = raw.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim()
  return JSON.parse(json)
}

function printIssues(agentName, issues) {
  if (!issues.length) {
    console.log(`  ✓ ${agentName}: no issues`)
    return
  }
  for (const issue of issues) {
    const icon = issue.severity === 'error' ? '✖' : '⚠'
    console.log(`\n  ${icon} [${issue.severity.toUpperCase()}] ${agentName} — ${issue.section}`)
    console.log(`    Claim:      ${issue.claim}`)
    console.log(`    Problem:    ${issue.problem}`)
    console.log(`    Suggestion: ${issue.suggestion}`)
  }
}

// ── Agent 1: Accuracy ──────────────────────────────────────────────────────────

const ACCURACY_SYSTEM = `You are a factual accuracy reviewer for a fintech marketing page.
Your job: find claims that are wrong, stale, or inconsistent with the known facts.

Known facts:
- Wealth Series inception date: December 2024
- Today's date: ${new Date().toISOString().slice(0, 10)}
- Therefore months since inception ≈ ${Math.round((Date.now() - new Date('2024-12-01').getTime()) / (1000 * 60 * 60 * 24 * 30.44))}
- The API does NOT return P/L data — portfolio performance figures in the JSX are static/hardcoded
- The rebalance feed IS live (from wealthSeries.js)

Check for:
1. Any "X months" or "X years" duration claim — is it consistent with the inception date and today?
2. Performance figures that appear in multiple places — are they consistent with each other?
3. Static numbers that have a clear risk of going stale (and have no "as of [date]" label)
4. The chart labels (+XX%) vs the performance table — do they match?

Return ONLY valid JSON, no markdown:
{"issues":[{"severity":"error"|"warning","section":"section name or line context","claim":"exact quoted text","problem":"what is wrong","suggestion":"how to fix it"}]}`

async function runAccuracyAgent(jsx, data) {
  const prompt = `Review the following WealthSeries page for factual accuracy.\n\n--- WealthSeries.jsx ---\n${jsx}\n\n--- wealthSeries.js (live data) ---\n${data}`
  return runAgent('Accuracy Agent', ACCURACY_SYSTEM, prompt)
}

// ── Agent 2: Compliance ────────────────────────────────────────────────────────

const COMPLIANCE_SYSTEM = `You are a financial marketing compliance reviewer.
You review fintech product pages for adherence to financial advertising standards (FTC, SEC, ASIC-style principles).

Check for:
1. Performance claims without a proximate "Past performance is not indicative of future results" disclaimer
   — "proximate" means within the same visual block, not just in a footer
2. Specific return figures (e.g. "+38%", "+23%") stated without qualifying language
3. Testimonials with specific financial outcomes (e.g. "recovered cost within first month") —
   must have a prominent "this result is not typical" disclosure DIRECTLY attached (not just in footer)
4. Implied guarantees ("the AI will…", "you will receive…") that could be read as performance promises
5. RIA/regulatory language — if both "not an RIA" and "partners with an RIA" appear, are they clearly reconciled?
6. "Auditable" or "audited" language — only use if a formal third-party audit exists; otherwise prefer "verifiable" or "machine-logged"
7. Missing or inadequate risk warnings near high-impact claims

Severity guide:
- error: likely to trigger regulatory or platform (ad policy) action if published as-is
- warning: should be reviewed by a compliance professional before publish

Return ONLY valid JSON, no markdown:
{"issues":[{"severity":"error"|"warning","section":"section name or line context","claim":"exact quoted text","problem":"compliance concern","suggestion":"remediation"}]}`

async function runComplianceAgent(jsx) {
  const prompt = `Review the following WealthSeries page for compliance issues.\n\n--- WealthSeries.jsx ---\n${jsx}`
  return runAgent('Compliance Agent', COMPLIANCE_SYSTEM, prompt)
}

// ── Agent 3: Narrative Consistency ────────────────────────────────────────────

const NARRATIVE_SYSTEM = `You are a narrative consistency reviewer for a fintech product page.
You check that the page's story holds together — that claims made in one section are not contradicted elsewhere,
and that live-data-driven sections are consistent with any static claims.

Check for:
1. The same number cited differently in different sections (e.g. "+38%" in hero but "+37%" in table)
2. Claims that the live rebalancing feed supports or contradicts (e.g. "AI is actively rotating" but feed shows no recent moves)
3. Static copy that contradicts the live narrative (e.g. hero says "NVDA conviction high" but feed shows NVDA was exited)
4. Tone inconsistencies — sections that over-promise relative to what the data shows
5. Claims about product features (mentorship sessions, tier differences) that conflict between sections (FAQ vs tier cards)

Return ONLY valid JSON, no markdown:
{"issues":[{"severity":"error"|"warning","section":"section name or line context","claim":"exact quoted text","problem":"consistency issue","suggestion":"how to align"}]}`

async function runNarrativeAgent(jsx, data) {
  const prompt = `Review the following WealthSeries page for narrative consistency.\n\n--- WealthSeries.jsx ---\n${jsx}\n\n--- wealthSeries.js (live data) ---\n${data}`
  return runAgent('Narrative Agent', NARRATIVE_SYSTEM, prompt)
}

// ── Main ───────────────────────────────────────────────────────────────────────

async function main() {
  console.log('\n══════════════════════════════════════════════════════')
  console.log('  Wealth Series Pre-Push Vetting')
  console.log(`  ${new Date().toISOString()}`)
  console.log('══════════════════════════════════════════════════════')

  const jsx  = readFile(JSX_FILE)
  const data = readFile(DATA_FILE)

  // Run all three agents in parallel
  const [accuracyResult, complianceResult, narrativeResult] = await Promise.all([
    runAccuracyAgent(jsx, data),
    runComplianceAgent(jsx),
    runNarrativeAgent(jsx, data),
  ])

  const allIssues = [
    ...accuracyResult.issues.map(i => ({ ...i, agent: 'Accuracy' })),
    ...complianceResult.issues.map(i => ({ ...i, agent: 'Compliance' })),
    ...narrativeResult.issues.map(i => ({ ...i, agent: 'Narrative' })),
  ]

  console.log('\n── Results ───────────────────────────────────────────')
  printIssues('Accuracy Agent',  accuracyResult.issues)
  printIssues('Compliance Agent', complianceResult.issues)
  printIssues('Narrative Agent',  narrativeResult.issues)

  const errors   = allIssues.filter(i => i.severity === 'error')
  const warnings = allIssues.filter(i => i.severity === 'warning')

  console.log('\n── Summary ───────────────────────────────────────────')
  console.log(`  Errors:   ${errors.length}`)
  console.log(`  Warnings: ${warnings.length}`)

  if (errors.length) {
    console.log('\n  ✖ BLOCKED — resolve the errors above before pushing.')
    process.exit(1)
  } else if (warnings.length) {
    console.log('\n  ⚠ Passed with warnings — review before publish.')
    process.exit(0)
  } else {
    console.log('\n  ✓ All checks passed.')
    process.exit(0)
  }
}

main().catch(err => {
  console.error('\nVet script failed:', err.message)
  process.exit(1)
})
