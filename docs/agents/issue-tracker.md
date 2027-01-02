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
Closing blockers clears technical dependencies only.

## Planning and review

Use one milestone per release, an epic per capability and small independently verifiable issues beneath it. Add further sub-issues only where needed. Include problem, outcome, scope, exclusions, acceptance criteria, technical considerations, ADRs, tests, accessibility, dependencies and the [definition of done](../engineering.md#definition-of-done).

Leave planned tickets unassigned. Apply `ready-for-agent` when a ticket is fully specified for agent implementation. Omit the former manager approval label and boilerplate. A direct implementation request starts preflight. Labels and cleared blockers alone never start work. Follow [AGENTS.md](../../AGENTS.md) for scope, budgets and decisions requiring advance approval.

Before invoking an agent, configure launcher limits when a hard cap is needed. Repository instructions alone cannot prevent invocation or enforce token spending.

## Pull requests

Use GitHub Issues for requests. For an eligible issue, push the feature branch and open a draft PR against main unless the user requested local-only work. Include verification evidence and any limitations. A human must review and approve the PR before merge. Agents never merge.

## Wayfinding

Label the map issue `wayfinder:map` and its children `wayfinder:<type>`.
Use research, prototype, grilling or task as the type. Only claim the specific issue requested once its blockers are closed. Record the outcome and issue link under the map's decisions when authorised to update it. Stop after the requested task.
