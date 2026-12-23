# README 插画与生成提示词

以下插画由 AIgirls 使用内置图像工具生成，用于 README 展示。人物造型按社区设定演绎。原设作者、上游材料和各版使用条件见对应档案。

封面与八张肖像沿用 ZipZipPipe 的角色造型。其中鲸鱼娘的原型来自上善无形，ZipZipPipe 为她设计了女仆装并加入 DeepSeek 元素。AIgirls 将她重绘为索引肖像、合照成员和舰长换装示例；这些图中的鲸鱼娘衍生内容沿用 CC BY-NC-SA 4.0。 [作者声明](https://www.bilibili.com/video/BV1tE9XBbErS/) · [许可条款](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) · [原型与二次设计署名记录](https://github.com/shuaizenge/ai-girls/blob/0e4d101171fa1ee6034288748343346131cff62c/NOTICE.md)

## 模型娘合照

[README 横幅](./images/aigirls-model-lineup-watercolor.webp)把八位角色排成一列女团合照，每位角色头顶标有对应的英文模型名。角色外观来自八角色肖像，站姿参考用户提供的女团合影。修订版调整了人物腿身比例，以淡蓝紫水彩、手绘栏杆和柔和投影表现舞台。 [可复用的参考图流程](../skills/aigirls/references/reference-images.md)

从左到右依次是 [DeepSeek](../characters/deepseek-whale-girl/README.md)、[GPT](../characters/gpt-dragon-girl/README.md)、[Claude](../characters/claude-girl/README.md)、[Gemini](../characters/gemini-girl/README.md)、[Grok](../characters/grok-girl/README.md)、[Kimi](../characters/kimi-girl/README.md)、[GLM](../characters/glm-fox-girl/README.md)、[Qwen](../characters/qwen-daxiaojie/README.md)。

<details>
<summary>初版合照生成提示词</summary>

```text
Create a new wide landscape anime editorial ensemble photograph illustration for the AIgirls GitHub README, around 2:1 (or wider if necessary to fit the cast). Use reference image 1 as the exact character design reference: the eight anime women from that artwork retain their hairstyles, faces, silhouettes, signature costume palettes and props. Use reference image 2 exclusively for the girl-group formation and photographic set: a SINGLE horizontal shoulder-to-shoulder row, all EIGHT upright standing at the same floor level, some resting an elbow on a common back-wall ballet barre, subtle shifts in weight and head tilt, fashion-editorial natural poses, cool ice-blue studio wall and subtle floor reflection. Their faces and costumes stay anime as in reference 1. Wide frontal camera and full length or near full length, head to boots, equal breathing room across the width, all eight clearly visible as eight individuals. No staircase, no second row, no boxes and no room divisions. Minimal set with soft cool lighting so the reference character outfits are the main interest.
Exact lineup (the reading order of reference 1), LEFT TO RIGHT:
1 DeepSeek — long ocean blue hair and fin-shaped ears, navy dress and white apron, white frilly headband, blue whale tail.
2 GPT — silver-white hair, curled white dragon horns, lilac white layered dress, pale dragon wings and small floating blue orb.
3 Claude — long copper-orange hair and chrysanthemum, white and orange Victorian outfit with dark trim, holding a dark book.
4 Gemini — violet-blue hair and cat ears, bright four-point star jewelry, purple starry outfit.
5 Grok — golden blonde twin tails, tiny gold crown, batwing bows, black and burgundy gothic dress, black-and-gold ornamental prop held low and behind her silhouette.
6 Kimi — pale silver-lavender hair, crescent moon ornament, layered deep navy moon-print dress and white trim.
7 GLM — long pure black hair and broad black fox ears, black and ivory gothic dress, black book held close.
8 Qwen — blue-violet hair and side braid, tilted navy cap, blue and white embroidery and an open folding fan.
TEXT IS REQUIRED: In the clear pale wall space DIRECTLY ABOVE each head, put EXACTLY ONE Roman-letter name, in this exact order and spelling: “DeepSeek” “GPT” “Claude” “Gemini” “Grok” “Kimi” “GLM” “Qwen”. Give the top edge generous margin. The eight names should be dark navy in a crisp bold clean modern sans serif with no label boxes, centered above their actual corresponding faces, generously spaced, small enough to fit but readable at GitHub README width, all on a neat shared baseline. Keep labels clear of ear or horn tips. No other words, no logos or watermark. Exactly 8 labels, 8 people, 1 row.
```

</details>

<details>
<summary>比例与手绘背景修订提示词</summary>

```text
Edit the supplied AIgirls README cover into a new wide 2:1 illustration. Make two focused changes: improve the eight anime adults' body proportions and redraw the environment as a soft 2D anime stage. Preserve all eight distinct character identities, faces, hair, eye colors, costumes and signature accessories, same single-row girl-group formation and the exact eight labels in the same left-to-right order.
1. Bring the bodies from stylized runway elongation to appealing, natural anime fashion proportions. Aim for about 6.5–7 head heights from skull crown to sole (ignore horns, ears and accessories), with a natural waist/hip height and slightly longer readable torsos, visibly less elongated thighs, and normal-sized calves and feet. The inseam should be no more than roughly 45 percent of standing height. Make the boots lower-profile with modest soles, retaining their individual colors. No extreme high waist, stiletto heels, tiny heads or chibi figures. Show everyone head to toe with fully visible independent feet. Keep the faces and headpieces the same relative size or slightly larger for readability, and adjust clothing fall to natural standing poses. Keep the existing group portrait gestures or relax them where needed for believable hands and arms.
2. Repaint the photo-like studio as deliberately flat hand-drawn anime artbook scenery: a continuous soft powder-blue and light lavender wash, light organic watercolor grain, a few faint hand-drawn four-point stars and drifting petal specks, a single simple pale-blue illustrated stage rail behind the group for their leaning gestures, and a matte flat floor with small soft painted contact shadows. No mirrored floor, no steel sheen, no realistic architectural details, no hard lens effects. Quiet pastel background with clean generous space behind the titles and around all faces. Overall visually cohesive with the anime rendering of the characters, not a studio photograph.
Preserve the present characters left to right exactly: DeepSeek (blue whale woman, white apron), GPT (white dragon woman with curled horns and orb), Claude (orange hair and book), Gemini (violet cat ears and star details), Grok (golden twin tails, bat crown and dark ornamental prop), Kimi (silver-lavender hair and crescent), GLM (black fox ears and black book), Qwen (blue braid, angled navy cap and open fan). On a common line right above the corresponding heads, keep the precise text readable in dark navy type: “DeepSeek” “GPT” “Claude” “Gemini” “Grok” “Kimi” “GLM” “Qwen”. Exactly eight names and eight people. No extra text, no logo, no added people.
```

</details>

## 首版八角色肖像

首版八张肖像从同一张八格图导出，人物外观参考用户提供的角色图。当前图鉴共有十二张展示卡。 [模型图鉴](../README.md#模型与模型家族)

<details>
<summary>肖像生成提示词</summary>

```text
Use case: stylized-concept. Create an illustrated catalog preview with EIGHT anime adult woman portraits in an EXACT four-column by two-row contact sheet of EIGHT equal, perfectly aligned cells. Image reference: supplied screenshot for character order, face/hair/palette/badge/accessory motifs only. Create new illustrations in a shared clean manga style. In each cell independently, one never-repeated character, same head-and-waist editorial framing centered at exactly x=12.5%,37.5%,62.5%,87.5% across row and y=25%,75% for rows. Each card has its complementary pale color (muted blues, plum, peach etc), an understated abstract motif, no internal card border, visual padding on all four edges, and no art crossing any grid division. Divider positions exact 25%, 50%, 75% x; exact 50% y. No margins around contact sheet, no gutters, no text, zero names, labels or logos, no lettering or watermark. This sheet will be sliced exactly into eight rectangle thumbnails. High resolution, landscape 3:2 composition. Top row left to right: DeepSeek (blue hair, blue fins and tail, white apron over navy dress, white hairband); GPT (pure silver-white hair, white curved dragon horns, tiny pale dragon wing accents, layered white and lavender dress with small blue magical orb); Claude (copper-orange long hair, chrysanthemum accent, dark brown book, white Victorian-inspired layered dress with burnt orange and black trim); Gemini (purple luminous cat ears, long electric violet hair, playful dark violet magical outfit and four-point stars). Bottom row left to right: Grok (golden-blond twin tails, black batwing bows and gold crown, crimson-black gothic dress); Kimi (silver-lavender wavy hair, navy moon-print dress, moon and cloud motif); GLM (inky black hair and black broad fox ears, black and ivory dress, hugging a dark book); Qwen (blue violet side braid, tilted navy cap, navy-white embroidery and an open folding fan). Every cell shows a unique distinct face, centered with generous safe margins around face and head accessory.
```

</details>

## 混元与 Llama 肖像

角色参考使用蓝色大肥鱼收录的两张 ZipZipPipe 全身立绘。八角色肖像用于对齐取景、线条、底色和上色。两张原画的作品页标为「暂未标注」，作者在 B 站视频简介另有关于再创作的说明。 [混元原立绘](https://xn--pssy23gqgbz2d718b.com/works/hunyuan202610170001.html) · [Llama 原立绘](https://xn--pssy23gqgbz2d718b.com/works/llama202610170001.html) · [作者说明](https://www.bilibili.com/video/BV1bARXBYEZz/)

| 展示卡 | 取自原作的细节 |
| --- | --- |
| [混元](./images/portraits/hunyuan.webp) | 发尾渐蓝的黑长发、红围巾、白毛边黑斗篷与浅蓝内衫。小算盘在腰侧，与企鹅、太极坠饰相邻。 |
| [Llama](./images/portraits/llama.webp) | 羊驼耳、奶白卷发、蓝色无穷符号发夹、带毛球抽绳的宽松连帽卫衣。全身原作还画有羊驼拖鞋。 |

重画时，以两张原立绘分别确定人物、服装、道具位置；按八人肖像的脸部大小画到胯部，分别使用浅蓝和淡紫背景。生成后对照原图核查发夹、领口、腰间道具，并检查两张缩略图的裁切。

## 豆包与 MiMo 肖像

两张图都用内置 imagegen 生成，以 README 图鉴截图中的线条、脸部比例和带纹样的浅色背景为画风参考。

| 展示卡 | 造型依据与改动 |
| --- | --- |
| [豆包大模型 · Seed](./images/portraits/doubao.webp) | 参考中国区 App Store 16.0.0 版公开头像的深棕侧分短发、红围巾和深色上衣。把 3D 头像转绘为 2D 肖像，并补画冬装和蒸包挂件。品牌标识与原头像归相应权利人。 [豆包 App Store 页面](https://apps.apple.com/cn/app/id6459478672) · [16.0.0 版图标](https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/dd/ee/99/ddee9947-4675-c455-22e8-13d699a59d94/AppIcon-0-0-1x_U007epad-0-8-0-sRGB-85-220.png/512x512bb.jpg) · [豆包大模型资料](https://seed.bytedance.com/zh/blog/seed2-1-officially-released-advancing-ai-productivity) |
| [MiMo 兔娘](./images/portraits/mimo.webp) | 参考甶丶的机能款三视图，保留橙白外套、兔耳、橙色挑染与白兔玩偶，改画为同系列的半身构图。来源页标注 CC BY-NC，版本未列明。展示图按署名、非商业方式发布。 [甶丶原设及授权记录](https://xn--pssy23gqgbz2d718b.com/works/mimo202609230002.html) |

<details>
<summary>两张肖像的生成提示词</summary>

**豆包**

```text
Create a single vertical 3:4 anime artbook character card for the AIgirls GitHub README. Image 1 is the fixed gallery style only: crisp refined outlined anime cells with colored cel shadows, intricate but readable clothing details, confident graphite-thin dark colored lines, subtle paper texture and a clear pastel patterned backdrop. Match the camera distance, adult young woman face scale, visible hands and upper-thigh crop from those portraits. Image 2 is the latest public Doubao winter app avatar, the identity reference: straight smooth jet-brown chin-length asymmetrical side-parted bob, its swept hair covering one ear, soft warm dark-brown eyes, strong simple brows, small gentle recognizable smile, wrapped warm vermilion knit scarf and plain charcoal top, pale sky blue around her. Turn that 3D avatar identity into beautiful original 2D anime line art, preserving silhouette and normal human ears. Invent a practical contemporary layered charcoal winter coat with subtle dark stitching and a white neckline, deep red scarf fitting closely with one trailing end. One relaxed hand near scarf, other holds a small understated steamed-bun enamel charm on the bag strap at waist. Background: icy pastel blue with quiet thin curving vapor motifs, delicately printed like the other existing portrait cards. Keep face distinctly dark-haired and short-haired, centered and readable at 155px. Leave breathing room on top then crop at upper thighs. No circle crop, no text, logos, watermark, frames, 3D rendering, hair clips, gold hairpins, braid, hat, headdress, animal ears, long hair, oversized eyes, school uniform, ball gown or hanfu.
```

**MiMo**

```text
Create a single vertical 3:4 portrait card of the MiMo Rabbit Girl from reference image 2, redrawn to sit comfortably in the anime artbook portrait gallery in reference image 1. Reference 1 is for rendering and layout only: crisp colored anime linework, textured but sharp cel shadows, bright clear eyes, high-quality fabric detail, subtle printed pattern over a pastel background, portrait framed from the tips of her accessories to upper thighs, with center emphasis on face and signature costume. Reference 2 alone defines MiMo's identity. Preserve very long, silver white twin tails with established bright orange inner streaks and black/orange ribbon bands, tall actual rabbit ear silhouette in white with orange inner surface and little black band hardware, clear amber orange eyes with a gentle quietly confident expression, orange X-shaped hairclip, vivid signal-orange/white color-block techwear windbreaker with black straps and buckles, plain white hood underneath with orange drawstrings, charcoal pleated skirt. Place her little plain white rabbit plush with orange inner ears in one hand at hip height visibly above the crop. Keep the outfit's recognizable techwear silhouette, including its white blocks. Aim for the adult young woman proportions and scale of the reference gallery, with bright white and orange separation and an understated apricot backdrop with tiny faint squares like a technical paper pattern. Leave a little sky above rabbit ears. A single subject in three-quarter standing pose, hands anatomically clear. No logos, lettering, text, watermark, labels, frames, additional people, maid dress, or ornate gown.
```

</details>

## 十二张展示卡的修订

这版用内置 imagegen 重绘。人物服装、发饰和道具按下表的原图与配饰拆解；先前的卡片只提供取景、线条和背景色。AI 娘设定板由 lmy414 整理和补全。原设的许可按各作品记录，基于设定板的展示图按署名、非商业方式使用。 [固定提交与上游授权](./upstream-catalog.md)

| 展示卡 | 本次参考 | 对照部件 |
| --- | --- | --- |
| [DeepSeek 鲸鱼娘](./images/portraits/deepseek.webp) | [设定板 03](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/03_DeepSeek%E5%A8%98_%E9%B2%B8%E9%B1%BC%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/03_DeepSeek%E5%A8%98_%E9%B2%B8%E9%B1%BC%E5%A8%98/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E9%B2%B8%E9%B1%BC%E5%A5%B3%E4%BB%86.png) | 白色荷叶边头饰、鳍耳上的小蓝结、颈间蓝宝石和围裙鲸鱼刺绣。 |
| [GPT 龙娘](./images/portraits/gpt.webp) | [设定板 02](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/02_GPT%E5%A8%98_%E7%99%BD%E9%BE%99%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/02_GPT%E5%A8%98_%E7%99%BD%E9%BE%99%E5%A8%98/%E5%8E%9F%E5%9B%BE_%E4%B8%89%E8%A7%86%E5%9B%BE_%E7%99%BD_%E6%88%90%E5%B9%B4_GPT%E5%A8%98.png) | 白色龙角、编结白花与流苏、两侧腰饰和挂有晶坠的银链。 |
| [Claude 娘](./images/portraits/claude.webp) | [设定板 11](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/11_Claude%E5%A8%98_Anthropic/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/11_Claude%E5%A8%98_Anthropic/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E6%A9%98%E5%8F%91%E6%8C%81%E4%B9%A6.jpg) | 橘色菊花头饰与黑蝴蝶结、菊花领针、短披肩和皮面纹章书。 |
| [Gemini 娘](./images/portraits/gemini.webp) | [设定板 10](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/10_Gemini%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/10_Gemini%E5%A8%98/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E5%9B%9B%E8%A7%92%E6%98%9F%E7%8C%AB%E8%80%B3.jpg) | 左粉右金异色瞳、侧发髻、虹彩四角星发饰与胸饰。 |
| [Grok 娘](./images/portraits/grok.webp) | [设定板 09](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/09_Grok%E5%A8%98_xAI/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/09_Grok%E5%A8%98_xAI/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E6%8C%81X%E6%88%98%E6%96%A7.jpg) | 黑金月牙尖冠、蝙蝠翼发带、斜针圆环徽记和 X 战斧。 |
| [Kimi 娘](./images/portraits/kimi.webp) | [设定板 06](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/06_Kimi%E5%A8%98_Moonshot/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/06_Kimi%E5%A8%98_Moonshot/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E5%85%A8%E8%BA%AB.png) | 银月牙与黑三棱镜、彩光、K 字领结、星空披肩和长笛。 |
| [智谱 GLM 娘](./images/portraits/glm.webp) | [设定板 01](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/01_%E6%99%BA%E8%B0%B1GLM%E5%A8%98_%E9%98%94%E8%80%B3%E7%8B%90%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/01_%E6%99%BA%E8%B0%B1GLM%E5%A8%98_%E9%98%94%E8%80%B3%E7%8B%90%E5%A8%98/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E5%85%A8%E8%BA%AB.png) | 闭眼纹睡眠眼罩、Z 牌双铃、黑尾白梢和黑色 Z 书。 |
| [千问大小姐](./images/portraits/qwen.webp) | [设定板 05](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/05_%E9%80%9A%E4%B9%89%E5%8D%83%E9%97%AE%E5%A8%98_Qwen/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/05_%E9%80%9A%E4%B9%89%E5%8D%83%E9%97%AE%E5%A8%98_Qwen/%E5%8E%9F%E5%9B%BE_%E7%AB%8B%E7%BB%98_%E5%85%A8%E8%BA%AB.jpg) | 白边斜帽、蓝底三瓣徽记、白手套、蓝白折扇与手袋。 |
| [腾讯混元娘](./images/portraits/hunyuan.webp) | [ZipZipPipe 原立绘](https://xn--pssy23gqgbz2d718b.com/works/hunyuan202610170001.html) | 金簪和浅蓝坠饰、红围巾，腰侧的小算盘、企鹅和太极吊坠。 |
| [Llama 娘](./images/portraits/llama.webp) | [ZipZipPipe 原立绘](https://xn--pssy23gqgbz2d718b.com/works/llama202610170001.html) | 蓝色无穷符号发夹与小白叉、毛球抽绳、袖袋与腰间吊牌。 |
| [豆包大模型 · Seed](./images/portraits/doubao.webp) | [品牌方公开头像](https://apps.apple.com/cn/app/id6459478672) | 公开头像里的侧分短发、红围巾和深色衣领。头像以下采用简洁冬装。 |
| [MiMo 兔娘](./images/portraits/mimo.webp) | [设定板 15](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/15_MiMo%E5%85%94%E5%A8%98_%E7%94%B6%E4%B8%B6_%E6%9C%BA%E8%83%BD%E5%A4%96%E5%A5%97/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [板件所用原图](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E5%8F%82%E8%80%83%E5%8E%9F%E5%9B%BE/15_MiMo%E5%85%94%E5%A8%98_%E7%94%B6%E4%B8%B6_%E6%9C%BA%E8%83%BD%E5%A4%96%E5%A5%97/%E8%A3%81%E5%88%87/%E6%AD%A3%E9%9D%A2.png) | 带扣件的机械兔耳头箍、橙色叉形发夹、米字瞳与白兔玩偶。 |

DeepSeek 鲸鱼娘的原型由上善无形创作，ZipZipPipe 加入 DeepSeek 元素和女仆服。GPT、Claude、Gemini、Grok、Kimi、GLM、千问、混元与 Llama 的原设为 ZipZipPipe，MiMo 机能服由甶丶设计。校对时核查手部、头饰和道具，再以 README 缩略图尺寸检查裁切。 [逐件署名与使用条件](./upstream-catalog.md) · [豆包头像版本和 MiMo 授权](#豆包与-mimo-肖像)

## 手部与道具修订

用 Codex 内置 ImageGen 逐张修改[修订前的图鉴肖像](https://github.com/MJorgin/aigirls-commons/tree/59f7d04f573ba0e16fdf1c86e4b580794196512d/docs/images/portraits)。每次只附对应角色的旧图，同时保留上表的原设署名和使用条件。检查大图后转成与原图同尺寸的 384 × 512 WebP，再看首页缩略图。

| 肖像 | 对照细节 |
| --- | --- |
| [豆包](./images/portraits/doubao.webp) | 食指沿着红围巾的褶皱，拇指藏在围巾后面。 |
| [混元](./images/portraits/hunyuan.webp) | 垂手从宽袖中自然露出，另一只手旁的小算盘、企鹅和太极挂件仍可辨认。 |
| [Llama](./images/portraits/llama.webp) | 略收短袖口，让手背和指尖露出来。保留另一只手揉眼睛的动作。 |
| [GPT](./images/portraits/gpt.webp) | 核对两侧手腕与蕾丝袖口的连接，修正垂手上反折和多出的指尖。 |

<details>
<summary>豆包 肖像修订提示词</summary>

```text
修复本库提供的单张 3:4 竖版日系插画，输出仍是一张 3:4 竖图。锁定原图全部构图、画面四边、脸和发型、眼神、人物身份、身体比例、服装裁剪和小配饰、背景纹样和底色。保持原画细腻赛璐璐上色、彩色细线和纸张肌理。只对指定手部和紧邻的接触点局部重绘，不改人物的其余部分。修正围巾上方一截断开的指尖。替换原本扶着围巾的整只手：她本人的右手从画面左边袖口伸出，轻轻按在红围巾胸前的正面。手背朝向镜头，四根长指并拢、优雅放松，全部从左下伸向画面右上方，手指之间留下细细线条，外侧最下方是小指。拇指藏在红围巾与颈部之间，被围巾挡住。不要在四指下方画拇指，不要在围巾上方留下肤色碎片。用轻微的贴合阴影表示指腹碰到羊毛。右边搭在腰带上的手保持原姿态。保留深棕短发、带流苏的厚红色针织围巾、黑色双排扣大衣和橘红云纹背景。两只手各有一根拇指和四根长指，长度自然参差，掌根与前臂连接合理，指尖柔和圆润，指关节、指甲与投影清楚，杜绝多指、断指、粘连、反掌和尖刺。不得新增文字、边框、局部放大框、其他人物或道具。
```

</details>

<details>
<summary>混元 肖像修订提示词</summary>

```text
修复本库提供的单张 3:4 竖版日系插画，输出仍是一张 3:4 竖图。锁定原图全部构图、画面四边、脸和发型、眼神、人物身份、身体比例、服装裁剪和小配饰、背景纹样和底色。保持原画细腻赛璐璐上色、彩色细线和纸张肌理。只对指定手部和紧邻的接触点局部重绘，不改人物的其余部分。局部修正垂在画面右下角的那只手。原本指尖从手掌后方横向折出。重新绘制这只手，腕部从蓝白宽袖中垂直伸出，放松地沿着白裙的方向向下，略向画面左侧倾斜。手背朝观众，拇指在靠近裙子的一侧即画面左侧，食指、中指、无名指、小指自然向下并拢，四条轮廓能分辨，中指略长，小指最短，指尖和手腕完整可见，没有反折过来的指头。画面左边那只手仍在腰侧，四指轻轻搭着，拇指在远侧，手指线自然连贯。仔细保留腰间左边的小算盘、居中的红围巾小企鹅、右边的蓝白太极坠饰和穗子。黑蓝长发、金色发簪、耳环、红围巾、白绒边黑斗篷、交领浅蓝衫、粉底白色云纹都保留。两只手各有一根拇指和四根长指，长度自然参差，掌根与前臂连接合理，指尖柔和圆润，指关节、指甲与投影清楚，杜绝多指、断指、粘连、反掌和尖刺。不得新增文字、边框、局部放大框、其他人物或道具。
```

</details>

<details>
<summary>Llama 肖像修订提示词</summary>

```text
修复本库提供的单张 3:4 竖版日系插画，输出仍是一张 3:4 竖图。锁定原图全部构图、画面四边、脸和发型、眼神、人物身份、身体比例、服装裁剪和小配饰、背景纹样和底色。保持原画细腻赛璐璐上色、彩色细线和纸张肌理。只对指定手部和紧邻的接触点局部重绘，不改人物的其余部分。画面右下的袖子里有几根突兀的手指，请把整个手连同罗纹袖口重新描绘，略收短这只袖子，使露出的部分能看到完整的手背、掌骨形状与自然下垂的五指。她的左手在画面右侧，手背朝观众，指尖向下，拇指在画面左边身体内侧，四根长指放松略微弯曲，向下平行垂落，小指在画面最右边短一些。在指尖下方留一点淡紫色背景空间。保留另一只手在宽大袖口里握着松拳揉眼睛的姿势。保留毛茸茸的羊驼耳、长卷发、蓝色无穷符号发夹、两颗毛绒球、宽松奶油色卫衣及袖袋、胸口和腰牌上的蓝色无穷大图案，小尾巴，淡蓝紫天空底色和云纹。两只手各有一根拇指和四根长指，长度自然参差，掌根与前臂连接合理，指尖柔和圆润，指关节、指甲与投影清楚，杜绝多指、断指、粘连、反掌和尖刺。不得新增文字、边框、局部放大框、其他人物或道具。
```

</details>

<details>
<summary>GPT 肖像修订提示词</summary>

```text
修复本库提供的单张 3:4 竖版日系插画，输出仍是一张 3:4 竖图。锁定原图全部构图、画面四边、脸和发型、眼神、人物身份、身体比例、服装裁剪和小配饰、背景纹样和底色。保持原画细腻赛璐璐上色、彩色细线和纸张肌理。只对指定手部和紧邻的接触点局部重绘，不改人物的其余部分。只重绘从两侧浅紫色水袖里垂下来的两只手，修掉画面左边指尖多余的一小截肤色线条和画面右边反折的手指。她的双手松弛地垂在裙侧，两只手的手背略朝画面，四根长指清楚地从手掌自然垂下，略带轻柔的屈伸而不尖锐，掌侧拇指稍短，拇指都位于身体内侧靠近裙子的一边，不能倒向或从掌后穿出。手腕自然接上原有的白色蕾丝袖口。手大小与原图一致。保留白龙角、淡紫龙翼和鳞尾、银白长发、白色编结花饰、腰间双银链及流苏、白紫渐层水袖、粉紫双眼和淡蓝花纹背景。两只手各有一根拇指和四根长指，长度自然参差，掌根与前臂连接合理，指尖柔和圆润，指关节、指甲与投影清楚，杜绝多指、断指、粘连、反掌和尖刺。不得新增文字、边框、局部放大框、其他人物或道具。
```

</details>

新插画的输入和实测结果分别记录在[鲸鱼娘三视图](../characters/deepseek-whale-girl/prompts/turnaround.md)、[页页的档案室](../characters/aigirls-yeye/prompts/closing-time.md)和 [Codex 代码校对员](../characters/codex-girl/prompts/proofreader.md)中。Codex 的记录包含两次握笔手修订。

## 暂存的应用角色肖像

文心一言、海螺 AI 和 Meta AI／Muse 的展示插画和来源保存在资料目录。 [文心一言](./archived-characters/ernie-girl/README.md) · [海螺 AI](./archived-characters/minimax-hailuo-girl/README.md) · [Muse](./archived-characters/muse-girl/README.md)

<details>
<summary>生成提示词</summary>

```text
Make ONE 3:2 landscape contact sheet for a community anime character catalog, exactly THREE equal vertical tiles, no gutter and no overlap at 1/3 and 2/3. An independent character per tile with equally scaled faces and same hand-drawn high-quality anime editorial watercolor style. These are new illustrations based on community motifs, not official mascots. No lettering or logos.
LEFT 1/3, ERNIE Bot persona: cheerful cobalt-blue-haired woman in a white shirtdress and sapphire short cape, with a small hexagonal hair accessory, seated in a clearly visible manual wheelchair, wheel and push rim readable, a book in her lap, powder-blue backdrop.
CENTER 1/3, Hailuo AI persona: coral-pink short hair, warm coral eyes, white newsboy cap with a pink bow, striped shirt and white-pink reporter's jacket, tan plaid skirt, holding a spiral seashell and an unbranded voice recorder, blush and apricot backdrop.
RIGHT 1/3, Meta AI / Muse persona: distinct white-and-blue alpaca-eared character wearing fine round glasses, blue turtleneck, blue-white techwear jacket, small infinity-shaped hair clip and smartphone raised for a selfie, periwinkle and light mint backdrop. Keep the pale clean textured backdrop unobtrusive. All three faces clearly distinct, silhouettes and props readable in small README gallery tiles.
```

</details>

## 鲸鱼娘的舰长换装

AIgirls 按换装图右侧的造型重画了[全身 Q 版舰长](./dsh-chibi.md#舰长)。同页还收录了 MiniMax、Ark Code 和 Oh My Pi 的对照图与生成提示词。

[换装示例](./images/whale-captain-wardrobe.webp)用同一角色演示鲸鳍、蓝发和尾鳍在换装时的延续。 [鲸鱼娘档案](../characters/deepseek-whale-girl/README.md) · [DSH 项目实际头像](../characters/dsh-agent-conductor/README.md)

<details>
<summary>换装生成提示词</summary>

```text
Use case: illustration-story. Create a single 2:1 landscape anime wardrobe comparison illustration for the AIgirls public GitHub README. Two equally prominent half-body portraits of the same cheerful adult blue whale-inspired woman facing camera, at left in a classic dark navy apron dress with a soft white apron, at right in a stylized blue and white naval captain outfit with gold epaulettes and a white peaked captain's cap, neatly saluting. This is a fresh fan illustration inspired only by the motif, with an original outfit design. Keep the exact same face, large ocean-blue eyes, long cobalt to pale blue wavy hair and obvious fin-shaped ears in both halves, so this reads as the same person in different clothes. Show a discreet blue whale tail at the outer edge on each side if it fits. From arms and cap upward, leave good breathing room near edges. The two scenes share a painterly sea-blue background, pale seafoam on left and evening navy on right, gently separated by a window frame or shift in light at center. Clean anime color rendering, playful manga expressions and soft golden rim light, refined fabric detail, calm visual texture. Two subjects only, no other figures, no weapons, no badges with recognizable logos, no arrows, no words, no letters or watermark.
```

</details>
