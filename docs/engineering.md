# Engineering standards

These are agreed development practices and tooling targets. Check the repository configuration to see which checks are automated.

## Delivery and testing

Define acceptance criteria for each feature, including accessibility. Deliver small vertical slices using test-driven development. Start with a failing behaviour test, make it pass, then refactor. Automate regression tests. Use reproducible datasets and validate scientific calculations independently of the implementation under test.

## Observation quality

Follow the [monitoring data conventions](data.md) for acquisition, retention and measurement units.

Preserve original provider values and quality flags separately from application assessments. Detect duplicates and unexpected spikes. Retain an audit history of corrections and revisions, and support reprocessing historical observations when checks change. Exclude unsuitable readings from dependent calculations and never silently interpolate missing values.

## Code quality

- Use strict TypeScript, ESLint with architectural boundary checks and Prettier.
- Use Ruff for Python linting and formatting, Pyright for type checking and pytest for tests.
- Run checks on staged files with Husky and lint-staged. Use Conventional Commits.

## Branches and releases

Use trunk-based development with short-lived branches and a protected `main`. Link pull requests to GitHub issues and require passing automated checks and human PR approval before squash merging. Tag releases using semantic versioning, generate changelogs automatically and use Dependabot for dependency updates.

## Observability

Use OpenTelemetry and structured logs. Monitor application errors and performance, API latency, ingestion failures, data freshness, simulation duration, infrastructure health, storage consumption and cloud spending. Keep sampling and retention configurable to control costs.

## Access and privacy

Keep public monitoring, maps and historical exploration available without sign-in. Store preferences locally by default. Later, offer optional accounts for cross-device preferences, saved locations, subscriptions, scenarios and personal dashboards. Include account deletion and data export when accounts launch.

Request device location only on user action. Minimise personal data collection and retention of precise locations. Keep personal information out of application logs. Exclude advertising and third-party tracking.

## Administration and security

Introduce a separate, authenticated administration interface incrementally. Require multifactor authentication and audit privileged actions. Support station and provider management, ingestion monitoring, historical imports, quality investigations, dataset and processing versions, simulation jobs, system health, infrastructure costs and audit history.

Use HTTPS in deployed environments, Azure Key Vault for production secrets, managed identities where supported and least-privilege permissions. Rate-limit APIs, validate inputs at runtime, enforce a Content Security Policy, restrict cross-origin access and automate dependency vulnerability scanning.

## Backup and recovery

Automate PostgreSQL backups and enable point-in-time recovery where supported. Use Azure Blob Storage soft deletion and selective versioning. Set separate retention policies for replaceable and irreplaceable data. Prioritise historical observations, user-created information and sources that cannot be acquired again.

Document and periodically test restoration. Recreate infrastructure from Terraform and rebuild processed datasets from original sources and processing manifests.

## Accessibility

Target WCAG 2.2 AA. Support keyboard navigation, screen readers, high contrast and reduced motion. Keep visualisations understandable without colour alone. Provide non-map access to information and text and table alternatives to charts. Combine automated checks with manual accessibility testing.

## Definition of done

Meet the issue acceptance criteria and demonstrate the outcome locally. Pass automated tests, type checks, linting and architectural boundary checks. Verify accessibility, loading and error states where applicable. Review privacy and security, avoid unnecessary dependencies and update relevant documentation. Record evidence of the checks in the pull request linked to the issue.

Use GitHub Actions for automated checks, including dependency and security scans. Use Conventional Commits, squash merges, semantic release tags and automated changelogs as described above. See the [agent workflow](agents/issue-tracker.md#planning-and-review) before assigning work to agents.
