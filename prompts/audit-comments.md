# Comment and meta narration rules

## Files hold content only

A file holds its own content, without meta narration.

Meta narration is text that describes the file itself instead of being its content. It says what the file is, why it exists, what it is for, how it was made, where it was copied from, or which part came from where.

- The rule covers every file you write: source, documents, settings, rule files, and generated output.
- A document starts with content. The first real section follows the title. There is no introductory paragraph.
- Do not open with a phrase like these, in any language: "This file contains ...", "This document is for ...", "The purpose of this is ...", "Sections X-Y are copied from ...".
- Intent goes in the commit message or in the response to the user, not in the file.

## Source comments

Do not leave a comment that restates the code, narrates the implementation process, or carries review discussion into the source.

```csharp
// Do not write comments like these
// Open the connection here and send a ping.
// Added a timeout after review feedback.
// TODO: improve later
var conn = new MySqlConnection(connectionString);
```

- Write code that explains itself.
- When a comment that says what the code does seems needed, first check whether a better name or structure removes the need.
- The only source comment you may add is an XML documentation comment (`/// <summary>`) on a public type or member, and only when it matches the existing style of the file.
- Do not put architectural intent, design rationale, or decision history in implementation comments. Put them in the response to the user. Record them in a document only when asked.
