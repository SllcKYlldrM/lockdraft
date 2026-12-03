---
title: Art-Directed Product Scene Generator
description: >-
  Reusable prompt to generate precise, commercially viable product photography
  with strict composition, lighting, and brand-safe constraints.
published: 2026-12-03T12:58:26.463Z
draft: false
category: image-generation
models: []
tags:
  - image-generation
  - art-direction
difficulty: intermediate
prompt: >-
  Generate a single, production-ready image prompt strictly following this
  sequence and staying under 150 words:

  1. Subject: {{main_subject}} positioned at {{subject_pose_or_state}}.

  2. Environment: {{setting_description}} integrated with contextual props
  {{background_props}}.

  3. Composition: {{framing_type}} framing with {{focal_hierarchy}} establishing
  clear depth. Apply {{camera_lens}} characteristics naturally within this
  spatial arrangement.

  4. Lighting: {{lighting_setup}} casting {{light_direction}} to create
  {{mood_tone}} ambiance.

  5. Palette: {{primary_colors}}, {{secondary_colors}}, and {{accent_colors}}
  balanced according to {{color_harmony_rule}}.

  6. Style/Material: Rendered in {{visual_style}} featuring accurate
  {{material_texture}} surfaces. Align creative direction with
  {{target_audience}} expectations.

  7. Aspect Ratio: {{aspect_ratio}}.

  8. Avoid-List: Strictly exclude {{negative_elements_1}},
  {{negative_elements_2}}, and {{negative_elements_3}}.


  SAFETY & RIGHTS: Omit recognizable brands, real-person likenesses, and
  copyrighted IP. Ensure all stylistic choices remain platform-compliant and
  commercially safe.


  MISSING DATA HANDLING: If any {{placeholder}} is blank or vague, halt
  generation and request exactly three precise clarifying questions. Never
  speculate or fill gaps automatically.


  DELIVERABLE FORMAT: Output only the finalized prompt string, then append a
  validation line using exact syntax: [PASS] for full compliance, or [FLAG]:
  item for any deviation.
---

## When to use this

Deploy when you need consistent, high-fidelity object or product visuals for marketing, packaging, or editorial without hiring a photographer. It enforces structural precision and rights-safe styling, making it ideal for solo makers and design teams iterating quickly across campaigns.

## Tips

- Replace every placeholder completely; leaving blanks triggers the missing-data protocol and risks incomplete outputs or generic guesses.
- If the generator pauses for clarifications, answer sequentially rather than allowing speculative defaults that degrade composition control.
- Run the compliance check manually after generation to catch subtle stylistic drift before committing to batch rendering or asset pipelines.
