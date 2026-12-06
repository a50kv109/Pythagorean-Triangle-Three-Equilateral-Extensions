/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import { X } from 'lucide-react';
import {
  CANONICAL_EQUILATERAL_SEMANTIC_CONTRACT,
  CANONICAL_NOTATION_CORRESPONDENCE_TABLE,
} from '../../canonical/semanticContract.ts';
import type { CanonicalEntryId, Translations } from '../../i18n/translations.ts';

interface NotationModalProps {
  isOpen: boolean;
  onClose: () => void;
  t: Translations;
}

export const NotationModal: React.FC<NotationModalProps> = ({ isOpen, onClose, t }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.notationModal.title}
    >
      <div className="bg-white rounded-2xl border border-slate-200 max-w-5xl w-full max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-900">{t.notationModal.title}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{t.notationModal.subtitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
            aria-label={t.notationModal.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 font-mono">
                {CANONICAL_EQUILATERAL_SEMANTIC_CONTRACT.baseStandard}
              </div>
              <p className="text-slate-600">{t.notationModal.contract.originSummary}</p>
              <p className="text-slate-600">{t.notationModal.contract.axisSideA}</p>
              <p className="text-slate-600">{t.notationModal.contract.axisSideB}</p>
              <p className="text-slate-600">{t.notationModal.contract.axisSideC}</p>
              <p className="text-slate-700 font-medium pt-1">
                {t.notationModal.contract.nonDegeneracy}
              </p>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
              <div className="font-bold text-slate-900 font-mono">
                {CANONICAL_EQUILATERAL_SEMANTIC_CONTRACT.extensionStandard}
              </div>
              <p className="text-slate-600">{t.notationModal.contract.extTa}</p>
              <p className="text-slate-600">{t.notationModal.contract.extTb}</p>
              <p className="text-slate-600">{t.notationModal.contract.extTc}</p>
              <p className="text-slate-700 font-medium pt-1">
                {t.notationModal.contract.boundaryRule}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-bold text-slate-900">{t.notationModal.tableTitle}</h3>
            <div className="border border-slate-200 rounded-xl overflow-x-auto">
              <table className="w-full text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th className="py-2.5 px-3 text-left font-semibold">
                      {t.notationModal.colCanonical}
                    </th>
                    <th className="py-2.5 px-3 text-left font-semibold">
                      {t.notationModal.colSymbol}
                    </th>
                    <th className="py-2.5 px-3 text-left font-semibold">
                      {t.notationModal.colCanonEquiv}
                    </th>
                    <th className="py-2.5 px-3 text-left font-semibold">
                      {t.notationModal.colLegacy}
                    </th>
                    <th className="py-2.5 px-3 text-left font-semibold">
                      {t.notationModal.colDefinition}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CANONICAL_NOTATION_CORRESPONDENCE_TABLE.map((row) => {
                    const entry = t.notationModal.entries[row.canonicalId as CanonicalEntryId];
                    return (
                      <tr key={row.canonicalId} className="hover:bg-slate-50">
                        <td className="py-2 px-3 font-mono font-semibold text-slate-900 whitespace-nowrap">
                          {row.canonicalId}
                        </td>
                        <td className="py-2 px-3 font-mono text-indigo-800 whitespace-nowrap">
                          {row.symbol}
                        </td>
                        <td className="py-2 px-3 text-slate-700">
                          {entry?.fourCirclesEquiv ?? row.fourCirclesCanonEquivalent}
                        </td>
                        <td className="py-2 px-3 font-mono text-[11px] text-slate-600">
                          {entry?.shadowMapping ?? row.oppositeSideShadowMapping}
                        </td>
                        <td className="py-2 px-3 text-slate-600">
                          {entry?.definition ?? row.definition}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
