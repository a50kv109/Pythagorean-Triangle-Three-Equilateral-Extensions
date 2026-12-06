/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  calculateCanonicalEquilateralPythagoras,
  calculateInscribedCirclesModel,
} from './canonical/index.ts';
import { BottomToolbar } from './components/common/BottomToolbar.tsx';
import { Header } from './components/common/Header.tsx';
import { GeometryBoard } from './components/geometry/GeometryBoard.tsx';
import { AreaExplorationPanel } from './components/panels/AreaExplorationPanel.tsx';
import { ControlsPanel } from './components/panels/ControlsPanel.tsx';
import { ExperimentsPanel } from './components/panels/ExperimentsPanel.tsx';
import { GeometricModelPanel } from './components/panels/GeometricModelPanel.tsx';
import { InscribedCirclesPanel } from './components/panels/InscribedCirclesPanel.tsx';
import { NotationModal } from './components/panels/NotationModal.tsx';
import { PythagorasTheoremPanel } from './components/panels/PythagorasTheoremPanel.tsx';
import { VerificationModal } from './components/panels/VerificationModal.tsx';
import { formatAdaptiveNumber } from './geometry/transforms.ts';
import {
  getTranslations,
  loadSavedLanguage,
  resolveLanguageCode,
  saveLanguage,
} from './i18n/translations.ts';
import { sanitizePositiveSide } from './math/inputValidation.ts';
import type {
  LabModuleId,
  LanguageCode,
  LayerVisibility,
  SavedExperimentConfig,
} from './types/lab.ts';

interface HistoryEntry {
  sideA: number;
  sideB: number;
}

const STORAGE_KEY = 'pythagoras_equilateral_saved_configs_v1';
const DEFAULT_SIDE_A = 4;
const DEFAULT_SIDE_B = 3;

function loadSavedConfigs(): SavedExperimentConfig[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export interface AppProps {
  initialLang?: LanguageCode;
}

export default function App({ initialLang }: AppProps) {
  const [lang, setLangState] = useState<LanguageCode>(() =>
    initialLang ? resolveLanguageCode(initialLang) : loadSavedLanguage()
  );
  const t = useMemo(() => getTranslations(lang), [lang]);

  const setLang = useCallback((next: LanguageCode) => {
    const resolved = resolveLanguageCode(next);
    setLangState(resolved);
    saveLanguage(resolved);
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const [sideA, setSideA] = useState<number>(DEFAULT_SIDE_A);
  const [sideB, setSideB] = useState<number>(DEFAULT_SIDE_B);
  const [precision, setPrecision] = useState<number>(6);
  const [autoFitOnPreset, setAutoFitOnPreset] = useState<boolean>(true);
  const [fitTriggerToken, setFitTriggerToken] = useState<number>(0);

  const [activeModule, setActiveModule] = useState<LabModuleId>('geometric_model');
  const [isRightPanelOpen, setIsRightPanelOpen] = useState<boolean>(true);
  const [isVerificationOpen, setIsVerificationOpen] = useState<boolean>(false);
  const [isNotationOpen, setIsNotationOpen] = useState<boolean>(false);

  const [layers, setLayers] = useState<LayerVisibility>({
    showRightTriangle: true,
    showTa: true,
    showTb: true,
    showTc: true,
    showInscribedCircles: false,
    showLabels: true,
    showAngles: true,
    showEqualTicks: true,
    showCentroids: false,
    showAltitudes: false,
    showGrid: true,
  });

  const handleSelectModule = useCallback((mod: LabModuleId) => {
    setActiveModule(mod);
    if (mod === 'inscribed_circles') {
      setLayers((prev) => (prev.showInscribedCircles ? prev : { ...prev, showInscribedCircles: true }));
    }
  }, []);

  // Undo / Redo history
  const [history, setHistory] = useState<HistoryEntry[]>([
    { sideA: DEFAULT_SIDE_A, sideB: DEFAULT_SIDE_B },
  ]);
  const [historyIdx, setHistoryIdx] = useState<number>(0);

  // Saved experiments
  const [savedConfigs, setSavedConfigs] = useState<SavedExperimentConfig[]>(() =>
    loadSavedConfigs()
  );

  // Step build animation
  const [isStepAnimating, setIsStepAnimating] = useState<boolean>(false);
  const [stepStage, setStepStage] = useState<number>(0);

  const svgBoardRef = useRef<SVGSVGElement | null>(null);

  const model = useMemo(
    () => calculateCanonicalEquilateralPythagoras(sideA, sideB),
    [sideA, sideB]
  );

  const inscribed = useMemo(() => calculateInscribedCirclesModel(model), [model]);

  const pushHistory = useCallback(
    (nextA: number, nextB: number) => {
      setHistory((prev) => {
        const sliced = prev.slice(0, historyIdx + 1);
        const last = sliced[sliced.length - 1];
        if (last && Math.abs(last.sideA - nextA) < 1e-12 && Math.abs(last.sideB - nextB) < 1e-12) {
          return sliced;
        }
        const updated = [...sliced, { sideA: nextA, sideB: nextB }].slice(-50);
        setHistoryIdx(updated.length - 1);
        return updated;
      });
    },
    [historyIdx]
  );

  const handleChangeSideA = useCallback(
    (val: number, commit = false) => {
      const clean = sanitizePositiveSide(val);
      setSideA(clean);
      if (commit) {
        pushHistory(clean, sideB);
      }
    },
    [sideB, pushHistory]
  );

  const handleChangeSideB = useCallback(
    (val: number, commit = false) => {
      const clean = sanitizePositiveSide(val);
      setSideB(clean);
      if (commit) {
        pushHistory(sideA, clean);
      }
    },
    [sideA, pushHistory]
  );

  const handleCommitDrag = useCallback(() => {
    pushHistory(sideA, sideB);
  }, [sideA, sideB, pushHistory]);

  const handleSetBoth = useCallback(
    (nextA: number, nextB: number, shouldFit = true) => {
      const cleanA = sanitizePositiveSide(nextA);
      const cleanB = sanitizePositiveSide(nextB);
      setSideA(cleanA);
      setSideB(cleanB);
      pushHistory(cleanA, cleanB);
      if (shouldFit) {
        setFitTriggerToken((n) => n + 1);
      }
    },
    [pushHistory]
  );

  const handleSwapLegs = useCallback(() => {
    handleSetBoth(sideB, sideA, autoFitOnPreset);
  }, [sideA, sideB, autoFitOnPreset, handleSetBoth]);

  const handleApplyScale = useCallback(
    (lambda: number) => {
      if (!Number.isFinite(lambda) || lambda <= 0) return;
      handleSetBoth(sideA * lambda, sideB * lambda, autoFitOnPreset);
    },
    [sideA, sideB, autoFitOnPreset, handleSetBoth]
  );

  const canUndo = historyIdx > 0;
  const canRedo = historyIdx < history.length - 1;

  const handleUndo = useCallback(() => {
    if (!canUndo) return;
    const prevIdx = historyIdx - 1;
    const entry = history[prevIdx];
    setHistoryIdx(prevIdx);
    setSideA(entry.sideA);
    setSideB(entry.sideB);
  }, [canUndo, history, historyIdx]);

  const handleRedo = useCallback(() => {
    if (!canRedo) return;
    const nextIdx = historyIdx + 1;
    const entry = history[nextIdx];
    setHistoryIdx(nextIdx);
    setSideA(entry.sideA);
    setSideB(entry.sideB);
  }, [canRedo, history, historyIdx]);

  const handleReset = useCallback(() => {
    handleSetBoth(DEFAULT_SIDE_A, DEFAULT_SIDE_B, true);
    setIsStepAnimating(false);
    setStepStage(0);
  }, [handleSetBoth]);

  // Keyboard Undo/Redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === 'y' || (e.shiftKey && e.key.toLowerCase() === 'z'))
      ) {
        e.preventDefault();
        handleRedo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  // Step build animation
  useEffect(() => {
    if (!isStepAnimating) {
      setStepStage(0);
      return;
    }
    setStepStage(1);
    let current = 1;
    const timer = setInterval(() => {
      current += 1;
      if (current > 4) {
        setStepStage(0);
        setIsStepAnimating(false);
        clearInterval(timer);
      } else {
        setStepStage(current);
      }
    }, 1150);
    return () => clearInterval(timer);
  }, [isStepAnimating]);

  // Persist saved configs
  const persistConfigs = (items: SavedExperimentConfig[]) => {
    setSavedConfigs(items);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  };

  const handleSaveConfig = useCallback(
    (name: string) => {
      const entry: SavedExperimentConfig = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        name,
        sideA,
        sideB,
        savedAt: new Date().toLocaleTimeString(),
      };
      persistConfigs([entry, ...savedConfigs]);
    },
    [sideA, sideB, savedConfigs]
  );

  const handleQuickSave = useCallback(() => {
    const label = `(${formatAdaptiveNumber(sideA, 3)}, ${formatAdaptiveNumber(sideB, 3)})`;
    handleSaveConfig(label);
  }, [sideA, sideB, handleSaveConfig]);

  const handleDeleteConfig = useCallback(
    (id: string) => {
      persistConfigs(savedConfigs.filter((c) => c.id !== id));
    },
    [savedConfigs]
  );

  // SVG & PNG Exports
  const handleExportSvg = useCallback(() => {
    const svg = svgBoardRef.current;
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pythagoras_equilateral_a${sideA}_b${sideB}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }, [sideA, sideB]);

  const handleExportPng = useCallback(() => {
    const svg = svgBoardRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const w = Math.max(800, rect.width || 1000);
    const h = Math.max(600, rect.height || 700);
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svg);
    const svgBlob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = w * 2;
      canvas.height = h * 2;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.scale(2, 2);
        ctx.drawImage(img, 0, 0, w, h);
        const pngUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.href = pngUrl;
        link.download = `pythagoras_equilateral_a${sideA}_b${sideB}.png`;
        link.click();
      }
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }, [sideA, sideB]);

  return (
    <div className="flex flex-col h-dvh w-full overflow-hidden bg-slate-100 text-slate-900 font-sans">
      <Header
        activeModule={activeModule}
        setActiveModule={handleSelectModule}
        onOpenVerificationModal={() => setIsVerificationOpen(true)}
        t={t}
      />

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Zone: Interactive Geometry Stage */}
        <section
          aria-label={t.aria.boardSection}
          className={`relative bg-white ${
            isRightPanelOpen
              ? 'flex-1 lg:flex-[1.35] h-[46vh] lg:h-full border-b lg:border-b-0 lg:border-r border-slate-200'
              : 'flex-1 h-full w-full'
          }`}
        >
          <GeometryBoard
            model={model}
            inscribed={inscribed}
            activeModule={activeModule}
            precision={precision}
            layers={layers}
            setLayers={setLayers}
            stepStage={stepStage}
            fitTriggerToken={fitTriggerToken}
            isRightPanelOpen={isRightPanelOpen}
            onToggleRightPanel={() => setIsRightPanelOpen((v) => !v)}
            onChangeSideA={handleChangeSideA}
            onChangeSideB={handleChangeSideB}
            onCommitDrag={handleCommitDrag}
            svgRefExternal={svgBoardRef}
            t={t}
          />
        </section>

        {/* Right Zone: Control & Concept Deck */}
        {isRightPanelOpen && (
          <aside
            aria-label={t.aria.panelAside}
            className="flex-1 lg:flex-[1] h-[54vh] lg:h-full overflow-y-auto bg-slate-50/80 p-4 space-y-4"
          >
            <ControlsPanel
              model={model}
              precision={precision}
              setPrecision={setPrecision}
              autoFitOnPreset={autoFitOnPreset}
              setAutoFitOnPreset={setAutoFitOnPreset}
              onChangeSideA={handleChangeSideA}
              onChangeSideB={handleChangeSideB}
              onSetBoth={handleSetBoth}
              onSwapLegs={handleSwapLegs}
              onApplyScale={handleApplyScale}
              lang={lang}
              t={t}
            />

            {activeModule === 'geometric_model' && (
              <>
                <PythagorasTheoremPanel model={model} precision={precision} t={t} />
                <GeometricModelPanel model={model} precision={precision} t={t} />
              </>
            )}

            {activeModule === 'pythagoras_theorem' && (
              <PythagorasTheoremPanel model={model} precision={precision} t={t} />
            )}

            {activeModule === 'area_exploration' && (
              <>
                <AreaExplorationPanel
                  model={model}
                  onChangeSideB={handleChangeSideB}
                  onSwapLegs={handleSwapLegs}
                  t={t}
                />
                <PythagorasTheoremPanel model={model} precision={precision} t={t} />
              </>
            )}

            {activeModule === 'inscribed_circles' && (
              <InscribedCirclesPanel
                model={model}
                inscribed={inscribed}
                precision={precision}
                showLayer={layers.showInscribedCircles}
                onToggleLayer={() =>
                  setLayers((prev) => ({
                    ...prev,
                    showInscribedCircles: !prev.showInscribedCircles,
                  }))
                }
                t={t}
              />
            )}

            {activeModule === 'experiments' && (
              <ExperimentsPanel
                model={model}
                savedConfigs={savedConfigs}
                onSaveConfig={handleSaveConfig}
                onDeleteConfig={handleDeleteConfig}
                onLoadConfig={(a, b) => handleSetBoth(a, b, autoFitOnPreset)}
                precision={precision}
                t={t}
              />
            )}
          </aside>
        )}
      </main>

      <BottomToolbar
        canUndo={canUndo}
        canRedo={canRedo}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onReset={handleReset}
        onQuickSave={handleQuickSave}
        onExportSvg={handleExportSvg}
        onExportPng={handleExportPng}
        isStepAnimating={isStepAnimating}
        onToggleStepAnimation={() => setIsStepAnimating((v) => !v)}
        onOpenNotationModal={() => setIsNotationOpen(true)}
        lang={lang}
        setLang={setLang}
        t={t}
      />

      <VerificationModal
        isOpen={isVerificationOpen}
        onClose={() => setIsVerificationOpen(false)}
        currentModel={model}
        currentInscribed={inscribed}
        onLoadConfig={(a, b) => handleSetBoth(a, b, autoFitOnPreset)}
        t={t}
      />

      <NotationModal
        isOpen={isNotationOpen}
        onClose={() => setIsNotationOpen(false)}
        t={t}
      />
    </div>
  );
}
