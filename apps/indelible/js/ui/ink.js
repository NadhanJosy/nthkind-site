// Words and drops whose darkness, weight and fill are a strength from 0 to 1.
import {h} from '../../vendor/preact.js';
const clamp=k=>Math.min(1,Math.max(0,+k||0));
const percent=k=>`, ${Math.round(clamp(k)*100)}% recalled`;

/** `label` is the word shown. Its boldest width is held by a hidden copy, so fading never moves the page.
 *  Further props (id, data-*, class) go on the element, which is what setK takes. */
export function Ink({ink,k=0,label,tag='span',onClick,class:name='',...rest}){
  return h(onClick?'button':tag,{...rest,...(onClick?{type:'button',onClick}:{}),class:`ink ${name}`,style:`--c:var(--ink-${ink});--k:${clamp(k).toFixed(3)}`},
    h('span',{class:'ink-word','data-word':label},h('span',null,label)),h('span',{class:'sr ink-said'},percent(k)));
}
/** The ink drop, filled to k. Decorative: say the figure beside it. */
export const Drop=({ink,k=1,size=10,...rest})=>
  h('span',{...rest,class:'drop','aria-hidden':'true',style:`--c:var(--ink-${ink});--k:${clamp(k).toFixed(3)};width:${size}px;height:${size}px`});

const moving=new Set(); let settle=0;
/** Sets a strength straight on the element, for dragging. No transition runs until the strengths have stopped changing. */
export function setK(el,k){
  if(!el) return;
  if(!moving.has(el)){moving.add(el);el.style.transition='none';}
  el.style.setProperty('--k',clamp(k).toFixed(3));
  const said=el.querySelector('.ink-said'), text=percent(k);
  if(said&&said.textContent!==text) said.firstChild?said.firstChild.data=text:said.textContent=text;
  clearTimeout(settle);
  settle=setTimeout(()=>{for(const x of moving) x.style.transition='';moving.clear();},120);
}
