---
target: Phone screens (Products, ProductDetail, EligCheck, EligResult)
total_score: 20
p0_count: 0
p1_count: 3
p2_count: 3
timestamp: 2026-07-09T08-27-44Z
slug: designs-oraapp-pen-phone-products
---
## Design Health Score: 20/40 (Acceptable - Significant improvements needed)

| # | Heuristic | Score | Key Issue |
|---|-----------|-------|-----------|
| 1 | Visibility of System Status | 3/4 | Loading screen good, but Products list has no loading/empty/error states |
| 2 | Match System / Real World | 4/4 | Clear French banking terminology, natural labels |
| 3 | User Control and Freedom | 2/4 | No cancel on EligCheck, no way to clear filters, no undo |
| 4 | Consistency and Standards | 3/4 | Card stroke #2C2C2E ≠ DESIGN.md #4A4A4E; card padding 16px ≠ 20px |
| 5 | Error Prevention | 1/4 | "Ouvrir un compte" CTA is ambiguous — in-app action or external link? No guardrails |
| 6 | Recognition Rather Than Recall | 3/4 | Icons on tab bar help, but user must remember which product was selected |
| 7 | Flexibility and Efficiency | 0/4 | No search, no sort, no keyboard shortcuts (mobile-acceptable but scored as-is) |
| 8 | Aesthetic and Minimalist Design | 3/4 | Clean dark layout, no decoration — but score circle not dynamic per score level |
| 9 | Error Recovery | 0/4 | Zero error states designed. API failure, network loss, ineligibility all unhandled |
| 10 | Help and Documentation | 1/4 | Disclaimer only. No contextual help, no score explanation, no FAQ |

---

## Anti-Patterns Verdict

**LLM assessment**: These screens avoid the obvious AI tells: no gradient text, no glassmorphism, no side-stripe borders, no numbered section markers. The dark-mode fintech palette (Revolut-inspired) is well-executed. The main anti-pattern risk is the Product list cards being **identical card grids** (icon + heading + text, repeated 3×) — the "AI scaffolding" trap. The 3 identical cards in Products are the most generic representation possible.

**Deterministic scan**: No issues detected (.pen files are not scannable code).

---

## API Data Coverage Gap (Major Issue)

**This is the biggest problem.** The designs use maybe 30% of the data available from the Eligibility API.

### What's shown vs what's available:

| Screen | Data Shown | API Data Available | Gap |
|--------|-----------|-------------------|-----|
| Products | name, description, category (via filter) | `ProductListItem` also has `code`, `_count.rules` | Missing: rule count per product ("3 règles d'éligibilité") |
| Product Detail | name, icon, description, label/value rules with checkmarks | `ProductWithRules` has rich rules: `type`, `field`, `operator`, `value`, `valueMin`, `valueMax`, `weight`, `priority` + each rule has `code`, `description` | Missing: rule type badge (ELIGIBILITY/LIMIT/FEE), weight/priority visualization, operator display, threshold values |
| Elig Check | spinner + 3 generic steps | API returns all-at-once (no streaming). Steps are invented, not API-driven | Loading screen is fictional — API doesn't do partial results |
| Elig Result | score 85%, "Éligible ✓", 4 passed rules, CTA | `EligibilityResult` has `globalScore`, `maxScore`, `scorePercent`, `status`, `ruleResults[]`, `infoRules[]`, `passedRules[]`, `failedRules[]`, `partialRules[]`, per-rule `scoreEarned`/`scoreMax`, `message`, `advice`, `valueSource`, `clientValue`, `threshold` | Missing: `infoRules` (fees/limits), `failedRules`/`partialRules` states, per-rule advice text, per-rule score contribution, `valueSource` ("données analytiques" vs "saisies"), `maxScore` reference (85/100), color coding per score band |

### Critical gaps:
1. **`infoRules` hidden entirely** — fees, card limits, interest rates are key decision info. Users need to see conditions beyond simple eligibility.
2. **No failed/partial states** — Result screen assumes all PASS. When rules fail, nothing is shown.
3. **Per-rule advice** — API returns `advice: string | null` per rule. This could help users understand *why* a rule passed/failed and what to do.
4. **`valueSource`** — Users should know if a value comes from their transaction history ("analytics") or was manually entered ("input"). Trust builder.
5. **No `maxScore` reference** — "85%" alone lacks context. 85/100 with a gauge would be stronger.

---

## Overall Impression

Solid structural foundation — the phone frames, tab bar, card patterns, and color palette are consistent with the existing DESIGN.md. The 4 screens form a coherent navigation flow (list → detail → check → result). However, the screens feel generic because they don't fully use the rich data the API provides. The UI treats eligibility as a simple pass/fail checklist when the API delivers a multi-dimensional scoring system with advice, thresholds, and component breakdowns. The result screen in particular is a missed opportunity to deliver value.

---

## What's Working

1. **Consistent design language** — Card padding, radii, typography, and colors match the existing design system. Tab bar is correctly implemented with 5 tabs and Score active. The user won't feel like they left the app.

2. **Clean product list** — The filter row (Comptes/Cartes/Crédits) and product cards are clear and scannable. The icon + name + description + tag pattern gives enough info to choose a product.

3. **Processing screen** — The step-by-step progress (2 checked + 1 pending) is a good user experience pattern for an async check, even if the API doesn't stream partial results.

---

## Priority Issues

### [P1] Incomplete eligibility result — fails to show failed/partial rules, infoRules, and per-rule advice

**Why**: The API returns `failedRules[]`, `partialRules[]`, and `infoRules[]` but the result screen only shows happy-path pass. A user who is NOT eligible gets no useful feedback on why or what to improve.

**Fix**: Add a section showing failed rules (in red with reasoning) and partial rules (in amber). Add `infoRules` as a collapsible section (card fees, interest rates, limits). Surface per-rule `advice` text.

**Suggested command**: `$impeccable harden`

### [P1] Missed `infoRules` — fees, limits, and conditions should be visible

**Why**: Users evaluating a banking product need to know card fees, interest rates, minimum balances, etc. The API returns these as separate `infoRules` but they're completely absent from the detail and result screens.

**Fix**: On Product Detail, add an "Informations complémentaires" section below eligibility rules showing fee/limit/interest rules. On Result, show them as post-eligibility terms.

**Suggested command**: `$impeccable shape`

### [P1] Product list omits rule count — no discovery cue

**Why**: `ProductListItem._count.rules` tells users how many eligibility rules each product has without clicking in. This is a key discovery signal. Without it, all products look equally simple/complex.

**Fix**: Add a small badge on each product card: "N règles d'éligibilité" or similar.

**Suggested command**: `$impeccable layout`

### [P2] Score circle lacks dynamic color and maxScore reference

**Why**: 85% is green but what about 45% or 20%? The score circle uses `#34C759` statically. Additionally, showing "85%" without "sur 100" or a gauge removes context.

**Fix**:
- Color score circle dynamically: ≥80 = green, ≥60 = amber, <60 = red
- Add maxScore reference: "85 / 100" or add a gauge bar below the score
- Consider showing per-component score breakdown (C1_expenses, C2_debt, etc.)

**Suggested command**: `$impeccable colorize`

### [P2] Eligibility check loading screen is fictional

**Why**: The API returns all results synchronously (`POST /eligibility/evaluate`), not a stream. Showing 3 sequential steps with checkmarks is misleading if network latency is the only real wait.

**Fix**: Use a single meaningful loader with a progress message that matches actual API calls. Or keep the steps but make them descriptive of what the API actually does.

**Suggested command**: `$impeccable clarify`

### [P2] No error states anywhere

**Why**: API calls fail. Networks drop. Users may lack transaction history for analytics. None of these states are represented. The current design assumes infinite happy path.

**Fix**: Design error state for API failure ("Vérification impossible"), network offline ("Pas de connexion"), and insufficient data ("Historique insuffisant pour évaluer").

**Suggested command**: `$impeccable harden`

### [P3] Card stroke color mismatch with DESIGN.md

**Why**: Design uses `#2C2C2E` for card strokes but DESIGN.md specifies `#4A4A4E`. This is a minor visual inconsistency.

**Fix**: Change card strokes to `#4A4A4E` unless there's a deliberate reason for the darker stroke.

**Suggested command**: `$impeccable polish`

---

## Persona Red Flags

### Alex (Power User)
- ❌ 3 identical product cards — no way to compare products side-by-side
- ❌ No search within product list
- ❌ Must click through every product to see rules (no "compare" mode)
- ❌ Loading screen is slow fiction — no way to skip or accelerate

### Jordan (First-Timer)
- ❌ "Score d'éligibilité 85%" — what does this mean? Is it good? Bad? What's the range?
- ❌ "Ouvrir un compte" after result — what happens next? Application form? Branch visit? Unclear.
- ❌ No explanation of where the rules data comes from ("Comment savez-vous mon âge?")
- ❌ Value interpretation: 85% of what? 85% chance of approval? 85% criteria met?

### Casey (Distracted Mobile)
- ✅ Primary CTA at bottom (thumb zone in scroll)
- ❌ No state preservation if interrupted mid-eligibility check
- ❌ Long product descriptions may require too much reading on the go

---

## Minor Observations

1. **Filter chips use #2C2C2E for inactive** — active is #34C759. In existing screens, inactive tab is #B0B0B0, not #2C2C2E. Minor visual inconsistency in inactive states.
2. **Content bottom padding 80px** — This is for tab bar clearance but if tab bar overlays content, some cards may be partially hidden on shorter screens. Could use safe-area-aware padding.
3. **Product tags (Compte/Carte/Crédit) use #34C759 text on #34C75920 bg** — Good pattern from design system, but ensure sufficient contrast on the tag text (4.5:1).
4. **Home indicator at y:1055** while scr is at y:0 with height 1066 — home indicator sits at bottom of phone bezel, correct.
5. **Eligibility "steps" text doesn't wrap properly** — "Calcul du score d'éligibilité" is a long label for the narrow checkbox layout.

---

## Questions to Consider

- **What if the user doesn't meet eligibility?** The current flow dead-ends. Should it redirect to "ameliorer mon score" (improve score) or show alternatives?
- **Is "Ouvrir un compte" the right CTA?** Is account opening in-app, or does this trigger an external flow? Users need honest expectations.
- **Should rules show their source?** "Votre âge (25 ans) : ✅" vs just "Âge minimum : ✅" — showing the actual analytics value builds trust.
- **What if a product has 15 rules?** The current card layout can't handle it. A different pattern (expandable sections, grouped by type) would be needed.
