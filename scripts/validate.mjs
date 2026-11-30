#!/usr/bin/env node
/**
 * 校验全部角色条目。
 *
 *   node scripts/validate.mjs          # 校验正式条目
 *   node scripts/validate.mjs --all    # 连 _template 一起校验
 *
 * 有 error 就 exit 1。CI 里跑这一条，就能挡住「没署名的投稿」。
 */
import { listCharacters, loadCharacter, validateCharacter } from './lib.mjs'

const all = process.argv.includes('--all')
const ids = await listCharacters({ includeTemplate: all })

if (ids.length === 0) {
  console.error('没有找到任何角色条目：characters/ 是空的')
  process.exit(1)
}

let errors = 0
let warnings = 0

for (const id of ids) {
  const entry = await loadCharacter(id)
  const res = validateCharacter(entry)

  const badge = res.errors.length ? '✗' : res.warnings.length ? '!' : '✓'
  console.log(
    `${badge} ${id.padEnd(24)} 设定图 ${entry.sheets.length} · 作品 ${entry.works.length} · 提示词 ${entry.prompts.length}`
  )

  for (const e of res.errors) console.log(`    error   ${e}`)
  for (const w of res.warnings) console.log(`    warn    ${w}`)

  errors += res.errors.length
  warnings += res.warnings.length
}

console.log('')
console.log(`${ids.length} 个条目 · ${errors} 个错误 · ${warnings} 个提醒`)

if (errors > 0) {
  console.error('\n校验未通过。errors 必须清零才能提交。')
  process.exit(1)
}
