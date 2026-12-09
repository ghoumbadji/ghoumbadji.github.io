---
title: "Multi-Vector Search: From Single Embeddings to Late Interaction"
description: "Why compressing an entire passage into one vector loses fine-grained signal, how ColBERT and MaxSim fix it, and what it costs to run in production."
date: 2026-11-18
tags: ["search", "information-retrieval", "multi-vector"]
math: true
---

Most teams start building semantic search the same way: chunk documents, pass each chunk through a bi-encoder, store one vector per chunk in an ANN index, and retrieve with cosine similarity. That setup gets you surprisingly far, especially on short FAQ-style passages. Eventually, though, you hit queries where a single embedding quietly misses the point: multi-aspect questions, rare entity names, or out-of-domain technical documents where exact token overlap still matters.

Multi-vector retrieval sits right in the middle between fast single-vector bi-encoders and expensive cross-encoders. Instead of squeezing an entire document into one point in $\mathbb{R}^d$, it keeps a sequence of contextualized token embeddings and delays the query-document interaction until retrieval time.

## The Bottleneck of Single-Vector Compression

In a standard dense bi-encoder such as [DPR](https://arxiv.org/abs/2004.04906), a document $d$ of 300 tokens is pooled (via `[CLS]` or mean pooling) into a single vector $v_d \in \mathbb{R}^{768}$. At query time, relevance is just one inner product $s(q, d) = \langle v_q, v_d \rangle$.

### Why One Vector Struggles with Multi-Topic Passages

Mean pooling forces a fixed-size vector to summarize every entity, constraint, and concept inside a chunk at once. If a financial filing paragraph mentions a company name, a fiscal quarter, an accounting exception, and a regional tax rule, those signals get blended together. On out-of-domain benchmarks like [BEIR](https://arxiv.org/abs/2104.08663), this compression penalty shows up clearly: early single-vector dense models frequently lagged behind plain **BM25** on datasets heavy in rare terminology (such as BioASQ, Touché-2020, or SciFact).

### The Precision-Latency Gap with Cross-Encoders

Cross-encoders avoid the information bottleneck completely by concatenating `[CLS] q [SEP] d [SEP]` and letting full self-attention run across every query and document token. They achieve top ranking accuracy, yet you cannot precompute document representations offline. Running a cross-encoder over 10 million passages per query is completely out of reach, so it is restricted to reranking the top 50 or 100 candidates.

## Late Interaction and MaxSim Scoring

[ColBERT](https://arxiv.org/abs/2004.12832) (Khattab & Zaharia, 2020) introduced **late interaction** to capture token-level matching while still precomputing document representations offline.

### How ColBERT Computes Token-Level Similarity

A query $q$ of length $N$ is encoded into a matrix of $N$ normalized vectors $E_q \in \mathbb{R}^{N \times d}$ (typically projected down to $d = 128$), and each document $d$ of length $M$ is encoded offline into $E_d \in \mathbb{R}^{M \times d}$. Relevance is computed with the **MaxSim** operator:

$$
S(q, d) = \sum_{i=1}^{N} \max_{j=1}^{M} \, E_{q, i} \cdot E_{d, j}^\top
$$

Each query token finds its single best-matching contextualized token in the document, and those maximum similarities are summed. In Python, scoring a batch of candidate documents against one query takes just a few lines of matrix math:

```python
import numpy as np


def maxsim_score(query_embs: np.ndarray, doc_embs: np.ndarray) -> float:
    """
    query_embs: shape (N, d), L2-normalized token vectors
    doc_embs:   shape (M, d), L2-normalized token vectors
    """
    sim_matrix = query_embs @ doc_embs.T  # shape (N, M)
    return float(sim_matrix.max(axis=1).sum())
```

Because each query token matches independently, rare identifiers or negation cues can align directly with their corresponding tokens in the passage without being diluted by mean pooling.

### Concrete Numbers on MS MARCO and BEIR

The accuracy jump is substantial, especially zero-shot across domains:

| Model Family | Representation | MS MARCO Dev (MRR@10) | BEIR Avg (NDCG@10, 13 datasets) |
| :--- | :--- | :---: | :---: |
| **BM25** | Sparse lexical | 18.7 | 43.7 |
| **DPR / Contriever** | Single vector (768d) | ~31.1 - 33.0 | ~44.5 - 46.6 |
| **ColBERTv2** | Multi-vector (128d/token) | **39.7** | **49.9** |

On zero-shot domain transfer in [BEIR](https://arxiv.org/abs/2104.08663), [ColBERTv2](https://arxiv.org/abs/2112.01488) outperforms both BM25 and comparable single-vector bi-encoders by 3 to 6 NDCG@10 points without requiring domain-specific fine-tuning. The same MaxSim idea even extends cleanly to visual document pages in [ColPali](https://arxiv.org/abs/2407.01449), where image patches replace text tokens.

## Making Multi-Vector Search Practical in Production

Keeping 150 to 300 token vectors per passage sounds terrifying at first glance. Naively storing 128-dimensional FP32 vectors for every token in a 10M-passage corpus would consume well over 1 TB of RAM.

### Residual Compression and PLAID Indexing

[ColBERTv2](https://arxiv.org/abs/2112.01488) solved the storage problem with **centroid-based residual compression**. All token embeddings are clustered with k-means into a set of centroids; each token vector is stored only as its nearest centroid ID plus a heavily quantized 1-bit or 2-bit residual vector:

$$
\tilde{v} = C_{c(v)} + \tilde{r}(v)
$$

This shrinks index size by **6x to 10x** with almost zero loss in MRR@10. [PLAID](https://arxiv.org/abs/2205.09707) (Santhanam et al., 2022) then speeds up search by pruning candidate passages directly in centroid space before decompressing residuals, cutting CPU query latency down to tens of milliseconds on MS MARCO (a 7x to 45x speedup over naive ColBERT retrieval).

### When Multi-Vector Is Actually Worth the Cost

Multi-vector indexing still demands more disk, memory, and operational care than a single-vector index (though engines like Qdrant, Vespa, and pgvector-adjacent stacks now support multi-vector fields natively). In practice, I find two patterns work best:

1. **Use it as a stage-2 reranker first**: Retrieve the top 100 to 200 passages with hybrid BM25 + single-vector dense search, then rescore them with MaxSim. You get most of the late-interaction accuracy gain with minimal index overhead.
2. **Adopt full multi-vector retrieval when recall is the real bottleneck**: Technical documentation, legal/financial filings, code search, and visually dense PDFs (via ColPali) are where single-vector compression genuinely drops relevant evidence before reranking ever sees it.

## References

1. Omar Khattab and Matei Zaharia (2020). *ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT*. SIGIR 2020. [arXiv:2004.12832](https://arxiv.org/abs/2004.12832)
2. Keshav Santhanam, Omar Khattab, Jon Saad-Falcon, Christopher Potts, and Matei Zaharia (2022). *ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction*. NAACL 2022. [arXiv:2112.01488](https://arxiv.org/abs/2112.01488)
3. Keshav Santhanam, Omar Khattab, Christopher Potts, and Matei Zaharia (2022). *PLAID: An Efficient Engine for Late Interaction Retrieval*. CIKM 2022. [arXiv:2205.09707](https://arxiv.org/abs/2205.09707)
4. Nandan Thakur et al. (2021). *BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*. NeurIPS 2021. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)
5. Manuel Faysse et al. (2024). *ColPali: Efficient Document Retrieval with Vision Language Models*. [arXiv:2407.01449](https://arxiv.org/abs/2407.01449)
