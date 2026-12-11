---
name: workstyle
description: Load the day-to-day working rules and see which rivet skill to run next. Use when starting coding work in a repository that uses rivet, or when the user asks how to work here.
---

# Workstyle

## Rules

Read the [working rules](../../prompts/workstyle.md) to the end and follow them for the rest of this conversation. Follow the instruction priority of the current host and project.

Read each of these files only when its situation comes up:

- Before you write a commit message, read [commit messages](../../prompts/commits.md).
- Before you run a Node.js package manager command or edit the install steps of CI, read [package management](../../prompts/packages.md).

The working rules do not include the comment, layout, and access modifier rules. The audit skills check those.

## Next skill

Recommend the skill that fits, and give its name in the form that the current host uses to invoke a skill. Do not invoke another rivet skill yourself.

| Situation | Recommend |
| --- | --- |
| The work has several steps to track | `checklist` |
| Changes may hold meta narration or needless comments | `comment-audit` |
| Changes may hold cramped or hard-to-read layout | `layout-audit` |
| Changes add or modify C# or TypeScript declarations | `access-audit` |
| Code changes are ready for all three audits | `code-audit` |
| The user wants answers and no changes | `ask` |
| The work needs a plan that the user approves before any change | `plan` |
| A bug needs its cause confirmed from a reproduction | `debug` |
| The user wants documents and no code changes | `docs` |
| The request splits into independent tasks | `multitask` |

Examples of the form: `/checklist`, `/rivet:checklist` in Claude Code, and `$checklist` in Codex.

## Read failures

If a read of a rule file comes back truncated, read the rest. If you cannot read a rule file, tell the user that its rules cannot be applied. Do not continue as if you had read it.
