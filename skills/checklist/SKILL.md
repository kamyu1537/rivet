---
name: checklist
description: Keep a local checklist for the current work under .rivet/.
disable-model-invocation: true
---

# Checklist

## Pick the file

- On the first use in this conversation, create `.rivet/checklist-<slug>.md` as [local files](../../prompts/local-files.md) says. Creation never overwrites an existing checklist.
- If the user names an existing checklist, use that file.
- If this conversation already has a checklist, ask once whether to continue that file or create a new one. Keep the answer for the rest of the conversation and do not ask again.
- Rivet keeps no pointer to the active checklist. The conversation is the only record. If the conversation no longer shows which file is active, treat the call as a first use.

## Write the checklist

```markdown
# <work title>

- [ ] <step>. Verify: <how you will confirm it>
- [x] <step>. Verify: <how you confirmed it>. Evidence: <what you ran and the result>
```

- List every step the request needs before you start. Keep implementation and verification as separate items.
- Add a newly found required step as a new item.
- Check an item only after its verification ran. Add the evidence on the same line.
- Do not delete or rewrite an item to hide unfinished work. When the user drops an item, leave it unchecked and append `Dropped: <reason>`.

## Work through it

- Update the file as each item finishes, not in one batch at the end.
- Before you report completion, reread the file and compare each item with the real result.
- When you stop with open items, list them and say what each one needs.
