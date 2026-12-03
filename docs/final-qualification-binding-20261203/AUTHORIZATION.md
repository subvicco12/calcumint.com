# One consolidated authorization proposal — NOT GRANTED

Source commit `378fee5219fc95de03a85fbc472e1cded4d132f6`, tree `bc5f07952c3d2d4729185f3049a78a4b31b8d668`. Frozen first-cohort review source0c0af43 remains available independently; this candidate adds181/201/522 and fixture corrections, not certification.

## Exact minimum binding
One new ordinary qualification workflow, not a replacement of any frozen440 workflow:
- Path `.github/workflows/per-record-core-qualification.yml`.
- Blob `bafb0c0f4acd7b516a9e6b1c2f87e73c20d411e5`.
- SHA256 `70b8cd11567230adc28c24bb7c16ca8eb422f2176575e885bb4beeac7d6d466c`.
- Proposed execution commit `2483a89a68ed97cd36f3d1f6cac3209d6dabc229`, tree `d3172a3e67cfbcf637ef96b2d86eea9d25292064`; local unregistered Git object, preserved in supplied incremental bundle with reviewed source378fee52 prerequisite.
- Proposed new execution ref `engineering/per-record-core-qualification-20261203`.
- Registration PR must contain ONLY this one exact file on the current provider-approved default-branch base. Its future registration commit depends on that base/reviews and is not claimed to exist. No PR1538 or existing workflow change. Exact source/execution identity is already fixed above.
- No environment, secret, SHA variable, credential or protected-setting changes proposed. Existing provider/repository rules apply; no bypass. If registration/branch creation is rejected by applicable rules, stop for the exact required review, do not alter controls.

Runner `ubuntu-24.04`, one job `per-record-core`,15minutes maximum. Node22.23.4 binary hash94efd062ed066c1a0b332e18249859c905e920eeada5df55d24c99b919629a90. Existing checkout/setup-node/upload actions pinned by Git commit in exact workflow. No dependency installation, browser, PDF or OAuth job.

Services are exactly the retained PostgreSQL17.6,GoTrue2.197.0,PostgREST12.2.3 image digests from workflow. Workflow-managed ephemeral job services; loopback ports55432/9999/13000 only for application access. Provider internal service network only. No host Docker socket, permanent service, production endpoint or production credentials. Synthetic JWT key is conspicuously disposable; no account-secret retrieval. App process gets env-i allowlist; no GitHub/provider tokens. SQL DDL owner exists only in the disposable fixture; ordinary RPC journeys use synthetic JWT actor roles.

Command (exact executable workflow expands existing run-bound config and runner-temp receipt):
```
env -i PATH="$PATH" HOME="$RUNNER_TEMP" GITHUB_ACTIONS=true GITHUB_RUN_ATTEMPT=1 GITHUB_RUN_ID="$GITHUB_RUN_ID" GITHUB_WORKFLOW_SHA="$GITHUB_WORKFLOW_SHA" CALCUMINT_REQUIRE_SOCKET_FREE=true CALCUMINT_SUBSET_EXPECTED_SOURCE=378fee5219fc95de03a85fbc472e1cded4d132f6 CALCUMINT_SERVICE_CONFIG="$RUNNER_TEMP/per-record-services.json" timeout --signal=TERM --kill-after=15s 600s node tests/product-release-core-20261203/subset.postgres.mjs "$RUNNER_TEMP/per-record-receipt.json"
```
Actual workflow independently asserts real attempt1 before this command, clean source/tree, binary and SQL hashes. Private mode0600 config binds actual run/workflow/service IDs; driver verifies DB identity/version before target DDL. No fake GitHub IDs. No reuse of original qualification authorizations.

## Expenditure and one-attempt procedure
Maximum15 standard Linux runner-minutes total, including provisioning/steps; driver600s+15s kill grace within job budget. Maximum incremental billed expenditure **US$0**: use existing included allowance only; verify allowance/account applicability before dispatch, otherwise stop for separate budget decision. No paid host/new service.

Owner/exclusive dispatcher must verify current exact branch/workflow source, required provider checks/reviews, Hostinger Auto-deployment OFF and zero prior matching candidate runs. Register only exact one-file PR after applicable reviews; create only new execution ref at exact commit above. Dispatch once as subvicco12 with exactly authorized_execution_sha=2483a89a68ed97cd36f3d1f6cac3209d6dabc229. The job condition refuses a differing actual head; preflight also compares GITHUB_SHA and GITHUB_WORKFLOW_SHA to this exact input before disposable initialization. No retry/rerun/second dispatch. Concurrency queues, not an atomic single-use grant: use exclusive dispatcher plus zero-prior-run check. Any uncertain response stops and requires authoritative run readback. No automatic redispatch. No changes to frozen refs/rulesets/environment or mandatory six application CI jobs.

Required positive publication proof includes the audited certified→published RPC, owner-attributed event, exact anonymous manifest209→210 with original209sentinels unchanged, and manifest retention across reverse/reapply.

Expected artifact: per-record-core-qualification / per-record-receipt.json with exact source-bound run/service provenance, target/local pre/post hashes, pair hashes, actual subset postimage comparison, unconditional hold, wrong metadata/replay refusal, genuine JWT role/stale refusals and four audit-failure rollback journeys, exact inverse/reapply and209 synthetic tuple retention. Failure may yield no success receipt; preserve provider step logs and refuse qualification. No actual PostgreSQL outcome is claimed before execution. No production tuple/history restore inferred.

Held apply SHA2568a2807e1fb75a7072c3b239ba808414676a35863215bf303faaa8ef5a465da86; reversea270c552412b1229a095212b95ee6da75c6c85fb6e39efb072c84123f7b2fd74; preimage56b55a34c29d2c0dc60863da60df510d5a70d962edbc6582591ba025a756c3f1; derived-only postimagef4949133f4b71b4d2f3ee021df1b98ee4ca36caa4433c1a25f479ca3822ca098. Holds remain unchanged; disposable execution opens in-memory copies only. Role/audit/runtime fixture correction source has Work review PASS at issuecomment7381402384; this final binding still requires Work independent admission before owner approval; no competent review fabricated.

## Exact proposed owner statement
“I authorize the one-file registration of `.github/workflows/per-record-core-qualification.yml`, blob `bafb0c0f4acd7b516a9e6b1c2f87e73c20d411e5`, SHA256 `70b8cd11567230adc28c24bb7c16ca8eb422f2176575e885bb4beeac7d6d466c`, subject to existing provider reviews/checks and verified Hostinger Auto-deployment OFF. I authorize creating only `engineering/per-record-core-qualification-20261203` at `2483a89a68ed97cd36f3d1f6cac3209d6dabc229` (tree `d3172a3e67cfbcf637ef96b2d86eea9d25292064`), and one attempt-one dispatch with the sole input authorized_execution_sha=2483a89a68ed97cd36f3d1f6cac3209d6dabc229 by subvicco12 of this exact workflow using source `378fee5219fc95de03a85fbc472e1cded4d132f6` (tree `bc5f07952c3d2d4729185f3049a78a4b31b8d668`). I authorize only the three exact pinned ephemeral disposable services and synthetic data in the reviewed workflow, maximum15runner-minutes and US$0 incremental billed cost from existing allowance, with exclusive dispatcher/zero-prior-run/no-retry/uncertain-outcome reconciliation. No frozen-ref/settings/credential change, actual source admission, activation, production SQL, deployment, certification or publication is authorized.”

This statement is a proposal requiring fresh owner approval. Approval has NOT been received. Application exact-head CI and production adoption/recovery/release remain separate decisions.

This final unregistered proposal supersedes earlier unexecuted binding proposals only. All historical objects remain preserved. Exact dispatch-head input binds execution without new repository environment settings or authority services. No earlier authorization is reusable.

Final binding is a source/tree pin correction only, authorized for engineering preparation. Preserved df404a0e remains historical and must not be dispatched for this correction. Source review PASS: https://github.com/subvicco12/calcumint.com/issues/1543#issuecomment-7381402384 . No owner execution approval has been granted. The actual pinned PostgreSQL run remains pending.
