import test from "node:test";
import assert from "node:assert/strict";
import {
  readdirSync,
  readFileSync,
  existsSync,
  mkdtempSync,
  writeFileSync,
  unlinkSync,
  rmdirSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../skills/", import.meta.url));
const read = (f) => readFileSync(f, "utf8");
const run = (file, ...args) =>
  spawnSync(process.execPath, [join(root, file), ...args], { encoding: "utf8" });
const result = (file, ...args) => {
  const p = run(file, ...args);
  assert.equal(p.status, 0, p.stderr);
  return JSON.parse(p.stdout);
};
test("Each skill is self-contained and listed", () => {
  const index = read(join(root, "../README.md"));
  const folders = readdirSync(root);
  assert.equal(folders.length, 24);
  for (const name of folders) {
    const path = join(root, name),
      md = read(join(path, "SKILL.md"));
    assert.ok(index.includes("(skills/" + name + "/SKILL.md)"));
    assert.ok(md.split(/\r?\n/).includes("name: " + name));
    assert.ok(read(join(path, "agents/openai.yaml")).includes("$" + name + "."));
    const tools = Array.from(md.matchAll(/\]\(((?:scripts|assets)\/[^)]+)\)/g), (m) => m[1]);
    assert.ok(tools.length > 0, name);
    for (const f of tools) assert.ok(existsSync(join(path, f)), f);
  }
});
test("Thresholds are applied before rounding", () => {
  for (const name of ["audit-color", "design-color-roles"]) {
    const f = name + "/scripts/contrast.mjs";
    assert.equal(result(f, "000000", "#FFFFFF").ratio, 21);
    assert.equal(result(f, "777777", "ffffff").meets4_5, false);
    assert.notEqual(run(f, "#fff", "000000").status, 0);
  }
});
test("Corner overlap, gutters and zero arc", () => {
  const f = "shape-interface/scripts/radius.mjs";
  assert.equal(result(f, "48", "1", "7", "120", "40").inner, 12);
  assert.equal(result(f, "8", "1", "7").concentric, false);
  assert.equal(result("plan-layout/scripts/fit.mjs", "919", "24", "16", "220", "440", "180").spare, -1);
});
test("Medians support even samples and zero baselines", () => {
  const r = result("improve-load/scripts/compare.mjs", "0,0,0", "8,2,4,6");
  assert.equal(r.after.median, 5);
  assert.equal(r.percent, null);
});
test("Token graph fails closed on ambiguous or unresolved leaves", (t) => {
  const d = mkdtempSync(join(tmpdir(), "token-test-")),
    path = join(d, "example.json");
  t.after(() => {
    unlinkSync(path);
    rmdirSync(d);
  });
  const resolve = (data) => {
    writeFileSync(path, JSON.stringify(data));
    return run("audit-tokens/scripts/resolve.mjs", path);
  };
  assert.equal(resolve({ a: { $value: 0 }, b: { $value: "{a}" } }).status, 0);
  for (const value of [null, "", "{a}", "{missing}"])
    assert.equal(resolve({ a: { $value: value } }).status, 1);
  assert.equal(resolve({ "a.b": { $value: "{x}" }, a: { b: { $value: 1 } } }).status, 1);
});
test("Every published example is indexed and links to the installed files", () => {
  const index = read(join(root, "../README.md"));
  for (const name of readdirSync(root)) {
    const folder = join(root, name);
    const example = read(join(folder, "EXAMPLE.md"));
    assert.ok(index.includes("(skills/" + name + "/EXAMPLE.md)"), name);
    assert.match(example, /## Try it\s+> .+/);
    assert.match(example, /## Check the answer\s+\S/);
    const links = [...example.matchAll(/\]\(([^)]+)\)/g)].map(m => m[1]);
    assert.ok(links.includes("SKILL.md") && links.length >= 2, name);
    for (const link of links) assert.ok(existsSync(join(folder, link)), link);
  }
});
