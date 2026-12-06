/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import {
  calculateCanonicalEquilateralPythagoras,
  SQRT3,
} from './canonicalEquilateralModel.ts';
import type {
  CanonicalEquilateralPythagorasModel,
  CanonicalEquilateralTriangle,
  CanonicalPoint2D,
  EquilateralTriangleId,
} from './types.ts';

export type InscribedCirclesLayerStandard = 'INSCRIBED_CIRCLES_PROPORTIONALITY_V1';
export const INSCRIBED_CIRCLES_LAYER_STANDARD: InscribedCirclesLayerStandard =
  'INSCRIBED_CIRCLES_PROPORTIONALITY_V1';

/** Exact proportionality constants for a circle inscribed in an equilateral triangle of side s */
export const INSCRIBED_RADIUS_FACTOR = SQRT3 / 6; // k_r = r / s = sqrt(3) / 6 ≈ 0.2886751346
export const INSCRIBED_CIRCUMFERENCE_FACTOR = Math.PI / SQRT3; // k_L = L / s = pi / sqrt(3) ≈ 1.8137993642
export const INSCRIBED_AREA_FACTOR = Math.PI / 12; // k_C = C / s^2 = pi / 12 ≈ 0.2617993878
export const INSCRIBED_FILL_RATIO = Math.PI / (3 * SQRT3); // C / S = pi / (3*sqrt(3)) ≈ 0.6045997881

export type InscribedCircleId = 'Ka' | 'Kb' | 'Kc';
export type InscribedCircleQuadrant = 'Q-II' | 'Q-IV' | 'Q-I-exterior';

export interface CanonicalInscribedCircle {
  id: InscribedCircleId;
  symbol: 'K_a' | 'K_b' | 'K_c';
  triangleId: EquilateralTriangleId;
  triangleSymbol: 'T_a' | 'T_b' | 'T_c';
  sideLabel: 'a' | 'b' | 'c';
  radiusSymbol: 'r_a' | 'r_b' | 'r_c';
  circumferenceSymbol: 'L_a' | 'L_b' | 'L_c';
  areaSymbol: 'C_a' | 'C_b' | 'C_c';
  centerSymbol: 'I_a' | 'I_b' | 'I_c';
  quadrant: InscribedCircleQuadrant;
  color: string;
  sideLength: number;
  /** Exact incenter computed as intersection of interior angle bisectors (side-weighted average) */
  center: CanonicalPoint2D;
  /** Perpendicular radius from incenter to each side of the equilateral triangle */
  radius: number;
  diameter: number;
  circumference: number;
  area: number;
  /** Exact tangency points obtained by orthogonal projection of center onto edges [v0,v1], [v1,v2], [v2,v0] */
  tangentPoints: [CanonicalPoint2D, CanonicalPoint2D, CanonicalPoint2D];
  /** Perpendicular distances from center to edges [v0,v1], [v1,v2], [v2,v0] */
  edgeDistances: [number, number, number];
  /** Projection parameters u in [0,1] along each edge [v0,v1], [v1,v2], [v2,v0] */
  edgeProjectionParams: [number, number, number];
  /** Linear proportionality checks */
  radiusToSideRatio: number; // r / s = sqrt(3) / 6
  circumferenceToSideRatio: number; // L / s = pi / sqrt(3)
  areaToTriangleAreaRatio: number; // C / S = pi / (3*sqrt(3))
}

export interface CanonicalInscribedCirclesModel {
  layerStandard: InscribedCirclesLayerStandard;
  circleKa: CanonicalInscribedCircle; // inside T_a on vertical leg OA (+Oy), Q-II
  circleKb: CanonicalInscribedCircle; // inside T_b on horizontal leg OB (+Ox), Q-IV
  circleKc: CanonicalInscribedCircle; // inside T_c on hypotenuse AB, Q-I exterior
  // Theoretical proportionality constants
  kRadius: number; // sqrt(3) / 6
  kCircumference: number; // pi / sqrt(3)
  kArea: number; // pi / 12
  fillRatio: number; // pi / (3*sqrt(3))
  // Linear sums (strictly greater than hypotenuse counterpart by triangle inequality!)
  sumRadii: number; // r_a + r_b (> r_c)
  radiiLinearExcess: number; // (r_a + r_b) - r_c > 0
  sumCircumferences: number; // L_a + L_b (> L_c)
  circumferenceLinearExcess: number; // (L_a + L_b) - L_c > 0
  // Quadratic Pythagorean laws on linear quantities
  sumRadiiSq: number; // r_a^2 + r_b^2
  radiusCSq: number; // r_c^2
  radiiSqDiff: number; // (r_a^2 + r_b^2) - r_c^2
  radiiSqRelResidual: number; // |r_a^2 + r_b^2 - r_c^2| / r_c^2
  sumCircumferencesSq: number; // L_a^2 + L_b^2
  circumferenceCSq: number; // L_c^2
  circumferencesSqDiff: number; // (L_a^2 + L_b^2) - L_c^2
  circumferencesSqRelResidual: number; // |L_a^2 + L_b^2 - L_c^2| / L_c^2
  // Additive Pythagorean law on areas: C_c = C_a + C_b
  sumAreas: number; // C_a + C_b
  areaDiff: number; // (C_a + C_b) - C_c
  areaAbsResidual: number; // |(C_a + C_b) - C_c|
  areaRelResidual: number; // |(C_a + C_b) - C_c| / C_c
  // Normalized dimensionless area shares: C_a/C_c = cos^2(alpha), C_b/C_c = sin^2(alpha)
  areaShareA: number;
  areaShareB: number;
  areaShareSum: number;
  // Relative proportionality spread against exact k_r and k_L
  radiusRatioMaxRelError: number;
  circumferenceRatioMaxRelError: number;
}

export type InscribedCircleInvariantId =
  | 'IC-01'
  | 'IC-02'
  | 'IC-03'
  | 'IC-04'
  | 'IC-05'
  | 'IC-06'
  | 'IC-07'
  | 'IC-08'
  | 'IC-09'
  | 'IC-10';

export interface InscribedCircleInvariantCheckResult {
  id: InscribedCircleInvariantId;
  name: string;
  isValid: boolean;
  delta: number;
  tolerance: number;
  details: string;
}

function projectPointOntoSegment(
  p: CanonicalPoint2D,
  a: CanonicalPoint2D,
  b: CanonicalPoint2D
): { foot: CanonicalPoint2D; distance: number; paramU: number } {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  const paramU = lenSq > 0 ? ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq : 0;
  const foot: CanonicalPoint2D = {
    x: a.x + paramU * dx,
    y: a.y + paramU * dy,
  };
  const distance = Math.hypot(p.x - foot.x, p.y - foot.y);
  return { foot, distance, paramU };
}

/**
 * Computes the exact incircle of a canonical equilateral triangle via
 * interior angle-bisector intersection (side-length-weighted barycentric center)
 * and orthogonal perpendicular projections onto all three sides.
 */
function buildInscribedCircle(
  tri: CanonicalEquilateralTriangle,
  meta: {
    id: InscribedCircleId;
    symbol: 'K_a' | 'K_b' | 'K_c';
    triangleSymbol: 'T_a' | 'T_b' | 'T_c';
    radiusSymbol: 'r_a' | 'r_b' | 'r_c';
    circumferenceSymbol: 'L_a' | 'L_b' | 'L_c';
    areaSymbol: 'C_a' | 'C_b' | 'C_c';
    centerSymbol: 'I_a' | 'I_b' | 'I_c';
    quadrant: InscribedCircleQuadrant;
    color: string;
  }
): CanonicalInscribedCircle {
  const [v0, v1, v2] = tri.vertices;
  // Side lengths opposite each vertex: l0 = |v1,v2|, l1 = |v2,v0|, l2 = |v0,v1|
  const l0 = Math.hypot(v2.x - v1.x, v2.y - v1.y);
  const l1 = Math.hypot(v0.x - v2.x, v0.y - v2.y);
  const l2 = Math.hypot(v1.x - v0.x, v1.y - v0.y);
  const perimeter = l0 + l1 + l2;

  // Exact intersection of interior angle bisectors (incenter)
  const center: CanonicalPoint2D = {
    x: (l0 * v0.x + l1 * v1.x + l2 * v2.x) / perimeter,
    y: (l0 * v0.y + l1 * v1.y + l2 * v2.y) / perimeter,
  };

  // Orthogonal projections onto the three sides [v0,v1], [v1,v2], [v2,v0]
  const proj0 = projectPointOntoSegment(center, v0, v1); // shared base side of △OAB
  const proj1 = projectPointOntoSegment(center, v1, v2); // lateral side 1
  const proj2 = projectPointOntoSegment(center, v2, v0); // lateral side 2

  // Perpendicular distance to side (mean of the 3 identical perpendicular distances)
  const radius = (proj0.distance + proj1.distance + proj2.distance) / 3;
  const diameter = 2 * radius;
  const circumference = 2 * Math.PI * radius;
  const area = Math.PI * radius * radius;

  const s = tri.sideLength;
  return {
    id: meta.id,
    symbol: meta.symbol,
    triangleId: tri.id,
    triangleSymbol: meta.triangleSymbol,
    sideLabel: tri.sideLabel,
    radiusSymbol: meta.radiusSymbol,
    circumferenceSymbol: meta.circumferenceSymbol,
    areaSymbol: meta.areaSymbol,
    centerSymbol: meta.centerSymbol,
    quadrant: meta.quadrant,
    color: meta.color,
    sideLength: s,
    center,
    radius,
    diameter,
    circumference,
    area,
    tangentPoints: [proj0.foot, proj1.foot, proj2.foot],
    edgeDistances: [proj0.distance, proj1.distance, proj2.distance],
    edgeProjectionParams: [proj0.paramU, proj1.paramU, proj2.paramU],
    radiusToSideRatio: radius / s,
    circumferenceToSideRatio: circumference / s,
    areaToTriangleAreaRatio: area / tri.area,
  };
}

/**
 * Single source of truth for the INSCRIBED_CIRCLES_PROPORTIONALITY_V1 layer,
 * derived exclusively from the active CanonicalEquilateralPythagorasModel.
 */
export function calculateInscribedCirclesModel(
  model: CanonicalEquilateralPythagorasModel
): CanonicalInscribedCirclesModel {
  const circleKa = buildInscribedCircle(model.triangleTa, {
    id: 'Ka',
    symbol: 'K_a',
    triangleSymbol: 'T_a',
    radiusSymbol: 'r_a',
    circumferenceSymbol: 'L_a',
    areaSymbol: 'C_a',
    centerSymbol: 'I_a',
    quadrant: 'Q-II',
    color: '#2563eb',
  });

  const circleKb = buildInscribedCircle(model.triangleTb, {
    id: 'Kb',
    symbol: 'K_b',
    triangleSymbol: 'T_b',
    radiusSymbol: 'r_b',
    circumferenceSymbol: 'L_b',
    areaSymbol: 'C_b',
    centerSymbol: 'I_b',
    quadrant: 'Q-IV',
    color: '#059669',
  });

  const circleKc = buildInscribedCircle(model.triangleTc, {
    id: 'Kc',
    symbol: 'K_c',
    triangleSymbol: 'T_c',
    radiusSymbol: 'r_c',
    circumferenceSymbol: 'L_c',
    areaSymbol: 'C_c',
    centerSymbol: 'I_c',
    quadrant: 'Q-I-exterior',
    color: '#d97706',
  });

  const sumRadii = circleKa.radius + circleKb.radius;
  const radiiLinearExcess = sumRadii - circleKc.radius;

  const sumCircumferences = circleKa.circumference + circleKb.circumference;
  const circumferenceLinearExcess = sumCircumferences - circleKc.circumference;

  const sumRadiiSq = circleKa.radius ** 2 + circleKb.radius ** 2;
  const radiusCSq = circleKc.radius ** 2;
  const radiiSqDiff = sumRadiiSq - radiusCSq;
  const radiiSqRelResidual = Math.abs(radiiSqDiff) / Math.max(1e-300, radiusCSq);

  const sumCircumferencesSq = circleKa.circumference ** 2 + circleKb.circumference ** 2;
  const circumferenceCSq = circleKc.circumference ** 2;
  const circumferencesSqDiff = sumCircumferencesSq - circumferenceCSq;
  const circumferencesSqRelResidual =
    Math.abs(circumferencesSqDiff) / Math.max(1e-300, circumferenceCSq);

  const sumAreas = circleKa.area + circleKb.area;
  const areaDiff = sumAreas - circleKc.area;
  const areaAbsResidual = Math.abs(areaDiff);
  const areaRelResidual = areaAbsResidual / Math.max(1e-300, circleKc.area);

  const areaShareA = circleKa.area / Math.max(1e-300, circleKc.area);
  const areaShareB = circleKb.area / Math.max(1e-300, circleKc.area);

  const radiusRatioMaxRelError = Math.max(
    Math.abs(circleKa.radiusToSideRatio - INSCRIBED_RADIUS_FACTOR) / INSCRIBED_RADIUS_FACTOR,
    Math.abs(circleKb.radiusToSideRatio - INSCRIBED_RADIUS_FACTOR) / INSCRIBED_RADIUS_FACTOR,
    Math.abs(circleKc.radiusToSideRatio - INSCRIBED_RADIUS_FACTOR) / INSCRIBED_RADIUS_FACTOR
  );

  const circumferenceRatioMaxRelError = Math.max(
    Math.abs(circleKa.circumferenceToSideRatio - INSCRIBED_CIRCUMFERENCE_FACTOR) /
      INSCRIBED_CIRCUMFERENCE_FACTOR,
    Math.abs(circleKb.circumferenceToSideRatio - INSCRIBED_CIRCUMFERENCE_FACTOR) /
      INSCRIBED_CIRCUMFERENCE_FACTOR,
    Math.abs(circleKc.circumferenceToSideRatio - INSCRIBED_CIRCUMFERENCE_FACTOR) /
      INSCRIBED_CIRCUMFERENCE_FACTOR
  );

  return {
    layerStandard: INSCRIBED_CIRCLES_LAYER_STANDARD,
    circleKa,
    circleKb,
    circleKc,
    kRadius: INSCRIBED_RADIUS_FACTOR,
    kCircumference: INSCRIBED_CIRCUMFERENCE_FACTOR,
    kArea: INSCRIBED_AREA_FACTOR,
    fillRatio: INSCRIBED_FILL_RATIO,
    sumRadii,
    radiiLinearExcess,
    sumCircumferences,
    circumferenceLinearExcess,
    sumRadiiSq,
    radiusCSq,
    radiiSqDiff,
    radiiSqRelResidual,
    sumCircumferencesSq,
    circumferenceCSq,
    circumferencesSqDiff,
    circumferencesSqRelResidual,
    sumAreas,
    areaDiff,
    areaAbsResidual,
    areaRelResidual,
    areaShareA,
    areaShareB,
    areaShareSum: areaShareA + areaShareB,
    radiusRatioMaxRelError,
    circumferenceRatioMaxRelError,
  };
}

function evaluateCoreInscribedChecks(
  inscribed: CanonicalInscribedCirclesModel,
  baseModel: CanonicalEquilateralPythagorasModel,
  tolerance: number
): InscribedCircleInvariantCheckResult[] {
  const { circleKa, circleKb, circleKc } = inscribed;
  const { sideA, sideB, angleAlphaRad } = baseModel.triangle;
  const circles = [
    { c: circleKa, tri: baseModel.triangleTa },
    { c: circleKb, tri: baseModel.triangleTb },
    { c: circleKc, tri: baseModel.triangleTc },
  ];

  // IC-01: All three circles have strictly positive finite radius
  const positiveRadiiValid = circles.every(
    ({ c }) => Number.isFinite(c.radius) && c.radius > 0
  );
  const minRadius = Math.min(circleKa.radius, circleKb.radius, circleKc.radius);

  // IC-02: Each circle is tangent to all 3 sides of its equilateral triangle & lies in canonical exterior half-plane
  let maxTangencyRelErr = 0;
  let allProjectionsInside = true;
  for (const { c, tri } of circles) {
    const [v0, v1, v2] = tri.vertices;
    const edges: Array<[CanonicalPoint2D, CanonicalPoint2D]> = [
      [v0, v1],
      [v1, v2],
      [v2, v0],
    ];
    for (const [p1, p2] of edges) {
      const { distance, paramU } = projectPointOntoSegment(c.center, p1, p2);
      const relErr = Math.abs(distance - c.radius) / Math.max(1e-300, c.radius);
      if (relErr > maxTangencyRelErr) maxTangencyRelErr = relErr;
      if (!(paramU > 0 && paramU < 1)) allProjectionsInside = false;
    }
  }
  const canonicalPlacementValid =
    circleKa.center.x < 0 &&
    circleKb.center.y < 0 &&
    sideA * circleKc.center.x + sideB * circleKc.center.y > sideA * sideB;
  const tangencyValid =
    positiveRadiiValid &&
    allProjectionsInside &&
    canonicalPlacementValid &&
    maxTangencyRelErr <= tolerance;

  // IC-03: r_a / a = r_b / b = r_c / c = sqrt(3) / 6
  const ratioSpreadR = Math.max(
    Math.abs(circleKa.radius / sideA - INSCRIBED_RADIUS_FACTOR) / INSCRIBED_RADIUS_FACTOR,
    Math.abs(circleKb.radius / sideB - INSCRIBED_RADIUS_FACTOR) / INSCRIBED_RADIUS_FACTOR,
    Math.abs(circleKc.radius / baseModel.triangle.sideC - INSCRIBED_RADIUS_FACTOR) /
      INSCRIBED_RADIUS_FACTOR,
    Math.abs(circleKa.radius / sideA - circleKb.radius / sideB) / INSCRIBED_RADIUS_FACTOR,
    Math.abs(circleKb.radius / sideB - circleKc.radius / baseModel.triangle.sideC) /
      INSCRIBED_RADIUS_FACTOR
  );

  // IC-04: L_a / a = L_b / b = L_c / c = pi / sqrt(3)
  const ratioSpreadL = Math.max(
    Math.abs(circleKa.circumference / sideA - INSCRIBED_CIRCUMFERENCE_FACTOR) /
      INSCRIBED_CIRCUMFERENCE_FACTOR,
    Math.abs(circleKb.circumference / sideB - INSCRIBED_CIRCUMFERENCE_FACTOR) /
      INSCRIBED_CIRCUMFERENCE_FACTOR,
    Math.abs(
      circleKc.circumference / baseModel.triangle.sideC - INSCRIBED_CIRCUMFERENCE_FACTOR
    ) / INSCRIBED_CIRCUMFERENCE_FACTOR,
    Math.abs(circleKa.circumference / sideA - circleKb.circumference / sideB) /
      INSCRIBED_CIRCUMFERENCE_FACTOR
  );

  // IC-05: r_c^2 = r_a^2 + r_b^2
  const rSqErr =
    Math.abs(circleKa.radius ** 2 + circleKb.radius ** 2 - circleKc.radius ** 2) /
    Math.max(1e-300, circleKc.radius ** 2);

  // IC-06: L_c^2 = L_a^2 + L_b^2
  const lSqErr =
    Math.abs(
      circleKa.circumference ** 2 + circleKb.circumference ** 2 - circleKc.circumference ** 2
    ) / Math.max(1e-300, circleKc.circumference ** 2);

  // IC-07: C_c = C_a + C_b
  const areaSumErr =
    Math.abs(circleKa.area + circleKb.area - circleKc.area) /
    Math.max(1e-300, circleKc.area);

  // IC-08: C_a / C_c = cos^2(alpha)
  const cos2Alpha = Math.cos(angleAlphaRad) ** 2;
  const shareAErr = Math.abs(circleKa.area / Math.max(1e-300, circleKc.area) - cos2Alpha);

  // IC-09: C_b / C_c = sin^2(alpha)
  const sin2Alpha = Math.sin(angleAlphaRad) ** 2;
  const shareBErr = Math.abs(circleKb.area / Math.max(1e-300, circleKc.area) - sin2Alpha);

  return [
    {
      id: 'IC-01',
      name: 'IC-01: Positive inscribed radii (r_a, r_b, r_c > 0)',
      isValid: positiveRadiiValid,
      delta: positiveRadiiValid ? 0 : Math.abs(minRadius),
      tolerance,
      details: `min(r)=${minRadius.toPrecision(4)}`,
    },
    {
      id: 'IC-02',
      name: 'IC-02: Three-side tangency & exterior quadrant placement (K_a, K_b, K_c)',
      isValid: tangencyValid,
      delta: maxTangencyRelErr,
      tolerance,
      details: `maxRelErr=${maxTangencyRelErr.toExponential(2)}`,
    },
    {
      id: 'IC-03',
      name: 'IC-03: Linear radius proportionality (r_a/a = r_b/b = r_c/c = √3/6)',
      isValid: positiveRadiiValid && ratioSpreadR <= tolerance,
      delta: ratioSpreadR,
      tolerance,
      details: `maxRelErr=${ratioSpreadR.toExponential(2)}`,
    },
    {
      id: 'IC-04',
      name: 'IC-04: Linear circumference proportionality (L_a/a = L_b/b = L_c/c = π/√3)',
      isValid: positiveRadiiValid && ratioSpreadL <= tolerance,
      delta: ratioSpreadL,
      tolerance,
      details: `maxRelErr=${ratioSpreadL.toExponential(2)}`,
    },
    {
      id: 'IC-05',
      name: 'IC-05: Pythagorean law for squared radii (r_c² = r_a² + r_b²)',
      isValid: positiveRadiiValid && rSqErr <= tolerance,
      delta: rSqErr,
      tolerance,
      details: `relErr=${rSqErr.toExponential(2)}`,
    },
    {
      id: 'IC-06',
      name: 'IC-06: Pythagorean law for squared circumferences (L_c² = L_a² + L_b²)',
      isValid: positiveRadiiValid && lSqErr <= tolerance,
      delta: lSqErr,
      tolerance,
      details: `relErr=${lSqErr.toExponential(2)}`,
    },
    {
      id: 'IC-07',
      name: 'IC-07: Additive Pythagorean area law (C_c = C_a + C_b)',
      isValid: positiveRadiiValid && areaSumErr <= tolerance,
      delta: areaSumErr,
      tolerance,
      details: `relErr=${areaSumErr.toExponential(2)}`,
    },
    {
      id: 'IC-08',
      name: 'IC-08: Vertical leg circle area share (C_a / C_c = cos²α)',
      isValid: positiveRadiiValid && shareAErr <= tolerance,
      delta: shareAErr,
      tolerance,
      details: `delta=${shareAErr.toExponential(2)}`,
    },
    {
      id: 'IC-09',
      name: 'IC-09: Horizontal leg circle area share (C_b / C_c = sin²α)',
      isValid: positiveRadiiValid && shareBErr <= tolerance,
      delta: shareBErr,
      tolerance,
      details: `delta=${shareBErr.toExponential(2)}`,
    },
  ];
}

/**
 * Validates all 10 inscribed-circle invariants (IC-01 through IC-10),
 * where IC-10 verifies stability under dynamic variations around (a, b).
 */
export function validateInscribedCirclesInvariants(
  inscribed: CanonicalInscribedCirclesModel,
  baseModel: CanonicalEquilateralPythagorasModel,
  tolerance = 1e-10
): InscribedCircleInvariantCheckResult[] {
  const core = evaluateCoreInscribedChecks(inscribed, baseModel, tolerance);

  // IC-10: Stability under dynamic perturbations (swap, scale, isosceles, asymmetric)
  const { sideA: a, sideB: b } = baseModel.triangle;
  const probes: Array<[number, number]> = [
    [b, a],
    [a * 2.5, b * 2.5],
    [Math.max(1e-4, a * 0.35), b * 1.65],
    [a, a],
    [a * 0.1, b * 10],
  ];
  let maxDynamicErr = 0;
  let allDynamicOk = core.every((c) => c.isValid);
  for (const [pa, pb] of probes) {
    const pm = calculateCanonicalEquilateralPythagoras(pa, pb);
    const pi = calculateInscribedCirclesModel(pm);
    const pChecks = evaluateCoreInscribedChecks(pi, pm, tolerance);
    for (const check of pChecks) {
      if (!check.isValid) allDynamicOk = false;
      if (check.delta > maxDynamicErr) maxDynamicErr = check.delta;
    }
  }

  return [
    ...core,
    {
      id: 'IC-10',
      name: 'IC-10: Invariance preserved across dynamic changes of a and b',
      isValid: allDynamicOk && maxDynamicErr <= tolerance,
      delta: maxDynamicErr,
      tolerance,
      details: `maxProbeErr=${maxDynamicErr.toExponential(2)}`,
    },
  ];
}
