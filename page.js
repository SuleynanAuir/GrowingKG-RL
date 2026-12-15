const byId = id => document.getElementById(id)
const icons = {
  paper: '<path d="M5 3h10l4 4v14H5zM14 3v6h5M9 13h6M9 17h6"/>',
  play: '<circle cx="12" cy="12" r="9.5"/><path fill="currentColor" stroke="none" d="M10 7.5v9l7-4.5z"/>',
  chart: '<path d="M3 3v18h18M7 16v-4m6 4V5m6 11V9"/>',
  github: '<path stroke="none" fill="currentColor" d="M12 .7a11.5 11.5 0 0 0-3.64 22.41c.57.11.78-.25.78-.55v-2.14c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.27 5.68.42.36.78 1.06.78 2.14v3.14c0 .3.21.67.79.55A11.5 11.5 0 0 0 12 .7Z"/>'
}
for(const el of document.querySelectorAll('.icon')){
  el.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[el.dataset.icon]+'</svg>'
}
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
  const labelY=values[active]<0 ? y(0)-12 : y(values[active])-12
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
byId('prev').onclick=()=>{ slider.stepDown(); refresh() }
byId('next').onclick=()=>{ slider.stepUp(); refresh() }
slider.oninput=refresh
chart.onclick=e=>{
  slider.value=1+Math.round((e.offsetX-34)*22/(chart.clientWidth-51))
  refresh()
}
new ResizeObserver(draw).observe(chart)
refresh()
