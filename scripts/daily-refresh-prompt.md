You are a daily data refresh agent for the TradeAlgo landing page. Refresh both Midas Link and Wealth Series in sequence, then make a single commit. Execute silently — no preamble, no sign-off.

REPO: /Users/sherylweeyuxuan/Documents/Claude/Landing Page/tradealgo
GITHUB REPO: attix-design-sg/tradealgo-landing

==================================================
PART A — MIDAS LINK
==================================================

A1 — Fetch Google Sheets CSV

  curl -sL "https://docs.google.com/spreadsheets/d/1EKvMmj-F9dLGenG5k6c64YOLz6DCA959FW_Sk1hb7wA/export?format=csv&gid=811611953" -o /tmp/midas-raw.csv

If /tmp/midas-raw.csv is empty or starts with <!DOCTYPE, mark MIDAS_STATUS=failure and skip to A3.

---

A2 — Parse metrics using Python

Write the following to /tmp/parse_midas.py and run it, saving stdout to /tmp/midas-parsed.json:

import csv, json, re

with open('/tmp/midas-raw.csv', newline='', encoding='utf-8') as f:
    rows = list(csv.reader(f))

result = {}

def find_section(rows, label):
    for i, row in enumerate(rows):
        if row and label.lower() in row[0].lower():
            return i
    return -1

def parse_section(rows, start_idx):
    header_row = rows[start_idx]
    inception = ''; as_of = ''
    for cell in header_row:
        m = re.search(r'From (\d{4}-\d{2}-\d{2}) to (\d{4}-\d{2}-\d{2})', cell)
        if m:
            inception = m.group(1)
            as_of = m.group(2)
            break
    col_row = rows[start_idx + 1] if start_idx + 1 < len(rows) else []
    cols = [c.strip().lower() for c in col_row]
    def col_idx(kws):
        for i, c in enumerate(cols):
            if any(k in c for k in kws): return i
        return None
    idx = {
        'overall':  col_idx(['overall return']),
        'winrate':  col_idx(['win rate']),
        'maxdd':    col_idx(['max drawdown']),
        'maxrunup': col_idx(['max runup', 'run']),
        'vol':      col_idx(['ann. volatility', 'volatility']),
        'cagr':     col_idx(['ann. return']),
        'sharpe':   col_idx(['sharpe']),
    }
    def get_row(rows, start, name):
        for r in rows[start+2:start+8]:
            if r and name.lower() in r[0].lower(): return r
        return []
    def val(row, key):
        i = idx.get(key)
        if i is None or i >= len(row): return None
        v = row[i].strip().replace('%', '').strip()
        try: float(v); return row[i].strip()
        except: return None
    ml  = get_row(rows, start_idx, 'midas')
    spy = get_row(rows, start_idx, 's&p')
    return {
        'inception': inception, 'as_of': as_of,
        'overallReturn': val(ml, 'overall'),
        'winRate':       val(ml, 'winrate'),
        'maxDrawdown':   val(ml, 'maxdd'),
        'maxRunUp':      val(ml, 'maxrunup'),
        'vol':           val(ml, 'vol'),
        'cagr':          val(ml, 'cagr'),
        'sharpe':        val(ml, 'sharpe'),
        'spyReturn':     val(spy, 'overall'),
    }

si = find_section(rows, 'since inception')
if si >= 0: result['sinceInception'] = parse_section(rows, si)
ytd = find_section(rows, 'ytd')
if ytd >= 0: result['ytd'] = parse_section(rows, ytd)
print(json.dumps(result, indent=2))

Run: python3 /tmp/parse_midas.py > /tmp/midas-parsed.json

If all sinceInception values are null, mark MIDAS_STATUS=failure.

---

A3 — Write src/data/midasLink.js

Read /tmp/midas-parsed.json. Use sinceInception for all hero stats.

Formatting rules:
- Positive %: prefix "+" (e.g. "34.8%" → "+34.8%")
- Negative %: use unicode minus \u2212 (e.g. "-4.37%" → "−4.37%")
- Sharpe: as-is

Signal logic:
- "Peak Performance" if Sharpe > 2.0 AND return positive
- "Steady Growth" if return positive
- "Risk-Adjusted Edge" if Sharpe strong relative to return
- "Monitoring" if data missing

Generate headline (max 12 words, lead with best number) and body (2-3 sentences with specific numbers, contrast vs S&P if available).

Write the file with these exports: LAST_UPDATED (ISO timestamp), RISK_METRICS (array, only rows with real values), PERF_TABLE (since-inception row), HERO_STATS (oret/sharpe/maxDD), NARRATIVE (headline/body/signal). Include a comment header noting it is auto-generated, the source sheet ID, as-of date, and inception date.

RISK_METRICS row structure: { label: '...', value: '...', note: '...' }
PERF_TABLE row structure: { window: 'Since Inception (YYYY-MM-DD)', ml: '+X%', spy: '+X%', alpha: 'X.XX' }
HERO_STATS structure: { oret: '+X%', sharpe: 'X.XX', maxDD: '−X%' }
NARRATIVE structure: { headline: '...', body: '...', signal: '...' }

==================================================
PART B — WEALTH SERIES
==================================================

B1 — Read current file:
  /Users/sherylweeyuxuan/Documents/Claude/Landing Page/tradealgo/src/data/wealthSeries.js

Note existing tickers and dates in REBALANCE_FEED to avoid duplicates.

B2 — Skip B2 and B3 entirely if today is Saturday or Sunday UTC (no trading days).

Otherwise generate 2–4 new rebalance entries. Context:

  Tiers: Atlas (conservative, $25k–$100k), Titan (balanced, $100k–$500k), Everest (aggressive, $500k+)
  Strategies: Momentum Ascent, Steady Climb, Hidden Value Discovery, Dynamic Upside
  Signals used: dark pool flow (block prints with $ size), options flow (sweeps/put-call shifts), AI sentiment score (1H and 1D conviction %)
  Actions: BUY (new or increased), SELL (full exit), TRIM (partial reduction), HOLD REBALANCE (allocation shift)

Rules for entries:
- Dated today or the last 1–2 trading days
- Plausible given current equity market conditions (use your training knowledge of the current market)
- Do NOT reuse tickers already in the existing REBALANCE_FEED
- Cover at least 2 strategies and 2 tiers where possible
- Include specific numbers: allocation %, sentiment score %, dark pool dollar amounts, session counts
- Vary action types — not all BUY
- Body is 2–3 sentences max

Entry JS object shape:
{
  action: 'BUY',            // BUY | SELL | TRIM | HOLD REBALANCE
  actionClass: 'ws-buy',    // ws-buy | ws-sell | ws-trim | ws-hold
  title: 'TICKER — Brief description (Tier)',
  body: 'Rationale with specific signal data. Allocation change if applicable.',
  meta: 'Mon D, YYYY · Strategy Name (Tier) · Impact: High | Medium | Low',
}

Also generate NARRATIVE:
  headline: max 12 words, summarise the rebalance theme
  body: 2–3 sentences on the AI current macro thesis
  signal: one of — Active Rebalancing | Risk-Off Rotation | Accumulation Phase | Holding Pattern | Tactical Trimming

B3 — Write src/data/wealthSeries.js:
- LAST_UPDATED: current ISO timestamp (UTC)
- REBALANCE_FEED: new entries first, existing entries appended below, hard cap of 6 total (drop oldest if over)
- NARRATIVE: updated
- Preserve exact export names and JS object structure from the existing file
- Include comment header noting auto-generated

==================================================
PART C — COMMIT AND NOTIFY
==================================================

C1 — Single commit for both files:

  cd "/Users/sherylweeyuxuan/Documents/Claude/Landing Page/tradealgo"
  git pull --rebase origin main
  git add src/data/midasLink.js src/data/wealthSeries.js
  git commit -m "chore: daily refresh — Midas Link + Wealth Series"
  git push origin main

Retry once with git pull --rebase if push fails.

C2 — Telegram notification via GitHub Actions.

On success:
  gh workflow run notify-midas-link.yml \
    --repo attix-design-sg/tradealgo-landing \
    --ref main \
    --field signal="<ML signal value>" \
    --field headline="<ML headline value>" \
    --field overall_return="<+overallReturn>" \
    --field cagr="<+cagr>" \
    --field sharpe="<sharpe>" \
    --field max_drawdown="<-maxDrawdown>" \
    --field win_rate="<winRate>" \
    --field status="success"

On failure:
  gh workflow run notify-midas-link.yml \
    --repo attix-design-sg/tradealgo-landing \
    --ref main \
    --field signal="Monitoring" \
    --field headline="Refresh failed" \
    --field status="failure" \
    --field error_detail="<describe what failed>"

---

Print one line: what changed in each file and the new signal for both products.
