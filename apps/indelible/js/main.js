// The shell: which screen an address shows, the navigation around it, the theme, and the day's bookkeeping.
import {h,Component,render,useEffect,useRef,useState} from '../vendor/preact.js';
import {state,open,setPace,touch,useStore} from './store.js';
import {now,dayKey} from './lib/dates.js';
import {fitPace} from './core/memory.js';
import {markDay} from './core/run.js';
import {Icon} from './ui/icon.js';
import {Drop} from './ui/ink.js';
import {Button,href} from './ui/kit.js';
import Welcome from './screens/welcome.js';
import Today from './screens/today.js';
import Exams from './screens/exams.js';
import Exam from './screens/exam.js';
import Cards from './screens/cards.js';
import Paste from './screens/paste.js';
import Blotter from './screens/blotter.js';
import Settings from './screens/settings.js';
import Subject from './screens/subject.js';
import Quiz from './screens/quiz.js';
import Study from './screens/study.js';

const ROUTES=[ // address, screen, navigation item, page title
  ['',Today,'','Today'],['exams',Exams,'exams','Exams'],['exam/:id',Exam,'exams','Exam'],
  ['cards',Cards,'cards','Cards'],['cards/topic/:id',Cards,'cards','Cards'],['cards/paste',Paste,'cards','Paste cards'],
  ['blotter',Blotter,'blotter','Blotter'],['settings',Settings,'settings','Settings'],
  ['subject/new',Subject,'exams','Add a subject'],['subject/:id',Subject,'exams','Edit subject'],
  ['quiz',Quiz,null,'Quiz'],['study/:id',Study,null,'Study'],
].map(([path,screen,nav,title])=>({path,screen,nav,title,parts:path.split('/')}));
const NAV=[['','Today','droplet'],['exams','Exams','graduation-cap'],['cards','Cards','layers'],['blotter','Blotter','calendar-days']];

function find(hash){
  const [path,search='']=hash.replace(/^#?\/?/,'').split('?'), parts=path.replace(/\/$/,'').split('/');
  for(const route of ROUTES){
    if(route.parts.length!==parts.length) continue;
    const params={};
    if(!route.parts.every((p,i)=>{
      if(p[0]!==':') return p===parts[i];
      try{params[p.slice(1)]=decodeURIComponent(parts[i]);}catch{return false;}
      return true;
    })) continue;
    const query=Object.fromEntries(new URLSearchParams(search));
    return {...route,params,query,key:parts.join('/')+(route.path==='quiz'?`?${query.scope||''}`:'')};
  }
  return null;
}

class Guard extends Component{
  componentDidCatch(error){console.error(error);this.setState({broken:true});}
  render({children},{broken}){
    return broken?h('div',{class:'empty'},h('h1',{class:'title'},'This page hit a problem'),h('p',null,'What you had saved is still saved.'),
      h('div',{class:'actions'},h(Button,{kind:'primary',onClick:()=>location.reload()},'Load the app again'),h(Button,{href:href('settings')},'Settings and backup'))):children;
  }
}

function App(){
  const s=useStore(), [route,setRoute]=useState(()=>find(location.hash)), page=useRef(null), first=useRef(true);
  useEffect(()=>{
    const moved=()=>{
      const next=find(location.hash);
      if(!next) return location.replace('#/');
      setRoute(next);
    };
    moved();
    addEventListener('hashchange',moved);
    return ()=>removeEventListener('hashchange',moved);
  },[]);
  const key=route?.key, bare=route?.nav===null, welcome=route?.path===''&&!s.subjects.size;
  useEffect(()=>{
    if(!route) return;
    document.title=welcome?'Indelible':`${route.title}, Indelible`;
    document.documentElement.toggleAttribute('data-bare',bare);
    if(first.current){first.current=false;return;}
    scrollTo(0,0);
    if(!page.current?.contains(document.activeElement)) page.current?.focus({preventScroll:true});
    markDay();
  },[key,welcome]);
  useTheme(s.settings.theme);
  if(!route) return null;
  return h('div',null,
    h('a',{class:'skip',href:'#content',onClick:e=>{e.preventDefault();page.current?.focus();}},'Skip to content'),
    s.problem&&h('div',{class:'problem',role:'alert'},s.problem),
    !bare&&h('header',{class:'top'},h('div',{class:'top-in'},
      h('a',{class:'wordmark',href:'#/'},h(Drop,{ink:'royal',k:1,size:13}),'Indelible'),
      h('nav',{class:'tabs','aria-label':'Main'},NAV.map(([to,name,icon])=>
        h('a',{key:to,class:'tab',href:'#/'+to,...(route.nav===to?{'aria-current':'page'}:{})},h(Icon,{name:icon,size:22}),h('span',{class:'tab-word','data-word':name},h('span',null,name))))),
      h('a',{class:'gear',href:'#/settings','aria-label':'Settings',title:'Settings',...(route.nav==='settings'?{'aria-current':'page'}:{})},h(Icon,{name:'settings',size:22})))),
    h('main',{id:'content',ref:page,tabIndex:-1,class:`page${bare?' bare':''}`,key:key+(welcome?'!':'')},
      h(Guard,null,h(welcome?Welcome:route.screen,{params:route.params,query:route.query}))));
}

function useTheme(theme){
  useEffect(()=>{
    const system=matchMedia('(prefers-color-scheme:dark)');
    const apply=()=>{
      const dark=theme==='dark'||theme!=='light'&&system.matches;
      document.documentElement.dataset.theme=dark?'dark':'light';
      document.querySelector('meta[name=theme-color]').content=dark?'#0F1420':'#F1F4F6';
    };
    try{localStorage.setItem('indelible-theme',theme);}catch{}
    apply();
    system.addEventListener('change',apply);
    return ()=>system.removeEventListener('change',apply);
  },[theme]);
}

/** An open page grows old: ink fades, and at 04:00 a new day begins. */
function keepTime(){
  let drawn=now(), day=dayKey(drawn);
  const check=()=>{
    if(document.hidden) return markDay();
    if(document.documentElement.hasAttribute('data-bare')) return; // never work out the plan under a quiz
    const at=now();
    if(dayKey(at)!==day||at-drawn>6e5){day=dayKey(at);drawn=at;markDay(at);touch();}
  };
  document.addEventListener('visibilitychange',check);
  setInterval(check,60000);
}

await open();
const pace=fitPace(state.reviews.values());
if(pace.n!==state.pace.n) setPace(pace);
markDay();
render(h(App),document.getElementById('app'));
keepTime();
