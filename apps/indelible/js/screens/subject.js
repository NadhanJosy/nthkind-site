// Add or edit a subject: its name, ink, exams and topics on one page.
import {h,useEffect,useLayoutEffect,useRef,useState} from '../../vendor/preact.js';
import {state,useStore,put,remove,restore,newId,subjectList,topicsOf,examsOf,cardsOf} from '../store.js';
import {now,dayKey,daysBetween,inDays} from '../lib/dates.js';
import {Button,Field,Segmented,Empty,toast,go,href} from '../ui/kit.js';
import {Drop} from '../ui/ink.js';
import {Icon} from '../ui/icon.js';

export const INKS=['royal','oxblood','viridian','sepia','violet','lagoon','magenta','moss'];
const named=ink=>ink[0].toUpperCase()+ink.slice(1), many=(n,word)=>`${n} ${word}${n===1?'':'s'}`;
const NAME_MAX=60, TOPIC_MAX=200, calm=text=>text.replace(/\s+/g,' ').trim();

/** One topic per line, without the bullets and numbers that come along when a list is copied. */
export const readTopics=text=>text.split(/\r\n|\r|\n|\u2028/).map(line=>
  calm(line.replace(/^\s*(?:[-*•–—·▪◦●○‣☐☑✓]\s*|\(?\d{1,3}[.)]\s+|\d+(?:\.\d+)+\.?\s+|[a-z][.)]\s+)/i,'')).slice(0,TOPIC_MAX)).filter(Boolean);

const newExam=()=>({id:newId(),name:'',date:'',time:'',some:false,ticked:[]});
const newTopic=(name='')=>({id:newId(),name,size:2});
function blank(){
  const used=new Set(subjectList().map(s=>s.ink)), next=INKS.find(i=>!used.has(i))||INKS[state.subjects.size%INKS.length];
  return {name:'',ink:next,exams:[newExam()],topics:[newTopic()],dropped:[],droppedExams:[]};
}
const stored=s=>({name:s.name,ink:s.ink,dropped:[],droppedExams:[],
  exams:examsOf(s.id).map(e=>({id:e.id,name:e.name,date:e.date,time:e.time==='09:00'?'':e.time,some:!!e.topicIds,ticked:e.topicIds||[]})),
  topics:topicsOf(s.id).map(t=>({id:t.id,name:t.name,size:t.size}))});

// Half-written work waits here if you wander off or reload.
const keepKey=id=>`indelible-subject:${id||'new'}`;
const kept={
  read(id){try{return JSON.parse(sessionStorage.getItem(keepKey(id)));}catch{return null;}},
  write(id,form){try{form?sessionStorage.setItem(keepKey(id),JSON.stringify(form)):sessionStorage.removeItem(keepKey(id));}catch{}},
};

export default function Subject({params}){
  useStore();
  const subject=params.id?state.subjects.get(params.id):null;
  if(params.id&&!subject) return h(Empty,{title:'This subject is gone',text:'It may have been deleted.'},h(Button,{kind:'primary',href:href('exams')},'Go to exams'));
  return h(Editor,{subject});
}

function Editor({subject}){
  const id=subject?.id, [picked]=useState(()=>kept.read(id));
  const [form,setForm]=useState(()=>picked||(subject?stored(subject):blank())), [resumed,setResumed]=useState(!!picked);
  const [errors,setErrors]=useState({}), [round,setRound]=useState(0), box=useRef(null), left=useRef(false);
  // Nothing may write the draft once this page is saved, cancelled or gone: it would turn up in the next new subject.
  const change=patch=>!left.current&&setForm(f=>{
    const next={...f,...(typeof patch==='function'?patch(f):patch)};
    kept.write(id,next);
    return next;
  });
  useLayoutEffect(()=>()=>{left.current=true;},[]);
  useEffect(()=>{if(!subject&&!picked) box.current.querySelector('.subject-name').focus({preventScroll:true});},[]);
  useEffect(()=>{if(Object.keys(errors).length) box.current.querySelector('[aria-invalid]')?.focus();},[errors]);

  const again=()=>{kept.write(id,null);setForm(subject?stored(subject):blank());setErrors({});setResumed(false);setRound(n=>n+1);};
  const topics=form.topics.map(t=>({...t,name:calm(t.name)})).filter(t=>t.name);

  function save(e){
    e.preventDefault();
    if(left.current) return;
    const wrong={}, exams=form.exams.filter(x=>x.date||calm(x.name)||x.time||subject&&state.exams.has(x.id));
    if(!calm(form.name)) wrong.name='Give the subject a name.';
    if(!topics.length) wrong.topics='Write at least one topic.';
    for(const x of exams){
      const title=calm(x.name)||'this exam', year=+x.date.slice(0,4);
      if(!x.date) wrong[x.id]=`Give ${title} a date, or remove it.`;
      else if(year<2000||year>2100) wrong[x.id]=`Check the year of ${title}.`;
      else if(x.some&&!topics.some(t=>x.ticked.includes(t.id))) wrong[x.id+'-topics']=`Tick at least one topic for ${title}, or choose all topics.`;
    }
    setErrors(wrong);
    if(Object.keys(wrong).length) return;

    const mine={...(subject||{id:newId(),order:Math.max(-1,...subjectList().map(s=>s.order))+1,created:now()}),name:calm(form.name),ink:form.ink};
    // Topics made elsewhere while this page was open stay: only those taken out here are deleted.
    const lost=remove('topics',form.dropped), lostExams=remove('exams',form.droppedExams);
    const here=new Set(topics.map(t=>t.id)), others=subject?topicsOf(mine.id).filter(t=>!here.has(t.id)):[];
    put('subjects',mine);
    put('topics',[...topics.map(t=>({subjectId:mine.id,mem:null,notes:'',...state.topics.get(t.id),id:t.id,name:t.name,size:t.size})),...others].map((t,order)=>({...t,order})));
    // An exam open in this form may cover topics that are not in it: those stay covered.
    const alsoIn=x=>others.filter(t=>state.exams.get(x.id)?.topicIds?.includes(t.id));
    put('exams',exams.map(x=>({...state.exams.get(x.id),id:x.id,subjectId:mine.id,name:calm(x.name)||'Exam',date:x.date,time:x.time||'09:00',
      topicIds:x.some?[...topics.filter(t=>x.ticked.includes(t.id)),...alsoIn(x)].map(t=>t.id):null})));
    left.current=true;kept.write(id,null);
    if(!subject) return go('');
    const undo=()=>{ // a topic that comes back is covered again by the exams it was ticked for
      restore(lost);restore(lostExams);
      put('exams',exams.flatMap(x=>{
        const e=state.exams.get(x.id), back=e?.topicIds?(lost.topics||[]).map(t=>t.id).filter(k=>x.ticked.includes(k)&&!e.topicIds.includes(k)):[];
        return back.length?[{...e,topicIds:[...e.topicIds,...back]}]:[];
      }));
    };
    const n=lost.topics?.length||0, cards=lost.cards?.length||0, gone=[n&&many(n,'topic'),cards&&many(cards,'card'),lostExams.exams&&many(lostExams.exams.length,'exam')].filter(Boolean).join(', ');
    gone?toast(`${mine.name} saved. Deleted ${gone}.`,{action:'Undo',onAction:undo}):toast(`${mine.name} saved`);
    go('exams');
  }
  function erase(){
    left.current=true;kept.write(id,null);
    const snapshot=remove('subjects',id);
    go('exams');
    toast(`${subject.name} deleted`,{action:'Undo',onAction:()=>restore(snapshot)});
  }

  return h('form',{ref:box,onSubmit:save,noValidate:true,autocomplete:'off'},
    h('div',{class:'page-head'},h('h1',{class:'title'},subject?`Edit ${subject.name}`:'Add a subject'),
      resumed&&h('p',{class:'small soft'},'Your unsaved changes are still here. ',h('button',{type:'button',class:'link',onClick:again},'Discard them'))),
    h('div',{class:'subject-form'},
      h('div',{class:'subject-side'},
        h(Field,{label:'Name',error:errors.name},h('input',{class:'subject-name',style:`--c:var(--ink-${form.ink})`,value:form.name,maxLength:NAME_MAX,placeholder:'Biology',
          enterkeyhint:'next',onInput:e=>change({name:e.target.value}),
          onKeyDown:e=>{if(e.key==='Enter'){e.preventDefault();box.current.querySelector('.subject-topic textarea').focus();}}})),
        h(Inks,{ink:form.ink,onChange:ink=>change({ink})}),
        h(Exams,{exams:form.exams,topics,errors,change})),
      h(Topics,{key:round,topics:form.topics,error:errors.topics,change})),
    h('div',{class:'subject-save'},
      h(Button,{kind:'primary',type:'submit'},subject?'Save changes':'Save subject'),
      h(Button,{onClick:()=>{kept.write(id,null);left.current=true;go(subject||state.subjects.size?'exams':'');}},'Cancel'),
      subject&&h(Button,{kind:'danger',label:'Delete subject',onClick:erase},'Delete')));
}

function Inks({ink,onChange}){
  const taken=new Map(subjectList().map(s=>[s.ink,s.name]));
  return h('fieldset',null,h('legend',{class:'field-label'},'Ink'),h('div',{class:'subject-inks'},INKS.map(i=>
    h('label',{key:i,class:'subject-ink',style:`--c:var(--ink-${i})`,title:taken.has(i)?`${taken.get(i)} uses this ink`:undefined},
      h('input',{type:'radio',name:'ink',value:i,checked:i===ink,onChange:()=>onChange(i)}),h(Drop,{ink:i,k:1,size:14}),h('span',null,named(i))))));
}

function Exams({exams,topics,errors,change}){
  const set=(id,patch)=>change(f=>({exams:f.exams.map(e=>e.id===id?{...e,...patch}:e)}));
  const list=useRef(null), added=useRef(null);
  useEffect(()=>{if(added.current){list.current.querySelector(`[data-exam="${added.current}"] input`)?.focus();added.current=null;}});
  const add=()=>{const e=newExam();added.current=e.id;change(f=>({exams:[...f.exams,e]}));};
  const drop=e=>{
    change(f=>({exams:f.exams.filter(x=>x.id!==e.id),droppedExams:state.exams.has(e.id)?[...f.droppedExams,e.id]:f.droppedExams}));
    list.current.querySelector('.subject-add-exam').focus();
  };
  return h('section',{ref:list,'aria-labelledby':'subject-exams'},
    h('h2',{class:'title',id:'subject-exams'},'Exams'),
    h('p',{class:'small soft'},'The plan works towards these dates. You can add them later.'),
    h('div',{style:'margin-top:12px'},exams.map((e,i)=>{
      const title=calm(e.name)||`exam ${i+1}`, days=e.date.length===10?daysBetween(dayKey(now()),e.date):null;
      return h('div',{key:e.id,class:'subject-exam','data-exam':e.id,role:'group','aria-label':title},
        h('div',{class:'subject-exam-row'},
          h(Field,{label:'Exam name'},h('input',{class:'input',value:e.name,maxLength:NAME_MAX,placeholder:`Paper ${i+1}`,onInput:x=>set(e.id,{name:x.target.value})})),
          h(Field,{label:'Date',error:errors[e.id]},h('input',{class:'input num',type:'date',value:e.date,max:'2100-12-31',onInput:x=>set(e.id,{date:x.target.value})})),
          h(Field,{label:'Time, if known'},h('input',{class:'input num',type:'time',value:e.time,onInput:x=>set(e.id,{time:x.target.value})})),
          h(Button,{icon:'x',label:`Remove ${title}`,onClick:()=>drop(e)})),
        days!==null&&Math.abs(days)<4000&&h('p',{class:'small soft num'},days<0?`This was ${inDays(days)}, so nothing will be planned for it.`:`${days===0?'This is':'That is'} ${inDays(days)}.`),
        h(Segmented,{label:`Topics in ${title}`,value:e.some?'some':'all',options:[{value:'all',label:'Covers all topics'},{value:'some',label:'Only some'}],
          onChange:v=>set(e.id,{some:v==='some'})}),
        e.some&&h('div',null,
          topics.length?h('div',{class:'subject-ticks'},topics.map(t=>h('label',{key:t.id,class:'tick'},
            h('input',{type:'checkbox',checked:e.ticked.includes(t.id),...(errors[e.id+'-topics']?{'aria-invalid':'true'}:{}),
              onChange:x=>set(e.id,{ticked:x.target.checked?[...e.ticked,t.id]:e.ticked.filter(k=>k!==t.id)})}),h('span',null,t.name))))
            :h('p',{class:'small soft'},'Write your topics first, then tick the ones in this exam.'),
          errors[e.id+'-topics']&&h('p',{class:'field-error',role:'alert'},errors[e.id+'-topics'])));
    })),
    h(Button,{icon:'plus',class:'subject-add-exam',onClick:add},exams.length?'Add another exam':'Add an exam'));
}

const growing=typeof CSS!=='undefined'&&CSS.supports('field-sizing','content');
const grow=el=>{if(el&&!growing){el.style.height='48px';el.style.height=`${Math.max(48,el.scrollHeight)}px`;}};

function Topics({topics,error,change}){
  const list=useRef(null), focus=useRef(null), takeBack=useRef(null), [chosen,setChosen]=useState(null), [drag,setDrag]=useState(null), [said,setSaid]=useState('');
  useLayoutEffect(()=>()=>takeBack.current?.(),[]); // its Undo belongs to this list and goes with it
  const setTopics=f=>change(form=>({topics:f(form.topics)}));
  const focusOn=({id,part,end})=>{
    const el=list.current.querySelector(`[data-topic="${id}"] ${part||'textarea'}`);
    el?.focus();
    if(end&&el?.setSelectionRange) el.setSelectionRange(el.value.length,el.value.length);
  };
  // Set focus.current when the row to go to is only about to be drawn.
  useLayoutEffect(()=>{if(focus.current){const to=focus.current;focus.current=null;focusOn(to);}});
  const update=(id,patch)=>setTopics(a=>a.map(t=>t.id===id?{...t,...patch}:t));
  const insert=(after,name='')=>{const t=newTopic(name);focus.current={id:t.id};setTopics(a=>{const i=after?a.findIndex(x=>x.id===after)+1:a.length;return [...a.slice(0,i),t,...a.slice(i)];});};
  const nameOf=t=>calm(t.name)||'empty topic';

  function drop(t,near){
    const i=topics.indexOf(t), cards=cardsOf(t.id).length, saved=state.topics.has(t.id), next=near||topics[i+1]||topics[i-1];
    if(next) focus.current={id:next.id,end:true};
    change(f=>{const rest=f.topics.filter(x=>x.id!==t.id);return {topics:rest.length?rest:[newTopic()],dropped:saved?[...f.dropped,t.id]:f.dropped};});
    if(calm(t.name)) takeBack.current=toast(cards?`${t.name} and its ${many(cards,'card')} will go when you save`:`${t.name} removed`,{action:'Undo',
      onAction:()=>change(f=>({dropped:f.dropped.filter(x=>x!==t.id),topics:[...f.topics.slice(0,i),t,...f.topics.slice(i)].filter(x=>calm(x.name))}))});
  }
  function paste(e,t){
    const text=e.clipboardData?.getData('text/plain')||'';
    if(!/[\r\n]/.test(text.trim())) return;
    e.preventDefault();
    const el=e.target, before=el.value.slice(0,el.selectionStart), after=el.value.slice(el.selectionEnd);
    const known=new Set(topics.filter(x=>x!==t).map(x=>calm(x.name).toLowerCase()).filter(Boolean)); let twice=0;
    const lines=readTopics(text).filter(line=>{const k=line.toLowerCase();if(known.has(k)){twice++;return false;}known.add(k);return true;});
    if(calm(before)&&lines.length) lines[0]=calm(before+lines[0]).slice(0,TOPIC_MAX);
    if(calm(after)) lines.push(calm(after));
    setSaid(`${many(lines.length,'topic')} added${twice?`. ${twice} ${twice===1?'was':'were'} already here and left out`:''}.`);
    if(!lines.length) return;
    const fresh=lines.slice(1).map(newTopic);
    focus.current={id:(fresh.at(-1)||t).id,end:true};
    setTopics(a=>a.flatMap(x=>x.id===t.id?[{...x,name:lines[0]},...fresh]:[x]));
  }
  function key(e,t){
    const i=topics.indexOf(t), el=e.target;
    if(e.key==='Enter'&&!e.isComposing){
      e.preventDefault();
      if(e.ctrlKey||e.metaKey) return el.form.requestSubmit();
      const rest=el.value.slice(el.selectionEnd), start=el.value.slice(0,el.selectionStart);
      if(!calm(el.value)) return;
      if(calm(rest)&&calm(start)) update(t.id,{name:start.trimEnd()});
      insert(t.id,calm(start)?rest.trimStart():'');
    }else if(e.key==='Backspace'&&!el.value&&topics.length>1){e.preventDefault();drop(t,topics[i-1]||topics[1]);}
    else if(e.key==='ArrowUp'&&i&&(el.selectionEnd===0||el.offsetHeight<60)){e.preventDefault();focusOn({id:topics[i-1].id,end:true});}
    else if(e.key==='ArrowDown'&&topics[i+1]&&(el.selectionStart===el.value.length||el.offsetHeight<60)){e.preventDefault();focusOn({id:topics[i+1].id,end:true});}
  }
  const moveTo=(id,to)=>setTopics(a=>{const from=a.findIndex(t=>t.id===id), b=[...a], [t]=b.splice(from,1);b.splice(to>from?to-1:to,0,t);return b;});
  function nudge(t,by,part){
    const i=topics.indexOf(t), to=i+by;
    if(to<0||to>=topics.length) return;
    focus.current={id:t.id,part};
    moveTo(t.id,by>0?to+1:to);
    setSaid(`${nameOf(t)} is now ${to+1} of ${topics.length}.`);
  }
  // Dragging shows where the topic will land; it moves when you let go. A plain tap on the handle offers arrows instead.
  function grab(e,t){
    if(e.button) return;
    const startY=e.clientY, id=t.id; let to=null, y=startY, frame=0;
    const place=()=>{
      if(!list.current) return stop(null,false); // the page went, by Back for one, with the topic still held
      const rows=[...list.current.querySelectorAll('[data-topic]')];
      const i=rows.findIndex(r=>{const b=r.getBoundingClientRect();return y<b.top+b.height/2;});
      to=i<0?rows.length:i;
      setDrag(d=>d?.id===id&&d.to===to?d:{id,to});
    };
    const roll=()=>{
      if(!list.current) return stop(null,false);
      const edge=y<110?y-110:y>innerHeight-150?y-innerHeight+150:0;
      if(edge&&to!==null){scrollBy(0,edge/6);place();}
      frame=requestAnimationFrame(roll);
    };
    const move=x=>{y=x.clientY;if(to===null&&Math.abs(y-startY)<6) return;x.preventDefault();place();};
    const stop=(x,keep)=>{
      for(const [n,f] of on) removeEventListener(n,f,true);
      cancelAnimationFrame(frame);setDrag(null);
      if(keep&&to!==null&&list.current){moveTo(id,to);setChosen(null);}
    };
    const on=[['pointermove',move],['pointerup',x=>stop(x,true)],['pointercancel',x=>stop(x,false)],['keydown',x=>{if(x.key==='Escape') stop(x,false);}]];
    for(const [n,f] of on) addEventListener(n,f,true);
    frame=requestAnimationFrame(roll);
  }
  const count=topics.filter(t=>calm(t.name)).length;
  return h('section',{'aria-labelledby':'subject-topics'},
    h('div',{class:'actions'},h('h2',{class:'title',id:'subject-topics'},'Topics'),count>1&&h('span',{class:'small soft num','aria-label':many(count,'topic')},count)),
    h('p',{class:'small soft',style:'margin-bottom:12px'},'One per line. Paste a whole list and it splits by itself. Bigger topics get more of your time.'),
    error&&h('p',{class:'field-error',role:'alert'},error),
    h('ul',{ref:list,class:'subject-topics'},topics.map((t,i)=>h('li',{key:t.id,'data-topic':t.id,
        class:`subject-topic${drag?.id===t.id?' dragged':''}${drag?.to===i?' above':''}${drag&&drag.to===topics.length&&i===topics.length-1?' below':''}`},
      h('button',{type:'button',class:'subject-handle','aria-label':`Move ${nameOf(t)}`,'aria-expanded':chosen===t.id?'true':'false',title:'Drag to move, or use the arrow keys',
        onPointerDown:e=>grab(e,t),onClick:()=>setChosen(c=>c===t.id?null:t.id),
        onKeyDown:e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();nudge(t,e.key==='ArrowUp'?-1:1,'.subject-handle');}}},h(Icon,{name:'grip-vertical',size:18})),
      h('textarea',{ref:grow,rows:1,value:t.name,maxLength:TOPIC_MAX,'aria-label':`Topic ${i+1}`,enterkeyhint:'enter',
        placeholder:topics.length===1?'Type a topic, or paste a list':'Topic',...(error&&!i?{'aria-invalid':'true'}:{}),
        onInput:e=>{grow(e.target);update(t.id,{name:e.target.value.replace(/[\r\n]+/g,' ')});},onPaste:e=>paste(e,t),onKeyDown:e=>key(e,t)}),
      chosen===t.id
        ?h('span',{class:'subject-moves'},h(Button,{icon:'arrow-up',label:`Move ${nameOf(t)} up`,disabled:!i,onClick:()=>nudge(t,-1)}),h(Button,{icon:'arrow-down',label:`Move ${nameOf(t)} down`,disabled:i===topics.length-1,onClick:()=>nudge(t,1)}))
        :h('select',{class:'subject-size small','aria-label':`Size of ${nameOf(t)}`,value:String(t.size),onChange:e=>update(t.id,{size:+e.target.value})},
          h('option',{value:'1'},'Small'),h('option',{value:'2'},'Normal'),h('option',{value:'3'},'Large')),
      h(Button,{icon:'x',label:`Remove ${nameOf(t)}`,disabled:topics.length===1&&!t.name,onClick:()=>drop(t)})))),
    h(Button,{icon:'plus',style:'margin-top:12px',onClick:()=>{const empty=topics.find(t=>!calm(t.name));if(empty) focusOn({id:empty.id});else insert(null);}},'Add a topic'),
    h('p',{class:'small soft',role:'status',style:'min-height:21px;margin-top:8px'},said));
}
