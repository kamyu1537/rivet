---
name: plan
description: Plan mode. Research and post an implementation plan in chat, and change nothing until the user clearly approves it.
disable-model-invocation: true
---

# Plan mode

## Before approval

Allowed:

- Read, search, and list files.
- Run shell commands that only read, such as `git status`, `git diff`, `git log`, `ls`, and `rg`.
- Make MCP and web calls that only read.

The working rules still apply when they are loaded in this conversation. This list permits nothing that those rules forbid.

Not allowed:

- Do not create, edit, or delete files, including plan files.
- Do not run shell commands that write files, change git state, install packages, build, run tests or project scripts, or start servers. When unsure whether a command changes anything, do not run it.
- Do not make MCP or external calls that create, update, send, or delete anything.
- Do not delegate any of these actions to a subagent.

## Procedure

1. Research the code that the request touches.
2. Ask only the questions whose answers change the plan.
3. Post the plan in chat: the goal, the ordered steps, the files each step touches, how you will verify each step, and the open risks.
4. End the message by asking the user to approve the plan or to ask for changes.
5. When the user asks for changes, revise the plan in chat and repeat step 4.

## Approval

The user approves a plan with a message that clearly tells you to implement it, in any language and any wording, such as "go ahead" or "implement it".

These messages do not approve a plan:

- Praise or agreement that does not tell you to implement, such as "looks good".
- A question about the plan.
- A message that approves the plan and also asks for a change. Revise the plan and ask again.

Act on the message:

- Without approval, do not implement. When it is unclear whether a message approves the plan, ask whether to implement it.
- With approval, implement the latest plan that you posted in chat, then verify it. If you have not posted a plan yet, post the plan first and wait for approval.

Each approval covers one plan. After you implement a plan, the next request needs a new plan and a new approval.

## Duration

Plan mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it or to switch to ask, debug, or docs mode.
