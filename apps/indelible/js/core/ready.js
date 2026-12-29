// How ready you are. These are the only readiness figures shown anywhere.
import {state,cardsOf,topicsOfExam} from '../store.js';
import {recall} from './memory.js';

/** A few cards can't prove much about a big topic: with n of them the figure can't pass this. */
export const capOf=(n,size)=>0.5+0.5*Math.min(1,n/(2+2*size));

export function topicValue(topicId,at){
  const t=state.topics.get(topicId), pace=state.pace.value;
  if(!t) return {value:0,basis:'none',n:0,seen:0,cap:0.5};
  let n=0,seen=0,sum=0;
  for(const x of cardsOf(topicId)) if(!x.paused){n++;if(x.mem){seen++;sum+=recall(x.mem,at,pace);}}
  const cap=capOf(n,t.size);
  if(n) return {value:sum/n*cap,basis:'cards',n,seen,cap};
  return t.mem?{value:0.5*recall(t.mem,at,pace),basis:'word',n:0,seen:0,cap}:{value:0,basis:'none',n:0,seen:0,cap};
}
export function examValue(examId,at){
  const out={value:0,cards:0,seen:0,topics:0,byCards:0,byWord:0,none:0};
  let weight=0;
  for(const t of topicsOfExam(examId)){
    const v=topicValue(t.id,at);
    out.value+=v.value*t.size;weight+=t.size;
    out.topics++;out.cards+=v.n;out.seen+=v.seen;
    out[v.basis==='cards'?'byCards':v.basis==='word'?'byWord':'none']++;
  }
  if(weight) out.value/=weight;
  return out;
}
export const stateWord=v=>v<0.2?'Blank':v<0.45?'Faint':v<0.65?'Legible':v<0.85?'Clear':'Indelible';
