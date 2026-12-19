import React from 'react'

export default function Cartoon({eyes,mood,dark}){
  return <svg className="cartoon" viewBox="0 0 144 144" aria-hidden="true"
    stroke="#201a30" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
    <path fill="#427afa" d="M9 149Q10 125 36 116C22 95 54 96 72 103C92 96 122 99 108 116Q135 124 135 149Z"/>
    <path fill="#204694" d="M36 116L72 135L108 116Q77 104 36 116Z"/>
    <path fill="#e99462" d="M56 98V116L72 126L88 116V98Z"/>
    <path stroke="#fff" d="M50 127V138M94 127V138"/>
    <path fill="#ffbd88" d="M29 65C9 52 11 90 32 87C42 122 103 122 112 87C133 90 135 52 115 65L111 32H31Z"/>
    <path fill="#201a30" d="M29 73L22 49Q19 37 28 31L16 30Q24 19 39 17L33 10Q55 12 69 5Q90 0 105 15Q129 19 115 67L110 73L105 44Q94 44 87 30Q73 47 50 47L57 38Q47 46 36 49Z"/>
    <path stroke="#544563" strokeWidth="5" fill="none" d="M33 25Q57 24 72 14M48 33Q65 30 76 22"/>
    {dark && <g>
      <path fill="#427afa" d="M24 112Q5 103 7 73Q5 4 71 2Q139 3 137 76Q140 103 120 112L105 114Q124 92 118 60Q114 21 72 20Q28 21 26 61Q20 94 39 114Z"/>
      <path fill="none" stroke="#96c7ff" d="M16 60Q21 14 69 10"/>
      <path fill="#204694" d="M14 88L35 112L23 108ZM131 87L109 112L122 108Z"/>
    </g>}
    <path fill="none" d="M39 56Q47 51 55 54M89 54Q97 51 105 56"/>
    {[50,94].map(x=><g key={x}>
      <ellipse cx={x} cy="74" rx="14" ry="12" fill="#fffaf1" stroke="none"/>
      <ellipse cx={x} cy="90" rx="8" ry="3" fill="#f48a70" stroke="none"/>
    </g>)}
    {mood==='stars' ? [50,94].map(cx=><path key={cx} transform={'translate('+cx+' 74)'} strokeWidth="2" fill="#ffde35" d="M0-11L3-4L11-3L5 2L7 10L0 6L-7 10L-5 2L-11-3L-3-4Z"/>) :
    mood==='grin' ? <path fill="none" d="M42 77Q50 64 58 77M86 77Q94 64 102 77"/> :
    <g ref={eyes} stroke="none">
      {(mood==="wink"?[50]:[50,94]).map(x=><g key={x}>
        <ellipse cx={x} cy="74" rx="6" ry="8" fill="#201a30"/>
        <circle cx={x-2} cy="71" r="2.3" fill="white"/>
      </g>)}
    </g>
    }
    {mood==="wink" && <path fill="none" d="M86 76Q94 67 102 76"/>}
    <g fill="none" strokeWidth="4.5">
      <rect x="32" y="60" width="36" height="28" rx="10"/>
      <rect x="76" y="60" width="36" height="28" rx="10"/>
      <path d="M68 70Q72 67 76 70M32 67L24 64M112 67L120 64"/>
    </g>
    {mood==="shock" ? <ellipse cx="72" cy="100" rx="5" ry="6" fill="#482032"/> : <>
    <path fill="#201a30" d="M60 94Q72 98 84 94C80 110 64 110 60 94Z"/>
    <path fill="#ff8493" stroke="none" d="M65 101Q72 97 79 101Q72 109 65 101Z"/>
    </>}
  </svg>
}


