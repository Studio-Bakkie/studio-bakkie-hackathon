---
name: knowledge-push
description: Classify reusable session insights and propose reviewed updates to the correct Mind.
---

# Knowledge Push

1. Identify author, organization, project and allowed destination.
2. Extract insights; separate evidence, assumptions, proposed decisions and approved decisions.
3. Compare with current knowledge and flag duplicates, conflicts and superseded records. Before writing a new record, search `inbox/` and the approved files (`organization.md`, `standards/`, `workflows/`, `knowledge/`, `klanten/`) for the same subject. If one exists, fill in `relates_to` in the frontmatter and say in the record whether it adds to, corrects or replaces that record or section. Prefer extending an unmerged concept record of the same session over starting a second one on the same subject.
4. Route reusable knowledge and client business knowledge to the organization inbox (for a client: client name in the title, `relates_to: klanten/<client>.md`; owners move it to `klanten/` in the review). Learner data and client-internal material go to a project inbox; personal preferences to local personal storage only with consent. Never personal data of learners or of people at clients in the organization inbox: name roles, not people.
   Confidential insights (label VERTROUWELIJK: management conversations, agreements between the owners, unshared strategy, staff matters, client rates, amounts, contracts, negotiations and conflicts) never go to the organization inbox, a project inbox or a shared chat. If the user has access to the Management Mind (a local clone at `../management-mind/`, or it is connected to this project), propose them in `management-mind/inbox/` there, on a branch with one pull request, and leave the merge to an owner. If not, list them for the user only, write nothing, and tell the user to give them to an owner directly. See `management-template/README.md`.
5. Include date, author, scope, source, status proposed and rationale. Use `templates/knowledge-record.md` in this skill folder as the note template. Never move client IP or confidential data across boundaries without authorization.
6. Show the diff. For the organization inbox in `multi-mind`: commit on a branch, push and open one pull request. Keep it knowledge-only (Markdown in `organization-mind/`, no scripts, settings or `.github/`) so it merges automatically; see `workflows/knowledge-review.md`, sections "Automatisch mergen" and "Rollen". Inbox records merge for everyone by default; if the PR waits with the label `wacht-op-eigenaar`, tell the user an owner has to merge it. Do not merge it yourself and do not edit approved files here: that happens in the weekly review.
7. Project inboxes live in project repositories with code: there a person reviews and merges. Personal storage stays local. Never publish without explicit approval outside the organization inbox.
