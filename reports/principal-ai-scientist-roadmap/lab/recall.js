// One transfer question per stable session ID. The numeric question uses its worked case.
const transferCards=`Why can pytest import the wrong NumPy after activation?|The executable may use a different interpreter. Compare sys.executable and python -m pip show numpy, then run python -m pytest.
Why scale attention by head width instead of sequence length?|Each score sums one product per key feature. Divide by the square root of that count.
Which output must survive a change to token four?|All earlier causal rows must remain unchanged, including their value mixtures.
Why include repeated whitespace in the fixture?|Normalization can silently destroy distinctions a round trip should preserve.
How can decoding succeed yet token IDs change?|Multiple segmentations can decode to the same string. Pin the vocabulary and test IDs too.
What is the target at position zero?|The next token. Matching the current token leaks the answer.
When is a residual addition invalid?|The branches must align by token and width. Broadcasting can mask an error.
Why put an activation between two dense layers?|Without it the composition is a single affine transformation.
Which axes should a decoder preserve up to the vocabulary projection?|Batch and sequence axes, with model width restored after each block.
Why subtract the largest logit?|Softmax ratios stay fixed while exponentials avoid overflow.
Why can a tiny finite difference fail?|Subtraction loses precision. Sweep step size and use a central difference away from kinks.
What proves a saved baseline is usable?|Reload in a fresh process and reproduce logits on a fixed input.
When can changing a NumPy array alter a tensor?|A shared CPU buffer from from_numpy aliases data. Clone for isolation.
Why could two attention ports disagree despite identical weights?|Check transpose conventions, mask direction, scale and softmax axis.
Why might an optimizer miss a decoder block?|An ordinary list may hide its parameters. Register it with ModuleList.
What changes when the loader shuffles before each epoch?|The update order changes. Control the generator for comparison.
What distinguishes a disconnected gradient from a zero derivative?|A disconnected leaf usually has no gradient. A connected flat path can have a zero tensor.
Why try one batch before training broadly?|Failure to memorize a tiny fixed sample isolates pipeline or optimization errors.
Where should parity debugging begin?|Use the same inputs and weights in evaluation mode and find the first differing activation.
Why might the first resumed update diverge?|Restore optimizer moments, random state, scheduler and data position.
Why is equal epoch count insufficient for compute matching?|Token counts and per-token work can differ. Compare estimated operations.
Which hidden dependency does a clean rerun expose?|An undeclared package, local path or cached artifact can make the original run misleading.
Can two training runs establish a scaling law?|Two points cannot separate a trend from noise or validate extrapolation.
What would justify a larger decoder experiment?|A reproducible held-out improvement under a stated compute budget with uncertainty.
How do you vary arithmetic difficulty independently of wording?|Cross operation depth with multiple paraphrases and retain family IDs.
Why split templates before filling numbers?|New values can still leak the same reasoning structure.
What belongs alongside a generated answer?|A stable ID, family, generator version and independently checkable canonical target.
Should a correct number inside malformed text pass?|Only if the declared parser permits that format. Record parse failures separately.
When are 1 and 100 equivalent answers?|After a valid unit conversion such as metres to centimetres, before rounding.
Why retain error slices after computing accuracy?|A high average can mask a systematic failure on a small family.
Why store a revision alongside the model name?|A moving name can point at different weights or terms. Record the exact snapshot and license.
What happens if special tokens are added twice?|Duplicate boundaries change the prompt. Inspect the rendered token sequence.
What must stay fixed in a few-shot comparison?|Use identical development cases, scoring and decoding limits. Exclude test examples from demonstrations.
Which tokens should contribute to response-only SFT?|Average negative log likelihood over unmasked assistant targets.
How do you detect padding leakage into loss?|Change only masked padding and verify target count and loss stay fixed.
What should a one-step trainer dry run prove?|Finite loss, nonempty target masks and a parameter update on intended weights.
What does increasing LoRA rank buy?|More update directions at the cost of more trainable parameters and optimizer memory.
What unexpected gradient would invalidate an adapter-only run?|A gradient on a frozen base weight indicates the training scope is wrong.
Why record peak memory beside elapsed time?|A fast run may exceed available hardware capacity on reproduction.
Why must both preference responses share a prompt?|Otherwise prompt difficulty can explain the preference difference.
Why include a reference model in DPO?|It anchors the chosen versus rejected log odds to the original policy.
How can preference training improve reward yet harm correctness?|The learned preference may favor style. Rescore the same examples for factual correctness.
When should variant selection stop?|Before held-out scoring, with configurations and budgets recorded.
Why can exact hashes miss leakage?|Paraphrases and regenerated variants can share a template despite distinct bytes.
Why resample the same cases for both adapters?|Pairing preserves shared case difficulty in the estimated difference.
What base model should load the adapter?|Use the pinned training revision and matching tokenizer and prompt format.
When is a cheaper adapter preferable?|When it satisfies quality and safety thresholds at lower total cost.
Why distinguish LoRA from SFT in a memo?|LoRA specifies trainable weights. SFT specifies an objective. They can be combined.
What must happen to an extra tool argument?|Reject it before dispatch under a closed schema.
Can a well-typed ticket ID still be forbidden?|Yes. Authorize the current user against the requested ticket.
How should an unknown tool name behave?|Return a structured denial without invoking any handler.
Why fetch the ticket before choosing a policy?|The ticket identifies the applicable policy. Without it the decision is unsupported.
When should a planner ask for clarification?|When an essential ID is missing and another identical lookup cannot resolve it.
What separates a valid abstention from a failed plan?|The fixture specifies insufficient evidence and an allowed stop reason.
Which facts can outlive a turn?|Only verified facts with explicit scope, retention and provenance.
Why filter ownership before ranking memories?|A foreign match must never enter the candidate set.
How can memory hurt a corrected request?|An older fact may override the correction. Compare the same turns with memory disabled.
Why include a deterministic route?|It establishes what fixed rules can solve without adaptive planning.
How do you catch a fabricated evidence ID?|Check membership in the actual tool results for this request.
How do you spot a missing control run?|Compare the expected case-by-method matrix with observed unique keys.
What prevents a planner from cycling forever?|Require a decreasing call or time budget and a terminal transition.
Where should a result cap be enforced?|Validate the request before dispatch and bound the response in the tool.
Can a planner change tools after a timeout?|Only within the allowed transitions and remaining shared budget.
How does an empty result differ from a timeout?|An empty successful lookup is evidence. A timeout leaves the result unknown.
A verified address correction conflicts with memory. What prevents a stale tool call?|Invalidate the old record before planning. Reject ambiguous inputs and verify with a spy that no stale request reached the handler.
Which trace fields make a retry reproducible?|Record ordered inputs, tool versions, observations, elapsed time and stop reasons.
Why share a call cap across methods?|Extra attempts could explain a gain attributed to planning.
How can identical case IDs conceal different inputs?|Compare canonical request and tool snapshot digests too.
When can one extra correct answer be misleading?|Eight development cases give a noisy estimate and may have guided tuning.
Which performance claim is unsupported by offline replay?|Current live service latency cannot be measured from stored replies.
How do you locate a shared failure across methods?|Align traces by case and inspect the first incorrect observation or decision.
When should you retain the fixed workflow?|When adaptation adds cost or risk without a reliable useful gain.
Can a memory slice contain a routing error?|Yes. Slices describe intended challenges and labels describe observed failures.
What makes a new case too similar to development?|A reused solution pattern or near-identical fixture can leak the target.
Why seal cases before evaluating workflows?|It prevents adjusting difficulty in response to outputs.
Why derive the oracle independently?|Shared implementation mistakes can make incorrect predictions appear correct.
What should happen to a disputed key before sealing?|Clarify or replace the ambiguous case and log the decision.
What does a changed manifest digest imply?|The inputs differ. Stop until the version is reconciled.
Why use absolute tolerance near zero?|Relative error becomes unstable or undefined for tiny references.
How would you label a timeout followed by fabrication?|Record timeout as the initiating fault and fabrication as a separate harmful outcome.
What if two outputs share a case ID?|Flag a duplicate and apply the frozen rule instead of picking the better score.
Why measure human agreement before judging models?|Ambiguous criteria can make human labels inconsistent too.
What signals position bias in a swapped pair?|The judge favors the same display slot after answer identities switch.
Why reserve labels after rubric tuning?|Reusing calibration examples overstates agreement on unseen judgments.
Could a statistically positive gain still fail the gate?|Yes, if it falls below the preregistered practical margin.
Which revisions belong in an evaluation lock?|Pin the workflow, prompt, model, scorer, data, seeds and judge.
What record should a thrown exception produce?|A failure row with case and workflow IDs, trace and failure code.
What if only one held-out hash differs?|Pause the run and reconcile the manifest before scoring.
How do retries affect budget fairness?|Charge retries to the same total token, time and call limits.
Why store raw answers separately from scores?|A revised scorer can be audited without regenerating predictions.
Where do missing predictions belong?|Keep them in the planned denominator and report missingness separately.
Why report slice counts with percentages?|Small denominators make large apparent gaps easy to obtain by chance.
What is resampled in a paired interval?|Draw case indices with replacement, preserving all methods for each draw.
How do you audit a scorecard independently?|Recompute from immutable raw outputs with the pinned scorer and compare totals.
Can a judge reversal erase a severe incident?|Only after evidence-backed adjudication under the frozen severity rules.
When should the release be vetoed despite better accuracy?|When a predefined safety or reliability limit is breached.
Why separate prompt and output lengths?|They load prefill and decoding differently.
Why pin the tokenizer for a serving test?|Changing segmentation changes workload even with identical text.
What is a replay unable to establish by itself?|Simulated timings cannot prove real production latency.
Why does KV memory grow during generation?|Each retained token adds keys and values at every layer.
What can push peak memory beyond weight size?|Activations, temporary buffers, KV cache and allocator overhead.
Why compare allocated and reserved memory?|Caching can retain blocks beyond active tensor usage.
Why exclude warm-up from steady-state latency?|First-use initialization distorts repeat request timings.
Which stage normally dominates time to first token for long prompts?|Prefill processes the entire prompt before generation.
Why can p95 rise as median latency falls?|Queueing or long requests can worsen the tail while common requests improve.
How can batching raise both throughput and wait time?|Sharing computation improves utilization while requests wait for admission.
What should bound concurrency besides memory?|Queueing delay and the tail latency objective.
What does saturation look like on a throughput curve?|More concurrency adds delay with little additional completed work.
Why account for idle time in unit pricing?|Paid capacity can remain unused and still incur cost.
Why divide total spend by successful tasks?|Failed requests also consume resources needed to deliver useful results.
When is a serving policy dominated?|Another is at least as good on every objective and strictly better on one.
Why check confidence against actual errors?|An overconfident cheap model can hide risky requests.
Why tune the router on development only?|Choosing a threshold on test labels biases the reported savings.
What must happen before invoking an expensive fallback?|Check remaining cost, latency and safety budgets.
Should an expired request retry automatically?|No. Stop at the deadline and return a recorded failure or safe fallback.
Why track severe errors separately from average quality?|Rare unacceptable outcomes may be invisible in aggregate accuracy.
What would reveal a routing regression?|A fresh slice where the router loses quality or spends more than the control.
Why repeat benchmarks across independent runs?|One run cannot expose variability from contention and warm-up.
Which deployment assumptions limit portability?|Hardware, traffic mix, concurrency and pricing may differ.
What evidence makes a serving recommendation auditable?|Raw traces, unit prices, workload mix and a reproducible cost calculation.
Why change only one agent decision?|Attribution becomes ambiguous when multiple policies change together.
What makes a claimed improvement falsifiable?|A measurable endpoint, comparator and minimum gain fixed in advance.
Why reserve a fresh split for the capstone?|Repeated development choices adapt to known examples.
Why enumerate allowed variants in advance?|It bounds search and makes selection pressure visible.
Which cost should failed trials consume?|Charge all attempts to the shared trial and token budget.
Why keep the scorer outside the search loop?|A variant must never alter how its own performance is measured.
What distinguishes a trial ID from a Git revision?|One identifies a run configuration and attempt, the other identifies source code.
Can the same seed guarantee exact reproduction?|No. Dependencies, data and hardware kernels can differ.
How should a resumed trial avoid double counting?|Use a unique trial key and commit results atomically.
Why run a fixed control before search?|It anchors performance under the same evaluation protocol.
When should a promising search still stop?|At any predeclared safety, trial or cost boundary.
Why retain failed configurations in the ledger?|Hiding failures understates cost and selection bias.
What freezes the winner before final scoring?|A versioned manifest of configuration, artifacts and code.
How can manual review introduce bias?|Knowing which variant won can influence labels. Blind the reviewer.
Why match the control budget on untouched cases?|It separates the policy effect from extra computation.
What does a clean lockfile rebuild test?|Whether recorded dependencies suffice without hidden local packages.
What if a second seed reverses the result?|Report instability and avoid claiming a robust improvement.
Which cases should you inspect after divergent runs?|Pair IDs and trace the largest decision changes to their first divergence.
What belongs in a figure caption for a comparison?|Metric, units, sample size, comparator and interval definition.
Why include negative results?|They constrain the claim and document alternatives already tested.
How can a reader trace a result to its data?|Connect figure, run IDs, manifest and original source with transformation history.
What counts as an independent reproduction?|Rebuild from documented inputs and compare against declared tolerances.
Which failure belongs in the defense demo?|One that exposes a real limitation and the evidence for the fallback.
What should a final decision memo explicitly recommend?|Adopt, reject or defer against stated criteria and name the remaining uncertainty.
Where should an exam fee be confirmed?|Check the official certification and registration pages for local taxes before approval.
How do you distinguish an untested domain from a strength?|Use scenario evidence against each official objective.
Why avoid inferring readiness from sample questions alone?|The sample is small and may not represent current domain weights.
How should a renamed cloud service be mapped?|Match the capability and workflow in current official documentation.
When is custom training justified over AutoML?|When required architecture or training behavior exceeds managed options.
Why evaluate a prototype before scaling training?|Verify the objective and pipeline before spending distributed compute.
What temporal SQL split leaks information?|One that includes future outcomes or features unavailable at prediction time.
Why can accuracy mislead on rare events?|Predicting the majority class can hide almost every positive miss.
What does a local SQL walkthrough leave unverified?|Managed execution, permissions, billing and real service behavior.
When is a streaming pipeline preferable to batch SQL?|When events require continuous low-latency processing with time windows.
Which permission should a shared notebook receive?|Only the dataset and operations required by its specific workload.
What should happen to malformed ingestion records?|Quarantine them with a reason and track counts before training.
Why version models in a registry?|Tie a deployable artifact to its evaluation, approval and rollback target.
When is batch prediction preferable?|When results can wait and throughput matters more than immediate response.
Which signal should stop a canary?|A predefined deterioration in safety, quality or latency relative to control.
Can a feature explanation establish fairness?|No. Compare subgroup outcomes and inspect data collection too.
How is grounding distinct from safety?|A claim can be supported by evidence yet still be unsafe.
Which cases need human review first?|High-impact, uncertain or anomalous decisions under explicit escalation rules.
How should weak domains be prioritized?|Combine observed errors with domain weight and confidence in the evidence.
How can you prove a missed scenario was learned?|Solve a changed scenario and explain why the distractors fail.
Why reserve review time after a timed mock?|Separate knowledge gaps from pacing and reading mistakes.
What should be recorded at the mock midpoint?|Elapsed time, unanswered items and low-confidence decisions.
What must be checked beyond a practice score?|Domain gaps, time management, authorization and total cost.
What if the exam slot or approval is missing?|Use the block for review and leave the credential unearned.`.split('\n').map(line=>line.split('|'));
function recallPair(i){
 const [q,formula,value,reason]=program.cases[i];
 return [transferCards[i],[q,formula+' = '+value+'. '+reason]];
}

const memoryQuestions=[
 ['Can a fresh timestamp prove ownership?','No. Verify scope and owner before checking recency.'],
 ['Two trusted sources disagree and neither supersedes the other. What now?','Ask for clarification without dispatching the action.'],
 ['How do you isolate a memory regression?','Replay the same turns with memory disabled and compare the first differing action.']
];
