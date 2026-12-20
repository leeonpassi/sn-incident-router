# Architecture decision record · Incident handoff router

**Question.** How can a support team keep restricted incidents on an approved model when a provider fails, while bounding duplicate work?

```mermaid
sequenceDiagram
    participant F as Background flow
    participant G as Router
    participant S as SQLite
    participant C as Optional cloud
    participant L as Local inference
    F->>G: Credential, operation ID, incident
    G->>S: Reserve quota and bind input digest atomically
    alt Completed replay
        S-->>G: Saved result
    else Fresh reservation
        opt Ops + approved + screening passed + enabled
            G->>C: Minimal text only
        end
        opt Cloud skipped or failed
            G->>L: Generate draft
        end
        G->>S: Record provider outcome and save success
    end
    G-->>F: Draft for review or explicit failure
```

## Decisions and invariants

- Authorization precedes routing. Only ops can use the cloud, and only when classification is standard, ALLOW_CLOUD=yes and the heuristic finds no email marker, long digit run or flagged credential term. The field role and omitted classification always select local. No fallback crosses from local to cloud. The screen cannot identify all sensitive data. An upstream trusted policy must authorize external processing.
- A team and operation ID bind to a SHA-256 digest of the normalized input. An immediate SQLite transaction reserves a slot before external I/O. The provider call holds no database lock. The same completed request returns the saved draft. Changed inputs and unfinished reservations return 409. A crash after inference but before persistence creates ambiguity. Investigate before issuing a fresh key.
- Each team gets five accepted requests per rolling minute. Rolling 24-hour allowances are 100 ops and 50 field. Failures consume a reservation, including breaker skips. These are count limits. Meter actual provider tokens and prices separately for financial controls.
- Three consecutive failures open a shared provider circuit for 60 seconds. One caller can lease a half-open probe. A success clears the failure history. In-flight successes can reset an open circuit. Protect team isolation further with separate provider pools if noisy neighbors become material.
- Cloud and local HTTP timeouts are 15 and 30 seconds per operation respectively. They are not hard end-to-end deadlines. Generation requests cap output at 256 tokens and the router rejects empty or oversized drafts. Store only the digest and result with request metadata. Drafts can contain sensitive information. Cleanup occurs on subsequent committed reservations, so idle data can outlive 24 hours.

## Acceptance and evolution

The concurrency test sends ten simultaneous requests to one team and expects exactly five model calls. The fault test trips both providers and verifies half-open exclusion. A live synthetic Llama 3.2 run produced a plausible handoff but added a monitoring commitment. Require source comparison before use. Track unsupported claims, analyst edits, fallback frequency and request denials. For distributed deployment use a shared ledger with unique operation IDs, expiring probe leases, durable result retention and independent inference capacity limits. Preserve the policy checks ahead of provider selection.
