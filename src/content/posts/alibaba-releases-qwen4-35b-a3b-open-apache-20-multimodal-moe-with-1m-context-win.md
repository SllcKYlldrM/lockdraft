---
title: >-
  Alibaba Releases Qwen4-35B-A3B: Open Apache 2.0 Multimodal MoE with 1M Context
  Window
published: 2026-12-08T20:23:34.874Z
draft: false
description: >-
  Alibaba releases Qwen4-35B-A3B, an open Apache 2.0 multimodal MoE model with a
  1M token context window and 3.8B active parameters per token.
image: >-
  /images/posts/alibaba-releases-qwen4-35b-a3b-open-apache-20-multimodal-moe-with-1m-context-win.jpg
tags:
  - Open Source
  - ai-news
  - open-source-llms
  - model-release
category: AI News
author: LockDraft
sourceLink: 'https://huggingface.co/blog/qwen4'
---

## What changed

Alibaba’s Qwen team, in collaboration with Hugging Face, has officially released **Qwen4-35B-A3B** under an open-source Apache-2.0 license. The release transitions the hybrid architecture previewed in Qwen3.8-Flash-Next into a full production model.

Qwen4-35B-A3B is a natively multimodal Mixture-of-Experts (MoE) model capable of accepting text, image, and video inputs while generating text outputs across a native 1-million-token context window.

Key architectural and operational specifications from the release documentation include:

*   **Parameter Breakdown:** The model features approximately 35B main parameters with roughly 3.8B active parameters routed per token across 256 total experts (selecting eight routed experts plus one shared expert per block). It incorporates an additional ~20.5B Per-Layer N-gram Embedding (PLE) parameters, bringing the model's total parameter count to roughly 56B.
*   **Decoder Structure:** The text decoder repeats a four-layer block ten times. The first three layers in each block use Gated DeltaNet to update a fixed-size internal memory per token. The fourth layer employs Qwen Sparse Attention (QSA), grouping context tokens into four-token blocks and indexing up to 512 groups (up to 2,048 tokens total) for selective lookback.
*   **Per-Layer Embeddings (PLE):** Located inside the second decoder layer, the 20.5B-parameter PLE component evaluates 16 lookups per token (8 looking back across two tokens, and 8 across three tokens) before processing through short convolutions to capture local patterns.
*   **Multimodal Input Processing:** Images are ingested using a vision transformer that processes 16×16 patches merged into 2×2 spatial groups. For video, input is sampled at 2 frames per second (fps) and paired into consecutive frames, allowing full internal cross-patch attention within each frame pair.
*   **Inference Controls:** Supports an explicit `reasoning_effort` parameter with four options: `"xhigh"`, `"high"`, `"low"`, and `"off"` (defaulting to `"high"`).
*   **Ecosystem Integrations:** Ships with day-zero support across Hugging Face `transformers`, `llama.cpp`, `Llama App`, `vLLM`, `SGLang`, `MLX`, `TRL`, Inference Providers, and Hugging Face Inference Endpoints. Checkpoints are published in BF16, FP8, OMLX, and quantized GGUF formats.

## Why it matters

The release of Qwen4-35B-A3B provides open-weights access to a large-context, multimodal architecture without requiring reliance on proprietary, closed-source APIs. While teams building API-based applications frequently audit token overhead and execution costs—as examined in our coverage of [Claude Code background agent token consumption](/posts/claude-code-background-agent-summaries-burn-up-to-20percent-of-token-budgets/)—open-weight models shift performance trade-offs to local or dedicated cloud infrastructure.

By activating only ~3.8B parameters per token out of a 56B total parameter architecture, Qwen4-35B-A3B aims to lower token generation latency while matching or exceeding the performance benchmark figures of larger models like Qwen 3.8 Flash Next. Furthermore, native multi-frame video and image processing within a 1M-token context expands open options for automated video understanding and visual document extraction. This follows a growing movement toward efficient, specialized open architectures, similar to targeted tools like [Ai2's open-source AstaBrief 8B](/posts/ai2-open-sources-astabrief-8b-for-fast-scientific-report-generation/).

## What to do next

Engineers and creators can deploy Qwen4-35B-A3B through Python pipelines or local inference engines:

1.  **Hugging Face Transformers Setup:** Load the model using `AutoModelForMultimodalLM` and `AutoProcessor` with the `Qwen/Qwen4-35B-A3B` repository ID. You can set `reasoning_effort` inside `apply_chat_template` to adjust inference compute dynamically per prompt.
2.  **Local Runtimes:** Deploy quantized GGUF or OMLX builds locally via `llama.cpp` or Apple Silicon MLX environments, taking advantage of Multi-Token Prediction (MTP) drafters for accelerated output.
3.  **Video Processing Dependencies:** If processing video feeds, ensure your deployment environment includes `torchcodec` and system-level `ffmpeg` libraries.

### Limitations and Caveats

*   **VRAM Requirements:** While per-token active compute is light (~3.8B parameters), loading the complete ~56B parameter model—which includes the 20.5B PLE table—requires significant memory overhead, even when running quantized GGUF or FP8 variants.
*   **System Dependencies:** Processing video media introduces external system dependencies (`ffmpeg` and `torchcodec`), which must be configured separately in containerized or headless environments.

## Sources

* [Hugging Face Blog: Welcome Qwen 4: Cutting-edge intelligence on-device](https://huggingface.co/blog/qwen4)
