---
title: >-
  OpenAI Releases Skydive: Real-Time macOS Desktop Control Powered by GPT-6.1
  Terra
published: 2026-12-16T03:43:15.225Z
draft: false
description: >-
  OpenAI unveils Skydive, a real-time computer use interface in the ChatGPT
  macOS app driven by GPT-6.1 Terra with live video and audio streaming.
image: >-
  /images/posts/openai-releases-skydive-real-time-macos-desktop-control-powered-by-gpt-61-terra.jpg
tags:
  - OpenAI
  - GPT-6
  - AI Agents
  - ai-news
  - model-release
category: AI News
author: LockDraft
sourceLink: 'https://openai.com/index/meet-skydive'
---

## What changed

OpenAI has announced **Skydive**, a desktop control interface for the ChatGPT macOS application that lets users operate their computers using voice or text prompts. Powered by the GPT-6 model family (specifically GPT-6.1 Terra), Skydive processes actions in real time by streaming a continuous video feed of the desktop along with direct audio token streaming, replacing the periodic screenshot loops used in previous computer-use implementations.

Skydive introduces several technical and UI capabilities:

- **Continuous Streaming Architecture:** Rather than taking isolated screenshots after every step, Skydive feeds continuous desktop video and direct microphone audio tokens straight into the model, giving the system awareness of screen movement and time.
- **Visual Overlays and Annotations:** The interface can draw graphics, highlight UI elements, and display text directly on top of desktop apps—such as circling specific tools in photo editing software—with customizable text and background colors.
- **Execution Speed Modes:** ChatGPT Pro 500 subscribers can choose between *Default* and *Fastest* speed modes. Response times are 17× faster on Default and 26× faster on Fastest compared to the previous computer-use implementation running GPT-6.1 Terra on the Fast tier.
- **OSWorld 2.1 Benchmark Results:** On the OSWorld 2.1 desktop benchmark, Skydive reduced average task completion time from 11 minutes down to approximately 2 minutes (over 5× faster) with accuracy comparable to prior iterations. (The reported median human time on OSWorld 2.1 is 1.6 hours).
- **Plan Usage Allowances:** Skydive draws from existing ChatGPT and Codex usage limits. Complete weekly allowances dedicated solely to Skydive equate to:
  - **Pro 100:** 5 hours per week
  - **Pro 200:** 10 hours per week
  - **Pro 500 (Default):** 25 hours per week
  - **Pro 500 (Fastest):** 2.7 hours per week
  - **Business Premium:** 5 hours per week

Skydive is rolling out in the ChatGPT desktop app for macOS to Pro subscribers outside the European Economic Area, Switzerland, and the United Kingdom, and to Business Premium subscribers globally. OpenAI reported that Windows support and availability for European Pro subscribers are planned for future releases.

## Why it matters

Previous AI desktop agents operated in slow screenshot-and-action loops. By shifting to real-time video feeds and direct audio token ingestion, Skydive reduces latency while introducing low-level interaction safety features:

- **Immediate Human Override:** Physical mouse movements automatically take precedence over agent actions. Users can instantly halt execution by moving the mouse, pressing the Escape key twice, clicking the on-screen stop button, or using the session keyboard shortcut.
- **Real-Time Safeguards:** Safety software screens proposed actions in real time before execution. For sensitive actions—such as sending messages or permanently deleting files—the agent pauses for a multi-second review window to request explicit user confirmation.
- **Privacy Specifications:** OpenAI states that screen video, desktop images, and microphone audio streams are not saved or retained. The platform retains text prompts/transcripts, a text-based screen summary, and action records only when a safety check flags a potential concern.

As desktop agent capabilities evolve alongside broader multimodal models like [Qwen4-35B-A3B](/posts/alibaba-releases-qwen4-35b-a3b-open-apache-20-multimodal-moe-with-1m-context-win/) and structured developer integrations discussed in [Architecting with Claude](/posts/architecting-with-claude-an-in-depth-developers-guide-to-anthropics-api-surface/), Skydive shows how continuous streaming inputs enable direct, real-time operating system control.

### Limitations

Skydive remains subject to external system speed limitations, including web page load times, application rendering speeds, and third-party software rate limits. Additionally, regional availability excludes Pro users in the EEA, UK, and Switzerland at launch, and Windows desktop support is not yet available.

## What to do next

1. **Update ChatGPT Desktop:** Ensure the macOS ChatGPT desktop client is updated to the latest build.
2. **Start a Session:** Click the Skydive icon in the bottom-left corner of the app (next to your profile icon), select the dock icon, or trigger the dedicated keyboard shortcut.
3. **Set Operational Preferences:** Adjust the cursor speed slider in settings depending on whether you prefer slow tracking for monitoring or maximum operational speed.
4. **Monitor Allowance:** Keep track of your tier’s weekly hourly limit (e.g., 5 hours/week for Pro 100 or Business Premium, up to 25 hours/week on Default for Pro 500).

## Sources

- [OpenAI Announcement](https://openai.com/index/meet-skydive)
