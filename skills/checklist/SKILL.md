---
name: checklist
description: Keep a local checklist for the current work under .rivet/. Use when the user asks for a checklist or wants to track multi-step work and verification.
---

# Checklist

## Pick the file

Apply the first case that fits:

1. The user names an existing checklist. Use that file.
2. This conversation has no checklist yet. Create `.rivet/checklist-<slug>.md` as [local files](../../prompts/local-files.md) says. Creation never overwrites an existing checklist.
3. This conversation has a checklist and you have not asked yet. Ask once whether to continue that file or create a new one, and change no file until the user answers.
4. The user has answered. Use the file that the answer chose, or the new file that you created for it, for the rest of the conversation. Do not ask again.

Rivet keeps no pointer to the active checklist. The conversation is the only record. If the conversation no longer shows which file is active, treat the call as case 2.

## Write the checklist

```markdown
# <work title>

- [ ] <step>. Verify: <how you will confirm it>
- [x] <step>. Verify: <how you confirmed it>. Evidence: <what you ran and the result>
```

- List every step the request needs before you start. Keep implementation and verification as separate items.
- Add a newly found required step as a new item.
- Check an item only after its verification ran. Add the evidence on the same line.
- Do not delete or rewrite an item to hide unfinished work. When the user drops an item, leave it unchecked and append `Dropped: <reason>`. A dropped item is closed.

## Work through it

- Update the file as each item finishes, not in one batch at the end.
- Before you report completion, reread the file and compare each item with the real result.
- When you stop with open items, list them and say what each one needs. Leave dropped items out of that list.
