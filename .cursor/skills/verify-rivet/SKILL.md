---
name: verify-rivet
description: >-
  Run rivet's validator and tests to prove the plugin contract. Use when
  verifying rivet after manifest, skill, or prompt changes.
---

# Verify rivet

## Launch

1. Work from the rivet repo root.
2. Run `pnpm install --frozen-lockfile`.

Rivet has no server and no CLI. Each check is a fresh `node` process.

## Drive

```text
pnpm run validate
pnpm run test
```

Require exit 0 from both. Exact recipes live under `features/`.

## Evidence

Keep the command, exit code, stdout, and stderr of each step. Exercise the real validator, not its internals.

## Feature map

Read [features/README.md](features/README.md) before driving. Cover every listed feature when auditing. For a focused change, drive the features that touch the diff.
