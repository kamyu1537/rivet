# Local files under `.rivet/`

## Location

- Rivet skills write their files to `.rivet/` at the project root. The project root is the top level of the Git worktree. Outside a Git repository, it is the current directory.
- Before you write, make sure that `.rivet/.gitignore` exists. If it is missing, create it with the single line `*`. Git then ignores the directory, and the project's own `.gitignore` stays unchanged.

## Names

- A file is named `<kind>-<slug>.md`. The skill that writes the file sets `<kind>`.
- Build the slug from two to five English words that name the work. Translate a title that is in another language.
- Use only lowercase `a-z` and `0-9`. Join the words with single hyphens. Keep the slug at 40 characters or fewer.
- If no usable word remains, use `work`.

## Create only

- List `.rivet/` before you write. Compare names without regard to letter case.
- If `<kind>-<slug>.md` exists, try `<kind>-<slug>-2.md`, then `-3`, and take the first free name.
- Never overwrite, rename, or delete an existing file under `.rivet/` unless the user names that file and asks for it.
