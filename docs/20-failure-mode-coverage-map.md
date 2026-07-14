
## Added failure family: state and cascade false approval

| Failure | Why shallow review misses it | Required prevention |
| --- | --- | --- |
| Query-selected text loses contrast | Default route never renders the conflicting class pair | State matrix, explicit light/dark variant, forbidden class-pair assertion, computed-style review |
| Button label matches its surface | Token review ignores final cascade and interactive state | Rendered contrast check for default, hover, focus, active, disabled, loading |
| Duplicate or hidden skip links | Mouse-only screenshot does not expose focus behavior | Count exactly one, focus it, assert in-viewport geometry |
| Invalid generic ARIA | Visual output appears correct | Axe plus direct semantic selectors and keyboard review |
| Fake focusable cards | tabindex is added as an accessibility shortcut | Assert generic tabindex stops are absent unless justified |
| Mobile scripts fight CSS | One screenshot captures only the last transient layout | Remove runtime layout ownership; assert final geometry and observe console |
| Oversized responsive headings | No line-count or block-height contract exists | Width-specific geometry assertions |
| Tracking disappears during visual cleanup | Review covers pixels but not event and attribution contracts | Pre-edit tracking manifest and post-edit loader, config, attribution, payload, and success-event checks |
| Context window exhaustion loses constraints | Raw output and history consume the working window | File-backed evidence, compact checkpoint, fresh-thread continuation before exhaustion |
| UI remediation damages infrastructure | UI and server scopes are combined | Separate change set, owner, rollback, and validation; no implicit infrastructure edits |
