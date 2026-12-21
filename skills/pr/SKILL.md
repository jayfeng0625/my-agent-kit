---
name: pr
description: "Use when writing a PR body."
metadata:
  tags: [writing, pull-requests]
---

Write the PR body in this shape:

1. One sentence: what the change lets its user do.
2. For an API, tool or query change: the signature with one request example in a code block, and the index or store
   the query relies on.
3. Bullets, one fact each, in the order a caller meets them.

Keep to those three parts, as plain text under no heading or bold label. The ticket holds the why and the follow-ups.
Each bullet is one short sentence that says what happens and reads forward once. Use the repo glossary's terms. When
the diff fits two sentences, write only those.

Before drafting in a repo, read the bodies of its two most recent merged PRs by the user and match them.
