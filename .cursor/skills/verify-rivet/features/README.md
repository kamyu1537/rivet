# Rivet verification map

## Baseline preconditions

- The repo root is a checkout of rivet with `pnpm` available.

## Proof and skip reporting

- Proof includes the command, stdout, stderr, and exit code.
- Report an unreachable path with the unmet precondition.

## Features

- [Validate contract](./validate-contract.md) covers retired paths, the fixed skill set, user-invoked metadata, shared prompt links, and English Markdown.
- [User-invoked skills](./user-invoked-skills.md) covers explicit-only invocation, checklist creation and collisions, and the audit default scope in a real host session.
