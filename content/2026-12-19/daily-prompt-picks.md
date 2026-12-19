# 每日提示词精选 · 2026-12-19

今天只有 1 条够格，不凑数。主来源增量核查（截至北京时间 2026-12-19 12:24）：LearnPrompt/awesome-seedance 今晨 06:04 同步 1168→1171 条（+3），其中 2 条淘汰（见文末）；ZeroLu/awesome-minimax-h3 今日 12:02 的推送仍只是改 README 时间戳一行，无新案例；RaphaelAI-OpenLab/awesome-gpt-image-2.6-prompts 自昨晨 885→921 条（+36，今晨 04:31 同步），但库内无任何反应数、无法二次验反应，按硬门槛不入选；freestylefly/awesome-gpt-image-2 停在 2026-12-17 赞助商提交、BaYue-SYJ/shuixian-prompts 停在 2026-12-16、YouMind-OpenLab 两库仍停在 2026-11-28，均无新增。

## 1. DV 磁带手持健身 vlog：把「拍得不完美」写成镜头语言

- 作品：https://goodcase.ai/cases/seedance-2-5-dv-16mm-tape-camcorder-handheld-feel-9ffbcbcd6708 （原帖 https://x.com/YourAlphaMom/status/2133642717741654149 ，作者 @YourAlphaMom）
- 模型/版本：Seedance 2.5（原帖是 Seedance 2.5 vs Kling 4.5 vs MAGI-2 vs HappyWan 四模型同提示词对比，案例库标签为 Seedance 2.5 / Kling；提示词是四家共用的那一条，不是 Seedance 独占调教版）
- 日期与反应：原帖 2026-12-17 19:17 UTC（北京时间 2026-12-18 03:17），heat 91、加权互动 1035（goodcase 口径）；2026-12-19 今晨才被 LearnPrompt 同步收录，所以今天推。
- 结果描述：15 秒、6 个镜头。蓝衣女孩在晚间健身房垫子上练核心：撑肘叹气开场、平板支撑发抖、卷腹边做边抱怨、抓垫边的手部微距特写、抬腿后瘫倒大笑、最后躺着举机自拍收尾。全程是自己拿 DV 机拍的视角——手抖、构图歪、对焦迟滞、脸偶尔被切出画框，磁带噪点+高光晕开+自动曝光闪烁。
- 为什么值得抄：①「不完美清单」——它不写 cinematic，而是逐项枚举缺陷（hand shake / misaligned framing / delayed focus pulls / clumsy zooms / face cut-off），缺陷本身就是真实感，这招对 AI 视频的「太干净」最对症；②相机位置有叙事逻辑：手持↔搁地上解放双手↔举过头顶自拍，三种机位对应三种动作状态，还明说 Camcorder never appears on screen 防穿帮；③每镜 ~2.5s 标时长+景别+一句台词，台词全是自嘲短句，情绪弧线（叹气→发抖→抱怨→瘫倒→大笑）靠台词推进不靠旁白；④第 4 镜无台词只留环境声的微距插入，是节奏呼吸点。
- 你的用法：短剧里给沈清晚加一条「手机自拍 vlog」番外正好套这个骨架——CAMERA/LOOK 两段几乎原样保留，只换 Character（麻花辫、米白）和 Setting（办公室加班/便利店），Storyboard 换成她的 6 个小动作+自嘲台词，顾总在最后一镜画外入画。H3 上跑注意：H3 原片自带含混人声的老问题，这条台词密度高，建议只借镜头语言、台词仍走你的 TTS 双人配音轨，或把台词改成字幕式内心独白。daily-assets 可单独立一个「DV 磁带日常」主题，LOOK 段就是现成的风格锚。

完整提示词原文：

```text
**CAMERA:**
DV 16mm tape camcorder handheld feel. POV of MILA holding the camera herself, occasionally propping it on the floor or a mat for hands-free core shots. Hand shake, misaligned framing, delayed focus pulls, clumsy zooms, occasional face cut-off framing, imperfect shots. Camcorder never appears on screen.

**LOOK:**
Soft, slightly blurry tape quality, faint tape noise, bloomed highlights under gym lighting, flickering auto-exposure, muted contrast, realistic skin tones.

**STYLE:**
Playful, self-deprecating gym-vlog tone — genuine strain mixed with humor, complaining about core work while still pushing through it. Quick handheld cuts, energy staying light and funny throughout rather than fully exhausted.

**Character**

MILA — a beautiful American Instagram-style brunette model and performer, 20. Long dark-brown hair in a high ponytail, glowing skin with a light sweat sheen, glossy lips, expressive eyes, soft glam makeup and delicate sparkly stud earrings. Slim athletic figure with a very large, full bust, very full rounded buttocks, a narrow waist, flat stomach and lean arms and legs.

She wears a cobalt-blue supportive sports bra with thin straps and a deep scoop neckline showing cleavage, paired with matching ultra-short fitted athletic shorts. Bare shoulders, arms and midriff. White ankle socks, sneakers off. She speaks with an American accent.

**Setting**

A gym mat area in the evening — mirror wall nearby, water bottle on the floor, soft overhead lighting, other equipment visible in the background.

**Storyboard (15s, 6 shots)**

1. *(~2.5s, propped camera, medium shot)* She lies down on the mat, propping up on her elbows, already sighing dramatically. MILA: “Core day. Pray for me.”

2. *(~2.5s, propped camera, plank position)* She holds a plank, arms shaking slightly, talking through gritted teeth. MILA (strained): “Why am I shaking already?”

3. *(~2.5s, medium propped shot, crunches)* She moves into a set of crunches, breathing hard, complaining between reps. MILA: “This looked way easier online.”

4. *(~2s, macro insert, shallow DOF)* Close-up on her hands gripping the mat edges during a leg raise, abs visibly working. No dialogue — ambient gym sound only.

5. *(~2.5s, handheld, leg raises)* She finishes a slow leg raise set, flopping back onto the mat immediately after, laughing at herself. MILA (breathless): “Yep—my abs just quit.”

6. *(~3s, arm’s-length selfie finish)* Still lying on the mat, she lifts the camera above her face (camera no visible), grinning tiredly. MILA: “Same time tomorrow? No promises.”

#AIVideo
```

## 今日淘汰（不入选，但说明去向）

- 圣诞假面舞会午夜露出非人之眼（@miiarosee7，原帖 2026-12-17，heat 66）：LearnPrompt 新增，但收录的 promptFull 只是原帖的宣传文案（「Made with @MigooAI…0 credit cost」），没有真提示词，按「拿不到原文直接淘汰」处理。https://goodcase.ai/cases/miiarosee7-seedance-2-5-ai-d5a22380b193
- 拆解爆款圣诞老人短片并补全结局（@tec_aryan，原帖 2026-12-17，heat 56）：同上，收录的是带 #ad 的工具推广长文，不是生成提示词；里面「钩子承诺了 special message 却不兑现」的结构诊断本身有点用，但不算提示词精选。https://goodcase.ai/cases/tec-aryan-seedance-2-0-ai-7d553bc7eee9
