/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useState } from 'react';
import {
  BookOpen,
  Camera,
  PlayCircle,
  Redo2,
  RotateCcw,
  Save,
  StopCircle,
  Undo2,
} from 'lucide-react';
import type { Translations } from '../../i18n/translations.ts';
import type { LanguageCode } from '../../types/lab.ts';

interface BottomToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  onReset: () => void;
  onQuickSave: () => void;
  onExportSvg: () => void;
  onExportPng: () => void;
  isStepAnimating: boolean;
  onToggleStepAnimation: () => void;
  onOpenNotationModal: () => void;
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Translations;
}

export const BottomToolbar: React.FC<BottomToolbarProps> = ({
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  onReset,
  onQuickSave,
  onExportSvg,
  onExportPng,
  isStepAnimating,
  onToggleStepAnimation,
  onOpenNotationModal,
  lang,
  setLang,
  t,
}) => {
  const [savedToast, setSavedToast] = useState(false);

  const handleSaveClick = () => {
    onQuickSave();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 1400);
  };

  return (
    <footer className="bg-white border-t border-slate-200 px-4 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0 z-20">
      <div className="flex items-center gap-1.5">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1 whitespace-nowrap shrink-0"
          title={`${t.actions.undo} (Ctrl+Z)`}
        >
          <Undo2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.actions.undo}</span>
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1 whitespace-nowrap shrink-0"
          title={`${t.actions.redo} (Ctrl+Y)`}
        >
          <Redo2 className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.actions.redo}</span>
        </button>
        <button
          onClick={onReset}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t.actions.reset}</span>
        </button>
      </div>

      <div className="flex items-center gap-1.5 flex-wrap">
        <button
          onClick={handleSaveClick}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <Save className="w-3.5 h-3.5 text-indigo-600" />
          <span>{savedToast ? t.actions.savedFeedback : t.actions.save}</span>
        </button>
        <button
          onClick={onExportPng}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <Camera className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t.actions.exportPng}</span>
        </button>
        <button
          onClick={onExportSvg}
          className="px-2.5 py-1.5 text-xs font-mono font-medium rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 whitespace-nowrap shrink-0"
        >
          {t.actions.exportSvg}
        </button>
        <button
          onClick={onToggleStepAnimation}
          className={`px-2.5 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
            isStepAnimating
              ? 'bg-indigo-600 text-white'
              : 'bg-indigo-50 hover:bg-indigo-100 text-indigo-800'
          }`}
        >
          {isStepAnimating ? (
            <StopCircle className="w-3.5 h-3.5" />
          ) : (
            <PlayCircle className="w-3.5 h-3.5" />
          )}
          <span>{isStepAnimating ? t.actions.stopAnim : t.actions.stepBuild}</span>
        </button>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onOpenNotationModal}
          className="px-2.5 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 flex items-center gap-1.5 whitespace-nowrap shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5 text-slate-500" />
          <span className="hidden sm:inline">{t.actions.notation}</span>
        </button>
        <div
          role="group"
          aria-label={t.aria.languageSwitcher}
          className="flex items-center p-0.5 bg-slate-100 rounded-md text-[11px] font-mono font-semibold"
        >
          {(['ru', 'uk', 'en'] as const).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              aria-pressed={lang === code}
              title={code === 'ru' ? 'Русский' : code === 'uk' ? 'Українська' : 'English'}
              className={`px-1.5 py-0.5 rounded uppercase transition-colors ${
                lang === code
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
};
