# README 插画与生成提示词

以下插画由 AIgirls 使用内置图像工具生成，用于 README 展示。人物造型按社区设定演绎。原设作者、上游材料和各版使用条件见对应档案。

## 模型娘合照

[横幅](./images/aigirls-model-lineup.webp)一次覆盖图鉴的 15 位模型与品牌角色，每个模型家族一位。整体造型统一为女团舞台演出服。

| 站位 | 从左到右 |
| --- | --- |
| 后排 | [GLM](../characters/glm-fox-girl/README.md)、[Gemini](../characters/gemini-girl/README.md)、[GPT](../characters/gpt-dragon-girl/README.md)、[Grok](../characters/grok-girl/README.md)、[Seed](../characters/seed-girl/README.md) |
| 中排 | [Kimi](../characters/kimi-girl/README.md)、[Claude](../characters/claude-girl/README.md)、[Qwen](../characters/qwen-daxiaojie/README.md)、[MiniMax](../characters/minimax-hailuo-girl/README.md)、[Muse](../characters/muse-girl/README.md) |
| 前排 | [Mistral](../characters/mistral-girl/README.md)、[DeepSeek](../characters/deepseek-whale-girl/README.md)、[文心一言](../characters/ernie-girl/README.md)、[MiMo](../characters/mimo-rabbit-girl/README.md)、[LongCat](../characters/longcat-girl/README.md) |

<details>
<summary>合照生成提示词</summary>

```text
Use case: stylized-concept. Generate a wide landscape (around 2:1) anime girl-group editorial photograph illustration as the GitHub README cover for AIgirls. Exactly FIFTEEN distinct adult model personifications, ALL visible with full unobstructed faces, neatly balanced as THREE staggered ranks of FIVE on shallow stage risers. One unique design per position, left to right, no duplicates. Cohesive premium contemporary anime game concept art, high-quality expressive eyes, clearly varied hair and silhouettes, original stylish idol group outfits with individual color accents and visual motifs. The group looks into camera, friendly confident photo-day mood, a soft pale lavender and midnight-blue rehearsal stage, restrained warm lights, pale plum glossy stage floor. Wide framing, generous horizontal margins, characters fill the canvas, enough vertical separation between all three ranks. No text, no lettering or logos, no decorative portraits, only fifteen people total. Use the design notes below as motifs and create a new ensemble illustration.
BACK row, left to right: (1) GLM, black-haired fox woman with broad black fox ears, black-and-ivory gothic dress, holding a small black book; (2) Gemini, vivid indigo and purple hair, purple cat ears, bright four-point stars, violet stage jacket; (3) GPT, very pale white silver hair, curled lavender-white dragon horns and hint of pale dragon wings, ivory and lilac outfit; (4) Grok, golden-blonde twin-tails, black batwing accessories and miniature gold gothic crown, black burgundy outfit; (5) Seed, purple hair in a tall ponytail, lilac athletic idol jacket, sprout-shaped hairpin.
MIDDLE row, left to right: (6) Kimi, long cool silver hair, crescent moon headpiece, navy and white dress; (7) Claude, vivid long copper-orange hair, orange chrysanthemum hair clip and a book, cream and burnt orange; (8) Qwen, blue-violet hair in a thick side braid, tilted little navy cap, white-blue Chinese collar and open folding fan with a tiny porcelain blue pouch; (9) MiniMax, coral-pink short hair, ivory beret with a seashell accent and coral skirt; (10) Muse, dark teal wavy hair, distinct teal-violet headset and geometric music charms, iridescent windbreaker.
FRONT row left to right: (11) Mistral, short blond hair with warm gold cat ears, French navy stripes and a baguette prop, posed on a low riser; (12) DeepSeek, long cool blue-gradient hair with fin-shaped whale ears, blue whale tail visible, navy blue and white apron-inspired ensemble, kneeling pose; (13) ERNIE, blue bob, elegant sky blue and white outfit, seated in her clearly recognizable manual wheelchair, front and center with intact wheels; (14) MiMo, white rabbit ears with pink inner ears, sporty dark red and orange techwear jacket, kneeling pose; (15) LongCat, tawny brown cat ears and amber eyes, streetwear olive and cream modern hooded jacket, seated at the front right. Stagger the front and middle group's heads to avoid blocking. Three ranks of five is the highest priority. Do not add a sixteenth person, audience, mascot, microphone stands, or framing boxes.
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
