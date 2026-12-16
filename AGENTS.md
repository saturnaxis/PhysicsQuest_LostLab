# Physics Quest contributor instructions

Read Design/DEVELOPMENT.md (canonical production policy), Design/STYLE-GUIDE.md, Design/DEVELOPMENT-MAP.md and the affected chapter contracts. Consult Design/STORY-BIBLE.md for lore; preserve reveal boundaries. Chapters 1–3 are closed to new feature work unless authorized; required shared regressions remain in scope.

Default to lightweight design or targeted implementation. Use Instant for small planning/code tasks, Medium/High Thinking for integration, and High Thinking or Work for milestone acceptance. Do not silently substitute advice for requested implementation. Patch-only means no execution or packaging. Escalate scope only with approval.

Confirm source version and Git baseline; record changed paths, dependencies, actual tests, limitations and recovery path. Keep numeric version and changelog synchronized for gameplay increments. No version bump for policy adoption. Prefer local commits or applicable diffs; no push, deletion or deployment without authorization. Existing main pushes trigger deployment.

Commands: `npm test` (Node regression), `npm run build` (offline build), `npm start` (local dist server). Use existing tests/*.py browser harnesses with CHROMIUM_PATH as appropriate. Run focused tests for isolated changes, complete regression for integration and milestone gates; never claim unexecuted tests. Full media, hardware and student acceptance are distinct.

Current roadmap: v0.4.11 communications/loupe, v0.4.12 optional apex detector, v0.4.13 UX audit, v0.4.14 Unit 1 acceptance. See chapter roadmap for authority. Package full archives only for milestones, requested playtests or explicit requests.
