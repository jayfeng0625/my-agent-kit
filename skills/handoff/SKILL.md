---
name: handoff
description: Compact the current conversation into a handoff document for another agent to pick up.
argument-hint: "[offline|session] What will the next session be used for?"
disable-model-invocation: true
metadata:
  tags: [handoff, context]
---

Write a handoff document summarising the current conversation so a fresh agent can continue the work. Save to the temporary directory of the user's OS (`$TMPDIR`, else `/tmp`; `%TEMP%` on Windows) - not the current workspace.

Start the document with the date and time you wrote it, and tell the next agent that every claim was true then but may have moved on: check any state (branches, PRs, issues) before acting on it.

Include a "suggested skills" section in the document, naming which skills the next agent should call the Skill tool for. A skill whose SKILL.md sets `disable-model-invocation: true` cannot be loaded with the Skill tool, so list it apart, as `/<name>` for the user to type.

Do not duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead.

The handoff file is temporary, so record each durable finding where the next session will look, and reference it from the handoff. A gotcha that will outlive the current branch goes in the repo doc or skill that owns its command, or to the user as a proposed edit.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.

The first word of the arguments picks the **target**, and the rest is that description:

- **`offline`**, the default when the first word is neither target: save the document to the temporary directory as above.
- **`session`**: send the document to a new Claude Code session, with no file:
  1. Open the session in a Rex tab with the `rex` skill: `rex window new <label> -c <project dir> --json -- claude --model opus --permission-mode auto --name <label>`, where `<label>` names the next session's focus in two to four hyphenated words. Start `claude` with no prompt and no `-p`, so the session stays interactive.
  2. Once `<label>` shows in `ListAgents`, send the document with `SendMessage`, its first line stating the task.
  3. Tell the user the tab's name.
