/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import type { CanonicalPoint2D } from '../../canonical/types.ts';
import { computeAdaptiveGridStep, formatAdaptiveNumber } from '../../geometry/transforms.ts';

interface CoordinateGridProps {
  width: number;
  height: number;
  origin: CanonicalPoint2D;
  scale: number;
  gridStep?: number | null;
  showGrid?: boolean;
  showAxes?: boolean;
}

export const CoordinateGrid: React.FC<CoordinateGridProps> = ({
  width,
  height,
  origin,
  scale,
  gridStep = null,
  showGrid = true,
  showAxes = true,
}) => {
  const { displayedUnit, stepPx } = computeAdaptiveGridStep(
    scale,
    width,
    height,
    gridStep,
    36,
    90
  );

  const lines: React.ReactNode[] = [];
  const labels: React.ReactNode[] = [];

  if (showGrid && stepPx > 0) {
    // Vertical grid lines aligned cleanly to mathematical integer multiples of displayedUnit
    const minMathX = -origin.x / scale;
    const maxMathX = (width - origin.x) / scale;
    const startIdxX = Math.floor(minMathX / displayedUnit);
    const endIdxX = Math.ceil(maxMathX / displayedUnit);

    for (let idx = startIdxX; idx <= endIdxX; idx++) {
      const mathX = idx * displayedUnit;
      const screenX = origin.x + mathX * scale;
      if (screenX < -1 || screenX > width + 1) continue;
      const isAxis = idx === 0;
      lines.push(
        <line
          key={`v-${idx}`}
          x1={screenX}
          y1={0}
          x2={screenX}
          y2={height}
          stroke={isAxis ? '#94a3b8' : '#e2e8f0'}
          strokeWidth={isAxis ? 1.4 : 0.75}
          strokeDasharray={isAxis ? undefined : '2,2'}
        />
      );
      if (!isAxis) {
        const labelY = Math.min(height - 10, Math.max(16, origin.y + 14));
        const collidesWithOriginLabel =
          showAxes && idx < 0 && origin.x - screenX < 58 && Math.abs(labelY - (origin.y + 15)) < 14;
        if (!collidesWithOriginLabel) {
          labels.push(
            <text
              key={`lx-${idx}`}
              x={screenX}
              y={labelY}
              textAnchor="middle"
              stroke="#f8fafc"
              strokeWidth="3"
              style={{ paintOrder: 'stroke' }}
              className="text-[10px] font-mono fill-slate-400 select-none pointer-events-none"
            >
              {formatAdaptiveNumber(mathX, 3)}
            </text>
          );
        }
      }
    }

    // Horizontal grid lines aligned to mathematical integer multiples of displayedUnit
    const minMathY = (origin.y - height) / scale;
    const maxMathY = origin.y / scale;
    const startIdxY = Math.floor(minMathY / displayedUnit);
    const endIdxY = Math.ceil(maxMathY / displayedUnit);

    for (let idx = startIdxY; idx <= endIdxY; idx++) {
      const mathY = idx * displayedUnit;
      const screenY = origin.y - mathY * scale;
      if (screenY < -1 || screenY > height + 1) continue;
      const isAxis = idx === 0;
      lines.push(
        <line
          key={`h-${idx}`}
          x1={0}
          y1={screenY}
          x2={width}
          y2={screenY}
          stroke={isAxis ? '#94a3b8' : '#e2e8f0'}
          strokeWidth={isAxis ? 1.4 : 0.75}
          strokeDasharray={isAxis ? undefined : '2,2'}
        />
      );
      if (!isAxis) {
        const labelX = Math.max(28, Math.min(width - 10, origin.x - 8));
        const collidesWithOriginLabel =
          showAxes && idx < 0 && screenY - origin.y < 24 && Math.abs(labelX - (origin.x - 8)) < 14;
        if (!collidesWithOriginLabel) {
          labels.push(
            <text
              key={`ly-${idx}`}
              x={labelX}
              y={screenY + 3}
              textAnchor="end"
              stroke="#f8fafc"
              strokeWidth="3"
              style={{ paintOrder: 'stroke' }}
              className="text-[10px] font-mono fill-slate-400 select-none pointer-events-none"
            >
              {formatAdaptiveNumber(mathY, 3)}
            </text>
          );
        }
      }
    }
  }

  return (
    <g className="coordinate-grid" data-grid-step={displayedUnit}>
      {lines}
      {showAxes && (
        <>
          <line
            x1={0}
            y1={origin.y}
            x2={width}
            y2={origin.y}
            stroke="#64748b"
            strokeWidth={1.35}
          />
          <line
            x1={origin.x}
            y1={0}
            x2={origin.x}
            y2={height}
            stroke="#64748b"
            strokeWidth={1.35}
          />
          {/* Origin label O(0,0) anchored cleanly in Quadrant III matching Pythagoras — Four Circles */}
          <text
            x={origin.x - 8}
            y={origin.y + 15}
            textAnchor="end"
            stroke="#f8fafc"
            strokeWidth="3.5"
            style={{ paintOrder: 'stroke' }}
            className="text-xs font-mono font-semibold fill-slate-700 select-none pointer-events-none"
          >
            O (0,0)
          </text>
          <text
            x={width - 18}
            y={Math.min(height - 10, Math.max(16, origin.y - 8))}
            textAnchor="end"
            className="text-[11px] font-mono font-bold fill-slate-500 select-none pointer-events-none"
          >
            +X
          </text>
          <text
            x={Math.max(16, Math.min(width - 28, origin.x + 8))}
            y={18}
            className="text-[11px] font-mono font-bold fill-slate-500 select-none pointer-events-none"
          >
            +Y
          </text>
        </>
      )}
      {labels}
    </g>
  );
};
