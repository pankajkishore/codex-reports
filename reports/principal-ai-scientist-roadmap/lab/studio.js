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
function nextTask(){return sessions.find(t=>!complete(t))}
function firstStep(t){return t.steps.find((_,i)=>!done[t.id+'-'+i])||t.steps[2]}
function weekly(t){return sessions.filter(x=>x.week===t.week)}
function present(t){
 const r=row(link(t.task,t.id),node('span',complete(t)?'Complete':t.label));
 const p=node('progress');p.max=3;p.value=complete(t)?3:t.steps.filter((_,i)=>done[t.id+'-'+i]).length;
 p.setAttribute('aria-label',t.task);r.append(p);return r;
}
function today(){
 const t=nextTask(),resume=sessions.find(x=>x.id===studio.resume&&!complete(x))||t;
 const mode=studio.minutes||75;
 const modes=row(node('strong','Study time'));
 for(const n of [15,30,60,75,150]){
  const b=button(n+' min',()=>{put('minutes',n);paint()});
  b.setAttribute('aria-pressed',n===mode);modes.append(b);
 }
 view.append(modes);
 if(!resume){view.append(node('h2','All sessions complete'),link('Review your work','revision'));return}
 const x=resume,card=node('div');card.className='hero';
 const tasks=weekly(x),limit=Math.min(mode,program.base[x.week-1].items[2]===x.id?150:75);
 const missing=needs(x.id).filter(k=>!skillKnown(k));
 const date=new Date(program.base[x.week-1].start+'T12:00:00Z');
 date.setUTCDate(date.getUTCDate()+7*(studio.missed||0));
 if(studio.missed)view.append(node('p','Adjusted week starts '+date.toISOString().slice(0,10)+' · original session dates retained below.'));
 card.append(node('h2',x.task),node('p','Objective · '+x.steps[2]),node('b','Next · '+firstStep(x)),
  node('p',limit+' min · 5 review · '+(limit-10)+' focused work · 5 to record evidence. '+missing.length+' unchecked skills.'),
  link('Continue learning →',x.id));
 if(t&&t!==x)card.append(row(link('Next in sequence · '+t.task,t.id)));
 if(mode>limit)card.append(node('p','This session is capped at '+limit+' minutes. Keep the remaining time for the next scheduled block.'));
 if(missing.length)card.append(spoiler('Review missing prerequisites',row(...missing.map(conceptLink))));
 view.append(card,node('h2','Week '+x.week+' · '+completed(tasks)+' of 3 complete'),...tasks.map(present),
  row(link('Review due skills','revision'),node('span',Object.values(mastery).filter(m=>m.stage<3&&dueDate(m)<=isoDay()).length+' due')),
  row(link('Project · '+titles[x.lab],'projects'),node('span','Milestone · '+sessions[x.lab*24+23].task)));
 for(const f of todayHooks)f(x);
}
function roadmap(){
 const list=node('div');
 let filter='All',mode='Tree';
 function refresh(){
  list.replaceChildren();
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
   const left=group.reduce((a,x)=>a+(complete(x)?0:parseInt(x.label.split(' · ')[1])),0);
   const inner=node('div'),section=spoiler(name+' · '+completed(group)+'/'+group.length+' · '+left+' min left',inner);
   for(const x of tasks)inner.append(present(x),button('Entry skills · '+needs(x.id).filter(k=>!skillKnown(k)).length+' unchecked',()=>graphList(needs(x.id))));
   section.open=tasks.includes(nextTask());list.append(section);
  }
 }
 view.append(row(choose('Roadmap view',['Tree','Timeline','Dependencies','Extended'],mode,v=>{mode=v;refresh()}),
  choose('Completion',['All','Completed','Incomplete'],filter,v=>{filter=v;refresh()}),
  ...[true,false].map(open=>button(open?'Expand all':'Collapse all',()=>list.querySelectorAll('details').forEach(d=>d.open=open)))),list);
 refresh();
}
function lesson(t){
 const i=idx(t),bar=row(link('Roadmap','roadmap'),node('span','Week '+t.week));
 bar.className+=' sticky';
 if(i)bar.append(link('Previous',sessions[i-1].id));
 if(i<167)bar.append(link('Next',sessions[i+1].id));
 bar.append(button('Focus',()=>shell.classList.toggle('focus')),button(studio.stars?.[t.id]?'Unbookmark':'Bookmark',e=>{
  patch('stars',t.id,!studio.stars?.[t.id]);e.currentTarget.textContent=studio.stars[t.id]?'Unbookmark':'Bookmark'
 }));
 const course=check(t,()=>{}),panel=course.querySelector('section');
 panel.hidden=false;
 course.querySelector('[aria-controls]').setAttribute('aria-expanded','true');
 view.append(bar,course);
 for(const [label,selector] of [['Start','.entry-skills'],['Example','.worked'],['Practice','.concept'],['Recall','.lesson:last-of-type']]){
  const target=label==='Recall'?[...panel.querySelectorAll('.lesson')].pop():panel.querySelector(selector);
  if(target)bar.append(button(label,()=>target.scrollIntoView({block:'start'})));
 }
 view.append(field('Notes · '+t.id,studio.notes?.[t.id],v=>patch('notes',t.id,v),true));
 for(const f of extras)f(t);
}
function searchAll(){
 activeLesson=null;const query=find.value.trim().toLowerCase();view.replaceChildren(node('h1','Search results'));
 const results=[];
 function add(text,element){if(String(text).toLowerCase().includes(query))results.push(element)}
 sessions.forEach((t,i)=>add([t.task,t.steps,lessonPlan[i][2],program.cases[i],studio.notes?.[t.id],t.id,titles[t.lab]],link(t.task,t.id)));
 for(const [k,t] of Object.entries(conceptsById))add(JSON.stringify(t),conceptLink(k));
 for(const k of Object.keys(data))add(data[k],link(k,'legacy/'+k));
 for(const f of searchProviders)f(add);
 view.append(node('p',results.length+' matches'),...results.map(x=>row(x)));
}
function library(keys){
 for(const k of keys){const t=conceptsById[k];view.append(row(conceptLink(k),node('span',t.definition)))}
}
route('today','Today',today);
route('roadmap','Roadmap',roadmap);
route('graph','Knowledge Graph',()=>{view.append(button('Open graph',()=>graphList()));graphList()});
route('foundations','Foundations',()=>{view.append(link('Seven original foundation films','legacy/foundations'));library(program.order.filter(k=>conceptsById[k].difficulty<=2))});
route('library','Concept Library',()=>library(program.order));
route('projects','Projects',()=>{for(const [i,name] of titles.entries())view.append(row(link(name,'session-'+(i*24+1)),link(i===6?'Certification':'Release criteria',i===6?'legacy/credentials':'legacy/projects')))});
route('revision','Revision',()=>{view.append(link('Original spaced reviews','legacy/insights'));library([...revision])});
route('notes','Notes and Bookmarks',()=>{for(const t of sessions)if(studio.notes?.[t.id]||studio.stars?.[t.id])view.append(row(link(t.task,t.id),node('p',studio.notes?.[t.id])));if(view.children.length===1)view.append(node('p','Bookmark a lesson or write a note to collect it here.'))});
route('settings','Settings',()=>view.append(row(button('Toggle theme',()=>{put('dark',!studio.dark);shell.classList.toggle('night',!!studio.dark)}),link('Backup, restore and GitHub checks','legacy/daily'))));
function start(){
 const menu=button('☰',()=>shell.classList.toggle('menu'));menu.setAttribute('aria-label','Toggle navigation');
 const disk=node('small');disk.id='disk';disk.setAttribute('role','status');
 stage.append(row(menu,find,disk),view);
 rail.append(node('strong','AI Research Lab'),node('small','Principal AI Scientist'));
 for(const k of ['today','roadmap','graph','foundations','library','labs','papers','projects','revision','assess','career','notes','settings']){
  if(names[k])rail.append(link(names[k],k));
 }
 rail.append(link('Original schedule','legacy/daily'));
 shell.append(rail,stage);document.body.prepend(shell);
 original.prepend(link('← Today','today'));
 shell.classList.toggle('night',!!studio.dark);
 find.oninput=()=>{if(find.value)searchAll();else{paint();find.focus()}};
 shell.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a&&find.value&&a.hash===location.hash){e.preventDefault();paint()}
 });
 addEventListener('hashchange',paint);
 document.addEventListener('click',e=>{if(activeLesson&&e.target.closest('a'))remember()},true);
 addEventListener('keydown',e=>{
  if(graphDialog.open||original.hidden===false)return;
  if((e.ctrlKey||e.metaKey)&&e.key==='k'){e.preventDefault();find.focus();return}
  if(e.target.matches('input,textarea,select'))return;
  if(e.key==='/'){e.preventDefault();find.focus()}
  const i=sessions.findIndex(t=>location.hash==='#'+t.id);
  if(i>=0&&['[',']'].includes(e.key)){const t=sessions[i+(e.key==='['?-1:1)];if(t)go(t.id)}
 });
 paint();
}
let activeLesson=null;
function remember(){if(activeLesson&&!graphDialog.open){put('resume',activeLesson);patch('offsets',activeLesson,scrollY)}}
let scrollTimer;
addEventListener('scroll',()=>{clearTimeout(scrollTimer);if(activeLesson)scrollTimer=setTimeout(remember,200)});
addEventListener('pagehide',remember);
function paint(){
 clearTimeout(scrollTimer);
 const [key,sub]=location.hash.slice(1).split('/');
 activeLesson=null;find.value='';shell.classList.remove('menu','focus');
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
 rail.querySelectorAll('a').forEach(a=>a.classList.toggle('here',a.hash==='#'+(key||'today')));
 view.append(node('h1',t?t.task:names[key]||'Today'));
 if(t){lesson(t);put('resume',key)}
 else if(key==='concept'&&conceptsById[sub]){library([sub]);conceptPage(sub)}
 else (Object.hasOwn(routes,key)?routes[key]:today)();
 const offset=t?studio.offsets?.[t.id]||0:0;
 scrollTo(0,offset);
 if(t)activeLesson=t.id;
 if(!graphDialog.open)view.focus({preventScroll:true});
}
