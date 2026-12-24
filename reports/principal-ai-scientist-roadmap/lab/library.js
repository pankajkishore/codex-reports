// Estimated focused study time including the concept check, not media runtime.
const studyMinutes = {
 "numbers": 8,
 "algebra": 18,
 "functions": 14,
 "vectors": 12,
 "dimensions": 6,
 "dot": 10,
 "matmul": 18,
 "linear": 25,
 "projection": 20,
 "prob": 22,
 "exp": 6,
 "log": 8,
 "stats": 16,
 "scale": 20,
 "softmax": 18,
 "stable": 12,
 "calc": 25,
 "matrixcalc": 40,
 "info": 22,
 "bayes": 25,
 "opt": 30,
 "convex": 35,
 "causal": 25,
 "design": 15,
 "uncertainty": 18,
 "python": 18,
 "git": 12,
 "testing": 15,
 "numpy": 20,
 "broadcast": 12,
 "vectorize": 15,
 "repro": 14,
 "torch": 25,
 "gpu": 20,
 "distributed": 25,
 "classical": 24,
 "leak": 15,
 "general": 12,
 "bias": 22,
 "reg": 20,
 "evaluation": 18,
 "causalml": 25,
 "activation": 8,
 "init": 10,
 "nn": 20,
 "backprop": 18,
 "autograd": 25,
 "optimizers": 20,
 "norm": 14,
 "residual": 16,
 "cnn": 25,
 "sequence": 15,
 "rnn": 25,
 "embedding": 20,
 "representation": 18,
 "tokens": 18,
 "mask": 20,
 "attention": 18,
 "masked": 15,
 "position": 28,
 "rope": 20,
 "transformer": 18,
 "pretrain": 35,
 "scaling": 25,
 "moe": 30,
 "efficient": 25,
 "context": 16,
 "synthetic": 20,
 "verify": 20,
 "reason": 25,
 "sft": 30,
 "peft": 15,
 "lora": 25,
 "reward": 24,
 "rl": 30,
 "rlhf": 35,
 "ppo": 30,
 "dpo": 30,
 "grpo": 40,
 "testcompute": 20,
 "distill": 20,
 "search": 15,
 "vector": 18,
 "hybrid": 20,
 "rerank": 18,
 "rag": 15,
 "rageval": 25,
 "kg": 18,
 "tools": 15,
 "plan": 18,
 "memory": 22,
 "mcp": 25,
 "multi": 12,
 "security": 18,
 "recover": 15,
 "reliable": 30,
 "agenteval": 25,
 "cuda": 30,
 "compute": 35,
 "mem": 25,
 "trainmulti": 35,
 "data-par": 40,
 "tensor-par": 35,
 "pipeline-par": 40,
 "quant": 25,
 "qlora": 25,
 "cache": 18,
 "batch": 20,
 "spec": 25,
 "serve": 15,
 "monitor": 20,
 "cost": 15,
 "gen": 24,
 "multi-modal": 20,
 "vlm": 20,
 "diffusion": 25,
 "self": 18,
 "interpret": 25,
 "safety": 15,
 "align": 20,
 "robust": 20,
 "responsible": 18,
 "continual": 20,
 "reading": 12,
 "literature": 20,
 "gap": 25,
 "frontier": 15,
 "derivation": 25,
 "hypothesis": 25,
 "baseline": 16,
 "experiment": 20,
 "ablation": 24,
 "significance": 22,
 "bench": 25,
 "replicate": 30,
 "original": 15,
 "write": 18,
 "peer": 25,
 "strategy": 15,
 "vision": 20,
 "portfolio": 15,
 "architecture": 12,
 "buy": 15,
 "priority": 16,
 "mentor": 12,
 "communicate": 18,
 "impact": 20,
 "google": 15
};
const primaryUpdates = {
 "dimensions": [
  "https://numpy.org/doc/stable/reference/generated/numpy.ndarray.shape.html",
  "numpy.ndarray.shape",
  "Shape tuple and axis order"
 ],
 "dot": [
  "https://numpy.org/doc/stable/reference/generated/numpy.dot.html",
  "numpy.dot",
  "Inner product of two 1-D arrays"
 ],
 "matmul": [
  "https://numpy.org/doc/stable/reference/generated/numpy.matmul.html",
  "numpy.matmul",
  "Signature and matrix examples"
 ],
 "derivation": [
  "https://numpy.org/doc/stable/reference/generated/numpy.einsum.html",
  "numpy.einsum",
  "Explicit output subscripts and contracted axes"
 ],
 "stats": [
  "https://docs.python.org/3/library/statistics.html",
  "statistics",
  "Mean, population variance and sample variance"
 ],
 "exp": [
  "https://numpy.org/doc/stable/reference/generated/numpy.exp.html",
  "numpy.exp",
  "Exponential function"
 ],
 "scale": [
  "https://arxiv.org/pdf/1706.03762",
  "Attention Is All You Need",
  "Section 3.2.1 · Scaled dot-product attention and footnote 4"
 ],
 "info": [
  "https://docs.pytorch.org/docs/2.16/generated/torch.nn.CrossEntropyLoss.html",
  "CrossEntropyLoss",
  "Class probabilities and log likelihood"
 ],
 "causalml": [
  "https://www.pywhy.org/EconML/spec/estimation/dml.html",
  "Orthogonal/Double Machine Learning",
  "Identification assumptions and nuisance models"
 ],
 "experiment": [
  "https://www.itl.nist.gov/div898/handbook/pri/section1/pri11.htm",
  "5.1.1. What is experimental design?",
  "Objectives, factors and responses"
 ],
 "vectorize": [
  "https://numpy.org/doc/stable/user/basics.ufuncs.html",
  "Universal functions (ufunc) basics",
  "Elementwise operations and reductions"
 ],
 "distributed": [
  "https://docs.pytorch.org/tutorials/beginner/dist_overview.html",
  "PyTorch Distributed Overview",
  "Choosing a distributed training strategy"
 ],
 "tensor-par": [
  "https://docs.pytorch.org/tutorials/intermediate/TP_tutorial.html",
  "Large Scale Transformer model training with Tensor Parallel (TP)",
  "Row-wise and column-wise parallelism"
 ],
 "pipeline-par": [
  "https://docs.pytorch.org/tutorials/intermediate/pipelining_tutorial.html",
  "Introduction to Distributed Pipeline Parallelism",
  "Split stages and schedule microbatches"
 ],
 "baseline": [
  "https://scikit-learn.org/stable/modules/generated/sklearn.dummy.DummyClassifier.html",
  "DummyClassifier",
  "Compare prior and most frequent strategies"
 ],
 "activation": [
  "https://docs.pytorch.org/docs/2.16/generated/torch.nn.ReLU.html",
  "ReLU",
  "Positive and negative inputs"
 ],
 "norm": [
  "https://docs.pytorch.org/docs/2.16/generated/torch.nn.LayerNorm.html",
  "LayerNorm",
  "Normalized shape and variance"
 ],
 "sequence": [
  "https://huggingface.co/docs/transformers/tasks/language_modeling",
  "Causal language modeling · Hugging Face",
  "Causal language modeling and labels"
 ],
 "representation": [
  "https://arxiv.org/abs/1610.01644",
  "[1610.01644] Understanding intermediate layers using linear classifier probes",
  "Linear classifier probes on hidden representations"
 ],
 "mask": [
  "https://docs.pytorch.org/docs/2.16/generated/torch.nn.functional.scaled_dot_product_attention.html",
  "torch.nn.functional.scaled_dot_product_attention",
  "Causal mask and attention bias pseudocode"
 ],
 "rope": [
  "https://arxiv.org/pdf/2104.09864",
  "RoFormer · Rotary Position Embedding",
  "Section 3 · Rotary position embeddings"
 ],
 "context": [
  "https://huggingface.co/docs/transformers/kv_cache",
  "Cache strategies · Hugging Face",
  "Memory-efficient caches for long contexts"
 ],
 "reason": [
  "https://arxiv.org/abs/2305.20050",
  "[2305.20050] Let's Verify Step by Step",
  "Process supervision versus outcome supervision"
 ],
 "peft": [
  "https://huggingface.co/docs/peft/index",
  "PEFT · Hugging Face",
  "Choosing a parameter-efficient approach"
 ],
 "reward": [
  "https://huggingface.co/docs/trl/reward_trainer",
  "Reward Modeling · Hugging Face",
  "Preference data and reward modeling"
 ],
 "align": [
  "https://arxiv.org/abs/2212.08073",
  "[2212.08073] Constitutional AI: Harmlessness from AI Feedback",
  "Constitutional principles and feedback"
 ],
 "tools": [
  "https://huggingface.co/learn/agents-course/en/unit1/tools",
  "What are Tools? · Hugging Face",
  "Tool schemas and execution"
 ],
 "plan": [
  "https://arxiv.org/abs/2210.03629",
  "[2210.03629] ReAct: Synergizing Reasoning and Acting in Language Models",
  "Interleave planning, actions and observations"
 ],
 "multi": [
  "https://www.anthropic.com/engineering/multi-agent-research-system",
  "How we built our multi-agent research system \\ Anthropic",
  "Delegation and token cost"
 ],
 "agenteval": [
  "https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents",
  "Demystifying evals for AI agents \\ Anthropic",
  "Tasks, trials, graders and traces"
 ],
 "multi-modal": [
  "https://arxiv.org/abs/2103.00020",
  "[2103.00020] Learning Transferable Visual Models From Natural Language Supervision",
  "Learning a joint representation from images and text"
 ],
 "safety": [
  "https://arxiv.org/abs/2402.04249",
  "[2402.04249] HarmBench: A Standardized Evaluation Framework for Automated Red Teaming and Robust Refusal",
  "Safety evaluation and harmful responses"
 ],
 "reading": [
  "https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf",
  "How to Read a Paper",
  "Three-pass approach"
 ],
 "gap": [
  "https://library.une.edu/research-skills/topics/gaps-in-the-literature/",
  "Gaps in the Literature | UNE Library Services",
  "Identifying and categorizing gaps in evidence"
 ],
 "write": [
  "https://www.microsoft.com/en-us/research/academic-program/write-great-research-paper/",
  "How to write a great research paper - Microsoft Research",
  "Organize the paper around a contribution"
 ],
 "dpo": [
  "https://huggingface.co/docs/trl/dpo_trainer",
  "DPO Trainer · Hugging Face",
  "Preference pairs, reference policy and DPO loss"
 ],
 "lora": [
  "https://huggingface.co/docs/peft/developer_guides/lora",
  "LoRA · Hugging Face",
  "LoRA rank, alpha and target modules"
 ],
 "interpret": [
  "https://captum.ai/api/feature_ablation.html",
  "Feature Ablation",
  "Feature removal and attribution baselines"
 ],
 "hypothesis": [
  "https://www.itl.nist.gov/div898/handbook/eda/section3/eda35.htm",
  "NIST · Hypothesis tests",
  "State null and alternative hypotheses"
 ]
};
for(const [k,t] of Object.entries(program.topics)){
 const a=t.primary;
 a.minutes=t.minutes=studyMinutes[k];
 if(!primaryUpdates[k])continue;
 const [url,title,section]=primaryUpdates[k];
 program.sources[url]={title,checked:'2026-12-24',http:200};
 t.otherReadings=[a.previousUrl,a.url].filter(Boolean);
 Object.assign(a,{url,section,status:'reviewed',previousUrl:a.url,rationale:'Practice · '+t.outcome+'.'});
}
function resourceSummary(k){
 const t=program.topics[k],a=t.primary;
 return 'Est. '+a.minutes+' min · Difficulty '+t.difficulty+'/5 · Free reading'+(k==='google'?' · Paid exam':'');
}
function primaryLink(k){
 const a=program.topics[k].primary;
 return resourceLink('Primary · '+program.sources[a.url].title,a.url);
}

// Use direct practice links where the original anchor was only an introduction.
for(const [key,n] of Object.entries({tokens:5,activation:8,reading:121,tools:49,plan:52,memory:65,baseline:58,recover:64,agenteval:73,experiment:85,leak:26,verify:30,scaling:21,repro:22})){
 const t=program.topics[key],session=sessions[n-1];
 t.anchor=session.id;
 if(!t.sessions.includes(session.id))t.sessions.push(session.id);
 t.importance='Practice goal · '+session.task+'.';
}
