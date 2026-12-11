# Rivet

## Use and contributions

I built this agent plugin for my own use. Install it if it suits you. Send suggestions as issues or PRs.

## Skills

The mode skills (`ask`, `plan`, `debug`, `docs`, `multitask`) and `checklist` run only when you invoke them. The agent may also load the audit skills and `workstyle` when your request matches their description. Use the form that your host uses to invoke a skill: `/checklist`, `/rivet:checklist` in Claude Code, or `$checklist` in Codex.

| Skill | What it does |
| --- | --- |
| `workstyle` | Loads the [working rules](prompts/workstyle.md) and recommends the skill to run next. |
| `checklist` | Keeps a checklist for the current work in `.rivet/checklist-<slug>.md`. |
| `comment-audit` | Audits changes against the [comment rules](prompts/audit-comments.md). |
| `layout-audit` | Audits changes against the [layout rules](prompts/audit-layout.md). |
| `access-audit` | Audits changes against the [access modifier rules](prompts/audit-access.md). |
| `code-audit` | Runs all three audits and merges the report. |
| `ask` | Answers questions about the codebase without changing files or state. |
| `plan` | Posts an implementation plan in chat and changes nothing until you clearly approve it. |
| `debug` | Finds the cause of a bug from reproduction output before it writes the fix. |
| `docs` | Discusses the design and writes documents, such as specs and issues, without changing code. |
| `multitask` | Splits a request into independent tasks and runs them in parallel when the host has subagents. |

An audit reads the current working-tree changes unless you name another scope. It reports in chat and writes `.rivet/audit-<slug>.md` only when you ask. Rivet creates files under `.rivet/` and does not overwrite one. The [local file rules](prompts/local-files.md) set the names.

`ask`, `plan`, `debug`, `docs`, and `multitask` are modes. A mode stays on for the rest of the conversation until you say to leave it.

If a host has no skill command, ask the agent to read the skill file and follow it.

## Ask an agent to install

```text
https://github.com/kamyu1537/rivet
Install Rivet by following the installation instructions in the AGENTS.md of this repository.
```

## Installation

Rivet supports Claude Code, Codex, Cursor, OMP, and Antigravity. Start a new session after you install.

### Claude Code

```sh
claude plugin marketplace add kamyu1537/rivet
claude plugin install rivet@rivet
claude plugin list
```

See the [Claude Code marketplace documentation](https://code.claude.com/docs/en/plugin-marketplaces).

### Codex

Install from the remote marketplace.

```sh
codex plugin marketplace add kamyu1537/rivet
codex plugin add rivet@rivet
codex plugin list --marketplace rivet
```

See the [Codex plugin packaging documentation](https://developers.openai.com/plugins/build/plugins).

### Cursor

Clone the repository into the local plugin folder, or copy its contents there. If the path already exists, check its contents and change state, and do not overwrite it. Do not use a symbolic link that points outside the folder.

macOS and Linux:

```sh
git clone https://github.com/kamyu1537/rivet.git ~/.cursor/plugins/local/rivet
```

Windows PowerShell:

```powershell
git clone https://github.com/kamyu1537/rivet.git "$env:USERPROFILE/.cursor/plugins/local/rivet"
```

Reload the Cursor window, then check the plugin and its skills in Customize. An install from the GitHub marketplace can stay pinned to an old commit after Update or Reinstall, so use the local folder install above. See the [Cursor local install documentation](https://cursor.com/docs/plugins#test-plugins-locally).

### Antigravity

Install from the repository with the Antigravity CLI (`agy`).

```sh
agy plugin install https://github.com/kamyu1537/rivet
agy plugin list
```

See the [Antigravity plugin documentation](https://antigravity.google/docs/build-plugins/).

### OMP

Use the `omp` command of Oh-My-Pi.

```sh
omp plugin marketplace add kamyu1537/rivet
omp plugin install --scope user rivet@rivet
omp plugin list --json
```

Quit OMP completely and start it again after an install or update. See the [OMP marketplace documentation](https://omp.sh/docs/marketplace).

## Development and verification

Run these commands in the repository.

```sh
pnpm install --frozen-lockfile
pnpm run validate
pnpm run test
```

The automated checks cover the manifests, the skill metadata, local links, and the absence of hooks, setup files, and TASK files. They do not prove that a host follows each skill's invocation policy. Check that in a real session of each host.

## Updating

Claude Code, Codex, and OMP use the update command of their marketplace. Antigravity installs again with the same `agy plugin install` command. For Cursor, run `git pull` in `~/.cursor/plugins/local/rivet` and reload the window.

Rivet no longer runs session hooks, and it no longer has the setup skills or TASK tracking. It does not read a `rivet-tasks` block in `CLAUDE.md` or `AGENTS.md`, or the records under `~/.config/rivet/tasks/`. Rivet does not delete them. Remove them yourself if you do not want them.

### Updating Codex

Upgrade the remote marketplace, then install the plugin.

```sh
codex plugin marketplace upgrade rivet
codex plugin add rivet@rivet
```

If you installed 1.3.1 as a local-only package, remove the old registration with `codex plugin marketplace remove rivet`. Then run the [Codex install](#codex) commands. Rivet has not built a separate Codex package since 1.3.2.
