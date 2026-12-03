# Worker 1 Physics public capture handoff

Authority: #1544 and #1543 Revision 7. Queue B correction, Queue C integration.
Release hold active.

- Base b7cefece9f227e4285bd3a757ccf5bdb0ce07839
- Candidate 5c9518f8ba809c4ebe18040cccc743a4b561d87a
- Tree 3578340e2c1820e735beb3afc43918886049f80b
- Only src/lib/public-physics-capture.ts and src/lib/public-physics-capture.test.ts changed.
- Exact standalone W3 patch: dispatcher.proposed.patch. Apply check and TSX syntax transcription passed on the base. W3 owns actual application, routed input/error rendering, account clearing and affected browser checks.

Catalog ID | Existing public handler | Disposition
--- | --- | ---
303 Velocity | PhysicsBatch1Tool velocity | Existing form, renderer and account actions retained
304 Acceleration | PhysicsBatch1Tool acceleration | Existing form, renderer and account actions retained
305 Distance-Time | PhysicsBatch1Tool distance | Existing form, renderer and account actions retained
306 Force | PhysicsBatch1Tool force | Existing form, renderer and account actions retained
307 Work | PhysicsBatch1Tool work | New leaf reuses immutable mechanics guard for perpendicular residual; pending W3 wire
308 Power | PhysicsBatch1Tool power | Existing form, renderer and account actions retained
309 Kinetic Energy | PhysicsBatch1Tool kinetic | New leaf refuses unsupported tiny nonzero inputs; pending W3 wire
310 Potential Energy | PhysicsBatch1Tool potential | Existing form, renderer and account actions retained
311 Momentum | PhysicsBatch2Tool momentum | Existing calculation; shared account actions absent at inspected base
312 Pressure | PhysicsBatch2Tool pressure | Existing calculation; shared account actions absent at inspected base
313 Density | PhysicsBatch2Tool density | Existing calculation; shared account actions absent at inspected base
314 Frequency | PhysicsBatch2Tool frequency | Existing calculation; shared account actions absent at inspected base
315 Period | PhysicsBatch2Tool period | Existing calculation; shared account actions absent at inspected base

Four focused tests passed on Node 22 (Vitest 3.2.7). Work signed result -30 J preserved; zero-force perpendicular result remains zero; positive-force perpendicular residual refused for new capture and historical output remains readable. Kinetic energy 2 kg at 3 m/s remains 9 J; stationary remains zero; positive underflow-risk and lossy raw input refused; original v1 underflowed zero remains replayable. First test startup failed because a tracked registry JSON was omitted by sparse checkout. Restoring the exact base blob fixed fixture resolution without changing tested implementation or assertions.

All public form-presence findings are from exact dispatcher source, without network tests or certification. Worker 3 should preserve the current shared account contract and confirm applicable quantity profiles #311–315 against the retained waves/circuits caller rather than rebuilding them. Preserve #314 frequency calculator identity separately from #440 Frequency Converter. Production, public URLs, published status and main/PR branches were untouched. HTTP live testing remains paused; 209 offline vectors unchanged.
