// A tiny landscape, drawn at native pixel resolution.
const canvas = document.querySelector('#lake')
const ctx = canvas.getContext('2d')
const toggle = document.querySelector('button')
const motion = matchMedia('(prefers-reduced-motion: reduce)')
let night = matchMedia('(prefers-color-scheme: dark)').matches
let seed
function rand(n) {
  seed = (seed * 16807) % 2147483647
  return Math.floor(seed / 2147483647 * n)
}
function box(x,y,w,h,c) {
  ctx.fillStyle = c
  ctx.fillRect(Math.floor(x),Math.floor(y),Math.floor(w),Math.floor(h))
}
function disc(x,y,r,c) {
  for(let i=-r;i<=r;i++){
    let d=Math.round(Math.sqrt(r*r-i*i))
    box(x-d,y+i,2*d+1,1,c)
  }
}
function fade(y,h,colors) {
  let g=ctx.createLinearGradient(0,y,0,y+h)
  colors.forEach((c,i)=>g.addColorStop(i/(colors.length-1),c))
  box(0,y,416,h,g)
}
function pine(x,y,h,dark,light) {
  box(x-h/50,y-h,1+h/26,h,dark)
  for(let i=3;i<h*.92;i++){
    let w=i*.21*(.63+(i%Math.ceil(h/11))/Math.ceil(h/11)*.5)+rand(3)
    box(x-w,y-h+i,w*2+1,1,dark)
    if(h>26){
      let side=x<210?1:-1
      box(x+side*w-rand(3),y-h+i,2+rand(4),1,light)
      box(x-side*w,y-h+i,2,rand(4),dark)
    }
  }
}
function landscape() {
  seed=87
  const color=(a,b)=>night?b:a
  const deep=color('#203637','#10172c'), moss=color('#38534a','#202746')
  fade(0,88,night?['#171c40','#494577','#bd7c91']:['#88b9c0','#ffd3a1','#ffa272'])
  if(night) for(let i=0;i<130;i++)box(rand(416),rand(65),1,1,'#ffedd7aa')
  seed=87
  for(let i=0;i<24;i++){
    let x=rand(416),y=rand(55)
    for(let j=0;j<10;j++)box(x+rand(38),y+rand(5),4+rand(31),1+rand(2),color('#fff0c066','#957fac33'))
  }
  if(night){
    for(let x=-14;x<=14;x++)for(let y=-14;y<=14;y++){
      if(x*x+y*y<=196 && (x+5)**2+(y+5)**2>169)box(244+x,46+y,1,1,'#fff5d5')
    }
  }else disc(244,46,14,'#fff8cb')
  for(let i=0;i<9;i++)box(209+rand(50),52+rand(10),rand(30),1,'#ffddb776')
  for(let [x,y] of [[154,35],[165,29],[176,33]]){
    box(x,y,2,1,moss);box(x+2,y+1,2,1,moss);box(x+4,y,2,1,moss)
  }
  // Broken ridgelines, with snow on the upper slopes.
  function ridge(points,shade,sun,snow){
    let jitter=0
    for(let i=1;i<points.length;i++){
      let [a,b]=points[i-1], [u,v]=points[i]
      for(let x=a;x<u;x++){
        jitter=.8*jitter+rand(3)-1
        let y=b+(v-b)*(x-a)/(u-a)+jitter
        box(x,y,1,93-y,shade)
        if((v>b)===(x<244))box(x,y,1,rand(9)+7,sun)
        if(snow&&y<49+rand(5))box(x,y,1,(55-y)*.55+rand(4),snow)
      }
    }
  }
  ridge([[0,54],[84,27],[132,62],[170,48],[208,67],[253,62],[285,42],[294,46],[319,22],[345,44],[363,32],[416,50]],color('#a28486','#514b73'),color('#eaa384','#796084'),color('#ffe1b4','#aba2bf'))
  ridge([[0,48],[90,54],[134,65],[164,61],[212,78],[255,72],[318,54],[346,61],[416,38]],color('#746e7b','#393c61'),color('#997b81','#49486c'))
  for(let x=0;x<416;x+=2){
    let h=4+Math.abs(226-x)*.11+Math.sin(x/20)*3+rand(6)
    pine(x,88,h,color('#435969','#262e50'),moss)
  }
  fade(86,60,night?['#ad7791','#464368','#172a48']:['#ffbf8c','#91aba9','#42777e'])
  for(let i=0;i<550;i++){
    let x=rand(416),y=86+rand(60)
    box(x,y,rand(15),1,i%2?'#ffecc339':'#34456633')
    if(Math.abs(x-244)<(y-76)*.52+rand(8))box(x,y,rand(13),1,color('#ffe8a7','#f5daca99'))
  }
  for(let side of [0,1]){
    for(let i=0;i<150;i++){
      let x=side?415-i:i,y=107-i*.11
      let c=color('#29484a','#1a2340')
      box(x,y-6,1,7,c)
      box(x,y+rand(6),rand(6),1,c+'77')
      if(i%3===0)pine(x,y-2,(150-i)*.22+rand(10),c,moss)
    }
  }
  // The near bank.
  for(let x=0;x<416;x++){
    let y=109+Math.sin(x/29)*4+Math.max(0,x-183)*.31+rand(3)
    if(x>315)y=143-(x-315)*.4+rand(5)
    box(x,y,1,48,deep)
    box(x,y,1,rand(7)+3,moss)
    if(x<205)box(x,y,1,rand(3),color('#cd9053','#805474'))
  }
  box(0,103,60,14,deep)
  box(390,102,26,15,deep)
  for(let [x,h] of [[51,92],[76,64],[98,45],[13,141],[33,114],[352,56],[373,90],[410,148],[390,116]]){
    pine(x,117,h,deep,moss)
  }
  for(let i=0;i<380;i++){
    let x=rand(416),y=115+rand(31)
    if(x<206||x>367||y>140){
      box(x,y,rand(8),1,moss)
      if(rand(6)===0)box(x,y,2,2,color('#eda75e','#9283b0'))
    }
  }
  // A little canvas tent.
  for(let i=0;i<32;i++){
    box(85-i*.7,89+i,34+i*.7,1,i<21?'#db7740':'#ae5033')
    box(119-i*.65,89+i,1+i*1.32,1,'#ffc060')
    if(i>=6)box(119-(i-6)*.45,89+i,1+(i-6)*.9,1,'#4c3733')
    box(85-i*.7,89+i,2,1,'#ffb955')
  }
  box(85,89,35,2,'#ffcc76')
  // A bundled-up traveler, facing the water.
  box(169,119,31,6,'#624239');box(170,118,29,2,'#a36542')
  box(190,114,6,9,deep);box(195,121,5,3,deep)
  disc(183,112,8,'#303849');box(175,111,15,8,'#303849')
  box(175,109,3,8,'#9d6244');box(188,109,3,8,'#515462')
  disc(183,101,7,'#452f2c');disc(183,98,6,'#bd5033')
  box(176,98,15,3,'#ff8c42');box(176,106,14,3,'#d86134')
  box(178,108,3,6,'#ed7736')
  box(146,121,20,3,'#824532');box(149,124,13,2,'#452f2c')
  return ctx.getImageData(0,0,416,146)
}
let still, frame=0
function flicker(){
  ctx.putImageData(still,0,0)
  seed=41+frame
  let glow=ctx.createRadialGradient(155,117,1,155,117,24+rand(4))
  glow.addColorStop(0,'#ff9b32aa');glow.addColorStop(1,'#ff792000')
  box(125,87,60,59,glow)
  for(let i=-6;i<=6;i++){
    let h=10-Math.abs(i)+rand(6)
    box(155+i,121-h,1,h,'#ff6532')
    box(155+i,122-h*.68,1,h*.68,'#ffb326')
    if(Math.abs(i)<4)box(155+i,122-h*.43,1,h*.43,'#fff793')
  }
  for(let i=0;i<7;i++){
    let d=(frame*2+i*7)%29
    box(151+i*1.5+Math.sin(d/4)*2,110-d,1,1,'#ffdf80')
  }
  for(let i=0;i<22;i++)box(218+rand(52),87+rand(36),rand(7),1,'#fff9d1aa')
}
function render(){
  document.documentElement.classList.toggle('night',night)
  toggle.setAttribute('aria-pressed',String(night))
  still=landscape()
  flicker()
}
toggle.onclick=()=>{night=!night;render()}
render()
setInterval(()=>{if(!motion.matches&&!document.hidden){frame++;flicker()}},180)

const icons = {
  books: ['  rrrr','  rffr gggg','  rrrr gllg yy','  rrrr gggg yyy','  rrrr gggg  yy','  rffr gggg  yyy','  rrrr gllg   yy','  rrrr gggg   yy','  rffr gllg   yy','  rrrr gggg   yy',' bbbbbbbbbbbbbbb','  bbbbbbbbbbbbb'],
  phones:['     bbbbbb','   bbbyyyybbb','  bbyy    yybb','  by        yb',' bb          bb',' bb          bb',' brr        rrb',' brrr      rrrb',' brrr      rrrb',' brrr      rrrb','  rrr      rrr','   rr      rr'],
  terminal:[' bbbbbbbbbbbbbb',' bllllllllllllb',' bbbbbbbbbbbbbb',' bbbbbbbbbbbbbb',' bbblbbbbbbbbbb',' bbbblbbbbbbbbb',' bbbbblbbbbbbbb',' bbbblbbbbbbbbb',' bbblbblllllbbb',' bbbbbbbbbbbbbb',' bbbbbbbbbbbbbb','  gggggggggggg'],
  snow:['       ss','     s ss s','      ssss','   s   ss   s','   ss  ss  ss',' ssssssssssssss','   ss  ss  ss','   s   ss   s','      ssss','     s ss s','       ss'],
  fire:['       r','       rr','      ryr','    r ryrr r','    rrryyrrr','   rryyyyryrr','   ryyyyyyyyr','   ryyfffyyyr','    ryfffyyr','     rrrrrr','  bbbbbbbbbbbb','    bbb  bbb']
}
const colors={s:night?'#a6dbef':'#487fa2',r:'#cc623a',f:'#ffecb5',g:'#517766',l:'#95bc85',y:'#ecaa45',b:'#594737'}
for(const icon of document.querySelectorAll('i')){
  const tile=document.createElement('canvas')
  tile.width=16
  tile.height=14
  const brush=tile.getContext('2d')
  icons[icon.dataset.icon].forEach((line,y)=>[...line].forEach((pixel,x)=>{
    if(pixel===' ')return
    brush.fillStyle=colors[pixel]
    brush.fillRect(x,y+1,1,1)
  }))
  icon.append(tile)
}
