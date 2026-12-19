import Cartoon from './Cartoon.jsx'
import React,{useRef,useState,useEffect} from 'react'
import {gsap} from 'gsap'
import {useGSAP} from '@gsap/react'
import {draw} from './avatar.js'

export default function Avatar({dark}){
  const canvas=useRef(null), eyes=useRef(null)
  const [hi,greet]=useState(false)
  const timer=useRef()
  const pose=useRef({climb:-1,zoom:1,x:0,y:0,hi:false})
  useEffect(()=>{
    pose.current.dark=dark
    pose.current.hi=hi
    draw(canvas.current,pose.current)
  },[hi,dark])

  useGSAP(()=>{
    const sprite=canvas.current
    const actor=sprite.closest("button")
    const state=pose.current
    const paint=()=>{ draw(sprite,state); eyes.current?.setAttribute("transform", "translate("+state.x*6+" "+state.y*3+")") }
    const reduced=matchMedia('(prefers-reduced-motion: reduce)')
    let drag=null, journey=null
    function home(){
      journey?.kill()
      journey=null
      drag=null
      delete actor.dataset.motion
      gsap.set(actor,{clearProps:'transform,zIndex,pointerEvents'})
      Object.assign(state,{climb:-1,walk:0,zoom:1})
      paint()
    }

    function returnHome(x,y){
      if(reduced.matches)return home()
      const size=actor.offsetHeight
      const edge=-size*.41
      const rise=y-edge
      const climb=rise>size*.45
      const steps=Math.max(2,Math.min(14,Math.round(rise/85)))
      const duration=steps*.2
      actor.dataset.motion='return'
      gsap.set(actor,{zIndex:2,pointerEvents:'none',x,y})
      journey=gsap.timeline({onUpdate:paint,onComplete:home})
      // Walk across to the home column, then climb any remaining height.
      if(Math.abs(x)>8){
        actor.dataset.motion='walk'
        const count=Math.max(2,Math.round(Math.abs(x)/55))
        const time=Math.min(1.75,count*.16)
        journey.set(state,{climb:-1,walk:0,zoom:0,x:-Math.sign(x),y:0})
          .to(actor,{x:0,y:climb?y:edge,duration:time,ease:'none'})
          .to(state,{walk:count,duration:time,ease:'none'},'<')
      }
      if(climb){
        journey.call(()=>{actor.dataset.motion='climb'})
          .set(state,{climb:0,walk:0,zoom:0})
          .to(state,{climb:steps,duration,ease:'none'})
          .to(actor,{x:0,y:edge,duration,ease:t=>{
            const beat=t*steps
            return (beat-.7*Math.sin(beat*2*Math.PI)/(2*Math.PI))/steps
          }},'<')
      }
      journey.set(actor,{x:0,y:edge,zIndex:0})
        .set(state,{climb:-1,walk:0,x:0,y:0})
        .to(actor,{y:0,duration:.46,ease:'back.out(1.3)'},'+=.1')
        .to(state,{zoom:1,duration:.42,ease:'power2.inOut'},'<')
    }
    function down(e){
      if(journey||drag||!e.isPrimary||e.button!==0)return
      const box=actor.getBoundingClientRect()
      drag={scale:box.width/actor.offsetWidth,id:e.pointerId,startX:e.clientX,startY:e.clientY,box,x:0,y:0}
      actor.setPointerCapture(e.pointerId)
    }
    function move(e){
      if(!drag||drag.id!==e.pointerId)return
      const dx=e.clientX-drag.startX,dy=e.clientY-drag.startY
      if(!drag.active && Math.hypot(dx,dy)<6)return
      if(!drag.active){
        drag.active=true
        clearTimeout(timer.current)
        greet(false)
        actor.dataset.motion='drag'
        Object.assign(state,{zoom:0,climb:-1,walk:0})
        paint()
      }
      const {left,top,width}=drag.box
      drag.x=gsap.utils.clamp(-left,innerWidth-width-left,dx)/drag.scale
      drag.y=gsap.utils.clamp(-top,innerHeight-width-top,dy-width*.28)/drag.scale
      gsap.set(actor,{x:drag.x,y:drag.y,zIndex:2})
    }
    function release(e){
      if(!drag||drag.id!==e.pointerId)return
      const {active,x,y}=drag
      drag=null
      if(active){greet(false);returnHome(x,y)}
      else if(e.pointerType!=='mouse'&&e.type==='pointerup')sayHi()
    }
    const handlers={pointerdown:down,pointermove:move,pointerup:release,pointercancel:release,lostpointercapture:release}
    for(const [event,fn] of Object.entries(handlers))actor.addEventListener(event,fn)
    const media=gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)',()=>{
      const bounds=actor.getBoundingClientRect()
      returnHome(0,(innerHeight-bounds.top+8)*actor.offsetWidth/bounds.width)
      const lookX=gsap.quickTo(state,'x',{duration:.13,onUpdate:paint})
      const lookY=gsap.quickTo(state,'y',{duration:.13,onUpdate:paint})
      function follow(event){
        if(journey||drag?.active)return
        const box=sprite.getBoundingClientRect()
        const dx=event.clientX-box.left-box.width/2
        const dy=event.clientY-box.top-box.height*.52
        const distance=Math.max(box.width*.45,Math.hypot(dx,dy))
        lookX(dx/distance)
        lookY(dy/distance)
      }
      function reset(){lookX(0);lookY(0)}
      window.addEventListener('pointermove',follow)
      document.addEventListener('pointerleave',reset)
      return ()=>{
        window.removeEventListener('pointermove',follow)
        document.removeEventListener('pointerleave',reset)
        home()
        paint()
      }
    })
    paint()
    return ()=>{
      for(const [event,fn] of Object.entries(handlers))actor.removeEventListener(event,fn)
      journey?.kill()
      media.revert()
      clearTimeout(timer.current)
    }
  })
  function sayHi(){
    clearTimeout(timer.current)
    greet(true)
    timer.current=setTimeout(()=>greet(false),2000)
  }
  return <button className="portrait" data-hi={hi} aria-label="Say hi to Ayush" title="Drag me, then let go!"
    onPointerEnter={e=>{if(e.pointerType==='mouse'){clearTimeout(timer.current);greet(true)}}}
    onPointerLeave={e=>{if(e.pointerType==='mouse')greet(false)}} onFocus={()=>greet(true)}
    onBlur={()=>greet(false)} onClick={e=>{if(e.detail===0)sayHi()}}>
    <span className="actor"><canvas ref={canvas} width="144" height="144" aria-hidden="true"/>
    <Cartoon eyes={eyes} dark={dark}/>
    <span className="bubble" role="status">{hi?'hii':''}</span>
    </span></button>
}








