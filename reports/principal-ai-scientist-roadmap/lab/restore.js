function validatedStudio(value){
 if(value===undefined)return {};
 const object=x=>x&&typeof x==='object'&&!Array.isArray(x);
 if(!object(value))throw Error('Invalid studio');
 for(const k of ['declared','queue','history']){
  if(k in value&&(!Array.isArray(value[k])||!value[k].every(x=>typeof x==='string')))throw Error('Invalid list');
 }
 for(const k of ['notes','annotations','plans','reflection','actions','memos','journal','stars','offsets','override','scores','evidence','labChecks','predictions','placement']){
  if(k in value&&!object(value[k]))throw Error('Invalid collection');
 }
 for(const [id,v] of Object.entries(value.placement||{})){
  if(!/^session-[1-9]\d*$/.test(id)||+id.slice(8)>168||typeof v!=='boolean')throw Error('Invalid placement');
 }
 for(const r of Object.values(value.scores||{}))if(!object(r)||!Number.isInteger(r.level)||r.level<0||r.level>6||!Number.isInteger(r.errors))throw Error('Invalid assessment');
 for(const k of ['notes','annotations','plans','reflection','actions','memos','journal']){
  if(!Object.values(value[k]||{}).every(v=>typeof v==='string'))throw Error('Invalid note');
 }
 for(const e of Object.values(value.evidence||{})){
  if(!object(e)||[e.artifact,e.review].some(v=>v!=null&&typeof v!=='string'))throw Error('Invalid evidence');
 }
 if('missed' in value&&(!Number.isInteger(value.missed)||value.missed<0||value.missed>60))throw Error('Invalid week count');
 if('minutes' in value&&![15,30,60,75,150].includes(value.minutes))throw Error('Invalid study duration');
 return value;
}
