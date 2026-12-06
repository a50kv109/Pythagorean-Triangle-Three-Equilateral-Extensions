/**
 * @license
 * SPDX-License-Identifier: MIT
 */

export class InvalidTriangleInputError extends RangeError {
  readonly paramName: 'sideA' | 'sideB';
  readonly value: number;

  constructor(paramName: 'sideA' | 'sideB', value: number) {
    super(
      `Invalid canonical side "${paramName}": expected a finite positive number (> 0), received ${String(value)}.`
    );
    this.name = 'InvalidTriangleInputError';
    this.paramName = paramName;
    this.value = value;
  }
}

export function assertValidCanonicalSide(value: number, paramName: 'sideA' | 'sideB'): number {
  if (typeof value !== 'number' || !Number.isFinite(value) || value <= 0) {
    throw new InvalidTriangleInputError(paramName, value);
  }
  return value;
}

export function assertValidCanonicalSides(sideA: number, sideB: number): [number, number] {
  return [assertValidCanonicalSide(sideA, 'sideA'), assertValidCanonicalSide(sideB, 'sideB')];
}

export function sanitizePositiveSide(value: number, min = 1e-6, max = 1e6): number {
  if (!Number.isFinite(value) || value <= 0) return min;
  return Math.min(max, Math.max(min, value));
}

export type PracticalDomainLevel =
  | 'IN_LEVEL_1_VISUAL'
  | 'IN_LEVEL_2_RESEARCH'
  | 'OUT_OF_PRACTICAL_DOMAIN';

export function classifyPracticalDomain(sideA: number, sideB: number): PracticalDomainLevel {
  assertValidCanonicalSides(sideA, sideB);
  const rho = sideA / sideB;
  if (
    sideA >= 0.5 &&
    sideA <= 15 &&
    sideB >= 0.5 &&
    sideB <= 15 &&
    rho >= 1 / 24 &&
    rho <= 24
  ) {
    return 'IN_LEVEL_1_VISUAL';
  }
  if (
    sideA >= 0.001 &&
    sideA <= 200 &&
    sideB >= 0.001 &&
    sideB <= 200 &&
    rho >= 0.01 &&
    rho <= 100
  ) {
    return 'IN_LEVEL_2_RESEARCH';
  }
  return 'OUT_OF_PRACTICAL_DOMAIN';
}
