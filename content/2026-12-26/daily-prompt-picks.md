# 每日提示词精选 · 2026-12-26

今天各主来源增量很少：LearnPrompt/awesome-seedance 今晨同步 1190→1191，只新增 1 条；ZeroLu/awesome-minimax-h3 仍是原 7 条（README 时间戳 2026-12-25 04:50，无新案例）；Raphael 库 12-25 23:44 CST 同步到 1085 条但无真实反应数，按规矩不入选；freestylefly、shuixian-prompts、YouMind 两库未见新增（YouMind 仍停在 2026-11-28）。所以今天只推 1 条，就是那条唯一新增——反应不算高，但它的长镜头分段写法对 H3 有直接参考价值。

## 1. 白须宗师 vs 橙衣女侠：45 秒三幕武打一镜到底

- **链接**：https://goodcase.ai/cases/seedance-2-6-cinematic-painterly-anime-style-martial-arts-fight-45-seconds-continuous-actio-6aa674b85a60 （原帖 https://x.com/noorlewisx/status/2135614024930771341 ）
- **模型**：Seedance 2.6（作者 @noorlewisx，ElevenCreative 平台）
- **日期**：原帖 2026-12-23 05:50 UTC，2026-12-26 收录进 LearnPrompt 库（今日唯一新增）
- **真实反应**：heat 61 / 加权互动 476（goodcase 数据；不算爆款，今天增量里只有这一条够格）

**完整提示词原文**：

```text
Cinematic painterly anime-style martial arts fight, 45 seconds continuous action.

An elderly Chinese master with a long flowing white braided beard and hair, dark green hat, and traditional dark green robes with white cuffs battles a young woman with long black hair wearing a bright orange martial arts tunic and dark pants. They fight intensely in a dark, misty arena with a wet reflective stone floor and green fog.

0–15 sec: Fast opening exchanges — rapid punches, palm strikes, blocks, and close-range counters. Sparks and orange energy flashes on every impact. Dynamic close-ups of faces and colliding hands, mixed with medium shots.

15–30 sec: Mid-fight escalation — spinning kicks, grabs, throws, and counters. The master's white braid whips dramatically. Bright energy trails, sparks, and swirling mist. Camera follows the action with wider angles and impact shots.

30–45 sec: Climax — powerful final strikes and energy explosions, then both fighters separate and stand in ready stances facing each other across the misty arena. Intense close-ups of determined expressions, then a wide shot of the standoff. High-contrast cinematic lighting, fluid high-motion painterly animation, dark teal-green atmosphere, no text.
```

**结果长什么样**：绘画感动画风武打。白须绿袍老宗师和橙衣黑发女侠在青雾弥漫、地面湿亮反光的暗色擂台里打满 45 秒：开局快拳对攻、火花四溅，中段旋踢摔投、能量轨迹拖尾，最后大招对撞后两人分开对峙收尾。深青绿底色 + 橙色能量光，冷暖对撞很醒目。

**为什么值得抄**：三点。①**时间分段写死节奏**：0–15 / 15–30 / 30–45 三段，每段只给一个动作密度等级（快攻→升级→高潮收势），模型不用自己猜节奏，长镜头不散。②**每段绑定镜头语言**：特写撞拳→广角跟拍→特写表情+全景对峙，景别随情绪走。③**角色靠颜色锁定**：绿袍白须 vs 橙衣黑发，全程不用重复描述长相，靠色块区分两人，高速运动里也不串人——这是动作戏防角色混淆的便宜招。

**你的用法**：套 H3 时把 45 秒压成你的单段时长（比如 15 秒分 0–5/5–10/10–15），三段结构照搬：对攻→升级→收势对峙。短剧里顾总和沈清晚的对峙戏也能借这个骨架：把武打换成言语交锋，每段绑定景别（中景→过肩→特写），角色锁定换成服装色块（深色西装 vs 浅色连衣裙）。注意你那条铁律照旧：画面里不要出现任何人说话、不要旁白，台词走配音轨。
