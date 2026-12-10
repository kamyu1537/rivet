# Audit procedure

## Scope

- By default, audit the current working-tree changes: staged, unstaged, and untracked files. Read them with `git status --porcelain` and `git diff HEAD`, and read each untracked file whole.
- In the default scope, judge only the lines that the change adds or modifies. Leave unchanged neighboring lines out of the findings.
- If the user names files, directories, commits, or a range, audit that scope instead and judge every line in it.
- If there are no changes and the user gave no scope, say so and stop. Do not widen the scope on your own.
- Outside a Git repository, ask the user for the scope.

## Findings

- Read the rule file to the end. If you cannot read it, say that the audit could not run. Do not audit from memory.
- Check each in-scope line against each rule in the rule file.
- Report only violations of a rule in the rule file. Do not report taste or other kinds of defects.
- Give each finding as `path:line`, the rule it breaks, and the fix.
- Do not edit files. Apply a fix only when the user asks for it after reading the report.

## Report

Report in chat:

1. The scope you audited and how you chose it.
2. The findings, grouped by audit. Write "no findings" for an audit that found nothing.
3. What you could not check, with the reason.

Write a report file only when the user asks for one. Name it `.rivet/audit-<slug>.md` and follow the rules for [local files](local-files.md).
