// A small bell and, if wanted, a voice. Both need one tap on the page first.
let ctx
export function wake(){
  try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume().catch(()=>{})}catch{}
}
export function chime(){
  if(!ctx||ctx.state!=='running')return
  ;[659.3,830.6,987.8].forEach((f,i)=>[1,2.76].forEach((k,j)=>{
    const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.22
    o.frequency.value=f*k
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(j?.05:.22,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+(j?.5:1.6))
    o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+1.7)
  }))
}
const voices=()=>window.speechSynthesis?.getVoices().filter(v=>v.localService)||[]
voices()
export const hasVoice=()=>voices().length>0
export function say(words){
  const all=voices(),l=(navigator.language||'en').slice(0,2)
  const v=all.find(v=>v.lang.startsWith('en')&&v.lang===navigator.language)||all.find(v=>v.lang.startsWith('en'))||all.find(v=>v.lang.startsWith(l))
  if(!v)return
  const u=new SpeechSynthesisUtterance(words);u.voice=v;u.rate=.95
  speechSynthesis.cancel();speechSynthesis.speak(u)
}
let lock
export async function stayAwake(on){
  try{
    if(on&&!lock&&document.visibilityState==='visible'){lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null})}
    if(!on&&lock){await lock.release();lock=null}
  }catch{lock=null}
}
