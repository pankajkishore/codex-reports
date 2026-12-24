function toolWidget(tool){
 const [name,n,label,example,,description]=tool;
 const root=node('div'),data=node('input'),guess=node('input'),result=node('div'),feedback=node('p');
 data.value=example;data.setAttribute('aria-label',label);guess.setAttribute('aria-label','Prediction for '+name);
 result.setAttribute('role','status');feedback.setAttribute('role','status');
 let revealed=false;
 function render(){
  feedback.textContent='';result.replaceChildren();
  try{
   const [answer,steps,weights]=calculate(tool,data.value);
   if(!revealed){result.textContent='Valid inputs. Enter your prediction to reveal the steps.';return}
   result.append(node('p',steps),node('strong','Result · '+Number(answer.toPrecision(8))));
   if(weights){
    const table=node('table');table.setAttribute('aria-label','Attention weights');
    weights.forEach((v,i)=>{
     if(i%2===0)table.insertRow();
     const cell=table.rows[table.rows.length-1].insertCell();
     cell.textContent=v.toFixed(4);cell.style.cssText='padding:12px;color:#171126;background:rgba(112,65,227,'+(.12+.45*v)+')';
    });table.style.background='white';result.append(table);
   }
  }catch(e){result.textContent=e.message}
 }
 data.oninput=render;
 const reveal=button('Check and reveal',()=>{
  if(!guess.value.trim()||!Number.isFinite(+guess.value)){feedback.textContent='Predict a number first.';return}
  const first=!revealed;revealed=true;render();
  try{
   const ok=Math.abs(+guess.value-calculate(tool,data.value)[0])<1e-4;
   feedback.textContent=ok?'Prediction matches. Change an input and explain why.':'Compare each step with your prediction. Reset for another attempt.';
   if(first)patch('labChecks',name,{ok,day:isoDay(),input:data.value});
  }catch{revealed=false}
 });
 root.append(link('Lesson '+n,'session-'+n),node('p','Simulation · '+description),node('p',label),data,
  node('p','Prediction · tolerance 0.0001'),guess,reveal,button('Reset',()=>{data.value=example;guess.value='';revealed=false;render()}),result,feedback);
 render();return spoiler(name,root);
}
route('labs','Interactive Labs',()=>{
 function category(tool){
  const i=toolsList.indexOf(tool);
  if(i<7)return 'Foundations';
  if(i<12)return 'Transformers';
  if(i<17)return 'Training and systems';
  return 'Applications and research';
 }
 catalog(toolsList,category,toolWidget,'simulations');
});
extras.push(t=>{
 const relevant=toolsList.filter(x=>x[1]===idx(t)+1);
 if(relevant.length){
  const simulations=partOfPage('simulations',node('h2','Practice with a simulation'),...relevant.map(toolWidget));
  view.querySelector('.worked').after(simulations);
 }
});
