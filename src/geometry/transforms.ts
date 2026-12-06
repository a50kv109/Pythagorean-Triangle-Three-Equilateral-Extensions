/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import type { CanonicalEquilateralPythagorasModel, CanonicalPoint2D } from '../canonical/types.ts';

export interface ViewportTransform {
  origin: CanonicalPoint2D;
  scale: number;
}

export interface BoundingBox2D {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

export const MIN_VIEWPORT_SCALE = 1e-4;
export const MAX_VIEWPORT_SCALE = 1e6;

/**
 * Transforms Cartesian mathematical coordinates to SVG screen coordinates.
 * Screen Y axis points downward, opposite to mathematical +Y.
 */
export function toScreen(
  p: CanonicalPoint2D,
  origin: CanonicalPoint2D,
  scale: number
): CanonicalPoint2D {
  return {
    x: origin.x + p.x * scale,
    y: origin.y - p.y * scale,
  };
}

/**
 * Transforms SVG screen coordinates back to Cartesian mathematical coordinates.
 */
export function toMath(
  screenP: CanonicalPoint2D,
  origin: CanonicalPoint2D,
  scale: number
): CanonicalPoint2D {
  return {
    x: (screenP.x - origin.x) / scale,
    y: (origin.y - screenP.y) / scale,
  };
}

/**
 * Computes exact mathematical bounding box encompassing the right triangle OAB
 * and all three exterior equilateral triangles Ta, Tb, Tc.
 */
export function computeModelBoundingBox(
  model: CanonicalEquilateralPythagorasModel,
  paddingFraction = 0.18
): BoundingBox2D {
  const { triangle, triangleTa, triangleTb, triangleTc } = model;
  const pts: CanonicalPoint2D[] = [
    triangle.vertexO,
    triangle.vertexA,
    triangle.vertexB,
    triangleTa.exteriorApex,
    triangleTb.exteriorApex,
    triangleTc.exteriorApex,
  ];

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const p of pts) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }

  const span = Math.max(maxX - minX, maxY - minY, 1e-9);
  const pad = span * paddingFraction;

  return {
    minX: minX - pad,
    maxX: maxX + pad,
    minY: minY - pad,
    maxY: maxY + pad,
  };
}

/**
 * Fits the complete geometric bounding box into a viewport of (width x height) pixels.
 */
export function computeFitViewport(
  model: CanonicalEquilateralPythagorasModel,
  width: number,
  height: number,
  fillRatio = 0.78
): ViewportTransform {
  const safeW = Math.max(100, width);
  const safeH = Math.max(100, height);
  const box = computeModelBoundingBox(model, 0.18);
  const mathW = Math.max(1e-12, box.maxX - box.minX);
  const mathH = Math.max(1e-12, box.maxY - box.minY);

  const fitScaleX = (safeW * fillRatio) / mathW;
  const fitScaleY = (safeH * fillRatio) / mathH;
  const scale = Math.min(MAX_VIEWPORT_SCALE, Math.max(MIN_VIEWPORT_SCALE, Math.min(fitScaleX, fitScaleY)));

  const centerMathX = (box.minX + box.maxX) / 2;
  const centerMathY = (box.minY + box.maxY) / 2;

  return {
    scale,
    origin: {
      x: safeW / 2 - centerMathX * scale,
      y: safeH / 2 + centerMathY * scale,
    },
  };
}

/**
 * Preserves the mathematical point currently at the viewport center when the container resizes.
 */
export function preserveCenterOnResize(
  prevOrigin: CanonicalPoint2D,
  scale: number,
  prevWidth: number,
  prevHeight: number,
  newWidth: number,
  newHeight: number
): CanonicalPoint2D {
  if (prevWidth <= 0 || prevHeight <= 0) {
    return prevOrigin;
  }
  const centerMath = toMath({ x: prevWidth / 2, y: prevHeight / 2 }, prevOrigin, scale);
  return {
    x: newWidth / 2 - centerMath.x * scale,
    y: newHeight / 2 + centerMath.y * scale,
  };
}

/**
 * Computes an adaptive grid step following the 1-2-5 x 10^k progression,
 * respecting density limits so grid lines never crowd at any zoom level.
 */
export function computeAdaptiveGridStep(
  scale: number,
  width: number,
  height: number,
  manualGridStep: number | null = null,
  minPixelsPerUnit = 36,
  maxLinesPerAxis = 90
): { unit: number; displayedUnit: number; densitySkip: number; stepPx: number } {
  const safeScale = Math.max(scale, 1e-12);
  let unit: number;

  if (manualGridStep !== null && Number.isFinite(manualGridStep) && manualGridStep > 0) {
    unit = manualGridStep;
  } else {
    const target = minPixelsPerUnit / safeScale;
    const power = 10 ** Math.floor(Math.log10(target));
    const candidates = [1, 2, 5, 10].map((m) => m * power);
    unit = candidates.find((step) => step * safeScale >= minPixelsPerUnit) ?? 10 * power;
  }

  const maxSpan = Math.max(width, height, 100);
  const densitySkip = Math.max(
    1,
    Math.ceil(maxSpan / Math.max(unit * safeScale, 1e-12) / maxLinesPerAxis)
  );
  const displayedUnit = unit * densitySkip;
  const stepPx = displayedUnit * safeScale;

  return { unit, displayedUnit, densitySkip, stepPx };
}

/**
 * Formats numbers cleanly across micro (1e-4) and macro (1e4) scales.
 */
export function formatAdaptiveNumber(value: number, sigDigits = 4): string {
  if (!Number.isFinite(value)) return '—';
  if (Math.abs(value) === 0) return '0';
  const abs = Math.abs(value);
  if (abs >= 1e5 || abs < 1e-3) {
    return value.toExponential(Math.max(1, sigDigits - 1));
  }
  if (abs >= 100) {
    return Number(value.toFixed(2)).toString();
  }
  if (abs >= 1) {
    return Number(value.toFixed(3)).toString();
  }
  return Number(value.toPrecision(sigDigits)).toString();
}

export function formatPoint(p: CanonicalPoint2D, digits = 3): string {
  return `(${formatAdaptiveNumber(p.x, digits)}, ${formatAdaptiveNumber(p.y, digits)})`;
}
