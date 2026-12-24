// A placement pass changes the study queue only. Evidence and GitHub results stay separate.
function placed(t){return studio.placement?.[t.id]===true&&!complete(t)}
function nextTask(){return sessions.find(t=>!complete(t)&&!placed(t))}
function choices(correct,others){
 const order=others.slice();
 order.splice(Math.floor(Math.random()*(order.length+1)),0,correct);
 const select=node('select');
 select.add(new Option('Choose an answer',''));
 for(const text of order)select.add(new Option(text,text));
 return select;
}
function skillDiagnostic(k,box){
 if(bank[k]){quiz(k,box);return}
 const topic=conceptsById[k];
 const candidates=program.order.filter(x=>x!==k&&conceptsById[x].domain===topic.domain);
 for(const x of program.order)if(candidates.length<2&&x!==k&&!candidates.includes(x))candidates.push(x);
 const peers=candidates.slice(0,2).map(x=>conceptsById[x]);
 const select=choices(topic.outcome,peers.map(t=>t.outcome));
 select.setAttribute('aria-label','Application of '+topic.name);
 const feedback=node('p');feedback.setAttribute('role','status');
 box.append(node('p','Which task directly tests '+topic.name+'?'),select,button('Check application',e=>{
  if(!select.value){feedback.textContent='Choose an application first.';return}
  const pass=select.value===topic.outcome;
  feedback.textContent=pass?'Correct. Application recognized. Skip the refresher or try the full exercise.':'Review the definition and try again. '+topic.definition;
  if(pass){
   e.currentTarget.disabled=true;
   if(!studio.scores?.[k]&&!covered(k))patch('scores',k,assessResult(null,true,2,false,isoDay()));
   if(!skillKnown(k))feedback.append(button('Skip refresher',()=>{
    patch('override',k,'skip');
    feedback.textContent='Skipped for planning. You can undo this under session prerequisites.';
   }));
  }
 }),feedback);
}
function placementOptions(answer,others){
 const options=others.slice();
 options.splice(Math.floor(Math.random()*3),0,answer);
 const group=partOfPage('placementOptions');
 group.setAttribute('role','radiogroup');group.setAttribute('aria-label','Placement reasoning');
 const name='reason-'+Math.random();
 for(const text of options){
  const label=node('label'),radio=node('input');
  radio.type='radio';radio.name=name;radio.value=text;
  label.append(radio,node('span',text));group.append(label);
 }
 return group;
}
function placement(t){
 const i=idx(t),box=partOfPage('placement');
 if(complete(t))return box;
 if(placed(t)){
  box.append(node('strong','Skipped after diagnostic · no project credit'),button('Restore to study queue',()=>{
   patch('placement',t.id,false);paint();
  }));
  return box;
 }
 const [question,answer]=transferCards[i], [problem,,value,reason]=program.cases[i];
 const start=Math.floor(i/3)*3;
 const alternatives=transferCards.slice(start,start+3).filter((_,j)=>j!==i-start).map(x=>x[1]);
 const selection=placementOptions(answer,alternatives),input=node('input'),reply=node('p');
 input.inputMode='decimal';input.setAttribute('aria-label','Placement calculation');
 selection.setAttribute('aria-label','Placement reasoning');
 reply.setAttribute('role','status');
 const form=partOfPage('placementForm',node('p','Answer both without hints to skip this study block. Skipping never awards project, test or certification credit.'),
   node('b',question),selection,node('b',problem),input);
 const check=button('Score diagnostic',()=>{
  const selected=selection.querySelector('input:checked');
  if(!selected||!input.value.trim()){reply.textContent='Answer both questions first.';return}
  const logic=selected.value===answer,math=checkNumeric(input.value,value);
  if(!logic||!math){
   reply.textContent=Number(logic)+Number(math)+'/2 · '+(!logic?'Revisit the reasoning. '+t.steps[0]:'Check the calculation. '+reason);
   return;
  }
  check.disabled=input.disabled=true;
  selection.querySelectorAll('input').forEach(x=>x.disabled=true);
  reply.textContent='2/2 · Ready to skip. You can restore this session from Roadmap.';
  form.append(button('Skip and continue',()=>{
   patch('placement',t.id,true);
   const target=sessions.slice(i+1).find(s=>!complete(s)&&!placed(s));
   location.hash=target?.id||'today';
  }));
 });
 form.append(check,reply);
 box.append(spoiler('Already know this? Take the two-part diagnostic',form));
 return box;
}
