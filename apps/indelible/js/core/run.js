// Days: what was planned, what was done, and the run of days in a row.
import {state,put,reviewsOn} from '../store.js';
import {now,dayKey,addDays,weekday,daysBetween} from '../lib/dates.js';
import {forecast} from './forecast.js';

export const minutesOn=key=>reviewsOn(key).reduce((a,v)=>a+v.secs,0)/60;
/** Nothing of today's plan is left. Works out the plan, so don't ask between questions. */
export const isDone=(at=now())=>forecast({at}).plan[0].blocks.length===0;

/** Writes today down: what the plan held, and whether it is finished. A finished day stays finished. */
export function markDay(at=now()){
  if(!state.ready||!state.subjects.size) return;
  const id=dayKey(at), old=state.days.get(id), {minutes,daysOff}=state.settings;
  const rest=daysOff.includes(id)||!minutes[weekday(id)], left=forecast({at}).plan[0];
  const planned=rest?0:Math.max(old?.planned||0,Math.round(minutesOn(id)+left.minutes));
  const done=!!old?.done||planned>0&&!left.blocks.length&&reviewsOn(id).length>0;
  if(old&&old.planned===planned&&old.done===done) return;
  const sample=[...state.subjects.values()].every(s=>s.sample);
  put('days',{id,planned,done,...(sample?{sample:true}:{})});
}

/** Days in a row up to today. A day counts when its plan was finished or at least half its minutes were spent. Rest days are
 *  passed over, today never breaks it, and one missed day in any seven is forgiven. `forgivenDays` names them. */
export function runLength(at=now()){
  const today=dayKey(at), first=[state.reviews.values().next().value?.day,...state.days.keys()].filter(Boolean).sort()[0]||today;
  const {minutes,daysOff}=state.settings, forgivenDays=[]; let days=0, miss=null, lastMiss=null;
  for(let key=today;key>=first;key=addDays(key,-1)){
    const saved=state.days.get(key), planned=daysOff.includes(key)?0:saved?saved.planned:minutes[weekday(key)]||0;
    if(!planned) continue;
    if(saved?.done||minutesOn(key)>=planned/2){
      if(miss){forgivenDays.push(miss);miss=null;}
      days++;
    }else if(key!==today){
      if(miss||lastMiss&&daysBetween(key,lastMiss)<7) break;
      miss=lastMiss=key;
    }
  }
  return {days,forgiven:forgivenDays.length,forgivenDays};
}
