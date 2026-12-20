import unittest
from unittest.mock import patch
from tempfile import TemporaryDirectory
from fastapi.testclient import TestClient
import app


class TestRouting(unittest.TestCase):
    def test_policy(self):
        with TemporaryDirectory() as tmp, patch.object(app, "DB", tmp+"/usage.db"), \
                patch.dict(app.os.environ, OPS_KEY="one", FIELD_KEY="two", ALLOW_CLOUD="yes"), \
                patch.object(app, "generate", side_effect=[ValueError(), "ok", "local", "a", "b", "c"]) as model:
            client = TestClient(app.app, headers={"x-team-key": "one"})
            data = dict(number="INC1", short_description="Printer down", classification="standard")
            self.assertEqual(client.post("/handoff", json=data).json()["attempted"], ["cloud", "local"])
            data.pop("classification")
            self.assertEqual(client.post("/handoff", json=data).json()["attempted"], ["local"])
            for _ in range(3):
                client.post("/handoff", json=data)
            self.assertEqual(client.post("/handoff", json=data).status_code, 429)
            self.assertEqual(model.call_count, 6)
