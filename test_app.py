import json
import os
import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from unittest.mock import patch

from fastapi.testclient import TestClient

import app


def headers(role):
    return {"Authorization": "Bearer " + role * 24, "Idempotency-Key": "request_001"}


class Contract(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        keys = {
            r: r * 24
            for r in (
                "ops",
                "field",
                "publisher",
                "reviewer",
                "submitter",
                "engineering",
                "monitor",
            )
        }
        self.enterContext(
            patch.dict(
                os.environ,
                DATA_DIR=tmp.name,
                ACCESS_KEYS=json.dumps(keys),
                OLLAMA_URL="",
                ALLOW_CLOUD="yes",
            )
        )
        self.client = self.enterContext(TestClient(app.app))

    def test_monitor(self):
        self.assertEqual(self.client.get("/health").status_code, 200)
        self.assertEqual(self.client.get("/metrics").status_code, 403)
        self.assertIn(
            "workflow_seconds",
            self.client.get("/metrics", headers=headers("monitor")).text,
        )

    def post(self, i=0, role="ops", text="Store offline"):
        return self.client.post(
            "/handoff",
            headers={**headers(role), "Idempotency-Key": f"request_{i}"},
            json=dict(
                number="INC123", short_description=text, classification="standard"
            ),
        )

    @patch("app.generate", side_effect=[ValueError(), "draft"])
    def test_failover_replay(self, model):
        self.assertEqual(self.post().json()["attempted"], ["cloud", "local"])
        self.assertEqual(self.post().json()["draft"], "draft")
        self.assertEqual(self.post(text="different").status_code, 409)
        self.assertEqual(model.call_count, 2)

    @patch("app.generate", return_value="local")
    def test_boundary(self, model):
        self.assertEqual(self.post(role="field").json()["attempted"], ["local"])
        self.assertEqual(
            self.post(text="person@example.org").json()["attempted"], ["local"]
        )
        self.assertEqual(self.post(role="reviewer").status_code, 403)
        r = self.client.post(
            "/handoff",
            headers=headers("ops"),
            json=dict(number="INC1", short_description="outage"),
        )
        self.assertEqual(r.json()["attempted"], ["local"])

    @patch("app.generate", side_effect=ValueError())
    def test_breaker(self, model):
        for i in range(4):
            self.assertEqual(self.post(i).status_code, 503)
        self.assertEqual(model.call_count, 6)
        with patch("app.time.time", return_value=2000000000):
            self.assertTrue(app.available("local"))
            self.assertFalse(app.available("local"))

    @patch("app.generate", return_value="draft")
    def test_atomic_limit(self, model):
        with ThreadPoolExecutor(10) as pool:
            results = list(pool.map(lambda n: self.post(n).status_code, range(10)))
        self.assertEqual(results.count(429), 5)
        self.assertEqual(model.call_count, 5)
