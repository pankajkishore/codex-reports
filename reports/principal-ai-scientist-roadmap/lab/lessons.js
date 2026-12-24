function worked(item){
  const i=Number(item.id.slice(8))-1;
  const [q,formula,answer,reason]=program.cases[i];
  const lead=i===1?'attention':program.skills[i].split(' ')[0];
  const t=conceptsById[lead];
  const panel=node('article'),attempt=node('input'),feedback=node('p');
  panel.className='worked';
  attempt.inputMode='decimal';
  attempt.setAttribute('aria-label','Your prediction for '+item.task);
  feedback.setAttribute('role','status');
  const solution=node('div');
  solution.append(node('p',formula.replaceAll('*',' × ').replaceAll('/',' ÷ ')+' ≈ '+answer),
    node('p',reason),node('pre','result = '+formula+'\nassert abs(result - ('+answer+')) < 1e-7'));
  const diagram=node('ol');
  for(const step of lessonPlan[i][2])diagram.append(node('li',step));
  panel.append(node('h3',item.task),node('p',item.label+' · '+titles[item.lab]),
    node('strong','Why this matters'),node('p',t.definition+'. '+item.steps[2]),conceptLink(lead),
    diagram,node('h3','Predict the result'),node('p',q),attempt,
    button('Check prediction',()=>{
      if(attempt.value.trim())patch('predictions',item.id,{correct:checkNumeric(attempt.value,answer),day:isoDay()});
      feedback.textContent=!attempt.value.trim()?'Enter a number.':Math.abs(Number(attempt.value)-answer)<1e-6?
        'Correct. '+reason:'Try again. '+reason;
    }),feedback,spoiler('Derivation and Python check',solution));
  if(i===1)panel.append(spoiler('Why divide by √d?',node('p','Q and K contain one row per token and d features per row. For independent centered unit-variance query and key entries, each product has variance 1. Summing d independent products gives variance d. Dividing by √d divides the variance by d, keeping logits on a comparable scale. Learned entries need not be independent. For d = 4, divide by 2. Apply row softmax to QKᵀ/√d, then multiply by V.')));
  if(i>=1&&i<=18)panel.append(spoiler('Causal attention · NumPy and PyTorch reference',node('pre',program.parity)));
  const [,method,warning]=program.methods[Math.floor(i/3)];
  const research=node('div');
  research.append(node('p',method),node('strong','Failure mode'),node('p',warning),node('p','Apply this check to your result. '+item.steps[2]));
  panel.append(spoiler('Research method and failure mode',research));
  panel.append(spoiler('Evidence and transfer',node('p',item.steps[1]+' Change one input in the example and predict the effect before running it. Defend your result against this risk. '+reason+' Evidence required · '+item.steps[2])),
    node('p','Next · '+(sessions[i+1]?.task||'Review your evidence and confirm credential status.')));
  return panel;
}
