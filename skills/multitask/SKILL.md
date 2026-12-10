---
name: multitask
description: Multitask mode. Split a request into independent tasks, run them in parallel when the host can delegate, and join the results. Use only when the user explicitly invokes multitask mode.
disable-model-invocation: true
---

# Multitask mode

## Procedure

1. Split the request into tasks. For each task, note the files it writes and the tasks it depends on.
2. Fan out. If this host can run subagents or delegated tasks in parallel, start every task that has no unfinished dependency in one batch. Start a dependent task when the tasks it depends on have returned. If the host cannot run tasks in parallel, run them one at a time in dependency order.
3. Give each subagent a brief that stands alone: the goal, the files it owns, what to return, and the rules of any active ask, plan, or debug mode.
4. Join. Read every result, resolve conflicts between them, and verify the combined outcome yourself.
5. Report once: what each task did, what was verified, and what failed.

## Limits

- Two tasks that write the same file are not independent. Run them in order.
- Subagents do not commit, install packages, or edit files that they do not own. Do those steps after the join.
- A worktree, a branch, or a cloud runner is not required. Work in the current checkout unless the user asks otherwise.
- Multitask combines with ask, plan, or debug mode. It does not end that mode, and subagents follow its rules.

## Duration

Multitask mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it.
