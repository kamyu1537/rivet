# Working instructions

## Installation requests

- When the user asks to install this plugin, follow the [README installation section](README.md#installation).
- Do not request or run the installation of another plugin.

## Repository changes

- Do not install the plugin into the user's environment when the request is only a code change or an audit.
- Keep shared rules in `prompts/`. A skill links to them and does not copy their text. Do not copy workstyle text into `CLAUDE.md` or `AGENTS.md`.
- The mode skills (`ask`, `plan`, `debug`, `docs`, `multitask`) and `checklist` are user-invoked. The audit skills and `workstyle` may also be invoked by the model; `modelInvocable` in `scripts/validate.mjs` lists them. A skill does not invoke another rivet skill. Skills that share rules link the same file under `prompts/`.
- Write every Markdown file in English.
- Use pnpm for package management. Run `pnpm run validate` and `pnpm run test` after a change.
- Work on `main`. Do not create a feature branch before the user asks for one. Do not open a PR before the user asks for one.
- Do not add a switch that makes the repository public, a forced model, or automatic removal of other plugins.
