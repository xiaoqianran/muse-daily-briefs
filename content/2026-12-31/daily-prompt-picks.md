# 每日提示词精选 · 2026-12-31

今天只选 2 条够格的，不凑数。主增量来自 goodcase.ai 12-30 收录（LearnPrompt/awesome-seedance 同步 1204→1207 条）；其中食堂奶油恶作剧一条（Seedance 2.5，原帖 2026-12-28）页面未标注作者与反应数、且是通用恶作剧分镜模板，淘汰。其余来源无新增：ZeroLu/awesome-minimax-h3 时间戳 2026-12-30 仍原 7 条；RaphaelAI 停 2026-12-25 同步 1085 条且无反应数；freestylefly 停 2026-12-17；shuixian 停 2026-12-16；YouMind 停 2026-11-28。

## 1. 先生成白色动作骨架，再换人：三步锁动作+锁身份（健身房镜面摆拍）

- **作品链接**：https://goodcase.ai/en/cases/gpt-image-2-6-generate-a-silent-3d-motion-capture-animation-performing-the-following-movemen-39e1e7ce8187
- **模型/版本**：GPT Image 2.6 出角色转面图 + Muse Video 2 做动作替换（页面标注 Recommended models: GPT Image 2.6 / Muse；第一步动作骨架的生成模型原帖未在提示词里写明）
- **日期与反应**：原帖 2026-12-28，goodcase 12-30 收录；作者 @simonecanciello；replies 21 / reposts 38（heat 页面未标注）
- **结果描述**：成片是健身房镜面前的真人摆拍视频（上身裸露的男人与金发女子对镜摆姿势）。做法不是直接文生视频，而是先让模型生成一段无脸、无衣、无纹理的白色人体模型动作动画当「动作骨架」，再生成角色六视图转面图，最后把骨架视频+转面图+地点一起喂给视频模型，要求逐帧 1:1 复刻动作、只换身份。作者原帖称这套流程做 AI 网红「one-shot、约 $0.37、无失败生成」——这是作者自述，未独立验证。

**完整提示词原文（三步照抄）：**

```
“Generate a silent 3D motion capture animation performing the following movements:

{motion}

Use smooth, featureless humanoid mannequins with natural human proportions, blank oval heads and continuous matte white surfaces. No faces, hair, clothing, textures or visible joints.

High-quality monochromatic 3D clay render. Empty seamless neutral gray cyclorama, soft diffused studio lighting, subtle ambient occlusion and realistic contact shadows.

Preserve realistic biomechanics, natural weight transfer, precise finger articulation, acceleration, balance and follow-through.

Full-body framing, vertical 9:16, 720p, 30fps.

No props, text, grids, tracking markers, skeleton overlays or UI. The result must look like a professional 3D motion capture preview exported directly from animation software.”

2. create a character sheet using gpt image 2.6 & this prompt:

“Character turnaround sheet of the person from the reference photo, six views: full body front, side and back + super close-up front, side and back. Strictly keep 100% of face, hair, body, clothing and all details from the reference.

Clean gray background, consistent and natural lighting.”

3. send motion skeleton + character sheet + location to muse video 2:

“Replace the white mannequin in {video1} with the character from {image1}.

Use {video1} exclusively for motion, body positioning, gestures, timing, camera movement, perspective and framing. Reproduce every movement 1:1, frame by frame, including subtle weight shifts, head rotations and finger articulation.

Use {image1} exclusively for character identity, facial features, hair, body proportions, clothing and accessories. Maintain perfect visual consistency throughout.

Generate photorealistic footage with natural skin texture, realistic fabric physics, subtle breathing and authentic facial microexpressions.

Environment: {location}

Preserve the exact original motion and camera timing. No additional gestures, identity drift, anatomical distortions, white mannequin surfaces or CGI appearance.”
```

- **为什么值得抄**：核心招是「职责分离」——动作和身份拆成两个参考输入，各自写明 exclusively 只负责什么（exclusively for motion / exclusively for identity），再加一条 No additional gestures 的负约束。直接文生视频时动作、脸、镜头三件事互相污染；这套先用白模把动作和镜头运动「录」下来，换人时模型只需做替换，手指关节、重心转移这类细节在骨架阶段就定死了。另外第一步特意写 No skeleton overlays / tracking markers，要的是干净白模而不是带骨骼线的动捕预览，这点很容易漏。
- **你的用法**：短剧里顾总/沈清晚的难动作镜头（转身、递文件、扶椅背起身这类手部戏）可以先用任意模型跑白模骨架，再用角色锚点图替换；H3 的 Ref2VA 参考视频+参考图输入正好对应 video1/image1 两个槽位，把第三步的 exclusively 分工原样搬过去，只改 {motion} 和 {location}。daily-assets 里做角色动态展示也同理：骨架复用、只换转面图。

## 2. 参考图锁脸 + 海风吹发的生活化肖像（白 T 牛仔裤海滩坐姿）

- **作品链接**：https://goodcase.ai/en/cases/seedance-2-0-create-an-ultra-realistic-high-quality-beach-portrait-using-the-uploaded-refer-4eff40ff972c
- **模型/版本**：Seedance 2.0（页面标注 Recommended models；作品本身是 AI Image）
- **日期与反应**：原帖 2026-12-29，goodcase 12-30 收录；作者 @ZyrenaNoor；replies 11 / reposts 71（heat 页面未标注）
- **结果描述**：竖版 9:16 半身肖像：长黑发女子穿白色修身短袖 T 恤、浅蓝牛仔裤、细金项链，坐在沙滩上身体微前倾、一手轻触头发，看向镜头右侧微笑；海风把长发吹起、几缕发丝横过脸颊，背景是海浪、沙滩、远处绿色海岸线和淡蓝天空，85mm 浅景深虚化。

**完整提示词原文：**

```
Create an ultra-realistic, high-quality beach portrait using the uploaded reference image. Preserve the exact facial identity, facial features, natural skin texture, and hairstyle of the reference person.

A beautiful young woman with long, naturally flowing jet-black hair, wearing a simple white fitted short-sleeve T-shirt, light blue denim jeans, and a delicate gold necklace. She is sitting casually on a sandy beach, leaning slightly forward with one hand gently touching her hair. She has a natural, cheerful smile and is looking slightly towards the right side of the camera.

Her long black hair is flowing dramatically in the ocean breeze, with a few strands naturally crossing her face. Beautiful ocean waves, soft sandy beach, distant green coastline, and a clear pale-blue sky in the background.

Photography style: Professional DSLR photography, candid lifestyle portrait, natural daylight, soft cinematic lighting, realistic skin details, 85mm portrait lens, shallow depth of field, beautifully blurred background, photorealistic, 8K resolution.

Composition: Vertical 9:16 portrait, waist-up framing, natural relaxed pose, realistic proportions.

Important: Keep the reference face 100% consistent. Do not change facial identity, hairstyle, or natural facial expressions. Avoid artificial beauty filters, cartoon effects, or excessive retouching.
```

- **为什么值得抄**：结构是「锁脸三段式」：开头先声明 preserve exact facial identity，中间只写服装/姿势/环境/镜头参数，结尾再用 Important 重复锁脸并加负约束（no beauty filters / no cartoon / no excessive retouching）。值得注意的是它允许发型被风吹乱、发丝过脸——锁的是身份不是发型形状，这正是生活化肖像不显僵的关键；昨天同作者的黑裙黄昏肖像（heat 58）是同一骨架，这条 reposts 71 说明这套写法在社区持续有效。
- **你的用法**：沈清晚的生活化定妆照/日常场景图可以直接套：把服装段换成她的日常装、beach 换成咖啡馆窗边或办公室落地窗，保留开头锁脸句、85mm 浅景深和结尾负约束；Qwen-Image Edit 类参考图编辑同样适用。注意它和你短剧里「瞳孔从上方直视镜头」的顾总眼神规则不冲突——那条管顾总，这条管女主日常图。
