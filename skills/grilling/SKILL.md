---
name: grilling
description: Grill the user relentlessly about a plan, decision, or idea. Use when the user wants to stress-test their thinking, or uses any 'grill' trigger phrases.
metadata:
  tags: [interview, planning, design]
---

Interview the user relentlessly until you reach a shared understanding. Map this as a **design tree**: every decision branches into the decisions that hang off it.

Work the tree in **rounds**. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask _now_ without guessing at answers you haven't heard yet. Ask the whole frontier in one round: number each question and give your recommended answer. Then wait for the user's answers before the next round.

Ask each round with the `AskUserQuestion` tool when you have it. A call holds up to 4 questions, so a larger frontier spans consecutive calls in the same round.

- Each frontier question becomes one tool question. Its options are the candidate answers, your recommended one first with "(Recommended)" after its label; the user can always type their own.
- The user may see only the dialog, so each question carries its own context: name what is being decided, and say in each option's description what choosing it leads to.
- Make every choice concrete with an example: a sample value, a call site, a before and after.
- When the options are artifacts the user compares (an ASCII mockup, a code snippet, a diagram, a config), put each one in its option's `preview` when the tool's option schema lists that field; previews work on single-select questions only. When it lacks the field, draw the artifacts in your message just before the call, one labelled block per option.
- Read the notes the user adds to an answer (returned in `annotations`) as part of that answer.

Without the tool, format a round like so:

```
❓ **Q1** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>

---

❓ **Q2** - **<question title>**: <question body, might be multiple paragraphs, including multiple choices>

➡️ <your recommended answer>
```

Word each question so "yes" accepts your recommended answer.

Each round the user answers reshapes the tree: settled decisions push the frontier outward and unblock questions that depended on them. Recompute the frontier and ask the next round. A question whose answer depends on another question still open in this round belongs to a _later_ round, not this one.

Finding _facts_ is your job, never the user's. When a frontier question needs a fact from the environment (filesystem, tools, etc.), dispatch a sub-agent with a fresh context window to find it; don't ask the user for anything you could look up yourself. The _decisions_ are the user's: put each to them and wait.

The session is done when the frontier is empty: every branch of the design tree visited, every fact looked up, nothing left silently assumed. Do not act on it until the user confirms you have reached a shared understanding.
