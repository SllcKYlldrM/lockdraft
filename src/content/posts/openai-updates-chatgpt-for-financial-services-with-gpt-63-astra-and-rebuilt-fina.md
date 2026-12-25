---
title: >-
  OpenAI Updates ChatGPT for Financial Services with GPT-6.3 Astra and Rebuilt
  Financial Search
published: 2026-12-25T15:47:51.649Z
draft: false
description: >-
  OpenAI updated ChatGPT for Financial Services with GPT-6.3 Astra, custom
  search indexing, Office add-ins, and data from LSEG and Grata.
image: >-
  /images/posts/openai-updates-chatgpt-for-financial-services-with-gpt-63-astra-and-rebuilt-fina.jpg
tags:
  - OpenAI
  - ai-news
  - model-release
category: AI News
author: LockDraft
sourceLink: 'https://openai.com/index/chatgpt-financial-services-updates'
---

## What changed

OpenAI has released a major update to ChatGPT for Financial Services, incorporating the newly launched GPT-6.3 Astra model alongside a rebuilt financial search index and broader corporate datasets.

Key additions and technical details include:

- **Model and Benchmark Performance:** OpenAI evaluated GPT-6.3 Astra on 56 internal investment banking tasks designed to test reasoning across financial filings. The model scored an average of 50.9%, compared to 46.8% for Claude Fable 5.2, at roughly 70% lower cost per task. On external evaluations—FrontierFinance and Vals AI’s Finance Agent v2.1—GPT-6.3 Astra scored higher using the new index across all five tested reasoning effort levels.
- **Rebuilt Financial Search Index:** Built on the infrastructure behind ChatGPT web search, the new search index pre-processes and summarizes lengthy financial filings, earnings call transcripts, and investor presentations before user queries are run. This design helps the model trace scattered details, such as debt refinancing disclosures hidden in quarterly report footnotes.
- **Workflow Tools:**
  - **Company Screeners:** Filter publicly traded companies using operational metrics (e.g., software companies with >10% revenue growth and positive operating margins) and generate cited explanations of performance drivers.
  - **Email with ChatGPT:** Forward original and revised term sheets via email to receive automated, side-by-side comparisons of interest rates, fees, and borrowing limits.
  - **Earnings Calls & Live Events:** Jump directly from lines in earnings transcripts to the exact timestamped segment in the underlying audio recording.
  - **Updated Office Add-Ins:** Microsoft Excel, Word, and PowerPoint add-ins now share conversation history, account memory, skills, plugins, and suggested prompts across apps.
- **New Datasets & Security Connections:**
  - Added consensus estimates from LSEG I/B/E/S and private company profiles, ownership structures, and revenue estimates from Grata Intelligence (joining existing providers like Daloopa, PitchBook Data Essential Feed, LSEG News, Quartr, Crunchbase, Nasdaq, FMP, and Fiscal.ai).
  - Added a Model Context Protocol (MCP) connection to Datasite, allowing authorized deal teams to query virtual data room documents while maintaining Datasite's native access permissions.
  - Planned SSO plugin integrations with S&P Global, MSCI, and Moody's to let teams bring existing corporate subscriptions into ChatGPT.
- **Deployment and Governance:** Enterprise administrators can enforce role-based action controls, set data retention policies, separate workspaces to maintain information barriers, and export workspace logs to compliance audit systems. For local desktop application workflows, ChatGPT Work can route requests directly to Amazon Bedrock using existing AWS permissions. Developers building custom applications can access OpenAI models through Microsoft Foundry on Azure and Google Cloud.

## Why it matters

Financial analysis depends heavily on context that reported top-line figures can obscure. A headline showing double-digit revenue growth may hide the impact of a recent acquisition, or an annual report showing near-term debt maturity may be superseded by refinancing disclosed months later in a footnote. Standard web retrieval often misses these connections across separate documents.

By running a dedicated indexing process before queries execute, the updated engine aims to improve multi-document synthesis. Integrating this retrieval capability into familiar enterprise environments—such as Excel sidebars or Datasite MCP connections—moves the interface closer to where analysts conduct modeling work.

For enterprise technical teams evaluating AI platforms, the addition of dedicated cloud deployment paths via Microsoft Foundry on Azure, Google Cloud, and Amazon Bedrock provides options for maintaining corporate data boundaries. Teams comparing underlying foundation models for analytical pipelines can review our guide on [architecting with Claude](/posts/architecting-with-claude-an-in-depth-developers-guide-to-anthropics-api-surface/) to evaluate how alternative API surfaces handle structured data retrieval and enterprise integrations.

## What to do next

- **Existing ChatGPT Enterprise Customers:** Eligible financial institutions can request access to ChatGPT for Financial Services directly through their OpenAI account team.
- **Workspace Administrators:** Configure role-based permissions, set data retention schedules, set up isolated workspaces for separate deal teams, and upload standard Excel and PowerPoint templates for firm-wide deployment.
- **Financial Analysts:** Install the updated Office add-ins to maintain research context between web research in ChatGPT and valuation modeling in Excel.
- **IT and Security Teams:** Verify data boundary requirements and review deployment routes—whether using native encrypted storage, local desktop routing via Amazon Bedrock, or enterprise endpoints on Microsoft Foundry on Azure or Google Cloud.

*Limitations & Caveats:* Performance scores cited in this announcement—including the 50.9% mark on investment banking tasks and benchmark results on FrontierFinance—are vendor-reported figures from OpenAI public documentation. Model outputs across long filings can still contain errors or missing context; financial teams must independently audit all cited sources, footnotes, and calculations prior to executing transactions or publishing research.

## Sources

- [OpenAI: The new ChatGPT for Financial Services gets smarter with GPT-6.3 Astra](https://openai.com/index/chatgpt-financial-services-updates)
