## Agent workflow

A direct task request is sufficient to begin routine work. No separate manager approval is needed for each agent, run, code edit, test or commit. Stay within the requested scope and any stated cost or token limits. Stop before exceeding a limit or if compliance cannot be verified. Never select or start another task automatically.

When asked to implement an eligible issue, follow the repository's implement-issue skill. Push only the feature branch and open a draft PR without asking again unless the user requests local-only work. Require human review and approval before merging. Agents must never merge or push directly to main.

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
