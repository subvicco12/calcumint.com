# One consolidated authorization proposal — NOT GRANTED

Source commit `76e6e0a9ee83f0518a61c214fe582e8cc5b45043`, tree `9d5013dfee5ab056eae0da45a0ada4b835a38a41`. Frozen first-cohort review source0c0af43 remains available independently; this candidate adds181/201/522 and fixture corrections, not certification.

## Exact minimum binding
One new ordinary qualification workflow, not a replacement of any frozen440 workflow:
- Path `.github/workflows/per-record-core-qualification.yml`.
- Blob `bdbd2dc725b8a74cd2f1684756ee54a286c9ea63`.
- SHA256 `fee1ec3bde238a0d0a9a48ae37b78f9b7ef33af9748c7c1296bb151d646db021`.
- Proposed execution commit `df404a0e9f8769389ea4b2b9ee5807c1deb24fec`, tree `81e4d1ef8776b9d54efeca144bead105580ac2a8`; local unregistered Git object, preserved in supplied incremental bundle with source76e6e0a9 prerequisite.
- Proposed new execution ref `engineering/per-record-core-qualification-20261203`.
- Registration PR must contain ONLY this one exact file on the current provider-approved default-branch base. Its future registration commit depends on that base/reviews and is not claimed to exist. No PR1538 or existing workflow change. Exact source/execution identity is already fixed above.
- No environment, secret, SHA variable, credential or protected-setting changes proposed. Existing provider/repository rules apply; no bypass. If registration/branch creation is rejected by applicable rules, stop for the exact required review, do not alter controls.

Runner `ubuntu-24.04`, one job `per-record-core`,15minutes maximum. Node22.23.4 binary hash94efd062ed066c1a0b332e18249859c905e920eeada5df55d24c99b919629a90. Existing checkout/setup-node/upload actions pinned by Git commit in exact workflow. No dependency installation, browser, PDF or OAuth job.

Services are exactly the retained PostgreSQL17.6,GoTrue2.197.0,PostgREST12.2.3 image digests from workflow. Workflow-managed ephemeral job services; loopback ports55432/9999/13000 only for application access. Provider internal service network only. No host Docker socket, permanent service, production endpoint or production credentials. Synthetic JWT key is conspicuously disposable; no account-secret retrieval. App process gets env-i allowlist; no GitHub/provider tokens. SQL DDL owner exists only in the disposable fixture; ordinary RPC journeys use synthetic JWT actor roles.

Command (exact executable workflow expands existing run-bound config and runner-temp receipt):
```
env -i PATH="$PATH" HOME="$RUNNER_TEMP" GITHUB_ACTIONS=true GITHUB_RUN_ATTEMPT=1 GITHUB_RUN_ID="$GITHUB_RUN_ID" GITHUB_WORKFLOW_SHA="$GITHUB_WORKFLOW_SHA" CALCUMINT_REQUIRE_SOCKET_FREE=true CALCUMINT_SUBSET_EXPECTED_SOURCE=76e6e0a9ee83f0518a61c214fe582e8cc5b45043 CALCUMINT_SERVICE_CONFIG="$RUNNER_TEMP/per-record-services.json" timeout --signal=TERM --kill-after=15s 600s node tests/product-release-core-20261203/subset.postgres.mjs "$RUNNER_TEMP/per-record-receipt.json"
```
Actual workflow independently asserts real attempt1 before this command, clean source/tree, binary and SQL hashes. Private mode0600 config binds actual run/workflow/service IDs; driver verifies DB identity/version before target DDL. No fake GitHub IDs. No reuse of original qualification authorizations.

## Expenditure and one-attempt procedure
Maximum15 standard Linux runner-minutes total, including provisioning/steps; driver600s+15s kill grace within job budget. Maximum incremental billed expenditure **US$0**: use existing included allowance only; verify allowance/account applicability before dispatch, otherwise stop for separate budget decision. No paid host/new service.

Owner/exclusive dispatcher must verify current exact branch/workflow source, required provider checks/reviews, Hostinger Auto-deployment OFF and zero prior matching candidate runs. Register only exact one-file PR after applicable reviews; create only new execution ref at exact commit above. Dispatch once as subvicco12 with exactly authorized_execution_sha=df404a0e9f8769389ea4b2b9ee5807c1deb24fec. The job condition refuses a differing actual head; preflight also compares GITHUB_SHA and GITHUB_WORKFLOW_SHA to this exact input before disposable initialization. No retry/rerun/second dispatch. Concurrency queues, not an atomic single-use grant: use exclusive dispatcher plus zero-prior-run check. Any uncertain response stops and requires authoritative run readback. No automatic redispatch. No changes to frozen refs/rulesets/environment or mandatory six application CI jobs.

Expected artifact: per-record-core-qualification / per-record-receipt.json with exact source-bound run/service provenance, target/local pre/post hashes, pair hashes, actual subset postimage comparison, unconditional hold, wrong metadata/replay refusal, genuine JWT role/stale refusals and four audit-failure rollback journeys, exact inverse/reapply and209 synthetic tuple retention. Failure may yield no success receipt; preserve provider step logs and refuse qualification. No actual PostgreSQL outcome is claimed before execution. No production tuple/history restore inferred.

Held apply SHA2568a2807e1fb75a7072c3b239ba808414676a35863215bf303faaa8ef5a465da86; reversea270c552412b1229a095212b95ee6da75c6c85fb6e39efb072c84123f7b2fd74; preimage56b55a34c29d2c0dc60863da60df510d5a70d962edbc6582591ba025a756c3f1; derived-only postimagef4949133f4b71b4d2f3ee021df1b98ee4ca36caa4433c1a25f479ca3822ca098. Holds remain unchanged; disposable execution opens in-memory copies only. Role/audit/runtime fixture corrections need Work independent review before approval; no competent review fabricated.

## Exact proposed owner statement
“I authorize the one-file registration of `.github/workflows/per-record-core-qualification.yml`, blob `bdbd2dc725b8a74cd2f1684756ee54a286c9ea63`, SHA256 `fee1ec3bde238a0d0a9a48ae37b78f9b7ef33af9748c7c1296bb151d646db021`, subject to existing provider reviews/checks and verified Hostinger Auto-deployment OFF. I authorize creating only `engineering/per-record-core-qualification-20261203` at `df404a0e9f8769389ea4b2b9ee5807c1deb24fec` (tree `81e4d1ef8776b9d54efeca144bead105580ac2a8`), and one attempt-one dispatch with the sole input authorized_execution_sha=df404a0e9f8769389ea4b2b9ee5807c1deb24fec by subvicco12 of this exact workflow using source `76e6e0a9ee83f0518a61c214fe582e8cc5b45043` (tree `9d5013dfee5ab056eae0da45a0ada4b835a38a41`). I authorize only the three exact pinned ephemeral disposable services and synthetic data in the reviewed workflow, maximum15runner-minutes and US$0 incremental billed cost from existing allowance, with exclusive dispatcher/zero-prior-run/no-retry/uncertain-outcome reconciliation. No frozen-ref/settings/credential change, actual source admission, activation, production SQL, deployment, certification or publication is authorized.”

This statement is a proposal requiring fresh owner approval. Approval has NOT been received. Application exact-head CI and production adoption/recovery/release remain separate decisions.

This v2 unregistered proposal supersedes only the earlier unexecuted binding proposal1baf2356, retaining it as historical evidence. Exact dispatch-head input fixes the execution identity at runtime without adding environment variables/settings or authority services. No earlier authorization is reusable.
