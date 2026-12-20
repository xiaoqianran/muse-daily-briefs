# 每日提示词精选 · 2026-12-20

今天只有 1 条够格，不凑数。主来源增量核查（截至北京时间 2026-12-20 12:24）：LearnPrompt/awesome-seedance 今晨 06:04 同步 1171→1173 条（+2），其中 1 条淘汰（见文末）；ZeroLu/awesome-minimax-h3 今日 11:50 的推送仍只是改 README 时间戳一行，无新案例，其「日更」继续是假日更；RaphaelAI-OpenLab/awesome-gpt-image-2.6-prompts 自昨晨 921→963 条（+42，今晨 07:01 同步），但库内无任何反应数、无法二次验反应，按硬门槛不入选；freestylefly/awesome-gpt-image-2 停在 2026-12-17 赞助商提交、BaYue-SYJ/shuixian-prompts 停在 2026-12-16、YouMind-OpenLab 两库仍停在 2026-11-28，均无新增。

## 1. 三台监控接力拍圣诞老人「送货上门」：用机位切换代替剪辑叙事

- 作品：https://goodcase.ai/cases/just-sharon7-seedance-2-5-ai-74471cd2e501 （原帖 https://x.com/Just_sharon7/status/2133776856663154693 ，作者 @Just_sharon7）
- 模型/版本：Seedance 2.5（原帖注明在 @FishCreativeHQ 上生成）
- 日期与反应：原帖 2026-12-18 04:10 UTC（北京时间 2026-12-18 12:10），heat 70、加权互动 495（goodcase 口径，原帖评论 61、转发 18）；2026-12-20 今晨才被 LearnPrompt 同步收录，所以今天推。
- 结果描述：11 秒、3 个监控镜头。屋顶俯拍监控里，圣诞老人抱着金发女子、把她双脚朝下塞进砖烟囱，严肃地低头确认；切电梯鱼眼监控，电梯门开、他抱着同一女子走出来，放下她后发现摄像头、径直走来用白手套捂住镜头；再切酒店走廊监控，他抱着她快步到公寓门外、轻轻放下站稳，完成「特别配送」。全程固定机位、数字噪点、广角畸变，没有任何电影式运镜。
- 为什么值得抄：①「监控接力」是天然的分镜合法化装置——每个镜头换一台摄像头，场景跳切不需要转场解释，观众自动脑补中间过程，这正是 AI 视频最怕的连续性问题被叙事形式吃掉；②捂镜头那一下是全片唯一的「破第四面墙」笑点，且只用一个动作完成，不靠台词，11 秒里塞进一个记忆点；③一致性靠极简锚点：同一女子只锁「香槟金缎面吊带裙+高跟鞋」、圣诞老人只锁红天鹅绒套装+白手套，服装色块在低清监控画质下反而更稳；④Visual details 段把「不要什么」写全：no cartoon physics / no cinematic camera movements / no text or watermarks，防的是模型往电影感跑偏。
- 你的用法：短剧可直接套「监控接力」做一集番外或预告——比如顾总深夜抱着睡着的沈清晚回办公室，三台监控依次拍到大堂、电梯（他发现镜头、伸手捂住）、办公室门口放下盖大衣，呼应 p007《加班的夜宵》；只需把 Santa 换成深藏青三件套的顾总、女子换成麻花辫米白的沈清晚，场景换成公司大堂/电梯/走廊，时长仍按 0–3 / 3–7 / 7–11 切。H3 上跑的优势是这条几乎无台词、音效只有铃声/脚步/电梯提示音，正好避开 H3 原片含混人声的老问题，建议音效全走后期、画面提示词保留 no cinematic camera movements。daily-assets 可把「CCTV 监控喜剧」单独立主题，LOOK 锚就是 authentic surveillance footage + subtle digital noise + wide-angle lens distortion 三件套。

完整提示词原文：

```text
Someone asked Santa for a girlfriend this Christmas.

Seedance 2.5 on @FishCreativeHQ 

prompt

Style: Photorealistic CCTV footage, Christmas comedy, realistic movement.

Create a hilarious, realistic Christmas video captured through three different security cameras at night.

Scene 1 — Rooftop (0–3 seconds)

A traditional Santa Claus wearing a red velvet suit, white gloves, black boots and a fluffy white beard is standing on a dark tiled rooftop carrying a beautiful adult blonde woman in his arms. She is wearing an elegant champagne-gold satin slip dress with spaghetti straps, a draped neckline and delicate high heels.

Santa carefully lowers her feet-first into a brick chimney until she completely disappears inside. He looks down the chimney with a completely serious expression. Fixed overhead security camera angle.

Scene 2 — Elevator (3–7 seconds)

A fisheye security camera captures an elevator opening. Santa unexpectedly walks out carrying the same woman in his arms. He gently puts her down, suddenly notices the security camera, walks directly towards it and covers the lens with his white-gloved hand.

Scene 3 — Special Delivery (7–11 seconds)

Cut to a warm, luxurious hotel corridor captured through another security camera. Santa walks briskly towards an apartment door carrying the same woman. He gently places her on her feet outside the door, completing his special Christmas delivery.

Visual details: Authentic surveillance footage, subtle digital noise, wide-angle lens distortion, realistic gravity, natural fabric movement, consistent facial identity, believable body movements, spontaneous comedy, no cartoon physics, no cinematic camera movements, no text or watermarks.

Suggested audio: Christmas bells, footsteps, elevator chime, fabric rustling and playful festive background music.
```

## 今日淘汰（不入选，但说明去向）

- 微型女仆攀梯为女子扣高跟鞋（@Just_sharon7，原帖 2026-12-18 02:56 UTC，heat 73、加权互动 538）：LearnPrompt 今日另一条新增，反应够，但收录的 promptFull 只有末尾一串负面词（No vulgar styling, no revealing dress…no watermark），正文提示词在摘要里被截断、goodcase 页面上也只有这串负面词，拿不到可复现的完整原文，按「拿不到原文直接淘汰」处理。https://goodcase.ai/cases/seedance-2-5-no-vulgar-styling-no-revealing-dress-no-suggestive-poses-no-exaggerated-body-bd6fddddeafb
