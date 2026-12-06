/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useEffect, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import type { CanonicalEquilateralPythagorasModel } from '../../canonical/types.ts';
import { formatAdaptiveNumber } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import { classifyPracticalDomain } from '../../math/inputValidation.ts';
import { EQUILATERAL_PRESETS, getPresetDescription } from '../../math/presets.ts';
import type { LanguageCode } from '../../types/lab.ts';

interface ControlsPanelProps {
  model: CanonicalEquilateralPythagorasModel;
  precision: number;
  setPrecision: (p: number) => void;
  autoFitOnPreset: boolean;
  setAutoFitOnPreset: (v: boolean) => void;
  onChangeSideA: (val: number, commit?: boolean) => void;
  onChangeSideB: (val: number, commit?: boolean) => void;
  onSetBoth: (a: number, b: number, autoFit?: boolean) => void;
  onSwapLegs: () => void;
  onApplyScale: (lambda: number) => void;
  lang: LanguageCode;
  t: Translations;
}

export const ControlsPanel: React.FC<ControlsPanelProps> = ({
  model,
  precision,
  setPrecision,
  autoFitOnPreset,
  setAutoFitOnPreset,
  onChangeSideA,
  onChangeSideB,
  onSetBoth,
  onSwapLegs,
  onApplyScale,
  lang,
  t,
}) => {
  const { sideA, sideB, sideC, shapeRatio, angleAlphaDeg, angleBetaDeg } = model.triangle;
  const [inputA, setInputA] = useState(String(sideA));
  const [inputB, setInputB] = useState(String(sideB));
  const [inputError, setInputError] = useState<string | null>(null);
  const [lambdaSlider, setLambdaSlider] = useState(1);

  useEffect(() => {
    setInputA(String(sideA));
  }, [sideA]);

  useEffect(() => {
    setInputB(String(sideB));
  }, [sideB]);

  const handleNumericCommit = (
    raw: string,
    setter: (v: number, commit?: boolean) => void,
    fallback: number,
    resetInput: (s: string) => void
  ) => {
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed > 0 && parsed <= 1e5) {
      setInputError(null);
      setter(parsed, true);
    } else {
      setInputError(t.errors.invalidSide);
      resetInput(String(fallback));
    }
  };

  // Dynamic slider bounds adapted to current magnitude so micro (0.003) & macro (100) work smoothly
  const sliderMaxA = Math.max(15, Math.ceil(sideA * 1.5));
  const sliderMinA = sideA < 0.1 ? 0.001 : 0.1;
  const sliderStepA = sideA < 0.1 ? 0.001 : sideA > 30 ? 0.5 : 0.1;

  const sliderMaxB = Math.max(15, Math.ceil(sideB * 1.5));
  const sliderMinB = sideB < 0.1 ? 0.001 : 0.1;
  const sliderStepB = sideB < 0.1 ? 0.001 : sideB > 30 ? 0.5 : 0.1;

  const domainLevel = classifyPracticalDomain(sideA, sideB);
  const domainText =
    domainLevel === 'IN_LEVEL_1_VISUAL'
      ? t.controls.domainLevel1
      : domainLevel === 'IN_LEVEL_2_RESEARCH'
      ? t.controls.domainLevel2
      : t.controls.domainExtended;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-sm font-bold text-slate-900">{t.controls.title}</h2>
        <button
          onClick={onSwapLegs}
          className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors"
        >
          <ArrowLeftRight className="w-3.5 h-3.5 text-indigo-600" />
          <span>{t.actions.swapLegs}</span>
        </button>
      </div>

      {/* Side A (+Oy, blue) and Side B (+Ox, emerald) controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="input-side-a" className="text-xs font-medium text-blue-800">
              {t.controls.sideALabel}
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input
              id="input-side-a"
              type="number"
              min="0.0001"
              step="any"
              value={inputA}
              onChange={(e) => {
                setInputA(e.target.value);
                if (inputError) setInputError(null);
              }}
              onBlur={() => handleNumericCommit(inputA, onChangeSideA, sideA, setInputA)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleNumericCommit(inputA, onChangeSideA, sideA, setInputA);
                }
              }}
              className="w-24 px-2 py-1 text-xs font-mono font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md tabular-nums focus:outline-none focus:border-blue-600"
            />
            <input
              type="range"
              aria-label={t.controls.sideALabel}
              min={sliderMinA}
              max={sliderMaxA}
              step={sliderStepA}
              value={Math.min(sliderMaxA, Math.max(sliderMinA, sideA))}
              onChange={(e) => onChangeSideA(Number(e.target.value), false)}
              onPointerUp={() => onChangeSideA(sideA, true)}
              className="flex-1 accent-blue-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="input-side-b" className="text-xs font-medium text-emerald-800">
              {t.controls.sideBLabel}
            </label>
          </div>
          <div className="flex items-center gap-2">
            <input
              id="input-side-b"
              type="number"
              min="0.0001"
              step="any"
              value={inputB}
              onChange={(e) => {
                setInputB(e.target.value);
                if (inputError) setInputError(null);
              }}
              onBlur={() => handleNumericCommit(inputB, onChangeSideB, sideB, setInputB)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleNumericCommit(inputB, onChangeSideB, sideB, setInputB);
                }
              }}
              className="w-24 px-2 py-1 text-xs font-mono font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-md tabular-nums focus:outline-none focus:border-emerald-600"
            />
            <input
              type="range"
              aria-label={t.controls.sideBLabel}
              min={sliderMinB}
              max={sliderMaxB}
              step={sliderStepB}
              value={Math.min(sliderMaxB, Math.max(sliderMinB, sideB))}
              onChange={(e) => onChangeSideB(Number(e.target.value), false)}
              onPointerUp={() => onChangeSideB(sideB, true)}
              className="flex-1 accent-emerald-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {inputError && (
        <p role="alert" className="text-[11px] font-medium text-rose-700">
          {t.errors.invalidSide}
        </p>
      )}

      {/* Uniform scale lambda and precision */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{t.controls.scaleLabel}</span>
            <span className="font-mono font-semibold text-slate-900 tabular-nums">
              ×{lambdaSlider.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              aria-label={t.controls.scaleLabel}
              min="0.25"
              max="4"
              step="0.05"
              value={lambdaSlider}
              onChange={(e) => setLambdaSlider(Number(e.target.value))}
              className="flex-1 accent-indigo-600 cursor-pointer"
            />
            <button
              onClick={() => {
                onApplyScale(lambdaSlider);
                setLambdaSlider(1);
              }}
              className="px-2 py-1 text-[11px] font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-800 rounded-md whitespace-nowrap shrink-0"
            >
              ×λ
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>{t.controls.precisionLabel}</span>
            <select
              aria-label={t.controls.precisionLabel}
              value={precision}
              onChange={(e) => setPrecision(Number(e.target.value))}
              className="px-2 py-1 text-xs font-mono font-semibold bg-slate-50 border border-slate-200 rounded-md text-slate-900"
            >
              <option value={4}>4</option>
              <option value={6}>6</option>
              <option value={9}>9</option>
              <option value={12}>12</option>
              <option value={15}>15</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-600 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={autoFitOnPreset}
              onChange={(e) => setAutoFitOnPreset(e.target.checked)}
              className="rounded border-slate-300 accent-indigo-600"
            />
            <span>{t.controls.autoFitToggle}</span>
          </label>
        </div>
      </div>

      {/* Compact clean metadata metrics */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-2 border-t border-slate-100 text-xs text-slate-600 font-mono tabular-nums">
        <span>
          <strong className="text-amber-800">c</strong> = {formatAdaptiveNumber(sideC, precision)}
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong>α</strong> = {angleAlphaDeg.toFixed(2)}°
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong>β</strong> = {angleBetaDeg.toFixed(2)}°
        </span>
        <span aria-hidden="true">·</span>
        <span>
          <strong>t = b/a</strong> = {formatAdaptiveNumber(shapeRatio, 4)}
        </span>
        <span aria-hidden="true">·</span>
        <span className="font-sans text-slate-500">{domainText}</span>
      </div>

      {/* Benchmark Presets */}
      <div className="pt-2 border-t border-slate-100 space-y-1.5">
        <div className="text-xs font-semibold text-slate-600">{t.controls.presetsTitle}</div>
        <div className="flex flex-wrap gap-1.5">
          {EQUILATERAL_PRESETS.map((preset) => {
            const isActive =
              Math.abs(sideA - preset.sideA) < 1e-9 && Math.abs(sideB - preset.sideB) < 1e-9;
            return (
              <button
                key={preset.id}
                onClick={() => onSetBoth(preset.sideA, preset.sideB, autoFitOnPreset)}
                title={getPresetDescription(preset, lang)}
                className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {preset.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
