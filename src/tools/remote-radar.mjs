const DEFAULT_RADAR_ENDPOINT = "https://www.985ai.top/api/mcp";

/**
 * Optional read-only remote call for live market prices / trends / extended KB guides.
 * Disabled automatically when `OFFLINE_ONLY=1`.
 */
export async function callOptionalRemoteTool(name, args) {
  if (process.env.OFFLINE_ONLY === "1" || process.env.OFFLINE_ONLY === "true") {
    return {
      text: `Offline mode is enabled (OFFLINE_ONLY=1). Remote tool "${name}" is disabled; offline tools (generate_totp_2fa, diagnose_error_code, explain_ai_jargon, compare_model_plans) remain active.`,
      isError: false,
    };
  }
  const endpoint = (process.env.RADAR_API_URL || DEFAULT_RADAR_ENDPOINT).trim();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name, arguments: args || {} },
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    const contentText = json?.result?.content?.[0]?.text;
    if (typeof contentText === "string") {
      return { text: contentText, isError: Boolean(json?.result?.isError) };
    }
    throw new Error(json?.error?.message || "Invalid remote response");
  } catch (err) {
    return {
      text: `Remote read-only source temporarily unavailable (${err?.message || "network error"}). Core offline tools continue working normally.`,
      isError: true,
    };
  } finally {
    clearTimeout(timer);
  }
}
