# Incident handoff router

[Now Assist already summarizes incidents](https://www.servicenow.com/docs/r/intelligent-experiences/now-assist-panel-standard.html). This custom integration demonstrates how two support teams can share a model endpoint with different data policies and allowances. Measure fallback success, blocked requests and handoff latency.

Map incident.number and short_description in an outbound REST action. Supply X-Team-Key from a credential store. Derive classification from trusted policy. Keep the draft for analyst review. Field and restricted requests always stay local. Operations can explicitly enable OpenAI first for standard records with ALLOW_CLOUD=yes, OPENAI_MODEL and OPENAI_API_KEY. Only enable for approved data. Failures fall back to Ollama. SQLite counts accepted requests including failures, five per minute and 100 ops or 50 field per rolling day. These are request budgets, not dollar caps.

Adapted the Smart Claims src/llm.py provider fallback to handle failures during inference. Tests mock both models. For live local use start Ollama with llama3.2 installed and export distinct OPS_KEY and FIELD_KEY before starting the API.

## Run locally with Python 3.12

Use synthetic data only. Bind to loopback. This prototype has no production identity or access controls and makes no ServiceNow writes. For a sandbox integration deploy behind an authenticated HTTPS endpoint reachable by your instance or MID Server. Use the interactive API at /docs to inspect the schema.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest
python -m uvicorn app:app
```

In another terminal run the example below.

```sh
curl -H "X-Team-Key: $OPS_KEY" -H "Content-Type: application/json" -d '{"number":"INC123","short_description":"Store printers offline since shift change"}' http://127.0.0.1:8000/handoff
```
