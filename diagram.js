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
    base: [200,400,'文献基础图','从 5 份基础文献提取共用概念，连接材料、工艺、表征方法和性能指标。'],
    professional: [350,580,'专业图谱','沿用基础图的概念，补充 10 份研究文献中的试样、实验条件和性能关系。'],
    meeting: [46,24,'组会增量','沿证据追问后，单独记录本次组会输出的节点和关系，供会后核查。'],
    final: [288,489,'组会后的最终图','叠加组会增量，合并同名同类节点，检查关系两端，保留可回查的证据。']
  }
  const canvas=document.getElementById('atlas')
  const ctx = canvas.getContext('2d')
  const buttons = [...document.querySelectorAll('[data-phase]')]
  const filters = [...document.querySelectorAll('[data-type]')]
  const play = document.getElementById('atlas-play')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const period = 2600
  const duration = 1150
  const palette = [
    ['#244ddd', '#258bf0', '#00b8da'],
    ['#008f91', '#0bb880', '#7bb933'],
    ['#6444d8', '#a34be0', '#df4398'],
    ['#f25457', '#f58928', '#e9b221']
  ]

  // A cluster keeps its identity and hue as it moves between stages.
  const centers = {
    base: [[.18,.41],[.12,.66],[.31,.73], [.42,.51],[.32,.22],[.47,.78],
           [.55,.24],[.63,.56],[.71,.78], [.77,.33],[.87,.58],[.90,.32]],
    professional: [[.13,.30],[.15,.70],[.31,.49], [.37,.75],[.32,.18],[.52,.53],
                   [.49,.19],[.63,.32],[.60,.79], [.78,.22],[.86,.46],[.80,.75]],
    meeting: [[.12,.43],[.22,.72],[.26,.24], [.40,.50],[.46,.20],[.43,.78],
              [.60,.30],[.57,.61],[.71,.76], [.76,.21],[.88,.43],[.84,.70]],
    final: [[.14,.53],[.27,.75],[.23,.25], [.36,.42],[.45,.20],[.48,.65],
            [.59,.38],[.63,.77],[.73,.55], [.76,.22],[.88,.43],[.83,.75]]
  }
  const clusterCount = palette.flat().length
  const maxNodes = Math.max(...Object.values(stages).map(stage => stage[0]))
  const colors = palette.flat()
  const particles = Array.from({length:maxNodes}, (_,i) => {
    const group = i % clusterCount
    return {
      group, color:colors[group], type:Math.floor(group/3),
      phase:i*2.39996, speed:1.65+.38*Math.sin(i*7.19),
      orbit:1+.17*Math.cos(i*3.81),
      x:0, y:0, driftX:0, driftY:0, centerX:0, centerY:0
    }
  })

  // Keep independent edge sets so the outgoing and incoming graphs can overlap.
  function layout(phase, index) {
    const links = new Map()
    const [size, count] = stages[phase]
    const anchors = centers[phase]
    const sparse = phase === 'meeting'
    const points = particles.slice(0,size).map(({group},i)=>{
      const [cx,cy] = anchors[group]
      const rank = Math.floor(i/clusterCount)
      const angle = rank*2.39996 + group*1.74 + index*.57
      const distance = Math.sqrt(rank*clusterCount/size)
      const spread = sparse ? .68 : 1
      const x = cx + Math.cos(angle)*distance*.124*spread
      const y = cy + Math.sin(angle)*distance*.196*spread
      const sizeVariation = Math.sin(i*74.37)*.5+.5
      const radius = rank===0 ? 8+group%3 : 1.65+sizeVariation**3*3.55
      return {
        x:Math.max(.032, Math.min(.97,x)),
        y:Math.max(.056, Math.min(.92,y)),
        radius: sparse ? radius+1.35 : radius
      }
    })

    function connect(a,b) {
      if (a===b || links.size>=count) return
      const key = Math.min(a,b)*maxNodes + Math.max(a,b)
      const source = particles[a], target = particles[b]
      const color = source.group===target.group ? source.color : '#7893bb'
      links.set(key,{source,target,color,main:a<clusterCount && b<clusterCount})
    }
    if (sparse) {
      // Spread the 24 incremental relations across the entire canvas.
      for(let i=0;i<clusterCount;i++) {
        connect(i,i+clusterCount)
        connect(i+2*clusterCount,(i+3*clusterCount)%size)
      }
    } else {
      for(let i=0;i<clusterCount-1;i++) connect(i,i+1)
      for(const [a,b] of [[0,2],[1,3],[2,4],[3,5],[3,6],[4,6],[5,7],[5,8],[6,9],[7,9],[8,10],[9,11]]) connect(a,b)
      for(let i=clusterCount;i<size;i++) {
        const parent = i%3===0 && i>=2*clusterCount ? i-clusterCount : i%clusterCount
        connect(i,parent)
      }
      // Neighbouring points form local communities with occasional cross-links.
      let seed = 309
      function randomIndex() {
        seed = seed*16807%2147483647
        return Math.floor(seed/2147483647*size)
      }
      while(links.size<count){
        const a=randomIndex(), b=randomIndex()
        const dx=points[a].x-points[b].x, dy=points[a].y-points[b].y
        if (Math.hypot(dx,dy*.5)<.24) connect(a,b)
      }
    }
    return {points, edges:[...links.values()], strength:sparse ? .62 : .34}
  }
  const layouts = buttons.map((button,i)=>layout(button.dataset.phase,i))
  let active=0, focus=-1, playing=true
  let width=0, height=0, visible=false, frame=0, previousTime=null
  let elapsed=0, motionTime=0, progress=1
  const weights=layouts.map((_,index)=>index===0 ? 1 : 0)
  let from=weights.slice()
  const drift=colors.map(()=>({x:0,y:0}))

  // Combine a shared current in each community with smaller, independent orbits.
  // Different frequencies keep the motion continuous through the loop boundary.
  function updatePositions() {
    const time=motionTime/1000
    const amplitude=reducedMotion.matches ? .48 : 1
    for(let i=0;i<clusterCount;i++){
      const phase=i*2.39996
      const speed=.78+.17*Math.cos(phase)
      const angle=time*speed+phase
      drift[i].x=.013*Math.sin(angle)+.004*Math.sin(time*1.27+phase*3)
      drift[i].y=.022*Math.cos(angle*1.24)+.006*Math.sin(time*1.34-phase*2)
    }
    for(let i=0;i<particles.length;i++){
      const p=particles[i]
      let x=0, y=0, total=0
      for(let j=0;j<layouts.length;j++){
        const point=layouts[j].points[i]
        if(!point || !weights[j]) continue
        x+=point.x*weights[j]
        y+=point.y*weights[j]
        total+=weights[j]
      }
      if(!total) continue
      p.centerX=x/total
      p.centerY=y/total
      // The two axes are in quadrature, so a turn on one axis keeps moving on the other.
      const angle=p.phase+time*p.speed+.24*Math.sin(time*.83+p.phase)
      const radius=p.orbit*(1+.13*Math.sin(time*1.17+i))
      const flow=drift[p.group]
      p.driftX=amplitude*(flow.x+.025*radius*Math.cos(angle))
      p.driftY=amplitude*(flow.y+.045*radius*Math.sin(angle))
    }
  }

  function paintLayer(layout,alpha,scale) {
    // Move shared nodes along the same path, retaining a small separation as
    // one layout dissolves into the next. Soften movement near the frame.
    const follow=reducedMotion.matches ? 0 : .86
    const {points,edges,strength}=layout
    for(let i=0;i<points.length;i++){
      const p=particles[i], point=points[i]
      const x=point.x+(p.centerX-point.x)*follow
      const y=point.y+(p.centerY-point.y)*follow
      const roomX=Math.min(1,x*10,(1-x)*10)
      const roomY=Math.min(1,y*6,(1-y)*6)
      p.x=width*(x+p.driftX*roomX)
      p.y=height*(y+p.driftY*roomY)
    }
    for(const {source:a,target:b,color,main} of edges){
      const muted=focus!==-1 && a.type!==focus && b.type!==focus
      ctx.globalAlpha=alpha*strength*(muted ? .13 : main ? 1.55 : 1)
      ctx.strokeStyle=color
      ctx.lineWidth=main ? 1.45 : .9
      ctx.beginPath()
      ctx.moveTo(a.x,a.y)
      ctx.lineTo(b.x,b.y)
      ctx.stroke()
    }
    for(let i=points.length-1;i>=0;i--){
      const p=particles[i], radius=points[i].radius*scale
      const muted=focus!==-1 && p.type!==focus
      ctx.fillStyle=p.color
      if(i<clusterCount && !muted){
        ctx.globalAlpha=.13*alpha
        ctx.beginPath()
        ctx.arc(p.x,p.y,radius*1.7,0,2*Math.PI)
        ctx.fill()
      }
      ctx.globalAlpha=alpha*(muted ? .13 : .97)
      ctx.beginPath()
      ctx.arc(p.x,p.y,radius,0,2*Math.PI)
      ctx.fill()
      ctx.strokeStyle='white'
      ctx.lineWidth=Math.min(1.7,radius*.24)
      ctx.stroke()
    }
  }

  function draw() {
    const t=progress*progress*(3-2*progress)
    for(let i=0;i<layouts.length;i++){
      weights[i]=from[i]*(1-t)+(i===active ? t : 0)
    }
    updatePositions()
    const scale=Math.min(1,width/500+.15)
    ctx.clearRect(0,0,width,height)
    for(let i=0;i<layouts.length;i++){
      if(i!==active && weights[i]>0) paintLayer(layouts[i],weights[i],scale)
    }
    if(weights[active]>0) paintLayer(layouts[active],weights[active],scale)
    ctx.globalAlpha=1
    buttons[active].style.setProperty('--progress',elapsed/period)
  }

  function select(index) {
    elapsed=0
    if(index!==active){
      // A rapid manual switch continues from the visible mix, never a hard cut.
      from=weights.slice()
      active=index
      progress=0
      buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===active))
      const [nodes,relations,title,description]=stages[buttons[active].dataset.phase]
      document.getElementById('stage-title').textContent=title
      document.getElementById('stage-description').textContent=description
      document.getElementById('node-count').textContent=nodes
      document.getElementById('edge-count').textContent=relations
      if(!reducedMotion.matches){
        document.querySelector('.stage-copy').animate(
          [{opacity:.4,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],
          {duration:420,easing:'ease-out'})
      }
    }
    draw()
    schedule()
  }
  function schedule(){
    if(!frame && visible && !document.hidden){
      frame=requestAnimationFrame(tick)
    }
  }
  function tick(now){
    frame=0
    if(!visible || document.hidden) return
    const delta=previousTime===null ? 0 : Math.min(80,now-previousTime)
    previousTime=now
    // Pausing the slideshow pins the stage without stopping the underlying graph.
    motionTime+=delta
    if(playing) elapsed+=delta
    progress=Math.min(1,progress+delta/duration)
    if(elapsed>=period) select((active+1)%buttons.length)
    else draw()
    schedule()
  }
  function syncPlayback(){
    previousTime=null
    play.classList.toggle('paused',!playing)
    play.title=playing ? '暂停轮播，节点继续移动' : '继续轮播'
    play.setAttribute('aria-label',play.title)
    schedule()
  }
  buttons.forEach((button,i)=>button.onclick=()=>select(i))
  filters.forEach((button,i)=>{
    const [left,middle,right]=palette[i]
    button.style.setProperty('--left',left)
    button.style.setProperty('--middle',middle)
    button.style.setProperty('--right',right)
    button.onclick=()=>{
      focus=focus===i ? -1 : i
      filters.forEach((filter,j)=>filter.setAttribute('aria-pressed',j===focus))
      draw()
    }
  })
  play.onclick=()=>{
    playing=!playing
    syncPlayback()
  }
  reducedMotion.onchange=()=>{
    draw()
    syncPlayback()
  }
  document.addEventListener('visibilitychange',syncPlayback)
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting
    syncPlayback()
  }).observe(canvas)
  new ResizeObserver(()=>{
    width=canvas.clientWidth
    height=canvas.clientHeight
    const ratio=Math.min(2.5,window.devicePixelRatio || 1)
    canvas.width=Math.round(width*ratio)
    canvas.height=Math.round(height*ratio)
    ctx.setTransform(ratio,0,0,ratio,0,0)
    draw()
  }).observe(canvas)
  syncPlayback()
}
setupAtlas()
