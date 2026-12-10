# Validate contract

`pnpm run validate` fails the tree when a retired hook, setup, or TASK path returns, when a skill stops being user-invoked, when a skill drops a shared prompt link, or when a Markdown file holds Korean text.

## Sub-features

- `retired-paths` rejects `hooks/`, `hooks.json`, `setup/`, the retired prompt and script files listed in `scripts/validate.mjs`, a `hooks` field in a manifest, and an `omp` field in `package.json`.
- `fixed-skill-set` rejects any skill directory outside the list in `scripts/validate.mjs`, including a `workstyle-*` skill and a setup skill.
- `user-invoked` requires `disable-model-invocation: true`, a one-line description, and `agents/openai.yaml` with `allow_implicit_invocation: false` in every skill.
- `shared-prompts` requires each skill to link exactly its files under `prompts/`.
- `english-markdown` rejects Hangul in `.md` and `.mdc` files.
- `forbidden-surfaces` rejects the retired host and skill id strings listed in `scripts/validate.mjs`, outside that file itself.

## How to get to it (user POV)

- Run `pnpm run validate` from the rivet repo root after editing manifests, skills, or prompts.

## Driving it with pnpm

Preconditions:

- Repo root checkout.
- The working tree may be dirty. Validate reads files as they are and skips `node_modules/`, `.serena/`, and `.rivet/`.

- **Clean validate.** Run `pnpm run validate`. Exit 0.
- **Break proofs.** Run `pnpm run test`. `tests/validate.test.mjs` copies the tree, applies one violation to the copy, and requires validate to fail with the matching message. The table in that file lists the violations it covers.
- **Proof.** Save the stdout and stderr of both commands.

## Gotchas

- `scripts/validate.mjs` is skipped by the forbidden scan so that its own patterns do not fail it. A test file cannot contain a forbidden string, so no break proof covers that scan.
- Adding a skill means adding it to the list in `scripts/validate.mjs`.
- Validate checks that a linked file exists. It does not check a `#fragment`, and it cannot check that a skill body tells the agent not to invoke another skill. The host recipe covers that.
