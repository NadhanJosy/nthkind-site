import {h,useState} from '../../vendor/preact.js';
import {state,useStore,put,newId,setDraft,subjectList,topicsOf} from '../store.js';
import {now} from '../lib/dates.js';
import {parse} from '../core/parse.js';
import {Button,Field,Empty,toast,go,href} from '../ui/kit.js';
export default function Paste({query}){
  useStore();
  const [text,setText]=useState(state.draft?.text||''), [topic,setTopic]=useState(query.topic||state.draft?.topicId||'');
  if(!state.topics.size) return h(Empty,{title:'Cards belong to a topic',text:'Add a subject with its topics first.'},h(Button,{kind:'primary',href:href('subject/new')},'Add a subject'));
  const {cards,skipped}=parse(text), known=state.topics.has(topic);
  const save=()=>{
    put('cards',cards.map(c=>({id:newId(),topicId:topic,kind:c.kind,front:c.front,back:c.back,frontImage:null,backImage:null,mem:null,paused:false,created:now()})));
    setDraft(null);toast(`${cards.length} card${cards.length===1?'':'s'} added`);go(`cards/topic/${topic}`);
  };
  return h('div',{class:'stack',style:'max-width:760px'},h('h1',{class:'headline'},'Paste cards'),
    h(Field,{label:'Topic'},h('select',{class:'input',value:known?topic:'',onChange:e=>setTopic(e.target.value)},h('option',{value:'',disabled:true},'Choose a topic'),
      subjectList().map(s=>h('optgroup',{key:s.id,label:s.name},topicsOf(s.id).map(t=>h('option',{key:t.id,value:t.id},t.name)))))),
    h(Field,{label:'Cards',hint:'One card on each line, with a tab between question and answer. Copying two columns from a spreadsheet gives exactly that.'},
      h('textarea',{class:'input',rows:10,value:text,onInput:e=>setText(e.target.value)})),
    text.trim()&&h('p',{role:'status'},`${cards.length} card${cards.length===1?'':'s'} found.`,skipped.length?` No tab on line ${skipped.slice(0,5).map(s=>s.line).join(', ')}${skipped.length>5?` and ${skipped.length-5} more`:''}.`:''),
    h('div',{class:'actions'},h(Button,{kind:'primary',disabled:!known||!cards.length,onClick:save},cards.length?`Add ${cards.length} card${cards.length===1?'':'s'}`:'Add cards')));
}
