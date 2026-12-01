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

const CATEGORIES = ['model', 'product', 'agent-harness']
export const ORIGINS = ['official', 'community', 'hybrid']
export const STATUSES = ['stub', 'growing', 'complete']

const HEX = /^#[0-9a-fA-F]{6}$/
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/

export function isWebUrl(value) {
  return typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value) && URL.canParse(value)
}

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
      prompts.push({
        id: name.replace(/\.md$/, ''),
        title: name.replace(/\.md$/, ''),
        body: await readText(path.join(promptDir, name)),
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
    if (item.src && !hasLicense && !isWebUrl(item.permissionUrl)) {
      err(`${where} 展示图片需登记作品许可或作者的展示授权；未确认时可先保留来源链接`)
    }

    if (item.src && !isWebUrl(item.src)) {
      const relative = localAssetPath(item.src)
      const file = relative && path.join(entry.dir, ASSET_DIRS[kind], relative)
      const assetRoot = path.join(realpathSync(entry.dir), ASSET_DIRS[kind])
      if (!file || !statSync(file, { throwIfNoEntry: false })?.isFile() || !realpathSync(file).startsWith(`${assetRoot}${path.sep}`)) {
        err(`${where} 的 src 必须指向 ${ASSET_DIRS[kind]}/ 里的图片：${item.src}`)
      }
    }
  })
  return true
}

/* --------------------------------------------------- 迷你 Markdown 渲染 */

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function inline(text, linkBase) {
  let out = escapeHtml(text)
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    let h = href
    // 条目 README 里的相对链接（../../LICENSE-ASSETS.md 之类）指不到站点，
    // 直接解析成 GitHub 上的真实地址
    if (linkBase && !/^(https?:|mailto:|#|\/)/i.test(h)) {
      try {
        h = new URL(h, linkBase).href
      } catch {
        /* 保持原样 */
      }
    }
    return `<a href="${h}" rel="noreferrer">${label}</a>`
  })
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  return out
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
