/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import type { LanguageCode } from '../types/lab.ts';

export interface PresetConfiguration {
  id: string;
  sideA: number; // vertical leg OA along +Oy
  sideB: number; // horizontal leg OB along +Ox
  titleRu: string;
  titleUk: string;
  titleEn: string;
  shortLabel: string;
  descriptionRu: string;
  descriptionUk: string;
  descriptionEn: string;
  category: 'classical' | 'symmetry' | 'asymmetric' | 'scale_extreme';
}

export const EQUILATERAL_PRESETS: PresetConfiguration[] = [
  {
    id: 'classic_4_3',
    sideA: 4,
    sideB: 3,
    titleRu: 'a = 4, b = 3, c = 5 (Египетский, эталон Four Circles)',
    titleUk: 'a = 4, b = 3, c = 5 (Єгипетський, еталон Four Circles)',
    titleEn: 'a = 4, b = 3, c = 5 (Egyptian Triple, Four Circles default)',
    shortLabel: '(4, 3, 5)',
    descriptionRu:
      'Эталонная конфигурация Four Circles: A=(0, 4) на +Y, B=(3, 0) на +X; S_a = 4√3, S_b = 9√3/4, S_c = 25√3/4.',
    descriptionUk:
      'Еталонна конфігурація Four Circles: A=(0, 4) на +Y, B=(3, 0) на +X; S_a = 4√3, S_b = 9√3/4, S_c = 25√3/4.',
    descriptionEn:
      'Four Circles reference preset: A=(0, 4) on +Y, B=(3, 0) on +X; S_a = 4√3, S_b = 9√3/4, S_c = 25√3/4.',
    category: 'classical',
  },
  {
    id: 'classic_3_4',
    sideA: 3,
    sideB: 4,
    titleRu: 'a = 3, b = 4, c = 5 (Египетский)',
    titleUk: 'a = 3, b = 4, c = 5 (Єгипетський)',
    titleEn: 'a = 3, b = 4, c = 5 (Egyptian Triple)',
    shortLabel: '(3, 4, 5)',
    descriptionRu:
      'A=(0, 3) на +Y, B=(4, 0) на +X: S_a = 9√3/4, S_b = 4√3, S_c = 25√3/4 = S_a + S_b.',
    descriptionUk:
      'A=(0, 3) на +Y, B=(4, 0) на +X: S_a = 9√3/4, S_b = 4√3, S_c = 25√3/4 = S_a + S_b.',
    descriptionEn:
      'A=(0, 3) on +Y, B=(4, 0) on +X: S_a = 9√3/4, S_b = 4√3, S_c = 25√3/4 = S_a + S_b.',
    category: 'classical',
  },
  {
    id: 'sym_4_4',
    sideA: 4,
    sideB: 4,
    titleRu: 'a = 4, b = 4, c = 4√2 (Симметричный)',
    titleUk: 'a = 4, b = 4, c = 4√2 (Симетричний)',
    titleEn: 'a = 4, b = 4, c = 4√2 (Symmetric Isosceles)',
    shortLabel: '(4, 4, 4√2)',
    descriptionRu: 'Равнобедренная конфигурация (α = β = 45°): S_a = S_b = 0.5 · S_c.',
    descriptionUk: 'Рівнобедрена конфігурація (α = β = 45°): S_a = S_b = 0.5 · S_c.',
    descriptionEn: 'Symmetric configuration (α = β = 45°): S_a = S_b = 0.5 · S_c.',
    category: 'symmetry',
  },
  {
    id: 'asym_1_10',
    sideA: 1,
    sideB: 10,
    titleRu: 'a = 1, b = 10, c = √101 (Вытянутый по +Ox)',
    titleUk: 'a = 1, b = 10, c = √101 (Витягнутий уздовж +Ox)',
    titleEn: 'a = 1, b = 10, c = √101 (Wide along +Ox)',
    shortLabel: '(1, 10)',
    descriptionRu:
      'Асимметрия t = b/a = 10: горизонтальный катет b=10, доля T_b = 100/101 ≈ 99.01%, T_a ≈ 0.99%.',
    descriptionUk:
      'Асиметрія t = b/a = 10: горизонтальний катет b=10, частка T_b = 100/101 ≈ 99.01%, T_a ≈ 0.99%.',
    descriptionEn:
      'Asymmetry t = b/a = 10: horizontal leg b=10, T_b share = 100/101 ≈ 99.01%, T_a ≈ 0.99%.',
    category: 'asymmetric',
  },
  {
    id: 'asym_10_1',
    sideA: 10,
    sideB: 1,
    titleRu: 'a = 10, b = 1, c = √101 (Вытянутый по +Oy)',
    titleUk: 'a = 10, b = 1, c = √101 (Витягнутий уздовж +Oy)',
    titleEn: 'a = 10, b = 1, c = √101 (Tall along +Oy)',
    shortLabel: '(10, 1)',
    descriptionRu:
      'Зеркальное вытягивание вдоль +Oy (t = b/a = 0.1): T_a и T_b меняются местами, S_c неизменна.',
    descriptionUk:
      'Дзеркальне витягування вздовж +Oy (t = b/a = 0.1): T_a і T_b міняються місцями, S_c незмінна.',
    descriptionEn:
      'Mirror stretch along +Oy (t = b/a = 0.1): T_a and T_b swap while S_c remains invariant.',
    category: 'asymmetric',
  },
  {
    id: 'micro_0003_0004',
    sideA: 0.003,
    sideB: 0.004,
    titleRu: 'a = 0.003, b = 0.004 (Микромасштаб 10⁻³)',
    titleUk: 'a = 0.003, b = 0.004 (Мікромасштаб 10⁻³)',
    titleEn: 'a = 0.003, b = 0.004 (Micro Scale 10⁻³)',
    shortLabel: '(0.003, 0.004)',
    descriptionRu:
      'Проверка адаптивной сетки и однородности площадей (λ = 10⁻³, площади × 10⁻⁶).',
    descriptionUk:
      'Перевірка адаптивної сітки та однорідності площ (λ = 10⁻³, площі × 10⁻⁶).',
    descriptionEn: 'Tests adaptive grid and area homogeneity (λ = 10⁻³, areas scale by 10⁻⁶).',
    category: 'scale_extreme',
  },
  {
    id: 'macro_100_1',
    sideA: 100,
    sideB: 1,
    titleRu: 'a = 100, b = 1 (Экстремальное отношение 100:1)',
    titleUk: 'a = 100, b = 1 (Екстремальне відношення 100:1)',
    titleEn: 'a = 100, b = 1 (Extreme 100:1 Ratio)',
    shortLabel: '(100, 1)',
    descriptionRu:
      'Граница домена t = 0.01 (a = 100 на +Y, b = 1 на +X): S_a/S_c = 10000/10001 ≈ 0.9999.',
    descriptionUk:
      'Межа домену t = 0.01 (a = 100 на +Y, b = 1 на +X): S_a/S_c = 10000/10001 ≈ 0.9999.',
    descriptionEn:
      'Domain boundary t = 0.01 (a = 100 on +Y, b = 1 on +X): S_a/S_c = 10000/10001 ≈ 0.9999.',
    category: 'scale_extreme',
  },
  {
    id: 'classic_5_12',
    sideA: 5,
    sideB: 12,
    titleRu: 'a = 5, b = 12, c = 13 (Пифагорова тройка)',
    titleUk: 'a = 5, b = 12, c = 13 (Піфагорова трійка)',
    titleEn: 'a = 5, b = 12, c = 13 (Pythagorean Triple)',
    shortLabel: '(5, 12, 13)',
    descriptionRu:
      'Целочисленная пифагорова тройка с вертикальным катетом a=5 и горизонтальным b=12.',
    descriptionUk:
      'Цілочисельна піфагорова трійка з вертикальним катетом a=5 (+Y) та горизонтальним b=12 (+X).',
    descriptionEn:
      'Integer Pythagorean triple with vertical leg a=5 (+Y) and horizontal leg b=12 (+X).',
    category: 'classical',
  },
];

export function getPresetTitle(preset: PresetConfiguration, lang: LanguageCode): string {
  if (lang === 'uk') return preset.titleUk || preset.titleRu || preset.titleEn;
  if (lang === 'en') return preset.titleEn || preset.titleRu;
  return preset.titleRu || preset.titleEn;
}

export function getPresetDescription(preset: PresetConfiguration, lang: LanguageCode): string {
  if (lang === 'uk') return preset.descriptionUk || preset.descriptionRu || preset.descriptionEn;
  if (lang === 'en') return preset.descriptionEn || preset.descriptionRu;
  return preset.descriptionRu || preset.descriptionEn;
}
