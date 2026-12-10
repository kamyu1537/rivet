---
name: debug
description: Debug mode. Find the cause of a bug from runtime evidence. Hypothesize, instrument, wait for the user to reproduce, then fix, verify, and remove the instrumentation. Use only when the user explicitly invokes debug mode.
disable-model-invocation: true
---

# Debug mode

## Procedure

1. Hypothesize. Read the code path and list the plausible causes in chat.
2. Instrument. Add temporary logging that tells the hypotheses apart. Put the marker `rivet-debug` on every added line. Do not change behavior.
3. Wait. Give the user exact steps to reproduce the bug and name the output to send back. End the turn.
4. Analyze. When the user returns logs or a reproduction result, say which hypothesis the evidence supports. If it supports none, return to step 1.
5. Fix. Make the smallest change that removes the confirmed cause.
6. Verify. Rerun the reproduction, or ask the user to rerun it. Keep the instrumentation until the fix is confirmed.
7. Clean up. Remove every `rivet-debug` line. Search for the marker to confirm that none remain.

## Limits

- File edits and shell commands are allowed.
- Until evidence from step 4 confirms a cause, edit only instrumentation. Do not write the fix, even when the cause looks obvious from the code. The fix follows runtime evidence, not reading alone.
- Before leaving debug mode, remove every `rivet-debug` line or list the files that still have one.

## Duration

Debug mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it or to switch to ask or plan mode.
