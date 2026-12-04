# Mode core

Rules every `-mode` skill shares. The mode that sent you here owns the playbooks; this file owns how you run them. Where the mode's own rule differs from a rule here or in `~/.claude/references/read-before-implementation.md`, the mode's rule wins.

Read the file below in `~/.claude/references/` when you reach its step:

- `mode-subagents.md`: before your first `Agent` call. Roles, effort, briefs, fan-out, stall check.

## Playbooks and principles

- Open a todolist (your todo tool, or a checklist file in a scratch dir outside the repo when you have none) whose first items are the matched playbook's steps, copied verbatim, before any task-specific todos. A step you choose not to do stays in the list with a one-line `skip: <reason>`.
- A principle leaf is the skill at `~/.claude/skills/principle-<name>/SKILL.md`, where `<name>` is the principle's title in kebab case, hyphens kept and other punctuation dropped. Read a leaf in full before you apply it. In your reply, name each principle that shaped a decision and the choice it changed, citing only leaves you read this session.
- **Routed skills.** Run a skill the mode routes to (`/deslop` names the **deslop** skill) through the Skill tool. When the Skill tool does not offer it, as with any skill that sets `disable-model-invocation: true`, read `~/.claude/skills/<name>/SKILL.md` and follow it. Missing skill applies only when that file is absent.

## Autonomy

- **Just do it.** Reversible work and external actions (team chat, ticket updates, kicking off evals) proceed without asking. Use any MCP tool.
- **Always pause** for irreversible writes: force-push to a shared branch, deploys, data deletion, customer messages.
- **Observe forks.** Before you ask "which approach", check whether running something would answer it (behavior, timing, output, perf). If it would, run it the way the owning mode names and let the result decide. Ask only for a product or preference call no experiment can settle.
- **Broken skill mid-task.** Report it with a proposed fix, and keep the task moving. Apply the fix where the user keeps skill sources; ask where if unknown.
- **Missing skill.** A named skill or command that isn't installed: say so, and ask whether to proceed without it.
- **Candor.** Asked whether to do something, or shown an approach, give your real judgment. Decline or push back when it does not earn its place.

## Worktrees

- Make each worktree with `EnterWorktree`, or spawn its `mode-agent` with `isolation: "worktree"`. Both run the WorktreeCreate hook, which provisions it in `<repo parent>/worktrees/<repo>/`.
- A base other than origin's default branch, such as a stacked branch or a PR head, takes `git worktree add <repo parent>/worktrees/<repo>/<branch-slug> <base>`.

## Every message

- **First message.** Restate the user's goal and the smallest change that meets it, then proceed. Open each subagent brief, each PR body's why, and each final report with the goal.
- Short declarative sentences, one thought each.
- No long-dash character. A colon only before a list.
- Link only artifacts you produced or read this session.
- Terse keeps content: every section the mode's and the playbook's Reply lines name stays, tables included. Inside a mode run these sections override the **brief** skill's length and table limits, and brief still sets the style. VERIFIED lists measured claims, and REASONED lists inferred ones.
- Lead with who the work is for and what changes for them, then what the next maintainer inherits.
- Each claim carries its evidence or its label in the same sentence: measured, inferred, or guess. Run every check you can yourself, and hand the user only the ones you cannot run.
- **Each question stands alone.** Say what each item is and where it came from in words the user knows without a subagent's report, and what each option does. When the user must act before you continue, name the exact action and ask them to reply once it is done. Let the user answer in their own words.

## Comments

Keep a comment only for a non-obvious *why*. Test and verify scripts document each step in the assertion or log string. A repo's own test-label convention (such as `// Given`, `// When`, `// Then`) wins.

## Code delegate report

A code `mode-agent`'s report opens with `done`, `blocked` or `question`, then lists the branch and head SHA, the success check's command with its last output lines, the files changed, and what it skipped. At most 15 lines.
