const palette = {k:'#211b36',h:'#413455',s:'#e89463',f:'#ffc08a',w:'#fff4dd',p:'#427afa',d:'#204694'};
const pixels = [
'         kkkkk','      kkkhhhhhkk','     khhhkkhhhhhk','    khhkkkkkkkkkhk',
'   khkkkkkkkkkkkkkk','   kkkkkkkkkkkkkkkkk','    kkkkkkkkffkkkkk',
'    kkkkkkffffffkkk','    kkkfffsffffffkk','    kkfffffffffffkk',
'   skkkkkkkffkkkkkk','   sfkwffwkkkkwffwk','   sfkffkfkffkffkfk',
'    skffffkffkffffk','     fkkkkffffkkkk','     ssffffffffffs','      ssfffkkfffs',
'       kssffffssk','     kkpksssssskpk','    kppppkkkkkkpppk','   kppdppppddppppdpk',
'  kpppddpwppppwppdppk',' kppppddpwppppwppdpppk',' kppppddpppppppppdpppk'
]

// The climb uses a full body. The final close-up crops at the hoodie.
export function draw(canvas,{climb,walk=0,zoom,x,y,hi,dark}){
  const ctx=canvas.getContext('2d')
  const size=4+zoom*2
  const stride=Math.sin((climb<0 ? walk : climb)*Math.PI)
  ctx.setTransform(1,0,0,1,0,0)
  ctx.clearRect(0,0,144,144)
  ctx.translate(Math.round(24-24*zoom+stride*5),Math.round((1-zoom)*6-Math.abs(stride)*5))
  ctx.scale(size,size)
  function rect(color,left,top,w,h){
    ctx.fillStyle=palette[color]
    ctx.fillRect(left,top,w,h)
  }
  for(const side of [-1,1]){
    const foot=12+side*(4+Math.round(stride))+(walk?side*Math.round(2*Math.cos(walk*Math.PI)):0)
    const lift=Math.max(0,Math.round(side*stride*4))
    rect('k',foot-2,26,5,7-lift)
    rect('w',foot-1,31-lift,3,2)
    rect('k',foot-2,33-lift,5,1)
  }
  rect('k',4,23,16,5)
  rect('p',5,23,14,4)
  const swing=walk?Math.round(stride*2):0
  rect('p',2,22,2,2+swing)
  rect('p',20,22,2,2-swing)
  rect('s',2,24+swing,2,2)
  rect('s',20,24-swing,2,2)
  pixels.forEach((row,j)=>[...row].forEach((pixel,i)=>{
    if(palette[pixel])rect(pixel,i,j,1,1)
  }))
  // The same stepped hood wraps the front and back of the sprite.
  if(dark){
    const edge=[7,5,4,3,2,2,1,1,1,1,1,1,1,1,1,1,2,2,3,4]
    const opening=[12,12,12,12,8,6,5,5,5,5,4,4,4,4,4,4,5,5,6,7]
    edge.forEach((left,row)=>{
      const inner=climb>=0?12:opening[row]
      for(const side of [0,1]){
        const start=side?24-inner:left
        rect('k',start,row,inner-left,1)
        if(row>0)rect(row>14?'d':'p',start+1,row,inner-left-2,1)
      }
      if(row>0 && inner===12)rect('p',11,row,2,1)
      if(row>3 && row<10)rect('d',20,row,1,1)
    })
    rect('w',6,2,4,1)
    rect('w',4,3,2,1)
    rect('w',3,4,1,2)
  }
  if(climb>=0){
    // Back of the head and hood, with alternating handholds and bent knees.
    if(!dark){
    rect('k',4,6,16,9)
    rect('k',5,14,14,3)
    rect('k',6,17,12,3)
    rect('h',7,4,6,1)
    rect('h',5,5,4,1)
    }else{
      rect('d',5,16,14,2)
      rect('d',8,18,8,1)
    }
    rect('p',4,19,16,5)
    rect('d',5,22,14,2)
    rect('d',7,24,10,1)
    for(const side of [-1,1]){
      const arm=side<0?-1:21
      const grip=8+Math.round(side*Math.cos(climb*Math.PI)*5)
      rect('k',arm,grip,4,24-grip)
      rect('p',arm+1,grip+3,2,20-grip)
      rect('f',arm+1,grip+1,2,3)
      rect('k',arm,grip+4,4,1)
    }
    return
  }
  for(const eye of [8,16]){
    rect('w',eye-2,11,4,3)
    rect('k',eye-.75+Math.round(x*6)/6,11.75+Math.round(y*4)/6,1.5,1.5)
  }
  if(hi){
    rect('k',10,16,4,1)
    rect('k',11,17,2,1)
  }
}








// Raised hands meet the bottom edge of the sign.
export function cheer(canvas,mood,dark){
  const ctx=canvas.getContext('2d')
  const face=document.createElement('canvas')
  face.width=face.height=144
  draw(face,{climb:-1,zoom:1,x:0,y:-1,hi:true,dark})
  ctx.clearRect(0,0,216,168)
  ctx.drawImage(face,36,24)
  ctx.setTransform(6,0,0,6,36,24)
  function block(c,x,y,w,h){
    ctx.fillStyle=palette[c]
    ctx.fillRect(x,y,w,h)
  }
  for(const side of [-1,1]){
    ctx.save()
    if(side===1){ctx.translate(24,0);ctx.scale(-1,1)}
    block('k',-5,-4,5,22)
    block('f',-4,-4,3,4)
    block('s',-2,-3,2,2)
    block('p',-4,1,3,16)
    for(let n=0;n<7;n++){
      block('k',-5+n,15+n,6,3)
      block('p',-4+n,14+n,3,3)
    }
    ctx.restore()
  }
  for(const eye of [8,16]){
    if(mood==='grin'||(mood==='wink'&&eye===8)){
      block('f',eye-2,11,4,3)
      block('k',eye-2,13,1,1)
      block('k',eye-1,12,2,1)
      block('k',eye+1,13,1,1)
    }else if(mood==='stars'){
      block('k',eye-2,11,4,3)
      ctx.fillStyle='#ffe260'
      ctx.fillRect(eye-.5,11,1,3)
      ctx.fillRect(eye-1.5,12,3,1)
    }
  }
  if(mood==='shock')block('k',11,16,2,2)
  else{
    block('k',9,16,6,1)
    block('k',10,17,4,1)
    ctx.fillStyle='#ff7385'
    ctx.fillRect(11,17,2,1)
  }
  ctx.resetTransform()
}


