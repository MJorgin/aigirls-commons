/**
 * 共享逻辑：读取角色条目、校验、把一个迷你 Markdown 子集渲染成 HTML。
 * 只用 Node 内置模块，不需要 npm install。
 */
import { readdir, readFile } from 'node:fs/promises'
import { existsSync, realpathSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

/** 仓库 slug，构建时写入站点数据。 */
export const REPO = 'MJorgin/aigirls-commons'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const CHARS_DIR = path.join(ROOT, 'characters')
export const SITE_DATA = path.join(ROOT, 'site', 'data')
export const ASSET_DIRS = { works: 'gallery', sheets: 'sheet' }

/** 允许的形象资产许可。代码许可固定为 MIT，见 LICENSE。 */
export const LICENSES = {
  'CC0-1.0': { commercial: true, attribution: false },
  'CC-BY-4.0': { commercial: true, attribution: true },
  'CC-BY-SA-4.0': { commercial: true, attribution: true, shareAlike: true },
  'CC-BY-NC-SA-4.0': { commercial: false, attribution: true, shareAlike: true },
  'MIT': { commercial: true, attribution: true },
}

const CATEGORIES = ['model', 'agent-harness']
export const ORIGINS = ['official', 'community', 'hybrid']
export const STATUSES = ['stub', 'growing', 'complete']

const HEX = /^#[0-9a-fA-F]{6}$/
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/
const ID_PATTERN = /^[a-z0-9][a-z0-9-]*$/

/** character.json 允许出现的字段，与 schema/character.schema.json 的 additionalProperties: false 对应。 */
const META_KEYS = new Set([
  'id', 'name', 'aliases', 'owner', 'category', 'origin', 'status',
  'since', 'updated', 'license', 'palette', 'glyph', 'tags', 'summary', 'links', 'maintainers',
])
const NESTED_KEYS = {
  name: new Set(['zh', 'en']),
  owner: new Set(['name', 'company', 'url', 'brandColor']),
  summary: new Set(['zh', 'en']),
  link: new Set(['label', 'url']),
}

export function isWebUrl(value) {
  return typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value) && URL.canParse(value)
}

const isPlainObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)
const isNonEmptyString = (v) => typeof v === 'string' && v.trim() !== ''

export function localAssetPath(src) {
  if (typeof src !== 'string') return null
  const relative = src.replace(/^\.\//, '')
  const parts = relative.split('/')
  return parts.every((part) => part && part !== '.' && part !== '..' && !/[\\:?%#]/.test(part))
    ? relative
    : null
}

/* ------------------------------------------------------------------ 读取 */

export async function listCharacters({ includeTemplate = false } = {}) {
  const entries = await readdir(CHARS_DIR, { withFileTypes: true })
  const ids = entries
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .filter((id) => includeTemplate || id !== '_template')
    .sort()
  return ids
}

async function readJson(file) {
  if (!existsSync(file)) return null
  const raw = await readFile(file, 'utf8')
  try {
    return JSON.parse(raw)
  } catch (err) {
    throw new Error(`${path.relative(ROOT, file)} 不是合法 JSON：${err.message}`)
  }
}

async function readText(file) {
  if (!existsSync(file)) return ''
  return readFile(file, 'utf8')
}

export async function loadCharacter(id) {
  const dir = path.join(CHARS_DIR, id)
  const meta = await readJson(path.join(dir, 'character.json'))
  const readme = await readText(path.join(dir, 'README.md'))

  const promptDir = path.join(dir, 'prompts')
  const prompts = []
  if (existsSync(promptDir)) {
    for (const name of (await readdir(promptDir)).sort()) {
      if (!name.endsWith('.md')) continue
      const body = await readText(path.join(promptDir, name))
      prompts.push({
        id: name.replace(/\.md$/, ''),
        title: body.match(/^#\s+(.+)$/m)?.[1].trim() || name.replace(/\.md$/, ''),
        body,
      })
    }
  }

  const gallery = (await readJson(path.join(dir, 'gallery', 'manifest.json'))) ?? { works: [] }
  const sheet = (await readJson(path.join(dir, 'sheet', 'manifest.json'))) ?? { sheets: [] }

  return {
    id,
    dir,
    meta,
    readme,
    prompts,
    works: Array.isArray(gallery.works) ? gallery.works : [],
    sheets: Array.isArray(sheet.sheets) ? sheet.sheets : [],
  }
}

/* ------------------------------------------------------------------ 校验 */

/**
 * 返回 { errors, warnings }。errors 会让 build 失败。
 * 公开条目需要可追溯的来源，展示图片需要逐件记录许可。
 */
export function validateCharacter(entry) {
  const errors = []
  const warnings = []
  const { id, meta, works, sheets, prompts, readme } = entry

  const err = (m) => errors.push(`${id}: ${m}`)
  const warn = (m) => warnings.push(`${id}: ${m}`)

  if (!meta) {
    err('缺少 character.json')
    return { errors, warnings }
  }

  checkMetaShape(meta, err)

  if (meta.id !== id) err(`character.json 的 id (${meta.id}) 与目录名 (${id}) 不一致`)
  if (!meta.name?.zh) err('缺少 name.zh')
  if (!meta.owner?.name) err('缺少 owner.name')
  if (meta.category !== undefined && !CATEGORIES.includes(meta.category)) {
    err(`category 必须是 ${CATEGORIES.join(' / ')}`)
  }
  if (!ORIGINS.includes(meta.origin)) err(`origin 必须是 ${ORIGINS.join(' / ')}`)
  if (!STATUSES.includes(meta.status)) err(`status 必须是 ${STATUSES.join(' / ')}`)

  if (!Object.hasOwn(LICENSES, meta.license)) {
    err(`license 未收录：${meta.license}，可选 ${Object.keys(LICENSES).join(' / ')}`)
  } else {
    if (meta.license.startsWith('CC-BY-NC')) {
      warn('使用了 NC 许可，商用受限，会挡住一部分采用者（这是可以的，但要想清楚）')
    }
    if (!LICENSES[meta.license].attribution) {
      warn('CC0 不要求署名；本项目的立场是仍然主动署名，页面会照常显示作者')
    }
  }

  if (!Array.isArray(meta.palette) || meta.palette.length < 2) {
    err('palette 至少两项')
  } else {
    meta.palette.forEach((c, i) => {
      if (!HEX.test(c)) err(`palette[${i}] 不是 #rrggbb：${c}`)
    })
  }

  if (!meta.glyph) err('缺少 glyph（封面用的一个汉字）')
  else if ([...meta.glyph].length > 2) warn('glyph 建议 1 个字，超过 2 个封面会挤')

  if (!DATE.test(meta.updated ?? '')) err('updated 需要 YYYY-MM 或 YYYY-MM-DD')
  if (meta.since !== undefined && !DATE.test(meta.since)) err('since 需要 YYYY、YYYY-MM 或 YYYY-MM-DD')
  if (!meta.summary?.zh) err('缺少 summary.zh（卡片和详情页都用它）')
  if (!readme.trim()) err('缺少 README.md（设定卡正文）')
  if (prompts.length === 0 && meta.status !== 'stub') warn('还没有本库整理的提示词')

  for (const [where, body] of [['README.md', readme], ...prompts.map((p) => [`prompts/${p.id}.md`, p.body])]) {
    const bad = findUnsafeLinks(body)
    if (bad.length) {
      err(`${where} 里有不允许的链接协议：${bad.join(' / ')}（只接受 http、https、mailto、锚点和相对路径）`)
    }
  }

  checkAssets(entry, 'works', works, { err, warn })
  checkAssets(entry, 'sheets', sheets, { err, warn })

  const names = new Set()
  for (const w of [...works, ...sheets]) {
    if (w.id) {
      if (names.has(w.id)) err(`资产 id 重复：${w.id}`)
      names.add(w.id)
    }
  }


  return { errors, warnings }
}

/**
 * schema/character.schema.json 里写了、但过去没有落到校验器里的规则。
 * 站点会把 links[].url 直接渲染成 href，所以这里只放行 http(s)。
 */
function checkMetaShape(meta, err) {
  const unknown = Object.keys(meta).filter((k) => !META_KEYS.has(k))
  if (unknown.length) {
    err(`character.json 有未定义的字段：${unknown.join(' / ')}（拼错了？schema 不允许额外字段）`)
  }

  for (const [key, allowed] of [
    ['name', NESTED_KEYS.name],
    ['owner', NESTED_KEYS.owner],
    ['summary', NESTED_KEYS.summary],
  ]) {
    if (meta[key] === undefined) continue
    if (!isPlainObject(meta[key])) {
      err(`${key} 必须是对象`)
      continue
    }
    const extra = Object.keys(meta[key]).filter((k) => !allowed.has(k))
    if (extra.length) err(`${key} 有未定义的字段：${extra.join(' / ')}`)
  }

  if (typeof meta.id === 'string' && meta.id !== '_template' && !ID_PATTERN.test(meta.id)) {
    err('id 只能是小写字母、数字和连字符，且以字母或数字开头')
  }

  for (const key of ['zh', 'en']) {
    if (meta.name?.[key] !== undefined && typeof meta.name[key] !== 'string') err(`name.${key} 必须是字符串`)
    if (meta.summary?.[key] !== undefined && typeof meta.summary[key] !== 'string') err(`summary.${key} 必须是字符串`)
  }

  if (meta.owner?.company !== undefined && typeof meta.owner.company !== 'string') err('owner.company 必须是字符串')
  if (meta.owner?.url !== undefined && !isWebUrl(meta.owner.url)) {
    err(`owner.url 必须是 http(s) 网页链接：${meta.owner.url}`)
  }
  if (meta.owner?.brandColor !== undefined && !HEX.test(meta.owner.brandColor)) {
    err(`owner.brandColor 不是 #rrggbb：${meta.owner.brandColor}`)
  }

  for (const key of ['aliases', 'tags', 'maintainers']) {
    if (meta[key] === undefined) continue
    if (!Array.isArray(meta[key]) || meta[key].some((v) => typeof v !== 'string')) {
      err(`${key} 必须是字符串数组`)
    }
  }
  if (Array.isArray(meta.tags) && meta.tags.length > 8) {
    err(`tags 最多 8 项，现在 ${meta.tags.length} 项`)
  }
  if (Array.isArray(meta.palette) && meta.palette.length > 4) {
    err(`palette 最多 4 项，现在 ${meta.palette.length} 项`)
  }
  if (typeof meta.summary?.zh === 'string' && [...meta.summary.zh].length < 8) {
    err('summary.zh 至少 8 个字（卡片和详情页都用它）')
  }

  if (meta.links === undefined) return
  if (!Array.isArray(meta.links)) {
    err('links 必须是数组')
    return
  }
  meta.links.forEach((link, i) => {
    if (!isPlainObject(link)) {
      err(`links[${i}] 必须是对象`)
      return
    }
    const extra = Object.keys(link).filter((k) => !NESTED_KEYS.link.has(k))
    if (extra.length) err(`links[${i}] 有未定义的字段：${extra.join(' / ')}`)
    if (!isNonEmptyString(link.label)) err(`links[${i}] 缺少 label`)
    if (!isWebUrl(link.url)) err(`links[${i}].url 必须是 http(s) 网页链接：${link.url}`)
  })
}

function checkAssets(entry, kind, list, { err, warn }) {
  if (!Array.isArray(list)) {
    err(`${kind} 必须是数组`)
    return false
  }
  const labels = { works: '社区作品', sheets: '设定图' }
  const MODES = ['named', 'pseudonym', 'anonymous', 'unknown']

  list.forEach((item, i) => {
    const where = `${labels[kind]}[${i}]${item.id ? ` (${item.id})` : ''}`
    const author = String(item.author ?? '').trim()
    const mode = item.attribution ?? (author ? 'named' : 'unknown')

    if (!MODES.includes(mode)) {
      err(`${where} 的 attribution 只能是 ${MODES.join(' / ')}`)
    }

    if ((mode === 'named' || mode === 'pseudonym') && !author) {
      err(`${where} 声明了署名（${mode}），但没有 author`)
    }

    if (mode === 'anonymous' && author) {
      err(`${where} 选择了匿名，请移除公开的 author`)
    }

    if (mode === 'unknown') {
      warn(`${where} 作者待确认`)
    }

    if (!isWebUrl(item.source) && !isWebUrl(item.issueUrl)) {
      err(`${where} 缺少原帖或投稿 Issue 的网页链接`)
    }

    for (const field of ['source', 'url', 'issueUrl', 'permissionUrl']) {
      if (field === 'source' && item.source === '本人原创' && isWebUrl(item.issueUrl)) continue
      if (item[field] && !isWebUrl(item[field])) err(`${where} 的 ${field} 必须是 http(s) 网页链接`)
    }

    const hasLicense = Object.hasOwn(LICENSES, item.license ?? '')
    if (item.license && !hasLicense) err(`${where} 的作品许可未收录：${item.license}`)
    if ((item.src || item.tiles) && !hasLicense && !isWebUrl(item.permissionUrl)) {
      err(`${where} 展示图片需登记作品许可或作者的展示授权；未确认时可先保留来源链接`)
    }

    function checkImage(src, label) {
      if (isWebUrl(src)) return
      const relative = localAssetPath(src)
      const file = relative && path.join(entry.dir, ASSET_DIRS[kind], relative)
      // 目录或文件不存在时只报错，不抛异常：校验器要能一次跑完所有条目
      const assetRoot = statSync(entry.dir, { throwIfNoEntry: false })?.isDirectory()
        ? path.join(realpathSync(entry.dir), ASSET_DIRS[kind])
        : null
      const resolved = file && statSync(file, { throwIfNoEntry: false })?.isFile() ? realpathSync(file) : null
      if (!assetRoot || !resolved || !resolved.startsWith(`${assetRoot}${path.sep}`)) {
        err(`${label} 的 src 必须指向 ${ASSET_DIRS[kind]}/ 里的图片：${src}`)
      }
    }
    if (item.src) checkImage(item.src, where)
    if (item.tiles === undefined) return
    if (!Array.isArray(item.tiles) || !item.tiles.length) {
      err(`${where} 的 tiles 必须是非空数组`)
      return
    }
    const ids = new Set()
    const positions = new Set()
    for (const [index, tile] of item.tiles.entries()) {
      const label = `${where}.tiles[${index}]`
      if (!isPlainObject(tile) || !isNonEmptyString(tile.id) || !ID_PATTERN.test(tile.id)
          || !isNonEmptyString(tile.name) || !isNonEmptyString(tile.description)) {
        err(`${label} 需要有效的 id、name 和 description`)
        continue
      }
      if (ids.has(tile.id)) err(`${label} 图格 id 重复：${tile.id}`)
      ids.add(tile.id)
      const pos = `${tile.row},${tile.column}`
      if (![tile.row, tile.column].every(n => Number.isInteger(n) && n > 0)) err(`${label} 行列从 1 开始`)
      if (positions.has(pos)) err(`${label} 图格位置重复：${pos}`)
      positions.add(pos)
      for (const key of ['aliases', 'profiles']) {
        if (tile[key] !== undefined && (!Array.isArray(tile[key]) || !tile[key].every(isNonEmptyString))) {
          err(`${label}.${key} 必须是字符串数组`)
        }
      }
      checkImage(tile.src, label)
    }
  })
  return true
}

/* ------------------------------------------------------------- 链接安全 */

// 目录把内嵌图片也列作链接，使用替代文字，不自动加载远端图片。
const MD_LINK = /!?\[([^\]]+)\]\(([^)\s]+)\)/g
const HAS_SCHEME = /^[a-z][a-z0-9+.-]*:/i
const LINK_SCHEMES = new Set(['http:', 'https:', 'mailto:'])

/**
 * 把 Markdown 的链接目标解析成可以安全写进 href 的地址。
 * 协议不在白名单里（javascript:、data:、vbscript: 等）返回 null，调用方应退化成纯文本。
 *
 * 站点会把角色 README 和提示词原样渲染成 HTML，条目又来自社区 PR，
 * 所以这里不能只做 HTML 转义：转义挡不住 `javascript:` 这类可执行协议。
 */
export function safeHref(href, linkBase) {
  if (HAS_SCHEME.test(href)) {
    try {
      return LINK_SCHEMES.has(new URL(href).protocol) ? href : null
    } catch {
      return null
    }
  }
  // 没有协议：锚点和站内绝对路径原样保留，相对路径按 base 解析。
  // 这两类都不会执行脚本，协议相对地址（//host）也只会是一次普通跳转。
  if (!linkBase || href.startsWith('#') || href.startsWith('/')) return href
  try {
    const url = new URL(href, linkBase)
    return LINK_SCHEMES.has(url.protocol) ? url.href : null
  } catch {
    return href
  }
}

/** 找出 Markdown 里协议不安全的链接目标，校验时用来把问题挡在 CI。 */
export function findUnsafeLinks(markdown) {
  const text = markdown.replace(/```[\s\S]*?```/g, '').replace(/`[^`]+`/g, '')
  const bad = new Set()
  for (const [, , href] of text.matchAll(MD_LINK)) {
    if (safeHref(href, 'https://example.invalid/') === null) bad.add(href)
  }
  return [...bad]
}

/* --------------------------------------------------- 迷你 Markdown 渲染 */

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function formatInline(text, linkBase) {
  return text
    .replace(MD_LINK, (_, label, href) => {
      const h = safeHref(href, linkBase)
      return h === null ? label : `<a href="${h}" rel="noreferrer">${label}</a>`
    })
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
}

function inline(text, linkBase) {
  // 行内代码整段保护：里面的 [a](b) 和 **b** 不该再被当成链接和加粗
  return escapeHtml(text)
    .split(/(`[^`]+`)/)
    .map((part) =>
      part.length > 2 && part.startsWith('`') && part.endsWith('`')
        ? `<code>${part.slice(1, -1)}</code>`
        : formatInline(part, linkBase)
    )
    .join('')
}

/**
 * 只支持本项目自己用到的子集：标题、段落、无序列表、引用、表格、代码块。
 * 不用第三方库，是为了让「clone 下来就能跑」这件事成立。
 */
export function renderMarkdown(md, opts = {}) {
  const linkBase = opts.linkBase
  const lines = md.replace(/\r\n/g, '\n').split('\n')
  const out = []
  let i = 0

  const isTableRow = (l) => /^\s*\|.*\|\s*$/.test(l)
  const isTableSep = (l) => /^\s*\|[\s:|-]+\|\s*$/.test(l)

  while (i < lines.length) {
    const line = lines[i]

    if (!line.trim()) { i++; continue }

    // 代码块
    if (line.startsWith('```')) {
      const buf = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++])
      i++
      out.push(`<pre><code>${escapeHtml(buf.join('\n'))}</code></pre>`)
      continue
    }

    // 标题
    const h = line.match(/^(#{1,4})\s+(.*)$/)
    if (h) {
      const level = Math.min(h[1].length + 1, 6)
      out.push(`<h${level}>${inline(h[2], linkBase)}</h${level}>`)
      i++
      continue
    }

    // 表格
    if (isTableRow(line) && i + 1 < lines.length && isTableSep(lines[i + 1])) {
      const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
      const head = cells(line)
      i += 2
      const body = []
      while (i < lines.length && isTableRow(lines[i])) body.push(cells(lines[i++]))
      out.push(
        '<div class="table-wrap"><table><thead><tr>' +
          head.map((c) => `<th>${inline(c, linkBase)}</th>`).join('') +
          '</tr></thead><tbody>' +
          body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c, linkBase)}</td>`).join('') + '</tr>').join('') +
          '</tbody></table></div>'
      )
      continue
    }

    // 引用
    if (line.startsWith('>')) {
      const buf = []
      while (i < lines.length && lines[i].startsWith('>')) {
        buf.push(lines[i].replace(/^>\s?/, ''))
        i++
      }
      out.push(`<blockquote><p>${inline(buf.join(' '))}</p></blockquote>`)
      continue
    }

    // 无序列表
    if (/^\s*[-*]\s+/.test(line)) {
      const items = []
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*]\s+/, ''))
        i++
      }
      out.push(
        '<ul>' +
          items
            .map((t) => {
              const task = t.match(/^\[( |x|X)\]\s+(.*)$/)
              if (!task) return `<li>${inline(t, linkBase)}</li>`
              const box = task[1].toLowerCase() === 'x' ? '☑' : '☐'
              return `<li class="task"><span class="box">${box}</span>${inline(task[2], linkBase)}</li>`
            })
            .join('') +
          '</ul>'
      )
      continue
    }

    // 段落
    const buf = []
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('>') &&
      !lines[i].startsWith('```') &&
      !/^\s*[-*]\s+/.test(lines[i]) &&
      !isTableRow(lines[i])
    ) {
      buf.push(lines[i++])
    }
    out.push(`<p>${inline(buf.join(' '), linkBase)}</p>`)
  }

  return out.join('\n')
}
