// Reviewed Watch-first assignments in session order. The audit verifies titles independently.
const watchChoices = {
 "75": [
  "eDe-z2Qy9x4",
  "Python Virtual Environment and pip for Beginners",
  "virtual environments and the active interpreter"
 ],
 "76": [
  "HBTKXQgDtSM",
  "L8: Batch normalization | residual connections and layer normalization in transformers",
  "residual paths and normalization"
 ],
 "77": [
  "sPdO7VAN3jo",
  "ML Gradient Checking: Validate Your Gradients",
  "finite differences"
 ],
 "78": [
  "Cb8DZraP9n0",
  "How to Create Synthetic Datasets for Fine-Tuning Llama",
  "synthetic examples for fine-tuning"
 ],
 "79": [
  "QEaBAZQCtwE",
  "Getting Started With Hugging Face in 15 Minutes | Transformers, Pipeline, Tokenizer, Models",
  "loading a pretrained model and tokenizer"
 ],
 "80": [
  "9qdgEBVkWR4",
  "Discover Few-Shot Prompting | Google AI Essentials",
  "selecting demonstrations"
 ],
 "81": [
  "TDVSP1ragTA",
  "What Drives AI Costs? From Model Size to AI Agents",
  "drivers of inference cost"
 ],
 "82": [
  "e5eSbA5xQ1A",
  "How AI Chatbots Call Tools and APIs (OpenAI Function Calling)",
  "tool arguments and dispatch"
 ],
 "83": [
  "UF230UuclZM",
  "Memory in AI agents",
  "memory across turns"
 ],
 "84": [
  "tk6xI9Sjr3g",
  "How Do Agents Remember Anything Between Runs?",
  "retaining facts between runs"
 ],
 "85": [
  "7tjAWFE55tM",
  "Production-Ready Agents: Automatic Tool Retries with Exponential Backoff",
  "bounded tool retries"
 ],
 "86": [
  "WlCz8NFnyM4",
  "AI Evals Explained: Traces, Error Analysis & LLM Judges",
  "tracing and evaluating agent failures"
 ],
 "87": [
  "uGS4rlyYJ10",
  "Chapter 4: Error Analysis and Failure Taxonomies | Evals For AI Engineers",
  "grouping failures by cause"
 ],
 "88": [
  "mlEgzmLmXnQ",
  "How to Generate a File Hash in Python (SHA256 in 1 Line!) 🔒💻",
  "comparing file digests"
 ],
 "89": [
  "0ShpadTHsro",
  "Prabhant Singh: Reproducible machine learning and science with python",
  "reproducing an experiment"
 ],
 "90": [
  "r8jQ9hVA2qs",
  "A brief introduction to Git for beginners | GitHub",
  "tracking source revisions"
 ],
 "91": [
  "QvSSfNLxNuQ",
  "Hyperparameter Tuning : Grid Search, Bayesian Optimization & Optuna",
  "tuning trials and search budgets"
 ]
};
const watchSlots = [
 75,0,1,2,2,47,76,46,1,43,77,44,
 4,0,1,68,3,4,4,49,64,89,89,26,
 78,65,5,34,6,55,79,7,80,8,8,8,
 9,69,69,10,10,10,25,37,17,49,81,26,
 82,82,82,53,53,86,83,83,84,70,13,70,
 53,82,14,85,83,86,15,88,70,89,86,26,
 15,37,65,86,37,88,6,87,67,16,16,16,
 24,89,86,88,15,86,55,56,17,86,87,26,
 57,79,25,18,18,20,57,57,21,19,19,19,
 81,81,58,22,59,22,85,86,22,89,57,26,
 70,24,24,59,91,59,90,25,23,25,91,91,
 25,86,17,89,39,17,26,26,26,89,60,26,
 27,63,27,28,28,28,37,56,29,30,61,30,
 31,62,35,32,74,55,27,63,27,63,27,63,
];
for(const [slot,[id,title,cue]] of Object.entries(watchChoices)){
 videoLibrary[slot]=[id,title];cues[slot]=cue;
}
Object.assign(cues,{7:'chat roles and special tokens',43:'cross entropy',46:'hidden layers and nonlinearities',53:'the action and observation cycle'});
watchSlots.forEach((slot,i)=>lessonPlan[i][0]=slot);

function watchPrompt(c){
 if(c.film)return 'Pause at '+c.focus+'. Sketch what changes, then try this prediction. '+c.exercise;
 const n=c.i+1;
 if(watchSlots[c.i]===53)return '46 seconds · Watch once. '+({
  52:'Draw the dependency between the ticket lookup and policy choice.',
  53:'Replace the observation with “ticket missing”. Which action changes?',
  61:'Label action and observation on your state diagram. Add a hard stop after three calls.'
 })[n];
 if(n===65)return 'Identify what survives a turn. A user corrects a stored address. Which record should the next lookup see?';
 if(n===41)return 'Write the chosen and rejected log probabilities in separate columns. Where does the reference model enter the margin?';
 const cue=c.focus.replace(/\.$/,'');
 const task=sessions[c.i];
 const slot=watchSlots[c.i];
 if(slot===26)return 'Use the talk’s advice on presenting evidence to outline your '+titles[task.lab]+' report. '+c.qa[0][0];
 if([27,63].includes(slot))return 'Treat this as a candidate’s study strategy. Check any dates, fees or rules against the official guide. '+c.qa[0][0];
 if(slot===88)return 'Follow the file digest example. '+task.steps[0]+' '+c.qa[0][0];
 if(slot===89)return 'Choose one reproducibility safeguard from the talk. '+task.steps[0]+' '+c.qa[0][0];
 const action=[
  'Sketch '+cue+'. Label the quantities you need for this prediction.',
  'Connect '+cue+' to the training decision. What evidence would change your choice?',
  'Trace '+cue+' on one support request. Mark the point where another observation could change the outcome.',
  'Use '+cue+' to design a check on one held-out example.',
  'Identify the quantity affected by '+cue+'. Predict the cost or latency impact.',
  'Use '+cue+' to challenge one assumption in your experiment.',
  'Review '+cue+' as background. Verify current exam details against the official guide.'
 ][task.lab];
 return action+' '+c.qa[0][0];
}
function sessionFocus(c){
 if(c.film)return c.name;
 const t=sessions[c.i];
 return ['Derivation','Training decision','Agent trace','Evaluation protocol','Serving trade-off','Research decision','Exam scenario'][t.lab]+' · '+c.topic;
}
