# Pythagorean Triangle — Three Equilateral Extensions (PT3E)

> **Public GitHub repository:** [`a50kv109/Pythagorean-Triangle-Three-Equilateral-Extensions`](https://github.com/a50kv109/Pythagorean-Triangle-Three-Equilateral-Extensions) *(published, open-source under the [MIT License](./LICENSE))*  
> **Scope note:** **PT3E** studies a **geometric construction and its system of mathematical relations** — one right triangle $\triangle OAB$ with three exterior equilateral triangles ($T_a, T_b, T_c$) and their inscribed circles ($K_a, K_b, K_c$) — **not** integer *Pythagorean Triples*. It is an independent project kept strictly separate from the sibling stand [*Pythagoras — Four Circles*](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab).

**English** | [Русская версия (`README_RU.md`)](./README_RU.md) | [Changelog (`CHANGELOG.md`)](./CHANGELOG.md) | [License (`MIT`)](./LICENSE)

---

## 1. Research Purpose & Central Thesis

The core objective of **PT3E** is not merely to draw three equilateral triangles on the sides of a right triangle. It investigates **how mathematical relations emerge between simple geometric bases** when they are joined by shared edges, tangency, and orthogonality — and how those relations can be formally classified and passportized without modifying the core [`umfp-core 0.1.x`](https://github.com/a50kv109/universal-Mathematical-formula-Passport) engine:

- Strict separation between **model/verification formulas (`62`)** and **SVG/UI visualization formulas (`12`, `VIS-01..12`)**.
- Manual, mathematically justified structural classification into **`BASE` (`9`)**, **`COUPLING` (`29`)**, **`AUXILIARY` (`21`)**, and **`CONVERSION` (`3`)**.
- A three-tier **system of coupling coefficients** (constant `COEF-KH..KFILL`, parametric, and dynamic/differential), cleanly excluding unit conversion `RAD2DEG = 180/π`.
- A draft two-layer **Dynamic Relation Passport (`DRP v0.1.1` RFC)** separating pure `MathematicalLaw` from coordinate/UI `GeometricMechanism`.
- Distinction between **`FormulaPassport`** (AST, expressions, constants) and **`CoefficientPassport`** (functional roles, inter-coefficient graph).
- Four-level similarity discipline: `SYMBOLIC_SIMILARITY` $\not\Rightarrow$ `STRUCTURAL_ISOMORPHISM` $\not\Rightarrow$ `MATHEMATICAL_EQUIVALENCE` | `UNVERIFIED`.

---

## 2. Geometric Construction & Canon (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)

Domain: strictly positive finite real legs $(a, b) \in \mathbb{R}_{>0}^2$. Default preset: $(a, b, c) = (4, 3, 5)$.

```text
                      +Y
                       │               * E_c = ((b+√3·a)/2, (a+√3·b)/2)
                       │             ╱   ╲       T_c (Q-I exterior, amber #d97706)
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
                       │  ╲(K_b)╱  T_b (Q-IV, emerald #059669)
                       │    ╲ ╱
                       │     * E_b = (b/2, -√3·b/2)
```

- **Vertices & base triangle:** $O = (0, 0)$ ($\angle AOB = 90^\circ$), $A = (0, a) \in +Oy$, $B = (b, 0) \in +Ox$, $c = |AB| = \sqrt{a^2 + b^2}$.
- **Angles & shape ratio:** $\alpha = \angle OAB = \operatorname{atan2}(b, a)$, $\beta = \angle OBA = \operatorname{atan2}(a, b)$, $t = b/a = \tan\alpha$.
- **Exterior equilateral triangles (`CANONICAL_EQUILATERAL_EXTENSION_V1`):**
  - $T_a = \triangle OAE_a$ on $OA$ (**Quadrant II**, $x \le 0$, blue `#2563eb`), apex $E_a = \left(-\frac{\sqrt{3}}{2}a,\ \frac{a}{2}\right)$.
  - $T_b = \triangle OBE_b$ on $OB$ (**Quadrant IV**, $y \le 0$, emerald `#059669`), apex $E_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{2}b\right)$.
  - $T_c = \triangle ABE_c$ on $AB$ (**Quadrant I exterior**, $ax + by \ge ab$, amber `#d97706`), apex $E_c = \left(\frac{b+\sqrt{3}a}{2},\ \frac{a+\sqrt{3}b}{2}\right)$.
- **Inscribed circles (`INSCRIBED_CIRCLES_PROPORTIONALITY_V1`):** $K_a \subset T_a,\ K_b \subset T_b,\ K_c \subset T_c$ constructed via side-length-weighted incenters $I_x$ ($= G_x$ for equilateral $T_x$) and orthogonal projections onto all 3 edges.
- **Bidirectional shadow adapter (`canonicalAdapter.ts`):** lossless bridge between `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` and textbook `CANONICAL_OPPOSITE_SIDE_V1`.

---

## 3. Confirmed Mathematical Results

All 10 formal five-part proofs and the full statement-status registry (`S-01..S-17`) live in [`docs/MATHEMATICAL_VERIFICATION_REPORT.md`](./docs/MATHEMATICAL_VERIFICATION_REPORT.md).

### Per-side formulas ($s \in \{a, b, c\}$)

| Magnitude | Formula | Homogeneity $m$ | Constant factor (`E1`) | Status |
| :--- | :--- | :---: | :--- | :---: |
| Triangle altitude | $h(s) = k_h s$ | $1$ | $k_h = \frac{\sqrt{3}}{2} \approx 0.8660254$ | `DERIVED` |
| Triangle area | $S(s) = k_S s^2$ | $2$ | $k_S = \frac{\sqrt{3}}{4} \approx 0.4330127$ | `DERIVED` |
| Incircle radius | $r(s) = k_r s = h/3$ | $1$ | $k_r = \frac{\sqrt{3}}{6} \approx 0.2886751$ | `DERIVED` |
| Incircle circumference | $L(s) = 2\pi r = k_L s$ | $1$ | $k_L = \frac{\pi}{\sqrt{3}} \approx 1.8137994$ | `DERIVED` |
| Incircle area | $C(s) = \pi r^2 = k_C s^2$ | $2$ | $k_C = \frac{\pi}{12} \approx 0.2617994$ | `DERIVED` |
| Area fill ratio | $C(s) / S(s) = k_{\text{fill}}$ | $0$ | $k_{\text{fill}} = \frac{\pi}{3\sqrt{3}} = \frac{k_L}{3} \approx 0.6045998$ | `DERIVED` |

### Key relational & non-additivity laws ($a > 0,\ b > 0$)

| Relation | Formula | Status |
| :--- | :--- | :---: |
| Classical Pythagorean theorem | $a^2 + b^2 = c^2$ | `VERIFIED` |
| Equilateral triangle areas (additive) | $S_c = S_a + S_b$ | `DERIVED` |
| Linear proportionality | $r_a/a = r_b/b = r_c/c = \frac{\sqrt{3}}{6}$, $\;L_a/a = L_b/b = L_c/c = \frac{\pi}{\sqrt{3}}$ | `DERIVED` |
| **Strict linear non-additivity** *(warning)* | **$r_a + r_b > r_c$**, **$L_a + L_b > L_c$** *(equal sums $r_c=r_a+r_b$ and $L_c=L_a+L_b$ are **false**!)* | `DERIVED` |
| Squared radii & circumferences | $r_c^2 = r_a^2 + r_b^2$, $\quad L_c^2 = L_a^2 + L_b^2$ | `DERIVED` |
| Inscribed circle areas (additive) | $C_c = C_a + C_b$ | `DERIVED` |
| Normalized trigonometric shares | $\frac{S_a}{S_c} = \frac{C_a}{C_c} = \cos^2\alpha$, $\quad \frac{S_b}{S_c} = \frac{C_b}{C_c} = \sin^2\alpha$ | `DERIVED` |
| Linear excess bridge ($r_{\triangle OAB}=\frac{a+b-c}{2}$) | $r_a+r_b-r_c = \frac{\sqrt{3}}{3}r_{\triangle OAB}$, $\;L_a+L_b-L_c = \frac{2\pi}{\sqrt{3}}r_{\triangle OAB}$ | `DERIVED` |

---

## 4. Two-Phase Architecture & Project Status

- **Phase A — Core Documentation & Interactive Stand *(current)*:** consolidated `README.md`, `README_RU.md`, `CHANGELOG.md`, `docs/`, and the unchanged interactive `src/` lab (39 files).
- **Phase B — Standalone Research Passports *(deferred until `DRP v0.1.1` approval)*:** `FormulaPassport`, `CoefficientPassport`, `DynamicRelationPassport`, `ExperimentRecord` JSON files + non-invasive validator. No empty directories are created in Phase A.

| Area | Status | Summary |
| :--- | :---: | :--- |
| Interactive React/Vite/SVG Lab | **Working** | **5** modules (`geometric_model`, `pythagoras_theorem`, `area_exploration`, `inscribed_circles`, `experiments`), vertex drag on `+Oy`/`+Ox`, adaptive `1-2-5 × 10^k` grid, trilingual **RU / UK / EN** (`298` leaf keys × `3`), Undo/Redo, SVG/PNG/CSV/JSON export. |
| Runtime Checks & Tests | **Passing** | **19** live runtime checks (`9` canonical + `10` `IC-01..IC-10`, default `tol = 1e-10`; distinct from exact mathematical invariants), **7** test suites (`npm test`), 20-case stability sweep (`3e-6..1e6`, max residual `7.42e-16`), `0` SVG label overlaps (`V-01` resolved). |
| Documentation & RFC `DRP v0.1.1` | **Consolidated (Stage 2)** | All Phase A docs synced; see [`docs/STAGE_2_DOCUMENTATION_AUDIT.md`](./docs/STAGE_2_DOCUMENTATION_AUDIT.md). |
| External Remix `F01–F19` / `Stage 7.2` | **Excluded** | Not present in PT3E; kept external until Remix audit (avoid mixing with *Pythagoras — Four Circles*). |
| Browser E2E (Chromium/Playwright) | **Not yet run** | No headless browser binary in the current sandbox. |

---

## 5. Running Locally

```bash
npm install
npm run dev      # Start Vite dev server on port 3000
npm test         # Run all 7 automated test suites (tsx src/tests/runAllTests.ts)
npm run lint     # TypeScript type-check (tsc --noEmit)
npm run build    # Production build
```

*(Note: working `package.json` keeps original environment scaffold dependencies untouched; see [`docs/ARCHITECTURE_AND_COORDINATES.md`](./docs/ARCHITECTURE_AND_COORDINATES.md) §5 for actual vs scaffold packages.)*

---

## 6. Documentation Map

- [`docs/PROJECT_OVERVIEW.md`](./docs/PROJECT_OVERVIEW.md) — Central relational thesis, boundaries vs *Four Circles*, 7 innovations, two-phase architecture
- [`docs/GEOMETRIC_CONSTRUCTION.md`](./docs/GEOMETRIC_CONSTRUCTION.md) — Step-by-step constructive Euclidean procedure for $\triangle OAB$, $T_x$, $K_x$
- [`docs/CANONICAL_COORDINATE_MODEL.md`](./docs/CANONICAL_COORDINATE_MODEL.md) — Coordinate layers, `OAB_V1` rules, domain levels, world ↔ SVG transforms, shadow bridge
- [`docs/CANONICAL_NOTATION.md`](./docs/CANONICAL_NOTATION.md) — Complete symbol glossary (`T_x`, `K_x`, `COEF-*`) & shadow convention correspondence
- [`docs/MATHEMATICAL_MODEL.md`](./docs/MATHEMATICAL_MODEL.md) — Analytical equations, golden tables, exact invariants vs 19 runtime checks (`1e-10` vs `1e-12`)
- [`docs/MATHEMATICAL_FORMULA_INVENTORY.md`](./docs/MATHEMATICAL_FORMULA_INVENTORY.md) — 62 formulas (`A–H` + `BASE`/`COUPLING`/`AUXILIARY`/`CONVERSION` rationale) + 12 isolated `VIS-*`
- [`docs/COEFFICIENT_SYSTEM.md`](./docs/COEFFICIENT_SYSTEM.md) — Constant, parametric, and dynamic coupling coefficients + inter-coefficient relation graph
- [`docs/DYNAMIC_RELATIONS_CATALOG.md`](./docs/DYNAMIC_RELATIONS_CATALOG.md) — `DR-01..DR-12`, $y=kx$ vs $y=kx^2$ scaling, 12 partial derivatives, elasticities
- [`docs/MATHEMATICAL_DEPENDENCY_GRAPH.md`](./docs/MATHEMATICAL_DEPENDENCY_GRAPH.md) — Typed DAG (ASCII + Mermaid, 4 edge types, layer boundary)
- [`docs/UMFP_FORMULA_PASSPORT_MAPPING.md`](./docs/UMFP_FORMULA_PASSPORT_MAPPING.md) — 34 reproduced `umfp-core 0.1.x` passports, 5 `UMFP.SCH.*` clusters, similarity taxonomy
- [`docs/DYNAMIC_RELATION_PASSPORT_SPEC.md`](./docs/DYNAMIC_RELATION_PASSPORT_SPEC.md) — RFC `DRP v0.1.1` contract + 3 reference JSON examples
- [`docs/MATHEMATICAL_VERIFICATION_REPORT.md`](./docs/MATHEMATICAL_VERIFICATION_REPORT.md) — 10 formal five-part proofs, sweep audit & `S-01..S-17` status registry
- [`docs/RESEARCH_HISTORY.md`](./docs/RESEARCH_HISTORY.md) — Evidence-backed timeline, Stage 2 decision log, open questions
- [`docs/ARCHITECTURE_AND_COORDINATES.md`](./docs/ARCHITECTURE_AND_COORDINATES.md) — Exact 39-file `src/` tree, adaptive grid, actual vs scaffold dependencies
- [`docs/STAGE_2_DOCUMENTATION_AUDIT.md`](./docs/STAGE_2_DOCUMENTATION_AUDIT.md) — Stage 2 quality-control audit & GitHub readiness summary

*Historical / baseline records preserved unchanged:* [`docs/PROJECT_INVENTORY_REPORT.md`](./docs/PROJECT_INVENTORY_REPORT.md), [`docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md`](./docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md), [`docs/VERIFICATION_REPORT.md`](./docs/VERIFICATION_REPORT.md).

---

## 7. License

This repository is publicly available as an open-source project intended for **educational, research, and practical use**.

Original source code and documentation of **Pythagorean Triangle — Three Equilateral Extensions (PT3E)** are licensed under the **MIT License** (`Copyright (c) 2026 a50kv109`), within the scope of the author's rights. See the full license text in [`LICENSE`](./LICENSE).

Third-party libraries, fonts, and external dependencies remain licensed under their own respective licenses (see [`docs/PUBLICATION_READINESS_AUDIT.md`](./docs/PUBLICATION_READINESS_AUDIT.md) for the summary of direct dependencies and asset-provenance notes).
