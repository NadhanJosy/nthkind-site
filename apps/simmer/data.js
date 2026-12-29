// What is kept, how it is checked, and how times and heat are written.
import {LIB} from './lib.js'
import {pickArt,arts} from './art.js'
export const id=()=>Math.random().toString(36).slice(2,10)
const text=(s,n,or)=>String(s??'').replace(/\s+/g,' ').trim().slice(0,n)||or
const num=(x,lo,hi,or)=>{x=Number(x);return Number.isFinite(x)?Math.min(hi,Math.max(lo,x)):or}
export const pad=n=>String(n).padStart(2,'0')
export const mod=n=>((n%1440)+1440)%1440
export const parse=t=>Number(t.slice(0,2))*60+Number(t.slice(3))
export const hhmm=n=>pad(Math.floor(mod(n)/60))+':'+pad(Math.floor(mod(n)%60))

const lang=navigator.language||'en'
const twelve=/\s?[AP]M/i.test(new Date(2020,1,1,15).toLocaleTimeString(lang))
export const defaults=()=>({cooks:1,preheat:15,chime:true,voice:false,h24:!twelve,units:/-(US|LR|KY|BS)$/i.test(lang)?'F':'C',look:'auto'})

export const S={v:1,meals:[],current:null,settings:defaults(),session:null}
export const toF=c=>c*1.8+32
export const heat=c=>S.settings.units==='F'?Math.round(toF(c))+'\u202f°F':Math.round(c)+'\u202f°C'
export const heatValue=c=>c==null?'':Math.round(S.settings.units==='F'?toF(c):c)
export const heatFrom=v=>S.settings.units==='F'?(v-32)/1.8:v
export const snap=c=>c==null?null:S.settings.units==='F'?(Math.round(toF(c)/25)*25-32)/1.8:Math.round(c/10)*10
export const clock=n=>S.settings.h24?hhmm(n):(Math.floor(mod(n)/60)%12||12)+':'+pad(Math.floor(mod(n)%60))+(mod(n)<720?'\u00a0AM':'\u00a0PM')
export const msMin=ms=>{const d=new Date(ms);return d.getHours()*60+d.getMinutes()}
export const clockMs=ms=>clock(msMin(ms))
export const duration=n=>{n=Math.round(n);return[n>=60?Math.floor(n/60)+'h':'',n%60?n%60+(n>=60?'m':' min'):''].filter(Boolean).join(' ')||'0 min'}
export const total=d=>d.steps.reduce((a,s)=>a+s.min,0)
export const libOf=d=>LIB.find(l=>l.id===d.lib)

function cleanStep(s){
  s=s&&typeof s==='object'?s:{}
  return{id:text(s.id,40,id()),label:text(s.label,60,'Cook'),min:Math.round(num(s.min,1,2880,10)),hands:!!s.hands&&!s.rest,rest:!!s.rest,
    oven:s.oven==null||s.oven===''?null:num(s.oven,30,320,null),...(s.scaled?{scaled:true}:{})}
}
function cleanDish(d){
  if(!d||typeof d!=='object')return null
  const name=text(d.name,60,'Dish')
  const steps=(Array.isArray(d.steps)?d.steps:[]).slice(0,12).map(cleanStep)
  return{id:text(d.id,40,id()),name,color:Math.abs(Math.round(num(d.color,0,5,0))),pic:Object.hasOwn(arts,d.pic)?d.pic:pickArt(name),
    steps:steps.length?steps:[cleanStep({min:20})],...(LIB.some(l=>l.id===d.lib)?{lib:d.lib}:{}),...(d.kg?{kg:num(d.kg,.3,15,1)}:{})}
}
export function cleanMeal(m){
  if(!m||typeof m!=='object')return null
  const seen=new Set(),fresh=o=>{if(seen.has(o.id)||/["<>&:]/.test(o.id))o.id=id();seen.add(o.id);return o}
  const dishes=(Array.isArray(m.dishes)?m.dishes:[]).slice(0,40).map(cleanDish).filter(Boolean)
  dishes.forEach(d=>{fresh(d);d.steps.forEach(fresh)})
  return fresh({id:text(m.id,40,id()),name:text(m.name,60,'Dinner'),serve:/^([01]\d|2[0-3]):[0-5]\d$/.test(m.serve)?m.serve:'19:00',dishes,
    ...(m.example?{example:true}:{}),...(m.cooked?{cooked:num(m.cooked,0,1e6,0),last:num(m.last,0,9e15,0)}:{})})
}
export function cleanAll(raw){
  if(!raw||typeof raw!=='object'||!Array.isArray(raw.meals))throw Error('not a Simmer file')
  const meals=raw.meals.map(cleanMeal).filter(Boolean),g=raw.settings||{},b=defaults()
  const settings={cooks:Math.round(num(g.cooks,1,3,1)),preheat:Math.round(num(g.preheat,0,45,15)),chime:g.chime!==false,voice:!!g.voice,
    h24:typeof g.h24==='boolean'?g.h24:b.h24,units:['C','F'].includes(g.units)?g.units:b.units,look:['light','dark'].includes(g.look)?g.look:'auto'}
  const s=raw.session,nums=o=>Object.fromEntries(Object.entries(o||{}).filter(([,v])=>Number.isFinite(v)))
  const session=s&&meals.some(m=>m.id===s.meal)&&Number.isFinite(s.serve)?{meal:s.meal,serve:s.serve,target:num(s.target,0,9e15,s.serve),
    done:nums(s.done),extra:nums(s.extra),...(s.served?{served:num(s.served,0,9e15,0)}:{})}:null
  return{v:1,meals,current:meals.some(m=>m.id===raw.current)?raw.current:meals[0]?.id??null,settings,session}
}

export const leastColor=dishes=>[0,1,2,3,4,5].map(c=>[dishes.filter(d=>d.color===c).length,c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1])[0][1]
export function fromLib(key,kg,dishes=[]){
  const l=LIB.find(x=>x.id===key)
  kg=kg||l.kg
  return cleanDish({name:l.name,lib:key,kg,color:leastColor(dishes),pic:pickArt(l.name),
    steps:l.steps(kg).map(([label,min,hands,oven,scaled])=>({label,min,hands:hands===1,rest:hands===2,oven:snap(oven??null),scaled}))})
}
export const custom=(name,min,dishes)=>cleanDish({name:name[0].toUpperCase()+name.slice(1),color:leastColor(dishes),steps:[{label:'Cook',min}]})
export function mealFrom(name,serve,items,extra={}){
  const dishes=[]
  for(const [k,kg] of items)dishes.push(fromLib(k,kg,dishes))
  return cleanMeal({name,serve,dishes,...extra})
}
// "rice 20", "lasagne 1h 15", "beans 8 min"
export function parseDish(s){
  s=s.trim()
  const m=/^(.*?\D)[\s,:-]+(?:(\d+(?:\.\d+)?)\s*h(?:(?:ou)?rs?)?\b)?\s*(?:(\d+)\s*(?:m(?:in(?:ute)?s?)?)?)?$/i.exec(s)
  if(!m||(!m[2]&&!m[3]))return{name:s,min:null}
  return{name:m[1].replace(/[\s,:-]+$/,''),min:Math.round((m[2]||0)*60+Number(m[3]||0))}
}

const KEY='simmer-v1'
export function load(){
  let raw=null
  try{raw=localStorage.getItem(KEY)}catch{return'blocked'}
  if(raw===null)return'first'
  try{Object.assign(S,cleanAll(JSON.parse(raw)));return'ok'}
  catch{try{localStorage.setItem(KEY+'-unreadable',raw)}catch{}return'broken'}
}
export function store(){try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch{return false}}
export const isKey=k=>k===KEY
