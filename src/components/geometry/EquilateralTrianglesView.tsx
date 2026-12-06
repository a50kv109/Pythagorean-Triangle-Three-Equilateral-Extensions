/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import type {
  CanonicalEquilateralPythagorasModel,
  CanonicalEquilateralTriangle,
  CanonicalPoint2D,
} from '../../canonical/types.ts';
import { formatAdaptiveNumber, toScreen } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import type { HoveredObject, LayerVisibility } from '../../types/lab.ts';

interface EquilateralTrianglesViewProps {
  model: CanonicalEquilateralPythagorasModel;
  origin: CanonicalPoint2D;
  scale: number;
  layers: LayerVisibility;
  precision: number;
  stepStage: number; // 0 = all normal; 1..4 = step build highlight
  activeModule: string;
  onHoverObject: (obj: HoveredObject | null) => void;
  t: Translations;
}

function describeAngleSector(
  cx: number,
  cy: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  radius: number
): string {
  const a1 = Math.atan2(p1y - cy, p1x - cx);
  const a2 = Math.atan2(p2y - cy, p2x - cx);
  let diff = a2 - a1;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  const sweepFlag = diff >= 0 ? 1 : 0;
  const x1 = cx + radius * Math.cos(a1);
  const y1 = cy + radius * Math.sin(a1);
  const x2 = cx + radius * Math.cos(a2);
  const y2 = cy + radius * Math.sin(a2);
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 ${sweepFlag} ${x2} ${y2} Z`;
}

function renderEqualTicks(
  p1: CanonicalPoint2D,
  p2: CanonicalPoint2D,
  count: number,
  stroke: string
): React.ReactNode {
  const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
  if (len < 34) return null;
  const ux = (p2.x - p1.x) / len;
  const uy = (p2.y - p1.y) / len;
  const nx = -uy;
  const ny = ux;
  const midX = (p1.x + p2.x) / 2;
  const midY = (p1.y + p2.y) / 2;
  const spacing = 4.5;
  const tickHalf = 4.5;
  const ticks: React.ReactNode[] = [];
  for (let i = 0; i < count; i++) {
    const offset = (i - (count - 1) / 2) * spacing;
    const cx = midX + ux * offset;
    const cy = midY + uy * offset;
    ticks.push(
      <line
        key={`tick-${i}`}
        x1={cx - nx * tickHalf}
        y1={cy - ny * tickHalf}
        x2={cx + nx * tickHalf}
        y2={cy + ny * tickHalf}
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinecap="round"
        className="pointer-events-none"
      />
    );
  }
  return ticks;
}

interface EqStyle {
  fill: string;
  stroke: string;
  textClass: string;
  tickCount: number;
  hoverTitle: string;
}

export const EquilateralTrianglesView: React.FC<EquilateralTrianglesViewProps> = ({
  model,
  origin,
  scale,
  layers,
  precision,
  stepStage,
  activeModule,
  onHoverObject,
  t,
}) => {
  const { triangle, triangleTa, triangleTb, triangleTc } = model;
  const pO = toScreen(triangle.vertexO, origin, scale);
  const pA = toScreen(triangle.vertexA, origin, scale);
  const pB = toScreen(triangle.vertexB, origin, scale);

  const renderEquilateral = (
    tri: CanonicalEquilateralTriangle,
    visible: boolean,
    style: EqStyle,
    stageVisible: boolean,
    emphasized: boolean
  ) => {
    if (!visible || !stageVisible) return null;
    const s0 = toScreen(tri.vertices[0], origin, scale);
    const s1 = toScreen(tri.vertices[1], origin, scale);
    const s2 = toScreen(tri.vertices[2], origin, scale); // exterior apex
    const sMid = toScreen(tri.baseMidpoint, origin, scale);
    const sCentroid = toScreen(tri.centroid, origin, scale);

    const sidePx = tri.sideLength * scale;
    const arcR = Math.min(18, sidePx * 0.2);

    const placeLabelsOutsideEdge = layers.showInscribedCircles && sidePx > 46;
    const freeEdgeMidX = (s0.x + s2.x) / 2;
    const freeEdgeMidY = (s0.y + s2.y) / 2;
    const outDx = freeEdgeMidX - sCentroid.x;
    const outDy = freeEdgeMidY - sCentroid.y;
    const outLen = Math.hypot(outDx, outDy) || 1;
    const outNx = outDx / outLen;
    const outNy = outDy / outLen;

    const labelAnchorX = placeLabelsOutsideEdge ? freeEdgeMidX + outNx * 16 : sCentroid.x;
    const labelAnchorY = placeLabelsOutsideEdge ? freeEdgeMidY + outNy * 16 : sCentroid.y;
    const labelTextAnchor: 'start' | 'middle' | 'end' = placeLabelsOutsideEdge
      ? outNx < -0.25
        ? 'end'
        : outNx > 0.25
        ? 'start'
        : 'middle'
      : 'middle';
    const angleLabelFactor = 0.36;

    const fillOpacity = emphasized
      ? 0.24
      : activeModule === 'pythagoras_theorem'
      ? 0.18
      : activeModule === 'inscribed_circles'
      ? 0.08
      : 0.12;

    return (
      <g key={tri.id} className="equilateral-triangle-group">
        {/* Main polygon */}
        <polygon
          points={`${s0.x},${s0.y} ${s1.x},${s1.y} ${s2.x},${s2.y}`}
          fill={style.fill}
          fillOpacity={fillOpacity}
          stroke={style.stroke}
          strokeWidth={emphasized ? 2.6 : 2}
          strokeLinejoin="round"
          className="cursor-pointer transition-opacity duration-150"
          onPointerEnter={() =>
            onHoverObject({
              id: `eq-${tri.id}`,
              title: style.hoverTitle,
              details: `${tri.sideLabel}=${formatAdaptiveNumber(
                tri.sideLength,
                precision
              )} · ${tri.areaSymbol}=${formatAdaptiveNumber(tri.area, precision)} · 60°×3 · ${
                tri.apexLabel
              }=(${formatAdaptiveNumber(tri.exteriorApex.x, 3)}, ${formatAdaptiveNumber(
                tri.exteriorApex.y,
                3
              )})`,
              category: 'equilateral',
            })
          }
          onPointerLeave={() => onHoverObject(null)}
        />

        {/* Altitude from base midpoint to exterior apex */}
        {layers.showAltitudes && sidePx > 24 && (
          <line
            x1={sMid.x}
            y1={sMid.y}
            x2={s2.x}
            y2={s2.y}
            stroke={style.stroke}
            strokeWidth="1.2"
            strokeDasharray="4,3"
            opacity="0.7"
            className="pointer-events-none"
          />
        )}

        {/* 60 deg angle arcs at all 3 vertices */}
        {layers.showAngles && arcR >= 7 && (
          <g className="pointer-events-none" opacity="0.75">
            <path
              d={describeAngleSector(s0.x, s0.y, s1.x, s1.y, s2.x, s2.y, arcR)}
              fill={style.fill}
              fillOpacity="0.18"
              stroke={style.stroke}
              strokeWidth="1"
            />
            <path
              d={describeAngleSector(s1.x, s1.y, s0.x, s0.y, s2.x, s2.y, arcR)}
              fill={style.fill}
              fillOpacity="0.18"
              stroke={style.stroke}
              strokeWidth="1"
            />
            <path
              d={describeAngleSector(s2.x, s2.y, s0.x, s0.y, s1.x, s1.y, arcR)}
              fill={style.fill}
              fillOpacity="0.18"
              stroke={style.stroke}
              strokeWidth="1"
            />
            {sidePx > 85 && (
              <text
                x={s2.x + (sCentroid.x - s2.x) * angleLabelFactor}
                y={s2.y + (sCentroid.y - s2.y) * angleLabelFactor + 3}
                textAnchor="middle"
                stroke="#f8fafc"
                strokeWidth="3"
                style={{ paintOrder: 'stroke' }}
                className={`text-[10px] font-mono font-semibold ${style.textClass}`}
              >
                60°
              </text>
            )}
          </g>
        )}

        {/* Equal side tick marks */}
        {layers.showEqualTicks && (
          <g>
            {renderEqualTicks(s0, s2, style.tickCount, style.stroke)}
            {renderEqualTicks(s1, s2, style.tickCount, style.stroke)}
          </g>
        )}

        {/* Centroid marker */}
        {layers.showCentroids && (
          <circle
            cx={sCentroid.x}
            cy={sCentroid.y}
            r="3"
            fill={style.stroke}
            stroke="#ffffff"
            strokeWidth="1.2"
            className="pointer-events-none"
          />
        )}

        {/* Exterior apex dot + label */}
        <circle
          cx={s2.x}
          cy={s2.y}
          r="3.8"
          fill={style.stroke}
          stroke="#ffffff"
          strokeWidth="1.5"
          className="pointer-events-none"
        />

        {layers.showLabels && (
          <>
            <text
              x={s2.x + (s2.x - sCentroid.x >= 0 ? 8 : -8)}
              y={s2.y + (s2.y - sCentroid.y >= 0 ? 14 : -8)}
              textAnchor={s2.x - sCentroid.x >= 0 ? 'start' : 'end'}
              stroke="#f8fafc"
              strokeWidth="3.5"
              style={{ paintOrder: 'stroke' }}
              className={`text-[11px] font-mono font-semibold ${style.textClass} select-none pointer-events-none`}
            >
              {tri.apexLabel}
            </text>

            {/* Triangle ID and area label (placed cleanly outside free lateral edge [v0,v2] when inscribed circles are shown) */}
            <text
              x={labelAnchorX}
              y={labelAnchorY - 4}
              textAnchor={labelTextAnchor}
              stroke="#f8fafc"
              strokeWidth="4"
              style={{ paintOrder: 'stroke' }}
              className={`text-xs font-mono font-bold ${style.textClass} select-none pointer-events-none`}
            >
              {tri.id === 'Ta' ? 'T_a' : tri.id === 'Tb' ? 'T_b' : 'T_c'}
            </text>
            {sidePx > 46 && (
              <text
                x={labelAnchorX}
                y={labelAnchorY + 11}
                textAnchor={labelTextAnchor}
                stroke="#f8fafc"
                strokeWidth="3.5"
                style={{ paintOrder: 'stroke' }}
                className={`text-[10px] font-mono font-semibold ${style.textClass} select-none pointer-events-none tabular-nums`}
              >
                {tri.areaSymbol} = {formatAdaptiveNumber(tri.area, Math.min(precision, 5))}
              </text>
            )}
          </>
        )}
      </g>
    );
  };

  // Step build stage filtering:
  // stage 0: all enabled; stage 1: triangle OAB only; stage 2: +Ta; stage 3: +Tb; stage 4: +Tc
  const showTaStage = stepStage === 0 || stepStage >= 2;
  const showTbStage = stepStage === 0 || stepStage >= 3;
  const showTcStage = stepStage === 0 || stepStage >= 4;

  // Right angle indicator size at O
  const legAPx = triangle.sideA * scale;
  const legBPx = triangle.sideB * scale;
  const raSize = Math.min(18, Math.min(legAPx, legBPx) * 0.28);

  // Acute angle arc radius inside OAB
  const triArcR = Math.min(24, Math.min(legAPx, legBPx) * 0.4);

  return (
    <g className="pythagoras-equilateral-scene">
      {/* Three exterior equilateral triangles (color-matched to Pythagoras — Four Circles) */}
      {renderEquilateral(
        triangleTa,
        layers.showTa,
        {
          fill: '#2563eb',
          stroke: '#2563eb',
          textClass: 'fill-blue-800',
          tickCount: 1,
          hoverTitle: t.hover.eqTa,
        },
        showTaStage,
        stepStage === 2
      )}
      {renderEquilateral(
        triangleTb,
        layers.showTb,
        {
          fill: '#059669',
          stroke: '#059669',
          textClass: 'fill-emerald-800',
          tickCount: 2,
          hoverTitle: t.hover.eqTb,
        },
        showTbStage,
        stepStage === 3
      )}
      {renderEquilateral(
        triangleTc,
        layers.showTc,
        {
          fill: '#d97706',
          stroke: '#d97706',
          textClass: 'fill-amber-800',
          tickCount: 3,
          hoverTitle: t.hover.eqTc,
        },
        showTcStage,
        stepStage === 4
      )}

      {/* Central canonical right triangle OAB */}
      {layers.showRightTriangle && (
        <g className="canonical-right-triangle">
          <polygon
            points={`${pO.x},${pO.y} ${pA.x},${pA.y} ${pB.x},${pB.y}`}
            fill="#4f46e5"
            fillOpacity={stepStage === 1 ? 0.22 : 0.1}
            stroke="#312e81"
            strokeWidth={stepStage === 1 ? 3 : 2.25}
            strokeLinejoin="round"
            className="cursor-pointer"
            onPointerEnter={() =>
              onHoverObject({
                id: 'right-triangle-OAB',
                title: t.hover.rightTriangle,
                details: `a=${formatAdaptiveNumber(triangle.sideA, precision)}, b=${formatAdaptiveNumber(
                  triangle.sideB,
                  precision
                )}, c=${formatAdaptiveNumber(triangle.sideC, precision)}, S_△=${formatAdaptiveNumber(
                  triangle.triangleArea,
                  precision
                )}`,
                category: 'triangle',
              })
            }
            onPointerLeave={() => onHoverObject(null)}
          />

          {/* Right angle square at origin O = (0, 0) */}
          {raSize > 6 && (
            <path
              d={`M ${pO.x} ${pO.y - raSize} L ${pO.x + raSize} ${pO.y - raSize} L ${pO.x + raSize} ${pO.y}`}
              fill="none"
              stroke="#312e81"
              strokeWidth="1.5"
              className="pointer-events-none"
            />
          )}

          {/* Acute angle arcs alpha (at A) and beta (at B) */}
          {layers.showAngles && triArcR > 9 && (
            <g className="pointer-events-none">
              <path
                d={describeAngleSector(pA.x, pA.y, pO.x, pO.y, pB.x, pB.y, triArcR)}
                fill="#4f46e5"
                fillOpacity="0.16"
                stroke="#4338ca"
                strokeWidth="1"
              />
              <path
                d={describeAngleSector(pB.x, pB.y, pO.x, pO.y, pA.x, pA.y, triArcR)}
                fill="#4f46e5"
                fillOpacity="0.16"
                stroke="#4338ca"
                strokeWidth="1"
              />
              {legAPx > 70 && legBPx > 70 && (
                <>
                  <text
                    x={pA.x + 12}
                    y={pA.y + 24}
                    stroke="#f8fafc"
                    strokeWidth="3"
                    style={{ paintOrder: 'stroke' }}
                    className="text-[10px] font-mono font-semibold fill-indigo-900"
                  >
                    α={triangle.angleAlphaDeg.toFixed(1)}°
                  </text>
                  <text
                    x={pB.x - 14}
                    y={pB.y - 10}
                    textAnchor="end"
                    stroke="#f8fafc"
                    strokeWidth="3"
                    style={{ paintOrder: 'stroke' }}
                    className="text-[10px] font-mono font-semibold fill-indigo-900"
                  >
                    β={triangle.angleBetaDeg.toFixed(1)}°
                  </text>
                </>
              )}
            </g>
          )}

          {/* Hit targets for vertical leg OA (sideA), horizontal leg OB (sideB), hypotenuse AB (sideC) */}
          <line
            x1={pO.x}
            y1={pO.y}
            x2={pA.x}
            y2={pA.y}
            stroke="transparent"
            strokeWidth="12"
            className="cursor-pointer"
            onPointerEnter={() =>
              onHoverObject({
                id: 'side-a',
                title: t.hover.sideA,
                details: `a = |OA| = ${formatAdaptiveNumber(
                  triangle.sideA,
                  precision
                )} · S_a = ${formatAdaptiveNumber(model.areaSa, precision)}`,
                category: 'segment',
              })
            }
            onPointerLeave={() => onHoverObject(null)}
          />
          <line
            x1={pO.x}
            y1={pO.y}
            x2={pB.x}
            y2={pB.y}
            stroke="transparent"
            strokeWidth="12"
            className="cursor-pointer"
            onPointerEnter={() =>
              onHoverObject({
                id: 'side-b',
                title: t.hover.sideB,
                details: `b = |OB| = ${formatAdaptiveNumber(
                  triangle.sideB,
                  precision
                )} · S_b = ${formatAdaptiveNumber(model.areaSb, precision)}`,
                category: 'segment',
              })
            }
            onPointerLeave={() => onHoverObject(null)}
          />
          <line
            x1={pA.x}
            y1={pA.y}
            x2={pB.x}
            y2={pB.y}
            stroke="transparent"
            strokeWidth="12"
            className="cursor-pointer"
            onPointerEnter={() =>
              onHoverObject({
                id: 'side-c',
                title: t.hover.sideC,
                details: `c = |AB| = ${formatAdaptiveNumber(
                  triangle.sideC,
                  precision
                )} · S_c = ${formatAdaptiveNumber(model.areaSc, precision)}`,
                category: 'segment',
              })
            }
            onPointerLeave={() => onHoverObject(null)}
          />

          {/* Side labels placed cleanly along vertical OA (a, blue), horizontal OB (b, emerald), hypotenuse AB (c, amber) */}
          {layers.showLabels && (
            <>
              <text
                x={pO.x + 8}
                y={(pO.y + pA.y) / 2}
                textAnchor="start"
                dominantBaseline="middle"
                stroke="#f8fafc"
                strokeWidth="4"
                style={{ paintOrder: 'stroke' }}
                className="text-xs font-mono font-bold fill-blue-800 select-none pointer-events-none tabular-nums"
              >
                a = {formatAdaptiveNumber(triangle.sideA, Math.min(precision, 5))}
              </text>
              <text
                x={(pO.x + pB.x) / 2}
                y={pO.y - 8}
                textAnchor="middle"
                stroke="#f8fafc"
                strokeWidth="4"
                style={{ paintOrder: 'stroke' }}
                className="text-xs font-mono font-bold fill-emerald-800 select-none pointer-events-none tabular-nums"
              >
                b = {formatAdaptiveNumber(triangle.sideB, Math.min(precision, 5))}
              </text>
              <text
                x={(pA.x + pB.x) / 2 - (triangle.sideA / triangle.sideC) * 14}
                y={(pA.y + pB.y) / 2 + (triangle.sideB / triangle.sideC) * 14}
                textAnchor="middle"
                dominantBaseline="middle"
                stroke="#f8fafc"
                strokeWidth="4"
                style={{ paintOrder: 'stroke' }}
                className="text-xs font-mono font-bold fill-amber-800 select-none pointer-events-none tabular-nums"
              >
                c = {formatAdaptiveNumber(triangle.sideC, Math.min(precision, 5))}
              </text>
            </>
          )}
        </g>
      )}
    </g>
  );
};
