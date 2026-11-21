---
title: "Generative Recommender Systems: Data, Models, and Tasks"
description: "How semantic IDs and autoregressive sequence models are reshaping recommendation beyond classical Two-Tower retrieval and ranking cascades."
date: 2026-10-29
tags: ["recsys", "generative-ai", "transformers"]
math: true
---

For nearly a decade, large-scale recommender systems followed a remarkably stable blueprint popularized by [YouTube's deep neural architecture](https://dl.acm.org/doi/10.1145/2959100.2959190): a fast candidate generator (often a Two-Tower model querying an ANN index) narrows millions of items down to a few hundred, and a heavier ranking model scores those candidates using rich interaction features.

That cascade still runs most of the internet, and for good reason. Over the last few years, however, a distinct paradigm has gained serious momentum: **generative recommendation**, where a sequence model directly generates the identifier of the next item to recommend rather than scoring a fixed candidate pool one item at a time.

## Shifting from Retrieval-and-Rank to Generation

Understanding why generative recommendation is exciting starts with looking at where classical ID-based embeddings hit diminishing returns.

### Limits of Classical Two-Tower Cascades

In a standard Two-Tower setup (like the session-based news models often evaluated on the [MIND](https://msnews.github.io/) dataset), every item $i$ gets an atomic ID embedding stored in a giant lookup table of size $|V| \times d$. Two friction points show up immediately in production:

- **Cold-start fragility**: A brand-new article or product has no historical clicks, so its ID embedding starts as noise unless you maintain complex side-feature fallbacks.
- **Disconnected objectives across stages**: Candidate generation optimizes approximate inner-product recall, while downstream rankers optimize CTR, watch time, or diversity. Gains in stage-1 recall do not always translate cleanly to final slate quality.

### Representing Items as Semantic IDs

The core insight behind modern generative retrieval (starting with [DSI](https://arxiv.org/abs/2202.06991) and adapted to recommendation by Google's [TIGER](https://arxiv.org/abs/2305.05065)) is to replace arbitrary random item IDs with **Semantic IDs**: short, hierarchical tuples of discrete tokens such as `(14, 88, 3, 41)` learned from item content embeddings.

Items that share meaning share prefixes. Two running shoes might map to `(14, 88, 3, 12)` and `(14, 88, 3, 41)`, while a winter jacket maps to `(14, 21, 7, 04)`. Suddenly, a Transformer can generalize across new items purely from their semantic prefix, and vocabulary size drops from tens of millions of raw item IDs to a few hundred codebook tokens.

## Data and Model Architectures

Making a generative recommender work depends less on exotic losses and more on how you tokenize items and structure behavioral sequences.

### RQ-VAE Tokenization and Sequence Formatting

[TIGER](https://arxiv.org/abs/2305.05065) constructs Semantic IDs using a **Residual-Quantized Variational Autoencoder (RQ-VAE)**. Given a dense content embedding $x$ (computed from item title, category, description, or image), the encoder maps $x$ to a latent vector $z$. At each quantization level $l \in \{1, \dots, L\}$, the model picks the closest codeword $e_{c_l}^{(l)}$ from codebook $\mathcal{C}_l$ and passes the residual to the next level:

$$
r_0 = z, \qquad c_l = \arg\min_k \| r_{l-1} - e_k^{(l)} \|_2, \qquad r_l = r_{l-1} - e_{c_l}^{(l)}
$$

A user's interaction history $[i_1, i_2, \dots, i_t]$ becomes a flat token sequence of Semantic IDs, and training reduces to standard next-token cross-entropy prediction over the target item's tuple $(c_1, c_2, \dots, c_L)$.

```python
# Conceptual user sequence formatted with 4-level Semantic IDs
user_history_tokens = [
    "<item>", "c0_14", "c1_88", "c2_03", "c3_12",
    "<item>", "c0_14", "c1_88", "c2_03", "c3_41",
    "<item>", "c0_14", "c1_88", "c2_09", "c3_02",
]
# Autoregressive target: next Semantic ID tuple
target_tokens = ["c0_14", "c1_88", "c2_09", "c3_17"]
```

### TIGER, HSTU, and Unified Sequence Models

Three influential model lines illustrate how quickly this area is evolving:

| Approach | Core Mechanism | Headline Result |
| :--- | :--- | :--- |
| **[P5](https://arxiv.org/abs/2203.13366)** (Geng et al., 2022) | T5-based multi-task prompting across RecSys tasks | Unified rating, sequential, and explanation tasks in one model |
| **[TIGER](https://arxiv.org/abs/2305.05065)** (Rajput et al., 2023) | RQ-VAE Semantic IDs + encoder-decoder Transformer | +29% Recall@5 over SASRec on Amazon Beauty (0.0454 vs. 0.0351) |
| **[HSTU](https://arxiv.org/abs/2402.17152)** (Zhai et al., 2024) | Hierarchical Sequential Transduction Units at Meta | Power-law scaling up to 1.5T parameters; +12.4% online metric lift |

What makes Meta's [HSTU](https://arxiv.org/abs/2402.17152) paper particularly notable is that it reframes **both retrieval and ranking** as sequential transduction over raw, non-stationary user action streams, demonstrating predictable scaling laws similar to LLMs when compute and sequence length increase.

## Core Tasks and Practical Trade-Offs

Because generative recommenders operate over discrete token sequences, they naturally absorb tasks that used to require separate pipelines.

### Next-Item Prediction, Cold Start, and Controllable Discovery

1. **Sequential retrieval**: Beam search over Semantic IDs directly produces a top-$K$ candidate list without maintaining an external ANN index.
2. **Cold-start generalization**: New items immediately receive valid Semantic IDs from their text or multimodal metadata, inheriting behavioral patterns from neighbors sharing the same prefix.
3. **Steerable & conversational recommendation**: Conditioning generation on a natural-language constraint (such as *"shorter technical articles"* or *"similar style, lower price"*) fits cleanly into the same decoder interface.

### Latency, Hallucinated IDs, and Evaluation Metrics

Shipping generative recommenders in production still involves real engineering constraints:

- **Constrained decoding is mandatory**: Left unconstrained, a decoder can emit a tuple `(14, 88, 9, 99)` that maps to no valid item in your catalog. A prefix trie (FM-index or compact radix tree) restricts valid next tokens at every step so 100% of beams resolve to real items.
- **Decoding latency vs. ANN lookup**: Running beam search with $B = 20$ over 4 token steps is heavier than a single HNSW query. Distilling thin decoders, caching user prefixes, and batching aggressively are usually required to stay within a 30 ms retrieval budget.
- **Codebook collapse**: During RQ-VAE training, unused codewords can collapse onto a handful of buckets unless you initialize with k-means and track codebook utilization carefully.

Generative models will not erase Two-Tower retrieval overnight, especially where ultra-low latency and simple infrastructure win. Still, as catalogs grow more multimodal and user sessions grow longer, treating recommendation as sequence modeling over structured semantic tokens is one of the cleanest unifying ideas the field has seen in years.

## References

1. Shashank Rajput et al. (2023). *Recommender Systems with Generative Retrieval (TIGER)*. NeurIPS 2023. [arXiv:2305.05065](https://arxiv.org/abs/2305.05065)
2. Jiaqi Zhai et al. (2024). *Actions Speak Louder than Words: Trillion-Parameter Sequential Transducers for Generative Recommendations (HSTU)*. ICML 2024. [arXiv:2402.17152](https://arxiv.org/abs/2402.17152)
3. Shijie Geng, Shuchang Liu, Zuohui Fu, Yingqiang Ge, and Yongfeng Zhang (2022). *Recommendation as Language Processing (RLP): A Unified Pretrain, Personalized Prompt & Predict Paradigm (P5)*. RecSys 2022. [arXiv:2203.13366](https://arxiv.org/abs/2203.13366)
4. Paul Covington, Jay Adams, and Emre Sargin (2016). *Deep Neural Networks for YouTube Recommendations*. RecSys 2016. [ACM DL](https://dl.acm.org/doi/10.1145/2959100.2959190)
5. Fangzhao Wu et al. (2020). *MIND: A Large-scale Dataset for News Recommendation*. ACL 2020. [ACL Anthology](https://aclanthology.org/2020.acl-main.331/)
