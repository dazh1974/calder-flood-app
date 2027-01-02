# GitHub Issues

Track issues and specs in `dazh1974/calder-flood-app` using `gh`.
Before creating the first issue each session, verify the target with
`gh repo view --json nameWithOwner`. Stop if it differs.

- Publish with `gh issue create --title "..." --body "..."`.
- Fetch with `gh issue view <number> --comments`.
- List open issues with `gh issue list --state open`. Filter with `--label`.
- Change labels with `gh issue edit <number> --add-label` or `--remove-label`.
- Explain the resolution with `gh issue comment` before `gh issue close`.

Use GitHub sub-issues and blocking dependencies where available.
Otherwise, put `Part of #<parent>` and `Blocked by: #<number>` in
the child issue and list it in the parent's task list.
Closing blockers clears technical dependencies only. Every agent action still requires [human manager approval](../../AGENTS.md).

## Planning and approval

Use one milestone per release, an epic per capability and small independently verifiable issues beneath it. Add further sub-issues only where needed. Include problem, outcome, scope, exclusions, acceptance criteria, technical considerations, ADRs, tests, accessibility, dependencies and the [definition of done](../engineering.md#definition-of-done).

Leave planned tickets unassigned and marked awaiting manager approval. A human manager names the agent, issue, permitted scope and run, plus any token or cost ceiling. Supply the approval directly or through a verified launcher. Require fresh approval for each new run or agent. A label change or ticket comment alone cannot start work.

Before invoking an agent, the operator must verify approval and configure launcher limits when a hard cap is needed. Repository instructions alone cannot prevent invocation or enforce token spending.

## Pull requests

**PRs as a request surface: no.**

## Wayfinding

Label the map issue `wayfinder:map` and its children `wayfinder:<type>`.
Use research, prototype, grilling or task as the type. Only claim the specific issue authorised for this run once its blockers are closed. Record the outcome and issue link under the map's decisions when authorised to update it. Stop after the approved task.
