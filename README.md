# ai-dev-toolkit-mcp

[English](./README.md) | [简体中文](./README.zh-CN.md)

A **zero-dependency, offline-first** Model Context Protocol (MCP) server built for developers and AI power users who work with ChatGPT, Claude, Gemini, Codex CLI, Cursor, Windsurf, Cline, Cherry Studio, WorkBuddy, and Antigravity.

It provides **6 everyday utility tools** (offline RFC 6238 TOTP 2FA generator, error-code diagnostics, troubleshooting guides, terminology glossary, official plan comparison, and monthly budget planning) plus **2 optional read-only price radar lookups** (completely disableable via `OFFLINE_ONLY=1`).

- **Zero runtime dependencies** (pure Node.js 18+ `node:crypto` & `node:readline`)
- **Offline-first privacy**: 2FA TOTP codes are computed strictly in memory with zero persistence and zero logging
- **Two modes**: Zero-install **Remote HTTP MCP** or local **stdio MCP** (`npx` / `node`)
- **MIT Licensed**

## Tools Included (8)

| Tool | Offline | Description |
| :--- | :---: | :--- |
| `generate_totp_2fa` | Yes | RFC 6238 6-digit TOTP calculator (spaces/dashes allowed, memory-only) |
| `diagnose_error_code` | Yes | Root-cause diagnostics for `1020`, `403`, `429`, `529`, `502`, `SheerID`, `244xxx`, `invalid_grant`, `sub2/cpa`, and payment holds |
| `explain_ai_jargon` | Yes | Plain explanations & pitfalls for common AI subscription terminology |
| `compare_model_plans` | Yes | Neutral comparison of official plans (ChatGPT, Claude, Gemini, Cursor) |
| `troubleshoot_ai_tool` | Fallback | Extended setup/troubleshooting steps (falls back to offline rules when `OFFLINE_ONLY=1`) |
| `plan_ai_cost_stack` | Optional | Monthly tool-stack budget estimator against official prices |
| `compare_ai_prices` | Optional | Strict brand-matched read-only public price comparison |
| `check_price_trends` | Optional | Real 7–30 day public price range analysis |

## Quick Start

### Option A: Zero-Install Remote MCP (Recommended)

```json
{
  "mcpServers": {
    "ai-dev-toolkit": {
      "url": "https://www.985ai.top/api/mcp"
    }
  }
}
```

**Claude Code CLI:**
```bash
claude mcp add --transport http ai-dev-toolkit "https://www.985ai.top/api/mcp"
```

### Option B: Local Offline-Only stdio Mode

Clone the repository and run with Node.js 18+:

```bash
git clone https://github.com/ShawnAtDusk/ai-dev-toolkit-mcp.git
cd ai-dev-toolkit-mcp
npm test
```

Add to your MCP client config (`OFFLINE_ONLY=1` disables all outbound HTTP requests):

```json
{
  "mcpServers": {
    "ai-dev-toolkit": {
      "command": "node",
      "args": ["/absolute/path/to/ai-dev-toolkit-mcp/bin/cli.mjs"],
      "env": {
        "OFFLINE_ONLY": "1"
      }
    }
  }
}
```

## Privacy & Security

- Read-only toolset: no filesystem writes, no shell execution, no credentials collected.
- `generate_totp_2fa` runs entirely in-process using Node's native `crypto.createHmac("sha1")`.
- Set `OFFLINE_ONLY=1` to guarantee 100% air-gapped local execution.
- Remote data source URL is customizable via `RADAR_API_URL`.

## Documentation & Links

- Online interactive playground & one-sentence Agent setup: https://www.985ai.top/mcp
- Visual troubleshooting docs: https://doc.985ai.top
- Agent Skill manifest: [SKILL.md](./SKILL.md)

## License

[MIT](./LICENSE)
