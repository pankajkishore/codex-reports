// Citations use first arXiv release years. Research exercises are independent proposals.
const papers=[
 ['1706.03762','Attention Is All You Need','Vaswani et al. · 2017',1,2,'attention','tensorflow/tensor2tensor',
 'Sequential recurrence limits parallel training. The encoder and decoder use multi-head attention, position signals and token-wise feed-forward layers. Dividing a dot product by the square root of head width controls score spread.',
 'Translation experiments reported stronger BLEU with reduced training time. Full attention still forms quadratically many pairs.',
 'Does scaling help when queries are correlated?','Compare two identical score rows with and without a causal mask. For values 2 and 6, expect first outputs 4 and 2 within 1e-6.','Sweep head width at fixed variance and plot entropy.','attention plot',4],
 ['2106.09685','LoRA: Low-Rank Adaptation of Large Language Models','Hu et al. · 2021',2,37,'lora','microsoft/LoRA',
 'Full adaptation requires separate dense weights. Freeze the base and learn a product of two thin factors. Rank r costs r times the sum of input and output widths.',
 'Experiments report competitive quality with fewer trainable parameters. The useful rank depends on the layer and task.',
 'Does a rank comparison hold at equal trainable counts?','Use one 8 by 16 weight. Count 48 coefficients for rank two versus 128 dense. Compare predictions before and after merging the factors.','Compare target layers with an equal adapter budget.','adapter manifest',4],
 ['2210.03629','ReAct: Synergizing Reasoning and Acting in Language Models','Yao et al. · 2022',3,63,'plan','https://react-lm.github.io/',
 'Closed-book generation cannot observe changing external facts. Interleave a plan, action and observation so the next action conditions on feedback.',
 'Interactive task results improved over selected baselines. Prompt choice and tool reliability can affect transfer.',
 'Would an equally funded fixed workflow win?','Replay eight synthetic lookups with fixed rules and a bounded policy. Score both against the same answer key.','Inject empty responses at a fixed step and compare abstention.','trace comparison',3],
 ['2306.05685','Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena','Zheng et al. · 2023',4,83,'robust','lm-sys/FastChat',
 'Human evaluation is expensive. Compare pairwise model judgments with human preferences and measure the fraction of agreements.',
 'Strong judges agreed frequently with human labels but position and verbosity biases remained. Agreement does not establish truth.',
 'Do ties change the order effect?','Blindly label five pairs, swap their positions and count reversals after restoring original IDs.','Stratify reversals by answer length.','judge calibration table',3],
 ['2309.06180','Efficient Memory Management for Large Language Model Serving with PagedAttention','Kwon et al. · 2023',5,100,'cache','vllm-project/vllm',
 'Contiguous reservations waste space for uneven sequences. A block table maps logical KV blocks to physical storage. Round each length up to the next block boundary.',
 'vLLM improved throughput on evaluated serving workloads. Allocation savings alone do not measure end-to-end speed.',
 'How much fragmentation remains for short requests?','For lengths 3 and 5 with blocks of 4, allocate 4 + 8 slots versus 16 with two fixed reservations of 8.','Sweep block size and report slack alongside lookup counts.','memory curve',5],
 ['2305.18290','Direct Preference Optimization: Your Language Model is Secretly a Reward Model','Rafailov et al. · 2023',6,124,'dpo','eric-mitchell/direct-preference-optimization',
 'A separate reward model complicates tuning. A logistic preference loss compares chosen and rejected policy log odds relative to a frozen reference.',
 'Reported sentiment control exceeded the PPO comparison. Summarization and dialogue results were competitive. Label quality limits inference.',
 'What happens if annotators disagree?','Use the session 41 margin. Swap chosen and rejected. Verify that the margin changes sign and the two sigmoid probabilities sum to one.','Preregister a label-noise sweep with a frozen scorer.','preference ablation',4],
 ['2501.12948','DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning','DeepSeek-AI · 2025',6,137,'grpo','deepseek-ai/DeepSeek-R1',
 'Can outcome rewards shape reasoning? Compare sampled solutions using rewards relative to others in the same group. The project studies reinforcement learning and distillation.',
 'The authors report stronger reasoning after training. Large compute requirements limit independent replication. The repository is a model release, not a complete training recipe.',
 'Does the verifier reward correct reasoning or merely valid formatting?','Manually score four candidate solutions. Center their rewards by subtracting the group mean. Check that the deviations sum to zero.','Audit a verifier against plausible but incorrect outputs.','verification audit',5]
];
const researchFields=[
 ['Review','Identify the claim, equation, dataset, control and unsupported assumption. Explain the mechanism without notes.'],
 ['Literature map','Compare a second paper on population, metric and compute. Identify a gap that remains after matching these.'],
 ['Hypothesis','Write a falsifiable prediction with a minimum effect, null result and stopping condition.'],
 ['Proposal','Name the decision, baseline, held-out split, safety limit, compute ceiling and approval required.'],
 ['Experiment log','Record revision, fixture, seed, command, actual versus simulated status and raw outputs.'],
 ['Reproduction','State the reference value, measured value, tolerance and deviation. Distinguish a mechanism check from full replication.'],
 ['Critique','Check contamination, uncertainty, paired differences, multiple comparisons and alternate explanations.'],
 ['Extension','Change one factor. State which outcome would overturn the claim.'],
 ['Publication draft','Write abstract, method, results, uncertainty, limitations and provenance. Check licenses and omit private data.'],
 ['Journal club','Optional. Record one independent objection, your answer and the revision it motivated.']
];
function paperCard(p,i){
 const [id,title,by,lab,n,k,repo,method,result,question,small,extend,artifact,difficulty]=p;
 const root=node('div'),follow=papers[(i+1)%papers.length];
 root.append(node('p',by+' · arXiv · checked 24 Dec 2026 · 30 min reading + 90 min mechanism study · full reproduction difficulty '+difficulty+'/5'),
  row(resourceLink('Original paper','https://arxiv.org/abs/'+id),resourceLink('Author project',repo.startsWith('https')?repo:'https://github.com/'+repo),conceptLink(k),link('Lesson '+n,'session-'+n)),
  node('h3','Problem and method'),node('p',method),node('h3','Reported result and limits'),node('p',result),
  node('h3','Proposed low-compute study'),node('p',question+' '+small),node('p','Extension · '+extend),
  node('p','Lab '+lab+' · Submit a '+artifact+'. Pass by explaining the mechanism, reproducing the stated check with raw data and defending one limitation. Full-scale conclusions require separate evidence.'),
  link('Related reading · '+follow[1],'paper/'+follow[0]));
 for(const [name,guide] of researchFields){
  const key=id+'/'+name;
  root.append(node('p',guide),field(name,studio.journal?.[key],v=>patch('journal',key,v),true));
 }
 root.append(node('h3','Ablation table'));
 for(const arm of ['Control','Removal','Replication']){
  const tr=row(node('strong',arm));
  for(const col of ['Factor','Seed','Metric','Cost']){
   const key=id+'/'+arm+'/'+col;
   tr.append(field(arm+' '+col,studio.journal?.[key],v=>patch('journal',key,v)));
  }
  root.append(tr);
 }
 return root;
}
route('papers','Research Papers',()=>{
 view.append(node('p','Use optional study time or substitute for project work. Each entry saves locally. For the capstone freeze the scorer before opening the final split.'));
 for(const p of papers)view.append(row(link(p[1],'paper/'+p[0]),node('span',p[2]+' · Lab '+p[3])));
});
routes.paper=()=>{
 const i=papers.findIndex(p=>location.hash==='#paper/'+p[0]);
 if(i<0)return routes.papers();
 view.replaceChildren(link('All papers','papers'),node('h1',papers[i][1]),paperCard(papers[i],i));
};
extras.push(t=>papers.filter(p=>p[3]===t.lab+1||p[4]===idx(t)+1).forEach(p=>view.append(row(link(p[1],'paper/'+p[0])))));
searchProviders.push(add=>papers.forEach(p=>add([p[0],p[2],p[5]].join(' '),link(p[1],'paper/'+p[0]),'Paper')));
