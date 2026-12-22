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

const logic = html.slice(html.indexOf('function removeRecord'),html.indexOf('let db=load'))
const {removeRecord, participation, totals, upcoming} = require('node:vm').runInNewContext(
  logic+';({removeRecord, participation, totals, upcoming})')
const events = [
 {date:'2027-01-01',time:'08:00',attendees:['a']},
 {date:today,time:'14:30',attendees:['a','b']},
 {date:today,time:'14:29',attendees:[]}
]
test('upcoming includes the current minute and sorts across years',()=>{
 assert.deepEqual(upcoming(events,today+'T14:30'),[events[1],events[0]])
})
test('participation counts events attended',()=>{
 assert.equal(participation(events,'a'),2)
 assert.equal(participation(events,'unknown'),0)
})
test('deleting a volunteer clears just their check-ins',()=>{
 const data={events:structuredClone(events),people:[{id:'a'},{id:'b'}]}
 removeRecord(data,'people','a')
 assert.equal(participation(data.events,'a'),0)
 assert.equal(participation(data.events,'b'),1)
 assert.deepEqual(data.people,[{id:'b'}])
})
test('chart counts completed and total tasks per method',()=>{
 const tasks=[{method:'Call',done:true},{method:'Call',done:false},{method:'Text',done:true}]
 assert.deepEqual([...totals(tasks,'Call')],[1,2])
 assert.deepEqual([...totals(tasks,'Email')],[0,0])
})
test('previous tasks migrate with edits and completion intact',()=>{
 const old=[{title:'My edit',group:'A',done:true,method:'Text',due:today}]
 const sandbox={localStorage:{getItem:k=>k==='rally.tasks.v1'?JSON.stringify(old):null},matchMedia:()=>({matches:false})}
 const code=html.slice(html.indexOf('const key='),html.indexOf('function removeRecord'))
 const result=require('node:vm').runInNewContext(code+';load()',sandbox)
 assert.equal(result.tasks.length,1)
 assert.equal(result.tasks[0].title,'My edit')
 assert.equal(result.tasks[0].done,true)
})
test('offline navigation falls back to the cached app shell',async()=>{
 const handlers={}
 const shell=new Response('Rally')
 const context={
  URL,Response,self:{location:{href:'https://example.org/app/sw.js'},addEventListener:(k,f)=>handlers[k]=f},
  caches:{open:async()=>({match:async url=>url==='https://example.org/app/'?shell:null})},
  fetch:async()=>{throw new Error('offline')}
 }
 require('node:vm').runInNewContext(require('node:fs').readFileSync(__dirname+'/sw.js','utf8'),context)
 for(const path of ['','index.html']){
  let response
  handlers.fetch({request:new Request('https://example.org/app/'+path),respondWith:p=>response=p})
  assert.equal(await response,shell)
 }
})
