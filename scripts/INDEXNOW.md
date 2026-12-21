# Incremental IndexNow
Run from the repository root. Use only new or materially changed public URLs verified after production deployment. Review the shared request ledger and latest URL inspections first. Skip accepted and uncertain requests. Never use the entire sitemap as the input. Redirects and removals require separate review.

Dry run example (no notification)
```
npm run indexnow:submit -- https://www.jmz.global/products/jmz-901
```
A real submission requires the --send flag before the URLs and INDEXNOW_CHANGE_ID set to the full 40-character lowercase SHA of the deployed change. No scheduled job should pass these automatically. The default command without URLs now exits with an error.

Use the same operator machine and account. Local reservations and response codes are under ~/.jamooz-indexnow/<commit>/. Pending reservations, timeouts and rejected batches need reconciliation against the shared ledger before any further action. The local duplicate check cannot identify requests on other machines, earlier versions or other releases. Copy the time, URLs, commit and result to the shared ledger. A 200 or 202 does not establish indexing.
