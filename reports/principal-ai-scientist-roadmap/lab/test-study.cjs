// Exercise the static course and synthetic progress without opening a learner profile.
const fs=require('node:fs'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(__dirname+'/'+f,'utf8');
const html=read('../index.html');
function between(s,a,b){
 const i=s.indexOf(a),j=s.indexOf(b,i);
 assert(i>=0&&j>i);
 return s.slice(i,j);
}
const part=(a,b)=>between(html,a,b);
const src=[part('const data=','const el='),part('const weeks=[]','const key='),
 part('const guides=','function tutor('),part('const videoLibrary=','function resourceLink'),
 part('const eligible=','async function readActions'),read('curriculum.js'),read('paths.js'),read('library.js'),read('watch.js'),read('recall.js'),
 read('placement.js'),between(read('studio.js'),'function wordMatch','function searchAll'),
 between(read('studio.js'),'function recallQueue','function reviewCards'),
 between(read('assessment.js'),'function covered','function recoverWeeks')].join('\n');
Function('assert','audit',src+`
const studio={},done={'session-1':true},declarations=new Set(),conceptsById=program.topics,idx=t=>sessions.indexOf(t);
passing.add('session-3');
assert.deepEqual(recallQueue().due,['session-1','session-3']);
mastery['session-1']={stage:0,day:isoDay(),level:2};
assert.deepEqual(recallQueue().due,['session-3']);
assert(skillKnown('python')&&skillKnown('masked'));
assert(!skillKnown('plan'));
studio.override={plan:'skip'};
assert(skillKnown('plan'));
studio.resume='session-88';
assert.equal(nextTask().id,'session-2');
studio.placement={'session-2':true};
assert.equal(nextTask().id,'session-4');
assert(!complete(sessions[1]));
studio.placement={};
done['session-2']=true;
assert.equal(nextTask().week,2);
assert(!wordMatch('endpoint','dpo')&&!wordMatch('midpoint','dpo'));
assert(wordMatch('TRL DPOTrainer','dpo'));
assert.equal(transferCards.length,168);
assert.equal(profile('session-65').title,'Memory in AI agents');
assert(watchPrompt(profile('session-61')).includes('46 seconds'));
assert(resourceSummary('dpo').includes('30 min'));
assert.equal(new Set(sessions.map(t=>watchPrompt(profile(t.id)))).size,168);
assert.equal(new Set(transferCards.map(x=>x[0])).size,168);
assert.equal(sessions.filter(canVerify).length,144);
for(const [i,t] of sessions.entries()){
 const c=profile(t.id);
 assert(c.qa.length===5&&c.qa.every(x=>x.length===2&&x.every(Boolean)),t.id);
 assert(t.steps.length===3&&lessonPlan[i][1].every(k=>readingLibrary[k]&&sections[k]),t.id);
 assert(program.skills[i].split(' ').every(k=>conceptsById[k]));
 assert.equal(c.url.split('watch?v=')[1],audit.assignments[i]);
 assert(c.url.startsWith('https://www.youtube.com/watch?v='));
 assert(!practice[i+1]||canVerify(t));
}
const seen=new Set();
for(const week of program.extended)for(const k of week.items){
 if(k==="session-145"){assert(program.edges.google.every(x=>seen.has(x)));seen.add("google")}
 assert(program.edges[k].every(x=>seen.has(x)),k);
 seen.add(k);
}
assert.equal(new Set(Object.values(conceptsById).map(t=>t.primary.url)).size,148);
for(const t of Object.values(conceptsById)){
 assert.equal(t.primary.minutes,t.minutes);
 assert(t.primary.minutes>0&&t.difficulty>0&&program.sources[t.primary.url].title,t.name);
}
console.log('168 recall sets, submission eligibility, credit, revision and library passed');
`)(assert,JSON.parse(read('watch-audit.json')));
