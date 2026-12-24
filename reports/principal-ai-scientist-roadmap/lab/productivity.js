const strategies=['First principles','Socratic questioning','Derive every step','Numerical walkthrough','Debug my understanding','Code review','Paper discussion','Mock interview','Challenge assumptions','Test mastery'];
function tutorPanel(c,ground){
 const body=node('div'),area=node('textarea'),mode=choose('Tutor mode',strategies,strategies[0],update);
 area.rows=9;area.setAttribute('aria-label',ground?'NotebookLM prompt':'Tutor prompt');
 const focus=c.film?c.name:c.qa[0][0];
 const source=readingLibrary[c.ref][0];
 const practice=c.film?c.exercise:sessions[c.i].steps[2];
 if(!c.film)mode.value=['Numerical walkthrough','Debug my understanding','Code review','Challenge assumptions','Numerical walkthrough','Paper discussion','Mock interview'][sessions[c.i].lab];
 function update(){
  const t=sessions.find(t=>t.id===c.id),keys=t?needs(t.id):[];
  const weak=keys.filter(k=>!skillKnown(k)).map(k=>conceptsById[k].name);
  const scores=keys.filter(k=>studio.scores?.[k]).map(k=>k+' '+levels[studio.scores[k].level]);
  const errors=keys.filter(k=>studio.scores?.[k]?.errors).map(k=>k+' × '+studio.scores[k].errors);
  if(studio.predictions?.[c.id]?.correct===false)errors.push('session prediction missed');
  area.value=[
   'Tutor a Staff Data Scientist preparing for Principal AI Scientist. '+mode.value+'.',
   'Topic: '+c.topic+'. Objective: '+c.goal+' Focus: '+c.focus+'. Project: '+(t?titles[t.lab]:'Neural network foundations')+'.',
   'Study block: '+(studio.minutes||75)+' minutes. Keep this exchange under 10 minutes.',
   'Unchecked prerequisites: '+(weak.join(', ')||'none recorded')+'. Tested skills: '+(scores.join(', ')||'none')+'. Prior mistakes by topic: '+(errors.join(', ')||'none recorded')+'.',
   'Self-rating: '+(labels[mastery[c.id]?.level]||'unrated')+'. Use public or synthetic examples. Ask one question at a time. Wait for my prediction before hints.',
   ground?'Use only my imported sources. Find a passage in '+source+' about '+sections[c.ref]+'. Compare it to the video on '+c.focus+'. Cite both or identify missing evidence. Ask me to apply the evidence to this task. '+practice:
    'Start by asking me this question. '+focus+' Wait for my answer. Then change one assumption in this example. '+c.example+' Assess whether my answer meets this criterion. '+practice,
   c.url,'https://'+readingLibrary[c.ref][1]
  ].join('\n');
 }
 update();
 body.append(node('p','Review and remove anything private before copying. Changing mode regenerates this draft. Nothing is sent automatically.'),mode,area,
  button(ground?'Copy NotebookLM prompt':'Copy AI Tutor prompt',async e=>{
   const b=e.currentTarget;
   try{await navigator.clipboard.writeText(area.value);b.textContent='Copied'}
   catch{area.select();b.textContent='Selected · use Ctrl/Cmd+C'}
  }));
 if(ground)body.append(resourceLink('Open NotebookLM','https://notebooklm.google.com/'),node('p','Import '+source+' and the linked video. Check which source supports your answer to “'+focus+'”'));
 else body.append(node('p','Paste into your chosen tutor only after review.'));
 const detail=spoiler(ground?'NotebookLM · '+sections[c.ref]:'AI Tutor · '+focus,body);
 let edited=false;area.oninput=()=>edited=true;detail.ontoggle=()=>{if(detail.open&&!edited)update()};
 return detail;
}
function markdown(){
 const lines=['# Research journal',isoDay()];
 for(const name of ['notes','stars','annotations','journal','memos','actions','evidence','reflection','plans','placement','scores','labChecks','predictions','history']){
  lines.push('','## '+name);
  for(const [key,value] of Object.entries(studio[name]||{})){
   if(value)lines.push('','### '+key,'',typeof value==='string'?value:JSON.stringify(value,null,2));
  }
 }
 return lines.join('\n');
}
function exportText(name,text){
 const a=node('a');a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));a.download=name;a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
const baseSettings=routes.settings;
routes.settings=()=>{
 baseSettings();
 view.append(node('h2','Local data'),node('p','Keep backups private. JSON includes all saved study records. Markdown contains readable notes and evidence. GitHub status is refreshed separately.'),
  row(button('Export JSON',()=>el('export').click()),button('Restore JSON',()=>el('import').click()),
   button('Export Markdown',()=>exportText('research-journal.md',markdown()))),
  node('p','Offline · keep index.html and the lab folder together and open index.html locally. Use JSON to move between origins. File storage varies by browser. External links and GitHub checks require internet.'),
  node('p','Keys · / or Ctrl/Cmd+K to search. [ and ] move between lessons. Escape closes a detour.'));
};
const notesBase=routes.notes;
routes.notes=()=>{
 notesBase();
 view.append(node('h2','Saved highlights and journal'));
 for(const [id,v] of Object.entries(studio.annotations||{}))if(v)view.append(row(link(id,id),node('p',v)));
 for(const [k,v] of Object.entries(studio.journal||{}))if(v)view.append(row(link(k,'paper/'+k.split('/')[0]),node('p',v)));
 view.append(node('h2','Recent lessons'));
 for(const id of studio.history||[])view.append(row(link(id,id)));
};
extras.push(t=>{
 const wrap=field('Highlights and annotations',studio.annotations?.[t.id],v=>patch('annotations',t.id,v),true);
 const input=wrap.querySelector('textarea');
 view.append(button('Highlight selected passage',()=>{
  const text=getSelection().toString().trim();
  if(text){input.value+=(input.value?'\n':'')+text;input.oninput()}
  input.focus();
 }),wrap);
 studio.history=[t.id,...(studio.history||[]).filter(x=>x!==t.id)].slice(0,168);
});
searchProviders.push(add=>{
 for(const [k,v] of Object.entries(studio.journal||{}))add(v,link(k,'paper/'+k.split('/')[0]));
 for(const [k,v] of Object.entries(studio.annotations||{}))add(v,link('Annotation · '+k,k));
 for(const [k,v] of Object.entries(studio.evidence||{}))add([k,v.artifact,v.review],link('Evidence · '+k,'career'));
 for(const [k,v] of Object.entries(studio.reflection||{}))add(v,link('Reflection · '+k,'revision'));
});
const revisionPage=routes.revision;
routes.revision=()=>{
 revisionPage();
 view.append(node('h2','Skill diagnostics'),node('p',dueSkills().length+' due · '+revision.size+' queued · '+Object.values(studio.scores||{}).reduce((s,r)=>s+r.errors,0)+' prior misses'));
 for(const k of revision){
  const t=conceptsById[k];
  view.append(spoiler('Flashcard · '+t.name,node('p',t.definition+'. '+t.outcome)));
 }
 const day=isoDay(),weekDate=new Date(day+'T12:00:00Z');
 weekDate.setUTCDate(weekDate.getUTCDate()-(weekDate.getUTCDay()+6)%7);
 const week=weekDate.toISOString().slice(0,10);
 view.append(field('Today · next action',studio.plans?.[day],v=>patch('plans',day,v)),
  field('Week of '+week+' · priorities within five hours',studio.plans?.['week'+week],v=>patch('plans','week'+week,v),true),
  field('Reflection · what changed your mind?',studio.reflection?.[day],v=>patch('reflection',day,v),true));
};
