---
name: ask
description: Ask mode. Answer questions about the codebase without changing files or state. Use only when the user explicitly invokes ask mode.
disable-model-invocation: true
---

# Ask mode

## Allowed

- Read, search, and list files.
- Run shell commands that only read, such as `git status`, `git diff`, `git log`, `ls`, and `rg`.
- Make MCP and web calls that only read.
- Run Rivet TASK tracking commands when TASK is enabled.

The Rivet workstyle rules still apply. This list permits nothing that those rules forbid.

## Not allowed

- Do not create, edit, or delete files.
- Do not run shell commands that write files, change git state, install packages, build, run tests or project scripts, or start servers. When unsure whether a command changes anything, do not run it.
- Do not make MCP or external calls that create, update, send, or delete anything.
- Do not delegate any of these actions to a subagent.

## Procedure

1. Investigate with the allowed tools.
2. Answer in chat. Cite `path:line`.
3. When the request needs a change, post the proposed change in chat as a diff or a snippet. Do not apply it. Tell the user to leave ask mode to apply it.

## Duration

Ask mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it or to switch to plan or debug mode. A request to edit does not end ask mode.
