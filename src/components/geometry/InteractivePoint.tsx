/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import React, { useState } from 'react';
import type { CanonicalPoint2D } from '../../canonical/types.ts';
import { formatAdaptiveNumber } from '../../geometry/transforms.ts';
import type { HoveredObject } from '../../types/lab.ts';

interface InteractivePointProps {
  id: string;
  name: string;
  point: CanonicalPoint2D;
  mathCoord: CanonicalPoint2D;
  color: string;
  axisConstraint: 'x-axis' | 'y-axis';
  hoverTitle: string;
  hoverInstruction: string;
  isDragging?: boolean;
  labelPlacement?: 'top-right' | 'bottom-right';
  onPointerDown: (e: React.PointerEvent<SVGGElement>) => void;
  onNudge?: (deltaSign: 1 | -1) => void;
  onHoverObject?: (obj: HoveredObject | null) => void;
}

export const InteractivePoint: React.FC<InteractivePointProps> = ({
  id,
  name,
  point,
  mathCoord,
  color,
  axisConstraint,
  hoverTitle,
  hoverInstruction,
  isDragging = false,
  labelPlacement = 'top-right',
  onPointerDown,
  onNudge,
  onHoverObject,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const radius = isDragging ? 8 : isHovered ? 7 : 5.5;
  const coordText = `${name} (${formatAdaptiveNumber(mathCoord.x, 3)}, ${formatAdaptiveNumber(
    mathCoord.y,
    3
  )})`;

  const handleEnter = () => {
    setIsHovered(true);
    onHoverObject?.({
      id,
      title: hoverTitle,
      details: `${coordText} · ${hoverInstruction}`,
      category: 'vertex',
    });
  };

  const handleLeave = () => {
    setIsHovered(false);
    onHoverObject?.(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGGElement>) => {
    if (!onNudge) return;
    if (
      (axisConstraint === 'y-axis' && e.key === 'ArrowUp') ||
      (axisConstraint === 'x-axis' && e.key === 'ArrowRight')
    ) {
      e.preventDefault();
      onNudge(1);
    } else if (
      (axisConstraint === 'y-axis' && e.key === 'ArrowDown') ||
      (axisConstraint === 'x-axis' && e.key === 'ArrowLeft')
    ) {
      e.preventDefault();
      onNudge(-1);
    }
  };

  const labelOffsetX = 11;
  const labelOffsetY = labelPlacement === 'bottom-right' ? 18 : -10;

  return (
    <g
      id={id}
      className="cursor-grab active:cursor-grabbing focus:outline-none"
      onPointerDown={onPointerDown}
      onPointerEnter={handleEnter}
      onPointerLeave={handleLeave}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="slider"
      aria-label={hoverTitle}
      aria-valuetext={coordText}
    >
      {(isHovered || isDragging) && (
        <circle
          cx={point.x}
          cy={point.y}
          r={radius + 7}
          fill={color}
          fillOpacity={isDragging ? 0.3 : 0.18}
        />
      )}

      {isDragging && axisConstraint === 'y-axis' && (
        <line
          x1={point.x}
          y1={-5000}
          x2={point.x}
          y2={5000}
          stroke={color}
          strokeWidth="1"
          strokeDasharray="3,3"
          opacity="0.55"
        />
      )}
      {isDragging && axisConstraint === 'x-axis' && (
        <line
          x1={-5000}
          y1={point.y}
          x2={5000}
          y2={point.y}
          stroke={color}
          strokeWidth="1"
          strokeDasharray="3,3"
          opacity="0.55"
        />
      )}

      {/* Large hit target for accessible touch/mouse dragging */}
      <circle cx={point.x} cy={point.y} r={16} fill="transparent" />

      {/* Core handle */}
      <circle
        cx={point.x}
        cy={point.y}
        r={radius}
        fill={color}
        stroke="#ffffff"
        strokeWidth="2.5"
      />

      <text
        x={point.x + labelOffsetX}
        y={point.y + labelOffsetY}
        stroke="#f8fafc"
        strokeWidth="4"
        style={{ paintOrder: 'stroke' }}
        className="text-[11px] font-mono font-bold fill-slate-900 select-none pointer-events-none"
      >
        {coordText}
      </text>
    </g>
  );
};
