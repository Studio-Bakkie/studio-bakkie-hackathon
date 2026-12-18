---
name: knowledge-review
description: Work reviewed inbox proposals into the approved organization files during the weekly knowledge review, as one pull request.
---

# Knowledge Review

Use during the weekly review moment (see `workflows/knowledge-review.md`), with at least one reviewer present. This skill only prepares a pull request; people decide.

1. Update `main` and create a review branch (e.g. `review/2026-12-11`). Read `INDEX.md` and list all records in `inbox/` (skip `inbox/archive/`).
   Present the review as a clear overview (a table or a simple page) with one row per record, so the reviewers can decide per record.
2. For each record show title, type, author, date, source and a one-line summary. Flag duplicates, conflicts with approved files, missing sources, client names, secrets and personal data.
   Show for each record who pushed it (the GitHub user who opened the pull request that added it, found with `git log --diff-filter=A` and the PR), so that person can give context.
3. Group related records: records with the same subject, records that point to each other in `relates_to`, and records that touch the same approved section. Compare each group with the current approved text and propose one change per group: merge, keep separate, or replace. Ask the reviewers per record: accept, adjust or reject. Never decide yourself. A record that is only merged into `inbox/` is not yet approved.
   - Accept: take the content over as proposed.
   - Adjust: take it over with the change the reviewers describe; without a description, follow the adjustment you proposed.
   - Reject: archive it with the reason; nothing else changes.
4. For accepted records, write the content into its one authoritative location: `organization.md`, `standards/`, `workflows/` or `knowledge/` (decisions in `knowledge/decisions.md` with date, rationale and successor). When several records cover one subject, rewrite the section as one coherent text, not as fragments stacked under each other:
   - Keep the authors' wording. Reorder and connect, but add no new claims and make nothing firmer than the record does (a direction stays a direction, not a decision).
   - Do not smooth over contradictions. If records really disagree, ask the reviewers; until they choose, list it under "Nog open" at the end of the section.
   - End each section with a source line listing the records it is based on (their paths in `inbox/archive/`).
   - Size check: if a section grows past about 400 words or gets three or more subheadings of its own, propose to split it into its own file (for example `organization.md` to `knowledge/identiteit.md`), leaving a short summary and a link in the old place. The reviewers decide. Update the folder README and `INDEX.md` when a file is added.
5. Move every handled record to `inbox/archive/` and set `status` to `accepted` or `rejected`; fill in "Review and decision" with date, reviewers and outcome. Leave records without a decision in `inbox/` with status `proposed`.
6. Show the rewritten text and the diff to the reviewers before opening the pull request (it merges automatically, so this is their last check), commit and open one pull request listing per record what changed and where. Keep it knowledge-only so it merges automatically: the reviewers decided during the review. Do not merge it yourself; if it contains anything other than knowledge files it waits for a person.
