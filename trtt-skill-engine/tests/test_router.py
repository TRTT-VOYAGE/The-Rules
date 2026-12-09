import unittest

from router import load_registry, route_task


class RouterTests(unittest.TestCase):
    def test_security_routes_to_security_reviewer(self):
        result = route_task("Review authentication secrets and permissions")
        ids = [role["id"] for role in result["selected_roles"]]
        self.assertIn("security-reviewer", ids)

    def test_gitops_routes_to_gitops_worker(self):
        result = route_task("Create a GitHub pull request and CI workflow")
        ids = [role["id"] for role in result["selected_roles"]]
        self.assertIn("gitops-engineer", ids)

    def test_unknown_task_uses_safe_fallback(self):
        result = route_task("Explain an unfamiliar topic")
        self.assertEqual({r["id"] for r in result["selected_roles"]},
                         {"technical-architect", "the-rules-guardian"})

    def test_empty_task_rejected(self):
        with self.assertRaises(ValueError):
            route_task("  ")

    def test_registry_has_seven_unique_roles(self):
        registry = load_registry()
        self.assertEqual(len(registry["roles"]), 7)
        self.assertEqual(len({r["id"] for r in registry["roles"]}), 7)


if __name__ == "__main__":
    unittest.main()
