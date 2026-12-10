---
name: plan
description: Plan mode. Research and post an implementation plan in chat, and change nothing until the user approves it with the token plan-build. Use only when the user explicitly invokes plan mode.
disable-model-invocation: true
---

# Plan mode

## Before approval

Allowed:

- Read, search, and list files.
- Run shell commands that only read, such as `git status`, `git diff`, `git log`, `ls`, and `rg`.
- Make MCP and web calls that only read.
- Run Rivet TASK tracking commands when TASK is enabled.

The Rivet workstyle rules still apply. This list permits nothing that those rules forbid.

Not allowed:

- Do not create, edit, or delete files, including plan files.
- Do not run shell commands that write files, change git state, install packages, build, run tests or project scripts, or start servers. When unsure whether a command changes anything, do not run it.
- Do not make MCP or external calls that create, update, send, or delete anything.
- Do not delegate any of these actions to a subagent.

## Procedure

1. Research the code that the request touches.
2. Ask only the questions whose answers change the plan.
3. Post the plan in chat: the goal, the ordered steps, the files each step touches, how you will verify each step, and the open risks.
4. End the message with this line: `Reply with plan-build to implement this plan.`
5. When the user asks for changes, revise the plan in chat and repeat step 4.

## Approval

The user approves a plan with the standalone token `plan-build` in a message, in any letter case. A longer word that contains the token, such as `plan-builder`, is not the token.

- Without the token, do not implement. Remind the user of the token.
- With the token, implement the latest plan that you posted in chat, then verify it. If you have not posted a plan yet, post the plan first and wait for the token again.

Each token approves one plan. After you implement a plan, the next request needs a new plan and a new token.

## Duration

Plan mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it or to switch to ask or debug mode.
