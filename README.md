# Incident Router · Now Assist

**Dispatch lead** — An incoming incident may be in the wrong queue. Compare its owner to up to five recent resolutions in the same category. Ask which queue should take it next.

[Download the update set](https://github.com/leeonpassi/sn-incident-router/releases/download/agentic-v2.0.0/x_snc_ai_incident.xml) · [SHA-256](https://github.com/leeonpassi/sn-incident-router/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Incident Router AI → Agent workspace**. Explain which queue should own this incident based on similar resolved incidents. Highlight weak evidence and avoid guessing. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Active and resolved incidents with assigned teams. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
