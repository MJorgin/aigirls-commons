#!/usr/bin/env node
/**
 * 把 characters/ 编译成站点用的 site/data/characters.json。
 * 顺带跑一遍校验：有 error 直接中断，不产出半成品数据。
 *
 *   node scripts/build.mjs
 */
import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises'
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
const copies = []
const siteMedia = path.join(SITE_DATA, 'media')
let errors = 0

function prepareAssets(entry, kind) {
  return entry[kind].map((asset) => {
    if (!asset.src || isWebUrl(asset.src)) return asset

    const relative = localAssetPath(asset.src)
    const folder = ASSET_DIRS[kind]
    const publicPath = [entry.id, folder, ...relative.split('/')]
    copies.push({
      source: path.join(entry.dir, folder, relative),
      destination: path.join(siteMedia, ...publicPath),
    })
    return { ...asset, src: `./data/media/${publicPath.map(encodeURIComponent).join('/')}` }
  })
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
    links: meta.links ?? [],
    maintainers: meta.maintainers ?? [],
    counts: {
      sheets: entry.sheets.length,
      works: entry.works.length,
      prompts: entry.prompts.length,
    },
    // 站点顶部已经有大标题，README 里的首个 H1 不重复渲染
    readmeHtml: renderMarkdown(frame, { linkBase: base }),
    prompts: entry.prompts.map((p) => ({
      id: p.id,
      title: p.title,
      raw: p.body,
      html: renderMarkdown(p.body, { linkBase: base }),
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
await rm(siteMedia, { recursive: true, force: true })
for (const { source, destination } of copies) {
  await mkdir(path.dirname(destination), { recursive: true })
  await copyFile(source, destination)
}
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
