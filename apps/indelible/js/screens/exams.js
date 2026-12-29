import {h} from '../../vendor/preact.js';
import {state,useStore,subjectList} from '../store.js';
import {now,dayKey,daysBetween,examTime,inDays,niceDate} from '../lib/dates.js';
import {examValue,stateWord} from '../core/ready.js';
import {Button,Empty,href} from '../ui/kit.js';
import {Drop} from '../ui/ink.js';
export default function Exams(){
  useStore();
  const at=now(), exams=[...state.exams.values()].sort((a,b)=>examTime(a)-examTime(b)), ahead=exams.filter(e=>examTime(e)>at), past=exams.filter(e=>examTime(e)<=at);
  const row=e=>{
    const s=state.subjects.get(e.subjectId), v=examValue(e.id,at);
    return h('li',{key:e.id},h(Drop,{ink:s?.ink,k:v.value}),h('div',{class:'grow'},h('a',{class:'link',href:href(`exam/${e.id}`)},`${s?.name} ${e.name}`),h('p',{class:'small soft num'},`${niceDate(e.date)}, ${inDays(daysBetween(dayKey(at),e.date))}`)),
      h('p',{class:'num',style:'text-align:right'},v.seen||v.byWord?h('span',null,h('b',{class:'title'},`${Math.round(v.value*100)}%`),h('br'),h('span',{class:'small soft'},stateWord(v.value))):h('span',{class:'small soft'},'No evidence yet')));
  };
  return h('div',null,h('div',{class:'page-head'},h('h1',{class:'headline'},'Exams'),h(Button,{kind:state.subjects.size?'quiet':'primary',href:href('subject/new')},'Add a subject')),
    ahead.length?h('ul',{class:'rows'},ahead.map(row)):h(Empty,{title:'No exams ahead',text:state.subjects.size?'Edit a subject to add its exam dates.':'Add a subject with its exam dates, and this page shows how ready you are for each.'}),
    past.length>0&&h('details',{style:'margin-top:32px'},h('summary',{class:'link'},`${past.length} past exam${past.length===1?'':'s'}`),h('ul',{class:'rows'},past.map(row))),
    state.subjects.size>0&&h('section',{style:'margin-top:52px'},h('h2',{class:'title',style:'margin-bottom:12px'},'Subjects'),h('ul',{class:'rows'},subjectList().map(s=>
      h('li',{key:s.id},h(Drop,{ink:s.ink,k:1}),h('span',{class:'grow'},s.name),h(Button,{href:href(`subject/${s.id}`),'aria-label':`Edit ${s.name}`},'Edit'))))));
}
