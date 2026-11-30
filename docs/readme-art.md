# README 插画与生成提示词

以下插画由 AIgirls 使用内置图像工具生成，用于 README 展示。人物造型按社区设定演绎。原设作者、上游材料和各版使用条件见对应档案。

## 模型娘合照

[README 横幅](./images/aigirls-model-lineup.webp)把八位角色排成一列女团合照，每位角色头顶标有对应的英文模型名。角色外观来自八角色肖像，站姿和摄影棚布景参考用户提供的女团合影。

从左到右依次是 [DeepSeek](../characters/deepseek-whale-girl/README.md)、[GPT](../characters/gpt-dragon-girl/README.md)、[Claude](../characters/claude-girl/README.md)、[Gemini](../characters/gemini-girl/README.md)、[Grok](../characters/grok-girl/README.md)、[Kimi](../characters/kimi-girl/README.md)、[GLM](../characters/glm-fox-girl/README.md)、[Qwen](../characters/qwen-daxiaojie/README.md)。

<details>
<summary>合照生成提示词</summary>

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

## 八角色肖像

[README 中的八角色图鉴](../README.md#模型与品牌)用一张八格图生成后，按格导出独立 WebP。生成参考为用户提供的八角色外观图，原设出处可从每张卡片打开。

<details>
<summary>肖像生成提示词</summary>

```text
Use case: stylized-concept. Create an illustrated catalog preview with EIGHT anime adult woman portraits in an EXACT four-column by two-row contact sheet of EIGHT equal, perfectly aligned cells. Image reference: supplied screenshot for character order, face/hair/palette/badge/accessory motifs only. Create new illustrations in a shared clean manga style. In each cell independently, one never-repeated character, same head-and-waist editorial framing centered at exactly x=12.5%,37.5%,62.5%,87.5% across row and y=25%,75% for rows. Each card has its complementary pale color (muted blues, plum, peach etc), an understated abstract motif, no internal card border, visual padding on all four edges, and no art crossing any grid division. Divider positions exact 25%, 50%, 75% x; exact 50% y. No margins around contact sheet, no gutters, no text, zero names, labels or logos, no lettering or watermark. This sheet will be sliced exactly into eight rectangle thumbnails. High resolution, landscape 3:2 composition. Top row left to right: DeepSeek (blue hair, blue fins and tail, white apron over navy dress, white hairband); GPT (pure silver-white hair, white curved dragon horns, tiny pale dragon wing accents, layered white and lavender dress with small blue magical orb); Claude (copper-orange long hair, chrysanthemum accent, dark brown book, white Victorian-inspired layered dress with burnt orange and black trim); Gemini (purple luminous cat ears, long electric violet hair, playful dark violet magical outfit and four-point stars). Bottom row left to right: Grok (golden-blond twin tails, black batwing bows and gold crown, crimson-black gothic dress); Kimi (silver-lavender wavy hair, navy moon-print dress, moon and cloud motif); GLM (inky black hair and black broad fox ears, black and ivory dress, hugging a dark book); Qwen (blue violet side braid, tilted navy cap, navy-white embroidery and an open folding fan). Every cell shows a unique distinct face, centered with generous safe margins around face and head accessory.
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
