// FSRS-5, pure: what a review does to a memory, and what is left of it later.
const W=[0.40255,1.18385,3.173,15.69105,7.1949,0.5345,1.4604,0.0046,1.54575,0.1192,1.01925,1.9395,0.11,0.29605,2.2698,0.2315,2.9898,0.51655,0.6621], DAY=864e5;
const c=(x,a,b)=>Math.min(b,Math.max(a,x)), d0=g=>W[4]-Math.exp(W[5]*(g-1))+1;
export const recall=(m,at,pace=1)=>m?Math.pow(1+19/81*Math.max(0,at-m.last)/DAY/(m.s*pace),-0.5):0;
export function review(m,g,at,pace=1){
  if(!m) return {s:W[g-1],d:c(d0(g),1,10),last:at};
  const r=recall(m,at,pace), days=(at-m.last)/DAY; let s;
  if(days<0.5) s=m.s*Math.exp(W[17]*(g-3+W[18]));
  else if(g===1) s=Math.min(m.s,W[11]*Math.pow(m.d,-W[12])*(Math.pow(m.s+1,W[13])-1)*Math.exp(W[14]*(1-r)));
  else s=m.s*(1+Math.exp(W[8])*(11-m.d)*Math.pow(m.s,-W[9])*(Math.exp(W[10]*(1-r))-1)*(g===2?W[15]:1)*(g===4?W[16]:1));
  const d=m.d-W[6]*(g-3)*(10-m.d)/9;
  return {s:c(s,0.1,3650),d:c(W[7]*d0(4)+(1-W[7])*d,1,10),last:at};
}
/** When recall will have fallen to `target`. */
export const dueAt=(mem,target=0.9,pace=1)=>mem.last+mem.s*pace*(Math.pow(target,-2)-1)*81/19*DAY;
/** The memory to expect after a review whose result isn't known yet. */
export function expected(mem,at,pace=1){
  const r=recall(mem,at,pace), good=review(mem,3,at,pace), bad=review(mem,1,at,pace);
  return {s:Math.exp(r*Math.log(good.s)+(1-r)*Math.log(bad.s)),d:r*good.d+(1-r)*bad.d,last:at};
}
/** How slowly this person forgets, against average (1). Needs 40 real reviews before it moves. */
export function fitPace(reviews){
  const seen=[];
  for(const v of reviews){
    if(v.kind!=='card'||!v.prev) continue;
    const days=(v.at-v.prev.last)/DAY;
    if(days>=0.5) seen.push(19/81*days/v.prev.s,v.grade>1?1:0);
  }
  const n=seen.length/2;
  if(n<40) return {value:1,n};
  let best=-Infinity,value=1;
  for(let step=0;step<37;step++){
    const ln=(step-18)*0.05, k=Math.exp(ln); let sum=-8*ln*ln;
    for(let i=0;i<seen.length;i+=2){
      const r=1/Math.sqrt(1+seen[i]/k);
      sum+=Math.log(seen[i+1]?r:Math.max(1e-9,1-r));
    }
    if(sum>best){best=sum;value=k;}
  }
  return {value,n};
}
