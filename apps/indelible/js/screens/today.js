import {h,Fragment,useState} from '../../vendor/preact.js';
import {state,useStore,subjectList,topicsOf,examsOf,reviewsOn} from '../store.js';
import {now,dayKey,daysBetween,examTime,inDays} from '../lib/dates.js';
import {forecast} from '../core/forecast.js';
import {topicValue,examValue} from '../core/ready.js';
import {minutesOn} from '../core/run.js';
import {Button,Dialog,Empty,go,href} from '../ui/kit.js';
import {Ink,Drop} from '../ui/ink.js';
import {openCardEditor} from '../ui/card-editor.js';

const cards=n=>`${n} card${n===1?'':'s'}`, topicName=id=>state.topics.get(id)?.name, subjectOf=id=>state.subjects.get(id);
const startAt=b=>b.type==='study'?`study/${b.topicId}`:b.type==='quiz'?`quiz?scope=block:quiz:${b.subjectId}`:`quiz?scope=block:learn:${b.topicId}`;
const nameOf=b=>b.type==='quiz'?`${subjectOf(b.subjectId).name} recall`:`${b.type==='learn'?'Learn':'Write out'} ${topicName(b.topicId)}`;
const reasonOf=b=>b.type==='quiz'?`${cards(b.cards)}, ${b.minutes} min`:b.type==='learn'?`${b.cards} new card${b.cards===1?'':'s'}, ${b.minutes} min`
  :`${state.topics.get(b.topicId)?.mem?'by memory again':'no cards yet'}, ${b.minutes} min`;

function headline(plan){
  const today=plan[0], sum=(day,type)=>day.blocks.reduce((a,b)=>a+(b.type===type?b.cards:0),0);
  const due=sum(today,'quiz')+today.over.cards, fresh=sum(today,'learn'), next=plan[1]?sum(plan[1],'quiz')+plan[1].over.cards:0;
  if(today.blocks.length&&due) return `${cards(due)} will fade by tonight.`;
  if(fresh) return `Nothing is fading. ${fresh} new card${fresh===1?'':'s'} to learn.`;
  const study=today.blocks.find(b=>b.type==='study');
  if(study) return state.cards.size?`Nothing is fading. Next is ${topicName(study.topicId)}.`:`Start with ${topicName(study.topicId)}.`;
  const {daysOff}=state.settings;
  if(daysOff.includes(today.day)) return 'Today is a day off.';
  if(!reviewsOn(today.day).length) return 'Nothing to do today.';
  return `Today is done. ${next?`${cards(next)} fade${next===1?'s':''} tomorrow.`:'Nothing fades tomorrow.'}`;
}
/** Blocks finished today, from the answers themselves. */
function finished(day,left){
  const recall=new Map(), learnt=new Map(), out=[];
  for(const v of reviewsOn(day)){
    if(v.kind==='topic') out.push({key:v.id,text:`Write out ${topicName(v.itemId)||'a deleted topic'}`});
    else{const [m,k]=v.prev?[recall,v.subjectId]:[learnt,v.topicId];m.set(k,(m.get(k)||new Set()).add(v.itemId));}
  }
  for(const [id,s] of recall) if(!left.some(b=>b.type==='quiz'&&b.subjectId===id)&&subjectOf(id)) out.push({key:id,text:`${subjectOf(id).name} recall, ${cards(s.size)}`});
  for(const [id,s] of learnt) if(!left.some(b=>b.type==='learn'&&b.topicId===id)&&topicName(id)) out.push({key:id,text:`Learn ${topicName(id)}, ${cards(s.size)}`});
  return out;
}

export default function Today(){
  useStore();
  const at=now(), today=dayKey(at), {plan}=forecast({at}), first=plan[0], [open,setOpen]=useState(null);
  const canQuiz=first.blocks.some(b=>b.type!=='study'), done=finished(today,first.blocks), spent=Math.round(minutesOn(today));
  const start=first.blocks.length?h(Button,{kind:'primary',icon:'play',href:href(canQuiz?'quiz?scope=today':startAt(first.blocks[0]))},`Start, ${first.minutes} min`)
    :state.cards.size?h(Button,{kind:'primary',href:href('quiz?scope=all')},'Practise more'):h(Button,{kind:'primary',href:href('cards')},'Write some cards');
  return h('div',{class:'today-page'},
    h('div',{class:'today-lead'},h('h1',{class:'headline'},headline(plan)),start),
    h('section',{class:'today-plan','aria-labelledby':'today-plan'},h('h2',{class:'title',id:'today-plan'},'Today’s plan'),
      h('ul',{class:'rows'},done.map(b=>h('li',{key:b.key,class:'soft'},h('s',null,b.text),h('span',{class:'sr'},'done'))),
        first.blocks.map(b=>h('li',{key:b.type+(b.topicId||b.subjectId),class:'today-block'},
          h(Drop,{ink:subjectOf(b.subjectId).ink,k:1}),
          h('a',{class:'grow today-block-link',href:href(startAt(b))},h('span',{class:'today-block-name'},nameOf(b)),h('span',{class:'small soft num'},reasonOf(b))))),
        !done.length&&!first.blocks.length&&h('li',{class:'soft'},'Nothing is planned.')),
      first.over.cards>0&&h('p',{class:'small soft'},`${first.over.cards} more ${first.over.cards===1?'card is':'cards are'} fading than fit in your time today. The most important come first. `,h('a',{class:'link',href:href('settings')},'Change the minutes')),
      spent>0&&h('p',{class:'small soft num'},`${spent} min so far`)),
    h('section',{class:'today-sheet','aria-label':'Topics'},subjectList().map(s=>{
      const exam=examsOf(s.id).find(e=>examTime(e)>at), topics=topicsOf(s.id);
      return h('div',{key:s.id,class:'today-subject'},
        h('h2',{class:'small'},h('b',null,s.name),h('span',{class:'soft num'},exam?`, ${exam.name} ${inDays(daysBetween(today,exam.date))}`:', no exam ahead')),
        topics.length?h('ul',{class:'today-words'},topics.map(t=>h('li',{key:t.id},h(Ink,{class:'topic-word',ink:s.ink,k:topicValue(t.id,at).value,label:t.name,onClick:()=>setOpen(t.id)}))))
          :h(Empty,{title:'No topics yet'},h(Button,{href:href(`subject/${s.id}`)},'Add topics')));
    })),
    open&&state.topics.has(open)&&h(Topic,{id:open,at,onClose:()=>setOpen(null)}));
}

function Topic({id,at,onClose}){
  const t=state.topics.get(id), v=topicValue(id,at), exam=examsOf(t.subjectId).find(e=>examTime(e)>at&&(!e.topicIds||e.topicIds.includes(id)));
  return h(Dialog,{title:t.name,onClose,light:true},
    h('p',{class:'num'},v.basis==='none'?'Nothing to go on yet.':`You’d recall about ${Math.round(v.value*100)}% now.`,
      exam&&v.basis!=='none'?` If you stop now, ${Math.round(topicValue(id,examTime(exam)).value*100)}% on the day of ${exam.name}.`:''),
    h('p',{class:'soft'},v.n?`${cards(v.n)}, ${v.seen} answered`:'No cards yet'),
    h('div',{class:'actions'},v.n>0&&h(Button,{kind:'primary',onClick:()=>go(`quiz?scope=topic:${id}`)},'Quiz me'),
      h(Button,{kind:v.n?'quiet':'primary',onClick:()=>openCardEditor({topicId:id})},'Add cards'),h(Button,{onClick:()=>go(`study/${id}`)},'Write it out')));
}
