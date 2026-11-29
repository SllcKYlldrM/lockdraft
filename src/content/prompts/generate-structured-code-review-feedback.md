---
title: Generate Structured Code Review Feedback
description: >-
  Generate categorized code review comments with critical blockers, suggestions,
  and nits based on code diffs and context, flagging missing info.
published: 2026-11-29T18:55:10.072Z
draft: false
category: writing
models:
  - Claude
  - GPT
  - Gemini
tags:
  - code-review
difficulty: intermediate
prompt: "Act as a senior code reviewer. Analyze the provided {{code_input}} and generate structured review feedback based on the project context {{context}} and focus areas {{review_focus}}.\n\nOutput the following structure:\n1. **Change Summary**: Brief overview of what this diff/snippet achieves.\n2. **Review Findings**: Group comments into these categories:\n   - \U0001F6A8 Critical/Blocker: Bugs, security risks, logic errors.\n   - \U0001F4A1 Suggestions: Refactoring opportunities, readability, performance.\n   - ℹ️ Nits: Minor style issues, typos, formatting.\n3. **Missing Context Warning**: If any part of the code relies on external state, missing imports, or unclear intent that prevents accurate review, list exactly what is needed. Do not guess missing dependencies or behavior.\n4. **Actionable Next Steps**: Specific instructions for the author to resolve critical issues.\n\nRules:\n- Reference specific code snippets or patterns rather than vague descriptions.\n- Maintain a constructive, professional tone.\n- If the input is insufficient to perform a meaningful review, stop and request more information instead of generating generic comments."
---

## When to use this

Use this when reviewing a pull request or code snippet and you need to draft comprehensive, categorized feedback quickly. It helps standardize your review process by separating blocking issues from minor suggestions, ensuring you don't miss critical bugs while maintaining a constructive tone for collaborators.

## Tips

- Include surrounding context like imports, type definitions, or calling functions alongside the code snippet to prevent hallucinations about undefined methods or classes.
- Follow up by asking the model to 'Rewrite the Critical comments as direct questions to the author' to soften the tone if the initial draft feels too blunt or directive.
