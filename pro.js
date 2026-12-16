import MarkdownIt from 'markdown-it'
import katex from 'katex'
import purifier from 'dompurify'
const md=new MarkdownIt({html:false,linkify:true}).disable('image')
const pairs={'$$':'$$','\\[':'\\]','\\(':'\\)','$':'$'}
// Protect math before block parsing (tables, Setext headings, lists).
function protect(src,env){
 const tag=env.tag
 let last=0,out=''
 const starts=/^ {0,3}(?:\x60{3,}|~{3,})[^\n]*|\x60+|\\[([]|\$\$?/gm
 for(let m;(m=starts.exec(src));){
  const at=m.index,open=m[0],a=starts.lastIndex
  if((src.slice(0,at).match(/\\+$/)?.[0].length||0)%2)continue
  const fence=/^ {0,3}(\x60{3,}|~{3,})/.exec(open)
  if(fence){
   const end=new RegExp('^ {0,3}'+fence[1][0]+'{'+fence[1].length+',}[ \\t]*$','gm')
   end.lastIndex=a
   if(!end.exec(src))break
   starts.lastIndex=end.lastIndex;continue
  }
  if(open[0]==='\x60'){
   const end=src.indexOf(open,a)
   if(end>=0)starts.lastIndex=end+open.length
   continue
  }
  if(open==='$'&&/\s/.test(src[a]))continue
  const close=pairs[open]
  let b=src.indexOf(close,a)
  while(b>=0&&src[b-1]==='\\'&&src[b-2]!=='\\')b=src.indexOf(close,b+1)
  if(b<=a||b-a>6000)continue
  const content=src.slice(a,b)
  if(open==='$'&&(/\s/.test(src[b-1])||/\d/.test(src[b+1])||content.includes('\n')))continue
  if(content.includes('\x60'))continue
  out+=src.slice(last,at)+tag+env.list.length+'!'
  env.list.push({content,markup:open})
  last=starts.lastIndex=b+close.length
 }
 return out+src.slice(last)
}
md.inline.ruler.before('text','protectedMath',(s,silent)=>{
 if(!s.src.startsWith(s.env.tag,s.pos))return false
 const id=/^(\d+)!/.exec(s.src.slice(s.pos+s.env.tag.length))
 if(!id)return false
 if(!silent)s.push('formula','',0).content=id[1]
 s.pos+=s.env.tag.length+id[0].length
 return true
})
md.renderer.rules.formula=(ts,i)=>'<span data-pro-index="'+ts[i].content+'"></span>'
window.proMath=(html,raw)=>{
 try{
 if(!raw||raw.length>70000||!/\$|\\[([]/.test(raw)||html?.includes('data-mx-maths'))return html
 const env={list:[],tag:"!EP"+crypto.randomUUID()+"!"},str=md.render(protect(raw,env),env)
 if(!env.list.length||env.list.length>100)return html
 if(str.includes(env.tag))return html
 const box=document.createElement('div')
 box.innerHTML=purifier.sanitize(str,{USE_PROFILES:{html:true},FORBID_TAGS:['img','style']})
 let count=0
 for(const span of box.querySelectorAll('[data-pro-index]')){
 const t=env.list[Number(span.dataset.proIndex)]
 span.removeAttribute('data-pro-index')
 try{
 katex.render(t.content,span,{displayMode:['$$','\\['].includes(t.markup),trust:false,maxExpand:500,maxSize:20,strict:'ignore'})
 count++
 }catch{span.textContent=t.markup+t.content+pairs[t.markup]}
 }
 return count?box.innerHTML:html
 }catch{return html}
}
document.title='Element Pro'
