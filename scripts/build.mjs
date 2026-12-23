#!/usr/bin/env node
/**
 * 把 characters/ 编译成给 skill 用的 site/data/characters.json。
 * 顺带跑一遍校验：有 error 直接中断，不产出半成品数据。
 *
 *   node scripts/build.mjs
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import {
  REPO,
  SITE_DATA,
  ASSET_DIRS,
  isWebUrl,
  localAssetPath,
  listCharacters,
  loadCharacter,
  validateCharacter,
  renderMarkdown,
} from './lib.mjs'

const ids = await listCharacters()
if (ids.length === 0) {
  console.error('characters/ 里没有条目')
  process.exit(1)
}

const characters = []
let errors = 0

/** 图鉴肖像是本库重绘的索引图，和来源作品、设定图分开返回。 */
const RAW_BASE = `https://raw.githubusercontent.com/${REPO}/main`
function readPortrait(markdown) {
  const portrait = /^!\[([^\]\n]+)\]\(\.\.\/\.\.\/(docs\/images\/portraits\/[a-z0-9-]+\.webp)\)\s*$/m.exec(markdown)
  if (!portrait) return
  return {
    description: portrait[1],
    image: `${RAW_BASE}/${portrait[2]}`,
    credits: `https://github.com/${REPO}/blob/main/docs/readme-art.md#十二张展示卡的修订`,
  }
}

function prepareAssets(entry, kind) {
  const folder = ASSET_DIRS[kind]
  function publicSrc(src) {
    if (isWebUrl(src)) return src
    const relative = localAssetPath(src)
    const publicPath = [entry.id, folder, ...relative.split('/')]
    return `${RAW_BASE}/characters/${publicPath.map(encodeURIComponent).join('/')}`
  }
  return entry[kind].map(asset => ({
    ...asset,
    ...(asset.src && { src: publicSrc(asset.src) }),
    ...(asset.tiles && { tiles: asset.tiles.map(tile => ({ ...tile, src: publicSrc(tile.src) })) }),
  }))
}

for (const id of ids) {
  const entry = await loadCharacter(id)
  const res = validateCharacter(entry)
  if (res.errors.length) {
    errors += res.errors.length
    console.error(`✗ ${id}`)
    res.errors.forEach((e) => console.error(`    ${e}`))
    continue
  }
  for (const w of res.warnings) console.warn(`! ${id}: ${w}`)

  const { meta } = entry
  // 条目 README 里的相对链接按 GitHub 仓库位置解析
  const base = `https://github.com/${REPO}/blob/main/characters/${id}/`
  const frame = entry.readme.replace(/^#\s+.*(\r?\n|$)/, '')
  characters.push({
    id,
    name: meta.name,
    aliases: meta.aliases ?? [],
    owner: meta.owner,
    category: meta.category,
    origin: meta.origin,
    status: meta.status,
    since: meta.since,
    updated: meta.updated,
    license: meta.license,
    palette: meta.palette,
    glyph: meta.glyph,
    tags: meta.tags ?? [],
    summary: meta.summary,
    portrait: readPortrait(frame),
    links: meta.links ?? [],
    maintainers: meta.maintainers ?? [],
    counts: {
      sheets: entry.sheets.length,
      works: entry.works.length,
      prompts: entry.prompts.length,
    },
    // 角色名已单列，略去 README 里的首个 H1
    readmeHtml: renderMarkdown(frame, { linkBase: base }),
    prompts: entry.prompts.map((p) => ({
      id: p.id,
      title: p.title,
      raw: p.body,
      html: renderMarkdown(p.body, { linkBase: `${base}prompts/` }),
    })),
    works: prepareAssets(entry, 'works'),
    sheets: prepareAssets(entry, 'sheets'),
  })
}

if (errors > 0) {
  console.error(`\n${errors} 个错误，已中断，未写入数据文件。`)
  process.exit(1)
}

const payload = {
  meta: {
    // 不写生成时间：让同一份内容每次 build 出一样的文件，diff 才干净
    repo: REPO,
    total: characters.length,
    counts: {
      sheets: characters.reduce((n, c) => n + c.counts.sheets, 0),
      works: characters.reduce((n, c) => n + c.counts.works, 0),
      prompts: characters.reduce((n, c) => n + c.counts.prompts, 0),
    },
  },
  characters,
}

await mkdir(SITE_DATA, { recursive: true })
const out = path.join(SITE_DATA, 'characters.json')
await writeFile(out, JSON.stringify(payload, null, 2) + '\n', 'utf8')

console.log('')
for (const c of characters) {
  console.log(
    `  ${c.glyph}  ${c.id.padEnd(24)} ${String(c.counts.sheets).padStart(2)} 图 · ${String(
      c.counts.works
    ).padStart(3)} 作品 · ${String(c.counts.prompts).padStart(2)} 提示词`
  )
}
console.log('')
console.log(`写入 ${path.relative(process.cwd(), out)}  ·  ${characters.length} 个角色`)
