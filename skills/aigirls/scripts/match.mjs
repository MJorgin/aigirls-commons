#!/usr/bin/env node
import { readFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'

const repo = 'https://github.com/MJorgin/aigirls-commons'
const raw = 'https://raw.githubusercontent.com/MJorgin/aigirls-commons/main'
const checkoutCatalog = new URL('../../../site/data/characters.json', import.meta.url)
const categories = ['model', 'agent-harness']
const modelBaseIds = new Map([
  ['claudecode', 'claude-girl'],
  ['codex', 'gpt-dragon-girl'],
  ['codexcli', 'gpt-dragon-girl'],
  ['geminicli', 'gemini-girl'],
  ['grokcli', 'grok-girl'],
  ['kimicli', 'kimi-girl'],
  ['qwencode', 'qwen-daxiaojie'],
  ['zcode', 'glm-fox-girl'],
])
const seriesByModel = new Map([
  ['claude-girl', ['opus', 'sonnet', 'haiku']],
  ['deepseek-whale-girl', ['r']],
  ['kimi-girl', ['k']],
])

function normalize(name) {
  return name.normalize('NFKC').toLowerCase().replace(/[-_/·]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function compact(value) {
  return value.replaceAll(' ', '')
}

function isModelVersion(version, id, names) {
  if (!version) return false
  const prefix = compact(version[1])
  if (version[2] === '4o') return id === 'gpt-dragon-girl' && names.includes(prefix)
  const series = ['', 'v', ...(seriesByModel.get(id) ?? [])]
  return names.some(name => series.some(label => prefix === name + label))
}

function matchKind(key, version, character) {
  const names = [character.id, character.name.zh, character.name.en, ...character.owner.name.split('/')]
    .filter(Boolean).map(normalize).map(compact)
  if (names.includes(key)) return 'name'
  const aliases = (character.aliases ?? []).map(normalize).map(compact)
  if (aliases.includes(key)) return 'alias'
  if (character.category === 'model' && isModelVersion(version, character.id, [...names, ...aliases])) {
    return 'model-family'
  }
  return null
}

async function loadCatalog(filename) {
  if (filename) return JSON.parse(await readFile(filename, 'utf8'))

  try {
    return JSON.parse(await readFile(checkoutCatalog, 'utf8'))
  } catch (error) {
    if (error.code !== 'ENOENT') throw error
  }

  const response = await fetch(`${raw}/site/data/characters.json`, { signal: AbortSignal.timeout(8000) })
  if (!response.ok) throw new Error(`Public catalog returned HTTP ${response.status}`)
  return response.json()
}

function assetInfo(asset) {
  return {
    id: asset.id,
    title: asset.title,
    author: asset.author ?? null,
    source: asset.source ?? null,
    image: asset.src ? new URL(asset.src, `${raw}/`).href : asset.url ?? null,
    license: asset.license ?? null,
    permissionUrl: asset.permissionUrl ?? null,
    note: asset.note ?? null,
  }
}

function characterInfo(character) {
  const profileBase = `${repo}/blob/main/characters/${encodeURIComponent(character.id)}`
  return {
    id: character.id,
    name: character.name,
    category: character.category ?? null,
    archive: `${repo}/tree/main/characters/${encodeURIComponent(character.id)}`,
    profile: `${profileBase}/README.md`,
    portrait: character.portrait,
    summary: character.summary?.zh ?? null,
    links: character.links ?? [],
    sheets: (character.sheets ?? []).map(assetInfo),
    works: (character.works ?? []).map(assetInfo),
    prompts: (character.prompts ?? []).map(({ id, title, raw }) => ({
      id, title, text: raw, source: `${profileBase}/prompts/${encodeURIComponent(id)}.md`,
    })),
  }
}

async function main() {
  const { values, positionals } = parseArgs({
    options: { catalog: { type: 'string' }, category: { type: 'string' }, help: { type: 'boolean' } },
    allowPositionals: true,
  })
  if (values.help) {
    console.log('Usage: node match.mjs "model or tool name" [--category model|agent-harness] [--catalog FILE]')
    return
  }

  const requested = positionals.join(' ').trim()
  const query = normalize(requested)
  if (!query) throw new Error('Provide one model or tool name. See --help.')
  if (values.category && !categories.includes(values.category)) throw new Error('Unknown category. See --help.')

  const { characters } = await loadCatalog(values.catalog)
  if (!Array.isArray(characters)) throw new Error('Invalid catalog: missing characters array.')
  const order = ['name', 'alias', 'model-family']
  const key = compact(query)
  // 保留版本号后的分隔符，避免把 GPT-4office 之类的名称识别为 GPT-4o。
  const version = /^(.*?[^\d.])(4o|\d+(?:\.\d+)*)(?: |$)/.exec(query)
  const matches = characters
    .filter((character) => !values.category || character.category === values.category)
    .map((character) => ({ character, match: matchKind(key, version, character) }))
    .filter(({ match }) => match)
    .sort((a, b) => order.indexOf(a.match) - order.indexOf(b.match))
    .map(({ character, match }) => ({ match, ...characterInfo(character) }))
  const baseId = modelBaseIds.get(key.replace(/(娘|拟人)$/, ''))
  const base = !values.category || values.category === 'agent-harness'
    ? characters.find(({ id }) => id === baseId)
    : null

  console.log(JSON.stringify({
    query: requested,
    matches,
    relatedModel: base ? characterInfo(base) : null,
  }, null, 2))
}

main().catch((error) => {
  console.error(`AIgirls lookup failed: ${error.message}`)
  process.exitCode = 1
})
