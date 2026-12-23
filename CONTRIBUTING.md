# 投稿指南

规则只有一条：**别把别人的名字抹掉。**

两种方式，效果一样。

## 方式一：开 Issue（推荐给大多数人）

不需要 Git，不需要装任何东西。选一个模板：

| 你想做的事 | 模板 |
| --- | --- |
| 投一张图、梗图、设定图 | 分享作品 |
| 投一份提示词 | 提交提示词 |
| 建一个新角色条目 | 新增角色 |
| 指出错误 | 纠错 |
| 要求署名更正或下架 | 权利请求 |

提交后由维护者整理。有原帖链接就可以推荐第三方作品。作者查不到时，条目里会标成「作者待确认」。

## 方式二：提 PR

### 1. 建目录

```bash
cp -r characters/_template characters/<你的角色 id>
```

`id` 用全小写英文和连字符，例如 `deepseek-whale-girl`、`claude-clawd`。目录名必须和 `character.json` 里的 `id` 一致，校验脚本会查。

### 2. 填 character.json

必填字段：

| 字段 | 说明 |
| --- | --- |
| `id` | 与目录名一致 |
| `name.zh` / `name.en` | 中文名与英文名（没有英文名就填一样的） |
| `aliases` | 别名数组，帮助搜索 |
| `owner.name` / `owner.company` | 属于哪个产品、哪家公司 |
| `category` | 模型或模型家族填 `model`，具名 Agent、CLI 或 Harness 填 `agent-harness`。以原设对应的对象为准，服装变体沿用角色档案。 |
| `origin` | `community` / `hybrid` / `official` |
| `status` | `stub` / `growing` / `complete` |
| `since` / `updated` | `YYYY`、`YYYY-MM` 或 `YYYY-MM-DD`。首次出现时间待核时可省略 `since` |
| `license` | 本站编写的设定卡和提示词的许可，见 LICENSE-ASSETS.md |
| `palette` | 角色主色，至少两项 `#rrggbb`，第一项是主色 |
| `glyph` | 一个代表汉字 |
| `summary.zh` | 一句话说清：谁的形象、谁在二创、是不是官方 |
| `links` | 官方站与上游资源库 |

完整字段见 `schema/character.schema.json`。

### Agent / Harness 形象的创作

- 工具有同厂自研模型、且已有许可允许改编的模型娘时，可以保留发型、配色和标志性道具，换上工具相关的服装、工牌或配饰。投稿时附原设、作者、许可和改动说明。
- 没有可沿用的形象时，可以按工具功能做独立设计。AI 生成稿注明使用的模型及提示词。一个模型可以有不同工具版，同一个角色的换装则放在对应档案下。

### 3. 写设定卡

`README.md` 就是角色档案的正文，建议按这个顺序：

1. **身份** — 一句话说清来龙去脉
2. **外观锚点** — 表格：锚点 / 说明 / 可信度。这是最有用的部分，写清楚「画的时候哪几项必须在」
3. **性格** — 一句话人设 + 三条行为倾向
4. **常见梗** — 社区真正在用的，不要编
5. **创作约定** — 许可、红线、商标处理
6. **待补充** — 用 `- [ ]` 列出缺口

> 不确定的地方请标「待核实」。宁可写「这里我也不确定」，也不要编一个像模像样的设定——后来的人会当真。

### 4. 放资产

```text
gallery/<id>-<短描述>.webp
gallery/manifest.json
```

```json
{
  "version": 1,
  "updated": "2026-11-30",
  "works": [
    {
      "id": "whale-chan-rice",
      "title": "今天的鲸鱼娘也在努力省 Token",
      "attribution": "named",
      "author": "作者名",
      "source": "https://example.org/original-post",
      "src": "./whale-chan-rice.webp",
      "license": "CC-BY-4.0",
      "issueUrl": "https://github.com/.../issues/12",
      "handmade": false,
      "creationType": "AI 生成 + 手工修图"
    }
  ]
}
```

只知道原帖时，可以先收录链接。

```json
{
  "id": "whale-chan-unknown",
  "title": "鲸鱼娘参考图",
  "attribution": "unknown",
  "source": "https://example.org/original-post"
}
```

可用 `url` 补单独的原图链接。填写 `src` 展示图片时，提供作者明确声明的 `license`，或有明确展示授权的 `permissionUrl`。本地图片放在对应的 `sheet/` 或 `gallery/` 里，构建时会把 `src` 写成仓库里的 raw 地址。查不到作者只会收到提示。

整张头像图集按一件作品登记。若同时收录单格预览，可参考 [DSH 作品清单](./characters/dsh-agent-conductor/gallery/manifest.json)，在作品的 `tiles` 数组中填写每格的 `id`、`name`、`description`、`row`、`column` 和 `src`。行列从 1 开始，以原图为准。可用 `aliases` 补充检索名，`profiles` 列出共用该图的角色档案 ID。作品的署名和展示授权应覆盖这些预览。

### 5. 校验

```bash
node scripts/validate.mjs
node scripts/build.mjs
node --test tests/lib.test.mjs
```

新增档案或提示词时，请在 [中文首页](./README.md) 和 [英文首页](./README.en.md) 补上入口，并按构建结果更新数量。若档案配有本库重绘的索引肖像，在角色 README 中用独立一行的 Markdown 图片语法引用，例如 `![肖像说明](../../docs/images/portraits/deepseek.webp)`。目录会把这张图和原作分开列出。

三个都过了再提交。CI 会再跑一遍，一样的要求。

正文和提示词里的链接只接受 http、https、mailto、锚点和相对路径。写成 `javascript:`、`data:` 这类可执行协议会被校验拦下，渲染时也会退化成纯文本。

## 署名与许可

署名按「能确认多少写多少」来：

- 知道作者 → `attribution: "named"`，写名字
- 只有网名 → `"pseudonym"`
- 作者不想被署 → `"anonymous"`，**同时把 `author` 留空**，别把真名留在公开 JSON 里
- 不知道 → `"unknown"`，条目里标成「作者待确认」

按作者希望的名字或网名署名。查不到作者也欢迎推荐，写上原帖链接即可，知道作者后随时可以补。分享自己的作品时，可以直接上传原图，并注明你希望大家怎么使用。

| 范围 | 许可 | 意味着 |
| --- | --- | --- |
| 仓库代码、脚本 | `MIT` | 随便用，保留版权声明 |
| 本站编写的设定与提示词 | 按条目的文档许可 | 在角色档案的 `character.json` 里查看 |
| 设定图、社区作品 | 按每件作品的授权 | 在 `manifest.json` 和原帖中查看 |

授权还在核实时，条目只留出处链接。详见 [LICENSE-ASSETS.md](./LICENSE-ASSETS.md)。

## 审核怎么走

- Issue 提交后由维护者整理，不会即时出现在仓库里。
- 维护者会核对出处、图片和公开授权，可先录入来源链接。
- 通过后维护者会把它写进 `manifest.json`，跑一遍校验，再提交。

## 内容红线

- 不收录色情、未成年性化、真实人物诽谤、政治敏感内容
- 不收录伪装成官方发布的图
- 不收录原作者已明确反对转载的作品

## 代码风格

脚本只用 Node 内置模块，不引第三方依赖——这样任何人 `clone` 下来就能跑。改脚本请保持这一点。
