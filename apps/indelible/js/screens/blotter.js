import {h} from '../../vendor/preact.js';
import {state,useStore} from '../store.js';
import {niceDate} from '../lib/dates.js';
import {runLength,minutesOn} from '../core/run.js';
import {Empty,Button} from '../ui/kit.js';
import {Blot} from '../ui/blot.js';
export default function Blotter(){
  useStore();
  const days=[...new Set([...state.reviews.values()].map(v=>v.day))].sort().reverse(), run=runLength();
  if(!days.length) return h('div',{class:'stack'},h('h1',{class:'headline'},'Blotter'),h(Empty,{title:'Nothing here yet',text:'Each day you revise leaves a blot on this page.'},h(Button,{kind:'primary',href:'#/'},'Go to today')));
  return h('div',null,h('div',{class:'page-head'},h('h1',{class:'headline'},`${run.days} day${run.days===1?'':'s'} running`)),
    h('ul',{class:'rows blotter-sheet'},days.slice(0,60).map(d=>h('li',{key:d},h(Blot,{day:d,size:48}),h('span',{class:'grow'},niceDate(d)),h('span',{class:'num small'},`${Math.max(1,Math.round(minutesOn(d)))} min`)))));
}
