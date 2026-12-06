/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import {
  calculateCanonicalEquilateralPythagoras,
  calculateInscribedCirclesModel,
  CANONICAL_NOTATION_CORRESPONDENCE_TABLE,
  INSCRIBED_AREA_FACTOR,
  INSCRIBED_CIRCLES_LAYER_STANDARD,
  INSCRIBED_CIRCUMFERENCE_FACTOR,
  INSCRIBED_FILL_RATIO,
  INSCRIBED_RADIUS_FACTOR,
  validateCanonicalEquilateralInvariants,
  validateInscribedCirclesInvariants,
} from '../canonical/index.ts';

const TOL = 1e-10;

// 1. Layer standard identifier & untouched base canonical contract
assert.equal(INSCRIBED_CIRCLES_LAYER_STANDARD, 'INSCRIBED_CIRCLES_PROPORTIONALITY_V1');
assert.equal(CANONICAL_NOTATION_CORRESPONDENCE_TABLE.length, 13);

// Exact closed-form constants
assert.ok(Math.abs(INSCRIBED_RADIUS_FACTOR - Math.sqrt(3) / 6) < 1e-15);
assert.ok(Math.abs(INSCRIBED_CIRCUMFERENCE_FACTOR - Math.PI / Math.sqrt(3)) < 1e-15);
assert.ok(Math.abs(INSCRIBED_AREA_FACTOR - Math.PI / 12) < 1e-15);
assert.ok(Math.abs(INSCRIBED_FILL_RATIO - Math.PI / (3 * Math.sqrt(3))) < 1e-15);

// 2. Control configuration: a = 4, b = 3, c = 5
const base43 = calculateCanonicalEquilateralPythagoras(4, 3);
const ic43 = calculateInscribedCirclesModel(base43);

assert.equal(ic43.circleKa.symbol, 'K_a');
assert.equal(ic43.circleKb.symbol, 'K_b');
assert.equal(ic43.circleKc.symbol, 'K_c');
assert.equal(ic43.circleKa.quadrant, 'Q-II');
assert.equal(ic43.circleKb.quadrant, 'Q-IV');
assert.equal(ic43.circleKc.quadrant, 'Q-I-exterior');
assert.equal(ic43.circleKa.color, '#2563eb');
assert.equal(ic43.circleKb.color, '#059669');
assert.equal(ic43.circleKc.color, '#d97706');

// Exact numerical values for (a=4, b=3, c=5)
assert.ok(Math.abs(ic43.circleKa.radius - 1.1547005383792515) < 1e-12);
assert.ok(Math.abs(ic43.circleKb.radius - 0.8660254037844386) < 1e-12);
assert.ok(Math.abs(ic43.circleKc.radius - 1.4433756729740645) < 1e-12);
assert.ok(Math.abs(ic43.kRadius - 0.2886751345948129) < 1e-12);
assert.ok(Math.abs(ic43.kCircumference - 1.8137993642342178) < 1e-12);

assert.ok(Math.abs(ic43.circleKa.area - 4.1887902047863905) < 1e-12);
assert.ok(Math.abs(ic43.circleKb.area - 2.356194490192345) < 1e-12);
assert.ok(Math.abs(ic43.circleKc.area - 6.544984694978735) < 1e-12);
assert.ok(ic43.areaRelResidual < 1e-14);

// Exact ratios C_a / C_c = 16/25 = 0.64, C_b / C_c = 9/25 = 0.36
assert.ok(Math.abs(ic43.areaShareA - 0.64) < 1e-14);
assert.ok(Math.abs(ic43.areaShareB - 0.36) < 1e-14);
assert.ok(Math.abs(ic43.areaShareSum - 1) < 1e-14);

// Strict linear NON-additivity (triangle inequality): r_a + r_b > r_c and L_a + L_b > L_c
assert.ok(ic43.sumRadii > ic43.circleKc.radius);
assert.ok(ic43.radiiLinearExcess > 0.57);
assert.ok(ic43.sumCircumferences > ic43.circleKc.circumference);
assert.ok(ic43.circumferenceLinearExcess > 3.6);

// Quadratic Pythagorean additivity holds for r^2, L^2, and C
assert.ok(ic43.radiiSqRelResidual < 1e-14);
assert.ok(ic43.circumferencesSqRelResidual < 1e-14);

// Incenter coincides with equilateral centroid and lies strictly in canonical exterior half-plane
for (const [circle, tri] of [
  [ic43.circleKa, base43.triangleTa],
  [ic43.circleKb, base43.triangleTb],
  [ic43.circleKc, base43.triangleTc],
] as const) {
  assert.ok(Math.hypot(circle.center.x - tri.centroid.x, circle.center.y - tri.centroid.y) < 1e-14);
  assert.ok(Math.abs(circle.areaToTriangleAreaRatio - INSCRIBED_FILL_RATIO) < 1e-14);
  for (const u of circle.edgeProjectionParams) {
    assert.ok(Math.abs(u - 0.5) < 1e-14, `Expected midpoint tangency, got u=${u}`);
  }
}

// Verify all 10 invariants (IC-01..IC-10) on control case (4, 3)
const checks43 = validateInscribedCirclesInvariants(ic43, base43, TOL);
assert.equal(checks43.length, 10);
assert.deepEqual(
  checks43.map((c) => c.id),
  ['IC-01', 'IC-02', 'IC-03', 'IC-04', 'IC-05', 'IC-06', 'IC-07', 'IC-08', 'IC-09', 'IC-10']
);
for (const check of checks43) {
  assert.ok(check.isValid, `Invariant ${check.id} failed on (4,3): ${check.details}`);
}

// 3. Matrix of standard, isosceles, swapped, and extreme-ratio configurations
const configurations: Array<{ label: string; a: number; b: number }> = [
  { label: 'canon (4, 3)', a: 4, b: 3 },
  { label: 'swapped (3, 4)', a: 3, b: 4 },
  { label: 'reference (4, 5.8)', a: 4, b: 5.8 },
  { label: 'isosceles (4, 4)', a: 4, b: 4 },
  { label: 'isosceles (1, 1)', a: 1, b: 1 },
  { label: 'pythagorean (5, 12)', a: 5, b: 12 },
  { label: 'pythagorean (8, 15)', a: 8, b: 15 },
  { label: 'ratio 1:10', a: 1, b: 10 },
  { label: 'ratio 10:1', a: 10, b: 1 },
  { label: 'extreme 1:100', a: 1, b: 100 },
  { label: 'extreme 100:1', a: 100, b: 1 },
  { label: 'micro (0.003, 0.004)', a: 0.003, b: 0.004 },
  { label: 'macro (4000, 3000)', a: 4000, b: 3000 },
];

let globalMaxErr = 0;
for (const cfg of configurations) {
  const m = calculateCanonicalEquilateralPythagoras(cfg.a, cfg.b);
  // Base 9 canonical invariants remain intact
  const baseChecks = validateCanonicalEquilateralInvariants(m, TOL);
  assert.ok(
    baseChecks.every((c) => c.isValid),
    `Base canonical check failed on ${cfg.label}`
  );

  const ic = calculateInscribedCirclesModel(m);
  const icChecks = validateInscribedCirclesInvariants(ic, m, TOL);
  assert.equal(icChecks.length, 10);
  for (const ch of icChecks) {
    assert.ok(ch.isValid, `${cfg.label}: ${ch.id} failed (${ch.details})`);
    if (ch.delta > globalMaxErr) globalMaxErr = ch.delta;
  }

  // Strict non-additivity for every non-degenerate right triangle
  assert.ok(ic.sumRadii > ic.circleKc.radius, `${cfg.label}: r_a + r_b must exceed r_c`);
  assert.ok(
    ic.sumCircumferences > ic.circleKc.circumference,
    `${cfg.label}: L_a + L_b must exceed L_c`
  );
}

// Isosceles symmetry: a = b => r_a = r_b, L_a = L_b, C_a = C_b = C_c / 2
const iso = calculateInscribedCirclesModel(calculateCanonicalEquilateralPythagoras(4, 4));
assert.ok(Math.abs(iso.circleKa.radius - iso.circleKb.radius) < 1e-14);
assert.ok(Math.abs(iso.circleKa.circumference - iso.circleKb.circumference) < 1e-14);
assert.ok(Math.abs(iso.areaShareA - 0.5) < 1e-14);
assert.ok(Math.abs(iso.areaShareB - 0.5) < 1e-14);

// 4. Dynamic trajectory sweep (18 steps simulating dragging A and B continuously)
let trajectoryMaxErr = 0;
for (let step = 0; step < 18; step++) {
  const angle = ((step + 1) / 19) * (Math.PI / 2);
  const scale = 0.5 + step * 0.75;
  const a = scale * Math.cos(angle);
  const b = scale * Math.sin(angle);
  const m = calculateCanonicalEquilateralPythagoras(a, b);
  const ic = calculateInscribedCirclesModel(m);
  const checks = validateInscribedCirclesInvariants(ic, m, TOL);
  for (const ch of checks) {
    assert.ok(ch.isValid, `Dynamic step ${step} (a=${a}, b=${b}) failed ${ch.id}: ${ch.details}`);
    if (ch.delta > trajectoryMaxErr) trajectoryMaxErr = ch.delta;
  }
}

// 5. Negative perturbation tests: validator MUST catch broken invariants
const shiftedCenter = {
  ...ic43,
  circleKa: {
    ...ic43.circleKa,
    center: { x: ic43.circleKa.center.x + 0.05, y: ic43.circleKa.center.y },
  },
};
const shiftedChecks = validateInscribedCirclesInvariants(shiftedCenter, base43, TOL);
assert.equal(shiftedChecks.find((c) => c.id === 'IC-02')?.isValid, false);
assert.equal(shiftedChecks.find((c) => c.id === 'IC-10')?.isValid, false);

const perturbedRadius = {
  ...ic43,
  circleKb: { ...ic43.circleKb, radius: ic43.circleKb.radius * 1.01 },
};
const radiusChecks = validateInscribedCirclesInvariants(perturbedRadius, base43, TOL);
assert.equal(radiusChecks.find((c) => c.id === 'IC-02')?.isValid, false);
assert.equal(radiusChecks.find((c) => c.id === 'IC-03')?.isValid, false);
assert.equal(radiusChecks.find((c) => c.id === 'IC-05')?.isValid, false);

const corruptedArea = {
  ...ic43,
  circleKc: { ...ic43.circleKc, area: ic43.circleKc.area + 0.01 },
};
const areaChecks = validateInscribedCirclesInvariants(corruptedArea, base43, TOL);
assert.equal(areaChecks.find((c) => c.id === 'IC-07')?.isValid, false);
assert.equal(areaChecks.find((c) => c.id === 'IC-08')?.isValid, false);
assert.equal(areaChecks.find((c) => c.id === 'IC-09')?.isValid, false);

const nonPositiveRadius = {
  ...ic43,
  circleKa: { ...ic43.circleKa, radius: 0 },
};
const zeroChecks = validateInscribedCirclesInvariants(nonPositiveRadius, base43, TOL);
assert.equal(zeroChecks.find((c) => c.id === 'IC-01')?.isValid, false);

console.log(
  `[PASS] Inscribed circles layer (INSCRIBED_CIRCLES_PROPORTIONALITY_V1): IC-01..IC-10 verified across ${configurations.length} benchmarks (maxErr=${globalMaxErr.toExponential(2)}) + 18-step dynamic sweep (maxErr=${trajectoryMaxErr.toExponential(2)}) + 4 negative perturbation checks.`
);
console.log(
  `       Control (4,3,5): r_a=${ic43.circleKa.radius.toFixed(6)}, r_b=${ic43.circleKb.radius.toFixed(6)}, r_c=${ic43.circleKc.radius.toFixed(6)}, k_r=${ic43.kRadius.toFixed(6)}, C_a=${ic43.circleKa.area.toFixed(5)}, C_b=${ic43.circleKb.area.toFixed(5)}, C_c=${ic43.circleKc.area.toFixed(5)}, |ΔC|/C_c=${ic43.areaRelResidual.toExponential(2)}`
);
