// Numerical kernels. Arguments are finite numbers unless the example is textual.
const sum=a=>a.reduce((s,x)=>s+x,0);
function positive(...x){if(x.some(n=>n<=0))throw Error('Use positive values.')}
function counts(...x){positive(...x);if(!x.every(n=>Number.isSafeInteger(n)&&n<=1e7))throw Error('Use whole counts from 1 to 10 million.')}
function probabilities(x,temp=1){
 positive(temp);const m=Math.max(...x),w=x.map(v=>Math.exp((v-m)/temp));return w.map(v=>v/sum(w))
}
const toolsList=[
 ['Matrix multiplication',2,'Left row a,b and right column c,d','1,2,3,4',11,'Pair inner coordinates. One row by one column gives one scalar.',([a,b,c,d])=>[a*c+b*d,a*c+' + '+b*d]],
 ['Vector projection',2,'Vector x,y and direction u,v','3,4,1,0',3,'Predict the signed length along the unit direction. A zero direction is undefined.',([x,y,u,v])=>{const n=Math.hypot(u,v);positive(n);return [(x*u+y*v)/n,'Dot '+(x*u+y*v)+' divided by norm '+n]}],
 ['Gradient descent',12,'Weight, learning rate, target','4,0.25,2',3,'Predict one new weight for squared error. Large steps can diverge.',([w,r,t])=>{positive(r);return [w-r*2*(w-t),'Gradient = 2 × (weight − target) = '+2*(w-t)+' → subtract rate × gradient']}],
 ['Computational graph',11,'Input x, weight w, bias b','3,2,-1',25,'Compute a scalar affine layer followed by squaring.',([x,w,b])=>[(x*w+b)**2,'Product '+x*w+' → add bias → '+(x*w+b)+' → square']],
 ['Backpropagation',17,'Input x, weight w, target t','2,3,5',4,'Predict the weight derivative of squared error for y = wx.',([x,w,t])=>[2*(x*w-t)*x,'Prediction '+x*w+' → residual '+(x*w-t)+' → multiply by 2x']],
 ['Softmax temperature',2,'Logit A, logit B, temperature','2,2,1',.5,'Predict probability of A. Higher temperature flattens weights.',([a,b,t])=>{const p=probabilities([a,b],t);return [p[0],'Subtract maximum → divide by temperature → normalize exponentials → '+p.join(', '),p]}],
 ['Cross-entropy',10,'Correct-class probability','0.5',Math.LN2,'Natural logarithm, one example in nats. Zero has infinite loss.',([p])=>{positive(p);if(p>1)throw Error('Probability exceeds one');return [-Math.log(p),'ln(p) = '+Math.log(p)+' → negate']}],
 ['Tokenization',5,'Sentence','Blue blue sky',3,'Count whitespace-separated pieces. This toy tokenizer keeps case and punctuation.',s=>{const parts=s.trim().split(/\s+/);return [parts.length,parts.join(' → ')+' · unique '+new Set(parts).size]}],
 ['Q/K/V attention heatmap',3,'Two scalar queries, two keys, two values','1,0,1,0,2,6',4,'Predict second output. Each head has width one. Rows are queries and columns are keys.',([q,r,k,l,a,b])=>{const p=[q,r].flatMap(x=>probabilities([x*k,x*l]));return [p[2]*a+p[3]*b,'Scores '+[q*k,q*l,r*k,r*l]+' → row softmax → outputs '+[p[0]*a+p[1]*b,p[2]*a+p[3]*b],p]}],
 ['Causal masking',3,'First score, future score, first value, future value','1,9,3,7',3,'Predict the first output after excluding the future, even if its score dominates.',([x,y,a,b])=>[a,'Scores '+x+', '+y+' → '+x+', −∞ → weights 1, 0 → '+a+' + 0 × '+b,[1,0]]],
 ['Transformer architecture',9,'Tokens, width, heads, hidden width','4,8,2,32',4,'Predict features per head. Equal splits with residual output width fixed.',([t,w,h,f])=>{counts(t,w,h,f);if(w%h)throw Error('Heads must divide width');return [w/h,t+'×'+w+' → '+h+' heads of width '+w/h+' → merge → '+t+'×'+f+' → residual '+t+'×'+w]}],
 ['Embedding similarity',6,'First vector x,y then second u,v','1,0,0,1',0,'Cosine measures angle and discards magnitude.',([x,y,u,v])=>{const n=Math.hypot(x,y)*Math.hypot(u,v);positive(n);return [(x*u+y*v)/n,'Dot '+(x*u+y*v)+' ÷ norm product '+n]}],
 ['LoRA parameters',37,'Input width, output width, rank','8,16,2',48,'Count added weights for two factors without bias.',([x,y,r])=>{counts(x,y,r);return [(x+y)*r,'Down '+x*r+' + up '+y*r+' versus dense '+x*y]}],
 ['KV cache memory',100,'Layers, tokens, KV width, bytes per element, batch','2,4,8,2,1',256,'Predict bytes for uniform key and value tensors without paging overhead.',([l,t,w,b,n])=>{counts(l,t,w,b,n);return [2*l*t*w*b*n,'Per token per layer '+2*w*b+' bytes × '+l*t*n+' token-layer copies']}],
 ['Quantization comparison',101,'Weights, original bits, reduced bits','1000,16,4',1500,'Estimated bytes saved, excluding scales, padding and metadata.',([n,a,b])=>{counts(n,a,b);return [Math.ceil(n*a/8)-Math.ceil(n*b/8),'Packed bytes '+Math.ceil(n*a/8)+' → '+Math.ceil(n*b/8)]}],
 ['GPU memory estimate',38,'Million weights, bytes per weight, cache MB, activation MB','100,2,50,30',280,'Estimate inference memory in decimal MB. Excludes allocator and training state.',([n,b,c,a])=>{positive(n,b);if(Math.min(c,a)<0)throw Error('Memory cannot be negative');return [n*b+c+a,n*b+' MB weights + '+(c+a)+' MB runtime arrays']}],
 ['Inference cost',110,'Dollars per hour, minutes, successes','6,10,20',.05,'Estimate dollars per successful request, including all paid minutes.',([p,m,n])=>{positive(p,m);counts(n);return [p*m/60/n,'Estimated spend '+p*m/60+' dollars ÷ '+n]}],
 ['RAG retrieval',60,'Query | passage one | passage two','blue sky | blue sky above | cloudy',1,'Predict the winning passage number by unique word overlap. Ties favor the first. No semantic model.',s=>{const parts=s.toLowerCase().split('|').map(x=>x.trim());if(parts.length!==3||parts.some(x=>!x))throw Error('Supply three nonempty parts separated by |');const [q,...docs]=parts;const hits=docs.map(d=>[...new Set(q.split(/\s+/))].filter(w=>d.split(/\s+/).includes(w)).length);return [hits[0]>=hits[1]?1:2,'Overlap scores '+hits.join(' vs ')+' → rank → inspect supporting text']}],
 ['Agent trace',63,'Call limit, failures before success','3,1',2,'Simulate a bounded retry policy. Predict attempted calls. No tools are invoked.',([cap,f])=>{counts(cap);if(cap>100||!Number.isInteger(f)||f<0)throw Error('Use ≤100 calls and nonnegative whole failures');const n=Math.min(cap,f+1);return [n,'Plan → '+Array.from({length:n},(_,i)=>i<f?'timeout':'success').join(' → ')+' → '+(n<=f?'abstain':'return')]}],
 ['Statistical significance',93,'Mean paired gain, known standard error','0.1,0.05',2,'Predict a normal z statistic against zero. Approximation assumes independent pairs and a reliable standard error.',([m,se])=>{positive(se);return [m/se,'Gain ÷ SE → approximate 95% interval ['+(m-1.96*se)+', '+(m+1.96*se)+'] · '+(Math.abs(m/se)>1.96?'excludes':'includes')+' zero']}],
 ['Experiment and ablation plan',123,'Components, seeds, cases','3,2,10',80,'Count evaluations for a full model and one removal at a time. No interaction effects measured.',([a,s,c])=>{counts(a,s,c);return [(a+1)*s*c,'Freeze split and metric → full + '+a+' variants × '+s+' seeds × '+c+' cases → compare paired differences']}]
];
function calculate(tool,text){
 if(!text.trim()||text.length>500)throw Error('Enter up to 500 characters');
 let args=text;
 if(typeof tool[3]==='string'&&/^[0-9.-]+(,[0-9.-]+)*$/.test(tool[3])){
  const raw=text.split(',');
  if(raw.length!==tool[3].split(',').length||raw.some(x=>!x.trim()||!Number.isFinite(+x)))throw Error('Enter the indicated number of finite values.');
  args=raw.map(Number);
 }
 const result=tool[6](args);
 if(!Number.isFinite(result[0])||Math.abs(result[0])>Number.MAX_SAFE_INTEGER)throw Error('Use smaller values');
 return result;
}
