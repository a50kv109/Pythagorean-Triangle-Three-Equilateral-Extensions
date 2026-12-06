# Mathematical Model (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)

**Project:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**)  
**Contracts:** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` + `CANONICAL_EQUILATERAL_EXTENSION_V1` + `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`  
**Implementation:** `/src/canonical/canonicalEquilateralModel.ts`, `/src/canonical/canonicalValidators.ts`, `/src/canonical/inscribedCirclesModel.ts`

> For step-by-step constructive Euclidean derivation see [`GEOMETRIC_CONSTRUCTION.md`](./GEOMETRIC_CONSTRUCTION.md). For formal five-part proofs see [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md). For coupling coefficients see [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md).

---

## 1. Base Right Triangle $\triangle OAB$

Given strictly positive finite leg lengths $(a, b) \in \mathbb{R}_{>0}^2$:

- **Right-angle origin vertex**: $O = (0, 0)$, $\gamma = \angle AOB = \frac{\pi}{2}\ (90^\circ)$
- **Vertical axis vertex**: $A = (0, a) \in +Oy$, leg $A$ is segment $OA$ with length $a = |OA|$
- **Horizontal axis vertex**: $B = (b, 0) \in +Ox$, leg $B$ is segment $OB$ with length $b = |OB|$
- **Hypotenuse**: segment $AB$ with length $c = \operatorname{hypot}(a, b) = \sqrt{a^2 + b^2}$ (`a² + b² = c²`, `VERIFIED`)
- **Acute angles**:
  $$\alpha = \angle OAB = \operatorname{atan2}(b, a), \qquad \beta = \angle OBA = \operatorname{atan2}(a, b), \qquad \alpha + \beta = \frac{\pi}{2}$$
- **Spectral shape ratio** (matching *Pythagoras — Four Circles*):
  $$t = \frac{b}{a} = \frac{|OB|}{|OA|} = \tan(\alpha) = \cot(\beta), \qquad \rho = \frac{a}{b} = \frac{1}{t} = \tan(\beta)$$
- **Perimeter and base right-triangle area**:
  $$P_{\triangle} = a + b + c, \qquad p = \frac{P_{\triangle}}{2}, \qquad S_{\triangle OAB} = \frac{1}{2}ab$$

Default state matches *Pythagoras — Four Circles*: $(a, b, c) = (4, 3, 5)$, giving $A = (0, 4)$, $B = (3, 0)$, $t = 0.75$.

---

## 2. Exterior Equilateral Triangles ($T_a, T_b, T_c$)

For any isolated equilateral triangle of side length $s > 0$:

$$h(s) = k_h s = \frac{\sqrt{3}}{2}\,s, \qquad S(s) = k_S s^2 = \frac{\sqrt{3}}{4}\,s^2, \qquad P_{\text{eq}}(s) = 3s$$

Using outward unit normals relative to the interior of $\triangle OAB$:

1. **$T_a = \triangle OAE_a$ on vertical leg $OA$ ($+Oy$, Quadrant II, $x \le 0$)**
   - Outward normal: $\vec{n}_a = (-1, 0)$, midpoint $M_a = (0, a/2)$
   - Exterior apex: $E_a = \left(-\frac{\sqrt{3}}{2}\,a,\ \frac{a}{2}\right)$ (strictly $E_{a,x} < 0$)
   - Centroid: $G_a = \left(-\frac{\sqrt{3}}{6}\,a,\ \frac{a}{2}\right)$, altitude $h_a = \frac{\sqrt{3}}{2}\,a$, area $S_a = \frac{\sqrt{3}}{4}\,a^2$

2. **$T_b = \triangle OBE_b$ on horizontal leg $OB$ ($+Ox$, Quadrant IV, $y \le 0$)**
   - Outward normal: $\vec{n}_b = (0, -1)$, midpoint $M_b = (b/2, 0)$
   - Exterior apex: $E_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{2}\,b\right)$ (strictly $E_{b,y} < 0$)
   - Centroid: $G_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{6}\,b\right)$, altitude $h_b = \frac{\sqrt{3}}{2}\,b$, area $S_b = \frac{\sqrt{3}}{4}\,b^2$

3. **$T_c = \triangle ABE_c$ on hypotenuse $AB$ (Quadrant I exterior, $ax + by \ge ab$)**
   - Outward normal: $\vec{n}_c = \frac{1}{c}(a, b)$, midpoint $M_c = (b/2, a/2)$
   - Exterior apex: $E_c = \left(\frac{b + \sqrt{3}\,a}{2},\ \frac{a + \sqrt{3}\,b}{2}\right)$
   - Exact half-plane excess: $a\,E_{c,x} + b\,E_{c,y} - ab = \frac{\sqrt{3}}{2}(a^2 + b^2) = \frac{\sqrt{3}}{2}c^2 > 0$
   - Centroid: $G_c = \left(\frac{b}{2} + \frac{\sqrt{3}}{6}\,a,\ \frac{a}{2} + \frac{\sqrt{3}}{6}\,b\right)$, altitude $h_c = \frac{\sqrt{3}}{2}\,c$, area $S_c = \frac{\sqrt{3}}{4}\,c^2$

Total non-overlapping area: $S_{\text{total}} = S_{\triangle OAB} + S_a + S_b + S_c$.

---

## 3. Inscribed Circles Layer ($K_a, K_b, K_c$, `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`)

An independent analytical layer (`/src/canonical/inscribedCirclesModel.ts`) constructs the inscribed circle $K_x \subset T_x$ for each equilateral triangle $x \in \{a, b, c\}$ via exact side-length-weighted incenters $I_x$ and orthogonal projections onto all three sides (which coincide with side midpoints and satisfy $I_x = G_x$ for equilateral triangles):

$$I_a = \left(-\frac{\sqrt{3}}{6}a,\ \frac{a}{2}\right), \quad I_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{6}b\right), \quad I_c = \left(\frac{b}{2} + \frac{\sqrt{3}}{6}a,\ \frac{a}{2} + \frac{\sqrt{3}}{6}b\right)$$

For side length $s \in \{a, b, c\}$ ($s > 0$):

- **Inradius (`m = 1`):** $r(s) = \dfrac{2S}{P} = \dfrac{h(s)}{3} = k_r s = \dfrac{\sqrt{3}}{6}\,s$, $\quad d(s) = 2r(s)$
- **Circumference (`m = 1`):** $L(s) = 2\pi r(s) = k_L s = \dfrac{\pi}{\sqrt{3}}\,s$
- **Circle area (`m = 2`):** $C(s) = \pi r(s)^2 = k_C s^2 = \dfrac{\pi}{12}\,s^2$
- **Scale-invariant fill ratio (`m = 0`):** $\dfrac{C(s)}{S(s)} = k_{\text{fill}} = \dfrac{\pi}{3\sqrt{3}} = \dfrac{k_L}{3} \approx 0.6045997881$

---

## 4. Generalized Pythagorean Laws, Non-Additivity & Shares (`DERIVED`)

### 4.1. Quadratic additivity (`m = 2`)
$$S_a + S_b = \frac{\sqrt{3}}{4}(a^2 + b^2) = \frac{\sqrt{3}}{4}c^2 = S_c$$
$$C_a + C_b = \frac{\pi}{12}(a^2 + b^2) = \frac{\pi}{12}c^2 = C_c$$
$$r_a^2 + r_b^2 = r_c^2, \qquad L_a^2 + L_b^2 = L_c^2$$

### 4.2. Linear proportionality & strict non-additivity (`m = 1`)
$$\frac{r_a}{a} = \frac{r_b}{b} = \frac{r_c}{c} = \frac{\sqrt{3}}{6}, \qquad \frac{L_a}{a} = \frac{L_b}{b} = \frac{L_c}{c} = \frac{\pi}{\sqrt{3}}$$

> **Strict non-additivity warning:** for every non-degenerate right triangle ($a > 0, b > 0$), linear equalities **$r_c = r_a + r_b$ and $L_c = L_a + L_b$ are FALSE**. Because $a + b > c$:
> $$r_a + r_b > r_c, \qquad L_a + L_b > L_c$$
> with exact positive excesses linked to the base triangle's inradius $r_{\triangle OAB} = \frac{a + b - c}{2}$:
> $$\Delta r = r_a + r_b - r_c = \frac{\sqrt{3}}{3}\,r_{\triangle OAB} > 0, \qquad \Delta L = L_a + L_b - L_c = \frac{2\pi}{\sqrt{3}}\,r_{\triangle OAB} > 0.$$

### 4.3. Normalized trigonometric shares (`m = 0`)
Under `OAB_V1`, $\alpha = \angle OAB$ is adjacent to $a = |OA|$ and opposite to $b = |OB|$:

$$\sigma_a = \frac{S_a}{S_c} = \frac{C_a}{C_c} = \frac{a^2}{c^2} = \cos^2(\alpha) = \sin^2(\beta) = \frac{1}{1 + t^2}$$

$$\sigma_b = \frac{S_b}{S_c} = \frac{C_b}{C_c} = \frac{b^2}{c^2} = \sin^2(\alpha) = \cos^2(\beta) = \frac{t^2}{1 + t^2}$$

$$\sigma_a + \sigma_b = 1, \qquad \frac{S_a}{S_b} = \frac{C_a}{C_b} = \frac{a^2}{b^2} = \frac{1}{t^2}$$

---

## 5. Involution Symmetry Under Leg Swap $(a, b) \mapsto (b, a)$

Swapping $a$ and $b$ acts as reflection across the diagonal $y = x$:
- $A = (0, a) \leftrightarrow B = (b, 0)$
- $E_a \leftrightarrow E_b$ and $I_a \leftrightarrow I_b$ (coordinate swap $x \leftrightarrow y$)
- $E_{c,x} \leftrightarrow E_{c,y}$ and $I_{c,x} \leftrightarrow I_{c,y}$
- $\alpha \leftrightarrow \beta$, $t \mapsto 1/t$, $\sigma_a \leftrightarrow \sigma_b$
- $(T_a, K_a) \leftrightarrow (T_b, K_b)$; $S_c, r_c, L_c, C_c$ remain unchanged.

---

## 6. Verified Numerical Golden Tables (`IEEE-754 binary64`)

### 6.1. Equilateral triangles (`calculateCanonicalEquilateralPythagoras`)

| $(a, b)$ | $c$ | $t = b/a$ | $\alpha\ (^\circ)$ | $\beta\ (^\circ)$ | $E_a$ (Q-II) | $E_b$ (Q-IV) | $E_c$ (Q-I ext.) | $S_a$ | $S_b$ | $S_c$ | $\sigma_a$ | $\sigma_b$ | Rel. Err. $S$ |
| :--- | ---: | ---: | ---: | ---: | :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: |
| `(4, 3)` | `5.00000` | `0.7500` | `36.8699` | `53.1301` | `(-3.46410, 2.00000)` | `(1.50000, -2.59808)` | `(4.96410, 4.59808)` | `6.92820` | `3.89711` | `10.82532` | `0.64000` | `0.36000` | `1.64e-16` |
| `(3, 4)` | `5.00000` | `1.3333` | `53.1301` | `36.8699` | `(-2.59808, 1.50000)` | `(2.00000, -3.46410)` | `(4.59808, 4.96410)` | `3.89711` | `6.92820` | `10.82532` | `0.36000` | `0.64000` | `1.64e-16` |
| `(4, 4)` | `5.65685` | `1.0000` | `45.0000` | `45.0000` | `(-3.46410, 2.00000)` | `(2.00000, -3.46410)` | `(5.46410, 5.46410)` | `6.92820` | `6.92820` | `13.85641` | `0.50000` | `0.50000` | `2.56e-16` |
| `(1, 10)` | `10.04988` | `10.0000` | `84.2894` | `5.7106` | `(-0.86603, 0.50000)` | `(5.00000, -8.66025)` | `(5.86603, 9.16025)` | `0.43301` | `43.30127` | `43.73428` | `0.00990` | `0.99010` | `1.62e-16` |
| `(10, 1)` | `10.04988` | `0.1000` | `5.7106` | `84.2894` | `(-8.66025, 5.00000)` | `(0.50000, -0.86603)` | `(9.16025, 5.86603)` | `43.30127` | `0.43301` | `43.73428` | `0.99010` | `0.00990` | `1.62e-16` |
| `(0.003, 0.004)` | `0.00500` | `1.3333` | `53.1301` | `36.8699` | `(-0.00260, 0.00150)` | `(0.00200, -0.00346)` | `(0.00460, 0.00496)` | `3.897e-6` | `6.928e-6` | `1.083e-5` | `0.36000` | `0.64000` | `0.00e+0` |
| `(100, 1)` | `100.00500` | `0.0100` | `0.5729` | `89.4271` | `(-86.60254, 50.00000)` | `(0.50000, -0.86603)` | `(87.10254, 50.86603)` | `4330.127` | `0.43301` | `4330.560` | `0.99990` | `0.00010` | `4.20e-16` |
| `(4, 5.8)` | `7.04557` | `1.4500` | `55.4077` | `34.5923` | `(-3.46410, 2.00000)` | `(2.90000, -5.02295)` | `(6.36410, 7.02295)` | `6.92820` | `14.56655` | `21.49475` | `0.32232` | `0.67768` | `1.65e-16` |

### 6.2. Inscribed circles (`calculateInscribedCirclesModel`)

| $(a, b)$ | $r_a$ | $r_b$ | $r_c$ | $\Delta r > 0$ | $L_a$ | $L_b$ | $L_c$ | $\Delta L > 0$ | $C_a$ | $C_b$ | $C_c$ | Rel. Err. $C$ |
| :--- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `(4, 3)` | `1.154701` | `0.866025` | `1.443376` | `0.577350` | `7.255197` | `5.441398` | `9.068997` | `3.627599` | `4.188790` | `2.356194` | `6.544985` | `2.71e-16` |
| `(3, 4)` | `0.866025` | `1.154701` | `1.443376` | `0.577350` | `5.441398` | `7.255197` | `9.068997` | `3.627599` | `2.356194` | `4.188790` | `6.544985` | `2.71e-16` |
| `(4, 4)` | `1.154701` | `1.154701` | `1.632993` | `0.676408` | `7.255197` | `7.255197` | `10.260399` | `4.249996` | `4.188790` | `4.188790` | `8.377580` | `2.12e-16` |
| `(1, 10)` | `0.288675` | `2.886751` | `2.901149` | `0.274277` | `1.813799` | `18.137994` | `18.228458` | `1.723335` | `0.261799` | `26.179939` | `26.441738` | `1.34e-16` |
| `(10, 1)` | `2.886751` | `0.288675` | `2.901149` | `0.274277` | `18.137994` | `1.813799` | `18.228458` | `1.723335` | `26.179939` | `0.261799` | `26.441738` | `1.34e-16` |
| `(0.003, 0.004)` | `0.000866` | `0.001155` | `0.001443` | `0.000577` | `0.005441` | `0.007255` | `0.009069` | `0.003628` | `2.356e-6` | `4.189e-6` | `6.545e-6` | `0.00e+0` |
| `(100, 1)` | `28.867513` | `0.288675` | `28.868957` | `0.287232` | `181.379936` | `1.813799` | `181.389005` | `1.804731` | `2617.993878` | `0.261799` | `2618.255677` | `1.74e-16` |
| `(4, 5.8)` | `1.154701` | `1.674316` | `2.033880` | `0.795137` | `7.255197` | `10.520036` | `12.779243` | `4.995991` | `4.188790` | `8.806931` | `12.995722` | `5.47e-16` |

---

## 7. Mathematical Invariants vs Runtime `CheckResult` Entries (19 = 9 + 10)

> **Terminology discipline (`R2` / Stage 4):** an **exact mathematical invariant** is a proven identity or strict inequality over $\mathbb{R}_{>0}^2$ with zero tolerance. A **runtime `CheckResult` entry** is a `float64` predicate output returned by a validator function against a finite tolerance (`proofReplacementAllowed: false`). Do not conflate the count **19** (records returned by 2 functions) with the count of mathematical invariants.

### 7.1. Why counts `8`, `9`, `10`, and `19` appeared historically
- Early docs wrote **8** checks before `boundary_side_incidence` was added.
- `validateCanonicalEquilateralInvariants(model, tolerance = 1e-10)` (`src/canonical/canonicalValidators.ts:35-284`) returns **9** `CanonicalInvariantCheckResult` entries.
- `validateInscribedCirclesInvariants(inscribed, baseModel, tolerance = 1e-10)` (`src/canonical/inscribedCirclesModel.ts:499-538`) returns **10** `InscribedCircleInvariantCheckResult` entries (`IC-01..IC-10`, where **`IC-10` is a 5-probe dynamic perturbation check**, not a mathematical invariant).
- Together, these **2 exported validator functions** return **19** `CheckResult` entries (`9 + 10 = 19`). Strict linear non-additivity **`IC-INV-03`** ($r_a+r_b>r_c,\ L_a+L_b>L_c$) remains a **standalone proven mathematical invariant** and is intentionally **not** added as a 20th runtime entry (`R2`).

### 7.2. Full numerical tolerance & guard spectrum in `src/`
| Threshold | Exact location in code | Purpose |
| :---: | :--- | :--- |
| **`1e-300`** | Safe-division guards in canonical / validator helpers | Numerical underflow floor (not a mathematical tolerance). |
| **`1e-15`** | `src/tests/inscribedCircles.test.ts:27-30` | Direct `float64` constant checks (`k_r, k_L, k_C, k_fill`). |
| **`1e-14`** | `src/tests/inscribedCircles.test.ts:56-82, 142-145` | `(4,3)` and isosceles residual assertions. |
| **`1e-12`** | `canonicalAdapter.ts:200`, `equilateralGoldenSimulation.test.ts:14` (`TOL_REL`), `legSwapSymmetry.test.ts:12`, `canonicalAdapterAndValidation.test.ts:36-39,57`, `inscribedCircles.test.ts:47-55`, `adaptiveCoordinates.test.ts:75-76`, `transforms.ts:106,157,172` | Relative unit-test assertions on golden configurations, round-trips, viewport centering, and denominator guards. |
| **`1e-11`** | `src/tests/equilateralGoldenSimulation.test.ts:15, 116` (`TOL_DEG`) | Angular tolerance in degrees for golden simulations. |
| **`1e-10`** *(default)* | `canonicalValidators.ts:37`, `inscribedCirclesModel.ts:502` *(angles use `180·1e-10° = 1.8e-8°`)* | Default runtime validator threshold across extreme scales (`1e-6..1e6`). |
| **`1e-9`** | `src/tests/adaptiveCoordinates.test.ts:31-32` | `world ↔ screen` round-trip transform assertion. |

### 7.3. Correspondence table: Exact Mathematical Invariants ↔ Runtime Validators

| # | Runtime Validator ID | Module / Layer | Default Tolerance | Underlying Mathematical Invariant / Condition | Inventory ID | Proof / Contract |
| :-: | :--- | :--- | :---: | :--- | :--- | :--- |
| 1 | `canon_oab_axis_orientation` | Canonical (`9`) | `1e-10` | $a,b>0$ finite; $O=(0,0),\ A=(0,a),\ B=(b,0)$ *(coordinate contract)* | `RT-BASE-01`, `VER-01` | `OAB_V1` axiom |
| 2 | `right_triangle_orthogonality` | Canonical (`9`) | `1e-10` | $\overrightarrow{OA}\cdot\overrightarrow{OB}=0$, $c^2=a^2+b^2$, $\alpha+\beta=90^\circ$, $t=b/a$ | `RT-BASE-02`, `RT-INV-01` | `PTH-001` (`VERIFIED`) |
| 3 | `boundary_side_incidence` | Canonical (`9`) | `1e-10` | Base endpoints & midpoints lie on $OA$, $OB$, $AB$ (`ax+by=ab`) | `VER-04` | Construction |
| 4 | `equilateral_side_equality` | Canonical (`9`) | `1e-10` | All 3 edges of each $T_x$ equal $s_x$ | `VER-02` | Construction |
| 5 | `equilateral_angles_60` | Canonical (`9`) | `180·1e-10°` | All 9 interior angles of $T_a, T_b, T_c$ equal $60^\circ$ | `RT-BASE-05`, `VER-03` | Construction |
| 6 | `exterior_non_overlapping` | Canonical (`9`) | `1e-10` | $E_{a,x}<0$, $E_{b,y}<0$, $aE_{c,x}+bE_{c,y}-ab=\frac{\sqrt{3}}{2}c^2>0$ | `EQ-INV-03`, `VER-05` | Proof 10 (`DERIVED`) |
| 7 | `equilateral_area_formula` | Canonical (`9`) | `1e-10` | $S_x = \frac{\sqrt{3}}{4}x^2$ for $x \in \{a,b,c\}$ | `EQ-BASE-02` | Proof 1 (`DERIVED`) |
| 8 | `pythagorean_additive_area_law` | Canonical (`9`) | `1e-10` | $S_c = S_a + S_b$ *(relative residual)* | `EQ-INV-01`, `VER-06` | Proof 1 (`DERIVED`) |
| 9 | `area_shares_unity` | Canonical (`9`) | `1e-10` | $S_a/S_c=\cos^2\alpha=\sin^2\beta$, $S_b/S_c=\sin^2\alpha=\cos^2\beta$, sum $=1$ | `EQ-INV-02` | Proof 9 (`DERIVED`) |
| 10 | `IC-01` | Inscribed (`10`) | `1e-10` | $r_a, r_b, r_c > 0$ finite | `IC-CON-03` | Proof 2 (`DERIVED`) |
| 11 | `IC-02` | Inscribed (`10`) | `1e-10` | Equal perpendicular distance $r_x$ to all 3 edges, $u\in(0,1)$, exterior placement | `IC-CON-02`, `VER-07` | Proofs 2, 10 (`DERIVED`) |
| 12 | `IC-03` | Inscribed (`10`) | `1e-10` | $r_a/a = r_b/b = r_c/c = \sqrt{3}/6$ | `IC-INV-01`, `VER-08` | Proof 2 (`DERIVED`) |
| 13 | `IC-04` | Inscribed (`10`) | `1e-10` | $L_a/a = L_b/b = L_c/c = \pi/\sqrt{3}$ | `IC-INV-02`, `VER-08` | Proof 3 (`DERIVED`) |
| 14 | `IC-05` | Inscribed (`10`) | `1e-10` | $r_c^2 = r_a^2 + r_b^2$ | `IC-INV-04`, `VER-09` | Proof 5 (`DERIVED`) |
| 15 | `IC-06` | Inscribed (`10`) | `1e-10` | $L_c^2 = L_a^2 + L_b^2$ | `IC-INV-05`, `VER-09` | Proof 6 (`DERIVED`) |
| 16 | `IC-07` | Inscribed (`10`) | `1e-10` | $C_c = C_a + C_b$ | `IC-INV-06`, `VER-09` | Proof 7 (`DERIVED`) |
| 17 | `IC-08` | Inscribed (`10`) | `1e-10` | $C_a / C_c = \cos^2\alpha$ | `IC-INV-06` | Proof 9 (`DERIVED`) |
| 18 | `IC-09` | Inscribed (`10`) | `1e-10` | $C_b / C_c = \sin^2\alpha$ | `IC-INV-06` | Proof 9 (`DERIVED`) |
| 19 | `IC-10` | Inscribed (`10`) | `1e-10` | **Dynamic probe check** *(re-runs `IC-01..IC-09` on 5 perturbed `(a,b)` pairs)* | `DYN-01..04` | Proofs 1–10 *(empirical probe)* |

*(Note: strict linear non-additivity `IC-INV-03`, i.e., $r_a+r_b>r_c$ and $L_a+L_b>L_c$, is a proven mathematical invariant — Proof 8 — computed in `inscribedCirclesModel.ts:252-256` and asserted in `inscribedCircles.test.ts`, separate from the 19 equality-residual entries above.)*
