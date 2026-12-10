#!/usr/bin/env node
import { readFile } from 'node:fs/promises'
import { parseArgs } from 'node:util'

const repo = 'https://github.com/MJorgin/aigirls-commons'
const raw = 'https://raw.githubusercontent.com/MJorgin/aigirls-commons/main'
const checkoutCatalog = new URL('../../../site/data/characters.json', import.meta.url)
const categories = ['model', 'agent-harness']
const modelBaseIds = new Map([
  ['claude code', 'claude-girl'],
  ['codex', 'gpt-dragon-girl'],
  ['gemini cli', 'gemini-girl'],
  ['grok cli', 'grok-girl'],
  ['kimi cli', 'kimi-girl'],
  ['qwen code', 'qwen-daxiaojie'],
  ['zcode', 'glm-fox-girl'],
])

function normalize(name) {
  return name.normalize('NFKC').toLowerCase().replace(/[-_/·]+/g, ' ').replace(/\s+/g, ' ').trim()
}

function namesFor(character) {
  const names = [character.id, character.name.zh, character.name.en, ...character.owner.name.split('/')]
  return names.filter(Boolean).map(normalize)
}

function isModelVersion(query, name) {
  return query.startsWith(name) && /^\s*(?:(?:opus|sonnet|haiku)\s+|v\s*)?\d+(?:\.\d+)*(?:$|\s)/.test(query.slice(name.length))
}

function matchKind(query, character) {
  const names = namesFor(character)
  if (names.includes(query)) return 'name'
  const aliases = (character.aliases ?? []).map(normalize)
  if (aliases.includes(query)) return 'alias'
  if (character.category === 'model' && [...names, ...aliases].some((name) => isModelVersion(query, name))) {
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
  return {
    id: character.id,
    name: character.name,
    category: character.category ?? null,
    archive: `${repo}/tree/main/characters/${encodeURIComponent(character.id)}`,
    profile: `${repo}/blob/main/characters/${encodeURIComponent(character.id)}/README.md`,
    summary: character.summary?.zh ?? null,
    links: character.links ?? [],
    sheets: (character.sheets ?? []).map(assetInfo),
    works: (character.works ?? []).map(assetInfo),
    prompts: (character.prompts ?? []).map(({ id, title, raw }) => ({ id, title, text: raw })),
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
  const matches = characters
    .filter((character) => !values.category || character.category === values.category)
    .map((character) => ({ character, match: matchKind(query, character) }))
    .filter(({ match }) => match)
    .sort((a, b) => order.indexOf(a.match) - order.indexOf(b.match))
    .map(({ character, match }) => ({ match, ...characterInfo(character) }))
  const base = !values.category || values.category === 'agent-harness'
    ? characters.find(({ id }) => id === modelBaseIds.get(query))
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
