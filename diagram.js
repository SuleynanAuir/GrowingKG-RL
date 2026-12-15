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
