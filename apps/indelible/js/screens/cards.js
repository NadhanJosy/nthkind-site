import {h} from '../../vendor/preact.js';
import {state,useStore,subjectList,topicsOf,cardsOf,remove,restore} from '../store.js';
import {now} from '../lib/dates.js';
import {recall} from '../core/memory.js';
import {topicValue} from '../core/ready.js';
import {Button,Empty,toast,href} from '../ui/kit.js';
import {Drop} from '../ui/ink.js';
import {openCardEditor} from '../ui/card-editor.js';
const count=n=>`${n} card${n===1?'':'s'}`;
export default function Cards({params}){
  useStore();
  if(params.id) return h(TopicCards,{id:params.id});
  if(!state.subjects.size) return h('div',{class:'stack'},h('h1',{class:'headline'},'Cards'),h(Empty,{title:'Cards belong to a topic',text:'Add a subject with its topics first, then write or paste cards for them.'},h(Button,{kind:'primary',href:href('subject/new')},'Add a subject')));
  return h('div',null,
    h('div',{class:'page-head'},h('h1',{class:'headline'},'Cards'),h('div',{class:'actions'},h(Button,{kind:'primary',href:href('cards/paste')},'Paste cards'),h(Button,{onClick:()=>openCardEditor({})},'Write a card'))),
    h('div',{class:'stack-wide'},subjectList().map(s=>h('section',{key:s.id},h('h2',{class:'title',style:'margin-bottom:12px'},s.name),h('ul',{class:'rows'},topicsOf(s.id).map(t=>
      h('li',{key:t.id},h(Drop,{ink:s.ink,k:topicValue(t.id,now()).value}),h('a',{class:'grow link',href:href(`cards/topic/${t.id}`)},t.name),h('span',{class:'soft small num'},count(cardsOf(t.id).length)))))))));
}
function TopicCards({id}){
  const t=state.topics.get(id), ink=state.subjects.get(t?.subjectId)?.ink, cards=cardsOf(id), at=now();
  if(!t) return h(Empty,{title:'This topic is gone',text:'It may have been deleted.'},h(Button,{kind:'primary',href:href('cards')},'All cards'));
  const drop=x=>{const snapshot=remove('cards',x.id);toast('Card deleted',{action:'Undo',onAction:()=>restore(snapshot)});};
  return h('div',null,h('p',null,h('a',{class:'link small',href:href('cards')},'All cards')),
    h('div',{class:'page-head'},h('h1',{class:'headline'},t.name),h('div',{class:'actions'},h(Button,{kind:'primary',href:href(`cards/paste?topic=${id}`)},'Paste cards'),h(Button,{onClick:()=>openCardEditor({topicId:id})},'Write a card'))),
    cards.length?h('ul',{class:'rows'},cards.map(x=>{const k=recall(x.mem,at,state.pace.value);return h('li',{key:x.id},h(Drop,{ink,k}),
      h('div',{class:'grow'},h('p',null,x.front),h('p',{class:'soft small'},x.back),h('p',{class:'sr'},x.mem?`${Math.round(k*100)}% recalled`:'not asked yet')),
      h(Button,{icon:'pencil',label:`Edit ${x.front.slice(0,60)}`,onClick:()=>openCardEditor({cardId:x.id})}),h(Button,{icon:'trash-2',label:`Delete ${x.front.slice(0,60)}`,onClick:()=>drop(x)}));}))
      :h(Empty,{title:'No cards yet',text:'A card is one question and its answer.'}));
}
