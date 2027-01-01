---
title: Hugging Face Standardizes Agent Data Access with ARD 1.0 and Banyan
published: 2027-01-01T16:40:57.748Z
draft: false
description: >-
  Agentic Resource Discovery 1.0 and Banyan provide open protocol search across
  125000 public data variables via Model Context Protocol.
image: >-
  /images/posts/hugging-face-standardizes-agent-data-access-with-ard-10-and-banyan.jpg
tags:
  - Open Source LLMs
  - ai-news
  - open-source-llms
  - tool-update
category: AI News
author: LockDraft
sourceLink: 'https://huggingface.co/blog/agentic-resource-discovery'
---

## What changed

Hugging Face has finalized version 1.0 of Agentic Resource Discovery (ARD), alongside the Open Knowledge Format (OKF) and Banyan—an open discovery service indexing over 125,000 public statistical and financial variables.

First introduced in June, ARD was designed to help autonomous agents search for Model Context Protocol (MCP) tools, Agent Skills, and Hugging Face Spaces dynamically at runtime rather than relying on hardcoded API logic or stuffed context windows. The ARD 1.0 specification standardizes three technical elements:

- **Standard AI Catalog Schema (`/.well-known/ai-catalog.json`):** Establishes a uniform registry entry format using `urn:air` identifiers, semantic versioning, and `trustManifests` for provenance and compliance verification.
- **JSON-LD Extension Vocabularies (`@context`):** Enables domain-specific metadata—such as `okf:*` parameters for macroeconomic indicators and corporate balance sheets—to be indexed without altering the core envelope.
- **Federated Search (`POST /search`):** Standardizes an HTTP search endpoint allowing registries to federate queries upstream across public and private catalogs while maintaining credential boundaries and source attribution.

Alongside ARD 1.0, the Open Knowledge Format (OKF) provides structured Markdown and YAML frontmatter describing datasets. Instead of copying underlying raw tables into vector stores, OKF describes what a variable measures, its units, URL templates, and querying rules. 

Banyan implements both standards across datasets from public institutions including the US Securities and Exchange Commission (SEC EDGAR), the World Bank, Eurostat, and the US Census Bureau. Hugging Face hosts a free Banyan search endpoint at `https://huggingface-banyan-search.hf.space/mcp` running on a CPU Space. The service uses the `BAAI/bge-small-en-v1.5` model over in-memory float16 vector embeddings to handle search requests without requiring API keys.

## Why it matters

Traditional retrieval-augmented generation (RAG) relies on chunking static document passages into vector databases or forcing developers to maintain custom API integrations. Banyan shifts RAG to data discovery: an agent queries Banyan to retrieve lightweight OKF variable cards and query templates, then calls the original publisher's REST endpoint directly for live numbers.

In Hugging Face's testing across 18 multi-step public data questions (evaluated over 5 runs per model and 720 total attempts), equipping agents with ARD-driven discovery yielded significant operational gains:

- **Faster Execution:** Average wall-clock task completion time dropped by 65%, from 130.8 seconds down to 45.9 seconds.
- **Lower Token Overhead:** Uncached context and output tokens decreased by 56% (from 41.2k to 18.3k tokens), while cumulative turn-by-turn input tokens dropped by 83%.
- **Reduced Cost:** Total average inference expenses decreased by 50% (from 4.30¢ to 2.15¢ per task, inclusive of discovery search inference).

For developers structuring complex autonomous workflows—whether managing prompt architectures using commercial model endpoints ([Architecting with Claude](/posts/architecting-with-claude-an-in-depth-developers-guide-to-anthropics-api-surface/)) or executing pipelines on open-weight models—this setup prevents context windows from filling with redundant API documentation.

### Limitations & Implementation Considerations

- **Live API Dependencies:** Banyan supplies metadata cards and structural query templates, not pre-parsed numbers. Agents must independently make HTTP calls to third-party APIs (such as `data.sec.gov` or `api.worldbank.org`) and handle live payload parsing.
- **Schema Constraints & Caveats:** Publisher-specific requirements remain necessary. For instance, querying SEC EDGAR concepts requires zero-padding Central Index Key (`cik`) strings to 10 digits and filtering non-calendar fiscal years by evaluating duration-based 10-K or 20-F filings rather than relying solely on quarterly frame tags.
- **Local File Sync Limits:** Syncing raw OKF Markdown repositories directly to local disk works for basic single-machine coding agents, but fails to scale across remote clients, mobile environments, or browser-based MCP clients lacking filesystem access.

## What to do next

- **Connect an MCP Client:** Point any compatible MCP host to `https://huggingface-banyan-search.hf.space/mcp` to test data discovery without configuring API credentials.
- **Implement Dataset Search:** Give agents access to Banyan's `search_datasets` tool so they can locate indicator codes (such as World Bank GDP tables or SEC R&D expense tags) dynamically during multi-step reasoning.
- **Publish Private Catalogs:** Deploy `ai-catalog.json` descriptors alongside internal databases to federate private enterprise catalogs with public ARD endpoints under unified access controls.

## Sources

- [Hugging Face Blog: Agentic Resource Discovery 1.0 and Banyan](https://huggingface.co/blog/agentic-resource-discovery)
