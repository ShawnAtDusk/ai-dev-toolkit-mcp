import { generateTotpCode } from "./tools/totp.mjs";
import { diagnoseErrorOffline } from "./tools/error-codes.mjs";
import { explainJargonOffline } from "./tools/jargon.mjs";
import { compareOfficialPlans } from "./tools/model-plans.mjs";
import { callOptionalRemoteTool } from "./tools/remote-radar.mjs";

export const SERVER_NAME = "ai-dev-toolkit";
export const SERVER_VERSION = "2.0.0";
export const DEFAULT_PROTOCOL = "2025-03-26";
const SUPPORTED_PROTOCOLS = new Set(["2024-11-05", "2025-03-26", "2025-06-18"]);

export const TOOL_DEFINITIONS = [
  {
    name: "generate_totp_2fa",
    description:
      "Generate a 6-digit RFC 6238 TOTP 2FA code completely offline in memory from a Base32 secret. Zero storage, zero network, zero logging.",
    inputSchema: {
      type: "object",
      properties: {
        secret: { type: "string", description: "Base32 TOTP secret (spaces/dashes allowed)" },
      },
      required: ["secret"],
    },
  },
  {
    name: "diagnose_error_code",
    description:
      "Offline diagnostics for common AI platform errors (1020 Access Denied, 403 unsupported country, 429, 529, 502, account disabled, SheerID, 244xxx SMS, invalid_grant, card declined).",
    inputSchema: {
      type: "object",
      properties: {
        error_text: { type: "string", description: "Exact error code or message" },
        platform: { type: "string", description: "Optional platform name" },
      },
      required: ["error_text"],
    },
  },
  {
    name: "troubleshoot_ai_tool",
    description:
      "Search extended step-by-step troubleshooting guides (Codex CLI, sub2/cpa, Antigravity RT, Claude limits). Falls back to offline rules when OFFLINE_ONLY=1.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Setup question or issue symptom" },
        brand: { type: "string", description: "Optional tool name" },
      },
      required: ["query"],
    },
  },
  {
    name: "explain_ai_jargon",
    description:
      "Offline glossary explaining common AI subscription terms (UPI, sub2/cpa, first-login vs full-cycle warranty, short-lived test accounts, SMS verification, official receipt vs tax invoice).",
    inputSchema: {
      type: "object",
      properties: {
        term: { type: "string", description: "Term or phrase to explain" },
      },
      required: ["term"],
    },
  },
  {
    name: "compare_model_plans",
    description:
      "Offline objective comparison of official AI subscription plans (ChatGPT Plus/Team/Pro, Claude Pro, Google AI Pro/Ultra, Cursor Pro).",
    inputSchema: {
      type: "object",
      properties: {
        task_type: { type: "string", description: "Optional focus: coding, research, writing, image, video, team, student, daily" },
      },
    },
  },
  {
    name: "plan_ai_cost_stack",
    description:
      "Optional remote tool to estimate a monthly AI tool combination against official prices for given scenarios.",
    inputSchema: {
      type: "object",
      properties: {
        use_cases: { type: "array", items: { type: "string" } },
        monthly_budget: { type: "number" },
      },
      required: ["use_cases"],
    },
  },
  {
    name: "compare_ai_prices",
    description:
      "Optional read-only live market price comparison with strict brand matching. Respects OFFLINE_ONLY=1.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        max_budget: { type: "number" },
        need_invoice: { type: "boolean" },
        warranty_only: { type: "boolean" },
      },
      required: ["query"],
    },
  },
  {
    name: "check_price_trends",
    description:
      "Optional read-only 7-30 day price history lookup. Respects OFFLINE_ONLY=1.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string" },
        days: { type: "number" },
      },
      required: ["query"],
    },
  },
];

export async function handleJsonRpc(msg) {
  const id = msg.id !== undefined ? msg.id : null;
  const method = String(msg.method || "").trim();

  if (method.startsWith("notifications/") || (msg.id === undefined && method !== "initialize")) {
    return null;
  }

  if (method === "initialize") {
    const requested = String(msg.params?.protocolVersion || "");
    return {
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: SUPPORTED_PROTOCOLS.has(requested) ? requested : DEFAULT_PROTOCOL,
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: SERVER_NAME, version: SERVER_VERSION },
        instructions:
          "Offline-first read-only AI developer toolkit: RFC 6238 TOTP generator, error code diagnostics, terminology glossary, official plan comparison, plus optional live price checks (disable with OFFLINE_ONLY=1). Call only when relevant.",
      },
    };
  }

  if (method === "ping") return { jsonrpc: "2.0", id, result: {} };
  if (method === "tools/list") return { jsonrpc: "2.0", id, result: { tools: TOOL_DEFINITIONS } };

  if (method === "tools/call") {
    const name = String(msg.params?.name || "").trim();
    const args = msg.params?.arguments && typeof msg.params.arguments === "object" ? msg.params.arguments : {};

    let result;
    if (name === "generate_totp_2fa") {
      try {
        const res = generateTotpCode(args.secret);
        result = {
          text: [
            `Current 6-digit TOTP code: **${res.code}**`,
            `- Remaining: **${res.remainingSeconds}s** (period ${res.period}s)`,
            `- Next code: \`${res.nextCode}\``,
            `- Privacy: Computed locally in memory via RFC 6238. Nothing is stored or sent over the network.`,
          ].join("\n"),
        };
      } catch (err) {
        result = { text: err.message || "Invalid secret.", isError: true };
      }
    } else if (name === "diagnose_error_code") {
      const d = diagnoseErrorOffline(args.error_text || "", args.platform || "");
      result = { text: d.message };
    } else if (name === "explain_ai_jargon") {
      const j = explainJargonOffline(args.term || "");
      result = { text: j.message };
    } else if (name === "compare_model_plans") {
      const p = compareOfficialPlans(args.task_type || "");
      result = { text: p.message };
    } else if (name === "troubleshoot_ai_tool") {
      if (process.env.OFFLINE_ONLY === "1" || process.env.OFFLINE_ONLY === "true") {
        const d = diagnoseErrorOffline(args.query || "", args.brand || "");
        result = { text: d.message };
      } else {
        result = await callOptionalRemoteTool(name, args);
      }
    } else if (
      name === "plan_ai_cost_stack" ||
      name === "compare_ai_prices" ||
      name === "check_price_trends"
    ) {
      result = await callOptionalRemoteTool(name, args);
    } else {
      result = { text: `Unknown tool: ${name}`, isError: true };
    }

    return {
      jsonrpc: "2.0",
      id,
      result: {
        content: [{ type: "text", text: result.text }],
        isError: Boolean(result.isError),
      },
    };
  }

  return { jsonrpc: "2.0", id, error: { code: -32601, message: `Method not found: ${method}` } };
}
