# vLLM / SGLang 每日追踪 · 2026-12-17

> 试跑期（2026-12-17 下午，正式首期为次日）。来源：Muse 新增三条简报试跑记录（2026-12-17）。

扫描量：vLLM 118 commit / 31 新 issue，SGLang 90 commit / 18 新 issue；两仓无新 release，cu130/cu134 约束无变化。
与你栈直接相关的三条：
- vLLM issue #75012：DeepSeek-V4.1 NVFP4/FP4 KV 布局在 SM120 被门控，2x PRO 5000 实测 KV 约 8.3KB/token vs 原生约 890B/token，差近 10 倍。修复前别在 PRO 6000 上用 vLLM 跑 DSV4.1 长上下文。https://github.com/vllm-project/vllm/issues/75012
- SGLang PR #52638：Qwen-Image-2.1 VAE decoder JIT 提前到 mount 构建，冷启动首图省编译税，与你的 modal-vllm-sglang 直接相关。https://github.com/sgl-project/sglang/pull/52638
- SGLang PR #58344：Qwen4 SM120（明确 RTX PRO 6000）单请求优化栈移植到 main。https://github.com/sgl-project/sglang/pull/58344
另：SGLang 扩散 auto-residency（#58172 系列）对 H3 BF16 单卡驻留管理是官方解法方向；vLLM Fast Start（#74149，初始化 -46% 作者口径）依赖 Mooncake，你的 Volume 路径吃不到。
试跑缺陷：网页搜索拿不到增量清单，必须 GitHub API；未认证限额 60 次/小时，本期用约 30 次，正式跑逐条拉 PR 正文易撞限额；「新支持模型」日粒度常为空，模型节易凑数。
