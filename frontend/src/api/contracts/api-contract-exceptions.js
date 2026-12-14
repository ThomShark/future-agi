export const API_CONTRACT_EXCEPTION_STATUSES = Object.freeze({
  ACTIVE_UNCONTRACTED: "active_uncontracted",
  DEPRECATED_DEAD_REFERENCE: "deprecated_dead_reference",
  ENTERPRISE_CONTRACT_PENDING: "enterprise_contract_pending",
});

// Keep this manifest empty unless an API is intentionally outside the generated
// Management API contract. New frontend API calls must use apiPath(...).
const RL_UI_RELEASE = Object.freeze({
  group: "simulate",
  status: API_CONTRACT_EXCEPTION_STATUSES.ACTIVE_UNCONTRACTED,
  reason:
    "Real RL UI route with a serializer on release/2026-12-11 (simulate/views/rl_ui.py); not in dev's swagger yet.",
  next: "Release merges back into dev; regenerate the contract and switch to apiPath().",
});

const RL_UI_9709 = Object.freeze({
  group: "simulate",
  status: API_CONTRACT_EXCEPTION_STATUSES.ACTIVE_UNCONTRACTED,
  reason:
    "Real RL UI route with a serializer in PR #9709 (simulate/views/rl_ui.py); not on dev or the release yet.",
  next: "PR #9709 reaches dev; regenerate the contract and switch to apiPath().",
});

export const API_CONTRACT_EXCEPTIONS = Object.freeze({
  "/simulate/api/rl-access/{environment_id}/": {
    group: "simulate",
    status: API_CONTRACT_EXCEPTION_STATUSES.ACTIVE_UNCONTRACTED,
    reason:
      "RlAccessView sets swagger_schema = None (simulate/views/rl_front_door.py), so it has no generated contract.",
    next: "Backend adds a response serializer to RlAccessView; regenerate and switch to apiPath().",
  },
  "/simulate/api/rl-ui/{environment_id}/support/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/runs/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/runs/{run_ref}/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/runs/{run_ref}/logs/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/scenarios/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/pass-rules/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/attempts/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/attempts/{attempt_ref}/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/attempts/{attempt_ref}/log/":
    RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/compare/": RL_UI_RELEASE,
  "/simulate/api/rl-ui/{environment_id}/locks/": RL_UI_9709,
  "/simulate/api/rl-ui/workspace/runs/": RL_UI_9709,
});
