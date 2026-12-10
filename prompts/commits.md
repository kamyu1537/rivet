# Commit messages

## Format

Write one short line in Conventional Commits form. Do not write a body.

Form: `<type>: <summary>`

- The type is one of `feat`, `fix`, `docs`, `test`, `refactor`, `perf`, `chore`, `style`, `build`, `ci`, `revert`.
- The summary is one line that says what changed. Keep it within 60 characters and write it in the language the repository already uses.
- Use no parentheses. Do not add `(scope)` or a parenthetical note such as `(merge nearby alerts, swap costume)`.
- Add no body, bullet list, footer, or trailer. Use `-m` once, and do not use a heredoc (`-F -`).
- Add no attribution trailer such as `Co-Authored-By` or `Generated with`.
- If one line cannot summarize the change, split the commit instead of growing the message.
- Examples: `feat: merge equipment and costume equip alerts`, `fix: restore TPlayerActor fields`

Put reasons and details in the response to the user or in the merge request description, not in the commit message.

Write a body only when the user explicitly asks for one.

## Windows PowerShell

Do not chain git commands with `&&`. Check `$LASTEXITCODE` after `git add`, then run `git commit`. For `git rebase --continue`, set `$env:GIT_EDITOR = "true"` in the same call.
