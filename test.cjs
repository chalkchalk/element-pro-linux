const assert=require('node:assert/strict')
const w=new(require('jsdom').JSDOM)('<!doctype html><body></body>',{runScripts:'outside-only'}).window
w.eval(require('fs').readFileSync('dist/pro.js','utf8'))
const samples=[
 ['$x^2$',1],['$$E=mc^2$$',1],['\\(x\\)',1],['\\[x\\]',1],
 ['\\[\nx\n=\ny\n-\nz\n\\]',1],
 ['|a|b|\n|---|---|\n|\\(\\|x\\|\\)|1|',1],
 ['`$x$`\n\n```\n$x$\n```\n\n$x$',1],['$10 and $20',0]
]
for(const [s,n] of samples){
 w.document.body.innerHTML=w.proMath('',s)
 assert.equal(w.document.querySelectorAll('.katex-html').length,n,s)
}

async function checkCallCleanup() {
  const jobs = [], cleared = []
  const frame = w.document.createElement('iframe')
  frame.src = 'vector://vector/webapp/widgets/element-call/#?roomId=fixture'
  w.document.body.append(frame)
  const member = device => ({
    getContent: () => ({device_id:device,application:'m.call'}),
    getSender: () => 'me', getId: () => device, getStateKey: () => device
  })
  let current = member('desktop')
  const room = {currentState:{getStateEvents:(_,key)=>key?current:[current,member('phone')]}}
  const client = {getUserId:()=> 'me',getDeviceId:()=> 'desktop',getRoom:id=>id==='fixture'&&room,
    sendStateEvent:async (...args)=>cleared.push(args)}
  w.mxMatrixClientPeg = {get:()=>client}
  w.setTimeout = callback => jobs.push(callback)
  const close = () => w.dispatchEvent(new w.MessageEvent('message',{
    source:frame.contentWindow,data:{api:'fromWidget',action:'io.element.close'}}))
  close()
  assert.equal(jobs.length,1)
  await jobs.shift()()
  assert.equal(cleared.length,0)
  close()
  frame.remove()
  current = member('replacement')
  await jobs.shift()()
  assert.equal(cleared.length,0)
  current = member('desktop')
  w.document.body.append(frame)
  close()
  frame.remove()
  await jobs.shift()()
  assert.equal(cleared.length,1)
  assert.equal(cleared[0][3],'desktop')
  console.log('call cleanup passed')
}
checkCallCleanup().catch(error=>{console.error(error);process.exitCode=1})
