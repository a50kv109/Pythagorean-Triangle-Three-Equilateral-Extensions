/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import {
  calculateCanonicalEquilateralPythagoras,
  EQUILATERAL_AREA_FACTOR,
  SQRT3,
  validateCanonicalEquilateralInvariants,
} from '../canonical/index.ts';

const TOL_REL = 1e-12;
const TOL_DEG = 1e-11;

function assertRelativeClose(actual: number, expected: number, label: string, tol = TOL_REL): void {
  const diff = Math.abs(actual - expected);
  const scale = Math.max(1e-300, Math.abs(expected));
  assert.ok(diff <= tol * scale, `${label}: expected ${expected}, got ${actual} (relDiff=${diff / scale})`);
}

export interface SimulationRow {
  label: string;
  sideA: number;
  sideB: number;
  sideC: number;
  apexEa: { x: number; y: number };
  apexEb: { x: number; y: number };
  apexEc: { x: number; y: number };
  areaSa: number;
  areaSb: number;
  areaSum: number;
  areaSc: number;
  diff: number;
  relResidual: number;
  maxSideRelErr: number;
  maxAngleDegErr: number;
  allInvariantsPassed: boolean;
}

const REQUIRED_CONFIGURATIONS: Array<{ sideA: number; sideB: number; label: string }> = [
  { sideA: 4, sideB: 3, label: 'a=4, b=3' },
  { sideA: 3, sideB: 4, label: 'a=3, b=4' },
  { sideA: 4, sideB: 4, label: 'a=4, b=4' },
  { sideA: 1, sideB: 10, label: 'a=1, b=10' },
  { sideA: 10, sideB: 1, label: 'a=10, b=1' },
  { sideA: 0.003, sideB: 0.004, label: 'a=0.003, b=0.004' },
  { sideA: 100, sideB: 1, label: 'a=100, b=1' },
  { sideA: 4, sideB: 5.8, label: 'a=4, b=5.8' },
];

export function runGoldenSimulation(): SimulationRow[] {
  const rows: SimulationRow[] = [];

  for (const cfg of REQUIRED_CONFIGURATIONS) {
    const model = calculateCanonicalEquilateralPythagoras(cfg.sideA, cfg.sideB);
    const invs = validateCanonicalEquilateralInvariants(model, 1e-10);
    const allInvariantsPassed = invs.every((inv) => inv.isValid);
    assert.ok(
      allInvariantsPassed,
      `${cfg.label}: failed invariant(s): ${invs.filter((i) => !i.isValid).map((i) => i.id).join(', ')}`
    );

    // Strict Pythagoras — Four Circles OAB geometric canon check:
    // O = (0, 0), A = (0, a) strictly on +Oy, B = (b, 0) strictly on +Ox
    assert.deepEqual(model.triangle.vertexO, { x: 0, y: 0 }, `${cfg.label}: O must be (0,0)`);
    assert.equal(model.triangle.vertexA.x, 0, `${cfg.label}: A.x must be 0 (+Y axis)`);
    assert.equal(model.triangle.vertexA.y, cfg.sideA, `${cfg.label}: A.y must equal leg a`);
    assert.equal(model.triangle.vertexB.x, cfg.sideB, `${cfg.label}: B.x must equal leg b`);
    assert.equal(model.triangle.vertexB.y, 0, `${cfg.label}: B.y must be 0 (+X axis)`);

    // Independent analytical verification
    const expectedC = Math.hypot(cfg.sideA, cfg.sideB);
    assertRelativeClose(model.triangle.sideC, expectedC, `${cfg.label}: sideC`);

    // Independent angle & shape ratio checks matching Four Circles RightTriangle.ts
    const expectedAlphaRad = Math.atan2(cfg.sideB, cfg.sideA);
    const expectedBetaRad = Math.atan2(cfg.sideA, cfg.sideB);
    assertRelativeClose(model.triangle.angleAlphaRad, expectedAlphaRad, `${cfg.label}: alphaRad`);
    assertRelativeClose(model.triangle.angleBetaRad, expectedBetaRad, `${cfg.label}: betaRad`);
    assertRelativeClose(model.triangle.shapeRatio, cfg.sideB / cfg.sideA, `${cfg.label}: t=b/a`);

    // Independent exterior apex coordinates under OAB canon:
    // T_a on vertical leg OA (a, +Oy) -> Quadrant II:  E_a = (-sqrt(3)*a/2, a/2)
    // T_b on horizontal leg OB (b, +Ox) -> Quadrant IV: E_b = (b/2, -sqrt(3)*b/2)
    // T_c on hypotenuse AB (c) -> Quadrant I exterior:  E_c = ((b + sqrt(3)*a)/2, (a + sqrt(3)*b)/2)
    const expEa = { x: -(SQRT3 * cfg.sideA) / 2, y: cfg.sideA / 2 };
    const expEb = { x: cfg.sideB / 2, y: -(SQRT3 * cfg.sideB) / 2 };
    const expEc = {
      x: (cfg.sideB + SQRT3 * cfg.sideA) / 2,
      y: (cfg.sideA + SQRT3 * cfg.sideB) / 2,
    };

    assertRelativeClose(model.triangleTa.exteriorApex.x, expEa.x, `${cfg.label}: E_a.x`);
    assertRelativeClose(model.triangleTa.exteriorApex.y, expEa.y, `${cfg.label}: E_a.y`);
    assert.ok(model.triangleTa.exteriorApex.x < 0, `${cfg.label}: T_a must lie in Quadrant II (x < 0)`);
    assertRelativeClose(model.triangleTb.exteriorApex.x, expEb.x, `${cfg.label}: E_b.x`);
    assertRelativeClose(model.triangleTb.exteriorApex.y, expEb.y, `${cfg.label}: E_b.y`);
    assert.ok(model.triangleTb.exteriorApex.y < 0, `${cfg.label}: T_b must lie in Quadrant IV (y < 0)`);
    assertRelativeClose(model.triangleTc.exteriorApex.x, expEc.x, `${cfg.label}: E_c.x`);
    assertRelativeClose(model.triangleTc.exteriorApex.y, expEc.y, `${cfg.label}: E_c.y`);

    // Check equality of all 3 sides and 60 deg angles for each equilateral triangle
    let maxSideRelErr = 0;
    let maxAngleDegErr = 0;
    for (const tri of [model.triangleTa, model.triangleTb, model.triangleTc]) {
      for (const len of tri.edgeLengths) {
        const relErr = Math.abs(len - tri.sideLength) / tri.sideLength;
        if (relErr > maxSideRelErr) maxSideRelErr = relErr;
        assert.ok(relErr <= TOL_REL, `${cfg.label} ${tri.id}: side equality error ${relErr}`);
      }
      for (const deg of tri.interiorAnglesDeg) {
        const degErr = Math.abs(deg - 60);
        if (degErr > maxAngleDegErr) maxAngleDegErr = degErr;
        assert.ok(degErr <= TOL_DEG, `${cfg.label} ${tri.id}: angle 60 error ${degErr}`);
      }
    }

    // Independent area & share verification
    const expSa = EQUILATERAL_AREA_FACTOR * cfg.sideA * cfg.sideA;
    const expSb = EQUILATERAL_AREA_FACTOR * cfg.sideB * cfg.sideB;
    const expSc = EQUILATERAL_AREA_FACTOR * expectedC * expectedC;
    assertRelativeClose(model.areaSa, expSa, `${cfg.label}: S_a`);
    assertRelativeClose(model.areaSb, expSb, `${cfg.label}: S_b`);
    assertRelativeClose(model.areaSc, expSc, `${cfg.label}: S_c`);
    assertRelativeClose(model.areaSumLegs, model.areaSc, `${cfg.label}: S_a + S_b = S_c`);
    assertRelativeClose(model.areaShareA, Math.cos(expectedAlphaRad) ** 2, `${cfg.label}: S_a/S_c = cos^2(alpha)`);
    assertRelativeClose(model.areaShareB, Math.sin(expectedAlphaRad) ** 2, `${cfg.label}: S_b/S_c = sin^2(alpha)`);

    rows.push({
      label: cfg.label,
      sideA: model.triangle.sideA,
      sideB: model.triangle.sideB,
      sideC: model.triangle.sideC,
      apexEa: model.triangleTa.exteriorApex,
      apexEb: model.triangleTb.exteriorApex,
      apexEc: model.triangleTc.exteriorApex,
      areaSa: model.areaSa,
      areaSb: model.areaSb,
      areaSum: model.areaSumLegs,
      areaSc: model.areaSc,
      diff: model.pythagoreanAreaDiff,
      relResidual: model.pythagoreanAreaRelResidual,
      maxSideRelErr,
      maxAngleDegErr,
      allInvariantsPassed,
    });
  }

  return rows;
}

const results = runGoldenSimulation();
console.log('=== Analytical Golden Simulation Results (Four Circles OAB Canon) ===');
for (const r of results) {
  console.log(
    `[PASS] ${r.label.padEnd(18)} | c=${r.sideC.toPrecision(6)} | Sa=${r.areaSa.toPrecision(6)} | Sb=${r.areaSb.toPrecision(6)} | Sa+Sb=${r.areaSum.toPrecision(6)} | Sc=${r.areaSc.toPrecision(6)} | relErr=${r.relResidual.toExponential(2)}`
  );
}
