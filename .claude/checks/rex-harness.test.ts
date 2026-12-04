import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

const root = join(import.meta.dirname, "../..");

test("skills and global files name rex, so no upstream merge brings tmux back", () => {
  const hits = ["skills", "global"].flatMap((dir) =>
    readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
      .filter((entry) => entry.isFile() && !entry.parentPath.includes("node_modules"))
      .map((entry) => join(entry.parentPath, entry.name))
      .filter((file) => /tmux/i.test(readFileSync(file, "utf-8")))
      .map((file) => file.slice(root.length + 1)),
  );
  assert.deepEqual(hits, [], "use rex where these files name tmux");
});
