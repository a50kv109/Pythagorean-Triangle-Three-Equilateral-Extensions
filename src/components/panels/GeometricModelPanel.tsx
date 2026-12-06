/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import { formatAdaptiveNumber, formatPoint } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import { MathFormula } from '../common/MathFormula.tsx';

interface GeometricModelPanelProps {
  model: CanonicalEquilateralPythagorasModel;
  precision: number;
  t: Translations;
}

export const GeometricModelPanel: React.FC<GeometricModelPanelProps> = ({
  model,
  precision,
  t,
}) => {
  const { triangle, triangleTa, triangleTb, triangleTc } = model;
  const tris = [
    {
      tri: triangleTa,
      colorClass: 'text-blue-800',
      label: t.modelPanel.onLegA,
    },
    {
      tri: triangleTb,
      colorClass: 'text-emerald-800',
      label: t.modelPanel.onLegB,
    },
    {
      tri: triangleTc,
      colorClass: 'text-amber-800',
      label: t.modelPanel.onHypotenuse,
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <div>
        <h3 className="text-sm font-bold text-slate-900">{t.modelPanel.title}</h3>
        <p className="text-xs text-slate-600 mt-0.5">{t.modelPanel.subtitle}</p>
      </div>

      {/* Base Right Triangle Coordinates */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <div className="text-xs font-semibold text-slate-700">
          {t.modelPanel.rightTriangleTitle}
        </div>
        <div className="grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-slate-500">O (γ = 90°)</div>
            <div className="font-semibold text-slate-900 mt-0.5">
              {formatPoint(triangle.vertexO, 3)}
            </div>
          </div>
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-blue-700">A (α = {triangle.angleAlphaDeg.toFixed(1)}°)</div>
            <div className="font-semibold text-slate-900 mt-0.5">
              {formatPoint(triangle.vertexA, 3)}
            </div>
          </div>
          <div className="p-2 bg-slate-50 rounded-lg border border-slate-100">
            <div className="text-emerald-700">B (β = {triangle.angleBetaDeg.toFixed(1)}°)</div>
            <div className="font-semibold text-slate-900 mt-0.5">
              {formatPoint(triangle.vertexB, 3)}
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-600 font-mono tabular-nums flex flex-wrap gap-x-4 gap-y-1">
          <span>
            S<sub>△OAB</sub> = {formatAdaptiveNumber(triangle.triangleArea, precision)}
          </span>
          <span>
            P<sub>△OAB</sub> = {formatAdaptiveNumber(triangle.perimeter, precision)}
          </span>
        </div>
      </div>

      {/* Three Exterior Equilateral Triangles Table */}
      <div className="pt-2 border-t border-slate-100 space-y-2">
        <div className="text-xs font-semibold text-slate-700">
          {t.modelPanel.equilateralTableTitle}
        </div>
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-2 px-2.5 text-left font-semibold">{t.modelPanel.colObject}</th>
                <th className="py-2 px-2.5 text-right font-semibold">{t.modelPanel.colSide}</th>
                <th className="py-2 px-2.5 text-right font-semibold">{t.modelPanel.colAngles}</th>
                <th className="py-2 px-2.5 text-right font-semibold">{t.modelPanel.colArea}</th>
                <th className="py-2 px-2.5 text-right font-semibold">
                  {t.modelPanel.colExteriorApex}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {tris.map(({ tri, colorClass, label }) => (
                <tr key={tri.id} className="hover:bg-slate-50/70">
                  <td className="py-2 px-2.5 font-sans">
                    <div className={`font-bold font-mono ${colorClass}`}>
                      {tri.id === 'Ta' ? 'T_a' : tri.id === 'Tb' ? 'T_b' : 'T_c'}
                    </div>
                    <div className="text-[11px] text-slate-500">{label}</div>
                  </td>
                  <td className="py-2 px-2.5 text-right text-slate-900">
                    {formatAdaptiveNumber(tri.sideLength, precision)}
                  </td>
                  <td className="py-2 px-2.5 text-right text-slate-700">
                    {tri.interiorAnglesDeg[0].toFixed(1)}° × 3
                  </td>
                  <td className={`py-2 px-2.5 text-right font-semibold ${colorClass}`}>
                    {formatAdaptiveNumber(tri.area, precision)}
                  </td>
                  <td className="py-2 px-2.5 text-right text-slate-700">
                    {tri.apexLabel} {formatPoint(tri.exteriorApex, 3)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Exact Apex Formulas under OAB Canon */}
      <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1.5">
        <div className="font-semibold text-slate-700">{t.modelPanel.apexFormulasTitle}</div>
        <div className="overflow-x-auto space-y-1 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
          <div>
            <MathFormula
              tex={`E_a = \\left(-\\frac{\\sqrt{3}}{2}a,\\; \\frac{a}{2}\\right), \\quad E_b = \\left(\\frac{b}{2},\\; -\\frac{\\sqrt{3}}{2}b\\right)`}
            />
          </div>
          <div>
            <MathFormula
              tex={`E_c = \\left(\\frac{b + \\sqrt{3}a}{2},\\; \\frac{a + \\sqrt{3}b}{2}\\right)`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
