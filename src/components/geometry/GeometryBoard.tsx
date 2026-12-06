/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Compass,
  Info,
  Layers,
  Maximize2,
  PanelRightClose,
  PanelRightOpen,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { CanonicalInscribedCirclesModel } from '../../canonical/inscribedCirclesModel.ts';
import type {
  CanonicalEquilateralPythagorasModel,
  CanonicalPoint2D,
} from '../../canonical/types.ts';
import {
  computeFitViewport,
  MAX_VIEWPORT_SCALE,
  MIN_VIEWPORT_SCALE,
  preserveCenterOnResize,
  toMath,
  toScreen,
} from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import type { HoveredObject, LabModuleId, LayerVisibility } from '../../types/lab.ts';
import { CoordinateGrid } from './CoordinateGrid.tsx';
import { EquilateralTrianglesView } from './EquilateralTrianglesView.tsx';
import { InscribedCirclesView } from './InscribedCirclesView.tsx';
import { InteractivePoint } from './InteractivePoint.tsx';

interface GeometryBoardProps {
  model: CanonicalEquilateralPythagorasModel;
  inscribed: CanonicalInscribedCirclesModel;
  activeModule: LabModuleId;
  precision: number;
  layers: LayerVisibility;
  setLayers: React.Dispatch<React.SetStateAction<LayerVisibility>>;
  stepStage: number;
  fitTriggerToken: number;
  isRightPanelOpen: boolean;
  onToggleRightPanel: () => void;
  onChangeSideA: (val: number, commit?: boolean) => void;
  onChangeSideB: (val: number, commit?: boolean) => void;
  onCommitDrag: () => void;
  svgRefExternal?: React.RefObject<SVGSVGElement | null>;
  t: Translations;
}

function roundToAdaptiveDragStep(raw: number, currentScale: number): number {
  const safe = Math.max(1e-5, Math.min(1e5, raw));
  // Snap cleanly relative to current screen pixel density (~4px grid)
  const mathPer4Px = 4 / Math.max(currentScale, 1e-6);
  const power = 10 ** Math.floor(Math.log10(mathPer4Px));
  const step = Math.max(1e-5, power);
  return Number((Math.round(safe / step) * step).toPrecision(6));
}

export const GeometryBoard: React.FC<GeometryBoardProps> = ({
  model,
  inscribed,
  activeModule,
  precision,
  layers,
  setLayers,
  stepStage,
  fitTriggerToken,
  isRightPanelOpen,
  onToggleRightPanel,
  onChangeSideA,
  onChangeSideB,
  onCommitDrag,
  svgRefExternal,
  t,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const internalSvgRef = useRef<SVGSVGElement>(null);
  const svgRef = svgRefExternal || internalSvgRef;

  const [dimensions, setDimensions] = useState({ width: 840, height: 640 });
  const prevDimsRef = useRef({ width: 840, height: 640 });
  const [scale, setScale] = useState(40);
  const [originOffset, setOriginOffset] = useState<CanonicalPoint2D>({ x: 340, y: 380 });
  const [manualGridStep, setManualGridStep] = useState<number | null>(null);
  const [hoveredObj, setHoveredObj] = useState<HoveredObject | null>(null);
  const [activeDrag, setActiveDrag] = useState<'A' | 'B' | 'pan' | null>(null);

  const dragStartRef = useRef<{
    clientX: number;
    clientY: number;
    origOffset: CanonicalPoint2D;
  }>({ clientX: 0, clientY: 0, origOffset: { x: 0, y: 0 } });

  const didInitialFitRef = useRef(false);

  const handleFitView = useCallback(() => {
    const fit = computeFitViewport(model, dimensions.width, dimensions.height, 0.78);
    setScale(fit.scale);
    setOriginOffset(fit.origin);
  }, [model, dimensions.width, dimensions.height]);

  // Center-preserving ResizeObserver
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 20 && height > 20) {
          const prev = prevDimsRef.current;
          if (didInitialFitRef.current && (prev.width !== width || prev.height !== height)) {
            setOriginOffset((currOrigin) =>
              preserveCenterOnResize(currOrigin, scale, prev.width, prev.height, width, height)
            );
          }
          prevDimsRef.current = { width, height };
          setDimensions({ width, height });
        }
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [scale]);

  // Initial mount fit
  useEffect(() => {
    if (!didInitialFitRef.current && dimensions.width > 100 && dimensions.height > 100) {
      didInitialFitRef.current = true;
      handleFitView();
    }
  }, [dimensions.width, dimensions.height, handleFitView]);

  // External trigger (e.g. preset load or reset)
  useEffect(() => {
    if (fitTriggerToken > 0 && didInitialFitRef.current) {
      handleFitView();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitTriggerToken]);

  const handlePointerDownA = (e: React.PointerEvent<SVGGElement>) => {
    e.stopPropagation();
    setActiveDrag('A');
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerDownB = (e: React.PointerEvent<SVGGElement>) => {
    e.stopPropagation();
    setActiveDrag('B');
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handleBackgroundPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    setActiveDrag('pan');
    dragStartRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      origOffset: { ...originOffset },
    };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!activeDrag || !svgRef.current) return;
    if (activeDrag === 'pan') {
      const dx = e.clientX - dragStartRef.current.clientX;
      const dy = e.clientY - dragStartRef.current.clientY;
      setOriginOffset({
        x: dragStartRef.current.origOffset.x + dx,
        y: dragStartRef.current.origOffset.y + dy,
      });
      return;
    }

    const rect = svgRef.current.getBoundingClientRect();
    const mathP = toMath(
      { x: e.clientX - rect.left, y: e.clientY - rect.top },
      originOffset,
      scale
    );

    if (activeDrag === 'A') {
      // Vertex A = (0, a) moves strictly along +Oy -> updates sideA
      const nextA = roundToAdaptiveDragStep(mathP.y, scale);
      onChangeSideA(nextA, false);
    } else if (activeDrag === 'B') {
      // Vertex B = (b, 0) moves strictly along +Ox -> updates sideB
      const nextB = roundToAdaptiveDragStep(mathP.x, scale);
      onChangeSideB(nextB, false);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (activeDrag) {
      try {
        (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
      } catch {
        // ignore
      }
      if (activeDrag === 'A' || activeDrag === 'B') {
        onCommitDrag();
      }
      setActiveDrag(null);
    }
  };

  const handleWheel = (e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    if (!svgRef.current) return;
    const zoomFactor = e.deltaY < 0 ? 1.12 : 0.89;
    const newScale = Math.min(
      MAX_VIEWPORT_SCALE,
      Math.max(MIN_VIEWPORT_SCALE, scale * zoomFactor)
    );
    const rect = svgRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    setOriginOffset({
      x: mouseX - (mouseX - originOffset.x) * (newScale / scale),
      y: mouseY - (mouseY - originOffset.y) * (newScale / scale),
    });
    setScale(newScale);
  };

  const zoomAroundCenter = (factor: number) => {
    const newScale = Math.min(
      MAX_VIEWPORT_SCALE,
      Math.max(MIN_VIEWPORT_SCALE, scale * factor)
    );
    const cx = dimensions.width / 2;
    const cy = dimensions.height / 2;
    setOriginOffset({
      x: cx - (cx - originOffset.x) * (newScale / scale),
      y: cy - (cy - originOffset.y) * (newScale / scale),
    });
    setScale(newScale);
  };

  const pO = toScreen(model.triangle.vertexO, originOffset, scale);
  const pA = toScreen(model.triangle.vertexA, originOffset, scale);
  const pB = toScreen(model.triangle.vertexB, originOffset, scale);

  const toggleLayer = (key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full min-h-[320px] lg:min-h-[480px] bg-slate-50 overflow-hidden select-none flex flex-col"
    >
      {/* Top Board Toolbar */}
      <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        {/* Triangle & Layer toggles */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 pointer-events-auto max-w-full">
          <span className="text-[11px] font-semibold text-slate-500 px-2 flex items-center gap-1 whitespace-nowrap shrink-0">
            <Layers className="w-3.5 h-3.5 text-slate-400" /> {t.board.layers}
          </span>
          <button
            onClick={() => toggleLayer('showRightTriangle')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showRightTriangle
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {t.board.rightTri}
          </button>
          <button
            onClick={() => toggleLayer('showTa')}
            className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showTa ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            T_a
          </button>
          <button
            onClick={() => toggleLayer('showTb')}
            className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showTb ? 'bg-emerald-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            T_b
          </button>
          <button
            onClick={() => toggleLayer('showTc')}
            className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showTc ? 'bg-amber-600 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            T_c
          </button>
          <button
            onClick={() => toggleLayer('showInscribedCircles')}
            title={t.board.inscribedCirclesTitle}
            aria-pressed={layers.showInscribedCircles}
            className={`px-2 py-1 text-xs font-mono font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 border ${
              layers.showInscribedCircles
                ? 'bg-slate-900 text-white border-slate-900'
                : 'text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            {t.board.inscribedCircles}
          </button>
          <div className="w-px h-4 bg-slate-200 mx-0.5" />
          <button
            onClick={() => toggleLayer('showLabels')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showLabels ? 'bg-slate-200 text-slate-900' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {t.board.labels}
          </button>
          <button
            onClick={() => toggleLayer('showAngles')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showAngles ? 'bg-slate-200 text-slate-900' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {t.board.angles}
          </button>
          <button
            onClick={() => toggleLayer('showEqualTicks')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showEqualTicks
                ? 'bg-slate-200 text-slate-900'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {t.board.ticks}
          </button>
          <button
            onClick={() => toggleLayer('showAltitudes')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showAltitudes
                ? 'bg-slate-200 text-slate-900'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {t.board.altitudes}
          </button>
          <button
            onClick={() => toggleLayer('showCentroids')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showCentroids
                ? 'bg-slate-200 text-slate-900'
                : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {t.board.centroids}
          </button>
        </div>

        {/* Grid, Zoom, Fit & Panel toggle */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 pointer-events-auto ml-auto max-w-full">
          <button
            onClick={() => toggleLayer('showGrid')}
            className={`px-2 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              layers.showGrid ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:bg-slate-100'
            }`}
          >
            {t.board.grid}
          </button>
          <label className="flex items-center gap-1 px-1.5 text-[11px] text-slate-500 whitespace-nowrap shrink-0">
            <span>{t.board.gridStep}</span>
            <select
              aria-label={t.board.gridStep}
              className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[11px] font-mono text-slate-800"
              value={manualGridStep === null ? 'auto' : String(manualGridStep)}
              onChange={(e) =>
                setManualGridStep(e.target.value === 'auto' ? null : Number(e.target.value))
              }
            >
              <option value="auto">{t.board.auto}</option>
              <option value="0.001">0.001</option>
              <option value="0.01">0.01</option>
              <option value="0.1">0.1</option>
              <option value="0.5">0.5</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
            </select>
          </label>
          <div className="w-px h-4 bg-slate-200 mx-0.5" />
          <button
            onClick={() => zoomAroundCenter(1.18)}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md"
            title={t.board.zoomIn}
            aria-label={t.board.zoomIn}
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => zoomAroundCenter(0.84)}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md"
            title={t.board.zoomOut}
            aria-label={t.board.zoomOut}
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={handleFitView}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md"
            title={t.board.fitView}
            aria-label={t.board.fitView}
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleFitView}
            className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-md"
            title={t.actions.reset}
            aria-label={t.actions.reset}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <div className="hidden lg:block w-px h-4 bg-slate-200 mx-0.5" />
          <button
            onClick={onToggleRightPanel}
            className="hidden lg:flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 rounded-md whitespace-nowrap shrink-0"
            title={isRightPanelOpen ? t.actions.expandBoard : t.actions.showPanel}
          >
            {isRightPanelOpen ? (
              <PanelRightClose className="w-4 h-4" />
            ) : (
              <>
                <PanelRightOpen className="w-4 h-4" />
                <span>{t.actions.showPanel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Step Build Banner if active */}
      {stepStage > 0 && (
        <div className="absolute top-16 left-3 z-10 bg-indigo-900 text-white px-3 py-1.5 rounded-lg text-xs font-medium pointer-events-none">
          {t.board.stepBannerPrefix} {stepStage}/4 ·{' '}
          {stepStage === 1
            ? t.board.step1
            : stepStage === 2
            ? t.board.step2
            : stepStage === 3
            ? t.board.step3
            : t.board.step4}
        </div>
      )}

      {/* Interactive SVG Canvas */}
      <svg
        ref={svgRef}
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
        className={`w-full h-full bg-slate-50 cursor-crosshair ${
          activeDrag === 'pan' ? 'cursor-grabbing' : ''
        }`}
        onPointerDown={handleBackgroundPointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onWheel={handleWheel}
      >
        <CoordinateGrid
          width={dimensions.width}
          height={dimensions.height}
          origin={originOffset}
          scale={scale}
          gridStep={manualGridStep}
          showGrid={layers.showGrid}
          showAxes={true}
        />

        <EquilateralTrianglesView
          model={model}
          origin={originOffset}
          scale={scale}
          layers={layers}
          precision={precision}
          stepStage={stepStage}
          activeModule={activeModule}
          onHoverObject={setHoveredObj}
          t={t}
        />

        <InscribedCirclesView
          inscribed={inscribed}
          origin={originOffset}
          scale={scale}
          layers={layers}
          precision={precision}
          stepStage={stepStage}
          activeModule={activeModule}
          onHoverObject={setHoveredObj}
          t={t}
        />

        {/* Fixed Right-Angle Vertex O = (0, 0) */}
        <circle
          cx={pO.x}
          cy={pO.y}
          r="5"
          fill="#1e293b"
          stroke="#ffffff"
          strokeWidth="2"
          className="cursor-pointer"
          onPointerEnter={() =>
            setHoveredObj({
              id: 'vertex-O',
              title: t.hover.vertexO,
              details: t.hover.vertexODetails,
              category: 'vertex',
            })
          }
          onPointerLeave={() => setHoveredObj(null)}
        />

        {/* Interactive Vertex A = (0, a) strictly on +Oy */}
        <InteractivePoint
          id="handle-vertex-A"
          name="A"
          point={pA}
          mathCoord={model.triangle.vertexA}
          color="#2563eb"
          axisConstraint="y-axis"
          hoverTitle={t.hover.vertexA}
          hoverInstruction={t.hover.dragY}
          isDragging={activeDrag === 'A'}
          onPointerDown={handlePointerDownA}
          onNudge={(sign) => {
            const step = Math.max(1e-4, model.triangle.sideA * 0.05);
            onChangeSideA(Math.max(1e-4, model.triangle.sideA + sign * step), true);
          }}
          onHoverObject={setHoveredObj}
        />

        {/* Interactive Vertex B = (b, 0) strictly on +Ox */}
        <InteractivePoint
          id="handle-vertex-B"
          name="B"
          point={pB}
          mathCoord={model.triangle.vertexB}
          color="#059669"
          axisConstraint="x-axis"
          hoverTitle={t.hover.vertexB}
          hoverInstruction={t.hover.dragX}
          isDragging={activeDrag === 'B'}
          labelPlacement="bottom-right"
          onPointerDown={handlePointerDownB}
          onNudge={(sign) => {
            const step = Math.max(1e-4, model.triangle.sideB * 0.05);
            onChangeSideB(Math.max(1e-4, model.triangle.sideB + sign * step), true);
          }}
          onHoverObject={setHoveredObj}
        />
      </svg>

      {/* Bottom HUD */}
      <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="hidden sm:flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600">
          <Compass className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          <span>{t.board.dragHint}</span>
        </div>
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-slate-200 text-xs max-w-lg truncate">
          <Info className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          {hoveredObj ? (
            <span className="truncate">
              <strong className="text-slate-900">{hoveredObj.title}:</strong>{' '}
              <span className="text-slate-600 font-mono text-[11px]">{hoveredObj.details}</span>
            </span>
          ) : (
            <span className="text-slate-500">{t.board.hoverDefault}</span>
          )}
        </div>
      </div>
    </div>
  );
};
