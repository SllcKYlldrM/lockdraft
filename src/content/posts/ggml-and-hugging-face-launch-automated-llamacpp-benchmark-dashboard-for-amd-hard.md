---
title: >-
  GGML and Hugging Face Launch Automated llama.cpp Benchmark Dashboard for AMD
  Hardware
published: 2026-11-29T01:42:11.765Z
draft: false
description: >-
  Track prompt processing and text generation speeds across AMD Radeon hardware,
  llama.cpp builds, and GGUF quantizations on Hugging Face.
tags:
  - open-source-llms
  - ai-news
  - tool-update
category: AI News
author: LockDraft
sourceLink: 'https://huggingface.co/blog/ggml-org/llamacpp-amd-bench'
image: >-
  /images/posts/ggml-and-hugging-face-launch-automated-llamacpp-benchmark-dashboard-for-amd-hard.jpg
---

## What changed

Hugging Face and GGML have launched an automated benchmark dashboard designed to monitor `llama.cpp` inference performance across AMD Ryzen and Radeon hardware. The testing workflow runs weekly against prebuilt binaries distributed via `llama-install.sh`, the underlying installer behind `llama.app`.

The benchmark target suite currently covers two specific AMD chip architectures: the Radeon 8060S (`gfx1151`) and the Radeon AI Pro R9700S (`gfx1201`). Automated test jobs execute using the native `llama-bench` tool, running 10 repetitions per hardware configuration both with Flash Attention enabled and disabled.

The dashboard evaluates performance using two core standard workloads measured in mean throughput (`avg_ts`) in tokens per second, starting at context depth zero (`n_depth=0`):

* **PP512 (Prompt Processing)**: Ingests 512 input tokens without text generation to measure prompt evaluation speed.
* **TG128 (Text Generation)**: Generates 128 output tokens without pre-existing context to measure generation speed.

In addition to point-in-time metrics, the dashboard offers historical tracking across recorded `llama.cpp` builds and a context scaling module that charts how token generation throughput changes as context length increases. The benchmarked model portfolio covers dense and mixture-of-experts (MoE) architectures, including Qwen, Gemma, Inkling 2 Mini, gpt-oss, and LFM models. Formats range from GGUF quantizations like `Q4_K_M` and `Q8_0` to unquantized `BF16` and `F16` precisions. All raw execution outputs are written to the public Hugging Face Storage Bucket `ggml-org/install.sh-benches-data` as `<build>/<hardware>/<model>/<quant>.jsonl` and `<quant>-tg.jsonl` files.

## Why it matters

Local LLM execution speed changes frequently as core inference kernels, memory management strategies, and quantization algorithms evolve in `llama.cpp`. Without centralized regression tracking, developers evaluating local hardware must continuously compile binaries and execute manual benchmarks.

By providing consistent weekly runs across specific AMD hardware targets, the dashboard lets engineers isolate software regressions, verify driver improvements, and compare memory precision trade-offs before updating local deployment stacks. While teams evaluating specialized open-weights models like [Ai2's AstaBrief 8B](/posts/ai2-open-sources-astabrief-8b-for-fast-scientific-report-generation/) focus on task performance, runtime efficiency on developer machines depends directly on these low-level build and hardware interactions.

## What to do next

* **Inspect the dashboard**: Open the Hugging Face space to compare `PP512` and `TG128` throughput across the `gfx1151` and `gfx1201` targets.
* **Analyze raw benchmark outputs**: Download `.jsonl` raw data files directly from the `ggml-org/install.sh-benches-data` storage bucket to run custom performance analyses or inspect build-over-build trends.
* **Replicate locally**: Run `llama-bench` on local hardware using matching parameters (`n_depth=0`, 10 repetitions, toggling Flash Attention) to evaluate local setups against the published AMD benchmarks.

## Limitations

The dashboard currently restricts automated runs to two specific AMD hardware configurations (Radeon 8060S `gfx1151` and Radeon AI Pro R9700S `gfx1201`). Developers working with older ROCm setup target IDs or alternative integrated AMD graphics will still need to run manual `llama-bench` tests to establish matching local baselines.

## Sources

* [Hugging Face Blog: Introducing the llama.cpp benchmark dashboard for AMD Ryzen and Radeon](https://huggingface.co/blog/ggml-org/llamacpp-amd-bench)
