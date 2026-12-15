import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const skill = join(import.meta.dirname, "../../skills/poteto-mode");

const read = (path: string) => readFileSync(join(skill, path), "utf8").replace(/^```[\s\S]*?^```/gm, "");

const section = (body: string, heading: string) => body.split(/^## /m).find((part) => part.startsWith(`${heading}\n`)) ?? "";

type Group = { name: string; rules: string | undefined; playbooks: string[] };

const groups: Group[] = section(read("SKILL.md"), "Playbooks")
  .split(/^### /m)
  .slice(1)
  .map((part) => ({
    name: part.split(" (")[0] ?? "",
    rules: part.match(/^.*\(`(references\/[\w-]+\.md)`\)/)?.[1],
    playbooks: [...part.matchAll(/^- \*\*.+?\*\* \(`(playbooks\/[\w-]+\.md)`\)/gm)].map((match) => match[1] ?? ""),
  }));

const verifyCount = (rules: string) => section(read(rules), "Verify").match(/^\d+\. /gm)?.length ?? 0;

const numbers = (list: string) => {
  const range = list.match(/^(\d+) to (\d+)$/);
  return range ? [Number(range[1]), Number(range[2])] : [...list.matchAll(/\d+/g)].map((match) => Number(match[0]));
};

const every = ["SKILL.md", ...["playbooks", "references"].flatMap((dir) => readdirSync(join(skill, dir)).map((name) => `${dir}/${name}`))];

test("the index lists every playbook file exactly once", () => {
  const indexed = groups.flatMap((group) => group.playbooks).sort();
  assert.deepEqual(indexed, readdirSync(join(skill, "playbooks")).map((name) => `playbooks/${name}`).sort());
});

test("every path a file names exists", () => {
  for (const file of every) {
    for (const match of read(file).matchAll(/`((?:playbooks|references|scripts)\/[\w.-]+\.\w+)`/g)) {
      assert.ok(existsSync(join(skill, match[1] ?? "")), `${file} names ${match[1]}`);
    }
  }
});

test("no file names a retired mode or reference", () => {
  for (const file of every) {
    assert.doesNotMatch(read(file), /mode-core|mode-subagents|\b(?:impl|ops|research|bug-hunting|dark-factory)-mode\b/, file);
  }
});

for (const group of groups) {
  const { rules } = group;
  if (rules === undefined) continue;
  const body = read(rules);
  const texts = [body, ...group.playbooks.map(read)];

  test(`${rules} ends with ## Verify`, () => {
    const headings = body.match(/^## .+$/gm) ?? [];
    assert.equal(headings.at(-1), "## Verify");
  });

  test(`${group.name} names only triggers its rules file defines`, () => {
    const triggers = new Set(
      [...section(body, "Triggers").matchAll(/\*\*(.+?)\*\*/g)].map((match) => (match[1] ?? "").replace(/\.$/, "")),
    );
    for (const text of texts) {
      for (const match of text.matchAll(/\bthe ((?:[\w`.'-]+ ){0,6}?[\w`.'-]+) trigger\b/g)) {
        const name = (match[1] ?? "").split(/\bthe /).at(-1) ?? "";
        assert.ok(triggers.has(name), `"the ${name} trigger" names no trigger in ${rules}`);
      }
    }
  });

  test(`${group.name} names only Verify items that exist`, () => {
    const references = texts.flatMap((text) => [
      ...[...text.matchAll(/\bitems? ([\d, and to]+?) of \*\*Verify\*\*/g)].map((match) => [rules, match]),
      ...[...text.matchAll(/\bthe Impl rules' Verify items? ([\d, and to]+\d)/gi)].map((match) => ["references/impl.md", match]),
    ]) as [string, RegExpMatchArray][];
    for (const [target, match] of references) {
      for (const item of numbers((match.at(-1) ?? "").trim())) {
        assert.ok(item >= 1 && item <= verifyCount(target), `"${match[0]}" in ${group.name}: ${target} has ${verifyCount(target)} Verify items`);
      }
    }
  });
}
