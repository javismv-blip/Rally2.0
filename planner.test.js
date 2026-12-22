const test = require('node:test')
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname + '/index.html', 'utf8')
// Load only the pure filter function from the single-file app.
const source = html.slice(html.indexOf('function visible('),html.indexOf('function load('))
const visible = require('node:vm').runInNewContext('('+source+')')
const today = '2026-12-22'
const rows = [
  {due:'2026-12-23',done:false},
  {due:today,done:true},
  {due:today,done:false},
  {due:'2026-12-21',done:false}
]
test('open puts overdue tasks first without mutating records',()=>{
  const copy = structuredClone(rows)
  assert.deepEqual(visible(rows,'Open',today),[rows[3],rows[2],rows[0]])
  assert.deepEqual(rows,copy)
})
test('today excludes completed and other dates',()=>{
  assert.deepEqual(visible(rows,'Due today',today),[rows[2]])
})
test('done shows only completed tasks',()=>{
  assert.deepEqual(visible(rows,'Done',today),[rows[1]])
})
test('empty list stays empty',()=>assert.deepEqual(visible([],'Open',today),[]))
