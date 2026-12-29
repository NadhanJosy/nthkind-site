// One day's blot, the same every time for the same day and answers.
import {h} from '../../vendor/preact.js';
import {state,reviewsOn} from '../store.js';
export function Blot({day,size=32}){
  let seed=2166136261;
  for(const x of day) seed=Math.imul(seed^x.charCodeAt(0),16777619)>>>0;
  const next=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const secs=new Map();
  for(const v of reviewsOn(day)) secs.set(v.subjectId,(secs.get(v.subjectId)||0)+Math.max(5,v.secs));
  return h('svg',{class:'blot',width:size,height:size,viewBox:'0 0 100 100','aria-hidden':'true'},[...secs].map(([id,s])=>{
    const r=Math.min(34,9+Math.sqrt(s/60)*4.5), x=50+(next()-0.5)*24, y=50+(next()-0.5)*24, points=[];
    for(let i=0;i<9;i++){const a=i/9*2*Math.PI,q=r*(0.82+next()*0.36);points.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);}
    const half=(a,b)=>`${((a[0]+b[0])/2).toFixed(1)} ${((a[1]+b[1])/2).toFixed(1)}`;
    const d=`M${half(points[8],points[0])}`+points.map((p,i)=>`Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${half(p,points[(i+1)%9])}`).join('')+'Z';
    return h('path',{key:id,d,fill:`var(--ink-${state.subjects.get(id)?.ink||'royal'})`,'fill-opacity':0.8});
  }));
}
