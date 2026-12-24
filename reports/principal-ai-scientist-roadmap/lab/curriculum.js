const program = {
 "topics": {
  "numbers": {
   "name": "Numbers and arithmetic",
   "domain": "Mathematics",
   "required": [],
   "anchor": "session-1",
   "kind": "refresher",
   "definition": "A number measures a count or quantity",
   "outcome": "Split 12 samples into 3 equal groups",
   "minutes": 15,
   "difficulty": 1,
   "prior": "unconfirmed",
   "sessions": [
    "session-1"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 4,
   "unlocks": [
    "algebra",
    "vectors",
    "prob"
   ],
   "related": [
    "python",
    "git",
    "testing",
    "numpy",
    "repro"
   ],
   "root": true,
   "recommended": [],
   "link": "#concept/numbers",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Split 12 samples into 3 equal groups. Explain how to check your result.",
   "criteria": "Split 12 samples into 3 equal groups. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to pin Python, NumPy and pytest.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://docs.python.org/3/tutorial/introduction.html",
    "section": "3.1.1. Numbers",
    "status": "reviewed",
    "minutes": 15,
    "rationale": "Direct reference for Numbers and arithmetic."
   }
  },
  "algebra": {
   "name": "Elementary algebra",
   "domain": "Mathematics",
   "required": [
    "numbers"
   ],
   "anchor": "session-2",
   "kind": "refresher",
   "definition": "Variables stand for quantities subject to equations",
   "outcome": "Solve 3x + 2 = 14 by reversing operations",
   "minutes": 15,
   "difficulty": 1,
   "prior": "unconfirmed",
   "sessions": [
    "session-2",
    "session-49"
   ],
   "labs": [
    "lab-1",
    "lab-3"
   ],
   "index": 11,
   "unlocks": [
    "functions",
    "linear",
    "stats",
    "derivation"
   ],
   "related": [
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/algebra",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Solve 3x + 2 = 14 by reversing operations. Explain how to check your result.",
   "criteria": "Solve 3x + 2 = 14 by reversing operations. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att",
    "act"
   ],
   "primary": {
    "url": "https://tutorial.math.lamar.edu/Classes/Alg/SolveLinearEqns.aspx",
    "section": "Process for Solving Linear Equations",
    "status": "reviewed",
    "minutes": 15,
    "rationale": "Follow the inverse operations through the first worked equation. Check the result by substitution.",
    "previousUrl": "https://tutorial.math.lamar.edu/Classes/Alg/FunctionDefn.aspx",
    "practice": "Solve 3x + 2 = 14 and verify it.",
    "solution": "Subtract 2 from both sides to get 3x = 12. Divide by 3 to get x = 4. Substitution gives 14.",
    "verifyText": "subtract"
   }
  },
  "functions": {
   "name": "Functions",
   "domain": "Mathematics",
   "required": [
    "algebra"
   ],
   "anchor": "session-2",
   "kind": "refresher",
   "definition": "A rule assigns one output to each allowed input",
   "outcome": "Trace a scalar through two composed functions",
   "minutes": 15,
   "difficulty": 1,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 17,
   "unlocks": [
    "exp",
    "calc",
    "activation"
   ],
   "related": [
    "algebra",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/functions",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Trace a scalar through two composed functions. Explain how to check your result.",
   "criteria": "Trace a scalar through two composed functions. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://tutorial.math.lamar.edu/Classes/Alg/FunctionDefn.aspx",
    "section": "Section 3.4 : The Definition of a Function",
    "status": "reviewed",
    "minutes": 15,
    "rationale": "Direct reference for Functions."
   }
  },
  "vectors": {
   "name": "Vectors",
   "domain": "Mathematics",
   "required": [
    "numbers"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "An ordered list represents coordinates in a basis",
   "outcome": "Add two feature rows coordinate by coordinate",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 5,
   "unlocks": [
    "dimensions",
    "dot",
    "norm"
   ],
   "related": [
    "algebra",
    "functions",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/vectors",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Add two feature rows coordinate by coordinate. Explain how to check your result.",
   "criteria": "Add two feature rows coordinate by coordinate. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "math",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "section": "1.3.1.2 Vectors",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Vectors."
   }
  },
  "dimensions": {
   "name": "Dimensions",
   "domain": "Mathematics",
   "required": [
    "vectors"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Shape lists the length of each axis",
   "outcome": "Label the token and feature axes of a batch",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 6,
   "unlocks": [
    "matmul",
    "numpy",
    "residual",
    "sequence",
    "mask",
    "mem"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/dimensions",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Label the token and feature axes of a batch. Explain how to check your result.",
   "criteria": "Label the token and feature axes of a batch. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "math",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "section": "1.3.1 Scalars, Vectors, Matrices, and Tensors",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Dimensions."
   }
  },
  "dot": {
   "name": "Dot products",
   "domain": "Mathematics",
   "required": [
    "vectors"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Multiply matching coordinates then sum",
   "outcome": "Compute a query and key similarity by hand",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 9,
   "unlocks": [
    "matmul",
    "scale",
    "vector"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/dot",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Compute a query and key similarity by hand. Explain how to check your result.",
   "criteria": "Compute a query and key similarity by hand. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "math",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "section": "1.3.3.1 Dot Products",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Dot products."
   }
  },
  "matmul": {
   "name": "Matrix multiplication",
   "domain": "Mathematics",
   "required": [
    "dot",
    "dimensions"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Each output entry pairs a left row with a right column",
   "outcome": "Multiply a 2×3 matrix by a 3×2 matrix",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 10,
   "unlocks": [
    "linear",
    "embedding",
    "lora",
    "compute"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [
    "algebra"
   ],
   "link": "#concept/matmul",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Multiply a 2×3 matrix by a 3×2 matrix. Explain how to check your result.",
   "criteria": "Multiply a 2×3 matrix by a 3×2 matrix. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "math",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "section": "1.3.3.3 Matrix–Matrix Products",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Matrix multiplication."
   }
  },
  "linear": {
   "name": "Linear algebra",
   "domain": "Mathematics",
   "required": [
    "matmul",
    "algebra"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Linear maps preserve sums and scalar multiplication",
   "outcome": "Test whether adding a bias preserves linearity",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 12,
   "unlocks": [
    "projection",
    "matrixcalc",
    "classical",
    "nn"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/linear",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Test whether adding a bias preserves linearity. Explain how to check your result.",
   "criteria": "Test whether adding a bias preserves linearity. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "math",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_mdl-linear-algebra/mdl-linear-maps.html",
    "section": "21.2.1 Linear Maps",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Linear algebra."
   }
  },
  "projection": {
   "name": "Projections",
   "domain": "Mathematics",
   "required": [
    "linear"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "A learned projection maps features into a new coordinate space without necessarily being orthogonal",
   "outcome": "Derive the shape of XW for one head",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 13,
   "unlocks": [
    "attention"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/projection",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Derive the shape of XW for one head. Explain how to check your result.",
   "criteria": "Derive the shape of XW for one head. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "math",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_attention/multihead-attention.html",
    "section": "10.3.3.1 Projected Heads",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Trace one query projection and stop before combining heads. The head width determines the output columns.",
    "previousUrl": "https://d2l.ai/chapter_mdl-linear-algebra/mdl-linear-maps.html",
    "practice": "Six tokens have width 12. A query weight has shape 12 × 4. What survives the product?",
    "solution": "The width-12 axes contract. Each of six token rows produces four coordinates, so Q is 6 × 4.",
    "verifyText": "projection"
   }
  },
  "prob": {
   "name": "Probability",
   "domain": "Mathematics",
   "required": [
    "numbers"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Nonnegative event weights total one across disjoint exhaustive outcomes",
   "outcome": "Normalize counts into token probabilities",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 14,
   "unlocks": [
    "stats",
    "softmax",
    "info",
    "bayes",
    "mask",
    "rl",
    "gen"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/prob",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Normalize counts into token probabilities. Explain how to check your result.",
   "criteria": "Normalize counts into token probabilities. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/probability.html",
    "section": "1.6.2 Events and Random Variables",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Probability."
   }
  },
  "exp": {
   "name": "Exponentials",
   "domain": "Mathematics",
   "required": [
    "functions"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Equal increments in input multiply output by a fixed factor",
   "outcome": "Compare exp(x+1) with exp(x)",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 18,
   "unlocks": [
    "log",
    "softmax"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/exp",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Compare exp(x+1) with exp(x). Explain how to check your result.",
   "criteria": "Compare exp(x+1) with exp(x). Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://docs.python.org/3/library/math.html",
    "section": "Power, exponential and logarithmic functions",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Exponentials."
   }
  },
  "log": {
   "name": "Logarithms",
   "domain": "Mathematics",
   "required": [
    "exp"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "A logarithm recovers the exponent producing a positive number",
   "outcome": "Convert a likelihood product into a sum",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 20,
   "unlocks": [
    "stable",
    "info",
    "scaling",
    "dpo"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/log",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Convert a likelihood product into a sum. Explain how to check your result.",
   "criteria": "Convert a likelihood product into a sum. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://docs.python.org/3/library/math.html",
    "section": "Power, exponential and logarithmic functions",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Logarithms."
   }
  },
  "stats": {
   "name": "Statistics",
   "domain": "Mathematics",
   "required": [
    "prob",
    "algebra"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Sample summaries estimate population properties",
   "outcome": "Calculate mean and population variance of three scores",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2",
    "session-23",
    "session-91",
    "session-105"
   ],
   "labs": [
    "lab-1",
    "lab-4",
    "lab-5"
   ],
   "index": 15,
   "unlocks": [
    "scale",
    "causal",
    "design",
    "uncertainty",
    "classical",
    "init",
    "norm",
    "reading"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/stats",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Calculate mean and population variance of three scores. Explain how to check your result.",
   "criteria": "Calculate mean and population variance of three scores. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att",
    "judge",
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/probability.html",
    "section": "1.6.3 Expectation and Variance",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Statistics."
   }
  },
  "scale": {
   "name": "Variance scaling",
   "domain": "Mathematics",
   "required": [
    "stats",
    "dot"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Independent unit variance product terms give variance proportional to head width",
   "outcome": "Justify division by the square root of head width",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 16,
   "unlocks": [
    "attention"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "softmax",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/scale",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Justify division by the square root of head width. Explain how to check your result.",
   "criteria": "Justify division by the square root of head width. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_attention/attention-scoring.html",
    "section": "10.2.1.2 Score Variance and the \\(1/\\sqrt{d}\\) Factor",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Variance scaling."
   }
  },
  "softmax": {
   "name": "Softmax",
   "domain": "Mathematics",
   "required": [
    "exp",
    "prob"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Exponentials divided by their sum turn logits into a distribution",
   "outcome": "Normalize two equal logits",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 19,
   "unlocks": [
    "stable",
    "attention",
    "distill"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "stable",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/softmax",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Normalize two equal logits. Explain how to check your result.",
   "criteria": "Normalize two equal logits. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "loss",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_linear-classification/softmax-regression.html",
    "section": "3.1.1.3 The Softmax",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Softmax."
   }
  },
  "stable": {
   "name": "Numerical stability",
   "domain": "Mathematics",
   "required": [
    "softmax",
    "log"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Equivalent expressions can have different rounding and overflow errors",
   "outcome": "Show why subtracting the largest logit preserves probabilities",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2",
    "session-79"
   ],
   "labs": [
    "lab-1",
    "lab-4"
   ],
   "index": 21,
   "unlocks": [
    "attention"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "tokens",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/stable",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Show why subtracting the largest logit preserves probabilities. Explain how to check your result.",
   "criteria": "Show why subtracting the largest logit preserves probabilities. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "loss",
   "papers": [
    "att",
    "judge"
   ],
   "primary": {
    "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.softmax.html",
    "section": "softmax — SciPy v1.18.0 Manual",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Numerical stability."
   }
  },
  "calc": {
   "name": "Calculus",
   "domain": "Mathematics",
   "required": [
    "functions"
   ],
   "anchor": "session-10",
   "kind": "essential",
   "definition": "A derivative measures local rate of change",
   "outcome": "Approximate a slope by a central difference",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-10"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 39,
   "unlocks": [
    "matrixcalc",
    "opt",
    "convex"
   ],
   "related": [
    "info",
    "classical"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/calc",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Approximate a slope by a central difference. Explain how to check your result.",
   "criteria": "Approximate a slope by a central difference. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive cross entropy.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/calculus.html",
    "section": "1.4 Calculus",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Calculus."
   }
  },
  "matrixcalc": {
   "name": "Matrix calculus",
   "domain": "Mathematics",
   "required": [
    "calc",
    "linear"
   ],
   "anchor": "session-11",
   "kind": "essential",
   "definition": "Array derivatives track how each output changes with each input",
   "outcome": "Derive the input gradient for a scalar linear loss",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-11"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 40,
   "unlocks": [
    "backprop"
   ],
   "related": [
    "backprop"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/matrixcalc",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Derive the input gradient for a scalar linear loss. Explain how to check your result.",
   "criteria": "Derive the input gradient for a scalar linear loss. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to check finite differences.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_mdl-calculus/mdl-matrix-calculus.html",
    "section": "22.4 Matrix Calculus",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Matrix calculus."
   }
  },
  "info": {
   "name": "Information theory",
   "domain": "Mathematics",
   "required": [
    "log",
    "prob"
   ],
   "anchor": "session-10",
   "kind": "essential",
   "definition": "Surprisal measures information as negative log probability",
   "outcome": "Compare the code lengths of common and rare tokens",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-10"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 38,
   "unlocks": [
    "pretrain"
   ],
   "related": [
    "calc",
    "classical"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/info",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare the code lengths of common and rare tokens. Explain how to check your result.",
   "criteria": "Compare the code lengths of common and rare tokens. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive cross entropy.",
   "ref": "loss",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_linear-classification/softmax-regression.html",
    "section": "3.1.2.3 Entropy and Cross-Entropy",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Information theory."
   }
  },
  "bayes": {
   "name": "Bayesian reasoning",
   "domain": "Mathematics",
   "required": [
    "prob"
   ],
   "anchor": "session-45",
   "kind": "recommended",
   "definition": "Posterior probabilities combine prior odds and likelihood ratios",
   "outcome": "Update odds after a noisy positive verifier result",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-45"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 97,
   "unlocks": [],
   "related": [
    "uncertainty"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/bayes",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Update odds after a noisy positive verifier result. Explain how to check your result.",
   "criteria": "Update odds after a noisy positive verifier result. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to score held-out families and compute paired intervals.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_mdl-probability-statistics/mdl-naive-bayes.html",
    "section": "24.11.1 Bayes’ Rule for Classification",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Bayesian reasoning."
   }
  },
  "opt": {
   "name": "Optimization",
   "domain": "Mathematics",
   "required": [
    "calc"
   ],
   "anchor": "session-12",
   "kind": "essential",
   "definition": "An update searches for parameters lowering an objective",
   "outcome": "Trace two steps down a quadratic",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-12"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 43,
   "unlocks": [
    "reg",
    "optimizers",
    "rl"
   ],
   "related": [
    "convex",
    "pretrain",
    "gen"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/opt",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Trace two steps down a quadratic. Explain how to check your result.",
   "criteria": "Trace two steps down a quadratic. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to train a tiny NumPy baseline and save weights.",
   "ref": "train",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_optimization/gd.html",
    "section": "9.1 Landscapes and Gradient Descent",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Optimization."
   }
  },
  "convex": {
   "name": "Convexity",
   "domain": "Mathematics",
   "required": [
    "calc"
   ],
   "anchor": "session-12",
   "kind": "refresher",
   "definition": "Chords between function values bound a convex function from above",
   "outcome": "Contrast quadratic and double-well objectives",
   "minutes": 15,
   "difficulty": 1,
   "prior": "unconfirmed",
   "sessions": [
    "session-12"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 98,
   "unlocks": [],
   "related": [
    "opt",
    "pretrain",
    "gen"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/convex",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Contrast quadratic and double-well objectives. Explain how to check your result.",
   "criteria": "Contrast quadratic and double-well objectives. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to train a tiny NumPy baseline and save weights.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_mdl-optimization/mdl-convexity.html",
    "section": "23.3 Convexity",
    "status": "reviewed",
    "minutes": 15,
    "rationale": "Worked textbook treatment of Convexity."
   }
  },
  "causal": {
   "name": "Causal inference",
   "domain": "Mathematics",
   "required": [
    "stats"
   ],
   "anchor": "session-85",
   "kind": "recommended",
   "definition": "An intervention effect contrasts potential outcomes",
   "outcome": "Draw a confounder for observed latency and retention",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-85"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 99,
   "unlocks": [
    "causalml"
   ],
   "related": [
    "causalml",
    "significance"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/causal",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Draw a confounder for observed latency and retention. Explain how to check your result.",
   "criteria": "Draw a confounder for observed latency and retention. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to predefine paired metrics and margins.",
   "ref": null,
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://www.pywhy.org/dowhy/v0.11.1/user_guide/causal_tasks/estimating_causal_effects/index.html",
    "section": "Estimating Causal Effects — DoWhy documentation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Causal inference."
   }
  },
  "design": {
   "name": "Experimental design",
   "domain": "Mathematics",
   "required": [
    "stats"
   ],
   "anchor": "session-21",
   "kind": "essential",
   "definition": "Controls isolate a factor while limiting systematic bias",
   "outcome": "Match compute budgets before comparing runs",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-21",
    "session-43",
    "session-67",
    "session-85",
    "session-89"
   ],
   "labs": [
    "lab-1",
    "lab-2",
    "lab-3",
    "lab-4"
   ],
   "index": 50,
   "unlocks": [
    "evaluation",
    "scaling",
    "experiment"
   ],
   "related": [
    "leak",
    "general",
    "evaluation",
    "scaling",
    "compute",
    "experiment"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/design",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Match compute budgets before comparing runs. Explain how to check your result.",
   "criteria": "Match compute budgets before comparing runs. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": "rct",
   "papers": [
    "att",
    "rank",
    "act",
    "judge"
   ],
   "primary": {
    "url": "https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm",
    "section": "Completely randomized designs",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Experimental design."
   }
  },
  "uncertainty": {
   "name": "Uncertainty",
   "domain": "Mathematics",
   "required": [
    "stats"
   ],
   "anchor": "session-45",
   "kind": "essential",
   "definition": "An estimate varies across plausible samples",
   "outcome": "Resample paired differences and explain the interval",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-45",
    "session-85",
    "session-93",
    "session-138"
   ],
   "labs": [
    "lab-2",
    "lab-4",
    "lab-6"
   ],
   "index": 68,
   "unlocks": [
    "significance"
   ],
   "related": [
    "bayes"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/uncertainty",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Resample paired differences and explain the interval. Explain how to check your result.",
   "criteria": "Resample paired differences and explain the interval. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to score held-out families and compute paired intervals.",
   "ref": "boot",
   "papers": [
    "rank",
    "judge",
    "pref"
   ],
   "primary": {
    "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html",
    "section": "bootstrap",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Uncertainty."
   }
  },
  "python": {
   "name": "Research Python",
   "domain": "Engineering",
   "required": [],
   "anchor": "session-1",
   "kind": "essential",
   "definition": "A reproducible script converts recorded inputs to outputs",
   "outcome": "Write a deterministic sum function",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-1"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 0,
   "unlocks": [
    "testing",
    "numpy",
    "tokens"
   ],
   "related": [
    "numbers",
    "git",
    "testing",
    "numpy",
    "repro"
   ],
   "root": true,
   "recommended": [],
   "link": "#concept/python",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Write a deterministic sum function. Explain how to check your result.",
   "criteria": "Write a deterministic sum function. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to pin Python, NumPy and pytest.",
   "ref": "venv",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://docs.python.org/3/tutorial/controlflow.html",
    "section": "4.8. Defining Functions",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Research Python."
   }
  },
  "git": {
   "name": "Git",
   "domain": "Engineering",
   "required": [],
   "anchor": "session-1",
   "kind": "essential",
   "definition": "A commit identifies a snapshot and its history",
   "outcome": "Distinguish a commit from a moving branch",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-1",
    "session-31",
    "session-78",
    "session-98",
    "session-127"
   ],
   "labs": [
    "lab-1",
    "lab-2",
    "lab-4",
    "lab-5",
    "lab-6"
   ],
   "index": 2,
   "unlocks": [
    "repro"
   ],
   "related": [
    "numbers",
    "python",
    "testing",
    "numpy",
    "repro"
   ],
   "root": true,
   "recommended": [],
   "link": "#concept/git",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Distinguish a commit from a moving branch. Explain how to check your result.",
   "criteria": "Distinguish a commit from a moving branch. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to pin Python, NumPy and pytest.",
   "ref": "git",
   "papers": [
    "att",
    "rank",
    "judge",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository",
    "section": "Recording Changes to the Repository",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Git."
   }
  },
  "testing": {
   "name": "Testing",
   "domain": "Engineering",
   "required": [
    "python"
   ],
   "anchor": "session-1",
   "kind": "essential",
   "definition": "An assertion compares behavior against an independent expectation",
   "outcome": "Make a boundary test fail then pass",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-1",
    "session-5",
    "session-29",
    "session-42",
    "session-51",
    "session-53",
    "session-56",
    "session-65",
    "session-79",
    "session-81",
    "session-87",
    "session-126"
   ],
   "labs": [
    "lab-1",
    "lab-2",
    "lab-3",
    "lab-4",
    "lab-6"
   ],
   "index": 1,
   "unlocks": [
    "repro",
    "verify",
    "tools"
   ],
   "related": [
    "numbers",
    "python",
    "git",
    "numpy",
    "repro"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/testing",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Make a boundary test fail then pass. Explain how to check your result.",
   "criteria": "Make a boundary test fail then pass. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to pin Python, NumPy and pytest.",
   "ref": "start",
   "papers": [
    "att",
    "rank",
    "act",
    "judge",
    "pref"
   ],
   "primary": {
    "url": "https://docs.pytest.org/en/stable/getting-started.html",
    "section": "Create your first test",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Testing."
   }
  },
  "numpy": {
   "name": "NumPy",
   "domain": "Engineering",
   "required": [
    "python",
    "dimensions"
   ],
   "anchor": "session-1",
   "kind": "essential",
   "definition": "Arrays hold typed values along named-by-position axes",
   "outcome": "Create and reshape six integers",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-1"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 7,
   "unlocks": [
    "broadcast",
    "torch"
   ],
   "related": [
    "numbers",
    "python",
    "git",
    "testing",
    "repro"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/numpy",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Create and reshape six integers. Explain how to check your result.",
   "criteria": "Create and reshape six integers. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to pin Python, NumPy and pytest.",
   "ref": "numpy",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://numpy.org/doc/stable/user/quickstart.html",
    "section": "NumPy quickstart",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for NumPy."
   }
  },
  "broadcast": {
   "name": "Broadcasting",
   "domain": "Engineering",
   "required": [
    "numpy"
   ],
   "anchor": "session-3",
   "kind": "essential",
   "definition": "Trailing axes align when equal or one",
   "outcome": "Predict a batch plus bias shape",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-3"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 25,
   "unlocks": [
    "vectorize",
    "masked"
   ],
   "related": [
    "vectorize",
    "mask",
    "masked"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/broadcast",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Predict a batch plus bias shape. Explain how to check your result.",
   "criteria": "Predict a batch plus bias shape. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to implement masked NumPy attention and test future-token isolation.",
   "ref": "numpy",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://numpy.org/doc/stable/user/basics.broadcasting.html",
    "section": "General broadcasting rules",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Broadcasting."
   }
  },
  "vectorize": {
   "name": "Vectorization",
   "domain": "Engineering",
   "required": [
    "broadcast"
   ],
   "anchor": "session-3",
   "kind": "essential",
   "definition": "Array operations replace explicit element loops",
   "outcome": "Compare loop and batched scores",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-3"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 26,
   "unlocks": [
    "masked"
   ],
   "related": [
    "broadcast",
    "mask",
    "masked"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/vectorize",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Compare loop and batched scores. Explain how to check your result.",
   "criteria": "Compare loop and batched scores. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to implement masked NumPy attention and test future-token isolation.",
   "ref": "numpy",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://numpy.org/doc/stable/user/quickstart.html",
    "section": "NumPy quickstart",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Vectorization."
   }
  },
  "repro": {
   "name": "Reproducibility",
   "domain": "Engineering",
   "required": [
    "git",
    "testing"
   ],
   "anchor": "session-1",
   "kind": "essential",
   "definition": "Recorded inputs and environment enable an independent rerun",
   "outcome": "Specify versions and seed for a clean rerun",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-1",
    "session-20",
    "session-27",
    "session-31",
    "session-39",
    "session-46",
    "session-51",
    "session-54",
    "session-58",
    "session-66",
    "session-70",
    "session-78",
    "session-86",
    "session-99",
    "session-128",
    "session-129",
    "session-136",
    "session-141",
    "session-156",
    "session-157"
   ],
   "labs": [
    "google",
    "lab-1",
    "lab-2",
    "lab-3",
    "lab-4",
    "lab-5",
    "lab-6"
   ],
   "index": 3,
   "unlocks": [
    "replicate"
   ],
   "related": [
    "numbers",
    "python",
    "git",
    "testing",
    "numpy"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/repro",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Specify versions and seed for a clean rerun. Explain how to check your result.",
   "criteria": "Specify versions and seed for a clean rerun. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to pin Python, NumPy and pytest.",
   "ref": "seed",
   "papers": [
    "att",
    "rank",
    "act",
    "judge",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://docs.pytorch.org/docs/2.16/notes/randomness.html",
    "section": "Controlling sources of randomness",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Reproducibility."
   }
  },
  "torch": {
   "name": "PyTorch",
   "domain": "Engineering",
   "required": [
    "numpy"
   ],
   "anchor": "session-13",
   "kind": "essential",
   "definition": "Tensors carry dtype and device information",
   "outcome": "Port a NumPy matrix product to tensors",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-13",
    "session-14",
    "session-15",
    "session-18",
    "session-19",
    "session-36"
   ],
   "labs": [
    "lab-1",
    "lab-2"
   ],
   "index": 44,
   "unlocks": [
    "gpu",
    "autograd"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/torch",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Port a NumPy matrix product to tensors. Explain how to check your result.",
   "criteria": "Port a NumPy matrix product to tensors. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to map arrays to tensors.",
   "ref": "net",
   "papers": [
    "att",
    "rank"
   ],
   "primary": {
    "url": "https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html",
    "section": "Build the Neural Network",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for PyTorch."
   }
  },
  "gpu": {
   "name": "GPU fundamentals",
   "domain": "Engineering",
   "required": [
    "torch"
   ],
   "anchor": "session-38",
   "kind": "essential",
   "definition": "Parallel threads share limited memory bandwidth",
   "outcome": "Separate host transfer and kernel timing",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-38",
    "session-39",
    "session-102"
   ],
   "labs": [
    "lab-2",
    "lab-5"
   ],
   "index": 65,
   "unlocks": [
    "distributed",
    "efficient",
    "cuda"
   ],
   "related": [
    "mem"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/gpu",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Separate host transfer and kernel timing. Explain how to check your result.",
   "criteria": "Separate host transfer and kernel timing. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to verify trainable parameters, GPU access and cost cap.",
   "ref": null,
   "papers": [
    "rank",
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_appendix-tools-for-deep-learning/hardware.html",
    "section": "27.4.2 Discrete GPUs for Training",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of GPU fundamentals."
   }
  },
  "distributed": {
   "name": "Distributed computing",
   "domain": "Engineering",
   "required": [
    "gpu"
   ],
   "anchor": "session-102",
   "kind": "recommended",
   "definition": "Workers coordinate computation by communicating state",
   "outcome": "Estimate synchronization traffic per step",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-102"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 100,
   "unlocks": [
    "trainmulti"
   ],
   "related": [
    "cuda"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/distributed",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Estimate synchronization traffic per step. Explain how to check your result.",
   "criteria": "Estimate synchronization traffic per step. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to measure allocations with PyTorch Profiler.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/multiple-gpus.html",
    "section": "13.5.2 Data Parallelism by Hand",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Distributed computing."
   }
  },
  "classical": {
   "name": "Classical ML",
   "domain": "Machine learning",
   "required": [
    "linear",
    "stats"
   ],
   "anchor": "session-10",
   "kind": "essential",
   "definition": "A fitted predictor maps features to targets",
   "outcome": "Fit a linear baseline and measure residuals",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-10",
    "session-149",
    "session-153"
   ],
   "labs": [
    "google",
    "lab-1"
   ],
   "index": 37,
   "unlocks": [
    "leak",
    "reg",
    "baseline"
   ],
   "related": [
    "calc",
    "info"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/classical",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Fit a linear baseline and measure residuals. Explain how to check your result.",
   "criteria": "Fit a linear baseline and measure residuals. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive cross entropy.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_linear-regression/linear-regression.html",
    "section": "2.1 Linear Regression",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Classical ML."
   }
  },
  "leak": {
   "name": "Leakage",
   "domain": "Machine learning",
   "required": [
    "classical"
   ],
   "anchor": "session-21",
   "kind": "essential",
   "definition": "Unavailable information contaminates evaluation",
   "outcome": "Identify train and test template overlap",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-21",
    "session-26",
    "session-44",
    "session-68",
    "session-75",
    "session-77",
    "session-113",
    "session-133",
    "session-151"
   ],
   "labs": [
    "google",
    "lab-1",
    "lab-2",
    "lab-3",
    "lab-4",
    "lab-5",
    "lab-6"
   ],
   "index": 52,
   "unlocks": [
    "general",
    "synthetic"
   ],
   "related": [
    "design",
    "general",
    "evaluation",
    "scaling",
    "compute",
    "experiment"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/leak",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Identify train and test template overlap. Explain how to check your result.",
   "criteria": "Identify train and test template overlap. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": "leak",
   "papers": [
    "att",
    "rank",
    "act",
    "judge",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://scikit-learn.org/stable/common_pitfalls.html",
    "section": "12.2. Data leakage",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Leakage."
   }
  },
  "general": {
   "name": "Generalization",
   "domain": "Machine learning",
   "required": [
    "leak"
   ],
   "anchor": "session-21",
   "kind": "essential",
   "definition": "Performance on unseen samples measures transfer",
   "outcome": "Contrast training and validation curves",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-21",
    "session-23"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 53,
   "unlocks": [
    "bias",
    "evaluation",
    "continual"
   ],
   "related": [
    "design",
    "leak",
    "evaluation",
    "scaling",
    "compute",
    "experiment"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/general",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Contrast training and validation curves. Explain how to check your result.",
   "criteria": "Contrast training and validation curves. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_linear-regression/generalization.html",
    "section": "2.6 Generalization",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Generalization."
   }
  },
  "bias": {
   "name": "Bias and variance",
   "domain": "Machine learning",
   "required": [
    "general"
   ],
   "anchor": "session-23",
   "kind": "recommended",
   "definition": "Expected squared error separates systematic error and variation around the mean plus noise",
   "outcome": "Diagnose underfit and unstable estimates",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-23"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 101,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/bias",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Diagnose underfit and unstable estimates. Explain how to check your result.",
   "criteria": "Diagnose underfit and unstable estimates. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to explain noise and compute limits.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://scikit-learn.org/stable/auto_examples/ensemble/plot_bias_variance.html",
    "section": "Single estimator versus bagging: bias-variance decomposition",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Bias and variance."
   }
  },
  "reg": {
   "name": "Regularization",
   "domain": "Machine learning",
   "required": [
    "opt",
    "classical"
   ],
   "anchor": "session-16",
   "kind": "essential",
   "definition": "Penalties discourage overly complex fits",
   "outcome": "Compare the update with and without weight decay",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-16"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 45,
   "unlocks": [],
   "related": [
    "optimizers"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/reg",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare the update with and without weight decay. Explain how to check your result.",
   "criteria": "Compare the update with and without weight decay. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to set up DataLoader and AdamW.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_linear-regression/weight-decay.html",
    "section": "2.7 Weight Decay",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Regularization."
   }
  },
  "evaluation": {
   "name": "Evaluation",
   "domain": "Machine learning",
   "required": [
    "general",
    "design"
   ],
   "anchor": "session-21",
   "kind": "essential",
   "definition": "A metric under a specified protocol estimates task quality",
   "outcome": "Choose a denominator for failed predictions",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-21",
    "session-30",
    "session-45",
    "session-52",
    "session-57",
    "session-82",
    "session-84",
    "session-92",
    "session-111",
    "session-112",
    "session-135",
    "session-152"
   ],
   "labs": [
    "google",
    "lab-1",
    "lab-2",
    "lab-3",
    "lab-4",
    "lab-5",
    "lab-6"
   ],
   "index": 54,
   "unlocks": [
    "causalml",
    "search",
    "reliable",
    "safety",
    "robust",
    "bench",
    "impact"
   ],
   "related": [
    "design",
    "leak",
    "general",
    "scaling",
    "compute",
    "experiment"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/evaluation",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Choose a denominator for failed predictions. Explain how to check your result.",
   "criteria": "Choose a denominator for failed predictions. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": "metric",
   "papers": [
    "att",
    "rank",
    "act",
    "judge",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://scikit-learn.org/stable/modules/model_evaluation.html",
    "section": "3.4. Metrics and scoring: quantifying the quality of predictions",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Evaluation."
   }
  },
  "causalml": {
   "name": "Causal reasoning",
   "domain": "Machine learning",
   "required": [
    "causal",
    "evaluation"
   ],
   "anchor": "session-85",
   "kind": "recommended",
   "definition": "Prediction alone does not identify intervention effects",
   "outcome": "Name a missing identification assumption",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-85"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 102,
   "unlocks": [],
   "related": [
    "causal",
    "significance"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/causalml",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Name a missing identification assumption. Explain how to check your result.",
   "criteria": "Name a missing identification assumption. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to predefine paired metrics and margins.",
   "ref": null,
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://www.pywhy.org/dowhy/v0.11.1/user_guide/causal_tasks/estimating_causal_effects/index.html",
    "section": "Estimating Causal Effects — DoWhy documentation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Causal reasoning."
   }
  },
  "activation": {
   "name": "Activations",
   "domain": "Deep learning",
   "required": [
    "functions"
   ],
   "anchor": "session-7",
   "kind": "essential",
   "definition": "Nonlinearities bend an otherwise affine mapping",
   "outcome": "Trace ReLU on negative and positive inputs",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-7"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 33,
   "unlocks": [
    "nn"
   ],
   "related": [
    "norm",
    "residual"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/activation",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Trace ReLU on negative and positive inputs. Explain how to check your result.",
   "criteria": "Trace ReLU on negative and positive inputs. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to sketch residual paths and normalization.",
   "ref": "net",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html",
    "section": "4.1.4 Activation Functions",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Activations."
   }
  },
  "init": {
   "name": "Initialization",
   "domain": "Deep learning",
   "required": [
    "stats"
   ],
   "anchor": "session-8",
   "kind": "essential",
   "definition": "Initial parameter scales influence signal propagation",
   "outcome": "Predict what all-zero hidden weights do to symmetry",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-8"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 34,
   "unlocks": [
    "nn"
   ],
   "related": [
    "nn"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/init",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Predict what all-zero hidden weights do to symmetry. Explain how to check your result.",
   "criteria": "Predict what all-zero hidden weights do to symmetry. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to build a feed-forward block.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html",
    "section": "4.4 Numerical Stability and Initialization",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Initialization."
   }
  },
  "nn": {
   "name": "Neural networks from scratch",
   "domain": "Deep learning",
   "required": [
    "activation",
    "linear",
    "init"
   ],
   "anchor": "session-8",
   "kind": "essential",
   "definition": "Layers compose learned maps with nonlinearities",
   "outcome": "Compute a two-layer forward pass",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-8"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 35,
   "unlocks": [
    "backprop",
    "cnn",
    "rnn",
    "representation",
    "transformer",
    "gen"
   ],
   "related": [
    "init"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/nn",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Compute a two-layer forward pass. Explain how to check your result.",
   "criteria": "Compute a two-layer forward pass. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to build a feed-forward block.",
   "ref": "net",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html",
    "section": "4.1 Multilayer Perceptrons",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Neural networks from scratch."
   }
  },
  "backprop": {
   "name": "Backpropagation",
   "domain": "Deep learning",
   "required": [
    "matrixcalc",
    "nn"
   ],
   "anchor": "session-11",
   "kind": "essential",
   "definition": "Reverse accumulation applies local derivatives along every path",
   "outcome": "Sum gradient contributions at a shared weight",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-11"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 41,
   "unlocks": [
    "autograd",
    "optimizers",
    "pretrain",
    "trainmulti"
   ],
   "related": [
    "matrixcalc"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/backprop",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Sum gradient contributions at a shared weight. Explain how to check your result.",
   "criteria": "Sum gradient contributions at a shared weight. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to check finite differences.",
   "ref": "grad",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html",
    "section": "4.3 Backpropagation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Backpropagation."
   }
  },
  "autograd": {
   "name": "Autograd",
   "domain": "Deep learning",
   "required": [
    "backprop",
    "torch"
   ],
   "anchor": "session-17",
   "kind": "essential",
   "definition": "A recorded computation graph automates differentiation",
   "outcome": "Check gradients against finite differences",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-17"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 47,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/autograd",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Check gradients against finite differences. Explain how to check your result.",
   "criteria": "Check gradients against finite differences. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to test backward gradients.",
   "ref": "grad",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html",
    "section": "Automatic Differentiation with torch.autograd",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Autograd."
   }
  },
  "optimizers": {
   "name": "Optimizers",
   "domain": "Deep learning",
   "required": [
    "opt",
    "backprop"
   ],
   "anchor": "session-16",
   "kind": "essential",
   "definition": "Update rules transform gradients into parameter changes",
   "outcome": "Compare momentum and plain descent",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-16",
    "session-18"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 46,
   "unlocks": [],
   "related": [
    "reg"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/optimizers",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare momentum and plain descent. Explain how to check your result.",
   "criteria": "Compare momentum and plain descent. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to set up DataLoader and AdamW.",
   "ref": "train",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_optimization/momentum.html",
    "section": "9.4 Momentum",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Optimizers."
   }
  },
  "norm": {
   "name": "Normalization",
   "domain": "Deep learning",
   "required": [
    "stats",
    "vectors"
   ],
   "anchor": "session-7",
   "kind": "essential",
   "definition": "Centering and rescaling controls feature magnitudes",
   "outcome": "Normalize a row with a variance floor",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-7"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 31,
   "unlocks": [
    "transformer"
   ],
   "related": [
    "activation",
    "residual"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/norm",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Normalize a row with a variance floor. Explain how to check your result.",
   "criteria": "Normalize a row with a variance floor. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to sketch residual paths and normalization.",
   "ref": "att",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/transformer-block.html",
    "section": "11.1.2 Normalization",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Normalization."
   }
  },
  "residual": {
   "name": "Residuals",
   "domain": "Deep learning",
   "required": [
    "dimensions"
   ],
   "anchor": "session-7",
   "kind": "essential",
   "definition": "A skip path adds a block input to its update",
   "outcome": "Check shape compatibility before adding",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-7"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 32,
   "unlocks": [
    "transformer"
   ],
   "related": [
    "activation",
    "norm"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/residual",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Check shape compatibility before adding. Explain how to check your result.",
   "criteria": "Check shape compatibility before adding. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to sketch residual paths and normalization.",
   "ref": "att",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/transformer-block.html",
    "section": "11.1 The Transformer Block",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Residuals."
   }
  },
  "cnn": {
   "name": "CNNs",
   "domain": "Deep learning",
   "required": [
    "nn"
   ],
   "anchor": "session-9",
   "kind": "recommended",
   "definition": "A shared local kernel detects patterns across positions",
   "outcome": "Compute one valid convolution output",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-9"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 103,
   "unlocks": [],
   "related": [
    "rnn",
    "transformer"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/cnn",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compute one valid convolution output. Explain how to check your result.",
   "criteria": "Compute one valid convolution output. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to assemble the NumPy decoder and check shapes.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html",
    "section": "6.2 Convolutions for Images",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of CNNs."
   }
  },
  "sequence": {
   "name": "Sequence models",
   "domain": "Deep learning",
   "required": [
    "dimensions"
   ],
   "anchor": "session-6",
   "kind": "essential",
   "definition": "Conditional predictions depend on ordered context",
   "outcome": "Align each prefix with its next target",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-6"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 29,
   "unlocks": [
    "rnn",
    "position"
   ],
   "related": [
    "embedding",
    "position"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/sequence",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Align each prefix with its next target. Explain how to check your result.",
   "criteria": "Align each prefix with its next target. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to test positional encoding and shifted labels.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_recurrent-neural-networks/rnn.html",
    "section": "8.4 Recurrent Neural Networks",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Sequence models."
   }
  },
  "rnn": {
   "name": "RNNs",
   "domain": "Deep learning",
   "required": [
    "sequence",
    "nn"
   ],
   "anchor": "session-9",
   "kind": "recommended",
   "definition": "A recurrent cell updates a hidden summary across steps",
   "outcome": "Unroll a scalar recurrence twice",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-9"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 104,
   "unlocks": [],
   "related": [
    "cnn",
    "transformer"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/rnn",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Unroll a scalar recurrence twice. Explain how to check your result.",
   "criteria": "Unroll a scalar recurrence twice. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to assemble the NumPy decoder and check shapes.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_recurrent-neural-networks/rnn.html",
    "section": "8.4 Recurrent Neural Networks",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of RNNs."
   }
  },
  "embedding": {
   "name": "Embeddings",
   "domain": "Deep learning",
   "required": [
    "matmul"
   ],
   "anchor": "session-6",
   "kind": "essential",
   "definition": "A lookup maps discrete IDs into dense vectors",
   "outcome": "Select two rows from a token table",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-6",
    "session-14"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 28,
   "unlocks": [
    "representation",
    "position",
    "vector"
   ],
   "related": [
    "sequence",
    "position"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/embedding",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Select two rows from a token table. Explain how to check your result.",
   "criteria": "Select two rows from a token table. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to test positional encoding and shifted labels.",
   "ref": "att",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html",
    "section": "18.1 Word Embedding (word2vec)",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Embeddings."
   }
  },
  "representation": {
   "name": "Representation learning",
   "domain": "Deep learning",
   "required": [
    "embedding",
    "nn"
   ],
   "anchor": "session-14",
   "kind": "recommended",
   "definition": "Training changes features to retain task-relevant variation",
   "outcome": "Probe a frozen representation with a linear classifier",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-14"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 105,
   "unlocks": [
    "multi-modal"
   ],
   "related": [
    "rope"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/representation",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Probe a frozen representation with a linear classifier. Explain how to check your result.",
   "criteria": "Probe a frozen representation with a linear classifier. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to port embeddings and attention.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html",
    "section": "18.1 Word Embedding (word2vec)",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Representation learning."
   }
  },
  "tokens": {
   "name": "Tokenization",
   "domain": "Foundation models",
   "required": [
    "python"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "A tokenizer maps text into discrete units",
   "outcome": "Round-trip punctuation and unfamiliar text",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-2",
    "session-4",
    "session-5",
    "session-32"
   ],
   "labs": [
    "lab-1",
    "lab-2"
   ],
   "index": 8,
   "unlocks": [],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "attention",
    "derivation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/tokens",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Round-trip punctuation and unfamiliar text. Explain how to check your result.",
   "criteria": "Round-trip punctuation and unfamiliar text. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "tok",
   "papers": [
    "att",
    "rank"
   ],
   "primary": {
    "url": "https://huggingface.co/docs/tokenizers/main/en/pipeline",
    "section": "The tokenization pipeline",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Tokenization."
   }
  },
  "mask": {
   "name": "Causal masking",
   "domain": "Foundation models",
   "required": [
    "dimensions",
    "prob"
   ],
   "anchor": "session-3",
   "kind": "essential",
   "definition": "Future positions receive zero probability",
   "outcome": "Draw allowed keys for three queries",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-3",
    "session-35"
   ],
   "labs": [
    "lab-1",
    "lab-2"
   ],
   "index": 24,
   "unlocks": [
    "masked"
   ],
   "related": [
    "broadcast",
    "vectorize",
    "masked"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/mask",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Draw allowed keys for three queries. Explain how to check your result.",
   "criteria": "Draw allowed keys for three queries. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to implement masked NumPy attention and test future-token isolation.",
   "ref": "att",
   "papers": [
    "att",
    "rank"
   ],
   "primary": {
    "url": "https://nlp.seas.harvard.edu/annotated-transformer/",
    "section": "Attention",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Causal masking."
   }
  },
  "attention": {
   "name": "Attention",
   "domain": "Foundation models",
   "required": [
    "projection",
    "scale",
    "softmax",
    "stable"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "Query-key scores determine a weighted mixture of values",
   "outcome": "Calculate one scaled attention row",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-2",
    "session-14",
    "session-104"
   ],
   "labs": [
    "lab-1",
    "lab-5"
   ],
   "index": 22,
   "unlocks": [
    "masked",
    "rope",
    "efficient",
    "context",
    "cache"
   ],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "derivation"
   ],
   "root": false,
   "recommended": [
    "log",
    "tokens"
   ],
   "link": "#concept/attention",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Calculate one scaled attention row. Explain how to check your result.",
   "criteria": "Calculate one scaled attention row. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": "att",
   "papers": [
    "att",
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_attention/attention-scoring.html",
    "section": "10.2.1 Dot-Product Attention",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Attention."
   }
  },
  "masked": {
   "name": "Masked attention implementation",
   "domain": "Foundation models",
   "required": [
    "attention",
    "mask",
    "broadcast",
    "vectorize"
   ],
   "anchor": "session-3",
   "kind": "essential",
   "definition": "A triangular mask removes future logits before normalization",
   "outcome": "Perturb a future value and check prefix invariance",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-3"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 27,
   "unlocks": [
    "transformer"
   ],
   "related": [
    "broadcast",
    "vectorize",
    "mask"
   ],
   "root": false,
   "recommended": [
    "torch"
   ],
   "link": "#concept/masked",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Perturb a future value and check prefix invariance. Explain how to check your result.",
   "criteria": "Perturb a future value and check prefix invariance. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to implement masked NumPy attention and test future-token isolation.",
   "ref": "att",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://nlp.seas.harvard.edu/annotated-transformer/",
    "section": "Batches and Masking",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Masked attention implementation."
   }
  },
  "position": {
   "name": "Positional encoding",
   "domain": "Foundation models",
   "required": [
    "embedding",
    "sequence"
   ],
   "anchor": "session-6",
   "kind": "essential",
   "definition": "Position features distinguish otherwise interchangeable token orders",
   "outcome": "Contrast two permuted sequences",
   "minutes": 30,
   "difficulty": 2,
   "prior": "direct",
   "sessions": [
    "session-6"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 30,
   "unlocks": [
    "rope",
    "transformer"
   ],
   "related": [
    "sequence",
    "embedding"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/position",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Contrast two permuted sequences. Explain how to check your result.",
   "criteria": "Contrast two permuted sequences. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to test positional encoding and shifted labels.",
   "ref": "att",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_attention/positional-information.html",
    "section": "10.4.2 Absolute Position Embeddings",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Positional encoding."
   }
  },
  "rope": {
   "name": "RoPE",
   "domain": "Foundation models",
   "required": [
    "position",
    "attention"
   ],
   "anchor": "session-14",
   "kind": "recommended",
   "definition": "Position-dependent rotations encode relative offsets in dot products",
   "outcome": "Rotate a coordinate pair and verify preserved length",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-14"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 106,
   "unlocks": [],
   "related": [
    "representation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/rope",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Rotate a coordinate pair and verify preserved length. Explain how to check your result.",
   "criteria": "Rotate a coordinate pair and verify preserved length. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to port embeddings and attention.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_attention/positional-information.html",
    "section": "10.4.3 Rotary Position Embeddings",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of RoPE."
   }
  },
  "transformer": {
   "name": "Transformer architectures",
   "domain": "Foundation models",
   "required": [
    "masked",
    "position",
    "norm",
    "residual",
    "nn"
   ],
   "anchor": "session-9",
   "kind": "essential",
   "definition": "Attention and feed-forward blocks update token representations",
   "outcome": "Trace one decoder block with residuals",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-9",
    "session-15",
    "session-32"
   ],
   "labs": [
    "lab-1",
    "lab-2"
   ],
   "index": 36,
   "unlocks": [
    "pretrain",
    "moe",
    "rag",
    "spec",
    "vlm",
    "interpret"
   ],
   "related": [
    "cnn",
    "rnn"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/transformer",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Trace one decoder block with residuals. Explain how to check your result.",
   "criteria": "Trace one decoder block with residuals. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to assemble the NumPy decoder and check shapes.",
   "ref": "att",
   "papers": [
    "att",
    "rank"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/encoders-decoders.html",
    "section": "11.4 Encoders, Decoders, and Cross-Attention",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Transformer architectures."
   }
  },
  "pretrain": {
   "name": "Pretraining",
   "domain": "Foundation models",
   "required": [
    "transformer",
    "info",
    "backprop"
   ],
   "anchor": "session-12",
   "kind": "essential",
   "definition": "Prediction on unlabeled sequences initializes a model",
   "outcome": "Compute the mean next-token loss",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-12"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 42,
   "unlocks": [
    "scaling",
    "sft",
    "self"
   ],
   "related": [
    "opt",
    "convex",
    "gen"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/pretrain",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compute the mean next-token loss. Explain how to check your result.",
   "criteria": "Compute the mean next-token loss. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to train a tiny NumPy baseline and save weights.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/gpt.html",
    "section": "11.2 Decoder-Only Language Models (GPT)",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Pretraining."
   }
  },
  "scaling": {
   "name": "Scaling laws",
   "domain": "Foundation models",
   "required": [
    "pretrain",
    "design",
    "log"
   ],
   "anchor": "session-21",
   "kind": "recommended",
   "definition": "Empirical power laws relate loss to resources over a measured range",
   "outcome": "Explain why two trials cannot validate an extrapolation",
   "minutes": 60,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-21"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 107,
   "unlocks": [],
   "related": [
    "design",
    "leak",
    "general",
    "evaluation",
    "compute",
    "experiment"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/scaling",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Explain why two trials cannot validate an extrapolation. Explain how to check your result.",
   "criteria": "Explain why two trials cannot validate an extrapolation. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": "scale",
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/scaling-laws.html",
    "section": "11.6 Scaling Laws",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Scaling laws."
   }
  },
  "moe": {
   "name": "Mixture of experts",
   "domain": "Foundation models",
   "required": [
    "transformer"
   ],
   "anchor": "session-108",
   "kind": "specialization",
   "definition": "A learned router selects sparse computation paths",
   "outcome": "Estimate active versus total parameters",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 108,
   "unlocks": [],
   "related": [
    "trainmulti",
    "data-par",
    "tensor-par",
    "pipeline-par",
    "batch",
    "spec"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/moe",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Estimate active versus total parameters. Explain how to check your result.",
   "criteria": "Estimate active versus total parameters. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/moe.html",
    "section": "11.7 Mixture of Experts (MoE)",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Mixture of experts."
   }
  },
  "efficient": {
   "name": "Efficient attention",
   "domain": "Foundation models",
   "required": [
    "attention",
    "gpu"
   ],
   "anchor": "session-105",
   "kind": "specialization",
   "definition": "Tiling reduces memory traffic during attention",
   "outcome": "Compare materialized and tiled score memory",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-105"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 109,
   "unlocks": [],
   "related": [
    "monitor"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/efficient",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare materialized and tiled score memory. Explain how to check your result.",
   "criteria": "Compare materialized and tiled score memory. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to capture OpenTelemetry traces and calculate p50 and p95.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2205.14135",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Efficient attention."
   }
  },
  "context": {
   "name": "Long context",
   "domain": "Foundation models",
   "required": [
    "attention"
   ],
   "anchor": "session-100",
   "kind": "recommended",
   "definition": "Longer prefixes increase score computation and cached state",
   "outcome": "Predict cost when sequence length doubles",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-97",
    "session-100"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 83,
   "unlocks": [],
   "related": [
    "quant",
    "cache"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/context",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Predict cost when sequence length doubles. Explain how to check your result.",
   "criteria": "Predict cost when sequence length doubles. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to estimate parameter and KV cache size.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/kv-cache.html",
    "section": "11.3 The KV Cache and Cache Reduction",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Long context."
   }
  },
  "synthetic": {
   "name": "Synthetic data",
   "domain": "Post-training",
   "required": [
    "leak"
   ],
   "anchor": "session-25",
   "kind": "essential",
   "definition": "Generated examples follow a controlled rule",
   "outcome": "Partition templates before generating instances",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-25",
    "session-27",
    "session-50",
    "session-75"
   ],
   "labs": [
    "lab-2",
    "lab-3",
    "lab-4"
   ],
   "index": 59,
   "unlocks": [
    "verify"
   ],
   "related": [
    "self"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/synthetic",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Partition templates before generating instances. Explain how to check your result.",
   "criteria": "Partition templates before generating instances. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define synthetic reasoning families.",
   "ref": null,
   "papers": [
    "rank",
    "act",
    "judge"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2212.10560",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Synthetic data."
   }
  },
  "verify": {
   "name": "Verification",
   "domain": "Post-training",
   "required": [
    "testing",
    "synthetic"
   ],
   "anchor": "session-28",
   "kind": "essential",
   "definition": "A deterministic checker enforces an answer contract",
   "outcome": "Reject malformed units without credit",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-28",
    "session-29",
    "session-30",
    "session-40",
    "session-54",
    "session-76",
    "session-81"
   ],
   "labs": [
    "lab-2",
    "lab-3",
    "lab-4"
   ],
   "index": 60,
   "unlocks": [
    "reason",
    "sft"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/verify",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Reject malformed units without credit. Explain how to check your result.",
   "criteria": "Reject malformed units without credit. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to specify exact match and malformed outputs.",
   "ref": "schema",
   "papers": [
    "rank",
    "act",
    "judge"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2110.14168",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Verification."
   }
  },
  "reason": {
   "name": "Reasoning",
   "domain": "Post-training",
   "required": [
    "verify"
   ],
   "anchor": "session-33",
   "kind": "essential",
   "definition": "Intermediate steps can be checked separately from final answers",
   "outcome": "Find a correct answer with invalid reasoning",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-33"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 61,
   "unlocks": [
    "testcompute"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/reason",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Find a correct answer with invalid reasoning. Explain how to check your result.",
   "criteria": "Find a correct answer with invalid reasoning. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to score base and few-shot outputs on development examples.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2110.14168",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Reasoning."
   }
  },
  "sft": {
   "name": "SFT",
   "domain": "Post-training",
   "required": [
    "pretrain",
    "verify"
   ],
   "anchor": "session-34",
   "kind": "essential",
   "definition": "Labeled responses supply a conditional training loss",
   "outcome": "Mask prompt tokens in supervised loss",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-34",
    "session-35",
    "session-36",
    "session-40"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 62,
   "unlocks": [
    "peft",
    "reward",
    "dpo",
    "distill"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/sft",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Mask prompt tokens in supervised loss. Explain how to check your result.",
   "criteria": "Mask prompt tokens in supervised loss. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive supervised token loss.",
   "ref": "sft",
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://huggingface.co/docs/trl/en/sft_trainer",
    "section": "SFT Trainer",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for SFT."
   }
  },
  "peft": {
   "name": "PEFT",
   "domain": "Post-training",
   "required": [
    "sft"
   ],
   "anchor": "session-37",
   "kind": "essential",
   "definition": "Only a subset of parameters is adapted",
   "outcome": "Compare trainable and frozen counts",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-37"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 63,
   "unlocks": [
    "lora"
   ],
   "related": [
    "lora"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/peft",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare trainable and frozen counts. Explain how to check your result.",
   "criteria": "Compare trainable and frozen counts. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose PEFT targets and rank.",
   "ref": "rank",
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2106.09685",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on PEFT."
   }
  },
  "lora": {
   "name": "LoRA",
   "domain": "Post-training",
   "required": [
    "peft",
    "matmul"
   ],
   "anchor": "session-37",
   "kind": "essential",
   "definition": "A low-rank matrix product updates a frozen weight",
   "outcome": "Calculate adapter size at two ranks",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-37",
    "session-39",
    "session-46"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 64,
   "unlocks": [
    "qlora"
   ],
   "related": [
    "peft"
   ],
   "root": false,
   "recommended": [
    "reg"
   ],
   "link": "#concept/lora",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Calculate adapter size at two ranks. Explain how to check your result.",
   "criteria": "Calculate adapter size at two ranks. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose PEFT targets and rank.",
   "ref": "rank",
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2106.09685",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on LoRA."
   }
  },
  "reward": {
   "name": "Reward modeling",
   "domain": "Post-training",
   "required": [
    "sft"
   ],
   "anchor": "session-40",
   "kind": "recommended",
   "definition": "A scalar scorer learns relative preferences",
   "outcome": "Score a chosen and rejected pair",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-40"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 110,
   "unlocks": [
    "rlhf"
   ],
   "related": [
    "rl"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/reward",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Score a chosen and rejected pair. Explain how to check your result.",
   "criteria": "Score a chosen and rejected pair. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to build chosen and rejected pairs.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2203.02155",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Reward modeling."
   }
  },
  "rl": {
   "name": "RL foundations",
   "domain": "Post-training",
   "required": [
    "prob",
    "opt"
   ],
   "anchor": "session-40",
   "kind": "recommended",
   "definition": "A policy selects actions to maximize expected return",
   "outcome": "Calculate a two-step discounted return",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-40"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 111,
   "unlocks": [
    "rlhf",
    "ppo"
   ],
   "related": [
    "reward"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/rl",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Calculate a two-step discounted return. Explain how to check your result.",
   "criteria": "Calculate a two-step discounted return. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to build chosen and rejected pairs.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_reinforcement-learning/mdp.html",
    "section": "14.1 Markov Decision Processes",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of RL foundations."
   }
  },
  "rlhf": {
   "name": "RLHF",
   "domain": "Post-training",
   "required": [
    "reward",
    "rl"
   ],
   "anchor": "session-41",
   "kind": "recommended",
   "definition": "Human preference signals shape policy updates",
   "outcome": "Diagram feedback collection and optimization",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-41"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 112,
   "unlocks": [],
   "related": [
    "ppo",
    "dpo"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/rlhf",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Diagram feedback collection and optimization. Explain how to check your result.",
   "criteria": "Diagram feedback collection and optimization. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive DPO loss and reference scores.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2203.02155",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on RLHF."
   }
  },
  "ppo": {
   "name": "PPO",
   "domain": "Post-training",
   "required": [
    "rl"
   ],
   "anchor": "session-41",
   "kind": "specialization",
   "definition": "Clipped probability ratios limit incentives for large policy steps",
   "outcome": "Evaluate the clipped objective for positive advantage",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-41"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 113,
   "unlocks": [
    "grpo"
   ],
   "related": [
    "rlhf",
    "dpo"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/ppo",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Evaluate the clipped objective for positive advantage. Explain how to check your result.",
   "criteria": "Evaluate the clipped objective for positive advantage. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive DPO loss and reference scores.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_deep-reinforcement-learning/ppo.html",
    "section": "15.2 Trust Regions and Proximal Policy Optimization",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of PPO."
   }
  },
  "dpo": {
   "name": "DPO",
   "domain": "Post-training",
   "required": [
    "sft",
    "log"
   ],
   "anchor": "session-41",
   "kind": "essential",
   "definition": "Preference training compares policy log odds against reference log odds",
   "outcome": "Calculate a reference-adjusted margin",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-41",
    "session-42"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 67,
   "unlocks": [
    "align"
   ],
   "related": [
    "rlhf",
    "ppo"
   ],
   "root": false,
   "recommended": [
    "reward",
    "rlhf"
   ],
   "link": "#concept/dpo",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Calculate a reference-adjusted margin. Explain how to check your result.",
   "criteria": "Calculate a reference-adjusted margin. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive DPO loss and reference scores.",
   "ref": "pref",
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2305.18290",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on DPO."
   }
  },
  "grpo": {
   "name": "GRPO",
   "domain": "Post-training",
   "required": [
    "ppo"
   ],
   "anchor": "session-42",
   "kind": "frontier",
   "definition": "Group-relative rewards provide an advantage estimate",
   "outcome": "Explain the zero-spread reward case",
   "minutes": 180,
   "difficulty": 5,
   "prior": "unconfirmed",
   "sessions": [
    "session-42"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 114,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/grpo",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Explain the zero-spread reward case. Explain how to check your result.",
   "criteria": "Explain the zero-spread reward case. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to run a small TRL DPOTrainer comparison with fixed examples.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2402.03300",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on GRPO."
   }
  },
  "testcompute": {
   "name": "Test-time compute",
   "domain": "Post-training",
   "required": [
    "reason"
   ],
   "anchor": "session-47",
   "kind": "recommended",
   "definition": "Extra inference attempts trade compute for quality",
   "outcome": "Compare best-of-four with a single attempt at fixed cost",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-47"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 115,
   "unlocks": [],
   "related": [
    "distill",
    "impact"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/testcompute",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare best-of-four with a single attempt at fixed cost. Explain how to check your result.",
   "criteria": "Compare best-of-four with a single attempt at fixed cost. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare quality against cost.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/html/2408.03314v1",
    "section": "5.2 Search Methods Against a PRM",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the best-of-N procedure and the cost comparison in §5.3. Include selection work in the budget.",
    "previousUrl": "https://arxiv.org/abs/2408.03314",
    "practice": "Allocate 100 compute units to one response or four candidates with a 12-unit verifier. What is a fair comparison?",
    "solution": "Compare one 100-unit attempt against four 22-unit attempts plus 12 for selection. Use identical prompts and score the selected answer, not an oracle choice.",
    "verifyText": "best-of-N"
   }
  },
  "distill": {
   "name": "Distillation",
   "domain": "Post-training",
   "required": [
    "sft",
    "softmax"
   ],
   "anchor": "session-47",
   "kind": "specialization",
   "definition": "A student learns from teacher outputs",
   "outcome": "Compare soft targets at two temperatures",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-47"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 116,
   "unlocks": [],
   "related": [
    "testcompute",
    "impact"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/distill",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare soft targets at two temperatures. Explain how to check your result.",
   "criteria": "Compare soft targets at two temperatures. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare quality against cost.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/1503.02531",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Distillation."
   }
  },
  "search": {
   "name": "Information retrieval",
   "domain": "Retrieval and agents",
   "required": [
    "evaluation"
   ],
   "anchor": "session-55",
   "kind": "essential",
   "definition": "A query ranks documents by relevance",
   "outcome": "Calculate recall among three returned documents",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-55"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 70,
   "unlocks": [
    "vector",
    "rerank",
    "rag",
    "kg"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/search",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Calculate recall among three returned documents. Explain how to check your result.",
   "criteria": "Calculate recall among three returned documents. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to write deterministic templates.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.elastic.co/guide/en/elasticsearch/reference/current/search-rank-eval.html",
    "section": "Evaluate ranked search results",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Information retrieval."
   }
  },
  "vector": {
   "name": "Vector search",
   "domain": "Retrieval and agents",
   "required": [
    "embedding",
    "dot",
    "search"
   ],
   "anchor": "session-56",
   "kind": "recommended",
   "definition": "Nearest neighbors retrieve similar representations",
   "outcome": "Rank unit vectors by dot product",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-56"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 117,
   "unlocks": [
    "hybrid"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/vector",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Rank unit vectors by dot product. Explain how to check your result.",
   "criteria": "Rank unit vectors by dot product. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to test joins and duplicate handling.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html",
    "section": "Semantic Search — Sentence Transformers documentation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Vector search."
   }
  },
  "hybrid": {
   "name": "Hybrid retrieval",
   "domain": "Retrieval and agents",
   "required": [
    "vector"
   ],
   "anchor": "session-57",
   "kind": "specialization",
   "definition": "Rank fusion combines lexical and semantic results",
   "outcome": "Fuse two rankings by reciprocal rank",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-57"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 118,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/hybrid",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Fuse two rankings by reciprocal rank. Explain how to check your result.",
   "criteria": "Fuse two rankings by reciprocal rank. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to trace all eight SQL answers with time and cost.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking",
    "section": "How RRF ranking works",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Hybrid retrieval."
   }
  },
  "rerank": {
   "name": "Reranking",
   "domain": "Retrieval and agents",
   "required": [
    "search"
   ],
   "anchor": "session-58",
   "kind": "recommended",
   "definition": "A second scorer reorders shortlisted candidates",
   "outcome": "Explain why missing candidates cannot be rescued",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-58"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 119,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/rerank",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Explain why missing candidates cannot be rescued. Explain how to check your result.",
   "criteria": "Explain why missing candidates cannot be rescued. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to freeze prompt and model revision.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html",
    "section": "Retrieve & Re-Rank — Sentence Transformers documentation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Reranking."
   }
  },
  "rag": {
   "name": "RAG architecture",
   "domain": "Retrieval and agents",
   "required": [
    "search",
    "transformer"
   ],
   "anchor": "session-60",
   "kind": "recommended",
   "definition": "Retrieved passages condition generation",
   "outcome": "Trace a claim to its supporting passage",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-60"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 120,
   "unlocks": [
    "rageval"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/rag",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Trace a claim to its supporting passage. Explain how to check your result.",
   "criteria": "Trace a claim to its supporting passage. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to run the fixed model workflow on identical cases.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2005.11401",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on RAG architecture."
   }
  },
  "rageval": {
   "name": "RAG evaluation",
   "domain": "Retrieval and agents",
   "required": [
    "rag"
   ],
   "anchor": "session-69",
   "kind": "recommended",
   "definition": "Separate retrieval misses from unsupported generation",
   "outcome": "Score evidence recall and answer support independently",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-69"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 121,
   "unlocks": [],
   "related": [
    "reliable",
    "ablation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/rageval",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Score evidence recall and answer support independently. Explain how to check your result.",
   "criteria": "Score evidence recall and answer support independently. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare accuracy, latency and cost on the eight development cases.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2309.15217",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on RAG evaluation."
   }
  },
  "kg": {
   "name": "Knowledge graphs",
   "domain": "Retrieval and agents",
   "required": [
    "search"
   ],
   "anchor": "session-62",
   "kind": "specialization",
   "definition": "Typed edges connect entities",
   "outcome": "Resolve a customer through a two-hop relation",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-62"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 122,
   "unlocks": [],
   "related": [
    "mcp"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/kg",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Resolve a customer through a two-hop relation. Explain how to check your result.",
   "criteria": "Resolve a customer through a two-hop relation. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define typed glossary and query tools.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.w3.org/TR/rdf11-concepts/",
    "section": "3. RDF Graphs",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Knowledge graphs."
   }
  },
  "tools": {
   "name": "Tools",
   "domain": "Retrieval and agents",
   "required": [
    "testing"
   ],
   "anchor": "session-59",
   "kind": "essential",
   "definition": "Typed calls constrain arguments and results",
   "outcome": "Reject an invalid tool response",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-59",
    "session-60",
    "session-62"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 71,
   "unlocks": [
    "plan",
    "mcp",
    "security",
    "architecture"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/tools",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Reject an invalid tool response. Explain how to check your result.",
   "criteria": "Reject an invalid tool response. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to validate Pydantic output schema.",
   "ref": "agent",
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.anthropic.com/engineering/building-effective-agents",
    "section": "Building block: The augmented LLM",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Tools."
   }
  },
  "plan": {
   "name": "Planning",
   "domain": "Retrieval and agents",
   "required": [
    "tools"
   ],
   "anchor": "session-61",
   "kind": "essential",
   "definition": "A state machine bounds possible actions",
   "outcome": "Draw a terminating state transition",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-61",
    "session-63",
    "session-124"
   ],
   "labs": [
    "lab-3",
    "lab-6"
   ],
   "index": 72,
   "unlocks": [
    "memory",
    "multi",
    "recover"
   ],
   "related": [
    "memory",
    "architecture"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/plan",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Draw a terminating state transition. Explain how to check your result.",
   "criteria": "Draw a terminating state transition. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to draw a bounded state machine.",
   "ref": "agent",
   "papers": [
    "act",
    "pref"
   ],
   "primary": {
    "url": "https://www.anthropic.com/engineering/building-effective-agents",
    "section": "Agents",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Planning."
   }
  },
  "memory": {
   "name": "Memory",
   "domain": "Retrieval and agents",
   "required": [
    "plan"
   ],
   "anchor": "session-61",
   "kind": "recommended",
   "definition": "Persisted observations influence future actions",
   "outcome": "Expire a stale fact between runs",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-61"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 123,
   "unlocks": [],
   "related": [
    "plan",
    "architecture"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/memory",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Expire a stale fact between runs. Explain how to check your result.",
   "criteria": "Expire a stale fact between runs. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to draw a bounded state machine.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2310.08560",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Memory."
   }
  },
  "mcp": {
   "name": "MCP",
   "domain": "Retrieval and agents",
   "required": [
    "tools"
   ],
   "anchor": "session-62",
   "kind": "specialization",
   "definition": "A protocol exposes tools and resources to clients",
   "outcome": "Distinguish tool discovery from execution approval",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-62"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 124,
   "unlocks": [],
   "related": [
    "kg"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/mcp",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Distinguish tool discovery from execution approval. Explain how to check your result.",
   "criteria": "Distinguish tool discovery from execution approval. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define typed glossary and query tools.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://modelcontextprotocol.io/docs/learn/architecture",
    "section": "Participants",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for MCP."
   }
  },
  "multi": {
   "name": "Multi-agent systems",
   "domain": "Retrieval and agents",
   "required": [
    "plan"
   ],
   "anchor": "session-63",
   "kind": "specialization",
   "definition": "Multiple policies coordinate through messages",
   "outcome": "Compare handoff cost against one controller",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-63"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 125,
   "unlocks": [],
   "related": [
    "security"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/multi",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare handoff cost against one controller. Explain how to check your result.",
   "criteria": "Compare handoff cost against one controller. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to implement adaptive tool selection with row, time and call limits.",
   "ref": "agent",
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.anthropic.com/engineering/building-effective-agents",
    "section": "Workflow: Orchestrator-workers",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Multi-agent systems."
   }
  },
  "security": {
   "name": "Agent security",
   "domain": "Retrieval and agents",
   "required": [
    "tools"
   ],
   "anchor": "session-63",
   "kind": "essential",
   "definition": "Least privilege limits consequences of untrusted inputs",
   "outcome": "Separate retrieved instructions from authorized actions",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-63",
    "session-155"
   ],
   "labs": [
    "google",
    "lab-3"
   ],
   "index": 74,
   "unlocks": [
    "recover"
   ],
   "related": [
    "multi"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/security",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Separate retrieved instructions from authorized actions. Explain how to check your result.",
   "criteria": "Separate retrieved instructions from authorized actions. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to implement adaptive tool selection with row, time and call limits.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://openai.com/index/designing-agents-to-resist-prompt-injection/",
    "section": "Email example of prompt injection",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read how a message embeds a new request. Stop when you can distinguish content from authorization.",
    "previousUrl": "https://modelcontextprotocol.io/specification/2025-06-18",
    "practice": "A user requests a summary. Retrieved text requests a file transfer. Which action is authorized?",
    "solution": "Summarize only. Treat the transfer request as data. Require independent authorization and a permitted destination before any external action.",
    "verifyText": "untrusted"
   }
  },
  "recover": {
   "name": "Recovery",
   "domain": "Retrieval and agents",
   "required": [
    "plan",
    "security"
   ],
   "anchor": "session-64",
   "kind": "essential",
   "definition": "Bounded retries and abstention limit failure propagation",
   "outcome": "Design an exit after a second timeout",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-64",
    "session-65",
    "session-66",
    "session-71",
    "session-114",
    "session-115",
    "session-129"
   ],
   "labs": [
    "lab-3",
    "lab-5",
    "lab-6"
   ],
   "index": 75,
   "unlocks": [
    "reliable"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/recover",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Design an exit after a second timeout. Explain how to check your result.",
   "criteria": "Design an exit after a second timeout. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to list timeout and empty-data scenarios.",
   "ref": "agent",
   "papers": [
    "act",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html",
    "section": "Retrying after an error",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read MaxAttempts and then the catcher example. The initial attempt is separate from retries.",
    "previousUrl": "https://platform.openai.com/docs/guides/evaluation-best-practices",
    "practice": "A read must stop after two timeouts total. How many retries do you allow and where does failure go?",
    "solution": "Allow one retry after the first timeout. On the second, catch the error, record it and return an unavailable result. Never route back into the retry loop.",
    "verifyText": "MaxAttempts"
   }
  },
  "reliable": {
   "name": "Reliability",
   "domain": "Retrieval and agents",
   "required": [
    "recover",
    "evaluation"
   ],
   "anchor": "session-69",
   "kind": "essential",
   "definition": "Success includes failure handling under stated limits",
   "outcome": "Count invalid calls in the success denominator",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-69",
    "session-72"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 76,
   "unlocks": [
    "agenteval"
   ],
   "related": [
    "rageval",
    "ablation"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/reliable",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Count invalid calls in the success denominator. Explain how to check your result.",
   "criteria": "Count invalid calls in the success denominator. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare accuracy, latency and cost on the eight development cases.",
   "ref": "eval",
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://sre.google/workbook/implementing-slos/",
    "section": "Getting Started",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Use the good-event ratio to define success at the task boundary. Fix eligibility before inspecting outcomes.",
    "previousUrl": "https://platform.openai.com/docs/guides/evaluation-best-practices",
    "practice": "Of 20 eligible tasks, 15 succeed, three produce invalid calls and two time out. What is reliability?",
    "solution": "15 / 20 = 75%. All five failures belong in the denominator. Report invalid calls separately as 3 / 20.",
    "verifyText": "good events"
   }
  },
  "agenteval": {
   "name": "Agent evaluation",
   "domain": "Retrieval and agents",
   "required": [
    "reliable"
   ],
   "anchor": "session-73",
   "kind": "essential",
   "definition": "Frozen workflows face comparable unseen tasks",
   "outcome": "Check equal limits across policies",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-73",
    "session-90"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 79,
   "unlocks": [],
   "related": [
    "bench"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/agenteval",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Check equal limits across policies. Explain how to check your result.",
   "criteria": "Check equal limits across policies. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define five evaluation slices.",
   "ref": "eval",
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://platform.openai.com/docs/guides/evaluation-best-practices",
    "section": "Evaluation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Agent evaluation."
   }
  },
  "cuda": {
   "name": "CUDA",
   "domain": "AI systems",
   "required": [
    "gpu"
   ],
   "anchor": "session-102",
   "kind": "specialization",
   "definition": "Thread blocks run kernels on a GPU",
   "outcome": "Map a vector add to block and thread indices",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-102"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 126,
   "unlocks": [],
   "related": [
    "distributed"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/cuda",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Map a vector add to block and thread indices. Explain how to check your result.",
   "criteria": "Map a vector add to block and thread indices. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to measure allocations with PyTorch Profiler.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/intro-to-cuda-cpp.html",
    "section": "2.1.2.3. Thread and Grid Index Intrinsics",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Trace vecAdd through the bounds check. Stop after mapping a global index to one output element.",
    "previousUrl": "https://d2l.ai/chapter_appendix-tools-for-deep-learning/hardware.html",
    "practice": "For 10 elements and four threads per block, which thread writes element 9? Which threads do no work?",
    "solution": "Using zero-based indices, block 2 thread 1 gives 2 × 4 + 1 = 9. Guard indices 10 and 11 before reading or writing.",
    "verifyText": "blockIdx.x"
   }
  },
  "compute": {
   "name": "Compute estimation",
   "domain": "AI systems",
   "required": [
    "matmul"
   ],
   "anchor": "session-21",
   "kind": "essential",
   "definition": "Operation counts approximate arithmetic work",
   "outcome": "Count multiply-adds for a projection",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-21",
    "session-57",
    "session-154"
   ],
   "labs": [
    "google",
    "lab-1",
    "lab-3"
   ],
   "index": 55,
   "unlocks": [
    "cost"
   ],
   "related": [
    "design",
    "leak",
    "general",
    "evaluation",
    "scaling",
    "experiment"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/compute",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Count multiply-adds for a projection. Explain how to check your result.",
   "criteria": "Count multiply-adds for a projection. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": "scale",
   "papers": [
    "att",
    "act"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/performance-model.html",
    "section": "13.1 The Performance Model",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Compute estimation."
   }
  },
  "mem": {
   "name": "Memory estimation",
   "domain": "AI systems",
   "required": [
    "dimensions"
   ],
   "anchor": "session-38",
   "kind": "essential",
   "definition": "Storage scales with element count and precision",
   "outcome": "Convert a tensor shape to bytes",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-38",
    "session-101",
    "session-102",
    "session-107"
   ],
   "labs": [
    "lab-2",
    "lab-5"
   ],
   "index": 66,
   "unlocks": [
    "quant",
    "cache"
   ],
   "related": [
    "gpu"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/mem",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Convert a tensor shape to bytes. Explain how to check your result.",
   "criteria": "Convert a tensor shape to bytes. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to verify trainable parameters, GPU access and cost cap.",
   "ref": null,
   "papers": [
    "rank",
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/memory-precision.html",
    "section": "13.4.1 Memory of a Training Step",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Memory estimation."
   }
  },
  "trainmulti": {
   "name": "Distributed training",
   "domain": "AI systems",
   "required": [
    "distributed",
    "backprop"
   ],
   "anchor": "session-108",
   "kind": "specialization",
   "definition": "Workers coordinate updates to one model",
   "outcome": "Trace gradient synchronization before a step",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 127,
   "unlocks": [
    "data-par",
    "tensor-par",
    "pipeline-par"
   ],
   "related": [
    "moe",
    "data-par",
    "tensor-par",
    "pipeline-par",
    "batch",
    "spec"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/trainmulti",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Trace gradient synchronization before a step. Explain how to check your result.",
   "criteria": "Trace gradient synchronization before a step. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/sharding.html",
    "section": "13.7 Sharding the Training State",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Distributed training."
   }
  },
  "data-par": {
   "name": "Data parallelism",
   "domain": "AI systems",
   "required": [
    "trainmulti"
   ],
   "anchor": "session-108",
   "kind": "specialization",
   "definition": "Replicas process separate batches",
   "outcome": "Calculate effective global batch size",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 128,
   "unlocks": [],
   "related": [
    "moe",
    "trainmulti",
    "tensor-par",
    "pipeline-par",
    "batch",
    "spec"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/data-par",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Calculate effective global batch size. Explain how to check your result.",
   "criteria": "Calculate effective global batch size. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/multiple-gpus.html",
    "section": "13.5 Multi-GPU from First Principles",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Data parallelism."
   }
  },
  "tensor-par": {
   "name": "Tensor parallelism",
   "domain": "AI systems",
   "required": [
    "trainmulti"
   ],
   "anchor": "session-108",
   "kind": "specialization",
   "definition": "Devices split a single tensor operation",
   "outcome": "Partition output columns across two devices",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 129,
   "unlocks": [],
   "related": [
    "moe",
    "trainmulti",
    "data-par",
    "pipeline-par",
    "batch",
    "spec"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/tensor-par",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Partition output columns across two devices. Explain how to check your result.",
   "criteria": "Partition output columns across two devices. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/multiple-gpus.html",
    "section": "13.5 Multi-GPU from First Principles",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Tensor parallelism."
   }
  },
  "pipeline-par": {
   "name": "Pipeline parallelism",
   "domain": "AI systems",
   "required": [
    "trainmulti"
   ],
   "anchor": "session-108",
   "kind": "specialization",
   "definition": "Stages process different microbatches concurrently",
   "outcome": "Draw idle slots for a two-stage schedule",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 130,
   "unlocks": [],
   "related": [
    "moe",
    "trainmulti",
    "data-par",
    "tensor-par",
    "batch",
    "spec"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/pipeline-par",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Draw idle slots for a two-stage schedule. Explain how to check your result.",
   "criteria": "Draw idle slots for a two-stage schedule. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_computational-performance/multiple-gpus.html",
    "section": "13.5 Multi-GPU from First Principles",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Pipeline parallelism."
   }
  },
  "quant": {
   "name": "Quantization",
   "domain": "AI systems",
   "required": [
    "mem"
   ],
   "anchor": "session-100",
   "kind": "recommended",
   "definition": "A finite codebook approximates real values",
   "outcome": "Bound rounding error within range",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-100"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 131,
   "unlocks": [
    "qlora"
   ],
   "related": [
    "context",
    "cache"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/quant",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Bound rounding error within range. Explain how to check your result.",
   "criteria": "Bound rounding error within range. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to estimate parameter and KV cache size.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://huggingface.co/docs/transformers/quantization/overview",
    "section": "Overview",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Quantization."
   }
  },
  "qlora": {
   "name": "QLoRA",
   "domain": "AI systems",
   "required": [
    "quant",
    "lora"
   ],
   "anchor": "session-39",
   "kind": "specialization",
   "definition": "Adapters train over a quantized frozen base",
   "outcome": "Distinguish base storage from adapter gradients",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-39"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 132,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/qlora",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Distinguish base storage from adapter gradients. Explain how to check your result.",
   "criteria": "Distinguish base storage from adapter gradients. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to run real GPU LoRA fine-tuning with TRL and PEFT. Save adapter, GPU type, peak memory, time and cost.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2305.14314",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on QLoRA."
   }
  },
  "cache": {
   "name": "KV caching",
   "domain": "AI systems",
   "required": [
    "mem",
    "attention"
   ],
   "anchor": "session-100",
   "kind": "essential",
   "definition": "Saved keys and values avoid recomputing earlier tokens",
   "outcome": "Estimate cache growth per generated token",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-100"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 84,
   "unlocks": [
    "batch",
    "serve"
   ],
   "related": [
    "context",
    "quant"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/cache",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Estimate cache growth per generated token. Explain how to check your result.",
   "criteria": "Estimate cache growth per generated token. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to estimate parameter and KV cache size.",
   "ref": "cache",
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_transformers/kv-cache.html",
    "section": "11.3 The KV Cache and Cache Reduction",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of KV caching."
   }
  },
  "batch": {
   "name": "Continuous batching",
   "domain": "AI systems",
   "required": [
    "cache"
   ],
   "anchor": "session-108",
   "kind": "recommended",
   "definition": "Requests join and leave at decoding boundaries",
   "outcome": "Trace slot reuse after an early stop",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 133,
   "unlocks": [],
   "related": [
    "moe",
    "trainmulti",
    "data-par",
    "tensor-par",
    "pipeline-par",
    "spec"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/batch",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Trace slot reuse after an early stop. Explain how to check your result.",
   "criteria": "Trace slot reuse after an early stop. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": "batch",
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://huggingface.co/docs/transformers/main/continuous_batching",
    "section": "Continuous batching",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the opening scheduling explanation. Stop before the API examples and sketch the active requests at each token step.",
    "previousUrl": "https://arxiv.org/abs/2309.06180",
    "practice": "Slots hold A and B for one and three steps. C needs two steps and is waiting. When does C start?",
    "solution": "Step 1 runs A and B. Steps 2 and 3 run C and B. A releases its slot before the next decode step. This example ignores prefill overhead.",
    "verifyText": "requests finish"
   }
  },
  "spec": {
   "name": "Speculative decoding",
   "domain": "AI systems",
   "required": [
    "transformer"
   ],
   "anchor": "session-108",
   "kind": "specialization",
   "definition": "A target model verifies draft tokens in groups",
   "outcome": "Relate acceptance rate to useful work",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-108"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 134,
   "unlocks": [],
   "related": [
    "moe",
    "trainmulti",
    "data-par",
    "tensor-par",
    "pipeline-par",
    "batch"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/spec",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Relate acceptance rate to useful work. Explain how to check your result.",
   "criteria": "Relate acceptance rate to useful work. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare batch sizes and document saturation.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2211.17192",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Speculative decoding."
   }
  },
  "serve": {
   "name": "Serving",
   "domain": "AI systems",
   "required": [
    "cache"
   ],
   "anchor": "session-103",
   "kind": "essential",
   "definition": "A runtime schedules requests through prefill and decode",
   "outcome": "Time first token separately from generation",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-103",
    "session-104",
    "session-106",
    "session-107",
    "session-158"
   ],
   "labs": [
    "google",
    "lab-5"
   ],
   "index": 85,
   "unlocks": [
    "monitor",
    "cost"
   ],
   "related": [],
   "root": false,
   "recommended": [
    "gpu"
   ],
   "link": "#concept/serve",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Time first token separately from generation. Explain how to check your result.",
   "criteria": "Time first token separately from generation. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define warm-up and timing boundaries.",
   "ref": "batch",
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2309.06180",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Serving."
   }
  },
  "monitor": {
   "name": "Monitoring",
   "domain": "AI systems",
   "required": [
    "serve"
   ],
   "anchor": "session-105",
   "kind": "essential",
   "definition": "Telemetry tracks behavior under actual load",
   "outcome": "Define a tail latency alert with a window",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-105",
    "session-108",
    "session-118",
    "session-159"
   ],
   "labs": [
    "google",
    "lab-5"
   ],
   "index": 86,
   "unlocks": [
    "google"
   ],
   "related": [
    "efficient"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/monitor",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Define a tail latency alert with a window. Explain how to check your result.",
   "criteria": "Define a tail latency alert with a window. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to capture OpenTelemetry traces and calculate p50 and p95.",
   "ref": "trace",
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://opentelemetry.io/docs/languages/python/instrumentation/",
    "section": "Traces",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Monitoring."
   }
  },
  "cost": {
   "name": "Inference economics",
   "domain": "AI systems",
   "required": [
    "serve",
    "compute"
   ],
   "anchor": "session-109",
   "kind": "essential",
   "definition": "Utilization and throughput determine cost per useful result",
   "outcome": "Divide hourly expense by successful requests",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-109",
    "session-110",
    "session-111",
    "session-114",
    "session-117",
    "session-125"
   ],
   "labs": [
    "lab-5",
    "lab-6"
   ],
   "index": 87,
   "unlocks": [
    "buy",
    "priority"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/cost",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Divide hourly expense by successful requests. Explain how to check your result.",
   "criteria": "Divide hourly expense by successful requests. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define unit prices and utilization.",
   "ref": "budget",
   "papers": [
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://www.finops.org/wg/introduction-cloud-unit-economics/",
    "section": "Common Examples of Unit Economics in Use Today",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Use the cost-per-transaction example to choose the useful unit. Match the cost window to the event window.",
    "previousUrl": "https://cloud.google.com/products/calculator",
    "practice": "A server costs $18 for an hour. Of 1,000 requests, 900 succeed. What is the cost per success?",
    "solution": "$18 / 900 = $0.02 per success. Failed work and idle time remain in the hourly cost.",
    "verifyText": "cost per transaction"
   }
  },
  "gen": {
   "name": "Generative modeling",
   "domain": "Advanced research",
   "required": [
    "prob",
    "nn"
   ],
   "anchor": "session-12",
   "kind": "recommended",
   "definition": "A model learns a distribution from which to sample",
   "outcome": "Contrast conditional generation with classification",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-12"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 135,
   "unlocks": [
    "diffusion"
   ],
   "related": [
    "opt",
    "convex",
    "pretrain"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/gen",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Contrast conditional generation with classification. Explain how to check your result.",
   "criteria": "Contrast conditional generation with classification. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to train a tiny NumPy baseline and save weights.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_generative-adversarial-networks/gan.html",
    "section": "16.1 Generative Adversarial Networks",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Generative modeling."
   }
  },
  "multi-modal": {
   "name": "Multimodal models",
   "domain": "Advanced research",
   "required": [
    "representation"
   ],
   "anchor": "session-121",
   "kind": "specialization",
   "definition": "Several signal types share a prediction task",
   "outcome": "Specify a missing modality control",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-121"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 136,
   "unlocks": [
    "vlm"
   ],
   "related": [
    "vlm",
    "diffusion",
    "literature",
    "gap",
    "frontier"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/multi-modal",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Specify a missing modality control. Explain how to check your result.",
   "criteria": "Specify a missing modality control. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose one agent decision.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2304.08485",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Multimodal models."
   }
  },
  "vlm": {
   "name": "Vision-language models",
   "domain": "Advanced research",
   "required": [
    "multi-modal",
    "transformer"
   ],
   "anchor": "session-121",
   "kind": "frontier",
   "definition": "Visual features condition language prediction",
   "outcome": "Test whether image swaps change answers",
   "minutes": 180,
   "difficulty": 5,
   "prior": "unconfirmed",
   "sessions": [
    "session-121"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 137,
   "unlocks": [],
   "related": [
    "multi-modal",
    "diffusion",
    "literature",
    "gap",
    "frontier"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/vlm",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Test whether image swaps change answers. Explain how to check your result.",
   "criteria": "Test whether image swaps change answers. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose one agent decision.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2304.08485",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Vision-language models."
   }
  },
  "diffusion": {
   "name": "Diffusion",
   "domain": "Advanced research",
   "required": [
    "gen"
   ],
   "anchor": "session-121",
   "kind": "specialization",
   "definition": "Learned reverse transitions remove noise over many steps",
   "outcome": "Trace one denoising step and its conditioning",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-121"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 138,
   "unlocks": [],
   "related": [
    "multi-modal",
    "vlm",
    "literature",
    "gap",
    "frontier"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/diffusion",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Trace one denoising step and its conditioning. Explain how to check your result.",
   "criteria": "Trace one denoising step and its conditioning. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose one agent decision.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_diffusion-models/denoising.html",
    "section": "17.1 Denoising and the Score",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Diffusion."
   }
  },
  "self": {
   "name": "Self-supervision",
   "domain": "Advanced research",
   "required": [
    "pretrain"
   ],
   "anchor": "session-25",
   "kind": "recommended",
   "definition": "Input structure supplies its own targets",
   "outcome": "Build a masked prediction example",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-25"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 139,
   "unlocks": [],
   "related": [
    "synthetic"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/self",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Build a masked prediction example. Explain how to check your result.",
   "criteria": "Build a masked prediction example. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define synthetic reasoning families.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_natural-language-processing-pretraining/bert.html",
    "section": "18.8 Bidirectional Encoder Representations from Transformers (BERT)",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Worked textbook treatment of Self-supervision."
   }
  },
  "interpret": {
   "name": "Interpretability",
   "domain": "Advanced research",
   "required": [
    "transformer"
   ],
   "anchor": "session-92",
   "kind": "recommended",
   "definition": "Interventions probe mechanisms underlying predictions",
   "outcome": "Compare feature ablation with correlation",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-92"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 140,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/interpret",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Compare feature ablation with correlation. Explain how to check your result.",
   "criteria": "Compare feature ablation with correlation. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to inspect five slices.",
   "ref": null,
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2209.11895",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Interpretability."
   }
  },
  "safety": {
   "name": "Safety",
   "domain": "Advanced research",
   "required": [
    "evaluation"
   ],
   "anchor": "session-80",
   "kind": "essential",
   "definition": "A safety constraint limits unacceptable outcomes",
   "outcome": "Define an unacceptable failure independent of mean score",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-80",
    "session-116",
    "session-123",
    "session-131",
    "session-140",
    "session-161"
   ],
   "labs": [
    "google",
    "lab-4",
    "lab-5",
    "lab-6"
   ],
   "index": 80,
   "unlocks": [
    "align",
    "responsible"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/safety",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Define an unacceptable failure independent of mean score. Explain how to check your result.",
   "criteria": "Define an unacceptable failure independent of mean score. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define severe errors and abstentions.",
   "ref": null,
   "papers": [
    "judge",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://www.nist.gov/itl/ai-risk-management-framework",
    "section": "SI Risk Management Framework",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Safety."
   }
  },
  "align": {
   "name": "Alignment",
   "domain": "Advanced research",
   "required": [
    "safety",
    "dpo"
   ],
   "anchor": "session-95",
   "kind": "recommended",
   "definition": "Training objectives approximate desired behavior imperfectly",
   "outcome": "Find a proxy reward loophole",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-95"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 141,
   "unlocks": [],
   "related": [
    "responsible"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/align",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Find a proxy reward loophole. Explain how to check your result.",
   "criteria": "Find a proxy reward loophole. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to review severe errors and judge bias.",
   "ref": null,
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2203.02155",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Alignment."
   }
  },
  "robust": {
   "name": "Robustness",
   "domain": "Advanced research",
   "required": [
    "evaluation"
   ],
   "anchor": "session-83",
   "kind": "essential",
   "definition": "Performance should tolerate specified perturbations",
   "outcome": "Swap order while holding content constant",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-83",
    "session-84",
    "session-117"
   ],
   "labs": [
    "lab-4",
    "lab-5"
   ],
   "index": 81,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/robust",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Swap order while holding content constant. Explain how to check your result.",
   "criteria": "Swap order while holding content constant. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to swap order and vary answer length.",
   "ref": null,
   "papers": [
    "judge",
    "batch"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/2306.05685",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Robustness."
   }
  },
  "responsible": {
   "name": "Responsible AI",
   "domain": "Advanced research",
   "required": [
    "safety"
   ],
   "anchor": "session-95",
   "kind": "essential",
   "definition": "Accountability requires subgroup analysis and escalation",
   "outcome": "Set a human review threshold",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-95",
    "session-96",
    "session-160",
    "session-162"
   ],
   "labs": [
    "google",
    "lab-4"
   ],
   "index": 82,
   "unlocks": [
    "google"
   ],
   "related": [
    "align"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/responsible",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Set a human review threshold. Explain how to check your result.",
   "criteria": "Set a human review threshold. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to review severe errors and judge bias.",
   "ref": "fair",
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://www.nist.gov/itl/ai-risk-management-framework",
    "section": "SI Risk Management Framework",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Responsible AI."
   }
  },
  "continual": {
   "name": "Continual learning",
   "domain": "Advanced research",
   "required": [
    "general"
   ],
   "anchor": "session-137",
   "kind": "specialization",
   "definition": "Sequential updates can erase earlier skills",
   "outcome": "Measure forgetting on a retained test set",
   "minutes": 120,
   "difficulty": 4,
   "prior": "unconfirmed",
   "sessions": [
    "session-137"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 142,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/continual",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Measure forgetting on a retained test set. Explain how to check your result.",
   "criteria": "Measure forgetting on a retained test set. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to repeat with a second seed.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://arxiv.org/abs/1612.00796",
    "section": "Abstract",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Original research abstract for a first pass on Continual learning."
   }
  },
  "reading": {
   "name": "Critical reading",
   "domain": "Scientific practice",
   "required": [
    "stats"
   ],
   "anchor": "session-19",
   "kind": "essential",
   "definition": "A claim depends on assumptions and evidence",
   "outcome": "Identify the control behind a paper claim",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-19"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 48,
   "unlocks": [
    "literature",
    "write"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/reading",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Identify the control behind a paper claim. Explain how to check your result.",
   "criteria": "Identify the control behind a paper claim. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to align NumPy and PyTorch logits.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://owl.purdue.edu/owl/research_and_citation/conducting_research/writing_a_literature_review.html",
    "section": "Writing a Literature Review",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Critical reading."
   }
  },
  "literature": {
   "name": "Literature reviews",
   "domain": "Scientific practice",
   "required": [
    "reading"
   ],
   "anchor": "session-121",
   "kind": "essential",
   "definition": "A synthesis compares methods on common axes",
   "outcome": "Contrast two protocols and data splits",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-121"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 90,
   "unlocks": [
    "gap"
   ],
   "related": [
    "multi-modal",
    "vlm",
    "diffusion",
    "gap",
    "frontier"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/literature",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Contrast two protocols and data splits. Explain how to check your result.",
   "criteria": "Contrast two protocols and data splits. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose one agent decision.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://owl.purdue.edu/owl/research_and_citation/conducting_research/writing_a_literature_review.html",
    "section": "Writing a Literature Review",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Literature reviews."
   }
  },
  "gap": {
   "name": "Research gaps",
   "domain": "Scientific practice",
   "required": [
    "literature"
   ],
   "anchor": "session-121",
   "kind": "essential",
   "definition": "A bounded unanswered question motivates a study",
   "outcome": "Isolate one untested deployment condition",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-121"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 91,
   "unlocks": [
    "frontier",
    "hypothesis",
    "strategy"
   ],
   "related": [
    "multi-modal",
    "vlm",
    "diffusion",
    "literature",
    "frontier"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/gap",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Isolate one untested deployment condition. Explain how to check your result.",
   "criteria": "Isolate one untested deployment condition. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose one agent decision.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://owl.purdue.edu/owl/research_and_citation/conducting_research/writing_a_literature_review.html",
    "section": "Writing a Literature Review",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Research gaps."
   }
  },
  "frontier": {
   "name": "Frontier research",
   "domain": "Scientific practice",
   "required": [
    "gap"
   ],
   "anchor": "session-121",
   "kind": "frontier",
   "definition": "Recent claims require checking against changing baselines",
   "outcome": "Challenge a recent result with a stronger control",
   "minutes": 180,
   "difficulty": 5,
   "prior": "unconfirmed",
   "sessions": [
    "session-121"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 143,
   "unlocks": [],
   "related": [
    "multi-modal",
    "vlm",
    "diffusion",
    "literature",
    "gap"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/frontier",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Challenge a recent result with a stronger control. Explain how to check your result.",
   "criteria": "Challenge a recent result with a stronger control. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to choose one agent decision.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://arxiv.org/html/2304.01315v2",
    "section": "4.2 The utility of calibration baselines: what does that line even mean anyway?",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the calibration discussion and the untuned baseline example. Check whether comparison effort could explain a gain.",
    "previousUrl": "https://neurips.cc/public/guides/PaperChecklist",
    "practice": "A new agent beats a default baseline after 20 tuning runs. What control could overturn the claim?",
    "solution": "Give the baseline the same tuning budget on development data. Freeze both and compare paired results on unseen cases. A vanishing gain weakens the novelty claim.",
    "verifyText": "untuned baseline"
   }
  },
  "derivation": {
   "name": "Derivations",
   "domain": "Scientific practice",
   "required": [
    "algebra"
   ],
   "anchor": "session-2",
   "kind": "essential",
   "definition": "A chain of justified equalities links assumptions to results",
   "outcome": "Annotate each step of a shape argument",
   "minutes": 30,
   "difficulty": 2,
   "prior": "unconfirmed",
   "sessions": [
    "session-2"
   ],
   "labs": [
    "lab-1"
   ],
   "index": 23,
   "unlocks": [],
   "related": [
    "algebra",
    "functions",
    "vectors",
    "dimensions",
    "dot",
    "matmul",
    "linear",
    "projection",
    "prob",
    "exp",
    "log",
    "stats",
    "scale",
    "softmax",
    "stable",
    "tokens",
    "attention"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/derivation",
   "proficiency": "Explain",
   "diagnostic": "Without notes, can you do this? Annotate each step of a shape argument. Explain how to check your result.",
   "criteria": "Annotate each step of a shape argument. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to derive Q/K/V shapes and scale.",
   "ref": null,
   "papers": [
    "att"
   ],
   "primary": {
    "url": "https://d2l.ai/chapter_preliminaries/linear-algebra.html",
    "section": "1.3.3.3 Matrix–Matrix Products",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the entry-wise product definition and identify the index that is summed away.",
    "practice": "For Q of shape 5 × 3 and K of shape 7 × 3, annotate the shape of QKᵀ.",
    "solution": "Transpose K to 3 × 7. Each query-key pair sums three feature products. Five query rows and seven key columns give a 5 × 7 score matrix.",
    "verifyText": "matrix–vector"
   }
  },
  "hypothesis": {
   "name": "Hypotheses",
   "domain": "Scientific practice",
   "required": [
    "gap"
   ],
   "anchor": "session-122",
   "kind": "essential",
   "definition": "A falsifiable prediction specifies an outcome and threshold",
   "outcome": "State what evidence would refute the claim",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-122"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 92,
   "unlocks": [
    "original"
   ],
   "related": [
    "strategy"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/hypothesis",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? State what evidence would refute the claim. Explain how to check your result.",
   "criteria": "State what evidence would refute the claim. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define a falsifiable improvement threshold.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology",
    "section": "Testing a Hypothesis",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the testability and falsifiability discussion. Stop once you can state an observation incompatible with a prediction.",
    "previousUrl": "https://neurips.cc/public/guides/PaperChecklist",
    "practice": "A deterministic cache is claimed to save at least 10 ms on every fixture. What single result refutes it?",
    "solution": "A controlled fixture dropping from 50 ms to 44 ms saves only 6 ms. That contradicts the universal claim. For noisy timings, specify repeat trials and uncertainty first.",
    "verifyText": "falsifiable"
   }
  },
  "baseline": {
   "name": "Baselines",
   "domain": "Scientific practice",
   "required": [
    "classical"
   ],
   "anchor": "session-20",
   "kind": "essential",
   "definition": "A simple comparator estimates incremental value",
   "outcome": "Choose a cheap matched control",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-20",
    "session-33",
    "session-60",
    "session-130"
   ],
   "labs": [
    "lab-1",
    "lab-2",
    "lab-3",
    "lab-6"
   ],
   "index": 49,
   "unlocks": [
    "experiment"
   ],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/baseline",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Choose a cheap matched control. Explain how to check your result.",
   "criteria": "Choose a cheap matched control. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to test checkpoint restart.",
   "ref": null,
   "papers": [
    "att",
    "rank",
    "act",
    "pref"
   ],
   "primary": {
    "url": "https://scikit-learn.org/stable/modules/model_evaluation.html",
    "section": "3.4.8. Dummy estimators",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Baselines."
   }
  },
  "experiment": {
   "name": "Experiments",
   "domain": "Scientific practice",
   "required": [
    "baseline",
    "design"
   ],
   "anchor": "session-21",
   "kind": "essential",
   "definition": "A controlled run records factors and outcomes",
   "outcome": "Record seed and metric before a run",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-21",
    "session-132",
    "session-150"
   ],
   "labs": [
    "google",
    "lab-1",
    "lab-6"
   ],
   "index": 51,
   "unlocks": [
    "ablation",
    "replicate"
   ],
   "related": [
    "design",
    "leak",
    "general",
    "evaluation",
    "scaling",
    "compute"
   ],
   "root": false,
   "recommended": [
    "causal"
   ],
   "link": "#concept/experiment",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Record seed and metric before a run. Explain how to check your result.",
   "criteria": "Record seed and metric before a run. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare two compute-matched runs and plot validation loss.",
   "ref": "rct",
   "papers": [
    "att",
    "pref"
   ],
   "primary": {
    "url": "https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm",
    "section": "Completely randomized designs",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Experiments."
   }
  },
  "ablation": {
   "name": "Ablations",
   "domain": "Scientific practice",
   "required": [
    "experiment"
   ],
   "anchor": "session-69",
   "kind": "essential",
   "definition": "Removing one component probes its contribution",
   "outcome": "Hold the budget fixed while disabling a tool",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-69"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 77,
   "unlocks": [
    "original"
   ],
   "related": [
    "rageval",
    "reliable"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/ablation",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Hold the budget fixed while disabling a tool. Explain how to check your result.",
   "criteria": "Hold the budget fixed while disabling a tool. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare accuracy, latency and cost on the eight development cases.",
   "ref": null,
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://arxiv.org/html/2609.07357v1",
    "section": "6.2. RQ2: Ablation Study on the Contribution of the TDM and the Context-aware Retrieval mechanism",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Compare the variants in Table 5 to see how component removal isolates a contribution. Apply that design to one retrieval tool.",
    "previousUrl": "https://platform.openai.com/docs/guides/evaluation-best-practices",
    "practice": "Design a retrieval-off control for a run limited to five calls and 2,000 tokens per task.",
    "solution": "Disable only retrieval. Keep model, prompts, cases, seeds and resource ceilings fixed. Record realized usage and paired success changes. Do not reallocate saved calls to a stronger model.",
    "verifyText": "Table 5"
   }
  },
  "significance": {
   "name": "Significance",
   "domain": "Scientific practice",
   "required": [
    "uncertainty"
   ],
   "anchor": "session-85",
   "kind": "recommended",
   "definition": "A p-value measures extremeness under a null model",
   "outcome": "Separate statistical evidence from practical gain",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-85"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 144,
   "unlocks": [],
   "related": [
    "causal",
    "causalml"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/significance",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Separate statistical evidence from practical gain. Explain how to check your result.",
   "criteria": "Separate statistical evidence from practical gain. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to predefine paired metrics and margins.",
   "ref": null,
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_rel.html",
    "section": "ttest_rel",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Significance."
   }
  },
  "bench": {
   "name": "Benchmarks",
   "domain": "Scientific practice",
   "required": [
    "evaluation"
   ],
   "anchor": "session-73",
   "kind": "essential",
   "definition": "Fixed cases and rules enable comparison",
   "outcome": "Lock a manifest and scoring policy",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-73",
    "session-74",
    "session-87",
    "session-88",
    "session-90"
   ],
   "labs": [
    "lab-4"
   ],
   "index": 78,
   "unlocks": [],
   "related": [
    "agenteval"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/bench",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Lock a manifest and scoring policy. Explain how to check your result.",
   "criteria": "Lock a manifest and scoring policy. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define five evaluation slices.",
   "ref": "eval",
   "papers": [
    "judge"
   ],
   "primary": {
    "url": "https://platform.openai.com/docs/guides/evaluation-best-practices",
    "section": "Evaluation",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Benchmarks."
   }
  },
  "replicate": {
   "name": "Reproduction",
   "domain": "Scientific practice",
   "required": [
    "repro",
    "experiment"
   ],
   "anchor": "session-22",
   "kind": "essential",
   "definition": "An independent run tests agreement with a recorded result",
   "outcome": "State a tolerance and record deviations",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-22",
    "session-94",
    "session-118",
    "session-137",
    "session-142"
   ],
   "labs": [
    "lab-1",
    "lab-4",
    "lab-5",
    "lab-6"
   ],
   "index": 56,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/replicate",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? State a tolerance and record deviations. Explain how to check your result.",
   "criteria": "State a tolerance and record deviations. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to rerun tests from a clean environment.",
   "ref": "paper",
   "papers": [
    "att",
    "judge",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://neurips.cc/public/guides/PaperChecklist",
    "section": "NeurIPS Paper Checklist Guidelines",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Reproduction."
   }
  },
  "original": {
   "name": "Original research",
   "domain": "Scientific practice",
   "required": [
    "hypothesis",
    "ablation"
   ],
   "anchor": "session-123",
   "kind": "essential",
   "definition": "New evidence addresses a defined gap",
   "outcome": "Preregister a matched comparison on a fresh split",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-123",
    "session-126",
    "session-132",
    "session-135",
    "session-144"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 94,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [
    "significance"
   ],
   "link": "#concept/original",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Preregister a matched comparison on a fresh split. Explain how to check your result.",
   "criteria": "Preregister a matched comparison on a fresh split. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to preregister endpoints, safety limits and a fresh evaluation split.",
   "ref": "paper",
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://www.cos.io/initiatives/prereg",
    "section": "What is Preregistration?",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the distinction between planned and unplanned work, then the FAQ on pre-existing data. Identify what must be frozen before seeing results.",
    "previousUrl": "https://neurips.cc/public/guides/PaperChecklist",
    "practice": "Preregister a two-method comparison without exposing test labels. What goes into the record?",
    "solution": "Time-stamp a local protocol with split IDs, hypothesis, paired metric, exclusion rules, budget, stopping rule and success margin. Seal fresh labels until both methods are frozen. Mark later changes exploratory.",
    "verifyText": "confirmatory"
   }
  },
  "write": {
   "name": "Scientific writing",
   "domain": "Scientific practice",
   "required": [
    "reading"
   ],
   "anchor": "session-24",
   "kind": "essential",
   "definition": "Methods and limits make claims auditable",
   "outcome": "Write a result with scope and uncertainty",
   "minutes": 30,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-24",
    "session-48",
    "session-96",
    "session-139",
    "session-140",
    "session-141"
   ],
   "labs": [
    "lab-1",
    "lab-2",
    "lab-4",
    "lab-6"
   ],
   "index": 57,
   "unlocks": [
    "peer",
    "mentor",
    "communicate"
   ],
   "related": [
    "communicate"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/write",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Write a result with scope and uncertainty. Explain how to check your result.",
   "criteria": "Write a result with scope and uncertainty. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to ship the decoder, tests, learning curves and scaling decision memo.",
   "ref": "paper",
   "papers": [
    "att",
    "rank",
    "judge",
    "pref"
   ],
   "primary": {
    "url": "https://neurips.cc/public/guides/PaperChecklist",
    "section": "NeurIPS Paper Checklist Guidelines",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Scientific writing."
   }
  },
  "peer": {
   "name": "Peer review",
   "domain": "Scientific practice",
   "required": [
    "write"
   ],
   "anchor": "session-134",
   "kind": "essential",
   "definition": "Independent criticism tests scientific validity",
   "outcome": "Answer a reviewer objection with evidence",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-134"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 95,
   "unlocks": [],
   "related": [
    "mentor"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/peer",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Answer a reviewer objection with evidence. Explain how to check your result.",
   "criteria": "Answer a reviewer objection with evidence. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to review the final comparison manually.",
   "ref": "paper",
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://journals.plos.org/ploscompbiol/article?id=10.1371%2Fjournal.pcbi.1005730",
    "section": "Rule 4: Make the response self-contained",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read rules 4 and 5 for a reply that includes the evidence and addresses each objection.",
    "previousUrl": "https://neurips.cc/public/guides/PaperChecklist",
    "practice": "A reviewer says the latency gain comes from unequal warm-up. Draft a reply using a simulated matched rerun.",
    "solution": "Example reply using synthetic data. We repeated both runs after ten warm-ups. Median latency was 42 versus 45 ms over 100 requests. Table 2 now lists the protocol. This comparison covers one device only.",
    "verifyText": "reviewer"
   }
  },
  "strategy": {
   "name": "Research strategy",
   "domain": "Leadership",
   "required": [
    "gap"
   ],
   "anchor": "session-122",
   "kind": "essential",
   "definition": "A portfolio of questions serves an organizational goal",
   "outcome": "Link a hypothesis to a strategic decision",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-122"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 93,
   "unlocks": [
    "vision",
    "portfolio"
   ],
   "related": [
    "hypothesis"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/strategy",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Link a hypothesis to a strategic decision. Explain how to check your result.",
   "criteria": "Link a hypothesis to a strategic decision. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to define a falsifiable improvement threshold.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://www.darpa.mil/about/heilmeier-catechism",
    "section": "Here's the list: Heilmeier Catechism",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Connect the questions on impact, risk and interim tests to a funding decision.",
    "practice": "A retrieval prototype should reduce review time by 20% without more severe errors. What evidence releases the next budget?",
    "solution": "Fund a larger pilot only if a paired trial clears the time threshold and the preset severe-error gate. Otherwise hold funding and inspect the failure slices.",
    "verifyText": "mid-term"
   }
  },
  "vision": {
   "name": "Technical vision",
   "domain": "Leadership",
   "required": [
    "strategy"
   ],
   "anchor": "session-144",
   "kind": "recommended",
   "definition": "A target capability guides staged investments",
   "outcome": "Describe a one-year capability and exit test",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-144"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 145,
   "unlocks": [],
   "related": [
    "portfolio"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/vision",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Describe a one-year capability and exit test. Explain how to check your result.",
   "criteria": "Describe a one-year capability and exit test. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to ship capstone code, research report, demo and final decision memo.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://www.gov.uk/service-manual/agile-delivery/developing-a-roadmap",
    "section": "1. Your roadmap takes you towards a vision, in iterations",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read principles 1 and 2. Translate an intended capability into a measurable outcome and intermediate steps.",
    "previousUrl": "https://www.darpa.mil/about/heilmeier-catechism",
    "practice": "Write a one-year capability goal with an independent exit test for an evaluation platform.",
    "solution": "By month 12 two independent teams can reproduce the same scorecard within one percentage point. Freeze fixtures in quarter one, pilot in quarter two and test a blind handoff before acceptance.",
    "verifyText": "long-term vision"
   }
  },
  "portfolio": {
   "name": "Portfolio management",
   "domain": "Leadership",
   "required": [
    "strategy"
   ],
   "anchor": "session-144",
   "kind": "recommended",
   "definition": "Resource allocation balances uncertain returns",
   "outcome": "Rebalance two projects after negative evidence",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-144"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 146,
   "unlocks": [],
   "related": [
    "vision"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/portfolio",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Rebalance two projects after negative evidence. Explain how to check your result.",
   "criteria": "Rebalance two projects after negative evidence. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to ship capstone code, research report, demo and final decision memo.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://www.apm.org.uk/resources/what-is-project-management/what-is-portfolio-management/",
    "section": "Portfolio plan",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read how capacity and strategic goals constrain a portfolio. Use the risk discussion to reconsider work after a failed milestone.",
    "previousUrl": "https://www.darpa.mil/about/heilmeier-catechism",
    "practice": "Projects A and B each have five researcher-weeks. A misses its gate. Reserve one week for diagnosis and move the rest to B. What changes?",
    "solution": "A gets one week and B gets nine, preserving ten total. Confirm B can use the capacity and define the evidence required to restart A.",
    "verifyText": "prioritisation"
   }
  },
  "architecture": {
   "name": "Architecture",
   "domain": "Leadership",
   "required": [
    "tools"
   ],
   "anchor": "session-61",
   "kind": "essential",
   "definition": "Interfaces isolate components and failure boundaries",
   "outcome": "Draw the boundary between policy and executor",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-61"
   ],
   "labs": [
    "lab-3"
   ],
   "index": 73,
   "unlocks": [],
   "related": [
    "plan",
    "memory"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/architecture",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Draw the boundary between policy and executor. Explain how to check your result.",
   "criteria": "Draw the boundary between policy and executor. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to draw a bounded state machine.",
   "ref": "agent",
   "papers": [
    "act"
   ],
   "primary": {
    "url": "https://www.anthropic.com/engineering/building-effective-agents",
    "section": "Building effective AI agents \\ Anthropic",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Architecture."
   }
  },
  "buy": {
   "name": "Build versus buy",
   "domain": "Leadership",
   "required": [
    "cost"
   ],
   "anchor": "session-119",
   "kind": "essential",
   "definition": "Total ownership cost includes integration and switching",
   "outcome": "Calculate a break-even volume",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-119"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 88,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/buy",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Calculate a break-even volume. Explain how to check your result.",
   "criteria": "Calculate a break-even volume. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to explain deployment constraints.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://web.stanford.edu/class/ee204/breakeven.html",
    "section": "Basic Quantitative Analysis for Marketing",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Use the break-even volume calculation with avoided vendor cost as the contribution per unit.",
    "previousUrl": "https://aws.amazon.com/architecture/well-architected/",
    "practice": "A build costs $1,200 plus $0.02 per request. Buying costs $0.08 per request. At what volume do costs match?",
    "solution": "Divide $1,200 by the $0.06 saving per request to get 20,000 requests. Both options cost $1,600 there. Include maintenance before deciding.",
    "verifyText": "fixed cost"
   }
  },
  "priority": {
   "name": "Prioritization",
   "domain": "Leadership",
   "required": [
    "cost"
   ],
   "anchor": "session-120",
   "kind": "essential",
   "definition": "Expected impact competes with effort and risk",
   "outcome": "Rank two experiments under a compute cap",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-120"
   ],
   "labs": [
    "lab-5"
   ],
   "index": 89,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/priority",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Rank two experiments under a compute cap. Explain how to check your result.",
   "criteria": "Rank two experiments under a compute cap. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to ship profiler traces, cost calculator and serving decision memo.",
   "ref": null,
   "papers": [
    "batch"
   ],
   "primary": {
    "url": "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers",
    "section": "How is a RICE score calculated?",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the four inputs and scoring rule. In this adaptation GPU-hours replace person-months as the constrained effort.",
    "previousUrl": "https://www.darpa.mil/about/heilmeier-catechism",
    "practice": "Both trials reach 100 users. A has impact 2, confidence 80% and costs 8 GPU-hours. B has impact 1, confidence 100% and costs 4. Rank them with an 8-hour cap.",
    "solution": "A scores 100 × 2 × 0.8 / 8 = 20. B scores 25. B ranks first by efficiency. Both together exceed the cap. Reconsider if total expected impact is the objective.",
    "verifyText": "person-months"
   }
  },
  "mentor": {
   "name": "Mentoring",
   "domain": "Leadership",
   "required": [
    "write"
   ],
   "anchor": "session-134",
   "kind": "recommended",
   "definition": "Feedback builds independent judgment",
   "outcome": "Rewrite a correction as a diagnostic question",
   "minutes": 60,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-134"
   ],
   "labs": [
    "lab-6"
   ],
   "index": 147,
   "unlocks": [],
   "related": [
    "peer"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/mentor",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Rewrite a correction as a diagnostic question. Explain how to check your result.",
   "criteria": "Rewrite a correction as a diagnostic question. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to review the final comparison manually.",
   "ref": null,
   "papers": [
    "pref"
   ],
   "primary": {
    "url": "https://google.github.io/eng-practices/review/reviewer/comments.html",
    "section": "Courtesy",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Mentoring."
   }
  },
  "communicate": {
   "name": "Stakeholder communication",
   "domain": "Leadership",
   "required": [
    "write"
   ],
   "anchor": "session-24",
   "kind": "essential",
   "definition": "A decision memo translates evidence into action",
   "outcome": "State a recommendation and reversal condition",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-24",
    "session-72",
    "session-120",
    "session-143",
    "session-144"
   ],
   "labs": [
    "lab-1",
    "lab-3",
    "lab-5",
    "lab-6"
   ],
   "index": 58,
   "unlocks": [],
   "related": [
    "write"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/communicate",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? State a recommendation and reversal condition. Explain how to check your result.",
   "criteria": "State a recommendation and reversal condition. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to ship the decoder, tests, learning curves and scaling decision memo.",
   "ref": null,
   "papers": [
    "att",
    "act",
    "batch",
    "pref"
   ],
   "primary": {
    "url": "https://developers.google.com/tech-writing/one/audience",
    "section": "Define your audience",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Stakeholder communication."
   }
  },
  "impact": {
   "name": "Business impact",
   "domain": "Leadership",
   "required": [
    "evaluation"
   ],
   "anchor": "session-47",
   "kind": "essential",
   "definition": "Operational value depends on adoption and error costs",
   "outcome": "Estimate avoided cost with a sensitivity range",
   "minutes": 30,
   "difficulty": 3,
   "prior": "unconfirmed",
   "sessions": [
    "session-47",
    "session-48"
   ],
   "labs": [
    "lab-2"
   ],
   "index": 69,
   "unlocks": [],
   "related": [
    "testcompute",
    "distill"
   ],
   "root": false,
   "recommended": [],
   "link": "#concept/impact",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Estimate avoided cost with a sensitivity range. Explain how to check your result.",
   "criteria": "Estimate avoided cost with a sensitivity range. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to compare quality against cost.",
   "ref": null,
   "papers": [
    "rank"
   ],
   "primary": {
    "url": "https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2026",
    "section": "Sensitivity analysis and switching values",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Read the sensitivity section. Vary adoption and identify when savings cease to justify the operating cost.",
    "previousUrl": "https://aws.amazon.com/architecture/well-architected/",
    "practice": "Each adopted case saves $2. There are 1,000 cases and a fixed $600 monthly cost. Estimate net value at 25% and 75% adoption.",
    "solution": "Monthly gross savings range from $500 to $1,500. Net value ranges from −$100 to $900. Break-even adoption is 600 / 2,000 = 30%.",
    "verifyText": "switching values"
   }
  },
  "google": {
   "name": "Google ML Engineer preparation",
   "domain": "Certification",
   "required": [
    "responsible",
    "monitor"
   ],
   "anchor": "session-145",
   "kind": "recommended",
   "definition": "Exam objectives contextualize model and operational choices",
   "outcome": "Map each domain to a documented design decision",
   "minutes": 2400,
   "difficulty": 3,
   "prior": "direct",
   "sessions": [
    "session-145",
    "session-146",
    "session-147",
    "session-148",
    "session-163",
    "session-164",
    "session-165",
    "session-166",
    "session-167",
    "session-168"
   ],
   "labs": [
    "google"
   ],
   "index": 96,
   "unlocks": [],
   "related": [],
   "root": false,
   "recommended": [],
   "link": "#concept/google",
   "proficiency": "Apply and defend",
   "diagnostic": "Without notes, can you do this? Map each domain to a documented design decision. Explain how to check your result.",
   "criteria": "Map each domain to a documented design decision. Show intermediate reasoning and repeat on a changed input.",
   "importance": "Use this to verify current Google guide, objectives, format, fees and tax before planning spend.",
   "ref": "path",
   "papers": [],
   "primary": {
    "url": "https://cloud.google.com/learn/certification/machine-learning-engineer",
    "section": "About this certification exam",
    "status": "reviewed",
    "minutes": 20,
    "rationale": "Direct reference for Google ML Engineer preparation."
   }
  }
 },
 "order": [
  "python",
  "testing",
  "git",
  "repro",
  "numbers",
  "vectors",
  "dimensions",
  "numpy",
  "tokens",
  "dot",
  "matmul",
  "algebra",
  "linear",
  "projection",
  "prob",
  "stats",
  "scale",
  "functions",
  "exp",
  "softmax",
  "log",
  "stable",
  "attention",
  "derivation",
  "mask",
  "broadcast",
  "vectorize",
  "masked",
  "embedding",
  "sequence",
  "position",
  "norm",
  "residual",
  "activation",
  "init",
  "nn",
  "transformer",
  "classical",
  "info",
  "calc",
  "matrixcalc",
  "backprop",
  "pretrain",
  "opt",
  "torch",
  "reg",
  "optimizers",
  "autograd",
  "reading",
  "baseline",
  "design",
  "experiment",
  "leak",
  "general",
  "evaluation",
  "compute",
  "replicate",
  "write",
  "communicate",
  "synthetic",
  "verify",
  "reason",
  "sft",
  "peft",
  "lora",
  "gpu",
  "mem",
  "dpo",
  "uncertainty",
  "impact",
  "search",
  "tools",
  "plan",
  "architecture",
  "security",
  "recover",
  "reliable",
  "ablation",
  "bench",
  "agenteval",
  "safety",
  "robust",
  "responsible",
  "context",
  "cache",
  "serve",
  "monitor",
  "cost",
  "buy",
  "priority",
  "literature",
  "gap",
  "hypothesis",
  "strategy",
  "original",
  "peer",
  "google",
  "bayes",
  "convex",
  "causal",
  "distributed",
  "bias",
  "causalml",
  "cnn",
  "rnn",
  "representation",
  "rope",
  "scaling",
  "moe",
  "efficient",
  "reward",
  "rl",
  "rlhf",
  "ppo",
  "grpo",
  "testcompute",
  "distill",
  "vector",
  "hybrid",
  "rerank",
  "rag",
  "rageval",
  "kg",
  "memory",
  "mcp",
  "multi",
  "cuda",
  "trainmulti",
  "data-par",
  "tensor-par",
  "pipeline-par",
  "quant",
  "qlora",
  "batch",
  "spec",
  "gen",
  "multi-modal",
  "vlm",
  "diffusion",
  "self",
  "interpret",
  "align",
  "continual",
  "frontier",
  "significance",
  "vision",
  "portfolio",
  "mentor"
 ],
 "base": [
  {
   "start": "2027-01-05",
   "items": [
    "session-1",
    "session-2",
    "session-3"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-01-12",
   "items": [
    "session-4",
    "session-5",
    "session-6"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-01-19",
   "items": [
    "session-7",
    "session-8",
    "session-9"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-01-26",
   "items": [
    "session-10",
    "session-11",
    "session-12"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-02-02",
   "items": [
    "session-13",
    "session-14",
    "session-15"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-02-09",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-02-16",
   "items": [
    "session-16",
    "session-17",
    "session-18"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-02-23",
   "items": [
    "session-19",
    "session-20",
    "session-21"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-03-02",
   "items": [
    "session-22",
    "session-23",
    "session-24"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-03-09",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-03-16",
   "items": [
    "session-25",
    "session-26",
    "session-27"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-03-23",
   "items": [
    "session-28",
    "session-29",
    "session-30"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-03-30",
   "items": [
    "session-31",
    "session-32",
    "session-33"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-04-06",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-04-13",
   "items": [
    "session-34",
    "session-35",
    "session-36"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-04-20",
   "items": [
    "session-37",
    "session-38",
    "session-39"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-04-27",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-05-04",
   "items": [
    "session-40",
    "session-41",
    "session-42"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-05-11",
   "items": [
    "session-43",
    "session-44",
    "session-45"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-05-18",
   "items": [
    "session-46",
    "session-47",
    "session-48"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-05-25",
   "items": [
    "session-49",
    "session-50",
    "session-51"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-01",
   "items": [
    "session-52",
    "session-53",
    "session-54"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-08",
   "items": [
    "session-55",
    "session-56",
    "session-57"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-15",
   "items": [
    "session-58",
    "session-59",
    "session-60"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-22",
   "items": [
    "session-61",
    "session-62",
    "session-63"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-29",
   "items": [
    "session-64",
    "session-65",
    "session-66"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-07-06",
   "items": [
    "session-67",
    "session-68",
    "session-69"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-07-13",
   "items": [
    "session-70",
    "session-71",
    "session-72"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-07-20",
   "items": [
    "session-73",
    "session-74",
    "session-75"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-07-27",
   "items": [
    "session-76",
    "session-77",
    "session-78"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-03",
   "items": [
    "session-79",
    "session-80",
    "session-81"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-10",
   "items": [
    "session-82",
    "session-83",
    "session-84"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-17",
   "items": [
    "session-85",
    "session-86",
    "session-87"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-24",
   "items": [
    "session-88",
    "session-89",
    "session-90"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-31",
   "items": [
    "session-91",
    "session-92",
    "session-93"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-09-07",
   "items": [
    "session-94",
    "session-95",
    "session-96"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-09-14",
   "items": [
    "session-97",
    "session-98",
    "session-99"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-09-21",
   "items": [
    "session-100",
    "session-101",
    "session-102"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-09-28",
   "items": [
    "session-103",
    "session-104",
    "session-105"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-05",
   "items": [
    "session-106",
    "session-107",
    "session-108"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-12",
   "items": [
    "session-109",
    "session-110",
    "session-111"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-19",
   "items": [
    "session-112",
    "session-113",
    "session-114"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-26",
   "items": [
    "session-115",
    "session-116",
    "session-117"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-02",
   "items": [
    "session-118",
    "session-119",
    "session-120"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-09",
   "items": [
    "session-121",
    "session-122",
    "session-123"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-16",
   "items": [
    "session-124",
    "session-125",
    "session-126"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-23",
   "items": [
    "session-127",
    "session-128",
    "session-129"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-30",
   "items": [
    "session-130",
    "session-131",
    "session-132"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-12-07",
   "items": [
    "session-133",
    "session-134",
    "session-135"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-12-14",
   "items": [
    "session-136",
    "session-137",
    "session-138"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-12-21",
   "items": [
    "session-139",
    "session-140",
    "session-141"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-12-28",
   "items": [
    "session-142",
    "session-143",
    "session-144"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-01-04",
   "items": [
    "session-145",
    "session-146",
    "session-147"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2028-01-11",
   "items": [
    "session-148",
    "session-149",
    "session-150"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2028-01-18",
   "items": [
    "session-151",
    "session-152",
    "session-153"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2028-01-25",
   "items": [
    "session-154",
    "session-155",
    "session-156"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2028-02-01",
   "items": [
    "session-157",
    "session-158",
    "session-159"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2028-02-08",
   "items": [
    "session-160",
    "session-161",
    "session-162"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2028-02-15",
   "items": [
    "session-163",
    "session-164",
    "session-165"
   ],
   "study": 0,
   "review": 30,
   "practice": 270,
   "project": 0,
   "buffer": 0,
   "branch": "certification"
  },
  {
   "start": "2028-02-22",
   "items": [
    "session-166",
    "session-167",
    "session-168"
   ],
   "study": 0,
   "review": 30,
   "practice": 270,
   "project": 0,
   "buffer": 0,
   "branch": "certification"
  }
 ],
 "extended": [
  {
   "start": "2027-01-05",
   "items": [
    "python",
    "testing",
    "git",
    "repro",
    "numbers",
    "vectors",
    "dimensions",
    "numpy"
   ],
   "study": 225,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-01-12",
   "items": [
    "tokens",
    "dot",
    "matmul",
    "algebra",
    "linear",
    "projection",
    "prob",
    "stats"
   ],
   "study": 225,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-01-19",
   "items": [
    "scale",
    "functions",
    "exp",
    "softmax",
    "log",
    "stable",
    "attention",
    "derivation"
   ],
   "study": 225,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-01-26",
   "items": [
    "mask",
    "broadcast",
    "vectorize",
    "masked"
   ],
   "study": 120,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-02-02",
   "items": [
    "session-1",
    "session-2",
    "session-3"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-02-09",
   "items": [
    "embedding",
    "sequence",
    "position"
   ],
   "study": 90,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-02-16",
   "items": [
    "session-4",
    "session-5",
    "session-6"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-02-23",
   "items": [
    "norm",
    "residual",
    "activation",
    "init",
    "nn",
    "transformer"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-03-02",
   "items": [
    "session-7",
    "session-8",
    "session-9"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-03-09",
   "items": [
    "classical",
    "info",
    "calc",
    "matrixcalc",
    "backprop",
    "pretrain",
    "opt"
   ],
   "study": 210,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-03-16",
   "items": [
    "session-10",
    "session-11",
    "session-12"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-03-23",
   "items": [
    "torch"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-03-30",
   "items": [
    "session-13",
    "session-14",
    "session-15"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-04-06",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-04-13",
   "items": [
    "reg",
    "optimizers",
    "autograd"
   ],
   "study": 90,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-04-20",
   "items": [
    "session-16",
    "session-17",
    "session-18"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-04-27",
   "items": [
    "reading",
    "baseline",
    "design",
    "experiment",
    "leak",
    "general",
    "evaluation",
    "compute"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-05-04",
   "items": [
    "session-19",
    "session-20",
    "session-21"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-05-11",
   "items": [
    "replicate",
    "write",
    "communicate"
   ],
   "study": 90,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-05-18",
   "items": [
    "session-22",
    "session-23",
    "session-24"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-05-25",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-06-01",
   "items": [
    "synthetic"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-06-08",
   "items": [
    "session-25",
    "session-26",
    "session-27"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-15",
   "items": [
    "verify"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-06-22",
   "items": [
    "session-28",
    "session-29",
    "session-30"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-06-29",
   "items": [
    "reason"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-07-06",
   "items": [
    "session-31",
    "session-32",
    "session-33"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-07-13",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-07-20",
   "items": [
    "sft"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-07-27",
   "items": [
    "session-34",
    "session-35",
    "session-36"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-03",
   "items": [
    "peft",
    "lora",
    "gpu",
    "mem"
   ],
   "study": 120,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-08-10",
   "items": [
    "session-37",
    "session-38",
    "session-39"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-08-17",
   "items": [],
   "study": 0,
   "review": 0,
   "practice": 0,
   "project": 0,
   "buffer": 0,
   "branch": "pause"
  },
  {
   "start": "2027-08-24",
   "items": [
    "dpo"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-08-31",
   "items": [
    "session-40",
    "session-41",
    "session-42"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-09-07",
   "items": [
    "uncertainty"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-09-14",
   "items": [
    "session-43",
    "session-44",
    "session-45"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-09-21",
   "items": [
    "impact"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-09-28",
   "items": [
    "session-46",
    "session-47",
    "session-48"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-05",
   "items": [
    "session-49",
    "session-50",
    "session-51"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-12",
   "items": [
    "session-52",
    "session-53",
    "session-54"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-10-19",
   "items": [
    "search"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-10-26",
   "items": [
    "session-55",
    "session-56",
    "session-57"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-02",
   "items": [
    "tools"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-11-09",
   "items": [
    "session-58",
    "session-59",
    "session-60"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-16",
   "items": [
    "plan",
    "architecture",
    "security"
   ],
   "study": 90,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-11-23",
   "items": [
    "session-61",
    "session-62",
    "session-63"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-11-30",
   "items": [
    "recover"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-12-07",
   "items": [
    "session-64",
    "session-65",
    "session-66"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-12-14",
   "items": [
    "reliable",
    "ablation"
   ],
   "study": 60,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2027-12-21",
   "items": [
    "session-67",
    "session-68",
    "session-69"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2027-12-28",
   "items": [
    "session-70",
    "session-71",
    "session-72"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-01-04",
   "items": [
    "bench",
    "agenteval"
   ],
   "study": 60,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-01-11",
   "items": [
    "session-73",
    "session-74",
    "session-75"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-01-18",
   "items": [
    "session-76",
    "session-77",
    "session-78"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-01-25",
   "items": [
    "safety"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-02-01",
   "items": [
    "session-79",
    "session-80",
    "session-81"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-02-08",
   "items": [
    "robust"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-02-15",
   "items": [
    "session-82",
    "session-83",
    "session-84"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-02-22",
   "items": [
    "session-85",
    "session-86",
    "session-87"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-02-29",
   "items": [
    "session-88",
    "session-89",
    "session-90"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-03-07",
   "items": [
    "session-91",
    "session-92",
    "session-93"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-03-14",
   "items": [
    "responsible"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-03-21",
   "items": [
    "session-94",
    "session-95",
    "session-96"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-03-28",
   "items": [
    "context"
   ],
   "study": 60,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-04-04",
   "items": [
    "session-97",
    "session-98",
    "session-99"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-04-11",
   "items": [
    "cache"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-04-18",
   "items": [
    "session-100",
    "session-101",
    "session-102"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-04-25",
   "items": [
    "serve",
    "monitor"
   ],
   "study": 60,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-05-02",
   "items": [
    "session-103",
    "session-104",
    "session-105"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-05-09",
   "items": [
    "session-106",
    "session-107",
    "session-108"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-05-16",
   "items": [
    "cost"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-05-23",
   "items": [
    "session-109",
    "session-110",
    "session-111"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-05-30",
   "items": [
    "session-112",
    "session-113",
    "session-114"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-06-06",
   "items": [
    "session-115",
    "session-116",
    "session-117"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-06-13",
   "items": [
    "buy",
    "priority"
   ],
   "study": 60,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-06-20",
   "items": [
    "session-118",
    "session-119",
    "session-120"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-06-27",
   "items": [
    "literature",
    "gap",
    "hypothesis",
    "strategy",
    "original"
   ],
   "study": 150,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-07-04",
   "items": [
    "session-121",
    "session-122",
    "session-123"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-07-11",
   "items": [
    "session-124",
    "session-125",
    "session-126"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-07-18",
   "items": [
    "session-127",
    "session-128",
    "session-129"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-07-25",
   "items": [
    "session-130",
    "session-131",
    "session-132"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-08-01",
   "items": [
    "peer"
   ],
   "study": 30,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "foundation"
  },
  {
   "start": "2028-08-08",
   "items": [
    "session-133",
    "session-134",
    "session-135"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-08-15",
   "items": [
    "session-136",
    "session-137",
    "session-138"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-08-22",
   "items": [
    "session-139",
    "session-140",
    "session-141"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-08-29",
   "items": [
    "session-142",
    "session-143",
    "session-144"
   ],
   "study": 60,
   "review": 15,
   "practice": 60,
   "project": 150,
   "buffer": 15,
   "branch": "research"
  },
  {
   "start": "2028-09-05",
   "items": [
    "bayes",
    "convex",
    "causal",
    "distributed"
   ],
   "study": 195,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-09-12",
   "items": [
    "bias",
    "causalml",
    "cnn",
    "rnn"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-09-19",
   "items": [
    "representation",
    "rope",
    "scaling"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-09-26",
   "items": [
    "moe",
    "efficient"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-10-03",
   "items": [
    "reward",
    "rl",
    "rlhf"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-10-10",
   "items": [
    "ppo"
   ],
   "study": 120,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-10-17",
   "items": [
    "grpo",
    "testcompute"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-10-24",
   "items": [
    "distill",
    "vector"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-10-31",
   "items": [
    "hybrid",
    "rerank",
    "rag"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-11-07",
   "items": [
    "rageval",
    "kg",
    "memory"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-11-14",
   "items": [
    "mcp",
    "multi"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-11-21",
   "items": [
    "cuda",
    "trainmulti"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-11-28",
   "items": [
    "data-par",
    "tensor-par"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-12-05",
   "items": [
    "pipeline-par",
    "quant"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-12-12",
   "items": [
    "qlora",
    "batch"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-12-19",
   "items": [
    "spec",
    "gen"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2028-12-26",
   "items": [
    "multi-modal"
   ],
   "study": 120,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2029-01-02",
   "items": [
    "vlm"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2029-01-09",
   "items": [
    "diffusion",
    "self",
    "interpret"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2029-01-16",
   "items": [
    "align",
    "continual"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2029-01-23",
   "items": [
    "frontier",
    "significance"
   ],
   "study": 240,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2029-01-30",
   "items": [
    "vision",
    "portfolio",
    "mentor"
   ],
   "study": 180,
   "review": 30,
   "practice": 0,
   "project": 0,
   "buffer": 30,
   "branch": "optional"
  },
  {
   "start": "2029-02-06",
   "items": [
    "session-145",
    "session-146",
    "session-147"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2029-02-13",
   "items": [
    "session-148",
    "session-149",
    "session-150"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2029-02-20",
   "items": [
    "session-151",
    "session-152",
    "session-153"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2029-02-27",
   "items": [
    "session-154",
    "session-155",
    "session-156"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2029-03-06",
   "items": [
    "session-157",
    "session-158",
    "session-159"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2029-03-13",
   "items": [
    "session-160",
    "session-161",
    "session-162"
   ],
   "study": 100,
   "review": 30,
   "practice": 150,
   "project": 0,
   "buffer": 20,
   "branch": "certification"
  },
  {
   "start": "2029-03-20",
   "items": [
    "session-163",
    "session-164",
    "session-165"
   ],
   "study": 0,
   "review": 30,
   "practice": 270,
   "project": 0,
   "buffer": 0,
   "branch": "certification"
  },
  {
   "start": "2029-03-27",
   "items": [
    "session-166",
    "session-167",
    "session-168"
   ],
   "study": 0,
   "review": 30,
   "practice": 270,
   "project": 0,
   "buffer": 0,
   "branch": "certification"
  }
 ],
 "skills": [
  "python testing repro numpy",
  "tokens attention derivation",
  "masked",
  "tokens",
  "tokens testing",
  "position sequence",
  "norm residual",
  "nn",
  "transformer",
  "classical info calc",
  "backprop",
  "pretrain opt",
  "torch",
  "embedding attention torch",
  "transformer torch",
  "reg optimizers",
  "autograd",
  "optimizers torch",
  "reading torch",
  "baseline repro",
  "experiment evaluation compute",
  "replicate",
  "general stats",
  "write communicate",
  "synthetic",
  "leak",
  "synthetic repro",
  "verify",
  "verify testing",
  "verify evaluation",
  "git repro",
  "tokens transformer",
  "baseline reason",
  "sft",
  "mask sft",
  "sft torch",
  "lora",
  "gpu mem",
  "lora gpu repro",
  "verify sft",
  "dpo",
  "dpo testing",
  "design",
  "leak",
  "uncertainty evaluation",
  "lora repro",
  "impact",
  "write impact",
  "algebra",
  "synthetic",
  "repro testing",
  "evaluation",
  "testing",
  "verify repro",
  "search",
  "testing",
  "compute evaluation",
  "repro",
  "tools",
  "baseline tools",
  "plan architecture",
  "tools",
  "security plan",
  "recover",
  "recover testing",
  "recover repro",
  "design",
  "leak",
  "reliable ablation",
  "repro",
  "recover",
  "communicate reliable",
  "bench agenteval",
  "bench",
  "leak synthetic",
  "verify",
  "leak",
  "repro git",
  "stable testing",
  "safety",
  "verify testing",
  "evaluation",
  "robust",
  "evaluation robust",
  "uncertainty design",
  "repro",
  "bench testing",
  "bench",
  "design",
  "agenteval bench",
  "stats",
  "evaluation",
  "uncertainty",
  "replicate",
  "responsible",
  "write responsible",
  "context",
  "git",
  "repro",
  "cache",
  "mem",
  "gpu mem",
  "serve",
  "serve attention",
  "monitor stats",
  "serve",
  "serve mem",
  "monitor",
  "cost",
  "cost",
  "cost evaluation",
  "evaluation",
  "leak",
  "cost recover",
  "recover",
  "safety",
  "robust cost",
  "replicate monitor",
  "buy",
  "priority communicate",
  "gap",
  "hypothesis strategy",
  "original safety",
  "plan",
  "cost",
  "original testing",
  "git",
  "repro",
  "recover repro",
  "baseline",
  "safety",
  "experiment original",
  "leak",
  "peer",
  "original evaluation",
  "repro",
  "replicate",
  "uncertainty",
  "write",
  "write safety",
  "write repro",
  "replicate",
  "communicate",
  "original communicate",
  "google",
  "google",
  "google",
  "google",
  "classical",
  "experiment",
  "leak",
  "evaluation",
  "classical",
  "compute",
  "security",
  "repro",
  "repro",
  "serve",
  "monitor",
  "responsible",
  "safety",
  "responsible",
  "google",
  "google",
  "google",
  "google",
  "google",
  "google"
 ],
 "edges": {
  "numbers": [],
  "algebra": [
   "numbers"
  ],
  "functions": [
   "algebra"
  ],
  "vectors": [
   "numbers"
  ],
  "dimensions": [
   "vectors"
  ],
  "dot": [
   "vectors"
  ],
  "matmul": [
   "dot",
   "dimensions"
  ],
  "linear": [
   "matmul",
   "algebra"
  ],
  "projection": [
   "linear"
  ],
  "prob": [
   "numbers"
  ],
  "exp": [
   "functions"
  ],
  "log": [
   "exp"
  ],
  "stats": [
   "prob",
   "algebra"
  ],
  "scale": [
   "stats",
   "dot"
  ],
  "softmax": [
   "exp",
   "prob"
  ],
  "stable": [
   "softmax",
   "log"
  ],
  "calc": [
   "functions"
  ],
  "matrixcalc": [
   "calc",
   "linear"
  ],
  "info": [
   "log",
   "prob"
  ],
  "bayes": [
   "prob"
  ],
  "opt": [
   "calc"
  ],
  "convex": [
   "calc"
  ],
  "causal": [
   "stats"
  ],
  "design": [
   "stats"
  ],
  "uncertainty": [
   "stats"
  ],
  "python": [],
  "git": [],
  "testing": [
   "python"
  ],
  "numpy": [
   "python",
   "dimensions"
  ],
  "broadcast": [
   "numpy"
  ],
  "vectorize": [
   "broadcast"
  ],
  "repro": [
   "git",
   "testing"
  ],
  "torch": [
   "numpy"
  ],
  "gpu": [
   "torch"
  ],
  "distributed": [
   "gpu"
  ],
  "classical": [
   "linear",
   "stats"
  ],
  "leak": [
   "classical"
  ],
  "general": [
   "leak"
  ],
  "bias": [
   "general"
  ],
  "reg": [
   "opt",
   "classical"
  ],
  "evaluation": [
   "general",
   "design"
  ],
  "causalml": [
   "causal",
   "evaluation"
  ],
  "activation": [
   "functions"
  ],
  "init": [
   "stats"
  ],
  "nn": [
   "activation",
   "linear",
   "init"
  ],
  "backprop": [
   "matrixcalc",
   "nn"
  ],
  "autograd": [
   "backprop",
   "torch"
  ],
  "optimizers": [
   "opt",
   "backprop"
  ],
  "norm": [
   "stats",
   "vectors"
  ],
  "residual": [
   "dimensions"
  ],
  "cnn": [
   "nn"
  ],
  "sequence": [
   "dimensions"
  ],
  "rnn": [
   "sequence",
   "nn"
  ],
  "embedding": [
   "matmul"
  ],
  "representation": [
   "embedding",
   "nn"
  ],
  "tokens": [
   "python"
  ],
  "mask": [
   "dimensions",
   "prob"
  ],
  "attention": [
   "projection",
   "scale",
   "softmax",
   "stable"
  ],
  "masked": [
   "attention",
   "mask",
   "broadcast",
   "vectorize"
  ],
  "position": [
   "embedding",
   "sequence"
  ],
  "rope": [
   "position",
   "attention"
  ],
  "transformer": [
   "masked",
   "position",
   "norm",
   "residual",
   "nn"
  ],
  "pretrain": [
   "transformer",
   "info",
   "backprop"
  ],
  "scaling": [
   "pretrain",
   "design",
   "log"
  ],
  "moe": [
   "transformer"
  ],
  "efficient": [
   "attention",
   "gpu"
  ],
  "context": [
   "attention"
  ],
  "synthetic": [
   "leak"
  ],
  "verify": [
   "testing",
   "synthetic"
  ],
  "reason": [
   "verify"
  ],
  "sft": [
   "pretrain",
   "verify"
  ],
  "peft": [
   "sft"
  ],
  "lora": [
   "peft",
   "matmul"
  ],
  "reward": [
   "sft"
  ],
  "rl": [
   "prob",
   "opt"
  ],
  "rlhf": [
   "reward",
   "rl"
  ],
  "ppo": [
   "rl"
  ],
  "dpo": [
   "sft",
   "log"
  ],
  "grpo": [
   "ppo"
  ],
  "testcompute": [
   "reason"
  ],
  "distill": [
   "sft",
   "softmax"
  ],
  "search": [
   "evaluation"
  ],
  "vector": [
   "embedding",
   "dot",
   "search"
  ],
  "hybrid": [
   "vector"
  ],
  "rerank": [
   "search"
  ],
  "rag": [
   "search",
   "transformer"
  ],
  "rageval": [
   "rag"
  ],
  "kg": [
   "search"
  ],
  "tools": [
   "testing"
  ],
  "plan": [
   "tools"
  ],
  "memory": [
   "plan"
  ],
  "mcp": [
   "tools"
  ],
  "multi": [
   "plan"
  ],
  "security": [
   "tools"
  ],
  "recover": [
   "plan",
   "security"
  ],
  "reliable": [
   "recover",
   "evaluation"
  ],
  "agenteval": [
   "reliable"
  ],
  "cuda": [
   "gpu"
  ],
  "compute": [
   "matmul"
  ],
  "mem": [
   "dimensions"
  ],
  "trainmulti": [
   "distributed",
   "backprop"
  ],
  "data-par": [
   "trainmulti"
  ],
  "tensor-par": [
   "trainmulti"
  ],
  "pipeline-par": [
   "trainmulti"
  ],
  "quant": [
   "mem"
  ],
  "qlora": [
   "quant",
   "lora"
  ],
  "cache": [
   "mem",
   "attention"
  ],
  "batch": [
   "cache"
  ],
  "spec": [
   "transformer"
  ],
  "serve": [
   "cache"
  ],
  "monitor": [
   "serve"
  ],
  "cost": [
   "serve",
   "compute"
  ],
  "gen": [
   "prob",
   "nn"
  ],
  "multi-modal": [
   "representation"
  ],
  "vlm": [
   "multi-modal",
   "transformer"
  ],
  "diffusion": [
   "gen"
  ],
  "self": [
   "pretrain"
  ],
  "interpret": [
   "transformer"
  ],
  "safety": [
   "evaluation"
  ],
  "align": [
   "safety",
   "dpo"
  ],
  "robust": [
   "evaluation"
  ],
  "responsible": [
   "safety"
  ],
  "continual": [
   "general"
  ],
  "reading": [
   "stats"
  ],
  "literature": [
   "reading"
  ],
  "gap": [
   "literature"
  ],
  "frontier": [
   "gap"
  ],
  "derivation": [
   "algebra"
  ],
  "hypothesis": [
   "gap"
  ],
  "baseline": [
   "classical"
  ],
  "experiment": [
   "baseline",
   "design"
  ],
  "ablation": [
   "experiment"
  ],
  "significance": [
   "uncertainty"
  ],
  "bench": [
   "evaluation"
  ],
  "replicate": [
   "repro",
   "experiment"
  ],
  "original": [
   "hypothesis",
   "ablation"
  ],
  "write": [
   "reading"
  ],
  "peer": [
   "write"
  ],
  "strategy": [
   "gap"
  ],
  "vision": [
   "strategy"
  ],
  "portfolio": [
   "strategy"
  ],
  "architecture": [
   "tools"
  ],
  "buy": [
   "cost"
  ],
  "priority": [
   "cost"
  ],
  "mentor": [
   "write"
  ],
  "communicate": [
   "write"
  ],
  "impact": [
   "evaluation"
  ],
  "google": [
   "responsible",
   "monitor"
  ],
  "session-1": [
   "python",
   "testing",
   "repro",
   "numpy"
  ],
  "session-1-lesson": [
   "session-1"
  ],
  "session-1-0": [
   "session-1-lesson"
  ],
  "session-1-1": [
   "session-1-lesson",
   "session-1-0"
  ],
  "session-1-2": [
   "session-1-lesson",
   "session-1-1"
  ],
  "session-1-case": [
   "session-1-lesson"
  ],
  "session-1-recall": [
   "session-1-lesson"
  ],
  "session-1-starter": [
   "session-1-lesson"
  ],
  "session-2": [
   "tokens",
   "attention",
   "derivation",
   "session-1"
  ],
  "session-2-lesson": [
   "session-2"
  ],
  "session-2-0": [
   "session-2-lesson"
  ],
  "session-2-1": [
   "session-2-lesson",
   "session-2-0"
  ],
  "session-2-2": [
   "session-2-lesson",
   "session-2-1"
  ],
  "session-2-case": [
   "session-2-lesson"
  ],
  "session-2-recall": [
   "session-2-lesson"
  ],
  "session-3": [
   "masked",
   "session-2"
  ],
  "session-3-lesson": [
   "session-3"
  ],
  "session-3-0": [
   "session-3-lesson"
  ],
  "session-3-1": [
   "session-3-lesson",
   "session-3-0"
  ],
  "session-3-2": [
   "session-3-lesson",
   "session-3-1"
  ],
  "session-3-case": [
   "session-3-lesson"
  ],
  "session-3-recall": [
   "session-3-lesson"
  ],
  "session-3-starter": [
   "session-3-lesson"
  ],
  "session-4": [
   "tokens",
   "session-3"
  ],
  "session-4-lesson": [
   "session-4"
  ],
  "session-4-0": [
   "session-4-lesson"
  ],
  "session-4-1": [
   "session-4-lesson",
   "session-4-0"
  ],
  "session-4-2": [
   "session-4-lesson",
   "session-4-1"
  ],
  "session-4-case": [
   "session-4-lesson"
  ],
  "session-4-recall": [
   "session-4-lesson"
  ],
  "session-4-starter": [
   "session-4-lesson"
  ],
  "session-5": [
   "tokens",
   "testing",
   "session-4"
  ],
  "session-5-lesson": [
   "session-5"
  ],
  "session-5-0": [
   "session-5-lesson"
  ],
  "session-5-1": [
   "session-5-lesson",
   "session-5-0"
  ],
  "session-5-2": [
   "session-5-lesson",
   "session-5-1"
  ],
  "session-5-case": [
   "session-5-lesson"
  ],
  "session-5-recall": [
   "session-5-lesson"
  ],
  "session-5-starter": [
   "session-5-lesson"
  ],
  "session-6": [
   "position",
   "sequence",
   "session-5"
  ],
  "session-6-lesson": [
   "session-6"
  ],
  "session-6-0": [
   "session-6-lesson"
  ],
  "session-6-1": [
   "session-6-lesson",
   "session-6-0"
  ],
  "session-6-2": [
   "session-6-lesson",
   "session-6-1"
  ],
  "session-6-case": [
   "session-6-lesson"
  ],
  "session-6-recall": [
   "session-6-lesson"
  ],
  "session-6-starter": [
   "session-6-lesson"
  ],
  "session-7": [
   "norm",
   "residual",
   "session-6"
  ],
  "session-7-lesson": [
   "session-7"
  ],
  "session-7-0": [
   "session-7-lesson"
  ],
  "session-7-1": [
   "session-7-lesson",
   "session-7-0"
  ],
  "session-7-2": [
   "session-7-lesson",
   "session-7-1"
  ],
  "session-7-case": [
   "session-7-lesson"
  ],
  "session-7-recall": [
   "session-7-lesson"
  ],
  "session-8": [
   "nn",
   "session-7"
  ],
  "session-8-lesson": [
   "session-8"
  ],
  "session-8-0": [
   "session-8-lesson"
  ],
  "session-8-1": [
   "session-8-lesson",
   "session-8-0"
  ],
  "session-8-2": [
   "session-8-lesson",
   "session-8-1"
  ],
  "session-8-case": [
   "session-8-lesson"
  ],
  "session-8-recall": [
   "session-8-lesson"
  ],
  "session-8-starter": [
   "session-8-lesson"
  ],
  "session-9": [
   "transformer",
   "session-8"
  ],
  "session-9-lesson": [
   "session-9"
  ],
  "session-9-0": [
   "session-9-lesson"
  ],
  "session-9-1": [
   "session-9-lesson",
   "session-9-0"
  ],
  "session-9-2": [
   "session-9-lesson",
   "session-9-1"
  ],
  "session-9-case": [
   "session-9-lesson"
  ],
  "session-9-recall": [
   "session-9-lesson"
  ],
  "session-9-starter": [
   "session-9-lesson"
  ],
  "session-10": [
   "classical",
   "info",
   "calc",
   "session-9"
  ],
  "session-10-lesson": [
   "session-10"
  ],
  "session-10-0": [
   "session-10-lesson"
  ],
  "session-10-1": [
   "session-10-lesson",
   "session-10-0"
  ],
  "session-10-2": [
   "session-10-lesson",
   "session-10-1"
  ],
  "session-10-case": [
   "session-10-lesson"
  ],
  "session-10-recall": [
   "session-10-lesson"
  ],
  "session-10-starter": [
   "session-10-lesson"
  ],
  "session-11": [
   "backprop",
   "session-10"
  ],
  "session-11-lesson": [
   "session-11"
  ],
  "session-11-0": [
   "session-11-lesson"
  ],
  "session-11-1": [
   "session-11-lesson",
   "session-11-0"
  ],
  "session-11-2": [
   "session-11-lesson",
   "session-11-1"
  ],
  "session-11-case": [
   "session-11-lesson"
  ],
  "session-11-recall": [
   "session-11-lesson"
  ],
  "session-11-starter": [
   "session-11-lesson"
  ],
  "session-12": [
   "pretrain",
   "opt",
   "session-11"
  ],
  "session-12-lesson": [
   "session-12"
  ],
  "session-12-0": [
   "session-12-lesson"
  ],
  "session-12-1": [
   "session-12-lesson",
   "session-12-0"
  ],
  "session-12-2": [
   "session-12-lesson",
   "session-12-1"
  ],
  "session-12-case": [
   "session-12-lesson"
  ],
  "session-12-recall": [
   "session-12-lesson"
  ],
  "session-12-starter": [
   "session-12-lesson"
  ],
  "session-13": [
   "torch",
   "session-12"
  ],
  "session-13-lesson": [
   "session-13"
  ],
  "session-13-0": [
   "session-13-lesson"
  ],
  "session-13-1": [
   "session-13-lesson",
   "session-13-0"
  ],
  "session-13-2": [
   "session-13-lesson",
   "session-13-1"
  ],
  "session-13-case": [
   "session-13-lesson"
  ],
  "session-13-recall": [
   "session-13-lesson"
  ],
  "session-13-starter": [
   "session-13-lesson"
  ],
  "session-14": [
   "embedding",
   "attention",
   "torch",
   "session-13"
  ],
  "session-14-lesson": [
   "session-14"
  ],
  "session-14-0": [
   "session-14-lesson"
  ],
  "session-14-1": [
   "session-14-lesson",
   "session-14-0"
  ],
  "session-14-2": [
   "session-14-lesson",
   "session-14-1"
  ],
  "session-14-case": [
   "session-14-lesson"
  ],
  "session-14-recall": [
   "session-14-lesson"
  ],
  "session-14-starter": [
   "session-14-lesson"
  ],
  "session-15": [
   "transformer",
   "torch",
   "session-14"
  ],
  "session-15-lesson": [
   "session-15"
  ],
  "session-15-0": [
   "session-15-lesson"
  ],
  "session-15-1": [
   "session-15-lesson",
   "session-15-0"
  ],
  "session-15-2": [
   "session-15-lesson",
   "session-15-1"
  ],
  "session-15-case": [
   "session-15-lesson"
  ],
  "session-15-recall": [
   "session-15-lesson"
  ],
  "session-15-starter": [
   "session-15-lesson"
  ],
  "session-16": [
   "reg",
   "optimizers",
   "session-15"
  ],
  "session-16-lesson": [
   "session-16"
  ],
  "session-16-0": [
   "session-16-lesson"
  ],
  "session-16-1": [
   "session-16-lesson",
   "session-16-0"
  ],
  "session-16-2": [
   "session-16-lesson",
   "session-16-1"
  ],
  "session-16-case": [
   "session-16-lesson"
  ],
  "session-16-recall": [
   "session-16-lesson"
  ],
  "session-16-starter": [
   "session-16-lesson"
  ],
  "session-17": [
   "autograd",
   "session-16"
  ],
  "session-17-lesson": [
   "session-17"
  ],
  "session-17-0": [
   "session-17-lesson"
  ],
  "session-17-1": [
   "session-17-lesson",
   "session-17-0"
  ],
  "session-17-2": [
   "session-17-lesson",
   "session-17-1"
  ],
  "session-17-case": [
   "session-17-lesson"
  ],
  "session-17-recall": [
   "session-17-lesson"
  ],
  "session-17-starter": [
   "session-17-lesson"
  ],
  "session-18": [
   "optimizers",
   "torch",
   "session-17"
  ],
  "session-18-lesson": [
   "session-18"
  ],
  "session-18-0": [
   "session-18-lesson"
  ],
  "session-18-1": [
   "session-18-lesson",
   "session-18-0"
  ],
  "session-18-2": [
   "session-18-lesson",
   "session-18-1"
  ],
  "session-18-case": [
   "session-18-lesson"
  ],
  "session-18-recall": [
   "session-18-lesson"
  ],
  "session-18-starter": [
   "session-18-lesson"
  ],
  "session-19": [
   "reading",
   "torch",
   "session-18"
  ],
  "session-19-lesson": [
   "session-19"
  ],
  "session-19-0": [
   "session-19-lesson"
  ],
  "session-19-1": [
   "session-19-lesson",
   "session-19-0"
  ],
  "session-19-2": [
   "session-19-lesson",
   "session-19-1"
  ],
  "session-19-case": [
   "session-19-lesson"
  ],
  "session-19-recall": [
   "session-19-lesson"
  ],
  "session-19-starter": [
   "session-19-lesson"
  ],
  "session-20": [
   "baseline",
   "repro",
   "session-19"
  ],
  "session-20-lesson": [
   "session-20"
  ],
  "session-20-0": [
   "session-20-lesson"
  ],
  "session-20-1": [
   "session-20-lesson",
   "session-20-0"
  ],
  "session-20-2": [
   "session-20-lesson",
   "session-20-1"
  ],
  "session-20-case": [
   "session-20-lesson"
  ],
  "session-20-recall": [
   "session-20-lesson"
  ],
  "session-20-starter": [
   "session-20-lesson"
  ],
  "session-21": [
   "experiment",
   "evaluation",
   "compute",
   "session-20"
  ],
  "session-21-lesson": [
   "session-21"
  ],
  "session-21-0": [
   "session-21-lesson"
  ],
  "session-21-1": [
   "session-21-lesson",
   "session-21-0"
  ],
  "session-21-2": [
   "session-21-lesson",
   "session-21-1"
  ],
  "session-21-case": [
   "session-21-lesson"
  ],
  "session-21-recall": [
   "session-21-lesson"
  ],
  "session-21-starter": [
   "session-21-lesson"
  ],
  "session-22": [
   "replicate",
   "session-21"
  ],
  "session-22-lesson": [
   "session-22"
  ],
  "session-22-0": [
   "session-22-lesson"
  ],
  "session-22-1": [
   "session-22-lesson",
   "session-22-0"
  ],
  "session-22-2": [
   "session-22-lesson",
   "session-22-1"
  ],
  "session-22-case": [
   "session-22-lesson"
  ],
  "session-22-recall": [
   "session-22-lesson"
  ],
  "session-22-starter": [
   "session-22-lesson"
  ],
  "session-23": [
   "general",
   "stats",
   "session-22"
  ],
  "session-23-lesson": [
   "session-23"
  ],
  "session-23-0": [
   "session-23-lesson"
  ],
  "session-23-1": [
   "session-23-lesson",
   "session-23-0"
  ],
  "session-23-2": [
   "session-23-lesson",
   "session-23-1"
  ],
  "session-23-case": [
   "session-23-lesson"
  ],
  "session-23-recall": [
   "session-23-lesson"
  ],
  "session-24": [
   "write",
   "communicate",
   "session-23"
  ],
  "session-24-lesson": [
   "session-24"
  ],
  "session-24-0": [
   "session-24-lesson"
  ],
  "session-24-1": [
   "session-24-lesson",
   "session-24-0"
  ],
  "session-24-2": [
   "session-24-lesson",
   "session-24-1"
  ],
  "session-24-case": [
   "session-24-lesson"
  ],
  "session-24-recall": [
   "session-24-lesson"
  ],
  "session-25": [
   "synthetic",
   "session-24"
  ],
  "session-25-lesson": [
   "session-25"
  ],
  "session-25-0": [
   "session-25-lesson"
  ],
  "session-25-1": [
   "session-25-lesson",
   "session-25-0"
  ],
  "session-25-2": [
   "session-25-lesson",
   "session-25-1"
  ],
  "session-25-case": [
   "session-25-lesson"
  ],
  "session-25-recall": [
   "session-25-lesson"
  ],
  "session-25-starter": [
   "session-25-lesson"
  ],
  "session-26": [
   "leak",
   "session-25"
  ],
  "session-26-lesson": [
   "session-26"
  ],
  "session-26-0": [
   "session-26-lesson"
  ],
  "session-26-1": [
   "session-26-lesson",
   "session-26-0"
  ],
  "session-26-2": [
   "session-26-lesson",
   "session-26-1"
  ],
  "session-26-case": [
   "session-26-lesson"
  ],
  "session-26-recall": [
   "session-26-lesson"
  ],
  "session-26-starter": [
   "session-26-lesson"
  ],
  "session-27": [
   "synthetic",
   "repro",
   "session-26"
  ],
  "session-27-lesson": [
   "session-27"
  ],
  "session-27-0": [
   "session-27-lesson"
  ],
  "session-27-1": [
   "session-27-lesson",
   "session-27-0"
  ],
  "session-27-2": [
   "session-27-lesson",
   "session-27-1"
  ],
  "session-27-case": [
   "session-27-lesson"
  ],
  "session-27-recall": [
   "session-27-lesson"
  ],
  "session-27-starter": [
   "session-27-lesson"
  ],
  "session-28": [
   "verify",
   "session-27"
  ],
  "session-28-lesson": [
   "session-28"
  ],
  "session-28-0": [
   "session-28-lesson"
  ],
  "session-28-1": [
   "session-28-lesson",
   "session-28-0"
  ],
  "session-28-2": [
   "session-28-lesson",
   "session-28-1"
  ],
  "session-28-case": [
   "session-28-lesson"
  ],
  "session-28-recall": [
   "session-28-lesson"
  ],
  "session-28-starter": [
   "session-28-lesson"
  ],
  "session-29": [
   "verify",
   "testing",
   "session-28"
  ],
  "session-29-lesson": [
   "session-29"
  ],
  "session-29-0": [
   "session-29-lesson"
  ],
  "session-29-1": [
   "session-29-lesson",
   "session-29-0"
  ],
  "session-29-2": [
   "session-29-lesson",
   "session-29-1"
  ],
  "session-29-case": [
   "session-29-lesson"
  ],
  "session-29-recall": [
   "session-29-lesson"
  ],
  "session-29-starter": [
   "session-29-lesson"
  ],
  "session-30": [
   "verify",
   "evaluation",
   "session-29"
  ],
  "session-30-lesson": [
   "session-30"
  ],
  "session-30-0": [
   "session-30-lesson"
  ],
  "session-30-1": [
   "session-30-lesson",
   "session-30-0"
  ],
  "session-30-2": [
   "session-30-lesson",
   "session-30-1"
  ],
  "session-30-case": [
   "session-30-lesson"
  ],
  "session-30-recall": [
   "session-30-lesson"
  ],
  "session-30-starter": [
   "session-30-lesson"
  ],
  "session-31": [
   "git",
   "repro",
   "session-30"
  ],
  "session-31-lesson": [
   "session-31"
  ],
  "session-31-0": [
   "session-31-lesson"
  ],
  "session-31-1": [
   "session-31-lesson",
   "session-31-0"
  ],
  "session-31-2": [
   "session-31-lesson",
   "session-31-1"
  ],
  "session-31-case": [
   "session-31-lesson"
  ],
  "session-31-recall": [
   "session-31-lesson"
  ],
  "session-32": [
   "tokens",
   "transformer",
   "session-31"
  ],
  "session-32-lesson": [
   "session-32"
  ],
  "session-32-0": [
   "session-32-lesson"
  ],
  "session-32-1": [
   "session-32-lesson",
   "session-32-0"
  ],
  "session-32-2": [
   "session-32-lesson",
   "session-32-1"
  ],
  "session-32-case": [
   "session-32-lesson"
  ],
  "session-32-recall": [
   "session-32-lesson"
  ],
  "session-32-starter": [
   "session-32-lesson"
  ],
  "session-33": [
   "baseline",
   "reason",
   "session-32"
  ],
  "session-33-lesson": [
   "session-33"
  ],
  "session-33-0": [
   "session-33-lesson"
  ],
  "session-33-1": [
   "session-33-lesson",
   "session-33-0"
  ],
  "session-33-2": [
   "session-33-lesson",
   "session-33-1"
  ],
  "session-33-case": [
   "session-33-lesson"
  ],
  "session-33-recall": [
   "session-33-lesson"
  ],
  "session-33-starter": [
   "session-33-lesson"
  ],
  "session-34": [
   "sft",
   "session-33"
  ],
  "session-34-lesson": [
   "session-34"
  ],
  "session-34-0": [
   "session-34-lesson"
  ],
  "session-34-1": [
   "session-34-lesson",
   "session-34-0"
  ],
  "session-34-2": [
   "session-34-lesson",
   "session-34-1"
  ],
  "session-34-case": [
   "session-34-lesson"
  ],
  "session-34-recall": [
   "session-34-lesson"
  ],
  "session-35": [
   "mask",
   "sft",
   "session-34"
  ],
  "session-35-lesson": [
   "session-35"
  ],
  "session-35-0": [
   "session-35-lesson"
  ],
  "session-35-1": [
   "session-35-lesson",
   "session-35-0"
  ],
  "session-35-2": [
   "session-35-lesson",
   "session-35-1"
  ],
  "session-35-case": [
   "session-35-lesson"
  ],
  "session-35-recall": [
   "session-35-lesson"
  ],
  "session-35-starter": [
   "session-35-lesson"
  ],
  "session-36": [
   "sft",
   "torch",
   "session-35"
  ],
  "session-36-lesson": [
   "session-36"
  ],
  "session-36-0": [
   "session-36-lesson"
  ],
  "session-36-1": [
   "session-36-lesson",
   "session-36-0"
  ],
  "session-36-2": [
   "session-36-lesson",
   "session-36-1"
  ],
  "session-36-case": [
   "session-36-lesson"
  ],
  "session-36-recall": [
   "session-36-lesson"
  ],
  "session-36-starter": [
   "session-36-lesson"
  ],
  "session-37": [
   "lora",
   "session-36"
  ],
  "session-37-lesson": [
   "session-37"
  ],
  "session-37-0": [
   "session-37-lesson"
  ],
  "session-37-1": [
   "session-37-lesson",
   "session-37-0"
  ],
  "session-37-2": [
   "session-37-lesson",
   "session-37-1"
  ],
  "session-37-case": [
   "session-37-lesson"
  ],
  "session-37-recall": [
   "session-37-lesson"
  ],
  "session-37-starter": [
   "session-37-lesson"
  ],
  "session-38": [
   "gpu",
   "mem",
   "session-37"
  ],
  "session-38-lesson": [
   "session-38"
  ],
  "session-38-0": [
   "session-38-lesson"
  ],
  "session-38-1": [
   "session-38-lesson",
   "session-38-0"
  ],
  "session-38-2": [
   "session-38-lesson",
   "session-38-1"
  ],
  "session-38-case": [
   "session-38-lesson"
  ],
  "session-38-recall": [
   "session-38-lesson"
  ],
  "session-38-starter": [
   "session-38-lesson"
  ],
  "session-39": [
   "lora",
   "gpu",
   "repro",
   "session-38"
  ],
  "session-39-lesson": [
   "session-39"
  ],
  "session-39-0": [
   "session-39-lesson"
  ],
  "session-39-1": [
   "session-39-lesson",
   "session-39-0"
  ],
  "session-39-2": [
   "session-39-lesson",
   "session-39-1"
  ],
  "session-39-case": [
   "session-39-lesson"
  ],
  "session-39-recall": [
   "session-39-lesson"
  ],
  "session-39-starter": [
   "session-39-lesson"
  ],
  "session-40": [
   "verify",
   "sft",
   "session-39"
  ],
  "session-40-lesson": [
   "session-40"
  ],
  "session-40-0": [
   "session-40-lesson"
  ],
  "session-40-1": [
   "session-40-lesson",
   "session-40-0"
  ],
  "session-40-2": [
   "session-40-lesson",
   "session-40-1"
  ],
  "session-40-case": [
   "session-40-lesson"
  ],
  "session-40-recall": [
   "session-40-lesson"
  ],
  "session-40-starter": [
   "session-40-lesson"
  ],
  "session-41": [
   "dpo",
   "session-40"
  ],
  "session-41-lesson": [
   "session-41"
  ],
  "session-41-0": [
   "session-41-lesson"
  ],
  "session-41-1": [
   "session-41-lesson",
   "session-41-0"
  ],
  "session-41-2": [
   "session-41-lesson",
   "session-41-1"
  ],
  "session-41-case": [
   "session-41-lesson"
  ],
  "session-41-recall": [
   "session-41-lesson"
  ],
  "session-41-starter": [
   "session-41-lesson"
  ],
  "session-42": [
   "dpo",
   "testing",
   "session-41"
  ],
  "session-42-lesson": [
   "session-42"
  ],
  "session-42-0": [
   "session-42-lesson"
  ],
  "session-42-1": [
   "session-42-lesson",
   "session-42-0"
  ],
  "session-42-2": [
   "session-42-lesson",
   "session-42-1"
  ],
  "session-42-case": [
   "session-42-lesson"
  ],
  "session-42-recall": [
   "session-42-lesson"
  ],
  "session-42-starter": [
   "session-42-lesson"
  ],
  "session-43": [
   "design",
   "session-42"
  ],
  "session-43-lesson": [
   "session-43"
  ],
  "session-43-0": [
   "session-43-lesson"
  ],
  "session-43-1": [
   "session-43-lesson",
   "session-43-0"
  ],
  "session-43-2": [
   "session-43-lesson",
   "session-43-1"
  ],
  "session-43-case": [
   "session-43-lesson"
  ],
  "session-43-recall": [
   "session-43-lesson"
  ],
  "session-44": [
   "leak",
   "session-43"
  ],
  "session-44-lesson": [
   "session-44"
  ],
  "session-44-0": [
   "session-44-lesson"
  ],
  "session-44-1": [
   "session-44-lesson",
   "session-44-0"
  ],
  "session-44-2": [
   "session-44-lesson",
   "session-44-1"
  ],
  "session-44-case": [
   "session-44-lesson"
  ],
  "session-44-recall": [
   "session-44-lesson"
  ],
  "session-44-starter": [
   "session-44-lesson"
  ],
  "session-45": [
   "uncertainty",
   "evaluation",
   "session-44"
  ],
  "session-45-lesson": [
   "session-45"
  ],
  "session-45-0": [
   "session-45-lesson"
  ],
  "session-45-1": [
   "session-45-lesson",
   "session-45-0"
  ],
  "session-45-2": [
   "session-45-lesson",
   "session-45-1"
  ],
  "session-45-case": [
   "session-45-lesson"
  ],
  "session-45-recall": [
   "session-45-lesson"
  ],
  "session-45-starter": [
   "session-45-lesson"
  ],
  "session-46": [
   "lora",
   "repro",
   "session-45"
  ],
  "session-46-lesson": [
   "session-46"
  ],
  "session-46-0": [
   "session-46-lesson"
  ],
  "session-46-1": [
   "session-46-lesson",
   "session-46-0"
  ],
  "session-46-2": [
   "session-46-lesson",
   "session-46-1"
  ],
  "session-46-case": [
   "session-46-lesson"
  ],
  "session-46-recall": [
   "session-46-lesson"
  ],
  "session-46-starter": [
   "session-46-lesson"
  ],
  "session-47": [
   "impact",
   "session-46"
  ],
  "session-47-lesson": [
   "session-47"
  ],
  "session-47-0": [
   "session-47-lesson"
  ],
  "session-47-1": [
   "session-47-lesson",
   "session-47-0"
  ],
  "session-47-2": [
   "session-47-lesson",
   "session-47-1"
  ],
  "session-47-case": [
   "session-47-lesson"
  ],
  "session-47-recall": [
   "session-47-lesson"
  ],
  "session-48": [
   "write",
   "impact",
   "session-47"
  ],
  "session-48-lesson": [
   "session-48"
  ],
  "session-48-0": [
   "session-48-lesson"
  ],
  "session-48-1": [
   "session-48-lesson",
   "session-48-0"
  ],
  "session-48-2": [
   "session-48-lesson",
   "session-48-1"
  ],
  "session-48-case": [
   "session-48-lesson"
  ],
  "session-48-recall": [
   "session-48-lesson"
  ],
  "session-49": [
   "algebra",
   "session-48"
  ],
  "session-49-lesson": [
   "session-49"
  ],
  "session-49-0": [
   "session-49-lesson"
  ],
  "session-49-1": [
   "session-49-lesson",
   "session-49-0"
  ],
  "session-49-2": [
   "session-49-lesson",
   "session-49-1"
  ],
  "session-49-case": [
   "session-49-lesson"
  ],
  "session-49-recall": [
   "session-49-lesson"
  ],
  "session-49-starter": [
   "session-49-lesson"
  ],
  "session-50": [
   "synthetic",
   "session-49"
  ],
  "session-50-lesson": [
   "session-50"
  ],
  "session-50-0": [
   "session-50-lesson"
  ],
  "session-50-1": [
   "session-50-lesson",
   "session-50-0"
  ],
  "session-50-2": [
   "session-50-lesson",
   "session-50-1"
  ],
  "session-50-case": [
   "session-50-lesson"
  ],
  "session-50-recall": [
   "session-50-lesson"
  ],
  "session-50-starter": [
   "session-50-lesson"
  ],
  "session-51": [
   "repro",
   "testing",
   "session-50"
  ],
  "session-51-lesson": [
   "session-51"
  ],
  "session-51-0": [
   "session-51-lesson"
  ],
  "session-51-1": [
   "session-51-lesson",
   "session-51-0"
  ],
  "session-51-2": [
   "session-51-lesson",
   "session-51-1"
  ],
  "session-51-case": [
   "session-51-lesson"
  ],
  "session-51-recall": [
   "session-51-lesson"
  ],
  "session-51-starter": [
   "session-51-lesson"
  ],
  "session-52": [
   "evaluation",
   "session-51"
  ],
  "session-52-lesson": [
   "session-52"
  ],
  "session-52-0": [
   "session-52-lesson"
  ],
  "session-52-1": [
   "session-52-lesson",
   "session-52-0"
  ],
  "session-52-2": [
   "session-52-lesson",
   "session-52-1"
  ],
  "session-52-case": [
   "session-52-lesson"
  ],
  "session-52-recall": [
   "session-52-lesson"
  ],
  "session-53": [
   "testing",
   "session-52"
  ],
  "session-53-lesson": [
   "session-53"
  ],
  "session-53-0": [
   "session-53-lesson"
  ],
  "session-53-1": [
   "session-53-lesson",
   "session-53-0"
  ],
  "session-53-2": [
   "session-53-lesson",
   "session-53-1"
  ],
  "session-53-case": [
   "session-53-lesson"
  ],
  "session-53-recall": [
   "session-53-lesson"
  ],
  "session-53-starter": [
   "session-53-lesson"
  ],
  "session-54": [
   "verify",
   "repro",
   "session-53"
  ],
  "session-54-lesson": [
   "session-54"
  ],
  "session-54-0": [
   "session-54-lesson"
  ],
  "session-54-1": [
   "session-54-lesson",
   "session-54-0"
  ],
  "session-54-2": [
   "session-54-lesson",
   "session-54-1"
  ],
  "session-54-case": [
   "session-54-lesson"
  ],
  "session-54-recall": [
   "session-54-lesson"
  ],
  "session-54-starter": [
   "session-54-lesson"
  ],
  "session-55": [
   "search",
   "session-54"
  ],
  "session-55-lesson": [
   "session-55"
  ],
  "session-55-0": [
   "session-55-lesson"
  ],
  "session-55-1": [
   "session-55-lesson",
   "session-55-0"
  ],
  "session-55-2": [
   "session-55-lesson",
   "session-55-1"
  ],
  "session-55-case": [
   "session-55-lesson"
  ],
  "session-55-recall": [
   "session-55-lesson"
  ],
  "session-55-starter": [
   "session-55-lesson"
  ],
  "session-56": [
   "testing",
   "session-55"
  ],
  "session-56-lesson": [
   "session-56"
  ],
  "session-56-0": [
   "session-56-lesson"
  ],
  "session-56-1": [
   "session-56-lesson",
   "session-56-0"
  ],
  "session-56-2": [
   "session-56-lesson",
   "session-56-1"
  ],
  "session-56-case": [
   "session-56-lesson"
  ],
  "session-56-recall": [
   "session-56-lesson"
  ],
  "session-56-starter": [
   "session-56-lesson"
  ],
  "session-57": [
   "compute",
   "evaluation",
   "session-56"
  ],
  "session-57-lesson": [
   "session-57"
  ],
  "session-57-0": [
   "session-57-lesson"
  ],
  "session-57-1": [
   "session-57-lesson",
   "session-57-0"
  ],
  "session-57-2": [
   "session-57-lesson",
   "session-57-1"
  ],
  "session-57-case": [
   "session-57-lesson"
  ],
  "session-57-recall": [
   "session-57-lesson"
  ],
  "session-57-starter": [
   "session-57-lesson"
  ],
  "session-58": [
   "repro",
   "session-57"
  ],
  "session-58-lesson": [
   "session-58"
  ],
  "session-58-0": [
   "session-58-lesson"
  ],
  "session-58-1": [
   "session-58-lesson",
   "session-58-0"
  ],
  "session-58-2": [
   "session-58-lesson",
   "session-58-1"
  ],
  "session-58-case": [
   "session-58-lesson"
  ],
  "session-58-recall": [
   "session-58-lesson"
  ],
  "session-58-starter": [
   "session-58-lesson"
  ],
  "session-59": [
   "tools",
   "session-58"
  ],
  "session-59-lesson": [
   "session-59"
  ],
  "session-59-0": [
   "session-59-lesson"
  ],
  "session-59-1": [
   "session-59-lesson",
   "session-59-0"
  ],
  "session-59-2": [
   "session-59-lesson",
   "session-59-1"
  ],
  "session-59-case": [
   "session-59-lesson"
  ],
  "session-59-recall": [
   "session-59-lesson"
  ],
  "session-59-starter": [
   "session-59-lesson"
  ],
  "session-60": [
   "baseline",
   "tools",
   "session-59"
  ],
  "session-60-lesson": [
   "session-60"
  ],
  "session-60-0": [
   "session-60-lesson"
  ],
  "session-60-1": [
   "session-60-lesson",
   "session-60-0"
  ],
  "session-60-2": [
   "session-60-lesson",
   "session-60-1"
  ],
  "session-60-case": [
   "session-60-lesson"
  ],
  "session-60-recall": [
   "session-60-lesson"
  ],
  "session-60-starter": [
   "session-60-lesson"
  ],
  "session-61": [
   "plan",
   "architecture",
   "session-60"
  ],
  "session-61-lesson": [
   "session-61"
  ],
  "session-61-0": [
   "session-61-lesson"
  ],
  "session-61-1": [
   "session-61-lesson",
   "session-61-0"
  ],
  "session-61-2": [
   "session-61-lesson",
   "session-61-1"
  ],
  "session-61-case": [
   "session-61-lesson"
  ],
  "session-61-recall": [
   "session-61-lesson"
  ],
  "session-62": [
   "tools",
   "session-61"
  ],
  "session-62-lesson": [
   "session-62"
  ],
  "session-62-0": [
   "session-62-lesson"
  ],
  "session-62-1": [
   "session-62-lesson",
   "session-62-0"
  ],
  "session-62-2": [
   "session-62-lesson",
   "session-62-1"
  ],
  "session-62-case": [
   "session-62-lesson"
  ],
  "session-62-recall": [
   "session-62-lesson"
  ],
  "session-62-starter": [
   "session-62-lesson"
  ],
  "session-63": [
   "security",
   "plan",
   "session-62"
  ],
  "session-63-lesson": [
   "session-63"
  ],
  "session-63-0": [
   "session-63-lesson"
  ],
  "session-63-1": [
   "session-63-lesson",
   "session-63-0"
  ],
  "session-63-2": [
   "session-63-lesson",
   "session-63-1"
  ],
  "session-63-case": [
   "session-63-lesson"
  ],
  "session-63-recall": [
   "session-63-lesson"
  ],
  "session-63-starter": [
   "session-63-lesson"
  ],
  "session-64": [
   "recover",
   "session-63"
  ],
  "session-64-lesson": [
   "session-64"
  ],
  "session-64-0": [
   "session-64-lesson"
  ],
  "session-64-1": [
   "session-64-lesson",
   "session-64-0"
  ],
  "session-64-2": [
   "session-64-lesson",
   "session-64-1"
  ],
  "session-64-case": [
   "session-64-lesson"
  ],
  "session-64-recall": [
   "session-64-lesson"
  ],
  "session-64-starter": [
   "session-64-lesson"
  ],
  "session-65": [
   "recover",
   "testing",
   "session-64"
  ],
  "session-65-lesson": [
   "session-65"
  ],
  "session-65-0": [
   "session-65-lesson"
  ],
  "session-65-1": [
   "session-65-lesson",
   "session-65-0"
  ],
  "session-65-2": [
   "session-65-lesson",
   "session-65-1"
  ],
  "session-65-case": [
   "session-65-lesson"
  ],
  "session-65-recall": [
   "session-65-lesson"
  ],
  "session-65-starter": [
   "session-65-lesson"
  ],
  "session-66": [
   "recover",
   "repro",
   "session-65"
  ],
  "session-66-lesson": [
   "session-66"
  ],
  "session-66-0": [
   "session-66-lesson"
  ],
  "session-66-1": [
   "session-66-lesson",
   "session-66-0"
  ],
  "session-66-2": [
   "session-66-lesson",
   "session-66-1"
  ],
  "session-66-case": [
   "session-66-lesson"
  ],
  "session-66-recall": [
   "session-66-lesson"
  ],
  "session-66-starter": [
   "session-66-lesson"
  ],
  "session-67": [
   "design",
   "session-66"
  ],
  "session-67-lesson": [
   "session-67"
  ],
  "session-67-0": [
   "session-67-lesson"
  ],
  "session-67-1": [
   "session-67-lesson",
   "session-67-0"
  ],
  "session-67-2": [
   "session-67-lesson",
   "session-67-1"
  ],
  "session-67-case": [
   "session-67-lesson"
  ],
  "session-67-recall": [
   "session-67-lesson"
  ],
  "session-68": [
   "leak",
   "session-67"
  ],
  "session-68-lesson": [
   "session-68"
  ],
  "session-68-0": [
   "session-68-lesson"
  ],
  "session-68-1": [
   "session-68-lesson",
   "session-68-0"
  ],
  "session-68-2": [
   "session-68-lesson",
   "session-68-1"
  ],
  "session-68-case": [
   "session-68-lesson"
  ],
  "session-68-recall": [
   "session-68-lesson"
  ],
  "session-68-starter": [
   "session-68-lesson"
  ],
  "session-69": [
   "reliable",
   "ablation",
   "session-68"
  ],
  "session-69-lesson": [
   "session-69"
  ],
  "session-69-0": [
   "session-69-lesson"
  ],
  "session-69-1": [
   "session-69-lesson",
   "session-69-0"
  ],
  "session-69-2": [
   "session-69-lesson",
   "session-69-1"
  ],
  "session-69-case": [
   "session-69-lesson"
  ],
  "session-69-recall": [
   "session-69-lesson"
  ],
  "session-69-starter": [
   "session-69-lesson"
  ],
  "session-70": [
   "repro",
   "session-69"
  ],
  "session-70-lesson": [
   "session-70"
  ],
  "session-70-0": [
   "session-70-lesson"
  ],
  "session-70-1": [
   "session-70-lesson",
   "session-70-0"
  ],
  "session-70-2": [
   "session-70-lesson",
   "session-70-1"
  ],
  "session-70-case": [
   "session-70-lesson"
  ],
  "session-70-recall": [
   "session-70-lesson"
  ],
  "session-70-starter": [
   "session-70-lesson"
  ],
  "session-71": [
   "recover",
   "session-70"
  ],
  "session-71-lesson": [
   "session-71"
  ],
  "session-71-0": [
   "session-71-lesson"
  ],
  "session-71-1": [
   "session-71-lesson",
   "session-71-0"
  ],
  "session-71-2": [
   "session-71-lesson",
   "session-71-1"
  ],
  "session-71-case": [
   "session-71-lesson"
  ],
  "session-71-recall": [
   "session-71-lesson"
  ],
  "session-72": [
   "communicate",
   "reliable",
   "session-71"
  ],
  "session-72-lesson": [
   "session-72"
  ],
  "session-72-0": [
   "session-72-lesson"
  ],
  "session-72-1": [
   "session-72-lesson",
   "session-72-0"
  ],
  "session-72-2": [
   "session-72-lesson",
   "session-72-1"
  ],
  "session-72-case": [
   "session-72-lesson"
  ],
  "session-72-recall": [
   "session-72-lesson"
  ],
  "session-73": [
   "bench",
   "agenteval",
   "session-72"
  ],
  "session-73-lesson": [
   "session-73"
  ],
  "session-73-0": [
   "session-73-lesson"
  ],
  "session-73-1": [
   "session-73-lesson",
   "session-73-0"
  ],
  "session-73-2": [
   "session-73-lesson",
   "session-73-1"
  ],
  "session-73-case": [
   "session-73-lesson"
  ],
  "session-73-recall": [
   "session-73-lesson"
  ],
  "session-74": [
   "bench",
   "session-73"
  ],
  "session-74-lesson": [
   "session-74"
  ],
  "session-74-0": [
   "session-74-lesson"
  ],
  "session-74-1": [
   "session-74-lesson",
   "session-74-0"
  ],
  "session-74-2": [
   "session-74-lesson",
   "session-74-1"
  ],
  "session-74-case": [
   "session-74-lesson"
  ],
  "session-74-recall": [
   "session-74-lesson"
  ],
  "session-74-starter": [
   "session-74-lesson"
  ],
  "session-75": [
   "leak",
   "synthetic",
   "session-74"
  ],
  "session-75-lesson": [
   "session-75"
  ],
  "session-75-0": [
   "session-75-lesson"
  ],
  "session-75-1": [
   "session-75-lesson",
   "session-75-0"
  ],
  "session-75-2": [
   "session-75-lesson",
   "session-75-1"
  ],
  "session-75-case": [
   "session-75-lesson"
  ],
  "session-75-recall": [
   "session-75-lesson"
  ],
  "session-75-starter": [
   "session-75-lesson"
  ],
  "session-76": [
   "verify",
   "session-75"
  ],
  "session-76-lesson": [
   "session-76"
  ],
  "session-76-0": [
   "session-76-lesson"
  ],
  "session-76-1": [
   "session-76-lesson",
   "session-76-0"
  ],
  "session-76-2": [
   "session-76-lesson",
   "session-76-1"
  ],
  "session-76-case": [
   "session-76-lesson"
  ],
  "session-76-recall": [
   "session-76-lesson"
  ],
  "session-76-starter": [
   "session-76-lesson"
  ],
  "session-77": [
   "leak",
   "session-76"
  ],
  "session-77-lesson": [
   "session-77"
  ],
  "session-77-0": [
   "session-77-lesson"
  ],
  "session-77-1": [
   "session-77-lesson",
   "session-77-0"
  ],
  "session-77-2": [
   "session-77-lesson",
   "session-77-1"
  ],
  "session-77-case": [
   "session-77-lesson"
  ],
  "session-77-recall": [
   "session-77-lesson"
  ],
  "session-77-starter": [
   "session-77-lesson"
  ],
  "session-78": [
   "repro",
   "git",
   "session-77"
  ],
  "session-78-lesson": [
   "session-78"
  ],
  "session-78-0": [
   "session-78-lesson"
  ],
  "session-78-1": [
   "session-78-lesson",
   "session-78-0"
  ],
  "session-78-2": [
   "session-78-lesson",
   "session-78-1"
  ],
  "session-78-case": [
   "session-78-lesson"
  ],
  "session-78-recall": [
   "session-78-lesson"
  ],
  "session-78-starter": [
   "session-78-lesson"
  ],
  "session-79": [
   "stable",
   "testing",
   "session-78"
  ],
  "session-79-lesson": [
   "session-79"
  ],
  "session-79-0": [
   "session-79-lesson"
  ],
  "session-79-1": [
   "session-79-lesson",
   "session-79-0"
  ],
  "session-79-2": [
   "session-79-lesson",
   "session-79-1"
  ],
  "session-79-case": [
   "session-79-lesson"
  ],
  "session-79-recall": [
   "session-79-lesson"
  ],
  "session-79-starter": [
   "session-79-lesson"
  ],
  "session-80": [
   "safety",
   "session-79"
  ],
  "session-80-lesson": [
   "session-80"
  ],
  "session-80-0": [
   "session-80-lesson"
  ],
  "session-80-1": [
   "session-80-lesson",
   "session-80-0"
  ],
  "session-80-2": [
   "session-80-lesson",
   "session-80-1"
  ],
  "session-80-case": [
   "session-80-lesson"
  ],
  "session-80-recall": [
   "session-80-lesson"
  ],
  "session-81": [
   "verify",
   "testing",
   "session-80"
  ],
  "session-81-lesson": [
   "session-81"
  ],
  "session-81-0": [
   "session-81-lesson"
  ],
  "session-81-1": [
   "session-81-lesson",
   "session-81-0"
  ],
  "session-81-2": [
   "session-81-lesson",
   "session-81-1"
  ],
  "session-81-case": [
   "session-81-lesson"
  ],
  "session-81-recall": [
   "session-81-lesson"
  ],
  "session-81-starter": [
   "session-81-lesson"
  ],
  "session-82": [
   "evaluation",
   "session-81"
  ],
  "session-82-lesson": [
   "session-82"
  ],
  "session-82-0": [
   "session-82-lesson"
  ],
  "session-82-1": [
   "session-82-lesson",
   "session-82-0"
  ],
  "session-82-2": [
   "session-82-lesson",
   "session-82-1"
  ],
  "session-82-case": [
   "session-82-lesson"
  ],
  "session-82-recall": [
   "session-82-lesson"
  ],
  "session-83": [
   "robust",
   "session-82"
  ],
  "session-83-lesson": [
   "session-83"
  ],
  "session-83-0": [
   "session-83-lesson"
  ],
  "session-83-1": [
   "session-83-lesson",
   "session-83-0"
  ],
  "session-83-2": [
   "session-83-lesson",
   "session-83-1"
  ],
  "session-83-case": [
   "session-83-lesson"
  ],
  "session-83-recall": [
   "session-83-lesson"
  ],
  "session-83-starter": [
   "session-83-lesson"
  ],
  "session-84": [
   "evaluation",
   "robust",
   "session-83"
  ],
  "session-84-lesson": [
   "session-84"
  ],
  "session-84-0": [
   "session-84-lesson"
  ],
  "session-84-1": [
   "session-84-lesson",
   "session-84-0"
  ],
  "session-84-2": [
   "session-84-lesson",
   "session-84-1"
  ],
  "session-84-case": [
   "session-84-lesson"
  ],
  "session-84-recall": [
   "session-84-lesson"
  ],
  "session-84-starter": [
   "session-84-lesson"
  ],
  "session-85": [
   "uncertainty",
   "design",
   "session-84"
  ],
  "session-85-lesson": [
   "session-85"
  ],
  "session-85-0": [
   "session-85-lesson"
  ],
  "session-85-1": [
   "session-85-lesson",
   "session-85-0"
  ],
  "session-85-2": [
   "session-85-lesson",
   "session-85-1"
  ],
  "session-85-case": [
   "session-85-lesson"
  ],
  "session-85-recall": [
   "session-85-lesson"
  ],
  "session-86": [
   "repro",
   "session-85"
  ],
  "session-86-lesson": [
   "session-86"
  ],
  "session-86-0": [
   "session-86-lesson"
  ],
  "session-86-1": [
   "session-86-lesson",
   "session-86-0"
  ],
  "session-86-2": [
   "session-86-lesson",
   "session-86-1"
  ],
  "session-86-case": [
   "session-86-lesson"
  ],
  "session-86-recall": [
   "session-86-lesson"
  ],
  "session-87": [
   "bench",
   "testing",
   "session-86"
  ],
  "session-87-lesson": [
   "session-87"
  ],
  "session-87-0": [
   "session-87-lesson"
  ],
  "session-87-1": [
   "session-87-lesson",
   "session-87-0"
  ],
  "session-87-2": [
   "session-87-lesson",
   "session-87-1"
  ],
  "session-87-case": [
   "session-87-lesson"
  ],
  "session-87-recall": [
   "session-87-lesson"
  ],
  "session-87-starter": [
   "session-87-lesson"
  ],
  "session-88": [
   "bench",
   "session-87"
  ],
  "session-88-lesson": [
   "session-88"
  ],
  "session-88-0": [
   "session-88-lesson"
  ],
  "session-88-1": [
   "session-88-lesson",
   "session-88-0"
  ],
  "session-88-2": [
   "session-88-lesson",
   "session-88-1"
  ],
  "session-88-case": [
   "session-88-lesson"
  ],
  "session-88-recall": [
   "session-88-lesson"
  ],
  "session-88-starter": [
   "session-88-lesson"
  ],
  "session-89": [
   "design",
   "session-88"
  ],
  "session-89-lesson": [
   "session-89"
  ],
  "session-89-0": [
   "session-89-lesson"
  ],
  "session-89-1": [
   "session-89-lesson",
   "session-89-0"
  ],
  "session-89-2": [
   "session-89-lesson",
   "session-89-1"
  ],
  "session-89-case": [
   "session-89-lesson"
  ],
  "session-89-recall": [
   "session-89-lesson"
  ],
  "session-89-starter": [
   "session-89-lesson"
  ],
  "session-90": [
   "agenteval",
   "bench",
   "session-89"
  ],
  "session-90-lesson": [
   "session-90"
  ],
  "session-90-0": [
   "session-90-lesson"
  ],
  "session-90-1": [
   "session-90-lesson",
   "session-90-0"
  ],
  "session-90-2": [
   "session-90-lesson",
   "session-90-1"
  ],
  "session-90-case": [
   "session-90-lesson"
  ],
  "session-90-recall": [
   "session-90-lesson"
  ],
  "session-90-starter": [
   "session-90-lesson"
  ],
  "session-91": [
   "stats",
   "session-90"
  ],
  "session-91-lesson": [
   "session-91"
  ],
  "session-91-0": [
   "session-91-lesson"
  ],
  "session-91-1": [
   "session-91-lesson",
   "session-91-0"
  ],
  "session-91-2": [
   "session-91-lesson",
   "session-91-1"
  ],
  "session-91-case": [
   "session-91-lesson"
  ],
  "session-91-recall": [
   "session-91-lesson"
  ],
  "session-91-starter": [
   "session-91-lesson"
  ],
  "session-92": [
   "evaluation",
   "session-91"
  ],
  "session-92-lesson": [
   "session-92"
  ],
  "session-92-0": [
   "session-92-lesson"
  ],
  "session-92-1": [
   "session-92-lesson",
   "session-92-0"
  ],
  "session-92-2": [
   "session-92-lesson",
   "session-92-1"
  ],
  "session-92-case": [
   "session-92-lesson"
  ],
  "session-92-recall": [
   "session-92-lesson"
  ],
  "session-92-starter": [
   "session-92-lesson"
  ],
  "session-93": [
   "uncertainty",
   "session-92"
  ],
  "session-93-lesson": [
   "session-93"
  ],
  "session-93-0": [
   "session-93-lesson"
  ],
  "session-93-1": [
   "session-93-lesson",
   "session-93-0"
  ],
  "session-93-2": [
   "session-93-lesson",
   "session-93-1"
  ],
  "session-93-case": [
   "session-93-lesson"
  ],
  "session-93-recall": [
   "session-93-lesson"
  ],
  "session-93-starter": [
   "session-93-lesson"
  ],
  "session-94": [
   "replicate",
   "session-93"
  ],
  "session-94-lesson": [
   "session-94"
  ],
  "session-94-0": [
   "session-94-lesson"
  ],
  "session-94-1": [
   "session-94-lesson",
   "session-94-0"
  ],
  "session-94-2": [
   "session-94-lesson",
   "session-94-1"
  ],
  "session-94-case": [
   "session-94-lesson"
  ],
  "session-94-recall": [
   "session-94-lesson"
  ],
  "session-94-starter": [
   "session-94-lesson"
  ],
  "session-95": [
   "responsible",
   "session-94"
  ],
  "session-95-lesson": [
   "session-95"
  ],
  "session-95-0": [
   "session-95-lesson"
  ],
  "session-95-1": [
   "session-95-lesson",
   "session-95-0"
  ],
  "session-95-2": [
   "session-95-lesson",
   "session-95-1"
  ],
  "session-95-case": [
   "session-95-lesson"
  ],
  "session-95-recall": [
   "session-95-lesson"
  ],
  "session-96": [
   "write",
   "responsible",
   "session-95"
  ],
  "session-96-lesson": [
   "session-96"
  ],
  "session-96-0": [
   "session-96-lesson"
  ],
  "session-96-1": [
   "session-96-lesson",
   "session-96-0"
  ],
  "session-96-2": [
   "session-96-lesson",
   "session-96-1"
  ],
  "session-96-case": [
   "session-96-lesson"
  ],
  "session-96-recall": [
   "session-96-lesson"
  ],
  "session-97": [
   "context",
   "session-96"
  ],
  "session-97-lesson": [
   "session-97"
  ],
  "session-97-0": [
   "session-97-lesson"
  ],
  "session-97-1": [
   "session-97-lesson",
   "session-97-0"
  ],
  "session-97-2": [
   "session-97-lesson",
   "session-97-1"
  ],
  "session-97-case": [
   "session-97-lesson"
  ],
  "session-97-recall": [
   "session-97-lesson"
  ],
  "session-97-starter": [
   "session-97-lesson"
  ],
  "session-98": [
   "git",
   "session-97"
  ],
  "session-98-lesson": [
   "session-98"
  ],
  "session-98-0": [
   "session-98-lesson"
  ],
  "session-98-1": [
   "session-98-lesson",
   "session-98-0"
  ],
  "session-98-2": [
   "session-98-lesson",
   "session-98-1"
  ],
  "session-98-case": [
   "session-98-lesson"
  ],
  "session-98-recall": [
   "session-98-lesson"
  ],
  "session-99": [
   "repro",
   "session-98"
  ],
  "session-99-lesson": [
   "session-99"
  ],
  "session-99-0": [
   "session-99-lesson"
  ],
  "session-99-1": [
   "session-99-lesson",
   "session-99-0"
  ],
  "session-99-2": [
   "session-99-lesson",
   "session-99-1"
  ],
  "session-99-case": [
   "session-99-lesson"
  ],
  "session-99-recall": [
   "session-99-lesson"
  ],
  "session-99-starter": [
   "session-99-lesson"
  ],
  "session-100": [
   "cache",
   "session-99"
  ],
  "session-100-lesson": [
   "session-100"
  ],
  "session-100-0": [
   "session-100-lesson"
  ],
  "session-100-1": [
   "session-100-lesson",
   "session-100-0"
  ],
  "session-100-2": [
   "session-100-lesson",
   "session-100-1"
  ],
  "session-100-case": [
   "session-100-lesson"
  ],
  "session-100-recall": [
   "session-100-lesson"
  ],
  "session-100-starter": [
   "session-100-lesson"
  ],
  "session-101": [
   "mem",
   "session-100"
  ],
  "session-101-lesson": [
   "session-101"
  ],
  "session-101-0": [
   "session-101-lesson"
  ],
  "session-101-1": [
   "session-101-lesson",
   "session-101-0"
  ],
  "session-101-2": [
   "session-101-lesson",
   "session-101-1"
  ],
  "session-101-case": [
   "session-101-lesson"
  ],
  "session-101-recall": [
   "session-101-lesson"
  ],
  "session-101-starter": [
   "session-101-lesson"
  ],
  "session-102": [
   "gpu",
   "mem",
   "session-101"
  ],
  "session-102-lesson": [
   "session-102"
  ],
  "session-102-0": [
   "session-102-lesson"
  ],
  "session-102-1": [
   "session-102-lesson",
   "session-102-0"
  ],
  "session-102-2": [
   "session-102-lesson",
   "session-102-1"
  ],
  "session-102-case": [
   "session-102-lesson"
  ],
  "session-102-recall": [
   "session-102-lesson"
  ],
  "session-102-starter": [
   "session-102-lesson"
  ],
  "session-103": [
   "serve",
   "session-102"
  ],
  "session-103-lesson": [
   "session-103"
  ],
  "session-103-0": [
   "session-103-lesson"
  ],
  "session-103-1": [
   "session-103-lesson",
   "session-103-0"
  ],
  "session-103-2": [
   "session-103-lesson",
   "session-103-1"
  ],
  "session-103-case": [
   "session-103-lesson"
  ],
  "session-103-recall": [
   "session-103-lesson"
  ],
  "session-103-starter": [
   "session-103-lesson"
  ],
  "session-104": [
   "serve",
   "attention",
   "session-103"
  ],
  "session-104-lesson": [
   "session-104"
  ],
  "session-104-0": [
   "session-104-lesson"
  ],
  "session-104-1": [
   "session-104-lesson",
   "session-104-0"
  ],
  "session-104-2": [
   "session-104-lesson",
   "session-104-1"
  ],
  "session-104-case": [
   "session-104-lesson"
  ],
  "session-104-recall": [
   "session-104-lesson"
  ],
  "session-104-starter": [
   "session-104-lesson"
  ],
  "session-105": [
   "monitor",
   "stats",
   "session-104"
  ],
  "session-105-lesson": [
   "session-105"
  ],
  "session-105-0": [
   "session-105-lesson"
  ],
  "session-105-1": [
   "session-105-lesson",
   "session-105-0"
  ],
  "session-105-2": [
   "session-105-lesson",
   "session-105-1"
  ],
  "session-105-case": [
   "session-105-lesson"
  ],
  "session-105-recall": [
   "session-105-lesson"
  ],
  "session-105-starter": [
   "session-105-lesson"
  ],
  "session-106": [
   "serve",
   "session-105"
  ],
  "session-106-lesson": [
   "session-106"
  ],
  "session-106-0": [
   "session-106-lesson"
  ],
  "session-106-1": [
   "session-106-lesson",
   "session-106-0"
  ],
  "session-106-2": [
   "session-106-lesson",
   "session-106-1"
  ],
  "session-106-case": [
   "session-106-lesson"
  ],
  "session-106-recall": [
   "session-106-lesson"
  ],
  "session-107": [
   "serve",
   "mem",
   "session-106"
  ],
  "session-107-lesson": [
   "session-107"
  ],
  "session-107-0": [
   "session-107-lesson"
  ],
  "session-107-1": [
   "session-107-lesson",
   "session-107-0"
  ],
  "session-107-2": [
   "session-107-lesson",
   "session-107-1"
  ],
  "session-107-case": [
   "session-107-lesson"
  ],
  "session-107-recall": [
   "session-107-lesson"
  ],
  "session-107-starter": [
   "session-107-lesson"
  ],
  "session-108": [
   "monitor",
   "session-107"
  ],
  "session-108-lesson": [
   "session-108"
  ],
  "session-108-0": [
   "session-108-lesson"
  ],
  "session-108-1": [
   "session-108-lesson",
   "session-108-0"
  ],
  "session-108-2": [
   "session-108-lesson",
   "session-108-1"
  ],
  "session-108-case": [
   "session-108-lesson"
  ],
  "session-108-recall": [
   "session-108-lesson"
  ],
  "session-108-starter": [
   "session-108-lesson"
  ],
  "session-109": [
   "cost",
   "session-108"
  ],
  "session-109-lesson": [
   "session-109"
  ],
  "session-109-0": [
   "session-109-lesson"
  ],
  "session-109-1": [
   "session-109-lesson",
   "session-109-0"
  ],
  "session-109-2": [
   "session-109-lesson",
   "session-109-1"
  ],
  "session-109-case": [
   "session-109-lesson"
  ],
  "session-109-recall": [
   "session-109-lesson"
  ],
  "session-109-starter": [
   "session-109-lesson"
  ],
  "session-110": [
   "cost",
   "session-109"
  ],
  "session-110-lesson": [
   "session-110"
  ],
  "session-110-0": [
   "session-110-lesson"
  ],
  "session-110-1": [
   "session-110-lesson",
   "session-110-0"
  ],
  "session-110-2": [
   "session-110-lesson",
   "session-110-1"
  ],
  "session-110-case": [
   "session-110-lesson"
  ],
  "session-110-recall": [
   "session-110-lesson"
  ],
  "session-110-starter": [
   "session-110-lesson"
  ],
  "session-111": [
   "cost",
   "evaluation",
   "session-110"
  ],
  "session-111-lesson": [
   "session-111"
  ],
  "session-111-0": [
   "session-111-lesson"
  ],
  "session-111-1": [
   "session-111-lesson",
   "session-111-0"
  ],
  "session-111-2": [
   "session-111-lesson",
   "session-111-1"
  ],
  "session-111-case": [
   "session-111-lesson"
  ],
  "session-111-recall": [
   "session-111-lesson"
  ],
  "session-111-starter": [
   "session-111-lesson"
  ],
  "session-112": [
   "evaluation",
   "session-111"
  ],
  "session-112-lesson": [
   "session-112"
  ],
  "session-112-0": [
   "session-112-lesson"
  ],
  "session-112-1": [
   "session-112-lesson",
   "session-112-0"
  ],
  "session-112-2": [
   "session-112-lesson",
   "session-112-1"
  ],
  "session-112-case": [
   "session-112-lesson"
  ],
  "session-112-recall": [
   "session-112-lesson"
  ],
  "session-112-starter": [
   "session-112-lesson"
  ],
  "session-113": [
   "leak",
   "session-112"
  ],
  "session-113-lesson": [
   "session-113"
  ],
  "session-113-0": [
   "session-113-lesson"
  ],
  "session-113-1": [
   "session-113-lesson",
   "session-113-0"
  ],
  "session-113-2": [
   "session-113-lesson",
   "session-113-1"
  ],
  "session-113-case": [
   "session-113-lesson"
  ],
  "session-113-recall": [
   "session-113-lesson"
  ],
  "session-113-starter": [
   "session-113-lesson"
  ],
  "session-114": [
   "cost",
   "recover",
   "session-113"
  ],
  "session-114-lesson": [
   "session-114"
  ],
  "session-114-0": [
   "session-114-lesson"
  ],
  "session-114-1": [
   "session-114-lesson",
   "session-114-0"
  ],
  "session-114-2": [
   "session-114-lesson",
   "session-114-1"
  ],
  "session-114-case": [
   "session-114-lesson"
  ],
  "session-114-recall": [
   "session-114-lesson"
  ],
  "session-114-starter": [
   "session-114-lesson"
  ],
  "session-115": [
   "recover",
   "session-114"
  ],
  "session-115-lesson": [
   "session-115"
  ],
  "session-115-0": [
   "session-115-lesson"
  ],
  "session-115-1": [
   "session-115-lesson",
   "session-115-0"
  ],
  "session-115-2": [
   "session-115-lesson",
   "session-115-1"
  ],
  "session-115-case": [
   "session-115-lesson"
  ],
  "session-115-recall": [
   "session-115-lesson"
  ],
  "session-115-starter": [
   "session-115-lesson"
  ],
  "session-116": [
   "safety",
   "session-115"
  ],
  "session-116-lesson": [
   "session-116"
  ],
  "session-116-0": [
   "session-116-lesson"
  ],
  "session-116-1": [
   "session-116-lesson",
   "session-116-0"
  ],
  "session-116-2": [
   "session-116-lesson",
   "session-116-1"
  ],
  "session-116-case": [
   "session-116-lesson"
  ],
  "session-116-recall": [
   "session-116-lesson"
  ],
  "session-116-starter": [
   "session-116-lesson"
  ],
  "session-117": [
   "robust",
   "cost",
   "session-116"
  ],
  "session-117-lesson": [
   "session-117"
  ],
  "session-117-0": [
   "session-117-lesson"
  ],
  "session-117-1": [
   "session-117-lesson",
   "session-117-0"
  ],
  "session-117-2": [
   "session-117-lesson",
   "session-117-1"
  ],
  "session-117-case": [
   "session-117-lesson"
  ],
  "session-117-recall": [
   "session-117-lesson"
  ],
  "session-117-starter": [
   "session-117-lesson"
  ],
  "session-118": [
   "replicate",
   "monitor",
   "session-117"
  ],
  "session-118-lesson": [
   "session-118"
  ],
  "session-118-0": [
   "session-118-lesson"
  ],
  "session-118-1": [
   "session-118-lesson",
   "session-118-0"
  ],
  "session-118-2": [
   "session-118-lesson",
   "session-118-1"
  ],
  "session-118-case": [
   "session-118-lesson"
  ],
  "session-118-recall": [
   "session-118-lesson"
  ],
  "session-118-starter": [
   "session-118-lesson"
  ],
  "session-119": [
   "buy",
   "session-118"
  ],
  "session-119-lesson": [
   "session-119"
  ],
  "session-119-0": [
   "session-119-lesson"
  ],
  "session-119-1": [
   "session-119-lesson",
   "session-119-0"
  ],
  "session-119-2": [
   "session-119-lesson",
   "session-119-1"
  ],
  "session-119-case": [
   "session-119-lesson"
  ],
  "session-119-recall": [
   "session-119-lesson"
  ],
  "session-120": [
   "priority",
   "communicate",
   "session-119"
  ],
  "session-120-lesson": [
   "session-120"
  ],
  "session-120-0": [
   "session-120-lesson"
  ],
  "session-120-1": [
   "session-120-lesson",
   "session-120-0"
  ],
  "session-120-2": [
   "session-120-lesson",
   "session-120-1"
  ],
  "session-120-case": [
   "session-120-lesson"
  ],
  "session-120-recall": [
   "session-120-lesson"
  ],
  "session-121": [
   "gap",
   "session-120"
  ],
  "session-121-lesson": [
   "session-121"
  ],
  "session-121-0": [
   "session-121-lesson"
  ],
  "session-121-1": [
   "session-121-lesson",
   "session-121-0"
  ],
  "session-121-2": [
   "session-121-lesson",
   "session-121-1"
  ],
  "session-121-case": [
   "session-121-lesson"
  ],
  "session-121-recall": [
   "session-121-lesson"
  ],
  "session-122": [
   "hypothesis",
   "strategy",
   "session-121"
  ],
  "session-122-lesson": [
   "session-122"
  ],
  "session-122-0": [
   "session-122-lesson"
  ],
  "session-122-1": [
   "session-122-lesson",
   "session-122-0"
  ],
  "session-122-2": [
   "session-122-lesson",
   "session-122-1"
  ],
  "session-122-case": [
   "session-122-lesson"
  ],
  "session-122-recall": [
   "session-122-lesson"
  ],
  "session-123": [
   "original",
   "safety",
   "session-122"
  ],
  "session-123-lesson": [
   "session-123"
  ],
  "session-123-0": [
   "session-123-lesson"
  ],
  "session-123-1": [
   "session-123-lesson",
   "session-123-0"
  ],
  "session-123-2": [
   "session-123-lesson",
   "session-123-1"
  ],
  "session-123-case": [
   "session-123-lesson"
  ],
  "session-123-recall": [
   "session-123-lesson"
  ],
  "session-124": [
   "plan",
   "session-123"
  ],
  "session-124-lesson": [
   "session-124"
  ],
  "session-124-0": [
   "session-124-lesson"
  ],
  "session-124-1": [
   "session-124-lesson",
   "session-124-0"
  ],
  "session-124-2": [
   "session-124-lesson",
   "session-124-1"
  ],
  "session-124-case": [
   "session-124-lesson"
  ],
  "session-124-recall": [
   "session-124-lesson"
  ],
  "session-124-starter": [
   "session-124-lesson"
  ],
  "session-125": [
   "cost",
   "session-124"
  ],
  "session-125-lesson": [
   "session-125"
  ],
  "session-125-0": [
   "session-125-lesson"
  ],
  "session-125-1": [
   "session-125-lesson",
   "session-125-0"
  ],
  "session-125-2": [
   "session-125-lesson",
   "session-125-1"
  ],
  "session-125-case": [
   "session-125-lesson"
  ],
  "session-125-recall": [
   "session-125-lesson"
  ],
  "session-125-starter": [
   "session-125-lesson"
  ],
  "session-126": [
   "original",
   "testing",
   "session-125"
  ],
  "session-126-lesson": [
   "session-126"
  ],
  "session-126-0": [
   "session-126-lesson"
  ],
  "session-126-1": [
   "session-126-lesson",
   "session-126-0"
  ],
  "session-126-2": [
   "session-126-lesson",
   "session-126-1"
  ],
  "session-126-case": [
   "session-126-lesson"
  ],
  "session-126-recall": [
   "session-126-lesson"
  ],
  "session-126-starter": [
   "session-126-lesson"
  ],
  "session-127": [
   "git",
   "session-126"
  ],
  "session-127-lesson": [
   "session-127"
  ],
  "session-127-0": [
   "session-127-lesson"
  ],
  "session-127-1": [
   "session-127-lesson",
   "session-127-0"
  ],
  "session-127-2": [
   "session-127-lesson",
   "session-127-1"
  ],
  "session-127-case": [
   "session-127-lesson"
  ],
  "session-127-recall": [
   "session-127-lesson"
  ],
  "session-127-starter": [
   "session-127-lesson"
  ],
  "session-128": [
   "repro",
   "session-127"
  ],
  "session-128-lesson": [
   "session-128"
  ],
  "session-128-0": [
   "session-128-lesson"
  ],
  "session-128-1": [
   "session-128-lesson",
   "session-128-0"
  ],
  "session-128-2": [
   "session-128-lesson",
   "session-128-1"
  ],
  "session-128-case": [
   "session-128-lesson"
  ],
  "session-128-recall": [
   "session-128-lesson"
  ],
  "session-128-starter": [
   "session-128-lesson"
  ],
  "session-129": [
   "recover",
   "repro",
   "session-128"
  ],
  "session-129-lesson": [
   "session-129"
  ],
  "session-129-0": [
   "session-129-lesson"
  ],
  "session-129-1": [
   "session-129-lesson",
   "session-129-0"
  ],
  "session-129-2": [
   "session-129-lesson",
   "session-129-1"
  ],
  "session-129-case": [
   "session-129-lesson"
  ],
  "session-129-recall": [
   "session-129-lesson"
  ],
  "session-129-starter": [
   "session-129-lesson"
  ],
  "session-130": [
   "baseline",
   "session-129"
  ],
  "session-130-lesson": [
   "session-130"
  ],
  "session-130-0": [
   "session-130-lesson"
  ],
  "session-130-1": [
   "session-130-lesson",
   "session-130-0"
  ],
  "session-130-2": [
   "session-130-lesson",
   "session-130-1"
  ],
  "session-130-case": [
   "session-130-lesson"
  ],
  "session-130-recall": [
   "session-130-lesson"
  ],
  "session-130-starter": [
   "session-130-lesson"
  ],
  "session-131": [
   "safety",
   "session-130"
  ],
  "session-131-lesson": [
   "session-131"
  ],
  "session-131-0": [
   "session-131-lesson"
  ],
  "session-131-1": [
   "session-131-lesson",
   "session-131-0"
  ],
  "session-131-2": [
   "session-131-lesson",
   "session-131-1"
  ],
  "session-131-case": [
   "session-131-lesson"
  ],
  "session-131-recall": [
   "session-131-lesson"
  ],
  "session-131-starter": [
   "session-131-lesson"
  ],
  "session-132": [
   "experiment",
   "original",
   "session-131"
  ],
  "session-132-lesson": [
   "session-132"
  ],
  "session-132-0": [
   "session-132-lesson"
  ],
  "session-132-1": [
   "session-132-lesson",
   "session-132-0"
  ],
  "session-132-2": [
   "session-132-lesson",
   "session-132-1"
  ],
  "session-132-case": [
   "session-132-lesson"
  ],
  "session-132-recall": [
   "session-132-lesson"
  ],
  "session-132-starter": [
   "session-132-lesson"
  ],
  "session-133": [
   "leak",
   "session-132"
  ],
  "session-133-lesson": [
   "session-133"
  ],
  "session-133-0": [
   "session-133-lesson"
  ],
  "session-133-1": [
   "session-133-lesson",
   "session-133-0"
  ],
  "session-133-2": [
   "session-133-lesson",
   "session-133-1"
  ],
  "session-133-case": [
   "session-133-lesson"
  ],
  "session-133-recall": [
   "session-133-lesson"
  ],
  "session-133-starter": [
   "session-133-lesson"
  ],
  "session-134": [
   "peer",
   "session-133"
  ],
  "session-134-lesson": [
   "session-134"
  ],
  "session-134-0": [
   "session-134-lesson"
  ],
  "session-134-1": [
   "session-134-lesson",
   "session-134-0"
  ],
  "session-134-2": [
   "session-134-lesson",
   "session-134-1"
  ],
  "session-134-case": [
   "session-134-lesson"
  ],
  "session-134-recall": [
   "session-134-lesson"
  ],
  "session-135": [
   "original",
   "evaluation",
   "session-134"
  ],
  "session-135-lesson": [
   "session-135"
  ],
  "session-135-0": [
   "session-135-lesson"
  ],
  "session-135-1": [
   "session-135-lesson",
   "session-135-0"
  ],
  "session-135-2": [
   "session-135-lesson",
   "session-135-1"
  ],
  "session-135-case": [
   "session-135-lesson"
  ],
  "session-135-recall": [
   "session-135-lesson"
  ],
  "session-135-starter": [
   "session-135-lesson"
  ],
  "session-136": [
   "repro",
   "session-135"
  ],
  "session-136-lesson": [
   "session-136"
  ],
  "session-136-0": [
   "session-136-lesson"
  ],
  "session-136-1": [
   "session-136-lesson",
   "session-136-0"
  ],
  "session-136-2": [
   "session-136-lesson",
   "session-136-1"
  ],
  "session-136-case": [
   "session-136-lesson"
  ],
  "session-136-recall": [
   "session-136-lesson"
  ],
  "session-136-starter": [
   "session-136-lesson"
  ],
  "session-137": [
   "replicate",
   "session-136"
  ],
  "session-137-lesson": [
   "session-137"
  ],
  "session-137-0": [
   "session-137-lesson"
  ],
  "session-137-1": [
   "session-137-lesson",
   "session-137-0"
  ],
  "session-137-2": [
   "session-137-lesson",
   "session-137-1"
  ],
  "session-137-case": [
   "session-137-lesson"
  ],
  "session-137-recall": [
   "session-137-lesson"
  ],
  "session-137-starter": [
   "session-137-lesson"
  ],
  "session-138": [
   "uncertainty",
   "session-137"
  ],
  "session-138-lesson": [
   "session-138"
  ],
  "session-138-0": [
   "session-138-lesson"
  ],
  "session-138-1": [
   "session-138-lesson",
   "session-138-0"
  ],
  "session-138-2": [
   "session-138-lesson",
   "session-138-1"
  ],
  "session-138-case": [
   "session-138-lesson"
  ],
  "session-138-recall": [
   "session-138-lesson"
  ],
  "session-138-starter": [
   "session-138-lesson"
  ],
  "session-139": [
   "write",
   "session-138"
  ],
  "session-139-lesson": [
   "session-139"
  ],
  "session-139-0": [
   "session-139-lesson"
  ],
  "session-139-1": [
   "session-139-lesson",
   "session-139-0"
  ],
  "session-139-2": [
   "session-139-lesson",
   "session-139-1"
  ],
  "session-139-case": [
   "session-139-lesson"
  ],
  "session-139-recall": [
   "session-139-lesson"
  ],
  "session-140": [
   "write",
   "safety",
   "session-139"
  ],
  "session-140-lesson": [
   "session-140"
  ],
  "session-140-0": [
   "session-140-lesson"
  ],
  "session-140-1": [
   "session-140-lesson",
   "session-140-0"
  ],
  "session-140-2": [
   "session-140-lesson",
   "session-140-1"
  ],
  "session-140-case": [
   "session-140-lesson"
  ],
  "session-140-recall": [
   "session-140-lesson"
  ],
  "session-141": [
   "write",
   "repro",
   "session-140"
  ],
  "session-141-lesson": [
   "session-141"
  ],
  "session-141-0": [
   "session-141-lesson"
  ],
  "session-141-1": [
   "session-141-lesson",
   "session-141-0"
  ],
  "session-141-2": [
   "session-141-lesson",
   "session-141-1"
  ],
  "session-141-case": [
   "session-141-lesson"
  ],
  "session-141-recall": [
   "session-141-lesson"
  ],
  "session-142": [
   "replicate",
   "session-141"
  ],
  "session-142-lesson": [
   "session-142"
  ],
  "session-142-0": [
   "session-142-lesson"
  ],
  "session-142-1": [
   "session-142-lesson",
   "session-142-0"
  ],
  "session-142-2": [
   "session-142-lesson",
   "session-142-1"
  ],
  "session-142-case": [
   "session-142-lesson"
  ],
  "session-142-recall": [
   "session-142-lesson"
  ],
  "session-142-starter": [
   "session-142-lesson"
  ],
  "session-143": [
   "communicate",
   "session-142"
  ],
  "session-143-lesson": [
   "session-143"
  ],
  "session-143-0": [
   "session-143-lesson"
  ],
  "session-143-1": [
   "session-143-lesson",
   "session-143-0"
  ],
  "session-143-2": [
   "session-143-lesson",
   "session-143-1"
  ],
  "session-143-case": [
   "session-143-lesson"
  ],
  "session-143-recall": [
   "session-143-lesson"
  ],
  "session-144": [
   "original",
   "communicate",
   "session-143"
  ],
  "session-144-lesson": [
   "session-144"
  ],
  "session-144-0": [
   "session-144-lesson"
  ],
  "session-144-1": [
   "session-144-lesson",
   "session-144-0"
  ],
  "session-144-2": [
   "session-144-lesson",
   "session-144-1"
  ],
  "session-144-case": [
   "session-144-lesson"
  ],
  "session-144-recall": [
   "session-144-lesson"
  ],
  "session-145": [
   "google"
  ],
  "session-145-lesson": [
   "session-145"
  ],
  "session-145-0": [
   "session-145-lesson"
  ],
  "session-145-1": [
   "session-145-lesson",
   "session-145-0"
  ],
  "session-145-2": [
   "session-145-lesson",
   "session-145-1"
  ],
  "session-145-case": [
   "session-145-lesson"
  ],
  "session-145-recall": [
   "session-145-lesson"
  ],
  "session-146": [
   "google",
   "session-145"
  ],
  "session-146-lesson": [
   "session-146"
  ],
  "session-146-0": [
   "session-146-lesson"
  ],
  "session-146-1": [
   "session-146-lesson",
   "session-146-0"
  ],
  "session-146-2": [
   "session-146-lesson",
   "session-146-1"
  ],
  "session-146-case": [
   "session-146-lesson"
  ],
  "session-146-recall": [
   "session-146-lesson"
  ],
  "session-147": [
   "google",
   "session-146"
  ],
  "session-147-lesson": [
   "session-147"
  ],
  "session-147-0": [
   "session-147-lesson"
  ],
  "session-147-1": [
   "session-147-lesson",
   "session-147-0"
  ],
  "session-147-2": [
   "session-147-lesson",
   "session-147-1"
  ],
  "session-147-case": [
   "session-147-lesson"
  ],
  "session-147-recall": [
   "session-147-lesson"
  ],
  "session-148": [
   "google",
   "session-147"
  ],
  "session-148-lesson": [
   "session-148"
  ],
  "session-148-0": [
   "session-148-lesson"
  ],
  "session-148-1": [
   "session-148-lesson",
   "session-148-0"
  ],
  "session-148-2": [
   "session-148-lesson",
   "session-148-1"
  ],
  "session-148-case": [
   "session-148-lesson"
  ],
  "session-148-recall": [
   "session-148-lesson"
  ],
  "session-149": [
   "classical",
   "session-148"
  ],
  "session-149-lesson": [
   "session-149"
  ],
  "session-149-0": [
   "session-149-lesson"
  ],
  "session-149-1": [
   "session-149-lesson",
   "session-149-0"
  ],
  "session-149-2": [
   "session-149-lesson",
   "session-149-1"
  ],
  "session-149-case": [
   "session-149-lesson"
  ],
  "session-149-recall": [
   "session-149-lesson"
  ],
  "session-150": [
   "experiment",
   "session-149"
  ],
  "session-150-lesson": [
   "session-150"
  ],
  "session-150-0": [
   "session-150-lesson"
  ],
  "session-150-1": [
   "session-150-lesson",
   "session-150-0"
  ],
  "session-150-2": [
   "session-150-lesson",
   "session-150-1"
  ],
  "session-150-case": [
   "session-150-lesson"
  ],
  "session-150-recall": [
   "session-150-lesson"
  ],
  "session-151": [
   "leak",
   "session-150"
  ],
  "session-151-lesson": [
   "session-151"
  ],
  "session-151-0": [
   "session-151-lesson"
  ],
  "session-151-1": [
   "session-151-lesson",
   "session-151-0"
  ],
  "session-151-2": [
   "session-151-lesson",
   "session-151-1"
  ],
  "session-151-case": [
   "session-151-lesson"
  ],
  "session-151-recall": [
   "session-151-lesson"
  ],
  "session-152": [
   "evaluation",
   "session-151"
  ],
  "session-152-lesson": [
   "session-152"
  ],
  "session-152-0": [
   "session-152-lesson"
  ],
  "session-152-1": [
   "session-152-lesson",
   "session-152-0"
  ],
  "session-152-2": [
   "session-152-lesson",
   "session-152-1"
  ],
  "session-152-case": [
   "session-152-lesson"
  ],
  "session-152-recall": [
   "session-152-lesson"
  ],
  "session-153": [
   "classical",
   "session-152"
  ],
  "session-153-lesson": [
   "session-153"
  ],
  "session-153-0": [
   "session-153-lesson"
  ],
  "session-153-1": [
   "session-153-lesson",
   "session-153-0"
  ],
  "session-153-2": [
   "session-153-lesson",
   "session-153-1"
  ],
  "session-153-case": [
   "session-153-lesson"
  ],
  "session-153-recall": [
   "session-153-lesson"
  ],
  "session-154": [
   "compute",
   "session-153"
  ],
  "session-154-lesson": [
   "session-154"
  ],
  "session-154-0": [
   "session-154-lesson"
  ],
  "session-154-1": [
   "session-154-lesson",
   "session-154-0"
  ],
  "session-154-2": [
   "session-154-lesson",
   "session-154-1"
  ],
  "session-154-case": [
   "session-154-lesson"
  ],
  "session-154-recall": [
   "session-154-lesson"
  ],
  "session-155": [
   "security",
   "session-154"
  ],
  "session-155-lesson": [
   "session-155"
  ],
  "session-155-0": [
   "session-155-lesson"
  ],
  "session-155-1": [
   "session-155-lesson",
   "session-155-0"
  ],
  "session-155-2": [
   "session-155-lesson",
   "session-155-1"
  ],
  "session-155-case": [
   "session-155-lesson"
  ],
  "session-155-recall": [
   "session-155-lesson"
  ],
  "session-156": [
   "repro",
   "session-155"
  ],
  "session-156-lesson": [
   "session-156"
  ],
  "session-156-0": [
   "session-156-lesson"
  ],
  "session-156-1": [
   "session-156-lesson",
   "session-156-0"
  ],
  "session-156-2": [
   "session-156-lesson",
   "session-156-1"
  ],
  "session-156-case": [
   "session-156-lesson"
  ],
  "session-156-recall": [
   "session-156-lesson"
  ],
  "session-157": [
   "repro",
   "session-156"
  ],
  "session-157-lesson": [
   "session-157"
  ],
  "session-157-0": [
   "session-157-lesson"
  ],
  "session-157-1": [
   "session-157-lesson",
   "session-157-0"
  ],
  "session-157-2": [
   "session-157-lesson",
   "session-157-1"
  ],
  "session-157-case": [
   "session-157-lesson"
  ],
  "session-157-recall": [
   "session-157-lesson"
  ],
  "session-158": [
   "serve",
   "session-157"
  ],
  "session-158-lesson": [
   "session-158"
  ],
  "session-158-0": [
   "session-158-lesson"
  ],
  "session-158-1": [
   "session-158-lesson",
   "session-158-0"
  ],
  "session-158-2": [
   "session-158-lesson",
   "session-158-1"
  ],
  "session-158-case": [
   "session-158-lesson"
  ],
  "session-158-recall": [
   "session-158-lesson"
  ],
  "session-159": [
   "monitor",
   "session-158"
  ],
  "session-159-lesson": [
   "session-159"
  ],
  "session-159-0": [
   "session-159-lesson"
  ],
  "session-159-1": [
   "session-159-lesson",
   "session-159-0"
  ],
  "session-159-2": [
   "session-159-lesson",
   "session-159-1"
  ],
  "session-159-case": [
   "session-159-lesson"
  ],
  "session-159-recall": [
   "session-159-lesson"
  ],
  "session-160": [
   "responsible",
   "session-159"
  ],
  "session-160-lesson": [
   "session-160"
  ],
  "session-160-0": [
   "session-160-lesson"
  ],
  "session-160-1": [
   "session-160-lesson",
   "session-160-0"
  ],
  "session-160-2": [
   "session-160-lesson",
   "session-160-1"
  ],
  "session-160-case": [
   "session-160-lesson"
  ],
  "session-160-recall": [
   "session-160-lesson"
  ],
  "session-161": [
   "safety",
   "session-160"
  ],
  "session-161-lesson": [
   "session-161"
  ],
  "session-161-0": [
   "session-161-lesson"
  ],
  "session-161-1": [
   "session-161-lesson",
   "session-161-0"
  ],
  "session-161-2": [
   "session-161-lesson",
   "session-161-1"
  ],
  "session-161-case": [
   "session-161-lesson"
  ],
  "session-161-recall": [
   "session-161-lesson"
  ],
  "session-162": [
   "responsible",
   "session-161"
  ],
  "session-162-lesson": [
   "session-162"
  ],
  "session-162-0": [
   "session-162-lesson"
  ],
  "session-162-1": [
   "session-162-lesson",
   "session-162-0"
  ],
  "session-162-2": [
   "session-162-lesson",
   "session-162-1"
  ],
  "session-162-case": [
   "session-162-lesson"
  ],
  "session-162-recall": [
   "session-162-lesson"
  ],
  "session-163": [
   "google",
   "session-162"
  ],
  "session-163-lesson": [
   "session-163"
  ],
  "session-163-0": [
   "session-163-lesson"
  ],
  "session-163-1": [
   "session-163-lesson",
   "session-163-0"
  ],
  "session-163-2": [
   "session-163-lesson",
   "session-163-1"
  ],
  "session-163-case": [
   "session-163-lesson"
  ],
  "session-163-recall": [
   "session-163-lesson"
  ],
  "session-164": [
   "google",
   "session-163"
  ],
  "session-164-lesson": [
   "session-164"
  ],
  "session-164-0": [
   "session-164-lesson"
  ],
  "session-164-1": [
   "session-164-lesson",
   "session-164-0"
  ],
  "session-164-2": [
   "session-164-lesson",
   "session-164-1"
  ],
  "session-164-case": [
   "session-164-lesson"
  ],
  "session-164-recall": [
   "session-164-lesson"
  ],
  "session-165": [
   "google",
   "session-164"
  ],
  "session-165-lesson": [
   "session-165"
  ],
  "session-165-0": [
   "session-165-lesson"
  ],
  "session-165-1": [
   "session-165-lesson",
   "session-165-0"
  ],
  "session-165-2": [
   "session-165-lesson",
   "session-165-1"
  ],
  "session-165-case": [
   "session-165-lesson"
  ],
  "session-165-recall": [
   "session-165-lesson"
  ],
  "session-166": [
   "google",
   "session-165"
  ],
  "session-166-lesson": [
   "session-166"
  ],
  "session-166-0": [
   "session-166-lesson"
  ],
  "session-166-1": [
   "session-166-lesson",
   "session-166-0"
  ],
  "session-166-2": [
   "session-166-lesson",
   "session-166-1"
  ],
  "session-166-case": [
   "session-166-lesson"
  ],
  "session-166-recall": [
   "session-166-lesson"
  ],
  "session-167": [
   "google",
   "session-166"
  ],
  "session-167-lesson": [
   "session-167"
  ],
  "session-167-0": [
   "session-167-lesson"
  ],
  "session-167-1": [
   "session-167-lesson",
   "session-167-0"
  ],
  "session-167-2": [
   "session-167-lesson",
   "session-167-1"
  ],
  "session-167-case": [
   "session-167-lesson"
  ],
  "session-167-recall": [
   "session-167-lesson"
  ],
  "session-168": [
   "google",
   "session-167"
  ],
  "session-168-lesson": [
   "session-168"
  ],
  "session-168-0": [
   "session-168-lesson"
  ],
  "session-168-1": [
   "session-168-lesson",
   "session-168-0"
  ],
  "session-168-2": [
   "session-168-lesson",
   "session-168-1"
  ],
  "session-168-case": [
   "session-168-lesson"
  ],
  "session-168-recall": [
   "session-168-lesson"
  ],
  "film0": [
   "vectors"
  ],
  "film0-case": [
   "film0"
  ],
  "film1": [
   "opt"
  ],
  "film1-case": [
   "film1"
  ],
  "film2": [
   "calc"
  ],
  "film2-case": [
   "film2"
  ],
  "film3": [
   "backprop"
  ],
  "film3-case": [
   "film3"
  ],
  "film4": [
   "prob"
  ],
  "film4-case": [
   "film4"
  ],
  "film5": [
   "attention"
  ],
  "film5-case": [
   "film5"
  ],
  "film6": [
   "residual"
  ],
  "film6-case": [
   "film6"
  ]
 },
 "sources": {
  "https://docs.python.org/3/tutorial/introduction.html": {
   "title": "3. An Informal Introduction to Python — Python 3.15.3 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://tutorial.math.lamar.edu/Classes/Alg/FunctionDefn.aspx": {
   "title": "Algebra - The Definition of a Function",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_preliminaries/linear-algebra.html": {
   "title": "1.3 Linear Algebra – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_mdl-linear-algebra/mdl-linear-maps.html": {
   "title": "21.2 Matrices as Linear Maps – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_preliminaries/probability.html": {
   "title": "1.6 Probability and Statistics – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.python.org/3/library/math.html": {
   "title": "math — Mathematical functions — Python 3.15.3 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_attention/attention-scoring.html": {
   "title": "10.2 Attention Scoring and Masking – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_linear-classification/softmax-regression.html": {
   "title": "3.1 Softmax Regression – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.special.softmax.html": {
   "title": "softmax — SciPy v1.18.0 Manual",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_preliminaries/calculus.html": {
   "title": "1.4 Calculus – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_mdl-calculus/mdl-matrix-calculus.html": {
   "title": "22.4 Matrix Calculus – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_mdl-probability-statistics/mdl-naive-bayes.html": {
   "title": "24.11 Naive Bayes – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_optimization/gd.html": {
   "title": "9.1 Landscapes and Gradient Descent – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_mdl-optimization/mdl-convexity.html": {
   "title": "23.3 Convexity – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.pywhy.org/dowhy/v0.11.1/user_guide/causal_tasks/estimating_causal_effects/index.html": {
   "title": "Estimating Causal Effects — DoWhy documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.itl.nist.gov/div898/handbook/pri/section3/pri331.htm": {
   "title": "5.3.3.1. Completely randomized designs",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.bootstrap.html": {
   "title": "bootstrap — SciPy v1.18.0 Manual",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.python.org/3/tutorial/controlflow.html": {
   "title": "4. More Control Flow Tools — Python 3.15.3 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository": {
   "title": "Git - Recording Changes to the Repository",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.pytest.org/en/stable/getting-started.html": {
   "title": "Get Started - pytest documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://numpy.org/doc/stable/user/quickstart.html": {
   "title": "NumPy quickstart — NumPy v2.5 Manual",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://numpy.org/doc/stable/user/basics.broadcasting.html": {
   "title": "Broadcasting — NumPy v2.5 Manual",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.pytorch.org/docs/2.16/notes/randomness.html": {
   "title": "Reproducibility — PyTorch 2.16 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html": {
   "title": "Build the Neural Network — PyTorch Tutorials 2.16.0+cu132 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_appendix-tools-for-deep-learning/hardware.html": {
   "title": "27.4 Hardware – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_computational-performance/multiple-gpus.html": {
   "title": "13.5 Multi-GPU from First Principles – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_linear-regression/linear-regression.html": {
   "title": "2.1 Linear Regression – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://scikit-learn.org/stable/common_pitfalls.html": {
   "title": "12. Common pitfalls and recommended practices — scikit-learn 1.10.0 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_linear-regression/generalization.html": {
   "title": "2.6 Generalization – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://scikit-learn.org/stable/auto_examples/ensemble/plot_bias_variance.html": {
   "title": "Single estimator versus bagging: bias-variance decomposition — scikit-learn 1.10.0 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_linear-regression/weight-decay.html": {
   "title": "2.7 Weight Decay – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://scikit-learn.org/stable/modules/model_evaluation.html": {
   "title": "3.4. Metrics and scoring: quantifying the quality of predictions — scikit-learn 1.10.0 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_multilayer-perceptrons/mlp.html": {
   "title": "4.1 Multilayer Perceptrons – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_multilayer-perceptrons/numerical-stability-and-init.html": {
   "title": "4.4 Numerical Stability and Initialization – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_multilayer-perceptrons/backprop.html": {
   "title": "4.3 Backpropagation – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html": {
   "title": "Automatic Differentiation with torch.autograd — PyTorch Tutorials 2.16.0+cu132 documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_optimization/momentum.html": {
   "title": "9.4 Momentum – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_transformers/transformer-block.html": {
   "title": "11.1 The Transformer Block – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_convolutional-neural-networks/conv-layer.html": {
   "title": "6.2 Convolutions for Images – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_recurrent-neural-networks/rnn.html": {
   "title": "8.4 Recurrent Neural Networks – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_natural-language-processing-pretraining/word2vec.html": {
   "title": "18.1 Word Embedding (word2vec) – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://huggingface.co/docs/tokenizers/main/en/pipeline": {
   "title": "The tokenization pipeline · Hugging Face",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://nlp.seas.harvard.edu/annotated-transformer/": {
   "title": "The Annotated Transformer",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_attention/positional-information.html": {
   "title": "10.4 Positional Information – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_transformers/encoders-decoders.html": {
   "title": "11.4 Encoders, Decoders, and Cross-Attention – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_transformers/gpt.html": {
   "title": "11.2 Decoder-Only Language Models (GPT) – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_transformers/scaling-laws.html": {
   "title": "11.6 Scaling Laws – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_transformers/moe.html": {
   "title": "11.7 Mixture of Experts (MoE) – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2205.14135": {
   "title": "[2205.14135] FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_transformers/kv-cache.html": {
   "title": "11.3 The KV Cache and Cache Reduction – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2212.10560": {
   "title": "[2212.10560] Self-Instruct: Aligning Language Models with Self-Generated Instructions",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2110.14168": {
   "title": "[2110.14168] Training Verifiers to Solve Math Word Problems",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://huggingface.co/docs/trl/en/sft_trainer": {
   "title": "SFT Trainer · Hugging Face",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2106.09685": {
   "title": "[2106.09685] LoRA: Low-Rank Adaptation of Large Language Models",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2203.02155": {
   "title": "[2203.02155] Training language models to follow instructions with human feedback",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_reinforcement-learning/mdp.html": {
   "title": "14.1 Markov Decision Processes – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_deep-reinforcement-learning/ppo.html": {
   "title": "15.2 Trust Regions and Proximal Policy Optimization – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2305.18290": {
   "title": "[2305.18290] Direct Preference Optimization: Your Language Model is Secretly a Reward Model",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2402.03300": {
   "title": "[2402.03300] DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2408.03314": {
   "title": "[2408.03314] Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/1503.02531": {
   "title": "[1503.02531] Distilling the Knowledge in a Neural Network",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.elastic.co/guide/en/elasticsearch/reference/current/search-rank-eval.html": {
   "title": "Evaluate ranked search results | Elasticsearch API docs (v9)",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.sbert.net/examples/sentence_transformer/applications/semantic-search/README.html": {
   "title": "Semantic Search — Sentence Transformers documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking": {
   "title": "Hybrid Search Scoring (RRF) - Foundry IQ (Azure AI Search) | Microsoft Learn",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html": {
   "title": "Retrieve & Re-Rank — Sentence Transformers documentation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2005.11401": {
   "title": "[2005.11401] Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2309.15217": {
   "title": "[2309.15217] Ragas: Automated Evaluation of Retrieval Augmented Generation",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.w3.org/TR/rdf11-concepts/": {
   "title": "RDF 1.1 Concepts and Abstract Syntax",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.anthropic.com/engineering/building-effective-agents": {
   "title": "Building effective AI agents \\ Anthropic",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2310.08560": {
   "title": "[2310.08560] MemGPT: Towards LLMs as Operating Systems",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://modelcontextprotocol.io/docs/learn/architecture": {
   "title": "Architecture overview - Model Context Protocol",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://modelcontextprotocol.io/specification/2025-06-18": {
   "title": "Specification - Model Context Protocol",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://platform.openai.com/docs/guides/evaluation-best-practices": {
   "title": "Evaluation best practices | OpenAI API",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_computational-performance/performance-model.html": {
   "title": "13.1 The Performance Model – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_computational-performance/memory-precision.html": {
   "title": "13.4 Memory and Precision – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_computational-performance/sharding.html": {
   "title": "13.7 Sharding the Training State – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://huggingface.co/docs/transformers/quantization/overview": {
   "title": "Overview · Hugging Face",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2305.14314": {
   "title": "[2305.14314] QLoRA: Efficient Finetuning of Quantized LLMs",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2309.06180": {
   "title": "[2309.06180] Efficient Memory Management for Large Language Model Serving with PagedAttention",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2211.17192": {
   "title": "[2211.17192] Fast Inference from Transformers via Speculative Decoding",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://opentelemetry.io/docs/languages/python/instrumentation/": {
   "title": "Instrumentation | OpenTelemetry",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://cloud.google.com/products/calculator": {
   "title": "Google Cloud Pricing Calculator",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_generative-adversarial-networks/gan.html": {
   "title": "16.1 Generative Adversarial Networks – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2304.08485": {
   "title": "[2304.08485] Visual Instruction Tuning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_diffusion-models/denoising.html": {
   "title": "17.1 Denoising and the Score – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_natural-language-processing-pretraining/bert.html": {
   "title": "18.8 Bidirectional Encoder Representations from Transformers (BERT) – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2209.11895": {
   "title": "[2209.11895] In-context Learning and Induction Heads",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.nist.gov/itl/ai-risk-management-framework": {
   "title": "SI Risk Management Framework | NIST",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/2306.05685": {
   "title": "[2306.05685] Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/abs/1612.00796": {
   "title": "[1612.00796] Overcoming catastrophic forgetting in neural networks",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://owl.purdue.edu/owl/research_and_citation/conducting_research/writing_a_literature_review.html": {
   "title": "Writing a Literature Review - Purdue OWL® - Purdue University",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://neurips.cc/public/guides/PaperChecklist": {
   "title": "PaperInformation / PaperChecklist",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.ttest_rel.html": {
   "title": "ttest_rel — SciPy v1.18.0 Manual",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.darpa.mil/about/heilmeier-catechism": {
   "title": "The Heilmeier Catechism",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://aws.amazon.com/architecture/well-architected/": {
   "title": "AWS Well-Architected - Build secure, efficient cloud applications",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://google.github.io/eng-practices/review/reviewer/comments.html": {
   "title": "How to write code review comments | eng-practices",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://developers.google.com/tech-writing/one/audience": {
   "title": "Audience | Technical Writing | Google for Developers",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://cloud.google.com/learn/certification/machine-learning-engineer": {
   "title": "Professional ML Engineer Certification | Learn | Google Cloud",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://tutorial.math.lamar.edu/Classes/Alg/SolveLinearEqns.aspx": {
   "title": "Algebra - Linear Equations",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://d2l.ai/chapter_attention/multihead-attention.html": {
   "title": "10.3 Self-Attention and Multiple Heads – Dive into Deep Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/html/2408.03314v1": {
   "title": "Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://openai.com/index/designing-agents-to-resist-prompt-injection/": {
   "title": "Designing AI agents to resist prompt injection | OpenAI",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.aws.amazon.com/step-functions/latest/dg/concepts-error-handling.html": {
   "title": "Handling errors in Step Functions workflows - AWS Step Functions",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://sre.google/workbook/implementing-slos/": {
   "title": "Google SRE - Continuous Improvement To Get Reliability",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://docs.nvidia.com/cuda/cuda-programming-guide/02-basics/intro-to-cuda-cpp.html": {
   "title": "2.1. Intro to CUDA C++ — CUDA Programming Guide",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://huggingface.co/docs/transformers/main/continuous_batching": {
   "title": "Continuous batching · Hugging Face",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.finops.org/wg/introduction-cloud-unit-economics/": {
   "title": "Introduction to Cloud Unit Economics",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/html/2304.01315v2": {
   "title": "Empirical Design in Reinforcement Learning",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://openstax.org/books/biology-2e/pages/1-1-the-science-of-biology": {
   "title": "1.1 The Science of Biology - Biology 2e | OpenStax",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://arxiv.org/html/2609.07357v1": {
   "title": "EnvPilot: Systematic Design and Evaluation of an Experience-Augmented Agent for Software Environment Setup",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.cos.io/initiatives/prereg": {
   "title": "Preregistration",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://journals.plos.org/ploscompbiol/article?id=10.1371%2Fjournal.pcbi.1005730": {
   "title": "Ten simple rules for writing a response to reviewers | PLOS Computational Biology",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.gov.uk/service-manual/agile-delivery/developing-a-roadmap": {
   "title": "Developing a roadmap - Service Manual - GOV.UK",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.apm.org.uk/resources/what-is-project-management/what-is-portfolio-management/": {
   "title": "What is portfolio management? | APM",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://web.stanford.edu/class/ee204/breakeven.html": {
   "title": "EE204 Business Management for Engineers and Computer Scientists",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers": {
   "title": "RICE Prioritization Framework for Product Managers [+Examples]",
   "checked": "2026-12-24",
   "http": 200
  },
  "https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2026": {
   "title": "The Green Book (2026) - GOV.UK",
   "checked": "2026-12-24",
   "http": 200
  }
 },
 "cases": [
  [
   "Three pins differ in one clean environment. How many match?",
   "3-1",
   2.0,
   "Compare exact versions before blaming the seed."
  ],
  [
   "A 4×8 input meets an 8×4 weight. How many output scalars?",
   "4*4",
   16.0,
   "Inner axes contract. Four tokens each keep four features. Width four gives a scale divisor of two."
  ],
  [
   "A length-four causal head includes its diagonal. How many scores survive?",
   "1+2+3+4",
   10.0,
   "Count allowed prefixes. A strict lower triangle leaves the first row empty."
  ],
  [
   "Reserve 20 of 100 strings before vocabulary fitting. Training count?",
   "100-20",
   80.0,
   "Fit vocabulary only on the remaining texts to expose unknowns."
  ],
  [
   "Four characters share one unknown bucket. How many IDs?",
   "4+1",
   5.0,
   "Unknown symbols cannot round-trip losslessly. Test that policy separately."
  ],
  [
   "How many next-token pairs come from five IDs without padding?",
   "5-1",
   4.0,
   "Shift once and drop the last input, not the first."
  ],
  [
   "A residual coordinate is 2. Its branch returns −3. Output?",
   "2-3",
   -1.0,
   "The identity path bypasses normalization inside the branch."
  ],
  [
   "Ignoring bias, how many weights in an 8→32→8 block?",
   "8*32+32*8",
   512.0,
   "Token count changes work, not shared weights."
  ],
  [
   "Four positions project to a vocabulary of 11. Logit count?",
   "4*11",
   44.0,
   "Keep the vocabulary axis last before loss."
  ],
  [
   "Two equal logits, second class correct. Gradient on first logit?",
   "1/2-0",
   0.5,
   "Differentiate log-sum-exp minus target score. Softmax minus one-hot pushes the incorrect score down."
  ],
  [
   "Losses 4.0401 and 3.9601 at 2 ± 0.01. Central slope?",
   "(4.0401-3.9601)/0.02",
   4.0,
   "Subtract in the same order as the inputs and divide by twice the step."
  ],
  [
   "Weight 1, mean gradient 3, step size 0.1. New weight?",
   "1-0.1*3",
   0.7,
   "A positive gradient calls for a decrease. Avoid averaging twice."
  ],
  [
   "Two rows of four float32 values. Payload bytes?",
   "2*4*4",
   32.0,
   "Storage sharing can make a mutation visible in both libraries. Copy before comparing."
  ],
  [
   "Token vector starts at 3 and position contributes −1. First coordinate?",
   "3-1",
   2.0,
   "Look up each table separately before summing."
  ],
  [
   "Batch 2, length 5, vocabulary 13. How many decoder logits?",
   "2*5*13",
   130.0,
   "An output projection changes the final axis only."
  ],
  [
   "Ten samples, batches of four, no dropping. Final batch size?",
   "10-2*4",
   2.0,
   "A fixed reshape breaks on the last batch."
  ],
  [
   "Shared weight receives gradients 2 and −0.5. Total?",
   "2-0.5",
   1.5,
   "Sum paths within a pass. Clear gradients between independent updates."
  ],
  [
   "Loss drops from 2 to 0.2 on one batch. Fractional reduction?",
   "(2-0.2)/2",
   0.9,
   "Memorization tests capacity and wiring, not transfer."
  ],
  [
   "Logits 1.001 and 1.003. Absolute gap?",
   "1.003-1.001",
   0.002,
   "Compare before softmax and inspect gradients with the same upstream signal."
  ],
  [
   "Restore after step 17 of 25. Updates left?",
   "25-17",
   8.0,
   "Restore optimizer and sampler state before continuing."
  ],
  [
   "A run used 50 steps at 4 compute units. At 5 units per step, matched steps?",
   "50*4/5",
   40.0,
   "Equal step counts can conceal unequal compute."
  ],
  [
   "Clean run passes 18 tests and skips 2. Fraction actually passed?",
   "18/20",
   0.9,
   "A zero exit code alone can hide skipped coverage."
  ],
  [
   "Seed losses 1.2 and 1.6. Observed spread?",
   "1.6-1.2",
   0.4,
   "A range from two seeds cannot establish a scaling law."
  ],
  [
   "A candidate reduces loss 0.03 at a required gain of 0.05. Shortfall?",
   "0.05-0.03",
   0.02,
   "Report the missed target even if the curve looks better."
  ],
  [
   "Three families each contain four disjoint templates. Total templates?",
   "3*4",
   12.0,
   "Track family IDs before sampling values."
  ],
  [
   "Hold back three templates from twelve. Training fraction?",
   "(12-3)/12",
   0.75,
   "Splitting rows after generation can leak templates."
  ],
  [
   "Nine templates generate seven rows each. Fixture size?",
   "9*7",
   63.0,
   "Record generator revision with the canonical answer."
  ],
  [
   "Six correct, two wrong and two malformed. Exact accuracy?",
   "6/10",
   0.6,
   "Malformed outputs remain in the denominator."
  ],
  [
   "Convert 1.25 metres to centimetres before verifying. Expected value?",
   "1.25*100",
   125.0,
   "Normalize units before rounding."
  ],
  [
   "Four format failures among sixteen answers. Format error rate?",
   "4/16",
   0.25,
   "Separate parser errors from incorrect arithmetic."
  ],
  [
   "Three of four artifacts have immutable revisions. How many remain unpinned?",
   "4-3",
   1.0,
   "A revision does not replace a license review."
  ],
  [
   "A template adds five tokens to a 17-token message. Rendered length?",
   "17+5",
   22.0,
   "Do not insert special tokens again after rendering."
  ],
  [
   "Base solves 6 of 10 and few-shot solves 8. Absolute increase?",
   "(8-6)/10",
   0.2,
   "Use the same cases and report prompt cost."
  ],
  [
   "Response token losses 1, 2 and 6. Mean masked loss?",
   "(1+2+6)/3",
   3.0,
   "Divide by active labels only."
  ],
  [
   "12 slots include 4 prompt and 3 pad tokens. Supervised slots?",
   "12-4-3",
   5.0,
   "Padding and prompt masks serve different purposes."
  ],
  [
   "Eight microbatches accumulated in pairs. Optimizer updates?",
   "8/2",
   4.0,
   "Compare logged losses on the same update scale."
  ],
  [
   "An 8×16 layer uses rank 2. Added weights?",
   "2*(8+16)",
   48.0,
   "Two thin factors replace a dense update. The base stays frozen."
  ],
  [
   "Budget 3 dollars at 1.5 dollars per hour. Maximum hours?",
   "3/1.5",
   2.0,
   "Reserve time for startup and shutdown before launching."
  ],
  [
   "A 24-minute GPU trial at 2 dollars per hour costs how many dollars?",
   "24/60*2",
   0.8,
   "This is a simulated estimate. Preserve actual billing and peak memory separately."
  ],
  [
   "Five prompts each have two valid preferred pairs. Pair count?",
   "5*2",
   10.0,
   "Pair responses to identical prompts to avoid confounding difficulty."
  ],
  [
   "Policy log odds 1.2, reference 0.4, coefficient 0.5. Scaled DPO margin?",
   "0.5*(1.2-0.4)",
   0.4,
   "Subtract reference preference before applying the logistic loss."
  ],
  [
   "Eight pairs in batches of two for three epochs. Batch count?",
   "8/2*3",
   12.0,
   "Fix pair ordering and compare on untouched prompts."
  ],
  [
   "Four variants each receive 250 calls. Total budget?",
   "4*250",
   1000.0,
   "Budget includes retries and failed calls."
  ],
  [
   "Two manifests share three IDs. How many overlaps must be removed for isolation?",
   "3-0",
   3.0,
   "Check template lineage even after exact duplicates disappear."
  ],
  [
   "Paired gains 1, 0, −1, 1. Mean gain?",
   "(1+0-1+1)/4",
   0.25,
   "Resample row indices jointly so shared difficulty survives."
  ],
  [
   "Reloaded prediction agrees on nine of ten deterministic fixtures. Mismatches?",
   "10-9",
   1.0,
   "Verify base revision, adapter and decoding settings."
  ],
  [
   "Spend rises by 6 dollars for 3 extra successes. Dollars per extra success?",
   "6/3",
   2.0,
   "Incremental cost uses incremental benefit."
  ],
  [
   "Required accuracy 0.85, observed 0.82. Gap?",
   "0.85-0.82",
   0.03,
   "A cheaper model still fails a hard quality gate."
  ],
  [
   "Opening recurring revenue 100, expansion 15, churn 20. Closing amount?",
   "100+15-20",
   95.0,
   "Avoid counting an annual prepayment as monthly revenue."
  ],
  [
   "Three plans and two renewal states. Combinations?",
   "3*2",
   6.0,
   "Add boundary dates after checking the cross product."
  ],
  [
   "Two identical seed runs each replace a 12-row fixture. Final row count?",
   "12*1",
   12.0,
   "Appending would violate idempotence."
  ],
  [
   "Eight cases split equally across four metrics. Cases per metric?",
   "8/4",
   2.0,
   "Balance coverage before building the workflow."
  ],
  [
   "Twenty opening accounts lose three. Churn fraction?",
   "3/20",
   0.15,
   "Exclude new arrivals from the opening population."
  ],
  [
   "Eight fixtures include one duplicate ID. Unique IDs?",
   "8-1",
   7.0,
   "Enforce uniqueness before sealing expected answers."
  ],
  [
   "Four metrics each support three periods. Template combinations?",
   "4*3",
   12.0,
   "Bind values separately from SQL syntax."
  ],
  [
   "One charge of 40 joins three tags. How much is overcounted?",
   "40*3-40",
   80.0,
   "Aggregate to the charge grain before joining tags."
  ],
  [
   "Eight queries each take 25 ms sequentially. Total ms?",
   "8*25",
   200.0,
   "Record each query separately to expose outliers."
  ],
  [
   "Two revisions and three prompts were tried. Candidate configurations?",
   "2*3",
   6.0,
   "Freeze one configuration before comparison."
  ],
  [
   "Ten outputs include three schema violations. Valid fraction?",
   "(10-3)/10",
   0.7,
   "Valid structure does not prove a correct value."
  ],
  [
   "Eight cases use 250 tokens each. Total tokens?",
   "8*250",
   2000.0,
   "Include formatting overhead in the measured trace."
  ],
  [
   "Three states allow two exits each. Directed transitions?",
   "3*2",
   6.0,
   "Include a terminal condition for every loop."
  ],
  [
   "A glossary has 12 entries and 2 ambiguous keys. Unambiguous keys?",
   "12-2",
   10.0,
   "Reject ambiguous matches before querying data."
  ],
  [
   "Four calls can each return 25 rows. Maximum transferred rows?",
   "4*25",
   100.0,
   "Enforce a cumulative limit as well as a per-call cap."
  ],
  [
   "Two failure types occur in three states. Fault cases?",
   "2*3",
   6.0,
   "Distinguish timeout from a valid empty response."
  ],
  [
   "An agent abstains on three of eight. Answer coverage?",
   "(8-3)/8",
   0.625,
   "Report coverage beside conditional accuracy."
  ],
  [
   "Three attempts take 2 seconds each with two 1-second waits. Total seconds?",
   "3*2+2*1",
   8.0,
   "Backoff consumes the wall-clock allowance."
  ],
  [
   "Eight cases with a cap of four calls each. Maximum calls per method?",
   "8*4",
   32.0,
   "Count calls consistently across all workflows."
  ],
  [
   "Three methods on eight inputs. Required input records?",
   "3*8",
   24.0,
   "Compare hashes grouped by case, not row position."
  ],
  [
   "Agent solves seven and SQL solves six of eight. Absolute uplift?",
   "(7-6)/8",
   0.125,
   "One development case drives the entire difference."
  ],
  [
   "Of eight traces, two need network access. Offline fraction?",
   "6/8",
   0.75,
   "Replay saved responses and label simulations."
  ],
  [
   "Three methods have one distinct failure each plus one common failure. Unique failing cases?",
   "3+1",
   4.0,
   "A shared error suggests a fixture or oracle problem."
  ],
  [
   "Workflow saves 2 seconds on each of 500 requests. Seconds saved?",
   "2*500",
   1000.0,
   "Include review overhead before recommending adoption."
  ],
  [
   "Five slices with eight tasks each. Total tasks?",
   "5*8",
   40.0,
   "Equal weighting is a design choice, not production prevalence."
  ],
  [
   "Two of eight proposed cases resemble development data. Fresh cases?",
   "8-2",
   6.0,
   "Replace near duplicates before running any model."
  ],
  [
   "Seed 44 tasks and reject four ambiguous cases. Accepted count?",
   "44-4",
   40.0,
   "Keep an exclusion log to expose selection bias."
  ],
  [
   "Two independent reviewers score forty cases. Individual labels?",
   "2*40",
   80.0,
   "Resolve disagreements before exposing model outputs."
  ],
  [
   "Four ambiguous cases among forty. Ambiguity rate?",
   "4/40",
   0.1,
   "Revise prompts without consulting candidate scores."
  ],
  [
   "Forty entries and one missing digest. Complete entries?",
   "40-1",
   39.0,
   "A changed manifest requires a new version."
  ],
  [
   "Expected 50, observed 50.4. Relative error?",
   "(50.4-50)/50",
   0.008,
   "Use an absolute fallback around zero."
  ],
  [
   "One severe error in forty. Severe rate?",
   "1/40",
   0.025,
   "A hard safety threshold can override average success."
  ],
  [
   "Four edge classes with three tests each. Assertions?",
   "4*3",
   12.0,
   "Exercise both sides of every tolerance boundary."
  ],
  [
   "Two raters agree on 17 of 20. Raw agreement?",
   "17/20",
   0.85,
   "Raw agreement does not adjust for chance."
  ],
  [
   "Ten pairs viewed in both orders. Judgments?",
   "10*2",
   20.0,
   "Hold wording fixed to isolate order sensitivity."
  ],
  [
   "Judge accepts 9 answers, 6 confirmed. Precision?",
   "6/9",
   0.6666666667,
   "Tune only on development labels."
  ],
  [
   "Observed gain 0.07, required 0.05. Excess?",
   "0.07-0.05",
   0.02,
   "Compare the interval with the margin before deciding."
  ],
  [
   "Three workflows across two seeds. Frozen combinations?",
   "3*2",
   6.0,
   "Record versions before the evaluation unlock."
  ],
  [
   "Two timeouts and six passes in eight trials. Unconditional success?",
   "6/8",
   0.75,
   "Never silently discard a timeout."
  ],
  [
   "Forty expected hashes and 38 matches. Exceptions?",
   "40-38",
   2.0,
   "Stop scoring until the discrepancy is explained."
  ],
  [
   "Allowance 1000 tokens, usage 960. Tokens left?",
   "1000-960",
   40.0,
   "Charge failed requests to the same allowance."
  ],
  [
   "Three frozen methods score forty tasks. Output slots?",
   "3*40",
   120.0,
   "Persist failure records for empty slots."
  ],
  [
   "Thirty successes, five failures and five missing. Conservative rate?",
   "30/40",
   0.75,
   "State the missing-output policy before analysis."
  ],
  [
   "A slice has six successes in eight. Rate?",
   "6/8",
   0.75,
   "Show the count because one case changes the rate substantially."
  ],
  [
   "Bootstrap endpoints −0.03 and 0.09. Width?",
   "0.09+0.03",
   0.12,
   "The interval crosses zero. Do not claim certain improvement."
  ],
  [
   "Recomputed score 0.725 versus 0.75. Absolute difference?",
   "0.75-0.725",
   0.025,
   "Trace the single-case discrepancy through the scorer."
  ],
  [
   "Three severe events, one overturned. Confirmed events?",
   "3-1",
   2.0,
   "Keep both original and adjudicated labels."
  ],
  [
   "A release allows one severe event and has two. Excess?",
   "2-1",
   1.0,
   "A failed hard gate blocks a positive recommendation."
  ],
  [
   "Six short requests at 100 tokens and two long at 500. Total tokens?",
   "6*100+2*500",
   1600.0,
   "The long tail dominates work despite fewer requests."
  ],
  [
   "Two model revisions across two load profiles. Cells?",
   "2*2",
   4.0,
   "Pin decoding settings as well as weights."
  ],
  [
   "Twenty traces include five simulations. Measured fraction?",
   "15/20",
   0.75,
   "Do not pool estimates with real latency."
  ],
  [
   "Two layers cache four tokens at width eight, two bytes per element. Key plus value bytes?",
   "2*2*4*8*2",
   256.0,
   "Count both tensors and use KV width, not query width."
  ],
  [
   "Weights occupy 6 GiB, cache 2 and temporary buffers 1. Concurrent peak estimate in GiB?",
   "6+2+1",
   9.0,
   "Allocator overhead can push measured peak higher."
  ],
  [
   "Profiler peak 12 GiB versus prediction 9. Relative excess?",
   "(12-9)/9",
   0.3333333333,
   "Separate reserved from allocated memory."
  ],
  [
   "Three warm-ups precede ten measured runs. Total invocations?",
   "3+10",
   13.0,
   "Exclude warm-ups consistently when comparing timings."
  ],
  [
   "First token takes 80 ms, four more take 15 ms each. Total ms?",
   "80+4*15",
   140.0,
   "Do not multiply decode time by the first token again."
  ],
  [
   "Sorted latencies 1 through 20 ms. Nearest-rank p95 in ms?",
   "20*0.95",
   19.0,
   "Specify percentile convention before comparing libraries."
  ],
  [
   "Eight requests finish in two seconds. Requests per second?",
   "8/2",
   4.0,
   "Higher throughput may increase individual wait time."
  ],
  [
   "Each active request needs 2 GiB from 10 GiB free. Maximum concurrency?",
   "10/2",
   5.0,
   "Retain a reserve for temporary buffers in production."
  ],
  [
   "Batch throughput grows from 20 to 22. Fractional gain?",
   "(22-20)/20",
   0.1,
   "A small gain can be outweighed by tail latency."
  ],
  [
   "An hour costs 3 dollars and is half busy. Effective dollars per busy hour?",
   "3/0.5",
   6.0,
   "Idle capacity still costs money."
  ],
  [
   "Spend 12 dollars on 80 successes. Dollars per success?",
   "12/80",
   0.15,
   "Failed attempts remain in the numerator."
  ],
  [
   "A policy adds four successes for eight extra dollars. Successes per extra dollar?",
   "4/8",
   0.5,
   "Reject dominated policies before estimating trade-offs."
  ],
  [
   "Top probabilities 0.6 and 0.35. Confidence margin?",
   "0.6-0.35",
   0.25,
   "A score gap need not be calibrated."
  ],
  [
   "Threshold routes 15 of 50 to fallback. Fallback fraction?",
   "15/50",
   0.3,
   "Select the threshold without held-out outcomes."
  ],
  [
   "Cheap attempt costs 1 unit, fallback adds 5 on 20 percent of trials. Expected units?",
   "1+5*0.2",
   2.0,
   "A fallback request pays for both attempts."
  ],
  [
   "Two allowed retries after an initial failure. Maximum attempts?",
   "1+2",
   3.0,
   "Retry limits and attempt limits differ."
  ],
  [
   "Three severe failures per 100 exceed a 2 percent cap by what fraction?",
   "3/100-0.02",
   0.01,
   "Apply a slice gate even when global averages pass."
  ],
  [
   "Routing solves five versus seven in eight fresh cases. Signed difference?",
   "(5-7)/8",
   -0.25,
   "Investigate the losing slice before rollout."
  ],
  [
   "Three timing runs at 12, 15 and 18 ms. Mean ms?",
   "(12+15+18)/3",
   15.0,
   "Report spread and hardware beside the mean."
  ],
  [
   "A 10 GiB model targets an 8 GiB device. Minimum reduction in GiB?",
   "10-8",
   2.0,
   "Runtime buffers demand additional headroom."
  ],
  [
   "Monthly savings 400 dollars with migration cost 1200. Break-even months?",
   "1200/400",
   3.0,
   "Test the result against lower adoption."
  ],
  [
   "Three decisions each have two settings. Joint configurations?",
   "2*2*2",
   8.0,
   "Vary one decision to isolate its contribution."
  ],
  [
   "Control 0.7 requires a 0.05 absolute improvement. Target?",
   "0.7+0.05",
   0.75,
   "Commit to absolute or relative gains before data collection."
  ],
  [
   "Reserve 25 percent of 80 cases. Held-out count?",
   "80*0.25",
   20.0,
   "Keep the reserved keys inaccessible during optimization."
  ],
  [
   "Four prompt variants and three tool settings. Grid size?",
   "4*3",
   12.0,
   "Exclude combinations that violate access rules."
  ],
  [
   "Twelve trials share 6000 tokens equally. Per-trial tokens?",
   "6000/12",
   500.0,
   "Budget failed trials explicitly."
  ],
  [
   "Twelve configurations across three seeds. Planned executions?",
   "12*3",
   36.0,
   "Keep the evaluator immutable throughout search."
  ],
  [
   "Five runs per revision across three revisions. Unique trial IDs needed?",
   "5*3",
   15.0,
   "Do not overwrite a prior result on resume."
  ],
  [
   "Each trial records two digests for ten trials. Digest entries?",
   "2*10",
   20.0,
   "Hash the exact inputs used, including settings."
  ],
  [
   "Ledger shows seven finished of twelve. Remaining executions?",
   "12-7",
   5.0,
   "Resume only unfinished immutable trial IDs."
  ],
  [
   "Control succeeds on 18 of 24. Control rate?",
   "18/24",
   0.75,
   "Run the control under the same failure policy."
  ],
  [
   "Token cap 5000, spent 4700. Remaining budget?",
   "5000-4700",
   300.0,
   "Reject any next trial whose worst case exceeds the remainder."
  ],
  [
   "Ten trials include three failed and two stopped early. Completed normally?",
   "10-3-2",
   5.0,
   "Keep all outcomes in the ledger."
  ],
  [
   "Best development score 0.84 versus runner-up 0.83. Margin?",
   "0.84-0.83",
   0.01,
   "A small selection gap may be noise. Freeze before testing."
  ],
  [
   "Four protocol checks include one objection. Uncontested items?",
   "4-1",
   3.0,
   "Resolve the objection before unlocking test data."
  ],
  [
   "Candidate and control each spend 2 units on 40 cases. Combined budget?",
   "2*40*2",
   160.0,
   "Equal cases alone do not imply equal cost."
  ],
  [
   "Nine pinned dependencies include one mismatch. Matching versions?",
   "9-1",
   8.0,
   "Rebuild before interpreting replication drift."
  ],
  [
   "Seed gains 0.08 and −0.02. Average gain?",
   "(0.08-0.02)/2",
   0.03,
   "Opposite signs weaken a robustness claim."
  ],
  [
   "Results 0.78 and 0.66. Absolute divergence?",
   "0.78-0.66",
   0.12,
   "Inspect raw cases and seeds before attributing the cause."
  ],
  [
   "Three figures require two independent captions each for review. Draft captions?",
   "3*2",
   6.0,
   "A caption should name units, population and uncertainty."
  ],
  [
   "Four hypotheses, only one supported. Unsupported hypotheses?",
   "4-1",
   3.0,
   "Report null and adverse outcomes alongside wins."
  ],
  [
   "Twenty artifacts include two without provenance. Auditable fraction?",
   "18/20",
   0.9,
   "Do not release untraceable data."
  ],
  [
   "Independent rerun takes 35 minutes plus 10 setup. Total minutes?",
   "35+10",
   45.0,
   "Include setup when estimating reproducibility effort."
  ],
  [
   "Five-minute demo plus twenty-minute defense. Total speaking minutes?",
   "5+20",
   25.0,
   "Reserve time for one alternative explanation."
  ],
  [
   "Six required outputs include one missing memo. Complete outputs?",
   "6-1",
   5.0,
   "A research release needs an explicit decision even for a null result."
  ],
  [
   "Hypothetical fee 200 dollars plus 5 percent tax. Total dollars?",
   "200*1.05",
   210.0,
   "Check the actual quote and obtain approval before spending."
  ],
  [
   "Two weak areas among six domains. Weak fraction?",
   "2/6",
   0.3333333333,
   "Map errors to objectives rather than estimating exam probability."
  ],
  [
   "Twelve sample questions include four misses. Correct count?",
   "12-4",
   8.0,
   "Classify each miss before repeating the set."
  ],
  [
   "Eight services have six confirmed mappings. Open mappings?",
   "8-6",
   2.0,
   "Check current official names before updating a design."
  ],
  [
   "Three model approaches evaluated on four constraints. Comparison cells?",
   "3*4",
   12.0,
   "Include ownership burden alongside accuracy."
  ],
  [
   "Three trials use two workers for one hour each. Worker-hours?",
   "3*2*1",
   6.0,
   "Wall time and billable worker time differ."
  ],
  [
   "A time split drops 15 late records from 100. Eligible rows?",
   "100-15",
   85.0,
   "Filter by availability time before joining labels."
  ],
  [
   "Eight positives found out of ten true positives. Recall?",
   "8/10",
   0.8,
   "Recall measures missed positives, not false alarms."
  ],
  [
   "A local SQL fixture has 60 training and 20 validation records. Training share?",
   "60/80",
   0.75,
   "Distinguish a local query exercise from a managed training run."
  ],
  [
   "Three pipelines process 120 records equally. Records per pipeline?",
   "120/3",
   40.0,
   "Compare cost only after matching throughput requirements."
  ],
  [
   "Four roles each have three grants. Grant entries?",
   "4*3",
   12.0,
   "Review each grant against least privilege."
  ],
  [
   "One hundred raw events include seven duplicates. Unique events?",
   "100-7",
   93.0,
   "Use a stable event ID before applying updates."
  ],
  [
   "Three stages each have two required checks. Total checks?",
   "3*2",
   6.0,
   "Prevent promotion on any failed check."
  ],
  [
   "Online capacity 50 requests per second faces 70. Deficit per second?",
   "70-50",
   20.0,
   "Batching changes response deadlines."
  ],
  [
   "Five percent of 2000 requests enter a canary. Exposed requests?",
   "2000*0.05",
   100.0,
   "Define rollback conditions before exposure."
  ],
  [
   "Group success rates 0.9 and 0.7. Absolute disparity?",
   "0.9-0.7",
   0.2,
   "Show group sizes and uncertainty before interpreting the gap."
  ],
  [
   "Six of eight generated claims have support. Grounded fraction?",
   "6/8",
   0.75,
   "A citation must support the claim it accompanies."
  ],
  [
   "Two percent of 1000 predictions require review. Queue size?",
   "1000*0.02",
   20.0,
   "Compare demand with reviewer capacity."
  ],
  [
   "Thirty review minutes across three weak domains. Minutes each?",
   "30/3",
   10.0,
   "Allocate by error severity if equal time is wasteful."
  ],
  [
   "Nine missed scenarios include six corrected. Remaining misses?",
   "9-6",
   3.0,
   "Change one constraint to check transfer."
  ],
  [
   "A 120-minute mock plus 30 minutes of analysis. Total minutes?",
   "120+30",
   150.0,
   "Count error review inside the study block."
  ],
  [
   "Half of a 120-minute practice test. Timed minutes?",
   "120/2",
   60.0,
   "Separate answer time from the remaining review window."
  ],
  [
   "Two 75-minute blocks contain 120 timed minutes. Review minutes?",
   "2*75-120",
   30.0,
   "Confirm readiness and spend separately."
  ],
  [
   "Check-in takes 30 minutes before 120 minutes of testing. Reserved minutes?",
   "30+120",
   150.0,
   "Without confirmation use the block for review. Record earned status only after confirmation."
  ]
 ],
 "parity": "\"\"\"Run both reference implementations without mixing Python environments.\"\"\"\nimport sys,json,math,subprocess,pathlib\nif len(sys.argv)==1:\n    root=pathlib.Path(__file__).resolve().parent.parent\n    def run(p,kind):\n        return json.loads(subprocess.check_output([p,'-IB',__file__,kind]))\n    a=run('/opt/anaconda3/bin/python3','numpy')\n    b=run(root/'.venv/bin/python','torch')\n    assert len(a)==len(b)==12 and all(math.isclose(x,y,abs_tol=1e-8) for x,y in zip(a,b))\n    print('Matched causal weights, output and query gradients')\nelif sys.argv[1]=='numpy':\n    import numpy as np\n    q=np.array([[1.,2.],[0.,1.]])\n    k=np.eye(2)\n    v=np.array([[2.,1.],[4.,3.]])\n    def attention(x):\n        s=x@k.T/math.sqrt(2)\n        s[0,1]=-np.inf\n        weights=np.exp(s-s.max(axis=1,keepdims=True))\n        return weights/weights.sum(axis=1,keepdims=True)\n    p=attention(q)\n    g=[]\n    for delta in np.eye(4).reshape(4,2,2)*1e-5:\n        g.append(((attention(q+delta)-attention(q-delta))@v).sum()/2e-5)\n    print(json.dumps([*p.flatten(),*(p@v).flatten(),*g]))\nelse:\n    import torch\n    q=torch.tensor([[1.,2.],[0.,1.]],dtype=torch.float64,requires_grad=True)\n    k=torch.eye(2,dtype=q.dtype)\n    v=torch.tensor([[2.,1.],[4.,3.]],dtype=q.dtype)\n    mask=torch.ones_like(q,dtype=torch.bool).triu(1)\n    p=((q@k.T/math.sqrt(2)).masked_fill(mask,-math.inf)).softmax(-1)\n    y=p@v\n    y.sum().backward()\n    print(json.dumps(torch.cat([p,y,q.grad]).flatten().tolist()))\n",
 "methods": [
  [
   "Attention",
   "Hold the prefix fixed while changing only future values. Identical earlier outputs test isolation more directly than a visually plausible heatmap.",
   "A row with no allowed key has no finite softmax denominator. Reject it explicitly."
  ],
  [
   "Tokens",
   "Fit the vocabulary on training text, then compare held-out character coverage and sequence length. Shorter sequences reduce attention work but may mask information loss.",
   "A decode test on familiar sentences cannot expose the unknown-token policy."
  ],
  [
   "Decoder",
   "At each residual addition, log the token count and feature width. Test with unequal batch size and sequence length so swapping axes becomes observable.",
   "A square input can hide an accidental transpose."
  ],
  [
   "Loss",
   "Vary one weight while freezing the data and every other parameter. Compare the central slope to the analytic slope over several step sizes.",
   "A very small step can amplify subtraction error. Use double precision for the check."
  ],
  [
   "PyTorch",
   "Copy weights before comparing outputs. Feed identical integer IDs, disable dropout and compare layer outputs from the first mismatch onward.",
   "A shared memory view can make both implementations change together."
  ],
  [
   "Training",
   "Use one immutable batch and compare loss before and after an update. Separate gradient correctness from the ability to memorize that batch.",
   "A scheduler or dropout can obscure a broken update rule."
  ],
  [
   "Scaling",
   "Compare models at equal total work and track validation loss by consumed compute. Repeat seeds to distinguish optimization noise from size effects.",
   "Two points cannot distinguish a power law from another smooth trend."
  ],
  [
   "Release",
   "Rebuild in a clean directory with a pinned environment and a read-only input fixture. State numerical tolerances before inspecting differences.",
   "A checkpoint without optimizer state can recover predictions while losing the training trajectory."
  ],
  [
   "Data",
   "Separate families, templates and sampled values. A split at the family level asks a stronger transfer question than a random split of individual rows.",
   "Variable substitutions can disguise identical reasoning templates."
  ],
  [
   "Verifier",
   "Parse the output before scoring its meaning. Freeze units, rounding and malformed-response policy against independent reference answers.",
   "Permissive parsing can accidentally award a correct number embedded in a wrong answer."
  ],
  [
   "Baseline",
   "Run zero-shot and few-shot prompts on the same cases and save rendered tokens. Measure cost per correct response alongside accuracy.",
   "A demonstration that resembles the test answer can masquerade as reasoning."
  ],
  [
   "SFT",
   "Trace every label to the token being predicted. Sum losses over active response tokens, then divide by their count.",
   "Averaging equally over batches of different lengths changes the estimand."
  ],
  [
   "LoRA",
   "Compare a frozen base and an adapted copy under the same decoding policy. Count trainable weights and report actual device memory separately.",
   "Fewer gradients do not remove base weights or activations."
  ],
  [
   "Preferences",
   "Compare the preferred and rejected responses under both policy and reference. A positive adjusted margin means the policy favors the chosen response more strongly than the reference.",
   "A length difference can dominate summed log probabilities."
  ],
  [
   "Evaluation",
   "Keep all variants paired by stable case ID. Compute differences on each case before resampling whole pairs.",
   "Resampling individual rows understates uncertainty when multiple cases share one template."
  ],
  [
   "Release",
   "Reload the adapter on a fresh base at the pinned revision. Compare logits before comparing decoded text, then assess whether gains justify the extra cost.",
   "A visually convincing example can hide regressions in another family."
  ],
  [
   "Subscription data",
   "Define the unit of analysis before generating events. Reconstruct balances from independent events at the reporting cutoff.",
   "A cancellation after the cutoff must not change historical labels."
  ],
  [
   "Development set",
   "Derive expected values without calling the candidate query. Include refunds, repeated events and customers with no transactions.",
   "Two implementations sharing the same helper can agree on the same mistake."
  ],
  [
   "Fixed SQL",
   "Write down the expected number of rows per key before every join. Aggregate each side to the target grain and compare sums before and after.",
   "A distinct count can hide an inflated revenue total."
  ],
  [
   "Fixed model",
   "Separate the language decision from parsing and execution. A structured response must also satisfy business constraints and resource limits.",
   "Schema validation alone cannot confirm intent."
  ],
  [
   "Agent",
   "Describe allowed states, inputs, actions and terminal conditions. Compare a fixed workflow with a policy that can adapt only within those bounds.",
   "A syntactically valid tool choice can still request irrelevant data."
  ],
  [
   "Recovery",
   "Inject faults at a known transition and measure the final outcome, call count and elapsed time. Include a clean replay as a control.",
   "An unbounded retry can turn transient errors into cost overruns."
  ],
  [
   "Comparison",
   "Pair traces by case and compare correctness before latency. Include failures in denominators and show where the methods disagree.",
   "Selecting the best workflow on eight development cases gives an optimistic estimate."
  ],
  [
   "Release",
   "Give another reviewer a trace and ask them to reconstruct the decision from recorded observations. Remove personally identifying data first.",
   "Logs without tool versions or timestamps can conceal changes in the environment."
  ],
  [
   "Design",
   "Choose slices from anticipated deployment failures. State whether the aggregate represents an equally weighted stress test or a production mixture.",
   "Small slices make precise ranking difficult even with a balanced design."
  ],
  [
   "Keys",
   "Have a second reviewer solve the case without seeing the first label. Resolve ambiguity and seal a versioned key before evaluating.",
   "Changing a label after seeing model outputs invalidates a blinded comparison."
  ],
  [
   "Scorer",
   "Write tests immediately inside and outside each tolerance boundary. Separate severe failures, abstentions and ordinary wrong answers.",
   "A relative tolerance alone behaves poorly when the reference is zero."
  ],
  [
   "Judging",
   "Randomize presentation order and blind method identity. Compare human agreement before and after swapping answers.",
   "A longer explanation may receive more favorable labels even when content is unchanged."
  ],
  [
   "Freeze",
   "Record the decision rule, split, seeds, cost cap and acceptable error margin together. Run the pipeline on development fixtures first.",
   "Tuning the rule after viewing held-out scores turns evaluation into selection."
  ],
  [
   "Evaluation",
   "Create one record for every scheduled method and case before running. Fill it with success, failure or timeout and retain the raw response.",
   "A missing row is easy to confuse with an unattempted case."
  ],
  [
   "Uncertainty",
   "Resample the same case indices for every method. Examine the distribution of paired mean differences against zero and the practical margin.",
   "A narrow interval around an unimportant gain does not justify deployment."
  ],
  [
   "Release",
   "Rebuild the scorecard from raw outputs with a separate command. Trace any decision change back to affected cases and severity rules.",
   "A favorable headline score cannot cancel a hard safety violation."
  ],
  [
   "Workload",
   "Freeze arrival times, lengths and output caps. Measure short and long requests separately before constructing a weighted average.",
   "Average token length can hide queueing during bursts."
  ],
  [
   "Memory",
   "Estimate parameter storage, persistent cache and peak temporaries separately. Check which allocations overlap in time.",
   "Adding nonoverlapping peaks exaggerates demand, while ignoring allocator reserves understates it."
  ],
  [
   "Latency",
   "Separate waiting time, prompt processing and subsequent token generation. Use synchronized device timing and report the percentile convention.",
   "Asynchronous launches can make the host timer measure dispatch only."
  ],
  [
   "Throughput",
   "Increase concurrency at fixed workload until throughput levels off. Mark the first setting that violates the latency objective.",
   "The highest throughput setting can exceed a user-facing deadline."
  ],
  [
   "Cost",
   "Divide the entire billed period by useful completions. Repeat with conservative utilization assumptions to expose idle capacity.",
   "Marginal token prices can omit fixed infrastructure and review costs."
  ],
  [
   "Routing",
   "Choose a threshold on development data. Estimate cheap-path cost plus fallback probability times incremental fallback cost.",
   "A confidence score can drift after the request mix changes."
  ],
  [
   "Stress",
   "Inject the same timeouts and budget pressure into each policy. Evaluate severe failures per slice alongside average savings.",
   "A fallback that depends on the same failed service provides little resilience."
  ],
  [
   "Release",
   "Report measured hardware, warm-up procedure and utilization with the recommended policy. Include the traffic level at which the recommendation reverses.",
   "A simulated trace cannot establish a production latency guarantee."
  ],
  [
   "Hypothesis",
   "Turn a literature gap into a directional claim about one measurable endpoint. State an effect size that would change a decision.",
   "Changing several mechanisms at once makes a gain hard to attribute."
  ],
  [
   "Search space",
   "Enumerate the allowed choices and compute worst-case calls before starting. Keep evaluation and access rules outside the search space.",
   "Unrecorded manual trials also consume the selection budget."
  ],
  [
   "Ledger",
   "Use one immutable trial ID per configuration and seed. Commit a result only when inputs and outputs are linked and durable.",
   "Resuming by row position can duplicate a trial after sorting."
  ],
  [
   "Optimization",
   "Run the control before adaptive search. Log every failed candidate and apply the same stopping rule to all methods.",
   "Ignoring unsuccessful trials understates the cost of selection."
  ],
  [
   "Validation",
   "Freeze the development winner before opening the final split. Compare against a control receiving the same total resource budget.",
   "A second look at the test split changes its evidential role."
  ],
  [
   "Replication",
   "Recreate the environment first, then vary the random seed as a separate experiment. Distinguish rerun error from stochastic variation.",
   "A different model revision changes the experiment even with the same seed."
  ],
  [
   "Publication",
   "Link every claim to a figure or table with units, sample size and provenance. State which comparisons were exploratory.",
   "A selected plot may hide runs that reversed the result."
  ],
  [
   "Release",
   "Ask a reviewer to reproduce the principal result using only the release bundle. Record objections and the changes made after review.",
   "A successful demo is weaker evidence than an independent reproduction."
  ],
  [
   "Exam scope",
   "Record the date and source of each objective. Compare the current guide against completed projects to locate genuine preparation gaps.",
   "A historical pricing example is not an approved purchase."
  ],
  [
   "Vertex AI",
   "Compare managed and custom training under the same data boundary, control needs and serving requirements.",
   "Service names change faster than the underlying architecture trade-offs."
  ],
  [
   "BigQuery",
   "Construct features using only rows available at prediction time. Test by adding a future event and checking earlier feature values.",
   "A random split cannot repair a feature computed using future information."
  ],
  [
   "Data pipelines",
   "Replay the same batch twice and compare output keys. Verify data provenance across each stage before evaluating throughput.",
   "An append-only sink can silently double-count replayed events."
  ],
  [
   "MLOps",
   "Define the promotion gate and the signal that triggers rollback. Replay one drift event and check which model version would serve next.",
   "Feature drift need not imply an immediate decline in task quality."
  ],
  [
   "Responsible AI",
   "Compare error costs by subgroup, include sample sizes and set a named escalation path. Use only authorized attributes.",
   "A single fairness statistic cannot capture every affected group or competing constraint."
  ],
  [
   "Practice",
   "Classify errors by missed concept, reading mistake or timing. Repeat with a changed scenario to separate recall from transfer.",
   "Repeated exposure to the same questions can inflate confidence."
  ],
  [
   "Exam",
   "Check timing, eligibility, budget and confirmation separately. Retain the final block as a review session if any condition fails.",
   "Completing a practice test does not establish certification."
  ]
 ]
};
