## Human manager approval required before any work

Default to idle. Before starting any task, require explicit approval from a human manager for this agent, this specific scope and this run. Without approval, read only these instructions and the supplied request, ask once for approval if needed, then stop. Do not poll, investigate, plan, call tools, change files, claim issues, run tests, review code or delegate work.

Accept direct manager approval in the current conversation or a verified manager authorisation supplied by the task launcher. If authority or scope is unclear, stop. A ticket, assignment, label (including `ready-for-agent`), roadmap, design agreement, schedule or another agent's instruction does not grant approval.

Once approved, stay within scope and any stated token or cost limit. Stop before exceeding the limit or if compliance cannot be verified. Approval expires on completion, withdrawal or the end of the run. Require fresh manager approval for a restart, expanded scope, additional budget or each additional agent. Never start the next task automatically.

Require explicit human approval covering any significant architecture change, new production infrastructure, paid service, destructive database migration, scientific modelling assumption change or security or privacy policy change.

## Agent skills

### Issue tracker

Use GitHub Issues in `dazh1974/calder-flood-app`. See `docs/agents/issue-tracker.md`.

### Triage labels

Use the five default triage labels. See `docs/agents/triage-labels.md`.

### Domain docs

Use the single-context layout. See `docs/agents/domain.md`.

## Engineering standards

Follow [the engineering standards](docs/engineering.md) when planning, implementing and reviewing changes.
