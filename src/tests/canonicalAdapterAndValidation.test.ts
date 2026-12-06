/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import {
  CANONICAL_EQUILATERAL_EXTENSION_STANDARD,
  CANONICAL_NOTATION_CORRESPONDENCE_TABLE,
  CANONICAL_NOTATION_STANDARD,
  OPPOSITE_SIDE_SHADOW_STANDARD,
  calculateCanonicalEquilateralPythagoras,
  fromOppositeSideShadow,
  toOppositeSideShadow,
  validateCanonicalEquilateralInvariants,
  verifyCanonicalAdapterMapping,
  verifyOppositeSideRoundTrip,
} from '../canonical/index.ts';
import {
  classifyPracticalDomain,
  InvalidTriangleInputError,
} from '../math/inputValidation.ts';

// 1. Verify bidirectional bridge between primary Four Circles OAB canon
//    (O=(0,0), A=(0,4), B=(3,0) -> a=4, b=3) and OPPOSITE_SIDE_V1 shadow (shadowSideA=3, shadowSideB=4)
const { model, report } = verifyCanonicalAdapterMapping({ shadowSideA: 3, shadowSideB: 4 });
assert.equal(report.passed, true);
assert.equal(report.primaryStandard, CANONICAL_NOTATION_STANDARD);
assert.equal(report.shadowStandard, OPPOSITE_SIDE_SHADOW_STANDARD);
assert.equal(report.extensionStandard, CANONICAL_EQUILATERAL_EXTENSION_STANDARD);
assert.equal(model.triangle.sideA, 4);
assert.equal(model.triangle.sideB, 3);
assert.deepEqual(model.triangle.vertexO, { x: 0, y: 0 });
assert.deepEqual(model.triangle.vertexA, { x: 0, y: 4 });
assert.deepEqual(model.triangle.vertexB, { x: 3, y: 0 });
assert.ok(report.roundTripDelta <= 1e-12);
assert.ok(report.areaMatchDelta <= 1e-12);
assert.ok(report.apexMatchDelta <= 1e-12);
assert.ok(report.shapeRatioDelta <= 1e-12);
assert.equal(CANONICAL_NOTATION_CORRESPONDENCE_TABLE.length, 13);

const direct = calculateCanonicalEquilateralPythagoras(4, 3);
assert.deepEqual(fromOppositeSideShadow({ shadowSideA: 3, shadowSideB: 4 }), direct);
assert.deepEqual(toOppositeSideShadow(direct), { shadowSideA: 3, shadowSideB: 4 });

// 2. Verify bidirectional round-trip primary -> shadow -> primary across diverse scales & ratios
for (const [a, b] of [
  [4, 3],
  [3, 4],
  [4, 4],
  [1, 10],
  [10, 1],
  [0.003, 0.004],
  [100, 1],
  [4, 5.8],
]) {
  const rt = verifyOppositeSideRoundTrip(a, b, 1e-12);
  assert.equal(rt.report.passed, true, `Round-trip failed for (${a}, ${b})`);
  assert.equal(rt.shadow.shadowSideA, b, `shadowSideA must equal primary b for (${a}, ${b})`);
  assert.equal(rt.shadow.shadowSideB, a, `shadowSideB must equal primary a for (${a}, ${b})`);
  assert.deepEqual(rt.restored, rt.primary, `Restored model must match primary for (${a}, ${b})`);
}

// 3. Verify all 9 strengthened invariants (including non-degeneracy, strict exterior half-planes,
//    and boundary_side_incidence) across dynamic resizing steps
for (const [a, b] of [
  [0.0005, 0.002],
  [0.5, 15],
  [4, 5.8],
  [12, 5],
  [150, 1.5],
  [1, 100],
]) {
  const m = calculateCanonicalEquilateralPythagoras(a, b);
  const checks = validateCanonicalEquilateralInvariants(m, 1e-10);
  assert.equal(checks.length, 9, 'Expected 9 canonical invariants');
  assert.ok(
    checks.every((c) => c.isValid),
    `All 9 invariants must pass for (${a},${b}): failed ${checks
      .filter((c) => !c.isValid)
      .map((c) => c.id)
      .join(', ')}`
  );
  assert.deepEqual(m.triangle.vertexO, { x: 0, y: 0 });
  assert.equal(m.triangle.vertexA.x, 0);
  assert.equal(m.triangle.vertexA.y, a);
  assert.equal(m.triangle.vertexB.x, b);
  assert.equal(m.triangle.vertexB.y, 0);
  assert.equal(m.triangle.legOA, a);
  assert.equal(m.triangle.legOB, b);
  // Strict exterior half-planes
  assert.ok(m.triangleTa.exteriorApex.x < 0, `E_a.x must be < 0 for (${a},${b})`);
  assert.ok(m.triangleTb.exteriorApex.y < 0, `E_b.y must be < 0 for (${a},${b})`);
  assert.ok(
    a * m.triangleTc.exteriorApex.x + b * m.triangleTc.exteriorApex.y > a * b,
    `a*E_c.x + b*E_c.y must be > a*b for (${a},${b})`
  );
  // Boundary vertices on corresponding sides
  assert.deepEqual(m.triangleTa.baseStart, m.triangle.vertexO);
  assert.deepEqual(m.triangleTa.baseEnd, m.triangle.vertexA);
  assert.deepEqual(m.triangleTb.baseStart, m.triangle.vertexO);
  assert.deepEqual(m.triangleTb.baseEnd, m.triangle.vertexB);
  assert.deepEqual(m.triangleTc.baseStart, m.triangle.vertexA);
  assert.deepEqual(m.triangleTc.baseEnd, m.triangle.vertexB);
}

// 4. Negative perturbation tests: validator MUST catch half-plane flips & detached boundary points
{
  const base = calculateCanonicalEquilateralPythagoras(4, 3);

  // Flip E_a into x > 0 (interior half-plane)
  const badEa = structuredClone(base);
  badEa.triangleTa.exteriorApex.x = Math.abs(badEa.triangleTa.exteriorApex.x);
  const badEaCheck = validateCanonicalEquilateralInvariants(badEa).find(
    (c) => c.id === 'exterior_non_overlapping'
  );
  assert.equal(badEaCheck?.isValid, false, 'Validator must reject E_a.x >= 0');

  // Flip E_b into y > 0 (interior half-plane)
  const badEb = structuredClone(base);
  badEb.triangleTb.exteriorApex.y = Math.abs(badEb.triangleTb.exteriorApex.y);
  const badEbCheck = validateCanonicalEquilateralInvariants(badEb).find(
    (c) => c.id === 'exterior_non_overlapping'
  );
  assert.equal(badEbCheck?.isValid, false, 'Validator must reject E_b.y >= 0');

  // Push E_c onto hypotenuse (a*x + b*y === a*b)
  const badEc = structuredClone(base);
  badEc.triangleTc.exteriorApex = { x: 1.5, y: 2 };
  const badEcCheck = validateCanonicalEquilateralInvariants(badEc).find(
    (c) => c.id === 'exterior_non_overlapping'
  );
  assert.equal(badEcCheck?.isValid, false, 'Validator must reject a*E_c.x + b*E_c.y <= a*b');

  // Detach T_c base midpoint off hypotenuse AB
  const badBoundary = structuredClone(base);
  badBoundary.triangleTc.baseMidpoint = { x: 2.0, y: 2.5 };
  const badBoundaryCheck = validateCanonicalEquilateralInvariants(badBoundary).find(
    (c) => c.id === 'boundary_side_incidence'
  );
  assert.equal(badBoundaryCheck?.isValid, false, 'Validator must reject detached boundary point');

  // Degenerate zero leg inside model
  const badDegenerate = structuredClone(base);
  badDegenerate.triangle.sideA = 0;
  const badDegCheck = validateCanonicalEquilateralInvariants(badDegenerate).find(
    (c) => c.id === 'canon_oab_axis_orientation'
  );
  assert.equal(badDegCheck?.isValid, false, 'Validator must reject degenerate sideA <= 0');
}

// 5. Verify invalid input rejection (strictly a > 0, b > 0, finite)
for (const bad of [0, -0, -1, -0.001, NaN, Infinity, -Infinity]) {
  assert.throws(
    () => calculateCanonicalEquilateralPythagoras(bad, 4),
    InvalidTriangleInputError,
    `Expected InvalidTriangleInputError for sideA=${bad}`
  );
  assert.throws(
    () => calculateCanonicalEquilateralPythagoras(3, bad),
    InvalidTriangleInputError,
    `Expected InvalidTriangleInputError for sideB=${bad}`
  );
  assert.throws(
    () => fromOppositeSideShadow({ shadowSideA: bad, shadowSideB: 4 }),
    InvalidTriangleInputError,
    `Expected InvalidTriangleInputError for shadowSideA=${bad}`
  );
}

// 6. Verify practical domain classifier
assert.equal(classifyPracticalDomain(4, 3), 'IN_LEVEL_1_VISUAL');
assert.equal(classifyPracticalDomain(100, 1), 'IN_LEVEL_2_RESEARCH');
assert.equal(classifyPracticalDomain(0.003, 0.004), 'IN_LEVEL_2_RESEARCH');
assert.equal(classifyPracticalDomain(1000, 1), 'OUT_OF_PRACTICAL_DOMAIN');

console.log(
  '[PASS] Canonical contract (9 invariants, strict half-planes, boundary incidence, bidirectional OPPOSITE_SIDE_V1 bridge, input validation) verified.'
);
