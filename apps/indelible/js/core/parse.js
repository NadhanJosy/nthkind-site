// Pasted text to cards. For now: one card on each line, with a tab between question and answer.
export function parse(text){
  const cards=[], skipped=[];
  text.split(/\r\n|\r|\n/).forEach((line,i)=>{
    if(!line.trim()) return;
    const [front,...rest]=line.split('\t'), back=rest.join(' ').trim();
    if(front.trim()&&back) cards.push({kind:/\{\{.+?\}\}/.test(front)?'gap':'qa',front:front.trim(),back,topicName:null});
    else skipped.push({line:i+1,text:line});
  });
  return {cards,format:'tab',skipped};
}
