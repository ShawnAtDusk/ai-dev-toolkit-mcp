import test from "node:test";
import assert from "node:assert/strict";
import { generateTotpCode } from "../src/tools/totp.mjs";
import { diagnoseErrorOffline } from "../src/tools/error-codes.mjs";
import { explainJargonOffline } from "../src/tools/jargon.mjs";
import { compareOfficialPlans } from "../src/tools/model-plans.mjs";
import { handleJsonRpc } from "../src/server.mjs";

test("RFC 6238 SHA-1 TOTP test vector (t = 59s)", () => {
  // Official RFC 6238 secret: "12345678901234567890" -> Base32: GEZDGNBVGY3TQOJQGEZDGNBVGY3TQOJQ
  const res = generateTotpCode("GEZD GNBV GY3T QOJQ GEZD GNBV GY3T QOJQ", 59_000, 30, 8);
  assert.equal(res.code, "94287082");
  assert.equal(res.remainingSeconds, 1);
});

test("generateTotpCode produces 6-digit numeric output and rejects invalid chars", () => {
  const res = generateTotpCode("JBSWY3DPEHPK3PXP", 1_700_000_000_000);
  assert.match(res.code, /^\d{6}$/);
  assert.match(res.nextCode, /^\d{6}$/);
  assert.throws(() => generateTotpCode("INVALID!0189"));
});

test("diagnoseErrorOffline detects Cloudflare 1020 and SheerID errors", () => {
  const cf = diagnoseErrorOffline("Error 1020 Access Denied");
  assert.equal(cf.matched, true);
  assert.ok(cf.ruleIds.includes("cf_1020"));

  const she = diagnoseErrorOffline("SheerID verification failed");
  assert.equal(she.matched, true);
  assert.ok(she.ruleIds.includes("sheerid_fail"));
});

test("explainJargonOffline returns structured explanation for UPI", () => {
  const res = explainJargonOffline("UPI");
  assert.equal(res.matched, true);
  assert.ok(res.message.includes("UPI"));
});

test("compareOfficialPlans filters by coding scenario", () => {
  const res = compareOfficialPlans("coding");
  assert.ok(res.count >= 3);
  assert.ok(res.message.includes("ChatGPT Plus"));
});

test("JSON-RPC initialize, tools/list (8 tools), and offline tools/call", async () => {
  const init = await handleJsonRpc({
    jsonrpc: "2.0",
    id: 1,
    method: "initialize",
    params: { protocolVersion: "2025-03-26" },
  });
  assert.equal(init.result.serverInfo.name, "ai-dev-toolkit");

  const list = await handleJsonRpc({ jsonrpc: "2.0", id: 2, method: "tools/list" });
  assert.equal(list.result.tools.length, 8);

  const prev = process.env.OFFLINE_ONLY;
  process.env.OFFLINE_ONLY = "1";
  try {
    const call = await handleJsonRpc({
      jsonrpc: "2.0",
      id: 3,
      method: "tools/call",
      params: { name: "compare_ai_prices", arguments: { query: "Gemini" } },
    });
    assert.ok(call.result.content[0].text.includes("Offline mode is enabled"));
  } finally {
    if (prev === undefined) delete process.env.OFFLINE_ONLY;
    else process.env.OFFLINE_ONLY = prev;
  }
});
