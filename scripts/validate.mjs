import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const readJson = (file) => JSON.parse(readFileSync(join(root, file), "utf8"));
const pkg = readJson("package.json");
assert.equal(existsSync(join(root, "plugin.json")), false, "A root plugin.json overrides the Codex manifest");
assert.equal(pkg.omp, undefined, "package.json: OMP session extensions are retired");
for (const retired of ["hooks", "hooks.json", "setup", "prompts/session-start.md", "prompts/tasks.md", "scripts/task-state.mjs", "scripts/tasks.mjs"]) {
  assert.equal(existsSync(join(root, retired)), false, `${retired}: retired hook, setup, or TASK path`);
}
for (const file of [".claude-plugin/plugin.json", ".codex-plugin/plugin.json", ".cursor-plugin/plugin.json", ".antigravity-plugin/plugin.json"]) {
  const manifest = readJson(file);
  assert.equal(manifest.name, pkg.name);
  assert.equal(manifest.version, pkg.version);
  assert.ok(manifest.description?.trim());
  assert.equal(manifest.hooks, undefined, `${file}: hooks are retired`);
  if (manifest.skills) assert.equal(resolve(root, manifest.skills), resolve(root, "skills"), `${file}: skills must point at ./skills/`);
}
for (const file of [".claude-plugin/marketplace.json", ".cursor-plugin/marketplace.json", ".agents/plugins/marketplace.json"]) {
  const marketplace = readJson(file);
  assert.equal(marketplace.name, pkg.name);
  assert.equal(marketplace.plugins.length, 1);
  assert.equal(marketplace.plugins[0].name, pkg.name);
  const source = marketplace.plugins[0].source;
  assert.equal(typeof source === "string" ? source : source.path, "./");
}

const promptsBySkill = {
  "access-audit": ["audit-access.md", "audit.md"],
  ask: [],
  checklist: ["local-files.md"],
  "code-audit": ["audit-access.md", "audit-comments.md", "audit-layout.md", "audit.md"],
  "comment-audit": ["audit-comments.md", "audit.md"],
  debug: [],
  docs: [],
  "layout-audit": ["audit-layout.md", "audit.md"],
  multitask: [],
  plan: [],
  workstyle: ["commits.md", "packages.md", "workstyle.md"],
};
const modelInvocable = new Set(["access-audit", "checklist", "code-audit", "comment-audit", "layout-audit", "workstyle"]);
const skillNames =readdirSync(join(root, "skills"), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
assert.deepEqual(skillNames, Object.keys(promptsBySkill).sort(), "skills/: the skill set is fixed, and workstyle rules are not split into workstyle-* skills");
for (const [name, prompts] of Object.entries(promptsBySkill)) {
  const content = readFileSync(join(root, "skills", name, "SKILL.md"), "utf8");
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
  const open = modelInvocable.has(name);
  assert.equal(/^disable-model-invocation: true$/m.test(frontmatter), !open, open ? `skills/${name}: must be model-invocable` : `skills/${name}: must be user-invoked`);
  assert.ok(/^description: [^>|\s].*$/m.test(frontmatter) && !/^[ \t]/m.test(frontmatter), `skills/${name}: needs a one-line description`);
  const policy = readFileSync(join(root, "skills", name, "agents/openai.yaml"), "utf8");
  assert.match(policy, new RegExp(`^policy:\\r?\\n  allow_implicit_invocation: ${open}$`, "m"), `skills/${name}: agents/openai.yaml must set allow_implicit_invocation to ${open}`);
  const linked = [...new Set([...content.matchAll(/\]\(\.\.\/\.\.\/prompts\/([^)#]+)/g)].map((match) => match[1]))].sort();
  assert.deepEqual(linked, prompts, `skills/${name}: shared prompt links`);
}

const ignored = new Set([".git", "node_modules", ".serena", ".rivet"]);

function checkFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      checkFiles(file);
      continue;
    }
    if (!/\.(md|mdc)$/.test(file)) continue;
    const content = readFileSync(file, "utf8");
    assert.doesNotMatch(content, /\p{Script=Hangul}/u, `${file}: Markdown must be English`);
    if (entry.name === "SKILL.md") {
      const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      assert.ok(frontmatter, `${file}: missing frontmatter`);
      assert.equal(frontmatter[1].match(/^name: (.+)$/m)?.[1], basename(dirname(file)));
      assert.ok(/^description: .+$/m.test(frontmatter[1]), `${file}: missing description`);
    }
    for (const match of content.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)) {
      const target = match[1].split("#")[0];
      if (!target || /^[a-z]+:/i.test(target)) continue;
      assert.ok(existsSync(resolve(dirname(file), target)), `${file}: broken link ${target}`);
    }
  }
}
checkFiles(root);

const forbidden = [
  { id: "gemini", pattern: /gemini/i },
  { id: "opencode", pattern: /opencode/i },
  { id: "copilot", pattern: /copilot/i },
  { id: "cross-review", pattern: /cross-review/i },
  { id: "internal-workstyle", pattern: /internal-workstyle/i },
  { id: "internal-cross-review", pattern: /internal-cross-review/i },
  { id: "CodeGraph", pattern: /codegraph/i },
];

function checkForbidden(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (ignored.has(entry.name)) continue;
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      checkForbidden(file);
      continue;
    }
    if (!/\.(md|mdc|mjs|json)$/.test(file)) continue;
    const relativeFile = relative(root, file).replaceAll("\\", "/");
    if (relativeFile === "scripts/validate.mjs") continue;
    for (const [index, line] of readFileSync(file, "utf8").split(/\r?\n/).entries()) {
      for (const rule of forbidden) {
        if (!rule.pattern.test(line)) continue;
        assert.fail(`${relativeFile}:${index + 1}: forbidden surface "${rule.id}"`);
      }
    }
  }
}
checkForbidden(root);

process.stdout.write("Manifests, skill invocation policies, shared prompt links, local links, English Markdown, and retired surfaces are valid.\n");
