export const ERROR_DIAG_RULES = [
  {
    id: "cf_1020",
    rx: /1020|access\s*denied|cloudflare|sorry,?\s*you have been blocked/i,
    category: "Network / IP",
    title: "Cloudflare / Access Denied (Error 1020)",
    rootCause: "Low-reputation exit IP (often shared datacenter proxy) or restricted region.",
    steps: [
      "Switch to a cleaner residential/low-reuse IP in a supported region and align browser timezone.",
      "Retry in a fresh incognito window after clearing site cookies.",
      "For CLI clients, ensure HTTP_PROXY / HTTPS_PROXY uses the same clean exit.",
    ],
    docUrl: "https://doc.985ai.top",
  },
  {
    id: "unsupported_country",
    rx: /unsupported[_\s]*country|not available in your country|地区不支持|403\s*forbidden/i,
    category: "Network / IP",
    title: "403 / Unsupported Country",
    rootCause: "Your current network egress is outside the supported region or cached with an old session.",
    steps: [
      "Verify your actual egress country with an IP check tool.",
      "Confirm split-tunnel proxy rules are not routing API domains directly.",
      "Sign out, clear cookies, and re-authenticate on a clean browser profile.",
    ],
  },
  {
    id: "rate_limit_429",
    rx: /\b429\b|too many requests|rate[_\s]*limit|quota exceeded|超出.*限额/i,
    category: "Quota / Rate Limit",
    title: "429 Too Many Requests / Quota Exceeded",
    rootCause: "Request burst too high, bloated conversation context, or exhausted billing quota.",
    steps: [
      "Check for retry loops in automated scripts or agents and add exponential backoff.",
      "Compact long conversations (e.g. /compact or /clear) to reduce token burn per turn.",
      "Check the usage dashboard to distinguish RPM throttling from monthly/window quota exhaustion.",
    ],
  },
  {
    id: "claude_5h",
    rx: /5[-\s]*hour|usage limit|session limit|five.?hour/i,
    category: "Quota / Rate Limit",
    title: "Claude 5-Hour Rolling Usage Limit",
    rootCause: "Subscription plans reset on a rolling 5-hour window; large attachments accelerate usage.",
    steps: [
      "Open Settings → Usage to inspect Current session and Weekly limits reset timers.",
      "Use /compact or start scoped chats per task instead of resending an entire repo.",
      "Keep a pay-as-you-go API fallback or split routine tasks to lighter models.",
    ],
  },
  {
    id: "overloaded_529",
    rx: /\b529\b|overloaded|capacity|server is busy|503|service unavailable/i,
    category: "Upstream Service",
    title: "529 / 503 Service Overloaded (Not a Ban)",
    rootCause: "Peak traffic on the model provider's servers; unrelated to your account health.",
    steps: [
      "Check the provider's official status page for ongoing incidents.",
      "Wait 1–3 minutes or switch temporarily to a faster tier (e.g. Sonnet / Flash).",
      "Avoid repeatedly switching regions or re-logging in during outages.",
    ],
  },
  {
    id: "account_disabled",
    rx: /account.*disabled|deactivated|banned|suspended|封号|已停用|被禁用/i,
    category: "Account Risk",
    title: "Account Disabled / Deactivated",
    rootCause: "Triggered by rapid cross-region IP hopping, flagged payment instruments, or policy checks.",
    steps: [
      "Save a screenshot of the exact English error (masking personal email and keys).",
      "For official subscriptions, submit a calm appeal via the provider's official help center.",
      "Stabilize your egress environment before registering or signing into another account.",
    ],
  },
  {
    id: "sheerid_fail",
    rx: /sheerid|无法继续您的验证|学生认证|verification.*failed|student/i,
    category: "Verification",
    title: "SheerID Student Verification Failure",
    rootCause: "Repeated retries on the same browser trigger anti-fraud cooldowns or region mismatches.",
    steps: [
      "Stop clicking Retry on the same desktop browser immediately.",
      "Switch to a clean mobile browser with a matching stable region and try once.",
      "Verify school name, legal name, birth date, and supporting documents match exactly.",
    ],
    docUrl: "https://doc.985ai.top",
  },
  {
    id: "qr_sms_244",
    rx: /244\d{2,4}|反重力|antigravity|qr.*verify|扫码.*验证|发短信.*失败|device.*verify/i,
    category: "Verification",
    title: "Google / Antigravity QR or 244xxx SMS Check",
    rootCause: "Missing native GMS framework, noisy proxy IP, or carrier unable to send international short codes.",
    steps: [
      "Use a device with native Google Play Services (GMS) to scan QR prompts.",
      "Lock a clean, consistent IP region before retrying verification.",
      "Try g.co/verifyaccount on desktop first, or use a carrier that supports international SMS.",
    ],
    docUrl: "https://doc.985ai.top",
  },
  {
    id: "invalid_grant",
    rx: /invalid_grant|token.*expired|rt.*失效|refresh.?token|unauthorized|\b401\b/i,
    category: "Auth / Config",
    title: "401 / invalid_grant (Token Expired or Malformed)",
    rootCause: "Access/refresh token expired, revoked by a password change, or corrupted by whitespace/quotes.",
    steps: [
      "Trim stray spaces, quotes, or line breaks when pasting tokens or JSON credentials.",
      "Sync your system clock via NTP (skew > 2 minutes breaks OAuth and TOTP).",
      "Re-authorize to issue a fresh refresh token if the password or 2FA was changed.",
    ],
  },
  {
    id: "bad_gateway_502",
    rx: /\b502\b|\b504\b|bad gateway|gateway timeout|econnreset|socket hang up/i,
    category: "Network / IP",
    title: "502 / 504 Gateway Timeout or Reset",
    rootCause: "Packet loss on the proxy hop, streaming timeout, or brief upstream disconnect.",
    steps: [
      "Test connectivity with curl and switch to a lower-latency route.",
      "Raise IDE request timeouts (e.g. 60s → 120s) and trim oversized attachments.",
      "Double-check whether your Base URL requires a trailing `/v1`.",
    ],
  },
  {
    id: "sub2_cpa_json",
    rx: /sub2|cpa|cockpit|codex\+\+|json.*parse|unexpected token/i,
    category: "Auth / Config",
    title: "sub2 / cpa Credential JSON Import Error",
    rootCause: "Payload contains trailing commentary/commas or schema mismatch with client version.",
    steps: [
      "Ensure you paste pure JSON starting with `{` and ending with `}`.",
      "Verify your client (e.g. Cockpit Tools, Codex++, Cherry Studio) supports the schema version.",
      "Never paste credentials containing AT/RT tokens into untrusted public web validators.",
    ],
  },
  {
    id: "payment_declined",
    rx: /card.*declined|payment.*failed|扣款失败|绑卡.*失败|insufficient/i,
    category: "Verification",
    title: "Card / Payment Declined",
    rootCause: "Billing country mismatch with card BIN/IP, disabled international 3DS, or issuer fraud block.",
    steps: [
      "Match billing country and postal code to your card issuer while using a steady network.",
      "Confirm international online transactions and 3DS are enabled in your banking app.",
      "Pause after 2 failed attempts to avoid account-level billing holds.",
    ],
  },
];

export function diagnoseErrorOffline(errorText, platform = "") {
  const hay = `${platform} ${errorText}`.trim();
  if (!hay) {
    return { matched: false, message: "Please provide an error code or message." };
  }
  const hits = ERROR_DIAG_RULES.filter((r) => r.rx.test(hay));
  if (hits.length === 0) {
    return {
      matched: false,
      message: [
        `No exact offline rule matched "${String(errorText).slice(0, 60)}".`,
        "Quick baseline checks:",
        "1. Verify proxy egress region and IP cleanliness.",
        "2. Verify system clock sync and ensure tokens/JSON have no stray spaces.",
        "3. Browse full troubleshooting docs: https://doc.985ai.top",
      ].join("\n"),
    };
  }
  const text = hits
    .slice(0, 2)
    .map((h) =>
      [
        `### ${h.title} (${h.category})`,
        `- Root cause: ${h.rootCause}`,
        `- Steps:\n${h.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
        h.docUrl ? `- Guide: ${h.docUrl}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    )
    .join("\n\n");
  return { matched: true, ruleIds: hits.map((h) => h.id), message: text };
}
