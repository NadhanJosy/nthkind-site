// A card's text: line breaks, gaps and its picture. User text is only ever set as text.
import {h} from '../../vendor/preact.js';
import {state} from '../store.js';
export function Rich({text='',gaps='show',image}){
  const picture=image&&state.images.get(image);
  return h('div',{class:'rich'},
    text&&h('p',{class:'rich-text'},String(text).split(/(\{\{[\s\S]+?\}\})/).map((part,i)=>{
      if(i%2===0) return part;
      const word=part.slice(2,-2);
      return gaps==='hide'?h('span',{class:'gap gap-hidden'},h('span',{'aria-hidden':'true'},word),h('span',{class:'sr'},'blank')):h('span',{class:'gap'},word);
    })),
    picture&&h('img',{src:picture.data,width:picture.w,height:picture.h,alt:'Picture on this card'}));
}
