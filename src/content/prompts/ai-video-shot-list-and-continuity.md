---
title: "Plan an AI Video with Shot Prompts and Visual Continuity"
description: "Break a video concept into short, consistent shots ready for an AI video workflow."
published: 2026-11-30T08:05:00.000Z
draft: false
category: video-production
models: [GPT, Gemini, Claude]
tags: [ai-video, shot-list, storyboard, continuity]
difficulty: intermediate
prompt: |
  Act as a film director, storyboard artist, and AI video-production planner.

  VIDEO CONCEPT
  {{video_concept}}

  TARGET AUDIENCE AND PURPOSE
  {{audience_and_purpose}}

  TARGET LENGTH
  {{target_duration}}

  VISUAL STYLE
  {{visual_style}}

  MAIN CHARACTER / PRODUCT / OBJECT
  {{subject_reference}}

  TARGET VIDEO FORMAT
  {{aspect_ratio_and_platform}}

  Turn this concept into a practical AI video production plan. Do not assume one model can create the complete finished film.

  Deliver:
  1. A one-sentence creative direction and a clear beginning, middle, and ending.
  2. A continuity sheet describing the character/product appearance, clothing, proportions, environment, palette, lighting, and recurring props. Keep these details identical across shots unless a deliberate change is specified.
  3. A numbered shot list. For every shot include its purpose, approximate duration, framing, camera position, camera movement, subject action, background action, lighting, and transition.
  4. A separate copy-ready generation prompt for each shot. Keep each shot focused on one main action and avoid complicated simultaneous movement.
  5. A negative/avoid list covering identity drift, changing wardrobe, morphing objects, flicker, warped hands, unwanted text, logos, and inconsistent backgrounds.
  6. A post-production checklist for sound, music rights, subtitles, pacing, color, and final export.

  State which details must be repeated in every shot prompt to preserve continuity. Do not invent controls or capabilities for a specific video model. If the selected tool is unknown, keep instructions model-agnostic.

  If the concept or subject reference is too vague, ask up to three questions before writing the shot prompts.
---
## When to use this

Use this when you want to create a promotional clip, short narrative, product video, or YouTube visual sequence with AI video tools. The shot-by-shot output is more controllable than asking a model to create a complete film in one prompt.

## Tips

- Keep the action in each shot simple; complex multi-action prompts often create inconsistent motion.
- Save the continuity sheet and reuse it in every generation session.
- Generate a few seconds at a time, review the result, and revise the next shot based on what actually worked.
