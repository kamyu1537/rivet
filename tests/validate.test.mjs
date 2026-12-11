import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const uncopied = [".git", "node_modules", ".serena", ".rivet", ".audit"];
const hangul = String.fromCodePoint(0xd55c, 0xae00);

function validateCopy(t, mutate) {
  const copy = mkdtempSync(join(tmpdir(), "rivet-validate-"));
  t.after(() => rmSync(copy, { recursive: true, force: true }));
  cpSync(root, copy, { recursive: true, filter: (source) => !uncopied.includes(basename(source)) });
  mutate?.(copy);

  return spawnSync(process.execPath, [join(copy, "scripts/validate.mjs")], { encoding: "utf8" });
}

const edit = (file, change) => (copy) => {
  const before = readFileSync(join(copy, file), "utf8");
  const after = change(before);
  assert.notEqual(after, before, `${file}: the mutation changed nothing`);
  writeFileSync(join(copy, file), after);
};

const add = (file, content) => (copy) => {
  mkdirSync(dirname(join(copy, file)), { recursive: true });
  writeFileSync(join(copy, file), content);
};

const remove = (path) => (copy) => rmSync(join(copy, path), { recursive: true });

const all = (...mutations) => (copy) => {
  for (const mutate of mutations) mutate(copy);
};

const userInvokedSkill = (name) =>
  all(
    add(`skills/${name}/SKILL.md`, `---\nname: ${name}\ndescription: Extra skill.\ndisable-model-invocation: true\n---\n\n# Extra\n`),
    add(`skills/${name}/agents/openai.yaml`, "policy:\n  allow_implicit_invocation: false\n"),
  );

const rejected = [
  ["a skill that the model can invoke", /user-invoked/, edit("skills/checklist/SKILL.md", (text) => text.replace(/^disable-model-invocation: true\r?\n/m, ""))],
  ["a skill that Codex can invoke implicitly", /allow_implicit_invocation/, edit("skills/checklist/agents/openai.yaml", (text) => text.replace("false", "true"))],
  ["an open skill made user-invoked", /model-invocable/, edit("skills/code-audit/SKILL.md", (text) => text.replace(/^(description: .+)$/m, "$1\ndisable-model-invocation: true"))],
  ["an open skill that Codex cannot invoke implicitly", /allow_implicit_invocation/, edit("skills/workstyle/agents/openai.yaml", (text) => text.replace("true", "false"))],
  ["a skill description that spans lines", /one-line description/, edit("skills/workstyle/SKILL.md", (text) => text.replace(/^description: .+$/m, "description: >-\n  Load the working rules.\n  Then pick a skill."))],
  ["a skill description that continues on the next line", /one-line description/, edit("skills/workstyle/SKILL.md", (text) => text.replace(/^description: .+$/m, "description: Load the working rules\n  and pick a skill."))],
  ["Korean text in a Markdown file", /English/, edit("prompts/workstyle.md", (text) => `${text}\n${hangul}\n`)],
  ["Korean text in a Cursor rule", /English/, edit("cursor/rules/verify-after-edit.mdc", (text) => `${text}\n${hangul}\n`)],
  ["a hooks field in a manifest", /hooks/, edit(".codex-plugin/plugin.json", (text) => text.replace('"skills": "./skills/",', '"skills": "./skills/",\n  "hooks": "./skills/",'))],
  ["a root hooks.json", /hooks\.json/, add("hooks.json", "{}\n")],
  ["a root plugin.json", /plugin\.json/, add("plugin.json", "{}\n")],
  ["a manifest whose skills path is not ./skills/", /skills must point/, edit(".codex-plugin/plugin.json", (text) => text.replace('"skills": "./skills/"', '"skills": "./prompts/"'))],
  ["a hooks directory", /hooks/, add("hooks/session-start.mjs", "process.stdout.write(\"{}\");\n")],
  ["a setup directory", /setup/, add("setup/plugin-setup.md", "# Plugin setup\n")],
  ["the TASK prompt", /tasks\.md/, add("prompts/tasks.md", "# TASK tracking\n")],
  ["the TASK script", /tasks\.mjs/, add("scripts/tasks.mjs", "process.exitCode = 1;\n")],
  ["an OMP session extension", /OMP/, edit("package.json", (text) => text.replace('"private": true,', '"private": true,\n  "omp": { "extensions": [] },'))],
  ["a split workstyle skill", /skills\//, userInvokedSkill("workstyle-comments")],
  ["a setup skill", /skills\//, userInvokedSkill("rivet-setup")],
  ["a missing checklist skill", /skills\//, remove("skills/checklist")],
  ["an audit skill that drops its rule file", /shared prompt/, edit("skills/layout-audit/SKILL.md", (text) => text.replace("[layout rules](../../prompts/audit-layout.md)", "layout rules"))],
  ["a code audit that skips one rule file", /shared prompt/, edit("skills/code-audit/SKILL.md", (text) => text.replace("[access modifier rules](../../prompts/audit-access.md)", "access modifier rules"))],
  ["a broken local link", /broken link/, edit("README.md", (text) => text.replace("(prompts/workstyle.md)", "(prompts/missing.md)"))],
];

test("validate accepts the repository", (t) => {
  const result = validateCopy(t);

  assert.equal(result.status, 0, result.stderr);
});

for (const [name, reason, mutate] of rejected) {
  test(`validate rejects ${name}`, (t) => {
    const result = validateCopy(t, mutate);

    assert.notEqual(result.status, 0, "validate passed");
    assert.match(result.stderr, reason);
  });
}
