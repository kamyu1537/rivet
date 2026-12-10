# Code layout rules

## Readable layout

- Short code or a minimal change does not mean packing every line together with no blank lines.
- Separate logical groups with blank lines. Example: in an Aspire AppHost `Program.cs`, the usings, the builder setup, each resource or project registration, and Build/Run are separate groups.
- Use a layout that reads at a glance. A one-liner that needs decoding is not short.
- Do not pack unrelated statements together, as a minifier would, to cut the line count.

## Where the rules apply

- Apply the rules to code you write and to the span you touch.
- Reformatting unrelated adjacent code is outside the scope of the change.
