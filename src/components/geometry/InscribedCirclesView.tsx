/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React from 'react';
import type {
  CanonicalInscribedCircle,
  CanonicalInscribedCirclesModel,
} from '../../canonical/inscribedCirclesModel.ts';
import type { CanonicalPoint2D } from '../../canonical/types.ts';
import { formatAdaptiveNumber, toScreen } from '../../geometry/transforms.ts';
import type { Translations } from '../../i18n/translations.ts';
import type { HoveredObject, LayerVisibility } from '../../types/lab.ts';

interface InscribedCirclesViewProps {
  inscribed: CanonicalInscribedCirclesModel;
  origin: CanonicalPoint2D;
  scale: number;
  layers: LayerVisibility;
  precision: number;
  stepStage: number;
  activeModule: string;
  onHoverObject: (obj: HoveredObject | null) => void;
  t: Translations;
}

/**
 * Renders the INSCRIBED_CIRCLES_PROPORTIONALITY_V1 visual overlay (K_a, K_b, K_c)
 * inside T_a, T_b, T_c using the exact shared world-to-screen coordinate transform.
 * Draws: circles, centers (I_a, I_b, I_c), perpendicular radius segments, right-angle
 * tangency ticks, all 3 tangency points per circle, and non-overlapping r_a/r_b/r_c labels.
 */
export const InscribedCirclesView: React.FC<InscribedCirclesViewProps> = ({
  inscribed,
  origin,
  scale,
  layers,
  precision,
  stepStage,
  activeModule,
  onHoverObject,
  t,
}) => {
  if (!layers.showInscribedCircles) return null;

  const isFocused = activeModule === 'inscribed_circles';
  const showTaStage = stepStage === 0 || stepStage >= 2;
  const showTbStage = stepStage === 0 || stepStage >= 3;
  const showTcStage = stepStage === 0 || stepStage >= 4;

  const items: Array<{
    circle: CanonicalInscribedCircle;
    visible: boolean;
    stageVisible: boolean;
    /** Index of lateral tangency point chosen for the primary radius segment to avoid triangle label overlap */
    radiusTangentIdx: 0 | 1 | 2;
    textClass: string;
    hoverTitle: string;
  }> = [
    {
      circle: inscribed.circleKa,
      visible: layers.showTa,
      stageVisible: showTaStage,
      radiusTangentIdx: 1, // lateral edge [A, E_a] (upper-left inside Q-II)
      textClass: 'fill-blue-900',
      hoverTitle: t.hover.circleKa,
    },
    {
      circle: inscribed.circleKb,
      visible: layers.showTb,
      stageVisible: showTbStage,
      radiusTangentIdx: 1, // lateral edge [B, E_b] (lower-right inside Q-IV)
      textClass: 'fill-emerald-900',
      hoverTitle: t.hover.circleKb,
    },
    {
      circle: inscribed.circleKc,
      visible: layers.showTc,
      stageVisible: showTcStage,
      radiusTangentIdx: 1, // lateral edge [B, E_c] (right exterior edge inside Q-I)
      textClass: 'fill-amber-900',
      hoverTitle: t.hover.circleKc,
    },
  ];

  return (
    <g className="inscribed-circles-layer" data-layer="INSCRIBED_CIRCLES_PROPORTIONALITY_V1">
      {items.map(({ circle, visible, stageVisible, radiusTangentIdx, textClass, hoverTitle }) => {
        if (!visible || !stageVisible) return null;

        const sCenter = toScreen(circle.center, origin, scale);
        const radiusPx = circle.radius * scale;
        if (!Number.isFinite(radiusPx) || radiusPx < 0.75) return null;

        const sTangents = circle.tangentPoints.map((pt) => toScreen(pt, origin, scale));
        const sRadEnd = sTangents[radiusTangentIdx];
        const sBaseTan = sTangents[0];

        // Unit vector from center toward chosen tangent point (in screen pixels)
        const rdx = sRadEnd.x - sCenter.x;
        const rdy = sRadEnd.y - sCenter.y;
        const rLen = Math.hypot(rdx, rdy) || 1;
        const ux = rdx / rLen;
        const uy = rdy / rLen;
        // Perpendicular tangent direction along the triangle side, oriented away from exterior apex
        const rawTx = -uy;
        const rawTy = ux;
        const awaySign =
          rawTx * (sBaseTan.x - sCenter.x) + rawTy * (sBaseTan.y - sCenter.y) >= 0 ? 1 : -1;
        const tx = rawTx * awaySign;
        const ty = rawTy * awaySign;

        // Small right-angle tick at tangency foot when circle is big enough
        const sqSize = Math.min(7, radiusPx * 0.22);

        // Non-overlapping midpoint for r_a / r_b / r_c label (oriented toward base vertex, away from apex)
        const labelOffset = Math.min(13, Math.max(9, radiusPx * 0.24));
        const midX = (sCenter.x + sRadEnd.x) / 2 + tx * labelOffset;
        const midY = (sCenter.y + sRadEnd.y) / 2 + ty * labelOffset;

        const hoverPayload: HoveredObject = {
          id: `inscribed-${circle.id}`,
          title: hoverTitle,
          details: `${t.hover.circleBelongsTo} ${circle.triangleSymbol} · ${
            circle.radiusSymbol
          }=${formatAdaptiveNumber(circle.radius, precision)} · ${
            t.hover.diameterShort
          }=${formatAdaptiveNumber(circle.diameter, precision)} · ${
            circle.circumferenceSymbol
          }=${formatAdaptiveNumber(circle.circumference, precision)} · ${
            circle.areaSymbol
          }=${formatAdaptiveNumber(circle.area, precision)}`,
          category: 'circle',
        };

        return (
          <g key={circle.id} className={`inscribed-circle-${circle.id}`}>
            {/* Inscribed circle */}
            <circle
              cx={sCenter.x}
              cy={sCenter.y}
              r={radiusPx}
              fill={circle.color}
              fillOpacity={isFocused ? 0.16 : 0.09}
              stroke={circle.color}
              strokeWidth={isFocused ? 2.1 : 1.6}
              strokeDasharray={isFocused ? undefined : '5,3'}
              className="cursor-pointer transition-opacity duration-150"
              onPointerEnter={() => onHoverObject(hoverPayload)}
              onPointerLeave={() => onHoverObject(null)}
            />

            {/* Perpendicular radius segment from incenter to lateral side tangency point */}
            {radiusPx > 10 && (
              <>
                <line
                  x1={sCenter.x}
                  y1={sCenter.y}
                  x2={sRadEnd.x}
                  y2={sRadEnd.y}
                  stroke={circle.color}
                  strokeWidth={isFocused ? 1.8 : 1.4}
                  strokeLinecap="round"
                  className="pointer-events-none"
                />
                {sqSize >= 3.5 && (
                  <path
                    d={`M ${sRadEnd.x - ux * sqSize} ${sRadEnd.y - uy * sqSize} L ${
                      sRadEnd.x - ux * sqSize + tx * sqSize
                    } ${sRadEnd.y - uy * sqSize + ty * sqSize} L ${sRadEnd.x + tx * sqSize} ${
                      sRadEnd.y + ty * sqSize
                    }`}
                    fill="none"
                    stroke={circle.color}
                    strokeWidth="1"
                    opacity="0.8"
                    className="pointer-events-none"
                  />
                )}
              </>
            )}

            {/* All 3 exact tangency points on the 3 sides of the equilateral triangle */}
            {radiusPx > 14 &&
              sTangents.map((pt, idx) => (
                <circle
                  key={`tan-${idx}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={idx === radiusTangentIdx ? 2.8 : 2.2}
                  fill="#ffffff"
                  stroke={circle.color}
                  strokeWidth="1.4"
                  className="pointer-events-none"
                />
              ))}

            {/* Incenter dot (angle-bisector intersection) */}
            {radiusPx > 5 && (
              <circle
                cx={sCenter.x}
                cy={sCenter.y}
                r={isFocused ? 3.3 : 2.7}
                fill={circle.color}
                stroke="#ffffff"
                strokeWidth="1.4"
                className="pointer-events-none"
              />
            )}

            {/* Non-overlapping labels: r_a/r_b/r_c along radius + K_a/K_b/K_c badge */}
            {layers.showLabels && radiusPx > 26 && (
              <>
                <text
                  x={midX}
                  y={midY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  stroke="#f8fafc"
                  strokeWidth="3.5"
                  style={{ paintOrder: 'stroke' }}
                  className={`text-[10px] font-mono font-bold ${textClass} select-none pointer-events-none tabular-nums`}
                >
                  {circle.radiusSymbol}
                  {radiusPx > 62 ? `=${formatAdaptiveNumber(circle.radius, 3)}` : ''}
                </text>
                {radiusPx > 32 && (
                  <text
                    x={sCenter.x - ux * Math.min(22, radiusPx * 0.44)}
                    y={sCenter.y - uy * Math.min(22, radiusPx * 0.44) + 3}
                    textAnchor="middle"
                    stroke="#f8fafc"
                    strokeWidth="3.5"
                    style={{ paintOrder: 'stroke' }}
                    className={`text-[10px] font-mono font-semibold ${textClass} select-none pointer-events-none`}
                  >
                    {circle.symbol}
                  </text>
                )}
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};
