# Changelog

All notable changes to **Pythagorean Triangle — Three Equilateral Extensions (PT3E)** are documented in this file.

> *Dating note:* No `.git` repository exists inside the source AI Studio workspace. Only artifact-verified calendar dates (`2026-12-04`, `2026-12-05`, `2026-12-06`) are listed; intermediate ordering is reconstructed from structural dependencies (see [`docs/RESEARCH_HISTORY.md`](./docs/RESEARCH_HISTORY.md)).

## [Unreleased] — `v0.1.0` (Phase A Preparation)

### Stage 4 — Documentation Correction & GMRF `v0.1` Freeze (`2026-12-06`)
- **Processed audit findings `D-01..D-08` per author decisions `R1–R6`** (surgical edits only; all 10 mathematical proofs and all existing formula IDs preserved unchanged; `docs/STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md` preserved untouched as historical record):
  - **`D-01` (`FIXED`):** Synchronized constant identifiers in `docs/CANONICAL_NOTATION.md:55,61` (`EQUILATERAL_HEIGHT_FACTOR` → `EQUILATERAL_ALTITUDE_FACTOR`, `RAD_TO_DEG` → non-exported `RAD2DEG`).
  - **`D-02` (`FIXED`):** Corrected `file:line` citations in `docs/MATHEMATICAL_FORMULA_INVENTORY.md` (`App.tsx:121` → `App.tsx:133`, `VerificationModal.tsx:35` → `VerificationModal.tsx:42-45` [line `43`], `DYN-01/02` → `App.tsx:195-201`, `DYN-04` → `App.tsx:191-193`).
  - **`D-03` (`FIXED`):** Separated 5 verification layers in `docs/MATHEMATICAL_VERIFICATION_REPORT.md` §3 and `docs/MATHEMATICAL_MODEL.md` §7; replaced ambiguous «19 runtime-инвариантов» wording with «19 записей runtime-валидаторов (`CheckResult`)»; marked `IC-10` as a 5-probe perturbation check; added missing tolerances `1e-11` (`TOL_DEG`), `1e-9` (`world ↔ screen`), and `1e-300` guard. Kept **`IC-INV-03`** ($r_a+r_b>r_c,\; L_a+L_b>L_c$) as a standalone proven mathematical invariant **outside** the 19 runtime `CheckResult` entries (`R2`).
  - **`D-04` (`FIXED`):** Updated `docs/COEFFICIENT_SYSTEM.md` to explicitly separate ontologically distinct classes `E1` (6 geometric constants), `E2` (`RAD2DEG`), `E3` (parametric shape functions, $m=0$), `S1` (group scaling $\lambda^m$), and `S2` (dimensional derivatives $\partial_a S_c, \partial_a C_c \sim L$, $\partial_a \sigma_a \sim L^{-1}$ and elasticities); added dedicated table distinguishing **symbolic derivation (`DERIVED`)**, **numerical `float64` check (`VERIFIED`)**, **max residual (`≤ 2.22e-16`)**, and **domain of validity** for all 16 inter-coefficient identities.
  - **`D-05` (`FIXED`):** Established two independent axes in `docs/MATHEMATICAL_FORMULA_INVENTORY.md`: Axis 1 (`BASE: 9`, `COUPLING: 29`, `AUXILIARY: 21`, `CONVERSION: 3` — no 5th class, per `R3`) and Axis 2 (orthogonal tag `VERIFICATION` applied to `12` entries: `VER-01..10`, `EQ-CON-04`, `RT-BASE-05`); documented actual nature of `VER-01..09` (residual metrics) vs `VER-10` (input clamp/classifier); documented registry IDs (`62`) vs atomic scalar expressions (`~78+`, 9 composite rows) and cross-referenced `F-EQ-01` ($h=\frac{\sqrt{3}}{2}s$) inside `EQ-CON-03`.
  - **`D-06` (`FIXED`):** Unified `w_a` → `\sigma_a` in `docs/DYNAMIC_RELATIONS_CATALOG.md:149,153`; updated stale `DRP v0.1` → `DRP v0.1.1` (`PROPOSED`) in `docs/MATHEMATICAL_VERIFICATION_REPORT.md:287` and `docs/UMFP_FORMULA_PASSPORT_MAPPING.md:127`; added missing `KL -.->|"÷ 3"| KFILL` edge and consistent logical edge arrows (`==>`) in `docs/MATHEMATICAL_DEPENDENCY_GRAPH.md`.
  - **`D-07` (`CONFIRMED_NO_CHANGE` / `DEFERRED`):** Confirmed draft RFC status (`PROPOSED`) of `DRP v0.1.1`, `CoefficientPassport`, and `ExperimentRecord`; hashing of `PTH-003` ($A=\frac{\pi}{4}s^2$) and `EQ-COEF-01` (`RAD2DEG`) deferred to Phase B (open author decision).
  - **`D-08` (`FIXED` — external premises explicit):** Added explicit `EXT:*` subgraph (`EXT:E2`, `EXT:SQRT3`, `EXT:PI`) and external-premise inventory in `docs/MATHEMATICAL_DEPENDENCY_GRAPH.md` §3–§4.1; noted separation between computational DAG (`-->`) and logical layer (`==>`).
- **Frozen `GMRF v0.1` (`PROPOSED`, `R4`):** Added explicit freeze metadata and 7 core principles to `docs/research-methodology/GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md`, `GMRF_PT3E_CASE_STUDY.md` (also aligned `RT-BASE-02/03` row with actual `COUPLING` / cat. `A` inventory entry), and `GMRF_TRANSFER_GUIDE.md`.
- **Added new Stage 4 docs:**
  - `docs/research-methodology/GMRF_CHANGELOG.md`
  - `docs/STAGE_4_DOCUMENTATION_AUDIT.md`
- **Preserved unchanged:** All 39 files in `src/`, `package.json`, `bun.lock`, `metadata.json`, `umfp-core`, all 10 proofs, `docs/STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md`, `docs/STAGE_2_DOCUMENTATION_AUDIT.md`, and all frozen Stage 1 historical reports (`VERIFICATION_REPORT.md`, `PROJECT_INVENTORY_REPORT.md`, `DRP_ARCHITECTURE_REVIEW_V0_1_1.md`, `README_PT3E_DRAFT.md`). No `LICENSE`, Phase B passports, runtime GMRF modules, JSON validators, or GitHub repo created (`R5–R6`).

### Stage 3 — Independent Audit & GMRF Research Methodology Draft (`2026-12-06`)
- Completed independent code-to-docs audit (`docs/STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md`, findings `D-01..D-08`, zero edits to existing files).
- Authored transferable methodology package in `docs/research-methodology/`: `GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md` (stages `A–J` + critical self-evaluation), `GMRF_PT3E_CASE_STUDY.md`, and `GMRF_TRANSFER_GUIDE.md`.

### Stage 2 — Documentation Consolidation (`2026-12-06`)
- **Approved identity & boundaries:** Adopted *Pythagorean Triangle — Three Equilateral Extensions (**PT3E**)*, two-phase repository architecture (Phase A active, Phase B deferred pending `DRP v0.1.1` sign-off), and strict separation from *Pythagoras — Four Circles* (external `F01–F19` / `Stage 7.2` Remix artifacts excluded).
- **Added core Phase A docs:**
  - `CHANGELOG.md`
  - `docs/PROJECT_OVERVIEW.md`
  - `docs/GEOMETRIC_CONSTRUCTION.md`
  - `docs/CANONICAL_COORDINATE_MODEL.md`
  - `docs/COEFFICIENT_SYSTEM.md`
  - `docs/STAGE_2_DOCUMENTATION_AUDIT.md`
- **Structural formula classification:** Added manual, mathematically justified `BASE` (`9`) / `COUPLING` (`29`) / `AUXILIARY` (`21`) / `CONVERSION` (`3`) classification across all 62 formulas in `docs/MATHEMATICAL_FORMULA_INVENTORY.md`, keeping all 12 `VIS-*` SVG/UI formulas strictly isolated and preserving all existing IDs.
- **Synchronized legacy documentation:**
  - Updated `docs/MATHEMATICAL_MODEL.md` (inscribed-circle layer $K_a, K_b, K_c$, golden tables, exact mathematical invariants vs `19 = 9 + 10` runtime validators correspondence table, `1e-10` vs `1e-12`/`1e-14` tolerance clarification).
  - Updated `docs/CANONICAL_NOTATION.md` (inscribed-circle symbols, coupling constants, UMFP `S` symbol collision note).
  - Updated `docs/ARCHITECTURE_AND_COORDINATES.md` (exact 39-file `src/` tree removing 3 non-existent files, 5 modules, 19 runtime checks, trilingual `RU / UK / EN`, 7 test suites, actual vs scaffold `package.json` dependency audit).
  - Updated `docs/MATHEMATICAL_VERIFICATION_REPORT.md` (PT3E header + `S-01..S-17` statement-status registry; all 10 five-part proofs unchanged).
  - Updated `docs/RESEARCH_HISTORY.md` (Stage 9 consolidation entry, user decision log, open questions).
  - Aligned PT3E headers in `DYNAMIC_RELATIONS_CATALOG.md`, `MATHEMATICAL_DEPENDENCY_GRAPH.md`, `UMFP_FORMULA_PASSPORT_MAPPING.md`, and `DYNAMIC_RELATION_PASSPORT_SPEC.md` without modifying hashes, graphs, or JSON blocks.
  - Promoted consolidated `README.md` and `README_RU.md` to repository root.
- **Preserved unchanged:** All 39 files in `src/`, `package.json`, `bun.lock`, `metadata.json`, `umfp-core`, `docs/VERIFICATION_REPORT.md`, `docs/PROJECT_INVENTORY_REPORT.md`, `docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md`, `docs/README_PT3E_DRAFT.md`, and both PNG reference screenshots in `public/assets/aistudio/`. Root `LICENSE` intentionally deferred pending rights audit.

### Stage 1 — Inventory & Recovery (`2026-12-06`)
- Audited all 62 original workspace files, catalogued contradictions `C-01..C-11`, documented absence of `F01–F19` / `Stage 7.2`, and drafted `docs/PROJECT_INVENTORY_REPORT.md`, `docs/RESEARCH_HISTORY.md`, and `docs/README_PT3E_DRAFT.md`.

### RFC `DRP v0.1.1` & UMFP Research Specification (`2026-12-05`)
- Inventoried 62 model/verification formulas + 12 `VIS-*` SVG formulas; reproduced 34 `FormulaPassport` hashes via `umfp-core 0.1.x` (`0` errors, 5 `UMFP.SCH.*` clusters).
- Authored 10 formal five-part proofs (`docs/MATHEMATICAL_VERIFICATION_REPORT.md`), `DR-01..DR-12`, 12 partial derivatives, typed dependency DAG, and RFC `DRP v0.1.1` (splitting `E1` geometric coefficients from `E2` `RAD2DEG`, separating `MathematicalLaw` from `GeometricMechanism`, `FormulaPassport` from `CoefficientPassport`, and adding the 4-state similarity taxonomy).

### Core Interactive Lab & Canon Alignment (`2026-12-04` – pre-`2026-12-05`)
- Aligned geometry strictly to `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` ($O=(0,0)$, $A=(0,a) \in +Oy$, $B=(b,0) \in +Ox$, default `(4, 3, 5)`) with bidirectional adapter to `CANONICAL_OPPOSITE_SIDE_V1`.
- Added 9th canonical check (`boundary_side_incidence`), Ukrainian localization (`RU / UK / EN`, 298 leaf keys × 3), independent inscribed-circles layer (`INSCRIBED_CIRCLES_PROPORTIONALITY_V1`, `IC-01..IC-10`, 5th module), and 7 automated test suites.
- Resolved SVG label-overlap defect `V-01` (`42 → 0` overlaps) and completed 20-configuration numerical sweep (`3e-6..1e6`, max residual `7.42e-16`).
