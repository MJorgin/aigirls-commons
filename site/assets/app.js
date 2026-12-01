/* AIgirls 前端渲染。 */

// 仓库 slug 由 build 写进 data/characters.json；这里是读不到时的兜底
let REPO = 'MJorgin/aigirls-commons'
const DATA_URL = './data/characters.json'

const ISSUE = (name) => `https://github.com/${REPO}/issues/new?template=${name}.yml`
const BLOB = (p) => `https://github.com/${REPO}/blob/main/${p}`

const ORIGIN_LABEL = { community: '社区二创', official: '官方', hybrid: '社区与官方' }
const CATEGORY_LABEL = { model: '模型与模型家族', product: 'AI 应用与品牌', 'agent-harness': 'Agent / Harness' }
const STATUS_LABEL = { stub: '待补全', growing: '在长', complete: '较完整' }
const LICENSE_URLS = {
  'CC0-1.0': 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC-BY-4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC-BY-SA-4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC-BY-NC-SA-4.0': 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  MIT: 'https://opensource.org/license/mit',
}

const esc = (s) =>
  String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const el = (html) => {
  const t = document.createElement('template')
  t.innerHTML = html.trim()
  return t.content.firstElementChild
}

function gradientStyle(palette) {
  const [c1, c2, c3] = [palette[0], palette[1] ?? palette[0], palette[2] ?? palette[0]]
  return `--c1:${esc(c1)};--c2:${esc(c2)};--c3:${esc(c3)}`
}

/* ------------------------------------------------------------- 共享链接 */

function wireStaticLinks() {
  document.querySelectorAll('[data-repo-link]').forEach((a) => (a.href = `https://github.com/${REPO}`))
  document.querySelectorAll('[data-doc]').forEach((a) => (a.href = BLOB(a.dataset.doc)))
  document.querySelectorAll('[data-issue]').forEach((a) => (a.href = ISSUE(a.dataset.issue)))
}

/* --------------------------------------------------------------- 首页 */

async function initIndex() {
  const grid = document.getElementById('grid')
  let payload
  try {
    payload = await fetch(DATA_URL, { cache: 'no-cache' }).then((r) => r.json())
  } catch (err) {
    grid.innerHTML = `<p class="loading">读不到 site/data/characters.json。<br>先跑 <code>node scripts/build.mjs</code>，并用本地服务器打开（不要直接双击 HTML）。</p>`
    return
  }

  if (payload.meta?.repo) { REPO = payload.meta.repo; wireStaticLinks() }

  const chars = payload.characters ?? []

  // 统计
  const s = payload.meta?.counts ?? { sheets: 0, works: 0, prompts: 0 }
  const stats = document.getElementById('stats')
  if (stats) {
    stats.innerHTML = [
      [chars.length, '角色'],
      [s.sheets, '设定图'],
      [s.prompts, '提示词'],
      [s.works, '社区作品'],
    ]
      .map(([n, label]) => `<div class="stat"><b>${n}</b><span>${label}</span></div>`)
      .join('')
  }

  // 筛选
  let category = 'all'
  let origin = 'all'
  let q = ''

  const haystack = (c) =>
    [c.name?.zh, c.name?.en, ...(c.aliases ?? []), c.owner?.name, c.owner?.company, ...(c.tags ?? []), c.summary?.zh,
      ...(c.sheets ?? []).map((sheet) => sheet.title)]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

  function render() {
    const list = chars.filter((c) => {
      if (category !== 'all' && c.category !== category) return false
      if (origin !== 'all' && c.origin !== origin) return false
      if (q && !haystack(c).includes(q)) return false
      return true
    })

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1">没有匹配的条目。<a href="${ISSUE(
        'new-character'
      )}" rel="noreferrer">提一个？</a></div>`
      return
    }

    grid.innerHTML = ''
    for (const c of list) {
      grid.appendChild(
        el(`
        <a class="card" href="./character.html?id=${encodeURIComponent(c.id)}">
          <div class="cover" style="${gradientStyle(c.palette)}">
            <span class="origin">${esc(CATEGORY_LABEL[c.category] ?? ORIGIN_LABEL[c.origin])}</span>
            <span class="glyph">${esc(c.glyph)}</span>
          </div>
          <div class="card-body">
            <div class="card-title">
              <h3>${esc(c.name.zh)}</h3>
              ${c.name.en && c.name.en !== c.name.zh ? `<span class="en">${esc(c.name.en)}</span>` : ''}
            </div>
            <div class="card-owner">${esc(c.owner.name)}${c.origin === 'community' ? ' · 非官方' : ''}</div>
            <p class="card-summary">${esc(c.summary?.zh ?? '')}</p>
            <div class="tags">${(c.tags ?? []).slice(0, 4).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
            <div class="card-foot">
              <span class="pill ${esc(c.status)}" title="${esc(STATUS_LABEL[c.status] ?? '')}">${esc(c.status)}</span>
              <span class="dot"></span><span>${c.counts.sheets} 图</span>
              <span class="dot"></span><span>${c.counts.prompts} 提示词</span>
              <span class="dot"></span><span>${c.counts.works} 作品</span>
            </div>
          </div>
        </a>`)
      )
    }
  }

  document.getElementById('search')?.addEventListener('input', (e) => {
    q = e.target.value.trim().toLowerCase()
    render()
  })

  document.querySelectorAll('#chips .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      origin = btn.dataset.origin
      document.querySelectorAll('#chips .chip').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)))
      render()
    })
  })

  const categoryButtons = document.querySelectorAll('#categories .chip')
  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      category = btn.dataset.category
      categoryButtons.forEach((button) => button.setAttribute('aria-pressed', String(button === btn)))
      render()
    })
  })

  render()
}

/* ------------------------------------------------------------- 详情页 */

async function initCharacter() {
  const root = document.getElementById('detail')
  const id = new URLSearchParams(location.search).get('id')

  let payload
  try {
    payload = await fetch(DATA_URL, { cache: 'no-cache' }).then((r) => r.json())
  } catch {
    root.innerHTML = `<div class="wrap"><p class="loading">读不到数据。先跑 <code>node scripts/build.mjs</code> 并用本地服务器打开。</p></div>`
    return
  }

  if (payload.meta?.repo) { REPO = payload.meta.repo; wireStaticLinks() }

  const c = (payload.characters ?? []).find((x) => x.id === id)
  if (!c) {
    root.innerHTML = `<div class="wrap"><p class="loading">没有这个角色。<a href="./index.html">回图鉴</a></p></div>`
    return
  }

  const citation = `《${c.name.zh}》角色档案 · AIgirls · ${BLOB(`characters/${c.id}/README.md`)}`

  const sheets = c.sheets ?? []
  const works = c.works ?? []

  root.innerHTML = `
    <div class="detail-hero" style="${gradientStyle(c.palette)}">
      <div class="wrap">
        <div class="crumb"><a href="./index.html">图鉴</a> / ${esc(c.id)}</div>
        <h1>${esc(c.name.zh)}</h1>
        <p class="alias">${esc((c.aliases ?? []).join(' · ') || c.name.en || '')}</p>
        <div class="detail-meta">
          <span class="pill ${esc(c.status)}">${esc(STATUS_LABEL[c.status] ?? c.status)}</span>
          ${c.category ? `<span class="pill">${esc(CATEGORY_LABEL[c.category])}</span>` : ''}
          <span class="pill">${esc(ORIGIN_LABEL[c.origin])}</span>
          <span class="pill">${esc(c.owner.name)}</span>
        </div>
      </div>
      <span class="detail-glyph" aria-hidden="true">${esc(c.glyph)}</span>
    </div>

    <div class="wrap">
      <div class="detail-grid">
        <div class="main-col">
          <div class="prose" id="readme">${c.readmeHtml}</div>

          <section class="prose">
            <h2>提示词<span class="count">${c.prompts.length}</span></h2>
            ${
              c.prompts.length
                ? c.prompts
                    .map(
                      (p) => `
                <details class="prompt">
                  <summary>${esc(p.title)}<button class="copy" data-copy="${esc(p.id)}">复制原文</button></summary>
                  <div class="prompt-body" data-raw-id="${esc(p.id)}">${p.html}</div>
                </details>`
                    )
                    .join('')
                : `<div class="empty">还没有提示词。<a href="${ISSUE('prompt')}" rel="noreferrer">投一份</a></div>`
            }
          </section>

          <section class="prose">
            <h2>设定图<span class="count">${sheets.length}</span></h2>
            ${
              sheets.length
                ? `<div class="asset-grid sheet-grid">${sheets.map(assetCard).join('')}</div>`
                : `<div class="empty">还没有设定图。<a href="${ISSUE('artwork')}" rel="noreferrer">投稿一张</a></div>`
            }
          </section>

          <section class="prose">
            <h2>社区作品<span class="count">${works.length}</span></h2>
            ${
              works.length
                ? `<div class="asset-grid">${works.map(assetCard).join('')}</div>`
                : `<div class="empty">作品墙还是空的。<a href="${ISSUE('artwork')}" rel="noreferrer">投第一张</a>——梗图、插画、贴纸、手绘都收。</div>`
            }
          </section>
        </div>

        <aside class="side">
          <div class="side-card">
            <h4>档案</h4>
            <dl class="kv">
              <div class="kv-row"><dt>厂商</dt><dd>${esc(c.owner.company ?? c.owner.name)}</dd></div>
              <div class="kv-row"><dt>来源</dt><dd>${esc(ORIGIN_LABEL[c.origin])}</dd></div>
              ${c.since ? `<div class="kv-row"><dt>起始</dt><dd>${esc(c.since)}</dd></div>` : ''}
              <div class="kv-row"><dt>更新</dt><dd>${esc(c.updated)}</dd></div>
              <div class="kv-row"><dt>文档许可</dt><dd>${esc(c.license)}</dd></div>
              <div class="kv-row"><dt>维护</dt><dd>${esc((c.maintainers ?? []).join(' ') || '待认领')}</dd></div>
            </dl>
          </div>

          <div class="side-card">
            <h4>引用这份档案</h4>
            <p style="margin:0 0 10px;font-size:12.5px;color:var(--text-dim);line-height:1.6">${esc(
              citation
            )}</p>
            <button class="copy" data-copy-credit="${esc(citation)}" style="margin:0;width:100%">复制档案引用</button>
          </div>

          ${
            (c.links ?? []).length
              ? `<div class="side-card"><h4>链接</h4><div class="side-links">${c.links
                  .map((l) => `<a href="${esc(l.url)}" rel="noreferrer">${esc(l.label)}</a>`)
                  .join('')}</div></div>`
              : ''
          }

          <div class="side-card">
            <h4>给这个条目补内容</h4>
            <div class="side-links">
              <a href="${ISSUE('artwork')}" rel="noreferrer">投作品 / 设定图</a>
              <a href="${ISSUE('prompt')}" rel="noreferrer">投提示词</a>
              <a href="${ISSUE('fix')}" rel="noreferrer">纠错或补充设定</a>
              <a href="${ISSUE('takedown')}" rel="noreferrer">申请人署名或下架</a>
            </div>
          </div>
        </aside>
      </div>
    </div>`

  // 复制提示词
  const rawMap = Object.fromEntries(c.prompts.map((p) => [p.id, p.raw]))
  root.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault()
      e.stopPropagation()
      const text = rawMap[btn.dataset.copy] ?? ''
      await copy(text, btn)
    })
  })

  root.querySelectorAll('[data-copy-credit]').forEach((btn) => {
    btn.addEventListener('click', () => copy(btn.dataset.copyCredit, btn))
  })
}

const CREDIT = {
  named: (a) => a.author,
  pseudonym: (a) => a.author,
  anonymous: () => '未署名 · 作者要求匿名',
  unknown: () => '作者待确认',
}

function assetCard(a) {
  const mode = a.attribution ?? (String(a.author ?? '').trim() ? 'named' : 'unknown')
  const credit = (CREDIT[mode] ?? CREDIT.unknown)(a)
  const soft = mode === 'unknown' || mode === 'anonymous'
  const source = /^https?:\/\//i.test(a.source) ? a.source : a.issueUrl
  const licenseUrl = Object.hasOwn(LICENSE_URLS, a.license) ? LICENSE_URLS[a.license] : ''
  const title = a.title ?? '未命名'
  const copyCredit = [`《${title}》`, credit, source, a.license, licenseUrl, a.permissionUrl].filter(Boolean).join(' · ')
  const img = a.src
    ? `<img src="${esc(a.src)}" alt="${esc(title)}" loading="lazy">`
    : ''
  return `
    <figure class="asset">
      ${img}
      <figcaption class="asset-cap">
        <b>${esc(title)}</b>
        <span class="${soft ? 'unattributed' : ''}">${esc(credit)}</span>
        <span>${licenseUrl ? `<a href="${esc(licenseUrl)}" rel="noreferrer">${esc(a.license)}</a>${a.license.startsWith('CC-BY-NC') ? ' · 限非商业使用' : ''}` : '再使用许可待确认'}</span>
        ${a.permissionUrl ? `<span><a href="${esc(a.permissionUrl)}" rel="noreferrer">查看授权说明</a></span>` : ''}
        ${a.note ? `<p>${esc(a.note)}</p>` : ''}
        <div class="asset-actions">
          ${a.url && a.url !== source ? `<a href="${esc(a.url)}" rel="noreferrer">查看图片</a>` : ''}
          ${source ? `<a href="${esc(source)}" rel="noreferrer">查看出处</a>` : ''}
          ${!soft ? `<button type="button" class="copy" data-copy-credit="${esc(copyCredit)}">复制署名</button>` : ''}
        </div>
      </figcaption>
    </figure>`
}

async function copy(text, btn) {
  try {
    await navigator.clipboard.writeText(text)
    const old = btn.textContent
    btn.textContent = '已复制'
    setTimeout(() => (btn.textContent = old), 1400)
  } catch {
    btn.textContent = '复制失败'
  }
}

/* --------------------------------------------------------------- 启动 */

wireStaticLinks()
if (document.getElementById('grid')) initIndex()
if (document.getElementById('detail')) initCharacter()
