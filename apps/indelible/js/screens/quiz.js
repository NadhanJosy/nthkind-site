import {h,Fragment,useState,useEffect,useLayoutEffect,useRef} from '../../vendor/preact.js';
import {state,useStore,recordReview} from '../store.js';
import {now} from '../lib/dates.js';
import {review,dueAt} from '../core/memory.js';
import {topicValue} from '../core/ready.js';
import {quizQueue} from '../core/queue.js';
import {markDay} from '../core/run.js';
import {Button,Empty} from '../ui/kit.js';
import {Ink} from '../ui/ink.js';
import {Rich} from '../ui/rich.js';

const GRADES=['Forgot','Hard','Got it','Easy'];
function returns(card,grade,at){
  const pace=state.pace.value, ms=dueAt(review(card.mem,grade,at,pace),0.9,pace)-at, days=Math.round(ms/864e5);
  return grade===1?'again soon':days<1?'later today':days===1?'in 1 day':days<60?`in ${days} days`:`in ${Math.round(days/30)} months`;
}
export default function Quiz({query}){
  useStore();
  const [queue,setQueue]=useState(()=>quizQueue(query.scope||'today')), [i,setI]=useState(0), [open,setOpen]=useState(false), [got,setGot]=useState(0), since=useRef(now());
  let at=i;
  while(at<queue.length&&!state.cards.has(queue[at])) at++;
  const card=state.cards.get(queue[at]);
  const answer=grade=>{
    recordReview('card',card.id,grade,{secs:Math.min(90,Math.max(1,Math.round((now()-since.current)/1000)))});
    if(grade===1) setQueue(q=>[...q.slice(0,at+7),card.id,...q.slice(at+7)]); else setGot(n=>n+1);
    setI(at+1);setOpen(false);since.current=now();
  };
  useLayoutEffect(()=>{ // before the first paint, so no key is ever missed
    const key=e=>{
      if(e.ctrlKey||e.metaKey||e.altKey||e.repeat||e.defaultPrevented||!card||document.querySelector('dialog[open]')) return;
      if(e.target.closest?.('input,textarea,select,[contenteditable]')) return; // someone is writing
      if((e.key===' '||e.key==='Enter')&&e.target.closest?.('a,button,summary')) return; // it presses what is focused
      if(e.key===' '||e.key==='Enter'&&!open){e.preventDefault();open?answer(3):setOpen(true);}
      else if(open&&'1234'.includes(e.key)){e.preventDefault();answer(+e.key);}
    };
    addEventListener('keydown',key);
    return ()=>removeEventListener('keydown',key);
  });
  useEffect(()=>{if(!card&&queue.length) markDay();},[!card]);
  const top=h('div',{class:'quiz-top'},h('div',{class:'quiz-line',role:'progressbar','aria-label':'Progress','aria-valuemin':0,'aria-valuemax':queue.length||1,'aria-valuenow':at},
    h('span',{style:`width:${queue.length?at/queue.length*100:0}%`})),h(Button,{icon:'x',label:'Close',href:'#/'}));
  if(!queue.length) return h('div',null,top,h(Empty,{title:'No cards to ask here',text:'Nothing here is waiting for you.'},h(Button,{kind:'primary',href:'#/'},'Back to today'),h(Button,{href:'#/cards'},'Go to cards')));
  if(!card) return h('div',null,top,h('div',{class:'stack',style:'max-width:720px'},h('h1',{class:'headline'},'That’s all of them.'),h('p',null,`You recalled ${got} card${got===1?'':'s'}.`),
    h('div',{class:'actions'},h(Button,{kind:'primary',href:'#/',autofocus:true},'Back to today'))));
  const topic=state.topics.get(card.topicId), ink=state.subjects.get(topic?.subjectId)?.ink;
  return h('div',null,top,h('div',{class:'quiz-card'},
    h(Ink,{class:'topic-word',ink,k:topicValue(card.topicId,now()).value,label:topic?.name}),
    h('h1',{class:'quiz-question'},h(Rich,{text:card.front,gaps:open?'show':'hide',image:card.frontImage})),
    open?h(Fragment,null,(card.back||card.backImage)&&h('div',{class:'quiz-answer','aria-live':'polite'},h(Rich,{text:card.back,image:card.backImage})),
      h('div',{class:'quiz-grades'},GRADES.map((g,n)=>h(Button,{key:g,kind:n===2?'primary':'quiet','aria-keyshortcuts':n+1,onClick:()=>answer(n+1)},h('span',{class:'quiz-grade'},h('span',null,h('span',{class:'quiz-key','aria-hidden':'true'},n+1),h('b',null,g)),h('span',{class:'small'},returns(card,n+1,now())))))))
      :h('div',null,h(Button,{kind:'primary',onClick:()=>setOpen(true)},'Show the answer',h('span',{class:'quiz-key after','aria-hidden':'true'},'Space')))));
}
