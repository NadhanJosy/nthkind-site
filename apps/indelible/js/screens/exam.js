import {h} from '../../vendor/preact.js';
import {state,useStore,topicsOfExam} from '../store.js';
import {now,examTime,niceDate} from '../lib/dates.js';
import {examValue,topicValue,stateWord} from '../core/ready.js';
import {examCurve} from '../core/forecast.js';
import {Button,Empty,href} from '../ui/kit.js';
import {Ink} from '../ui/ink.js';
export default function Exam({params}){
  useStore();
  const e=state.exams.get(params.id), at=now();
  if(!e) return h(Empty,{title:'This exam is gone',text:'It may have been deleted.'},h(Button,{kind:'primary',href:href('exams')},'All exams'));
  const s=state.subjects.get(e.subjectId), v=examValue(e.id,at), known=v.seen||v.byWord, pc=x=>`${Math.round(x*100)}%`, passed=examTime(e)<=at, curve=passed?null:examCurve(e.id);
  return h('div',{class:'stack-wide'},h('p',null,h('a',{class:'link small',href:href('exams')},'All exams')),
    h('h1',{class:'headline'},passed?`${s.name} ${e.name} was on ${niceDate(e.date)}.`:known?`If ${s.name} ${e.name} were this morning, you’d recall about ${pc(v.value)}.`:`${s.name} ${e.name}: no evidence yet.`),
    curve&&h('p',{class:'num'},`On ${niceDate(e.date)}: ${pc(curve.stop.at(-1))} if you stop now, ${pc(curve.keep.at(-1))} if you keep to the plan.`,known?` Today’s state: ${stateWord(v.value)}.`:''),
    h('ul',{class:'rows'},topicsOfExam(e.id).map(t=>{const x=topicValue(t.id,at);return h('li',{key:t.id},h('div',{class:'grow'},h(Ink,{class:'topic-word',ink:s.ink,k:x.value,label:t.name})),
      h('span',{class:'small soft num'},x.basis==='cards'?`${x.n} card${x.n===1?'':'s'}`:x.basis==='word'?'your word only, counts half':'nothing yet'));})),
    h('p',{class:'soft small'},'This measures recall of your cards. It isn’t a predicted grade.'));
}
