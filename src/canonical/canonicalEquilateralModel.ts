/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import { assertValidCanonicalSides } from '../math/inputValidation.ts';
import {
  CANONICAL_EQUILATERAL_EXTENSION_STANDARD,
  CANONICAL_NOTATION_STANDARD,
} from './semanticContract.ts';
import type {
  AttachedSideId,
  CanonicalEquilateralPythagorasModel,
  CanonicalEquilateralTriangle,
  CanonicalPoint2D,
  CanonicalRightTriangle,
  EquilateralTriangleId,
} from './types.ts';

const RAD2DEG = 180 / Math.PI;
export const SQRT3 = Math.sqrt(3);
export const EQUILATERAL_AREA_FACTOR = SQRT3 / 4; // sqrt(3) / 4
export const EQUILATERAL_ALTITUDE_FACTOR = SQRT3 / 2; // sqrt(3) / 2

function dist(p: CanonicalPoint2D, q: CanonicalPoint2D): number {
  return Math.hypot(p.x - q.x, p.y - q.y);
}

function angleAtVertexDeg(
  vertex: CanonicalPoint2D,
  p1: CanonicalPoint2D,
  p2: CanonicalPoint2D
): number {
  const u1x = p1.x - vertex.x;
  const u1y = p1.y - vertex.y;
  const u2x = p2.x - vertex.x;
  const u2y = p2.y - vertex.y;
  const cross = Math.abs(u1x * u2y - u1y * u2x);
  const dot = u1x * u2x + u1y * u2y;
  return Math.atan2(cross, dot) * RAD2DEG;
}

/**
 * Builds the canonical right triangle OAB strictly matching Pythagoras — Four Circles:
 * - O = (0, 0)       : right angle vertex at origin
 * - A = (0, sideA)   : vertical leg A (length a) strictly on +Oy
 * - B = (sideB, 0)   : horizontal leg B (length b) strictly on +Ox
 */
export function buildCanonicalRightTriangle(
  sideA: number,
  sideB: number
): CanonicalRightTriangle {
  const [validA, validB] = assertValidCanonicalSides(sideA, sideB);
  const sideC = Math.hypot(validA, validB);

  const vertexO: CanonicalPoint2D = { x: 0, y: 0 };
  const vertexA: CanonicalPoint2D = { x: 0, y: validA };
  const vertexB: CanonicalPoint2D = { x: validB, y: 0 };

  // α is the angle at vertex A (between OA = a and AB = c): tan(α) = |OB| / |OA| = b / a
  const angleAlphaRad = Math.atan2(validB, validA);
  // β is the angle at vertex B (between OB = b and AB = c): tan(β) = |OA| / |OB| = a / b
  const angleBetaRad = Math.atan2(validA, validB);
  const angleGammaRad = Math.PI / 2;

  const perimeter = validA + validB + sideC;
  const semiperimeter = perimeter / 2;
  const triangleArea = 0.5 * validA * validB;
  const shapeRatio = validB / validA; // t = b / a = tan(alpha), matching Four Circles

  return {
    vertexO,
    vertexA,
    vertexB,
    sideA: validA,
    sideB: validB,
    sideC,
    legOA: validA,
    legOB: validB,
    angleAlphaRad,
    angleAlphaDeg: angleAlphaRad * RAD2DEG,
    angleBetaRad,
    angleBetaDeg: angleBetaRad * RAD2DEG,
    angleGammaRad,
    angleGammaDeg: 90,
    perimeter,
    semiperimeter,
    triangleArea,
    shapeRatio,
    shapeRatioDefinition: 'sideB / sideA',
    ratioSideAToSideB: validA / validB,
    ratioSideBToSideA: shapeRatio,
  };
}

/**
 * Constructs an exterior equilateral triangle on segment [baseStart, baseEnd]
 * oriented strictly outward (away from `interiorReferenceVertex`).
 */
function buildExteriorEquilateralTriangle(
  id: EquilateralTriangleId,
  attachedSide: AttachedSideId,
  oppositeVertex: 'A' | 'B' | 'O',
  sideLabel: 'a' | 'b' | 'c',
  areaSymbol: 'S_a' | 'S_b' | 'S_c',
  apexLabel: 'E_a' | 'E_b' | 'E_c',
  baseStart: CanonicalPoint2D,
  baseEnd: CanonicalPoint2D,
  interiorReferenceVertex: CanonicalPoint2D,
  sideLength: number
): CanonicalEquilateralTriangle {
  const dx = baseEnd.x - baseStart.x;
  const dy = baseEnd.y - baseStart.y;
  const baseMidpoint: CanonicalPoint2D = {
    x: (baseStart.x + baseEnd.x) / 2,
    y: (baseStart.y + baseEnd.y) / 2,
  };

  // Candidate unit normal (-dy / L, dx / L); flip if pointing toward interiorReferenceVertex
  let nx = -dy / sideLength;
  let ny = dx / sideLength;
  const toRefX = interiorReferenceVertex.x - baseMidpoint.x;
  const toRefY = interiorReferenceVertex.y - baseMidpoint.y;
  if (nx * toRefX + ny * toRefY > 0) {
    nx = -nx;
    ny = -ny;
  }

  const altitude = EQUILATERAL_ALTITUDE_FACTOR * sideLength;
  const exteriorApex: CanonicalPoint2D = {
    x: baseMidpoint.x + altitude * nx,
    y: baseMidpoint.y + altitude * ny,
  };

  const centroid: CanonicalPoint2D = {
    x: (baseStart.x + baseEnd.x + exteriorApex.x) / 3,
    y: (baseStart.y + baseEnd.y + exteriorApex.y) / 3,
  };

  const edgeLengths: [number, number, number] = [
    dist(baseStart, baseEnd),
    dist(baseEnd, exteriorApex),
    dist(exteriorApex, baseStart),
  ];

  const interiorAnglesDeg: [number, number, number] = [
    angleAtVertexDeg(baseStart, baseEnd, exteriorApex),
    angleAtVertexDeg(baseEnd, baseStart, exteriorApex),
    angleAtVertexDeg(exteriorApex, baseStart, baseEnd),
  ];

  return {
    id,
    attachedSide,
    oppositeVertex,
    sideLabel,
    areaSymbol,
    apexLabel,
    baseStart,
    baseEnd,
    exteriorApex,
    vertices: [baseStart, baseEnd, exteriorApex],
    baseMidpoint,
    outwardNormal: { x: nx, y: ny },
    centroid,
    sideLength,
    edgeLengths,
    interiorAnglesDeg,
    altitude,
    perimeter: 3 * sideLength,
    area: EQUILATERAL_AREA_FACTOR * sideLength * sideLength,
  };
}

/**
 * Pure calculation of the Pythagoras — Equilateral Triangles model
 * under the Pythagoras — Four Circles OAB geometric canon:
 * - O = (0, 0), A = (0, a) on +Oy, B = (b, 0) on +Ox
 * - T_a built on vertical leg OA (length a) in Quadrant II: E_a = (-sqrt(3)*a/2, a/2)
 * - T_b built on horizontal leg OB (length b) in Quadrant IV: E_b = (b/2, -sqrt(3)*b/2)
 * - T_c built on hypotenuse AB (length c) in Quadrant I exterior: E_c = ((b+sqrt(3)*a)/2, (a+sqrt(3)*b)/2)
 */
export function calculateCanonicalEquilateralPythagoras(
  sideA: number,
  sideB: number
): CanonicalEquilateralPythagorasModel {
  const triangle = buildCanonicalRightTriangle(sideA, sideB);
  const { vertexO, vertexA, vertexB, sideA: a, sideB: b, sideC: c } = triangle;

  // 1. Exterior equilateral triangle T_a on vertical leg OA (a, along +Oy), facing away from B -> Quadrant II
  const triangleTa = buildExteriorEquilateralTriangle(
    'Ta',
    'sideA',
    'B',
    'a',
    'S_a',
    'E_a',
    vertexO,
    vertexA,
    vertexB,
    a
  );

  // 2. Exterior equilateral triangle T_b on horizontal leg OB (b, along +Ox), facing away from A -> Quadrant IV
  const triangleTb = buildExteriorEquilateralTriangle(
    'Tb',
    'sideB',
    'A',
    'b',
    'S_b',
    'E_b',
    vertexO,
    vertexB,
    vertexA,
    b
  );

  // 3. Exterior equilateral triangle T_c on hypotenuse AB (c), facing away from O -> Quadrant I exterior
  const triangleTc = buildExteriorEquilateralTriangle(
    'Tc',
    'sideC',
    'O',
    'c',
    'S_c',
    'E_c',
    vertexA,
    vertexB,
    vertexO,
    c
  );

  const areaSa = triangleTa.area;
  const areaSb = triangleTb.area;
  const areaSc = triangleTc.area;
  const areaSumLegs = areaSa + areaSb;
  const pythagoreanAreaDiff = areaSumLegs - areaSc;
  const pythagoreanAreaAbsResidual = Math.abs(pythagoreanAreaDiff);
  const pythagoreanAreaRelResidual = pythagoreanAreaAbsResidual / areaSc;

  const areaShareA = areaSa / areaSc;
  const areaShareB = areaSb / areaSc;

  return {
    notationStandard: CANONICAL_NOTATION_STANDARD,
    extensionStandard: CANONICAL_EQUILATERAL_EXTENSION_STANDARD,
    triangle,
    triangleTa,
    triangleTb,
    triangleTc,
    areaSa,
    areaSb,
    areaSc,
    areaSumLegs,
    pythagoreanAreaDiff,
    pythagoreanAreaAbsResidual,
    pythagoreanAreaRelResidual,
    areaShareA,
    areaShareB,
    areaShareSum: areaShareA + areaShareB,
    areaRatioAToB: areaSa / areaSb,
    totalConstructedArea: triangle.triangleArea + areaSa + areaSb + areaSc,
  };
}
