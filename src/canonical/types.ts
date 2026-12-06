/**
 * @license
 * SPDX-License-Identifier: MIT
 */

export type CanonicalNotationStandard = 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1';
export type OppositeSideShadowStandard = 'CANONICAL_OPPOSITE_SIDE_V1';
export type CanonicalEquilateralExtensionStandard = 'CANONICAL_EQUILATERAL_EXTENSION_V1';

export interface CanonicalPoint2D {
  x: number;
  y: number;
}

export type CanonicalShapeRatioDefinition = 'sideB / sideA';

/**
 * Right Triangle OAB aligned strictly with the Pythagoras — Four Circles geometric canon:
 * - vertexO = (0, 0) : right angle gamma = angle AOB = 90 deg at origin
 * - vertexA = (0, sideA) strictly on +Oy : acute angle alpha = atan2(sideB, sideA)
 * - vertexB = (sideB, 0) strictly on +Ox : acute angle beta  = atan2(sideA, sideB)
 * - sideA = |OA| vertical leg A along +Oy
 * - sideB = |OB| horizontal leg B along +Ox
 * - sideC = |AB| = sqrt(sideA^2 + sideB^2) hypotenuse opposite right angle O
 */
export interface CanonicalRightTriangle {
  vertexO: CanonicalPoint2D;
  vertexA: CanonicalPoint2D;
  vertexB: CanonicalPoint2D;
  sideA: number;
  sideB: number;
  sideC: number;
  /** Explicit axis-aligned leg aliases matching Pythagoras — Four Circles */
  legOA: number; // |OA| along +Oy === sideA
  legOB: number; // |OB| along +Ox === sideB
  angleAlphaRad: number; // interior angle at A = atan2(b, a)
  angleAlphaDeg: number;
  angleBetaRad: number; // interior angle at B = atan2(a, b)
  angleBetaDeg: number;
  angleGammaRad: number; // pi / 2 at O
  angleGammaDeg: number; // 90
  perimeter: number;
  semiperimeter: number;
  triangleArea: number;
  /** Spectral shape parameter t = b / a = |OB| / |OA| = tan(alpha) */
  shapeRatio: number;
  shapeRatioDefinition: CanonicalShapeRatioDefinition;
  ratioSideAToSideB: number; // a / b = tan(beta) = cot(alpha)
  ratioSideBToSideA: number; // b / a = tan(alpha) = cot(beta)
}

export type EquilateralTriangleId = 'Ta' | 'Tb' | 'Tc';
export type AttachedSideId = 'sideA' | 'sideB' | 'sideC';

/**
 * Exterior equilateral triangle constructed on one side of right triangle OAB.
 * Vertices: [baseStart, baseEnd, exteriorApex].
 */
export interface CanonicalEquilateralTriangle {
  id: EquilateralTriangleId;
  attachedSide: AttachedSideId;
  oppositeVertex: 'A' | 'B' | 'O';
  sideLabel: 'a' | 'b' | 'c';
  areaSymbol: 'S_a' | 'S_b' | 'S_c';
  apexLabel: 'E_a' | 'E_b' | 'E_c';
  baseStart: CanonicalPoint2D;
  baseEnd: CanonicalPoint2D;
  exteriorApex: CanonicalPoint2D;
  vertices: [CanonicalPoint2D, CanonicalPoint2D, CanonicalPoint2D];
  baseMidpoint: CanonicalPoint2D;
  outwardNormal: CanonicalPoint2D;
  centroid: CanonicalPoint2D;
  sideLength: number;
  edgeLengths: [number, number, number];
  interiorAnglesDeg: [number, number, number];
  altitude: number;
  perimeter: number;
  area: number; // (sqrt(3) / 4) * sideLength^2
}

/**
 * Complete mathematical model for Pythagoras — Equilateral Triangles,
 * strictly conforming to the Pythagoras — Four Circles OAB geometric canon.
 */
export interface CanonicalEquilateralPythagorasModel {
  notationStandard: CanonicalNotationStandard;
  extensionStandard: CanonicalEquilateralExtensionStandard;
  triangle: CanonicalRightTriangle;
  triangleTa: CanonicalEquilateralTriangle; // on vertical leg OA (sideA, +Oy), Quadrant II
  triangleTb: CanonicalEquilateralTriangle; // on horizontal leg OB (sideB, +Ox), Quadrant IV
  triangleTc: CanonicalEquilateralTriangle; // on hypotenuse AB (sideC), Quadrant I exterior
  // Main additive Pythagorean area law: S_c = S_a + S_b
  areaSa: number;
  areaSb: number;
  areaSc: number;
  areaSumLegs: number; // S_a + S_b
  pythagoreanAreaDiff: number; // (S_a + S_b) - S_c
  pythagoreanAreaAbsResidual: number; // |(S_a + S_b) - S_c|
  pythagoreanAreaRelResidual: number; // |(S_a + S_b) - S_c| / S_c
  // Normalized dimensionless shares (invariant under uniform scaling lambda)
  areaShareA: number; // S_a / S_c = a^2 / c^2 = cos^2(alpha) = sin^2(beta)
  areaShareB: number; // S_b / S_c = b^2 / c^2 = sin^2(alpha) = cos^2(beta)
  areaShareSum: number; // S_a / S_c + S_b / S_c = 1
  areaRatioAToB: number; // S_a / S_b = (a / b)^2 = cot^2(alpha) = tan^2(beta)
  totalConstructedArea: number; // S_OAB + S_a + S_b + S_c
}

export type CanonicalEquilateralInvariantId =
  | 'canon_oab_axis_orientation'
  | 'right_triangle_orthogonality'
  | 'boundary_side_incidence'
  | 'equilateral_side_equality'
  | 'equilateral_angles_60'
  | 'exterior_non_overlapping'
  | 'equilateral_area_formula'
  | 'pythagorean_additive_area_law'
  | 'area_shares_unity';

export interface CanonicalInvariantCheckResult {
  id: CanonicalEquilateralInvariantId;
  name: string;
  isValid: boolean;
  delta: number;
  tolerance: number;
  details: string;
}

export interface NotationCorrespondenceEntry {
  canonicalId: string;
  symbol: string;
  baseStandard: CanonicalNotationStandard | CanonicalEquilateralExtensionStandard;
  fourCirclesCanonEquivalent: string;
  oppositeSideShadowMapping: string;
  definition: string;
}
