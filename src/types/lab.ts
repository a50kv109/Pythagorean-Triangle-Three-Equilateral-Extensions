/**
 * @license
 * SPDX-License-Identifier: MIT
 */

export type LabModuleId =
  | 'geometric_model'
  | 'pythagoras_theorem'
  | 'area_exploration'
  | 'inscribed_circles'
  | 'experiments';

export type LanguageCode = 'ru' | 'uk' | 'en';

export interface LayerVisibility {
  showRightTriangle: boolean;
  showTa: boolean;
  showTb: boolean;
  showTc: boolean;
  showInscribedCircles: boolean;
  showLabels: boolean;
  showAngles: boolean;
  showEqualTicks: boolean;
  showCentroids: boolean;
  showAltitudes: boolean;
  showGrid: boolean;
}

export interface HoveredObject {
  id: string;
  title: string;
  details: string;
  category: 'vertex' | 'segment' | 'triangle' | 'equilateral' | 'circle';
}

export interface SavedExperimentConfig {
  id: string;
  name: string;
  sideA: number;
  sideB: number;
  savedAt: string;
  note?: string;
}
