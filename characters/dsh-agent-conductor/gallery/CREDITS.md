# DSH 插画与头像署名

MJorgin 为 [DSH 指挥家](https://github.com/MJorgin/dsh-agent-conductor) 制作了这组 AI 生成插画，并提出将项目形象收录进 AIgirls。此次图鉴展示包括舰长立绘、中文封面和两张图集的单格头像。来源固定在 [`baef021`](https://github.com/MJorgin/dsh-agent-conductor/commit/baef02147c603dec32948028ce6b6e267d589e2e)。

原画与角色设计保留各自的署名和使用条件。DSH 的代码许可和本库的文档许可都不涵盖这些插画。转载、改图或另作素材包时，请按[原项目头像说明](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/assets/models/NOTICE.md)逐项核对。未写明的用途请联系相应作者。

AIgirls 另绘了舰长、MiniMax、Ark Code 和 Oh My Pi 的[全身 Q 版](../../../docs/dsh-chibi.md)。新版的[参考来源与使用条件](../../../docs/dsh-chibi.md#署名与使用)单独记录。

## 舰长立绘

- [舰长原图](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/assets/captain.webp)为 MJorgin 制作的蓝白制服版。AIgirls 保留了透明 WebP。鲸鱼娘原型来自上善无形，ZipZipPipe 加入女仆装与 DeepSeek 元素。[原型和二次设计记录](../../deepseek-whale-girl/README.md)
- [中文封面](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/docs/images/commander-zh.webp)以舰长为参考，加入海面与纸船。本库保留中文原图，另可查看[英文封面](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/docs/images/commander-en.webp)、[分享卡](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/docs/social-preview.jpg)和[生成说明](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/docs/lang/README_ZH.md#L143)。
- [AIgirls 的舰长换装示例](../../../docs/readme-art.md#鲸鱼娘的舰长换装)由本库另行绘制。

## 经典头像

[原图集](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/assets/crew-atlas.webp)由 MJorgin 根据角色参考图生成。按[工具列表](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/client.js#L743-L756)和[显示位置](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/client.js#L1496-L1505)识别。原图 1448 × 1086，每格 362 像素，界面显示正中直径 332 像素的圆形区域。

- GPT、Claude、Gemini、Grok、Kimi、Qwen [复用本图集的六枚头像](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/client.js#L1758-L1762)。原项目列明 ZipZipPipe 原设、lmy414 补全，按来源署名、非商业使用。
- TraeCode、Cursor CLI、OpenCode、Copilot CLI、WorkBuddy 和 Oh My Pi 的图格按项目中的用途命名。原项目未逐格列出这些角色的全部参考作者和再使用条件。

## 模型头像

[九宫格原图](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/assets/models/chibi.webp)由 MJorgin 使用 ImageGen 生成。原图 1254 × 1254，圆心间距略有不同。每张预览使用[项目指定的圆心和 384 像素直径](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/client.js#L1763-L1769)。下表按[原项目署名](https://github.com/MJorgin/dsh-agent-conductor/blob/baef02147c603dec32948028ce6b6e267d589e2e/assets/models/NOTICE.md#L17-L25)整理。

| 图格 | 设计来源与范围 |
| --- | --- |
| DeepSeek | 上善无形原型、ZipZipPipe 二次设计、lmy414 补全。[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) |
| GLM | ZipZipPipe 原设、lmy414 补全，署名、非商业使用。 |
| 混元、Llama | ZipZipPipe 原设，署名、非商业使用。 |
| MiMo | 甶丶原设、lmy414 补全，署名、非商业使用，原声明未标版本。 |
| 阶跃星辰 | 参考甶丶的立方灯造型。[作者投稿](https://github.com/lmy414/ai-girl-stickers/issues/19)标注 CC BY-NC，未标版本。 |
| 豆包 | 短发与红围巾参考[豆包冬装肖像](../../seed-girl/README.md#豆包冬装肖像)，品牌和原头像归各权利人。 |
| MiniMax、Ark Code | DSH 项目自设的非官方头像。 |

两组头像按 DSH 的圆形显示方式导出为透明 WebP。图格按原图从左到右、从上到下编号，起点为第 1 行第 1 列。每份图集按一件作品统计。

[回到图鉴](../README.md) · [单格与来源数据](./manifest.json) · [图像使用说明](../../../LICENSE-ASSETS.md)
