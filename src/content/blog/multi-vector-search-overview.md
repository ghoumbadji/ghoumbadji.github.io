---
title: "Multi-Vector Search: From Single Embeddings to Late Interaction"
description: "Why compressing an entire passage into one vector loses fine-grained signal, how ColBERT and MaxSim fix it, and what it costs to run in production."
date: 2026-11-18
tags: ["search", "information-retrieval", "multi-vector"]
math: true
---

Most teams start building semantic search the same way: split documents into chunks, encode each chunk with a bi-encoder, store one vector per chunk in an approximate nearest neighbor (ANN) index, and retrieve with cosine similarity. That setup works remarkably well for short, focused passages. Over time, however, you run into queries where a single vector quietly misses the mark: multi-part questions, rare technical identifiers, or domain-specific documents where exact term matching still matters.

Multi-vector retrieval sits between fast single-vector bi-encoders and expensive cross-encoders. Instead of compressing an entire passage into one point in $\mathbb{R}^d$, it keeps a sequence of contextualized token embeddings and delays the query-document comparison until retrieval time.

## The Bottleneck of Single-Vector Compression

In a standard dense bi-encoder such as [DPR](https://arxiv.org/abs/2004.04906), a document $d$ of 300 tokens is compressed (by averaging token representations or taking the `[CLS]` token) into a single vector $v_d \in \mathbb{R}^{768}$. At query time, relevance is computed with a single inner product $s(q, d) = \langle v_q, v_d \rangle$.

### Why One Vector Struggles with Multi-Topic Passages

Compressing a whole passage into one fixed-size vector forces a single representation to summarize every entity, constraint, and concept at once. If a paragraph in a financial filing mentions a company name, a fiscal quarter, an accounting rule, and a regional exception, those details get blended together. On out-of-domain benchmarks such as [BEIR](https://arxiv.org/abs/2104.08663), this compression penalty shows up clearly: early single-vector dense retrievers frequently trailed plain **BM25** on datasets rich in rare terminology (including BioASQ, Touché-2020, and SciFact).

### The Precision-Latency Gap with Cross-Encoders

Cross-encoders avoid this bottleneck by reading the query and candidate passage together in a single forward pass, allowing full self-attention between every query token and every document token. They achieve strong ranking accuracy, but because query and document must be processed jointly, you cannot precompute document representations offline. Running a cross-encoder over millions of passages per query is far too slow, so in practice it is limited to reranking the top 50 or 100 candidates.

## Late Interaction and MaxSim Scoring

[ColBERT](https://arxiv.org/abs/2004.12832) (Khattab & Zaharia, 2020) introduced **late interaction** to recover token-level matching while still encoding documents offline.

### How ColBERT Computes Token-Level Similarity

A query $q$ of $N$ tokens is encoded into a matrix of $N$ normalized vectors $E_q \in \mathbb{R}^{N \times d}$ (typically projected down to $d = 128$), and each document $d$ of $M$ tokens is encoded offline into $E_d \in \mathbb{R}^{M \times d}$. Relevance is scored with the **MaxSim** operator:

$$
S(q, d) = \sum_{i=1}^{N} \max_{j=1}^{M} \, E_{q, i} E_{d, j}^\top
$$

Here, $E_{q, i}$ is the $i$-th query token vector and $E_{d, j}$ is the $j$-th document token vector. Each query token finds its single closest contextualized token in the document, and those best-match scores are summed. In Python, scoring a candidate document against one query takes just a few lines of matrix multiplication:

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

Because each query token matches independently, rare identifiers, acronyms, or qualifiers align directly with the corresponding tokens in the passage instead of getting diluted by pooling.

### Benchmark Results on MS MARCO and BEIR

Comparing published results across lexical, single-vector, and multi-vector retrieval shows why late interaction generalizes well across domains:

| Model | Representation | MS MARCO Dev (MRR@10) | BEIR Avg (NDCG@10) |
| :--- | :--- | :---: | :---: |
| **BM25** | Sparse lexical | 18.7 | 43.7 |
| **Contriever (MS MARCO)** | Single vector (768d) | 35.8 | 46.6 |
| **ColBERTv2** | Multi-vector (128d/token) | **39.7** | **49.9** |

On zero-shot domain transfer in [BEIR](https://arxiv.org/abs/2104.08663), [ColBERTv2](https://arxiv.org/abs/2112.01488) outperforms both BM25 and strong single-vector bi-encoders like [Contriever](https://arxiv.org/abs/2112.09118) without domain-specific fine-tuning. The same MaxSim mechanism also extends cleanly to visual document pages in [ColPali](https://arxiv.org/abs/2407.01449), where image patches take the place of text tokens.

## Making Multi-Vector Search Practical in Production

Storing 150 to 300 vectors per passage raises an obvious infrastructure concern: keeping raw 128-dimensional 32-bit floats for every token across 10 million passages would require well over 1 TB of memory.

### Residual Compression and PLAID Indexing

[ColBERTv2](https://arxiv.org/abs/2112.01488) addressed the storage footprint with **centroid-based residual compression**. Token embeddings across the corpus are clustered with k-means into a shared set of centroids (cluster centers). Instead of storing full floating-point vectors, each token is stored as the ID of its nearest centroid plus a compact 1-bit or 2-bit quantized offset (residual):

$$
\tilde{v} = C_{c(v)} + \tilde{r}(v)
$$

where $C_{c(v)}$ is the nearest centroid for vector $v$ and $\tilde{r}(v)$ is its quantized residual. This reduces index size by **6x to 10x** with minimal impact on ranking quality. [PLAID](https://arxiv.org/abs/2205.09707) (Santhanam et al., 2022) builds on this representation to prune unlikely passages directly in centroid space before decompressing residuals, bringing CPU query latency down to tens of milliseconds on MS MARCO (a 7x to 45x speedup over earlier ColBERT engines).

### When Multi-Vector Is Actually Worth the Cost

Even with compression, multi-vector indexing requires more storage, memory, and operational tuning than a single-vector index, though modern search engines such as Qdrant, Vespa, and Milvus now provide native multi-vector support. In practice, two deployment patterns work best:

1. **Start with late interaction as a second-stage reranker**: Retrieve the top 100 to 200 passages with hybrid BM25 + single-vector search, then rescore them with MaxSim. You capture much of the accuracy gain without maintaining a full token-level index.
2. **Use full multi-vector retrieval when recall is the bottleneck**: Technical documentation, legal or financial filings, code search, and visually dense PDFs (with ColPali) are cases where single-vector pooling drops relevant evidence before a reranker ever sees it.

## References

1. Vladimir Karpukhin, Barlas Oğuz, Sewon Min, Patrick Lewis, Ledell Wu, Sergey Edunov, Danqi Chen, and Wen-tau Yih (2020). *Dense Passage Retrieval for Open-Domain Question Answering*. EMNLP 2020. [arXiv:2004.04906](https://arxiv.org/abs/2004.04906)
2. Omar Khattab and Matei Zaharia (2020). *ColBERT: Efficient and Effective Passage Search via Contextualized Late Interaction over BERT*. SIGIR 2020. [arXiv:2004.12832](https://arxiv.org/abs/2004.12832)
3. Nandan Thakur, Nils Reimers, Andreas Rücklé, Abhishek Srivastava, and Iryna Gurevych (2021). *BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models*. NeurIPS 2021. [arXiv:2104.08663](https://arxiv.org/abs/2104.08663)
4. Gautier Izacard, Mathilde Caron, Lucas Hosseini, Sebastian Riedel, Piotr Bojanowski, Armand Joulin, and Edouard Grave (2022). *Unsupervised Dense Information Retrieval with Contrastive Learning*. TMLR 2022. [arXiv:2112.09118](https://arxiv.org/abs/2112.09118)
5. Keshav Santhanam, Omar Khattab, Jon Saad-Falcon, Christopher Potts, and Matei Zaharia (2022). *ColBERTv2: Effective and Efficient Retrieval via Lightweight Late Interaction*. NAACL 2022. [arXiv:2112.01488](https://arxiv.org/abs/2112.01488)
6. Keshav Santhanam, Omar Khattab, Christopher Potts, and Matei Zaharia (2022). *PLAID: An Efficient Engine for Late Interaction Retrieval*. CIKM 2022. [arXiv:2205.09707](https://arxiv.org/abs/2205.09707)
7. Manuel Faysse et al. (2024). *ColPali: Efficient Document Retrieval with Vision Language Models*. [arXiv:2407.01449](https://arxiv.org/abs/2407.01449)
