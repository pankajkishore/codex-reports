const levels=['Unfamiliar','Recognize','Explain','Derive','Implement','Evaluate and defend','Extend through research'];
const evidenceRules=['No evidence','Identify the correct result','Explain a changed case and check the answer','Derive with dimensions and assumptions','Pass tests on novel inputs','Defend a trade-off against a baseline','Replicate and extend a result under review'];
const bank={
 matmul:['Multiply [1, 2] by the column [3, 4]. What scalar results?',11,'Multiply matching entries, then add.','1 × 3 + 2 × 4','Change the row to [3, 1]. Same column. Result?',13],
 testing:['A sum function starts at 1 instead of 0. What wrong result does it return on an empty list?',1,'No loop iterations run.','Only the initializer remains.','With the same bug, predict the output for [2, 3].',6],
 leak:['Four test rows share templates with training. How many can be counted as independent unseen templates?',0,'Inspect provenance.','Exclude every overlapping template.','Out of 10 rows, 3 overlap. How many remain?',7],
 backprop:['For y = (2x)² at x = 1, what is dy/dx?',8,'Expand the square.','Differentiate 4x².','Evaluate the same derivative at x = 2.',16],
 attention:['Two equal logits weight scalar values 2 and 8. Output?',5,'Equal logits give equal weights.','Average the two values.','What if the second value is masked?',2],
 lora:['How many rank-one adapter weights for a 3 by 5 matrix?',8,'Two thin matrices.','Add input and output widths.','Double the rank. How many now?',16],
 search:['Retrieve three of five relevant documents. Recall?',.6,'Recall uses all relevant documents.','Divide hits by five.','Return four of eight relevant documents. Recall?',.5],
 cache:['One layer, 2 tokens, width 4, one byte per value. KV bytes?',16,'Cache two arrays.','Multiply 2 × 2 × 4.','Double the number of layers. Total bytes?',32],
 robust:['Of 10 original successes, 2 fail after a harmless permutation. Retained fraction?',.8,'Count stable outputs.','Divide remaining successes by ten.','Three of ten fail. Retained fraction?',.7],
 ablation:['Removing retrieval drops accuracy from 0.9 to 0.7. Absolute drop?',.2,'Hold the evaluation split fixed.','Subtract the ablated result.','Now 0.8 falls to 0.5. Drop?',.3],
 buy:['Build costs 600 upfront and saves 100 per month. Months to break even?',6,'Assume constant savings.','Divide cost by monthly savings.','Savings fall to 50. Months now?',12],
 google:['A model catches 9 of 12 true positives. Recall?',.75,'Use actual positives.','Divide 9 by 12.','It catches 8 of 10. Recall?',.8]
};
function assessResult(old,ok,confidence,transfer,day){
 const streak=ok?(old?.streak||0)+1:0;
 const level=ok?Math.max(old?.level||0,transfer&&old?.first?2:1):0;
 const wait=ok?[1,3,7,14,30][Math.min(streak,4)]:1;
 const date=new Date(day+'T12:00:00Z');date.setUTCDate(date.getUTCDate()+wait);
 return {level,confidence,streak,first:ok&&!transfer,day,due:date.toISOString().slice(0,10),
  errors:(old?.errors||0)+Number(!ok),action:!ok?(confidence>2?'refresh':'learn'):!transfer?'practice':confidence<2?'refresh':streak>=3?'deepen':'skip'};
}
function checkNumeric(value,expected){return String(value).trim()!==''&&Number.isFinite(Number(value))&&Math.abs(Number(value)-expected)<=1e-6}
function covered(k){
 return sessions.some(t=>complete(t)&&(conceptsById[k].anchor===t.id||program.skills[idx(t)].split(' ').includes(k)));
}
function skillKnown(k){
 const mode=studio.override?.[k];
 if(mode==='skip')return true;
 if(['refresh','learn','practice'].includes(mode))return false;
 return declarations.has(k)||(studio.scores?.[k]?studio.scores[k].level>=2:covered(k));
}
function recoverWeeks(n){return Array.from({length:Math.min(60,Math.max(0,Math.floor(n)))},(_,i)=>'Week +'+(i+1)+' · 15 review + 60 study + 60 practice + 150 project + 15 buffer = 300 min')}
function quiz(k,box){
 const q=bank[k],previous=studio.scores?.[k],second=!!previous?.first;
 const transferHints={matmul:'Use 3 × 3 and 1 × 4.',testing:'Start with one before adding both inputs.',leak:'Remove the three contaminated rows.',backprop:'Substitute 2 into 8x.',attention:'Only the first value remains.',lora:'Multiply the sum of widths by two.',search:'Divide four by eight.',cache:'Each layer requires its own cache.',robust:'Subtract three failures from ten.',ablation:'Use the new baseline of 0.8.',buy:'Divide 600 by the new savings.',google:'Use 10 as the denominator.'};
 const explanation=second?transferHints[k]:q[3];
 const wrap=node('div'),input=node('input'),reply=node('p');
 let confidence=2,hints=0;
 input.inputMode='decimal';input.setAttribute('aria-label','Diagnostic answer');
 reply.setAttribute('role','status');
 const submit=button('Check skill',()=>{
  if(!input.value.trim()){reply.textContent='Enter a prediction first.';return}
  const ok=checkNumeric(input.value,q[second?5:1]);
  const r=assessResult(previous,ok,confidence,second,isoDay());
  if(hints){r.level=Math.min(r.level,1);r.first=false;r.action='practice'}
  r.lastQuestion=q[second?4:0];
  if(!ok){r.mistake=r.lastQuestion;revision.add(k);declarations.delete(k)}
  else if(r.level>=2)revision.delete(k);
  else if(previous?.mistake)r.mistake=previous.mistake;
  patch('scores',k,r);persistSkills();
  reply.textContent=(ok?'Correct. ':'Try again. '+explanation+' ')+levels[r.level]+' · '+r.action+' · review '+r.due;
  submit.disabled=true;
  wrap.append(button(ok?'Next check':'Reassess',()=>{wrap.remove();quiz(k,box)}));
  if(!ok)wrap.append(node('p',conceptsById[k].definition),button('Review prerequisites',()=>graphList(needs(k))));
 });
 const hint=button('Hint',()=>{reply.textContent=hints++?explanation:q[2];if(hints===2)hint.disabled=true});
 wrap.append(node('h3',conceptsById[k].name),node('p',q[second?4:0]),input,
  node('span',' Confidence '),choose('Confidence',['1','2','3','4'],'2',v=>confidence=+v),hint,submit,reply);
 box.append(wrap);
}
function persistSkills(){studio.declared=[...declarations];studio.queue=[...revision];persist()}
function loadSkills(){
 declarations.clear();revision.clear();
 for(const k of studio.declared||[])if(Object.hasOwn(conceptsById,k))declarations.add(k);
 for(const k of studio.queue||[])if(Object.hasOwn(conceptsById,k))revision.add(k);
}
loadSkills();
function recommendations(){
 const list=Object.keys(bank);
 return list.sort((a,b)=>(studio.scores?.[a]?.due||'') .localeCompare(studio.scores?.[b]?.due||''));
}
function diagnosticPage(){
 const next=nextTask();
 if(next)view.append(node('h2','Placement · '+next.task),placement(next));
 const out=node('div');
 let set=recommendations();
 function run(n){
  out.replaceChildren();
  for(const k of set.slice(0,n)){
   const box=node('article'),r=studio.scores?.[k];
   quiz(k,box);
   box.append(node('p',r?levels[r.level]+' · '+r.action+' after '+r.streak+' consecutive successes · '+r.errors+' errors':'No tested evidence yet'),
    choose('Override '+k,['auto','skip','refresh','learn','practice','deepen'],studio.override?.[k]||'auto',v=>patch('override',k,v)),conceptLink(k));
   out.append(box);
  }
 }
 const rules=node('div');levels.forEach((v,i)=>rules.append(node('p',i+' · '+v+' — '+evidenceRules[i])));
 view.append(node('p','Check each domain. Confidence runs from 1 (guess) to 4 (certain). Overrides change the plan only. Two short numerical checks can support a skip, never a research claim.'),
  spoiler('Evidence levels',rules),row(button('Weekly mix',()=>run(3)),button('Monthly cumulative',()=>run(set.length))),out);
 run(set.length);
}
route('assess','Assessments',diagnosticPage);
function dueSkills(){return recommendations().filter(k=>studio.scores?.[k]?.due<=isoDay())}
const revisionBase=routes.revision;
routes.revision=()=>{
 revisionBase();
 for(const k of dueSkills())quiz(k,view);
 view.append(node('h2','Recover missed weeks'),field('Weeks missed',studio.missed||0,v=>{put('missed',Math.min(60,Math.max(0,Math.floor(Number(v)||0))));render()}));
 const plan=node('div');
 function render(){plan.replaceChildren(node('p','Shift later milestones by one week per missed block. Do not stack work.'),...recoverWeeks(studio.missed).map(x=>node('p',x)))}
 view.append(plan);render();
};
todayHooks.push(x=>{
 const keys=needs(x.id),k=dueSkills()[0]||keys.find(z=>bank[z]&&!skillKnown(z))||keys.find(z=>!skillKnown(z));
 if(!k)return;
 const action=studio.override?.[k],score=studio.scores?.[k];
 view.append(row(conceptLink(k),node('span',action&&action!=='auto'?'Override · '+action:score?.due<=isoDay()?'Due for recall':(studio.minutes||75)<=15?'Start with a five-minute refresher':score?.action||'Check this entry skill first'),link('Assess','assess')));
});
// Restricted learner expression, never evaluated as JavaScript.
function dotExercise(){
 const input=node('input'),status=node('p');
 input.setAttribute('aria-label','Dot product expression');
 status.setAttribute('role','status');
 const check=button('Run three tests',()=>{
  const terms=input.value.replace(/\s/g,'').split('+');
  const tests=[[[1,2],[3,4]],[[0,-1],[2,3]],[[5,0],[0,4]]];
  if(terms.some(x=>!/^a\[[01]\]\*b\[[01]\]$/.test(x))){status.textContent='Use a[i]*b[j] terms joined by +, with indices 0 or 1.';return}
  for(const [a,b] of tests){
   const y=terms.reduce((s,x)=>s+a[+x[2]]*b[+x[7]],0);
   if(y!==a[0]*b[0]+a[1]*b[1]){status.textContent='Failed on ['+a+'] and ['+b+']. Pair matching indices.';return}
  }
  status.textContent='Three fixture tests passed. Explain the contraction before using it in a matrix.';
  put('dotPass',isoDay());
 });
 view.append(node('h2','Debug a dot product'),node('p','For two length-two arrays, fix a[0]*b[1]+a[1]*b[0]. Only indexed products and addition are accepted.'),input,check,status);
}
const diagnostics=routes.assess;
routes.assess=()=>{dotExercise();diagnostics()};
