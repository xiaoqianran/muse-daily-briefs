# 每日提示词精选 · 2026-12-18

今日增量核查（北京时间）：主来源里只有 LearnPrompt/awesome-seedance 真有新案例——2026-12-18 06:08 同步 goodcase，案例 1163→1168，新增 5 条；其中 1 条「橘猫萌宠抖音主页」只是商业模式提问、不是生成提示词，淘汰；「月下紫晶巨剑少女」提示词 18,130 字过长且与第 1 条同为角色展示套路，本期不收（heat 75，原帖 2026-12-14，链接 https://goodcase.ai/cases/seedance-2-5-20-second-aaa-fantasy-character-showcase-b1a44829f28b ）。其余来源：ZeroLu/awesome-minimax-h3 今天 12:08 有推送，但 diff 只有 README 时间戳一行，无新案例（「日更」是假的，连续多日如此）；RaphaelAI-OpenLab/awesome-gpt-image-2.6-prompts 12-18 04:34 同步，案例 835→885（+50 条 CMS 灌入），但无任何反应数可验，按规则不入选；freestylefly/awesome-gpt-image-2 最新推送 2026-12-17 08:26（北京时间）仅加赞助商；BaYue-SYJ/shuixian-prompts 停在 2026-12-16；YouMind 两库仍停在 2026-11-28。以下 3 条均为今日新收录，原帖日期与 heat 为 goodcase 数据口径（heat 为站内热度分，非点赞数；weightedInteractions 为加权互动量）。

## 1. 尖耳女剑士高速环绕动态展示（角色锁定 + 反向环绕镜头）

- 作品：https://goodcase.ai/cases/seedance-2-5-use-character-ref-as-the-exact-and-only-appearance-reference-for-the-charact-0551ee3a3dd7 ；原帖 https://x.com/aimikoda/status/2132052401653711352
- 模型：Seedance 2.5（HappyWan 入口）；作者 @aimikoda；原帖 2026-12-13（今日新收录，非今日发布）；heat 81，加权互动 989（本批新增最高）
- 结果描述：无缝极简三维空间里，尖耳女剑士从第一帧就是完整成型状态，连续变换一串标志性姿势；镜头从脚边贴地高速扫过、螺旋上升，反向环绕、荷兰角俯冲、贴脸掠过肩膀，45 秒一镜到底，最后低到高反向环绕收在全身英雄构图、直视镜头。
- 为什么值得抄：①首句就是角色锁定模板——「Use @[character ref] as the exact and only appearance reference… Preserve … exactly」，把脸/发型/比例/服装/材质/颜色逐项钉死，正是你短剧定版锚点图的用法；②镜头与动作「反向」绑定：counter-orbit against body rotations、沿伸展的肢体加速、用相反运动制造视差——这是可迁移的镜头语言句式，不是形容词堆砌；③结尾负面清单一口气封死 cuts/slow motion/turntable/mannequin/morphing/extra props/redesign，正好对治角色展示最常见的翻车点；④明确写「brief moments of compositional clarity… Never linger」，给模型速度节奏而不是匀速转台。
- 你的用法：短剧人物定版后拍「角色亮相片」直接套：把 @[character ref] 换成顾总/沈清晚锚点图，45 秒改 10–14 秒（H3 单段），删掉 corkscrew/overhead dive 等过激轨迹保留 counter-orbit + push-in + pullback 三招，结尾 signature pose + eye contact 正好接你的分镜首帧。daily-assets 角色主题也可作动态封面。

完整提示词原文：

```text
Use @[character ref] as the exact and only appearance reference for the character. Preserve the face, hairstyle, body proportions, outfit, accessories, materials, colors and overall visual style exactly.

Create an extremely kinetic and cinematic character showcase in a seamless, minimal three-dimensional space. The character is fully formed from the beginning.

The character performs a continuous, evolving choreography of distinctive and visually striking poses. Sharp body turns, fluid weight shifts, expressive arm movements, deliberate hand gestures, dynamic footwork, shoulder rotations, head tilts and changes in gaze. Every pose flows naturally into the next. Adapt the choreography to the character's personality, appearance and existing accessories. Hair and clothing react dynamically to physical momentum.

Begin immediately with a high-speed ground-level camera sweep past the character's feet, spiraling upward around the body into a dramatic full-body composition. As the character shifts weight and changes pose, the camera abruptly redirects into an extreme Dutch-angle counter-orbit, rapidly closing the distance toward the face before sweeping past the shoulder.

Continuously alternate between explosive acceleration, precise reframing, momentary compositional emphasis and immediate redirection. Combine high-speed orbital sweeps, worm's-eye rises, overhead dives, tight corkscrew trajectories, aggressive push-ins, rapid pullbacks, lateral fly-bys and dramatic perspective shifts.

Synchronize camera trajectories with the character's movements. Counter-orbit against body rotations, accelerate along extended limbs, sweep beneath expressive gestures and reverse direction as the character changes orientation. Use opposing movements to generate intense parallax and exaggerated spatial depth.

Explore the character from constantly evolving perspectives. Rapidly transition between full-body silhouettes, extreme low-angle portraits, overhead compositions, profile views, intimate facial close-ups and macro details of the eyes, hands, hair, clothing and accessories. Approach surfaces at high speed, skim past intricate details and immediately pull away into expansive compositions.

The character actively interacts with the moving camera, following it with their eyes, turning toward it, looking away and reconnecting through unexpected angles. Alternate between elegant, powerful, playful, mysterious and confident poses as appropriate to the character's personality. Maintain expressive facial animation and natural physical transitions.

Use brief moments of compositional clarity to emphasize particularly striking poses, followed by sudden bursts of camera acceleration. Never linger unnecessarily. Camera speed remains exceptionally high, with controlled deceleration only when needed to establish a strong composition.

Continuously reinvent the spatial relationship between the character and the camera. Vary orbital radius, rotational direction, elevation, proximity, camera roll and movement intensity. Avoid predictable circular paths and repeated compositions. Every movement reveals a new aspect of the character's design or personality.

Gradually escalate the complexity and intensity of the choreography. Combine rapid character turns with opposing camera spirals, sweeping gestures with extreme perspective changes and expressive poses with dramatic close-range fly-bys. Maintain relentless visual variety throughout the entire 45 seconds.

Finish with an explosive low-to-high counter-orbit, a rapid close-up sweep across the character's face and a dramatic pullback into a powerful full-body hero composition. The character strikes a distinctive signature pose and establishes direct eye contact with the camera at peak momentum.

One continuous, uninterrupted shot. Extremely fast camera choreography, expressive character animation, seamless spatial transitions, powerful parallax and precise composition. Preserve exact character identity and anatomical consistency from every angle.

No cuts, no slow motion, no repetitive turntable rotation, no prolonged static poses, no passive mannequin behavior, no random camera shake, no teleportation, no morphing, no duplicated limbs, no extra props, no character redesign, no text, no logos and no background music.
```

## 2. 互动网页定制九宫格巧克力礼盒（光标驱动的 UI 动画广告）

- 作品：https://goodcase.ai/cases/just-sharon7-seedance-2-5-ai-09d3c76c320f ；原帖 https://x.com/Just_sharon7/status/2133165887871922652
- 模型：Seedance 2.5（DomoAI 入口）；作者 @Just_sharon7；原帖 2026-12-16；heat 62，加权互动 432
- 结果描述：20 秒横屏，一支「能点的网站」广告：可见的白色鼠标光标依次点 Build my box → 选形状（圆变心形）→ 选口味（粉色淋面、开心果绿）→ 选缎带（鼠尾草绿自系）→ 成品九宫格礼盒旋转亮相，金粉纸屑，品牌字 VELORA 收尾。每 1–2 秒一次点击触发形变，背景色随口味切换。
- 为什么值得抄：①分镜按秒切段且每段只有一个交互动作（click → transformation），是把「UI 动效描述」写成视频提示词的范本——hover 放大、click 压缩、spring physics、magnetic cursor 这些前端词直接当镜头语言用；②声音设计单列一段（Mac 式点击、UI tick、巧克力 pop、whoosh），H3 原生音频可直接吃；③负面词精准封「human hands / random text / unreadable typography」，对治 UI 类生成最常见的乱码字。
- 你的用法：两处都贴——(a) 你的前端 UI/UX 每日学习线：这条就是「用语言描述网页动效」的成品样本，hover/click/spring 的参数化描述可抄进词库；(b) 短剧或 daily-assets 做产品/礼盒类主题时，把巧克力换成沈氏资本的注资协议/礼盒、品牌字换剧名，六段结构（欢迎→选形→选味→定制→缎带→揭示）原样保留，改 9:16、时长压到 14 秒与你成片一致。

完整提示词原文：

```text
Seedance 2.5 on @DomoAI_ 

prompt

VELORA  Build Your Own Chocolate Box

Duration: 20 seconds
Aspect Ratio: 16:9
Resolution: 1920 × 1080
Style: Interactive website animation, premium e-commerce commercial, playful motion graphics, photorealistic miniature chocolates.
Complete Video Prompt
Create a visually irresistible, highly polished interactive chocolate customization website advertisement for a fictional luxury chocolate brand called VELORA.
The entire video should feel like a beautifully designed interactive website being operated by a visible mouse cursor. Every click triggers a satisfying visual transformation, introducing new shapes, flavours, colours and customization options.

Combine premium product photography, elegant typography, realistic miniature chocolates, pastel aesthetics and smooth UI animations.

Scene 1 — Welcome Screen (0–2.5s)

Open with a beautifully designed full-screen chocolate boutique website.

On the left, display a luxurious burgundy gift box with golden edges containing nine miniature chocolates arranged in a perfect 3×3 grid.

Include glossy chocolate balls, strawberry-pink hearts, pistachio-green pralines and flower-shaped chocolates with caramel centres.

On the right, display elegant editorial typography:

“Little bites, your way.”

Underneath, show three miniature chocolate previews and a rounded burgundy button reading “Build my box →”

A white mouse cursor smoothly moves towards the button. The button slightly expands on hover and compresses when clicked.

Scene 2 — Choose Your Shape (2.5–5s)

The interface smoothly transitions into a chocolate customization studio.

Nine miniature milk chocolate balls bounce gently into individual compartments inside the gift box.

Display three clickable shape options with realistic product thumbnails:

Round

Heart

Bloom

The cursor clicks Heart.
The first row of chocolate balls lifts slightly, spins and transforms into glossy heart-shaped chocolates with delicate golden details.
Scene 3 — Choose Your Flavour (5–8s)

Three interactive flavour options appear:

Milk Chocolate

Strawberry Berry

Pistachio

The cursor clicks Berry.
A glossy pink coating flows over the heart-shaped chocolates, followed by delicate white chocolate drizzle.
The background smoothly changes to soft strawberry pink.

The cursor selects the second row and clicks Pistachio.

Three round chocolates transform into glossy pistachio-green truffles topped with tiny crushed pistachio pieces.

Scene 4 — Customize the Final Row (8–12.5s)

The cursor selects the third row.

Clicking Bloom transforms the round chocolates into beautifully sculpted flower-shaped pralines.

The cursor switches between different flavours, instantly changing their colours and toppings.

Finally, select milk chocolate with glossy golden caramel centres.

Each transformation features subtle bouncing, realistic reflections, tiny sparkles and satisfying click animations.

Scene 5 — Choose Your Ribbon (12.5–16s)

The cursor clicks “Choose a ribbon →”

A new customization panel smoothly slides into view.

Display three elegant satin ribbon options:

Cherry Red

Champagne Gold

Sage Green

With every click, the ribbon changes colour and elegantly ties itself around the corner of the chocolate box.
The cursor selects sage green and clicks “Reveal my box →”
Scene 6 — Final Product Reveal (16–20s)

All customization controls disappear through smooth animated transitions.

The finished chocolate box gently rotates into its hero position, revealing nine beautifully arranged miniature chocolates.

Small pieces of elegant gold and pastel confetti scatter around the box.

The brand name appears in luxurious serif typography.

VELORA

One bite changes everything.

A final button appears underneath:

“Build another box ↻”

Visual Direction

Premium interactive e-commerce website aesthetic.

Warm ivory, blush pink, buttercream, pistachio green and deep burgundy colour palette.

Photorealistic miniature handcrafted chocolates.

Glossy tempered chocolate surfaces and realistic edible textures.
Elegant serif typography combined with clean modern sans-serif UI elements.
Magnetic cursor movements, animated hover states and button compression.
Smooth spring physics, staggered animations and seamless transitions.
Soft studio lighting, realistic contact shadows and dimensional product rendering.
Every 1–2 seconds introduces a new visual interaction.
Sound Design
Crisp Mac-style mouse clicks, soft UI ticks, satisfying chocolate pops, gentle transition whooshes, delicate packaging sounds and a subtle premium instrumental soundtrack.
Negative Prompt

No oversized chocolate bars, static product slideshows, generic presentation templates, robotic movements, distorted chocolates, random text, unnecessary decorations, human hands, excessive camera shaking, unreadable typography, real brand logos or watermarks.

The final result should feel like a professionally designed interactive luxury chocolate website brought to life through sophisticated motion graphics and delicious product animation.

#DomoAI #DomoAICPP
```

## 3. 雪地白马上倒立弯弓射中粉气球（短提示词 + 明确 payoff）

- 作品：https://goodcase.ai/cases/eugbass-seedance-2-5-ai-bdd7f220ef37 ；原帖 https://x.com/EugBass/status/2133177417275453805
- 模型：Seedance 2.5（Picsart 入口）；作者 @EugBass；原帖 2026-12-16；heat 89（本批新增最高），加权互动 881
- 结果描述：雪地宫殿庭院，红白传统服饰女子在白马上倒立后弯、拉满大弓，一箭射爆空中粉气球，落雪、电影光、一镜连续。
- 为什么值得抄：反例式教材——全条真正喂给模型的只有引号里 4 句（主体+极端姿势 / 动作目标 / 命中结果 / 场景+光线+continuous shot），没有参数堆砌，靠「不可能姿势 + 一个可视化的命中 payoff（气球爆）」撑起传播。原帖其余文字是帖文文案不是提示词，抄的时候只抄引号段。heat 89 说明短提示词+强 payoff 在社区反应上不输 18k 字的紫晶巨剑（heat 75）。
- 你的用法：短剧做「奇观钩子」镜头时套这个骨架：不可能姿势/动作一句、目标物一句、命中/揭晓一句、场景光线一句。例：沈清晚在梧桐大道单手接住飘落的协议文件——把 balloon 换成文件、bow 换成伸手即可；H3 图生视频时把首句换成锚点图描述、保留 continuous shot。

完整提示词原文（原帖全文，含文案；可直接投喂的是 Example prompt 引号段）：

```text
HOLY FUCK! SHE JUST NAILED A BALLOON WHILE DOING A FULL BACKBEND ON HORSEBACK

She’s doing a handstand on a white horse in a snowy courtyard, bent completely backwards while drawing a massive bow

Then she releases the arrow and hits a pink balloon floating in front of the traditional Chinese palace

What makes this clip so addictive:

- The pose is extremely flexible and dramatic

- She’s aiming and shooting while fully inverted on the horse

- White horse + snow + traditional Chinese palace in the background

- The balloon pop gives the whole thing a clear payoff

- You keep watching because the whole thing feels unreal

All generated. No real horses or bows were involved

Example prompt you can drop into Picsart (Seedance 2.5):

"Young woman in red and white traditional Chinese outfit with white stockings is doing a handstand on a white horse in a snowy courtyard

She is bent backwards in an extreme flexible pose, drawing a large bow and aiming at a pink balloon floating in the air

She releases the arrow and hits the balloon

Traditional Chinese palace architecture in the background, falling snow, cinematic lighting, realistic, continuous shot"

You’re trying this pose or just watching in disbelief?
```

## 今日淘汰说明

- 橘猫萌宠抖音主页（heat 76，原帖 2026-12-16）：promptFull 是向大模型提问的商业模式文案，不是图像/视频生成提示词，淘汰。
- 月下紫晶巨剑少女（heat 75，原帖 2026-12-14）：提示词 18,130 字，套路与第 1 条重复（角色锁定+展示），且含整段色板 hex 与镜头管线词，密度高但本期已有更可直接套用的第 1 条，不凑数收录；链接见开头。
- Raphael 库今日 +50 条 CMS 案例无反应数据，按「筛选弱须二次验反应」规则整批不入选。
