# ai-dev-toolkit-mcp · AI 工具排障与省钱工具箱

[English](./README.md) | [简体中文](./README.zh-CN.md)

一个**零运行时依赖、离线优先**的开源 MCP（Model Context Protocol）工具箱，适配 **WorkBuddy / Antigravity / Claude Code / Cursor / Windsurf / Cline / Cherry Studio / OpenClaw**。

平时写代码、做设计完全静默零打扰；只有当你主动遇到报错排查、2FA 算码、术语困惑、套餐选型或月度预算规划时，Agent 才会按需调用对应只读工具。

## 内置 8 个只读工具

| 工具名 | 纯离线 | 作用 |
| :--- | :---: | :--- |
| `generate_totp_2fa` | ✅ | 基于 RFC 6238 内存即算 6 位 2FA 验证码（不落盘、不联网、不记录日志） |
| `diagnose_error_code` | ✅ | 诊断 `1020 Access Denied`、`403`、`429`、`529`、`502`、`SheerID`、`244xxx`、`invalid_grant`、`sub2/cpa` 等报错 |
| `explain_ai_jargon` | ✅ | 解释 `UPI渠道`、`反代无账密`、`质保首登 vs 全周期`、`日抛号`、`官方账单 vs 可开票` 等术语与避坑点 |
| `compare_model_plans` | ✅ | 客观对比 ChatGPT Plus/Team/Pro、Claude Pro、Google AI Pro/Ultra、Cursor Pro 官方套餐配额 |
| `troubleshoot_ai_tool` | 回退 | 扩展配置与故障排障步骤（`OFFLINE_ONLY=1` 时自动回退离线规则） |
| `plan_ai_cost_stack` | 可选 | 根据使用场景估算月度工具组合与官价对比 |
| `compare_ai_prices` | 可选 | 强品牌互斥的只读公开行情对比 |
| `check_price_trends` | 可选 | 近 7–30 天历史公开价格区间参考 |

## 小白一句话接入（直接复制发给 WorkBuddy / Antigravity 等）

> 请帮我接入免费开源的只读 AI 开发工具箱「ai-dev-toolkit」：优先作为 Remote MCP 接入地址 `https://www.985ai.top/api/mcp` ；若不支持 HTTP MCP，请拉取 `https://www.985ai.top/api/mcp/skill` 作为本地 Skill。接入后列出你能帮我做的 8 件事，平时编程保持静默。

## 本地纯离线运行（断网可用）

```bash
git clone https://github.com/ShawnAtDusk/ai-dev-toolkit-mcp.git
cd ai-dev-toolkit-mcp
npm test
```

在 MCP 配置中填入（设 `OFFLINE_ONLY: "1"` 即可确保 100% 不发起任何外网请求）：

```json
{
  "mcpServers": {
    "ai-dev-toolkit": {
      "command": "node",
      "args": ["/你的路径/ai-dev-toolkit-mcp/bin/cli.mjs"],
      "env": {
        "OFFLINE_ONLY": "1"
      }
    }
  }
}
```

## 在线试跑与文档
- 交互式试跑台 & 一句话安装指南：https://www.985ai.top/mcp
- 图文排障手册：https://doc.985ai.top
- License: [MIT](./LICENSE)
