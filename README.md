<div align="center">

# 形 · AI 形象共创库

**AI Mascot Commons** — 把所有 AI 角色的二创设定、提示词和作品收在一处。

署名到人 · 允许共创 · 非官方

</div>

---

## 这是什么

每家模型都有自己的形象：DeepSeek 的蓝鲸、Claude Code 的像素小生物、各家被网友画出来的「娘」。
它们散在无数个仓库、贴吧帖子和聊天记录里，同一次生成换个种子就换一张脸。

这个库做的事只有三件：

1. **给角色一张设定卡** —— 身份、外观锚点、性格、梗，写成别人能照着画的东西
2. **给一份能复现的提示词** —— 带模型、参数、负向词，不是「你懂的」那种
3. **给一堵作品墙** —— 社区作品和设定图集中陈列，**能确认的作者都写在上面**

## 预览

| 图鉴 | 角色档案 |
| --- | --- |
| ![图鉴](docs/preview-home.png) | ![角色档案](docs/preview-character.png) |

站点是纯静态的，没有构建步骤；`site/data/characters.json` 由脚本从 `characters/` 生成。

## 这不是什么

- 不是官方设定集。所有条目都是社区整理，与任何厂商无隶属或背书关系
- 不是图床。作品著作权归原作者，本站只做索引与展示
- 不是模型评测或工具站

## 和同类项目的区别

| 项目 | 形态 | 覆盖范围 | 差距 |
| --- | --- | --- | --- |
| [TreapGoGo/deepseek-whale-girl](https://github.com/TreapGoGo/deepseek-whale-girl) | 二创资源库 | **单个**角色（鲸鱼娘） | 图集为主，不含提示词规范 |
| [Neko3000/deepseek-whalechan](https://github.com/Neko3000/deepseek-whalechan) | 角色规范 + 资产库 | **单个**角色（鲸鱼娘） | 有设定卡与一致性规范，不覆盖其它角色 |
| [legeling/awesome-codex-pet](https://github.com/legeling/awesome-codex-pet) | 宠物画廊 | Codex 精灵图格式 | 素材 CC BY-NC，**不能商用**；绑死宿主 |
| [crafter-station/petdex](https://github.com/crafter-station/petdex) | 画廊 + CLI | Codex / Claude / DSH | 同上，面向可安装的桌宠而非设定 |
| **本项目** | 二创资源库 | **所有 AI 角色** | 多角色、跨厂商、署名默认展示、缺了先收后补 |

差异点说人话：**别人做「一个角色的仓库」，我们做「一个角色的目录」**；别人把署名写进规则，我们把它做成页面上的默认动作和一键复制。

## 快速开始

需要 Node.js 20+，不需要 `npm install`。

```bash
node scripts/validate.mjs          # 日常校验：只有硬错误才 exit 1
node scripts/validate.mjs --strict # 发版前自查：把「来源待确认」也当失败
node scripts/build.mjs             # 生成 site/data/characters.json

# 本地预览（必须走服务器，不要直接双击 HTML）
python3 -m http.server 4173 --directory site
# 打开 http://localhost:4173
```

换成自己的仓库时，只改 `scripts/lib.mjs` 顶部那一行 `REPO`，重新 build，站点上的 Issue 链接、源码链接、条目里的相对链接会一起跟着变。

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
site/                   # 纯静态站，GitHub Pages 直接托管
schema/                 # character.json 的字段说明
```

## 收录范围

| origin | 含义 | 例子 |
| --- | --- | --- |
| `community` | 网友自发画的，厂商没有正式承认 | 鲸鱼娘、Clawd |
| `hybrid` | 有官方形象，社区在此基础上二创 | 官方吉祥物 + 同人延伸 |
| `official` | 官方发布的形象设定 | 厂商公开的品牌角色 |

`status` 表示条目成熟度：`stub`（只有最小共识）→ `growing`（有设定图和提示词）→ `complete`（设定、提示词、作品都齐）。

## 署名：默认，不是门槛

早期版本把「必须有作者名」做成了准入条件，那是把两件事混在一起了：

- **许可义务**：CC BY 要求*使用的人*署名——这是许可规定的，本站不能替作者放弃
- **入库政策**：本站收不收这张图——这是我们自己定的，可以宽松

所以现在的规则是：**署名是默认动作，不是入场券。**

| `attribution` | 含义 | 页面显示 |
| --- | --- | --- |
| `named` | 知道作者 | `© 张三` |
| `pseudonym` | 只有网名/ID | `© @zhangsan` |
| `anonymous` | 作者不想被署名 | `未署名 · 作者要求匿名` |
| `unknown` | 一时查不到 | `来源待确认` |

查不到作者照收，之后补上就行。唯一不放松的是**来源线索**：每张图至少要有原帖链接或投稿 Issue 之一——那不是署名问题，是防止盗用。

不许去水印、不许裁签名、作者要撤就撤（见 [TAKEDOWN.md](./TAKEDOWN.md)）。这三条才是真的硬。

许可细节见 [LICENSE-ASSETS.md](./LICENSE-ASSETS.md)。代码 MIT，形象资产由条目自选、默认 CC BY 4.0。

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
