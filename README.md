<div align="center">

# AIgirls · AI 拟人共创库

从鲸鱼娘、千问大小姐到 Clawd，这里收录各家 AI 的社区形象。可以查设定图、复制生图提示词，也可以分享自己的版本。

[浏览角色](#角色资料) · [参与投稿](./CONTRIBUTING.md) · [使用与署名](./LICENSE-ASSETS.md)

</div>

---

## 角色资料

同一个角色可以有不同的画法。这里把各个版本、原出处和能确认的作者记下来，方便大家找到原作，接着创作。

| 角色 | 设定卡 | 生图提示词 | 设定图与出处 |
| --- | --- | --- | --- |
| DeepSeek 鲸鱼娘 | [设定卡](./characters/deepseek-whale-girl/README.md) | [图片提示词](./characters/deepseek-whale-girl/prompts/base.md) | [设定图清单](./characters/deepseek-whale-girl/sheet/manifest.json) |
| Claude · Clawd | [设定卡](./characters/claude-clawd/README.md) | [图片提示词](./characters/claude-clawd/prompts/base.md) | 待补 |
| 千问大小姐 | [设定卡](./characters/qwen-daxiaojie/README.md) | [三视图提示词草案](./characters/qwen-daxiaojie/prompts/turnaround.md) | [原设立绘和作者原版 Q 版截帧](https://github.com/shuaizenge/ai-girls/tree/main/characters/qwen) · [社区补全三视图](./characters/qwen-daxiaojie/sheet/manifest.json) |
| 页页 · AIgirls 原创 | [设定卡](./characters/aigirls-yeye/README.md) | [完整生成提示词](./characters/aigirls-yeye/prompts/turnaround.md) | [三视图原图](./characters/aigirls-yeye/sheet/turnaround.png) |

<details>
<summary>预览原创设定图 · 页页</summary>

![页页的正面、侧面和背面设定图](./characters/aigirls-yeye/sheet/turnaround.png)

</details>

每个角色在 `characters/` 里有独立目录。可以通过 GitHub Issue 推荐资源，或用 PR 补充内容。

## GitHub 上的公开资源库

AIgirls 主要参考这两个项目：

- **AI 娘设定图集**把三视图、表情、服装和道具放在同一张设定板里，并留下生图记录。我们沿用这种分法整理设定参考，也会注明侧背面是否由原图推定。 [AI 娘设定图集](https://github.com/lmy414/ai-chan-sheets)
- **ai-girls**按角色保存正常比例原图、Q 版截帧及社区三视图，逐件记录作者、出处和许可状态。AIgirls 的角色档案也会标清这些素材的版本和来源。 [ai-girls](https://github.com/shuaizenge/ai-girls)

| 项目 | 可以找到什么 |
| --- | --- |
| [AI 萌化百科](https://github.com/SelinLee/ai-moe-atlas) | 跨角色图鉴、作者溯源、三视图、性格提示词与素材包 |
| [ai-gijinka-art-world](https://github.com/Tests4gptplay/ai-gijinka-art-world) | 角色视觉设定、社区印象和创作资料 |
| [蓝色大肥鱼 · 投稿仓](https://github.com/lmy414/ai-girl-stickers) | GitHub Issue 投稿、署名更正与下架入口，以及历史图片存档 |
| [鲸鱼娘开源资产库](https://github.com/TreapGoGo/deepseek-whale-girl) | 鲸鱼娘的多套设定图、生图提示词、社区投稿和工作流 |
| [DeepSeek Whale-chan](https://github.com/Neko3000/deepseek-whalechan) | 鲸鱼娘的一致性规范、视觉参考和创作工具 |
| [petdex](https://github.com/crafter-station/petdex) | 支持 Codex、Claude Code、DeepSeek Harness 等工具的桌宠画廊与安装入口 |

## 本地校验与网页预览

仓库文件可直接在 GitHub 阅读。需要校验条目或预览网页时，使用 Node.js 20+。

```bash
node scripts/validate.mjs          # 日常校验：只有硬错误才 exit 1
node scripts/validate.mjs --strict # 同时检查可后续补齐的待办项
node scripts/build.mjs             # 生成 site/data/characters.json

# 本地预览（必须走服务器，不要直接双击 HTML）
python3 -m http.server 4173 --directory site
# 打开 http://localhost:4173
```

换成自己的仓库时，在 `scripts/lib.mjs` 和 `site/assets/app.js` 中更新 `REPO`，再重新构建站点数据。生成的数据与静态投稿页会指向同一个仓库。

## 目录结构

```text
characters/<角色 id>/
├── character.json      # 元数据：名字、厂商、来源、许可、配色
├── README.md           # 设定卡正文（站点会渲染它）
├── prompts/            # 提示词，一份一个 .md
├── sheet/manifest.json # 设定图清单
└── gallery/manifest.json # 社区作品清单
scripts/
├── lib.mjs             # 读取 / 校验 / 迷你 Markdown 渲染
├── validate.mjs        # 校验入口
└── build.mjs           # 生成站点数据
site/                   # 由仓库资料生成的 GitHub Pages 浏览界面
schema/                 # character.json 的字段说明
```

## 收录范围

| origin | 含义 | 例子 |
| --- | --- | --- |
| `community` | 社区作品或 AIgirls 原创设定 | 鲸鱼娘、Clawd、页页 |
| `hybrid` | 社区与官方均参与形象的传播或创作 | 千问大小姐：社区原设，官号后续采用并合作发布 |
| `official` | 官方发布的形象设定 | 厂商公开的品牌角色 |

`status` 表示条目成熟度：`stub`（只有最小共识）→ `growing`（有设定图和提示词）→ `complete`（设定、提示词、作品都齐）。

## 署名与使用

分享时欢迎写上作者希望使用的称呼。作者未知或选择匿名时也可以提供出处。

| `attribution` | 含义 | 页面显示 |
| --- | --- | --- |
| `named` | 知道作者 | `张三` |
| `pseudonym` | 只有网名/ID | `@zhangsan` |
| `anonymous` | 作者不想被署名 | `未署名 · 作者要求匿名` |
| `unknown` | 一时查不到 | `作者待确认` |

每件作品保留原帖或投稿链接。图片许可待确认时，页面提供出处；使用外部作品请按该作品的许可。 [素材许可与署名](./LICENSE-ASSETS.md)

## 投稿

不用会代码。开一个 Issue 就行：

- [分享作品](./.github/ISSUE_TEMPLATE/artwork.yml)
- [提交提示词](./.github/ISSUE_TEMPLATE/prompt.yml)
- [新增角色](./.github/ISSUE_TEMPLATE/new-character.yml)
- [纠错](./.github/ISSUE_TEMPLATE/fix.yml)
- [申请人署名更正或下架](./.github/ISSUE_TEMPLATE/takedown.yml)

想直接提 PR 的，看 [CONTRIBUTING.md](./CONTRIBUTING.md)。

## 免责

本项目为社区自发整理，**非任何厂商官方项目**。文中提及的产品名、角色名与商标归其各自所有者。
条目内同人作品的著作权归标注作者所有，本站不主张任何权利，也不构成对原作的授权。
若你是权利人且不希望内容出现在这里，请走 [TAKEDOWN.md](./TAKEDOWN.md)，我们会在确认后移除。

## 路线图

- [x] 多角色目录结构与校验脚本
- [x] 静态站：图鉴、角色档案、投稿指南
- [ ] 收录 10 个主流 AI 角色（见 [WANTED.md](./WANTED.md)）
- [ ] 提示词按模型分变体（Flux / SDXL / 即梦 / Nano Banana）
- [ ] 一致性自检：同一条目多张图的配色偏差报告
- [ ] 英文 README 与站点双语

## 许可

代码 [MIT](./LICENSE)，形象资产见 [LICENSE-ASSETS.md](./LICENSE-ASSETS.md)。
