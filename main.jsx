import {SkillBoard,jokes} from './SkillBoard.jsx'
import '@fontsource/patrick-hand/latin-400.css'
import {Ink} from './Ink'
import React, {useRef, useState, useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {gsap} from 'gsap'
import {useGSAP} from '@gsap/react'
import {Moon, Sun, Copy, Check, Download, MapPin, Braces} from 'lucide-react'
import '@fontsource-variable/space-grotesk/index.css'
import '@fontsource/bungee/latin-400.css'
import Avatar from './Avatar.jsx'
import './style.css'

gsap.registerPlugin(useGSAP)
const email = 'ayushsrivastava03004@gmail.com'
const vcard = ['BEGIN:VCARD','VERSION:3.0','N:Srivastava;Ayush;;;','FN:Ayush Srivastava',
  'TITLE:Software Engineer','EMAIL:'+email,'END:VCARD',''].join('\r\n')
const groups = {
  Frontend:['React.js','JavaScript (ES6+)','HTML5','CSS3','Tailwind CSS','GSAP','Responsive design'],
  Backend:['Node.js','Express.js','REST APIs','API validation','Middleware design'],
  Data:['MongoDB','Mongoose','MySQL','Index optimization'],
  Tools:['Git / GitHub','Postman','VS Code','HTTPie','Vercel'],
  More:['Java','Zustand','API integration','Code splitting','Performance optimization']
}
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
function initialTheme(){
  try {
    if(localStorage.theme) return localStorage.theme === 'dark'
  } catch {}
  return matchMedia('(prefers-color-scheme: dark)').matches
}

function Profile(){
  function leaveSkill(){
    clearTimeout(dismiss.current)
    dismiss.current=setTimeout(()=>setActive(null),95)
  }
  const nextLine=useRef(new Map())
  const [active,setActive]=useState(null)
  const dismiss=useRef()
  function announce(skill,touch=false){
    clearTimeout(dismiss.current)
    if(!skill){setActive(null);return}
    const index=nextLine.current.get(skill) ?? 0
    nextLine.current.set(skill,(index+1)%(jokes[skill].length-1))
    setActive({skill,index})
    if(touch)dismiss.current=setTimeout(()=>setActive(null),3600)
  }
  useEffect(()=>{
    const close=event=>{if(event.key==="Escape")announce(null)}
    window.addEventListener("keydown",close)
    return ()=>{clearTimeout(dismiss.current);window.removeEventListener("keydown",close)}
  },[])
  const [dark,setDark]=useState(initialTheme)
  const [filter,setFilter]=useState('All')
  const [feedback,setFeedback]=useState('')
  const root=useRef(null)
  const timer=useRef()
  const skills=filter==='All'? Object.values(groups).flat():groups[filter]
  useEffect(()=>()=>clearTimeout(timer.current),[])
  // Scale only when the natural layout would extend below the viewport.
  React.useLayoutEffect(()=>{
    const page=root.current
    const stage=page.querySelector('.stage')
    function fit(){
      const headroom=parseFloat(getComputedStyle(page).getPropertyValue('--headroom'))
      const scale=Math.min(1,(page.clientWidth-20)/stage.offsetWidth,page.clientHeight/(stage.offsetHeight+headroom+20))
      stage.style.transform='scale('+scale+') translateY('+((headroom-20)/2)+'px)'
    }
    fit()
    const observer=new ResizeObserver(fit)
    observer.observe(stage)
    observer.observe(page)
    return ()=>observer.disconnect()
  },[])
  const {contextSafe}=useGSAP(()=>{

    if(!reduced.matches) gsap.from('article',{y:16,opacity:0,duration:.42,ease:'power3.out'})
  },{scope:root})
  useGSAP(()=>{
    if(!reduced.matches) gsap.from('li',{y:6,opacity:0,duration:.22,stagger:.009,ease:'power2.out'})
  },{scope:root,dependencies:[filter],revertOnUpdate:true})

  const pop=contextSafe((event)=>{
    if(reduced.matches)return
    const target=event.currentTarget
    gsap.killTweensOf(target)
    gsap.timeline().to(target,{scale:1.09,y:-5,rotation:-4,duration:.13})
      .to(target,{scale:1,y:0,rotation:0,duration:.38,ease:'back.out(2.5)'})
  })
  const toggle=contextSafe((event)=>{
    // Both layers share an origin so reversing mid-transition stays smooth.
    const button=event.currentTarget.getBoundingClientRect()
    root.current.style.setProperty("--origin", (button.left+button.width/2)+"px "+(button.top+button.height/2)+"px")
    setDark(!dark)
    try{localStorage.theme=dark?'light':'dark'}catch{}
    if(!reduced.matches){
      gsap.fromTo('.portrait canvas',{y:0},{y:-12,duration:.16,repeat:1,yoyo:true,overwrite:true})
      gsap.fromTo('.theme',{rotation:-35},{rotation:0,duration:.42,ease:'back.out(2)',overwrite:true})
    }
  })
  function boardEvents(topic){
    return {
      onPointerEnter:e=>{if(e.pointerType==='mouse')announce(topic)},
      onPointerLeave:e=>{if(e.pointerType==='mouse')leaveSkill()},
      onFocus:e=>{if(e.currentTarget.matches(':focus-visible'))announce(topic)},
      onBlur:leaveSkill,
      onClick:e=>{if(e.nativeEvent.pointerType!=='mouse')announce(topic,true)}
    }
  }
  async function copy(){
    clearTimeout(timer.current)
    try{
      await navigator.clipboard.writeText(email)
      setFeedback('Copied!')
      timer.current=setTimeout(()=>setFeedback(''),2000)
    }catch{setFeedback('manual')}
  }
  return <main ref={root} className={dark?'dark':''}>

    <div className="stage">
      {active && <SkillBoard skill={active.skill} index={active.index} dark={dark}/>}
      <Avatar dark={dark}/><article>
      <header>
        <button className="theme" aria-label="Dark mode" aria-pressed={dark} onClick={toggle}>{dark?<Sun/>:<Moon/>}</button>

        <Ink kind="arrow"/><Ink kind="spark"/><div className="title">
          <h1><button className="nameTrigger" {...boardEvents('intro')}>
            Ayush <br/><span>Srivastava<Ink kind="underline"/></span>
          </button></h1>
          <strong><button className="detailTrigger" {...boardEvents('Software Engineer')}>Software Engineer</button></strong>
          <p><button className="detailTrigger" {...boardEvents('Lucknow, India')}><MapPin size={16}/> Lucknow, India</button></p>
        </div>
      </header>
      <section aria-labelledby="skills">
        <h2 id="skills"><Braces/> <span>Skills<Ink kind="circle"/></span> <small aria-live="polite">{skills.length}</small></h2>
        <nav aria-label="Filter skills">
          {['All',...Object.keys(groups)].map(group=>
            <button key={group} aria-pressed={filter===group} onClick={()=>{announce(null);setFilter(group)}}>{group}</button>)}
        </nav>
        <ul key={filter}>{skills.map(skill=>
          <li key={skill}>
            <button className="skillTag"
              onPointerEnter={e=>{if(e.pointerType==="mouse"){pop(e);announce(skill)}}}
              onPointerLeave={e=>{if(e.pointerType==="mouse")leaveSkill()}}
              onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))announce(skill)}}
              onBlur={leaveSkill}
              onClick={e=>{if(e.nativeEvent.pointerType!=="mouse")announce(skill,true)}}>
              {skill}<Ink kind="scratch"/>
            </button>
          </li>)}</ul>
      </section>
      <footer><Ink kind="burst"/>
        <button onClick={copy}>{feedback==='Copied!'?<Check/>:<Copy/>}<span role="status">{feedback==='Copied!'?feedback:'Copy email'}</span></button>
        <a download="Ayush-Srivastava.vcf" href={'data:text/vcard;charset=utf-8,'+encodeURIComponent(vcard)}><Download/> Save contact</a>
        {feedback==='manual'&&<output>Copy manually — {email}</output>}
      </footer>
    </article></div>
  </main>
}
createRoot(document.querySelector('#root')).render(<Profile/>)

















