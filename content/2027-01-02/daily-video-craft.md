# 每日图片提示词与视频创作 · 2027-01-02

合并首期：图片提示词 10 条 + 视频创作 10 个。

**第一部分口径**：今天没有可确认的当日新发案例——LearnPrompt/awesome-seedance 今晨同步 1212→1217 条（Last updated 2027-01-02，cases.json 导出 2027-01-01T22:06Z），但公开数据不能可靠反推出新增 5 条的具体 slug；ZeroLu/awesome-minimax-h3 时间戳更新到 2027-01-02 05:00 仍只有原 7 条；freestylefly 停 2026-12-17、Raphael 停 2026-12-25、shuixian 停 2026-12-16、YouMind 两库停 2026-11-28，均无新增或无逐条反应数。故本期 10 条全部是 2026-12-27 至 12-31 的**近期补选**（逐条标注），按 heat 排序；反应数取 goodcase.ai 公开数据：heat 为热度分，加权互动 = 赞 + 2×评论 + 3×转发 + 4×收藏，不是点赞原值。淘汰了前几期已否的通用模板（黑大衣雪原、食堂酱料、迷路驯鹿等），不拿低质凑数。

## 第一部分：图片提示词精选 10 条

### 1.【近期补选】黄昏办公室接黄电话：五图一音参考映射 + 声音锁（Seedance 2.6，heat 98）

- 链接：https://goodcase.ai/cases/seedance-2-6-step-6-make-clip-1-the-desk-girl-61dfc0a34251 （原帖 https://x.com/abxxai/status/2137533558436897001 ）
- 模型/日期/反应：Seedance 2.6，@abxxai，原帖 2026-12-28，heat 98，加权互动 6857。补选理由：近 7 天未推中热度最高，且是完整的角色表+场景图+道具图+参考音频工作流。
- 结果描述：26 秒横屏办公室电话戏，女职员在胡桃木办公室接黄色电话，情绪随通话推进，最后切到戴耳麦闭眼的男人，手指敲耳罩收尾。
- 为什么值得抄：每张参考图只负责一件事，并逐条写明「不许抄什么」（不抄机位、不抄姿势、不抄白天窗景）；两图冲突时规定哪张优先（Image 4 wins）；参考音频只锁声音、明确禁止念出参考文本；口音细到 r 音软化、t 音轻读。
- 他的用法：短剧把顾总角色表、沈清晚角色表、办公室场景图、道具图、TTS 参考音按固定顺序上传，`Image 4 wins` 改成沈清晚锚点图优先；H3 版保留参考映射与冲突规则，台词仍走 TTS、不让生成模型念白。
- 提示词原文（全文 19672 字符，下面是核心段，完整版在案例页 promptFull）：

```text
step 6: make clip 1, the desk girl

Seedance 2.6, 16:9, 26 seconds

upload in this exact order:

→ image 1: his character sheet
→ image 2: desk girl in the room
→ image 3: his office
→ image 4: her character sheet
→ image 5: headset
→ audio 1: her voice

then paste this:

📎 IMAGE / AUDIO REFERENCE MAP

• Image 1 (character sheet, man in a cream suit) → the head of voice, seen ONLY at the end of Shot 8: thick curly brown hair with loose curls falling onto his forehead, strong dark brows, brown eyes, square jaw, very light stubble, athletic build, cream linen suit with wide 1970s lapels, dark chocolate-brown knit polo open at the collar, one gold signet ring. Match exactly. Added: the headset from Image 5.

• Image 2 (the desk girl with the yellow phone) → her look, her room and the film look. Match the room: olive-brown velvet curtains across the back wall, her polished walnut desk with the big cream pleated lamp and the pale yellow phone, the low walnut cabinet with crystal decanters, small pleated lamp and pampas grass on frame left, two more walnut desks with monitors on frame right, cream bouclé chairs with brass arms, the potted palm, and the window with palm trees above a cream half-curtain. Do NOT use Image 2 as the first frame. Do NOT copy its camera angle or her pose. Do NOT copy the daytime sky: outside it is deep blue dusk. Do NOT copy the second small yellow phone by the window, the little screen on her phone or the thin wooden sticks on her desk.

• Image 3 (walnut office with the pool) → the head of voice's office, seen ONLY in Shot 8: the wide walnut doorway, the olive rug, the herringbone oak floor, the rounded walnut desk with the pleated lamp, the caramel leather chair, the lit walnut shelves. The back of the silver monitor is plain: do NOT copy the logo on it.

• Image 4 (character sheet, woman) → the desk girl: long, thick dark chocolate-brown hair in loose waves, side-swept curtain bangs, large dark brown eyes, full dark brows, black winged eyeliner, warm tan skin, glossy rose-brown lips, chunky gold hoops, thick gold rings, short cherry-red nails, ivory satin blouse with a soft bow at the neck and covered buttons on wide cuffs, chocolate-brown suede A-line skirt, slim dark brown belt, dark cherry-red patent pumps. Match exactly in every shot. If Image 2 and Image 4 differ, Image 4 wins.

• Image 5 (black office headset) → the head of voice's headset: matte black, one round foam cushion over his LEFT ear, slim headband, thin boom mic. No logo or text.

• Audio 1 (female voice file, Bubbly London) → the desk girl's REAL VOICE. Copy it exactly in every line: same voice, same London accent, same pitch, same brightness, same speed, same energy. It must sound like the same young woman recorded on the same day. Do NOT speak the words in Audio 1. She only speaks her scripted lines below.

VOICE LOCK (most important rule for the sound)

• Language: conversational British English from London, England. She is a real Londoner in her early 20s with a lovely, modern London accent, clear and easy to understand. NOT American, NOT neutral, NOT posh.

• How the accent sounds in her lines: the r in hurts, your and our is soft and almost silent, never curled. Go and hold have the round London oh. The t at the end of that is light and quick. Okay lifts at the end.

• Pitch: mid-high and bright in EVERY line, also when she is suspicious, hurt or serious. Her voice never drops low, never goes deep, never turns into a slow whisper.
```

尾段原文：

```text
• 24.8-26.0s: one soft tone in his headset. The hand stops in the air. His eyes open. Two fingers of his left hand tap the round ear cushion, clearly visible, and one corner of his mouth lifts. Lips closed, no words. End of clip.

SECTION 2: MOTION FLOW

Opening: a bell, rings in a glass of coffee, one hand, and the camera flies off the desk with the handset and lands on the sunniest face in Hollywood.

Build: every word she hears moves her. Up out of her chair, down over the lens, two steps and a dead stop, hand to her heart, flat on her back. Always close, always at her desk.

Peak: an open palm fills the frame, a name turns her soft for one second, then she is up and pointing at the doorway.

Resolution: one red nail, one button, and the camera shoots down the wire to a calm man with his eyes closed, about to take the call.

Remember: her voice in every line is the bright, lively London voice of Audio 1.
```

### 2.【近期补选】2027 运势鉴定书四海报：查证→分析→可视化→防编造五段流水线（Muse，heat 97）

- 链接：https://goodcase.ai/en/cases/lwssfxhj-muse-ai-27127b708497
- 模型/日期/反应：Muse（页面标注），@lwssfxhj，原帖 2026-12-31，heat 97，加权互动 3876（赞 524、评论 37、转发 86、收藏 755）。补选理由：信息图类少有的高热完整提示词，防幻觉规则段可迁移到任何数据海报。
- 结果描述：深夜蓝+香槟金四张 4:5 海报——年度综合分+八维雷达+代表汉字、12 月走势+热力图、出生到未来 10 年人生曲线、天赋横向柱状图。
- 为什么值得抄：把「查 17 个站交叉验证→深度分析→可视化→视觉规范→防编造规则」写成五段流水线；规则段禁止读记忆、禁止讨好式打分、区分原始结果与模型分析、无法访问如实标记——这是防幻觉的信息图骨架。
- 他的用法：daily-assets 做年度/月度主题信息图时套骨架，把占卜站清单换成数据源清单，保留配色十六进制+比例分辨率+四图数据一致性检查三件套。
- 提示词原文：

```text
「你是一位精通东西方占卜体系的命理研究者，同时具备数据分析师和高级信息可视化设计师的能力。

请根据我的出生信息，综合研究以下 17 个占卜网站，为我制作一份专属的《2027 年个人运势鉴定书》。

【个人信息】

出生日期：
出生时间：
出生城市：
性别：

如果出生时间不明确，请排除依赖精确出生时间的分析项目。

【第一步｜多平台交叉分析】

请尽可能查阅以下 17 个网站的公开资料：

①八云院
https://yakumoin.net/

②四柱推命
https://tengel.net/

③光晴堂
https://www.kosei-do.co.jp/

④Maniac 四柱推命
https://www.koufuku.ne.jp/cgi-bin/unseiall.cgi

⑤Suimei
https://suimei.com/

⑥算命学之窗
https://sanmei-mado.com/

⑦Tsukishiro
https://tsukishiro-uranai.com/

⑧STELLICA
https://www.stellica.jp/diagnosis/annual-2027

⑨占术研究室
https://senjutsu-lab.jp/free/kyusei

⑩印度占星术
https://unkoi.com/special/jyotish/

⑪GoisuNet
https://goisu.net/horoscope.html

⑫Mikazuki 生命灵数
https://luxisworks.com/mikazuki/numerology/

⑬玛雅历
https://uranaitecho.jp/

⑭动物性格占卜
https://maquia.hpplus.jp/horoscope/doubutsu-uranai/

⑮五星三心占卜
https://sp.gettersiida.net/

⑯天星术
https://hoshi.cocoloni.jp/

⑰水晶玉子东方占星术
https://oriental.cocoloni.jp/

整理不同占卜体系中反复出现的共性、相互矛盾的结果以及值得关注的人生转折期。

【第二步｜个人深度分析】

①分析我的性格本质、隐藏天赋、思维模式、情绪特点以及容易重复犯下的错误。

②分析我的事业发展、财富积累、感情倾向、人际关系、家庭关系及学习能力。

③分析我更适合稳定工作、自由职业、创业还是发展副业。

④根据我的实际年龄，从出生年份开始，逐年分析截至 2026 年的运势变化，标注可能的高峰期、低谷期和转折点。

⑤逐月分析 2027 年的运势，分别给出每个月的主题、机会、注意事项和行动建议。

⑥分析 2027—2036 年的整体趋势，标注值得关注的重要年份。

⑦列出 2027 年值得开始的 10 件事、应该放下的 10 件事，以及值得培养的 5 个习惯。

【第三步｜数据可视化】

采用百分制进行娱乐性评分，划分为 SS、S、A、B、C、D 六个等级。

将最终结果制作成四张独立的高清中文海报。

第一张：2027 年综合运势
使用雷达图、年度评分、代表汉字和关键词展示。

第二张：2027 年月度运势
使用折线图和十二个月热力图展示。

第三张：人生运势曲线
从出生年份一直绘制到 2036 年，横轴为年份和年龄，纵轴为运势评分，过去与未来使用不同颜色，重点突出 2027 年，并标注重要转折点。

第四张：天赋与人生方向
使用横向柱状图展示分析力、创造力、执行力、领导力、决策力、适应力等能力倾向，并附职业适配建议。

【第四步｜视觉设计】

整体采用高级占星杂志与数据可视化相结合的风格。

深夜蓝背景 #080F23
香槟金主色 #D6B875
象牙白文字 #F5F0E6
翡翠绿代表上升
玫瑰红代表需要注意的时期

加入精致的星轨、月相、星座连线、金色细边框和东方命理元素。

采用高级中文宋体，保持统一的视觉风格，避免廉价玄学广告感。

图片比例为 4:5，分辨率为 2160×2700，适合手机阅读。

【重要规则】

①禁止读取我过去的聊天记录、长期记忆和其他个人资料。

②不得为了讨好我而刻意提高评分。

③无法访问的网站如实标记，禁止编造查询结果。

④同一理论体系不得重复加权，明确区分网站原始结果和 Muse 自行分析。

⑤未经我确认，不得向第三方网站提交个人出生信息，不注册、不付费。

⑥确保四张图片之间的数据一致，检查文字、图表、年份和年龄是否准确。

⑦图片中不得展示我的真实姓名、出生日期及其他隐私信息。

⑧占卜结果仅供娱乐和自我探索，不作为医疗、投资等重大决策依据。

最终直接输出四张可以单独下载的 PNG 图片，并附上完整分析报告。如果无法直接生成图片，请使用 HTML、CSS 或 SVG 制作可视化页面，支持导出图片。」
```

### 3.【近期补选】东京深夜荞麦面馆电影剧照：介质段代替「电影感」空词（Seedream 5.5，heat 95）

- 链接：https://goodcase.ai/en/cases/seedream-prompt-for-the-soba-counter-d00ee059789e
- 模型/日期/反应：Seedream 5.5（作者称与顶级电影感模型同题对比 13 条东京提示词），@anjmaxx，原帖 2026-12-28，heat 95，加权互动 2442（赞 466、评论 37、转发 30、收藏 453）。补选理由：贴 Seedream 线，夜戏分镜图可直接套。
- 结果描述：窄巷对面看进暖光小面馆，老者背影三七分坐圆凳低头吃面，厨师探身递小碟；红灯笼、贴纸电线杆、虚焦樱花、湿地琥珀倒影，粗颗粒+红橙光晕的钨丝灯胶片感。
- 为什么值得抄：三段式——场景与人物站位 / 道具清单 / 光线对立（暖内 vs 冷蓝黑外），最后整段只写胶片介质（欠曝迫冲、halation、椭圆焦外、横向耀斑），不写「电影感」空词。
- 他的用法：短剧夜戏分镜图直接套：换人物为顾总/沈清晚、店招换中文，保留介质段；H3 图生视频首帧用这张，暖冷对立在视频里也稳。
- 提示词原文：

```text
prompt for the soba counter:

Wide film still from across a narrow Tokyo lane at night, looking into a tiny open-fronted soba shop. The shop is a small glowing box of warm light in a dark blue street. An old Japanese man in his late seventies with cropped white hair sits alone on one of three round stools, seen from behind in three-quarter view, bent over his bowl, wearing a faded indigo cotton work jacket and dark trousers. Behind the counter, a cook of about 50 in a white jacket and flat white cap leans forward, holding out a small dish toward him.

Dark wooden shopfront with one softly lit amber sign above reading "そば". Worn white tiles, steel pots, stacked bowls, steam rising thickly through the light. A red paper lantern glows at the right edge of the frame. On the left, a dark pole covered in old stickers. Pale cherry blossom hangs out of focus across the top corner. Black wet ground in front catches a long amber reflection.

Warm tungsten light pours down from inside the shop onto the old man's white hair, his shoulders and the steam. Everything outside is cold blue-black. Strong contrast between the warm inside and the lonely outside.

50mm anamorphic lens at standing eye level, the two men sharp, blossom and pole soft. Photographed on fast tungsten 35mm motion picture film, underexposed and push-processed: coarse living grain over the whole image, thick red-orange halation bleeding around every light, milky green-black shadows, soft optical sharpness with nothing digitally crisp, colours slightly shifted, golden skin against cyan-green darkness. Vintage anamorphic glass with bent, smeared edges, tall oval bokeh and long horizontal flares from the lights in frame. Natural unretouched skin with pores. A stolen documentary moment from a late-night Tokyo feature film. Full-bleed 16:9 image with no borders, captions, logos or watermarks.
```

### 4.【近期补选】创业者游戏角色：锁脸段逐字复用三遍（Midjourney V1，heat 95）

- 链接：https://goodcase.ai/en/cases/midjourney-v1-midjourney-prompt-1a40dac1f01d
- 模型/日期/反应：Midjourney V1 出概念（作者称后续 Tripo V2 手工、GPT-6.3 辅助），@mada299，原帖 2026-12-27，heat 95，加权互动 2339（赞 418、评论 8、转发 35、收藏 450）。补选理由：角色一致性写法粒度可直接搬到短剧定妆。
- 结果描述：手绘水粉风全身角色——栗色高丸子头+青色发带、玳瑁圆框眼镜、茄紫/石灰双色卫衣带绿松石山形徽标、炭灰牛仔裤、酒红帆布高帮、笔记本背包带黄铜桦叶挂饰，鼠尾草绿底、小接触阴影。
- 为什么值得抄：角色锁写到「徽标位置、挂饰材质、双手双鞋全可见、接触阴影」一级，且同一段在原帖中无分隔连贴三遍（原文如此，疑为多视图逐张复用同一锁脸段）——一致性靠逐字复用不改写。
- 他的用法：短剧角色定妆图/三视图：把顾总、沈清晚各写一段同级粒度的锁（发型、标志配饰、鞋、剪影），每集分镜图原样复贴，只改动作句。
- 提示词原文（原帖即同一段连贴三遍，无分隔）：

```text
Midjourney prompt:

A young woman startup founder exploring a floating autumn forest, one full-body game character, three-quarter front view. Chestnut hair swept into a slightly messy high bun tied with a teal band, loose side bangs, oversized round dark tortoiseshell glasses, expressive brown eyes visible through clear lenses, a quietly determined half-smile. Oversized two-tone pullover startup hoodie, deep aubergine shoulders and hood, warm stone-gray body, pushed-up sleeves, kangaroo pocket, one small turquoise geometric mountain emblem on the chest. Slim charcoal jeans with rolled cuffs, worn burgundy canvas high-tops with ivory rubber toes, slim laptop backpack with a tiny brass birch-leaf charm. A slight forward lean, curious and ready to take the first step. Hand-painted fantasy adventure game art, elegant sculpted shapes, matte gouache, angular cel-shaded folds, fine broken dark ink, cool teal reflected light and a narrow amber rim catching her hair and glasses. Clear silhouette, both hands and both shoes fully visible, muted sage background, small contact shadowA young woman startup founder exploring a floating autumn forest, one full-body game character, three-quarter front view. Chestnut hair swept into a slightly messy high bun tied with a teal band, loose side bangs, oversized round dark tortoiseshell glasses, expressive brown eyes visible through clear lenses, a quietly determined half-smile. Oversized two-tone pullover startup hoodie, deep aubergine shoulders and hood, warm stone-gray body, pushed-up sleeves, kangaroo pocket, one small turquoise geometric mountain emblem on the chest. Slim charcoal jeans with rolled cuffs, worn burgundy canvas high-tops with ivory rubber toes, slim laptop backpack with a tiny brass birch-leaf charm. A slight forward lean, curious and ready to take the first step. Hand-painted fantasy adventure game art, elegant sculpted shapes, matte gouache, angular cel-shaded folds, fine broken dark ink, cool teal reflected light and a narrow amber rim catching her hair and glasses. Clear silhouette, both hands and both shoes fully visible, muted sage background, small contact shadowA young woman startup founder exploring a floating autumn forest, one full-body game character, three-quarter front view. Chestnut hair swept into a slightly messy high bun tied with a teal band, loose side bangs, oversized round dark tortoiseshell glasses, expressive brown eyes visible through clear lenses, a quietly determined half-smile. Oversized two-tone pullover startup hoodie, deep aubergine shoulders and hood, warm stone-gray body, pushed-up sleeves, kangaroo pocket, one small turquoise geometric mountain emblem on the chest. Slim charcoal jeans with rolled cuffs, worn burgundy canvas high-tops with ivory rubber toes, slim laptop backpack with a tiny brass birch-leaf charm. A slight forward lean, curious and ready to take the first step. Hand-painted fantasy adventure game art, elegant sculpted shapes, matte gouache, angular cel-shaded folds, fine broken dark ink, cool teal reflected light and a narrow amber rim catching her hair and glasses. Clear silhouette, both hands and both shoes fully visible, muted sage background, small contact shadow
```

### 5.【近期补选】POV 动作片 Blender 代码生成：8 条可验收 realism 规则（Claude Opus 5.6，heat 93）

- 链接：https://goodcase.ai/en/cases/claude-opus-5-6-the-pov-action-film-prompt-for-opus-5-6-78ceb92ecfe2
- 模型/日期/反应：Claude Opus 5.6（Claude Code 写 Blender 代码渲染，片内不用 AI 视频/图片），@0xCarnagee，原帖 2026-12-28，heat 93，加权互动 2311（赞 426、评论 12、转发 31、收藏 442）。补选理由：直接服务 LLM 代码 MV 混合路线，验收规则是真功夫。
- 结果描述：第一人称翼装跳雪脊、两人追击、雪崩在后的一镜到底动作片；地形用 swisstopo 高程、雪岩用 Poly Haven 扫描、雪崩实拍素材整幅作背景。
- 为什么值得抄：8 条 realism 规则全是可验收的硬指标——第一帧已有威胁、3 秒内第一击打中「我」、先光后细节且与参考图并排比三调、真实数据不用编造形状、飞行服从力、打斗用 MuJoCo 模拟、关节角度上限（颈<45°、腕<60°）在渲染图上量、逐帧测闪烁；加上三静帧先选、粗剪先批、分层渲染、fresh subagent 当批评者。
- 他的用法：LLM 代码 MV 直接套 `<film>/<goal>/<setup>/<realism>/<render>/<critic>/<rules>` 骨架，把 SCENE 换成歌词段落、FORMAT 换 9:16；AgentScape 演示片也可用同一验收规则。
- 提示词原文：

```text
the POV ACTION FILM prompt for Opus 5.6

paste this into Claude Code:

<film>
SCENE: [who I am and what happens to me in one take, for example: I jump off a snow ridge in a wingsuit, two men chase me and an avalanche comes down behind us]
LENGTH: [15] seconds
FORMAT: [1920x1080, 60 fps]
REFERENCE: [attach one clip or photo that has the realism you want]
TIME LIMIT: [one night]
</film>

<goal>
Build this as a first person action film in Blender, in code, as one single take. No AI video and no AI pictures inside the film. The result is a finished video with sound plus the code that renders it again, so I can change one thing and get a new version. You are the director, 3D artist, animator, lighting artist and editor.
</goal>

<setup>
1. Check what this computer already has: Blender, Python with numpy, scipy, opencv-python, pillow, warp-lang and mujoco, FFmpeg, a GPU. Show me one list of what is missing, with sizes and official sources, and wait for my OK before you install anything.
2. Write the story first: what I see, what my body does and what hits me in every second.
3. Make three stills: the start, the most dangerous moment and the end. Wait for my pick before you animate anything.
4. Then make a rough moving draft with sound. Do not start the final render before I approve it.
</setup>

<realism>
RULE 1. DANGER IN THE FIRST FRAME. The film starts in motion with the threat already in the picture. The first hit lands within 3 seconds and it hits ME, not the background.
RULE 2. LIGHT BEFORE DETAIL. One low sun from the side and a cooler sky. Read the darkest, middle and brightest tones from my reference and match them. Compare both pictures side by side at full size.
RULE 3. REAL DATA, NOT INVENTED SHAPES. Mountains come from open height maps (swisstopo, USGS), snow and rock from Poly Haven scans, running from the free CMU motion capture database. Keep a list of every source with its license.
RULE 4. FLIGHT OBEYS FORCES. Weight, lift and drag move the body in every step, the camera is the head on that body. Compare speed and drop with a real measured jump before you animate anything on top.
RULE 5. FIGHTS ARE SIMULATED. Give both bodies real weights and joints in MuJoCo. A blow pushes both people, a grip has to close around something, a body that loses its grip falls away in the wind.
RULE 6. BODIES STAY HUMAN. Bones never change length. A turned neck stays under 45 degrees, a wrist under 60. Measure this on the drawn body in every frame, not on the skeleton.
RULE 7. REAL FOOTAGE GOES IN WHOLE. If snow, fire or water still looks like foam, take one free licensed recording and use the entire picture as the background behind my figures. Never cut it out and glue it onto another mountain. Name the author.
RULE 8. CHECK MOTION WITH NUMBERS. Compare every frame with the frames around it: no jumps in hands, head, light or speed, also where two scenes join. Then measure the flicker of fine texture and steady it. Add no film grain.
</realism>

<render>
Blender Cycles with real motion blur and the Open Image Denoise denoiser. Render one frame, tell me how long the whole film will take on this computer and wait for my OK. Render the far world, the figures and the snow as separate layers, so a change in one of them does not mean rendering everything again. Save every frame as a file, so a stopped render continues where it ended.
</render>

<critic>
After every big step a fresh subagent that has not worked on the film gets my reference and your frames at full size. It lists what looks like 3D and what looks like a photo: hands and necks first, then the ground near the camera, then the far background. Fix the worst thing first.
</critic>

<rules>
- One take, no cuts, no text and no logos in the picture.
- Something new happens every 3 to 5 seconds.
- One mountain in one picture, no empty zones at the edges.
- Stay inside TIME LIMIT. If it is not enough, make the film shorter, not worse.
- At the end tell me what is still weak and what you could not check.
</rules>

---

real sources in the film:
avalanche behind us: "Avalanche on the Pobeda peak" by One half 3544, Wikimedia Commons, CC BY 4.0, edited
terrain: (c) swisstopo
ice photos: Jakub Hałun, CC BY 4.0
```

### 6.【近期补选】黄桶恶作剧升级成公园水战：高饱和道具贯穿 + 选择性色彩（Seedance 2.5，heat 90）

- 链接：https://goodcase.ai/cases/seedance-2-5-a-beautiful-park-surrounded-by-green-trees-and-a-walking-path-a3b92a6c14f0
- 模型/日期/反应：Seedance 2.5，@MalikAi883，原帖 2026-12-31，heat 90，加权互动 1199。补选理由：40 秒七场升级结构完整，道具锚点写法可迁移。
- 结果描述：公园里黄桶泼液、局部黑白只留红书包和黄桶、神秘黑衣人出现，最后西装男用水管把恶作剧升级成水战。
- 为什么值得抄：一个高饱和道具贯穿全片；中段用选择性色彩停顿，再用背景神秘人物制造第二钩子。
- 他的用法：daily-assets 换成红色雨伞/黄色外卖箱；短剧喜剧段保留「小道具→误会→更大外力介入」三级升级。
- 提示词原文：

```text
A beautiful park surrounded by green trees and a walking path. A group of Korean schoolgirls wear matching black school uniforms with white shirts, red ties and pleated skirts. One girl has a red hair accessory and carries a bright yellow bucket. A mysterious stranger dressed entirely in traditional black clothing and wearing a wide black hat appears in the park.

Scene-by-Scene Sequence:

Scene 1 (0–6 seconds): The Yellow Bucket

Show three schoolgirls standing together on a park pathway. One girl with a red hair accessory walks toward them carrying a large yellow bucket. The girls look at her with curious expressions.

Scene 2 (6–12 seconds): The Unexpected Splash

One schoolgirl suddenly throws yellow liquid from the bucket toward another girl wearing a black uniform and red tie. Show the liquid flying through the air in dramatic slow motion. The targeted girl reacts with shock.

Scene 3 (12–18 seconds): The Girls' Reaction

Show the girls moving around the park pathway, laughing and reacting to the prank. One girl wearing a red backpack walks toward the others. The scene briefly shifts into a black-and-white cinematic effect while the red backpack and yellow bucket remain brightly colored.

Scene 4 (18–23 seconds): The Mysterious Stranger

A mysterious man wearing a traditional black robe and wide black Korean hat appears on the pathway. His face is hidden in shadow. Show a dramatic close-up as he stands silently among the trees.

Scene 5 (23–29 seconds): The Water Attack

Cut to two men in dark business suits holding a powerful water hose. They aim the water toward the schoolgirls and spray a huge stream across the park. Water droplets fly everywhere as everyone reacts.

Scene 6 (29–35 seconds): The Water Fight

The men continue spraying water while the girls run and react in surprise. Show the mysterious black-clothed stranger standing in the background as the water fight continues. Use dynamic camera movement and slow-motion water splashes.

Scene 7 (35–40 seconds): The Final Chaos

Show the schoolgirls and men caught in the massive water spray. The mysterious stranger remains visible in the background, creating a funny and unexpected ending. Finish with a wide cinematic shot of the park and the chaotic water fight.

Visual Quality:

Photorealistic Korean characters, consistent faces and outfits, detailed black school uniforms, bright yellow bucket, realistic water physics, cinematic black-and-white selective color effects, mysterious atmosphere, smooth camera movement, dramatic slow motion and professional comedy-film color grading.
```

### 7.【近期补选】《薄荷跳频》MINT SYNC 舞蹈 MV：特效只动背景、人物硬锁（Grok Imagine，heat 88）

- 链接：https://goodcase.ai/en/cases/grok-imagine-mint-sync-69785fce0ebc
- 模型/日期/反应：Grok Imagine，@maplejohn01，原帖 2026-12-28，heat 88，加权互动 1063（赞 265、评论 7、转发 16、收藏 184）。补选理由：竖屏 MV 分层写法 + 六段三线同步，贴他的 MV 路线。
- 结果描述：15 秒 9:16 居家时尚舞蹈 MV，人物实拍质感不变，背景是薄荷绿波形/错位方格/音频频谱的 Swiss 平面图形层随鼓点重组，结尾手掌擦屏切黑。
- 为什么值得抄：「特效仅作用于背景及独立图形层、人物硬锁」分层写法 + 按秒切六段、每段同时写舞步/运镜/图形动作三线同步，音乐段给出 146 BPM 与曲风配方。
- 他的用法：H3 做竖屏 MV/片头套六段式时间轴，换色板与 BPM；短剧片尾花絮舞也可借「擦屏落幕」收尾转场。
- 提示词原文：

```text
《薄荷跳频》｜MINT SYNC
15秒，9:16。高质感实拍先锋短片×清新居家时尚×UK Garage舞蹈MV。将轻松自然的人物演出与高密度节奏剪辑、极端透视、动态波形及现代平面艺术结合。清爽、俏皮、富有弹性，形成柔和人物气质与大胆镜头语言的反差。

【质量控制】
电影级实拍质感，真实人体结构，清晰五官，灵动表情，连续编舞，真实运动惯性及精准节拍。禁止人物漂移、额外肢体、机械重复与CG塑料感。

【参考图硬锁】
继承原图面貌、妆发、体态、服装、配色及原始罗纹与棉布质感。禁止换脸、换装、材质变化。特效仅作用于背景及独立图形层。脸部始终清晰自然，从原图姿态启动。

【视觉艺术】
薄荷绿、奶油白、冰川蓝、柠檬黄与石墨灰。以弹性波形、错位方格、动态取景框、音频频谱及波浪切边为视觉母题。融合Swiss Graphic平面设计、Halftone网点、局部套色印刷及不对称留白。背景随舞步方向反向滑动，图形随鼓点伸缩、翻转与重新排列，人物保持真实全彩摄影质感。

【0–1.5秒｜轻触启动】
人物从原始微笑姿态直接迈出斜向点步，抬手向镜头轻弹指尖，顺势转肩。摄影机快速后撤，再以Fisheye极端透视贴近脸部。人物俏皮挑眉，指尖弹动触发一道薄荷绿色波形横穿背景，原始卧室通过横向匹配剪辑切换为极简图形空间。

【1.5–4秒｜弹性错步】
连续完成脚跟脚尖切换、交叉踏步、侧向并步、交替屈膝与肩部切拍，双臂随重心变化自然交错摆动。摄影机以24mm广角反向横移，保持连续中景，完整呈现舞步及身体协调律动。背景方格随脚步落点依次错位，波形随手臂动作延伸。人物轻微歪头，露出自然笑容，随后快速转向镜头另一侧。

【4–7秒｜空间跳频】
人物以斜向Shuffle步穿过画面，衔接脚跟旋转、反向滑步、半转身与双臂交替画弧。摄影机沿移动方向快速跟拍，突然以Dutch Angle切入倾斜构图，再通过Whip Pan接续转身。背景取景框随动作方向连续移动、放大及翻转。插入眼神、发丝、手势与蝴蝶结的极短特写，利用形状及动作Match Cut返回连续舞蹈镜头。冰川蓝与柠檬黄色块在切分鼓点中交替出现。

【7–10秒｜双拍游戏】
音乐加入密集双步鼓点。人物完成前后换步、侧滑、肩臂交替切拍、躯干转动及快速回撤，手指在不同方向做出俏皮节拍手势。摄影机近距离弧形环绕，突然Snap Zoom至清晰脸部，人物眨眼并轻轻挑眉，随后镜头沿手臂方向迅速拉远。背景频谱与人物动作形成反向节奏，动态画框短暂分割不同景别，再随重拍合并。保持单一实体人物，不产生复制或残影肢体。

【10–12秒｜薄荷爆拍】
音乐进入高潮。快速交叉换步、反向侧滑、肩部双切拍、手臂波浪与利落转身连续衔接。摄影机高速横移、低机位抬升、极端广角及焦距跳切交替出现。薄荷绿波形、石墨灰网格与柠檬黄色块随密集鼓点快速重组。以1–3帧Flash Cut串联表情、手势、脚步与完整舞姿，保留清晰连续的主体动作。最后一次转身顺势带动手臂向镜头方向横扫。

【12–15秒｜擦屏落幕】
背景图形随最后一次横扫迅速收束为纯薄荷绿色，人物动作与音乐节拍保持连续。人物顺势完成回撤并步，微笑直视镜头，翻转手腕，手掌沿水平方向从画面右侧快速扫向左侧，如擦除屏幕般完整覆盖镜头。摄影机配合手势短促横移。13.5秒前完成覆镜，重拍同步切黑，保留短暂电子尾音至结束。不另起静态表演，不突然中断舞蹈。

【摄影与剪辑】
14mm鱼眼、24mm动态广角、35mm跟拍及50mm清晰人像。极端透视、反向跟拍、Snap Zoom、Whip Pan、Dutch Angle与动作匹配剪辑结合。连续中景与高速特写交替，避免过度闪切吞没舞蹈动态。负片、色差及图形闪切仅作用于背景。

【动作物理】
真实重心转换、关节运动、脚步落点及全身协调律动。动作具有明显节奏弹性，发丝、蝴蝶结、罗纹衣料及短裤荷叶边随转体、换步自然摆动、滞后、回弹与回落。不依靠重复原地弹跳填充时长。

【音乐】
146 BPM，UK Garage×Bubblegum House×K-pop。弹性电子低音、双步切分鼓点、清脆拍手、明亮合成器及短促采样音效。编舞、运镜、图形与剪辑精准同步，音乐延续至覆镜完成。原创纯音乐，无演唱、对白、旁白及字幕。
```

### 8.【近期补选】日本小巷手机快照肖像：构图全量化去 AI 味（ChatGPT，heat 84）

- 链接：https://goodcase.ai/en/cases/n0v4ph4n-chatgpt-ai-ba86c8af9b2c
- 模型/日期/反应：ChatGPT（页面标注），@N0v4ph4n，原帖 2026-12-27，heat 84，加权互动 954（赞 219、评论 5、转发 11、收藏 173）。补选理由：日常人像去 AI 味靠参数的范本。
- 结果描述：3:4 竖版朋友随手拍——浅绿无袖高领针织上衣+灰色铅笔裙，日本住宅小巷，亮阴天，脸与织物清晰、背景轻微手机人像虚化，像真人相册里的日常照而非棚拍。
- 为什么值得抄：构图全部量化（32mm 等效、俯角 10°、眼睛在画面上四分之一、肩宽占幅 60%、头倾 14°、裙子占底部六分之一），织物段写针织罗纹受力疏密变化，负面词专打「完美对称/棚拍光/HDR/塑料皮肤」。
- 他的用法：daily-assets 日常人像、短剧角色生活照定妆：换服装与场景保留量化构图段和负面词段，Qwen-Image/GPT Image 均可套。
- 提示词原文：

```text
ChatGPT prompt Smartphone Snapshot:

Vertical 3:4 everyday smartphone snapshot taken by a friend on a quiet narrow residential lane in Japan under bright cloud cover. A beautiful 27-year-old Japanese woman faces the camera with a tiny forward lean. Rear phone camera 32mm equivalent a little above eye level looking down 10 degrees. Show the entire small hair bun with a forehead-height gap of background above it. Eyes one quarter down the frame, face just right of center, shoulders about 60 percent of frame width. Gray skirt visible in bottom sixth. Head tilted gently clockwise 14 degrees, crown toward image right, chin left.

Petite elegant elongated oval face, softly tapered jaw and small rounded chin, large luminous dark brown open almond eyes with defined eyelid folds and clear catchlights, delicate eyeliner, curled lashes, straight soft brown brows, slim refined nose. Rosy pink blush, fresh everyday makeup, glossy coral lips just parted in a gentle smile showing a sliver of teeth. Looking directly into lens. Fair skin, fine pores and slight natural variation in tone preserved with subtle smartphone beauty smoothing. Chestnut hair swept neatly back into a small bun behind crown, fine airy bangs brushing brows and two short curved locks hugging cheeks, a few flyaways.

Relaxed narrow shoulders, slender arms, petite frame with a very full naturally rounded bust with substantial projection and soft lower fullness nearly as wide as her shoulders. Her raised left arm lifts that shoulder very slightly, creating subtle differences in the height and curvature of the two sides. High-waisted heather gray pencil skirt comes up very close to the lower bust contour, leaving just a sliver of green at the waist. Top neatly tucked in. Her left hand on image right rests gently a palm width below collar, relaxed fingertips lightly dimpling the cloth, glossy burgundy nails and one faceted clear nail gem. Other arm down.

Fitted opaque fresh light apple green sleeveless fine-gauge knit top, distinctly green with a hint of yellow, medium saturation. Soft loosely folded turtleneck with uneven folds. Hairline burgundy scalloped straps barely visible at armholes. Tiny vertical knitted ribs visible as fine threads even in the stretched areas. The ribs spread and softly fan out under tension, become denser at the sides. A couple of short diagonal pulls at one armhole. Slight variations in surface relief and diffuse shadows across the fabric. Cloth softly bridges the center and falls toward the tucked waistband in a short, gently sloping uneven transition, with only one small pucker near a side seam. Matte soft yarn.

Off-white stucco wall on left, tiny cluster of red flowers and dry leaves bottom left. Dark asphalt with cropped white Japanese road markings on right, concrete driveways, subdued nearby houses and utility poles. Gentle smartphone portrait blur across the wall and street, face and fabric in focus. Soft natural daylight with a faint warm bounce on cheeks, neutral automatic white balance, mild phone sharpening and delicate grain in shadows, informal personal photo.

NEGATIVE PROMPT: thick sweater, coarse ribbing, painted texture, rigid molded fabric, perfect bilateral symmetry, horizontal shelf shadow, horizontal bands of wrinkles, bunched waist, yellow sweater, washed out mint, sheer fabric, cleavage, plastic skin, heavy makeup, squinting, wide grin, cropped hair, fisheye, extreme overhead view, malformed hands, extra digits, HDR, studio lighting, CGI, watermark, text overlay.
```

### 9.【近期补选】春联商品图换背景再图生视频：文字逐项锁死、运动只给背景（Seedance/即梦，heat 78）

- 链接：https://goodcase.ai/cases/seedance-af4165d2ff35
- 模型/日期/反应：Seedance / 即梦，@RachidSettas，原帖 2026-12-30，heat 78，加权互动 598。补选理由：少有的中文商品图锁定案例，文字不漂移写法可直接用于海报和道具。
- 结果描述：中央红金春联文字不变，背景换成灯笼庭院；视频版只有慢推、灯笼轻晃和远处烟花。
- 为什么值得抄：把「文字、字体、颜色、尺寸、排版、位置」逐项锁死，运动只分配给背景。
- 他的用法：短剧里的合同、门牌、手机界面、婚书先出静帧，再用第二条只动背景；daily-assets 节日主题可批量换背景。
- 提示词原文（三条）：

```text
根据我上传的春联商品参考图，严格保留春联的文字、字体、颜色、尺寸及排版，将背景更换为充满春节氛围的传统中式庭院，搭配红灯笼、暖色自然光、梅花和喜庆装饰。春联位于画面中央，文字清晰醒目，具有浓厚的春节气息，9:16竖屏构图，不添加额外文字，不改变商品实际外观。
```

```text
保持画面中央的春联及所有文字完全不变，镜头缓慢向前推进，背景灯笼随微风轻轻摇晃，远处烟花缓慢绽放，营造喜庆祥和的春节氛围。画面稳定，不改变春联字体、文字和位置，9:16竖屏，7秒。
```

```text
请围绕传统春节春联，为我生成30条适合视频号中老年受众观看的短视频带货文案。分别针对家有学生、退休老人、经商家庭、新婚夫妻、乔迁新居等不同人群，突出春联的传统文化寓意和新年祝福。语言简单亲切，每条30至60字，适合直接配音，不使用恐吓、迷信功效承诺或虚假宣传。
```

### 10.【近期补选】黄蜂钻入地洞、镜头跟进纸巢：四行箭头写完镜头路径（Seedance 2.6，heat 68）

- 链接：https://goodcase.ai/cases/tolik12308-seedance-2-6-ai-954312ce7111
- 模型/日期/反应：Seedance 2.6，@tolik12308，原帖 2026-12-28，heat 68，加权互动 539。补选理由：极简提示词跑出空间揭示镜头，路径写法可迁移。
- 结果描述：镜头跟着黄蜂钻进地面小洞，穿过暗隧道后进入巨大纸巢，幼虫在蜂房里发光。
- 为什么值得抄：四行箭头就是完整镜头路径：落点→钻入→空间展开→内部奇观；声音只留环境声。
- 他的用法：daily-assets 微观主题、AgentScape 场景揭示都可套；换成蚂蚁进蚁穴、无人机钻进废墟、镜头穿过钥匙孔进房间。
- 提示词原文：

```text
HOLY SH*T. A WASP FLEW INTO A HOLE IN THE GROUND AND THE CAMERA FOLLOWED HER INTO THE NEST

THANKS TO A PROMPT FROM PICSART

One tiny hole in the dirt. What is inside is not what you expect.

-> A wasp lands beside a small burrow in the forest floor

-> The camera dives into the dark tunnel behind her

-> The tunnel opens into a huge paper nest with hundreds of cells

-> Larvae glow inside the honeycomb while the wasps crawl all around

Natural sound only: buzzing, wings and the hum of the nest. No music, no voiceover.

Made in Seedance 2.6 in Picsart, copy these steps as your prompt

Try it here: https://t.co/SUycoDvJti

Everyone will be making this one soon. Would you go down the hole?
```

## 第二部分：视频创作学习 10 个

去重说明：已对照 2026-12-18 至 2027-01-01 全部 150 条，以下 10 条 30 天内未出现；优先补了三项未覆盖（真实广告片头逐帧、ACE 编曲结构、留存与封面点击联动）。构成：与项目直接相关 5 条（1、2、5、8、10）、描述训练 1 条（5）、15 分钟小练习 1 条（6）。

### 1. VACE 逐帧强度衰减 per-frame strength list（ComfyUI/Wan）— AI 生成，挂短剧续接

- 一手链接：https://comfy.icu/extension/drozbay__ComfyUI-WanVaceAdvanced （ComfyUI-WanVaceAdvanced 节点包文档，已打开原文核实）
- 它长什么样：上一条片段的尾巴和新片段的开头重叠几帧，画面不跳、不闪，人物动作像没断过；越往后生成越自由，不再被控制视频绑死。
- 机制与参数：原生 `WanVaceToVideo` 只有一个总强度，参考图和控制视频同强弱；这个节点包把 `vace_strength`（控制强度）和 `vace_ref_strength`（参考强度）拆开，还能给强度喂一个浮点列表做逐帧控制。注意列表按 latent 帧计，一个值管 4 个实际帧。官方示例：`[1.0, 1.0, 1.0, 0.5, ...]` = 前 9 帧强度 1.0、其余 40 帧 0.5，专为续接重叠帧设计。需先 patch 模型（V2 节点连 model 输入自动 patch，或单独用 `VaceAdvancedModelPatch`）；Phantom 嵌入时 CFG 必须 >1.0，1.5–3.5 较好。
- 怎么下指令：续接配方——重叠段强度列表前 3 个 latent 帧填 1.0，之后降到 0.5；`vace_ref_strength` 保持 1.0 锁脸。用 rgthree `Power Puter` 或 Kijai `String to Float List` 把列表喂进强度口。
- 用在哪/别用在哪：短剧 H3 片段之间硬切跳变时，用 Wan VACE 做续接桥；别拿它替代首尾帧（FL2VA 管的是起止姿态，这个管的是控制力随时间的衰减）。与他项目：顾总/沈清晚分镜图→图生视频的片段衔接，除了 xfade 又多一条生成式续接路线。
- 思考一句：控制力做成时间函数，等于把「听话程度」从开关变成了旋钮——续接要的是开头听话、后面放手。

### 2. ACE 分段配器密度编排 arrangement density per section（ACE-Step）— 声音/纯 AI MV，挂项目

- 一手链接：https://github.com/calesthio/generative-media-skills/blob/HEAD/skills/providers/music-generation/ace-step/SKILL.md （2026-07-10 对照官方仓库/模型卡核实过的 ACE-Step 指南）
- 它长什么样：一首 BGM 开头只有稀疏垫底音，主题进来加钢琴和轻脉冲，高潮段弦乐叠上、和声变亮，结尾干净收尾能循环——听感是「乐器一件件进场」，不是全程满编。
- 机制与参数：12-26 讲的是结构标签本身，这条讲标签后面加的配器修饰词：每个段落标签写成 `[段落 - 配器/密度]`，模型按段落换编排。纯器乐示例原文：`[Intro - sparse pads]` → `[Main Theme - warm piano and soft pulse]` → `[Lift - added strings, brighter harmony]` → `[Outro - clean loopable tail]`。修饰词保持简短（`[Chorus - anthemic]` 可以，堆五个形容词不行，复杂风格描述放 caption 不放标签）；每行歌词 6–10 音节、副歌逐字重复锁旋律。
- 怎么下指令：短剧 30 秒 BGM 直接抄骨架改乐器：`[Intro - sparse piano]` `[Main Theme - piano and soft strings]` `[Lift - added cello, brighter]` `[Outro - clean loopable tail]`，caption 写 `instrumental, sparse arrangement, leave space for voiceover`。
- 用在哪/别用在哪：ACE 给短剧/MV 做 BGM 时控制情绪曲线；别指望它精确到秒级卡点（元数据只是指导不是硬网格）。与他项目：ACE Music BGM + LLM 代码 MV 的段落对齐，段落标签就是画面切换表。
- 思考一句：编曲的本质是密度的时间分配，标签修饰词就是把这张分配表写给模型看。

### 3. 静止镜头高切率 static locked-off rapid cutting（Cuttable 广告逐帧拆解）— 案例拆解/广告片头

- 一手链接：https://klipkanvas.com/knowledge-base/en/shot-breakdown/cuttable-brand-film-curiosity-spike （已打开原文；该广告为 2026-03-28 抓取的 Facebook 公开投放，6.2 秒）
- 它长什么样：俯拍昏暗凌乱的复古办公室，西装男人们抱头坐在堆满文件的桌前。镜头一次都不动，全靠切：0.0–1.8s 全景立问题，1.8–3.5s 同机位叠三个白色问题圆圈，3.5–4.2s 切到明亮现代办公室+齐胸高文件塔（0.7s），4.2–5.1s 切回昏暗办公室，5.1–6.0s 同画面中央落白色圆形 logo。5 切/6 秒，平均每镜约 1.2 秒。
- 机制与参数：开场第一帧只给残句「You」（0.0–1.2s 的 curiosity spike 段），指代不明逼观众等下文；节奏靠切点密度（2.5 切/beat）不靠运镜，省掉运镜生成成本；明暗两间办公室的对照就是论点本身，logo 最后压在抱头男人头顶正中。
- 怎么下指令：给 AI/剪辑师的配方句——「全片固定机位不运镜，5 个镜头共 6 秒，单镜 0.7–1.8 秒，第一帧只出现一个未说完的词，最后一镜在原画面中央落 logo」。
- 用在哪/别用在哪：短剧每集前 3 秒钩子、daily-assets 产品类短片；别用在需要情绪沉浸的长镜头段落。与他项目：H3 生成静止镜头最稳、崩坏率最低，这种「不动镜头只靠切」的结构正好绕开 AI 运镜的弱项。
- 思考一句：切率本身就是节奏乐器——镜头不动时，观众的注意力全被切点牵着走。

### 4. 点击×留存四象限 CTR × average view duration（YouTube 数据联动读法）— 平台发布

- 一手链接：https://topfluencers.co/blog/youtube-analytics-metrics-explained （定义均引 YouTube Help Center，2026-10-16 抓取核对）
- 它长什么样：不是画面技巧，是看数据后台的姿势：封面点击率（impressions CTR）和平均观看时长（AVD）摆在一起读，四个组合四种病。
- 机制与参数：曝光只计缩略图显示 >1 秒且可见 ≥50% 的；YouTube 唯一公布的 CTR 基准是「一半频道在 2%–10%」。联动判读：CTR 高+AVD 低 = 封面标题 oversell、点进来就走，YouTube 明确把这定义为 clickbait 信号，曝光反而会被压；CTR 低+AVD 高 = 内容留得住人但包装没人点，只改封面标题不动正片；双低先修前 30 秒再谈封面；双高才值得做续集。另注意 2026-08-24 起 view 从第一帧计，比较时看 engaged views。
- 怎么下指令：复盘句式——「这条 CTR 高于我近 10 条中位数、AVD 低于中位数，判定包装过度承诺，下一条封面承诺降一档、正片前 5 秒兑现封面画面」。
- 用在哪/别用在哪：短剧发 YouTube/竖屏平台后决定改封面还是改开头；别单看 CTR 换封面（小样本 CTR 波动大，YouTube 建议攒够曝光再判）。与他项目：12-28 学了留存曲线、12-31 学了首帧=封面，这条把两者接成闭环。
- 思考一句：CTR 是承诺、AVD 是兑现，平台奖励的是两者之差最小的人。

### 5. 头顶空间与视线空间 headroom & look room — 镜头语言（描述训练，挂短剧）

- 一手链接：https://www.apovedam.com/en/free-video-editing-course/composition-for-video.html
- 它长什么样：人物头顶到画框上沿留一小段空，眼睛落在画面上三分之一线；脸朝右看时，人站在画面左侧，右边留出大片空给视线「看过去」。
- 机制与参数：headroom 太多显得人往下沉、太少像被压扁；特写可以切掉一点头顶反而好看。look room（又叫 nose room）是视线方向的留白，lead room 是运动方向的留白——故意不给留白、把人挤到朝向的那侧边缘，制造压迫感。竖屏 9:16 还要避开底部字幕条和右侧按钮区。
- 怎么下指令：口语「人别顶天、脸前面留点空」→ 专业版「中景，眼睛在上三分线，头顶留白约画面高度 8%，主体置于左三分线、向右看，右侧留 look room，底部 20% 不放脸」。写进 H3 分镜图提示词：`eyes on upper third line, modest headroom, subject on left third looking right with look room`。
- 用在哪/别用在哪：短剧分镜图构图、正反打时两人的视线空间要对位；别用在刻意压迫的反派特写（那时反着来）。与他项目：分镜图阶段定死构图，图生视频才不会把人顶出画框。
- 思考一句：留白不是浪费像素，是给视线和下一步动作预留的跑道。

### 6. 场景编辑检测 Scene Edit Detection（Premiere）— Adobe 后期（小练习）

- 一手链接：https://helpx.adobe.com/premiere/desktop/edit-projects/change-clip-sequence/detect-edit-points-using-scene-edit-detection.html （Adobe 官方帮助，2026-12-02 更新，已打开原文）
- 它长什么样：把一条已经剪好的成片拖上时间线，右键一下，它自动在每个切点处打上剪切/标记，一条长视频瞬间拆回一镜一镜。
- 机制与参数：`Clip > Scene Edit Detection` 三个可多选输出：①在每个检测切点直接切开；②每段生成 subclip 进新 bin；③只打 clip marker 人工复核。注意默认连音频一起切，不想切音频先分离，或事后选中音频 Merge。它只能找回切点，找不回被烘焙进成片的转场和特效。
- 怎么下指令：练习（15 分钟内）：拿自己一条短剧成片，只勾 marker 模式跑一遍，逐个标记核对切点是否落在新镜头第一帧，数一数自己的平均镜头时长。
- 用在哪/别用在哪：拆解别人的广告/MV 学节奏、把旧成片拆开重调色；别指望它识别叠化等软转场（会漏检或误报）。与他项目：配合第 3 条拆广告片头，先机器拆切点再人工逐帧看。
- 思考一句：先让机器数切点，人再判断每个切点为什么在那一帧。

### 7. 深度图选区 Depth Map（DaVinci Resolve Studio）— 传统后期/调色

- 一手链接：https://larryjordan.com/articles/two-killer-new-features-in-davinci-resolve-21-studio-ai-depth-map-and-ai-cinefocus/
- 它长什么样：画面变成黑白图，近处的人是白、远处背景是黑、中间灰度渐变；然后只压暗背景、只给人物提亮，边缘不用手描。
- 机制与参数：DaVinci Neural Engine 从 2D 画面估深度生成 alpha 遮罩（Studio 版专属）。Color 页 Effects 里搜 depth 拖到节点上；`Invert` 反选前后景，`Adjust Map Levels` 后用 `Far Limit` 把背景推到纯白、`Near Limit` 把前景压到纯黑，中间灰就是半强度过渡；调完关掉 `Depth Map Preview` 才生效。01-01 讲的 CineFocus 是拿深度图改焦外虚化，这条是拿它当通用选区做分层调色。
- 怎么下指令：「Color 页加 Depth Map 节点，Invert 选背景，Far/Near Limit 拉开到背景纯白前景纯黑，关 Preview 后 Gain 压 0.85 只暗背景」。
- 用在哪/别用在哪：AI 生成画面前景人物和背景糊在一起时分层拉开；别用在深度关系含糊的画面（镜面、透明物体）会选错层。与他项目：短剧镜头背景太抢戏时，不重生成、后期压背景。
- 思考一句：深度图把「远近」变成可调的选区，等于给平面画面补了一根 Z 轴。

### 8. 混响预延迟 pre-delay（人声/TTS 空间）— 声音，挂短剧配音

- 一手链接：https://www.thesonicsecrets.com/mixing/vocal-reverb/ （2026-09 更新）
- 它长什么样：听感上是「字先到、空间后到」——台词每个字头清楚靠前，身后拖着房间的尾巴；没有预延迟时尾巴和字头糊在一起，人像站在走廊深处说话。
- 机制与参数：pre-delay 是干声与混响尾巴之间的间隔。流行人声 plate 混响 decay 1.2–1.8s、pre-delay 30–60ms；20–60ms 是保字头清晰的通用区间。可按 BPM 同步：一拍毫秒 = 60000÷BPM，120 BPM 时 1/32 音符约 62ms。混响挂 send 100% wet，return 上高通 200–400Hz、低通 6–10kHz 防糊。
- 怎么下指令：TTS 台词配方——「plate reverb，decay 1.4s，pre-delay 40ms，send 混入，return HP 300Hz / LP 7kHz，混响量以静音时觉得少了点为准」。
- 用在哪/别用在哪：短剧 TTS 配音加一点空间感贴合画面房间；别给快节奏对白上长 decay，会拖慢信息。与他项目：12-28 卷积混响讲的是空间匹配，这条补的是时间错位保清晰，两者叠用。
- 思考一句：清晰度靠的不是少加混响，是让干声先跑几十毫秒。

### 9. 先抠像后去溢色 key-then-despill 顺序（FFmpeg 实测）— 特效合成

- 一手链接：https://dev.to/shu_jing_915fa287b22539ad/put-despill-before-chromakey-and-the-green-screen-stops-keying-10ln （含真实绿幕片段逐像素实测数据）
- 它长什么样：顺序对了，人物头发边缘的绿边消失、新背景干净透出；顺序反了，整块绿幕变成灰板留在画面里，怎么调 similarity 都没用。
- 机制与参数：despill 的数学是把 G 通道压到不超过 R、B 的水平（如 `G' = min(G, (R+B)/2)`），它不分前景背景——先 despill，绿幕本身先被压成灰绿色，chromakey 再也找不到要抠的颜色。实测：despill 在前，全透明像素占比从 25.9% 掉到 0.1%；合成后再 despill 则会把新背景的绿色和黄色一起改色（黄条 RGB 235,200,40 变橙）。正确链：chromakey 提 alpha → 只对前景 despill → 合成。
- 怎么下指令：FFmpeg 滤镜链顺序写死 `chromakey=color=0x74FF9B:similarity=0.14,despill=type=green`（色值换成实测幕布色），despill 永远排在 key 之后、合成之前。
- 用在哪/别用在哪：绿幕/纯色背景素材合成、AI 生成纯色背景人物抠图；别在合成完的整帧上跑 despill。与他项目：daily-assets 抠图合成、短剧人物换背景时的边缘绿边处理。
- 思考一句：滤镜顺序就是因果顺序——先消灭证据，再找证据必然失败。

### 10. 着色器统一变量驱动 shader uniforms（Three.js/WebGL）— 纯 AI MV/代码，挂项目

- 一手链接：https://tympanus.net/codrops/2023/12/19/creating-audio-reactive-visuals-with-dynamic-particles-in-three-js/ （Codrops 教程，Coala Music 官网实作拆解）
- 它长什么样：粒子/波形画面随音乐呼吸：低频鼓点一来画面整体胀一下，高频亮时边缘闪烁，静音时几乎停住——画面不是预渲染动画，是每帧按声音现算的。
- 机制与参数：核心是把声音拆成低/中/高频段振幅（归一化 0–1），连同时间一起作为 uniform 变量喂给 shader：`uniform float uTime; uniform float uBass;`，顶点位置按 `sin(x*freq + uTime*speed) * uBass` 位移。BPM 单独检测，节拍间隔 = 60000÷BPM 毫秒，用来对齐脉冲事件。12-27 讲的是 FFT 频段本身，这条讲频段数值怎么进 GPU 变成画面。
- 怎么下指令：给 LLM 的配方句——「Three.js 全屏 shader，uniforms 含 uTime、uBass、uMid、uTreble，每帧从 AnalyserNode 频段均值更新，顶点位移幅度 = uBass，颜色混合系数 = uMid，静音时 uTime 推进速度降到 10%」。
- 用在哪/别用在哪：LLM 代码 MV 的背景层、歌词层下面的氛围层；别拿它当叙事画面主体（它没有语义）。与他项目：ACE 生成 BGM + 代码画面，uniform 接口就是两者之间的合同。
- 思考一句：uniform 是 CPU 和 GPU 之间的最小合同——几个浮点数，就能让画面听懂音乐。
