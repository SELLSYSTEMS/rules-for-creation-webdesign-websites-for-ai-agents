# Agent Handoff Protocol

A handoff is required when a future agent may continue the work, when context is large, or when a release decision depends on evidence. The handoff must be compact enough to fit a new thread but detailed enough to prevent repeated mistakes.

## Required fields

Use `templates/agent-handoff.md` and include:

- Current objective.
- Repository path and remote URL.
- Public or private visibility.
- Files changed.
- Important decisions.
- Design direction selected.
- Page archetype selected.
- Component state inventory status.
- QA commands run.
- Screenshots or reports produced.
- Known failures and recovery plan.
- Secrets or public-safety notes.
- Next exact actions.

## What to avoid

Do not include:

- Full command logs unless needed.
- Secrets or tokens.
- Private client data.
- Long emotional conversation history.
- Duplicate reasoning that does not affect implementation.
- Huge screenshots embedded in text.

## Compact restart prompt

A future agent should be able to start with this shape:

```text
Continue work in <repo path>. Objective: <objective>. Public repo: <yes/no>. Current branch: <branch>. Read these files first: <small list>. Do not re-read unrelated files. Current design direction: <direction>. Current blockers: <blockers>. Next actions: <ordered list>. Safety constraints: <constraints>.
```

## Handoff quality test

The handoff is acceptable if another agent can answer:

- What is being built?
- What quality standard applies?
- What has already been done?
- What must not be changed?
- What risks remain?
- What exact file or command should be touched next?
