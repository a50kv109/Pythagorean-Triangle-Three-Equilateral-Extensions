/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import {
  calculateCanonicalEquilateralPythagoras,
  EQUILATERAL_AREA_FACTOR,
  SQRT3,
} from './canonicalEquilateralModel.ts';
import {
  CANONICAL_EQUILATERAL_EXTENSION_STANDARD,
  CANONICAL_NOTATION_CORRESPONDENCE_TABLE,
  CANONICAL_NOTATION_STANDARD,
  OPPOSITE_SIDE_SHADOW_STANDARD,
} from './semanticContract.ts';
import type {
  CanonicalEquilateralPythagorasModel,
  NotationCorrespondenceEntry,
} from './types.ts';

/**
 * Input conforming to the GitHub Canon shadow stand (CANONICAL_OPPOSITE_SIDE_V1):
 * - vertexC = (0, 0)
 * - vertexA = (0, shadowSideB) along +Oy
 * - vertexB = (shadowSideA, 0) along +Ox
 *
 * Bidirectional Vertex-Preserving Semantic Bridge with the primary
 * Pythagoras — Four Circles OAB geometric canon (PYTHAGORAS_FOUR_CIRCLES_OAB_V1):
 * - Primary O = (0, 0)     <-> Shadow C = (0, 0)
 * - Primary A = (0, a)     <-> Shadow A = (0, shadowSideB)  => a = shadowSideB
 * - Primary B = (b, 0)     <-> Shadow B = (shadowSideA, 0)  => b = shadowSideA
 * - Primary alpha, beta    === Shadow alpha, beta
 * - Primary T_a (on OA)    <-> Shadow T_b (on AC)
 * - Primary T_b (on OB)    <-> Shadow T_a (on BC)
 * - Primary T_c (on AB)    <-> Shadow T_c (on AB)
 */
export interface OppositeSideShadowInput {
  shadowSideA: number; // |BC| on +Ox === primary sideB (|OB|)
  shadowSideB: number; // |AC| on +Oy === primary sideA (|OA|)
}

export interface CanonicalNotationAdapterReport {
  orientationMode: 'vertex_preserving';
  primaryStandard: typeof CANONICAL_NOTATION_STANDARD;
  shadowStandard: typeof OPPOSITE_SIDE_SHADOW_STANDARD;
  extensionStandard: typeof CANONICAL_EQUILATERAL_EXTENSION_STANDARD;
  primarySideA: number;
  primarySideB: number;
  correspondenceTable: readonly NotationCorrespondenceEntry[];
  vertexMatchDelta: number;
  angleMatchDeltaDeg: number;
  roundTripDelta: number;
  areaMatchDelta: number;
  apexMatchDelta: number;
  shapeRatioDelta: number;
  passed: boolean;
}

export function fromOppositeSideShadow(
  input: OppositeSideShadowInput
): CanonicalEquilateralPythagorasModel {
  return calculateCanonicalEquilateralPythagoras(input.shadowSideB, input.shadowSideA);
}

export function toOppositeSideShadow(
  model: CanonicalEquilateralPythagorasModel
): OppositeSideShadowInput {
  return {
    shadowSideA: model.triangle.sideB,
    shadowSideB: model.triangle.sideA,
  };
}

export function verifyCanonicalAdapterMapping(
  input: OppositeSideShadowInput,
  tolerance = 1e-12
): {
  model: CanonicalEquilateralPythagorasModel;
  report: CanonicalNotationAdapterReport;
} {
  const model = fromOppositeSideShadow(input);
  const scaleRef = Math.max(input.shadowSideA, input.shadowSideB, 1e-300);

  const expectedO = { x: 0, y: 0 };
  const expectedA = { x: 0, y: input.shadowSideB };
  const expectedB = { x: input.shadowSideA, y: 0 };

  const distO = Math.hypot(
    model.triangle.vertexO.x - expectedO.x,
    model.triangle.vertexO.y - expectedO.y
  );
  const distA = Math.hypot(
    model.triangle.vertexA.x - expectedA.x,
    model.triangle.vertexA.y - expectedA.y
  );
  const distB = Math.hypot(
    model.triangle.vertexB.x - expectedB.x,
    model.triangle.vertexB.y - expectedB.y
  );
  const vertexMatchDelta = Math.max(distO, distA, distB) / scaleRef;

  const expectedAlphaDeg = (Math.atan2(input.shadowSideA, input.shadowSideB) * 180) / Math.PI;
  const expectedBetaDeg = (Math.atan2(input.shadowSideB, input.shadowSideA) * 180) / Math.PI;
  const angleMatchDeltaDeg = Math.max(
    Math.abs(model.triangle.angleAlphaDeg - expectedAlphaDeg),
    Math.abs(model.triangle.angleBetaDeg - expectedBetaDeg)
  );

  // Bidirectional round-trip: shadow -> primary -> shadow
  const roundTripShadow = toOppositeSideShadow(model);
  const roundTripDelta =
    Math.max(
      Math.abs(roundTripShadow.shadowSideA - input.shadowSideA),
      Math.abs(roundTripShadow.shadowSideB - input.shadowSideB)
    ) / scaleRef;

  // Area & symbol consistency: primary S_a maps to shadow S_b (on AC = OA), primary S_b maps to shadow S_a (on BC = OB)
  const shadowC = Math.hypot(input.shadowSideA, input.shadowSideB);
  const shadowAreaA = EQUILATERAL_AREA_FACTOR * input.shadowSideA * input.shadowSideA; // on +Ox
  const shadowAreaB = EQUILATERAL_AREA_FACTOR * input.shadowSideB * input.shadowSideB; // on +Oy
  const shadowAreaC = EQUILATERAL_AREA_FACTOR * shadowC * shadowC;
  const areaMatchDelta = Math.max(
    Math.abs(model.areaSa - shadowAreaB) / Math.max(1e-300, shadowAreaB),
    Math.abs(model.areaSb - shadowAreaA) / Math.max(1e-300, shadowAreaA),
    Math.abs(model.areaSc - shadowAreaC) / Math.max(1e-300, shadowAreaC)
  );

  // Physical exterior apex preservation across the swap
  const shadowApexOnY = { x: -(SQRT3 * input.shadowSideB) / 2, y: input.shadowSideB / 2 };
  const shadowApexOnX = { x: input.shadowSideA / 2, y: -(SQRT3 * input.shadowSideA) / 2 };
  const shadowApexOnHyp = {
    x: (input.shadowSideA + SQRT3 * input.shadowSideB) / 2,
    y: (input.shadowSideB + SQRT3 * input.shadowSideA) / 2,
  };
  const apexMatchDelta = Math.max(
    Math.hypot(
      model.triangleTa.exteriorApex.x - shadowApexOnY.x,
      model.triangleTa.exteriorApex.y - shadowApexOnY.y
    ) / Math.max(1e-300, input.shadowSideB),
    Math.hypot(
      model.triangleTb.exteriorApex.x - shadowApexOnX.x,
      model.triangleTb.exteriorApex.y - shadowApexOnX.y
    ) / Math.max(1e-300, input.shadowSideA),
    Math.hypot(
      model.triangleTc.exteriorApex.x - shadowApexOnHyp.x,
      model.triangleTc.exteriorApex.y - shadowApexOnHyp.y
    ) / Math.max(1e-300, shadowC)
  );

  // Shape ratio preservation: primary b/a === shadow shadowSideA/shadowSideB === tan(alpha)
  const expectedShapeRatio = input.shadowSideA / input.shadowSideB;
  const shapeRatioDelta =
    Math.abs(model.triangle.shapeRatio - expectedShapeRatio) /
    Math.max(1e-300, expectedShapeRatio);

  const halfPlanesOk =
    model.triangleTa.exteriorApex.x < 0 &&
    model.triangleTb.exteriorApex.y < 0 &&
    model.triangle.sideA * model.triangleTc.exteriorApex.x +
      model.triangle.sideB * model.triangleTc.exteriorApex.y >
      model.triangle.sideA * model.triangle.sideB;

  const passed =
    halfPlanesOk &&
    vertexMatchDelta <= tolerance &&
    angleMatchDeltaDeg <= tolerance * 180 &&
    roundTripDelta <= tolerance &&
    areaMatchDelta <= tolerance &&
    apexMatchDelta <= tolerance &&
    shapeRatioDelta <= tolerance;

  return {
    model,
    report: {
      orientationMode: 'vertex_preserving',
      primaryStandard: CANONICAL_NOTATION_STANDARD,
      shadowStandard: OPPOSITE_SIDE_SHADOW_STANDARD,
      extensionStandard: CANONICAL_EQUILATERAL_EXTENSION_STANDARD,
      primarySideA: model.triangle.sideA,
      primarySideB: model.triangle.sideB,
      correspondenceTable: CANONICAL_NOTATION_CORRESPONDENCE_TABLE,
      vertexMatchDelta,
      angleMatchDeltaDeg,
      roundTripDelta,
      areaMatchDelta,
      apexMatchDelta,
      shapeRatioDelta,
      passed,
    },
  };
}

/**
 * Verifies primary -> shadow -> primary round-trip starting from OAB legs (sideA, sideB).
 */
export function verifyOppositeSideRoundTrip(
  sideA: number,
  sideB: number,
  tolerance = 1e-12
): {
  primary: CanonicalEquilateralPythagorasModel;
  shadow: OppositeSideShadowInput;
  restored: CanonicalEquilateralPythagorasModel;
  report: CanonicalNotationAdapterReport;
} {
  const primary = calculateCanonicalEquilateralPythagoras(sideA, sideB);
  const shadow = toOppositeSideShadow(primary);
  const { model: restored, report } = verifyCanonicalAdapterMapping(shadow, tolerance);
  return { primary, shadow, restored, report };
}
