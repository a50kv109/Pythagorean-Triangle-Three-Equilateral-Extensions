/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useMemo } from 'react';
import { CheckCircle2, X, XCircle } from 'lucide-react';
import {
  calculateCanonicalEquilateralPythagoras,
  calculateInscribedCirclesModel,
  validateCanonicalEquilateralInvariants,
  validateInscribedCirclesInvariants,
} from '../../canonical/index.ts';
import type { CanonicalInscribedCirclesModel } from '../../canonical/inscribedCirclesModel.ts';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import { formatAdaptiveNumber } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import { EQUILATERAL_PRESETS } from '../../math/presets.ts';

interface VerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentModel: CanonicalEquilateralPythagorasModel;
  currentInscribed?: CanonicalInscribedCirclesModel;
  onLoadConfig: (a: number, b: number) => void;
  t: Translations;
}

export const VerificationModal: React.FC<VerificationModalProps> = ({
  isOpen,
  onClose,
  currentModel,
  currentInscribed,
  onLoadConfig,
  t,
}) => {
  const activeChecks = useMemo(
    () => validateCanonicalEquilateralInvariants(currentModel, 1e-10),
    [currentModel]
  );

  const inscribedModel = useMemo(
    () => currentInscribed ?? calculateInscribedCirclesModel(currentModel),
    [currentInscribed, currentModel]
  );

  const inscribedChecks = useMemo(
    () => validateInscribedCirclesInvariants(inscribedModel, currentModel, 1e-10),
    [inscribedModel, currentModel]
  );

  const benchmarkMatrix = useMemo(() => {
    return EQUILATERAL_PRESETS.map((preset) => {
      const m = calculateCanonicalEquilateralPythagoras(preset.sideA, preset.sideB);
      const checks = validateCanonicalEquilateralInvariants(m, 1e-10);
      const passedCount = checks.filter((c) => c.isValid).length;
      const maxRelErr = Math.max(...checks.map((c) => c.delta));
      return {
        preset,
        m,
        passedCount,
        totalCount: checks.length,
        allPassed: passedCount === checks.length,
        maxRelErr,
      };
    });
  }, []);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.verificationModal.title}
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-900">{t.verificationModal.title}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.verificationModal.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            aria-label={t.verificationModal.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          {/* Active Configuration Invariants */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <h3 className="font-bold text-slate-900">
                {t.verificationModal.currentModelTitle} · a=
                {formatAdaptiveNumber(currentModel.triangle.sideA, 4)}, b=
                {formatAdaptiveNumber(currentModel.triangle.sideB, 4)}
              </h3>
              <span className="font-mono text-slate-600 tabular-nums">
                {activeChecks.filter((c) => c.isValid).length}/{activeChecks.length}
              </span>
            </div>
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
              {activeChecks.map((inv) => {
                const localized = t.invariants[inv.id];
                return (
                <div
                  key={inv.id}
                  className="flex items-center justify-between gap-3 px-4 py-2.5 text-xs"
                  title={localized?.description}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    {inv.isValid ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="font-medium text-slate-900">
                        {localized?.name ?? inv.name}
                      </div>
                      {localized?.description && (
                        <div className="text-[11px] text-slate-500">{localized.description}</div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                    <span className="text-slate-500">{inv.details}</span>
                    <span
                      className={`font-sans font-semibold ${
                        inv.isValid ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {inv.isValid ? t.verificationModal.passed : t.verificationModal.failed}
                    </span>
                  </div>
                </div>
                );
              })}
            </div>
          </div>

          {/* Inscribed Circles Layer Invariants (IC-01 .. IC-10) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <h3 className="font-bold text-slate-900">
                {t.verificationModal.inscribedSectionTitle}
              </h3>
              <span className="font-mono text-slate-600 tabular-nums">
                {inscribedChecks.filter((c) => c.isValid).length}/{inscribedChecks.length}
              </span>
            </div>
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
              {inscribedChecks.map((inv) => {
                const localized = t.inscribedInvariants[inv.id];
                return (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between gap-3 px-4 py-2 text-xs"
                    title={localized?.description}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {inv.isValid ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="font-medium text-slate-900">
                          {localized?.name ?? inv.name}
                        </div>
                        {localized?.description && (
                          <div className="text-[11px] text-slate-500">{localized.description}</div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 font-mono tabular-nums shrink-0">
                      <span className="text-slate-500">{inv.details}</span>
                      <span
                        className={`font-sans font-semibold ${
                          inv.isValid ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {inv.isValid ? t.verificationModal.passed : t.verificationModal.failed}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 6+ Golden Benchmarks */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-900">
              {t.verificationModal.benchmarkTitle}
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-2.5 px-3 text-left font-semibold">
                      {t.experiments.colConfig}
                    </th>
                    <th className="py-2.5 px-3 text-right font-semibold">c</th>
                    <th className="py-2.5 px-3 text-right font-semibold">S_a</th>
                    <th className="py-2.5 px-3 text-right font-semibold">S_b</th>
                    <th className="py-2.5 px-3 text-right font-semibold">S_c</th>
                    <th className="py-2.5 px-3 text-right font-semibold">|ΔS|/S_c</th>
                    <th className="py-2.5 px-3 text-right font-semibold">
                      {t.verificationModal.colChecks}
                    </th>
                    <th className="py-2.5 px-3 text-center font-semibold" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                  {benchmarkMatrix.map(({ preset, m, passedCount, totalCount, allPassed }) => (
                    <tr key={preset.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 font-semibold text-slate-900 whitespace-nowrap">
                        {preset.shortLabel}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-700">
                        {formatAdaptiveNumber(m.triangle.sideC, 5)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-blue-800">
                        {formatAdaptiveNumber(m.areaSa, 5)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-emerald-800">
                        {formatAdaptiveNumber(m.areaSb, 5)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-amber-800 font-semibold">
                        {formatAdaptiveNumber(m.areaSc, 5)}
                      </td>
                      <td className="py-2.5 px-3 text-right text-slate-500">
                        {m.pythagoreanAreaRelResidual === 0
                          ? '0'
                          : m.pythagoreanAreaRelResidual.toExponential(1)}
                      </td>
                      <td
                        className={`py-2.5 px-3 text-right font-sans font-bold ${
                          allPassed ? 'text-emerald-700' : 'text-rose-700'
                        }`}
                      >
                        {passedCount}/{totalCount}
                      </td>
                      <td className="py-2.5 px-3 text-center font-sans">
                        <button
                          onClick={() => {
                            onLoadConfig(preset.sideA, preset.sideB);
                            onClose();
                          }}
                          className="px-2.5 py-1 text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md"
                        >
                          {t.actions.apply}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
