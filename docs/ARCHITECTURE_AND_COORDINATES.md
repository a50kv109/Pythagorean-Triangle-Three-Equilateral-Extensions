# Architecture, Source Layout & Adaptive Coordinates (`ARCHITECTURE_AND_COORDINATES.md`)

**Project:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**)  
**Runtime Stack:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + KaTeX + SVG  
**Interactive Modules:** **5** (`geometric_model`, `pythagoras_theorem`, `area_exploration`, `inscribed_circles`, `experiments`)  
**Localization:** Trilingual **RU / UK / EN** (`19` top-level sections, `298` leaf keys × `3` languages, `localStorage` persistence)

> For formal coordinate layer rules and practical domain bounds see [`CANONICAL_COORDINATE_MODEL.md`](./CANONICAL_COORDINATE_MODEL.md).

---

## 1. Actual Source Tree (`src/` — 39 files)

Verified directly against the workspace (correcting the earlier draft that listed non-existent `src/math/format.ts`, `src/math/domainClassifier.ts`, and `src/utils/exportUtils.ts`):

```text
src/
├── main.tsx                                    # React root mount
├── App.tsx                                     # Top-level state, 5 modules, undo/redo, export
├── index.css                                   # Tailwind CSS v4 & KaTeX imports
├── types/
│   └── lab.ts                                  # LabModuleId (5), LanguageCode (3), LayerVisibility
├── canonical/                                  # Pure math core (7 files, zero React/DOM deps)
│   ├── index.ts                                # Barrel exports
│   ├── types.ts                                # PYTHAGORAS_FOUR_CIRCLES_OAB_V1 & shadow types
│   ├── semanticContract.ts                     # Canonical axis rules & correspondence table
│   ├── canonicalEquilateralModel.ts            # △OAB, T_a (Q-II), T_b (Q-IV), T_c (Q-I ext.)
│   ├── canonicalValidators.ts                  # 9 canonical runtime checks (default tol = 1e-10)
│   ├── canonicalAdapter.ts                     # Bidirectional OAB_V1 <-> OPPOSITE_SIDE_V1 bridge
│   └── inscribedCirclesModel.ts                # K_a, K_b, K_c + 10 checks IC-01..IC-10 (tol = 1e-10)
├── geometry/
│   └── transforms.ts                           # World <-> SVG projection, bbox, 1-2-5 grid (VIS-01..06)
├── math/
│   ├── inputValidation.ts                      # Strict guards, clamp [1e-6, 1e6], domain classifier
│   └── presets.ts                              # Presets led by canonical default (4, 3, 5)
├── components/
│   ├── common/
│   │   ├── Header.tsx                          # 5-module navigation & verification trigger
│   │   ├── BottomToolbar.tsx                   # Undo/Redo, reset, step mode, export, RU/UK/EN
│   │   └── MathFormula.tsx                     # Safe KaTeX renderer
│   ├── geometry/
│   │   ├── GeometryBoard.tsx                   # Interactive SVG stage, drag/keyboard, zoom/pan
│   │   ├── CoordinateGrid.tsx                  # Adaptive axes, ticks, overlap-free O (0,0) label
│   │   ├── EquilateralTrianglesView.tsx        # △OAB, T_a, T_b, T_c, outer edge label placement (V-01)
│   │   ├── InscribedCirclesView.tsx            # K_a, K_b, K_c, incenters, radii, awaySign labels (V-01)
│   │   └── InteractivePoint.tsx                # Accessible draggable vertex handle (A, B)
│   └── panels/
│       ├── ControlsPanel.tsx                   # Sliders, numeric inputs, presets, swap/scale
│       ├── GeometricModelPanel.tsx             # Module 01: canonical vertices & layer overview
│       ├── PythagorasTheoremPanel.tsx          # Module 02: a²+b²=c² & S_a+S_b=S_c
│       ├── AreaExplorationPanel.tsx            # Module 03: cos²α / sin²α shares & angle control
│       ├── InscribedCirclesPanel.tsx           # Module 04: K_a, K_b, K_c proportionality & non-additivity
│       ├── ExperimentsPanel.tsx                # Module 05: saved configs & batch export
│       ├── NotationModal.tsx                   # Canonical notation & shadow convention reference
│       └── VerificationModal.tsx               # Live display of all 19 checks (9 canonical + 10 IC)
├── i18n/
│   └── translations.ts                         # Trilingual RU / UK / EN (298 leaf keys × 3)
└── tests/                                      # 7 test suites + runner (npm test)
    ├── equilateralGoldenSimulation.test.ts     # 8 golden configs + 9 canonical checks
    ├── legSwapSymmetry.test.ts                 # (a,b) <-> (b,a) involution & scaling homogeneity
    ├── canonicalAdapterAndValidation.test.ts   # Shadow bridge, input guards, domain classifier
    ├── adaptiveCoordinates.test.ts             # Bounding box, center-preserving resize, 1-2-5 grid
    ├── inscribedCircles.test.ts                # K_x layer, IC-01..IC-10, strict non-additivity
    ├── i18nCompleteness.test.ts                # Completeness & parity of RU / UK / EN keys
    ├── renderSmoke.test.ts                     # React SSR smoke check across canonical labels
    └── runAllTests.ts                          # Aggregated test runner
```

---

## 2. World-to-Screen Projection & Direct Manipulation

- **Mathematical world space:** Right-handed Cartesian plane (`+Ox` right, `+Oy` up), origin $O = (0, 0)$.
- **SVG screen space:** Top-left origin (`+x_s` right, `+y_s` down).
- **Uniform isotropic scale (`scale = pxPerUnit`):** Guarantees exact $60^\circ$ angles, $90^\circ$ orthogonality, and true circular shapes for $K_a, K_b, K_c$ regardless of viewport aspect ratio.
- **Direct vertex binding (`/src/components/geometry/GeometryBoard.tsx`):**
  - Dragging or arrow-nudging **vertex $A = (0, a)$** constrains motion strictly to $+Oy$ (`x = 0, y > 0`) and invokes `onChangeSideA(newA)`.
  - Dragging or arrow-nudging **vertex $B = (b, 0)$** constrains motion strictly to $+Ox$ (`y = 0, x > 0`) and invokes `onChangeSideB(newB)`.
  - Adaptive drag rounding step (`VIS-08`): $10^{\lfloor \log_{10}(4/\text{scale}) \rfloor}$ (~4 px resolution).
- **Label overlap prevention (`V-01` fix):** when `showInscribedCircles` is enabled, `T_x / S_x` labels are placed outside free edge `[v0, v2]` (`EquilateralTrianglesView.tsx`), and `r_x` labels use winding-invariant `awaySign` offset (`InscribedCirclesView.tsx`), reducing label overlaps from `42` to `0`.

---

## 3. Bounding Box, Auto-Fit & Adaptive `1-2-5 × 10^k` Grid

- `computeModelBoundingBox(model)` spans $\{O, A, B, E_a, E_b, E_c\}$ with padding `0.18 · max(Δx, Δy)` (`VIS-03`). Because $K_x \subset T_x$, all three circles lie inside this convex envelope.
- `computeFitViewport` uses `fillRatio = 0.78`, keeping the uppermost `E_c` label inside the viewport (`VIS-04`).
- `computeAdaptiveGridStep` selects major tick spacing from $\{1, 2, 5\} \times 10^k$ across scales from $10^{-3}$ to $10^2+$ (`VIS-06`).
- `CoordinateGrid.tsx` suppresses negative axis ticks inside the `O (0,0)` clearance zone to prevent label collisions.
- `resizeViewportPreservingCenter` keeps the world-space center fixed across container resizes (`VIS-05`).

---

## 4. Runtime Verification Architecture (`19 = 9 + 10`)

- **Canonical checks (`9`):** `validateCanonicalEquilateralInvariants(model, 1e-10)` in `src/canonical/canonicalValidators.ts`.
- **Inscribed-circle checks (`10`):** `validateInscribedCirclesInvariants(inscribed, model, 1e-10)` in `src/canonical/inscribedCirclesModel.ts` (`IC-01..IC-09` pointwise + `IC-10` 5-probe dynamic stability).
- Both sets are computed inside `App.tsx` / `VerificationModal.tsx` without mutating model state. Full mapping to exact mathematical invariants is in [`MATHEMATICAL_MODEL.md`](./MATHEMATICAL_MODEL.md) §7.

---

## 5. Actual vs Scaffold Dependencies (`package.json`)

> **Policy (Stage 2):** working `package.json` and `bun.lock` are intentionally kept **untouched** to preserve the active AI Studio runtime build. Cleanup of unused scaffold packages is deferred to a standalone GitHub export copy if needed.

| Package (`package.json`) | Section | Direct imports in `src/` | Role / Status |
| :--- | :--- | :---: | :--- |
| `react` (`^19.0.1`) | `dependencies` | 18 files | Active runtime UI |
| `react-dom` (`^19.0.1`) | `dependencies` | 2 files | Active DOM mount & SSR smoke test |
| `lucide-react` (`^0.546.0`) | `dependencies` | 10 files | Active UI icons |
| `katex` (`^0.19.1`) + `@types/katex` | `dependencies` | 1 file (`MathFormula.tsx`) + CSS | Active math typesetting |
| `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite` | `dependencies` | Build config (`vite.config.ts`) | Active build & Tailwind v4 toolchain |
| `tailwindcss`, `autoprefixer`, `esbuild`, `tsx`, `typescript`, `@types/*` | `devDependencies` | Build / test / lint toolchain | Active dev toolchain (`npm test` uses `tsx`) |
| `@google/genai` (`^2.4.0`) | `dependencies` | **0 files** | Unused AI Studio scaffold *(keep in working copy)* |
| `express` (`^4.21.2`) + `@types/express` | `dependencies` / `dev` | **0 files** | Unused AI Studio scaffold *(keep in working copy)* |
| `dotenv` (`^17.2.3`) | `dependencies` | **0 files** | Unused AI Studio scaffold *(keep in working copy)* |
| `motion` (`^12.23.24`) | `dependencies` | **0 files** | Unused AI Studio scaffold *(keep in working copy)* |

*Note on lockfile:* `bun.lock` is present in the workspace root while repository scripts document `npm` (`npm install`, `npm run dev`, `npm test`, `npm run lint`, `npm run build`). Left unchanged per Stage 2 constraints.
