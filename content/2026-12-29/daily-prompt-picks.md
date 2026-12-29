# 每日提示词精选 · 2026-12-29

今日只入选 1 条。LearnPrompt/awesome-seedance 今晨同步 1196→1199，新增 3 条（原帖均为 2026-12-27）：宇航员落撒哈拉（@0xDripz，heat 80）只有 ElevenCreative MCP 工作流宣传、没有可复制提示词原文，淘汰；小女孩与绿蛇冰龙（@ItsAnayaNoor，Seedance 2.0，heat 57）是通用儿童奇幻模板、无新招，淘汰。ZeroLu/awesome-minimax-h3 仍原 7 条（README 时间戳 2026-12-28）；Raphael 停 12-25 同步且无反应数；freestylefly 停 12-17；shuixian 停 12-16；YouMind 停 2026-11-28。

## 1. 郊区直升机送披萨，结尾只收机费——30 秒一镜到底喜剧

- 作品：https://goodcase.ai/cases/seedance-2-6-genre-action-comedy-527b456c895c （原帖 https://x.com/ChillaiKalan__/status/2137088787801133057 ）
- 模型：Seedance 2.6（Higgsfield 上生成，作者原帖注明）
- 日期：原帖 2026-12-27 07:30 UTC，今日收录同步
- 反应：heat 54 / 加权互动 412（goodcase cases.json 数据）

### 结果描述

欧洲郊区午后，一个穿灰 hoodie 的男人站在家门口等披萨。直升机轰鸣着降落在旁边空地，旋翼狂风吹动树和衣服，红制服外卖员提着小披萨袋走过来。全程一镜到底、不切镜。最后包袱：18 欧元不是披萨钱——「披萨免费，这是直升机费」，机组人员在背景里平静竖大拇指。

### 完整提示词原文

```
Duration: Exactly 30 seconds
Aspect Ratio: 16:9
Genre: Action Comedy
Style: Ultra-photorealistic live-action Hollywood comedy
Camera: One uninterrupted continuous take. No cuts, no transitions, no time jumps.

CHARACTER LOCK

The Customer: A 33-year-old European man with messy brown hair, a short beard, wearing a grey hoodie, black sweatpants, and slippers. He looks relaxed and slightly sleepy.

The Delivery Driver: A 28-year-old European man with short dark hair, wearing a bright red delivery uniform, black trousers, and a matching helmet. He carries a small insulated pizza bag.

The Helicopter Crew: Two adult European men in dark tactical-style flight uniforms and helmets. They behave professionally.

ENVIRONMENT LOCK

A peaceful European suburban neighbourhood during the afternoon. A modern two-storey house with a small front garden, driveway, green lawn, and parked family car.

A quiet residential street with neighbouring houses and trees.

CAMERA AND CINEMATOGRAPHY

Use a realistic 35mm lens.

Start with the camera tracking the customer as he walks out of his front door toward the driveway.

As the delivery arrives, smoothly move around the customer to reveal the enormous helicopter approaching in the background.

Keep all characters and the helicopter visible in the same continuous shot.

Realistic helicopter scale, rotor movement, wind physics, and cinematic natural lighting.

ACTION TIMELINE

00:00–00:05 — The Order

The customer stands outside his house checking his phone.

He looks at the delivery notification.

Customer: "Finally. My pizza is here."

He opens the front gate.

00:05–00:10 — The Arrival

A powerful helicopter sound suddenly fills the neighbourhood.

The customer looks up.

A large helicopter appears over the nearby trees and approaches the open field beside his house.

The customer looks confused.

00:10–00:15 — The Operation

The helicopter lands in the nearby field, creating a powerful gust of wind.

Two crew members step out and stand beside the aircraft.

The delivery driver walks toward the customer carrying a small pizza bag.

Driver: "Delivery for number 24?"

00:15–00:20 — The Confusion

The customer looks at the helicopter.

Customer: "You used a helicopter... for a pizza?"

The driver checks his phone.

Driver: "Express delivery, sir."

00:20–00:25 — The Payment

The customer takes the pizza bag.

Customer: "How much?"

The driver looks serious.

Driver: "That'll be 18 euros."

00:25–00:30 — The Final Twist

The customer takes out his wallet.

Customer: "For the pizza?"

The driver points toward the helicopter.

Driver: "No. The pizza was free. That's the helicopter fee."

The customer looks at the aircraft in disbelief.

End with the helicopter crew calmly giving him a thumbs-up.

SOUND DESIGN

- Quiet suburban ambience.
- Phone notification.
- Helicopter engine and rotor sounds.
- Strong wind blowing trees and clothing.
- Footsteps on the driveway.
- Pizza bag movement.
- Natural dialogue with accurate lip synchronization.
- Dramatic action music during helicopter arrival.
- Comedic musical sting on the final line.

VISUAL QUALITY

Ultra-photorealistic live-action cinema, realistic helicopter physics, detailed suburban European architecture, natural clothing movement, realistic wind interaction, believable human reactions, cinematic lighting, and Hollywood-level production quality.

The helicopter must look physically realistic and must not hover impossibly close to the house or cause dangerous destruction.

STRICT CONTINUITY RULES

- Exactly 30 seconds.
- One uninterrupted continuous camera take.
- No cuts or transitions.
- All characters maintain identical appearances.
- The same helicopter remains visible after landing.
- The delivery driver carries the same small pizza bag.
- The customer receives the bag naturally.
- Wind must affect trees and clothing realistically.
```

### 为什么值得抄

- **双锁结构**：CHARACTER LOCK + ENVIRONMENT LOCK 先把人物和场景钉死，后面只写动作，30 秒一镜里人物不漂移。这是长镜头喜剧最容易崩的地方，作者用两个 LOCK 段解决。
- **时间轴分段写对白**：00:00–00:05 / 00:05–00:10 ……每 5 秒一段，每段只给一句对白+一个动作，节奏和包袱落点都可控；最后一句反转单独占最后 5 秒。
- **物理约束写进提示词**：明确「直升机不能悬停得离房子过近、不能造成破坏」「风必须真实吹动树和衣服」，把模型最爱犯的夸张错误提前堵掉。
- **声音单独成段**：环境音、通知音、旋翼声、对白唇同步、结尾喜剧音效 sting 分开列，原生音频模型能直接吃。

### 你的用法

- **短剧**：顾总/沈清晚的喜剧反转段可以直接套这个骨架——双 LOCK 锁人锁景、5 秒一段一句对白、最后 5 秒落包袱。改法：把 CHARACTER LOCK 换成两人定妆描述，ENVIRONMENT LOCK 换成办公室/别墅门口，时间轴对白换成你的台词。
- **H3 视频**：一镜到底+原生对白正是 H3 的强项；把 Duration 改成 H3 单次可生成的时长（或拆成两段在 00:15 处接），其余结构原样搬。
- 注意：30 秒一镜对任何模型都是高压测试，真跑建议先用 15 秒版验证人物锁定，再拉长。
