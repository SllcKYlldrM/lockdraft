---
title: OpenAI Releases GPT-Live-1.2 with Full-Duplex Video and Mobile Screen Sharing
published: 2026-12-22T15:52:27.896Z
draft: false
description: >-
  OpenAI debuts GPT-Live-1.2, bringing real-time visual perception, mobile
  screen sharing, new API controls, and expanded voices to ChatGPT and
  developers.
image: >-
  /images/posts/openai-releases-gpt-live-12-with-full-duplex-video-and-mobile-screen-sharing.jpg
tags:
  - OpenAI
  - API
  - ai-news
  - model-release
category: AI News
author: LockDraft
sourceLink: 'https://openai.com/index/introducing-gpt-live-1-2'
---

## What changed

OpenAI has launched **GPT-Live-1.2**, extending its real-time conversational architecture to process audio, speech, and live visual inputs simultaneously. Building on the full-duplex audio framework introduced in GPT-Live-1, the updated model continuously streams speech and incoming video frames from a device camera or screen share while determining when to respond directly or delegate complex reasoning steps to OpenAI's frontier models.

Key updates across ChatGPT and the OpenAI API include:

* **Tier Availability**: GPT-Live-1.2 is now the default voice model for ChatGPT Plus, Pro, Business, and Enterprise subscribers on iOS and Android. It also powers voice interaction inside Codex and audio calls within dot. Users on Free and Go accounts receive **GPT-Live-1.2 Quip**, an accessible variant offering improved instruction following and audio perception over GPT-Live-1.1.
* **Mobile Screen Sharing & Camera Modes**: Mobile users can activate live video by tapping the camera icon during a voice session or select "Share screen" from the `+` menu to talk through apps, settings, or documents displayed on their device.
* **Expanded Voice Libraries**: ChatGPT receives 15 new voices spanning English (UK, India, Australia, Ireland), Egyptian Arabic, Mandarin Chinese, Spanish (Spain), and Turkish, bringing the total in-app selection to 41 voices across 11 languages. For developers using the OpenAI API, 10 new voices were added across Turkish, Mandarin, Spanish, Korean, Egyptian Arabic, and Indian English, expanding the API library to 40 voices.
* **API Parameters**: Developers gain access to full-duplex video capabilities in the OpenAI API along with a new `speech_eagerness` parameter, which controls how rapidly the model interrupts or responds to user pauses.
* **Evaluations & Safety Training**: OpenAI reported that GPT-Live-1.2 tied or outperformed evaluated models on 4 out of 5 video benchmarks and finished highest on 4 out of 5 audio benchmarks. Safety updates include specialized video-input training to evaluate visual risks, alongside expanded audio evaluations covering sensitive discussions and interactions with teenage users.

## Why it matters

Traditional multimodal workflows require users to capture a static image, attach it to a text prompt, and wait for an asynchronous inference cycle. Full-duplex video alters this dynamic by turning interaction into an ongoing, low-latency stream. The model can offer proactive spoken observations while a user is actively performing a physical task—such as adjusting posture during physical exercise, fixing hardware, or interpreting foreign street signs while walking.

Screen sharing extends this proactive assistance directly into digital interfaces. Rather than taking manual screenshots of complex software settings or unfamiliar digital forms, users can talk through an active application step by step.

For software engineers building custom voice experiences—a topic frequently explored when analyzing API architectures such as [Architecting with Claude: An In-Depth Developer's Guide to Anthropic's API Surface](/posts/architecting-with-claude-an-in-depth-developers-guide-to-anthropics-api-surface/)—the addition of full-duplex video in the OpenAI API allows agents to observe user actions in real time. For instance, a customer support agent can visually verify router cable placement, while `speech_eagerness` configuration allows teams to fine-tune whether an assistant responds immediately or gives the user space to finish speaking.

The update also highlights significant utility in accessibility. Specialized integrations like **Be My Eyes** leverage GPT-Live-1.2 to give blind and low-vision users real-time verbal descriptions of visual environments, makeup application, or incoming transportation, while tools like **Skydive** leverage real-time voice controls to help individuals with limited mobility operate desktop interfaces.

## What to do next

* **In ChatGPT Mobile**: Open a voice session on iOS or Android. Tap the camera icon in the top right to enable live visual feedback, or tap the `+` menu and choose "Share screen" to walk through mobile documents or application settings.
* **In the OpenAI API**: Integrate the full-duplex video endpoint into your voice application stack. Experiment with the `speech_eagerness` parameter—increasing it for fast-paced back-and-forth Q&A, or lowering it when users need longer pauses between instructions.

### Limitations & Privacy Considerations
Real-time camera streaming requires active data transmission and processing. OpenAI notes that camera capture is opt-in and only operates when live video mode is manually triggered by the user. When implementing screen sharing or visual video feeds, creators and developers should avoid pointing cameras at unencrypted passwords, financial identification numbers, or confidential physical documentation.

## Sources
* [OpenAI GPT-Live-1.2 Announcement](https://openai.com/index/introducing-gpt-live-1-2)
