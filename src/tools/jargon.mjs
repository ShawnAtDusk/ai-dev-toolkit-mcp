export const JARGON_GLOSSARY = [
  {
    term: "UPI渠道",
    aliases: ["upi", "印区upi", "upi订阅"],
    meaning: "Subscriptions opened via regional payment rails (e.g. India UPI) with lower sticker prices.",
    meaningZh: "通过海外本地支付通道（如印度 UPI）开通的订阅方式，单价通常较低。",
    bestForZh: "预算敏感、短期项目体验或轻度个人使用。",
    pitfallZh: "波动相对较大，务必区分「质保首登」与「全周期质保」，重要数据做好本地备份。",
  },
  {
    term: "反代无账密（sub2 / cpa）",
    aliases: ["反代", "sub2", "sub2api", "cpa", "无账密", "json"],
    meaning: "Client-ready credential format (JSON/AT/RT) without web login email/password.",
    meaningZh: "不提供网页邮箱和密码，仅提供导入客户端或中转工具的 JSON 凭证（sub2 / cpa / RT）。",
    bestForZh: "熟悉 Cherry Studio、Codex CLI 等客户端的开发者。",
    pitfallZh: "无法直接登录官方网页界面，使用前确认你的客户端支持对应格式。",
  },
  {
    term: "质保首登 vs 全周期质保",
    aliases: ["质保首登", "首登", "全周期质保", "包赔", "质保订阅"],
    meaning: "First-login-only warranty vs full billing-cycle warranty.",
    meaningZh: "「质保首登」仅保首次成功登录；「全周期质保」覆盖约定周期内异常掉订阅。",
    bestForZh: "主力办公/编程建议优先选全周期质保或官方直充。",
    pitfallZh: "不要只比较绝对最低价，忽略质保范围最容易踩坑。",
  },
  {
    term: "日抛号 / 短期体验号",
    aliases: ["日抛", "日抛号", "ripao", "短期号", "体验号", "测试号", "临时号"],
    meaning: "Ultra-short-lived low-cost test account.",
    meaningZh: "低价短期可用账号（如 1h / 24h / 首登），不承诺长期留存。",
    bestForZh: "一次性跑脚本、功能验证或临时应急测试。",
    pitfallZh: "切勿绑定主力工作流或保存重要对话记录。",
  },
  {
    term: "接码 / 已接码",
    aliases: ["接码", "接马", "已接码", "未接码", "sms"],
    meaning: "Phone SMS verification status or one-time verification code service.",
    meaningZh: "用于通过平台手机号验证的状态/服务；「已接码」到手更省心。",
    bestForZh: "「未接码」需自备手机号验证；新手建议选已完成验证的方案。",
    pitfallZh: "短时间内频繁请求验证码容易触发冷却。",
  },
  {
    term: "反重力 / RT（Refresh Token）",
    aliases: ["反重力", "antigravity", "rt", "refresh token", "二验"],
    meaning: "OAuth Refresh Token used in Google/Gemini developer toolchains.",
    meaningZh: "常见于 Google / Gemini 开发工具链场景，RT 为长期刷新令牌。",
    bestForZh: "需要长期接入 Gemini / Antigravity 工具的开发者。",
    pitfallZh: "避免频繁跨国切换异常 IP，改密后旧 RT 会立即失效。",
  },
  {
    term: "官充 / CDK / 直充 vs 成品号",
    aliases: ["官充", "cdk", "直充", "代充", "成品号", "独享成品"],
    meaning: "Top up your existing personal account vs receiving a pre-activated account.",
    meaningZh: "「官充/CDK/直充」充进本人原号保留聊天记录；「成品号」开箱即用、与主力号隔离。",
    bestForZh: "保记录选直充/CDK，图隔离选独享成品。",
    pitfallZh: "兑换 CDK 前请先核对账号地区和当前是否已有未到期订阅。",
  },
  {
    term: "带官方账单 / 支持开票",
    aliases: ["官方账单", "账单", "收据", "发票", "可开票", "对公", "报销"],
    meaning: "Official downloadable receipt vs formal tax invoice (not interchangeable).",
    meaningZh: "「带官方账单」含官方扣款收据；「支持开票」指明示可开具发票，二者不等同。",
    bestForZh: "企业研发、课题组经费报销场景。",
    pitfallZh: "报销前务必确认具体是哪种凭证类型。",
  },
  {
    term: "Team / 席位 / 拼车",
    aliases: ["team", "拼车", "车位", "母号", "子号", "席位", "合租"],
    meaning: "Shared workspace seats split across a Team or Family plan.",
    meaningZh: "通过团队/家庭组多席位分摊降低单人费用。",
    bestForZh: "需要更高额度但预算有限的开发者。",
    pitfallZh: "务必确认是「独享席位」还是多人共用，定期备份关键数据。",
  },
];

export function explainJargonOffline(term) {
  const low = String(term || "").trim().toLowerCase();
  if (!low) {
    return {
      matched: false,
      message: `Please provide a term. Available entries: ${JARGON_GLOSSARY.map((g) => g.term).join(", ")}.`,
    };
  }
  const hits = JARGON_GLOSSARY.filter(
    (g) =>
      g.term.toLowerCase().includes(low) ||
      low.includes(g.term.toLowerCase()) ||
      g.aliases.some((a) => low.includes(a) || a.includes(low))
  );
  if (hits.length === 0) {
    return {
      matched: false,
      message: `No exact entry found for "${term}". Built-in terms: ${JARGON_GLOSSARY.map((g) => g.term).join(" / ")}.`,
    };
  }
  return {
    matched: true,
    terms: hits.map((h) => h.term),
    message: hits
      .slice(0, 3)
      .map(
        (g) =>
          `### ${g.term}\n- 含义：${g.meaningZh}\n- 适合谁：${g.bestForZh}\n- 避坑提示：${g.pitfallZh}`
      )
      .join("\n\n"),
  };
}
