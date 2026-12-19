// Pen strokes use normalized lengths so the same draw animation fits every size.
export function Ink({kind}){
  const [viewBox,paths]=marks[kind]
  return <svg aria-hidden="true" className={'ink '+kind} viewBox={viewBox} preserveAspectRatio="none">
    {paths.map((d,i)=><path key={i} pathLength="1" d={d}/>)}
  </svg>
}
const marks={
  underline:['0 0 300 15',['M3 10 Q93 -1 294 5 Q157 6 52 13 Q146 6 274 10']],
  spark:['0 0 80 60',['M8 36 Q32 34 34 5 Q35 33 58 32 Q34 36 33 56 Q31 34 8 36Z','M56 15 Q65 14 66 3 Q67 13 77 13 Q68 14 67 25 Q66 14 56 15Z']],
  arrow:['0 0 120 93',['M110 4 C125 57 47 62 56 32 C65 7 114 74 7 78','M26 60 L5 78 Q21 81 34 89']],
  circle:['0 0 120 46',['M99 8 C57 -3 4 8 4 25 C4 44 97 49 115 25 C128 6 55 -1 28 10']],
  scratch:['0 0 120 16',['M3 11 Q38 2 113 5 L19 13 Q67 5 117 10']],
  burst:['0 0 40 38',['M5 30 L25 14 M12 36 L36 32 M2 20 L9 3']]
}

