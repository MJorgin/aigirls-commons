#!/usr/bin/env node
/**
 * 校验全部角色条目。
 *
 *   node scripts/validate.mjs            # 日常校验：只有硬错误才算失败
 *   node scripts/validate.mjs --strict   # 自查：待补也使检查失败
 *   node scripts/validate.mjs --all      # 连 _template 一起校验
 *
 * 作者待确认会提示。图片展示所需的来源、许可和文件由构建前校验。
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
  console.error(strict ? '\nstrict 未通过，请查看上面的错误或待补项。' : '\n校验未通过。')
  process.exit(1)
}

if (!strict && warnings > 0) {
  console.log('\n可以照常提交。待补项可在后续更新中补齐。')
}
