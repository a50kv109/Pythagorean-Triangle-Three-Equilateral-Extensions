/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import type { Translations } from '../../i18n/translations.ts';
import { MathFormula } from '../common/MathFormula.tsx';

interface PythagorasTheoremPanelProps {
  model: CanonicalEquilateralPythagorasModel;
  precision: number;
  t: Translations;
}

function formatWithFixedPrecision(value: number, precision: number): string {
  if (!Number.isFinite(value)) return '—';
  if (value === 0) return (0).toFixed(Math.min(precision, 12));
  const abs = Math.abs(value);
  if (abs < 1e-4 || abs >= 1e7) {
    return value.toExponential(Math.max(2, Math.min(precision, 14)));
  }
  return value.toFixed(Math.min(precision, 15));
}

export const PythagorasTheoremPanel: React.FC<PythagorasTheoremPanelProps> = ({
  model,
  precision,
  t,
}) => {
  const {
    areaSa,
    areaSb,
    areaSumLegs,
    areaSc,
    pythagoreanAreaDiff,
    pythagoreanAreaRelResidual,
  } = model;

  const isAdditiveVerified = pythagoreanAreaRelResidual < 1e-10;
  const maxBar = Math.max(areaSc, areaSumLegs, 1e-30);
  const pctA = (areaSa / maxBar) * 100;
  const pctB = (areaSb / maxBar) * 100;
  const pctC = (areaSc / maxBar) * 100;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.theorem.title}</h3>
          <p className="text-xs text-slate-600 mt-0.5">{t.theorem.subtitle}</p>
        </div>
        <span
          className={`text-xs font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 ${
            isAdditiveVerified ? 'text-emerald-700' : 'text-rose-700'
          }`}
        >
          {isAdditiveVerified ? (
            <CheckCircle2 className="w-3.5 h-3.5" />
          ) : (
            <AlertTriangle className="w-3.5 h-3.5" />
          )}
          {isAdditiveVerified ? t.theorem.invariantHolds : t.theorem.invariantAlert}
        </span>
      </div>

      {/* Five key metrics required by specification */}
      <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-xs">
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-blue-800 font-medium">{t.theorem.areaTa}</span>
          <span className="font-mono font-bold text-blue-800 tabular-nums">
            {formatWithFixedPrecision(areaSa, precision)}
          </span>
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-emerald-800 font-medium">{t.theorem.areaTb}</span>
          <span className="font-mono font-bold text-emerald-800 tabular-nums">
            {formatWithFixedPrecision(areaSb, precision)}
          </span>
        </div>
        <div className="flex items-center justify-between px-3 py-2 bg-slate-50/70">
          <span className="text-slate-900 font-semibold">{t.theorem.areaSum}</span>
          <span className="font-mono font-bold text-slate-900 tabular-nums">
            {formatWithFixedPrecision(areaSumLegs, precision)}
          </span>
        </div>
        <div className="flex items-center justify-between px-3 py-2 bg-amber-50/40">
          <span className="text-amber-900 font-semibold">{t.theorem.areaTc}</span>
          <span className="font-mono font-bold text-amber-900 tabular-nums">
            {formatWithFixedPrecision(areaSc, precision)}
          </span>
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-slate-700">{t.theorem.diffLabel}</span>
          <span className="font-mono font-semibold text-slate-900 tabular-nums">
            {pythagoreanAreaDiff === 0
              ? '0'
              : pythagoreanAreaDiff.toExponential(Math.min(precision, 6))}
          </span>
        </div>
        <div className="flex items-center justify-between px-3 py-2">
          <span className="text-slate-500">{t.theorem.relErrorLabel}</span>
          <span className="font-mono text-slate-700 tabular-nums">
            {pythagoreanAreaRelResidual === 0
              ? '0'
              : pythagoreanAreaRelResidual.toExponential(2)}
          </span>
        </div>
      </div>

      {/* Visual proportional area comparison bars */}
      <div className="space-y-2.5 pt-1">
        <div className="text-xs font-semibold text-slate-700">
          {t.theorem.visualComparison}
        </div>
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-600 mb-1 tabular-nums">
              <span>S_a + S_b</span>
              <span>
                {(model.areaShareA * 100).toFixed(1)}% + {(model.areaShareB * 100).toFixed(1)}% = 100%
              </span>
            </div>
            <div className="h-5 w-full bg-slate-100 rounded-md overflow-hidden flex border border-slate-200">
              <div
                style={{ width: `${pctA}%` }}
                className="h-full bg-blue-600 transition-all duration-150 flex items-center justify-center text-[10px] font-mono font-bold text-white overflow-hidden"
                title={`S_a = ${areaSa}`}
              >
                {pctA > 14 ? 'S_a' : ''}
              </div>
              <div
                style={{ width: `${pctB}%` }}
                className="h-full bg-emerald-600 transition-all duration-150 flex items-center justify-center text-[10px] font-mono font-bold text-white overflow-hidden"
                title={`S_b = ${areaSb}`}
              >
                {pctB > 14 ? 'S_b' : ''}
              </div>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-600 mb-1 tabular-nums">
              <span>S_c</span>
              <span>100.0%</span>
            </div>
            <div className="h-5 w-full bg-slate-100 rounded-md overflow-hidden flex border border-slate-200">
              <div
                style={{ width: `${pctC}%` }}
                className="h-full bg-amber-600 transition-all duration-150 flex items-center justify-center text-[10px] font-mono font-bold text-white"
                title={`S_c = ${areaSc}`}
              >
                S_c
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytical Derivation */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <div className="text-xs font-semibold text-slate-700">
          {t.theorem.derivationTitle}
        </div>
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-100 space-y-1.5 text-xs overflow-x-auto">
          <div>
            <MathFormula
              tex={`S_a = \\frac{\\sqrt{3}}{4}a^2, \\quad S_b = \\frac{\\sqrt{3}}{4}b^2, \\quad S_c = \\frac{\\sqrt{3}}{4}c^2`}
            />
          </div>
          <div>
            <MathFormula
              tex={`S_a + S_b = \\frac{\\sqrt{3}}{4}(a^2 + b^2) = \\frac{\\sqrt{3}}{4}c^2 = S_c`}
            />
          </div>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">{t.theorem.lawNote}</p>
      </div>
    </div>
  );
};
