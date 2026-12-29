// The shared controls. Classes for them live in base.css.
import {h,Fragment,render,cloneElement,useEffect,useLayoutEffect,useRef,useState} from '../../vendor/preact.js';
import {Icon} from './icon.js';

export const href=path=>'#/'+String(path).replace(/^#?\//,'');
export const go=path=>{location.hash=href(path);};

/** kind: 'primary' | 'quiet' | 'danger'. With `href` it is a link that looks the same. Give an icon-only button a `label`. */
export function Button({kind='quiet',icon,label,children,class:name='',href:to,...rest}){
  const bare=children==null||children===false||children==='';
  return h(to?'a':'button',{...(to?{href:to}:{type:'button'}),...rest,...(label?{'aria-label':label,...(bare?{title:label}:{})}:{}),
    class:`btn btn-${kind}${bare?' btn-icon':''} ${name}`},icon&&h(Icon,{name:icon}),!bare&&h('span',null,children));
}

let ids=0;
export const useId=()=>{const r=useRef(null);return r.current??=`f${++ids}`;};
/** One labelled control. A plain input, select or textarea inside is tied to its hint and error by itself. */
export function Field({label,hint,error,children,class:name=''}){
  const id=useId(), kid=Array.isArray(children)&&children.length===1?children[0]:children, plain=typeof kid?.type==='string'&&/^(input|select|textarea)$/.test(kid.type);
  const own=plain&&kid.props.id||id;
  const about=[error&&`${id}-e`,hint&&`${id}-h`].filter(Boolean).join(' ')||undefined;
  return h('div',{class:`field ${name}`,...(plain?{}:{role:'group','aria-labelledby':`${id}-l`})},
    h(plain?'label':'span',{class:'field-label',id:`${id}-l`,...(plain?{for:own}:{})},label),
    plain?cloneElement(kid,{id:own,'aria-describedby':about,...(error?{'aria-invalid':'true'}:{})}):kid,
    error&&h('p',{class:'field-error',id:`${id}-e`},error),
    hint&&h('p',{class:'field-hint',id:`${id}-h`},hint));
}

const stack=[]; // the open dialogs, the topmost last
/** A modal dialog. Escape, the cross and going to another page (Back, too) close it.
 *  Focus stays inside and then returns, and keys pressed inside never reach the page behind. `light` also closes it by a click outside:
 *  use that only where nothing typed can be lost. Put autofocus on the control to start at. */
export function Dialog({title,onClose,children,light=false,class:name=''}){
  const ref=useRef(null), id=useId(), close=useRef(onClose), pressed=useRef(false), opened=useRef(location.href);
  close.current=onClose;
  useLayoutEffect(()=>{ // open before anything else can happen, so a key typed at once is never lost to the page behind
    const box=ref.current, before=document.activeElement;
    const moved=()=>{if(location.href!==opened.current) close.current?.();}; // not when opened just after go()
    box.showModal();stack.push(box);seat();
    addEventListener('hashchange',moved);
    return ()=>{removeEventListener('hashchange',moved);stack.splice(stack.indexOf(box),1);seat();if(box.open) box.close();
      (before?.isConnected?before:stack.at(-1)?.querySelector('button,a[href],input,select,textarea'))?.focus({preventScroll:true});};
  },[]);
  return h('dialog',{ref,class:`dialog ${name}`,'aria-labelledby':id,
    onKeyDown:e=>{e.stopPropagation();if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();close.current?.();}},
    onCancel:e=>{e.preventDefault();close.current?.();},
    onPointerDown:e=>{pressed.current=e.target===ref.current;},
    onClick:e=>{if(light&&pressed.current&&e.target===ref.current) close.current?.();}},
    h('div',{class:'dialog-body'},h('h2',{id,class:'title dialog-title'},title),children,
      h(Button,{icon:'x',label:'Close',class:'dialog-close',onClick:()=>close.current?.()})));
}

/** One choice out of a few, all in view. Arrow keys move between them. */
export function Segmented({label,options,value,onChange,hideLabel=true}){
  const id=useId();
  return h('fieldset',{class:'segmented'},h('legend',{class:hideLabel?'sr':'field-label'},label),
    h('div',{class:'segmented-row'},options.map(o=>h('label',{key:o.value,class:'segment'},
      h('input',{type:'radio',name:id,checked:o.value===value,onChange:()=>onChange(o.value)}),h('span',{'data-word':o.label},o.label)))));
}

export const Empty=({title,text,children})=>h('div',{class:'empty'},h('h2',{class:'title'},title),text&&h('p',null,text),children&&h('div',{class:'actions'},children));

// ---- one message at a time, for six seconds, longer while pointed at
// Everything outside the topmost dialog is dead to clicks and keys, so the message moves into it, and out again before it closes.
function seat(){
  if(!host) return;
  const place=stack.at(-1)||document.body;
  if(host.parentNode!==place) place.append(host);
  if(host.showPopover&&!host.matches(':popover-open')) host.showPopover(); // above the dialog, and placed by the screen instead of by it
}
let host=null, show=null;
function Toasts(){
  const [t,set]=useState(null), timer=useRef(0);
  show=set;
  const stop=()=>clearTimeout(timer.current), start=()=>{stop();timer.current=setTimeout(()=>set(null),6000);};
  useEffect(()=>{if(t) start();return stop;},[t]);
  return t&&h('div',{class:'toast',key:t.n,onPointerEnter:stop,onPointerLeave:start,onFocusIn:stop,onFocusOut:start},
    h('span',null,t.text),t.action&&h('button',{type:'button',class:'toast-action',onClick:()=>{set(null);t.onAction?.();}},t.action));
}
let shown=0;
/** Returns a function that takes this message back. Call it when its action would no longer make sense, such as when its screen goes. */
export function toast(text,{action,onAction}={}){
  if(!host){
    host=Object.assign(document.createElement('div'),{className:'toast-place',popover:'manual'});host.setAttribute('role','status');
    render(h(Toasts),host);
  }
  seat();
  const n=++shown;
  show({text,action,onAction,n});
  return ()=>show(t=>t?.n===n?null:t);
}
export {h,Fragment};
