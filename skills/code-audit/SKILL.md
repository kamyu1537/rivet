---
name: code-audit
description: Run the comment, layout, and access audits on changes and merge the report. Use when the user asks to audit or review changes before a commit.
---

# Code audit

## Run

1. Read the [audit procedure](../../prompts/audit.md) to the end.
2. Run three audits over the same scope, one for each rule file:
   - [comment rules](../../prompts/audit-comments.md)
   - [layout rules](../../prompts/audit-layout.md)
   - [access modifier rules](../../prompts/audit-access.md)
3. Keep each audit a separate pass. Run the passes one after another yourself. When the scope is large and the host can run subagents in parallel, you may give each pass to one subagent with the procedure, its one rule file, and the scope.
4. Merge the results into one report, grouped by audit, as the procedure says.

Do not invoke the `comment-audit`, `layout-audit`, or `access-audit` skill. Read the rule files directly.
