// Which cards to ask, in which order.
import {state,topicsOf,cardsOf,topicsOfExam} from '../store.js';
import {now,dayKey,startOf,addDays} from '../lib/dates.js';
import {recall} from './memory.js';
import {forecast} from './forecast.js';

const MOST=40, topicOf=id=>state.cards.get(id)?.topicId;
/** Known cards, with a new one after about every three. Never the same topic twice running while another can go first. */
function mix(due,fresh){
  const pools=[[...due],[...fresh]], out=[]; let since=0;
  while(pools[0].length||pools[1].length){
    const before=topicOf(out.at(-1)), wanted=pools[1].length&&(since>=3||!pools[0].length)?1:0;
    let pool=wanted, i=pools[pool].findIndex(id=>topicOf(id)!==before);
    if(i<0&&pools[1-pool].length){
      const j=pools[1-pool].findIndex(id=>topicOf(id)!==before);
      if(j>=0){pool=1-pool;i=j;}
    }
    out.push(pools[pool].splice(Math.max(0,i),1)[0]);
    since=pool?0:since+1;
  }
  return out;
}
function cardsIn(kind,id){
  if(kind==='topic') return cardsOf(id);
  const topics=kind==='subject'?topicsOf(id):kind==='exam'?topicsOfExam(id):kind==='all'?[...state.topics.values()]:[];
  return topics.flatMap(t=>cardsOf(t.id));
}
/** Scopes: today | topic:ID | subject:ID | exam:ID | all (practise more) | block:quiz:SUBJECT and block:learn:TOPIC (one block of today's plan). */
export function quizQueue(scope='today',at=now()){
  const [kind,id,part]=String(scope).split(':');
  if(kind==='today'||kind==='block'){
    const blocks=forecast({at}).plan[0].blocks, of=type=>blocks.filter(b=>b.type===type&&(kind==='today'||id===type&&part===(type==='quiz'?b.subjectId:b.topicId))).flatMap(b=>b.ids);
    return mix(of('quiz'),of('learn'));
  }
  const pace=state.pace.value, night=startOf(addDays(dayKey(at),1)), due=[], fresh=[], rest=[];
  for(const x of cardsIn(kind,id)){
    if(x.paused) continue;
    if(!x.mem) fresh.push({id:x.id});
    else{const r=recall(x.mem,night,pace);(r<0.9?due:rest).push({id:x.id,r});}
  }
  const weakest=a=>a.sort((x,y)=>x.r-y.r).map(x=>x.id);
  const known=weakest(due).slice(0,MOST), unseen=fresh.map(x=>x.id).slice(0,MOST-known.length);
  return [...mix(known,[]),...mix(unseen,[]),...mix(weakest(rest).slice(0,MOST-known.length-unseen.length),[])];
}
