// Keep historical exercises available without changing completion IDs.
const historicalLabs=[];
const originalBrief=data.projects.slice(data.projects.indexOf('## Lab 3'),data.projects.indexOf('## Lab 5'));
data.projects=data.projects.replace(originalBrief,`## Lab 3 · Planning with tools and memory | Weeks 21–28
Question: When does replanning from observations beat a fixed sequence?
Build: a synthetic support assistant with typed lookup and policy tools, a bounded planner, scoped memory and replayable traces. Compare a deterministic pipeline, a fixed model and an adaptive agent on eight cases. Repeat with memory disabled.
Acceptance: reject unauthorized actions before dispatch, stop on budget exhaustion, cite evidence, isolate users and demonstrate recovery offline. Report success, calls, latency and cost for each method.

## Lab 4 · Evaluation harness and judge calibration | Weeks 29–36
Question: Can a blinded evaluator distinguish true gains from formatting and order effects?
Build: replay all three methods through a common adapter. Keep raw outputs, deterministic checks, a failure taxonomy and human labels. Calibrate subjective judgments on development only.
Acceptance: forty sealed cases across five slices, paired intervals, a human disagreement review and explicit safety vetoes. Publish a local scorecard with reproducible commands.

`)+ '\n## Optional analytics example\n'+originalBrief;
titles[2]='Agent planning, tools and memory';
titles[3]='Evaluation harness and judge calibration';
const pathWeeks=[
 ['Tool contracts','schema',13,'tools','A lookup accepts one string ID. Missing and extra fields fail before dispatch.','Count accepted requests from a binary validation mask','1,0,1','2','Sum the valid flags','Why validate replies too?','A well-formed call can return stale or untrusted evidence.','What authorizes a call?','A separate policy check against the user and resource.','Why use a fake tool?','Control errors and timing without external side effects.'],
 ['Planning from observations','act',53,'plan','A lookup misses. The next step asks for an ID instead of guessing.','Return the first one-based success position','0,0,1','3','Find the first true flag','Why log observations?','They explain why the next action changed.','When should a plan stop?','On a supported answer, insufficient evidence or an exhausted budget.','Why cap retries?','A repeated failure could otherwise loop forever.'],
 ['Scoped memory','agent',70,'memory','A new address supersedes an old one only in the same user scope.','Keep ages strictly below a TTL of three','1,3,4','1','Filter at the expiry boundary','Why namespace memory?','Prevent unrelated users from sharing facts.','Which record wins a conflict?','Prefer verified current evidence and surface unresolved ties.','What does an ablation isolate?','The effect of memory when other inputs stay fixed.'],
 ['Fixed controls','agent',14,'baseline','A fixed chain always looks up a ticket then reads policy, even when the ID is missing.','Sum tool costs for a fixed route','2,3,1','6','Include every step','Why freeze the prompt?','Changing it between methods confounds the comparison.','Does valid JSON imply truth?','No. Check every claim against tool evidence.','Why include failed calls?','Dropping them inflates reliability.']
];
const pathTasks=[
 ['Specify lookup and policy tools','Define ticket ID and policy key types','Give each reply a source and version','Reject an unknown field in a contract test','Five calls include two unknown tools. Allowed calls?',5,2,'Dispatch through an explicit allowlist.'],
 ['Separate permissions from valid arguments','Create two users with distinct tickets','Check ownership before reading data','Assert zero reads on a cross-user request','Eight valid calls include three foreign IDs. Authorized count?',8,3,'Validation cannot grant access.'],
 ['Implement a deterministic tool dispatcher','Seed six synthetic tickets and a policy table','Route typed requests to read-only functions','Replay twice and compare normalized replies','Six tickets include one missing policy. Fully resolvable tickets?',6,1,'Missing evidence needs a structured error.'],
 ['Decompose a support request','List required evidence for a refund decision','Draw dependencies from ticket to policy','Reject a plan that skips the ticket lookup','A plan has four nodes with one completed. Pending nodes?',4,1,'Only execute nodes whose dependencies are met.'],
 ['Replan after missing evidence','Record an unknown ID as a typed observation','Branch to clarification instead of retrying','Trace a found ID and an unknown ID','Seven requests include two needing clarification. Direct answers?',7,2,'A missing identifier cannot be invented.'],
 ['Build eight planning fixtures','Pair normal and boundary cases for four intents','Specify required evidence and legal exits','Lock IDs and assert all eight paths terminate','Eight paths include three abstentions. Answers?',8,3,'An abstention can be the expected outcome.'],
 ['Design working and persistent memory','Keep pending actions in a turn buffer','Store only confirmed facts with scope and expiry','Prove a new turn drops tentative facts','Nine observations include five tentative ones. Persistent candidates?',9,5,'Working hypotheses are unsafe to persist.'],
 ['Implement scoped retrieval and expiry','Filter facts by owner before ranking','Drop expired facts and rank by evidence time','Test equal timestamps and a foreign user','Ten scoped facts include six expired. Eligible facts?',10,6,'Check freshness at retrieval time.'],
 ['Measure memory value with paired replay','Seed a correction in a two-turn ticket','Replay eight paths with memory on and off','Count stale answers and inspect changed decisions','Seven memory successes versus four without. Net gain in cases?',7,4,'Keep the same requests and tool versions in both runs.'],
 ['Freeze the deterministic support pipeline','Fix the ticket and policy lookup order','Record how missing fields stop execution','Save expected traces for all eight requests','Sixteen planned calls include three skipped lookups. Calls made?',16,3,'A fixed route is a reproducible control.'],
 ['Validate a fixed model response','Require answer, evidence IDs and abstention flag','Check cited IDs against actual tool output','Fail a plausible reply with a fabricated citation','Eight outputs include one invalid citation. Supported count if all others pass?',8,1,'Check provenance separately from syntax.'],
 ['Replay both controls under one budget','Pin the prompt, model revision and input snapshots','Run both controls on each development request','Reconcile missing results and cost by case ID','Sixteen expected rows and fourteen saved. Missing rows?',16,14,'Keep a slot even for a timeout.']
];
for(let i=48;i<96;i++){
 const t=sessions[i],w=Math.floor(i/3),n=i+1;
 historicalLabs[i]={task:t.task,steps:t.steps,lesson:lessonPlan[i],drill:practice[n],example:program.cases[i],weekly:cases[7+w],checks:[knowledgeChecks[w],extraQuestions[w]],method:program.methods[w],prior:prerequisites[n]};
}
for(const [j,week] of pathWeeks.entries()){
 const [name,ref,video,skill,example,exercise,x,y,hint,q,a,...extra]=week;
 cases[23+j]=[name,example,exercise,x,y,hint];
 knowledgeChecks[16+j]=[q,a];extraQuestions[16+j]=extra;
 program.methods[16+j]=[name,example,a];
 for(let b=0;b<3;b++){
  const i=48+3*j+b,t=sessions[i], [task,...parts]=pathTasks[i-48];
  const [question,left,right,reason]=parts.slice(3);
  t.task=task;t.steps=parts.slice(0,3);
  lessonPlan[i]=[video,[ref,ref==='agent'?'act':'agent','test'],[example,reason,a]];
  program.cases[i]=[question,left+'-'+right,left-right,reason];
  program.skills[i]=skill;
  // Entry skills precede these projects in the extended calendar.
  const entry=['testing','design','repro','baseline'][j];
  program.edges[t.id]=[entry,...program.edges[t.id].filter(k=>!program.topics[k])];
  delete prerequisites[i+1];delete practice[i+1];
 }
}
const agentDrills={
 49:['valid_keys(keys)',"['id']",'True',"['id','extra']",'False'],
 50:['owns(user,owner)','2,2','True','2,3','False'],
 51:['dispatch(tool)',"'lookup'","'ok'","'write'","'denied'"],
 52:['ready(required,seen)','[1,2],[1,2]','True','[1,2],[1]','False'],
 53:['next_step(found)','True',"'policy'",'False',"'clarify'"],
 54:['terminated(path)',"['lookup','stop']",'True',"['lookup']",'False'],
 55:['persist_fact(confirmed,scoped)','True,True','True','True,False','False'],
 56:['fresh(age,ttl)','2,3','True','3,3','False'],
 57:['gain(on,off)','7,4','3','2,3','-1'],
 58:['calls(has_id)','True','2','False','0'],
 59:['grounded(cited,seen)','[2],[1,2]','True','[3],[1,2]','False'],
 60:['missing(expected,seen)','[1,2],[1]','[2]','[1],[1]','[]']
};
Object.assign(practice,agentDrills);
function adapt(n,task,steps,notes,refs,video){
 const t=sessions[n-1];t.task=task;t.steps=steps;
 lessonPlan[n-1]=[video,refs,notes];
}
adapt(62,'Connect planning to typed tools',['Define lookup and policy requests','Validate scope, ID and result cap before calling','Assert malformed calls never reach dispatch'],
 ['Tool names select a specific contract.','A valid ticket ID may still belong to another user.','A spy records whether the handler ran.'],['schema','agent','test'],13);
adapt(73,'Design the evaluation harness and five failure slices',['Specify input, output and trace schemas for one runner','Partition cases into routing, arguments, planning, memory and recovery','Plan eight cases per slice and freeze the inclusion rules'],
 ['Adapters translate each workflow to a common record.','A slice describes a challenge, while a failure label describes what actually broke.','Balanced coverage differs from live traffic.'],['eval','judge','metric'],15);
adapt(80,'Build a failure taxonomy and severity rubric',['Distinguish routing, invalid arguments, stale memory, unsupported claims and timeouts','Assign the first causal failure and tag downstream effects separately','Archive one example per label and veto any unauthorized disclosure'],
 ['Keep malformed output distinct from an incorrect decision.','A tool timeout can cause a fabricated reply. Log both events.','Severity measures harm independently of frequency.'],['eval','metric','schema'],15);
adapt(84,'Calibrate the judge against blinded human labels',['Reserve a development subset for checking calibration','Tune the rubric on remaining labels, then compute precision and recall on the reserved subset','Freeze the judge only if predeclared agreement and severe-error limits pass'],
 ['Blind reviewers to workflow identity.','A judge that accepts every answer has perfect positive recall but may have low precision.','Route unresolved high-risk disagreements to human review.'],['judge','metric','eval'],16);
adapt(87,'Implement the harness and inject failures',['Write run(case, workflow, budget) with a typed result','Persist raw output, trace ID, latency and failure code for each attempt','Inject a timeout and invalid JSON and assert both remain in the denominator'],
 ['Create expected IDs before invoking workflows.','Keep raw responses separate from versioned scores.','An exception must produce a failure record.'],['mock','eval','test'],34);
for(let i=60;i<96;i++){
 const t=sessions[i];
 const general=s=>s.replaceAll('SQL','a fixed pipeline').replaceAll('zero revenue','a verified zero').replaceAll('glossary','tool').replaceAll('analyst','support assistant');
 t.task=general(t.task);t.steps=t.steps.map(general);
 lessonPlan[i][2]=lessonPlan[i][2].map(general);
 program.cases[i]=program.cases[i].map(x=>typeof x==='string'?general(x):x);
 if(i===75){lessonPlan[i][1]=['eval','judge','schema'];lessonPlan[i][0]=15}
 if(i===67)lessonPlan[i][1][0]='eval';
}
for(let j=0;j<16;j++){
 const t=sessions[48+3*j];
 weeks[t.week-1].title=titles[t.lab]+' · '+(pathWeeks[j]?.[0]||curriculum[16+j][0]);
}
// Teach memory with the same primary paper used by the concept library.
readingLibrary.memoryPaper=['MemGPT · Working context and external memory','arxiv.org/abs/2310.08560'];
sections.memoryPaper='Abstract and memory hierarchy';
for(let i=54;i<=56;i++)lessonPlan[i][1][0]='memoryPaper';
for(let i=48;i<60;i++){
 const t=sessions[i],k=program.skills[i];
 const topic=program.topics[k];
 if(!topic.sessions.includes(t.id))topic.sessions.push(t.id);

}
sessions[68].steps[2]='Save 24 outcomes. Replay the adaptive arm without memory and compare the eight paired decisions.';
sessions[71].task='Ship the support assistant, replay traces and workflow decision memo';
sessions[71].steps[1]='Use the memory ablation and failure traces to justify a fixed or adaptive workflow.';
// A stale memory is a recovery case. Keep the original invalid-call checks.
adapt(65,'Recover from stale agent memory and invalid calls',
 ['Seed a ticket with an old address, then supply a verified correction in the next turn.',
  'Invalidate the old fact. Ask for clarification when the current record is ambiguous and reject malformed tool requests before dispatch.',
  'Assert the corrected value, absence of invented answers, stop reasons and call count in pytest.'],
 ['Stored facts can outlive the evidence that justified them. Track source, user, timestamp and expiry.',
  'A newer verified correction supersedes an earlier value for the same owner. Conflicting unverified records require clarification.',
  'Replay once without memory. Check the transcript for stale claims even if the final tool call was valid.'],
 ['memoryPaper','schema','mock'],83);
program.skills[64]='memory recover testing';
program.cases[64]=['Eight cached facts include two expired records and one other, superseded record. How many remain usable?','8-2-1',5,'Exclude expired and superseded records before planning a call.'];

const memoryCase=['Memory recovery','The first address expired at turn two. Turn three contains a verified correction. Only the corrected address can authorize a lookup.','Keep only the latest verified version number','1,2,4','4','Take the maximum verified version, within one owner.'];
practice[65]=['usable(verified,expired,superseded)','True,False,False','True','True,False,True','False'];
program.topics.memory.anchor='session-65';
program.topics.memory.importance='Use this to reject expired or superseded facts before a tool call.';
program.topics.memory.sessions.push('session-65');
