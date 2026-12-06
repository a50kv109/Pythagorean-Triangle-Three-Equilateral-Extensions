<!--
  DRAFT README for proposed GitHub repository (First Pass — pending approval).
  Existing root README.md and README_RU.md were NOT modified.
  Working title: Pythagorean Triangle — Three Equilateral Extensions (PT3E)
-->

# Pythagorean Triangle — Three Equilateral Extensions (PT3E)

> **Working / preliminary title.** Proposed GitHub repository: `pythagorean-triangle-three-equilateral-extensions`.  
> **Note:** This project studies a **geometric construction** — one right triangle $\triangle OAB$ with three exterior equilateral triangles built on its sides (and their inscribed circles) — **not** integer *Pythagorean Triples*.

**English** | [Краткое описание на русском ниже](#краткое-описание-на-русском-pt3e)

---

## 1. Overview & Purpose

**PT3E** is an interactive geometry laboratory and mathematical specification project exploring the generalized Pythagorean theorem through **three exterior equilateral triangles** ($T_a, T_b, T_c$) constructed on the sides of a right triangle $\triangle OAB$, extended with a secondary layer of **three inscribed circles** ($K_a, K_b, K_c$).

Beyond interactive visualization, the project serves as a pilot testbed for non-invasive mathematical formula passportization aligned with the **UMFP** (`universal-Mathematical-formula-Passport`, `umfp-core 0.1.x`) standard, exploring:
- strict separation between **model formulas** (62) and **SVG/UI visualization formulas** (12);
- distinction between **Base Formulas** and **Coupling / Relation Formulas**;
- a two-layer **Dynamic Relation Passport (`DRP v0.1.1` RFC)** separating pure mathematical laws from coordinate/UI mechanisms;
- a draft **Coefficient Passport** for dimensionless geometric proportionality ratios.

---

## 2. Geometric Construction

Given a non-degenerate right triangle $\triangle OAB$ with right angle at the origin $O = (0,0)$, three equilateral triangles are erected strictly in the **exterior half-planes** of its sides, matching the unified **`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`** canon shared with the reference stand [*Pythagoras — Four Circles*](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab):

```text
                      +Y
                       │               * E_c = ((b+√3·a)/2, (a+√3·b)/2)
                       │             ╱   ╲       T_c (Q-I exterior, amber)
                       │           ╱ (K_c) ╲     side c = √(a² + b²)
                       │         ╱           ╲
                 A(0,a)●━━━━━━━╱━━━━━━━━━━━━━━╲
               ╱ │     │╲                     ╱
             ╱   │     │  ╲  c              ╱
  E_a *    (K_a) │  a  │    ╲             ╱
  (Q-II)     ╲   │     │      ╲         ╱
  T_a (blue)   ╲ │     │        ╲     ╱
 ──────────────────────O━━━━━━━━━━●───────────────── +X
                       │╲   b   ╱ B(b,0)
                       │  ╲(K_b)╱  T_b (Q-IV, emerald)
                       │    ╲ ╱
                       │     * E_b = (b/2, -√3·b/2)
```

- **$T_a = \triangle OAE_a$** on vertical leg $OA = a$ (`+Oy`, **Quadrant II**, $x \le 0$, blue `#2563eb`), incircle **$K_a$**.
- **$T_b = \triangle OBE_b$** on horizontal leg $OB = b$ (`+Ox`, **Quadrant IV**, $y \le 0$, emerald `#059669`), incircle **$K_b$**.
- **$T_c = \triangle ABE_c$** on hypotenuse $AB = c$ (**Quadrant I exterior**, $ax + by \ge ab$, amber `#d97706`), incircle **$K_c$**.

---

## 3. Canonical Mathematical Model (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)

Domain: strictly positive real leg lengths $(a, b) \in \mathbb{R}_{>0}^2$. Default preset: $(a, b, c) = (4, 3, 5)$.

- **Vertices:** $O = (0, 0)$, $A = (0, a)$, $B = (b, 0)$.
- **Hypotenuse:** $c = |AB| = \sqrt{a^2 + b^2}$.
- **Acute angles:** $\alpha = \angle OAB = \operatorname{atan2}(b, a)$, $\beta = \angle OBA = \operatorname{atan2}(a, b)$, $\alpha + \beta = \frac{\pi}{2}$.
- **Shape ratio:** $t = \frac{b}{a} = \tan(\alpha)$.
- **Exterior apexes:**
  $$E_a = \left(-\frac{\sqrt{3}}{2}a,\ \frac{a}{2}\right), \quad E_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{2}b\right), \quad E_c = \left(\frac{b + \sqrt{3}a}{2},\ \frac{a + \sqrt{3}b}{2}\right)$$
- **Strict exterior half-planes (`DERIVED`):** $E_{a,x} < 0$, $E_{b,y} < 0$, and $a E_{c,x} + b E_{c,y} - ab = \frac{\sqrt{3}}{2}c^2 > 0$.
- **Incenters (= centroids for equilateral triangles):**
  $$I_a = \left(-\frac{\sqrt{3}}{6}a,\ \frac{a}{2}\right), \quad I_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{6}b\right), \quad I_c = \left(\frac{b}{2} + \frac{\sqrt{3}}{6}a,\ \frac{a}{2} + \frac{\sqrt{3}}{6}b\right)$$

A lossless bidirectional adapter (`canonicalAdapter.ts`) bridges `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` with the textbook opposite-side convention (`CANONICAL_OPPOSITE_SIDE_V1`).

---

## 4. Confirmed Mathematical Results

Epistemic statuses follow strict separation between proofs (`VERIFIED` / `DERIVED`) and numerical checks (`COMPUTATIONALLY_CONFIRMED`). All 10 formal five-part proofs are recorded in [`docs/MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md).

### Per-side formulas ($s \in \{a, b, c\}$)

| Magnitude | Formula | Homogeneity $m$ | Constant factor | Status |
| :--- | :--- | :---: | :--- | :---: |
| Triangle altitude | $h(s) = k_h s$ | $1$ | $k_h = \frac{\sqrt{3}}{2} \approx 0.8660254$ | `DERIVED` |
| Triangle area | $S(s) = k_S s^2$ | $2$ | $k_S = \frac{\sqrt{3}}{4} \approx 0.4330127$ | `DERIVED` |
| Incircle radius | $r(s) = k_r s = h/3$ | $1$ | $k_r = \frac{\sqrt{3}}{6} \approx 0.2886751$ | `DERIVED` |
| Incircle circumference | $L(s) = 2\pi r = k_L s$ | $1$ | $k_L = \frac{\pi}{\sqrt{3}} \approx 1.8137994$ | `DERIVED` |
| Incircle area | $C(s) = \pi r^2 = k_C s^2$ | $2$ | $k_C = \frac{\pi}{12} \approx 0.2617994$ | `DERIVED` |
| Area fill ratio | $C(s) / S(s) = k_{\text{fill}}$ | $0$ | $k_{\text{fill}} = \frac{\pi}{3\sqrt{3}} \approx 0.6045998$ | `DERIVED` |

### Key Pythagorean & non-additivity laws ($a > 0, b > 0$)

| Relation | Formula | Status |
| :--- | :--- | :---: |
| Classical Pythagorean theorem | $a^2 + b^2 = c^2$ | `VERIFIED` |
| Equilateral triangle areas (additive) | $S_c = S_a + S_b$ | `DERIVED` |
| Linear proportionality of radii & circumferences | $r_a/a = r_b/b = r_c/c = \frac{\sqrt{3}}{6}$, $\;L_a/a = L_b/b = L_c/c = \frac{\pi}{\sqrt{3}}$ | `DERIVED` |
| **Strict linear non-additivity** *(warning!)* | **$r_a + r_b > r_c$**, **$L_a + L_b > L_c$** *(linear equality $r_c=r_a+r_b$ or $L_c=L_a+L_b$ is **false**!)* | `DERIVED` |
| Squared radii & circumferences | $r_c^2 = r_a^2 + r_b^2$, $\quad L_c^2 = L_a^2 + L_b^2$ | `DERIVED` |
| Inscribed circle areas (additive) | $C_c = C_a + C_b$ | `DERIVED` |
| Normalized area shares | $\frac{S_a}{S_c} = \frac{C_a}{C_c} = \cos^2\alpha$, $\quad \frac{S_b}{S_c} = \frac{C_b}{C_c} = \sin^2\alpha$ | `DERIVED` |
| Linear excess link to base inradius $r_{\triangle OAB}=\frac{a+b-c}{2}$ | $r_a+r_b-r_c = \frac{\sqrt{3}}{3}r_{\triangle OAB}$, $\;L_a+L_b-L_c = \frac{2\pi}{\sqrt{3}}r_{\triangle OAB}$ | `DERIVED` |
| Inter-coefficient identities | $k_S=\frac{1}{2}k_h$, $k_r=\frac{1}{3}k_h$, $k_L=2\pi k_r$, $k_C=\pi k_r^2=k_{\text{fill}}k_S$, $k_{\text{fill}}=\frac{k_L}{3}$ | `DERIVED` |

> **Why two laws emerge:** under uniform scaling $(a,b)\mapsto(\lambda a, \lambda b)$ ($\lambda>0$), any linear family $y_x = k x$ ($m=1, k>0$) transfers $a^2+b^2=c^2$ to its squares ($y_c^2 = y_a^2 + y_b^2$) while staying strictly subadditive ($y_a + y_b > y_c$); any quadratic family $y_x = k x^2$ ($m=2, k>0$) yields direct additivity ($y_c = y_a + y_b$).

---

## 5. Base Formulas vs Coupling Formulas

The project distinguishes two structural classes of mathematical formulas (separate from numerical residual checks `VER-01..10` and screen/SVG formulas `VIS-01..12`):

- **Base Formulas:** define isolated geometric objects ($P_\triangle = a+b+c$, $S_\triangle = \frac{1}{2}ab$, $P_{\text{eq}}=3s$, $S(s)=\frac{\sqrt{3}}{4}s^2$, $L=2\pi r$, $C=\pi r^2$).
- **Coupling / Relation Formulas:** capture relations that arise when multiple base objects are joined by shared sides, tangency, and orthogonality ($a^2+b^2=c^2$, $r(s)=\frac{\sqrt{3}}{6}s$, $S_c=S_a+S_b$, $r_c^2=r_a^2+r_b^2$, $L_c^2=L_a^2+L_b^2$, $C_c=C_a+C_b$, $L_a+L_b>L_c$, $\sigma_a=\cos^2\alpha$).

Coefficients are likewise differentiated into **constant** ($k_h, k_S, k_r, k_L, k_C, k_{\text{fill}}$; excluding `RAD2DEG = 180/π` which is `UNIT_CONVERSION`), **parametric** ($t=b/a$, $\cos^2\alpha$, $\sin^2\alpha$), and **dynamic / differential** (partial derivatives, local elasticities satisfying Euler's theorem $E_a + E_b = m$).

---

## 6. Dynamic Relation Passport (DRP v0.1.1) & UMFP Connection

This project interfaces **non-invasively** with [`umfp-core 0.1.x`](https://github.com/a50kv109/universal-Mathematical-formula-Passport) without modifying the core engine:

- **34 project formulas** were parsed through `generatePassport(expr, { numberDomain: 'REAL' })` with zero parse/validation errors, surfacing **5 `structuralSchemaId` isomorphism clusters** (`.A4FC92`, `.52CEB5`, `.669652`, `.9F3CD2`, `.36A454`).
- **Four-level similarity discipline:** `SYMBOLIC_SIMILARITY` $\not\Rightarrow$ `STRUCTURAL_ISOMORPHISM` $\not\Rightarrow$ `MATHEMATICAL_EQUIVALENCE` (requires explicit domain, preconditions, proof method, and proof reference) | `UNVERIFIED`.
- **Two-layer `DynamicRelationPassport` (RFC draft):**
  - `mathematicalLaw` *(required)* — coordinate-, axis-, and UI-independent system of variables, `FormulaPassport` references, coefficient references, typed dependency DAG, homogeneity law, invariants, derivatives, and five-part proof.
  - `geometricMechanism` *(optional)* — concrete canonical anchor (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`), degrees of freedom, vertex bounds, exterior half-planes, and constructive steps (referencing formulas by ID without duplicating them).
- **`CoefficientPassport` (RFC draft):** describes a coefficient's functional role and inter-coefficient identities while delegating `exactExpression` and `baseConstants` to `FormulaPassport`.
- **`ExperimentRecord`:** isolated IEEE-754 numerical observations (`proofReplacementAllowed: false`; never replaces proof).

*No claims of external academic priority are made; the documentation records verified elementary Euclidean derivations and engineering/architectural specifications for the UMFP ecosystem.*

---

## 7. Current Project Status

| Area | Status | Details |
| :--- | :---: | :--- |
| Interactive React/Vite/SVG Lab | **Working** | 5 modules (`geometric_model`, `pythagoras_theorem`, `area_exploration`, `inscribed_circles`, `experiments`), direct dragging on `+Oy`/`+Ox`, adaptive `1-2-5 × 10^k` grid, trilingual **RU / UK / EN** (298 keys × 3), Undo/Redo, SVG/PNG/CSV/JSON export. |
| Runtime Invariants & Tests | **Passing** | **19** live invariants (`9` canonical + `10` `IC-01..IC-10`, default `tol = 1e-10`), **7** automated test suites (`npm test`), 20-case stability sweep (`3e-6..1e6`, max residual `7.42e-16`), `0` SVG label overlaps (`V-01` resolved). |
| Mathematical Documentation & RFC | **Draft `v0.1.1`** | Specification stage only; no runtime `passports/` catalog or JSON validator has been implemented yet. |
| Interactive Browser E2E | **Not yet run** | Sandbox lacks a headless browser binary (Chromium/Playwright). |

---

## 8. Running Locally

```bash
npm install
npm run dev      # Start Vite dev server on port 3000
npm test         # Run all 7 analytical, symmetry, adapter, coordinate, i18n & SSR smoke suites
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Production build
```

---

## 9. Limitations & Open Research Questions

- **IEEE-754 binary64 precision:** extreme leg ratios ($a/b \gtrsim 10^8$) absorb the smaller term in $a^2+b^2$.
- **`umfp-core 0.1.x` boundaries:** `cos`/`sin` classify as `UNKNOWN`; `C = π·r²` classifies as `ALGEBRA` vs `S = π·r²` as `GEOMETRY`; strict inequalities (`L_a + L_b > L_c`) have `umfpStructuralId: null`.
- **Open specification questions:** promoting `AREA_RATIO` to a top-level `CoefficientRole`; inclusion criteria for trivial integer multipliers (`2`, `3`, `2π`); hashing `PTH-003` and `RAD2DEG` (currently `UNVERIFIED`); reviewing external Remix artifacts (`F01–F19` / `Stage 7.2`, not present in this repository); finalizing `GEO-PYT-003` for the UMFP Insight Bank.
- **Documentation sync backlog:** see [`docs/PROJECT_INVENTORY_REPORT.md`](./PROJECT_INVENTORY_REPORT.md) for the exact list of legacy docs awaiting synchronization after approval.

---

## 10. Documentation Map

- [`docs/PROJECT_INVENTORY_REPORT.md`](./PROJECT_INVENTORY_REPORT.md) — Complete workspace inventory, contradictions, math core & innovations registry
- [`docs/RESEARCH_HISTORY.md`](./RESEARCH_HISTORY.md) — Evidence-backed project evolution
- [`docs/MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) — 62 model/verification formulas + 12 SVG/UI formulas (`v0.1.1`)
- [`docs/DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md) — `DR-01..DR-12`, 6 coefficients, scaling `y=kx` vs `y=kx²`, derivatives (`v0.1.1`)
- [`docs/MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md) — Typed DAG, equivalence classes & coefficient matrix (`v0.1.1`)
- [`docs/UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) — 34 reproduced `umfp-core 0.1.x` passports & 5 schema clusters (`v0.1.1`)
- [`docs/DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md) — RFC `DRP v0.1.1` contract + reference JSON examples
- [`docs/MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md) — 10 formal five-part proofs & numerical audit
- [`docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md`](./DRP_ARCHITECTURE_REVIEW_V0_1_1.md) — RFC `v0.1.0 → v0.1.1` review log

---

## Краткое описание на русском (PT3E)

**Пифагоров треугольник с тремя равносторонними надстройками (PT3E)** *(рабочее название)* — интерактивная геометрическая лаборатория и исследовательская спецификация для изучения обобщённой теоремы Пифагора через **три внешних равносторонних треугольника** ($T_a, T_b, T_c$) на сторонах прямоугольного треугольника $\triangle OAB$ и **три вписанные в них окружности** ($K_a, K_b, K_c$). Проект **не** является каталогом целочисленных пифагоровых троек (*Pythagorean Triples*).

- **Единый канон (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`):** $O=(0,0)$, $A=(0,a) \in +Oy$, $B=(b,0) \in +Ox$, $c=\sqrt{a^2+b^2}$; $T_a$ во II кв., $T_b$ в IV кв., $T_c$ с внешней стороны гипотенузы в I кв.
- **Главные доказанные результаты (`DERIVED`):** $S_c = S_a + S_b$, $r_c^2 = r_a^2 + r_b^2$, $L_c^2 = L_a^2 + L_b^2$, $C_c = C_a + C_b$, при **строгой неаддитивности** линейных величин $r_a + r_b > r_c$ и $L_a + L_b > L_c$ (равенство $L_c = L_a + L_b$ ложно при $a,b>0$).
- **Архитектурные принципы:** разделение формул модели (62) и визуализации SVG (12); разделение **формул оснований** и **формул связности**; двухслойный **Dynamic Relation Passport (`DRP v0.1.1` RFC)** (`MathematicalLaw` + опциональный `GeometricMechanism`); разграничение `FormulaPassport` и `CoefficientPassport`; строгое правило: *структурный изоморфизм `UMFP.SCH.*` не означает математическую эквивалентность*.
- **Статус:** рабочий стенд (5 модулей, 19 инвариантов, 7 тест-сьютов, RU/UK/EN) + согласуемая документальная спецификация `v0.1.1` (без программной реализации каталогов и валидаторов до утверждения архитектуры).
