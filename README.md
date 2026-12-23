# Incident Router Live

Prepare an evidence-based handoff to an active support group.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-incident-router/releases/download/live-v1.0.0/x_snc_wf_incident.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Incident Router → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Incident handoff router

[Now Assist already summarizes incidents](https://www.servicenow.com/docs/r/intelligent-experiences/now-assist-panel-standard.html). This custom integration demonstrates how two support teams can share a model endpoint with different data policies and allowances. Measure fallback success, blocked requests and handoff latency.

Adapted the Smart Claims provider fallback to handle failures during inference. The gateway returns a draft, its provider and attempted route. No work notes are updated.

Start Ollama with llama3.2 installed before sending a request. For optional cloud processing set ALLOW_CLOUD=yes, OPENAI_MODEL and OPENAI_API_KEY in the server environment. Leave them unset for local-only use. A field credential always uses local inference.

## Docker deployment

For Docker Compose or macOS Podman Desktop with a running VM, use `./stack.sh up`, `./stack.sh ps` and `./stack.sh down`. The launcher generates missing local credentials once. It preserves the named volume on shutdown.

From a fresh checkout run `python3 bootstrap.py` once, then `docker compose up --build -d --wait`. Open [API docs](http://127.0.0.1:8101/docs). The API uses a named volume and binds to loopback. Follow the [deployment guide](docs/DEPLOY.md) for prerequisites, Podman, testing, rollback and release checks.

**ServiceNow packaging** · [Now SDK scoped application](docs/NOW-SDK.md) for Incident Handoff. The app creates a request table, access controls, a navigator module, business rules and an outbound REST message. The Python API runs separately.

## Documentation

[Architecture decisions and diagram](docs/ARCHITECTURE.md) · [ServiceNow integration](docs/SERVICENOW.md) · [OpenAPI](docs/openapi.json) · [Deployment and recovery](docs/OPERATIONS.md)

## Local demonstration

Use Python 3.12 in the repository root. Generate credentials once. Keep .env private. The tests use temporary storage.

```sh
python3.12 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python -m unittest -v
python bootstrap.py
python serve.py
```

In a second terminal in the same directory use the generated token. The interactive API is at http://127.0.0.1:8000/docs.

```sh
TOKEN=$(grep '^OPS_TOKEN=' .env | cut -d= -f2-)
curl -sS -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' \
  -H 'Idempotency-Key: shift_001' -d '{"number":"INC123","short_description":"Store receipt printers offline since 09:00"}' http://127.0.0.1:8000/handoff
```

## Release scope

Single-node reference application for synthetic data. ServiceNow configuration, Docker execution, production load, identity federation and recovery drills require separate verification. The repository contains no customer records or live credentials.
