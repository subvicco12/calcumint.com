# W1-FW-FOOD Revision 8 handoff

Queue A public presentation and Queue C shared dispatcher intake. RELEASE HOLD ACTIVE.
Base 51e82eef1752032cc4a8fc4c131ad674ef1e4e48; head 7b13f65b8bbf18ba8caba34ea45de8150486eb61; tree ecf3ddabaf0fb17f15a2b088a14803cee5d9f20f.
Changed only src/components/public-food-tools.tsx and its component test. No calculator registry, v1 engine, historic record or shared source changes.

| ID | Exact existing engine | Focused input → result |
| --- | --- | --- |
| 496 | food.recipe-scaling@1 | 250 × 10 ÷ 4 = 625 in the supplied quantity unit |
| 497 | food.serving-size@1 | 1200 ÷ 6 = 200 per serving |
| 499 | food.bakers-percentage@1 | 700 g ÷ 1000 g = 70% |
| 500 | food.dough-hydration@1 | 715 g ÷ 1000 g = 71.5% |
| 501 | food.cake-pan-conversion@1 | 200 × 100 ÷ 64 = 312.5 in the supplied quantity unit |
| 503 | food.nutrition-scaling@1 | 12 × 2.5 = 30 in the supplied nutrient unit |

7 focused Vitest/jsdom cases and targeted TypeScript passed. Cases exercise every form, invalid focus, ARIA invalid/error association, stale result clearing and recovery, zero divisor, underflowing and lossy decimal refusal. No native integrated browser acceptance is claimed. Shared result renderer shows original v1 output digits; units and model boundaries are explicit. Nutrition uses supplied amounts, and Cake Pan uses supplied area and does not calculate cooking time or doneness.

#502 and #506 remain blocked pending exact scope or alias decisions. Both have MISSING_SCOPE_OR_ALIAS_EVIDENCE in data/catalog/crosswalk-2026-10-20/review-triage.json. #502 needs domain-approved time-adjustment inputs, limits, assumptions and safe intended use. #506 needs a supported unit/convention scope and an explicit canonical decision distinguishing it from #498 and #436. Existing conversions and food engines preserved.

W3: dispatcher.proposed.patch dry-run passed on the pinned base. Reconcile conflicts against the current shared dispatcher; keep lifecycle gates and applicable account/history work with W3. Verify actual routed, mobile and keyboard presentation after intake. No live traffic, protected ref update, production action, CI dispatch, certification or publication.
