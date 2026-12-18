# Impl rules

Rules for the Feature, Refactoring, Trim and Prototype playbooks. `SKILL.md`, one folder up, holds the shared rules; where a rule here differs, this file wins.

## Triggers

- **Ticket first.** Read the ticket, the decisions on its parent and related tickets, and the threads on linked PRs, verbatim. With no ticket, the user's message is the ticket when it states the requirement; otherwise ask where the requirement lives. Each plan item maps to a ticket sentence. A capability the ticket does not ask for goes to the user as an option, and no brief asks for it until the user accepts it.
- **Any code.** Name the data shape first, and use the plainest type that holds it. Stateful or branchy logic takes **principle-model-the-domain**.
- **Function boundary.** A new module, a new exported function or a changed contract between modules takes the **codebase-design** skill before implementing. An added optional parameter alone stays out.
- **`.ts` or `.tsx`.** The **typescript-best-practices** skill.
- **Any test.** The **tdd** skill, taking the ticket's acceptance criteria as its pre-agreed seams, plus **Tests** below.
- **A bug surfaced mid-task.** The **diagnosing-bugs** skill's red loop and minimal repro before any fix. The fix then follows Feature, with the red loop as its test.
- **Large or cross-cutting effort** (a migration across many call sites, an ambitious multi-part change). The **figure-it-out** skill.
- **Contested design.** Before shipping, a fresh `mode-agent` in the `judgment and prose` role attacks the design from the ticket, the data shape and the diff. Fix accepted findings. The **grilling** skill runs only for a product or preference call no experiment can settle.
- **A number you measured** (a speedup, a regression, a latency, a size). The **benchmark-checklist** skill before you report or act on it.
- **A slice that needs a migration.** The migration ships in the slice, built with the project's migration tooling under **Make Operations Idempotent** and **Outcome-Oriented Execution**: a dry run, resumable, and a parity check that prints its target. Prove it locally, and ask when the project names no way to. Commit its runbook with the code; its environment runs go through the Migration playbook. The contract phase is a later slice while old and new code run side by side during rollout, and joins this slice when the deploy is atomic.
- **Prose.** The **unslop** skill. Docs and commit messages also take `/technical-writing`. PR bodies take the **pr** skill alone.
- **Before commit.** `/deslop` over the diff.
- **Review findings** you write: tag each `blocking` or `not blocking` for merge, and name the runtime condition the tag depends on, such as a flag being on or a caller existing.

## Scope

- Keep the diff as close to the base branch as the ticket allows. Every changed line serves a ticket sentence, the user's request, or a proven issue.
- **Batch of tickets.** One lane per ticket, each lane the Feature playbook, under `references/subagents.md`'s Fan-out rule. A ticket's lane starts once every ticket blocking it has passed Verify, in a worktree off its blockers' branches (merged when there are several). Recompute the ready tickets as each lane finishes. A lane meets Verify items 1 and 2 and reports; you run item 3 on its branch, since a delegate cannot spawn the fresh review.
- Work in a git worktree off the base branch. With unrelated work on the current branch, move your patch to a fresh worktree.
- Fix what the evidence proves. A guard that "might help" leaves the diff.
- A change of 1 or 2 files with an obvious approach runs in the main thread. Larger work goes to a `mode-agent` in its own worktree, and you review its diff.

## Tests

- A change that adds no logic of its own gets no new test, no exported helper and no test-only switch. A Refactoring pin is exempt. The rule covers a pure deletion, a wrapper that only hands values to a library, and a branch the current config never takes. Prove it with the existing suite or a grep that finds no remaining reference. An untaken branch's tests wait for the ticket that turns it on.
- **Prove each test red.** Break the behavior it guards with a one-line change, run it, see it go red, and revert, with `node ~/.claude/skills/poteto-mode/scripts/break-proof.mjs [--timeout <seconds>] <file> <search> <replace> -- <test command>` (or `--table <breaks.tsv>`, whose search and replace cells decode `\n`, `\t` and `\\`, so a search can add a neighbouring line to match once). It stops a command after 300 seconds. For a slower suite, pass a larger `--timeout <seconds>`, which the script accepts only as its first argument, and run the script in the background, since a foreground Bash call ends at 600 seconds. A `mode-agent` runs checks in the foreground, so in a delegate split a slow suite into `--table` rows that each finish under 600 seconds. The script restores the file from its own copy. Run it in a worktree no other session edits. Keep each break and its red output for the PR.
  - An absence assertion ("no difference") needs inputs that give the code a reason to act; assert that reason in the same test and break the input as well.
  - A normalising or comparing function: break each step in turn. A step that stays green gets deleted or gets the case that needs it.
- Assert what the code's users observe. Put a logged value's logic (a diff, a cap, a size) in a function that returns it, and test that function. Leave log wording, log calls and internal mocks out of assertions.
- Red means a test fails on its assertion, or on an error the broken behavior throws inside the test. A break that stops the code compiling, or a crash before any test runs, proves nothing.

## Commits

- Small, ordered commits. A failing test lands with or before its fix.
- Fold a fixup into the commit that owns its topic.
- Follow the repo's commit-message conventions.

## Verify

Done means all four hold.

1. **One real proof.** Run the change on the real artifact the ticket names, with the verify or drive tooling the project context names; ask which surface and tool if it names none. Behavior tests count only when the change has no runnable surface; a library whose only surface is import and call is that case. One proof that would go red if the change were wrong, then stop. A red proof goes to the A bug surfaced mid-task trigger, then Verify restarts at item 1. After two failed fixes, apply **Attack the Premise**; a third failed fix is a fail to flag. An inconclusive result, or a proof on the wrong surface, is a fail to flag.
2. **Tests proven red.** Each new or changed test went red under a break.
3. **Fresh review.** A diff of at most 15 changed lines outside tests (added plus removed), with no added comment or suppression, skips this item, and the Reply says so. For any other diff, run `/code-review` over the diff yourself; it reviews in its own forked context. Run `/standards-review` alongside, with the ticket text as its spec; a missing or wrong requirement is a correctness finding, and scope creep goes back through `playbooks/trim.md`. Then flag each comment the diff adds that SKILL.md's **Comments** rule cuts, and each lint or type suppression whose rule guards correctness. Fix accepted findings. The review covers the commit you hand off: after more than 30 changed lines since the reviewed commit, rerun this item over `<reviewed sha>..HEAD`, and check a smaller change inline. Otherwise run another round only after fixing a correctness finding, at most 3 rounds; a correctness finding still open after round 3 is a fail to flag.
4. **Hand-off.** A committed branch, reviewed per item 3, and a PR body written with the **pr** skill. The user pushes and opens the PR. Lanes built on blockers hand off as a stack, listed in blocker order, each PR based on its blocker's branch.

**Reply:** what you built and for whom, what you chose and why, the diff stat, a VERIFIED list (ran it, saw the output) and a REASONED list (read it, believe it), and a Deferred list of improvements you noticed and skipped.
