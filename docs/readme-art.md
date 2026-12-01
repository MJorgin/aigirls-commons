# README 插画与生成提示词

以下插画由 AIgirls 使用内置图像工具生成，用于 README 展示。人物造型按社区设定演绎。原设作者、上游材料和各版使用条件见对应档案。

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

## 八角色肖像

[README 中的八角色图鉴](../README.md#模型与模型家族)用一张八格图生成后，按格导出独立 WebP。生成参考为用户提供的八角色外观图，原设出处可从每张卡片打开。

<details>
<summary>肖像生成提示词</summary>

```text
Use case: stylized-concept. Create an illustrated catalog preview with EIGHT anime adult woman portraits in an EXACT four-column by two-row contact sheet of EIGHT equal, perfectly aligned cells. Image reference: supplied screenshot for character order, face/hair/palette/badge/accessory motifs only. Create new illustrations in a shared clean manga style. In each cell independently, one never-repeated character, same head-and-waist editorial framing centered at exactly x=12.5%,37.5%,62.5%,87.5% across row and y=25%,75% for rows. Each card has its complementary pale color (muted blues, plum, peach etc), an understated abstract motif, no internal card border, visual padding on all four edges, and no art crossing any grid division. Divider positions exact 25%, 50%, 75% x; exact 50% y. No margins around contact sheet, no gutters, no text, zero names, labels or logos, no lettering or watermark. This sheet will be sliced exactly into eight rectangle thumbnails. High resolution, landscape 3:2 composition. Top row left to right: DeepSeek (blue hair, blue fins and tail, white apron over navy dress, white hairband); GPT (pure silver-white hair, white curved dragon horns, tiny pale dragon wing accents, layered white and lavender dress with small blue magical orb); Claude (copper-orange long hair, chrysanthemum accent, dark brown book, white Victorian-inspired layered dress with burnt orange and black trim); Gemini (purple luminous cat ears, long electric violet hair, playful dark violet magical outfit and four-point stars). Bottom row left to right: Grok (golden-blond twin tails, black batwing bows and gold crown, crimson-black gothic dress); Kimi (silver-lavender wavy hair, navy moon-print dress, moon and cloud motif); GLM (inky black hair and black broad fox ears, black and ivory dress, hugging a dark book); Qwen (blue violet side braid, tilted navy cap, navy-white embroidery and an open folding fan). Every cell shows a unique distinct face, centered with generous safe margins around face and head accessory.
```

</details>

## 混元与 Llama 肖像

两张是根据 ZipZipPipe 的设计线索生成的 AIgirls 展示插画。修订版用八角色图鉴作为线条、上色和取景参考，保留混元的红围巾与算盘、Llama 的白发和羊驼耳。原始立绘与原帖页码见角色档案。 [混元](../characters/hunyuan-girl/README.md) · [Llama](../characters/llama-girl/README.md)

<details>
<summary>生成提示词</summary>

```text
Create a 3:2 landscape anime character catalog illustration for the AIgirls GitHub README. A two-column contact sheet with two independent equal rectangular tiles, exactly 50% vertical division, no dividers or gaps. Each tile depicts one adult female AI fan-personification from head to waist, a chest-height slightly editorial framing in the established modern detailed manga style. Illustrate from these design cues, as new outfits/poses drawn for a catalog; no text, lettering, company logos or watermarks. Left half: Hunyuan, soft black hair, vivid red long scarf, black-and-white Chinese-inspired long gown with crossed collar and modest silhouette, gently holding a small traditional wooden abacus, small penguin-shaped accessory on the scarf, understated ink-wash swirl on dusty rose and ivory behind her. Right half: Llama, pure white fluffy hair, distinct upright alpaca ears, oversized white jacket with cozy cream soft collar, soft violet eyes, tiny abstract infinity-shaped ornament, small alpaca mascot patch in cream wool, playful tender smile against soft sage and cream; blue lavender lining adds contrast. Both faces clearly distinct, silhouettes and props readable at 150-pixel tile width, no crossed boundaries. Top of each tile has breathing room. Restrained pretty ink line work and painted light, pale backdrops and coordinated expressive faces like individual project portrait cards.
```

</details>

<details>
<summary>与八角色图鉴对齐的修订提示词</summary>

```text
Draw two new AIgirls README character portraits as a two-column equal-width contact sheet, with each separate tile 3:4 and the full canvas 3:2. Output is cropped precisely at the 50% vertical division, so each character belongs entirely to her own half. Use IMAGE 1, the eight-character anime contact sheet, as the sole reference for rendering, line type, color, framing, face scale, and background treatment. These new cards must look like the same release as that sheet at small size. Match its clean defined manga outlines, bright clear eyes, saturated but restrained colored clothing with crisp light-and-shadow shapes, hair gloss, small graphic motifs and pale flat tinted backgrounds. Follow the original sheet's larger facial framing, similar eyes and head size and chest-to-hip composition. No desaturated fuzzy watercolor, granular paper, soft oil blending, heavy sepia or painterly scenery. Use IMAGE 2 only to identify the two characters and props. Keep identities and silhouettes as follows: LEFT, Hunyuan, black hair, rich red scarf, black-white Chinese-inspired robe, wooden abacus held high enough to show, little penguin accessory, pale warm rose background with a few sparse geometric or plum blossom motifs. RIGHT, Llama, white hair and alpaca ears, oversized ivory jacket with light lavender trim, infinity hair clip, small alpaca detail on the jacket, pale mint backdrop with delicate tiny geometric marks. Use one portrait centered at 25% x and one at 75% x with the same eye-line around y 31%, with head accessories visible. Two characters only, friendly expressions, no text, no logos, no picture frames.
```

</details>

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

[换装示例](./images/whale-captain-wardrobe.webp)用同一角色演示鲸鳍、蓝发和尾鳍在换装时的延续。 [鲸鱼娘档案](../characters/deepseek-whale-girl/README.md) · [DSH 项目实际头像](../characters/dsh-agent-conductor/README.md)

<details>
<summary>换装生成提示词</summary>

```text
Use case: illustration-story. Create a single 2:1 landscape anime wardrobe comparison illustration for the AIgirls public GitHub README. Two equally prominent half-body portraits of the same cheerful adult blue whale-inspired woman facing camera, at left in a classic dark navy apron dress with a soft white apron, at right in a stylized blue and white naval captain outfit with gold epaulettes and a white peaked captain's cap, neatly saluting. This is a fresh fan illustration inspired only by the motif, with an original outfit design. Keep the exact same face, large ocean-blue eyes, long cobalt to pale blue wavy hair and obvious fin-shaped ears in both halves, so this reads as the same person in different clothes. Show a discreet blue whale tail at the outer edge on each side if it fits. From arms and cap upward, leave good breathing room near edges. The two scenes share a painterly sea-blue background, pale seafoam on left and evening navy on right, gently separated by a window frame or shift in light at center. Clean anime color rendering, playful manga expressions and soft golden rim light, refined fabric detail, calm visual texture. Two subjects only, no other figures, no weapons, no badges with recognizable logos, no arrows, no words, no letters or watermark.
```

</details>
