# Canonical Notation & Shadow Bridge (`CANONICAL_NOTATION.md`)

**Project:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**)  
**Primary Standard:** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`  
**Extensions:** `CANONICAL_EQUILATERAL_EXTENSION_V1`, `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`

> For coordinate-plane projections, practical domain levels, and SVG transforms see [`CANONICAL_COORDINATE_MODEL.md`](./CANONICAL_COORDINATE_MODEL.md). For the full coefficient graph see [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md).

---

## 1. Base & Equilateral Extension Symbols (`OAB_V1`)

All domain logic, SVG rendering, vertex dragging, invariant validation, panels, exports, and tests in **PT3E** strictly follow `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` (defined in `/src/canonical/types.ts` and `/src/canonical/semanticContract.ts`), aligned with the coordinate canon of the reference stand *Pythagoras — Four Circles* (`a50kv109/Pythagoras-circles-Canon-Geometry-lab`, kept strictly separate as a sibling project):

| Symbol | PT3E Definition (`OAB_V1`) | Sibling Canon Reference (*Four Circles*) | Color Token |
| :--- | :--- | :--- | :--- |
| $O$ | Origin / right-angle vertex $(0, 0)$, $\gamma = 90^\circ$ | $O = (0, 0)$, $\angle AOB = 90^\circ$ | Slate `#0f172a` |
| $A$ | Vertical-axis vertex $(0, a) \in +Oy$ | $A = (0, a)$ | Blue `#2563eb` |
| $B$ | Horizontal-axis vertex $(b, 0) \in +Ox$ | $B = (b, 0)$ | Emerald `#059669` |
| $a$ | Vertical leg $\|OA\|$ along $+Oy$ ($a > 0$) | Vertical leg $a = \|OA\|$ | Blue `#2563eb` |
| $b$ | Horizontal leg $\|OB\|$ along $+Ox$ ($b > 0$) | Horizontal leg $b = \|OB\|$ | Emerald `#059669` |
| $c$ | Hypotenuse $\|AB\| = \sqrt{a^2 + b^2}$ | Hypotenuse $c = \|AB\|$ | Amber `#d97706` |
| $T_a, S_a, E_a, G_a, h_a$ | Equilateral $\triangle OAE_a$ on $OA$ (Quadrant II, $x \le 0$) | Same quadrant placement (different figure: $Q_a$) | Blue `#2563eb` |
| $T_b, S_b, E_b, G_b, h_b$ | Equilateral $\triangle OBE_b$ on $OB$ (Quadrant IV, $y \le 0$) | Same quadrant placement (different figure: $Q_b$) | Emerald `#059669` |
| $T_c, S_c, E_c, G_c, h_c$ | Equilateral $\triangle ABE_c$ on $AB$ (Quadrant I ext., $ax+by \ge ab$) | Same quadrant placement (different figure: $Q_c$) | Amber `#d97706` |
| $M_a, M_b, M_c$ | Side midpoints of $OA, OB, AB$ | — | — |
| $\vec{n}_a, \vec{n}_b, \vec{n}_c$ | Outward unit normals $(-1,0),\ (0,-1),\ \frac{1}{c}(a,b)$ | — | — |
| $\alpha$ | Acute angle at $A$: $\angle OAB = \operatorname{atan2}(b, a)$ | Angle at $A$ | — |
| $\beta$ | Acute angle at $B$: $\angle OBA = \operatorname{atan2}(a, b)$ | Angle at $B$ | — |
| $t$ / $\rho$ | Shape ratio $t = b / a = \tan(\alpha)$; inverse $\rho = a / b = 1/t$ | Spectral parameter $t = b / a$ | — |
| $\sigma_a, \sigma_b$ | Normalized area shares $S_a/S_c = \cos^2\alpha$, $S_b/S_c = \sin^2\alpha$ | — | — |
| $P_\triangle, p, S_{\triangle OAB}$ | Base perimeter $a+b+c$, semiperimeter $P_\triangle/2$, area $\frac{1}{2}ab$ | — | — |

---

## 2. Inscribed Circles Layer Symbols (`INSCRIBED_CIRCLES_PROPORTIONALITY_V1`)

Defined in `/src/canonical/inscribedCirclesModel.ts`:

| Symbol | Definition | Formula ($s \in \{a, b, c\}$) | Homogeneity $m$ |
| :--- | :--- | :--- | :---: |
| $K_a, K_b, K_c$ | Inscribed circles strictly inside $T_a, T_b, T_c$ | $K_x \subset T_x$ (tangent to all 3 edges) | — |
| $I_a, I_b, I_c$ | Incenters (angle-bisector intersections; equal $G_x$ for equilateral $T_x$) | $I = \frac{l_0 v_0 + l_1 v_1 + l_2 v_2}{l_0 + l_1 + l_2}$ | $1$ |
| $F_{x,i}$ / $T_{x,i}$ | Tangency points ($i \in \{0, 1, 2\}$, orthogonal projections onto edges) | $u = 0.5 \in (0, 1)$ (edge midpoints) | $1$ |
| $r_a, r_b, r_c$ | Inscribed circle radii (and diameters $d_x = 2 r_x$) | $r(s) = k_r s = \frac{\sqrt{3}}{6}s = \frac{h(s)}{3}$ | $1$ |
| $L_a, L_b, L_c$ | Inscribed circle circumferences | $L(s) = 2\pi r(s) = k_L s = \frac{\pi}{\sqrt{3}}s$ | $1$ |
| $C_a, C_b, C_c$ | Inscribed circle areas *(distinct from vertex label $C$ in shadow canon)* | $C(s) = \pi r(s)^2 = k_C s^2 = \frac{\pi}{12}s^2$ | $2$ |
| $\Delta r,\ \Delta L$ | Strict positive linear excesses (refuting $r_c=r_a+r_b$, $L_c=L_a+L_b$) | $\Delta r = r_a+r_b-r_c > 0$, $\Delta L = L_a+L_b-L_c > 0$ | $1$ |
| $r_{\triangle OAB}$ | Base right-triangle inradius (only for analytical bridge in Proof 8) | $r_{\triangle OAB} = \frac{a+b-c}{2}$ | $1$ |

### Constant Coupling Coefficients (`E1`, 6 geometric) & Unit Conversion (`E2`, 1 excluded)

| Symbol | Exact value | Role | Code constant |
| :---: | :--- | :--- | :--- |
| $k_h$ | $\sqrt{3}/2$ | `LINEAR_PROPORTIONALITY` ($h/s$) | `EQUILATERAL_ALTITUDE_FACTOR` *(exported, line 23)* |
| $k_S$ | $\sqrt{3}/4$ | `AREA_PROPORTIONALITY` ($S/s^2$) | `EQUILATERAL_AREA_FACTOR` |
| $k_r$ | $\sqrt{3}/6$ | `LINEAR_PROPORTIONALITY` ($r/s$) | `INSCRIBED_RADIUS_FACTOR` |
| $k_L$ | $\pi/\sqrt{3}$ | `LINEAR_PROPORTIONALITY` ($L/s$) | `INSCRIBED_CIRCUMFERENCE_FACTOR` |
| $k_C$ | $\pi/12$ | `AREA_PROPORTIONALITY` ($C/s^2$) | `INSCRIBED_AREA_FACTOR` |
| $k_{\text{fill}}$ | $\pi/(3\sqrt{3})$ | `OTHER` / sub-role `AREA_RATIO` ($C/S$) | `INSCRIBED_FILL_RATIO` |
| `RAD2DEG` | $180/\pi$ | `UNIT_CONVERSION` (`deg/rad`, **excluded** from `CoefficientPassport`) | `RAD2DEG` *(non-exported `const`, line 20)* |

> **Symbol collision note (`UMFP` audit):** in `umfp-core 0.1.x`, the single letter `S` denotes circle area in `S = π·r²` (`F-BASE-07`), whereas in PT3E `S_x` denotes **equilateral triangle area** and `C_x` denotes **inscribed circle area**. Never conflate the two when reading schema cluster `.36A454`.

---

## 3. Why Two Conventions Existed in the Reference Repo

The reference repository `Pythagoras-circles-Canon-Geometry-lab` housed two distinct naming schemes:

1. **Live Interactive Core (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)**: $O=(0,0)$, $A=(0,a)$ on $+Oy$ (`a` vertical, blue), $B=(b,0)$ on $+Ox$ (`b` horizontal, emerald).
2. **Opposite-Side Shadow Stand (`CANONICAL_OPPOSITE_SIDE_V1`)**: textbook convention where the right angle is labeled $C=(0,0)$, side `a` lies opposite vertex `A` (`|BC|` on $+Ox$), and side `b` lies opposite vertex `B` (`|AC|` on $+Oy$).

`PYTHAGORAS_FOUR_CIRCLES_OAB_V1` is the **sole active canon** of PT3E.

---

## 4. Bidirectional Adapter to `CANONICAL_OPPOSITE_SIDE_V1`

`/src/canonical/canonicalAdapter.ts` provides lossless, vertex-preserving conversion between `OAB_V1` and `OPPOSITE_SIDE_V1`:

- `toOppositeSideShadow(model)`: `vertexC = O = (0,0)`, `vertexA = A = (0,a)`, `vertexB = B = (b,0)`, `shadowSideA = b`, `shadowSideB = a`, `shadowSideC = c`.
- `fromOppositeSideShadow(shadow)`: `sideA = shadow.shadowSideB` (vertical `|OA|`), `sideB = shadow.shadowSideA` (horizontal `|OB|`).
- `verifyOppositeSideRoundTrip(a, b, 1e-12)` confirms round-trip preservation of physical coordinates, hypotenuse, areas, and `shapeRatio`.
