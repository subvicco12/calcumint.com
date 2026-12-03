# Energy/water public interfaces and electrical replay — Work handoff

Blueprint v1.1 §11, queues A and C; baseline e08a75ba78254b99d6e4ee5330e7f5f6257acae9 preserved. Two successive batches; eight canonical IDs advanced, three new LOCAL interfaces and five existing-interface replay enhancements. Recent local interface total51→54; accepted bounded ledger274 and new certified/release-ready/live0 remain unchanged.

## Batch 1 — new #481/#484/#487 interfaces

Reuses three original owner-authorized unregistered draft engines byte-for-byte. Explicit canonical dispatcher, registry/content, shared Final rendering, account capture and exact v1 central replay. Input edits and refusals clear capture/results. New capture explicitly refuses nonfinite/subnormal numbers; native historical engines and permitted historical subnormal replay remain unchanged. No dependencies or new calculation model.

#481 Solar Panel: supplied target12kWh/day,4peak-sun-hours,.75efficiency,500W yields4kW/eight panels/12kWh/day. Just above the exact count boundary yields nine panels. Simplified constant supplied yield model; no roof/irradiance/temperature/electrical/structural/code-compliance determination, no PVWatts-equivalence. Distinct from #366, including fraction vs percent efficiency and original ceiling rules. Applicable specialist review remains a gate for design/safety use.

#484 EV Charging Energy: supplied12kWh/.75 gives16kWh wall and4kWh loss. Efficiency1 preserves loss0, energy0 preserves genuine0; zero efficiency refuses. No tariff, charging-time, charger/vehicle recommendation or session curve inference.

#487 Rainwater Harvesting:40mm×250m²×.6 gives6m³/6000L collected from10m³ theoretical. Efficiency0 and zero rainfall preserve zero; efficiency1 yields10000L. No tank simulation, time series, potability, treatment or plumbing-design determination.

## Batch 2 — existing #362–366 replay closure

These forms ALREADY had native account capture. Do not count new forms/account implementations. Central registered snapshot dispatch now calls unchanged verifyElectricalEnergySnapshot, enabling exact source-version forward verification for shared history/account callers. Existing Electrical Load, Voltage Drop, Resistor, HVAC BTU and Solar Panel Requirement engines/forms/calculation behavior retained; their original scope limitations are now visible at the public caller. Wrong version, tampered output, extra input and blank current captures refuse. #366 and #481 are not merged.

## Evidence and remaining gates

Focused tests cover native reference values, applicable endpoints/ceiling boundary, refusal/stale capture, current vs historical precision and exact replay. Local mobile receipts cover three new forms plus two representative unchanged electrical forms at360px with result/refusal/labels/no-overflow checks. One mobile harness initially expected ungrouped2300 while the retained renderer correctly displayed2,300VA; only the test expectation changed. An initial test wrongly assumed the native rain engine refused subnormal values; new-capture normal-number restriction was added explicitly, and native historical replay is separately tested. No engine defect or numerical engine correction claimed.

Shared account mocks prove data wiring only, not authenticated backend/RLS/organization, downloaded JSON/CSV/PDF, full accessibility or specialist acceptance. Those gates, independent exact-source source/formula/precision review, authenticated accountable QA adoption under §11 and mandatory exact-head CI remain pending. Source labels explicitly retain unverified bibliographic applicability; this implementation does not fabricate approval.

Exact source pins and per-ID dispositions accompany this handoff. No new owner scope decision identified for exposing the retained supplied-input arithmetic. Work owns independent disposition and applicable specialist coordination. Frozen qualification2483a89a68ed97cd36f3d1f6cac3209d6dabc229/package unchanged. No workflow registration/dispatch, production SQL, source admission, merge, deployment, certification/publication, new infrastructure or expenditure. RELEASE HOLD ACTIVE.

Verification:21 focused cases (15 new Energy/Water UI,6 existing electrical replay), five real local mobile journeys, TypeScript and targeted lint pass. Exact tested implementation source58d4a74cfe3d768face47b3c704b950d23039180/tree51903fa235c84b238e4bb6c9e429a4453eda7ca8. Final successor adds evidence only.
