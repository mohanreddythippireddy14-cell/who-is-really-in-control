// A single media element keeps chapter changes mutually exclusive on mobile, too.
const narration=(()=>{
  const ids=['overview','human','dependency','illusion','mistake','society','futures','reflection','question']
  const el=id=>document.getElementById(id)
  const voice=el('speaker'),panel=el('player'),caption=el('captions'),message=el('playMessage')
  const scene=i=>el(ids[i])
  let enabled=false,paused=false,cc=true,ambience=true,index=-1,generation=0
  let settle,notice,scrollFrame,destination=-1,releaseAt=0,finished=false
  let queue=[],part=0,sliderTimer
  function atViewport(){
    let active=0
    for(let i=1;i<ids.length;i++)if(scene(i).getBoundingClientRect().top<=innerHeight*.44)active=i
    return active
  }
  function announce(text){
    clearTimeout(notice)
    message.textContent=text
    if(text)notice=setTimeout(()=>{message.textContent=''},3500)
  }
  function sync(){
    panel.hidden=!enabled
    el('audio').hidden=enabled
    document.body.classList.toggle('listening',enabled)
    const waiting=paused||finished
    const label=finished?'Replay narration here':paused?'Resume narration':'Pause narration'
    el('pause').setAttribute('aria-label',label)
    el('pause').title=label
    el('transport').setAttribute('d',waiting?'M14 10l12 8-12 8Z':'M13 12h3v12h-3z M20 12h3v12h-3z')
    el('cc').setAttribute('aria-pressed',cc)
    el('ambience').setAttribute('aria-pressed',ambience)
    el('ambience').textContent=ambience?'Ambience on':'Ambience off'
    score.level(enabled && !paused && ambience && !document.hidden, !finished)
    paint()
  }
  function paint(){
    const time=voice.currentTime
    const fraction=finished?1:voice.duration?Math.min(time/voice.duration,1):0
    el('played').style.strokeDashoffset=100-fraction*100
    const line=voiceCues[queue[part]]?.findLastIndex(row=>time>=row[0])??-1
    const active=enabled && !paused && !finished && line>=0
    if(index>=0){
      const node=scene(index)
      if(active && node.dataset.cue!==String(line)) node.dataset.cue=line
      if(!active)node.removeAttribute('data-cue')
    }
    caption.hidden=!(cc && active)
    if(!caption.hidden && caption.textContent!==voiceCues[queue[part]][line][1])caption.textContent=voiceCues[queue[part]][line][1]
  }
  function play(){
    const token=++generation
    announce('')
    finished=false
    paused=false
    sync()
    voice.play().catch(err=>{
      if(generation!==token||!enabled||err.name==='AbortError')return
      paused=true
      sync()
      announce(err.name==='NotAllowedError'?'Press play to hear the narration.':'Narration unavailable. Press replay to try again.')
    })
  }
  function move(i,force=false){
    clearTimeout(sliderTimer)
    if(i<0||!enabled||(!force&&index===i))return
    queue=passage(i)
    part=0
    loadTrack(i)
  }
  function loadTrack(i){
    ++generation
    voice.pause()
    if(index>=0)scene(index).removeAttribute('data-cue')
    caption.hidden=true
    index=i
    finished=false
    voice.src='narration/'+queue[part]+'.mp3'
    score.scene(i)
    if(paused||document.hidden)sync()
    else play()
  }
  function enable(id){
    enabled=true
    paused=false
    move(id?ids.indexOf(id):atViewport(),true)
  }
  function disable(){
    enabled=paused=finished=false
    ++generation
    voice.pause()
    clearTimeout(settle)
    if(index>=0)scene(index).removeAttribute('data-cue')
    clearTimeout(sliderTimer)
    index=destination=-1
    announce('')
    sync()
  }
  function control(a){
    if(a==='sound'){
      if(enabled){disable();el('audio').focus({preventScroll:true})}
      else {enable();el('pause').focus({preventScroll:true})}
    }else if(a==='pause'){
      if(finished)move(index,true)
      else if(paused)play()
      else {++generation;voice.pause();paused=true;sync()}
    }else if(a==='repeat'){
      paused=false
      move(index,true)
    }else if(a==='cc'){
      cc=!cc
      sync()
    }else if(a==='ambience'){
      ambience=!ambience
      sync()
    }
  }
  function navigate(id){
    if(!enabled)return
    clearTimeout(settle)
    destination=ids.indexOf(id)
    releaseAt=performance.now()+1550
    move(destination)
  }
  function respond(i,dragging=false){
    if(!enabled)return
    clearTimeout(settle)
    clearTimeout(sliderTimer)
    destination=-1
    if(!dragging){move(i,true);return}
    // One reading per settled slider position, even during fast keyboard changes.
    ++generation
    voice.pause()
    finished=true
    sync()
    sliderTimer=setTimeout(()=>move(i,true),360)
  }
  function followScroll(){
    scrollFrame=0
    if(!enabled)return
    clearTimeout(settle)
    const here=atViewport()
    if(here===destination)destination=-1
    if(here===index)return
    // Wait out the intermediate sections of a smooth link scroll.
    const delay=destination<0?320:Math.max(320,releaseAt-performance.now())
    settle=setTimeout(()=>{
      destination=-1
      if(enabled)move(atViewport())
    },delay)
  }
  window.addEventListener('scroll',()=>{
    if(enabled&&!scrollFrame)scrollFrame=requestAnimationFrame(followScroll)
  },{passive:true})
  voice.addEventListener('timeupdate',paint)
  voice.addEventListener('ended',()=>{
    if(!enabled || !voice.ended || finished)return
    if(part+1<queue.length){
      part++
      loadTrack(index)
    }else{
      finished=true
      sync()
    }
  })
  document.addEventListener('visibilitychange',()=>{
    if(!enabled)return
    if(document.hidden&&!finished){++generation;voice.pause();paused=true}
    sync()
  })
  return {enable,disable,control,navigate,respond,reset(){if(enabled){paused=false;move(0,true)}}}
})()
