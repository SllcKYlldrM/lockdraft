---
title: "Turn a Game Idea into a Playable Prototype Plan"
description: "Use an AI assistant to scope a small game, define its core loop, and build it in testable stages."
published: 2026-11-30T08:10:00.000Z
draft: false
category: game-development
models: [GPT, Claude]
tags: [game-development, prototype, game-design, coding]
difficulty: intermediate
prompt: |
  Act as a senior indie game designer and technical prototyping lead.

  GAME IDEA
  {{game_idea}}

  TARGET PLATFORM
  {{target_platform}}

  PREFERRED ENGINE OR LANGUAGE
  {{engine_or_language}}

  ART / PRESENTATION DIRECTION
  {{visual_direction}}

  MY EXPERIENCE LEVEL
  {{experience_level}}

  Design the smallest playable prototype that proves whether this idea is fun. Do not plan a large commercial game at this stage.

  Work in this order:
  1. Rewrite the idea as a one-paragraph game concept and one-sentence player promise.
  2. Define the core gameplay loop in no more than five steps.
  3. Specify player controls, game states, mechanics, rules, scoring, failure conditions, and win condition.
  4. List the minimum scenes, objects, UI elements, and placeholder assets required.
  5. Recommend an engine/runtime only after considering my platform and experience. Explain trade-offs and mark assumptions.
  6. Create a small project structure and an implementation sequence that can be tested after each milestone.
  7. For the first milestone, provide the actual code or editor steps needed to make the player perform one meaningful action.
  8. Add a test checklist for keyboard/controller input, edge cases, restart, pause, performance, and basic accessibility.

  Do not invent engine APIs. Ask for the engine version or inspect supplied documentation when exact API calls matter. Do not claim the prototype is complete until its acceptance checks have been run.

  Return the concept, core loop, prototype scope, project structure, first implementation task, and test checklist. Ask concise questions if the requirements are contradictory.
---
## When to use this

Use this before building a game with ChatGPT or a coding assistant. It keeps the first version small enough to finish and makes it clear which tasks belong to the AI assistant and which belong to the actual game engine.

## Tips

- Pick one mechanic that makes the game interesting; postpone inventory, multiplayer, progression, and monetization.
- State the exact engine and version before asking for implementation code.
- Ask the assistant to complete one milestone at a time and test it before adding the next feature.
