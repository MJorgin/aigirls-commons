# 投稿指南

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

提交后由维护者整理进仓库，不会自动出现在站点上。常见退回原因：只给了聊天分享链接（图片存不下来）、图糊到看不清、内容和角色无关。**没写作者不算退回理由**，标「来源待确认」照样收。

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
| `origin` | `community` / `hybrid` / `official` |
| `status` | `stub` / `growing` / `complete` |
| `since` / `updated` | `YYYY-MM` 或 `YYYY-MM-DD` |
| `license` | 见 LICENSE-ASSETS.md 的可选值 |
| `palette` | 至少两项 `#rrggbb`，站点用它生成封面渐变 |
| `glyph` | 一个汉字，做封面主视觉 |
| `summary.zh` | 一句话说清：谁的形象、谁在二创、是不是官方 |
| `links` | 官方站与上游资源库 |

完整字段见 `schema/character.schema.json`。

### 3. 写设定卡

`README.md` 会被站点直接渲染，建议按这个顺序：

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
      "source": "https://原帖链接 或 本人原创",
      "src": "./whale-chan-rice.webp",
      "license": "CC-BY-4.0",
      "issueUrl": "https://github.com/.../issues/12",
      "handmade": false,
      "creationType": "AI 生成 + 手工修图"
    }
  ]
}

查不到作者就这样写，不用编一个名字：

```json
{
  "id": "whale-chan-unknown",
  "title": "来源不明的一张",
  "attribution": "unknown",
  "source": "https://原帖链接，或填投稿 Issue",
  "src": "./whale-chan-unknown.webp"
}
```
```

只有三种情况会校验失败：**没有任何来源线索**、**声明了署名却没写名字**、**`src` 指向的文件不存在**。查不到作者只算「待补」，不拦提交。

### 5. 校验

```bash
node scripts/validate.mjs
node scripts/build.mjs
```

两个都过了再提交。CI 会再跑一遍，一样的要求。

## 署名与许可

署名按「能确认多少写多少」来：

- 知道作者 → `attribution: "named"`，写名字
- 只有网名 → `"pseudonym"`
- 作者不想被署 → `"anonymous"`，**同时把 `author` 留空**，别把真名留在公开 JSON 里
- 不知道 → `"unknown"`，页面显示「来源待确认」，之后谁指出就补

不要为了凑数把别人的图写成自己的名字。这是唯一会让人不悦的做法。

许可默认 CC BY 4.0；想限制商用可以改，但要想清楚代价（校验脚本会提醒）。

## 内容红线

- 不收录色情、未成年性化、真实人物诽谤、政治敏感内容
- 不收录伪装成官方发布的图
- 不收录原作者已明确反对转载的作品

## 代码风格

脚本只用 Node 内置模块，不引第三方依赖——这样任何人 `clone` 下来就能跑。改脚本请保持这一点。
