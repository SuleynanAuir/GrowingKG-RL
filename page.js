const byId = id => document.getElementById(id)
const icons = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  pause: '<path stroke-width="4" d="M8 5v14M16 5v14"/>',
  paper: '<path d="M5 3h10l4 4v14H5zM14 3v6h5M9 13h6M9 17h6"/>',
  play: '<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke="none" d="M10 7.5v9l7-4.5z"/>',
  chart: '<path d="M3 3v18h18M7 16v-4m6 4V5m6 11V9"/>',
  github: '<path stroke="none" fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.57.11.78-.25.78-.55v-2.14c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.14c0 .3.21.67.79.55A11.5 11.5 0 0 0 12 .7Z"/>'
}
function updateIcon(el){
  el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[el.dataset.icon]+'</svg>'
}
document.querySelectorAll('.icon').forEach(updateIcon)
document.addEventListener('click', e=>{
  if(!e.target.closest('#menu summary')) byId('menu').open=false
})
document.addEventListener('keydown', e=>{
  if(e.key==='Escape') byId('menu').open=false
})
const viewer=byId('viewer')
for (const link of document.querySelectorAll('.zoom')) {
  link.addEventListener('click', e=>{
    if (e.ctrlKey || e.metaKey) return
    e.preventDefault()
    const image=viewer.querySelector('img')
    image.src=link.href
    image.alt=link.querySelector('img').alt
    viewer.showModal()
    viewer.scrollLeft=0
  })
}
viewer.addEventListener('click',e=>{
  if(e.target.tagName!=='IMG') viewer.close()
})
let cumulative=0
const turns=questions.map(steps=>{
  const gain=steps.reduce((sum,r)=>sum+r[1],0)
  const cost=steps.reduce((sum,r)=>sum+r[2],0)
  const net=gain-cost
  cumulative+=net
  return {steps,gain,cost,net,cumulative}
})
const slider=byId('turn'), chart=byId('chart')
let mode='sum'
const signed=n=>(n>0?'+':'')+n.toFixed(3)
function draw(){
  const w=chart.clientWidth,h=chart.clientHeight
  const ratio=window.devicePixelRatio||1
  chart.width=w*ratio
  chart.height=h*ratio
  const c=chart.getContext('2d')
  c.scale(ratio,ratio)
  const values=turns.map(t=>mode==='sum'?t.cumulative:t.net)
  const ticks=mode==='sum'?[0,3,6,9,12,15]:[-.5,0,.5,1,1.5,2,2.5]
  const x=i=>34+i*(w-51)/(values.length-1)
  const y=n=>h-29-(n-ticks[0])*(h-51)/(ticks.at(-1)-ticks[0])
  const active=Number(slider.value)-1
  function path(points,color,width=1){
    c.beginPath()
    for(const p of points) c.lineTo(...p)
    c.strokeStyle=color
    c.lineWidth=width
    c.stroke()
  }
  c.font='12px Arial'
  c.textAlign='right'
  c.fillStyle='#5b7087'
  for(const n of ticks){
    path([[x(0),y(n)],[x(22),y(n)]],n===0?'#97a8b9':'#e4ebef')
    c.fillText(n,25,y(n)+4)
  }
  c.textAlign='center'
  for(const i of [0,4,9,14,19,22]) c.fillText(i+1,x(i),h-7)
  const points=values.map((n,i)=>[x(i),y(n)])
  if(mode==='sum'){
    path(points,'#137d71',2.5)
    c.lineTo(x(22),y(0))
    c.lineTo(x(0),y(0))
    const bg=c.createLinearGradient(0,0,0,h)
    bg.addColorStop(0,'#159c8930')
    bg.addColorStop(1,'#159c8900')
    c.fillStyle=bg
    c.fill()
  }
  c.setLineDash([3,4])
  path([[x(active),17],[x(active),h-28]],'#698399')
  c.setLineDash([])
  points.forEach(([px,py],i)=>{
    const color=values[i]<0?'#c9532e':'#10786c'
    if(mode==='step') path([[px,y(0)],[px,py]],color,3)
    c.beginPath()
    c.arc(px,py,i===active?5.5:3.2,0,Math.PI*2)
    c.fillStyle=color
    c.fill()
    c.strokeStyle='#fff'
    c.lineWidth=1.3
    c.stroke()
  })
  c.fillStyle='#154b4b'
  c.font='bold 13px Arial'
  const labelX=Math.min(w-28,Math.max(44,x(active)))
  const labelY=Math.max(14,values[active]<0 ? y(0)-12 : y(values[active])-12)
  c.fillStyle='rgba(255,255,255,.95)'
  c.fillRect(labelX-24,labelY-13,48,16)
  c.fillStyle=values[active]<0?'#aa4120':'#154b4b'
  c.fillText(values[active].toFixed(3),labelX,labelY)
}
function refresh(){
  const turn=Number(slider.value)
  const t=turns[turn-1]
  byId('prev').disabled=turn===1
  byId('next').disabled=turn===turns.length
  const stats=['第 '+turn+' 次追问','收益 '+t.gain.toFixed(3),'成本 '+t.cost.toFixed(3),'净回报 '+signed(t.net),'累计 '+signed(t.cumulative)]
  byId('readout').replaceChildren(...stats.map((s,i)=>{
    const el=document.createElement(i===0?'strong':'span')
    el.textContent=s
    return el
  }))
  byId('show-actions').textContent='查看本次追问的 '+t.steps.length+' 个动作'
  const table=byId('actions')
  table.replaceChildren()
  for(const [name,gain,cost] of t.steps){
    const row=table.insertRow()
    for(const value of [name,gain.toFixed(3),cost.toFixed(3),signed(gain-cost)]) row.insertCell().textContent=value
  }
  draw()
}
for(const id of ['sum','step']) byId(id).onclick=()=>{
  mode=id
  for(const button of ['sum','step']) byId(button).setAttribute('aria-pressed',button===id)
  draw()
}
let timer=null
const autoButton=byId('autoplay')
function setPlaying(play){
  clearInterval(timer)
  timer=null
  autoButton.setAttribute('aria-pressed',play)
  autoButton.setAttribute('aria-label',play?'暂停回放':'自动播放追问')
  const icon=autoButton.firstElementChild
  icon.dataset.icon=play?'pause':'play'
  updateIcon(icon)
  if(!play)return
  if(slider.valueAsNumber===turns.length) slider.value=1
  refresh()
  timer=setInterval(()=>{
    slider.stepUp()
    refresh()
    if(slider.valueAsNumber===turns.length) setPlaying(false)
  },1450)
}
function selectTurn(index) {
  setPlaying(false)
  slider.value=index
  refresh()
}
autoButton.onclick=()=>setPlaying(timer===null)
byId('prev').onclick=()=>selectTurn(slider.valueAsNumber-1)
byId('next').onclick=()=>selectTurn(slider.valueAsNumber+1)
slider.oninput=()=>selectTurn(slider.value)
chart.onclick=e=>selectTurn(1+Math.round((e.offsetX-34)*(turns.length-1)/(chart.clientWidth-51)))
for(const button of document.querySelectorAll('[data-jump]')){
  button.onclick=()=>{
    const peak=button.dataset.jump==='21'
    byId(peak?'sum':'step').click()
    selectTurn(button.dataset.jump)
    chart.scrollIntoView({block:'center'})
  }
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden) setPlaying(false)
})
new ResizeObserver(draw).observe(chart)
refresh()

const checks=[
  ['曲线对应哪一组试样？','先从图例读取试样编号，再到配方表中找出实验组和对照组。只有配方与编号对应起来，图谱才能把性能变化连到具体材料。'],
  ['两组试样经历了相同的热震过程吗？','对照实验方法中的温差、保温时间、冷却介质和循环次数。若一组水冷、一组空冷，就要分别记录冷却条件，暂缓把强度差异归因于配方。'],
  ['纵轴记录的是强度还是强度保持率？','残余强度通常以 MPa 表示，保持率则需要对照初始强度计算。若只有百分比而缺少初始值，就保留该指标和数据缺口，避免推算绝对强度。']
]
for(const button of document.querySelectorAll('[data-example]')){
  button.onclick=()=>{
    for(const b of button.parentElement.children)b.setAttribute('aria-pressed',b===button)
    const [title,explanation]=checks[button.dataset.example]
    byId('example').querySelector('h3').textContent=title
    byId('example').querySelector('p').textContent=explanation
  }
}
const groups=new Map()
for(const {steps} of turns){
  for(const [action,gain,cost] of steps){
    const group=groups.get(action) || {action,count:0,net:0}
    group.count++
    group.net+=gain-cost
    groups.set(action,group)
  }
}
let metric='net',expanded=false
function drawBars(){
  const rows=[...groups.values()].sort((a,b)=>b[metric]-a[metric])
  const max=rows[0][metric]
  const min=expanded ? Math.min(0,rows.at(-1)[metric]) : 0
  const scale=100/(max-min)
  const list=byId('bars')
  list.replaceChildren()
  for(const row of expanded?rows:rows.slice(0,6)){
    const line=document.createElement('div')
    const name=document.createElement('span')
    name.textContent=row.action
    const track=document.createElement('div')
    const bar=document.createElement('i')
    const amount=row[metric]
    track.style.setProperty('--zero',-min*scale+'%')
    bar.style.left=(Math.min(0,amount)-min)*scale+'%'
    bar.style.width=Math.abs(amount)*scale+'%'
    if(amount<0) bar.className='negative'
    track.append(bar)
    const value=document.createElement('span')
    value.textContent=metric==='net'?signed(amount):amount+' 次'
    line.append(name,track,value)
    list.append(line)
  }
  byId('expand-bars').setAttribute('aria-expanded',expanded)
  byId('expand-bars').textContent=expanded?'收起 ↑':'展开全部 '+rows.length+' 类动作 ↓'
}
for(const field of ['net','count']){
  byId('by-'+field).onclick=()=>{
    metric=field
    byId('by-net').setAttribute('aria-pressed',field==='net')
    byId('by-count').setAttribute('aria-pressed',field==='count')
    drawBars()
  }
}
byId('expand-bars').onclick=()=>{ expanded=!expanded;drawBars() }
drawBars()

// Keep the current article section visible in the desktop navigation.
const sectionLinks=[...document.querySelectorAll('.nav-shell > nav a')]
const sections=sectionLinks.map(link=>document.querySelector(link.hash))
function highlightSection(){
  const cutoff=Math.min(220,window.innerHeight*.3)
  const current=sections.findLastIndex(section=>section.getBoundingClientRect().top<=cutoff)
  sectionLinks.forEach((link,index)=>{
    if(index===current)link.setAttribute('aria-current','location')
    else link.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',highlightSection,{passive:true})
highlightSection()
