# Retrieval benchmark

Evaluate search or RAG retrieval offline using binary relevance judgments. Each JSON row contains a query, relevant document IDs and ranked IDs in best-first order. The last argument selects the cutoff K.

At K=2 the sample yields 0.75 recall, 0.75 mean reciprocal rank and about 0.6934 normalized discounted cumulative gain. Recall measures coverage, reciprocal rank rewards an early first match, and nDCG rewards putting all relevant hits near the top. Each query receives equal weight. Empty rankings score zero. Unjudged documents count as misses. This measures retrieval only.

## Quick start

Run from the repository root with Node.js 22 or later. No dependencies or API keys required.

```sh
node index.mjs sample.json 2
node --test test.mjs
```

Independent portfolio example developed with AI assistance and synthetic data.
