/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import { CheckSquare } from 'lucide-react';
import type { Translations } from '../../i18n/translations.ts';
import type { LabModuleId } from '../../types/lab.ts';

interface HeaderProps {
  activeModule: LabModuleId;
  setActiveModule: (module: LabModuleId) => void;
  onOpenVerificationModal: () => void;
  t: Translations;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  setActiveModule,
  onOpenVerificationModal,
  t,
}) => {
  const modules: LabModuleId[] = [
    'geometric_model',
    'pythagoras_theorem',
    'area_exploration',
    'inscribed_circles',
    'experiments',
  ];

  return (
    <header className="bg-white border-b border-slate-200 shrink-0">
      <div className="flex items-center justify-between gap-6 px-4 lg:px-6 py-3">
        {/* Zone 1: Single-line brand wordmark */}
        <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
          {t.brandTitle}
        </span>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-600">
          {modules.map((mod) => (
            <button
              key={mod}
              onClick={() => setActiveModule(mod)}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                activeModule === mod
                  ? 'border-indigo-600 text-indigo-900 font-bold'
                  : 'border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              {t.modules[mod]}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            onClick={onOpenVerificationModal}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5"
          >
            <CheckSquare className="w-3.5 h-3.5" />
            <span>{t.verifyButton}</span>
          </button>
        </div>
      </div>

      {/* Mobile module selector */}
      <div className="flex md:hidden items-center gap-1 px-4 pb-2 overflow-x-auto">
        {modules.map((mod) => (
          <button
            key={mod}
            onClick={() => setActiveModule(mod)}
            className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 ${
              activeModule === mod
                ? 'bg-indigo-600 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {t.modules[mod]}
          </button>
        ))}
      </div>
    </header>
  );
};
