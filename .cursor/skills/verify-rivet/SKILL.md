---
name: verify-rivet
description: >-
  Run rivet's validator and tests, and drive its skills in a host session, to
  prove the plugin contract. Use when verifying rivet after manifest, skill, or
  prompt changes.
---

# Verify rivet

## Launch

1. Work from the rivet repo root.
2. Run `pnpm install --frozen-lockfile`.

Rivet has no server and no CLI. The validator and the tests are fresh `node` processes. A skill runs only inside a host session.

## Drive

```text
pnpm run validate
pnpm run test
```

Require exit 0 from both. To drive a skill, start a host session that loads this checkout and type the skill name. Exact recipes live under `features/`.

## Evidence

Keep the command, exit code, stdout, and stderr of each step. Exercise the real validator and a real host session, not their internals. For a skill run, also keep the files it wrote.

## Feature map

Read [features/README.md](features/README.md) before driving. Cover every listed feature when auditing. For a focused change, drive the features that touch the diff.
