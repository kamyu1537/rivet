# Package management (Node.js)

## Package manager

Manage packages with pnpm. Do not use `npm`, `yarn`, or `bun`. This holds for new and existing projects unless the next section explicitly applies.

- Use `pnpm init`, `pnpm add`, and `pnpm install`.
- Do not create `package-lock.json`.
- Run scripts with `pnpm run`.
- Use `pnpm dlx` instead of `npx`. Do not use `npm run` or `npx`.
- In CI, run `pnpm/action-setup` and then `pnpm install --frozen-lockfile`. Do not use `npm ci`.

## Moving an npm project to pnpm

Do not convert a project as a side effect of other work.

If the repository uses npm now, report that fact. Explain the cost of the move: a regenerated lockfile, CI changes, and possible changes in how transitive dependencies resolve. Then let the user decide.

When the user explicitly asks, run `pnpm import`, delete `package-lock.json`, update CI to pnpm, and run the build and tests. Report the move as done only after the build and tests pass.
