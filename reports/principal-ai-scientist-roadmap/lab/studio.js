const original=document.querySelector('main');
const shell=node('div'),rail=node('div'),stage=node('div'),view=node('section'),find=node('input');
shell.id='studio';rail.id='rail';stage.id='stage';view.id='view';
view.tabIndex=-1;find.type='search';find.placeholder='Search learning hub…';
find.setAttribute('aria-label','Search learning hub');
const routes={},names={},extras=[],searchProviders=[],todayHooks=[];
function route(key,name,renderPage){names[key]=name;routes[key]=renderPage}
function link(label,key){
 const a=node('a',label);a.href='#'+key;return a;
}
function row(...items){const r=node('div');r.className='line';r.append(...items);return r}
function field(label,value,update,large=false){
 const wrap=node('label'),input=node(large?'textarea':'input');
 input.value=value??'';input.oninput=()=>update(input.value);
 wrap.append(label,input);return wrap;
}
function choose(label,options,value,update){
 const s=node('select');s.setAttribute('aria-label',label);
 for(const x of options)s.add(new Option(x,x));
 s.value=value;s.onchange=()=>update(s.value);return s;
}
function persist(){
 try{localStorage.setItem(key,backup())}
 catch{el('disk').textContent='Changes are temporary. Export a backup.'}
}
function put(k,v){studio[k]=v;persist()}
function patch(k,id,v){put(k,{...studio[k],[id]:v})}
function idx(t){return sessions.indexOf(t)}
function firstStep(t){return t.steps.find((_,i)=>!done[t.id+'-'+i])||t.steps[2]}
function weekly(t){return sessions.filter(x=>x.week===t.week)}
function present(t){
 const r=row(link(t.task,t.id),node('span',complete(t)?'Complete':placed(t)?'Skipped · diagnostic':t.label));
 const p=node('progress');p.max=3;p.value=complete(t)?3:t.steps.filter((_,i)=>done[t.id+'-'+i]).length;
 p.setAttribute('aria-label',t.task);r.append(p);return r;
}
const paths={
 today:'M4 5h16v16H4z M4 10h16 M8 3v4 M16 3v4',
 roadmap:'M6 17V9q0-4 4-4h5 M18 8v7q0 4-4 4h-5 M3 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M15 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
 foundations:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
 library:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
 graph:'M10 7l-5 9 M14 7l5 9 M7 19h10 M9 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M1 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0 M17 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
 labs:'M7 7l-5 5 5 5 M17 7l5 5-5 5 M14 4l-4 16',
 assess:'M9 5H4v16h16V5h-5 M9 3h6v4H9z M8 14l3 3 5-6',
 revision:'M21 4v6h-6 M3 20v-6h6 M21 10A9 9 0 0 0 4 8 M3 14a9 9 0 0 0 17 2',
 papers:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6',
 projects:'M9 3h6 M10 3v7L4 20q0 1 1 1h14q1 0 1-1l-6-10V3 M8 14h8',
 career:'M2 7h20v14H2z M8 7V3h8v4 M2 12q10 4 20 0 M12 13v3',
 notes:'M5 3h14v18l-7-5-7 5z',
 settings:'M3 6h7m4 0h7M3 18h4m4 0h10M3 12h12m4 0h2M10 4h4v4h-4z M15 10h4v4h-4z M7 16h4v4H7z',
 legacy:'M3 4h18v16H3z M3 9h18 M9 9v11',
 clock:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0 M12 6v6l4 2',
 menu:'M3 5h18 M3 12h18 M3 19h18',close:'M5 5l14 14M5 19L19 5',
 search:'M3 10a7 7 0 1 0 14 0a7 7 0 1 0-14 0 M15 15l6 6',
 moon:'M21 14A9 9 0 0 1 10 3a9.2 9.2 0 1 0 11 11z',
 sun:'M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0 M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 check:'M5 12l5 5L20 7',play:'M8 5l11 7-11 7z',arrow:'M4 12h16m-6-6 6 6-6 6',
 box:'M12 2l10 5v10l-10 5-10-5V7z M2 7l10 5 10-5 M12 12v10'
};
function icon(name){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.setAttribute('viewBox','0 0 24 24');
 svg.setAttribute('aria-hidden','true');
 const path=document.createElementNS(svg.namespaceURI,'path');
 path.setAttribute('d',paths[name]);svg.append(path);return svg;
}
function partOfPage(cls,...children){
 const box=node('div');box.className=cls;box.append(...children);return box;
}
function today(){
 const x=nextTask();
 const mode=studio.minutes||75;
 const modes=partOfPage('modes',node('span','Study time'));
 modes.setAttribute('role','group');modes.setAttribute('aria-label','Study time');
 for(const n of [15,30,60,75,150]){
  const b=button(n+' min',()=>{put('minutes',n);paint();view.querySelector('.modes [aria-pressed=true]').focus()});
  b.setAttribute('aria-pressed',n===mode);modes.append(b);
 }
 const day=new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
 const heading=view.querySelector('h1');
 view.append(partOfPage('headline',partOfPage('date',heading,day),modes));
 if(!x){view.append(node('h2',sessions.some(placed)?'Study queue clear · review skipped sessions in Roadmap':'All sessions complete'),link('Review your work','revision'));return}
 const tasks=weekly(x),limit=Math.min(mode,tasks[2]===x?150:75);
 const missing=needs(x.id).filter(k=>!skillKnown(k));
 const date=new Date(program.base[x.week-1].start+'T12:00:00Z');
 date.setUTCDate(date.getUTCDate()+7*(studio.missed||0));
 if(studio.missed)view.append(node('p','Adjusted week starts '+date.toISOString().slice(0,10)+' · original session dates retained below.'));
 const action=link('Continue learning',x.id);action.append(icon('arrow'));
 const details=partOfPage('allocation',node('p','Objective · '+x.steps[2]),node('p','5 min review · '+(limit-10)+' min focused work · 5 min to record evidence.'));
 if(mode>limit)details.append(node('p','This session is capped at '+limit+' minutes. Keep the remaining time for the next scheduled block.'));
 details.hidden=true;details.id='allocation';
 const toggle=button('Session details',()=>{
  details.hidden=!details.hidden;
  toggle.setAttribute('aria-expanded',!details.hidden);
 });
 toggle.prepend(icon('papers'));toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',details.id);
 const card=partOfPage('sessionCard',
  partOfPage('meta',icon('foundations'),node('strong',titles[x.lab]),'·',icon('clock'),limit+' min'),
  node('h2',x.task),node('p',firstStep(x)),partOfPage('launch',action,toggle),details);
 const art=node('img');art.alt='';art.src='lab/layers.png';art.className='art';card.append(art);
 view.append(card,placement(x));
 const week=partOfPage('sheet week',partOfPage('sheetTitle',node('h2','This week'),node('span','Week '+x.week+' · '+completed(tasks)+'/3 complete')));
 week.append(partOfPage('weekLine labels',node('b','Session'),node('span','Date'),node('span','Time')));
 for(const item of tasks){
  const a=link('',item.id),[date,time]=item.label.split(' · ');
  const state=complete(item)?'finished':item===x?'current':'upcoming';
  a.className='weekLine '+state;
  const mark=node('i');if(state!=='upcoming')mark.append(icon(state==='finished'?'check':'play'));
  a.append(mark,node('strong',(placed(item)?'Skipped · ':'')+item.task),node('span',date.replace(/ \d{4}$/,'')),node('span',time));
  a.setAttribute('aria-label',state+' · '+item.task+' · '+item.label);
  week.append(a);
 }

 const due=recallQueue().due.length+dueSkills().length;
 const skills=button('Prerequisites',()=>graphList(missing.length?missing:needs(x.id)));
 const checklist=partOfPage('sheet checklist',node('h2','Study checklist'),
  partOfPage('checkItem',icon('foundations'),skills,node('span',missing.length?missing.length+' unchecked skills':'All entry skills checked')),
  partOfPage('checkItem',icon('revision'),link('Revision','revision'),node('span',due+' due for review')),
  partOfPage('checkItem',icon('box'),link('Project milestone','projects'),node('span',sessions[x.lab*24+23].task)));
 view.append(partOfPage('panels',week,checklist));
 for(const f of todayHooks)f(x);
}
function roadmap(){
 const list=node('div'),controls=row();
 let filter='All',mode='Tree';
 function refresh(){
  list.replaceChildren();
  for(const item of [...controls.children].slice(1))item.hidden=mode==='Extended'||mode==='Dependencies';
  if(mode==='Dependencies'){list.append(button('Explore dependencies',()=>graphList()));return}
  if(mode==='Extended'){
   for(const w of program.extended){
    const line=row(node('b',w.start+' · '+w.branch));
    for(const k of w.items)line.append(conceptsById[k]?conceptLink(k):link(k,k));
    list.append(line);
   }return
  }
  const groups=mode==='Tree'?titles.map((name,i)=>[name,sessions.filter(t=>t.lab===i)]):
   program.base.map(w=>[w.start+' · '+w.branch,sessions.filter(t=>w.items.includes(t.id))]);
  for(const [name,group] of groups){
   const tasks=group.filter(t=>filter==='All'||complete(t)===(filter==='Completed'));
   if(!tasks.length&&group.length)continue;
   const left=group.reduce((a,x)=>a+(complete(x)||placed(x)?0:parseInt(x.label.split(' · ')[1])),0);
   const inner=node('div'),section=spoiler(name,inner);
   const duration=[Math.floor(left/60)+'h',left%60+'m'].filter(x=>parseInt(x)).join(' ');
   const summary=section.querySelector('summary');
   if(group.length)summary.append(node('span',completed(group)+'/'+group.length+' · '+(left?duration+' left':'Complete')));
   for(const x of tasks){
    const item=present(x);
    item.classList.add('mapTask');
    item.append(button('Entry skills · '+needs(x.id).filter(k=>!skillKnown(k)).length+' unchecked',()=>graphList(needs(x.id))));
    inner.append(item);
   }
   section.open=tasks.includes(nextTask());list.append(section);
  }
 }
 controls.append(choose('Roadmap view',['Tree','Timeline','Dependencies','Extended'],mode,v=>{mode=v;refresh()}),
  choose('Completion',['All','Completed','Incomplete'],filter,v=>{filter=v;refresh()}),
  ...[true,false].map(open=>button(open?'Expand all':'Collapse all',()=>list.querySelectorAll('details').forEach(d=>d.open=open))));
 view.append(controls,list);
 refresh();
}
function lesson(t){
 const i=idx(t),bar=row(link('Roadmap','roadmap'),node('span','Week '+t.week));
 bar.className+=' sticky';
 if(i)bar.append(link('Previous',sessions[i-1].id));
 if(i<167)bar.append(link('Next',sessions[i+1].id));
 bar.append(button('Focus',e=>{const on=shell.classList.toggle('focus');e.currentTarget.textContent=on?'Exit focus':'Focus'}),button(studio.stars?.[t.id]?'Unbookmark':'Bookmark',e=>{
  patch('stars',t.id,!studio.stars?.[t.id]);e.currentTarget.textContent=studio.stars[t.id]?'Unbookmark':'Bookmark'
 }));
 const course=check(t,()=>{}),panel=course.querySelector('section');
 panel.hidden=false;
 course.querySelector('[aria-controls]').setAttribute('aria-expanded','true');
 view.append(bar,placement(t),course);
 for(const [label,selector] of [['Start','.entry-skills'],['Example','.worked'],['Practice','.concept'],['Recall','.lesson:last-of-type']]){
  const target=label==='Recall'?[...panel.querySelectorAll('.lesson')].pop():panel.querySelector(selector);
  if(target)bar.append(button(label,()=>{
   if(panel.hidden)course.querySelector('[aria-controls]').click();
   target.scrollIntoView({block:'start'});
  }));
 }
 view.append(field('Notes · '+t.id,studio.notes?.[t.id],v=>patch('notes',t.id,v),true));
 for(const f of extras)f(t);
 const practice=view.querySelector('.simulations');
 if(practice)bar.append(button('Simulations',()=>{
  if(panel.hidden)course.querySelector('[aria-controls]').click();
  practice.scrollIntoView({block:'start'});
 }));
}
function wordMatch(text,query){
 // Prefix matches keep DPOTrainer, while excluding "endpoint".
 const value=String(text).toLowerCase();
 for(let i=value.indexOf(query);i>=0&&query;i=value.indexOf(query,i+1)){
  if(i===0||!/[\p{L}\p{N}]/u.test(value[i-1]))return true;
 }
 return false;
}
function searchAll(){
 activeLesson=null;shell.classList.remove('focus');crumb.textContent='Search';view.dataset.page='search';const query=find.value.trim().toLowerCase();view.replaceChildren(node('h1','Search results'));
 const matches=new Map();
 function add(text,element,kind='Notes'){
  const label=element.textContent.toLowerCase();
  const content=String(text).toLowerCase();
  const rank=label===query?0:label.startsWith(query)?1:wordMatch(label,query)?2:wordMatch(content,query)?3:4;
  if(rank===4||!query)return;
  const key=element.hash||kind+label;
  if(!matches.has(key)||matches.get(key).rank>rank)matches.set(key,{element,kind,rank});
 }
 for(const [key,name] of Object.entries(names))add(name,link(name,key),'Page');
 sessions.forEach((t,i)=>{
  const id=t.id;
  add([id,videoLibrary[lessonPlan[i][0]][1],t.steps.join(' '),lessonPlan[i][2].join(' '),transferCards[i][0]].join(' '),link(t.task,id),'Session '+(i+1));
  if(studio.notes?.[id])add(studio.notes[id],link(t.task,id),'My notes');
 });
 for(const [k,t] of Object.entries(conceptsById))add([k,t.definition,t.outcome].join(' '),conceptLink(k),'Concept');
 for(const f of searchProviders)f(add);
 const results=[...matches.values()].sort((a,b)=>a.rank-b.rank);
 view.append(node('p',results.length+' matches'),...results.map(x=>row(node('span',x.kind),x.element)));
 const extended=partOfPage('moreResults');
 for(const [k,doc] of Object.entries(data))if(wordMatch(doc,query))extended.append(row(link(k,'legacy/'+k)));
 if(extended.childElementCount)view.append(spoiler('Also in reference documents',extended));
}
// Filter the existing controls in place so an open exercise keeps its inputs.
function catalog(items,category,render,noun){
 const search=node('input'),count=node('span'),groups=[],all='All subjects';
 search.type='search';search.placeholder='Filter '+noun;
 search.setAttribute('aria-label',search.placeholder);
 count.setAttribute('role','status');
 const subjects=[...new Set(items.map(category))];
 const filter=choose('Subject',[all,...subjects],all,refresh);
 view.append(partOfPage('catalogBar',search,filter,count));
 for(const subject of subjects){
  const entries=items.filter(x=>category(x)===subject).map(render);
  const list=partOfPage('catalogGroup',node('h2',subject),...entries);
  view.append(list);
  groups.push({subject,entries,list});
 }
 function refresh(){
  const q=search.value.trim().toLowerCase();
  let matches=0;
  for(const {subject,entries,list} of groups){
   const allowed=filter.value===all||filter.value===subject;
   for(const entry of entries){
    const title=entry.querySelector('summary')||entry;
    entry.hidden=!allowed||(q&&!wordMatch(subject+' '+title.textContent,q));
    if(!entry.hidden)matches++;
   }
   list.hidden=entries.every(e=>e.hidden);
  }
  count.textContent=matches?matches+' of '+items.length:'No matches';
 }
 search.oninput=refresh;
 refresh();
}
function browseTopics(keys){
 catalog(keys,k=>conceptsById[k].domain,k=>{
  const t=conceptsById[k],entry=conceptLink(k);
  entry.append(node('span',t.definition),icon('arrow'));
  entry.setAttribute('aria-label',t.name);
  return partOfPage('resourceRow',entry,node('span',resourceSummary(k)),primaryLink(k));
 },'concepts');
}
function library(keys){
 for(const k of keys){const t=conceptsById[k];view.append(row(conceptLink(k),node('span',t.definition)))}
}
route('today','Today',today);
route('roadmap','Roadmap',roadmap);
route('graph','Knowledge Graph',()=>{
 const t=nextTask();
 view.append(node('p','Start with your next session or search for a concept. Read each arrow from prerequisite to target. Open the first unfamiliar prerequisite, take its check, then follow Unlocks back toward your goal.'));
 if(t){
  const path=needs(t.id),open=path.filter(k=>!skillKnown(k));
  const card=partOfPage('reviewCard',node('h2','Your next path'),link(t.task,t.id),
    node('p',open.length+' unchecked out of '+path.length+' entry skills.'));
  if(open.length)card.append(button('Start with '+conceptsById[open[0]].name,()=>conceptPage(open[0])));
  card.append(button('Show this session’s prerequisites',()=>graphList(path)));
  view.append(card);
 }
 view.append(node('h2','Explore by subject'),button('Open graph',()=>graphList()));
 for(const domain of new Set(program.order.map(k=>conceptsById[k].domain))){
  const keys=program.order.filter(k=>conceptsById[k].domain===domain);
  view.append(row(button(domain,()=>graphList(keys)),node('span',keys.length+' concepts')));
 }
});
route('foundations','Foundations',()=>{view.append(link('Seven original foundation films','legacy/foundations'));browseTopics(program.order.filter(k=>conceptsById[k].difficulty<=2))});
route('library','Concept Library',()=>browseTopics(program.order));
route('projects','Projects',()=>{for(const [i,name] of titles.entries())view.append(row(link(name,'session-'+(i*24+1)),link(i===6?'Certification':'Release criteria',i===6?'legacy/credentials':'legacy/projects')))});
function recallQueue(){
 const ids=new Set([...sessions.filter(complete).map(t=>t.id),...Object.keys(mastery)]);
 const due=[],later=[];
 for(const id of ids){
  const r=mastery[id];
  if(r?.stage===3)continue;
  if(!r||dueDate(r)<=isoDay())due.push(id);
  else later.push([dueDate(r),id]);
 }
 return {due,later:later.sort()};
}
function reviewCards(box){
 const {due,later}=recallQueue();
 box.replaceChildren(node('h2','Session recall · '+due.length+' due'),
  node('p','Completed sessions start here immediately. Recall again after one day, one week and one month.'));
 for(const id of due.slice(0,6)){
  const c=profile(id),prior=mastery[id],stage=prior?.stage??-1;
  const [q,a]=c.qa[stage+1];
  function rate(ok){
   mastery[id]={level:ok?Math.max(2,prior?.level||0):1,day:isoDay(),stage:ok?stage+1:0};
   save();reviewCards(box);
  }
  box.append(partOfPage('reviewCard',link((c.film?'Film':'Week '+sessions[c.i].week)+' · '+c.topic,c.film?'legacy/foundations':id),
    node('p',q),spoiler('Check answer',partOfPage('answer',node('p',a),
     button('Again tomorrow',()=>rate(false)),button('Recalled',()=>rate(true))))));
 }
 if(!due.length)box.append(node('p',later.length?'Caught up for today.':'Complete a session to start a review cycle.'));
 if(later.length)box.append(spoiler('Upcoming · '+later.length,partOfPage('schedule',...later.map(([day,id])=>node('p',day+' · '+profile(id).topic)))));
}
function refreshEvidence(){
 for(const box of document.querySelectorAll('.evidence'))box.updateResult?.();
 for(const area of view.querySelectorAll('.entry-skills'))if(!area.querySelector('details[open]'))area.refreshSkills();
 const box=view.querySelector('.sessionReviews');
 if(box&&!box.querySelector('details[open]'))reviewCards(box);
}
route('revision','Revision',()=>{const box=partOfPage('sessionReviews');reviewCards(box);view.append(box);view.append(link('Original spaced reviews','legacy/insights'));library([...revision])});
route('notes','Notes and Bookmarks',()=>{for(const t of sessions)if(studio.notes?.[t.id]||studio.stars?.[t.id])view.append(row(link(t.task,t.id),node('p',studio.notes?.[t.id])));if(view.children.length===1)view.append(node('p','Bookmark a lesson or write a note to collect it here.'))});
route('settings','Settings',()=>view.append(row(button('Toggle theme',()=>themeSwitch.click()),link('Backup, restore and GitHub checks','legacy/daily'))));
const mobile=matchMedia('(max-width: 820px)');
const menu=button('',()=>{
 if(shell.classList.contains('focus'))view.querySelector('.sticky button').click();
 else setMenu(!shell.classList.contains('menu'));
});
const shade=button('',()=>setMenu(false));
const crumb=node('strong'),themeSwitch=button('',()=>{put('dark',!studio.dark);updateTheme()});
function updateTheme(){
 shell.classList.toggle('night',!!studio.dark);
 themeSwitch.replaceChildren(icon(studio.dark?'sun':'moon'));
 themeSwitch.setAttribute('aria-label',studio.dark?'Light theme':'Dark theme');
}
function setMenu(on){
 shell.classList.toggle('menu',on);
 const open=mobile.matches&&on;
 stage.inert=open;
 menu.setAttribute('aria-expanded',mobile.matches?on:!on);
 if(open)rail.querySelector('button').focus();
 else if(rail.contains(document.activeElement))menu.focus();
}
function start(){
 menu.append(icon('menu'));menu.setAttribute('aria-label','Toggle navigation');menu.setAttribute('aria-controls','rail');
 const disk=node('small');disk.id='disk';disk.setAttribute('role','status');
 const trail=partOfPage('trail',link('Workspace','today'),'/',crumb);
 const search=partOfPage('lookup',icon('search'),find,node('kbd',navigator.platform.includes('Mac')?'⌘ K':'Ctrl K'));
 stage.append(partOfPage('toolbar',menu,trail,search,themeSwitch),disk,view);
 const logo=link('AI Research Lab','today');logo.className='wordmark';logo.prepend(node('i'));
 const close=button('',()=>setMenu(false));close.append(icon('close'));close.setAttribute('aria-label','Close navigation');
 rail.setAttribute('role','navigation');rail.setAttribute('aria-label','Learning hub');
 rail.append(partOfPage('railHead',logo,close));
 const groups={
  Study:['today','roadmap','foundations','library','graph'],
  Practice:['labs','assess','revision'],
  Research:['papers','projects','career','notes'],
  '':['settings','legacy']
 };
 for(const [name,keys] of Object.entries(groups)){
  const group=partOfPage('destinations');
  if(name)group.append(node('small',name));
  for(const key of keys){
   const a=key==='legacy'?link('Original schedule','legacy/daily'):link(names[key],key);
   a.prepend(icon(key));group.append(a);
  }
  rail.append(group);
 }
 shade.className='shade';shade.tabIndex=-1;shade.setAttribute('aria-label','Dismiss navigation');
 shell.append(rail,shade,stage);document.body.prepend(shell);
 original.prepend(link('← Today','today'));
 updateTheme();
 mobile.addEventListener('change',()=>setMenu(false));
 rail.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a&&mobile.matches)setMenu(false);
  if(a&&a.hash===location.hash){e.preventDefault();paint()}
 });
 find.oninput=()=>{if(find.value)searchAll();else{paint();find.focus()}};
 shell.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a&&find.value&&a.hash===location.hash){e.preventDefault();paint()}
 });
 addEventListener('hashchange',paint);
 document.addEventListener('click',e=>{if(activeLesson&&e.target.closest('a'))remember()},true);
 addEventListener('keydown',e=>{
  if(graphDialog.open||original.hidden===false)return;
  if(e.key==='Escape'&&mobile.matches&&stage.inert){setMenu(false);return}
  if(stage.inert)return;
  if(e.key==='Escape'&&find.value){paint();return}
  if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();find.focus();return}
  if(e.target.matches('input,textarea,select')||e.altKey||e.ctrlKey||e.metaKey)return;
  if(e.key==='/'){e.preventDefault();find.focus()}
  const i=sessions.findIndex(t=>location.hash==='#'+t.id);
  if(i>=0&&['[',']'].includes(e.key)){const t=sessions[i+(e.key==='['?-1:1)];if(t)location.hash=t.id}
 });
 paint();
}
let activeLesson=null;
function remember(){if(activeLesson&&!graphDialog.open){patch('offsets',activeLesson,scrollY)}}
let scrollTimer;
addEventListener('scroll',()=>{clearTimeout(scrollTimer);if(activeLesson)scrollTimer=setTimeout(remember,200)});
addEventListener('pagehide',remember);
function paint(){
 clearTimeout(scrollTimer);
 const [key,sub]=location.hash.slice(1).split('/');
 activeLesson=null;find.value='';shell.classList.remove('focus');
 setMenu(!mobile.matches&&shell.classList.contains('menu'));
 original.hidden=key!=='legacy';shell.hidden=!original.hidden;
 if(graphDialog.open){detours.length=0;graphDialog.close()}
 view.replaceChildren();
 if(!original.hidden){
  drawWave();
  show(['daily','credentials',...Object.keys(data)].includes(sub)?sub:'daily');
  if(['insights','foundations'].includes(sub)){el(sub).open=true;el(sub).scrollIntoView()}
  else scrollTo(0,0);
  return;
 }
 el('weeks').replaceChildren();el('credentials').replaceChildren();
 const t=sessions.find(x=>x.id===key);
 const active=t?'roadmap':key==='paper'?'papers':key==='concept'?'library':key||'today';
 view.dataset.page=t?'lesson':active;
 crumb.textContent=names[active]||'Today';
 rail.querySelectorAll('.destinations a').forEach(a=>{
  if(a.hash==='#'+active)a.setAttribute('aria-current','page');
  else a.removeAttribute('aria-current');
 });
 updateTheme();
 view.append(node('h1',t?t.task:key==='concept'?'Concept Library':names[key]||'Today'));
 if(t)lesson(t);
 else if(key==='concept'&&conceptsById[sub]){library([sub]);conceptPage(sub)}
 else (Object.hasOwn(routes,key)?routes[key]:today)();
 const offset=t?studio.offsets?.[t.id]||0:0;
 scrollTo(0,offset);
 if(t)activeLesson=t.id;
 if(!graphDialog.open)view.focus({preventScroll:true});
}

extras.push(t=>{
 const h=historicalLabs[idx(t)];
 if(!h)return;
 const box=partOfPage('archive',node('h3',h.task),videoLink(h.lesson[0]));
 h.steps.forEach((step,i)=>box.append(node('p',step),node('p',h.lesson[2][i]),reading(h.lesson[1][i])));
 for(const line of [h.method,h.weekly,h.example,...h.checks,h.prior?.flat()||[]])box.append(node('p',line.join(' · ')));
 if(h.drill)box.append(starter(idx(t)+1,h.drill),node('p',h.drill.slice(5).join(' · ')));
 view.append(spoiler('Optional analytics example · original session',box));
});
