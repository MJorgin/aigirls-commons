# AIgirls · AI 拟人形象图鉴

**中文** · [English](./README.en.md)　 [模型图鉴](#模型与模型家族) · [Agent](#agent--harness) · [生图提示词](#生图提示词) · [AIgirls Skill](#aigirls-skill) · [投稿](#投稿)

[![AIgirls 女团合照。DeepSeek、GPT、Claude、Gemini、Grok、Kimi、GLM、Qwen 从左到右一字排开](./docs/images/aigirls-model-lineup-watercolor.webp)](./docs/readme-art.md#模型娘合照)

按角色查 AI 模型和 Agent 的原画、三视图、换装与作品署名。 [封面站位与提示词](./docs/readme-art.md#模型娘合照)

**[29 个角色](#角色索引)** · 22 套设定图 · 14 件作品 · **[7 份提示词](#生图提示词)**

<details>
<summary>找原画、查授权，或帮忙补全档案</summary>

| 想找什么 | 从这里开始 |
| --- | --- |
| 三视图、服装和道具 | [模型图鉴](#模型与模型家族) · [Agent 图鉴](#agent--harness) · [档案员页页](#档案员页页) |
| 原设、作者和使用条件 | [上游画廊](#上游角色与设定板) · [逐件署名与授权](./docs/upstream-catalog.md) · [许可说明](./LICENSE-ASSETS.md) |
| 有样图的提示词 | [鲸鱼娘三视图实测](./characters/deepseek-whale-girl/prompts/turnaround.md) · [全部提示词](#生图提示词) |
| 按模型或工具名查资料 | [AIgirls Skill](#aigirls-skill) |
| 帮忙补全 25 份档案 | [待补清单](./WANTED.md) · [投稿](#投稿) |

</details>

## 角色索引

### 模型与模型家族

点肖像进档案，点图下链接看原作。 [重绘与署名](./docs/readme-art.md#十二张展示卡的修订)

<table>
  <tr>
    <th width="33%" align="center">DeepSeek 鲸鱼娘</th>
    <th width="33%" align="center">GPT 龙娘</th>
    <th width="33%" align="center">Claude 娘</th>
  </tr>
  <tr>
    <td align="center">
      <a href="./characters/deepseek-whale-girl/README.md"><img src="./docs/images/portraits/deepseek.webp" width="270" alt="DeepSeek 鲸鱼娘，白色头饰、蓝色鳍耳和鲸鱼刺绣围裙"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/03_DeepSeek%E5%A8%98_%E9%B2%B8%E9%B1%BC%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 03</a></sub>
    </td>
    <td align="center">
      <a href="./characters/gpt-dragon-girl/README.md"><img src="./docs/images/portraits/gpt.webp" width="270" alt="GPT 龙娘，白色龙角与银白编结花饰"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/02_GPT%E5%A8%98_%E7%99%BD%E9%BE%99%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 02</a></sub>
    </td>
    <td align="center">
      <a href="./characters/claude-girl/README.md"><img src="./docs/images/portraits/claude.webp" width="270" alt="Claude 娘，橘色菊花头饰、黑色领结和纹章书"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/11_Claude%E5%A8%98_Anthropic/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 11</a></sub>
    </td>
  </tr>
  <tr>
    <th width="33%" align="center">Gemini 娘</th>
    <th width="33%" align="center">Grok 娘</th>
    <th width="33%" align="center">Kimi 娘</th>
  </tr>
  <tr>
    <td align="center">
      <a href="./characters/gemini-girl/README.md"><img src="./docs/images/portraits/gemini.webp" width="270" alt="Gemini 娘，紫发猫耳与虹彩四角星"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/10_Gemini%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 10</a></sub>
    </td>
    <td align="center">
      <a href="./characters/grok-girl/README.md"><img src="./docs/images/portraits/grok.webp" width="270" alt="Grok 娘，月牙尖冠和黑金 X 形战斧"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/09_Grok%E5%A8%98_xAI/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 09</a></sub>
    </td>
    <td align="center">
      <a href="./characters/kimi-girl/README.md"><img src="./docs/images/portraits/kimi.webp" width="270" alt="Kimi 娘，银色月牙棱镜发饰与长笛"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/06_Kimi%E5%A8%98_Moonshot/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 06</a></sub>
    </td>
  </tr>
  <tr>
    <th width="33%" align="center">智谱 GLM 娘</th>
    <th width="33%" align="center">千问大小姐</th>
    <th width="33%" align="center">腾讯混元</th>
  </tr>
  <tr>
    <td align="center">
      <a href="./characters/glm-fox-girl/README.md"><img src="./docs/images/portraits/glm.webp" width="270" alt="智谱 GLM 娘，黑色狐耳、睡眠眼罩和 Z 书"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/01_%E6%99%BA%E8%B0%B1GLM%E5%A8%98_%E9%98%94%E8%80%B3%E7%8B%90%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 01</a></sub>
    </td>
    <td align="center">
      <a href="./characters/qwen-daxiaojie/README.md"><img src="./docs/images/portraits/qwen.webp" width="270" alt="千问大小姐，带徽章的斜帽、白手套和折扇"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/05_%E9%80%9A%E4%B9%89%E5%8D%83%E9%97%AE%E5%A8%98_Qwen/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 05</a></sub>
    </td>
    <td align="center">
      <a href="./characters/hunyuan-girl/README.md"><img src="./docs/images/portraits/hunyuan.webp" width="270" alt="腾讯混元娘，金簪、红围巾与腰间企鹅挂饰"></a><br>
      <sub><a href="https://xn--pssy23gqgbz2d718b.com/works/hunyuan202610170001.html">原立绘</a></sub>
    </td>
  </tr>
  <tr>
    <th width="33%" align="center">Meta Llama</th>
    <th width="33%" align="center">豆包大模型 · Seed</th>
    <th width="33%" align="center">小米 MiMo</th>
  </tr>
  <tr>
    <td align="center">
      <a href="./characters/llama-girl/README.md"><img src="./docs/images/portraits/llama.webp" width="270" alt="Meta Llama 娘，蓝色无穷符号发夹与奶白连帽卫衣"></a><br>
      <sub><a href="https://xn--pssy23gqgbz2d718b.com/works/llama202610170001.html">原立绘</a></sub>
    </td>
    <td align="center">
      <a href="./characters/seed-girl/README.md#豆包冬装肖像"><img src="./docs/images/portraits/doubao.webp" width="270" alt="深棕短发、戴红围巾的豆包娘"></a><br>
      <sub><a href="https://apps.apple.com/cn/app/id6459478672">公开头像</a></sub>
    </td>
    <td align="center">
      <a href="./characters/mimo-rabbit-girl/README.md#机能外套肖像"><img src="./docs/images/portraits/mimo.webp" width="270" alt="戴机械兔耳头箍和橙色叉形发夹的 MiMo 兔娘"></a><br>
      <sub><a href="https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/15_MiMo%E5%85%94%E5%A8%98_%E7%94%B6%E4%B8%B6_%E6%9C%BA%E8%83%BD%E5%A4%96%E5%A5%97/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg">设定板 15</a></sub>
    </td>
  </tr>
</table>

<details>
<summary>展开全部 21 份模型档案，含 LongCat、Mistral、Gemma 等</summary>

| 角色 | 档案里有什么 |
| --- | --- |
| [DeepSeek 鲸鱼娘](./characters/deepseek-whale-girl/README.md) | [蓝裙三视图](./characters/deepseek-whale-girl/README.md#蓝裙三视图)、两套冬装和 Claude 工牌工作服 |
| [GPT 龙娘](./characters/gpt-dragon-girl/README.md) | 白龙三视图、编结花饰与水袖，另有白紫龙娘 Q 版 |
| [Claude 娘](./characters/claude-girl/README.md) | 橘发花饰立绘、作者工程服变体 |
| [Gemini 娘](./characters/gemini-girl/README.md) | 四角星猫耳设定板 |
| [Grok 娘](./characters/grok-girl/README.md) | 金发吸血鬼、附录服装变体 |
| [Kimi 娘](./characters/kimi-girl/README.md) | 银月棱镜、星空披肩与长笛 |
| [智谱 GLM 娘](./characters/glm-fox-girl/README.md) | 阔耳狐设定，含睡眠眼罩、双铃与 Z 书 |
| [千问大小姐](./characters/qwen-daxiaojie/README.md) | 作者立绘、视频 Q 版截帧、社区补全三视图 |
| [腾讯混元娘](./characters/hunyuan-girl/README.md) | ZipZipPipe 原立绘，红围巾、蓝白衣裙，腰侧有小算盘与企鹅挂饰 |
| [Llama 娘](./characters/llama-girl/README.md) | ZipZipPipe 羊驼娘的居家卫衣、羊驼拖鞋与另一站姿 |
| [豆包大模型 · Seed](./characters/seed-girl/README.md) | 参考豆包公开头像的短发冬装肖像，以及 ZipZipPipe 的紫发 Seed 娘设定 |
| [MiMo 兔娘](./characters/mimo-rabbit-girl/README.md) | 参考甶丶机能外套设定的肖像，以及甶丶和 Immyxxr 的两套设定板 |
| [LongCat 娘](./characters/longcat-girl/README.md) | 美团龙猫的现代外套款 |
| [Mistral 娘](./characters/mistral-girl/README.md) | 法棍猫猫，原帖单张立绘与社区补全 |
| [阶跃星辰娘](./characters/stepfun-girl/README.md) | 甶丶的持立方灯、持方格伞两张立绘，以及一张道具设定。 |
| [RWKV 娘](./characters/rwkv-girl/README.md) | ZipZipPipe 画的深紫羽翼角色。原帖同批也发布了 Seed 娘等设计。 |
| [Gemma 娘](./characters/gemma-girl/README.md) | 红宝石猫娘，设定页有奇幻和科技两套三视图。 |
| [蚂蚁百灵娘](./characters/ling-girl/README.md) | 黑色触角、钥匙和影子，角色页收录奇幻与科技侧三视图。 |
| [微软 MAI 娘](./characters/mai-girl/README.md) | 奶油白长发和四色发尾，设定图分奇幻与科技版本。 |
| [复旦 MOSS 娘](./characters/moss-girl/README.md) | 复旦 MOSS 的菌菇和苔藓绿造型，角色页另列不同版本的设定。 |
| [Nemotron 娘](./characters/nemotron-girl/README.md) | 石墨黑与荧光绿造型，带涡轮环，角色页有奇幻和科技三视图。 |

</details>

### Agent / Harness

| Codex · 代码校对员 | DSH · 鲸鱼娘的舰长制服 |
| :---: | :---: |
| [![Codex 娘用红笔比对两张蓝图](./characters/codex-girl/gallery/proofreader.webp)](./characters/codex-girl/README.md) | [![蓝发鲸鱼娘的日常装和舰长制服](./docs/images/whale-captain-wardrobe.webp)](./characters/dsh-agent-conductor/README.md) |
| [独立设计与提示词](./characters/codex-girl/prompts/proofreader.md) | [换装示例与提示词](./docs/readme-art.md#鲸鱼娘的舰长换装) |

| 角色 | 档案里有什么 |
| --- | --- |
| [Claude Code · Clawd](./characters/claude-clawd/README.md) | 像素形象、社区桌宠版本和基础提示词 |
| [Claude Code 娘 · Claudia](./characters/claude-code-claudia/README.md) | 沿用 CrossPet 立绘、随编码会话做动作的桌宠 |
| [大肥鱼指挥官 · 鱼群编队](./characters/dsh-agent-conductor/README.md) | MJorgin 为 DSH 指挥家制作的舰长和 11 位 CLI 船员头像 |
| [Codex 娘](./characters/codex-girl/README.md) | 代码校对员插画，另有法典魔导师和机械龙娘三视图入口 |
| [ZCode 娘](./characters/zcode-girl/README.md) | 智谱编程 Harness 的角色档案，保留蒙眼狐娘的图鉴入口。 |
| [OpenCode 娘](./characters/opencode-girl/README.md) | 编程 Agent 的社区角色。独立画法和 DSH 的编队头像各有出处。 |
| [WorkBuddy 娘](./characters/workbuddy-girl/README.md) | 腾讯办公 Agent 的奶白短发猫耳角色，设定图有奇幻书记官与办公搭档两个版本。 |

### 档案员页页

[![闭馆前，页页提着小灯，在木制卡片柜旁核对画稿的索引卡](./characters/aigirls-yeye/gallery/closing-time.webp)](./characters/aigirls-yeye/README.md)

[**页页**](./characters/aigirls-yeye/README.md)是 AIgirls 原创的档案员。她给每张画留一张卡片，记下作者和出处。上图以她的[三视图](./characters/aigirls-yeye/sheet/turnaround.png)为参考。 [从三视图到场景插画](./characters/aigirls-yeye/prompts/closing-time.md)

## 生图提示词

前四份用 ImageGen 实测过。点提示词看完整输入，点样图看原尺寸。

| 角色 | 提示词 | 样图或进度 |
| --- | --- | --- |
| DeepSeek 鲸鱼娘 | [蓝裙三视图](./characters/deepseek-whale-girl/prompts/turnaround.md) | [正面、侧面与背面](./characters/deepseek-whale-girl/sheet/turnaround.webp) |
| Codex 娘 | [代码校对员](./characters/codex-girl/prompts/proofreader.md) | [海边工作室](./characters/codex-girl/gallery/proofreader.webp) |
| 页页 | [原创角色三视图](./characters/aigirls-yeye/prompts/turnaround.md) | [三面站姿](./characters/aigirls-yeye/sheet/turnaround.png) |
| 页页 | [闭馆前的最后一张卡片](./characters/aigirls-yeye/prompts/closing-time.md) | [档案室场景](./characters/aigirls-yeye/gallery/closing-time.webp) |
| DeepSeek 鲸鱼娘 | [蓝发半身像](./characters/deepseek-whale-girl/prompts/base.md) | 基础底稿 |
| Clawd | [像素桌宠](./characters/claude-clawd/prompts/base.md) | 特征待核实 |
| 千问大小姐 | [折扇与锦囊三视图](./characters/qwen-daxiaojie/prompts/turnaround.md) | 草案，待实测 |

另有[封面合照和舰长换装的提示词](./docs/readme-art.md)。使用参考图前，先核对[图像署名与许可](./LICENSE-ASSETS.md)。

## AIgirls Skill

把下面这句话发给 Codex，安装 [`$aigirls`](./skills/aigirls/SKILL.md)。

```text
请用 $skill-installer 从 MJorgin/aigirls-commons 安装 skills/aigirls
```

- 「用 `$aigirls` 找腾讯混元的原设」会定位模型档案和作者立绘。
- 「用 `$aigirls` 给 Qwen Code 设计制服」会找到工具形象，并给出相关的千问模型角色作为参考。
- 做合照时，可以分别指定角色参考和站位参考。 [参考图与修订流程](./skills/aigirls/references/reference-images.md)

在仓库根目录也可以直接运行匹配器，需要 Node.js 22+。

```bash
node skills/aigirls/scripts/match.mjs "DeepSeek R1" --category model
node skills/aigirls/scripts/match.mjs "WorkBuddy" --category agent-harness
node skills/aigirls/scripts/match.mjs "Claude Code" --category agent-harness
```

## 上游角色与设定板

<details>
<summary>蓝色大肥鱼 · 36 个角色与分组入口</summary>

以下沿用原站分组，包括「Git 三姐妹」和「其他角色」等合集。打开分组，再点具体作品，即可查看原图、作者与授权记录。 [原站版权说明](https://xn--pssy23gqgbz2d718b.com/about)

- [DeepSeek](https://xn--pssy23gqgbz2d718b.com/characters/deepseek) · [豆包](https://xn--pssy23gqgbz2d718b.com/characters/doubao) · [Kimi](https://xn--pssy23gqgbz2d718b.com/characters/kimi) · [通义千问](https://xn--pssy23gqgbz2d718b.com/characters/qwen)
- [Claude](https://xn--pssy23gqgbz2d718b.com/characters/claude) · [Gemini](https://xn--pssy23gqgbz2d718b.com/characters/gemini) · [Grok](https://xn--pssy23gqgbz2d718b.com/characters/grok) · [阶跃星辰](https://xn--pssy23gqgbz2d718b.com/characters/stepfun)
- [GLM](https://xn--pssy23gqgbz2d718b.com/characters/glm) · [GPT](https://xn--pssy23gqgbz2d718b.com/characters/gpt) · [MiMo](https://xn--pssy23gqgbz2d718b.com/characters/mimo) · [其他角色](https://xn--pssy23gqgbz2d718b.com/characters/other)
- [站长自用](https://xn--pssy23gqgbz2d718b.com/characters/owner-picks) · [MiniMax](https://xn--pssy23gqgbz2d718b.com/characters/minimax) · [Mistral](https://xn--pssy23gqgbz2d718b.com/characters/mistral) · [Llama](https://xn--pssy23gqgbz2d718b.com/characters/llama)
- [Perplexity](https://xn--pssy23gqgbz2d718b.com/characters/perplexity) · [RWKV](https://xn--pssy23gqgbz2d718b.com/characters/rwkv) · [混元](https://xn--pssy23gqgbz2d718b.com/characters/hunyuan) · [Git三姐妹](https://xn--pssy23gqgbz2d718b.com/characters/git)
- [NovelAI](https://xn--pssy23gqgbz2d718b.com/characters/novelai) · [Hugging Face](https://xn--pssy23gqgbz2d718b.com/characters/huggingface) · [ZCode](https://xn--pssy23gqgbz2d718b.com/characters/zcode) · [OpenCode](https://xn--pssy23gqgbz2d718b.com/characters/opencode)
- [Codex](https://xn--pssy23gqgbz2d718b.com/characters/codex) · [点点](https://xn--pssy23gqgbz2d718b.com/characters/diandian) · [Gemma](https://xn--pssy23gqgbz2d718b.com/characters/gemma) · [百灵](https://xn--pssy23gqgbz2d718b.com/characters/ling)
- [LongCat](https://xn--pssy23gqgbz2d718b.com/characters/longcat) · [MAI](https://xn--pssy23gqgbz2d718b.com/characters/mai) · [复旦MOSS](https://xn--pssy23gqgbz2d718b.com/characters/moss) · [Muse](https://xn--pssy23gqgbz2d718b.com/characters/muse)
- [Nemotron](https://xn--pssy23gqgbz2d718b.com/characters/nemotron) · [云知声](https://xn--pssy23gqgbz2d718b.com/characters/unisound) · [WorkBuddy](https://xn--pssy23gqgbz2d718b.com/characters/workbuddy) · [梁子](https://xn--pssy23gqgbz2d718b.com/characters/liangzi)

</details>

<details>
<summary>AI 娘设定图集 · 20 张主设定板及 Grok 附录</summary>

链接直达固定版本 `220d256` 的单张设定板。lmy414 的补全部分限非商业使用，引用须保留原作者署名。逐件表另列原图作者、出处和已知许可，未确认的项目也有标记。 [逐件署名与授权](./docs/upstream-catalog.md) · [上游授权原文](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E7%89%88%E6%9D%83%E4%B8%8E%E6%8E%88%E6%9D%83.md)

- [01 GLM 阔耳狐](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/01_%E6%99%BA%E8%B0%B1GLM%E5%A8%98_%E9%98%94%E8%80%B3%E7%8B%90%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [02 GPT 白龙](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/02_GPT%E5%A8%98_%E7%99%BD%E9%BE%99%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [03 DeepSeek 鲸鱼娘](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/03_DeepSeek%E5%A8%98_%E9%B2%B8%E9%B1%BC%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [04 文心一言](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/04_%E6%96%87%E5%BF%83%E4%B8%80%E8%A8%80%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg)
- [05 通义千问](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/05_%E9%80%9A%E4%B9%89%E5%8D%83%E9%97%AE%E5%A8%98_Qwen/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [06 Kimi](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/06_Kimi%E5%A8%98_Moonshot/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [07 Seed](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/07_%E8%B1%86%E5%8C%85Seed%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [08 海螺 AI](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/08_MiniMax%E5%A8%98_%E6%B5%B7%E8%9E%BAAI/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg)
- [09 Grok](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/09_Grok%E5%A8%98_xAI/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [10 Gemini](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/10_Gemini%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [11 Claude](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/11_Claude%E5%A8%98_Anthropic/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [12a DeepSeek 冬装一](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/12_DeepSeek%E5%A8%98_Q%E7%89%88%E5%86%AC%E8%A3%85/%E5%86%AC%E8%A3%85%E5%B0%8F%E8%82%A5%E9%B1%BC/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg)
- [12b DeepSeek 冬装二](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/12_DeepSeek%E5%A8%98_Q%E7%89%88%E5%86%AC%E8%A3%85/%E5%86%AC%E8%A3%85%E5%B0%8F%E8%82%A5%E9%B1%BC2/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [13 GPT 白紫龙娘 Q 版](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/13_GPT%E5%A8%98_Q%E7%89%88%E7%99%BD%E7%B4%AB%E9%BE%99%E5%A8%98/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [14 DeepSeek · Claude 工牌工作服](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/14_DeepSeek%E5%A8%98_Claude%E5%B7%A5%E7%89%8C%E5%B7%A5%E4%BD%9C%E6%9C%8D/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [15 MiMo 机能外套](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/15_MiMo%E5%85%94%E5%A8%98_%E7%94%B6%E4%B8%B6_%E6%9C%BA%E8%83%BD%E5%A4%96%E5%A5%97/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg)
- [16 MiMo 女仆装](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/16_MiMo%E5%85%94%E5%A8%98_Immyxxr_%E5%A5%B3%E4%BB%86%E8%A3%85/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [17 LongCat 现代外套](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/17_LongCat%E5%A8%98_%E7%BE%8E%E5%9B%A2%E9%BE%99%E7%8C%AB_%E7%8E%B0%E4%BB%A3%E5%A4%96%E5%A5%97/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [18 Mistral](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/18_Mistral%E5%A8%98_%E6%B3%95%E6%A3%8D%E7%8C%AB%E7%8C%AB/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg) · [19 Meta AI／Muse](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/19_Muse%E5%A8%98_Meta_AI/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg)

[附录 · Grok 腿环服装变体](https://github.com/lmy414/ai-chan-sheets/blob/220d256404e616158e9d1ef11fde759f08e31eec/%E8%AE%BE%E5%AE%9A%E5%9B%BE/09_Grok%E5%A8%98_xAI/%E8%85%BF%E7%8E%AF%E9%9C%B2%E8%82%A4%E7%89%88/%E5%AE%8C%E6%95%B4%E8%AE%BE%E5%AE%9A%E5%9B%BE_%E6%B5%8F%E8%A7%88%E9%A2%84%E8%A7%88.jpg)

</details>

## 来源与分类

分类按原设代表的对象。模型与模型家族用 `model`，具名 Agent、CLI 或 Harness 用 `agent-harness`。同一角色换衣服、变成 Q 版或拿了另一款产品的道具，版本仍记在原角色档案里。

| 资料库 | 在 AIgirls 中怎么用 |
| --- | --- |
| [AI 娘设定图集](https://github.com/lmy414/ai-chan-sheets/tree/220d256404e616158e9d1ef11fde759f08e31eec) | 社区设定板、三视图和配饰拆解。固定版本的逐张署名与授权见[引用记录](./docs/upstream-catalog.md)。 |
| [ai-girls 素材档案](https://github.com/shuaizenge/ai-girls/tree/0e4d101171fa1ee6034288748343346131cff62c) | 核对原立绘、Q 版视频截帧、三视图与作者出处。含混元和 Llama 的 Pixiv 合集页码。 |
| [AI Girls Atlas](https://github.com/HABAI182/ai-girls-atlas/tree/main) | 参考图鉴入口、作者版本对照和模型子系列索引。 |
| [鲸鱼娘资产库](https://github.com/TreapGoGo/deepseek-whale-girl) / [Whale-chan 一致性规范](https://github.com/Neko3000/deepseek-whalechan) | 查鲸鱼娘的设定、提示词和外观细节。 |
| [AI 萌化百科](https://github.com/SelinLee/ai-moe-atlas) / [ai-gijinka-art-world](https://github.com/Tests4gptplay/ai-gijinka-art-world) | 其他图鉴和社区创作资料。 |
| [蓝色大肥鱼角色库](https://xn--pssy23gqgbz2d718b.com/characters) / [投稿仓](https://github.com/lmy414/ai-girl-stickers) | 角色档案和重点作品入口，包括奇幻与科技设定。 |
| [petdex](https://github.com/crafter-station/petdex) | 社区 Agent 桌宠。 |

每张外部作品都按其自身的来源和许可记录。使用前到作品卡核对作者、再使用条件和改编要求。仓库代码采用 MIT，角色文档与图像资产的条件见说明。AIgirls 由社区维护，产品名称和商标归相应权利人。 [素材许可与署名](./LICENSE-ASSETS.md) · [代码许可](./LICENSE)

## 投稿

[分享作品](https://github.com/MJorgin/aigirls-commons/issues/new?template=artwork.yml) · [提交提示词](https://github.com/MJorgin/aigirls-commons/issues/new?template=prompt.yml) · [新增角色](https://github.com/MJorgin/aigirls-commons/issues/new?template=new-character.yml) · [纠错](https://github.com/MJorgin/aigirls-commons/issues/new?template=fix.yml) · [更正署名或下架](https://github.com/MJorgin/aigirls-commons/issues/new?template=takedown.yml)

可以在 [待补清单](./WANTED.md) 找到缺少的设定图或提示词。直接提 PR 的格式见 [投稿指南](./CONTRIBUTING.md)，权利请求见 [下架说明](./TAKEDOWN.md)。

## 本地校验

角色资料放在 `characters/<角色 ID>/`，校验和构建入口在 `scripts/`，目录数据在 `site/data/`。需要 Node.js 22+。

```bash
node scripts/validate.mjs
node scripts/build.mjs
node --test tests/lib.test.mjs
```

`build.mjs` 会重写 `site/data/characters.json`，改过 `characters/` 就把它一起提交，CI 会检查两者是否一致。

角色的设定卡、设定图和提示词都在 `characters/<角色 ID>/` 里，直接在 GitHub 上看。如在 Fork 中构建，在 `scripts/lib.mjs` 和 `skills/aigirls/scripts/match.mjs` 里更新仓库地址。
