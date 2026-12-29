import {h} from '../../vendor/preact.js';
import {state,useStore,setSettings} from '../store.js';
import {WEEKDAYS} from '../lib/dates.js';
import {Field,Segmented} from '../ui/kit.js';
export default function Settings(){
  useStore();
  const {minutes,theme}=state.settings;
  const set=(i,value)=>{const n=Math.min(600,Math.max(0,Math.round(+value)||0));setSettings({minutes:minutes.map((m,j)=>j===i?n:m)});return n;};
  return h('div',{class:'stack-wide',style:'max-width:620px'},h('h1',{class:'headline'},'Settings'),
    h('section',{class:'stack'},h('h2',{class:'title'},'Minutes to revise'),h('div',{class:'blotter-week'},WEEKDAYS.map((d,i)=>h(Field,{key:d,label:d},
      h('input',{class:'input num',type:'number',inputMode:'numeric',min:0,max:600,step:5,value:minutes[i],onChange:e=>{e.target.value=set(i,e.target.value);}})))),
      h('p',{class:'small soft'},'0 makes it a rest day.')),
    h('section',{class:'stack'},h('h2',{class:'title'},'Paper'),h(Segmented,{label:'Theme',value:theme,onChange:v=>setSettings({theme:v}),options:[{value:'auto',label:'Same as this device'},{value:'light',label:'Light'},{value:'dark',label:'Dark'}]})),
    h('p',{class:'soft small'},'Everything stays on this device.'));
}
