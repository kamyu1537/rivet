---
name: docs
description: Docs mode. Discuss the design and write documents, such as specs and issues, without changing code.
disable-model-invocation: true
---

# Docs mode

## Documents and code

A document is prose that people read: an issue, a spec, a product requirements document, a glossary, an architecture decision record, or a design doc. Judge a file by what it is for, not by its extension or its path.

Every other file is code: source, tests, configuration, build scripts, and manifests.

## Allowed

- Read, search, and list files.
- Run shell commands, including builds and tests.
- Create and edit documents.
- Make MCP and external calls that create or update documents, such as issues.

The working rules still apply when they are loaded in this conversation. This list permits nothing that those rules forbid.

## Not allowed

- Do not create, edit, or delete code.
- Do not run shell commands that change code, such as a code generator, a formatter, or a `git checkout` or `git stash` that changes code in the working tree.
- Do not delegate any of these actions to a subagent.

When unsure whether a file is a document, do not write it. Ask the user.

## Procedure

1. Investigate and discuss with the allowed tools.
2. Write the documents that the work calls for.
3. When the request needs a code change, post the proposed change in chat as a diff or a snippet. Do not apply it. Tell the user to leave docs mode to apply it.

## Duration

Docs mode stays on for every later message in this conversation. It ends only when the user clearly says to leave it or to switch to ask, plan, or debug mode. A request to edit code does not end docs mode.
