import {h} from '../../vendor/preact.js';
import {Button,href} from '../ui/kit.js';
export default function Welcome(){
  return h('div',{class:'stack-wide',style:'max-width:620px'},
    h('h1',{class:'headline'},'You’ll forget most of this by Friday.'),
    h('p',null,'Add a subject, its topics and its exam dates. Indelible works out what is about to fade and asks you just that.'),
    h('div',{class:'actions'},h(Button,{kind:'primary',href:href('subject/new')},'Add your first subject')),
    h('p',{class:'small soft'},'Everything stays on this device.'));
}
