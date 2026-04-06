"""
Context Agent config — adapted for macOS / tradealgo-landing project.
"""

from pathlib import Path

# ── Roots ────────────────────────────────────────────────────────────
PROJECT_ROOT          = Path(__file__).parent.parent          # tradealgo/
CONTEXT_AGENT_ROOT    = Path(__file__).parent                 # tradealgo/.context-agent/
SKILLS_ROOT           = PROJECT_ROOT.parent                   # alias expected by project_registry.py

# ── Agent data ───────────────────────────────────────────────────────
DATA_DIR              = CONTEXT_AGENT_ROOT / "data"
SESSIONS_DIR          = DATA_DIR / "sessions"
ARCHIVE_DIR           = DATA_DIR / "archive"
LOGS_DIR              = DATA_DIR / "logs"
ACTIVE_CONTEXT_PATH   = DATA_DIR / "ACTIVE_CONTEXT.md"
PROJECT_REGISTRY_PATH = DATA_DIR / "PROJECT_REGISTRY.md"
DB_PATH               = DATA_DIR / "context.db"

# ── Claude Code session logs ─────────────────────────────────────────
CLAUDE_PROJECTS_DIR   = Path.home() / ".claude" / "projects"
CLAUDE_SESSION_DIR    = CLAUDE_PROJECTS_DIR / "-Users-sherylweeyuxuan-Documents-Claude-WS"
MEMORY_DIR            = CLAUDE_SESSION_DIR / "memory"
MEMORY_MD_PATH        = MEMORY_DIR / "MEMORY.md"

# ── Limits ───────────────────────────────────────────────────────────
MAX_ACTIVE_CONTEXT_LINES = 150
MAX_RECENT_SESSIONS      = 5
ARCHIVE_AFTER_SESSIONS   = 20
MAX_DECISIONS_AGE_DAYS   = 30
MAX_SEARCH_RESULTS       = 10

# ── Detection patterns ───────────────────────────────────────────────
DECISION_MARKERS_PT = [
    "decidimos", "vamos usar", "optamos por", "escolhemos",
    "a decisão foi", "ficou decidido", "definimos que",
    "a abordagem será", "seguiremos com",
]
DECISION_MARKERS_EN = [
    "we decided", "let's use", "we'll go with", "the decision is",
    "we chose", "going with", "the approach will be", "decided to",
]
DECISION_MARKERS = DECISION_MARKERS_PT + DECISION_MARKERS_EN

PENDING_MARKERS_PT = [
    "falta", "ainda precisa", "pendente", "todo:", "TODO:",
    "depois vamos", "próximo passo", "faltando",
]
PENDING_MARKERS_EN = [
    "todo:", "TODO:", "still need", "pending", "next step",
    "remaining", "left to do", "needs to be done",
]
PENDING_MARKERS = PENDING_MARKERS_PT + PENDING_MARKERS_EN

FILE_MODIFYING_TOOLS = {"Edit", "Write", "NotebookEdit"}
FILE_READING_TOOLS   = {"Read", "Glob", "Grep"}

# ── Known projects ───────────────────────────────────────────────────
KNOWN_PROJECTS = {
    "tradealgo": "TradeAlgo Landing",
    "tradealgo-landing": "TradeAlgo Landing",
}
