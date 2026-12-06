/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import { ArrowLeftRight } from 'lucide-react';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import { formatAdaptiveNumber } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';

interface AreaExplorationPanelProps {
  model: CanonicalEquilateralPythagorasModel;
  onChangeSideB: (val: number, commit?: boolean) => void;
  onSwapLegs: () => void;
  t: Translations;
}

export const AreaExplorationPanel: React.FC<AreaExplorationPanelProps> = ({
  model,
  onChangeSideB,
  onSwapLegs,
  t,
}) => {
  const { triangle, areaShareA, areaShareB, areaRatioAToB } = model;
  const isSymmetric =
    Math.abs(triangle.sideA - triangle.sideB) / Math.max(triangle.sideA, triangle.sideB) < 1e-4;

  // Under OAB canon: alpha = atan2(b, a) -> S_a/S_c = cos^2(alpha) (blue), S_b/S_c = sin^2(alpha) (emerald)
  const chartW = 340;
  const chartH = 140;
  const padL = 32;
  const padR = 12;
  const padT = 14;
  const padB = 24;
  const plotW = chartW - padL - padR;
  const plotH = chartH - padT - padB;

  const toChartX = (deg: number) => padL + (deg / 90) * plotW;
  const toChartY = (share: number) => padT + (1 - share) * plotH;

  let pathShareA = ''; // cos^2(alpha)
  let pathShareB = ''; // sin^2(alpha)
  for (let deg = 0; deg <= 90; deg += 2) {
    const rad = (deg * Math.PI) / 180;
    const c2 = Math.cos(rad) ** 2;
    const s2 = Math.sin(rad) ** 2;
    const x = toChartX(deg).toFixed(1);
    const yA = toChartY(c2).toFixed(1);
    const yB = toChartY(s2).toFixed(1);
    pathShareA += (deg === 0 ? 'M ' : ' L ') + `${x} ${yA}`;
    pathShareB += (deg === 0 ? 'M ' : ' L ') + `${x} ${yB}`;
  }

  const currX = toChartX(triangle.angleAlphaDeg);
  const currYa = toChartY(areaShareA);
  const currYb = toChartY(areaShareB);

  const handleChartClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * chartW;
    const clampedDeg = Math.max(2, Math.min(88, ((relX - padL) / plotW) * 90));
    const rad = (clampedDeg * Math.PI) / 180;
    // Update horizontal leg b = a * tan(alpha), keeping vertical leg a = |OA| fixed
    const nextB = Number((triangle.sideA * Math.tan(rad)).toPrecision(5));
    if (Number.isFinite(nextB) && nextB > 1e-5) {
      onChangeSideB(nextB, true);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.exploration.title}</h3>
          <p className="text-xs text-slate-600 mt-0.5">{t.exploration.subtitle}</p>
        </div>
        <button
          onClick={onSwapLegs}
          className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-600" />
          <span>a ↔ b</span>
        </button>
      </div>

      {/* Normalized Area Shares */}
      <div className="grid grid-cols-3 gap-2 text-xs tabular-nums">
        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
          <div className="text-blue-800 font-medium">{t.exploration.shareTa}</div>
          <div className="font-mono font-bold text-slate-900 text-sm mt-1">
            {(areaShareA * 100).toFixed(2)}%
          </div>
          <div className="font-mono text-[11px] text-slate-500">{areaShareA.toFixed(5)}</div>
        </div>
        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
          <div className="text-emerald-800 font-medium">{t.exploration.shareTb}</div>
          <div className="font-mono font-bold text-slate-900 text-sm mt-1">
            {(areaShareB * 100).toFixed(2)}%
          </div>
          <div className="font-mono text-[11px] text-slate-500">{areaShareB.toFixed(5)}</div>
        </div>
        <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
          <div className="text-slate-700 font-medium">{t.exploration.ratioAreas}</div>
          <div className="font-mono font-bold text-slate-900 text-sm mt-1">
            {formatAdaptiveNumber(areaRatioAToB, 4)}
          </div>
          <div className="font-mono text-[11px] text-slate-500">
            t = b/a = {formatAdaptiveNumber(triangle.shapeRatio, 3)}
          </div>
        </div>
      </div>

      {/* Symmetry vs Asymmetry Indicator */}
      <div className="flex items-center justify-between text-xs px-3 py-2 bg-slate-50 rounded-lg border border-slate-100">
        <span className="text-slate-600">{t.exploration.symmetryState}:</span>
        <span className={`font-semibold ${isSymmetric ? 'text-indigo-800' : 'text-slate-900'}`}>
          {isSymmetric ? t.exploration.symmetricLabel : t.exploration.asymmetricLabel}
        </span>
      </div>

      {/* Interactive SVG Curve: S_a/S_c = cos^2(alpha) (blue) and S_b/S_c = sin^2(alpha) (emerald) */}
      <div className="space-y-1.5 pt-1">
        <div className="text-xs font-semibold text-slate-700">{t.exploration.curveTitle}</div>
        <svg
          viewBox={`0 0 ${chartW} ${chartH}`}
          aria-label={t.exploration.curveTitle}
          className="w-full h-auto bg-slate-50 rounded-lg border border-slate-200 cursor-pointer"
          onClick={handleChartClick}
        >
          {/* Horizontal guides at 0, 0.5, 1 */}
          {[0, 0.5, 1].map((v) => (
            <g key={v}>
              <line
                x1={padL}
                y1={toChartY(v)}
                x2={chartW - padR}
                y2={toChartY(v)}
                stroke="#cbd5e1"
                strokeWidth="0.8"
                strokeDasharray={v === 0.5 ? '3,3' : undefined}
              />
              <text
                x={padL - 5}
                y={toChartY(v) + 3}
                textAnchor="end"
                className="text-[9px] font-mono fill-slate-500"
              >
                {v.toFixed(1)}
              </text>
            </g>
          ))}

          {/* Symmetry marker at alpha = 45 deg */}
          <line
            x1={toChartX(45)}
            y1={padT}
            x2={toChartX(45)}
            y2={chartH - padB}
            stroke="#94a3b8"
            strokeWidth="0.8"
            strokeDasharray="3,3"
          />

          {/* Active alpha vertical line */}
          <line
            x1={currX}
            y1={padT}
            x2={currX}
            y2={chartH - padB}
            stroke="#312e81"
            strokeWidth="1.2"
          />

          {/* Curves */}
          <path d={pathShareA} fill="none" stroke="#2563eb" strokeWidth="2" />
          <path d={pathShareB} fill="none" stroke="#059669" strokeWidth="2" />

          {/* Active points */}
          <circle cx={currX} cy={currYa} r="4" fill="#2563eb" stroke="#fff" strokeWidth="1.5" />
          <circle cx={currX} cy={currYb} r="4" fill="#059669" stroke="#fff" strokeWidth="1.5" />

          {/* X axis angle ticks */}
          {[0, 30, 45, 60, 90].map((deg) => (
            <text
              key={deg}
              x={toChartX(deg)}
              y={chartH - 7}
              textAnchor="middle"
              className="text-[9px] font-mono fill-slate-500"
            >
              {deg}°
            </text>
          ))}
        </svg>
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span className="font-mono">
            <span className="text-blue-700 font-semibold">— S_a/S_c (cos²α)</span> ·{' '}
            <span className="text-emerald-700 font-semibold">— S_b/S_c (sin²α)</span>
          </span>
          <span>{t.exploration.curveClickHint}</span>
        </div>
        <p className="text-xs text-slate-600 pt-1">{t.exploration.curveNote}</p>
      </div>
    </div>
  );
};
