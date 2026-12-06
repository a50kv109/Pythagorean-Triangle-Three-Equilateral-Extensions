/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Eye,
  EyeOff,
} from 'lucide-react';
import type { CanonicalInscribedCirclesModel } from '../../canonical/inscribedCirclesModel.ts';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import { formatAdaptiveNumber } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import { MathFormula } from '../common/MathFormula.tsx';

interface InscribedCirclesPanelProps {
  model: CanonicalEquilateralPythagorasModel;
  inscribed: CanonicalInscribedCirclesModel;
  precision: number;
  showLayer: boolean;
  onToggleLayer: () => void;
  t: Translations;
}

function fmt(value: number, precision: number): string {
  if (!Number.isFinite(value)) return '—';
  if (value === 0) return (0).toFixed(Math.min(precision, 6));
  const abs = Math.abs(value);
  if (abs < 1e-4 || abs >= 1e7) {
    return value.toExponential(Math.max(2, Math.min(precision, 12)));
  }
  return value.toFixed(Math.min(precision, 12));
}

export const InscribedCirclesPanel: React.FC<InscribedCirclesPanelProps> = ({
  model,
  inscribed,
  precision,
  showLayer,
  onToggleLayer,
  t,
}) => {
  const ic = t.inscribedCircles;
  const { circleKa, circleKb, circleKc } = inscribed;
  const { angleAlphaRad } = model.triangle;
  const cos2Alpha = Math.cos(angleAlphaRad) ** 2;
  const sin2Alpha = Math.sin(angleAlphaRad) ** 2;

  const [openProofs, setOpenProofs] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: true,
  });

  const tol = 1e-10;
  const radiiPropOk = inscribed.radiusRatioMaxRelError <= tol;
  const lengthsPropOk = inscribed.circumferenceRatioMaxRelError <= tol;
  const areasPythOk = inscribed.areaRelResidual <= tol;

  const maxAreaBar = Math.max(circleKc.area, inscribed.sumAreas, 1e-30);
  const pctCa = (circleKa.area / maxAreaBar) * 100;
  const pctCb = (circleKb.area / maxAreaBar) * 100;

  const maxLinBar = Math.max(inscribed.sumRadii, circleKc.radius, 1e-30);
  const pctRa = (circleKa.radius / maxLinBar) * 100;
  const pctRb = (circleKb.radius / maxLinBar) * 100;
  const pctRc = (circleKc.radius / maxLinBar) * 100;

  const paramRows = [
    { label: ic.rowRadiusKa, formula: '√3·a / 6', value: circleKa.radius, color: 'text-blue-800' },
    { label: ic.rowRadiusKb, formula: '√3·b / 6', value: circleKb.radius, color: 'text-emerald-800' },
    { label: ic.rowRadiusKc, formula: '√3·c / 6', value: circleKc.radius, color: 'text-amber-800' },
    { label: ic.rowLengthKa, formula: 'π·a / √3', value: circleKa.circumference, color: 'text-blue-800' },
    { label: ic.rowLengthKb, formula: 'π·b / √3', value: circleKb.circumference, color: 'text-emerald-800' },
    { label: ic.rowLengthKc, formula: 'π·c / √3', value: circleKc.circumference, color: 'text-amber-800' },
    { label: ic.rowAreaKa, formula: 'π·a² / 12', value: circleKa.area, color: 'text-blue-800' },
    { label: ic.rowAreaKb, formula: 'π·b² / 12', value: circleKb.area, color: 'text-emerald-800' },
    { label: ic.rowAreaKc, formula: 'π·c² / 12', value: circleKc.area, color: 'text-amber-800' },
  ];

  const ratioRows = [
    {
      symbol: 'r_a / a',
      theory: '√3 / 6',
      actual: circleKa.radiusToSideRatio,
      isConstant: true,
      color: 'text-blue-800',
    },
    {
      symbol: 'r_b / b',
      theory: '√3 / 6',
      actual: circleKb.radiusToSideRatio,
      isConstant: true,
      color: 'text-emerald-800',
    },
    {
      symbol: 'r_c / c',
      theory: '√3 / 6',
      actual: circleKc.radiusToSideRatio,
      isConstant: true,
      color: 'text-amber-800',
    },
    {
      symbol: 'L_a / a',
      theory: 'π / √3',
      actual: circleKa.circumferenceToSideRatio,
      isConstant: true,
      color: 'text-blue-800',
    },
    {
      symbol: 'L_b / b',
      theory: 'π / √3',
      actual: circleKb.circumferenceToSideRatio,
      isConstant: true,
      color: 'text-emerald-800',
    },
    {
      symbol: 'L_c / c',
      theory: 'π / √3',
      actual: circleKc.circumferenceToSideRatio,
      isConstant: true,
      color: 'text-amber-800',
    },
    {
      symbol: 'C_a / C_c',
      theory: `cos²α (${cos2Alpha.toFixed(4)})`,
      actual: inscribed.areaShareA,
      isConstant: false,
      color: 'text-blue-800',
    },
    {
      symbol: 'C_b / C_c',
      theory: `sin²α (${sin2Alpha.toFixed(4)})`,
      actual: inscribed.areaShareB,
      isConstant: false,
      color: 'text-emerald-800',
    },
  ];

  const proofs = [
    {
      id: 1,
      title: ic.proof1Title,
      summary: ic.proof1Summary,
      steps: [
        { text: ic.proof1Step1, tex: `h = \\frac{\\sqrt{3}}{2}\\,s` },
        { text: ic.proof1Step2, tex: `r = \\frac{h}{3}` },
        {
          text: ic.proof1Step3,
          tex: `r = \\frac{\\sqrt{3}}{6}\\,s \\implies \\frac{r_a}{a} = \\frac{r_b}{b} = \\frac{r_c}{c} = \\frac{\\sqrt{3}}{6} \\approx 0.288675`,
        },
      ],
    },
    {
      id: 2,
      title: ic.proof2Title,
      summary: ic.proof2Summary,
      steps: [
        { text: ic.proof2Step1, tex: `L = 2\\pi r` },
        {
          text: ic.proof2Step2,
          tex: `L = 2\\pi\\cdot\\frac{\\sqrt{3}}{6}\\,s = \\frac{\\pi}{\\sqrt{3}}\\,s \\implies \\frac{L_a}{a} = \\frac{L_b}{b} = \\frac{L_c}{c} = \\frac{\\pi}{\\sqrt{3}} \\approx 1.813799`,
        },
        {
          text: ic.proof2Step3,
          tex: `L_a^2 + L_b^2 = \\frac{\\pi^2}{3}(a^2 + b^2) = \\frac{\\pi^2}{3}c^2 = L_c^2 \\quad (L_a + L_b > L_c)`,
        },
      ],
    },
    {
      id: 3,
      title: ic.proof3Title,
      summary: ic.proof3Summary,
      steps: [
        {
          text: ic.proof3Step1,
          tex: `C = \\pi r^2 = \\pi\\left(\\frac{\\sqrt{3}}{6}\\,s\\right)^2 = \\frac{\\pi}{12}\\,s^2`,
        },
        {
          text: ic.proof3Step2,
          tex: `c^2 = a^2 + b^2 \\;\\xrightarrow{\\times\\,\\frac{\\pi}{12}}\\; \\frac{\\pi}{12}c^2 = \\frac{\\pi}{12}a^2 + \\frac{\\pi}{12}b^2`,
        },
        {
          text: ic.proof3Step3,
          tex: `C_c = C_a + C_b, \\quad \\frac{C_a}{C_c} = \\cos^2\\alpha, \\quad \\frac{C_b}{C_c} = \\sin^2\\alpha`,
        },
      ],
    },
  ];

  const allExpanded = openProofs[1] && openProofs[2] && openProofs[3];
  const toggleAllProofs = () => {
    const next = !allExpanded;
    setOpenProofs({ 1: next, 2: next, 3: next });
  };

  return (
    <div className="space-y-4">
      {/* Card 1: Overview, Radii KPIs & Live Checks */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Circle className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>{ic.title}</span>
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">{ic.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onToggleLayer}
            className={`px-2.5 py-1 text-xs font-medium rounded-md border flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors ${
              showLayer
                ? 'bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {showLayer ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{showLayer ? ic.layerVisible : ic.layerHidden}</span>
          </button>
        </div>

        {/* Highlight Radii KPI strip (r_a, r_b, r_c) */}
        <div className="grid grid-cols-3 gap-2 tabular-nums">
          <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-[11px] font-mono font-semibold text-blue-800">r_a (K_a)</div>
            <div className="text-base font-mono font-bold text-slate-900 mt-0.5">
              {formatAdaptiveNumber(circleKa.radius, 4)}
            </div>
            <div className="text-[11px] font-mono text-slate-500">
              C_a = {formatAdaptiveNumber(circleKa.area, 5)}
            </div>
          </div>
          <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-[11px] font-mono font-semibold text-emerald-800">r_b (K_b)</div>
            <div className="text-base font-mono font-bold text-slate-900 mt-0.5">
              {formatAdaptiveNumber(circleKb.radius, 4)}
            </div>
            <div className="text-[11px] font-mono text-slate-500">
              C_b = {formatAdaptiveNumber(circleKb.area, 5)}
            </div>
          </div>
          <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-[11px] font-mono font-semibold text-amber-800">r_c (K_c)</div>
            <div className="text-base font-mono font-bold text-slate-900 mt-0.5">
              {formatAdaptiveNumber(circleKc.radius, 4)}
            </div>
            <div className="text-[11px] font-mono text-slate-500">
              C_c = {formatAdaptiveNumber(circleKc.area, 5)}
            </div>
          </div>
        </div>

        {/* Proportionality constants */}
        <div className="grid grid-cols-2 gap-2 text-xs font-mono tabular-nums bg-slate-50 p-2.5 rounded-lg border border-slate-100">
          <div>
            <span className="text-slate-500">k_r = √3/6 ≈ </span>
            <strong className="text-slate-900">{inscribed.kRadius.toFixed(6)}</strong>
          </div>
          <div>
            <span className="text-slate-500">k_L = π/√3 ≈ </span>
            <strong className="text-slate-900">{inscribed.kCircumference.toFixed(6)}</strong>
          </div>
        </div>

        {/* Two mathematical levels comparison */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-1">
            <div className="font-semibold text-slate-900">{ic.linearTag}</div>
            <p className="text-[11px] text-slate-600 leading-snug">{ic.linearSummary}</p>
            <div className="font-mono text-[11px] text-slate-800 pt-0.5">
              r_a/a = r_b/b = r_c/c = √3/6
            </div>
          </div>
          <div className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-1">
            <div className="font-semibold text-slate-900">{ic.quadraticTag}</div>
            <p className="text-[11px] text-slate-600 leading-snug">{ic.quadraticSummary}</p>
            <div className="font-mono text-[11px] text-amber-900 font-semibold pt-0.5 tabular-nums">
              {formatAdaptiveNumber(circleKa.area, 6)} + {formatAdaptiveNumber(circleKb.area, 6)} ={' '}
              {formatAdaptiveNumber(circleKc.area, 6)}
            </div>
          </div>
        </div>

        {/* 3 Live Status Indicators */}
        <div className="space-y-1.5 pt-2 border-t border-slate-100">
          <div className="text-xs font-semibold text-slate-700">{ic.checksTitle}</div>
          <div className="border border-slate-200 rounded-lg divide-y divide-slate-100 text-xs">
            {[
              {
                label: ic.checkRadiiProp,
                ok: radiiPropOk,
                err: inscribed.radiusRatioMaxRelError,
              },
              {
                label: ic.checkLengthsProp,
                ok: lengthsPropOk,
                err: inscribed.circumferenceRatioMaxRelError,
              },
              {
                label: ic.checkAreasPyth,
                ok: areasPythOk,
                err: inscribed.areaRelResidual,
              },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-2 px-3 py-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  {row.ok ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  )}
                  <span className="text-slate-800 truncate">{row.label}</span>
                </div>
                <span
                  className={`font-mono text-[11px] tabular-nums whitespace-nowrap shrink-0 ${
                    row.ok ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {row.err === 0 ? '0' : row.err.toExponential(1)} ·{' '}
                  <span className="font-sans font-semibold">{row.ok ? ic.checkOk : ic.checkErr}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual bar comparison: Quadratic equality (C_a + C_b = C_c) vs Linear non-additivity (r_a + r_b > r_c) */}
        <div className="space-y-3 pt-2 border-t border-slate-100 text-[11px]">
          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>{ic.areaComparisonTitle}</span>
              <span className="font-mono tabular-nums text-amber-800">
                C_a + C_b = C_c
              </span>
            </div>
            <div className="h-4 w-full bg-slate-100 rounded overflow-hidden flex border border-slate-200">
              <div
                style={{ width: `${pctCa}%` }}
                className="h-full bg-blue-600 flex items-center justify-center text-[9px] font-mono font-bold text-white"
              >
                {pctCa > 15 ? 'C_a' : ''}
              </div>
              <div
                style={{ width: `${pctCb}%` }}
                className="h-full bg-emerald-600 flex items-center justify-center text-[9px] font-mono font-bold text-white"
              >
                {pctCb > 15 ? 'C_b' : ''}
              </div>
            </div>
            <div className="h-4 w-full bg-amber-600 rounded border border-amber-700/20 flex items-center justify-center text-[9px] font-mono font-bold text-white">
              C_c = {formatAdaptiveNumber(circleKc.area, 6)}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between font-semibold text-slate-700">
              <span>{ic.linearContrastTitle}</span>
              <span className="font-mono tabular-nums text-slate-600">
                +{formatAdaptiveNumber(inscribed.radiiLinearExcess, 4)}
              </span>
            </div>
            <div className="h-3.5 w-full bg-slate-100 rounded overflow-hidden flex border border-slate-200">
              <div style={{ width: `${pctRa}%` }} className="h-full bg-blue-500/80" />
              <div style={{ width: `${pctRb}%` }} className="h-full bg-emerald-500/80" />
            </div>
            <div className="h-3.5 w-full bg-slate-100 rounded overflow-hidden border border-slate-200">
              <div style={{ width: `${pctRc}%` }} className="h-full bg-amber-500/85" />
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">{ic.nonAdditivityNote}</p>
          </div>
        </div>
      </div>

      {/* Card 2: Numerical Parameters & Control Ratios */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
        <div className="space-y-2">
          <h4 className="text-xs font-bold text-slate-900">{ic.paramsTableTitle}</h4>
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-1.5 px-2.5 text-left font-semibold">{ic.colParam}</th>
                  <th className="py-1.5 px-2.5 text-left font-semibold">{ic.colFormula}</th>
                  <th className="py-1.5 px-2.5 text-right font-semibold">{ic.colValue}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {paramRows.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50/70">
                    <td className={`py-1.5 px-2.5 font-medium ${row.color}`}>{row.label}</td>
                    <td className="py-1.5 px-2.5 font-mono text-[11px] text-slate-600">
                      {row.formula}
                    </td>
                    <td className="py-1.5 px-2.5 text-right font-mono font-semibold text-slate-900">
                      {fmt(row.value, precision)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100">
          <h4 className="text-xs font-bold text-slate-900">{ic.ratiosTableTitle}</h4>
          <div className="overflow-x-auto border border-slate-200 rounded-lg">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="py-1.5 px-2.5 text-left font-semibold">{ic.colRatio}</th>
                  <th className="py-1.5 px-2.5 text-left font-semibold">{ic.colTheory}</th>
                  <th className="py-1.5 px-2.5 text-right font-semibold">{ic.colActual}</th>
                  <th className="py-1.5 px-2.5 text-right font-semibold">{ic.colType}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 tabular-nums">
                {ratioRows.map((row) => (
                  <tr key={row.symbol} className="hover:bg-slate-50/70">
                    <td className={`py-1.5 px-2.5 font-mono font-semibold ${row.color}`}>
                      {row.symbol}
                    </td>
                    <td className="py-1.5 px-2.5 font-mono text-[11px] text-slate-600">
                      {row.theory}
                    </td>
                    <td className="py-1.5 px-2.5 text-right font-mono font-semibold text-slate-900">
                      {row.actual.toFixed(Math.min(precision, 6))}
                    </td>
                    <td className="py-1.5 px-2.5 text-right text-[11px] text-slate-500 whitespace-nowrap">
                      {row.isConstant ? ic.typeConstant : ic.typeShapeDependent}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quadratic checks on linear measures */}
        <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[11px] font-mono tabular-nums text-slate-700">
          <div className="font-sans text-xs font-semibold text-slate-700">
            {ic.quadraticChecksTitle}
          </div>
          <div className="flex flex-wrap justify-between gap-2 px-2.5 py-1.5 bg-slate-50 rounded border border-slate-100">
            <span>
              r_a² + r_b² = {formatAdaptiveNumber(inscribed.sumRadiiSq, 6)} · r_c² ={' '}
              {formatAdaptiveNumber(inscribed.radiusCSq, 6)}
            </span>
            <span className="text-emerald-700">
              Δ={inscribed.radiiSqRelResidual.toExponential(1)}
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 px-2.5 py-1.5 bg-slate-50 rounded border border-slate-100">
            <span>
              L_a² + L_b² = {formatAdaptiveNumber(inscribed.sumCircumferencesSq, 6)} · L_c² ={' '}
              {formatAdaptiveNumber(inscribed.circumferenceCSq, 6)}
            </span>
            <span className="text-emerald-700">
              Δ={inscribed.circumferencesSqRelResidual.toExponential(1)}
            </span>
          </div>
        </div>
      </div>

      {/* Card 3: Three Step-by-Step Interactive Proofs */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-bold text-slate-900">{ic.proofsTitle}</h4>
          <button
            type="button"
            onClick={toggleAllProofs}
            className="text-[11px] font-medium text-indigo-700 hover:text-indigo-900"
          >
            {allExpanded ? ic.collapseAll : ic.expandAll}
          </button>
        </div>

        <div className="space-y-2">
          {proofs.map((proof) => {
            const isOpen = !!openProofs[proof.id];
            return (
              <div
                key={proof.id}
                className="border border-slate-200 rounded-lg overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenProofs((prev) => ({ ...prev, [proof.id]: !prev[proof.id] }))
                  }
                  aria-expanded={isOpen}
                  className="w-full px-3 py-2.5 bg-slate-50 hover:bg-slate-100/80 flex items-start justify-between gap-2 text-left transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-slate-900">{proof.title}</div>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5">
                      {proof.summary}
                    </div>
                  </div>
                  {isOpen ? (
                    <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                  )}
                </button>
                {isOpen && (
                  <ol className="p-3 bg-white divide-y divide-slate-100 space-y-2.5 text-xs">
                    {proof.steps.map((step, idx) => (
                      <li key={idx} className={idx > 0 ? 'pt-2.5' : ''}>
                        <div className="text-slate-700 leading-snug">
                          <span className="font-mono text-[11px] font-semibold text-indigo-700 mr-1.5">
                            {ic.stepLabel} {idx + 1}.
                          </span>
                          {step.text}
                        </div>
                        <div className="mt-1.5 px-2.5 py-1.5 bg-slate-50 rounded border border-slate-100 overflow-x-auto">
                          <MathFormula tex={step.tex} />
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed pt-1">{ic.scopeNote}</p>
      </div>
    </div>
  );
};
