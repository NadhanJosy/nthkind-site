// Backward scheduling. Every dish ends on the serve line (t = 0); times are minutes relative to serving.
const fits=(end,dur,busy,cap)=>{
  const s=end-dur
  return [s,...busy.filter(b=>b[0]>s&&b[0]<end).map(b=>b[0])].every(p=>busy.filter(b=>b[0]<=p&&b[1]>p).length<cap)
}
const latestFit=(deadline,dur,busy,cap)=>
  [deadline,...busy.map(b=>b[0]).filter(t=>t<deadline)].sort((a,b)=>b-a).find(e=>fits(e,dur,busy,cap))??deadline

// The latest moment each step can start. Hands-on steps never need more hands than there are cooks.
export function place(dishes,{cooks=1,busy=[]}={}){
  busy=[...busy]
  const placed=[]
  const queue=dishes.filter(d=>d.steps.length).map(d=>({d,i:d.steps.length-1,deadline:0,rest:d.steps.reduce((a,s)=>a+s.min,0)}))
  for(;;){
    const open=queue.filter(q=>q.i>=0)
    if(!open.length)break
    open.sort((a,b)=>b.deadline-a.deadline||(a.d.steps[a.i].hands?1:0)-(b.d.steps[b.i].hands?1:0)||b.rest-a.rest)
    const q=open[0],st=q.d.steps[q.i]
    const end=st.hands?latestFit(q.deadline,st.min,busy,cooks):q.deadline
    const start=end-st.min
    if(st.hands)busy.push([start,end])
    placed.push({dish:q.d,step:st,start,end})
    q.deadline=start;q.rest-=st.min;q.i--
  }
  return placed
}

export function extents(placed){
  const per={}
  for(const p of placed){
    const r=per[p.dish.id]||(per[p.dish.id]={start:Infinity,end:-Infinity})
    r.start=Math.min(r.start,p.start);r.end=Math.max(r.end,p.end)
  }
  return per
}

// One oven: when to switch it on, when to change it, and where two dishes want different heat.
export function oven(placed,preheat=15,gap=20){
  const ov=placed.filter(p=>p.step.oven).sort((a,b)=>a.start-b.start||b.step.oven-a.step.oven)
  const cues=[],clashes=[],spans=[]
  let temp=null,end=-Infinity
  for(const p of ov){
    const t=p.step.oven
    if(temp===null||p.start-end>45){
      cues.push({key:'heat:'+p.step.id,kind:'heat',t:p.start-preheat,temp:t,for:p})
      spans.push({from:p.start-preheat,to:p.end,temps:[t]})
      temp=t
    }else{
      const running=p.start<end
      if(Math.abs(t-temp)>5&&(!running||t>temp)){
        cues.push({key:'oven:'+p.step.id,kind:'oven',t:p.start,temp:t,up:t>temp,for:p})
        temp=t
      }
      const s=spans.at(-1)
      s.to=Math.max(s.to,p.end);if(!s.temps.includes(t))s.temps.push(t)
    }
    end=Math.max(end,p.end)
  }
  for(let i=0;i<ov.length;i++)for(let j=i+1;j<ov.length;j++){
    const a=ov[i],b=ov[j],from=Math.max(a.start,b.start),to=Math.min(a.end,b.end)
    if(to>from&&Math.abs(a.step.oven-b.step.oven)>gap)clashes.push({a,b,from,to})
  }
  return{cues,clashes,spans}
}

const rank={heat:0,oven:1,warm:2,step:3,serve:4}
export function order(cues){
  return cues.sort((a,b)=>a.t-b.t||rank[a.kind]-rank[b.kind]||(b.step?.hands?1:0)-(a.step?.hands?1:0))
}
const stepCue=p=>({key:p.step.id,kind:'step',t:p.start,step:p.step,dish:p.dish,end:p.end})
const warmCues=(dishes,per,least)=>dishes.filter(d=>per[d.id]&&per[d.id].end<=-least)
  .map(d=>({key:'warm:'+d.id,kind:'warm',t:per[d.id].end,dish:d,early:-per[d.id].end}))

export function schedule(dishes,{cooks=1,preheat=15}={}){
  const steps=place(dishes,{cooks}),per=extents(steps),ov=oven(steps,preheat)
  const cues=order([...ov.cues,...steps.map(stepCue),...warmCues(dishes,per,1),...(steps.length?[{key:'serve',kind:'serve',t:0}]:[])])
  return{steps,per,cues,clashes:ov.clashes,spans:ov.spans,start:cues.length?cues[0].t:0}
}

// While cooking: what was started is fixed, the rest is planned around it.
export function follow(meal,ses,{cooks=1,preheat=15}={},now=Date.now(),shift=0){
  const serve=ses.serve+shift*60000,rel=ms=>(ms-serve)/60000,n=rel(now),done=ses.done
  const pinned=[],busy=[],todo=[],run={}
  for(const d of meal.dishes){
    const steps=d.steps.map(s=>({...s,min:s.min+(ses.extra[s.id]||0)}))
    let k=-1
    steps.forEach((s,i)=>{if(done[s.id])k=i})
    let next=null
    for(let i=k;i>=0;i--){
      const s=steps[i],start=done[s.id]?rel(done[s.id]):next-s.min
      const end=next===null?start+s.min:Math.max(start,next)
      pinned.push({dish:d,step:s,start,end,started:true,running:i===k});next=start
      if(i===k)run[d.id]=end
      if(i===k&&s.hands&&end>n)busy.push([start,end])
    }
    todo.push({...d,steps:steps.slice(k+1),src:d})
  }
  const placed=place(todo,{cooks,busy}).map(p=>({...p,dish:p.dish.src,latest:p.start}))
  let late=-Infinity
  for(const d of todo){
    const mine=placed.filter(p=>p.dish.id===d.id).sort((a,b)=>a.start-b.start)
    const from=run[d.id]
    if(!mine.length){if(from!==undefined)late=Math.max(late,from);continue}
    late=Math.max(late,Math.max(n,from??-Infinity)-mine[0].start)
    // A dish that is already cooking moves on as soon as its step ends; any slack becomes waiting time.
    let at=from,slack=true
    if(at!==undefined)for(const p of mine){
      if(p.step.hands)slack=false
      p.start=slack?at:Math.max(at,p.start);p.end=at=p.start+p.step.min
    }
  }
  const steps=[...pinned,...placed],per=extents(steps),ov=oven(steps,preheat)
  let heats=Object.keys(done).filter(k=>k.startsWith('heat:')).length
  const ovenCues=ov.cues.filter(c=>{
    if(c.kind==='heat'){
      if(c.for.started){heats=Math.max(0,heats-1);return false}
      if(heats>0){heats--;return false}
      late=Math.max(late,n-(c.for.latest-preheat))
      return true
    }
    return!c.for.started&&!done[c.key]
  })
  const cues=order([...ovenCues,...placed.map(stepCue),...warmCues(meal.dishes,per,3).filter(c=>!done[c.key]),{key:'serve',kind:'serve',t:Math.max(0,...steps.map(s=>s.end))}])
  return{steps,per,cues,clashes:ov.clashes,spans:ov.spans,start:Math.min(0,...steps.map(s=>s.start),...ov.spans.map(s=>s.from)),
    now:n,late,serve,running:pinned.filter(p=>p.running)}
}

// The smallest delay, in whole minutes, that lets everything finish together again.
export function catchUp(meal,ses,settings,now){
  const raw=Math.ceil(follow(meal,ses,settings,now).late)
  if(raw<=0)return 0
  const by=Math.max(1,Math.ceil(raw/120))
  for(let k=by;k<raw;k+=by)if(follow(meal,ses,settings,now,k).late<=0)return k
  let k=raw
  while(k<raw+2000&&follow(meal,ses,settings,now,k).late>0)k+=5
  return k
}
