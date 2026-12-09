import unittest

from qa_gate import evaluate


def valid_record():
    return {
        "schema_version": 1,
        "task": "Test task",
        "checks": [{"id": "unit", "description": "Unit tests", "status": "PASS",
                    "evidence": ["CI run 123"]}]
    }


class QAGateTests(unittest.TestCase):
    def test_valid_pass(self):
        result = evaluate(valid_record())
        self.assertEqual(result["status"], "PASS")
        self.assertFalse(result["merge_authorized"])

    def test_pass_without_evidence_fails_closed(self):
        record = valid_record()
        record["checks"][0]["evidence"] = []
        self.assertEqual(evaluate(record)["status"], "FAIL")

    def test_fail_has_precedence(self):
        record = valid_record()
        record["checks"].append({"id": "lint", "description": "Lint", "status": "FAIL",
                                 "evidence": ["CI run 124"]})
        self.assertEqual(evaluate(record)["status"], "FAIL")

    def test_blocked_is_not_pass(self):
        record = valid_record()
        record["checks"][0]["status"] = "BLOCKED"
        self.assertEqual(evaluate(record)["status"], "BLOCKED")

    def test_not_tested_is_not_pass(self):
        record = valid_record()
        record["checks"][0]["status"] = "NOT TESTED"
        self.assertEqual(evaluate(record)["status"], "NOT TESTED")

    def test_boolean_schema_version_rejected(self):
        record = valid_record()
        record["schema_version"] = True
        self.assertEqual(evaluate(record)["status"], "FAIL")

    def test_duplicate_ids_rejected(self):
        record = valid_record()
        record["checks"].append(dict(record["checks"][0]))
        self.assertEqual(evaluate(record)["status"], "FAIL")

    def test_invalid_status_rejected(self):
        record = valid_record()
        record["checks"][0]["status"] = "maybe"
        self.assertEqual(evaluate(record)["status"], "FAIL")

    def test_empty_task_rejected(self):
        record = valid_record()
        record["task"] = " "
        self.assertEqual(evaluate(record)["status"], "FAIL")

    def test_no_checks_rejected(self):
        record = valid_record()
        record["checks"] = []
        self.assertEqual(evaluate(record)["status"], "FAIL")


if __name__ == "__main__":
    unittest.main()
