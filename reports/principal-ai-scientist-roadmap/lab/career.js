const competencies=[
 ['Mathematical depth',2,'Derive the attention scale, then challenge independence.','Shape argument and counterexample','Research'],
 ['Machine learning',45,'Explain how leakage would bias paired comparisons.','Audited split and independent rerun','Research'],
 ['Deep learning',17,'Code a gradient test for a shared tensor.','Numerical tolerance and regression test','Research'],
 ['LLMs',41,'Discuss the DPO paper and propose a preference ablation.','Reference-adjusted loss and held-out result','Research'],
 ['AI systems',105,'Account for p95 regressions after batching.','Measured trace and capacity decision','Workplace'],
 ['Research independence',123,'Defend why the gap requires an experiment.','Novel hypothesis, control, replication and independent critique','Research'],
 ['Experimental rigor',93,'Explain the sampling unit in a paired bootstrap.','Uncertainty report and failure accounting','Research'],
 ['Communication',143,'Present methods to a critical research panel.','Defense recording or reviewer notes and response','Research'],
 ['Strategy',122,'Set a one-year scientific direction and two stop rules.','Roadmap adopted by multiple teams','Workplace'],
 ['Architecture',61,'Review trust boundaries between a model and database.','Reviewed architecture decision with incident response','Workplace'],
 ['Prioritization',119,'Choose build versus buy under uncertain demand.','Opportunity cost and reversible decision','Workplace'],
 ['Mentoring',134,'Coach a scientist whose result fails replication.','Independent follow-up showing changed practice','Workplace'],
 ['Leadership',144,'Resolve conflicting safety and delivery goals.','Cross-team agreement and measured follow-through','Workplace'],
 ['Stakeholder communication',96,'Give an executive a 90-second launch recommendation.','Decision memo, objection and owner response','Workplace'],
 ['Business impact',120,'Translate cost per success into annual value.','Counterfactual, adoption and realized benefit','Workplace'],
 ['Portfolio quality',142,'Defend six artifacts in a mock principal interview.','Public-safe index, links, tests, plots, failures and decisions','Research']
];
const roles=[
 ['Cerence · Principal AI Scientist','https://cerence.wd5.myworkdayjobs.com/en-US/Cerence/job/Principal-AI-Scientist_R0005800','Model design and hardware deployment in collaboration with product and engineering. Phase 1 source, current availability unconfirmed.'],
 ['Amazon · Agentic AI','https://www.amazon.jobs/en/jobs/10624035/principal-applied-scientist-agentic-ai','Define task success with latency and cost, lead reviews and mentor scientists.'],
 ['Amazon · Trusted Supply','https://www.amazon.jobs/jp/jobs/10511727/principal-applied-scientist-trusted-supply-amazon-ads','Set multi-year science direction and publication priorities for advertising quality.']
];
function evidence(id,label,initial='Coursework'){
 const box=node('div'),entry=studio.evidence?.[id]||{},status=node('p');
 function change(k,v){entry[k]=v;patch('evidence',id,entry);refresh()}
 function refresh(){
  const source=entry.source||'Coursework';
  status.textContent=!entry.artifact?.trim()?'Gap · no artifact':!entry.review?.trim()?'Gap · independent review missing':
   source!==initial?'Gap · '+source+' only. Add '+initial+' evidence.':'Recorded '+source+' level · '+levels[entry.level||0]+' · review quality manually';
 }
 box.append(row(choose(label+' source',['Coursework','Research','Workplace'],entry.source||'Coursework',v=>change('source',v)),
  choose(label+' demonstrated level',levels,levels[entry.level||0],v=>change('level',levels.indexOf(v)))),
  field(label+' artifact and outcome',entry.artifact,v=>change('artifact',v),true),
  field(label+' reviewer, date and feedback',entry.review,v=>change('review',v),true),status);
 refresh();return box;
}
route('career','Career Readiness',()=>{
 view.append(node('p','Role examples reviewed 24 December 2026. Amazon roles are adjacent applied-science positions. Targets below are practice recommendations. No automated hiring prediction. Use sanitized evidence only.'));
 for(const [label,url,scope] of roles)view.append(row(resourceLink(label,url),node('span',scope)));
 view.append(node('h2','Mock interview and evidence review'),node('p','At each lab release, spend five minutes presenting and twenty defending. A strong answer states assumptions, compares alternatives under equal budgets, quantifies uncertainty and identifies what would reverse the decision. Revisit gaps monthly.'));
 for(const [name,n,prompt,target,source] of competencies){
  const t=sessions[n-1],box=node('div');
  box.append(node('p',source+' target · '+target),node('strong',prompt),row(link('Lesson '+n,t.id),link(titles[t.lab],'projects')),
   evidence(name,name,source),field('Next action for '+name,studio.actions?.[name]||'Prepare '+target.toLowerCase(),v=>patch('actions',name,v)));
  view.append(spoiler(name+' · '+(studio.evidence?.[name]?.artifact?'Review':'Evidence needed'),box));
 }
 view.append(link('Original career rubric','legacy/career'));
});
const projectsBase=routes.projects;
routes.projects=()=>{
 projectsBase();view.append(node('h2','Portfolio and milestone reviews'));
 titles.slice(0,6).forEach((title,i)=>{
  const box=node('div'),key='Lab '+(i+1);
  box.append(node('p','Release checklist · reproducible command, pinned environment, test output, plot, failure example, limitations, public-data audit and decision.'),
   evidence(key,key),field(key+' decision memo · stakes, alternatives, evidence, risks, decision, owner, reversal condition',studio.memos?.[key],v=>patch('memos',key,v),true));
  papers.filter(p=>p[3]===i+1).forEach(p=>box.append(row(link(p[1]+' · '+p[10],'paper/'+p[0]))));
  competencies.filter(c=>sessions[c[1]-1].lab===i).forEach(c=>box.append(row(link(c[0],'career'))));
  view.append(spoiler(key+' · '+title,box));
 });
};
