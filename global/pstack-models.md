# pstack model configuration. One line per role. Delete a line to fall back to the skill default.
# Entry: `<model> [effort]`. Model: opus, fable, sonnet, or haiku (the Agent tool's `model` values). Effort: low, medium, high, or xhigh (its `effort` values, capped at xhigh). An entry with no effort runs at the session's effort.
# `inherit` as a model: the entry runs on the parent session's model (omit `model`).
# Routing: judgment and routine fan-out on sonnet; everything else on opus. fable runs only per the Roles rule in poteto-mode's references/subagents.md.
code: opus medium
judgment and prose: sonnet high
fan-out routine: sonnet high
fan-out investigate: opus medium
