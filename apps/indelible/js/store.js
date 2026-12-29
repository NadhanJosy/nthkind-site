// The founder's data: all of it in memory, every change saved to IndexedDB at once.
import {useReducer,useEffect} from '../vendor/preact.js';
import {now,dayKey,examTime} from './lib/dates.js';
import {recall,review as remember} from './core/memory.js';

export const KINDS=['subjects','exams','topics','cards','reviews','days','images'];
const SETTINGS={id:'settings',minutes:[40,40,40,40,40,40,30],daysOff:[],theme:'auto',typing:false,lastBackup:null};
const PACE={id:'pace',value:1,n:0};
const list=x=>Array.isArray(x)?x:[x];

export const state={v:0,ready:false,problem:null,draft:null,settings:SETTINGS,pace:PACE};
for(const k of KINDS) state[k]=new Map();

// ---- telling the screens
const listeners=new Set(), changed={}; // changed[kind] is the v at which a kind last changed
function emit(kinds=[]){
  state.v++;
  for(const k of kinds) changed[k]=state.v;
  for(const f of [...listeners]) f();
}
export const subscribe=f=>{listeners.add(f);return ()=>listeners.delete(f);};
/** Time has passed: draw again although nothing was saved. */
export const touch=()=>emit();
export function useStore(){
  const [,again]=useReducer(x=>x+1,0), drawn=state.v;
  useEffect(()=>{
    const off=subscribe(again);
    if(drawn!==state.v) again();
    return off;
  },[]);
  return state;
}

// ---- saving: everything changed in one go of the event loop becomes one transaction
let db=null, pending=null;
const CANT_SAVE='Your last change could not be saved. This browser may be out of space. Export a backup in Settings before you close this page.';
const NO_SPACE='This browser won’t let Indelible save here, perhaps because it is a private window. You can look round, but nothing will be kept.';
const problem=text=>{if(state.problem!==text){state.problem=text;emit();}};
const channel=typeof BroadcastChannel==='undefined'?null:new BroadcastChannel('indelible');

function write(ops){ // [store, id, object or null to delete]
  if(!pending){
    const mine=pending={ops:[]};
    mine.done=Promise.resolve().then(()=>{pending=null;return commit(mine.ops);});
    mine.done.catch(()=>{});
  }
  for(const op of ops) pending.ops.push(op);
  return pending.done;
}
function commit(ops,clear=false){
  return new Promise((ok,no)=>{
    if(!db) return no(new Error('No saved data'));
    const kinds=clear?[...KINDS,'meta']:[...new Set(ops.map(o=>o[0]))];
    if(!kinds.length) return ok();
    const tx=db.transaction(kinds,'readwrite');
    tx.oncomplete=()=>{channel?.postMessage(clear?'all':ops);ok();};
    tx.onabort=tx.onerror=()=>no(tx.error||new Error('Not saved'));
    if(clear) for(const k of kinds) tx.objectStore(k).clear();
    for(const [k,id,value] of ops) value?tx.objectStore(k).put(value):tx.objectStore(k).delete(id);
  }).catch(e=>{problem(db?CANT_SAVE:NO_SPACE);throw e;});
}

const openDb=()=>new Promise((ok,no)=>{
  const req=indexedDB.open('indelible',1);
  req.onupgradeneeded=()=>{for(const k of [...KINDS,'meta']) req.result.createObjectStore(k,{keyPath:'id'});};
  req.onsuccess=()=>{req.result.onversionchange=()=>req.result.close();ok(req.result);};
  req.onerror=()=>no(req.error);
});
function take(kind,rows){
  if(kind==='reviews') rows.sort((a,b)=>a.at-b.at||(a.id<b.id?-1:1)); // always in the order they happened
  state[kind]=new Map(rows.map(r=>[r.id,r]));
}
function takeMeta(rows){
  state.settings={...SETTINGS,...rows.find(r=>r.id==='settings')};
  state.pace={...PACE,...rows.find(r=>r.id==='pace')};
}
async function load(){
  const tx=db.transaction([...KINDS,'meta']);
  const rows=await Promise.all([...KINDS,'meta'].map(k=>new Promise((ok,no)=>{
    const r=tx.objectStore(k).getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error);
  })));
  KINDS.forEach((k,i)=>take(k,rows[i]));
  takeMeta(rows[KINDS.length]);
  emit(KINDS);
}
export async function open(){
  try{db=await openDb();await load();}
  catch{problem(NO_SPACE);}
  state.ready=true;emit();
}
// The same app open in a second tab follows along, so neither works from old data.
if(channel) channel.onmessage=async({data})=>{
  if(!db) return;
  if(data==='all') return load();
  const kinds=new Set();
  for(const [k,id,value] of data){
    if(k==='meta') state[id]=value; else{value?state[k].set(id,value):state[k].delete(id);kinds.add(k);}
  }
  emit(kinds);
};

// ---- changing things
let last='', extra=0;
/** Ids sort in the order they were made. */
export function newId(){
  const t=now().toString(36).padStart(9,'0');
  extra=t===last?extra+1:0;last=t;
  return t+extra.toString(36).padStart(3,'0')+[...crypto.getRandomValues(new Uint8Array(5))].map(b=>(b%36).toString(36)).join('');
}
export function put(kind,items){
  const rows=list(items);
  if(!rows.length) return Promise.resolve();
  if(kind==='cards'&&!state.cards.size) navigator.storage?.persist?.().catch(()=>{});
  for(const r of rows) state[kind].set(r.id,r);
  const saved=write(rows.map(r=>[kind,r.id,r]));
  emit([kind]);
  return saved;
}
/** Deletes, and everything below goes too: subject, then exams, topics, cards, pictures.
 *  Answers to a deleted card or topic stay, because the time was really spent; a deleted subject takes its answers along. */
export function remove(kind,ids){
  const gone=Object.fromEntries(KINDS.map(k=>[k,new Map()]));
  const drop=(k,id)=>{
    const row=state[k].get(id);
    if(!row||gone[k].has(id)) return;
    gone[k].set(id,row);
    if(k==='subjects'){
      examsOf(id).forEach(e=>drop('exams',e.id));topicsOf(id).forEach(t=>drop('topics',t.id));
      for(const v of state.reviews.values()) if(v.subjectId===id) drop('reviews',v.id);
    }
    if(k==='topics') cardsOf(id).forEach(x=>drop('cards',x.id));
  };
  list(ids).forEach(id=>drop(kind,id));
  const pictures=new Set([...gone.cards.values()].flatMap(x=>[x.frontImage,x.backImage]).filter(Boolean));
  if(pictures.size){
    for(const x of state.cards.values()) if(!gone.cards.has(x.id)){pictures.delete(x.frontImage);pictures.delete(x.backImage);}
    pictures.forEach(id=>drop('images',id));
  }
  const snapshot={}, ops=[];
  for(const k of KINDS) if(gone[k].size){
    snapshot[k]=[...gone[k].values()];
    for(const id of gone[k].keys()){state[k].delete(id);ops.push([k,id,null]);}
  }
  if(ops.length){write(ops);emit(Object.keys(snapshot));}
  return snapshot;
}
export function restore(snapshot){
  const kinds=Object.keys(snapshot||{});
  if(!kinds.length) return Promise.resolve();
  for(const k of kinds) for(const r of snapshot[k]) state[k].set(r.id,r);
  if(snapshot.reviews) take('reviews',[...state.reviews.values()]);
  const saved=write(kinds.flatMap(k=>snapshot[k].map(r=>[k,r.id,r])));
  emit(kinds);
  return saved;
}
function setMeta(id,patch){
  state[id]={...state[id],...patch,id};
  const saved=write([['meta',id,state[id]]]);
  emit();
  return saved;
}
export const setSettings=patch=>setMeta('settings',patch);
export const setPace=({value,n})=>setMeta('pace',{value,n});
export const setDraft=draft=>{state.draft=draft;emit();};

const shelf=kind=>kind==='card'?'cards':'topics';
export function recordReview(kind,id,grade,{secs=0,at=now()}={}){
  const item=state[shelf(kind)].get(id);
  if(!item) return null;
  const topicId=kind==='card'?item.topicId:id, pace=state.pace.value, prev=item.mem||null;
  const entry={id:newId(),at,day:dayKey(at),kind,itemId:id,topicId,subjectId:state.topics.get(topicId)?.subjectId??null,
    grade,secs,r:prev?recall(prev,at,pace):null,prev,next:remember(prev,grade,at,pace)};
  if(item.sample) entry.sample=true;
  put(shelf(kind),{...item,mem:entry.next});
  put('reviews',entry);
  return entry;
}
/** Takes one answer back. Later answers to the same item are worked out again without it. */
export function undoReview(reviewId){
  const gone=state.reviews.get(reviewId);
  if(!gone) return;
  let mem=gone.prev; const redone=[], pace=state.pace.value;
  for(const v of state.reviews.values()){
    if(v.itemId!==gone.itemId||v.id===gone.id||v.at<gone.at||(v.at===gone.at&&v.id<gone.id)) continue;
    const next=remember(mem,v.grade,v.at,pace);
    redone.push({...v,prev:mem,r:mem?recall(mem,v.at,pace):null,next});
    mem=next;
  }
  const item=state[shelf(gone.kind)].get(gone.itemId);
  if(item) put(shelf(gone.kind),{...item,mem});
  put('reviews',redone);
  remove('reviews',gone.id);
}

export function dump(){
  const data={};
  for(const k of KINDS) data[k]=[...state[k].values()];
  data.meta=[state.settings,state.pace];
  return data;
}
/** Replaces everything in one transaction. If that fails, nothing has changed. */
export async function replaceAll(data){
  const rows=[...KINDS,'meta'].flatMap(k=>(data[k]||[]).map(r=>[k,r.id,r]));
  await pending?.done.catch(()=>{});
  await commit(rows,true);
  for(const k of KINDS) take(k,[...(data[k]||[])]);
  takeMeta(data.meta||[]);
  state.draft=null;
  emit(KINDS);
}

// ---- looking things up. Groups are built once and kept until that kind changes.
const NONE=Object.freeze([]), groups={};
function grouped(name,kind,by,sort){
  const g=groups[name], v=changed[kind]||0;
  if(g&&g.v===v) return g.rows;
  const rows=new Map();
  for(const r of state[kind].values()){const k=by(r), a=rows.get(k);a?a.push(r):rows.set(k,[r]);}
  if(sort) for(const a of rows.values()) a.sort(sort);
  groups[name]={v,rows};
  return rows;
}
const inOrder=(a,b)=>a.order-b.order||(a.id<b.id?-1:1);
export const subjectList=()=>[...state.subjects.values()].sort(inOrder);
export const topicsOf=subjectId=>grouped('topicsOf','topics',t=>t.subjectId,inOrder).get(subjectId)||NONE;
export const examsOf=subjectId=>grouped('examsOf','exams',e=>e.subjectId,(a,b)=>examTime(a)-examTime(b)||(a.id<b.id?-1:1)).get(subjectId)||NONE;
export const cardsOf=topicId=>grouped('cardsOf','cards',x=>x.topicId,(a,b)=>a.created-b.created||(a.id<b.id?-1:1)).get(topicId)||NONE;
export const reviewsOn=key=>grouped('reviewsOn','reviews',v=>v.day).get(key)||NONE;
export function topicsOfExam(examId){
  const e=state.exams.get(examId);
  if(!e) return NONE;
  const all=topicsOf(e.subjectId);
  return e.topicIds?all.filter(t=>e.topicIds.includes(t.id)):all;
}
function ahead(topicId,at){
  const t=state.topics.get(topicId);
  return t?examsOf(t.subjectId).filter(e=>(!e.topicIds||e.topicIds.includes(topicId))&&examTime(e)>at):NONE;
}
export const nextExamOf=(topicId,at)=>ahead(topicId,at)[0]||null;
export const lastExamOf=(topicId,at)=>ahead(topicId,at).at(-1)||null;
