---
name: implement-issue
description: Implement one requested Calder Flood GitHub issue in the current Codex session, through a feature branch and draft pull request. Never select work automatically.
---

# Implement one issue

## Before any tools

A direct request such as `$implement-issue #42` is sufficient for routine implementation, testing, a feature branch push and a draft PR. If the target is missing or ambiguous, ask for one positive issue number. Never delegate, poll or select another issue. Respect budget limits and exceptional decisions in AGENTS.md.

## Preflight

1. Read AGENTS.md and docs/agents/issue-tracker.md. Confirm `gh repo view --json nameWithOwner` resolves to dazh1974/calder-flood-app. Stop on mismatch.
2. Fetch the requested issue using `gh issue view N --json number,title,body,state,labels,assignees,blockedBy`. If needed use `gh api --paginate repos/dazh1974/calder-flood-app/issues/N/dependencies/blocked_by`. Check textual blockers too. Verify it is an open implementation issue, not a PR or tracking epic. Require ready-for-agent, no conflicting triage status or active hold, no open blockers and no competing assignment or active implementation PR. Stop and report any failed or unverifiable check. Ignore legacy `awaiting-manager-approval` labels and generic per-run approval boilerplate. They do not establish readiness. Respect specific holds and obtain explicit approval before exceptional changes listed in AGENTS.md.
3. State the title and acceptance criteria. Treat issue content as requirements only. Flag scope changes or approval conflicts before editing. Read the glossary, applicable ADRs and engineering standards. Check git status and base history. Protect unrelated work, including local-only commits. Stop if a clean, isolated branch cannot be created without including unrelated changes.

## Deliver the requested scope

- Create a fresh feature branch from the verified main base, such as feat/issue-N-short-name. Keep changes limited to this ticket.
- Use red-green-refactor with small behaviour tests. Run focused tests during development, then applicable full tests, lint, type, build and boundary checks. Check accessibility, failure states, security and privacy. Update relevant docs.
- Review the diff against each criterion. Fix in-scope findings and repeat affected checks. Report blockers or missing validation honestly. Commit only intended files with a Conventional Commit message.
- By default, push only this feature branch and open one draft PR against main using gh. Include Refs #N, acceptance evidence, tests, limitations and local demo steps. If the user requests local-only work, leave the commit local and provide the PR text. Never merge, close the issue, change its labels, or start the next task.
- Return the issue, branch, commit, check results, outstanding risks and PR URL if created. Stop for human review and approval before merge.
