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
 part('const eligible=','async function readActions'),read('curriculum.js'),read('paths.js'),read('recall.js'),
 between(read('studio.js'),'function recallQueue','function reviewCards'),
 between(read('assessment.js'),'function covered','function recoverWeeks')].join('\n');
Function('assert',src+`
const studio={},done={'session-1':true},declarations=new Set(),conceptsById=program.topics,idx=t=>sessions.indexOf(t);
passing.add('session-3');
assert.deepEqual(recallQueue().due,['session-1','session-3']);
mastery['session-1']={stage:0,day:isoDay(),level:2};
assert.deepEqual(recallQueue().due,['session-3']);
assert(skillKnown('python')&&skillKnown('masked'));
assert(!skillKnown('plan'));
studio.override={plan:'skip'};
assert(skillKnown('plan'));
assert.equal(transferCards.length,168);
assert.equal(new Set(transferCards.map(x=>x[0])).size,168);
assert.equal(sessions.filter(canVerify).length,144);
for(const [i,t] of sessions.entries()){
 const c=profile(t.id);
 assert(c.qa.length===5&&c.qa.every(x=>x.length===2&&x.every(Boolean)),t.id);
 assert(t.steps.length===3&&lessonPlan[i][1].every(k=>readingLibrary[k]&&sections[k]),t.id);
 assert(program.skills[i].split(' ').every(k=>conceptsById[k]));
 assert(c.url.startsWith('https://www.youtube.com/watch?v='));
 assert(!practice[i+1]||canVerify(t));
}
const seen=new Set();
for(const week of program.extended)for(const k of week.items){
 if(k==="session-145"){assert(program.edges.google.every(x=>seen.has(x)));seen.add("google")}
 assert(program.edges[k].every(x=>seen.has(x)),k);
 seen.add(k);
}
for(const t of Object.values(conceptsById)){
 assert(t.primary.minutes>0&&t.difficulty>0&&program.sources[t.primary.url].title,t.name);
}
console.log('168 recall sets, submission eligibility, credit, revision and library passed');
`)(assert);
