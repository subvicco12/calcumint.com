# Qualification-only authorization draft — HOLD, not dispatch authority

Exact source `0c0af43f4eaee6f1cc35d59a0d9bd15e7a631469`, tree `ebba8439e6edf9f18ebcc63709bc3c4e471405fb`, branch `engineering/product-release-core-20261203`.
Four-RPC held apply SHA256 `8a2807e1fb75a7072c3b239ba808414676a35863215bf303faaa8ef5a465da86`.
Held reverse SHA256 `a270c552412b1229a095212b95ee6da75c6c85fb6e39efb072c84123f7b2fd74`.
Verified current/historical preimage `56b55a34c29d2c0dc60863da60df510d5a70d962edbc6582591ba025a756c3f1`.
Derived, not observed subset postimage `f4949133f4b71b4d2f3ee021df1b98ee4ca36caa4433c1a25f479ca3822ca098`.

Existing original fixture resource pins:
- PostgreSQL17.6: `postgres:17.6-alpine@sha256:ef257d85f76e48da1c64832459b59fcaba1a4dac97bf5d7450c77753542eee94`.
- GoTrue: `supabase/gotrue:v2.197.0@sha256:1736a63078f5922b198c4cbe50f80ab9a2d3b54fe8b7b6cfb2e9dc5dbbc12c6b`.
- PostgREST: `postgrest/postgrest:v12.2.3@sha256:729bf65c733b73f5b52777f0e4b853f22ed73aa67a22d38269d289779b0a8401`.

Prepared command, only on an existing independently authorized first-attempt runner with its genuine run-bound private service configuration:

```
CALCUMINT_REQUIRE_SOCKET_FREE=true \
CALCUMINT_SUBSET_EXPECTED_SOURCE=0c0af43f4eaee6f1cc35d59a0d9bd15e7a631469 \
CALCUMINT_SERVICE_CONFIG=<existing-private-job-config> \
timeout --signal=TERM --kill-after=15s 600s \
node tests/product-release-core-20261203/subset.postgres.mjs <new-owned-receipt-outside-checkout>
```

No credentials may be pasted into commands/reports. Actual GITHUB_RUN_ATTEMPT must equal1; exact clean source, loopback-only fixture identity/version/private file permissions and existing run/workflow bindings are enforced. No Docker fallback or external database selectors. The fixture alone uses in-memory held-copy execution; target SQL files/holds are never changed. No production SQL, source admission, activation, certification, publication, protected-ref/settings/credential changes, workflow registration/dispatch, or permanent/new paid service follows.

Expected coverage: actual subset postimage vs derived reference, held refusal, late apply/reverse rollback, duplicate/replay refusal, exact reversal/reapplication and209 synthetic tuples/all fixture rows preserved. Uses only the already enumerated fixture parser-parenthesis difference from retained acceptance, never normalization of target guards. Retained unchanged four-RPC transaction/auth/audit receipts remain separate evidence; this new driver proves subset DDL/recovery, not new competent approval or all production API readiness.

**Current missing prerequisite:** no existing approved runner/service configuration capable of this exact invocation has been supplied/verified. The driver is syntax/static checked; positive execution is NOT qualified. If an existing execution path cannot invoke it without a workflow/protection change, stop and identify that exact change separately. Do not alter the frozen #440 workflow or create CI infrastructure. This is a concrete conditional review package, not a request to dispatch an unspecified workflow.

Only after the execution binding and safety review exist, the minimum owner statement would authorize exactly one invocation above, capped at600seconds plus15seconds termination cleanup, no automatic retry, with authoritative outcome reconciliation. No production execution authorization is requested now. Production adoption requires an independently qualified final pair, exact-source admission, competent review, current operational freeze/backup/restore/rollback ownership and separate specific authorization. The107 runner-minute application CI package remains separately held.
