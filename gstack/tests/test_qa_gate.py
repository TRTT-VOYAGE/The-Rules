import unittest

from gstack.qa_gate import evaluate


def record(status="PASS", evidence="CI run #123: unit tests passed"):
    return {
        "schema_version": 1,
        "task_id": "GSTACK-TEST-001",
        "owner": "ABU TAHER",
        "rules": "TRTT-VOYAGE/TheRules",
        "checks": [{
            "id": "unit-tests",
            "description": "Run the unit test suite",
            "status": status,
            "evidence": evidence,
        }],
    }


class EvaluateGateTests(unittest.TestCase):
    def test_pass_requires_evidence(self):
        self.assertEqual(evaluate(record())[0], "PASS")

    def test_pass_without_evidence_fails_closed(self):
        self.assertEqual(evaluate(record(evidence=""))[0], "FAIL")

    def test_failed_check_fails_gate(self):
        self.assertEqual(evaluate(record("FAIL", "Assertion failed"))[0], "FAIL")

    def test_not_tested_does_not_pass(self):
        self.assertEqual(evaluate(record("NOT TESTED", "No test environment"))[0], "NOT TESTED")

    def test_blocked_does_not_pass(self):
        self.assertEqual(evaluate(record("BLOCKED", "Required permission unavailable"))[0], "BLOCKED")

    def test_wrong_owner_fails(self):
        data = record()
        data["owner"] = "UNKNOWN"
        self.assertEqual(evaluate(data)[0], "FAIL")

    def test_duplicate_check_ids_fail(self):
        data = record()
        data["checks"].append(dict(data["checks"][0]))
        self.assertEqual(evaluate(data)[0], "FAIL")

    def test_non_string_status_fails_closed(self):
        self.assertEqual(evaluate(record(["PASS"], "Malformed status"))[0], "FAIL")

    def test_empty_description_fails_closed(self):
        data = record()
        data["checks"][0]["description"] = " "
        self.assertEqual(evaluate(data)[0], "FAIL")

    def test_boolean_schema_version_is_rejected(self):
        data = record()
        data["schema_version"] = True
        self.assertEqual(evaluate(data)[0], "FAIL")


if __name__ == "__main__":
    unittest.main()
