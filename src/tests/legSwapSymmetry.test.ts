/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import {
  calculateCanonicalEquilateralPythagoras,
  validateCanonicalEquilateralInvariants,
} from '../canonical/index.ts';

function assertRelativeClose(actual: number, expected: number, label: string, tol = 1e-12): void {
  const diff = Math.abs(actual - expected);
  const scale = Math.max(1e-300, Math.abs(expected));
  assert.ok(diff <= tol * scale, `${label}: expected ${expected}, got ${actual} (relDiff=${diff / scale})`);
}

const SWAP_PAIRS: Array<[number, number]> = [
  [3, 4],
  [1, 10],
  [0.003, 0.004],
  [100, 1],
  [1.25, 4.8],
];

for (const [a, b] of SWAP_PAIRS) {
  const m1 = calculateCanonicalEquilateralPythagoras(a, b);
  const m2 = calculateCanonicalEquilateralPythagoras(b, a);

  // Reproducibility
  assert.deepEqual(m1, calculateCanonicalEquilateralPythagoras(a, b), 'Deterministic reproducibility');

  // Invariants on both
  for (const inv of validateCanonicalEquilateralInvariants(m1)) {
    assert.ok(inv.isValid, `(${a},${b}) failed ${inv.id}`);
  }
  for (const inv of validateCanonicalEquilateralInvariants(m2)) {
    assert.ok(inv.isValid, `(${b},${a}) failed ${inv.id}`);
  }

  // Leg-swap involution: Ta <-> Tb, Sa <-> Sb, alpha <-> beta, x <-> y on centroids & apexes
  assertRelativeClose(m1.areaSa, m2.areaSb, `(${a},${b}) S_a(m1) === S_b(m2)`);
  assertRelativeClose(m1.areaSb, m2.areaSa, `(${a},${b}) S_b(m1) === S_a(m2)`);
  assertRelativeClose(m1.triangleTa.exteriorApex.x, m2.triangleTb.exteriorApex.y, `E_a.x <-> E_b.y`);
  assertRelativeClose(m1.triangleTa.exteriorApex.y, m2.triangleTb.exteriorApex.x, `E_a.y <-> E_b.x`);

  // Hypotenuse & Tc invariance + y=x reflection of E_c
  assertRelativeClose(m1.triangle.sideC, m2.triangle.sideC, `sideC invariant under swap`);
  assertRelativeClose(m1.areaSc, m2.areaSc, `S_c invariant under swap`);
  assertRelativeClose(m1.triangleTc.exteriorApex.x, m2.triangleTc.exteriorApex.y, `E_c.x <-> E_c.y`);
  assertRelativeClose(m1.triangleTc.exteriorApex.y, m2.triangleTc.exteriorApex.x, `E_c.y <-> E_c.x`);

  // Angles and shares exchange
  assertRelativeClose(m1.triangle.angleAlphaDeg, m2.triangle.angleBetaDeg, `alpha <-> beta`);
  assertRelativeClose(m1.areaShareA, m2.areaShareB, `shareA <-> shareB`);
  assertRelativeClose(m1.triangle.shapeRatio, 1 / m2.triangle.shapeRatio, `rho <-> 1/rho`);
}

// Uniform scaling homogeneity (lambda^1 lengths, lambda^2 areas, lambda^0 shares/angles)
const base = calculateCanonicalEquilateralPythagoras(3, 4);
for (const lambda of [0.001, 0.01, 1, 10, 1000]) {
  const scaled = calculateCanonicalEquilateralPythagoras(3 * lambda, 4 * lambda);
  assertRelativeClose(scaled.triangle.sideC, base.triangle.sideC * lambda, `lambda=${lambda} sideC`);
  assertRelativeClose(scaled.areaSa, base.areaSa * lambda * lambda, `lambda=${lambda} S_a`);
  assertRelativeClose(scaled.areaSb, base.areaSb * lambda * lambda, `lambda=${lambda} S_b`);
  assertRelativeClose(scaled.areaSc, base.areaSc * lambda * lambda, `lambda=${lambda} S_c`);
  assertRelativeClose(scaled.areaShareA, base.areaShareA, `lambda=${lambda} shareA`);
  assertRelativeClose(scaled.triangle.angleAlphaDeg, base.triangle.angleAlphaDeg, `lambda=${lambda} alpha`);
}

console.log('[PASS] Leg-swap involution symmetry and scale homogeneity verified across all pairs.');
