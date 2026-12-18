# Research rules

Rules for the Investigation, Assessment, Triage, PR explanation and Session pickup playbooks. `SKILL.md`, one folder up, holds the shared rules; where a rule here differs, this file wins.

## Triggers

- **Read-only.** Research changes no tracked file. The files a routed skill writes as its output (a research file, triage's out-of-scope notes, a glossary or ADR edit during grilling) and SKILL.md's broken-skill fix are the only exceptions. The reply lists each out-of-scope note for the user to commit, and a posted comment links one only after the user pushes it. A PR checkout, a build or a test run goes in a worktree outside the repo.
- **Routing a question.** A how question is answered by tracing the code from its entry point. A motivation question is answered from the history: the commits, PRs and tickets that introduced the code. When the history is silent, answer from the code and its comments, and label the rest inferred. Docs, APIs or specs outside the repo take the **research** skill. A question that spans two of them takes both, and the deliverable carries both outputs.
- **User-named source.** When the user names a source or a section, open the answer with what it offers for their question.
- **Explaining code.** Reuse the names and diagrams the code already uses, and map each new term to them the first time you use it.
- **Empirical fork.** SKILL.md's Observe forks runs here as the smallest script that shows the answer, in a scratch dir outside the repo, with its output cited.
- **Labelling a ticket.** Use the project's triage labels; with none, follow the triage skill's own path (it names `/setup-issue-tracker`). Map each verification outcome to a state per the triage skill: confirmed to a ready state, refuted to wontfix, insufficient detail from the reporter to needs-info with what is missing. A ready-for-agent label needs an established approach, and for a bug an established cause too. A check your own environment blocks goes to the user with what it needs.
- **Long transcript or bulk output.** Parse it in a `mode-agent` and keep the reduced result in the main thread (**Guard the Context Window**).
- **Prose.** The **unslop** skill, the reply included. A research file also takes `/technical-writing`.

## Evidence

- Cite each claim to where it lives: a `file:line`, a commit, a PR or ticket thread, a doc URL, or a command and its output. Read the primary source; a write-up of it is a lead to follow.
- A premise counts as a claim. Which store is the source of truth, which code path runs live, which config is in force: trace each in the code before an answer or a plan builds on it.
- A claim from a prior session, a ticket or a subagent report is an input to check. Re-read its source before you repeat it.

## Verify

Done means all three hold.

1. **Traced.** Every premise in the deliverable is traced per **Evidence**. Every other claim meets **Evidence** or, when it cannot be traced, carries SKILL.md's label.
2. **Fresh check.** For every playbook but Investigation, a fresh `mode-agent`, spawned per `references/subagents.md`, opens each citation in the deliverable and confirms it backs its claim. Fix or relabel each one that fails.
3. **Hand-off.** The deliverable is in the reply, or in the file a routed skill writes. `git status` shows only the exceptions **Read-only** allows. Follow-up code work names the playbook that owns it, such as Feature.

**Reply:** the playbook's deliverable.
