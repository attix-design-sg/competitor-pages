#!/usr/bin/env bash
# notify-ai-alerts.sh — Telegram notification for AI Options Alerts daily refresh
# Called by refresh-performance.yml after the refresh script runs.
# Required env: BOT_TOKEN, CHAT_ID, RUN_URL, SITE_URL

set -euo pipefail

SUMMARY=/tmp/ai-alerts-summary.json

send() {
  curl -s -X POST "https://api.telegram.org/bot${BOT_TOKEN}/sendMessage" \
    -d chat_id="${CHAT_ID}" \
    -d parse_mode="Markdown" \
    -d disable_web_page_preview="true" \
    --data-urlencode text="$1"
}

if [ ! -f "$SUMMARY" ]; then
  send "🔴 *AI Options Alerts — Refresh Failed*

The daily data refresh did not complete. No data was updated.

👉 [View run log](${RUN_URL})"
  exit 0
fi

PL=$(node  -e "const d=require('${SUMMARY}'); process.stdout.write((d.overallPL>=0?'+':'')+d.overallPL.toFixed(2)+'%')")
WR=$(node  -e "const d=require('${SUMMARY}'); process.stdout.write(d.hourlyWinRate+'%')")
TC=$(node  -e "const d=require('${SUMMARY}'); process.stdout.write(String(d.tradeCount))")
SIG=$(node -e "const d=require('${SUMMARY}'); process.stdout.write(d.signal)")
HL=$(node  -e "const d=require('${SUMMARY}'); process.stdout.write(d.headline)")
WRT=$(node -e "const d=require('${SUMMARY}'); process.stdout.write(d.winRateTrend)")
PLT=$(node -e "const d=require('${SUMMARY}'); process.stdout.write(d.plTrend)")
TRADES=$(node -e "
  const d=require('${SUMMARY}');
  if (!d.recentTrades || d.recentTrades.length === 0) {
    process.stdout.write('No closed trades yet');
  } else {
    const lines = d.recentTrades.map(t => {
      const pl = (t.profitLoss>=0?'+':'')+t.profitLoss.toFixed(1)+'%';
      const icon = t.isWinner ? '\u2705' : '\u274c';
      return icon+' '+t.ticker+' '+t.optionType+' '+pl;
    });
    process.stdout.write(lines.join('\n'));
  }
")

case "$SIG" in
  "Peak Performance")    SIGICON="🚀" ;;
  "Positive Expectancy") SIGICON="📈" ;;
  "On Trend")            SIGICON="📊" ;;
  "Recovery Mode")       SIGICON="🔄" ;;
  "Monitoring")          SIGICON="👁" ;;
  *)                     SIGICON="📊" ;;
esac

if [ "$TC" = "0" ]; then
  send "${SIGICON} *AI Options Alerts — No Trades Yet*

The AI is scanning live markets but no trades have been closed yet.

👉 [View live on site](${SITE_URL}) · [Run log](${RUN_URL})"
else
  send "${SIGICON} *AI Options Alerts — Daily Update*

*${SIG}* · ${HL}

NEURAL Tier:
- P/L: ${PL}
- Win rate: ${WR} (${WRT})
- Closed trades: ${TC}
- P/L trend: ${PLT}

Recent trades:
${TRADES}

👉 [View live on site](${SITE_URL}) · [Run log](${RUN_URL})"
fi
