/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import type {
  CanonicalEquilateralExtensionStandard,
  CanonicalNotationStandard,
  NotationCorrespondenceEntry,
  OppositeSideShadowStandard,
} from './types.ts';

export const CANONICAL_NOTATION_STANDARD: CanonicalNotationStandard =
  'PYTHAGORAS_FOUR_CIRCLES_OAB_V1';
export const OPPOSITE_SIDE_SHADOW_STANDARD: OppositeSideShadowStandard =
  'CANONICAL_OPPOSITE_SIDE_V1';
export const CANONICAL_EQUILATERAL_EXTENSION_STANDARD: CanonicalEquilateralExtensionStandard =
  'CANONICAL_EQUILATERAL_EXTENSION_V1';

/**
 * Semantic contract strictly aligned with the live Pythagoras — Four Circles stand:
 * - O = (0, 0) right-angle vertex at coordinate origin
 * - A = (0, a) on positive Y-axis (+Oy), leg OA has length a
 * - B = (b, 0) on positive X-axis (+Ox), leg OB has length b
 * - Hypotenuse AB has length c = sqrt(a^2 + b^2)
 */
export const CANONICAL_EQUILATERAL_SEMANTIC_CONTRACT = {
  baseStandard: CANONICAL_NOTATION_STANDARD,
  extensionStandard: CANONICAL_EQUILATERAL_EXTENSION_STANDARD,
  vertexPlacement: {
    vertexO: { coords: '(0, 0)', role: 'Right angle vertex (∠AOB = 90°) at origin' },
    vertexA: { coords: '(0, a)', role: 'Upper vertex on +Oy (angle α = atan2(b, a))' },
    vertexB: { coords: '(b, 0)', role: 'Right vertex on +Ox (angle β = atan2(a, b))' },
  },
  axisCanonRule: {
    sideA: 'Leg OA strictly along +Oy: O=(0,0) -> A=(0,a), length a = |OA|',
    sideB: 'Leg OB strictly along +Ox: O=(0,0) -> B=(b,0), length b = |OB|',
    sideC: 'Hypotenuse AB connecting A=(0,a) and B=(b,0), length c = sqrt(a² + b²)',
  },
  nonDegeneracy: {
    condition: 'a > 0, b > 0 (strictly finite positive real numbers)',
    rule: 'Non-degenerate right triangle △OAB requires finite sideA > 0 and sideB > 0; zero, negative, NaN, or infinite values are rejected.',
  },
  equilateralExtension: {
    triangleTa:
      'Exterior equilateral triangle T_a (△OAE_a) on vertical leg OA (a, +Oy), Quadrant II (E_a.x < 0), area S_a = (√3/4)·a²',
    triangleTb:
      'Exterior equilateral triangle T_b (△OBE_b) on horizontal leg OB (b, +Ox), Quadrant IV (E_b.y < 0), area S_b = (√3/4)·b²',
    triangleTc:
      'Exterior equilateral triangle T_c (△ABE_c) on hypotenuse AB (c), Quadrant I exterior (a·E_c.x + b·E_c.y > a·b), area S_c = (√3/4)·c²',
  },
  strictExteriorApexConditions: {
    apexEa: 'E_a = (-√3·a/2, a/2) strictly satisfies x < 0 (exterior to △OAB where x ≥ 0)',
    apexEb: 'E_b = (b/2, -√3·b/2) strictly satisfies y < 0 (exterior to △OAB where y ≥ 0)',
    apexEc: 'E_c = ((b + √3·a)/2, (a + √3·b)/2) strictly satisfies a·x + b·y > a·b (exact excess (√3/2)·c² > 0)',
  },
  boundaryIncidence: {
    sideOA: 'T_a base vertices coincide with O=(0,0) and A=(0,a); midpoint (0, a/2) ∈ OA (x = 0, 0 ≤ y ≤ a)',
    sideOB: 'T_b base vertices coincide with O=(0,0) and B=(b,0); midpoint (b/2, 0) ∈ OB (y = 0, 0 ≤ x ≤ b)',
    sideAB: 'T_c base vertices coincide with A=(0,a) and B=(b,0); midpoint (b/2, a/2) ∈ AB (a·x + b·y = a·b)',
  },
  additiveAreaInvariant: {
    lawName: 'Pythagorean Additive Area Law for Equilateral Triangles',
    formula: 'S_c = S_a + S_b',
    explicitDisclaimer:
      'Additive area dependency quadratic in side lengths (S_x = (√3/4)·x²), NOT linear proportionality.',
  },
} as const;

export const CANONICAL_NOTATION_CORRESPONDENCE_TABLE: readonly NotationCorrespondenceEntry[] = [
  {
    canonicalId: 'triangle.vertexO',
    symbol: 'O',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.O = (0, 0)',
    oppositeSideShadowMapping: 'O = (0, 0) <-> shadow vertexC = (0, 0)',
    definition: 'Right-angle vertex at coordinate origin (0, 0), γ = 90°',
  },
  {
    canonicalId: 'triangle.vertexA',
    symbol: 'A',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.A = (0, a)',
    oppositeSideShadowMapping: 'A = (0, a) <-> shadow vertexA = (0, shadow.sideB)',
    definition: 'Upper acute vertex strictly on +Oy with interior angle α',
  },
  {
    canonicalId: 'triangle.vertexB',
    symbol: 'B',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.B = (b, 0)',
    oppositeSideShadowMapping: 'B = (b, 0) <-> shadow vertexB = (shadow.sideA, 0)',
    definition: 'Right acute vertex strictly on +Ox with interior angle β',
  },
  {
    canonicalId: 'triangle.sideA',
    symbol: 'a = |OA|',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.a (vertical leg OA, blue)',
    oppositeSideShadowMapping: 'sideA (|OA|) <-> shadow.sideB (|AC|)',
    definition: 'Vertical leg A strictly on +Oy (opposite vertex B)',
  },
  {
    canonicalId: 'triangle.sideB',
    symbol: 'b = |OB|',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.b (horizontal leg OB, emerald)',
    oppositeSideShadowMapping: 'sideB (|OB|) <-> shadow.sideA (|BC|)',
    definition: 'Horizontal leg B strictly on +Ox (opposite vertex A)',
  },
  {
    canonicalId: 'triangle.sideC',
    symbol: 'c = |AB|',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.c = sqrt(a² + b²)',
    oppositeSideShadowMapping: 'sideC <-> shadow.sideC',
    definition: 'Hypotenuse opposite right angle O (γ = 90°)',
  },
  {
    canonicalId: 'triangle.angleAlphaDeg',
    symbol: 'α = ∠OAB',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.alphaDeg = atan2(b, a)',
    oppositeSideShadowMapping: 'angleAlphaDeg === shadow.angleAlphaDeg',
    definition: 'Interior acute angle at vertex A; tan(α) = b / a',
  },
  {
    canonicalId: 'triangle.angleBetaDeg',
    symbol: 'β = ∠OBA',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 'triangle.betaDeg = atan2(a, b)',
    oppositeSideShadowMapping: 'angleBetaDeg === shadow.angleBetaDeg',
    definition: 'Interior acute angle at vertex B; tan(β) = a / b',
  },
  {
    canonicalId: 'triangle.shapeRatio',
    symbol: 't = b / a',
    baseStandard: 'PYTHAGORAS_FOUR_CIRCLES_OAB_V1',
    fourCirclesCanonEquivalent: 't = b / a = tan(α)',
    oppositeSideShadowMapping: 'b / a === shadow.shapeRatio (shadow.sideA / shadow.sideB)',
    definition: 'Dimensionless shape ratio |OB| / |OA| = tan(α)',
  },
  {
    canonicalId: 'triangleTa',
    symbol: 'T_a (△OAE_a)',
    baseStandard: 'CANONICAL_EQUILATERAL_EXTENSION_V1',
    fourCirclesCanonEquivalent: 'On OA in Quadrant II (same side as Q_a / K_a, blue)',
    oppositeSideShadowMapping: 'T_a (on OA) <-> shadow T_b (on AC)',
    definition: 'Exterior equilateral triangle on vertical leg OA (+Oy), E_a = (-√3·a/2, a/2)',
  },
  {
    canonicalId: 'triangleTb',
    symbol: 'T_b (△OBE_b)',
    baseStandard: 'CANONICAL_EQUILATERAL_EXTENSION_V1',
    fourCirclesCanonEquivalent: 'On OB in Quadrant IV (same side as Q_b / K_b, emerald)',
    oppositeSideShadowMapping: 'T_b (on OB) <-> shadow T_a (on BC)',
    definition: 'Exterior equilateral triangle on horizontal leg OB (+Ox), E_b = (b/2, -√3·b/2)',
  },
  {
    canonicalId: 'triangleTc',
    symbol: 'T_c (△ABE_c)',
    baseStandard: 'CANONICAL_EQUILATERAL_EXTENSION_V1',
    fourCirclesCanonEquivalent: 'On AB in Quadrant I (same side as Q_c / K_c)',
    oppositeSideShadowMapping: 'T_c <-> shadow T_c',
    definition: 'Exterior equilateral triangle on hypotenuse AB, E_c = ((b+√3·a)/2, (a+√3·b)/2)',
  },
  {
    canonicalId: 'areaSa / areaSb / areaSc',
    symbol: 'S_a, S_b, S_c',
    baseStandard: 'CANONICAL_EQUILATERAL_EXTENSION_V1',
    fourCirclesCanonEquivalent: 'Analogous to K_a, K_b, K_c areas (factor √3/4 instead of π/4)',
    oppositeSideShadowMapping: 'S_a = (√3/4)·a², S_b = (√3/4)·b², S_c = (√3/4)·c²',
    definition: 'Areas satisfying S_c = S_a + S_b; S_a/S_c = cos²α, S_b/S_c = sin²α',
  },
];
