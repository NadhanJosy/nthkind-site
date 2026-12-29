import {schedule,follow,catchUp} from './sched.js'
import {LIB,QUICK,EXAMPLES} from './lib.js'
import {icon as i,logo} from './icons.js'
import {art,garden,artNames,pickArt} from './art.js'
import {S,id,load,store,isKey,cleanAll,cleanMeal,fromLib,custom,mealFrom,parseDish,parse,hhmm,mod,clock,clockMs,msMin,duration,total,heat,heatValue,heatFrom,snap,toF,libOf,leastColor} from './data.js'
import {wake,chime,say,hasVoice,stayAwake} from './sound.js'

const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog'),MIN=60000
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(key,inner,cls='',label='',more='')=>`<button type="button" data-do="${key}" class="${cls}" ${label?'aria-label="'+esc(label)+'" title="'+esc(label)+'"':''} ${more}>${inner}</button>`
const small=(key,ic,label,cls='')=>btn(key,i(ic,18),'small '+cls,label)
const plural=(n,w)=>n+' '+w+(n===1?'':'s')
const dayMs=ms=>new Date(ms).setHours(0,0,0,0)
const dayName=ms=>{const d=Math.round((dayMs(ms)-dayMs(Date.now()))/864e5);return d===0?'':d===1?'tomorrow':d===-1?'yesterday':new Date(ms).toLocaleDateString(undefined,{weekday:'long'})}

let m,plan,time,view='plan',dlg='',flow=null,library='',added=[]
const ses=()=>S.session
const cooking=()=>S.session&&!S.session.served&&S.session.meal===m?.id
const at=t=>clock(time+t)
const before=t=>{const d=Math.floor((time+t)/1440);return d>=0?'':d===-1?' the day before':` ${-d} days before`}

// ---------- saving, undo, moving between screens
let toastTimer
function toast(words,undo){
  clearTimeout(toastTimer)
  const el=$('#toast');(dialog.open?dialog:document.body).append(el)
  el.innerHTML=`<span>${esc(words)}</span>${undo?btn('undo','Undo'):''}`
  toast.undo=undo
  toastTimer=setTimeout(clearToast,undo?9000:4500)
}
function clearToast(){$('#toast').innerHTML='';toast.undo=null}
let warned=false
function save(){
  if(toast.undo)clearToast()
  if(!store()&&!warned){warned=true;toast('This browser is not letting Simmer save. Download a copy from My meals.')}
}
function change(fn,words){
  const was=words&&JSON.stringify(S)
  fn();save();draw()
  if(words)toast(words,()=>{Object.assign(S,JSON.parse(was));save();route()})
}
const url=(v,d)=>'#'+(v==='plan'?'':v)+(d?'/'+d:'')
function go(v,d='',replace=false){
  const n=history.state?.n||0
  history[replace?'replaceState':'pushState']({n:replace?n:n+1},'',url(v,d))
  route()
  if(!d)scrollTo(0,0)
}
const openDlg=d=>go(view,d,!!dlg)
function closeDlg(){history.state?.n?history.back():go(view,'',true)}
function route(){
  const [v,d='']=location.hash.slice(1).split('/')
  view=['steps','meals','cook'].includes(v)?v:'plan';dlg=d
  if(view==='cook'&&!S.session){view='plan';history.replaceState(history.state,'',url('plan',dlg))}
  if(d!=='add'){library='';added=[]}
  draw();drawDlg()
}
addEventListener('popstate',route)
addEventListener('hashchange',route)
addEventListener('storage',e=>{if(isKey(e.key)&&e.newValue){load();route()}})

// ---------- shared pieces
function words(c){
  if(c.kind==='step'){
    const s=c.step,k=c.dish.steps.findIndex(x=>x.id===s.id),prev=c.dish.steps[k-1],out=prev?.oven&&!s.oven
    const check=out&&libOf(c.dish)?.check
    return{title:c.dish.name,sub:`${s.label}, ${duration(s.min)}`,pic:art(c.dish.pic),color:c.dish.color,out,hands:s.hands,oven:s.oven,
      note:out?'Out of the oven'+(check?`. Done at ${heat(check)} in the thickest part.`:''):''}
  }
  if(c.kind==='heat')return{title:'Oven on',sub:`Heat to ${heat(c.temp)} for ${c.for.dish.name}`,pic:i('oven',30),plain:true}
  if(c.kind==='oven')return{title:`Oven ${c.up?'up':'down'} to ${heat(c.temp)}`,sub:`For ${c.for.dish.name}`,pic:i('oven',30),plain:true}
  if(c.kind==='warm')return{title:c.dish.name,sub:`Done. Keep warm for ${duration(c.early)}`,pic:art(c.dish.pic),color:c.dish.color}
  return{title:'Serve',sub:'Everything is ready',pic:i('flag',28),plain:true,serve:true}
}
const tags=w=>(w.hands?`<span class="tag">Hands-on</span>`:'')+(w.oven?`<span class="tag heat">${heat(w.oven)}</span>`:'')
function row(c,when,{end='',due=false,same=false}={}){
  const w=words(c)
  return `<li class="cue ${w.plain?'plain':'c'+w.color} ${w.serve?'serveRow':''} ${due?'due':''}"><time class="${same?'same':''}">${when}</time><span class="art">${w.pic}</span>
  <span class="desc"><b>${esc(w.title)}</b><small>${esc(w.sub)}</small>${w.note?`<small class="note">${esc(w.note)}</small>`:''}</span><span class="tags">${tags(w)}</span>${end}</li>`
}
function timeline(p,base,live){
  const t1=Math.max(0,live?p.now:0,...p.steps.map(s=>s.end)),t0=Math.min(p.start,live?p.now:0),span=Math.max(1,t1-t0)
  const pos=t=>(t1-t)/span*100,name=t=>clock(base+t)
  const jump=[5,10,15,20,30,60,120,180,240,360,720,1440].find(x=>x>=span/6.5)||2880,ticks=[]
  for(let t=Math.ceil((base+t0)/jump)*jump-base;t<t1;t+=jump)if(pos(t)<97&&pos(t)-pos(0)>9)ticks.push(t)
  const rows=m.dishes.filter(d=>p.per[d.id]).sort((a,b)=>p.per[a.id].start-p.per[b.id].start)
  return `<div class="chart ${live?'live':''}"><div class="scale"><strong>Dishes <span>${rows.length}</span></strong><div class="axis">
  ${ticks.map((t,j)=>`<span class="tick ${j%2?'minor':''}" style="right:${pos(t)}%">${name(t).split('\u00a0')[0]}</span>`).join('')}
  <span class="finish" style="right:${pos(0)}%">${i('flag',15)}${name(0)}</span>${live?`<span class="nowline" id="nowline" style="right:${pos(p.now)}%"></span>`:''}</div></div>
  ${rows.map(d=>{
    const r=p.per[d.id],len=r.end-r.start,w=len/span*100,own=p.steps.filter(s=>s.dish.id===d.id).sort((a,b)=>a.start-b.start),left=100-pos(r.start)
    let solid=r.start;for(const s of own)if(s.start<=solid+.01)solid=s.end
    const short=(solid-r.start)/span*100<15
    return `<button type="button" data-do="dlg:dish.${d.id}" aria-label="Edit ${esc(d.name)}, starts ${name(r.start)}" class="lane c${d.color}">
    <span class="dish"><span class="art">${art(d.pic)}</span><span class="desc"><b>${esc(d.name)}</b><small>${duration(total(d))}</small></span>${i('edit',16)}</span>
    <span class="track">${r.end<-.5?`<span class="wait" style="right:${pos(0)}%;width:${pos(r.end)-pos(0)}%"></span>`:''}
    <span class="bar ${short?left<14?'after':'short':''}" style="width:${w}%;right:${pos(r.end)}%">
    ${own.map(s=>`<span class="part ${s.step.rest?'rest':s.step.hands?'hands':''}" style="left:${100*(s.start-r.start)/len}%;width:${100*(s.end-s.start)/len}%"></span>`).join('')}
    <b>${name(r.start)}</b></span></span><b class="mobiletime">${name(r.start)}</b></button>`}).join('')}
  ${p.spans.length?`<div class="lane ovenlane"><span class="dish"><span class="art">${i('oven',26)}</span><span class="desc"><b>Oven</b><small>${duration(p.spans.reduce((a,s)=>a+s.to-s.from,0))}</small></span></span><span class="track">
    ${p.spans.map(s=>{const w=(s.to-s.from)/span*100;return`<span class="heatbar" style="right:${pos(s.to)}%;width:${w}%"><span>${s.temps.map(heat).join(' → ')}</span></span>`}).join('')}</span><b class="mobiletime">${name(p.spans[0].from)}</b></div>`:''}</div>
  <div class="legend">${p.steps.some(s=>s.step.hands)?'<span><i class="swatch hands"></i>Hands-on</span>':''}<span><i class="swatch"></i>Cooks on its own</span>${p.steps.some(s=>s.step.rest)?'<span><i class="swatch rest"></i>Resting</span>':''}</div>`
}
const notice=(ic,text,action='')=>`<div class="notice">${i(ic,20)}<p>${text}</p>${action}</div>`
function clashNotes(p,base){
  return p.clashes.slice(0,2).map(({a,b,from,to})=>{
    const mid=snap((a.step.oven+b.step.oven)/2)
    return notice('oven',`<b>One oven, two temperatures.</b> ${esc(a.dish.name)} wants ${heat(a.step.oven)} and ${esc(b.dish.name)} wants ${heat(b.step.oven)} from ${clock(base+from)} to ${clock(base+to)}.`,
      btn(`meet:${a.step.id}:${b.step.id}:${mid}`,`Use ${heat(mid)} for both`,'outline'))
  }).join('')
}

// ---------- screens
function header(){
  $('header div').innerHTML=`${btn('home',logo+'<span>Simmer</span>','brand','Simmer, back to the plan')}<nav aria-label="Main">${btn('go:meals',i('book')+'<span>My meals</span>','','My meals')}${small('dlg:settings','gear','Settings')}${btn('dlg:new',i('plus')+'<span>New meal</span>','outline','New meal')}</nav>`
}
function nextServe(){
  const d=new Date();d.setHours(Math.floor(time/60),time%60,0,0)
  if(d<=Date.now())d.setDate(d.getDate()+1)
  return +d
}
const soonest=()=>Math.ceil((Date.now()-plan.start*MIN)/(5*MIN))*5*MIN
function planView(){
  const live=cooking(),serve=live?ses().serve:nextServe(),missed=!live&&plan.steps.length&&Date.now()-(serve+plan.start*MIN)>2*MIN
  const early=plan.cues.filter(c=>c.kind==='warm'&&c.early>=5)
  const notes=clashNotes(plan,time)+(missed&&!m.example?notice('clock',`<b>${at(plan.start)} has already gone.</b> Starting now, everything can be ready together at ${clockMs(soonest())}.`,btn('soonest',`Serve at ${clockMs(soonest())}`,'outline')):'')+
    (early.length&&S.settings.cooks===1?notice('bell',`<b>${esc(early.map(c=>c.dish.name).join(', '))}</b> ${early.length>1?'finish':'finishes'} up to ${duration(Math.max(...early.map(c=>c.early)))} early, because your hands are busy with something else at the end.`,btn('cooks:2','There are two of us','outline')):'')
  return `<section class="hero"><div class="intro">${m.example?'<span class="badge">Example meal</span>':live?'<span class="badge hot">Cooking now</span>':''}
  <div class="title"><h1>${esc(m.name)}</h1>${small('dlg:rename','edit','Rename meal')}</div>
  <p class="meta">${plan.steps.length?`${i('clock',18)}<span>Start at <b>${at(plan.start)}</b>${before(plan.start)}</span><em>·</em><span>${duration(-plan.start)} in all</span>`:'Add what you are cooking and get a start time for each.'}</p></div>
  <div class="garden">${garden}</div>
  <div class="target"><div class="serve"><b>Serve at</b><div class="adjust">${small('serve:-15','minus','Serve 15 minutes earlier')}${btn('dlg:serve',clock(time),'hour','Serving time '+clock(time)+', change')}${small('serve:15','plus','Serve 15 minutes later')}</div></div>
  ${live?btn('go:cook',i('play',17)+'Back to cooking','primary'):m.example?`<div class="pair">${btn('dlg:new','Plan my own','primary')}${btn('start','Start cooking','outline')}</div>`:m.dishes.length?btn('start',i('play',17)+'Start cooking','primary'):btn('dlg:add',i('plus')+'Add your first dish','primary')}</div></section>
  <section class="sheet" aria-label="Plan">${!m.dishes.length?'':`<div class="toolbar"><div class="switch" role="group" aria-label="Show as">${btn('view:plan',i('chart')+'Timeline',view==='plan'?'on':'','',`aria-pressed="${view==='plan'}"`)}${btn('view:steps',i('list')+'Steps',view==='steps'?'on':'','',`aria-pressed="${view==='steps'}"`)}</div>
  ${btn('dlg:add',i('plus')+'Add dish','outline')}</div>`}
  ${m.dishes.length?(view==='steps'?stepsView():timeline(plan,time))+(notes?`<div class="notices">${notes}</div>`:''):empty()}</section>`
}
function stepsView(){
  let last=null,free=null
  const list=plan.cues.map(c=>{
    let gap=''
    if(free!==null&&c.t-free>=15&&c.kind!=='serve')gap=`<li class="gap">${duration(c.t-free)} free</li>`
    free=Math.max(free??-1e9,c.kind==='step'&&c.step.hands?c.end:c.t)
    const same=last===c.t;last=c.t
    return gap+row(c,at(c.t)+(before(c.t)?`<small>${before(c.t)}</small>`:''),{same})
  }).join('')
  return `<ol class="cues">${list}</ol><div class="foot">${btn('copy',i('copy')+'Copy the times','outline')}${btn('calendar',i('bell')+'Reminders for my calendar','outline')}</div>`
}
const empty=()=>`<div class="empty"><h2>What are you cooking?</h2><p>Tap what you are making, or add your own. The timings are a starting point you can change.</p>
  <div class="picks">${QUICK.map(k=>{const l=LIB.find(x=>x.id===k);return btn('lib:'+k,`<span class="art">${art(pickArt(l.name))}</span>${l.name}`,'pick')}).join('')}</div>${btn('dlg:add',i('plus')+'Something else','outline')}</div>`
function mealsView(){
  return `<section class="page"><div class="pagehead"><h1>My meals</h1>${btn('dlg:new',i('plus')+'New meal','primary')}</div>
  <div class="cards">${S.meals.map(x=>{const p=schedule(x.dishes,S.settings)
    return `<article class="card"><button type="button" class="open" data-do="open:${x.id}" aria-label="Open ${esc(x.name)}"><span class="arts">${x.dishes.slice(0,5).map(d=>`<span class="art">${art(d.pic)}</span>`).join('')||`<span class="art faint">${art('pot')}</span>`}</span>
    <b>${esc(x.name)}</b><small>${x.dishes.length?`${plural(x.dishes.length,'dish').replace('dishs','dishes')}, ${duration(-p.start)}, served at ${clock(parse(x.serve))}`:'Nothing in it yet'}</small>
    <small>${ses()?.meal===x.id&&!ses().served?'Cooking now':x.cooked?`Cooked ${x.cooked===1?'once':x.cooked+' times'}, last on ${new Date(x.last).toLocaleDateString(undefined,{day:'numeric',month:'long'})}`:x.example?'Example':'Not cooked yet'}</small></button>
    <div class="cardtools">${small('twin:'+x.id,'copy','Duplicate '+x.name)}${small('drop:'+x.id,'trash','Delete '+x.name)}</div></article>`}).join('')}</div>
  <div class="backup"><div><h2>Keep a copy</h2><p>Your meals live in this browser only. Download a file now and then, or use it to move them to another device.</p></div><div class="pair">${btn('export','Download my meals','outline')}${btn('import','Add from a file','outline')}</div><input type="file" id="file" accept=".json,application/json" aria-label="Simmer file" hidden></div></section>`
}
const left=ms=>{const s=Math.max(0,Math.round(ms/1000));return s>=3600?Math.floor(s/3600)+'h '+Math.floor(s%3600/60)+'m':Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
const opened={}
function cookView(){
  const s=ses()
  if(s.served)return servedView()
  const abs=t=>s.serve+t*MIN,now=flow.now,[c,...rest]=flow.cues,w=words(c),due=c.t<=now+.01,over=Math.floor(now-c.t),base=msMin(s.serve)
  const shift=flow.late>=2?catchUp(m,s,S.settings,Date.now()):0
  const busy=flow.running.some(p=>p.step.hands&&p.end>now)
  const doneList=Object.entries(s.done).sort((a,b)=>b[1]-a[1]).map(([k,t])=>{
    const d=m.dishes.find(d=>d.steps.some(x=>x.id===k)),st=d?.steps.find(x=>x.id===k)
    const name=st?`${d.name}: ${st.label}`:k.startsWith('heat')?'Oven on':k.startsWith('oven')?'Oven changed':k.startsWith('warm')?`${m.dishes.find(d=>k.endsWith(d.id))?.name||'Dish'} kept warm`:''
    return name&&`<li><time>${clockMs(t)}</time><span>${esc(name)}</span>${btn('untick:'+k,'Not yet','quiet','Not yet: '+name)}</li>`}).filter(Boolean)
  const rows=rest.map((c,k)=>row(c,clockMs(abs(c.t)),{due:c.t<=now,same:k>0&&Math.round(rest[k-1].t)===Math.round(c.t),end:c.t<=now&&c.kind!=='serve'?small('tick:'+c.key,'check','Done: '+words(c).title):''}))
  return `<section class="cook"><div class="cookbar"><div><h1>${esc(m.name)}</h1><p class="meta">Serving in <b data-count="${s.serve}">${left(s.serve-Date.now())}</b></p></div>
  <div class="serve"><b>Serve ${dayName(s.serve)||''} at</b><div class="adjust">${small('serve:-5','minus','Serve 5 minutes earlier')}${btn('dlg:serve',clockMs(s.serve),'hour','Serving time '+clockMs(s.serve)+', change')}${small('serve:5','plus','Serve 5 minutes later')}</div></div></div>
  ${shift?`<div class="notice late">${i('clock',20)}<p><b>Running ${duration(Math.max(1,shift))} behind.</b> Serve at ${clockMs(s.serve+shift*MIN)} and everything still finishes together.</p>${btn('shift:'+shift,`Move to ${clockMs(s.serve+shift*MIN)}`,'primary')}</div>`:''}
  <div class="now ${due?'due':''} ${w.plain?'plain':'c'+w.color}"><span class="art">${w.pic}</span><div class="what"><p class="eyebrow">${due?over>0?`Now, planned for ${clockMs(abs(c.t))}`:'Now':busy||c.t-now<10?`Next, at ${clockMs(abs(c.t))}`:`Nothing to do until ${clockMs(abs(c.t))}${dayName(abs(c.t))?' '+dayName(abs(c.t)):''}`}</p>
  <h2>${esc(w.title)}</h2><p>${esc(w.sub)} ${tags(w)}</p>${w.note?`<p class="note">${esc(w.note)}</p>`:''}</div>
  <div class="act">${due?'':`<div class="count" data-count="${abs(c.t)}" role="timer" aria-label="Time until this starts">${left(abs(c.t)-Date.now())}</div>`}
  ${btn('tick:'+c.key,i('check')+(c.kind==='serve'?'Dinner is served':due?c.kind==='step'?'Started':'Done':c.kind==='step'?'Start it early':'Done early'),due?'primary':'outline')}
  ${due&&over>=2&&c.kind==='step'?btn('ontime:'+c.key+':'+Math.round(abs(c.t)),`I started at ${clockMs(abs(c.t))}`,'outline'):''}</div></div>
  <div class="two"><section class="sheet" aria-labelledby="hUp"><h2 id="hUp">Coming up</h2>${rest.length?`<ol class="cues">${rows.slice(0,5).join('')}</ol>${rows.length>5?`<details data-keep="more" ${opened.more?'open':''}><summary>${rows.length-5} more until ${clockMs(s.serve)}</summary><ol class="cues">${rows.slice(5).join('')}</ol></details>`:''}`:'<p class="quietline">That was the last one.</p>'}</section>
  <section class="sheet" aria-labelledby="hOn"><h2 id="hOn">On the go</h2>${flow.running.length?`<ul class="going">${flow.running.sort((a,b)=>a.end-b.end).map(p=>{const last=p.dish.steps.at(-1).id===p.step.id,over=p.end<=now
    return `<li class="c${p.dish.color}"><span class="art">${art(p.dish.pic)}</span><span class="desc"><b>${esc(p.dish.name)}</b><small>${esc(p.step.label)}${over?last?', done':', time is up':` until ${clockMs(abs(p.end))}`}</small><span class="prog"><i data-prog="${abs(p.start)},${abs(p.end)}" style="width:${Math.min(100,100*(now-p.start)/(p.end-p.start))}%"></i></span></span>${btn('more:'+p.step.id,'+5 min','outline','5 more minutes for '+p.dish.name)}</li>`}).join('')}</ul>`:'<p class="quietline">Nothing is cooking yet.</p>'}
  ${doneList.length?`<details data-keep="done" ${opened.done?'open':''}><summary>Done so far <span>${doneList.length}</span></summary><ul class="did">${doneList.join('')}</ul></details>`:''}</section></div>
  <section class="sheet" aria-label="Timeline"><div class="toolbar"><h2>The whole meal</h2>${btn('dlg:add',i('plus')+'Add dish','outline')}</div>${timeline(flow,base,true)}</section>
  <div class="foot">${btn('set:chime:'+!S.settings.chime,i(S.settings.chime?'sound':'mute')+(S.settings.chime?'Bell on':'Bell off'),'outline','',`aria-pressed="${S.settings.chime}"`)}${hasVoice()?btn('set:voice:'+!S.settings.voice,i('bell')+(S.settings.voice?'Voice on':'Voice off'),'outline','',`aria-pressed="${S.settings.voice}"`):''}${btn('calendar',i('clock')+'Reminders for my calendar','outline')}${btn('stop','Stop cooking','quiet')}</div>
  <p class="fine">Keep this page open to hear the bell. The times are safe if you close it.</p></section>`
}
function servedView(){
  const s=ses(),off=Math.round((s.served-s.target)/MIN),changed=m.dishes.flatMap(d=>d.steps.filter(x=>s.extra[x.id]).map(x=>({d,x,by:s.extra[x.id]})))
  return `<section class="served"><div class="garden">${garden}</div><h1>Dinner is served</h1><p class="lead">${plural(m.dishes.length,'dish').replace('dishs','dishes')}, together, at ${clockMs(s.served)}. ${Math.abs(off)<3?'Right on time.':off>0?`${duration(off)} after you first planned.`:`${duration(-off)} ahead of plan.`}</p>
  ${changed.length?`<div class="sheet learned"><h2>What took longer</h2><ul>${changed.map(({d,x,by})=>`<li class="c${d.color}"><span class="art">${art(d.pic)}</span><span class="desc"><b>${esc(d.name)}</b><small>${esc(x.label)}: ${duration(x.min)} became ${duration(x.min+by)}</small></span></li>`).join('')}</ul><div class="pair">${btn('finish:keep','Remember for next time','primary')}${btn('finish','Leave the plan as it was','outline')}</div></div>`:btn('finish','Back to the plan','primary')}</section>`
}

// ---------- drawing without losing the place
let held=false
addEventListener('pointerdown',()=>{held=true},true)
for(const e of['pointerup','pointercancel'])addEventListener(e,()=>setTimeout(()=>{held=false}),true)
function compute(){
  if(!S.meals.length)S.meals.push(cleanMeal({name:'Dinner',serve:'19:00',dishes:[]}))
  if(view==='cook'&&!S.session)view='plan'
  if(view==='cook')S.current=S.session.meal
  m=S.meals.find(x=>x.id===S.current)||S.meals[0];S.current=m.id
  plan=schedule(m.dishes,S.settings)
  time=cooking()?msMin(S.session.serve):parse(m.serve)
  const sm=S.session&&S.meals.find(x=>x.id===S.session.meal)
  flow=sm&&!S.session.served?follow(sm,S.session,S.settings):null
}
function look(){
  const l=S.settings.look
  document.documentElement.dataset.look=l==='auto'?matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light':l
}
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',look)
function draw(){
  look();compute()
  const a=document.activeElement,key=main.contains(a)||$('header').contains(a)?a.dataset?.do:null
  header()
  const other=flow&&view!=='cook'&&!(cooking()&&view!=='meals')?`<button type="button" class="ribbon" data-do="go:cook"><b>${esc(S.meals.find(x=>x.id===S.session.meal).name)} is cooking.</b> Next: ${esc(words(flow.cues[0]).title)} at ${clockMs(S.session.serve+flow.cues[0].t*MIN)}${i('next')}</button>`:''
  main.innerHTML=other+(view==='cook'?cookView():view==='meals'?mealsView():planView())
  document.title=(view==='cook'&&flow?'Cooking ':view==='meals'?'My meals':'')+(view==='meals'?'':m.name)+' · Simmer'
  if(key){
    const same=[...document.querySelectorAll('[data-do]')].find(x=>x.dataset.do===key)||(key.startsWith('tick:')||key.startsWith('serve:')?$('.now .act button'):null)
    same?.focus({preventScroll:true})
  }
  seen=stamp();stayAwake(!!flow&&view==='cook')
}
let seen='',rung={}
const stamp=()=>(flow?[Math.floor(flow.now),...flow.cues.map(c=>c.key+(c.t<=flow.now))].join():'')+Math.floor(Date.now()/MIN)
function tick(){
  if(S.session&&!S.session.served){
    compute()
    const c=flow.cues[0]
    for(const c of flow.cues.filter(c=>c.t<=flow.now)){
      const r=rung[c.key]??={n:0,at:0}
      if(r.n<4&&Date.now()-r.at>MIN){
        const w=words(c);r.n++;r.at=Date.now()
        if(S.settings.chime)chime()
        if(S.settings.voice&&r.n<3)setTimeout(()=>say(`${w.title}. ${w.sub}`),S.settings.chime?1500:0)
        if(r.n===1)$('#live').textContent=`Now: ${w.title}. ${w.sub}`
        break
      }
    }
    if(view==='cook')document.title=(c.t<=flow.now?'Now: ':left(S.session.serve+c.t*MIN-Date.now())+' ')+words(c).title+' · Simmer'
  }
  if(stamp()!==seen&&!held)return draw()
  for(const e of document.querySelectorAll('[data-count]'))e.textContent=left(e.dataset.count-Date.now())
  for(const e of document.querySelectorAll('[data-prog]')){const[a,b]=e.dataset.prog.split(',').map(Number);e.style.width=Math.min(100,100*(Date.now()-a)/(b-a))+'%'}
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick(),stayAwake(!!flow&&view==='cook')})

// ---------- dialogs
const head=t=>`<div class="dhead"><h2 id="dialogTitle" tabindex="-1">${t}</h2>${small('close','close','Close')}</div>`
const seg=(name,label,options,value)=>`<div class="setting"><span id="s-${name}">${label}</span><div class="switch" role="group" aria-labelledby="s-${name}">${options.map(([v,t])=>btn(`set:${name}:${v}`,t,String(v)===String(value)?'on':'','',`aria-pressed="${String(v)===String(value)}"`)).join('')}</div></div>`
const matches=()=>{
  const q=parseDish(library).name.toLowerCase(),score=l=>{const n=l.name.toLowerCase();return(' '+n).includes(' '+q)?0:n.includes(q)?1:(' '+(l.tags||'')).includes(' '+q)?2:9}
  return q?LIB.filter(l=>score(l)<9).sort((a,b)=>score(a)-score(b)):LIB
}
function matchList(){
  const found=matches()
  return found.map(l=>{const steps=l.steps(l.kg),n=added.filter(x=>x===l.id).length
    return btn('lib:'+l.id,`<span class="art">${art(pickArt(l.name))}</span><span class="desc"><b>${esc(l.name)}</b><small>${duration(steps.reduce((a,s)=>a+s[1],0))}${l.kg?`, ${weight(l.kg)}`:''}</small></span>${n?`<span class="tag">${i('check',14)}${n>1?n:'Added'}</span>`:i('plus',18)}`,'libitem')}).join('')||`<p class="quietline">Not in the list. Say how long it takes and press Add.</p>`
}
const lb=()=>S.settings.units==='F',weight=kg=>lb()?`${Math.round(kg*2.2046*2)/2} lb`:`${Math.round(kg*10)/10} kg`
function startsLine(d){
  if(cooking()){const c=flow.cues.find(c=>c.kind==='step'&&c.dish.id===d.id);return c?`Next at ${clockMs(ses().serve+c.t*MIN)}`:'Under way'}
  return`Starts at ${at(plan.per[d.id].start)}${before(plan.per[d.id].start)}, takes ${duration(total(d))}`
}
const dialogs={
  add:()=>`${head('Add a dish')}<form data-form="add" class="addform" novalidate><label class="grow">What is it?<input name="dish" maxlength="60" autocomplete="off" placeholder="Try “rice 20”" value="${esc(library)}"></label><label>Minutes<input name="min" type="number" inputmode="numeric" min="1" max="2880" placeholder="20"></label><button class="primary">Add</button></form><p class="err" id="adderr" role="alert"></p>
  <h3>Or start from a typical timing</h3><div id="matches" class="matches">${matchList()}</div><div class="dfoot">${btn('close','Done','primary')}</div>`,
  dish:key=>{
    const d=m.dishes.find(x=>x.id===key);if(!d)return null
    return `${head('Edit dish')}<div class="dishhead c${d.color}"><details class="picker"><summary aria-label="Change picture"><span class="art">${art(d.pic)}</span></summary><div class="pics">${Object.entries(artNames).map(([k,n])=>btn(`pic:${d.id}:${k}`,art(k),k===d.pic?'on':'',n,`aria-pressed="${k===d.pic}"`)).join('')}</div></details><label class="grow">Name<input data-in="name:${d.id}" maxlength="60" value="${esc(d.name)}"></label></div>
    <p class="starts" id="starts" role="status">${startsLine(d)}</p>
    ${d.lib&&d.steps.some(s=>s.scaled)&&libOf(d).kg?`<div class="setting"><span>Weight<small>Sets the roasting time</small></span><div class="adjust">${small('kg:'+d.id+':-1','minus','Lighter')}<b class="hour">${weight(d.kg)}</b>${small('kg:'+d.id+':1','plus','Heavier')}</div></div>`:''}
    <h3>Steps, in order</h3><ol class="steps">${d.steps.map((s,k)=>`<li><div class="line"><label class="grow">Step ${k+1}<input data-in="label:${s.id}" maxlength="60" value="${esc(s.label)}"></label>${k?small('up:'+s.id,'up','Move '+s.label+' earlier'):''}${d.steps.length>1?small('unstep:'+s.id,'trash','Remove '+s.label):''}</div>
    <div class="line"><div class="field"><span>Minutes</span><div class="adjust">${small('min:'+s.id+':-1','minus','Less time for '+s.label)}<input data-in="min:${s.id}" type="number" inputmode="numeric" min="1" max="2880" value="${s.min}" aria-label="Minutes for ${esc(s.label)}">${small('min:'+s.id+':1','plus','More time for '+s.label)}</div></div>
    <label>While it runs<select data-in="kind:${s.id}">${[['alone','It cooks on its own'],['hands','My hands are busy'],['rest','It rests']].map(([v,t])=>`<option value="${v}" ${v===(s.hands?'hands':s.rest?'rest':'alone')?'selected':''}>${t}</option>`).join('')}</select></label>
    <label class="ovenin">Oven °${S.settings.units}<input data-in="oven:${s.id}" type="number" inputmode="numeric" placeholder="Off" value="${heatValue(s.oven)}"></label></div></li>`).join('')}</ol>
    ${d.steps.length<12?btn('step:'+d.id,i('plus')+'Add a step','outline'):''}
    <div class="dfoot">${btn('undish:'+d.id,i('trash')+'Remove dish','quiet')}${btn('close','Done','primary')}</div>`
  },
  serve:()=>`${head('When do you want to eat?')}<form data-form="serve"><label class="bigtime">Serving time<input type="time" name="time" required value="${hhmm(time)}"></label>${!cooking()&&plan.steps.length?btn('soonest',`As soon as possible: ${clockMs(soonest())}`,'outline wide'):''}<div class="dfoot"><button class="primary">Set time</button></div></form>`,
  late:()=>`${head(`${at(plan.start)} has already gone`)}<p>To serve at ${clock(time)}, this had to start at ${at(plan.start)}. Starting now, everything can be ready together at ${clockMs(soonest())}.</p><div class="dfoot">${tomorrow()?btn('begin:'+tomorrow(),`Cook it for ${dayName(tomorrow())}, ${clock(time)}`,'outline'):''}${btn('begin:0',`Start now, serve at ${clockMs(soonest())}`,'primary')}</div>`,
  rename:()=>`${head('Name this meal')}<form data-form="rename"><label>Name<input name="name" maxlength="60" value="${esc(m.name)}"></label><div class="dfoot"><button class="primary">Save name</button></div></form>`,
  new:()=>{
    const soon=new Date(Date.now()+2*36e5),h=soon.getHours(),t=h>=11&&h<21&&soon.getDate()===new Date().getDate()?hhmm(Math.ceil((h*60+soon.getMinutes())/30)*30):h<9||h>=21?'19:00':'13:00'
    return `${head('New meal')}<form data-form="new"><div class="line"><label class="grow">What is it called?<input name="name" maxlength="60" autocomplete="off" placeholder="Friday dinner"></label><label>Serve at<input type="time" name="time" required value="${t}"></label></div>
    <fieldset><legend>Start with</legend><div class="starters">${[{name:'An empty plan',note:'Add your own dishes',items:[]},...EXAMPLES].map((e,k)=>`<label class="starter"><input type="radio" name="from" value="${k}" ${k?'':'checked'}><span class="arts">${e.items.length?e.items.slice(0,4).map(([x])=>`<span class="art">${art(pickArt(LIB.find(l=>l.id===x).name))}</span>`).join(''):`<span class="art">${i('plus',24)}</span>`}</span><b>${e.name}</b><small>${e.note}</small></label>`).join('')}</div></fieldset><div class="dfoot"><button class="primary">Make the plan</button></div></form>`
  },
  settings:()=>{const g=S.settings;return `${head('Settings')}${seg('cooks','Pairs of hands in the kitchen',[[1,'1'],[2,'2'],[3,'3']],g.cooks)}${seg('preheat','Oven needs to heat up for',[[0,'0'],[10,'10'],[15,'15'],[20,'20'],[30,'30 min']],g.preheat)}${seg('units','Heat and weight',[['C','°C, kg'],['F','°F, lb']],g.units)}${seg('h24','Clock',[[false,'7:00 PM'],[true,'19:00']],g.h24)}${seg('chime','Bell when something starts',[[true,'On'],[false,'Off']],g.chime)}${hasVoice()?seg('voice','Read it out loud too',[[true,'On'],[false,'Off']],g.voice):''}${seg('look','Look',[['auto','Auto'],['light','Light'],['dark','Dark']],g.look)}<div class="dfoot">${btn('ring',i('sound')+'Try the bell','outline')}${btn('close','Done','primary')}</div>`},
}
const tomorrow=()=>{let s=nextServe();for(let k=0;k<4&&s+plan.start*MIN<Date.now();k++){const d=new Date(s);d.setDate(d.getDate()+1);s=+d}return s}
let drawn=''
function drawDlg(){
  const[name,key]=dlg.split('.'),html=Object.hasOwn(dialogs,name)?dialogs[name](key):null
  if(!html){
    document.body.append($('#toast'))
    if(dialog.open)dialog.close()
    if(dlg){dlg='';history.replaceState(history.state,'',url(view,''))}
    drawn='';return
  }
  const a=document.activeElement,k=dialog.contains(a)?a.dataset.do||a.dataset.in:null,top=dialog.querySelector('.body')?.scrollTop,openPics=dialog.querySelector('.picker')?.open
  const shell=dialog.querySelector('.body');shell?shell.innerHTML=html:dialog.innerHTML=`<div class="body">${html}</div>`
  if(!dialog.open)dialog.showModal()
  dialog.append($('#toast'))
  if(drawn===dlg){
    dialog.querySelector('.body').scrollTop=top
    if(openPics&&dialog.querySelector('.picker'))dialog.querySelector('.picker').open=true
    ;([...dialog.querySelectorAll('[data-do],[data-in]')].find(x=>k&&(x.dataset.do===k||x.dataset.in===k))||$('#dialogTitle')).focus({preventScroll:true})
  }else{
    const first=dialog.querySelector('input[name=dish],input[name=name],input[name=time]')
    ;(first&&matchMedia('(hover:hover)').matches?first:$('#dialogTitle')).focus()
  }
  drawn=dlg
}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeDlg()})
dialog.addEventListener('pointerdown',e=>{if(e.target===dialog)closeDlg()})

// ---------- what the buttons do
const mine=()=>{delete m.example}
const stepOf=k=>{for(const d of m.dishes){const n=d.steps.findIndex(s=>s.id===k);if(n>=0)return{d,n,s:d.steps[n]}}return{}}
const redo=(fn,w)=>{change(fn,w);if(dlg)drawDlg()}
function setServe(t){
  if(cooking()){
    const d=new Date(S.session.serve);d.setHours(Math.floor(mod(t)/60),mod(t)%60,0,0)
    const near=[-1,0,1].map(k=>{const x=new Date(d);x.setDate(x.getDate()+k);return +x}).sort((a,b)=>Math.abs(a-S.session.serve)-Math.abs(b-S.session.serve))
    S.session.serve=near[0]
  }else m.serve=hhmm(t)
}
function begin(serve){
  wake();rung={};delete opened.done;delete opened.more
  S.session={meal:m.id,serve,target:serve,done:{},extra:{}}
  if(!m.example)m.serve=hhmm(msMin(serve))
  save();go('cook','',!!dlg)
}
function download(name,type,body){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([body],{type}));a.download=name
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
const slug=s=>s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'')||'meal'
function calendar(){
  const live=cooking(),serve=live?S.session.serve:tomorrow(),z=ms=>new Date(ms).toISOString().replace(/[-:]|\.\d+/g,'')
  const safe=s=>s.replace(/[\\;,]/g,'\\$&').replace(/\u202f|\u00a0/g,' ')
  const fold=l=>{const out=[];let line='';for(const ch of l){if(new TextEncoder().encode(line+ch).length>73){out.push(line);line=' '}line+=ch}out.push(line);return out.join('\r\n')}
  const cues=(live?flow:plan).cues.filter(c=>serve+c.t*MIN>Date.now()-MIN)
  const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Simmer//EN',...cues.flatMap(c=>{const w=words(c),t=serve+c.t*MIN
    return['BEGIN:VEVENT',`UID:${c.key.replace(':','-')}-${serve}@simmer`,'DTSTAMP:'+z(Date.now()),'DTSTART:'+z(t),'DTEND:'+z(t+5*MIN),'SUMMARY:'+safe(`${w.title}: ${w.sub}`),'DESCRIPTION:'+safe([m.name,w.note].filter(Boolean).join('. ')),'BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0M','DESCRIPTION:'+safe(w.title),'END:VALARM','END:VEVENT']}),'END:VCALENDAR']
  download(slug(m.name)+'.ics','text/calendar',lines.map(fold).join('\r\n')+'\r\n')
  toast(`${plural(cues.length,'reminder')} for ${dayName(serve)||'today'}. Open the file to add them to your calendar.`)
}
async function copyTimes(){
  const t=[`${m.name}, served at ${clock(time)}`,...plan.cues.map(c=>{const w=words(c);return`${at(c.t)}  ${w.title}: ${w.sub}${w.oven?`, ${heat(w.oven)}`:''}`})].join('\n')
  let ok=false
  try{await navigator.clipboard.writeText(t);ok=true}catch{
    const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();try{ok=document.execCommand('copy')}catch{}a.remove()
  }
  if(ok)toast('Copied. Paste it into a message or a note.')
  else{download(slug(m.name)+'.txt','text/plain',t);toast('Copying is blocked here, so the times were saved as a file.')}
}
async function importFile(f){
  try{
    const got=cleanAll(JSON.parse(await f.text()));let n=0
    if(!got.meals.length)throw 0
    const was=JSON.stringify(S)
    for(const x of got.meals){
      const same=S.meals.find(y=>y.id===x.id)
      if(same&&JSON.stringify(same)===JSON.stringify(x))continue
      if(same){x.id=id();x.name=x.name.slice(0,48)+' (from file)'}
      S.meals.push(x);n++
    }
    save();draw()
    n?toast(`${plural(n,'meal')} added.`,()=>{Object.assign(S,JSON.parse(was));save();route()}):toast('Those meals are all here already.')
  }catch{toast('That file is not a Simmer copy. Nothing was changed.')}
}
const act={
  home:()=>go('plan'),go:v=>go(v),view:v=>go(v,'',true),dlg:d=>openDlg(d),close:closeDlg,
  undo:()=>{const f=toast.undo;clearToast();f?.()},
  serve:n=>change(()=>setServe(time+Number(n))),
  shift:n=>change(()=>{S.session.serve+=n*MIN}),
  soonest:()=>{const t=soonest();change(()=>{m.serve=hhmm(msMin(t))});if(dlg)closeDlg()},
  start:()=>{const s=nextServe();Date.now()-(s+plan.start*MIN)>2*MIN?openDlg('late'):begin(s)},
  begin:t=>begin(Number(t)||soonest()),
  tick:k=>{const c=flow.cues.find(c=>c.key===k);if(!c)return
    if(k==='serve')return change(()=>{S.session.served=Date.now();m.cooked=(m.cooked||0)+1;m.last=Date.now()},'Enjoy your meal.')
    change(()=>{S.session.done[k]=Date.now()},c.kind==='step'?`${c.dish.name}: ${c.step.label} started.`:'Done.')},
  ontime:(k,t)=>change(()=>{S.session.done[k]=Number(t)}),
  untick:k=>change(()=>{delete S.session.done[k];delete rung[k]
    const{d,n}=stepOf(k);if(d)d.steps.slice(n).forEach(s=>delete S.session.done[s.id])}),
  more:k=>change(()=>{
    const p=flow.running.find(p=>p.step.id===k),end=Math.max(p.end,Math.floor(flow.now))
    S.session.extra[k]=(S.session.extra[k]||0)+Math.round(end-p.end)+5
  },'5 more minutes.'),
  stop:()=>{change(()=>{S.session=null},'Cooking stopped. The plan is still here.');history.replaceState(history.state,'',url('plan'));const u=toast.undo;route();toast.undo=()=>{u();go('cook','',true)}},
  finish:keep=>{change(()=>{if(keep){mine();for(const d of m.dishes)for(const s of d.steps)if(S.session.extra[s.id]){s.min=Math.min(2880,s.min+S.session.extra[s.id]);delete s.scaled}}S.session=null});go('plan','',true)},
  lib:k=>{if(m.dishes.length>=40)return toast('That is 40 dishes, the most one meal can hold.')
    added.push(k);const d=fromLib(k,0,m.dishes);redo(()=>{mine();m.dishes.push(d)});toast(`${d.name} added. ${startsLine(d)}.`)},
  undish:k=>{const d=m.dishes.find(x=>x.id===k);closeDlg();setTimeout(()=>change(()=>{mine();m.dishes=m.dishes.filter(x=>x.id!==k)},`${d.name} removed.`),60)},
  pic:(k,p)=>redo(()=>{m.dishes.find(d=>d.id===k).pic=p}),
  kg:(k,n)=>redo(()=>{mine();const d=m.dishes.find(d=>d.id===k),l=libOf(d),u=lb()?.4536/2:.1
    d.kg=Math.min(l.max,Math.max(l.min,Math.round((d.kg/u)+Number(n))*u))
    const want=l.steps(d.kg).find(s=>s[4]),s=d.steps.find(s=>s.scaled);s.min=want[1]}),
  min:(k,n)=>redo(()=>{mine();const{s}=stepOf(k),by=s.min+Number(n)*.5<10?1:5;s.min=Math.min(2880,Math.max(1,by===5?(n>0?Math.floor(s.min/5)+1:Math.ceil(s.min/5)-1)*5:s.min+Number(n)))}),
  up:k=>redo(()=>{mine();const{d,n,s}=stepOf(k);d.steps.splice(n,1);d.steps.splice(n-1,0,s)}),
  unstep:k=>redo(()=>{mine();const{d,n}=stepOf(k);d.steps.splice(n,1)}),
  step:k=>{const sid=id();redo(()=>{mine();m.dishes.find(d=>d.id===k).steps.push({id:sid,label:'Rest',min:5,hands:false,rest:true,oven:null})});const e=dialog.querySelector(`[data-in="label:${sid}"]`);e.focus();e.select()},
  meet:(a,b,t)=>{const x=stepOf(a),y=stepOf(b),[cool,hot]=x.s.oven<y.s.oven?[x,y]:[y,x]
    change(()=>{mine();x.s.oven=y.s.oven=Number(t)},`Both at ${heat(t)}. Check ${cool.d.name} sooner; ${hot.d.name} may need longer.`)},
  cooks:n=>change(()=>{S.settings.cooks=Number(n)},'Planned for two pairs of hands.'),
  set:(k,v)=>{wake();if(k==='units'&&v===S.settings.units)return;redo(()=>{
    S.settings[k]=v==='true'?true:v==='false'?false:['cooks','preheat'].includes(k)?Number(v):v
    if(k==='units')for(const x of S.meals)for(const d of x.dishes)for(const s of d.steps)s.oven=snap(s.oven)
  });if(k==='voice'&&v==='true')say('I will read out each start.')},
  ring:()=>{wake();setTimeout(chime,120)},
  copy:copyTimes,calendar,
  open:k=>{S.current=k;save();go('plan')},
  twin:k=>change(()=>{const n=S.meals.findIndex(x=>x.id===k),x=JSON.parse(JSON.stringify(S.meals[n]));delete x.cooked;delete x.last;delete x.example
    x.id=id();x.name=x.name.slice(0,54)+' copy';x.dishes.forEach(d=>{d.id=id();d.steps.forEach(s=>{s.id=id()})});S.meals.splice(n+1,0,x)},'Copied.'),
  drop:k=>{const x=S.meals.find(x=>x.id===k);change(()=>{S.meals=S.meals.filter(y=>y!==x);if(S.session?.meal===k)S.session=null},`${x.name} deleted.`)},
  export:()=>{download('simmer-meals.json','application/json',JSON.stringify({...S,session:null},null,1));toast(`${plural(S.meals.length,'meal')} saved to a file.`)},
  import:()=>$('#file').click(),
}
document.addEventListener('click',e=>{
  if(S.session)wake()
  const b=e.target.closest('[data-do]');if(!b)return
  let[k,...args]=b.dataset.do.split(':')
  if(k==='tick'||k==='untick')args=[args.join(':')]
  if(k==='ontime')args=[args.slice(0,-1).join(':'),args.at(-1)]
  act[k](...args)
})
document.addEventListener('toggle',e=>{if(e.target.dataset?.keep&&e.target.isConnected)opened[e.target.dataset.keep]=e.target.open},true)
document.addEventListener('submit',e=>{
  e.preventDefault()
  const f=e.target,v=Object.fromEntries(new FormData(f)),kind=f.dataset.form
  if(kind==='add'){
    const p=parseDish(v.dish),raw=v.min===''?p.min:Number(v.min),name=(v.min===''?p.name:v.dish).trim(),err=t=>{$('#adderr').textContent=t}
    if(!name){err('Give the dish a name first.');return f.dish.focus()}
    const known=raw===null&&!f.min.validity.badInput&&LIB.find(l=>l.name.toLowerCase()===name.toLowerCase())
    if(known){act.lib(known.id);library='';drawDlg();return}
    if(raw===null||!Number.isInteger(raw)||raw<1||raw>2880){err(raw===null&&!f.min.validity.badInput?`How many minutes does ${name} take?`:'Use whole minutes, from 1 to 2880.');return f.min.focus()}
    if(m.dishes.length>=40)return err('That is 40 dishes, the most one meal can hold.')
    const d=custom(name,raw,m.dishes);library=''
    change(()=>{mine();m.dishes.push(d)});drawDlg();toast(`${d.name} added. ${startsLine(d)}.`);dialog.querySelector('[name=dish]').focus()
  }
  if(kind==='serve'){change(()=>setServe(parse(v.time)));closeDlg()}
  if(kind==='rename'){const n=v.name.replace(/\s+/g,' ').trim();if(n)change(()=>{mine();m.name=n});closeDlg()}
  if(kind==='new'){
    const e=EXAMPLES[v.from-1],h=parse(v.time)/60,x=mealFrom(v.name.trim()||e?.name||(h<10.5?'Breakfast':h<15?'Lunch':'Dinner'),v.time,e?.items||[])
    S.meals.unshift(x);S.current=x.id;save();go('plan','',true)
  }
})
document.addEventListener('input',e=>{
  if(e.target.name==='dish'){library=e.target.value;$('#matches').innerHTML=matchList();$('#adderr').textContent='';return}
  const t=e.target.dataset.in;if(!t)return
  const[k,key]=t.split(':'),val=e.target.value,{s}=stepOf(key),d=k==='name'?m.dishes.find(d=>d.id===key):null
  let bad=false
  if(k==='name'){if(val.trim()){if(d.pic===pickArt(d.name))d.pic=pickArt(val);d.name=val.replace(/\s+/g,' ').trim()}else bad=true}
  if(k==='label')val.trim()?s.label=val.trim():bad=true
  if(k==='min'){const n=Number(val);if(val!==''&&Number.isInteger(n)&&n>=1&&n<=2880){s.min=n}else bad=true}
  if(k==='oven'){const c=heatFrom(Number(val));if(val===''&&!e.target.validity.badInput)s.oven=null;else if(c>=30&&c<=320)s.oven=c;else bad=true}
  if(k==='kind'){s.hands=val==='hands';s.rest=val==='rest'}
  e.target.setAttribute('aria-invalid',bad)
  if(bad)return
  mine();save();draw()
  const dish=d||stepOf(key).d;$('#starts').textContent=startsLine(dish)
})
document.addEventListener('change',e=>{
  if(e.target.id==='file'){const f=e.target.files[0];e.target.value='';if(f)importFile(f);return}
  const t=e.target.dataset?.in;if(!t||e.target.getAttribute('aria-invalid')!=='true')return
  const[k,key]=t.split(':'),{s}=stepOf(key)
  e.target.value=k==='name'?m.dishes.find(d=>d.id===key).name:k==='label'?s.label:k==='min'?s.min:heatValue(s.oven)
  e.target.setAttribute('aria-invalid',false)
  toast(k==='min'?'Use whole minutes, from 1 to 2880. The old time is back.':k==='oven'?`Use ${heat(30)} to ${heat(320)}, or leave it empty.`:'It needs a name. The old one is back.')
})

// ---------- first moments
const state=load()
if(state!=='ok'){const e=EXAMPLES[0],x=mealFrom(e.name,e.serve,e.items,{example:true});S.meals=[x];S.current=x.id}
route()
if(state==='broken')toast('Your saved meals could not be read. They were set aside and this is a fresh start.')
if(state==='blocked')toast('This browser is not letting Simmer save.')
setInterval(tick,1000)
