/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import assert from 'node:assert/strict';
import { calculateCanonicalEquilateralPythagoras } from '../canonical/index.ts';
import {
  computeAdaptiveGridStep,
  computeFitViewport,
  computeModelBoundingBox,
  preserveCenterOnResize,
  toMath,
  toScreen,
} from '../geometry/transforms.ts';

// 1. Roundtrip coordinate accuracy across extreme scales [1e-4, 1e5]
const origin = { x: 420, y: 310 };
const pts = [
  { x: 0, y: 0 },
  { x: 3, y: 4 },
  { x: -3.4641, y: 2 },
  { x: 0.0015, y: -0.002598 },
  { x: 100, y: 50 },
];

for (const zoom of [0.001, 0.1, 1, 45, 5000, 80000]) {
  for (const p of pts) {
    const scr = toScreen(p, origin, zoom);
    const back = toMath(scr, origin, zoom);
    assert.ok(Math.abs(back.x - p.x) < 1e-9, `Roundtrip X failed at zoom=${zoom}`);
    assert.ok(Math.abs(back.y - p.y) < 1e-9, `Roundtrip Y failed at zoom=${zoom}`);
  }
}

// 2. Bounding box & fit viewport across micro and macro configurations
for (const [a, b] of [
  [3, 4],
  [0.003, 0.004],
  [100, 1],
  [1, 10],
]) {
  const model = calculateCanonicalEquilateralPythagoras(a, b);
  const snapshotBefore = JSON.stringify(model);
  const box = computeModelBoundingBox(model);
  assert.ok(box.minX < model.triangleTa.exteriorApex.x);
  assert.ok(box.minY < model.triangleTb.exteriorApex.y);
  assert.ok(box.maxX > Math.max(model.triangle.sideB, model.triangleTc.exteriorApex.x));
  assert.ok(box.maxY > Math.max(model.triangle.sideA, model.triangleTc.exteriorApex.y));

  const fit = computeFitViewport(model, 1000, 700);
  // Every vertex of every triangle must map inside [0, 1000] x [0, 700]
  const allPts = [
    ...model.triangleTa.vertices,
    ...model.triangleTb.vertices,
    ...model.triangleTc.vertices,
  ];
  for (const pt of allPts) {
    const s = toScreen(pt, fit.origin, fit.scale);
    assert.ok(s.x >= 0 && s.x <= 1000, `(${a},${b}) point out of horizontal viewport: ${s.x}`);
    assert.ok(s.y >= 0 && s.y <= 700, `(${a},${b}) point out of vertical viewport: ${s.y}`);
  }

  // Viewport calculations must never mutate math model
  assert.equal(JSON.stringify(model), snapshotBefore);
}

// 3. Center preservation on window resize
{
  const prevOrigin = { x: 480, y: 360 };
  const scale = 35;
  const centerBefore = toMath({ x: 500, y: 350 }, prevOrigin, scale);
  const nextOrigin = preserveCenterOnResize(prevOrigin, scale, 1000, 700, 1440, 900);
  const centerAfter = toMath({ x: 720, y: 450 }, nextOrigin, scale);
  assert.ok(Math.abs(centerAfter.x - centerBefore.x) < 1e-12);
  assert.ok(Math.abs(centerAfter.y - centerBefore.y) < 1e-12);
}

// 4. Adaptive 1-2-5 x 10^k grid step & density cap
for (const scale of [0.5, 4, 35, 500, 50000]) {
  const g = computeAdaptiveGridStep(scale, 1200, 800, null);
  const mantissa = Number((g.unit / 10 ** Math.floor(Math.log10(g.unit))).toPrecision(6));
  assert.ok([1, 2, 5, 10].includes(mantissa), `Grid step ${g.unit} does not follow 1-2-5 x 10^k (mantissa=${mantissa})`);
  assert.ok(1200 / g.stepPx <= 91, `Grid line density exceeded cap at scale=${scale}`);
}

console.log('[PASS] Adaptive coordinates, center-preserving resize, and 1-2-5 x 10^k grid verified.');
