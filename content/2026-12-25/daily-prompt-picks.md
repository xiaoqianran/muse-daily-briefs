# 每日提示词精选 · 2026-12-25

今日够格新增 2 条。来源核查：LearnPrompt/awesome-seedance 今晨同步 1187→1190 条（README 标注 Last updated 2026-12-25），goodcase 12-24 收录里入选下面 2 条；同批淘汰：机场旅行 vlog（提示词全是通用形容词、无分镜无台词，作者与反应数页面未标注）、红眼领袖领军（Kling 4.5，只有工作流说明、没有可复制的提示词原文）。ZeroLu/awesome-minimax-h3 README 时间戳停在 2026-12-24 05:02，无新案例；freestylefly/awesome-gpt-image-2 停 12-17；RaphaelAI-OpenLab 库 12-24 19:28 CST 同步到 1072 条但无反应数据，按规矩不入选；shuixian-prompts 停 12-16；YouMind 停 2026-11-28。

---

## 1. 逃婚新娘钻进车，发现新郎也在逃婚（30 秒反转短剧）

- **作品**：https://goodcase.ai/en/cases/just-sharon7-seedance-2-5-ai-4b195417e141
- **模型**：Seedance 2.5（@FishCreativeHQ）
- **作者 / 日期 / 反应**：@Just_sharon7，原帖 2026-12-23，goodcase 2026-12-24 收录；原帖 replies 32 / reposts 5（heat 页面未标注，不编造）
- **结果长什么样**：秋天哥特教堂外，金发新娘提着婚纱逃婚，宾客在后面追。她钻进黑色复古劳斯莱斯后座，才发现旁边早坐着一个戴圆眼镜的新郎——他也在逃自己的婚。两人越聊越投缘，击掌庆祝，新郎掏出请柬吐槽，结果请柬上印的是他俩的名字：原来逃的是同一场婚。最后一镜两人僵住对视，音乐一顿，淡出。
- **为什么值得抄**：三招。①**连续性预埋**：第一场就写死「新郎在新娘开门前已经坐在后座右侧、必须清晰可见、座位全程不变」，负面词里再重复一遍「no empty rear seat / no switching seating positions」——双人同框最容易翻车的「人凭空出现/换位」被提前堵死。②**反转靠道具文字落地**：不靠台词解释，靠过肩镜头推近请柬、文字必须拼对不镜像、正反面写死（正面朝向两人、背面全空白），这是 AI 视频里做「信息揭示」的标准解法。③**对白节奏**：5 场每场 5–8 秒，每场只推进一个信息点，台词短、你来我往，口型同步压力小。
- **你的用法**：这就是顾总/沈清晚短剧的现成骨架——「两人各自逃避同一件事，最后发现对方就是当事人」。套 H3 时注意：H3 单次上限 15 秒，30 秒要拆两段（0–15 逃婚上车+相认是同类，15–30 击掌+请柬反转），第二段用第一段尾帧做首帧锚定座位和服装；台词换中文时把 British accents 换成普通话、并保留你那条「画面中不要出现任何人说话」之外的版本——这条是带对白版，要说话就删掉那句、保留 lip-sync 要求。改词只改三处：教堂→酒店宴会厅、劳斯莱斯→黑色商务车、DRACONIA & POTTER→顾总和沈清晚的名字（中文文字渲染比英文易错，请柬那镜建议单独生成或后期贴字）。

**完整提示词原文**（原帖前言两行一并保留）：

```text
Watch closely from the very first second.

Seedance 2.5 on @FishCreativeHQ

Prompt

Create a 30-second ultra-realistic cinematic romantic comedy video with Hollywood-level production quality, natural acting, realistic facial expressions, charming romantic chemistry, and an unexpected comedic twist. All dialogues must be spoken in English with authentic British accents and accurate natural lip-sync.

Scene 1 – Runaway Bride (0–5 seconds)

Outside a magnificent European Gothic church during autumn, a beautiful blonde bride wearing a luxurious white wedding gown and a long flowing bridal veil is running away from her wedding. Wedding guests desperately chase after her, trying to stop her.

She quickly opens the rear passenger door of a black vintage Rolls-Royce and climbs inside, breathless and panicked.

Important continuity: The groom is already sitting on the right side of the rear passenger seat before the bride opens the door. He must be clearly visible inside the car as she enters from the left side and sits beside him. Maintain their seating positions throughout the entire video.

Bride (panicked): “Drive! I'm not getting married!”

Scene 2 – Unexpected Stranger (5–10 seconds)

The car accelerates away from the church. The bride turns toward the handsome young man sitting beside her. He has slightly messy black hair, round glasses, and wears a luxurious black embroidered wedding suit.

He looks at her with a calm, slightly amused expression.

Groom: “Neither am I.”

Bride (surprised): “Wait, you're running away from your own wedding too?”

Groom: “As of ten minutes ago.”

Scene 3 – Unexpected Connection (10–17 seconds)

They exchange surprised and curious glances. Warm golden sunlight streams through the car windows, illuminating their faces. The camera alternates between cinematic close-ups, capturing their subtle expressions and growing romantic chemistry.

Bride: “My parents arranged the whole thing.”

Groom: “So did mine.”

Bride: “I don't even know what he looks like.”

Groom: “That makes two of us.”

Scene 4 – Celebration (17–22 seconds)

They burst into genuine laughter and enthusiastically high-five each other. Their playful interaction creates a charming and spontaneous romantic moment.

Bride (excited): “Congratulations! We've escaped!”

Still laughing, the groom reaches into his inner jacket pocket and pulls out an elegant ivory wedding invitation with an intricate golden border.

Groom: “Look at this ridiculous wedding invitation.”

Scene 5 – The Plot Twist (22–30 seconds)

The camera cuts to an over-the-shoulder shot from behind the couple, revealing the front of the wedding invitation from their perspective. A smooth cinematic zoom reveals beautifully embossed golden lettering that reads exactly:

THE WEDDING OF

DRACONIA

&

POTTER

The invitation's printed front must face the couple. The reverse side must remain completely blank. The text must be correctly spelled, clearly readable, stable, and never mirrored.

The bride's smile suddenly disappears. She slowly turns toward the groom with a shocked expression. The background music dramatically pauses.

Bride (shocked): “I'm Draconia.”

The groom looks down at the invitation again, then slowly turns toward her in complete disbelief.

Groom (confused): “I'm Potter.”

They stare at each other in stunned silence, suddenly realizing they have accidentally escaped from their own wedding together.

Hold their awkward eye contact for a brief comedic moment, followed by a playful musical sting and a smooth fade to black.

Visual & Audio Settings

Ultra-realistic 4K cinematic quality.

Hollywood romantic comedy aesthetic.

Warm golden sunlight and beautiful autumn scenery.

Smooth cinematic tracking shots and expressive close-ups.

Consistent character identities, facial features, hairstyles, and outfits.

Natural human movements and realistic body language.

Authentic British English accents.

Accurate dialogue synchronization and natural lip movements.

Playful romantic background music.

Realistic footsteps, wedding guests, car door, engine, and tyre sound effects.

16:9 landscape aspect ratio.

Exactly 30 seconds.

No watermark, subtitles, or additional text except the wedding invitation.

Negative Prompt & Continuity Instructions

No empty rear seat before the bride enters, no sudden character appearances, no disappearing groom, no switching seating positions, no wardrobe changes, no facial inconsistencies, no artificial blur, no split-screen effects, no visible compositing seams, no distorted hands, no unnatural movements, no incorrect dialogue assignment, no overlapping voices, no mirrored text, no writing on the back of the invitation, no misspelled names, no excessive camera shaking, and no unrealistic transitions.
```

---

## 2. 情侣改造乡间小屋（45 秒手绘动画变形蒙太奇）

- **作品**：https://goodcase.ai/en/cases/saniaspeaks-kling-ai-e98fe451a5c6
- **模型**：Kling 4.5 preview（@openart_ai）
- **作者 / 日期 / 反应**：@saniaspeaks_，原帖 2026-12-22，goodcase 2026-12-24 收录；原帖 replies 20 / reposts 23（heat 页面未标注，不编造）
- **结果长什么样**：2D 手绘动画。女孩掌心一把古董钥匙，镜头拉开是破败的乡间小屋。两人打扫、刷墙（他把漆点到她鼻子上，她回敬他脸颊）、拼家具、种花园、泼水打闹，延时摄影里花园变花海。最后小屋奶油墙、鼠尾草绿百叶窗，两人坐在门廊喝热饮看日落，镜头缓拉，整栋发光的小屋嵌在绿丘里。全程无对白，只有吉他和环境声。
- **为什么值得抄**：变形/改造类视频的通病是「房子越变越不像同一栋」。这条的解法是三件套：①**建筑不变式写进硬约束**：「unchanged cottage architecture, gradual renovation progression」——只许变状态（脏→净、空→满），不许变结构。②**色彩弧代替剧情弧**：开头 muted colors，结尾 vibrant greenery + warm golden tones，情绪推进不用台词、靠调色渐变，模型执行起来比「越来越幸福」这种抽象词可靠得多。③**每段一个可视变化 + 一个小互动**：刷墙段有「点鼻子/回敬脸颊」，种花段有泼水——蒙太奇不靠堆镜头，靠每段一个记忆点；match cuts 和 time-lapse 的位置也都点名了。
- **你的用法**：daily-assets 的治愈系主题直接套：把 cottage 换成老宅/小店/工作室，45 秒拆 H3 的 3×15 秒（0–15 破败+开工、15–30 刷墙拼家具、30–45 花园+日落收尾），每段首帧用上一段尾帧锚定建筑轮廓；角色段把 Boyfriend/Girlfriend 的外貌行换成你的人设锁定行即可，其余结构不动。无对白正好合你短剧「不要旁白、只要画面」的规矩，声音段（鸟鸣/刷墙声/笑声分层列出）可以直接抄给 H3 的原生音频。

**完整提示词原文**：

```text
A couple renovates their home creating a beautiful love story along the way.

Made with @openart_ai Kling 4.5 preview.

Prompt

Create an exactly 45-second cinematic 2D anime romantic short film titled “Building Our Forever” in 16:9 format.

VISUAL STYLE: Premium hand-drawn theatrical anime, beautifully detailed countryside, expressive character animation, realistic material physics, cozy interiors, cinematic lighting, and emotional storytelling. Gradually transition from muted colors to vibrant greenery and warm golden tones.

CHARACTERS:

* Boyfriend: 26-year-old, messy dark brown hair, amber eyes, sage-green rolled-sleeve shirt, beige trousers, brown boots.

* Girlfriend: 24-year-old, chestnut-brown ponytail, hazel-green eyes, cream T-shirt, light blue denim overalls, white sneakers.

Maintain identical faces, hairstyles, outfits, and body proportions throughout.

STORY & TIMELINE:

0–7s — The Beginning of a Dream Close-up of an antique key in the girl's palm. Pull back to reveal the couple standing before an abandoned countryside cottage with faded walls, dusty windows, and overgrown grass. They smile, hold hands, and open the wooden door as sunlight illuminates floating dust particles.

7–15s — Painting Their Dream Satisfying renovation montage of cleaning, opening windows, removing old curtains, and painting walls warm cream. The boyfriend accidentally paints her nose; she playfully paints his cheek. Smooth rhythmic match cuts reveal a brighter interior.

15–23s — Building Together Detailed close-ups of assembling wooden furniture, hammering, sanding, and polishing. They position a cozy sofa, arrange cushions, paint a bookshelf, and decorate the walls. Synchronize movements with uplifting acoustic music.

23–31s — The Garden of Love The couple clears weeds, plants colorful flowers, installs a wooden fence, and playfully splashes water at each other. A controlled time-lapse transforms the neglected garden into a vibrant paradise filled with roses, daisies, lavender, and butterflies.

31–38s — A House Becomes a Home Reveal the renovated cottage with cream walls, sage-green shutters, polished furniture, cozy curtains, flowers, framed photographs, and glowing decorative lights. A smooth cinematic camera tour showcases the beautiful interior and garden.

38–45s — Building Our Forever The couple sits on their porch bench holding warm mugs, watching a magnificent golden sunset. She rests her head on his shoulder as they intertwine fingers. Slowly pull back to reveal their beautiful glowing cottage surrounded by colorful flowers and peaceful green hills.

ANIMATION REQUIREMENTS: Exceptional character consistency, unchanged cottage architecture, gradual renovation progression, realistic object interactions, accurate hand anatomy, natural expressions, smooth camera movements, and fluid animation. No morphing, flickering, extra limbs, logos, subtitles, or generated text.

MUSIC & SOUND DESIGN: Original acoustic guitar, playful rhythmic percussion, emotional orchestral melodies, and gentle closing piano. Include natural birdsong, wind, paint rollers, hammering, sanding, flowing water, and joyful laughter. Immersive spatial audio with no spoken dialogue.

The film should feel like a premium romantic anime celebrating love, teamwork, happiness, and building a beautiful future together.
```
