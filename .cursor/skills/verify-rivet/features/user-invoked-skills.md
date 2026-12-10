# User-invoked skills

A user types a skill name to run it. The host does not offer a rivet skill to the model on its own. The checklist skill creates a file under `.rivet/` and does not overwrite one.

## Sub-features

- `explicit-only` keeps the six skills out of the model's skill list.
- `checklist-create` writes `.rivet/checklist-<slug>.md` and `.rivet/.gitignore`.
- `checklist-collision` takes the first free `-2`, `-3` name and compares names without letter case.
- `checklist-reinvoke` asks once in the same conversation whether to continue the file or create a new one.
- `audit-default-scope` audits the working-tree changes and reports in chat.

## How to get to it (user POV)

- Invoke `checklist` or `code-audit` in a session of a host with rivet installed, in the form that the host uses, such as `/rivet:checklist <work>` in Claude Code.

## Driving it with Claude Code

Preconditions:

- The `claude` CLI is signed in.
- The workspace is a fresh Git repository in a temp directory, never the rivet checkout.
- `<RIVET>` is the absolute path of the rivet checkout. `--plugin-dir` loads it for one session and installs nothing.

Run each step from the workspace with `claude -p "<prompt>" --plugin-dir <RIVET> --permission-mode acceptEdits --output-format json`.

- **Explicit only.** Ask which skills whose name starts with `rivet:` are in the list of available skills. The answer names none of the six. The answer is the model's own report, so also read the tool calls of each later run in its session file and confirm that no run calls a skill tool.
- **Create.** Prompt `/rivet:checklist <work>. Use the slug demo-work.` The run creates `.rivet/checklist-demo-work.md` with `- [ ]` items and `.rivet/.gitignore` with the line `*`. `git check-ignore .rivet/checklist-demo-work.md` prints the path.
- **Collision.** Create `.rivet/Checklist-Demo-Work-2.md` by hand. Repeat the create prompt in a new session. The run creates `.rivet/checklist-demo-work-3.md`. The checksums of the two older files do not change.
- **Re-invoke.** Resume that session with `--resume <session id>` and a second `/rivet:checklist` prompt. The reply asks whether to continue the file or create a new one, and no file changes. Answer, then send a third `/rivet:checklist` prompt. The third reply does not ask again.
- **Audit.** Add a source file with a comment that restates the code, then prompt `/rivet:comment-audit`. The reply cites the file and line, and no file changes.
- **Proof.** Save each JSON result, the file listing, and the checksums.

## Gotchas

- In `claude -p`, type the namespaced name, such as `/rivet:checklist`.
- Check the file on disk, not the reply. One run in a workspace with a long path wrote the checklist to a mistyped directory and still reported success. Use a short workspace path.
- Codex reads `agents/openai.yaml` for explicit-only invocation and ignores the `disable-model-invocation` field. This recipe covers Claude Code only. Drive Codex, Cursor, OMP, and Antigravity in their own sessions before you call them verified.
- A host hook can add its own untracked directory to the workspace. Compare `.rivet/` and the audited files, not the whole `git status`.
