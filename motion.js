// Light flows follow the portrait in image coordinates so the canvas can be resized independently.
const effects = (()=>{
  const portrait = document.querySelector('#portrait')
  const stream = document.querySelector('#stream'), dust = document.querySelector('#dust')
  const flow = stream.getContext('2d'), sky = dust.getContext('2d')
  const prefers = matchMedia('(prefers-reduced-motion: reduce)')
  let inView=false, still=prefers.matches, title=true, world=null, time=0, last=0, frame, globeCtx
  const cursor={x:0,y:0,tx:0,ty:0}
  const rand=Math.random, sin=Math.sin, cos=Math.cos, tau=2*Math.PI
  const sparks=Array.from({length:420},()=>[rand(),rand(),rand(),rand()])
  const paths=Array.from({length:42},(_,i)=>({
    angle:rand()*tau,side:i%2?1:-1,size:rand(),offset:rand(),speed:.04+.075*rand()
  }))
  function fit(canvas) {
    const r=Math.min(devicePixelRatio,1.5)
    canvas.width=Math.round(canvas.clientWidth*r)
    canvas.height=Math.round(canvas.clientHeight*r)
  }
  function resize(){
    fit(stream); fit(dust)
    if(world) fit(world)
    paint()
  }
  window.addEventListener('resize',resize)
  window.addEventListener('pointermove',e=>{
    cursor.tx=e.clientX/innerWidth-.5
    cursor.ty=e.clientY/innerHeight-.5
  })
  function filaments(t){
    const c=flow
    c.setTransform(stream.width/1586,0,0,stream.height/992,0,0)
    c.clearRect(0,0,1586,992)
    c.globalCompositeOperation='source-over'
    const flare=c.createRadialGradient(1080,340,0,1080,340,198)
    flare.addColorStop(0,'#00a79d66');flare.addColorStop(.38,'#4086ce15');flare.addColorStop(1,'#138fa600')
    c.fillStyle=flare;c.globalAlpha=.6+.35*cos(t*1.7);c.fillRect(880,140,400,400)
    for (let i=0;i<paths.length;i++){
      const {angle:a,size:r,side:s,offset:o,speed:v}=paths[i]
      const right=i>9
      const phase=t*.54+a
      const pos=u=>{
        if(!right) return [1080-u*790,340-41*sin(u*6.42)+u*(45+sin(phase+6*u)*68+cursor.y*150)]
        const y=u*(242*r*s-74 + 98*sin(phase+u*4)+cursor.y*180)
        return [1080+u*545,340+y+sin(phase+5*u)*24*sin(u*4)]
      }
      c.globalAlpha=(right?.22:.115)*(.68+.32*sin(phase))
      c.lineWidth=.7+r;c.strokeStyle='#005c87';c.beginPath()
      for(let j=0;j<=36;j++) c.lineTo(...pos(j/36))
      c.stroke()
      for(let j=0;j<6;j++){
        const u=(t*v+o+j/6)%1
        const [x,y]=pos(u)
        c.globalAlpha=(right?.82:.52)*sin(Math.PI*u)
        c.fillStyle=j%3?'#005960':'#ffffff'
        c.beginPath();c.arc(x,y,.65+r*1.3,0,tau);c.fill()
      }
    }
  }
  // Points on a sphere with great-circle-like arcs radiating out from a common source.
  const nodes=Array.from({length:820},(_,i)=>{
    const y=1-(i+.5)/410, r=Math.sqrt(1-y*y)
    return [r*cos(i*2.4),y,r*sin(i*2.4)]
  })
  function globe(t){
    const c=globeCtx, w=world.width, h=world.height, r=.41*Math.min(w,h)
    const ang=t*.105+cursor.x*.6
    c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,w,h)
    c.translate(w/2,h/2);c.scale(r,r)
    function project([x,y,z]){
      const d=z*cos(ang)-x*sin(ang),a=x*cos(ang)+z*sin(ang)
      return [a*.95-y*.31,a*.31+y*.95,d]
    }
    c.fillStyle='#245783'
    nodes.forEach(n=>{
      const [x,y,z]=project(n)
      c.globalAlpha=.48+.4*z
      c.beginPath();c.arc(x,y,.004+.002*z,0,tau);c.fill()
    })
    for(let k=0;k<25;k++){
      const [x,y,z]=project(nodes[(421+k*97)%820])
      const f=(k*.71+t*.25)%1
      const arc=u=>[x*u+(1-u)*u*y*.7,y*u-(1-u)*u*x*.7]
      c.globalAlpha=.58+.37*z;c.lineWidth=.002
      c.strokeStyle='#2563a2'; c.beginPath();c.moveTo(0,0);c.quadraticCurveTo((x+y*.7)/2,(y-x*.7)/2,x,y);c.stroke()
      c.fillStyle='#00786d';c.beginPath();c.arc(x,y,.018,0,tau);c.fill()
      c.fillStyle='#223c67';c.beginPath();c.arc(...arc(f),.012,0,tau);c.fill()
    }
  }
  // A decision releases a ring of light that disperses into the ambient particles.
  let release
  function emit(x,y){
    if(still) return
    release={x:x/innerWidth,y:y/innerHeight,start:time}
  }
  function burst(){
    if(!release) return
    const age=(time-release.start)/1.15
    if(age>1){ release=null;return }
    const grow=1-(1-age)**3
    const x=release.x*dust.width,y=release.y*dust.height
    const unit=Math.min(dust.width,dust.height)*.3
    sky.fillStyle='#00867b'
    for(let i=0;i<96;i++){
      const [a,b,r]=sparks[i],angle=tau*a+grow*.36
      const reach=(.26+.74*b)*grow*unit
      sky.globalAlpha=(1-age)**2
      sky.beginPath()
      sky.arc(x+reach*cos(angle),y+.55*reach*sin(angle)-age*50,1+r*2.4,0,tau)
      sky.fill()
    }
  }
  function paint(){
    const w=dust.width,h=dust.height
    sky.clearRect(0,0,w,h)
    cursor.x+=(cursor.tx-cursor.x)*.06;cursor.y+=(cursor.ty-cursor.y)*.06
    for (const [a,b,r,p] of sparks){
      const x=((a+time*.006*r)%1)*w+cursor.x*50*r
      const y=((b+1-time*.002*r%1)%1)*h+25*sin(p*24+time*.32)+cursor.y*50*r
      sky.globalAlpha=(.5+.5*sin(p*35+time*(.4+r)))*(x<w*.42?.35:.82)
      sky.fillStyle=p>.6?'#17636f':'#3169a5'
      sky.beginPath();sky.arc(x,y,.45+1.5*r*r,0,tau);sky.fill()
    }
    burst()
    if(title) filaments(time)
    if(world && inView) globe(time)
  }
  function tick(now){
    if(!last||now-last>1000/42){
      time+=Math.min(.05,(now-last)/1000)
      last=now;paint()
    }
    frame=requestAnimationFrame(tick)
  }
  function setMotion(reduced){
    still=reduced
    release=null
    document.body.classList.toggle('still',still)
    document.querySelector('#motion').textContent=still?'Motion off':'Motion on'
    cancelAnimationFrame(frame)
    if(!still) frame=requestAnimationFrame(tick)
    else paint()
  }
  prefers.addEventListener('change',e=>setMotion(e.matches))
  const visible=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===portrait) title=entry.isIntersecting
      else if(entry.target===world) inView=entry.isIntersecting
    }
    paint()
  })
  visible.observe(portrait)
  resize();setMotion(still)
  return {
    emit,
    toggle:()=>setMotion(!still),
    scene(){
      const current=document.querySelector('#world')
      if(world===current) return
      if(world) visible.unobserve(world)
      world=current
      if(world){
        globeCtx=world.getContext('2d')
        fit(world)
        visible.observe(world)
      }
    }
  }
})()

// The soundtrack changes harmony as judgment shifts. All sounds fade beneath speech.
const score=(()=>{
  let ctx,master,on=false,chapter=0
  const pads=[]
  const chords=[
    [73.42,110,146.83,220,329.63],
    [73.42,110,146.83,174.61,261.63],
    [65.41,98,146.83,196,293.66],
    [55,82.41,130.81,164.81,246.94],
    [55,82.41,116.54,164.81,220],
    [58.27,87.31,146.83,174.61,261.63],
    [65.41,98,146.83,196,329.63],
    [73.42,110,146.83,220,293.66],
    [73.42,110,146.83,220,329.63]
  ]
  function init(){
    if(!window.AudioContext)return
    ctx=new AudioContext()
    master=ctx.createGain()
    master.gain.value=0
    master.connect(ctx.destination)
    chords[chapter].forEach((hz,i)=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain(),lfo=ctx.createOscillator(),depth=ctx.createGain()
      osc.frequency.value=hz
      gain.gain.value=.057/(1+i*.52)
      depth.gain.value=gain.gain.value*.56
      lfo.frequency.value=.042+i*.016
      lfo.connect(depth);depth.connect(gain.gain);osc.connect(gain);gain.connect(master)
      lfo.start();osc.start()
      pads.push(osc)
    })
  }
  function level(active,speaking){
    on=active
    if(active&&!ctx)try{init()}catch{return}
    if(!master)return
    if(active && ctx.state==='suspended')ctx.resume().catch(()=>{})
    master.gain.setTargetAtTime(active?(speaking?.24:chapter===8?.05:.45):0,ctx.currentTime,active?.22:.045)
  }
  function scene(i){
    chapter=i
    pads.forEach((osc,n)=>osc.frequency.setTargetAtTime(chords[i][n],ctx.currentTime,.52))
  }
  function play(i){
    if(!on||!master)return
    const t=ctx.currentTime
    ;[1,1.5].forEach((harmonic,k)=>{
      const osc=ctx.createOscillator(),env=ctx.createGain(),start=t+k*.12
      osc.frequency.value=[293.66,330,440,493.88,370,587.33,659.25][i]*harmonic
      osc.connect(env);env.connect(master)
      env.gain.setValueAtTime(0,start)
      env.gain.linearRampToValueAtTime(k?.023:.06,start+.045)
      env.gain.exponentialRampToValueAtTime(.00001,start+1.6)
      osc.start(start);osc.stop(start+1.7)
    })
  }
  return {scene,level,play}
})()
