const conceptsById=program.topics;
const button=(text,run)=>{
  const b=node('button',text);
  b.type='button';
  b.onclick=run;
  return b;
};
const graphDialog=node('dialog');
graphDialog.setAttribute('aria-label','Knowledge graph');
document.body.append(graphDialog);
const declarations=new Set(), revision=new Set(), detours=[];
function needs(id){
  const keys=new Set();
  function add(k){
    if(keys.has(k))return;
    conceptsById[k].required.forEach(add);
    keys.add(k);
  }
  program.edges[id].filter(k=>conceptsById[k]).forEach(add);
  return [...keys];
}
function levelText(k){
  if(studio.override?.[k]==='skip')return 'Skipped';
  return studio.scores?.[k]?.level?levels[studio.scores[k].level]+' · tested':declarations.has(k)?'Familiar · self-report':covered(k)?'Covered in session':'Unchecked';
}
function readiness(id){
  const area=node('div');
  const update=()=>{
    const keys=needs(id);
    const counter=node('strong');
    const recount=()=>counter.textContent=keys.filter(k=>!skillKnown(k)).length+' of '+keys.length+' skills unchecked';
    recount();
    area.replaceChildren(counter);
    for(const k of program.edges[id].filter(k=>conceptsById[k]))area.append(conceptLink(k));
    area.append(button('Check prerequisite chain',()=>graphList(keys)));
    const checks=node('div');
    for(const k of keys){
      const t=conceptsById[k],box=node('div');
      skillDiagnostic(k,box);
      box.append(spoiler('Full exercise',node('p',t.criteria)));
      const skipped=studio.override?.[k]==='skip';
      box.append(button(skipped?'Undo skip':'Skip · already familiar',()=>{
        patch('override',k,skipped?'auto':'skip');update();
      }));
      const item=spoiler(t.name+' · '+(skipped?'Skipped':levelText(k)),box);
      box.addEventListener('click',()=>{
        recount();
        item.querySelector('summary').textContent=t.name+' · '+(skipped?'Skipped':levelText(k));
      });
      checks.append(item);
    }
    area.append(spoiler('Diagnose or skip prerequisites · '+keys.filter(covered).length+' covered by completed sessions',checks));
    const list=node('div');
    const direct=program.edges[id].filter(k=>conceptsById[k]);
    const applications=program.order.filter(k=>conceptsById[k].anchor===id&&conceptsById[k].primary.practice);
    for(const k of new Set([...direct,...applications]))list.append(primaryReading(k));
    area.append(spoiler('Skill readings',list));
  };
  update();
  area.refreshSkills=update;area.className='entry-skills';
  return area;
}
function conceptLink(k){
  return button(conceptsById[k].name,()=>conceptPage(k));
}
// Retain live controls and scroll offsets at each nesting level.
function frame(title){
  if(graphDialog.open){
    detours.push({children:[...graphDialog.childNodes],top:graphDialog.scrollTop,focus:document.activeElement});
  }else{
    graphDialog.showModal();
  }
  const close=button(detours.length?'Back one step':activeLesson?'Return to lesson':'Close',backStep);
  graphDialog.replaceChildren(close,node('h2',title));
  graphDialog.scrollTop=0;
  close.focus({preventScroll:true});
  return graphDialog;
}
function backStep(){
  const last=detours.pop();
  if(!last){graphDialog.close();return}
  graphDialog.replaceChildren(...last.children);
  last.focus.focus({preventScroll:true});
  graphDialog.scrollTop=last.top;
}
graphDialog.onclose=()=>document.querySelectorAll('.entry-skills').forEach(x=>x.refreshSkills());
graphDialog.oncancel=e=>{e.preventDefault();backStep()};
function exampleTitle(t){return sessions[+t.anchor.slice(8)-1].task}
function conceptPage(k){
  const t=conceptsById[k], box=frame(t.name);
  box.append(node('p',resourceSummary(k)),primaryLink(k),node('p',t.primary.section),
    node('p',t.domain+' · '+t.kind+' · '+t.proficiency),
    node('p',t.definition+'. '+t.importance));
  function links(label,keys){
    if(!keys.length)return;
    const row=node('div');
    row.append(node('strong',label+' '),...keys.map(conceptLink));
    box.append(row);
  }
  if(t.root)box.append(node('b','Root · no prior topic'));
  const jump=link('Practice in session '+t.anchor.slice(8)+' · '+exampleTitle(t),t.anchor);
  jump.onclick=()=>{detours.length=0;graphDialog.close()};
  box.append(jump);
  links('Required',t.required);
  links('Helpful',t.recommended);
  const quick=node('div');
  quick.append(node('p',t.definition+'. In two minutes sketch an example. Spend three minutes on this check. '+t.outcome+'.'));
  if(k==='matmul')quick.append(node('p','For [2, 3] times the column [4, 1], align the two inner entries. Sum 2 × 4 + 3 × 1 = 11. The outer dimensions give a 1 × 1 answer.'));
  if(k==='attention')quick.append(node('p','With two equal scores and values 2 and 6, both weights are ½. Output = ½ × 2 + ½ × 6 = 4.'));
  const deep=node('div');
  deep.append(node('p',t.criteria));
  deep.append(primaryReading(k));
  const example=sessions[+t.anchor.slice(8)-1];
  deep.append(node('p','Project context · '+example.task),...example.steps.map(x=>node('p',x)));
  box.append(spoiler('Five-minute refresher',quick),spoiler('Deep study',deep),
    spoiler('Self-test · '+t.diagnostic,node('p',t.criteria)),
    button(declarations.has(k)?'Withdraw familiarity':'Declare prior knowledge',e=>{
      if(declarations.has(k))declarations.delete(k);else declarations.add(k);
      persistSkills();e.currentTarget.textContent=declarations.has(k)?'Withdraw familiarity':'Declare prior knowledge';
    }),button(revision.has(k)?'Remove from revision':'Queue for revision',e=>{
      if(revision.has(k))revision.delete(k);else revision.add(k);
      persistSkills();e.currentTarget.textContent=revision.has(k)?'Remove from revision':'Queue for revision';
    }));
  skillDiagnostic(k,box);
  links('Unlocks',t.unlocks);
  links('Related',t.related);
}
function graphList(keys=program.order){
  const box=frame('Knowledge Graph'),search=node('input'),domain=node('select'),filter=node('select'),results=node('div');
  search.type='search';search.placeholder='Search concepts';
  search.setAttribute('aria-label',search.placeholder);
  domain.setAttribute('aria-label','Discipline');filter.setAttribute('aria-label','Readiness');
  for(const d of new Set(['All domains',...keys.map(k=>conceptsById[k].domain)]))domain.add(new Option(d));
  for(const f of ['All skills','Unchecked','Familiar','Revision','Roots'])filter.add(new Option(f));
  let zoom=1,tree=true;
  function refresh(){
    results.replaceChildren();
    const visible=keys.filter(k=>{
      const t=conceptsById[k];
      return (!domain.selectedIndex||domain.value===t.domain)&&
        [true,!skillKnown(k),skillKnown(k),revision.has(k),t.root][filter.selectedIndex]&&
        (t.name+' '+t.definition).toLowerCase().includes(search.value.toLowerCase());
    });
    results.append(node('p',visible.length+' concepts · prerequisite → outcome'));
    for(const k of visible){
      const row=node('div'),t=conceptsById[k];
      row.className='edge';
      if(tree&&t.required.length){
        t.required.forEach((p,i)=>{if(i)row.append(' + ');row.append(conceptLink(p))});
        row.append(' → ');
      }
      const dest=conceptLink(k);
      dest.className='destination';
      row.append(dest,' '+levelText(k));
      results.append(row);
    }
  }
  search.oninput=domain.onchange=filter.onchange=refresh;
  const scale=n=>{zoom=Math.min(1.6,Math.max(.85,zoom+n));results.style.fontSize=zoom+'rem'};
  box.append(node('p','Read left to right. Each skill before the arrow supports the target. Use Unchecked to find gaps, then open a skill for a diagnostic or add it to Revision.'),search,domain,filter,button('Zoom in',()=>scale(.15)),button('Zoom out',()=>scale(-.15)),
    button('List view',e=>{tree=!tree;persistSkills();e.currentTarget.textContent=tree?'List view':'Graph view';refresh()}),results);
  refresh();
}
el('nav').append(button('Knowledge Graph',()=>graphList()));
function primaryReading(k){
  const t=conceptsById[k],a=t.primary,s=program.sources[a.url],row=node('div');
  row.append(resourceLink(s.title,a.url),node('p',a.section+' · '+a.minutes+' min · Free reading · '+a.status+' '+s.checked),
    node('p','Study until you can do this without looking back. '+t.outcome+'.'),
    node('p',a.rationale+' Difficulty '+t.difficulty+'/5. Entry skills · '+(t.required.map(x=>conceptsById[x].name).join(', ')||'none')));
  if(a.practice){
    row.prepend(node('h4',t.name));
    row.append(node('p','Practice · '+a.practice),spoiler('Check your reasoning',node('p',a.solution)));
  }
  const extra=t.ref&&'https://'+readingLibrary[t.ref][1];
  if(extra&&extra!==a.url)row.append(spoiler('Additional reading',reading(t.ref)));
  if(a.previousUrl&&a.previousUrl!==extra){
    const prior=program.sources[a.previousUrl];
    row.append(spoiler('Previous reference',resourceLink(prior.title,a.previousUrl)));
  }
  for(const url of t.otherReadings||[])if(url!==a.previousUrl&&url!==extra&&program.sources[url])row.append(spoiler('Earlier reference',resourceLink(program.sources[url].title,url)));
  return row;
}
