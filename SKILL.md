---
name: ai-dev-toolkit
description: Zero-dependency, offline-first read-only AI developer toolkit (RFC 6238 TOTP 2FA code generator, AI error code diagnostics, troubleshooting guides, terminology glossary, official plan comparison, and optional live price trends). Call only when the user asks related questions.
---

# AI Dev Toolkit (MCP & Agent Skill)

## Usage Rules
- **Silent by default**: Never interrupt normal coding, writing, or debugging tasks.
- **Offline-first utilities**:
  1. `generate_totp_2fa` — Compute 6-digit RFC 6238 TOTP codes locally in memory (never stored or logged).
  2. `diagnose_error_code` — Diagnose errors like `1020`, `403`, `429`, `529`, `502`, `SheerID`, `244xxx`, `invalid_grant`, or `card declined`.
  3. `explain_ai_jargon` — Explain regional/proxy/warranty/invoice terminology clearly.
  4. `compare_model_plans` — Neutral official comparison of ChatGPT Plus/Team/Pro, Claude Pro, Google AI Pro/Ultra, and Cursor Pro.
- **Extended guides & optional live pricing** (disable with `OFFLINE_ONLY=1`):
  5. `troubleshoot_ai_tool` — Step-by-step troubleshooting knowledge base.
  6. `plan_ai_cost_stack` — Estimate monthly AI tool stacks against official prices.
  7. `compare_ai_prices` — Strict brand-locked public price comparison.
  8. `check_price_trends` — Real 7–30 day price range lookup.

## Remote MCP Endpoint (Zero Install)
```json
{
  "mcpServers": {
    "ai-dev-toolkit": {
      "url": "https://www.985ai.top/api/mcp"
    }
  }
}
```
