---
name: debug
description: Debug mode. Find the cause of a bug from reproduction output. Hypothesize, instrument, wait for the user to reproduce, then fix, verify, and remove the instrumentation. Use only when the user explicitly invokes debug mode.
disable-model-invocation: true
---

# Debug mode

## Procedure

1. Hypothesize. Read the code path and list the hypotheses in chat.
2. Instrument. Add temporary log lines that distinguish the hypotheses. These lines are the instrumentation. Put the marker `rivet-debug` on each one. Do not change behavior.
3. Wait. Give the user exact steps to reproduce the bug. Name the reproduction output to send back, such as the logs or the result. End the turn.
4. Analyze. When the user sends the reproduction output, say which hypothesis it supports. If it supports none, return to step 1.
5. Fix. Make the smallest change that removes the confirmed cause.
6. Verify. Rerun the reproduction, or ask the user to rerun it. Keep the instrumentation until the rerun confirms the fix.
7. Clean up. Remove all instrumentation. Search for the marker to confirm that none remains.

## Limits

- You may edit files and run shell commands.
- Until the reproduction output confirms a hypothesis in step 4, edit only instrumentation. Do not write the fix, even when the cause looks obvious from the code. Base the fix on the reproduction output, not on reading the code alone.
- Before leaving debug mode, remove all instrumentation or list the files that still contain it.

## Duration

Debug mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it or to switch to ask or plan mode.
