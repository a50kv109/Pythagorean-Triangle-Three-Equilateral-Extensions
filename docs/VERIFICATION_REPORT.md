# Verification & Canon Audit Report

## 1. Comparative Audit Summary

An audit was conducted comparing **Pythagoras — Equilateral Triangles** against the reference live stand **Pythagoras — Four Circles** (`a50kv109/Pythagoras-circles-Canon-Geometry-lab`).

### Root Cause Found

The reference repository contained two conventions:
1. The **live interactive Core UI** (`RightTriangle.ts`, `RightTriangleView.tsx`, `FourCirclesView.tsx`): `O = (0,0)`, `A = (0,a)` on `+Oy` (vertical leg `a`, blue `Q_a`/`K_a` in Quadrant II), `B = (b,0)` on `+Ox` (horizontal leg `b`, emerald `Q_b`/`K_b` in Quadrant IV), `α = atan2(b,a)`, `β = atan2(a,b)`, `t = b/a`.
2. A secondary **shadow textbook module** (`CANONICAL_OPPOSITE_SIDE_V1`): `C = (0,0)`, horizontal leg `a = |BC|` on `+Ox`, vertical leg `b = |AC|` on `+Oy`.

The initial build of **Pythagoras — Equilateral Triangles** adopted the shadow convention directly, causing swapped leg assignments (`a ↔ b`), swapped quadrants/colors (`T_a ↔ T_b`), inverted drag callbacks (`A` mutated `sideB`, `B` mutated `sideA`), inverted origin label (`C (0,0)` instead of `O (0,0)`), and inverted trigonometric share assignments (`sin²α ↔ cos²α`).

### Visual Framing Issues Also Fixed
- Origin label `O (0,0)` overlapping the `-1` axis tick label (`CoordinateGrid.tsx` now suppresses tick labels inside the origin clearance zone).
- Top-edge label clipping for apex `E_c` (`transforms.ts` increased bounding padding to `0.18` and adjusted auto-fit `fillRatio` to `0.78`).
- Inconsistent Unicode subscript rendering (`Tₐ` / `Sₐ` standardized to `T_a` / `S_a`).

## 2. Automated Verification Results (`npm test`)

Executed via `tsx src/tests/runAllTests.ts`:

| Suite | Scope | Result |
| :--- | :--- | :--- |
| `equilateralGoldenSimulation.test.ts` | 8 cases: `(4,3)`, `(3,4)`, `(4,4)`, `(1,10)`, `(10,1)`, `(0.003,0.004)`, `(100,1)`, `(4,5.8)`; verifies `O=(0,0)`, `A=(0,a)`, `B=(b,0)`, `E_a`/`E_b`/`E_c`, Q-II/Q-IV/Q-I placement, `α`/`β`/`t=b/a`, `cos²α`/`sin²α`, and all 8 invariants | **PASS** (max relative area residual `4.20e-16`) |
| `legSwapSymmetry.test.ts` | Involution symmetry under $(a, b) \leftrightarrow (b, a)$ and quadratic area homogeneity under scaling $k \cdot (a, b)$ | **PASS** |
| `canonicalAdapterAndValidation.test.ts` | Bidirectional `fromOppositeSideShadow` / `toOppositeSideShadow` bridge, dynamic OAB orientation across 6 orders of magnitude, invalid-input guards, domain classifier | **PASS** |
| `adaptiveCoordinates.test.ts` | Bounding box envelope (`E_a`, `E_b`, `E_c`), center-preserving resize, adaptive `1-2-5 × 10^k` grid spacing | **PASS** |
| `renderSmoke.test.ts` | React SSR smoke check verifying `O (0,0)`, `△OAB`, `A (0, 4)`, `B (3, 0)`, `a = 4`, `b = 3`, and absence of legacy `C (0,0)` | **PASS** |

## 3. Known Environment Limitations

- **Status**: `READY WITH LIMITATIONS`
- No headless browser binary (Chromium/Playwright) is installed in this sandbox environment, so live pointer-drag and rendered-pixel E2E tests could not be automated here. All interactive handler bindings (`vertex A -> onChangeSideA`, `vertex B -> onChangeSideB`), SVG coordinate projections, SSR markup, TypeScript types, and production Vite bundle were verified.

## 4. Canon Alignment Confirmation

Confirmed aligned with **Pythagoras — Four Circles** (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`):
- $O = (0, 0)$ (right angle $\angle AOB = 90^\circ$)
- $A = (0, a)$ strictly on $+Oy$; vertical leg $a = |OA|$ and $T_a$ (Quadrant II, blue `#2563eb`)
- $B = (b, 0)$ strictly on $+Ox$; horizontal leg $b = |OB|$ and $T_b$ (Quadrant IV, emerald `#059669`)
- Hypotenuse $AB$ with length $c = \sqrt{a^2 + b^2}$ and $T_c$ (Quadrant I exterior, amber `#d97706`)
- Default initial triangle: $(a, b, c) = (4, 3, 5)$
