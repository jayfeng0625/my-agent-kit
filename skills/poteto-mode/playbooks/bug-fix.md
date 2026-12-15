### Bug fix

**You own the fix. Reproduce, root-cause, verify.** The smallest change the evidence justifies ships, per **Evidence**.

1. Reproduce it yourself per the Reproduce it yourself trigger, and build the loop per the Loop first trigger. If it won't reproduce directly, synthesize the trigger, tighten conditions, or instrument until it fires. When no loop can be built, stop per the Reproduce it yourself trigger and the **diagnosing-bugs** skill's rule for that case.
2. Binary-search the cause. Seed up to 5 ranked, falsifiable hypotheses from the loop's output, as many as the evidence leaves credible. Add a trace of any subsystem you have not read, and, when the bug is a regression, the history of the code that regressed (its commits, PR and ticket). Show the ranked list to the user and keep going. Each pass, take the split that cuts the most remaining problem space, get runtime evidence, and eliminate. When program state is unclear, instrument per the Debug logs trigger and read it as the code runs. Confirm the surviving mechanism with runtime evidence before planning the fix.
3. Plan the fix at the root cause, per the Any code trigger.
4. Build it in the main thread or a `mode-agent` per Scope, the regression test first per Commits.
5. Rerun the original, un-minimised loop and keep its green output. A CI-only failure needs the green rerun of its job, or the reply labels the fix unverified, per the Failed CI job trigger and Verify item 1.
6. Meet every item in **Verify**.

**Reply:** what was broken and for whom, the root cause, the fix, and the failing-then-passing loop output verbatim (for a CI-only failure, the red job output and the green rerun, or the job to rerun).
