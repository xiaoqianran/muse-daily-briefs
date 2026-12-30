# 每日提示词精选 · 2026-12-30

今日增量：LearnPrompt/awesome-seedance 今晨同步 1199→1204（cases.json 导出 2026-12-29T22:07Z，+5 均为 12-28 原帖），入选 3 条；淘汰 2 条：@0xDripz 雨夜伦敦伞（heat 49，只有 ElevenCreative MCP 工作流宣传、无提示词原文）、@ItsAnayaNoor 女学生海边 vlog（heat 54，整段通用流水账无分镜结构）。ZeroLu/awesome-minimax-h3 时间戳 2026-12-29 06:04 仍原 7 条；Raphael 仍 1085 条无反应数不入选；freestylefly、shuixian、YouMind 未见新增。

## 1. 黏土定格 60 秒六幕寻宝，结尾反转留钩子

- 作品：https://goodcase.ai/cases/seedance-2-6-create-a-60-second-cinematic-3d-stop-motion-animated-short-film-with-a-fascinat-b663a8000d04（原帖 https://x.com/AiwithTabish/status/2137427364028223933）
- 模型/日期/反应：Seedance 2.6；原帖 2026-12-28 05:56 UTC；heat 53 / 加权互动 411
- 结果描述：黏土定格小人夜探废弃村庄捡到藏宝图，红叉标点、身后黑影一闪，穿林过桥进地下密室，地面震动暗门开启，摸到金器却弹出「真宝藏在别处」的反转信息，悬念特写收尾。
- 完整提示词原文：

```text
Create a 60-second cinematic 3D stop-motion animated short film with a fascinating mystery and an exciting adventure storyline.

Scene 1 (0–10 seconds): A young adventurous man walks through a mysterious abandoned village during a dark, foggy evening. He discovers an old mysterious treasure map lying inside a dusty wooden box.

Scene 2 (10–20 seconds): He opens the map and discovers a secret location marked with a red cross. Suddenly, a mysterious shadow appears behind him. He quickly turns around, but nobody is there.

Scene 3 (20–30 seconds): He begins his journey through a beautiful but mysterious forest, crossing an old wooden bridge and walking through a narrow mountain pathway. Use cinematic aerial shots and detailed environmental animation.

Scene 4 (30–40 seconds): He discovers an abandoned underground entrance hidden behind an enormous rock. He carefully enters and finds an ancient room filled with mysterious symbols and glowing objects.

Scene 5 (40–50 seconds): Suddenly, the ground begins shaking, mysterious lights appear, and a hidden door slowly opens. Behind it is something completely unexpected.

Scene 6 (50–60 seconds): He discovers a mysterious golden object, but when he touches it, a hidden message appears revealing that the real treasure is somewhere else. End with a shocking cliffhanger and cinematic close-up.

ANIMATION STYLE: Premium 3D clay stop-motion animation, realistic character expressions, detailed miniature environments, cinematic lighting, atmospheric fog, smooth camera movements, dramatic background music, suspenseful sound effects, professional transitions, consistent character design, ultra-detailed textures, 4K quality, 16:9 widescreen.

IMPORTANT: Keep the same main character throughout all scenes. Make the storytelling continuous, visually attractive, emotionally engaging, and perfectly paced for a 60-second YouTube Shorts video.
```

- 为什么值得抄：六幕各 10 秒、每幕只给一个事件+一个钩子（捡图→黑影→赶路→入洞→开门→反转），是把长片压成一分钟的现成节拍表；风格段单独成块（黏土质感、微缩布景、雾气）与剧情段解耦，换题材只换 Scene 段。
- 你的用法：daily-assets 做一期黏土定格主题直接套：把 Scene 1–6 换成你的角色与场景，风格块原样保留；H3 上拆成 6 段 10 秒分别生成再拼，比一次生成 60 秒稳。注意原文写 16:9 做 Shorts 自相矛盾，竖屏改 9:16。

## 2. 黄昏海边黑裙肖像：身份锁+光线/镜头分段写法

- 作品：https://goodcase.ai/cases/seedance-2-0-create-an-ultra-realistic-high-end-cinematic-portrait-of-a-beautiful-young-wom-b4eb036896cd（原帖 https://x.com/ZyrenaNoor/status/2137412947806970014）
- 模型/日期/反应：Seedance 2.0（图生视频，带参考图）；原帖 2026-12-28 04:58 UTC；heat 58 / 加权互动 437
- 结果描述：黑裙女子黄昏海边半身肖像，深棕长发被海风吹起几缕碎发，夕阳在左后方海面铺金色反光，85mm 浅景深，眼睛锐焦、背景虚化。
- 完整提示词原文：

```text
Create an ultra-realistic, high-end cinematic portrait of a beautiful young woman standing beside a peaceful ocean during golden hour sunset. She has long, naturally flowing dark brown hair with soft loose strands gently moving in the sea breeze, expressive light grey-blue eyes, delicate natural facial features, and a subtle, elegant smile.

She is wearing an elegant black off-shoulder dress featuring delicate sheer puff sleeves, soft ruffled neckline, and a graceful flowing design. Her hands are gently holding the thin black neckline strap near her chest, creating a natural and relaxed pose.

Background: A breathtaking seaside sunset with the golden sun positioned near the horizon on the left, shimmering golden reflections across calm ocean water, distant mountains, and a soft pastel peach and golden sky.

Lighting: Warm natural golden-hour lighting, soft sunlight illuminating her face and hair, beautiful golden rim light, realistic skin texture, delicate shadows, professional portrait photography.

Camera & Quality: Vertical 2:3 composition, medium close-up portrait, eye-level camera angle, 85mm portrait lens, shallow depth of field, sharp focus on eyes, beautifully blurred ocean background, photorealistic details, professional DSLR photography, cinematic color grading, 8K quality.

Important: Maintain the exact facial identity of the uploaded reference image. Preserve original facial features, hairstyle, expression, and natural appearance. Do not alter facial structure or introduce a different person. Keep the pose, black outfit, sunset location, and overall composition as close to the reference as possible.
```

- 为什么值得抄：五段式拆分（人物→服装姿势→背景→光线→镜头）+结尾身份锁段，锁脸句式完整：锁什么（脸型/发型/表情）、禁什么（不改骨相、不换人）、保什么（姿势/服装/构图），三句齐全。
- 你的用法：短剧角色定妆照/海报图直接套：换服装与场景两段，身份锁段原样配沈清晚锚点图用；Qwen-Image 出图时删掉视频语境、保留 Lighting 与 Camera 两段即可。注意它锁的是「与参考图尽可能一致」，要换装换景时把最后一句的 outfit/location 拿掉，只锁脸。

## 3. 咖啡馆求婚：对白写进提示词+戒指特写收尾

- 作品：https://goodcase.ai/cases/seedance-2-6-create-a-ultra-photorealistic-cinematic-romantic-film-featuring-a-stylish-adult-bc1b0677986b（原帖 https://x.com/AIwithSynthia/status/2137429037655986372）
- 模型/日期/反应：Seedance 2.6（经 Runway MCP）；原帖 2026-12-28 06:02 UTC；heat 62 / 加权互动 452（今日增量最高）
- 结果描述：豪华咖啡馆约会，喝咖啡说笑、桌上牵手，男方悄悄掏出钻戒求婚，女方惊喜答应，戴戒拥吻，最后以交叠双手与戒指的电影感特写收尾。
- 完整提示词原文：

```text
Create a ultra-photorealistic cinematic romantic film featuring a stylish adult boyfriend and girlfriend enjoying a romantic date in an elegant luxury café. Show them sipping coffee, laughing, flirting and sharing heartfelt conversations. They gently hold hands across the table as he secretly takes out a beautiful engagement ring. He presents it to her and says, "I don't want to imagine my future without you. Will you be mine forever?" She looks surprised and emotional, smiles with happiness and replies, "Yes! A thousand times yes!" He places the sparkling ring on her finger, they embrace and share a sweet romantic kiss. End with a cinematic close-up of their intertwined hands and the beautiful ring. Warm golden café lighting, natural English dialogue, realistic expressions, soft romantic piano music and elegant cinematic camera movements. Maintain perfect character consistency throughout.  720p, 60 seconds, with audio.
```

- 为什么值得抄：单段流水账里埋了两个可复用招：对白原文带引号直接写进动作链（谁说、说完对方什么反应），以及结尾用道具特写收束情绪（戒指特写）而不是停在拥吻。参数（720p/60s/带音频）缀在句尾。
- 你的用法：短剧情感戏套壳：换场景与对白即可，保留「日常互动→悄悄掏道具→一句关键台词→对方反应台词→道具特写收尾」的顺序；你的规则是画面不出人声、只留配音轨，套用时删掉 dialogue/audio 相关句，对白改走后期配音，口型段不要留。
