import {h,useState,useEffect,useRef} from '../../vendor/preact.js';
import {state,useStore,put,recordReview} from '../store.js';
import {now} from '../lib/dates.js';
import {markDay} from '../core/run.js';
import {Button,Empty,go,href} from '../ui/kit.js';
import {Ink} from '../ui/ink.js';
export default function Study({params}){
  useStore();
  const t=state.topics.get(params.id), [text,setText]=useState(t?.notes||''), [begun]=useState(now), [at,setAt]=useState(begun), [asked,setAsked]=useState(false), sent=useRef(false);
  useEffect(()=>{const i=setInterval(()=>setAt(now()),1000);return ()=>clearInterval(i);},[]);
  if(!t) return h(Empty,{title:'This topic is gone',text:'It may have been deleted.'},h(Button,{kind:'primary',href:'#/'},'Back to today'));
  const secs=Math.max(0,Math.round((at-begun)/1000)), subject=state.subjects.get(t.subjectId);
  const rate=grade=>{if(sent.current) return;sent.current=true;recordReview('topic',t.id,grade,{secs});markDay();go('');};
  return h('div',{class:'study-page'},
    h('div',{class:'page-head',style:'margin:0'},h('span',{class:'soft num',role:'timer'},`${Math.floor(secs/60)}:${String(secs%60).padStart(2,'0')}`),h(Button,{icon:'x',label:'Close',href:'#/'})),
    h('h1',null,h(Ink,{class:'study-topic',ink:subject?.ink,k:Math.min(1,text.length/600),label:t.name})),
    h('label',{for:'study-text'},'Write down everything you remember, then check it against your notes.'),
    h('textarea',{id:'study-text',class:'input',rows:12,value:text,onInput:e=>{setText(e.target.value);put('topics',{...state.topics.get(t.id),notes:e.target.value});}}),
    asked?h('div',{class:'stack'},h('h2',{class:'title'},'How well did you know it?'),h('div',{class:'actions'},
      [['Shaky',2],['Mostly',3],['Solid',4]].map(([name,g])=>h(Button,{key:g,onClick:()=>rate(g)},name))))
      :h('div',{class:'actions'},h(Button,{kind:'primary',onClick:()=>setAsked(true)},'I’ve checked it'),h(Button,{href:href(`cards/topic/${t.id}`)},'Write cards')));
}
