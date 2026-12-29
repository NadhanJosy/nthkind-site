// Study days begin at 04:00 local time, so revising past midnight still counts as today.
// Day keys ('2026-05-14') are plain calendar dates: arithmetic on them uses UTC and never meets a clock change.
const DAY=864e5, pad=n=>String(n).padStart(2,'0');
const parts=key=>key.split('-').map(Number);
const utc=key=>{const [y,m,d]=parts(key);return Date.UTC(y,m-1,d);};
const keyOf=ms=>{const d=new Date(ms);return `${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;};
const local=(key,h,min=0)=>{const [y,m,d]=parts(key);return new Date(y,m-1,d,h,min).getTime();};

export const now=()=>Date.now();
export function dayKey(ms){
  const d=new Date(ms);
  return keyOf(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()-(d.getHours()<4?1:0)));
}
export const startOf=key=>local(key,4);
/** The moment a local clock shows this hour on this day. */
export const atHour=(key,hour)=>local(key,hour);
export const addDays=(key,n)=>keyOf(utc(key)+n*DAY);
export const daysBetween=(a,b)=>Math.round((utc(b)-utc(a))/DAY);
export function examTime(exam){
  const [h,m]=(exam.time||'09:00').split(':').map(Number);
  return local(exam.date,h||0,m||0);
}
export const weekday=key=>(new Date(utc(key)).getUTCDay()+6)%7;
export const WEEKDAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
export const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
/** "Thursday 14 May", with the year only when it isn't this one. */
export function niceDate(key){
  const [y,m,d]=parts(key);
  return `${WEEKDAYS[weekday(key)]} ${d} ${MONTHS[m-1]}${y===parts(dayKey(now()))[0]?'':` ${y}`}`;
}
export const inDays=n=>n===0?'today':n===1?'tomorrow':n===-1?'yesterday':n>0?`in ${n} days`:`${-n} days ago`;
