// The card dialog, opened from anywhere: openCardEditor({cardId}) or openCardEditor({topicId}) resolves to the saved card or null.
import {h,render,useState,useRef} from '../../vendor/preact.js';
import {state,put,newId,subjectList,topicsOf} from '../store.js';
import {now} from '../lib/dates.js';
import {Dialog,Field,Button,toast} from './kit.js';

export function openCardEditor({cardId,topicId,draft}={}){
  return new Promise(done=>{
    const host=document.body.appendChild(document.createElement('div'));
    const close=card=>{render(null,host);host.remove();done(card||null);};
    render(h(Editor,{card:state.cards.get(cardId),topicId,draft,close}),host);
  });
}
function Editor({card,topicId,draft,close}){
  const [front,setFront]=useState(draft?.front??card?.front??''), [back,setBack]=useState(draft?.back??card?.back??''), [topic,setTopic]=useState(draft?.topic||card?.topicId||topicId||'');
  const [error,setError]=useState({}), saved=useRef(null), first=useRef(null);
  const save=again=>{
    const kind=/\{\{[\s\S]+?\}\}/.test(front)?'gap':'qa';
    const wrong={front:!front.trim()&&'Write a question first.',back:kind==='qa'&&!back.trim()&&'Write the answer too.',topic:!state.topics.has(topic)&&'Choose a topic.'};
    setError(wrong);
    if(wrong.front||wrong.back||wrong.topic) return;
    const old=card&&state.cards.get(card.id);
    saved.current={id:newId(),frontImage:null,backImage:null,mem:null,paused:false,created:now(),...old,kind,front:front.trim(),back:back.trim(),topicId:topic};
    put('cards',saved.current);
    if(!again) return close(saved.current);
    setFront('');setBack('');toast('Card saved');first.current.querySelector('textarea').focus();
  };
  const leave=()=>{ // closed by a slip or by Back: what was typed can be had again
    const typed=card?front!==card.front||back!==card.back||topic!==card.topicId:front.trim()||back.trim();
    if(typed) toast(card?'Changes not saved':'Card not saved',{action:'Carry on writing',onAction:()=>openCardEditor({cardId:card?.id,draft:{front,back,topic}})});
    close(saved.current);
  };
  return h(Dialog,{title:card?'Edit card':'Write a card',onClose:leave},
    h('form',{ref:first,class:'stack',onSubmit:e=>{e.preventDefault();save(false);},
      onKeyDown:e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();save(!card);}}},
      h(Field,{label:'Question',error:error.front},h('textarea',{class:'input',rows:3,value:front,autofocus:true,onInput:e=>setFront(e.target.value)})),
      h(Field,{label:'Answer',error:error.back},h('textarea',{class:'input',rows:3,value:back,onInput:e=>setBack(e.target.value)})),
      h(Field,{label:'Topic',error:error.topic},h('select',{class:'input',value:topic,onChange:e=>setTopic(e.target.value)},
        !topic&&h('option',{value:''},'Choose a topic'),
        subjectList().map(s=>h('optgroup',{key:s.id,label:s.name},topicsOf(s.id).map(t=>h('option',{key:t.id,value:t.id},t.name)))))),
      h('div',{class:'actions'},h(Button,{kind:'primary',type:'submit'},'Save card'),!card&&h(Button,{onClick:()=>save(true)},'Save and add another'))));
}
