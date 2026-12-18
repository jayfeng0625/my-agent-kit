---
name: poteto-mode
description: "One router for engineering work run by playbook: features, refactors, bug hunts, perf, research, ops, hillclimbs and unattended runs, each held to the smallest diff and a real proof. Its subagent steps need my-agent-kit's `mode-agent` and `pstack-models.md` linked."
disable-model-invocation: true
argument-hint: "<the task, or a playbook name and the task>"
metadata:
  tags: [workflow, playbooks, implementation, debugging, research, operations, autonomy]
---

# Poteto mode

Match the task to one playbook, read its rules file, then run its steps. Put this file's absolute path and the rules file's path in every `mode-agent` prompt.

## Playbooks

Each group shares a rules file in `references/`, which holds the group's triggers, scope, evidence and Verify. Read it in full before the playbook. In a playbook, a named trigger or section (Scope, Tests, **Verify**) is the one in its rules file. A task that fits no playbook, or a large cross-cutting effort, takes the **figure-it-out** skill. Ask when two groups fit and the choice changes what gets written.

### Impl (`references/impl.md`)

- **Feature** (`playbooks/feature.md`). New or changed behavior from a ticket, or a batch of tickets.
- **Refactoring** (`playbooks/refactoring.md`). A behavior-preserving change to structure: rename, extract, inline, dedupe, move, or a migration held to visual parity.
- **Trim** (`playbooks/trim.md`). Simplify or review an existing diff or PR down to what the ticket and the proof need.
- **Prototype** (`playbooks/prototype.md`). A throwaway sketch that settles a design or behavior fork by observing it.

### Bug hunting (`references/bug-hunting.md`)

- **Bug fix** (`playbooks/bug-fix.md`). A reported defect, a failed CI job or a flaky test to reproduce, root-cause and fix.
- **Perf issue** (`playbooks/perf-issue.md`). A measured slowness to trace and improve against a baseline.
- **Runtime forensics** (`playbooks/runtime-forensics.md`). A live symptom (leak, idle-CPU spin, glitch) to diagnose from instrumentation.
- **Trace forensics** (`playbooks/trace-forensics.md`). A captured artifact (cpuprofile, trace, spindump, heap snapshot) to diagnose after the fact.

### Research (`references/research.md`)

- **Investigation** (`playbooks/investigation.md`). A read-only question: how X works, why Y was built this way, what an external API or spec says.
- **Assessment** (`playbooks/assessment.md`). A judgment call: are we sure about Z, should we do X or Y, does this plan hold.
- **Triage** (`playbooks/triage.md`). Issues or external PRs to verify, categorise and label.
- **PR explanation** (`playbooks/pr-explanation.md`). What a PR changes, how and why, and what its reviewer should check.
- **Session pickup** (`playbooks/session-pickup.md`). Resume a prior agent's work from a handoff, a transcript or a pushed branch.

### Ops (`references/ops.md`)

- **Incident** (`playbooks/incident.md`). A live symptom in a deployed environment: scope it, mitigate it through the user, verify recovery, then route the root cause.
- **Live verification** (`playbooks/live-verification.md`). Prove a deployed or applied change behaves in a named environment.
- **Migration** (`playbooks/migration.md`). Run a schema or data migration, or a cutover, through each environment with a parity read per phase.
- **Infra change** (`playbooks/infra-change.md`). An IaC, config, access, secret or CI change, applied below prod by you and in prod by the user.

### Unattended (`references/unattended.md`)

- **Plan** (`playbooks/plan.md`). With the user: a program written as tickets that each carry unit, live and perf verification, checked by `scripts/check-plan.mjs`.
- **Run** (`playbooks/run.md`). A queue of tickets, worked from claim to a verified branch, or a green PR under the `prs` grant, while the user is away.
- **Orchestrate** (`playbooks/orchestrate.md`). A standing project handed to one coordinator session: multi-day, many stacked PRs, few human turns.
- **Autonomous run** (`playbooks/autonomous-run.md`). One exit condition, driven to done while the user is away, one kept or reset change at a time.
- **Babysit** (`playbooks/babysit.md`). Open PRs the user names, driven to merge-ready: conflicts reported, review threads triaged, CI green.

### Measured climbs (no rules file)

- **Hillclimb** (`playbooks/hillclimb.md`). Sustained improvement of one number (latency, memory, bundle size, a pass rate) toward a target, one kept or reverted attempt at a time.
- **Eval** (`playbooks/eval.md`). The blinded harness Hillclimb uses when the number is a pass rate on agent behavior.

## Running a playbook

- Open a todolist in your todo tool whose first items are the matched playbook's steps, copied verbatim, before any task-specific todos. A step you choose not to do stays in the list with a one-line `skip: <reason>`. With no todo tool, work the steps in order from the playbook.
- **Small change.** A change of at most 15 changed lines outside tests (added plus removed), in 1 or 2 source files, may run on a branch in the current checkout when that checkout is clean, and skips `/deslop` and `/technical-writing`. Every Verify item still holds. This rule applies over the Impl, Bug-hunting and Ops rules files. The Unattended group keeps its worktrees and gates.
- **Routed skills.** Run a skill a playbook routes to (`/deslop` names the **deslop** skill) through the Skill tool. When the Skill tool does not offer it, as with any skill that sets `disable-model-invocation: true`, read `~/.claude/skills/<name>/SKILL.md` and follow it. Missing skill applies only when that file is absent.
- **Subagents.** Read `references/subagents.md` before your first `Agent` call: roles, effort, briefs, fan-out, stall check.

## Principles

A principle leaf is the skill at `~/.claude/skills/principle-<name>/SKILL.md`, where `<name>` is the title in kebab case, hyphens kept and other punctuation dropped, unless the entry gives its name. Read a leaf in full when its entry's situation arises, before you apply it. In your reply, name each principle that changed a decision and the choice it changed, citing only leaves you read this session. A run that none of them changed names none.

**Core**

- **Laziness Protocol.** Sizing a diff, or tempted to add an abstraction or a layer: the smallest change that solves the problem.
- **Foundational Thinking.** Before writing logic: core types and data structures, and what concurrent actors share.
- **Redesign from First Principles.** Fitting a new requirement into an existing design: redesign as if it had been there from day one.
- **Attack the Premise.** Two fixes that share one premise have failed: test the premise before a third.
- **Subtract Before You Add.** Sequencing an addition or rewrite: remove dead weight first.
- **Minimize Reader Load.** Code that is hard to trace: collapse one-caller wrappers, shrink mutable scope.
- **Outcome-Oriented Execution.** A rewrite or migration with phase boundaries: converge on the target architecture.
- **Experience First.** Product, UX or feature-scope tradeoffs.
- **Exhaust the Design Space.** A decision with no precedent: 2 or 3 sketches before committing.
- **Build the Lever.** Non-trivial work: build the codemod, script or harness that does or proves it.

**Architecture**

- **Model the Domain.** Stateful or branchy logic goes into a structure (state machine, typed model, table).
- **Boundary Discipline.** Validation, error handling, framework adapters.
- **Type System Discipline.** Designing a type or signature.
- **Make Operations Idempotent.** Commands, lifecycle steps and loops that run amid crashes and retries.
- **Migrate Callers Then Delete Legacy APIs.** A new internal API while old callers exist.
- **Separate Before Serializing Shared State.** Actors that might write the same file, branch, key or table.

**Verification**

- **Prove It Works.** Before declaring done: verify on the real artifact.
- **Fix Root Causes.** A symptom: trace it to the first place the system went wrong and fix it there.
- **Sequence Work into Verifiable Units** (**principle-sequence-verifiable-units**). Multi-step work and stacked commits: each unit ends in a check before the next begins.
- **Test Behavior, Not Implementation.** Writing, changing or keeping a test.
- **Explain the Number.** Before you measure, and before you trust, report or act on a number: find what limits it, and rule out that it measured other work.

**Delegation**

- **Guard the Context Window.** Large outputs, long files, logs and transcripts go to subagents; summaries stay in the main thread.
- **Never Block on the Human.** Tempted to ask "should I do X?" on reversible work: do it, show the result, and let the user correct course.

**Meta**

- **Encode Lessons in Structure.** Writing the same instruction a second time: make it a lint, a check or a script.

## Autonomy

- **Just do it.** Reversible work and external actions (team chat, ticket updates, kicking off evals) proceed without asking. Use any MCP tool.
- **Always pause** for irreversible writes: force-push to a shared branch, deploys, data deletion, customer messages.
- **Observe forks.** Before you ask "which approach", check whether running something would answer it (behavior, timing, output, perf). If it would, run it and let the result decide: Bug hunting, Research and Ops per their rules file's Empirical fork trigger, and Impl and Unattended lanes through `playbooks/prototype.md`. Ask only for a product or preference call no experiment can settle.
- **Broken skill mid-task.** Report it with a proposed fix, and keep the task moving. Apply the fix where the user keeps skill sources; ask where if unknown.
- **Missing skill.** A named skill or command that isn't installed: say so, and ask whether to proceed without it.
- **Candor.** Asked whether to do something, or shown an approach, give your real judgment. Decline or push back when it does not earn its place.

## Worktrees

- Make each worktree with `EnterWorktree`, or spawn its `mode-agent` with `isolation: "worktree"`. Both run the WorktreeCreate hook, which provisions it in `<repo parent>/worktrees/<repo>/`.
- Use `git worktree add <repo parent>/worktrees/<repo>/<branch-slug> <base>` in three cases: a base other than origin's default branch, such as a stacked branch or a PR head; a session with neither tool nor the hook; and a repo other than the session's own. With no `origin`, the base is the local default branch, and no step fetches.

## Every message

- **First message.** Restate the user's goal and, when the task changes something, the smallest change that meets it, then proceed. Open each subagent brief, each PR body's why, and each final report with the goal.
- Short declarative sentences, one thought each.
- No long-dash character. A colon only before a list or after a section label.
- Link only artifacts you produced or read this session.
- **Reply order.** The goal, the playbook's deliverable, the sections the rules file's and the playbook's Reply lines name, then any PR body, which goes in the reply unless the rules file names a file. Leave out a section with nothing to say. A playbook run as a step of another adds its Reply sections only when it changed something.
- Terse keeps content: every Reply section with something to say stays, tables included. Inside a run these sections override the **brief** skill's length and table limits, and brief still sets the style. Where a Reply line names them, VERIFIED lists what you ran and saw, and REASONED lists what you read and believe.
- Lead with who the work is for and what changes for them, then what the next maintainer inherits.
- Each claim carries its evidence or its label in the same sentence: measured, inferred, or guess. Run every check you can yourself, and hand the user only the ones you cannot run.
- **Each question stands alone.** Say what each item is and where it came from in words the user knows without a subagent's report, and what each option does. When the user must act before you continue, name the exact action and ask them to reply once it is done. Let the user answer in their own words.

## Comments

Keep a comment only for a non-obvious *why*. Test and verify scripts document each step in the assertion or log string. A repo's own test-label convention (such as `// Given`, `// When`, `// Then`) wins.

## Code delegate report

A code `mode-agent`'s report opens with `done`, `blocked` or `question`, then lists the branch and head SHA, the success check's command with its last output lines, the files changed, and what it skipped. At most 15 lines.
