# 每日提示词精选 · 2026-12-21

今日只入选 1 条——够格的就这一条，不凑数。主来源 LearnPrompt/awesome-seedance 今日 06:04 CST 同步 1173→1175（+2），其中确认的新增高反应案例是下面这条 Seedance 2.6（原帖 12-19、heat 99，是近一周全库最高档）；另一条增量从公开数据里确认不了是哪条，不硬凑。其余来源今日无够格新增，核查结果在文末。

---

## 1. 哥特夜店舞池里的一镜到底对话戏——8 图 + 2 视频参考的「权威分工」写法

**① 链接 / 模型 / 日期 / 反应**
- 案例页：https://goodcase.ai/cases/seedance-2-6-hugo-eases-in-beside-drina-on-the-dance-floor-b4b0e072d6a8
- 原帖：https://x.com/PJaccetturo/status/2134308450759024821 （@PJaccetturo，2026-12-19 15:22 UTC）
- 模型：Seedance 2.6（作者自述花了 $19.5k+ 做 5 分钟暗黑巫师短片，这是其中一个镜头；「If Harry Potter met John Wick」）
- 真实反应：heat 99 / 加权互动 9318——这是 goodcase 全库 1175 条里 heat 最高档（99），加权互动是昨天入选案例（495）的约 19 倍。
- 收录：LearnPrompt/awesome-seedance 2026-12-21 同步新增（1173→1175）。

**② 完整提示词原文（节录核心段，全文 16,955 字符，完整版在案例页 promptFull）**

开头先交代镜头任务和上一版的毛病，再给「lightly edited」后的正式提示词。核心是给每张参考图/视频只派一个职责、并明说不许拿什么：

```text
Hugo eases in beside Drina on the dance floor. It's a dialogue scene, and the whole floor has to keep moving around them.

Evan's note on an earlier version was that Drina was static.

Here's the prompt (lightly edited):

@image1 is two things: the exact start frame for the shot, first frame only, and the environment authority for the dance floor: a long-lens medium wide through the packed dance floor of a gothic cathedral turned underground nightclub, soft dark bodies filling the near left and near right of the frame, Drina standing on the right third in the thick of the crowd, pale hair with a wispy fringe, the long dark coat, the crowd dancing all around and behind her, the stage glowing far behind her between the pillars, white beams cutting down through the haze.

@image2 is the environment authority for the deck at the end of the shot, seen far across the hall beyond Hugo and Drina: the view from the dance floor up to His Lordship's private upper deck on the side wall of the nave... Take the place and the people from it. Not a start frame.

@image3 is the character authority for DRINA, her face exactly as she is in @image1: a real young woman with a soft heart-shaped face, high cheekbones and a narrow chin, wide-set green eyes under heavy lids... Appearance and wardrobe only. Its light never reaches her. Not a start frame.

@image4 is the authority for DRINA's earrings only: each a slender snake of dark oxidised silver on a plain thin wire hook... never a big green stone. Not a start frame.

@image5 is the character authority for HUGO... Appearance and wardrobe only. Its light never reaches him. Not a start frame.

@image6 is the character authority for HIS LORDSHIP, seen only small and far away on the upper deck... He is the figure in the high-collared coat at the middle of the rail in @image2. Appearance only. Its studio light never reaches him. Not a start frame.

@image7 is the character authority for the YOUNG MARKED... Appearance only. Its studio light never reaches him. Not a start frame.

@image8 is the wardrobe and face authority for the club crowd: gothic ravers in black lace, fishnet, mesh, leather and latex, each with one pop of colour... Each person on this sheet is a separate dancer scattered through the packed crowd, dancing hard on their own. Its studio light never reaches them. Not a start frame.

@video1 is the VOICE of DRINA: a low, smoky alto, cut-glass old-money English. Use its voice for every word she speaks, her lips in sync with every word. Take only its sound, never its picture, its framing or its movement.

@video2 is the VOICE of HUGO: a low, quiet, gravelly voice with a breathy rasp, plain southern English... Take only its sound, never its picture, its framing or its movement.

WHO SPEAKS AND WHEN: Two people speak, in English, each line spoken once, low and close, clear over the noise of the crowd. The lines come quickly, one on the heels of the next, like a real hushed conversation, with no long gaps between them... At about 3s, HUGO: "You know..." then a quick breath and a glance round before he goes straight on: "...looking around... all I see is a bunch of people who've tried to kill me." Then a short beat: he lets it sit, swallows and turns to look at her, and only then, at about 7.5s, HUGO, slowly and quietly, each word given its weight, a real question: "Why'm I really here?" Drina does not answer straight away: for a long breath she turns to him and studies his face... and only then, at about 9.5s, DRINA, crisp and businesslike, leaning in, her eyes on his, each word clipped and certain, "Mirage" said "mi-RAHZH": "To track Mirage." At about 12.5s, as the camera swings round them, DRINA: "Watch." Nobody else speaks.
```

后面还有 Scene context（两人各自的心理状态）、Tech spec（一镜到底 Steadicam、21:9、光只来自实景灯、画面 2/3 是黑、主角只吃逆光轮廓光、群演全程跳舞不停）、SHOT 0s–18s 逐秒动作与运镜、Sound design（现场声、无音乐）四段，全文见案例页。

**③ 结果描述（不点链接也能判断）**
18 秒一镜到底：哥特大教堂改的地下夜店，舞池挤满跳舞的人，白光束和绿色激光在雾里扫。女主 Drina 站在人群右侧三分之一处，男主 Hugo 从她身后人群里侧身挤进来、绕到她身前，两人压低声音对话（「环顾四周……我只看到一群想杀我的人」「我到底为什么在这儿？」「追踪 Mirage」「看」），她把他拉进慢舞作掩护，镜头绕两人半圈后低机位越过 Hugo 肩膀，焦点从两人拉到远处高墙上的私人看台——大反派正把手按在一个少年肩上往下压。群演全程在跳、没人停，画面大部分是黑，只有实景灯在雾里切。

**④ 为什么值得抄（具体招数）**
- **参考素材的「权威分工 + 否定句」**：8 张图各管一件事（首帧+舞池环境 / 终点看台环境 / 女主脸与服装 / 只管耳环 / 男主 / 远景反派 / 远景少年 / 群演服装脸），每张后面都跟一句否定——`Not a start frame.`、`Its light never reaches her.`（参考图的光不许带进来）。这正是多参考一致性最容易翻车的两处：模型把角色图当首帧、把棚拍光带进夜景。连耳环都单独给一张图并写 `never a big green stone`，是把「小道具被模型放大」这个具体失败模式提前堵死。
- **声音参考只取声**：`@video1 is the VOICE of DRINA... Take only its sound, never its picture, its framing or its movement.`——用视频锁声线+口型同步，同时明令不许继承画面。这对你 H3 原生音频是直接可搬的句式。
- **对白写成带秒数和表演节拍的因果链**：不是列台词，而是 3s / 7.5s / 9.5s / 12.5s 四个时间点，每句前写清呼吸、吞咽、转头、停顿（`she lets it sit, swallows and turns to look at her, and only then`），并先声明总规则 `each line spoken once... no long gaps`。对话戏的「活人感」全在这。
- **上一版毛病写进提示词开头**：`Evan's note on an earlier version was that Drina was static.` 然后 Tech spec 里用一整段给 Drina/Hugo 写持续小动作（手指搓袖口、眼神扫房间、拽领子、摸后颈）——静态角色的解法不是加「dynamic」，是给每个人一份不停的小动作清单，群演同理（`every person on the floor dances hard the whole time`）。
- **光的规定可量化**：`two thirds of every frame is black`、`no light ever stays on for more than a moment`、主角光只从身后来越肩、朝镜头一侧留在深影里。夜景不糊成灰，靠的是这种比例+方向的硬规定，不是「cinematic lighting」。

**⑤ 你的用法**
- **短剧（顾总/沈清晚）**：这套分工直接对应你的定版锚点流程——锚点图当 `@image3 character authority... Appearance and wardrobe only. Its light never reaches her. Not a start frame.`，分镜图当 `@image1 exact start frame, first frame only`，两句话就把「锚点图的棚光污染夜戏」和「分镜被当角色图」两个坑分开。顾总声线（Deliberate Pillar 的参考音频/视频）套 `@video is the VOICE of... Take only its sound`。
- **H3 镜头**：H3 Ref2VA 支持多图参考，这个「一图一职责+否定句」模板就是为它准备的；18 秒一镜可拆成你现有的约 10 秒一段，保留 WHO SPEAKS AND WHEN 的秒数节拍写法，把台词换成中文并声明语言。注意你 12-08 的教训：原片自带含混人声——这里作者反其道用声音参考锁真声线+`No music`+现场声清单，如果你走 H3 原生音频，这段 Sound design 的写法（只列现场声源、明说无音乐）值得整段借；如果继续舍弃原片音频只留配音轨，就只借画面部分。
- **改哪几个词**：把 gothic cathedral nightclub 换成你的场景（凌晨会议室/便利店/雨夜大堂），`two thirds of every frame is black` 按竖屏短剧改成具体的明暗比例，群演段换成办公室同事/路人各自的小动作清单即可，骨架不用动。

---

## 今日来源核查（没入选的为什么没入选）

- **LearnPrompt/awesome-seedance**：今日同步 1173→1175（+2），入选上条；另一条增量公开数据确认不了，不凑。
- **RaphaelAI-OpenLab/awesome-gpt-image-2.6-prompts**：今日 07:34 CST 同步 963→973（+10），仍无反应数可验，按既定规则不入选。
- **ZeroLu/awesome-minimax-h3**：README 时间戳停在 2026-12-20 03:50，未见今日新案例——假日更继续。
- **freestylefly/awesome-gpt-image-2**：停在 2026-12-17（赞助商提交），无新案例。
- **BaYue-SYJ/shuixian-prompts**：未见新增证据（上次确认停在 2026-12-16）。
- **YouMind-OpenLab 各库**：仍停在 2026-11-28。
- LiblibAI / Civitai：按 12-17 试跑结论降为辅助，今日未检出反应达标且提示词公开的作品。
