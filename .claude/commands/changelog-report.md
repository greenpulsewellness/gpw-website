---
description: Build the client-facing change log presentation for a month and publish it as a private link
argument-hint: "[YYYY-MM] (defaults to this month)"
allowed-tools: Bash(npm run changelog:report:*), Bash(date:*), Read, Artifact
---

Build the change log presentation for: $ARGUMENTS

1. Work out the month. Use the `YYYY-MM` in the arguments if there is one, otherwise this month
   (`date +%Y-%m`).
2. Run `npm run changelog:report -- --month <YYYY-MM>`. It writes
   `reports/changelog-<YYYY-MM>.html` in the fixed house design (black page, big bold headings,
   numbered chapters, one green colour section, no logo). Don't restyle the page by hand; if the
   design needs to change, change `tools/changelog/report.ts` so every month stays consistent.
3. Publish that file with the Artifact tool (icon: `list`, description: one sentence naming the
   month and the number of changes). If this month's report was already published in this
   session, republish the same file path so the link stays the same.
4. Reply with the link and a two-line summary (counts per section, complimentary value if any).
   Don't commit anything.
