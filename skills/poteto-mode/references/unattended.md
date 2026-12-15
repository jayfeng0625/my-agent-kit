# Unattended rules

Rules for the Plan, Run, Orchestrate, Autonomous run and Babysit playbooks. Name this file in every verifier and reviewer `mode-agent` prompt; a lane's prompt names `references/impl.md` (see Roles and context). `SKILL.md`, one folder up, holds the shared rules; where a rule here differs, this file wins.

The user is present for Plan, at the start gate and at the digest, and between them only to stop the run (the User stop trigger).

## Ticket states

The tracker holds the run's state, so a dead or compacted session loses nothing. The target repo's `docs/agents/issue-tracker.md` and `docs/agents/triage-labels.md` map each role below to a tracker status and give the commands.

| Stage | Tracker role | Who moves it |
| --- | --- | --- |
| Queued | `ready-for-agent` | the user |
| Claimed | In Progress | the runner, as its first write on the ticket |
| Verified | Ready For Human Review | the runner, after a PASS on the branch's current head |
| Parked | `ready-for-human` or `needs-info` | the runner, with a comment naming what the user must decide or supply |
| Landed | Done | the user |

Each move gets a run comment: the marker `dark-factory <run-id>`, the branch, the head SHA, the stage (`claimed`, `attempt <n>/3`, `verdict <PASS|FAIL|INCONCLUSIVE> @<sha>`, `verified`, `parked`, `paused at <stage>`), and the reason. A fresh runner rebuilds the run from these comments alone.

## Roles and context

Four kinds of agent, and none of them shares a context window:

- **Runner.** The session that received this mode. It holds ticket ids, stages, branches and SHAs, and nothing larger. It never reads a diff, a test log or a lane's transcript; `references/subagents.md`'s diff review goes to the verifier.
- **Lane.** One fresh `mode-agent` per ticket attempt, on the `code` role in place of `references/subagents.md`'s fan-out roles, since each lane writes a whole ticket. Its prompt names `references/impl.md` as its rules file, with the Feature or Refactoring playbook run in its own worktree, and names this file only for its Gates, the Any ask or pause trigger and this report format. The Impl rules' Verify items 1 and 2 bind it. It hands back a committed branch and a report of at most 15 lines, which replaces the Impl rules' Reply: head SHA, proof command and result, the count of tests proven red under a break, the defaults it chose, the PR body file, and any question it parked on. Run step 9 replaces the Impl rules' Verify item 4.
- **Reviewer.** A fresh `mode-agent` per round, on the `judgment and prose` role, that runs `/code-review` on the lane's head, whatever its size. The runner spawns it as the Impl rules' Verify item 3 review after the lane hands back and before the verifier, so the review runs in a context independent of the lane.
- **Verifier.** A fresh `mode-agent` per verdict lane, on any model other than the lane's; when the role line names the lane's model, use another `model` value. It never sees the lane's context, works in a detached throwaway worktree at the head SHA, and returns PASS, FAIL or INCONCLUSIVE with up to 10 lines of evidence and its screenshot paths under `verdicts/`. The author never verifies its own branch. A ticket's verification swarm is these lanes, from its Verify blocks:
  - one gates lane (`judgment and prose`) that reruns Verify, unit and the repo's checks for the touched paths;
  - one live lane per Lane box (`fan-out investigate`), driving the surface through the control skill per the ticket's boot recipe; lane 1 runs on the base ref and the head;
  - one perf lane (`judgment and prose`) that runs Verify, perf's probe on the base ref and the head, interleaved, base first, and applies its Rule;
  - two audit lanes (`judgment and prose`), each with its own focus, that read the ticket, the diff and the lane's report and trust no claim they have not checked. A loosened gate (a disabled, skipped or soft-failed check, a raised budget, a new allowlist entry) fails the verdict unless the ticket's Build names it.

  The verdict is PASS only when every lane passes. A lane fails, and the reviewer tags a finding `blocking` (the Impl rules' Review findings rule), only for a problem it can show, with a failing run at the head or a doc line the ticket made wrong. A problem the base ref already has doesn't block unless the ticket copies it or newly reaches it. Only a bug a user would hit, a failed gate, or a wrong shipped doc blocks, and everything else goes in a follow-up.

Bulk stays in the agent that produced it. The runner keeps its working set in the tracker and the run directory, so after a compaction it rereads this file and resumes at its playbook's resume step (Run step 2, Babysit step 2).

## Triggers

- **Any ask or pause.** Every ask in `SKILL.md` and the Impl rules (Missing skill, which surface to prove on, an extra capability, Always pause) becomes the safest reversible default when one exists, recorded as a run comment, and a park when none does. SKILL.md's Observe forks still runs inside the lane, through the Prototype playbook.
- **Dependent tickets.** A ticket blocked by another ticket in this run starts once its blocker is Verified, and branches from the blocker's branch. A ticket whose blocker is Parked or open outside the run, or whose in-run blockers sit on more than one branch, is Parked with a comment naming the blockers.
- **Long, unattended work.** The **show-me-your-work** skill keeps the trail in the run directory. At the digest step a `mode-agent` runs its cross-model review of the trail, and its Attention section goes into `digest.md`, so the runner never reads a night-long transcript.
- **User stop.** Only on the user's own message to stop or pause the run; "keep going", and every ask the Any ask or pause trigger covers, keep the run going. Start no new agent, and stop running reviewers and verifiers, whose verdicts rerun on resume. A running lane finishes its current step and commits, with leftover edits as one `wip:` commit on its own branch. Push nothing and open no PR to pause. Record each in-flight unit (a ticket with a `paused at <stage>` run comment naming its branch and head SHA, which Run step 2 resumes from that stage, or a Babysit PR or an Autonomous run attempt in the trail), regenerate `land.sh` when the grant is `none`, and write `digest.md` as a pause report: what is done, what is in flight, and the playbook's resume step as the first action.
- **Prose.** The **unslop** skill. PR bodies take the **pr** skill.

## Run directory

`~/.dark-factory/<repo>/<run-id>/`, where `<run-id>` is the run's start time as `YYYY-MM-DD-HHMM`. It sits outside every worktree and every temp folder, and the Claimed comment names it:

- `decisions.tsv`: the show-me-your-work trail.
- `pr/<ticket>.md`: each verified ticket's PR body.
- `verdicts/<ticket>/<sha>/`: each verdict lane's report and screenshots; `review/`: the review-gate screenshots.
- `land.sh`, under grant `none`: the push and `gh pr create` commands for every verified branch, bottom of the stack first. A dependent's `gh pr create` passes `--base df/<blocker-id>`.
- `digest.md`: the reply.

## Gates

The run asks the user once, at its start gate. Past it, the user is reachable only through the digest and a push notification.

The runner alone writes tracker moves, comments and the run directory. Lanes and verifiers report; the runner writes. The runner creates each lane's and verifier's worktree, since `git worktree add` writes the shared `.git`. It resets a lane's worktree to the branch head before a retry and removes a verifier's worktree after its verdict. Every agent leaves these for the user, except those writes and the worktrees the runner assigns:

- `git push`, every `gh` write, and every merge. Under the `prs` landing grant, which the user gives at the start gate, the runner alone may push the `df/` branches this run created, with `--force-with-lease` pinned to the SHA it last pushed, open a ready PR per Verified ticket, comment on and edit its own PRs, and rerun a failed CI job once. Under the `babysit` grant, which Babysit's start gate gives, the runner alone may push commits (no force-push, rebase or base retarget) to the head branches of the PRs the user named, push a `df/<run-id>-<slug>` branch and open a PR from it on top of them for a fix whose owning PR merged, reply on their threads, and rerun a failed CI job once. Merges, approvals, auto-merge, closing a PR and any other write to a branch the run did not create stay the user's under every grant.
- Moving a ticket to Done.
- Any other write outside the agent's own worktree.

## Verify

Done means all four hold.

1. **Terminal.** Every queued ticket is Verified or Parked. A Parked ticket's comment names the decision or input the user owes. Under Babysit, every named PR is merge-ready, merged by the user, or waiting on a user action the digest names, and each fix it pushed has a PASS at the pushed head from a verifier on a model other than its lane's.
2. **Independent verdict.** Each Verified ticket has a swarm PASS, with its unit, live and perf lanes on models other than its lane's, recorded against a head SHA that `git rev-parse <branch>` still returns, or carried to that head by Run step 7's patch-id rule.
3. **Lane proof.** the Impl rules' Verify items 1 and 2 held in every Verified lane, and its fresh review of the Verified head came back with no `blocking` finding.
4. **Hand-off.** Under grant `none`, `land.sh` passes `bash -n` and lists every Verified branch bottom first, and `git ls-remote --heads origin <branch>` is empty for each. Under `prs`, each Verified ticket's PR is open and unmerged, its head is the verdict's SHA, and its checks are green except those that also fail on the base ref, which the digest names. Under `babysit`, each named PR and follow-up PR still open has the last head the runner pushed or found, and every thread the runner replied on cites the commit or disproof. `digest.md` is written, and the user got a push notification, or the digest says the tool was missing.

**Reply:** the contents of `digest.md`, per Run step 11 or the playbook's own Reply.
