/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useMemo, useState } from 'react';
import { Download, Plus, Trash2 } from 'lucide-react';
import {
  calculateCanonicalEquilateralPythagoras,
  validateCanonicalEquilateralInvariants,
} from '../../canonical/index.ts';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import { formatAdaptiveNumber } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import { EQUILATERAL_PRESETS } from '../../math/presets.ts';
import type { SavedExperimentConfig } from '../../types/lab.ts';

interface ExperimentsPanelProps {
  model: CanonicalEquilateralPythagorasModel;
  savedConfigs: SavedExperimentConfig[];
  onSaveConfig: (name: string) => void;
  onDeleteConfig: (id: string) => void;
  onLoadConfig: (a: number, b: number) => void;
  precision: number;
  t: Translations;
}

export const ExperimentsPanel: React.FC<ExperimentsPanelProps> = ({
  model,
  savedConfigs,
  onSaveConfig,
  onDeleteConfig,
  onLoadConfig,
  precision,
  t,
}) => {
  const [customName, setCustomName] = useState('');

  const benchmarkRows = useMemo(() => {
    return EQUILATERAL_PRESETS.map((p) => {
      const m = calculateCanonicalEquilateralPythagoras(p.sideA, p.sideB);
      const invs = validateCanonicalEquilateralInvariants(m, 1e-10);
      return {
        preset: p,
        model: m,
        allPassed: invs.every((i) => i.isValid),
      };
    });
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      customName.trim() ||
      `(${formatAdaptiveNumber(model.triangle.sideA, 3)}, ${formatAdaptiveNumber(
        model.triangle.sideB,
        3
      )})`;
    onSaveConfig(label);
    setCustomName('');
  };

  const handleExportCsv = () => {
    const rows = [
      ['label', 'sideA', 'sideB', 'sideC', 'S_a', 'S_b', 'S_a+S_b', 'S_c', 'diff', 'relResidual'].join(
        ','
      ),
      ...benchmarkRows.map((r) =>
        [
          `"${r.preset.shortLabel}"`,
          r.model.triangle.sideA,
          r.model.triangle.sideB,
          r.model.triangle.sideC,
          r.model.areaSa,
          r.model.areaSb,
          r.model.areaSumLegs,
          r.model.areaSc,
          r.model.pythagoreanAreaDiff,
          r.model.pythagoreanAreaRelResidual,
        ].join(',')
      ),
      ...savedConfigs.map((c) => {
        const m = calculateCanonicalEquilateralPythagoras(c.sideA, c.sideB);
        return [
          `"${c.name}"`,
          m.triangle.sideA,
          m.triangle.sideB,
          m.triangle.sideC,
          m.areaSa,
          m.areaSb,
          m.areaSumLegs,
          m.areaSc,
          m.pythagoreanAreaDiff,
          m.pythagoreanAreaRelResidual,
        ].join(',');
      }),
    ];
    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pythagoras_equilateral_experiments.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportJson = () => {
    const payload = {
      activeModel: model,
      savedConfigs,
      benchmarks: benchmarkRows.map((r) => ({
        id: r.preset.id,
        sideA: r.model.triangle.sideA,
        sideB: r.model.triangle.sideB,
        sideC: r.model.triangle.sideC,
        areaSa: r.model.areaSa,
        areaSb: r.model.areaSb,
        areaSc: r.model.areaSc,
        pythagoreanAreaRelResidual: r.model.pythagoreanAreaRelResidual,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pythagoras_equilateral_experiments.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{t.experiments.title}</h3>
          <p className="text-xs text-slate-600 mt-0.5">{t.experiments.subtitle}</p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={handleExportCsv}
            className="px-2 py-1 text-xs font-mono font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md flex items-center gap-1"
          >
            <Download className="w-3 h-3" /> {t.actions.exportCsv}
          </button>
          <button
            onClick={handleExportJson}
            className="px-2 py-1 text-xs font-mono font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md flex items-center gap-1"
          >
            <Download className="w-3 h-3" /> {t.actions.exportJson}
          </button>
        </div>
      </div>

      {/* Save Current Form */}
      <form onSubmit={handleSave} className="flex items-center gap-2">
        <input
          type="text"
          value={customName}
          onChange={(e) => setCustomName(e.target.value)}
          placeholder={t.experiments.configNamePlaceholder}
          className="flex-1 px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
        />
        <button
          type="submit"
          className="px-3 py-1.5 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-lg flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{t.experiments.saveCurrent}</span>
        </button>
      </form>

      {/* Saved Configurations */}
      <div className="space-y-1.5">
        <div className="text-xs font-semibold text-slate-700">{t.experiments.savedTitle}</div>
        {savedConfigs.length === 0 ? (
          <div className="text-xs text-slate-500 p-3 bg-slate-50 rounded-lg border border-slate-100">
            {t.experiments.noSaved}
          </div>
        ) : (
          <div className="border border-slate-200 rounded-lg divide-y divide-slate-100">
            {savedConfigs.map((cfg) => {
              const m = calculateCanonicalEquilateralPythagoras(cfg.sideA, cfg.sideB);
              return (
                <div
                  key={cfg.id}
                  className="flex items-center justify-between gap-2 px-3 py-2 text-xs hover:bg-slate-50"
                >
                  <button
                    onClick={() => onLoadConfig(cfg.sideA, cfg.sideB)}
                    className="text-left flex-1 min-w-0"
                  >
                    <div className="font-semibold text-slate-900 truncate">{cfg.name}</div>
                    <div className="font-mono text-[11px] text-slate-500 tabular-nums">
                      a={formatAdaptiveNumber(cfg.sideA, 3)}, b={formatAdaptiveNumber(cfg.sideB, 3)} ·
                      S_c={formatAdaptiveNumber(m.areaSc, 4)} · ΔS=
                      {m.pythagoreanAreaRelResidual === 0
                        ? '0'
                        : m.pythagoreanAreaRelResidual.toExponential(1)}
                    </div>
                  </button>
                  <button
                    onClick={() => onDeleteConfig(cfg.id)}
                    className="p-1 text-slate-400 hover:text-rose-600"
                    aria-label={t.actions.delete}
                    title={t.actions.delete}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Benchmark Comparison Matrix */}
      <div className="space-y-1.5 pt-2 border-t border-slate-100">
        <div className="text-xs font-semibold text-slate-700">{t.experiments.benchmarksTitle}</div>
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-[11px]">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
              <tr>
                <th className="py-2 px-2 text-left font-semibold">{t.experiments.colConfig}</th>
                <th className="py-2 px-2 text-right font-semibold">c</th>
                <th className="py-2 px-2 text-right font-semibold">S_a + S_b</th>
                <th className="py-2 px-2 text-right font-semibold">S_c</th>
                <th className="py-2 px-2 text-right font-semibold">|ΔS|/S_c</th>
                <th className="py-2 px-2 text-right font-semibold">{t.experiments.colStatus}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
              {benchmarkRows.map(({ preset, model: m, allPassed }) => (
                <tr
                  key={preset.id}
                  onClick={() => onLoadConfig(preset.sideA, preset.sideB)}
                  className="hover:bg-indigo-50/50 cursor-pointer transition-colors"
                >
                  <td className="py-2 px-2 font-semibold text-slate-900 whitespace-nowrap">
                    {preset.shortLabel}
                  </td>
                  <td className="py-2 px-2 text-right text-slate-700">
                    {formatAdaptiveNumber(m.triangle.sideC, Math.min(precision, 5))}
                  </td>
                  <td className="py-2 px-2 text-right text-slate-800">
                    {formatAdaptiveNumber(m.areaSumLegs, Math.min(precision, 5))}
                  </td>
                  <td className="py-2 px-2 text-right text-amber-800 font-semibold">
                    {formatAdaptiveNumber(m.areaSc, Math.min(precision, 5))}
                  </td>
                  <td className="py-2 px-2 text-right text-slate-500">
                    {m.pythagoreanAreaRelResidual === 0
                      ? '0'
                      : m.pythagoreanAreaRelResidual.toExponential(1)}
                  </td>
                  <td
                    className={`py-2 px-2 text-right font-sans font-semibold ${
                      allPassed ? 'text-emerald-700' : 'text-rose-700'
                    }`}
                  >
                    {allPassed ? t.experiments.statusPass : t.experiments.statusFail}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
