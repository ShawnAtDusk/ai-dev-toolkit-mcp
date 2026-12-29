export const OFFICIAL_MODEL_PLANS = [
  {
    id: "chatgpt-plus",
    name: "ChatGPT Plus",
    vendor: "OpenAI",
    officialPrice: "$20 / 月（约 ¥145）",
    tasks: ["coding", "writing", "image", "research", "daily"],
    quotaNote: "主力推理模型 + 绘图 + 文件分析 + 轻量 Codex CLI 额度",
    bestFor: "综合性价比最高的日常全能助手，写代码、改文档、生图全覆盖。",
    caveat: "高频长任务下存在动态限额；需保留长期记录建议用本人账号。",
  },
  {
    id: "chatgpt-team",
    name: "ChatGPT Team / Business",
    vendor: "OpenAI",
    officialPrice: "$25–$30 / 席位 / 月",
    tasks: ["coding", "team", "daily"],
    quotaNote: "更高的对话与 Codex 并发配额，默认不用于模型训练",
    bestFor: "重度 Codex 编程用户或小团队协作。",
    caveat: "注意区分独立席位与多人共享，退出团队前务必导出数据。",
  },
  {
    id: "claude-pro",
    name: "Claude Pro",
    vendor: "Anthropic",
    officialPrice: "$20 / 月（约 ¥145）",
    tasks: ["coding", "writing", "research"],
    quotaNote: "5 小时滑动窗口重置 + 周额度上限（长上下文消耗快）",
    bestFor: "复杂代码重构、高质量长文写作与架构评审。",
    caveat: "平台风控较严，对节点纯净度要求高于其他主流模型。",
  },
  {
    id: "gemini-pro",
    name: "Google AI Pro (Gemini)",
    vendor: "Google",
    officialPrice: "$19.99 / 月（约 ¥145）",
    tasks: ["research", "image", "video", "daily", "student"],
    quotaNote: "超大上下文窗 + Google 生态联动 + 绘图/多模态能力",
    bestFor: "读论文/PDF 长文档、资料整理、多模态图文处理。",
    caveat: "学生认证（SheerID）及部分开发接入可能触发设备二次验证。",
  },
  {
    id: "cursor-pro",
    name: "Cursor Pro",
    vendor: "Anysphere",
    officialPrice: "$20 / 月（约 ¥145）",
    tasks: ["coding"],
    quotaNote: "IDE 内置 Tab 补全 + Agent 编程额度（支持多模型切换）",
    bestFor: "重度在 VS Code 生态中写全栈代码的工程师。",
    caveat: "也可结合 Codex CLI / Claude Code 互补控制月度预算。",
  },
  {
    id: "chatgpt-pro",
    name: "ChatGPT Pro / Google Ultra",
    vendor: "OpenAI / Google",
    officialPrice: "$200–$250 / 月（约 ¥1,450–¥1,800）",
    tasks: ["research", "coding", "video"],
    quotaNote: "顶级深度推理与最高并发配额",
    bestFor: "全天候高强度科研/视频生成/重度 Agent 并发用户。",
    caveat: "普通开发者通常 Plus + Gemini 组合已足够覆盖日常所需。",
  },
];

export function compareOfficialPlans(taskType = "") {
  const clean = String(taskType || "").trim().toLowerCase();
  const matched = clean
    ? OFFICIAL_MODEL_PLANS.filter(
        (pl) =>
          pl.tasks.some((t) => clean.includes(t) || t.includes(clean)) ||
          pl.name.toLowerCase().includes(clean) ||
          pl.vendor.toLowerCase().includes(clean)
      )
    : OFFICIAL_MODEL_PLANS;
  const list = matched.length > 0 ? matched : OFFICIAL_MODEL_PLANS;
  const text = [
    `主流 AI 官方套餐客观参数对比${clean ? `（场景：${clean}）` : ""}：`,
    "",
    ...list.map((pl) =>
      [
        `### ${pl.name}（${pl.vendor} · 官方参考价：${pl.officialPrice}）`,
        `- 配额特点：${pl.quotaNote}`,
        `- 适合场景：${pl.bestFor}`,
        `- 注意事项：${pl.caveat}`,
      ].join("\n")
    ),
  ].join("\n");
  return { count: list.length, message: text };
}
