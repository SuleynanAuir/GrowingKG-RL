// Original schematic. Coordinates show the method, not individual experiment records.
const blue = '#4a86dd', purple = '#9270cf', green = '#32a596', coral = '#ef9460'
const ink = '#304766', pale = '#aabed3'
function illustration(id) {
  const ctx = document.getElementById(id).getContext('2d')
  ctx.scale(3, 3)
  ctx.lineJoin = ctx.lineCap = 'round'
  function finish(fill, stroke, width) {
    if (fill) { ctx.fillStyle = fill; ctx.fill() }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke() }
  }
  function box(x,y,w,h,r,fill,stroke,width=1.4) {
    ctx.beginPath()
    ctx.roundRect(x,y,w,h,r)
    finish(fill,stroke,width)
  }
  function dot(x,y,r,fill,stroke,width=1.4) {
    ctx.beginPath()
    ctx.arc(x,y,r,0,Math.PI*2)
    finish(fill,stroke,width)
  }
  function line(points,color,width=1.5) {
    ctx.beginPath()
    for (const [x,y] of points) ctx.lineTo(x,y)
    finish(null,color,width)
  }
  function label(x,y,text,size,color) {
    ctx.fillStyle=color
    ctx.font='600 '+size+'px Arial'
    ctx.textAlign='center'
    ctx.fillText(text,x,y)
  }
  return {ctx,box,dot,line,label}
}
function literature() {
  const {ctx,box,dot,line,label}=illustration('papers')
  for (const [angle,fill] of [[-.22,'#e0eafb'],[.16,'#eaf3fc'],[0,'#fff']]) {
    ctx.save()
    ctx.translate(100,85)
    ctx.rotate(angle)
    box(-48,-64,96,128,5,fill,'#546d90',1.6)
    ctx.restore()
  }
  box(42,32,43,20,4,'#df625e')
  label(63,46,'PDF',12,'white')
  for (let j=0;j<3;j++) line([[93,36+j*6],[137-j*6,36+j*6]],pale,2.8)
  line([[64,64],[136,64]],ink,3)
  line([[64,71],[115,71]],ink,3)
  for(let j=0;j<6;j++) line([[64,82+j*7],[j%3===2?84:96,82+j*7]],pale,2.2)
  for(let j=0;j<3;j++) line([[64,126+j*6],[134,126+j*6]],pale,2.2)
  box(100,79,36,33,2,'#e8f3fa')
  for(let i=0;i<4;i++) box(104+i*8,106-5*i,5,5+5*i,1,[coral,green,purple,blue][i])
  box(96,90,88,60,5,'#fff',ink,1.6)
  for(let i=0;i<3;i++) line([[106,102+i*13],[175,102+i*13]],'#dde6ed',.8)
  line([[106,98],[106,140],[176,140]],ink,1.2)
  for(const [j,col] of [blue,coral].entries()){
    const path=(j?[6,10,15,8,18,16,24]:[8,19,14,25,23,33,37]).map((h,i)=>[111+10*i,138-h])
    line(path,col,1.8)
    for(const [x,y] of path) dot(x,y,2.5,col,'white',.6)
  }
}
function graph(final) {
  const {ctx,box,dot,line,label}=illustration(final?'final':'network')
  const nodes=[
    [53,44,10,blue],[32,71,6,blue],[77,25,6,blue],[83,64,7,blue],[110,88,12,purple],
    [147,39,10,coral],[125,19,5,coral],[177,26,6,coral],[184,62,7,coral],[138,70,5,coral],
    [165,113,10,green],[184,139,6,green],[138,145,7,green],[194,96,5,green],
    [62,124,10,purple],[33,110,6,purple],[44,147,5,purple],[91,150,6,purple],
    [72,94,5,blue],[114,126,5,purple],[109,44,5,blue],[159,87,5,green]
  ]
  const edges=[[0,1],[0,2],[0,3],[1,3],[2,3],[2,20],[3,20],[3,4],[0,18],[1,15],[18,3],[18,14],[18,4],[4,14],[4,19],[4,10],[4,9],[4,5],[4,20],[5,7],[5,8],[5,6],[5,9],[6,20],[7,8],[8,9],[8,13],[8,21],[9,21],[10,21],[10,11],[10,12],[10,13],[11,12],[12,19],[13,11],[14,15],[14,16],[14,17],[14,19],[15,16],[15,18],[17,19],[17,12],[19,10]]
  for(const [x,y,r,c] of [[60,55,42,blue],[155,46,41,coral],[61,125,39,purple],[162,119,39,green]]) {
    dot(x,y,r,c+'0e')
  }
  const selected=[1,0,3,4,10,12]
  for(const [a,b] of edges) line([nodes[a],nodes[b]],final?'#ccd7e3':'#9eafc2',1.3)
  if(final) {
    const path=selected.map(i=>nodes[i])
    line(path,green+'33',10)
    line(path,green,3)
  }
  nodes.forEach(([x,y,r,c],i)=>{
    const active=final&&selected.includes(i)
    if(active) dot(x,y,r+3,'white',green,1.4)
    dot(x,y,r,final&&!active?c+'69':c,'white',1.4)
  })
  if(final) {
    ctx.setLineDash([3,3])
    line([[111,75],[111,43],[130,43]],ink,1.4)
    ctx.setLineDash([])
    box(128,17,69,51,5,'#fff',ink,1.4)
    label(162,33,'Fig. 3',11,ink)
    for(let j=0;j<3;j++)line([[138,42+6*j],[j===2?161:184,42+6*j]],pale,2.4)
    dot(191,62,13,green,'#fff',2)
    line([[185,62],[189,66],[197,57]],'#fff',2.6)
  }
}
function meeting() {
  const {ctx,box,dot,line,label}=illustration('discussion')
  function agent(x,y,c) {
    dot(x,y,23,'white',c,1.8)
    dot(x,y,20,c+'17')
    dot(x,y-5,7,c)
    ctx.beginPath()
    ctx.moveTo(x-13,y+11)
    ctx.bezierCurveTo(x-13,y-1,x+13,y-1,x+13,y+11)
    ctx.quadraticCurveTo(x,y+24,x-13,y+11)
    ctx.fillStyle=c
    ctx.fill()
  }
  for(const angle of [0,Math.PI*2/3,Math.PI*4/3]) {
    ctx.save()
    ctx.translate(109,91)
    ctx.rotate(angle)
    ctx.beginPath()
    ctx.arc(0,0,56,-1.03,-.02)
    ctx.strokeStyle='#617c9a'
    ctx.lineWidth=1.9
    ctx.stroke()
    line([[51,-6],[56,0],[60,-7]],'#617c9a',2)
    ctx.restore()
  }
  agent(109,35,blue)
  agent(58,118,purple)
  agent(160,118,green)
  box(86,72,46,33,9,'#f0f5fc',ink,1.5)
  label(109,94,'RL',16,ink)
  box(32,25,36,26,7,'#eee8fb',purple,1.25)
  label(50,44,'?',17,purple)
  line([[50,51],[54,56],[57,51]],purple,1.3)
  box(155,24,39,28,7,'#e4f5ef',green,1.3)
  line([[163,39],[168,44],[177,33]],green,2)
  line([[184,34],[184,43]],green,1.5)
  line([[180,38],[188,38]],green,1.5)
  line([[166,52],[163,57],[161,52]],green,1.3)
  dot(109,147,12,'#fff2e8',coral)
  label(109,152,'+',18,'#d6743c')
}
literature()
graph(false)
meeting()
graph(true)

// Deterministic schematic. Only the stage totals come from the recorded run.
function setupAtlas() {
  const stages = {
    base: [200,400,'综述中的基础图','从 5 份文献提取共用概念，连接材料、工艺、表征方法和性能指标。'],
    professional: [350,580,'加入研究论文的专业图','沿用基础图的概念，补充 10 份研究文献中的试样、实验条件和性能关系。'],
    meeting: [46,24,'组会提出的增量','沿证据追问后，单独记录本次组会输出的节点和关系，供会后核查。'],
    final: [288,489,'组会后的最终图','叠加组会增量，合并同名同类节点，检查关系两端，保留可回查的证据。']
  }
  const canvas=document.getElementById('atlas')
  const colors=['#3069e6','#089f90','#8b56dc','#ed8443']
  const hubs=[
    [0.21,0.38,0,'氧化铝'],[0.44,0.58,1,'热震循环'],[0.75,0.37,3,'残余强度'],
    [0.56,0.25,2,'显微结构'],[0.68,0.74,2,'断口形貌'],[0.29,0.76,0,'试样'],
    [0.35,0.19,1,'烧结温度'],[0.87,0.64,3,'强度保持率'],[0.10,0.63,0,'配方']
  ]
  let phase='final',focus=-1
  function render() {
    const w=canvas.clientWidth,h=canvas.clientHeight
    if (!w || !h) return
    const ratio=Math.min(3,window.devicePixelRatio||1)
    canvas.width=w*ratio
    canvas.height=h*ratio
    const c=canvas.getContext('2d')
    c.scale(ratio,ratio)
    const small=w<490
    const [count,edgeCount]=stages[phase]
    let seed=309
    function random(){
      seed=(seed*16807)%2147483647
      return seed/2147483647
    }
    const nodes=hubs.map(([x,y,t],i)=>({x:w*x,y:h*y,t,group:i,r:(small?6:8)+(i<4?2:0)}))
    const edges=[]
    for(let i=hubs.length;i<count;i++){
      const group=i%hubs.length,center=nodes[group]
      const angle=random()*Math.PI*2
      const radius=.15+Math.sqrt(random())*.85
      const x=center.x+Math.cos(angle)*radius*w*.135
      const y=center.y+Math.sin(angle)*radius*h*.22
      const size=1.25+random()**3*4.3
      nodes.push({x,y,r:small ? size*.74 : size,t:center.t,group})
    }
    // Separate labels' anchor points and keep surrounding nodes inside the viewport.
    for(let iteration=0;iteration<14;iteration++){
      for(let i=hubs.length;i<nodes.length;i++){
        const a=nodes[i]
        for(let j=0;j<i;j++){
          const b=nodes[j],dx=a.x-b.x,dy=a.y-b.y
          const padding=a.r+b.r+(small?2.8:5)
          if(Math.abs(dx)>padding || Math.abs(dy)>padding) continue
          const d=Math.hypot(dx,dy)||.01
          if(d>=padding) continue
          const move=(padding-d)/d*(j<hubs.length?1:.5)
          a.x+=dx*move
          a.y+=dy*move
          if(j>=hubs.length){ b.x-=dx*move; b.y-=dy*move }
        }
        a.x=Math.max(10,Math.min(w-10,a.x))
        a.y=Math.max(12,Math.min(h-12,a.y))
      }
    }
    if(phase!=='meeting'){
      edges.push([0,1],[0,3],[0,6],[0,8],[1,2],[1,3],[1,5],[1,6],[2,3],[2,4],[2,7],[3,4],[4,7],[5,8],[5,0])
    }
    for(let i=hubs.length;i<count&&edges.length<edgeCount;i++){
      const group=nodes[i].group
      const parent=i<18 || random()<.52 ? group : group+9*Math.floor(random()*Math.floor(i/9))
      edges.push([i,parent])
    }
    const connected=new Set(edges.map(([a,b])=>Math.min(a,b)*count+Math.max(a,b)))
    while(edges.length<edgeCount){
      const i=Math.floor(random()*count)
      const j=Math.floor(random()*count)
      const key=Math.min(i,j)*count+Math.max(i,j)
      if(i===j || connected.has(key)) continue
      if(Math.abs(nodes[i].x-nodes[j].x)>w*.27) continue
      connected.add(key)
      edges.push([i,j])
    }
    for(const [i,j] of edges){
      const a=nodes[i],b=nodes[j]
      const main=i<hubs.length && j<hubs.length
      c.beginPath()
      c.moveTo(a.x,a.y)
      c.lineTo(b.x,b.y)
      c.strokeStyle=a.t===b.t?colors[a.t]:'#6286bc'
      const muted = focus !== -1 && a.t !== focus && b.t !== focus
      c.globalAlpha = muted ? 0.05 : (main ? 0.52 : 0.28)
      c.lineWidth=main?1.5:.85
      c.stroke()
    }
    for(const [i,n] of nodes.entries()){
      const selected=focus<0||n.t===focus
      const color=colors[n.t]
      c.fillStyle=color
      if(i<hubs.length && selected){
        c.globalAlpha=.11
        c.beginPath()
        c.arc(n.x,n.y,n.r+7,0,Math.PI*2)
        c.fill()
      }
      c.beginPath()
      c.arc(n.x,n.y,n.r,0,Math.PI*2)
      c.globalAlpha=selected?(n.r>4?1:.75):.14
      c.fill()
      c.strokeStyle='white'
      c.lineWidth=n.r>5?1.6:.6
      c.stroke()
    }
    c.globalAlpha=1
    c.font='600 '+(small?11:12)+'px -apple-system, sans-serif'
    c.textAlign='center'
    hubs.forEach((hub,i)=>{
      const n=nodes[i]
      if((focus>=0 && focus!==n.t) || (focus===-1 && i>=(small?4:7))) return
      const name=hub[3]
      const width=c.measureText(name).width+14
      const x=Math.min(w-width/2-2,Math.max(width/2+2,n.x))
      const y=n.y+(n.y<h*.5?-24:25)
      c.beginPath()
      c.roundRect(x-width/2,y-10,width,21,5)
      c.fillStyle='rgba(255,255,255,.94)'
      c.fill()
      c.strokeStyle=colors[n.t]+'40'
      c.lineWidth=1
      c.stroke()
      c.fillStyle='#263951'
      c.fillText(name,x,y+4)
    })
  }
  const filters=document.querySelectorAll('[data-type]')
  for(const b of filters){
    b.onclick=()=>{
      const t=Number(b.dataset.type)
      focus=focus===t?-1:t
      for(const filter of filters)filter.setAttribute('aria-pressed',Number(filter.dataset.type)===focus)
      render()
    }
  }
  const phases=document.querySelectorAll('[data-phase]')
  for(const button of phases){
    button.onclick=()=>{
      phase=button.dataset.phase
      for(const b of phases)b.setAttribute('aria-pressed',b===button)
      const [nodes,edges,title,description]=stages[phase]
      document.getElementById('stage-title').textContent=title
      document.getElementById('stage-description').textContent=description
      document.getElementById('node-count').textContent=nodes
      document.getElementById('edge-count').textContent=edges
      render()
    }
  }
  new ResizeObserver(render).observe(canvas)
  render()
}
setupAtlas()
