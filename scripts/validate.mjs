#!/usr/bin/env node
/**
 * 校验全部角色条目。
 *
 *   node scripts/validate.mjs            # 日常校验：只有硬错误才算失败
 *   node scripts/validate.mjs --strict   # 发版前自查：把「待补署名」也当失败
 *   node scripts/validate.mjs --all      # 连 _template 一起校验
 *
 * 设计前提：查不到作者是常态，不是错误。真正拦人的只有三条——
 * 没有来源线索、本地图片不存在、条目的字段自相矛盾。
 */
import { listCharacters, loadCharacter, validateCharacter } from './lib.mjs'

const argv = process.argv.slice(2)
const strict = argv.includes('--strict')
const all = argv.includes('--all')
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

  const badge = res.errors.length ? '✗' : res.warnings.length ? '~' : '✓'
  console.log(
    `${badge} ${id.padEnd(24)} 设定图 ${entry.sheets.length} · 作品 ${entry.works.length} · 提示词 ${entry.prompts.length}`
  )

  for (const e of res.errors) console.log(`    error   ${e}`)
  for (const w of res.warnings) console.log(`    ${strict ? 'error  ' : '待补  '} ${w}`)

  errors += res.errors.length
  warnings += res.warnings.length
}

const hardFail = errors + (strict ? warnings : 0)

console.log('')
if (strict) {
  console.log(`${ids.length} 个条目 · ${errors} 个错误 · ${warnings} 个待补（strict 下也算失败）`)
} else {
  console.log(`${ids.length} 个条目 · ${errors} 个错误 · ${warnings} 个待补`)
}

if (hardFail > 0) {
  console.error(strict ? '\nstrict 未通过。发版前把「待补」也补掉再提交。' : '\n校验未通过。')
  process.exit(1)
}

if (!strict && warnings > 0) {
  console.log('\n可以照常提交。页面会把待补项标成「来源待确认」，不会拦收录。')
}
