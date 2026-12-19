import React,{useLayoutEffect,useRef} from 'react'
import {cheer} from './avatar.js'

export const jokes = {
  'Software Engineer':['grin','I fix bugs for a living. Some are even mine.',
    'I turn “one tiny change” into three pull requests.',
    'My code works on my machine. I’m shipping the machine.'],
  'Lucknow, India':['stars','Even my error messages say “pehle aap.”',
    'My local stack? Chai, kebabs and JavaScript.',
    'In the City of Nawabs, even my bugs get royal treatment.'],
  intro:['wink','I automate five-minute tasks. It only takes all afternoon.',
    'I close tickets faster than I close browser tabs.',
    'I put “make a to-do list” first. Easy win.'],
  'React.js':['wink','I change one state and the whole family reacts.',"My props are fine. It’s my state I worry about.","I lost my keys. Now the whole list is upset."],
  'JavaScript (ES6+)':['shock','I made a Promise. Still waiting for it to resolve.',"I added 1 and \"1\". Apparently that’s 11.","My type? Depends when you ask."],
  HTML5:['grin','I give every div a chance to become a main.',"I put my thoughts in a head and my jokes in a body.","My footer knows its place. Usually."],
  CSS3:['shock','I centered a div. Please hold your applause.',"One missing brace and my whole outfit changes.","I tried to be specific. Then Dad said !important."],
  'Tailwind CSS':['wink','My class list is longer than my résumé.',"I wore flex to work. It was a stretch.","I asked for space and got gap-4."],
  GSAP:['stars','I gave a few pixels legs. You saw me climb.',"I eased into Monday. Still on frame one.","My timeline has a lot of ups and downs."],
  'Responsive design':['grin','I fit in your pocket. Try that with a desktop.',"You shrank the window. I folded the menu.","I hit a breakpoint and changed my outfit."],
  'Node.js':['wink','One event loop and I’m juggling requests.',"I put my chores in a queue and called it async.","I never block the event loop. I know a guy who did."],
  'Express.js':['grin','I give lost requests directions. Sometimes to 404.',"I took the scenic route. It was middleware.","Three lines in and I’m already listening."],
  'REST APIs':['shock','I asked for REST and got another GET request.',"I said hello. The server said 204.","I tried to PUT the couch back. Wrong address."],
  'API validation':['wink','No ID? Sorry, this endpoint has a dress code.',"Nice try. “Yesterday” is not a phone number.","I asked for a number. You sent vibes."],
  'Middleware design':['grin','I check the guest list, then call next().',"I’m the tiny bouncer between you and the route.","I forgot next(). We all live here now."],
  MongoDB:['stars','I collect documents without a filing cabinet.',"My diary is a collection of questionable decisions.","I nested a document. Now it wants its own room."],
  Mongoose:['wink','I teach wild documents some schema manners.',"I gave my data a model. It started posing.","I said required. The empty field left the chat."],
  MySQL:['grin','I JOIN tables without moving any furniture.',"I dropped a table. Dinner got awkward.","SELECT snacks FROM kitchen WHERE mine = 1;"],
  'Index optimization':['stars','I skip straight to the page. Sorry, full scan.',"My database finally got a table of contents.","I found one row without interviewing the others."],
  'Git / GitHub':['shock','I committed. Now we have merge conflicts.',"My branch is fine. It’s the family tree that’s messy.","I named the commit “final” three commits ago."],
  Postman:['wink','I send requests and judge the replies.',"I sent a POST. Nobody licked a stamp.","I got a 200. Best mail all week."],
  'VS Code':['grin','I opened one file. How did I get 37 tabs?',"My extensions have extensions.","I spent an hour picking a theme to save time."],
  HTTPie:['stars','I order JSON straight from the terminal.',"I brought pie. The server wanted JSON.","My terminal and I are on GET terms."],
  Vercel:['shock','I pushed a typo. It’s live already.',"Every branch gets a preview. Even the weird one.","I shipped before my coffee cooled."],
  Java:['grin','I run on a JVM. My developer runs on coffee.',"I wrote a class. Nobody did the homework.","My beans are private. Ask the getter."],
  Zustand:['wink','I keep state in a store. No checkout line.',"One tiny bear keeps my whole app together.","I subscribed to one slice. Where’s the cake?"],
  'API integration':['grin','I introduce two apps and let them talk JSON.',"One app said userId. The other said user_id.","I translate between two very picky robots."],
  'Code splitting':['wink','I pack light. The rest arrives on demand.',"I let the settings page sleep until you need it.","I broke the bundle into chunks. On purpose."],
  'Performance optimization':['stars','I shaved off milliseconds. Yes, I timed it.',"I put the bundle on a diet. It dropped a library.","I blinked and missed the loading spinner."]
}

export function SkillBoard({skill,index,dark}){
  const sprite=useRef(null)
  const [firstMood,...lines]=jokes[skill]
  const moods=['wink','grin','shock','stars']
  const mood=moods[(moods.indexOf(firstMood)+index)%moods.length]
  const line=lines[index]
  useLayoutEffect(()=>{cheer(sprite.current,mood,dark)},[skill,dark,mood])
  return <aside className="presenter" aria-live="polite">
    <div className="cheer" key={skill+index}>
      <div className="sign"><b>{skill==='intro'?'Yes, it’s me!':skill}</b>{line}</div>
      <canvas ref={sprite} width="216" height="168" aria-hidden="true"/>
    </div>
  </aside>
}




