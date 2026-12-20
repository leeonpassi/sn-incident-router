"""Route outage handoffs. Each credential fixes its own policy."""

import hashlib
import json
import os
import re
import time
from typing import Literal

import httpx
from fastapi import FastAPI, Header, HTTPException
from pydantic import BaseModel, Field

from runtime import authorize, events, install, transaction

app = FastAPI(title="Incident handoff router")


install(app)


class Incident(BaseModel):
    number: str = Field(pattern=r"^INC[0-9]{1,25}$")
    short_description: str = Field(min_length=3, max_length=1200)
    classification: Literal["restricted", "standard"] = "restricted"


def generate(provider, prompt):
    if provider == "local":
        response = httpx.post(
            trust_env=False,
            url=os.getenv("OLLAMA_URL", "http://127.0.0.1:11434") + "/api/generate",
            json={
                "model": "llama3.2",
                "prompt": prompt,
                "stream": False,
                "options": {"num_predict": 256},
            },
            timeout=30,
        )
        response.raise_for_status()
        return response.json()["response"]
    response = httpx.post(
        trust_env=False,
        url="https://api.openai.com/v1/chat/completions",
        headers={"Authorization": "Bearer " + os.environ["OPENAI_API_KEY"]},
        json={
            "model": os.environ["OPENAI_MODEL"],
            "max_completion_tokens": 256,
            "messages": [{"role": "user", "content": prompt}],
        },
        timeout=15,
    )
    response.raise_for_status()
    return response.json()["choices"][0]["message"]["content"]


def reserve(team, key, digest):
    now = int(time.time())
    with transaction() as db:
        db.execute("""CREATE TABLE IF NOT EXISTS requests(
          team TEXT, id TEXT, digest TEXT, ts INTEGER, result TEXT, PRIMARY KEY(team,id))""")
        db.execute("CREATE INDEX IF NOT EXISTS by_time ON requests(team,ts)")
        db.execute(
            "CREATE TABLE IF NOT EXISTS breaker(provider TEXT PRIMARY KEY, failures INTEGER, until_ts INTEGER)"
        )
        db.execute("DELETE FROM requests WHERE ts<=?", (now - 86400,))
        old = db.execute(
            "SELECT * FROM requests WHERE team=? AND id=?", (team, key)
        ).fetchone()
        if old:
            if old["digest"] != digest or not old["result"]:
                raise HTTPException(409, "Key conflict or unfinished attempt")
            events.labels("replay").inc()
            return json.loads(old["result"])
        total, recent = db.execute(
            "SELECT count(*),sum(ts>?) FROM requests WHERE team=?", (now - 60, team)
        ).fetchone()
        if total >= (100 if team == "ops" else 50) or (recent or 0) >= 5:
            raise HTTPException(
                429, "Request budget exhausted", headers={"Retry-After": "60"}
            )
        db.execute(
            "INSERT INTO requests VALUES (?,?,?,?,NULL)", (team, key, digest, now)
        )


def available(provider):
    with transaction() as db:
        row = db.execute(
            "SELECT * FROM breaker WHERE provider=?", (provider,)
        ).fetchone()
        if row and row["failures"] >= 3:
            if row["until_ts"] > time.time():
                return False
            # Lease a single half-open probe.
            db.execute(
                "UPDATE breaker SET until_ts=? WHERE provider=?",
                (int(time.time()) + 60, provider),
            )
        return True


def finish(provider, team, key, result):
    with transaction() as db:
        if result:
            db.execute("DELETE FROM breaker WHERE provider=?", (provider,))
            db.execute(
                "UPDATE requests SET result=? WHERE team=? AND id=?",
                (json.dumps(result), team, key),
            )
        else:
            db.execute(
                """INSERT INTO breaker VALUES (?,1,?)
                ON CONFLICT(provider) DO UPDATE SET failures=failures+1,until_ts=excluded.until_ts""",
                (provider, int(time.time()) + 60),
            )


class Draft(BaseModel):
    number: str
    draft: str
    attempted: list[str]
    provider: Literal["local", "cloud"]
    cloud_permitted: bool
    requires_review: bool


@app.post("/handoff", response_model=Draft)
def handoff(
    record: Incident,
    idempotency_key: str = Header(pattern=r"^[a-zA-Z0-9._-]{8,100}$"),
    team=authorize("ops", "field"),
):
    cached = reserve(
        team,
        idempotency_key,
        hashlib.sha256(record.model_dump_json().encode()).hexdigest(),
    )
    if cached:
        return cached
    text = record.short_description
    sensitive = re.search(r"@|\d{6,}|password|secret|token|bearer", text, re.I)
    cloud = (
        team == "ops"
        and record.classification == "standard"
        and not sensitive
        and os.getenv("ALLOW_CLOUD") == "yes"
    )
    attempted = []
    for provider in ["cloud", "local"] if cloud else ["local"]:
        if not available(provider):
            events.labels(provider + "_open").inc()
            continue
        attempted.append(provider)
        try:
            draft = generate(
                provider,
                "Draft one factual shift handoff. Flag unknown impact. Data:\n" + text,
            )
            if not isinstance(draft, str) or not draft.strip() or len(draft) > 4096:
                raise ValueError()
        except (httpx.HTTPError, KeyError, ValueError, TypeError, IndexError):
            finish(provider, team, idempotency_key, None)
            events.labels(provider + "_failure").inc()
            continue
        result = dict(
            number=record.number,
            draft=draft,
            attempted=attempted,
            provider=provider,
            cloud_permitted=bool(cloud),
            requires_review=True,
        )
        finish(provider, team, idempotency_key, result)
        events.labels(provider + "_success").inc()
        return result
    raise HTTPException(
        503, "No permitted model available. Use a new key after investigation."
    )
