---
title: >-
  Ollama v0.40.26 Speeds Up Claude Code Prompt Caching and Fixes Tool-Calling
  Errors
published: 2026-12-29T16:32:38.882Z
draft: false
description: >-
  Ollama v0.40.26 brings prompt cache retention for Claude Code on MLX, OpenAI
  API fixes, and Muse Glimmer tool-calling updates.
image: >-
  /images/posts/ollama-v04026-speeds-up-claude-code-prompt-caching-and-fixes-tool-calling-errors.jpg
tags:
  - Ollama
  - Developer Tools
  - ai-news
  - open-source-llms
  - tool-update
category: AI News
author: LockDraft
sourceLink: 'https://github.com/ollama/ollama/releases/tag/v0.40.26'
---

## What changed

Ollama released version `v0.40.26`, focusing on stability improvements for tool calling, local developer tool integration, and endpoint bug fixes. Based on the public release documentation, the update includes the following changes:

* **Enhanced Muse Glimmer tool calling:** Increased execution reliability when using tool calling with Muse Glimmer 1.0 and Muse Glimmer 1.5 (#20728, #20855).
* **Faster Claude Code workflow on MLX:** The MLX backend runner now retains the prompt cache even when a client modifies a reply prior to sending it back to the model, reducing response latency (#20855).
* **Optimized response streaming:** Accelerated text streaming throughput for long outputs when using the OpenAI-compatible Responses API (#20733).
* **API tool argument bug fix:** The `/v1/chat/completions` endpoint no longer returns an error if a preceding tool call in the context window had empty arguments (#20595).
* **macOS setup fix:** Resolved an installation script failure on macOS systems where the installer would fail to launch Ollama (#16640, contributed by @BeauDevCode).
* **Updated cloud documentation:** Added clearer guidance regarding authentication methods for cloud models (#20763).

## Why it matters

For solo developers and small teams running local LLM pipelines, small API discrepancies can break multi-turn agent execution. The fix for `/v1/chat/completions` prevents pipeline crashes when function-calling steps generate empty argument payloads.

Additionally, developers using terminal-based assistant frameworks like Claude Code on Apple Silicon (via the MLX runner) benefit from persistent prompt caching. Retaining the cache when adjusting prior turns avoids full re-prefill penalties, keeping local coding loops fast. Developers building integrations around Anthropic or OpenAI API schemas can explore similar architecture considerations in our guide to [Architecting with Claude](/posts/architecting-with-claude-an-in-depth-developers-guide-to-anthropics-api-surface/).

## What to do next

* **Update your installation:** Upgrade your local Ollama binary to `v0.40.26` to pick up the API streaming and tool-calling fixes.
* **Retry macOS setup:** If you previously encountered launch issues with the macOS installation script, run the updated installer script.
* **Check authentication docs:** Review the updated documentation if your workflow relies on cloud model registries requiring authentication.

*Note: This report is a documentation-based review derived from official release notes; LockDraft has not executed independent performance benchmarks on the streaming or prompt-caching changes in this point release.*

## Sources
* [Ollama v0.40.26 Release Notes](https://github.com/ollama/ollama/releases/tag/v0.40.26)
