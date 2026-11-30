/**
 * 共享逻辑：读取角色条目、校验、把一个迷你 Markdown 子集渲染成 HTML。
 * 只用 Node 内置模块，不需要 npm install。
 */
import { readdir, readFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const CHARS_DIR = path.join(ROOT, 'characters')
export const SITE_DATA = path.join(ROOT, 'site', 'data')

/** 允许的形象资产许可。代码许可固定为 MIT，见 LICENSE。 */
export const LICENSES = {
  'CC0-1.0': { commercial: true, attribution: false },
  'CC-BY-4.0': { commercial: true, attribution: true },
  'CC-BY-SA-4.0': { commercial: true, attribution: true, shareAlike: true },
  'CC-BY-NC-SA-4.0': { commercial: false, attribution: true, shareAlike: true },
  'MIT': { commercial: true, attribution: true },
}

export const ORIGINS = ['official', 'community', 'hybrid']
export const STATUSES = ['stub', 'growing', 'complete']

const HEX = /^#[0-9a-fA-F]{6}$/
const DATE = /^\d{4}(-\d{2}(-\d{2})?)?$/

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
 * 校验的核心不是字段齐全，而是「每一份资产都能追到一个人」。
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
  if (!ORIGINS.includes(meta.origin)) err(`origin 必须是 ${ORIGINS.join(' / ')}`)
  if (!STATUSES.includes(meta.status)) err(`status 必须是 ${STATUSES.join(' / ')}`)

  if (!LICENSES[meta.license]) {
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
  if (!DATE.test(meta.since ?? '')) err('since 需要 YYYY-MM 或 YYYY-MM-DD')
  if (!meta.summary?.zh) err('缺少 summary.zh（卡片和详情页都用它）')
  if (!readme.trim()) err('缺少 README.md（设定卡正文）')
  if (prompts.length === 0) warn('还没有提示词，条目只能看不能复现')

  const assetErrors = checkAssets(entry, 'works', works, { id, err, warn })
  checkAssets(entry, 'sheets', sheets, { id, err, warn })

  const names = new Set()
  for (const w of [...works, ...sheets]) {
    if (w.id) {
      if (names.has(w.id)) err(`资产 id 重复：${w.id}`)
      names.add(w.id)
    }
  }

  if (assetErrors) {
    /* 已经逐条记到 errors 里了 */
  }

  return { errors, warnings }
}

function checkAssets(entry, kind, list, { id, err, warn }) {
  if (!Array.isArray(list)) {
    err(`${kind} 必须是数组`)
    return false
  }
  const labels = { works: '社区作品', sheets: '设定图' }
  list.forEach((item, i) => {
    const where = `${labels[kind]}[${i}]${item.id ? ` (${item.id})` : ''}`

    if (!item.author || !String(item.author).trim()) {
      err(`${where} 缺 author —— 没有作者的资产一律不收`)
    } else if (/^(未知|作者未知|unknown|n\/a)$/i.test(String(item.author).trim())) {
      warn(`${where} 作者标为「未知」，可以收，但页面上会显示为未署名`)
    }

    if (!item.source || !String(item.source).trim()) {
      err(`${where} 缺 source（原帖链接或「本人原创」）`)
    }

    if (!item.src && !item.url && !item.issueUrl) {
      err(`${where} 至少要有 src / url / issueUrl 之一`)
    }

    // 本地文件必须真的存在，防止 manifest 指向空气
    if (item.src && !/^https?:/.test(item.src)) {
      const abs = path.resolve(entry.dir, kind, item.src)
      if (!existsSync(abs)) err(`${where} 的 src 指向的文件不存在：${item.src}`)
    }

    if (kind === 'sheets' && !item.width && !item.height) {
      /* 尺寸可后补，不报错 */
    }
  })
  return true
}

/* --------------------------------------------------- 迷你 Markdown 渲染 */

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function inline(text) {
  let out = escapeHtml(text)
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>')
  out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" rel="noreferrer">$1</a>')
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  return out
}

/**
 * 只支持本项目自己用到的子集：标题、段落、无序列表、引用、表格、代码块。
 * 不用第三方库，是为了让「clone 下来就能跑」这件事成立。
 */
export function renderMarkdown(md) {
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
      out.push(`<h${level}>${inline(h[2])}</h${level}>`)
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
          head.map((c) => `<th>${inline(c)}</th>`).join('') +
          '</tr></thead><tbody>' +
          body.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') +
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
              if (!task) return `<li>${inline(t)}</li>`
              const box = task[1].toLowerCase() === 'x' ? '☑' : '☐'
              return `<li class="task"><span class="box">${box}</span>${inline(task[2])}</li>`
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
    out.push(`<p>${inline(buf.join(' '))}</p>`)
  }

  return out.join('\n')
}
