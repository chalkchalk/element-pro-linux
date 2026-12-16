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
