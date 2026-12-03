# Two retained math batches — independent Work handoff

Blueprint v1.1 §11 queue A; baseline04e4c4ffe9c5d766d4df86794b64fbaa53b89a90 preserved. Four NEW local draft public interfaces, no separately counted existing-interface enhancement. Recent LOCAL interface checkpoint54→58; accepted bounded ledger274, new certified/release-ready/live0 remain unchanged.

## Batch 1 — #232 Big Number and #233 Random Number Generator

Both reuse unchanged retained v1 engines. #232 retains exact string integers beyond binary64, all add/subtract/multiply/divmod/gcd operations,4096input-digit/8192output-digit bounds and iteration budget. Reference9007199254740993+1→9007199254740994. Signed−7divmod3→quotient−2,remainder−1;gcd(0,0)=0. No decimal/scientific-notation integer coercion. Long results remain strings in account/export/replay snapshots.

#233 explicitly exposes seed, stream, inclusive signed32-bit min/max and count. Deterministic PCG-XSH-RR64/32 with replacement, exact final state and versioned replay; no cryptographic randomness claim. Prominent simulation/education-only warning; never suitable for passwords/security tokens/unpredictable draws. Official seed42/stream54 full-width six-word vector and final state verified through actual UI capture. Unsigned64/63-bit seed/stream boundaries, integer count1–1000 and min≤max remain original engine contracts. Singleton reference7 still consumes state.

## Batch 2 — #205 Basic and #206 Scientific

#205 uses unchanged exact-decimal/rational implementation, not JavaScript Number coercion for operands.0.1+0.2→0.3;1/3 rounds once to34significant digits half-even. Four operations only; division by zero refuses. Original plain decimal syntax and100significant/fractional digit policy retained.

#206 uses unchanged versioned decimal.js local50-digit context and final34-significant-digit half-even result. Exposes all11original operations, power exponent only when applicable, explicit degrees/radians selection for forward/inverse angle functions. Inverse result labels use selected units. Hidden y/angle fields are omitted from captures. sqrt4→2,sin180degrees→exact0,pow(−2,3)→−8; negative root/log0/out-of-domain inverse/exponential bounds/fractional negative-base power/tan90degrees refuse. Original pole/exponent/serialization bounds and no-universal-correct-rounding claim retained.

## Integration, evidence and remaining requirements

Canonical math draft registry/content/dispatcher, ordinary Final rendering, source/methodology display, shared account capture and strict exact-version replay are wired for all4. Edits/operation changes/refusals clear stale result and snapshot. No engine, rounding policy, historical identity, dependency, entitlement control or publication guard was rebuilt/replaced. Retained engines previously unregistered are now registered as DRAFT under the current product-development instruction; historical source comments and original files remain unchanged, and no certification/publication authorization is inferred.

Focused changed-path tests verify native results, applicable boundaries, refusals, snapshot tampering/wrong-version rejection, draft route hold and account wiring. Four real local360px mobile result/blank-refusal/labels/no-overflow journeys use actual engines and shared renderer. Mock account components prove wiring only, not authenticated backend/RLS, downloaded JSON/CSV/PDF, organizations or full accessibility acceptance. Existing producer numerical campaigns were not repeated.

A test selector initially matched the noncryptographic warning twice; selector corrected without product changes. TypeScript exposed an adapter type mismatch; normalized it to the existing validated-input/unknown definition convention without modifying engine runtime behavior.

Independent exact-source scope/formula/precision assessment, authenticated accountable §11 QA adoption, full applicable accessibility/security/entitlement and genuine authenticated history/scenario/export acceptance, mandatory exact-head CI and applicable source admission remain pending. No new owner scope decision identified for these retained mathematical models. Work owns independent acceptance; implementation does not self-adopt QA.

Per-ID source bindings, preservation pins, changed-file/evidence manifests and local receipts accompany this handoff. #366/#481 remain separate, unchanged source. Qualification2483a89a68ed97cd36f3d1f6cac3209d6dabc229/package unchanged pending Work independent admission. No workflow registration/dispatch, production SQL, source admission, merge, deployment, certification/publication, new infrastructure or expenditure. RELEASE HOLD ACTIVE.

Verification:25focused cases, four real local360px mobile journeys, TypeScript/targeted lint/driver syntax pass. Implementation2c4e0b5aeb6cfb1efc1841dec547adc6a60f4e81/treea8480ee4e5583b346d339554107992633b2d919f; final successor adds evidence only.
