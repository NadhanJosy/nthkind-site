// The coming days, simulated: what each topic will be worth if you stop now and if you keep to the plan, and the plan itself.
import {state,subjectList,topicsOf,examsOf,cardsOf,topicsOfExam,reviewsOn} from '../store.js';
import {now,dayKey,startOf,atHour,addDays,daysBetween,examTime,weekday} from '../lib/dates.js';
import {expected,review} from './memory.js';
import {capOf} from './ready.js';

const DAY=864e5, F=19/81, NEW_SECS=30, STUDY=[0,15,25,35], UNDATED=60;
// Recall is 1/√(1+x), where x grows evenly with time. Comparing x avoids a root for every card on every day.
const xAt=target=>Math.pow(target,-2)-1, DUE=xAt(0.9), DUE_SOON=xAt(0.94), WORD_DUE=xAt(0.8);
const studyMinutes=(size,again)=>again?Math.ceil(STUDY[size]/2):STUDY[size];

/** The median seconds this person takes for a card they've met. Today's answers don't count yet, so the plan holds still while you work. */
export function usualSeconds(today=dayKey(now())){
  const secs=[];
  for(const v of state.reviews.values()) if(v.kind==='card'&&v.prev&&v.secs>0&&v.day<today) secs.push(v.secs);
  if(secs.length<10) return 12;
  const recent=secs.slice(-1000).sort((a,b)=>a-b);
  return Math.min(40,Math.max(5,recent[recent.length>>1]));
}

/** Moves the k highest scores to the front of idx[0..n). */
function selectTop(idx,n,k,score){
  let lo=0,hi=n-1;
  while(lo<hi){
    const pivot=score[idx[(lo+hi)>>1]];
    let i=lo,j=hi;
    while(i<=j){
      while(score[idx[i]]>pivot) i++;
      while(score[idx[j]]<pivot) j--;
      if(i<=j){const x=idx[i];idx[i++]=idx[j];idx[j--]=x;}
    }
    if(k<=j+1) hi=j; else if(k>i) lo=i; else break;
  }
}
/** Whole minutes for each block, at least one, adding up to no more than the time they really take. */
function wholeMinutes(blocks){
  const limit=Math.ceil(blocks.reduce((a,b)=>a+b.minutes,0)-1e-9);
  for(const b of blocks) b.minutes=Math.max(1,Math.round(b.minutes));
  let extra=blocks.reduce((a,b)=>a+b.minutes,0)-limit;
  while(extra-->0){
    const big=blocks.reduce((a,b)=>b.minutes>a.minutes?b:a);
    if(big.minutes<2) break;
    big.minutes--;
  }
  return blocks.reduce((a,b)=>a+b.minutes,0);
}

const cache=new Map(); let cacheKey='';
export function forecast({at=now(),effort=1}={}){
  const key=`${state.v}|${Math.floor(at/36e5)}|${dayKey(at)}`;
  if(key!==cacheKey){cache.clear();cacheKey=key;}
  if(!cache.has(effort)) cache.set(effort,simulate(at,effort));
  return cache.get(effort);
}

function simulate(at,effort){
  const pace=state.pace.value, today=dayKey(at), cost=usualSeconds(today), {minutes,daysOff}=state.settings;

  // Topics in order, each with its cards side by side in flat arrays.
  const topics=[], groups=[], subjects=[], ids=[], mems=[];
  for(const subject of subjectList()){
    const dated=examsOf(subject.id), coming=dated.filter(e=>examTime(e)>at).map(e=>({id:e.id,time:examTime(e),day:dayKey(examTime(e)),of:e}));
    const mine=[];
    for(const t of topicsOf(subject.id)){
      const cards=cardsOf(t.id).filter(x=>!x.paused), from=ids.length;
      for(const x of cards){ids.push(x.id);mems.push(x.mem);}
      const T={i:topics.length,id:t.id,subjectId:subject.id,size:t.size,from,to:ids.length,n:cards.length,cap:capOf(cards.length,t.size),
        mem:cards.length?null:t.mem,mem0:cards.length?null:t.mem,open:!dated.length,exams:coming.filter(e=>!e.of.topicIds||e.of.topicIds.includes(t.id)),
        unseen:cards.filter(x=>!x.mem).length,next:from,learnt:0,firstToday:0,studied:0,pick:0};
      topics.push(T);mine.push(T);
    }
    if(!dated.length) groups.push({time:Infinity,topics:mine});
    for(const e of coming) groups.push({...e,topics:mine.filter(T=>T.exams.includes(e))});
    subjects.push({id:subject.id,soon:coming[0]?.time??Infinity});
  }
  groups.sort((a,b)=>a.time-b.time);
  const subjectOrder=new Map(subjects.map((s,i)=>({...s,i})).sort((a,b)=>a.soon===b.soon?a.i-b.i:a.soon-b.soon).map((s,i)=>[s.id,i]));
  const N=ids.length, topicOf=new Int32Array(N);
  const last=new Float64Array(N), inv=new Float64Array(N), hard=new Float64Array(N); // inv 0 means never answered
  mems.forEach((m,j)=>{if(m){last[j]=m.last;hard[j]=m.d;inv[j]=F/(DAY*m.s*pace);}});
  for(const T of topics) topicOf.fill(T.i,T.from,T.to);
  const last0=last.slice(), inv0=inv.slice();
  const wordX=(mem,time)=>F*Math.max(0,time-mem.last)/(DAY*mem.s*pace);
  const valueOf=(T,time,L,V,mem)=>{
    if(!T.n) return mem?0.5/Math.sqrt(1+wordX(mem,time)):0;
    let sum=0;
    for(let j=T.from;j<T.to;j++) if(V[j]>0) sum+=1/Math.sqrt(1+Math.max(0,time-L[j])*V[j]);
    return sum/T.n*T.cap;
  };

  // The days.
  const ends=groups.filter(g=>g.day).map(g=>daysBetween(today,g.day));
  const length=ends.length?Math.min(400,Math.max(...ends)):30;
  const days=Array.from({length:length+1},(_,i)=>addDays(today,i));
  const stop=new Map(), keep=new Map(), exams=new Map(), plan=[];
  for(const T of topics){T.stop=new Float32Array(length+1);T.keep=new Float32Array(length+1);stop.set(T.id,T.stop);keep.set(T.id,T.keep);}

  // What today already holds. A card counts for at least its usual cost, so answering quickly shortens the plan and never refills it.
  const recalledToday=new Set(); let spent=0, spentDue=0, spentOther=0;
  {
    const cardAt=new Map(ids.map((id,j)=>[id,j])), byId=new Map(topics.map(T=>[T.id,T])), met=new Set();
    for(const v of reviewsOn(today)){
      if(v.at>at) continue;
      spent+=v.secs;
      v.grade>1?recalledToday.add(v.itemId):recalledToday.delete(v.itemId);
      if(met.has(v.itemId)) continue;
      met.add(v.itemId);
      if(v.kind==='card'){
        if(v.prev) spentDue+=cost;
        else{spentOther+=NEW_SECS;if(cardAt.has(v.itemId)) topics[topicOf[cardAt.get(v.itemId)]].firstToday++;}
      }else{
        const size=state.topics.get(v.itemId)?.size;
        if(size) spentOther+=60*studyMinutes(size,!!v.prev);
        if(!v.prev&&byId.has(v.itemId)) byId.get(v.itemId).studied=1;
      }
    }
  }
  const charged=Math.max(spent,spentDue+spentOther);

  const due=new Int32Array(N), score=new Float64Array(N);
  for(let i=0;i<=length;i++){
    const day=days[i], morning=i?atHour(day,9):at, time=i?atHour(day,12):at, night=startOf(addDays(day,1));
    for(const T of topics){T.stop[i]=valueOf(T,morning,last0,inv0,T.mem0);T.keep[i]=valueOf(T,morning,last,inv,T.mem);}
    for(const g of groups) if(g.day===day){
      let s=0,k=0,w=0;
      for(const T of g.topics){s+=T.size*valueOf(T,g.time,last0,inv0,T.mem0);k+=T.size*valueOf(T,g.time,last,inv,T.mem);w+=T.size;}
      exams.set(g.id,{index:i,stop:w?s/w:0,keep:w?k/w:0});
    }

    const full=daysOff.includes(day)?0:60*(minutes[weekday(day)]||0)*effort;
    let left=i?full:Math.max(0,full-charged), dueCount=0, untouched=i>0||!spent&&!spentDue&&!spentOther, newLeft=0;
    for(const T of topics){
      const next=T.exams.find(e=>e.time>time);
      T.live=T.open||!!next;T.pick=0;
      if(i){T.firstToday=0;T.studied=0;}
      if(!T.live) continue;
      newLeft+=T.unseen+T.firstToday+(T.n||T.mem&&!T.studied?0:1);
      const gap=next?daysBetween(day,next.day):UNDATED, limit=next&&gap<=7?DUE_SOON:DUE, weight=T.size/Math.sqrt(Math.max(1,gap));
      for(let j=T.from;j<T.to;j++){
        const x=(night-last[j])*inv[j];
        if(x>limit&&(i||!recalledToday.has(ids[j]))){score[j]=(1-1/Math.sqrt(1+x))*weight;due[dueCount++]=j;}
      }
    }
    // 1. Fading cards first, leaving room for new work while there is any.
    const dueRoom=newLeft?Math.min(left,Math.max(0,0.7*full-(i?0:charged-spentOther))):left;
    let recalls=Math.min(dueCount,Math.floor(dueRoom/cost+1e-9));
    left-=recalls*cost;
    // 2. New work, spread up to each exam, the soonest exam first.
    const learn=[], study=[]; let missed=0;
    const giveStudy=(T,want,again)=>{
      let mins=want;
      if(left<want*60){
        // Shorten it to fit rather than drop it, but under ten minutes is no use. An otherwise empty day always gets those ten.
        if(left>=300||left>0&&untouched&&!recalls&&!learn.length&&!study.length) mins=Math.max(10,Math.min(want,Math.floor(left/60)));
        else{missed+=want*60;return;}
      }
      left=Math.max(0,left-mins*60);T.pick=1;study.push({T,mins,again});
    };
    if(full) for(const g of groups){
      if(g.time<=time) continue;
      const slices=Math.max(1,Math.floor((g.day?daysBetween(day,g.day):UNDATED)*0.75));
      let unseen=0, had=0, unstudied=0, hadStudy=0;
      for(const T of g.topics){
        if(T.n){unseen+=T.unseen+T.firstToday;had+=T.firstToday+T.pick;if(T.studied) hadStudy++;}
        else if(!T.mem||T.studied){unstudied++;hadStudy+=T.studied||T.pick;}
      }
      let want=Math.min(unseen,Math.max(5,Math.ceil(unseen/slices)))-had;
      for(const T of g.topics){
        if(want<=0) break;
        const take=Math.min(want,T.unseen-T.pick,Math.floor(left/NEW_SECS+1e-9));
        if(!T.n||take<=0) continue;
        if(!T.pick) learn.push(T);
        T.pick+=take;want-=take;left-=take*NEW_SECS;
      }
      missed+=Math.max(0,want)*NEW_SECS;
      let wantStudy=Math.min(unstudied,3,Math.max(1,Math.ceil(unstudied/slices)))-hadStudy;
      for(const T of g.topics) if(wantStudy>0&&!T.n&&!T.mem&&!T.pick){giveStudy(T,studyMinutes(T.size),false);wantStudy--;}
    }
    if(full) for(const T of topics) if(T.live&&!T.n&&T.mem&&!T.pick&&wordX(T.mem,night)>WORD_DUE&&(i||!recalledToday.has(T.id))) giveStudy(T,studyMinutes(T.size,true),true);
    // 3. Time that new work didn't need goes back to fading cards.
    const more=Math.min(dueCount-recalls,Math.floor(left/cost+1e-9));
    recalls+=more;left-=more*cost;
    if(recalls&&recalls<dueCount) selectTop(due,dueCount,recalls,score);

    // Write the day down.
    const picked=due.subarray(0,recalls), bySubject=new Map(), blocks=[];
    if(!i) picked.sort((a,b)=>score[b]-score[a]);
    for(const j of picked){
      const id=topics[topicOf[j]].subjectId;
      if(!bySubject.has(id)) bySubject.set(id,{type:'quiz',subjectId:id,cards:0,...(i?{}:{ids:[]}),minutes:0});
      const b=bySubject.get(id);b.cards++;b.minutes+=cost/60;b.ids?.push(ids[j]);
    }
    blocks.push(...[...bySubject.values()].sort((a,b)=>subjectOrder.get(a.subjectId)-subjectOrder.get(b.subjectId)));
    for(const T of learn){
      const b={type:'learn',subjectId:T.subjectId,topicId:T.id,cards:T.pick,minutes:T.pick*NEW_SECS/60};
      if(!i){b.ids=[];for(let j=T.from;b.ids.length<T.pick;j++) if(!inv[j]) b.ids.push(ids[j]);}
      blocks.push(b);
    }
    for(const s of study) blocks.push({type:'study',subjectId:s.T.subjectId,topicId:s.T.id,minutes:s.mins});
    const over=dueCount-recalls;
    plan.push({day,budget:Math.round((i?full:Math.max(0,full-charged))/60),minutes:wholeMinutes(blocks),blocks,over:{cards:over,minutes:Math.ceil((over*cost+missed)/60)}});

    // And do it, on the copies.
    for(const j of picked){
      const m=expected({s:F/(DAY*inv[j]*pace),d:hard[j],last:last[j]},time,pace);
      last[j]=time;inv[j]=F/(DAY*m.s*pace);hard[j]=m.d;
    }
    for(const T of learn){
      for(let left=T.pick;left;T.next++) if(!inv[T.next]){const m=review(null,3,time);last[T.next]=time;inv[T.next]=F/(DAY*m.s*pace);hard[T.next]=m.d;left--;}
      T.unseen-=T.pick;
    }
    for(const s of study) s.T.mem=s.again?expected(s.T.mem,time,pace):review(null,3,time);
  }
  return {days,stop,keep,plan,exams};
}

/** One exam's two futures, day by day. The last value is at the exam's own time. */
export function examCurve(examId,f=forecast()){
  const end=f.exams.get(examId), topics=topicsOfExam(examId), weight=topics.reduce((a,t)=>a+t.size,0);
  const passed=!state.exams.has(examId)||!end&&examTime(state.exams.get(examId))<startOf(addDays(f.days.at(-1),1));
  if(passed) return {stop:[],keep:[]};
  const line=(values,last)=>Array.from({length:end?end.index+1:f.days.length},(_,i)=>
    end&&i===end.index?last:weight?topics.reduce((a,t)=>a+t.size*(values.get(t.id)?.[i]||0),0)/weight:0);
  return {stop:line(f.stop,end?.stop),keep:line(f.keep,end?.keep)};
}
