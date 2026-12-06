/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import { EQUILATERAL_AREA_FACTOR } from './canonicalEquilateralModel.ts';
import type {
  CanonicalEquilateralPythagorasModel,
  CanonicalEquilateralTriangle,
  CanonicalInvariantCheckResult,
} from './types.ts';

function checkEquilateralSideError(tri: CanonicalEquilateralTriangle): number {
  const [e0, e1, e2] = tri.edgeLengths;
  const maxErr = Math.max(
    Math.abs(e0 - tri.sideLength),
    Math.abs(e1 - tri.sideLength),
    Math.abs(e2 - tri.sideLength)
  );
  return maxErr / Math.max(1e-300, tri.sideLength);
}

function checkEquilateralAngleError(tri: CanonicalEquilateralTriangle): number {
  return Math.max(
    Math.abs(tri.interiorAnglesDeg[0] - 60),
    Math.abs(tri.interiorAnglesDeg[1] - 60),
    Math.abs(tri.interiorAnglesDeg[2] - 60)
  );
}

/**
 * Validates all 9 mathematical, orientation, boundary-incidence, and geometric invariants
 * under the Pythagoras — Four Circles OAB geometric canon (PYTHAGORAS_FOUR_CIRCLES_OAB_V1).
 */
export function validateCanonicalEquilateralInvariants(
  model: CanonicalEquilateralPythagorasModel,
  tolerance = 1e-10
): CanonicalInvariantCheckResult[] {
  const { triangle, triangleTa, triangleTb, triangleTc } = model;
  const { vertexO, vertexA, vertexB, sideA, sideB, sideC } = triangle;

  // 1. Canonical OAB axis orientation & strict non-degeneracy:
  //    a > 0, b > 0 finite; O=(0,0), A=(0,a) on +Oy, B=(b,0) on +Ox, legOA=a, legOB=b
  const isNonDegenerate =
    Number.isFinite(sideA) &&
    Number.isFinite(sideB) &&
    Number.isFinite(sideC) &&
    sideA > 0 &&
    sideB > 0 &&
    sideC > 0;
  const scaleRef = Math.max(Math.abs(sideA), Math.abs(sideB), 1e-300);
  const orientationDelta =
    Math.max(
      Math.hypot(vertexO.x, vertexO.y),
      Math.abs(vertexA.x),
      Math.abs(vertexA.y - sideA),
      Math.abs(vertexB.x - sideB),
      Math.abs(vertexB.y),
      Math.abs(triangle.legOA - sideA),
      Math.abs(triangle.legOB - sideB)
    ) / scaleRef;
  const orientationValid =
    isNonDegenerate && vertexA.y > 0 && vertexB.x > 0 && orientationDelta <= tolerance;

  // 2. Right-triangle orthogonality & Pythagorean edge lengths
  const vecOAx = vertexA.x - vertexO.x;
  const vecOAy = vertexA.y - vertexO.y;
  const vecOBx = vertexB.x - vertexO.x;
  const vecOBy = vertexB.y - vertexO.y;
  const dotOA_OB =
    Math.abs(vecOAx * vecOBx + vecOAy * vecOBy) / Math.max(1e-300, sideA * sideB);
  const hypRelErr = Math.abs(sideC - Math.hypot(sideA, sideB)) / Math.max(1e-300, sideC);
  const angleSumErr = Math.abs(triangle.angleAlphaDeg + triangle.angleBetaDeg - 90);
  const ratioRelErr =
    Math.abs(triangle.shapeRatio - sideB / Math.max(1e-300, sideA)) /
    Math.max(1e-300, sideB / Math.max(1e-300, sideA));
  const rightTriDelta = Math.max(dotOA_OB, hypRelErr, angleSumErr / 90, ratioRelErr);

  // 3. Boundary side incidence:
  //    Each equilateral triangle's base endpoints and midpoint belong strictly to its attached side:
  //    - T_a on OA: baseStart=O=(0,0), baseEnd=A=(0,a), midpoint=(0, a/2)
  //    - T_b on OB: baseStart=O=(0,0), baseEnd=B=(b,0), midpoint=(b/2, 0)
  //    - T_c on AB: baseStart=A=(0,a), baseEnd=B=(b,0), midpoint=(b/2, a/2), a*x + b*y = a*b
  const taBaseErr = Math.max(
    Math.hypot(triangleTa.baseStart.x - vertexO.x, triangleTa.baseStart.y - vertexO.y),
    Math.hypot(triangleTa.baseEnd.x - vertexA.x, triangleTa.baseEnd.y - vertexA.y),
    Math.hypot(triangleTa.vertices[0].x - triangleTa.baseStart.x, triangleTa.vertices[0].y - triangleTa.baseStart.y),
    Math.hypot(triangleTa.vertices[1].x - triangleTa.baseEnd.x, triangleTa.vertices[1].y - triangleTa.baseEnd.y),
    Math.abs(triangleTa.baseMidpoint.x),
    Math.abs(triangleTa.baseMidpoint.y - sideA / 2)
  );
  const tbBaseErr = Math.max(
    Math.hypot(triangleTb.baseStart.x - vertexO.x, triangleTb.baseStart.y - vertexO.y),
    Math.hypot(triangleTb.baseEnd.x - vertexB.x, triangleTb.baseEnd.y - vertexB.y),
    Math.hypot(triangleTb.vertices[0].x - triangleTb.baseStart.x, triangleTb.vertices[0].y - triangleTb.baseStart.y),
    Math.hypot(triangleTb.vertices[1].x - triangleTb.baseEnd.x, triangleTb.vertices[1].y - triangleTb.baseEnd.y),
    Math.abs(triangleTb.baseMidpoint.x - sideB / 2),
    Math.abs(triangleTb.baseMidpoint.y)
  );
  const tcBaseErr = Math.max(
    Math.hypot(triangleTc.baseStart.x - vertexA.x, triangleTc.baseStart.y - vertexA.y),
    Math.hypot(triangleTc.baseEnd.x - vertexB.x, triangleTc.baseEnd.y - vertexB.y),
    Math.hypot(triangleTc.vertices[0].x - triangleTc.baseStart.x, triangleTc.vertices[0].y - triangleTc.baseStart.y),
    Math.hypot(triangleTc.vertices[1].x - triangleTc.baseEnd.x, triangleTc.vertices[1].y - triangleTc.baseEnd.y),
    Math.hypot(triangleTc.baseMidpoint.x - sideB / 2, triangleTc.baseMidpoint.y - sideA / 2)
  );
  const abScale = Math.max(1e-300, sideA * sideB);
  const tcLineErr = Math.max(
    Math.abs(sideA * triangleTc.baseStart.x + sideB * triangleTc.baseStart.y - sideA * sideB) / abScale,
    Math.abs(sideA * triangleTc.baseEnd.x + sideB * triangleTc.baseEnd.y - sideA * sideB) / abScale,
    Math.abs(sideA * triangleTc.baseMidpoint.x + sideB * triangleTc.baseMidpoint.y - sideA * sideB) / abScale
  );
  const taOnSegment =
    triangleTa.baseStart.y >= 0 &&
    triangleTa.baseEnd.y <= sideA + tolerance * scaleRef &&
    triangleTa.baseMidpoint.y >= 0 &&
    triangleTa.baseMidpoint.y <= sideA + tolerance * scaleRef;
  const tbOnSegment =
    triangleTb.baseStart.x >= 0 &&
    triangleTb.baseEnd.x <= sideB + tolerance * scaleRef &&
    triangleTb.baseMidpoint.x >= 0 &&
    triangleTb.baseMidpoint.x <= sideB + tolerance * scaleRef;
  const tcOnSegment =
    triangleTc.baseMidpoint.x >= 0 &&
    triangleTc.baseMidpoint.x <= sideB + tolerance * scaleRef &&
    triangleTc.baseMidpoint.y >= 0 &&
    triangleTc.baseMidpoint.y <= sideA + tolerance * scaleRef;
  const boundaryDelta = Math.max(taBaseErr / scaleRef, tbBaseErr / scaleRef, tcBaseErr / scaleRef, tcLineErr);
  const boundaryValid =
    isNonDegenerate && taOnSegment && tbOnSegment && tcOnSegment && boundaryDelta <= tolerance;

  // 4. Equilateral side equality across Ta, Tb, Tc
  const sideEqDelta = Math.max(
    checkEquilateralSideError(triangleTa),
    checkEquilateralSideError(triangleTb),
    checkEquilateralSideError(triangleTc)
  );

  // 5. Equilateral 60-degree interior angles
  const angle60Delta = Math.max(
    checkEquilateralAngleError(triangleTa),
    checkEquilateralAngleError(triangleTb),
    checkEquilateralAngleError(triangleTc)
  );

  // 6. Strict exterior non-overlapping placement & analytical apex coordinates under OAB canon:
  //    - T_a apex E_a = (-sqrt(3)*a/2, a/2) strictly satisfies x < 0 (Quadrant II)
  //    - T_b apex E_b = (b/2, -sqrt(3)*b/2) strictly satisfies y < 0 (Quadrant IV)
  //    - T_c apex E_c = ((b+sqrt(3)*a)/2, (a+sqrt(3)*b)/2) strictly satisfies a*x + b*y > a*b
  const sqrt3 = Math.sqrt(3);
  const isTaExterior = triangleTa.exteriorApex.x < 0;
  const isTbExterior = triangleTb.exteriorApex.y < 0;
  const hypHalfPlaneValue =
    sideA * triangleTc.exteriorApex.x +
    sideB * triangleTc.exteriorApex.y -
    sideA * sideB;
  const expectedHypHalfPlane = (sqrt3 / 2) * sideC * sideC;
  const halfPlaneRelErr =
    Math.abs(hypHalfPlaneValue - expectedHypHalfPlane) /
    Math.max(1e-300, expectedHypHalfPlane);
  const expEaX = -(sqrt3 * sideA) / 2;
  const expEaY = sideA / 2;
  const expEbX = sideB / 2;
  const expEbY = -(sqrt3 * sideB) / 2;
  const expEcX = (sideB + sqrt3 * sideA) / 2;
  const expEcY = (sideA + sqrt3 * sideB) / 2;
  const apexCoordRelErr = Math.max(
    Math.hypot(triangleTa.exteriorApex.x - expEaX, triangleTa.exteriorApex.y - expEaY) /
      Math.max(1e-300, sideA),
    Math.hypot(triangleTb.exteriorApex.x - expEbX, triangleTb.exteriorApex.y - expEbY) /
      Math.max(1e-300, sideB),
    Math.hypot(triangleTc.exteriorApex.x - expEcX, triangleTc.exteriorApex.y - expEcY) /
      Math.max(1e-300, sideC)
  );
  const exteriorDelta = Math.max(halfPlaneRelErr, apexCoordRelErr);
  const exteriorValid =
    isNonDegenerate &&
    isTaExterior &&
    isTbExterior &&
    hypHalfPlaneValue > 0 &&
    exteriorDelta <= tolerance;

  // 7. Equilateral area formula S_x = (sqrt(3)/4) * x^2
  const expSa = EQUILATERAL_AREA_FACTOR * sideA * sideA;
  const expSb = EQUILATERAL_AREA_FACTOR * sideB * sideB;
  const expSc = EQUILATERAL_AREA_FACTOR * sideC * sideC;
  const areaFormulaDelta = Math.max(
    Math.abs(model.areaSa - expSa) / Math.max(1e-300, expSa),
    Math.abs(model.areaSb - expSb) / Math.max(1e-300, expSb),
    Math.abs(model.areaSc - expSc) / Math.max(1e-300, expSc)
  );

  // 8. Central Pythagorean additive area law: S_c = S_a + S_b
  const pythAreaRelDelta = model.pythagoreanAreaRelResidual;

  // 9. Normalized area shares sum to 1 and match cos^2(alpha)=sin^2(beta), sin^2(alpha)=cos^2(beta)
  //    Because OA = a = c*cos(alpha) = c*sin(beta) and OB = b = c*sin(alpha) = c*cos(beta)
  const cosAlpha = Math.cos(triangle.angleAlphaRad);
  const sinAlpha = Math.sin(triangle.angleAlphaRad);
  const cosBeta = Math.cos(triangle.angleBetaRad);
  const sinBeta = Math.sin(triangle.angleBetaRad);
  const shareDelta = Math.max(
    Math.abs(model.areaShareSum - 1),
    Math.abs(model.areaShareA - cosAlpha * cosAlpha),
    Math.abs(model.areaShareB - sinAlpha * sinAlpha),
    Math.abs(model.areaShareA - sinBeta * sinBeta),
    Math.abs(model.areaShareB - cosBeta * cosBeta)
  );

  return [
    {
      id: 'canon_oab_axis_orientation',
      name: 'Four Circles Canon Orientation (a > 0, b > 0; O=(0,0), A=(0,a) on +Y, B=(b,0) on +X)',
      isValid: orientationValid,
      delta: orientationDelta,
      tolerance,
      details: `relErr=${orientationDelta.toExponential(2)}`,
    },
    {
      id: 'right_triangle_orthogonality',
      name: 'Right Triangle Orthogonality (∠O = 90°, c² = a² + b², t = b/a)',
      isValid: isNonDegenerate && rightTriDelta <= tolerance,
      delta: rightTriDelta,
      tolerance,
      details: `relErr=${rightTriDelta.toExponential(2)}`,
    },
    {
      id: 'boundary_side_incidence',
      name: 'Boundary Side Incidence (T_a ∈ OA, T_b ∈ OB, T_c ∈ AB)',
      isValid: boundaryValid,
      delta: boundaryDelta,
      tolerance,
      details: `relErr=${boundaryDelta.toExponential(2)}`,
    },
    {
      id: 'equilateral_side_equality',
      name: 'Equilateral Side Equality (T_a, T_b, T_c)',
      isValid: isNonDegenerate && sideEqDelta <= tolerance,
      delta: sideEqDelta,
      tolerance,
      details: `maxRelSideErr=${sideEqDelta.toExponential(2)}`,
    },
    {
      id: 'equilateral_angles_60',
      name: 'Equilateral Interior Angles (all 9 angles = 60°)',
      isValid: isNonDegenerate && angle60Delta <= tolerance * 180,
      delta: angle60Delta,
      tolerance: tolerance * 180,
      details: `maxDegErr=${angle60Delta.toExponential(2)}°`,
    },
    {
      id: 'exterior_non_overlapping',
      name: 'Strict Exterior Half-Planes (E_a.x < 0, E_b.y < 0, a·E_c.x + b·E_c.y > a·b)',
      isValid: exteriorValid,
      delta: exteriorDelta,
      tolerance,
      details: `relErr=${exteriorDelta.toExponential(2)}`,
    },
    {
      id: 'equilateral_area_formula',
      name: 'Equilateral Area Formula S = (√3/4)·x²',
      isValid: isNonDegenerate && areaFormulaDelta <= tolerance,
      delta: areaFormulaDelta,
      tolerance,
      details: `maxRelErr=${areaFormulaDelta.toExponential(2)}`,
    },
    {
      id: 'pythagorean_additive_area_law',
      name: 'Pythagorean Additive Area Law: S_c = S_a + S_b',
      isValid: isNonDegenerate && pythAreaRelDelta <= tolerance,
      delta: pythAreaRelDelta,
      tolerance,
      details: `relResidual=${pythAreaRelDelta.toExponential(2)}`,
    },
    {
      id: 'area_shares_unity',
      name: 'Normalized Area Shares: S_a/S_c (cos²α) + S_b/S_c (sin²α) = 1',
      isValid: isNonDegenerate && shareDelta <= tolerance,
      delta: shareDelta,
      tolerance,
      details: `maxDelta=${shareDelta.toExponential(2)}`,
    },
  ];
}
