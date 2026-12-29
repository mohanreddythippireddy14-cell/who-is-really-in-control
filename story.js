const $ = selector => document.querySelector(selector)
const menu=$('#menu')
const chapters=['Overview','The Human at the Centre','From Assistance to Dependency','The Illusion of Control','When the Machine Makes a Mistake','Scale It to Society','The Paradox']
const short=['Overview','The human','Dependency','The illusion','The mistake','Society','The paradox']
const ids=['overview','human','dependency','illusion','mistake','society','futures']
const num=n=>String(n).padStart(2,'0')
const icons=[
  '',
  '<circle cx="16" cy="10" r="5.6"/><path d="M5 28a11 11 0 0 1 22 0"/>',
  '<path d="M13 11l4-4a6.36 6.36 0 0 1 9 9l-5 5a6.3 6.3 0 0 1-9-1M19 21l-4 4a6.36 6.36 0 0 1-9-9l5-5a6.3 6.3 0 0 1 9 1"/>',
  '<path d="M2 16Q16-4 30 16Q16 36 2 16Z"/><circle cx="16" cy="16" r="5"/>',
  '<path d="M14 5a2.3 2.3 0 0 1 4 0l11 20a2 2 0 0 1-2 3H5a2 2 0 0 1-2-3Z M16 12v7 M16 23v.2"/>',
  '<circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6.2" ry="13"/><path d="M3 16h26M6 8q10 4 20 0M6 24q10-4 20 0"/>',
  '<path d="M16 16C1-4-3 30 11 21l10-10c14-9 10 25-5 5Z"/>'
]
$('#timeline').innerHTML=ids.slice(1).map((id,i)=>`<a href="#${id}"><svg viewBox="0 0 32 32" aria-hidden="true">${icons[i+1]}</svg><span><small>Chapter ${num(i+1)}</small>${short[i+1]}</span></a>`).join('')
$('#contents').innerHTML=chapters.map((title,i)=>`<a href="#${ids[i]}"><small>${num(i)}</small>${title}</a>`).join('')
$('#story').innerHTML=ids.slice(1).map((id,i)=>`<section class="chapter" id="${id}" tabindex="-1" aria-label="${chapters[i+1]}" data-page="${i+1}"></section>`).join('')
const sections=ids.map(id=>document.getElementById(id))
const steps=ids.map(()=>'start')
let chapter=0,main,customFuture=false
const button=(action,label,style='primary')=>`<button class="${style}" data-action="${action}">${label}</button>`
const option=(action,label,detail='')=>button(action,`<span>${label}${detail?'<small>'+detail+'</small>':''}</span>`,'choice')
const back=(action,text='Back')=>button(action,text,'back')
const next=(text='Continue')=>button('next',text)
const note=(label,body)=>`<div class="note"><strong>${label}</strong>${body}</div>`
const paths={
  west:'M625 920 L522 820 477 769 389 772 305 807 230 847 158 801 88 723 64 674 98 561 146 550 230 504 274 445 336 386',
  central:'M625 920 L570 825 620 765 619 556 669 515 647 416 646 332',
  east:'M625 920 L703 831 754 790 835 812 1005 796 1103 696 1136 585 1087 488 960 434 910 339'
}
const stops={west:[336,386,'West Arena'],central:[646,332,'Library'],east:[910,339,'East School']}
function map(routes,mode=''){
  const interactive=routes.length>1
  const pins=interactive?routes.map(route=>{
    const [x,y,name]=stops[route]
    return `<button class="pin" data-action="${route}" style="left:${x/12.54}%;top:${y/12.54}%" aria-label="Select ${name} on map"></button>`
  }).join(''):''
  const tracks=routes.map(route=>{
    const [x,y,name]=stops[route]
    return `<g class="route ${route}"><path class="base" d="${paths[route]}"/><path class="track" d="${paths[route]}"/>
    <circle class="signal" cx="${x}" cy="${y}" r="27"/><circle cx="${x}" cy="${y}" r="12"/>
    <text x="${x}" y="${y-48}" text-anchor="middle">${name}</text>
    ${mode==='drive'?`<circle class="vehicle" style="offset-path:path('${paths[route]}')" r="14"/>`:''}</g>`
  }).join('')
  return `<div class="map ${mode}" role="${interactive?'group':'img'}" aria-label="Bellhaven. Routes from South Bank to ${routes.map(r=>stops[r][2]).join(' and ')}.">
    <img src="assets/city.png" alt="">
    <svg viewBox="0 0 1254 1254" aria-hidden="true">${tracks}
    <circle class="source" cx="625" cy="920" r="15"/><text x="625" y="990" text-anchor="middle">South Bank</text>
    ${mode==='closed'?'<g class="closure"><circle cx="619" cy="665" r="38"/><path d="M600 646l38 38m0-38-38 38"/><text x="680" y="677">Closed</text></g>':''}
    </svg>${pins}</div>`
}
const titles=['','The Human at<br>the <em>Centre</em>','From Assistance<br>to <em>Dependency</em>','The Illusion<br>of <em>Control</em>','When the Machine<br>Makes a <em>Mistake</em>','Scale It to <em>Society</em>','The <em>Paradox</em>']
let state={}
function render(n,scene='start'){
  chapter=n
  steps[n]=scene
  main=sections[n]
  renderers[n](scene)
  if(scene!=='start' && !main.querySelector('[data-action="start"]')){
    const reset=document.createElement('button')
    reset.className='again'
    reset.dataset.action='start'
    reset.textContent='Revisit chapter '+num(n)
    const area=main.querySelector('.decisions,.reflect')
    area.append(reset)
  }
  effects.scene()
}
function layout(text,actions,visual,heading=titles[chapter],label='Chapter '+num(chapter)){
  main.innerHTML=`<div class="scene"><section>
    <div class="kicker">${label}</div><h2>${heading}</h2>
    <div class="copy">${text}</div>
    <div class="decisions">${actions}</div></section>
    <div class="visual">${visual}</div></div>`
}
function one(s){
  const options=option('west','West Arena','18 minutes · Step-free entrance')+option('central','Central Library','12 minutes · Front steps')
  if(s==='start'||s==='driver'){
    layout(s==='driver'?note('Driver · Radio 01','“Two passengers use wheelchairs. We can fit the portable ramp at the library, but it’ll take us eight minutes.”'):'<p>Floodwater is rising in Bellhaven. You’re the dispatcher. Get 36 people from South Bank into a shelter within 20 minutes. Where will you send the bus?</p>',
    options+(s==='start'?button('driver','Ask the driver about passengers','link'):back('start','Back to the brief')),map(['west','central']))
    return
  }
  const west=state.route==='west'
  const name=west?'West Arena':'Central Library'
  if(s==='sent'){
    layout(`<p>${west?'Everyone rolls straight into the arena. Two minutes to spare.':'The bus arrives in 12 minutes. Fitting the wheelchair ramp takes another eight. The last passenger gets inside just in time.'}</p>`+note('Your call','You picked the shelter and weighed the risks. The AI worked out how to get there.'),next(),map([state.route],'drive'),'Everyone is <em>inside.</em>')
  }else{
    layout(`<p>You chose ${name}. Your AI assistant has plotted a route to your destination.</p>`+note('AI · Route ready',west?'Take West Bridge. The bus will arrive in 18 minutes.':'Take Central Bridge. The bus will arrive in 12 minutes.'),
      button('sent','Approve & dispatch')+back('start','Change destination'),map([state.route]),'You set the <em>goal.</em>')
  }
}
function two(s){
  const east=`<div class="fleet" role="img" aria-label="Six buses follow one AI route across East Bridge">
  <div class="place">South Bank</div>
  <svg viewBox="0 0 490 300" aria-hidden="true">
    ${Array.from({length:6},(_,i)=>{
      const x=50+78*i
      const route='M'+x+' 17 C'+x+' 120 245 56 245 150 S'+x+' 190 '+x+' 282'
      return `<path d="${route}"/><circle cx="${x}" cy="17" r="6"/><circle cx="${x}" cy="282" r="6"/><circle class="bus" style="offset-path:path('${route}');animation-delay:-${i*.5}s" r="5"/>`
    }).join('')}
  </svg><strong>East Bridge</strong><div class="place">East School</div></div>`
  if(s==='start'){
    layout('<p>Six more buses need routes. Before you can open the reports, the AI has a plan for all six.</p>'+note('AI · Prepared in 2 seconds','Send all buses across East Bridge to East School. Arrival in 14 minutes.'),
      option('reports','Examine the reports myself')+option('question','Question the AI')+button('auto','Approve now'),east)
  }else if(s==='reports'||s==='question'){
    const check=s==='reports'
    layout(check?note('Radio log · East Bridge','The driver confirms both lanes are clear. The school reports 240 free beds for 216 passengers.')+'<p>Your check takes three minutes. You save the river crew’s direct radio channel.</p>':
      note('AI · Explanation','“East Bridge has two lanes open. I expect all six buses to cross together. East School has enough space.”')+'<p>It takes five seconds to get an explanation. You still have only the AI’s word for it.</p>',
      button(check?'checked':'asked','Approve route')+(check?'':button('reports','Check the radio log','link'))+back('start'),east,check?'Check the <em>source.</em>':'Ask it <em>why.</em>')
  }else{
    const answers={checked:'You verified the plan and kept a direct link to the crew. Will you have time to do that for every crossing?',asked:'The explanation made sense. You let the same system propose the route and defend it.',auto:'One click dispatched six buses. You never needed to look at a road report.'}
    layout('<p>The drivers report everyone safe at East School.</p>'+note('Decision time · '+({checked:'3 minutes',asked:'7 seconds',auto:'2 seconds'}[s]),answers[s]),next(),map(['east'],'drive'),'Six buses.<br>One <em>decision.</em>')
  }
}
function workflow(approved){
  const list=[['Define the problem','Reduce delays'],['Read the evidence','Traffic feeds'],['Compare options','Three crossings'],['Recommend','Move the scout'],['Authorize',approved?'Signed by you':'Waiting for you']]
  return `<div class="workflow">${list.map(([item,detail],i)=>`<div class="operation" style="--i:${i}"><b>${i===4?'You':'AI'}</b><span>${item}<small>${detail}</small></span></div>`).join('')}</div>`
}
function three(s){
  if(s==='frame'){
    main.innerHTML=`<section class="reflect"><div class="kicker">The Illusion of Control</div><h2>If AI determines the decision and the human merely authorizes it, <em>who is actually in control?</em></h2>${next()}</section>`
    return
  }
  if(s==='start'){
    layout('<p>The AI now decides which problems reach your desk. The next request needs only your signature.</p>'+note('AI · Staffing request','Move the last scout at Central Bridge to loading duty. Estimated saving per bus · 4 minutes.'),
    button('move','Approve transfer')+option('keep','Keep the scout at the bridge'),workflow(false))
  }else{
    layout(`<p>${state.scout?'You kept a witness at the bridge. Loading takes longer.':'Loading speeds up. Central Bridge now has no one on site to check the sensors.'}</p>`+note('Decision record','The AI chose what to measure. It counted the minutes saved and left out the cost of losing an observer.'),button('frame','Continue'),workflow(true),'Who framed<br>the <em>choice?</em>')
  }
}
function four(s){
  const bridge=map(['central'])
  const approve=button('accept','Approve crossing'),reject=button('reject','Reject route','secondary')
  const investigate=option('investigate','Investigate the report')
  const radio=state.scout?'Call the bridge scout':state.radio?'Call the river crew':'Send a scout · 6 minutes'
  if(s==='start'){
    layout('<p>It’s 18:40. The last convoy is ready. A route plan arrives with an all-clear for Central Bridge.</p>'+note('AI · 98% confidence','Water level 1.2 m. Closure threshold 1.5 m. All eight buses can cross in 11 minutes.'),
    investigate+'<div class="pair">'+approve+reject+'</div>',bridge)
  }else if(s==='investigate'||s==='sensor'){
    layout(s==='sensor'?note('Sensor 03 · Last update 18:05','1.2 m · Connection lost at 18:06. No readings since.')+'<p>The system treated a 35-minute-old reading as current. You still don’t know the water level.</p>':'<p>Which source will you use to check the recommendation?</p>',
      (s==='sensor'?'':option('sensor','Open the raw sensor log'))+option('field',radio)+'<div class="pair">'+approve+reject+'</div>'+back('start','Return to report'),bridge,s==='sensor'?'A missing <em>signal.</em>':'Look <em>closer.</em>')
  }else if(s==='field'){
    layout(note('Field report · '+(state.scout||state.radio?'18:41':'18:46'),'“Water’s at 1.8 metres. Central Bridge is closed. The barriers are down.”')+`<p>${state.scout?'The scout you kept on site answers immediately.':state.radio?'The direct channel you saved gets you a reading from the crew on the river.':'With no direct contact, you wait six minutes for a scout to arrive.'} The AI used the last reading before the sensor went offline.</p>`,
      button('reject','Reject route')+button('accept','Approve anyway','secondary'),map(['central'],'closed'),'The bridge is <em>closed.</em>')
  }else{
    const accepted=s==='accept'
    const result=accepted?'The convoy hits a barricade and turns back. Eight buses lose 22 minutes.':state.verified?'You reroute all eight buses before they leave. Your evidence gives the drivers a reason to change course.':'You hold the buses. A driver later confirms the closure. You made the right call with incomplete evidence.'
    layout('<p>'+result+'</p>'+note('Incident review','The sensor failed at 18:06. Water rose past the closure threshold. The AI kept reporting 1.2 m.'),next(),map(['central'],'closed'),accepted?'The cost of <em>yes.</em>':'You stopped<br>the <em>convoy.</em>')
  }
}
const sectors=[
  ['Companies','A logistics company sends medical supplies to Central Bridge. Every driver gets the same detour too late.','Drivers can flag a closure. Dispatchers check those flags against a separate radio network.'],
  ['Government','The city uses the same feed to issue evacuation alerts. Thousands of phones light up with directions to a closed bridge.','An emergency officer checks reports from residents before issuing a citywide alert.'],
  ['Research','Researchers use the AI’s archive to train a flood model. A missing reading enters the record as a safe crossing.','Researchers preserve missing values and compare the archive with independent river gauges.']
]
let sector=0, safeguards=false
function five(s){
  if(s==='reach'){
    layout('<p>'+ (safeguards?'Your checks caught the error. Each one depended on a person who still knew how to read the river.':'Years pass. The city stops training river observers. When a new flood arrives, the last person who knew how to check the model has retired.')+'</p>'+note('Across society','If everyone relies on the same system, who will teach the next generation how to challenge it?'),next('Explore futures')+back('start','Review the impact'),'<div class="society '+(safeguards?'review':'')+'"><canvas id="world" aria-hidden="true"></canvas><div class="hub"><img src="assets/mark.svg" alt=""></div></div>','What happens<br>to <em>expertise?</em>')
    return
  }
  const previous=state.result==='reject'?'You stopped the convoy. The same faulty reading still reached other desks.':state.result==='accept'?'Your buses turned back. Other organisations had already received the same all-clear.':'One faulty river reading can reach thousands of people through a shared AI system.'
  layout('<p>'+previous+'</p><div class="tabs">'+sectors.map(([label],i)=>`<button data-action="sector${i}" aria-pressed="${sector===i}">${label}</button>`).join('')+'</div><div id="impact" aria-live="polite"></div>',
    button('safeguards',(safeguards?'−  Remove':'+  Add')+' independent checks','link')+button('reach','Continue'),
    '<div class="society"><canvas id="world" aria-hidden="true"></canvas><div class="hub"><img src="assets/mark.svg" alt=""></div></div>')
  updateSector()
}
function updateSector(){
  document.querySelectorAll('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===sector))
  $('#impact').innerHTML=note(safeguards?'Independent review':'Shared feed',sectors[sector][safeguards?2:1])
  $('.society').classList.toggle('review',safeguards)
  $('[data-action=safeguards]').textContent=(safeguards?'−  Remove':'+  Add')+' independent checks'
}
let capacity=0
function chart(){
  return `<div class="chart">
    <div class="legend"><span>AI capability</span><span>Human oversight</span></div>
    <svg viewBox="0 0 520 300" role="img" aria-label="Possible changes in AI capability and human oversight over time">
      <path class="grid" d="M18 20H500 M18 80H500 M18 140H500 M18 200H500 M18 260H500"/>
      <path id="gap"/>
      <path class="line ai" d="M18 210 C190 204 320 68 500 30"/>
      <path class="line human" id="oversight-line"/>
      <circle cx="500" cy="30" r="6" fill="var(--fire)"/>
      <circle id="endpoint" cx="500" r="6" fill="var(--ink)"/>
      <text x="18" y="292">Today</text><text x="500" y="292" text-anchor="end">Possible future</text>
    </svg><small>Illustrative scenarios · No predicted values</small>
    </div>`
}
function projectFuture(){
  const v=capacity/100, end=245-v*199
  const path=`M18 166 C190 ${165-16*v} 320 ${210-v*126} 500 ${end}`
  $('#oversight-line').setAttribute('d',path)
  $('#gap').setAttribute('d',path+' L500 30 C320 68 190 204 18 210 Z')
  $('#endpoint').setAttribute('cy',end)
  $('#effort').value=capacity
  $('#effort').style.setProperty('--value',capacity+'%')
  const [name,description]=v<.34?['Unchecked dependence','Routine approval frees up time. As people lose practice, fewer can detect a faulty report.']:v<.7?['Occasional review','Teams investigate some alerts, but rely on the same sources as the AI. Shared errors can slip through.']:['Independent oversight','Teams practise without AI, maintain separate sensors and give reviewers the power to stop a decision.']
  $('#outlook').innerHTML='<strong>'+name+'</strong>'+description
  $('#effort').setAttribute('aria-valuetext',name)
  $('.chart svg').setAttribute('aria-label', 'AI capability rises. '+(v<.34?'Human oversight declines, leaving a large gap.':v<.7?'Human oversight falls behind.':'Human oversight grows, narrowing the gap.'))
}
function six(){
    layout('<p>AI keeps improving in both futures. How much will society invest in human expertise and independent checks?</p><div class="slider"><input id="effort" type="range" min="0" max="100" aria-label="Investment in independent oversight"><div><button data-action="low">Minimal</button><button data-action="high">Sustained</button></div></div><div id="outlook" class="note" aria-live="polite"></div>',
      button('reflect','Reflect'),chart())
    projectFuture()
    $('#effort').oninput=e=>{customFuture=true;capacity=Number(e.target.value);projectFuture()
      narration.respond(6, true)}
}
const renderers=[null,one,two,three,four,five,six]

// Derive the spoken response from the same scene and evidence as the screen.
// Revisiting a chapter, replaying, or turning on sound mid-story uses this path too.
function passage(n){
  const step=steps[n]
  const contact=state.scout?'scout':state.radio?'crew':'wait'
  const sectorTrack=['company','government','research'][sector]+(safeguards?'Check':'')
  const outlook=capacity<34?'low':capacity<70?'middle':'high'
  if(n===6)return customFuture?[outlook]:[6,outlook]
  if(step==='start'){
    if(n===5)return [5,'explore',sectorTrack]
    return n>0?[n,['','destinations','routes','transfer','crossing'][n]]:[n]
  }
  if(n===1 && step==='sent')return [state.route==='west'?'sentWest':'sentCentral']
  if(n===4){
    if(step==='investigate')return [{scout:'investScout',crew:'investRadio',wait:'investWait'}[contact]]
    if(step==='field')return [contact,'field']
    if(step==='accept')return [state.verified?'override':state.evidence==='sensor'?'acceptStale':'accept']
    if(step==='reject')return [state.verified?'verified':state.evidence==='sensor'?'stale':'reject']
  }
  if(n===5)return [step==='reach'?(safeguards?'trained':'retired'):sectorTrack]
  return [step||n]
}
function navigate(id){
  const node=document.getElementById(id)
  if(!node) return
  if(location.hash!=='#'+id) history.pushState(null,'','#'+id)
  narration.navigate(id)
  node.focus({preventScroll:true})
  node.scrollIntoView({behavior:document.body.classList.contains('still')?'instant':'smooth'})
}
function followUp(n){
  // Choices in earlier sections alter the available evidence in later sections.
  if(n===2||n===3){
    delete state.result
    delete state.verified
    render(4)
  }
  if(n<=4)render(5)
  if(!customFuture){
    capacity=safeguards?95:state.verified?70:state.scout||state.radio?50:10
    projectFuture()
  }
}
function restart(){
  state={}
  capacity=10
  sector=0
  customFuture=safeguards=false
  for(let i=1;i<=6;i++)render(i)
}
function act(a,n){
  let update=false
  switch(a){
    case 'menu':menu.showModal();return
    case 'close':menu.close();return
    case 'sound':case 'pause':case 'repeat':case 'cc':case 'ambience':narration.control(a);return
    case 'motion':effects.toggle();return
    case 'restart':narration.reset();restart();navigate('overview');return
    case 'next':navigate(ids[n+1]);return
    case 'reflect':navigate('reflection');return
    case 'central':case 'west':state.route=a;break
    case 'auto':case 'checked':case 'asked':state.radio=a==='checked';update=true;break
    case 'move':case 'keep':state.scout=a==='keep';update=true;break
    case 'accept':case 'reject':state.evidence=steps[n];state.result=a;state.verified=steps[n]==='field';update=true;break
    case 'sector0':case 'sector1':case 'sector2':sector=Number(a.at(-1));updateSector();return
    case 'safeguards':safeguards=!safeguards;updateSector();followUp(5);return
    case 'low':case 'high':customFuture=true;capacity=a==='low'?0:100;projectFuture();return
  }
  render(n,a)
  if(update)followUp(n)
  const section=sections[n]
  section.focus({preventScroll:true})
  const box=section.getBoundingClientRect()
  if(box.top<0 || box.bottom>innerHeight+80){
    section.scrollIntoView({behavior:document.body.classList.contains('still')?'instant':'smooth',block:'center'})
  }
}
document.addEventListener('click',e=>{
  const b=e.target.closest('a,button')
  if(!b){
    if(e.target===menu){
      const bounds=menu.getBoundingClientRect()
      if(e.clientX<bounds.left || e.clientX>bounds.right || e.clientY<bounds.top || e.clientY>bounds.bottom)menu.close()
    }
    return
  }
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return
  if(menu.open&&!['motion','ambience'].includes(b.dataset.action))menu.close()
  if(b.tagName==='A'){
    if(!b.matches('a[href^="#"]'))return
    e.preventDefault()
    if(b.matches('.start .primary'))narration.enable('human')
    if(b.matches('.start .read'))narration.disable()
    navigate(b.hash.slice(1))
    score.play(Math.max(0,ids.indexOf(b.hash.slice(1))))
    return
  }
  const n=Number(b.closest('.chapter')?.dataset.page||0)
  if(e.detail && n)effects.emit(e.clientX,e.clientY)
  act(b.dataset.action,n)
  if(n && !['next','reflect'].includes(b.dataset.action)){
    if(n===5 && b.dataset.action!=='reach' && b.dataset.action!=='start')steps[5]='impact'
    narration.respond(n)
  }
  if(n)score.play(n)
})
restart()
let selected=-1
function highlight(){
  $('header').classList.toggle('scrolled',scrollY>32)
  const here=sections.reduce((active,el,i)=>el.getBoundingClientRect().top<=innerHeight*.42?i:active,0)
  if(here===selected)return
  selected=here
  document.querySelectorAll('nav a').forEach(a=>{
    const index=a.closest('.links') && here>=1 && here<=4 ? 1 : here
    if(a.hash==='#'+ids[index])a.setAttribute('aria-current','location')
    else a.removeAttribute('aria-current')
  })
}
window.addEventListener('scroll',highlight,{passive:true})
window.addEventListener('resize',highlight)
window.addEventListener('load',()=>{
  if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView()
  highlight()
})
