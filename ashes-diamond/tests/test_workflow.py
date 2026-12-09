import unittest

from workflow import initial_state, transition


class AshesDiamondWorkflowTests(unittest.TestCase):
    def test_new_request_starts_plan_only(self):
        self.assertEqual(initial_state()["stage"], "PLAN_ONLY")

    def test_cannot_write_tests_before_plan_approval(self):
        with self.assertRaises(PermissionError):
            transition(initial_state(), "record_tests", tests_present=True)

    def test_plan_requires_explicit_owner_approval(self):
        with self.assertRaises(PermissionError):
            transition(initial_state(), "approve_plan", plan_id="plan-1")

    def test_approved_plan_can_move_to_tests_ready(self):
        state = transition(initial_state(), "approve_plan", owner_approved=True, plan_id="plan-1")
        state = transition(state, "record_tests", tests_present=True, plan_id="plan-1")
        self.assertEqual(state["stage"], "TESTS_READY")

    def test_tests_must_exist_before_test_approval(self):
        state = transition(initial_state(), "approve_plan", owner_approved=True, plan_id="plan-1")
        with self.assertRaises(PermissionError):
            transition(state, "approve_tests", owner_approved=True, plan_id="plan-1")

    def test_test_approval_requires_owner_and_matching_plan(self):
        state = transition(initial_state(), "approve_plan", owner_approved=True, plan_id="plan-1")
        state = transition(state, "record_tests", tests_present=True, plan_id="plan-1")
        with self.assertRaises(PermissionError):
            transition(state, "approve_tests", owner_approved=False, plan_id="plan-1")
        with self.assertRaises(ValueError):
            transition(state, "approve_tests", owner_approved=True, plan_id="different-plan")

    def test_implementation_blocked_until_tests_approved(self):
        state = transition(initial_state(), "approve_plan", owner_approved=True, plan_id="plan-1")
        state = transition(state, "record_tests", tests_present=True, plan_id="plan-1")
        with self.assertRaises(PermissionError):
            transition(state, "start_implementation", plan_id="plan-1")

    def test_full_workflow_requires_qa_pass_before_pr_ready(self):
        state = transition(initial_state(), "approve_plan", owner_approved=True, plan_id="plan-1")
        state = transition(state, "record_tests", tests_present=True, plan_id="plan-1")
        state = transition(state, "approve_tests", owner_approved=True, plan_id="plan-1")
        state = transition(state, "start_implementation", plan_id="plan-1")
        state = transition(state, "complete_implementation", plan_id="plan-1")
        with self.assertRaises(ValueError):
            transition(state, "mark_pr_ready", qa_status="NOT TESTED", plan_id="plan-1")
        state = transition(state, "mark_pr_ready", qa_status="PASS", plan_id="plan-1")
        self.assertEqual(state["stage"], "PR_READY")
        self.assertFalse(state["merge_authorized"])

    def test_scope_change_invalidates_approval(self):
        state = transition(initial_state(), "approve_plan", owner_approved=True, plan_id="plan-1")
        state = transition(state, "scope_changed")
        self.assertEqual(state["stage"], "PLAN_ONLY")
        self.assertIsNone(state["approved_plan_id"])

    def test_unknown_action_rejected(self):
        with self.assertRaises(ValueError):
            transition(initial_state(), "skip_everything")


if __name__ == "__main__":
    unittest.main()
