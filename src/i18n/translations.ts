/**
 * @license
 * SPDX-License-Identifier: MIT
 */

import type { InscribedCircleInvariantId } from '../canonical/inscribedCirclesModel.ts';
import type { CanonicalEquilateralInvariantId } from '../canonical/types.ts';
import type { LanguageCode, LabModuleId } from '../types/lab.ts';

export type { LanguageCode };

export const SUPPORTED_LANGUAGES: readonly LanguageCode[] = ['ru', 'uk', 'en'] as const;
export const DEFAULT_LANGUAGE: LanguageCode = 'ru';
export const LANGUAGE_STORAGE_KEY = 'pythagoras_equilateral_lang_v1';

export interface InvariantText {
  name: string;
  description: string;
}

export interface NotationEntryText {
  fourCirclesEquiv: string;
  shadowMapping: string;
  definition: string;
}

export type CanonicalEntryId =
  | 'triangle.vertexO'
  | 'triangle.vertexA'
  | 'triangle.vertexB'
  | 'triangle.sideA'
  | 'triangle.sideB'
  | 'triangle.sideC'
  | 'triangle.angleAlphaDeg'
  | 'triangle.angleBetaDeg'
  | 'triangle.shapeRatio'
  | 'triangleTa'
  | 'triangleTb'
  | 'triangleTc'
  | 'areaSa / areaSb / areaSc';

export interface Translations {
  brandTitle: string;
  languageName: string;
  aria: {
    boardSection: string;
    panelAside: string;
    languageSwitcher: string;
  };
  modules: Record<LabModuleId, string>;
  verifyButton: string;
  actions: {
    undo: string;
    redo: string;
    reset: string;
    save: string;
    savedFeedback: string;
    exportSvg: string;
    exportPng: string;
    exportJson: string;
    exportCsv: string;
    stepBuild: string;
    stopAnim: string;
    notation: string;
    expandBoard: string;
    showPanel: string;
    swapLegs: string;
    apply: string;
    delete: string;
  };
  board: {
    layers: string;
    rightTri: string;
    grid: string;
    gridStep: string;
    auto: string;
    labels: string;
    angles: string;
    ticks: string;
    centroids: string;
    altitudes: string;
    zoomIn: string;
    zoomOut: string;
    fitView: string;
    dragHint: string;
    hoverDefault: string;
    stepBannerPrefix: string;
    step1: string;
    step2: string;
    step3: string;
    step4: string;
    inscribedCircles: string;
    inscribedCirclesTitle: string;
  };
  controls: {
    title: string;
    sideALabel: string;
    sideBLabel: string;
    scaleLabel: string;
    precisionLabel: string;
    hypotenuseLabel: string;
    shapeRatioLabel: string;
    domainLabel: string;
    domainLevel1: string;
    domainLevel2: string;
    domainExtended: string;
    autoFitToggle: string;
    presetsTitle: string;
  };
  modelPanel: {
    title: string;
    subtitle: string;
    rightTriangleTitle: string;
    onLegA: string;
    onLegB: string;
    onHypotenuse: string;
    equilateralTableTitle: string;
    colObject: string;
    colSide: string;
    colAngles: string;
    colArea: string;
    colExteriorApex: string;
    apexFormulasTitle: string;
  };
  theorem: {
    title: string;
    subtitle: string;
    invariantHolds: string;
    invariantAlert: string;
    lawNote: string;
    areaTa: string;
    areaTb: string;
    areaSum: string;
    areaTc: string;
    diffLabel: string;
    relErrorLabel: string;
    visualComparison: string;
    derivationTitle: string;
  };
  exploration: {
    title: string;
    subtitle: string;
    shareTa: string;
    shareTb: string;
    ratioAreas: string;
    symmetryState: string;
    symmetricLabel: string;
    asymmetricLabel: string;
    curveTitle: string;
    curveClickHint: string;
    curveNote: string;
  };
  experiments: {
    title: string;
    subtitle: string;
    saveCurrent: string;
    configNamePlaceholder: string;
    benchmarksTitle: string;
    savedTitle: string;
    noSaved: string;
    compareTitle: string;
    colConfig: string;
    colStatus: string;
    statusPass: string;
    statusFail: string;
  };
  verificationModal: {
    title: string;
    subtitle: string;
    currentModelTitle: string;
    benchmarkTitle: string;
    colChecks: string;
    close: string;
    passed: string;
    failed: string;
    inscribedSectionTitle: string;
  };
  invariants: Record<CanonicalEquilateralInvariantId, InvariantText>;
  inscribedInvariants: Record<InscribedCircleInvariantId, InvariantText>;
  inscribedCircles: {
    title: string;
    subtitle: string;
    layerVisible: string;
    layerHidden: string;
    twoLevelsTitle: string;
    linearTag: string;
    quadraticTag: string;
    linearSummary: string;
    quadraticSummary: string;
    nonAdditivityNote: string;
    constantsLabel: string;
    checksTitle: string;
    checkRadiiProp: string;
    checkLengthsProp: string;
    checkAreasPyth: string;
    checkOk: string;
    checkErr: string;
    areaComparisonTitle: string;
    linearContrastTitle: string;
    paramsTableTitle: string;
    colParam: string;
    colFormula: string;
    colValue: string;
    rowRadiusKa: string;
    rowRadiusKb: string;
    rowRadiusKc: string;
    rowLengthKa: string;
    rowLengthKb: string;
    rowLengthKc: string;
    rowAreaKa: string;
    rowAreaKb: string;
    rowAreaKc: string;
    ratiosTableTitle: string;
    colRatio: string;
    colTheory: string;
    colActual: string;
    colType: string;
    typeConstant: string;
    typeShapeDependent: string;
    quadraticChecksTitle: string;
    proofsTitle: string;
    expandAll: string;
    collapseAll: string;
    stepLabel: string;
    proof1Title: string;
    proof1Summary: string;
    proof1Step1: string;
    proof1Step2: string;
    proof1Step3: string;
    proof2Title: string;
    proof2Summary: string;
    proof2Step1: string;
    proof2Step2: string;
    proof2Step3: string;
    proof3Title: string;
    proof3Summary: string;
    proof3Step1: string;
    proof3Step2: string;
    proof3Step3: string;
    scopeNote: string;
  };
  notationModal: {
    title: string;
    subtitle: string;
    contractTitle: string;
    tableTitle: string;
    colCanonical: string;
    colSymbol: string;
    colStandard: string;
    colCanonEquiv: string;
    colLegacy: string;
    colDefinition: string;
    close: string;
    contract: {
      originSummary: string;
      axisSideA: string;
      axisSideB: string;
      axisSideC: string;
      nonDegeneracy: string;
      extTa: string;
      extTb: string;
      extTc: string;
      boundaryRule: string;
    };
    entries: Record<CanonicalEntryId, NotationEntryText>;
  };
  hover: {
    vertexO: string;
    vertexODetails: string;
    vertexA: string;
    vertexB: string;
    dragY: string;
    dragX: string;
    sideA: string;
    sideB: string;
    sideC: string;
    rightTriangle: string;
    eqTa: string;
    eqTb: string;
    eqTc: string;
    circleKa: string;
    circleKb: string;
    circleKc: string;
    circleBelongsTo: string;
    diameterShort: string;
  };
  errors: {
    invalidSide: string;
    invalidScale: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  ru: {
    brandTitle: 'Пифагор · Равносторонние треугольники',
    languageName: 'Русский',
    aria: {
      boardSection: 'Интерактивная геометрическая сцена равносторонних треугольников',
      panelAside: 'Панель управления и числового наблюдения',
      languageSwitcher: 'Выбор языка интерфейса',
    },
    modules: {
      geometric_model: '01. Модель',
      pythagoras_theorem: '02. Теорема Пифагора',
      area_exploration: '03. Площади',
      inscribed_circles: '04. Окружности',
      experiments: '05. Эксперименты',
    },
    verifyButton: 'Проверка инвариантов',
    actions: {
      undo: 'Назад',
      redo: 'Вперёд',
      reset: 'Сброс',
      save: 'Сохранить',
      savedFeedback: 'Сохранено',
      exportSvg: 'SVG',
      exportPng: 'PNG',
      exportJson: 'JSON',
      exportCsv: 'CSV',
      stepBuild: 'Пошагово',
      stopAnim: 'Стоп',
      notation: 'Канон и обозначения',
      expandBoard: 'Расширить чертёж',
      showPanel: 'Показать панель',
      swapLegs: 'Поменять катеты (a ↔ b)',
      apply: 'Открыть',
      delete: 'Удалить',
    },
    board: {
      layers: 'Слои',
      rightTri: '△OAB',
      grid: 'Сетка',
      gridStep: 'Шаг',
      auto: 'Авто',
      labels: 'Подписи',
      angles: 'Углы',
      ticks: 'Равенство сторон',
      centroids: 'Центроиды',
      altitudes: 'Высоты',
      zoomIn: 'Приблизить',
      zoomOut: 'Отдалить',
      fitView: 'Вписать в экран',
      dragHint:
        'Перетаскивайте вершины A (по +Oy, катет a) и B (по +Ox, катет b) · Колесо мыши — масштаб · Фон — панорамирование',
      hoverDefault:
        'Наведите курсор на вершину, сторону или равносторонний треугольник для инспекции координат',
      stepBannerPrefix: 'Этап построения',
      step1: '△OAB (∠O = 90°)',
      step2: 'T_a на OA (+Y)',
      step3: 'T_b на OB (+X)',
      step4: 'T_c на AB · S_c = S_a + S_b',
      inscribedCircles: 'K_a,b,c',
      inscribedCirclesTitle: 'Показать или скрыть вписанные окружности K_a, K_b, K_c',
    },
    controls: {
      title: 'Параметры прямоугольного треугольника △OAB',
      sideALabel: 'Катет a = |OA| (по +Oy, вертикальный)',
      sideBLabel: 'Катет b = |OB| (по +Ox, горизонтальный)',
      scaleLabel: 'Однородный масштаб λ',
      precisionLabel: 'Точность вывода (знаков)',
      hypotenuseLabel: 'Гипотенуза c = |AB|',
      shapeRatioLabel: 'Параметр формы t = b / a',
      domainLabel: 'Область допустимых значений',
      domainLevel1: 'Уровень 1 · Визуальный',
      domainLevel2: 'Уровень 2 · Исследовательский',
      domainExtended: 'Вне стандартного домена',
      autoFitToggle: 'Автоподбор области при пресетах',
      presetsTitle: 'Контрольные конфигурации',
    },
    modelPanel: {
      title: '01. Каноническая геометрическая модель',
      subtitle:
        'Внешние равносторонние треугольники построены в едином каноне Pythagoras — Four Circles: O=(0,0), A=(0,a) на +Y, B=(b,0) на +X.',
      rightTriangleTitle: 'Прямоугольный треугольник △OAB',
      onLegA: 'На катете a (OA, +Y)',
      onLegB: 'На катете b (OB, +X)',
      onHypotenuse: 'На гипотенузе c (AB)',
      equilateralTableTitle: 'Три внешних равносторонних треугольника',
      colObject: 'Объект',
      colSide: 'Сторона',
      colAngles: 'Углы',
      colArea: 'Площадь',
      colExteriorApex: 'Внешняя вершина',
      apexFormulasTitle: 'Аналитические координаты внешних вершин',
    },
    theorem: {
      title: '02. Аддитивный закон площадей',
      subtitle:
        'Центральный инвариант: S_c = S_a + S_b для равносторонних треугольников на сторонах △OAB.',
      invariantHolds: 'Инвариант выполнен',
      invariantAlert: 'Расхождение',
      lawNote:
        'Зависимость является аддитивной для площадей (и квадратичной по длинам сторон), а не линейной пропорциональностью.',
      areaTa: 'Площадь T_a (на катете a = |OA|, +Y)',
      areaTb: 'Площадь T_b (на катете b = |OB|, +X)',
      areaSum: 'Сумма площадей S_a + S_b',
      areaTc: 'Площадь T_c (на гипотенузе c = |AB|)',
      diffLabel: 'Разность (S_a + S_b) − S_c',
      relErrorLabel: 'Относительная невязка |ΔS| / S_c',
      visualComparison: 'Визуальное сравнение площадей',
      derivationTitle: 'Аналитический вывод инварианта',
    },
    exploration: {
      title: '03. Исследование долей и симметрии',
      subtitle: 'Как пропорция катетов t = b/a распределяет площадь S_c между T_a и T_b.',
      shareTa: 'Доля S_a / S_c = cos²α',
      shareTb: 'Доля S_b / S_c = sin²α',
      ratioAreas: 'Отношение S_a / S_b = (a/b)²',
      symmetryState: 'Режим конфигурации',
      symmetricLabel: 'Симметричная (a = b, α = β = 45°)',
      asymmetricLabel: 'Асимметричная (a ≠ b)',
      curveTitle: 'Кривая вкладов S_a/S_c и S_b/S_c от угла α = ∠OAB ∈ (0°, 90°)',
      curveClickHint: 'Нажмите на график для выбора угла α',
      curveNote:
        'Независимо от масштаба λ нормированные доли всегда удовлетворяют S_a/S_c + S_b/S_c = 1.',
    },
    experiments: {
      title: '05. Эксперименты и сравнение конфигураций',
      subtitle:
        'Проверьте эталонные значения и сохраняйте собственные конфигурации для сопоставления.',
      saveCurrent: 'Сохранить текущую',
      configNamePlaceholder: 'Название эксперимента',
      benchmarksTitle: 'Обязательные расчётные конфигурации',
      savedTitle: 'Журнал сохранённых экспериментов',
      noSaved: 'Пока нет сохранённых конфигураций. Нажмите «Сохранить текущую».',
      compareTitle: 'Сравнение с текущей конфигурацией',
      colConfig: 'Конфигурация',
      colStatus: 'Инвариант',
      statusPass: 'OK',
      statusFail: 'ОШИБКА',
    },
    verificationModal: {
      title: 'Верификация математических и геометрических инвариантов',
      subtitle:
        'Проверка текущего состояния стенда и всех контрольных конфигураций по канону Pythagoras — Four Circles',
      currentModelTitle: 'Текущая конфигурация на чертеже',
      benchmarkTitle: 'Матрица контрольных расчётов (Golden Benchmarks)',
      colChecks: 'Проверки',
      close: 'Закрыть',
      passed: 'ПРОЙДЕНО',
      failed: 'ОШИБКА',
      inscribedSectionTitle: 'Слой вписанных окружностей (IC-01 — IC-10)',
    },
    invariants: {
      canon_oab_axis_orientation: {
        name: 'Ориентация канона Four Circles (a > 0, b > 0; O=(0,0), A=(0,a) на +Y, B=(b,0) на +X)',
        description: 'Невырожденный △OAB с вершинами строго на положительных полуосях.',
      },
      right_triangle_orthogonality: {
        name: 'Ортогональность △OAB (∠O = 90°, c² = a² + b², t = b/a)',
        description: 'Катеты OA и OB перпендикулярны, α + β = 90°, c = √(a² + b²).',
      },
      boundary_side_incidence: {
        name: 'Принадлежность граничных точек сторонам (T_a ∈ OA, T_b ∈ OB, T_c ∈ AB)',
        description: 'Основания и середины оснований T_a, T_b, T_c лежат строго на OA, OB и AB.',
      },
      equilateral_side_equality: {
        name: 'Равенство сторон треугольников (T_a, T_b, T_c)',
        description: 'Все три стороны внутри каждого из T_a, T_b, T_c равны a, b и c.',
      },
      equilateral_angles_60: {
        name: 'Внутренние углы равносторонних треугольников (все 9 углов = 60°)',
        description: 'Каждый угол треугольников T_a, T_b, T_c равен 60°.',
      },
      exterior_non_overlapping: {
        name: 'Строго внешние полуплоскости (E_a.x < 0, E_b.y < 0, a·E_c.x + b·E_c.y > a·b)',
        description: 'Вершины E_a, E_b, E_c лежат строго во внешних полуплоскостях и совпадают с аналитическими формулами.',
      },
      equilateral_area_formula: {
        name: 'Формула площади равностороннего треугольника S = (√3/4)·x²',
        description: 'Площади S_a, S_b, S_c точно соответствуют (√3/4)·a², (√3/4)·b², (√3/4)·c².',
      },
      pythagorean_additive_area_law: {
        name: 'Аддитивный закон площадей Пифагора: S_c = S_a + S_b',
        description: 'Сумма площадей T_a и T_b равна площади T_c с машинной точностью.',
      },
      area_shares_unity: {
        name: 'Нормированные доли площадей: S_a/S_c (cos²α) + S_b/S_c (sin²α) = 1',
        description: 'Доли согласованы с углами α и β и в сумме дают единицу.',
      },
    },
    inscribedInvariants: {
      'IC-01': {
        name: 'IC-01: Положительность радиусов (r_a, r_b, r_c > 0)',
        description: 'Все три вписанные окружности невырождены и имеют конечный положительный радиус.',
      },
      'IC-02': {
        name: 'IC-02: Касание трёх сторон и внешние квадранты (K_a, K_b, K_c)',
        description: 'Перпендикуляры от центров I_a, I_b, I_c до всех трёх сторон равны r_a, r_b, r_c.',
      },
      'IC-03': {
        name: 'IC-03: Линейная пропорциональность радиусов (r_a/a = r_b/b = r_c/c = √3/6)',
        description: 'Отношение радиуса к стороне постоянно и равно k_r = √3/6.',
      },
      'IC-04': {
        name: 'IC-04: Линейная пропорциональность длин (L_a/a = L_b/b = L_c/c = π/√3)',
        description: 'Отношение длины окружности к стороне постоянно и равно k_L = π/√3.',
      },
      'IC-05': {
        name: 'IC-05: Теорема Пифагора для квадратов радиусов (r_c² = r_a² + r_b²)',
        description: 'Квадраты радиусов складываются по Пифагору (при этом r_a + r_b > r_c).',
      },
      'IC-06': {
        name: 'IC-06: Теорема Пифагора для квадратов длин (L_c² = L_a² + L_b²)',
        description: 'Квадраты длин окружностей складываются по Пифагору (при этом L_a + L_b > L_c).',
      },
      'IC-07': {
        name: 'IC-07: Аддитивный закон площадей окружностей (C_c = C_a + C_b)',
        description: 'Сумма площадей K_a и K_b равна площади K_c с машинной точностью.',
      },
      'IC-08': {
        name: 'IC-08: Доля площади K_a (C_a / C_c = cos²α)',
        description: 'Совпадает с a²/c² = cos²(∠OAB).',
      },
      'IC-09': {
        name: 'IC-09: Доля площади K_b (C_b / C_c = sin²α)',
        description: 'Совпадает с b²/c² = sin²(∠OAB).',
      },
      'IC-10': {
        name: 'IC-10: Устойчивость при динамическом изменении a и b',
        description: 'Все инварианты IC-01 — IC-09 сохраняются при обмене сторон, масштабировании и асимметрии.',
      },
    },
    inscribedCircles: {
      title: '04. Закономерности вписанных окружностей',
      subtitle:
        'Переход от линейной пропорциональности радиусов и длин окружностей K_a, K_b, K_c к квадратичному равенству их площадей C_c = C_a + C_b.',
      layerVisible: 'Слой K_a,b,c включён',
      layerHidden: 'Показать слой K_a,b,c',
      twoLevelsTitle: 'Два уровня математических отношений',
      linearTag: 'Линейный уровень',
      quadraticTag: 'Квадратичный уровень',
      linearSummary: 'Радиусы и длины прямо пропорциональны сторонам a, b, c (складываются их квадраты).',
      quadraticSummary: 'Площади окружностей пропорциональны квадратам сторон и сохраняют теорему Пифагора.',
      nonAdditivityNote:
        'Важно: радиусы и длины окружностей нельзя складывать напрямую (r_a + r_b > r_c, L_a + L_b > L_c) — пифагоровское равенство выполняется для их квадратов и площадей.',
      constantsLabel: 'Константы пропорциональности',
      checksTitle: 'Динамическая проверка закономерностей',
      checkRadiiProp: 'Пропорциональность радиусов: r_a/a = r_b/b = r_c/c',
      checkLengthsProp: 'Пропорциональность длин: L_a/a = L_b/b = L_c/c',
      checkAreasPyth: 'Пифагоровское равенство площадей: C_c = C_a + C_b',
      checkOk: 'Выполнено',
      checkErr: 'Расхождение',
      areaComparisonTitle: 'Сравнение площадей C_a + C_b и C_c',
      linearContrastTitle: 'Контраст: линейная сумма r_a + r_b превышает r_c',
      paramsTableTitle: 'Параметры вписанных окружностей',
      colParam: 'Параметр',
      colFormula: 'Формула',
      colValue: 'Значение',
      rowRadiusKa: 'Радиус K_a (⊂ T_a)',
      rowRadiusKb: 'Радиус K_b (⊂ T_b)',
      rowRadiusKc: 'Радиус K_c (⊂ T_c)',
      rowLengthKa: 'Длина L_a (K_a)',
      rowLengthKb: 'Длина L_b (K_b)',
      rowLengthKc: 'Длина L_c (K_c)',
      rowAreaKa: 'Площадь C_a (K_a)',
      rowAreaKb: 'Площадь C_b (K_b)',
      rowAreaKc: 'Площадь C_c (K_c)',
      ratiosTableTitle: 'Контрольные отношения',
      colRatio: 'Отношение',
      colTheory: 'Теория',
      colActual: 'Факт',
      colType: 'Характер',
      typeConstant: 'Константа',
      typeShapeDependent: 'От формы α',
      quadraticChecksTitle: 'Квадратичные тождества линейных величин',
      proofsTitle: 'Пошаговые доказательства',
      expandAll: 'Раскрыть все',
      collapseAll: 'Свернуть',
      stepLabel: 'Шаг',
      proof1Title: 'Доказательство 1. Линейная пропорциональность радиусов',
      proof1Summary: 'r = (√3 / 6)·s ⇒ r_a/a = r_b/b = r_c/c = √3/6',
      proof1Step1: 'Высота равностороннего треугольника со стороной s равна h = (√3/2)·s.',
      proof1Step2: 'Биссектрисы совпадают с медианами и высотами, поэтому центр вписанной окружности I лежит на расстоянии h/3 от каждой стороны.',
      proof1Step3: 'Следовательно, r = h/3 = (√3/6)·s с одинаковым коэффициентом k_r = √3/6 для T_a, T_b и T_c.',
      proof2Title: 'Доказательство 2. Линейная пропорциональность длин окружностей',
      proof2Summary: 'L = (π / √3)·s ⇒ L_a/a = L_b/b = L_c/c, L_c² = L_a² + L_b²',
      proof2Step1: 'Длина любой окружности связана с радиусом формулой L = 2πr.',
      proof2Step2: 'Подставляем r = (√3/6)·s: получаем L = 2π·(√3/6)·s = (π/√3)·s с константой k_L = π/√3.',
      proof2Step3: 'Так как L_x линейна по x, длины не складываются (L_a + L_b > L_c), но их квадраты удовлетворяют L_c² = L_a² + L_b².',
      proof3Title: 'Доказательство 3. Равенство площадей окружностей',
      proof3Summary: 'C = (π / 12)·s² ⇒ C_c = C_a + C_b',
      proof3Step1: 'Подставляем r = (√3/6)·s в формулу площади круга: C = πr² = π·(3/36)·s² = (π/12)·s².',
      proof3Step2: 'По теореме Пифагора для △OAB выполняется c² = a² + b². Умножаем обе части на π/12.',
      proof3Step3: 'Получаем C_c = C_a + C_b, а нормированные доли равны C_a/C_c = a²/c² = cos²α и C_b/C_c = b²/c² = sin²α.',
      scopeNote:
        'Примечание: слой исследует только окружности K_a, K_b, K_c внутри T_a, T_b, T_c (без инциркуля базового △OAB).',
    },
    notationModal: {
      title: 'Каноническая система обозначений и адаптер',
      subtitle:
        'Единый геометрический канон Pythagoras — Four Circles (O=(0,0), A=(0,a) на +Y, B=(b,0) на +X)',
      contractTitle: 'Принципы сопоставления',
      tableTitle: 'Таблица соответствия объектов и обозначений',
      colCanonical: 'Канонический ID',
      colSymbol: 'Символ',
      colStandard: 'Стандарт',
      colCanonEquiv: 'Эталон Four Circles',
      colLegacy: 'Мост OPPOSITE_SIDE_V1',
      colDefinition: 'Определение',
      close: 'Закрыть',
      contract: {
        originSummary: 'O = (0, 0) · A = (0, a) на +Y · B = (b, 0) на +X',
        axisSideA: 'Катет OA строго вдоль +Oy: O=(0,0) → A=(0,a), длина a = |OA|',
        axisSideB: 'Катет OB строго вдоль +Ox: O=(0,0) → B=(b,0), длина b = |OB|',
        axisSideC: 'Гипотенуза AB соединяет A=(0,a) и B=(b,0), длина c = √(a² + b²)',
        nonDegeneracy: 'Невырожденность: строго конечные положительные a > 0, b > 0.',
        extTa: 'T_a (△OAE_a) на OA (+Oy), II квадрант, строго E_a.x < 0, S_a = (√3/4)·a²',
        extTb: 'T_b (△OBE_b) на OB (+Ox), IV квадрант, строго E_b.y < 0, S_b = (√3/4)·b²',
        extTc: 'T_c (△ABE_c) на AB, внешняя область I квадранта, строго a·E_c.x + b·E_c.y > a·b, S_c = (√3/4)·c²',
        boundaryRule: 'Граничные точки оснований и их середины строго принадлежат отрезкам OA, OB и AB.',
      },
      entries: {
        'triangle.vertexO': {
          fourCirclesEquiv: 'triangle.O = (0, 0)',
          shadowMapping: 'O = (0, 0) ↔ shadow vertexC = (0, 0)',
          definition: 'Вершина прямого угла в начале координат (0, 0), γ = 90°',
        },
        'triangle.vertexA': {
          fourCirclesEquiv: 'triangle.A = (0, a)',
          shadowMapping: 'A = (0, a) ↔ shadow vertexA = (0, shadow.sideB)',
          definition: 'Верхняя острая вершина строго на +Oy, угол α',
        },
        'triangle.vertexB': {
          fourCirclesEquiv: 'triangle.B = (b, 0)',
          shadowMapping: 'B = (b, 0) ↔ shadow vertexB = (shadow.sideA, 0)',
          definition: 'Правая острая вершина строго на +Ox, угол β',
        },
        'triangle.sideA': {
          fourCirclesEquiv: 'triangle.a (вертикальный катет OA, синий)',
          shadowMapping: 'sideA (|OA|) ↔ shadow.sideB (|AC|)',
          definition: 'Вертикальный катет A строго на +Oy (против вершины B)',
        },
        'triangle.sideB': {
          fourCirclesEquiv: 'triangle.b (горизонтальный катет OB, изумрудный)',
          shadowMapping: 'sideB (|OB|) ↔ shadow.sideA (|BC|)',
          definition: 'Горизонтальный катет B строго на +Ox (против вершины A)',
        },
        'triangle.sideC': {
          fourCirclesEquiv: 'triangle.c = √(a² + b²)',
          shadowMapping: 'sideC ↔ shadow.sideC',
          definition: 'Гипотенуза напротив прямого угла O (γ = 90°)',
        },
        'triangle.angleAlphaDeg': {
          fourCirclesEquiv: 'triangle.alphaDeg = atan2(b, a)',
          shadowMapping: 'angleAlphaDeg === shadow.angleAlphaDeg',
          definition: 'Острый внутренний угол при вершине A; tan(α) = b / a',
        },
        'triangle.angleBetaDeg': {
          fourCirclesEquiv: 'triangle.betaDeg = atan2(a, b)',
          shadowMapping: 'angleBetaDeg === shadow.angleBetaDeg',
          definition: 'Острый внутренний угол при вершине B; tan(β) = a / b',
        },
        'triangle.shapeRatio': {
          fourCirclesEquiv: 't = b / a = tan(α)',
          shadowMapping: 'b / a === shadow.sideA / shadow.sideB',
          definition: 'Безразмерный параметр формы |OB| / |OA| = tan(α)',
        },
        triangleTa: {
          fourCirclesEquiv: 'На OA во II квадранте (как Q_a / K_a, синий)',
          shadowMapping: 'T_a (на OA) ↔ shadow T_b (на AC)',
          definition: 'Внешний равносторонний треугольник на OA (+Oy), E_a = (-√3·a/2, a/2)',
        },
        triangleTb: {
          fourCirclesEquiv: 'На OB в IV квадранте (как Q_b / K_b, изумрудный)',
          shadowMapping: 'T_b (на OB) ↔ shadow T_a (на BC)',
          definition: 'Внешний равносторонний треугольник на OB (+Ox), E_b = (b/2, -√3·b/2)',
        },
        triangleTc: {
          fourCirclesEquiv: 'На AB в I квадранте (как Q_c / K_c)',
          shadowMapping: 'T_c ↔ shadow T_c',
          definition: 'Внешний равносторонний треугольник на AB, E_c = ((b+√3·a)/2, (a+√3·b)/2)',
        },
        'areaSa / areaSb / areaSc': {
          fourCirclesEquiv: 'Аналог площадей K_a, K_b, K_c (коэф. √3/4 вместо π/4)',
          shadowMapping: 'S_a ↔ shadow S_b, S_b ↔ shadow S_a, S_c ↔ shadow S_c',
          definition: 'Площади удовлетворяют S_c = S_a + S_b; S_a/S_c = cos²α, S_b/S_c = sin²α',
        },
      },
    },
    hover: {
      vertexO: 'Вершина прямого угла O',
      vertexODetails: 'O = (0, 0), γ = ∠AOB = 90° · начало координат, противоположна гипотенузе AB',
      vertexA: 'Вершина A (на +Oy)',
      vertexB: 'Вершина B (на +Ox)',
      dragY: 'перетаскивайте вдоль оси Y для изменения a = |OA|',
      dragX: 'перетаскивайте вдоль оси X для изменения b = |OB|',
      sideA: 'Катет A: a = |OA| (+Y)',
      sideB: 'Катет B: b = |OB| (+X)',
      sideC: 'Гипотенуза c = |AB|',
      rightTriangle: 'Прямоугольный треугольник △OAB',
      eqTa: 'Равносторонний треугольник T_a (△OAE_a)',
      eqTb: 'Равносторонний треугольник T_b (△OBE_b)',
      eqTc: 'Равносторонний треугольник T_c (△ABE_c)',
      circleKa: 'Вписанная окружность K_a (⊂ T_a)',
      circleKb: 'Вписанная окружность K_b (⊂ T_b)',
      circleKc: 'Вписанная окружность K_c (⊂ T_c)',
      circleBelongsTo: 'внутри',
      diameterShort: 'd',
    },
    errors: {
      invalidSide: 'Введите положительное число (0 < x ≤ 100000).',
      invalidScale: 'Коэффициент масштаба λ должен быть положительным.',
    },
  },

  uk: {
    brandTitle: 'Піфагор · Рівносторонні трикутники',
    languageName: 'Українська',
    aria: {
      boardSection: 'Інтерактивна геометрична сцена рівносторонніх трикутників',
      panelAside: 'Панель керування та числового спостереження',
      languageSwitcher: 'Вибір мови інтерфейсу',
    },
    modules: {
      geometric_model: '01. Модель',
      pythagoras_theorem: '02. Теорема Піфагора',
      area_exploration: '03. Площі',
      inscribed_circles: '04. Кола',
      experiments: '05. Експерименти',
    },
    verifyButton: 'Перевірка інваріантів',
    actions: {
      undo: 'Скасувати',
      redo: 'Повернути',
      reset: 'Скидання',
      save: 'Зберегти',
      savedFeedback: 'Збережено',
      exportSvg: 'SVG',
      exportPng: 'PNG',
      exportJson: 'JSON',
      exportCsv: 'CSV',
      stepBuild: 'Покроково',
      stopAnim: 'Стоп',
      notation: 'Канон і позначення',
      expandBoard: 'Сховати панель',
      showPanel: 'Показати панель',
      swapLegs: 'Поміняти катети (a ↔ b)',
      apply: 'Відкрити',
      delete: 'Видалити',
    },
    board: {
      layers: 'Шари',
      rightTri: '△OAB',
      grid: 'Сітка',
      gridStep: 'Крок',
      auto: 'Авто',
      labels: 'Підписи',
      angles: 'Кути',
      ticks: 'Рівність сторін',
      centroids: 'Центроїди',
      altitudes: 'Висоти',
      zoomIn: 'Збільшити',
      zoomOut: 'Зменшити',
      fitView: 'Вписати в екран',
      dragHint:
        'Перетягуйте вершини A (уздовж +Oy, катет a) і B (уздовж +Ox, катет b) · Колесо миші — масштаб · Фон — панорамування',
      hoverDefault:
        'Наведіть курсор на вершину, сторону або рівносторонній трикутник для інспекції координат',
      stepBannerPrefix: 'Етап побудови',
      step1: '△OAB (∠O = 90°)',
      step2: 'T_a на OA (+Y)',
      step3: 'T_b на OB (+X)',
      step4: 'T_c на AB · S_c = S_a + S_b',
      inscribedCircles: 'K_a,b,c',
      inscribedCirclesTitle: 'Показати або приховати вписані кола K_a, K_b, K_c',
    },
    controls: {
      title: 'Параметри прямокутного трикутника △OAB',
      sideALabel: 'Катет a = |OA| (уздовж +Oy, вертикальний)',
      sideBLabel: 'Катет b = |OB| (уздовж +Ox, горизонтальний)',
      scaleLabel: 'Однорідний масштаб λ',
      precisionLabel: 'Точність виведення (знаків)',
      hypotenuseLabel: 'Гіпотенуза c = |AB|',
      shapeRatioLabel: 'Параметр форми t = b / a',
      domainLabel: 'Область допустимих значень',
      domainLevel1: 'Рівень 1 · Наочний',
      domainLevel2: 'Рівень 2 · Дослідницький',
      domainExtended: 'Поза стандартним доменом',
      autoFitToggle: 'Автопідбір області для пресетів',
      presetsTitle: 'Контрольні конфігурації',
    },
    modelPanel: {
      title: '01. Канонічна геометрична модель',
      subtitle:
        'Зовнішні рівносторонні трикутники побудовані в єдиному каноні Pythagoras — Four Circles: O=(0,0), A=(0,a) на +Y, B=(b,0) на +X.',
      rightTriangleTitle: 'Прямокутний трикутник △OAB',
      onLegA: 'На катеті a (OA, +Y)',
      onLegB: 'На катеті b (OB, +X)',
      onHypotenuse: 'На гіпотенузі c (AB)',
      equilateralTableTitle: 'Три зовнішніх рівносторонніх трикутники',
      colObject: "Об'єкт",
      colSide: 'Сторона',
      colAngles: 'Кути',
      colArea: 'Площа',
      colExteriorApex: 'Зовнішня вершина',
      apexFormulasTitle: 'Аналітичні координати зовнішніх вершин',
    },
    theorem: {
      title: '02. Адитивний закон площ',
      subtitle:
        'Центральний інваріант: S_c = S_a + S_b для рівносторонніх трикутників на сторонах △OAB.',
      invariantHolds: 'Інваріант виконано',
      invariantAlert: 'Розбіжність',
      lawNote:
        'Залежність є адитивною для площ (і квадратичною щодо довжин сторін), а не лінійною пропорційністю.',
      areaTa: 'Площа T_a (на катеті a = |OA|, +Y)',
      areaTb: 'Площа T_b (на катеті b = |OB|, +X)',
      areaSum: 'Сума площ S_a + S_b',
      areaTc: 'Площа T_c (на гіпотенузі c = |AB|)',
      diffLabel: 'Різниця (S_a + S_b) − S_c',
      relErrorLabel: "Відносна нев'язка |ΔS| / S_c",
      visualComparison: 'Візуальне порівняння площ',
      derivationTitle: 'Аналітичне виведення інваріанта',
    },
    exploration: {
      title: '03. Дослідження часток і симетрії',
      subtitle: 'Як пропорція катетів t = b/a розподіляє площу S_c між T_a і T_b.',
      shareTa: 'Частка S_a / S_c = cos²α',
      shareTb: 'Частка S_b / S_c = sin²α',
      ratioAreas: 'Відношення S_a / S_b = (a/b)²',
      symmetryState: 'Режим конфігурації',
      symmetricLabel: 'Симетрична (a = b, α = β = 45°)',
      asymmetricLabel: 'Асиметрична (a ≠ b)',
      curveTitle: 'Крива внесків S_a/S_c і S_b/S_c від кута α = ∠OAB ∈ (0°, 90°)',
      curveClickHint: 'Натисніть на графік для вибору кута α',
      curveNote:
        'Незалежно від масштабу λ нормовані частки завжди задовольняють S_a/S_c + S_b/S_c = 1.',
    },
    experiments: {
      title: '05. Експерименти та порівняння конфігурацій',
      subtitle:
        'Перевіряйте еталонні значення та зберігайте власні конфігурації для зіставлення.',
      saveCurrent: 'Зберегти поточну',
      configNamePlaceholder: 'Назва експерименту',
      benchmarksTitle: "Обов'язкові розрахункові конфігурації",
      savedTitle: 'Журнал збережених експериментів',
      noSaved: 'Поки немає збережених конфігурацій. Натисніть «Зберегти поточну».',
      compareTitle: 'Порівняння з поточною конфігурацією',
      colConfig: 'Конфігурація',
      colStatus: 'Інваріант',
      statusPass: 'OK',
      statusFail: 'ПОМИЛКА',
    },
    verificationModal: {
      title: 'Верифікація математичних і геометричних інваріантів',
      subtitle:
        'Перевірка поточного стану стенда та всіх контрольних конфігурацій за каноном Pythagoras — Four Circles',
      currentModelTitle: 'Поточна конфігурація на кресленні',
      benchmarkTitle: 'Матриця контрольних розрахунків (Golden Benchmarks)',
      colChecks: 'Перевірки',
      close: 'Закрити',
      passed: 'ПРОЙДЕНО',
      failed: 'ПОМИЛКА',
      inscribedSectionTitle: 'Шар вписаних кіл (IC-01 — IC-10)',
    },
    invariants: {
      canon_oab_axis_orientation: {
        name: 'Орієнтація канону Four Circles (a > 0, b > 0; O=(0,0), A=(0,a) на +Y, B=(b,0) на +X)',
        description: 'Невироджений △OAB із вершинами суворо на додатних півосях.',
      },
      right_triangle_orthogonality: {
        name: 'Ортогональність △OAB (∠O = 90°, c² = a² + b², t = b/a)',
        description: 'Катети OA і OB перпендикулярні, α + β = 90°, c = √(a² + b²).',
      },
      boundary_side_incidence: {
        name: 'Належність граничних точок сторонам (T_a ∈ OA, T_b ∈ OB, T_c ∈ AB)',
        description: 'Основи та середини основ T_a, T_b, T_c лежать суворо на OA, OB і AB.',
      },
      equilateral_side_equality: {
        name: 'Рівність сторін трикутників (T_a, T_b, T_c)',
        description: 'Усі три сторони всередині кожного з T_a, T_b, T_c дорівнюють a, b і c.',
      },
      equilateral_angles_60: {
        name: 'Внутрішні кути рівносторонніх трикутників (усі 9 кутів = 60°)',
        description: 'Кожен кут трикутників T_a, T_b, T_c дорівнює 60°.',
      },
      exterior_non_overlapping: {
        name: 'Суворо зовнішні півплощини (E_a.x < 0, E_b.y < 0, a·E_c.x + b·E_c.y > a·b)',
        description: 'Вершини E_a, E_b, E_c лежать суворо в зовнішніх півплощинах і збігаються з аналітичними формулами.',
      },
      equilateral_area_formula: {
        name: 'Формула площі рівностороннього трикутника S = (√3/4)·x²',
        description: 'Площі S_a, S_b, S_c точно відповідають (√3/4)·a², (√3/4)·b², (√3/4)·c².',
      },
      pythagorean_additive_area_law: {
        name: 'Адитивний закон площ Піфагора: S_c = S_a + S_b',
        description: 'Сума площ T_a і T_b дорівнює площі T_c із машинною точністю.',
      },
      area_shares_unity: {
        name: 'Нормовані частки площ: S_a/S_c (cos²α) + S_b/S_c (sin²α) = 1',
        description: 'Частки узгоджені з кутами α і β та в сумі дають одиницю.',
      },
    },
    inscribedInvariants: {
      'IC-01': {
        name: 'IC-01: Додатність радіусів (r_a, r_b, r_c > 0)',
        description: 'Усі три вписані кола невироджені та мають скінченний додатний радіус.',
      },
      'IC-02': {
        name: 'IC-02: Дотик до трьох сторін і зовнішні квадранти (K_a, K_b, K_c)',
        description: 'Перпендикуляри від центрів I_a, I_b, I_c до всіх трьох сторін дорівнюють r_a, r_b, r_c.',
      },
      'IC-03': {
        name: 'IC-03: Лінійна пропорційність радіусів (r_a/a = r_b/b = r_c/c = √3/6)',
        description: 'Відношення радіуса до сторони стале й дорівнює k_r = √3/6.',
      },
      'IC-04': {
        name: 'IC-04: Лінійна пропорційність довжин (L_a/a = L_b/b = L_c/c = π/√3)',
        description: 'Відношення довжини кола до сторони стале й дорівнює k_L = π/√3.',
      },
      'IC-05': {
        name: 'IC-05: Теорема Піфагора для квадратів радіусів (r_c² = r_a² + r_b²)',
        description: 'Квадрати радіусів додаються за Піфагором (водночас r_a + r_b > r_c).',
      },
      'IC-06': {
        name: 'IC-06: Теорема Піфагора для квадратів довжин (L_c² = L_a² + L_b²)',
        description: 'Квадрати довжин кіл додаються за Піфагором (водночас L_a + L_b > L_c).',
      },
      'IC-07': {
        name: 'IC-07: Адитивний закон площ кіл (C_c = C_a + C_b)',
        description: 'Сума площ K_a і K_b дорівнює площі K_c із машинною точністю.',
      },
      'IC-08': {
        name: 'IC-08: Частка площі K_a (C_a / C_c = cos²α)',
        description: 'Збігається з a²/c² = cos²(∠OAB).',
      },
      'IC-09': {
        name: 'IC-09: Частка площі K_b (C_b / C_c = sin²α)',
        description: 'Збігається з b²/c² = sin²(∠OAB).',
      },
      'IC-10': {
        name: 'IC-10: Стійкість під час динамічної зміни a і b',
        description: 'Усі інваріанти IC-01 — IC-09 зберігаються при обміні сторін, масштабуванні й асиметрії.',
      },
    },
    inscribedCircles: {
      title: '04. Закономірності вписаних кіл',
      subtitle:
        'Перехід від лінійної пропорційності радіусів і довжин кіл K_a, K_b, K_c до квадратичної рівності їхніх площ C_c = C_a + C_b.',
      layerVisible: 'Шар K_a,b,c увімкнено',
      layerHidden: 'Показати шар K_a,b,c',
      twoLevelsTitle: 'Два рівні математичних відношень',
      linearTag: 'Лінійний рівень',
      quadraticTag: 'Квадратичний рівень',
      linearSummary: 'Радіуси й довжини прямо пропорційні сторонам a, b, c (додаються їхні квадрати).',
      quadraticSummary: 'Площі кіл пропорційні квадратам сторін і зберігають теорему Піфагора.',
      nonAdditivityNote:
        'Важливо: радіуси й довжини кіл не можна додавати напряму (r_a + r_b > r_c, L_a + L_b > L_c) — піфагорова рівність виконується для їхніх квадратів і площ.',
      constantsLabel: 'Константи пропорційності',
      checksTitle: 'Динамічна перевірка закономірностей',
      checkRadiiProp: 'Пропорційність радіусів: r_a/a = r_b/b = r_c/c',
      checkLengthsProp: 'Пропорційність довжин: L_a/a = L_b/b = L_c/c',
      checkAreasPyth: 'Піфагорова рівність площ: C_c = C_a + C_b',
      checkOk: 'Виконано',
      checkErr: 'Розбіжність',
      areaComparisonTitle: 'Порівняння площ C_a + C_b і C_c',
      linearContrastTitle: 'Контраст: лінійна сума r_a + r_b перевищує r_c',
      paramsTableTitle: 'Параметри вписаних кіл',
      colParam: 'Параметр',
      colFormula: 'Формула',
      colValue: 'Значення',
      rowRadiusKa: 'Радіус K_a (⊂ T_a)',
      rowRadiusKb: 'Радіус K_b (⊂ T_b)',
      rowRadiusKc: 'Радіус K_c (⊂ T_c)',
      rowLengthKa: 'Довжина L_a (K_a)',
      rowLengthKb: 'Довжина L_b (K_b)',
      rowLengthKc: 'Довжина L_c (K_c)',
      rowAreaKa: 'Площа C_a (K_a)',
      rowAreaKb: 'Площа C_b (K_b)',
      rowAreaKc: 'Площа C_c (K_c)',
      ratiosTableTitle: 'Контрольні відношення',
      colRatio: 'Відношення',
      colTheory: 'Теорія',
      colActual: 'Факт',
      colType: 'Характер',
      typeConstant: 'Константа',
      typeShapeDependent: 'Від форми α',
      quadraticChecksTitle: 'Квадратичні тотожності лінійних величин',
      proofsTitle: 'Покрокові доведення',
      expandAll: 'Розгорнути всі',
      collapseAll: 'Згорнути',
      stepLabel: 'Крок',
      proof1Title: 'Доведення 1. Лінійна пропорційність радіусів',
      proof1Summary: 'r = (√3 / 6)·s ⇒ r_a/a = r_b/b = r_c/c = √3/6',
      proof1Step1: 'Висота рівностороннього трикутника зі стороною s дорівнює h = (√3/2)·s.',
      proof1Step2: 'Бісектриси збігаються з медіанами й висотами, тому центр вписаного кола I лежить на відстані h/3 від кожної сторони.',
      proof1Step3: 'Отже, r = h/3 = (√3/6)·s з однаковим коефіцієнтом k_r = √3/6 для T_a, T_b і T_c.',
      proof2Title: 'Доведення 2. Лінійна пропорційність довжин кіл',
      proof2Summary: 'L = (π / √3)·s ⇒ L_a/a = L_b/b = L_c/c, L_c² = L_a² + L_b²',
      proof2Step1: "Довжина будь-якого кола пов'язана з радіусом формулою L = 2πr.",
      proof2Step2: 'Підставляємо r = (√3/6)·s: отримуємо L = 2π·(√3/6)·s = (π/√3)·s із константою k_L = π/√3.',
      proof2Step3: 'Оскільки L_x лінійна за x, довжини не додаються (L_a + L_b > L_c), але їхні квадрати задовольняють L_c² = L_a² + L_b².',
      proof3Title: 'Доведення 3. Рівність площ кіл',
      proof3Summary: 'C = (π / 12)·s² ⇒ C_c = C_a + C_b',
      proof3Step1: 'Підставляємо r = (√3/6)·s у формулу площі круга: C = πr² = π·(3/36)·s² = (π/12)·s².',
      proof3Step2: 'За теоремою Піфагора для △OAB маємо c² = a² + b². Множимо обидві частини на π/12.',
      proof3Step3: 'Отримуємо C_c = C_a + C_b, а нормовані частки дорівнюють C_a/C_c = a²/c² = cos²α та C_b/C_c = b²/c² = sin²α.',
      scopeNote:
        'Примітка: шар досліджує лише кола K_a, K_b, K_c усередині T_a, T_b, T_c (без інциркуля базового △OAB).',
    },
    notationModal: {
      title: 'Канонічна система позначень і адаптер',
      subtitle:
        'Єдиний геометричний канон Pythagoras — Four Circles (O=(0,0), A=(0,a) на +Y, B=(b,0) на +X)',
      contractTitle: 'Принципи зіставлення',
      tableTitle: "Таблиця відповідності об'єктів і позначень",
      colCanonical: 'Канонічний ID',
      colSymbol: 'Символ',
      colStandard: 'Стандарт',
      colCanonEquiv: 'Еталон Four Circles',
      colLegacy: 'Міст OPPOSITE_SIDE_V1',
      colDefinition: 'Визначення',
      close: 'Закрити',
      contract: {
        originSummary: 'O = (0, 0) · A = (0, a) на +Y · B = (b, 0) на +X',
        axisSideA: 'Катет OA суворо вздовж +Oy: O=(0,0) → A=(0,a), довжина a = |OA|',
        axisSideB: 'Катет OB суворо вздовж +Ox: O=(0,0) → B=(b,0), довжина b = |OB|',
        axisSideC: "Гіпотенуза AB з'єднує A=(0,a) і B=(b,0), довжина c = √(a² + b²)",
        nonDegeneracy: 'Невиродженість: суворо скінченні додатні a > 0, b > 0.',
        extTa: 'T_a (△OAE_a) на OA (+Oy), II квадрант, суворо E_a.x < 0, S_a = (√3/4)·a²',
        extTb: 'T_b (△OBE_b) на OB (+Ox), IV квадрант, суворо E_b.y < 0, S_b = (√3/4)·b²',
        extTc:
          'T_c (△ABE_c) на AB, зовнішня область I квадранта, суворо a·E_c.x + b·E_c.y > a·b, S_c = (√3/4)·c²',
        boundaryRule: 'Граничні точки основ та їх середини суворо належать відрізкам OA, OB і AB.',
      },
      entries: {
        'triangle.vertexO': {
          fourCirclesEquiv: 'triangle.O = (0, 0)',
          shadowMapping: 'O = (0, 0) ↔ shadow vertexC = (0, 0)',
          definition: 'Вершина прямого кута в початку координат (0, 0), γ = 90°',
        },
        'triangle.vertexA': {
          fourCirclesEquiv: 'triangle.A = (0, a)',
          shadowMapping: 'A = (0, a) ↔ shadow vertexA = (0, shadow.sideB)',
          definition: 'Верхня гостра вершина суворо на +Oy, кут α',
        },
        'triangle.vertexB': {
          fourCirclesEquiv: 'triangle.B = (b, 0)',
          shadowMapping: 'B = (b, 0) ↔ shadow vertexB = (shadow.sideA, 0)',
          definition: 'Права гостра вершина суворо на +Ox, кут β',
        },
        'triangle.sideA': {
          fourCirclesEquiv: 'triangle.a (вертикальний катет OA, синій)',
          shadowMapping: 'sideA (|OA|) ↔ shadow.sideB (|AC|)',
          definition: 'Вертикальний катет A суворо на +Oy (навпроти вершини B)',
        },
        'triangle.sideB': {
          fourCirclesEquiv: 'triangle.b (горизонтальний катет OB, смарагдовий)',
          shadowMapping: 'sideB (|OB|) ↔ shadow.sideA (|BC|)',
          definition: 'Горизонтальний катет B суворо на +Ox (навпроти вершини A)',
        },
        'triangle.sideC': {
          fourCirclesEquiv: 'triangle.c = √(a² + b²)',
          shadowMapping: 'sideC ↔ shadow.sideC',
          definition: 'Гіпотенуза навпроти прямого кута O (γ = 90°)',
        },
        'triangle.angleAlphaDeg': {
          fourCirclesEquiv: 'triangle.alphaDeg = atan2(b, a)',
          shadowMapping: 'angleAlphaDeg === shadow.angleAlphaDeg',
          definition: 'Гострий внутрішній кут при вершині A; tan(α) = b / a',
        },
        'triangle.angleBetaDeg': {
          fourCirclesEquiv: 'triangle.betaDeg = atan2(a, b)',
          shadowMapping: 'angleBetaDeg === shadow.angleBetaDeg',
          definition: 'Гострий внутрішній кут при вершині B; tan(β) = a / b',
        },
        'triangle.shapeRatio': {
          fourCirclesEquiv: 't = b / a = tan(α)',
          shadowMapping: 'b / a === shadow.sideA / shadow.sideB',
          definition: 'Безрозмірний параметр форми |OB| / |OA| = tan(α)',
        },
        triangleTa: {
          fourCirclesEquiv: 'На OA у II квадранті (як Q_a / K_a, синій)',
          shadowMapping: 'T_a (на OA) ↔ shadow T_b (на AC)',
          definition: 'Зовнішній рівносторонній трикутник на OA (+Oy), E_a = (-√3·a/2, a/2)',
        },
        triangleTb: {
          fourCirclesEquiv: 'На OB у IV квадранті (як Q_b / K_b, смарагдовий)',
          shadowMapping: 'T_b (на OB) ↔ shadow T_a (на BC)',
          definition: 'Зовнішній рівносторонній трикутник на OB (+Ox), E_b = (b/2, -√3·b/2)',
        },
        triangleTc: {
          fourCirclesEquiv: 'На AB у I квадранті (як Q_c / K_c)',
          shadowMapping: 'T_c ↔ shadow T_c',
          definition: 'Зовнішній рівносторонній трикутник на AB, E_c = ((b+√3·a)/2, (a+√3·b)/2)',
        },
        'areaSa / areaSb / areaSc': {
          fourCirclesEquiv: 'Аналог площ K_a, K_b, K_c (коеф. √3/4 замість π/4)',
          shadowMapping: 'S_a ↔ shadow S_b, S_b ↔ shadow S_a, S_c ↔ shadow S_c',
          definition: 'Площі задовольняють S_c = S_a + S_b; S_a/S_c = cos²α, S_b/S_c = sin²α',
        },
      },
    },
    hover: {
      vertexO: 'Вершина прямого кута O',
      vertexODetails: 'O = (0, 0), γ = ∠AOB = 90° · початок координат, протилежна гіпотенузі AB',
      vertexA: 'Вершина A (на +Oy)',
      vertexB: 'Вершина B (на +Ox)',
      dragY: 'перетягуйте вздовж осі Y для зміни a = |OA|',
      dragX: 'перетягуйте вздовж осі X для зміни b = |OB|',
      sideA: 'Катет A: a = |OA| (+Y)',
      sideB: 'Катет B: b = |OB| (+X)',
      sideC: 'Гіпотенуза c = |AB|',
      rightTriangle: 'Прямокутний трикутник △OAB',
      eqTa: 'Рівносторонній трикутник T_a (△OAE_a)',
      eqTb: 'Рівносторонній трикутник T_b (△OBE_b)',
      eqTc: 'Рівносторонній трикутник T_c (△ABE_c)',
      circleKa: 'Вписане коло K_a (⊂ T_a)',
      circleKb: 'Вписане коло K_b (⊂ T_b)',
      circleKc: 'Вписане коло K_c (⊂ T_c)',
      circleBelongsTo: 'усередині',
      diameterShort: 'd',
    },
    errors: {
      invalidSide: 'Введіть додатне число (0 < x ≤ 100000).',
      invalidScale: 'Коефіцієнт масштабу λ має бути додатним.',
    },
  },

  en: {
    brandTitle: 'Pythagoras Equilateral Geometry Lab',
    languageName: 'English',
    aria: {
      boardSection: 'Interactive equilateral triangles geometry stage',
      panelAside: 'Controls and numerical observation panel',
      languageSwitcher: 'Select interface language',
    },
    modules: {
      geometric_model: '01. Model',
      pythagoras_theorem: '02. Theorem',
      area_exploration: '03. Areas',
      inscribed_circles: '04. Circles',
      experiments: '05. Experiments',
    },
    verifyButton: 'Verify Invariants',
    actions: {
      undo: 'Undo',
      redo: 'Redo',
      reset: 'Reset',
      save: 'Save',
      savedFeedback: 'Saved',
      exportSvg: 'SVG',
      exportPng: 'PNG',
      exportJson: 'JSON',
      exportCsv: 'CSV',
      stepBuild: 'Step Build',
      stopAnim: 'Stop',
      notation: 'Canonical Notation',
      expandBoard: 'Expand Board',
      showPanel: 'Show Panel',
      swapLegs: 'Swap Legs (a ↔ b)',
      apply: 'Load',
      delete: 'Delete',
    },
    board: {
      layers: 'Layers',
      rightTri: '△OAB',
      grid: 'Grid',
      gridStep: 'Step',
      auto: 'Auto',
      labels: 'Labels',
      angles: 'Angles',
      ticks: 'Side Ticks',
      centroids: 'Centroids',
      altitudes: 'Altitudes',
      zoomIn: 'Zoom In',
      zoomOut: 'Zoom Out',
      fitView: 'Fit View',
      dragHint:
        'Drag vertices A (+Oy, leg a) and B (+Ox, leg b) · Wheel to zoom · Drag background to pan',
      hoverDefault: 'Hover any vertex, side, or equilateral triangle to inspect exact coordinates',
      stepBannerPrefix: 'Construction step',
      step1: '△OAB (∠O = 90°)',
      step2: 'T_a on OA (+Y)',
      step3: 'T_b on OB (+X)',
      step4: 'T_c on AB · S_c = S_a + S_b',
      inscribedCircles: 'K_a,b,c',
      inscribedCirclesTitle: 'Show or hide inscribed circles K_a, K_b, K_c',
    },
    controls: {
      title: 'Right Triangle Parameters △OAB',
      sideALabel: 'Leg a = |OA| (along +Oy, vertical)',
      sideBLabel: 'Leg b = |OB| (along +Ox, horizontal)',
      scaleLabel: 'Uniform scale λ',
      precisionLabel: 'Display precision (digits)',
      hypotenuseLabel: 'Hypotenuse c = |AB|',
      shapeRatioLabel: 'Shape ratio t = b / a',
      domainLabel: 'Domain classification',
      domainLevel1: 'Level 1 · Visual',
      domainLevel2: 'Level 2 · Research',
      domainExtended: 'Extended scale',
      autoFitToggle: 'Auto-fit viewport on preset load',
      presetsTitle: 'Reference Configurations',
    },
    modelPanel: {
      title: '01. Canonical Geometric Model',
      subtitle:
        'Exterior equilateral triangles constructed in the unified Pythagoras — Four Circles canon: O=(0,0), A=(0,a) on +Y, B=(b,0) on +X.',
      rightTriangleTitle: 'Right Triangle △OAB',
      onLegA: 'On leg a (OA, +Y)',
      onLegB: 'On leg b (OB, +X)',
      onHypotenuse: 'On hypotenuse c (AB)',
      equilateralTableTitle: 'Three Exterior Equilateral Triangles',
      colObject: 'Object',
      colSide: 'Side',
      colAngles: 'Angles',
      colArea: 'Area',
      colExteriorApex: 'Exterior Apex',
      apexFormulasTitle: 'Analytical Exterior Apex Coordinates',
    },
    theorem: {
      title: '02. Additive Area Law',
      subtitle: 'Central invariant: S_c = S_a + S_b for exterior equilateral triangles on △OAB.',
      invariantHolds: 'Invariant Holds',
      invariantAlert: 'Residual Alert',
      lawNote:
        'This is an additive area relationship (quadratic in side lengths) implied by the Pythagorean theorem, not linear proportionality.',
      areaTa: 'Area T_a (on leg a = |OA|, +Y)',
      areaTb: 'Area T_b (on leg b = |OB|, +X)',
      areaSum: 'Sum of leg areas S_a + S_b',
      areaTc: 'Area T_c (on hypotenuse c = |AB|)',
      diffLabel: 'Residual (S_a + S_b) − S_c',
      relErrorLabel: 'Relative residual |ΔS| / S_c',
      visualComparison: 'Visual Area Comparison',
      derivationTitle: 'Analytical Derivation',
    },
    exploration: {
      title: '03. Area Shares & Symmetry Explorer',
      subtitle: 'Observe how shape ratio t = b/a partitions S_c between T_a and T_b.',
      shareTa: 'Share S_a / S_c = cos²α',
      shareTb: 'Share S_b / S_c = sin²α',
      ratioAreas: 'Area ratio S_a / S_b = (a/b)²',
      symmetryState: 'Configuration symmetry',
      symmetricLabel: 'Symmetric (a = b, α = β = 45°)',
      asymmetricLabel: 'Asymmetric (a ≠ b)',
      curveTitle: 'Normalized Shares S_a/S_c and S_b/S_c vs. Angle α = ∠OAB ∈ (0°, 90°)',
      curveClickHint: 'Click curve to jump to angle α',
      curveNote:
        'For every scale λ > 0, the normalized area shares sum identically to S_a/S_c + S_b/S_c = 1.',
    },
    experiments: {
      title: '05. Experiments & Configuration Matrix',
      subtitle:
        'Inspect benchmark cases and save custom configurations for side-by-side comparison.',
      saveCurrent: 'Save Current',
      configNamePlaceholder: 'Experiment label',
      benchmarksTitle: 'Required Analytical Benchmarks',
      savedTitle: 'Saved Experiment Log',
      noSaved: 'No saved experiments yet. Click "Save Current" above.',
      compareTitle: 'Comparison with Active Configuration',
      colConfig: 'Configuration',
      colStatus: 'Invariant',
      statusPass: 'PASS',
      statusFail: 'ERR',
    },
    verificationModal: {
      title: 'Mathematical & Geometric Invariant Verification',
      subtitle:
        'Live validation against the Pythagoras — Four Circles OAB geometric canon and all benchmarks',
      currentModelTitle: 'Active Board Configuration',
      benchmarkTitle: 'Analytical Golden Benchmark Matrix',
      colChecks: 'Checks',
      close: 'Close',
      passed: 'PASSED',
      failed: 'FAILED',
      inscribedSectionTitle: 'Inscribed Circles Layer (IC-01 — IC-10)',
    },
    invariants: {
      canon_oab_axis_orientation: {
        name: 'Four Circles Canon Orientation (a > 0, b > 0; O=(0,0), A=(0,a) on +Y, B=(b,0) on +X)',
        description: 'Non-degenerate △OAB anchored strictly on the positive coordinate half-axes.',
      },
      right_triangle_orthogonality: {
        name: 'Right Triangle Orthogonality (∠O = 90°, c² = a² + b², t = b/a)',
        description: 'Legs OA and OB are orthogonal, α + β = 90°, c = √(a² + b²).',
      },
      boundary_side_incidence: {
        name: 'Boundary Side Incidence (T_a ∈ OA, T_b ∈ OB, T_c ∈ AB)',
        description: 'Base endpoints and midpoints of T_a, T_b, T_c belong strictly to OA, OB, and AB.',
      },
      equilateral_side_equality: {
        name: 'Equilateral Side Equality (T_a, T_b, T_c)',
        description: 'All three edges inside each of T_a, T_b, T_c equal a, b, and c.',
      },
      equilateral_angles_60: {
        name: 'Equilateral Interior Angles (all 9 angles = 60°)',
        description: 'Every interior angle of T_a, T_b, T_c equals 60°.',
      },
      exterior_non_overlapping: {
        name: 'Strict Exterior Half-Planes (E_a.x < 0, E_b.y < 0, a·E_c.x + b·E_c.y > a·b)',
        description: 'Apexes E_a, E_b, E_c lie strictly in exterior half-planes and match analytical formulas.',
      },
      equilateral_area_formula: {
        name: 'Equilateral Area Formula S = (√3/4)·x²',
        description: 'Areas S_a, S_b, S_c match (√3/4)·a², (√3/4)·b², (√3/4)·c².',
      },
      pythagorean_additive_area_law: {
        name: 'Pythagorean Additive Area Law: S_c = S_a + S_b',
        description: 'Sum of leg triangle areas equals hypotenuse triangle area to machine precision.',
      },
      area_shares_unity: {
        name: 'Normalized Area Shares: S_a/S_c (cos²α) + S_b/S_c (sin²α) = 1',
        description: 'Normalized shares match α and β trigonometric identities and sum to 1.',
      },
    },
    inscribedInvariants: {
      'IC-01': {
        name: 'IC-01: Positive inscribed radii (r_a, r_b, r_c > 0)',
        description: 'All three inscribed circles are non-degenerate with finite positive radius.',
      },
      'IC-02': {
        name: 'IC-02: Three-side tangency & exterior quadrants (K_a, K_b, K_c)',
        description: 'Perpendicular distances from I_a, I_b, I_c to all three edges equal r_a, r_b, r_c.',
      },
      'IC-03': {
        name: 'IC-03: Linear radius proportionality (r_a/a = r_b/b = r_c/c = √3/6)',
        description: 'Radius-to-side ratio is invariant and equals k_r = √3/6.',
      },
      'IC-04': {
        name: 'IC-04: Linear circumference proportionality (L_a/a = L_b/b = L_c/c = π/√3)',
        description: 'Circumference-to-side ratio is invariant and equals k_L = π/√3.',
      },
      'IC-05': {
        name: 'IC-05: Pythagorean law for squared radii (r_c² = r_a² + r_b²)',
        description: 'Squared radii obey the Pythagorean identity (while r_a + r_b > r_c).',
      },
      'IC-06': {
        name: 'IC-06: Pythagorean law for squared circumferences (L_c² = L_a² + L_b²)',
        description: 'Squared circumferences obey the Pythagorean identity (while L_a + L_b > L_c).',
      },
      'IC-07': {
        name: 'IC-07: Additive Pythagorean area law (C_c = C_a + C_b)',
        description: 'Sum of K_a and K_b areas equals K_c area to machine precision.',
      },
      'IC-08': {
        name: 'IC-08: Area share of K_a (C_a / C_c = cos²α)',
        description: 'Matches a²/c² = cos²(∠OAB).',
      },
      'IC-09': {
        name: 'IC-09: Area share of K_b (C_b / C_c = sin²α)',
        description: 'Matches b²/c² = sin²(∠OAB).',
      },
      'IC-10': {
        name: 'IC-10: Stability under dynamic variations of a and b',
        description: 'All invariants IC-01 — IC-09 remain valid across swaps, scaling, and asymmetry.',
      },
    },
    inscribedCircles: {
      title: '04. Inscribed Circles Laws',
      subtitle:
        'Transition from linear proportionality of radii and circumferences of K_a, K_b, K_c to the quadratic Pythagorean equality of areas C_c = C_a + C_b.',
      layerVisible: 'Layer K_a,b,c visible',
      layerHidden: 'Show layer K_a,b,c',
      twoLevelsTitle: 'Two levels of mathematical relationships',
      linearTag: 'Linear level',
      quadraticTag: 'Quadratic level',
      linearSummary: 'Radii and circumferences scale linearly with a, b, c (their squares add).',
      quadraticSummary: 'Circle areas scale with side squares and preserve the Pythagorean theorem.',
      nonAdditivityNote:
        'Important: radii and circumferences do NOT add directly (r_a + r_b > r_c, L_a + L_b > L_c) — Pythagorean equality holds for their squares and areas.',
      constantsLabel: 'Proportionality constants',
      checksTitle: 'Live law verification',
      checkRadiiProp: 'Radius proportionality: r_a/a = r_b/b = r_c/c',
      checkLengthsProp: 'Circumference proportionality: L_a/a = L_b/b = L_c/c',
      checkAreasPyth: 'Pythagorean area equality: C_c = C_a + C_b',
      checkOk: 'Holds',
      checkErr: 'Alert',
      areaComparisonTitle: 'Area comparison: C_a + C_b vs. C_c',
      linearContrastTitle: 'Contrast: linear sum r_a + r_b exceeds r_c',
      paramsTableTitle: 'Inscribed circle parameters',
      colParam: 'Parameter',
      colFormula: 'Formula',
      colValue: 'Value',
      rowRadiusKa: 'Radius K_a (⊂ T_a)',
      rowRadiusKb: 'Radius K_b (⊂ T_b)',
      rowRadiusKc: 'Radius K_c (⊂ T_c)',
      rowLengthKa: 'Length L_a (K_a)',
      rowLengthKb: 'Length L_b (K_b)',
      rowLengthKc: 'Length L_c (K_c)',
      rowAreaKa: 'Area C_a (K_a)',
      rowAreaKb: 'Area C_b (K_b)',
      rowAreaKc: 'Area C_c (K_c)',
      ratiosTableTitle: 'Control ratios',
      colRatio: 'Ratio',
      colTheory: 'Theory',
      colActual: 'Actual',
      colType: 'Type',
      typeConstant: 'Constant',
      typeShapeDependent: 'Depends on α',
      quadraticChecksTitle: 'Quadratic identities for linear measures',
      proofsTitle: 'Step-by-step proofs',
      expandAll: 'Expand all',
      collapseAll: 'Collapse',
      stepLabel: 'Step',
      proof1Title: 'Proof 1. Linear proportionality of radii',
      proof1Summary: 'r = (√3 / 6)·s ⇒ r_a/a = r_b/b = r_c/c = √3/6',
      proof1Step1: 'The altitude of an equilateral triangle of side s is h = (√3/2)·s.',
      proof1Step2: 'Angle bisectors coincide with medians and altitudes, placing the incenter I at distance h/3 from every side.',
      proof1Step3: 'Therefore r = h/3 = (√3/6)·s with the shared constant k_r = √3/6 across T_a, T_b, and T_c.',
      proof2Title: 'Proof 2. Linear proportionality of circumferences',
      proof2Summary: 'L = (π / √3)·s ⇒ L_a/a = L_b/b = L_c/c, L_c² = L_a² + L_b²',
      proof2Step1: 'Every circle circumference relates to its radius via L = 2πr.',
      proof2Step2: 'Substituting r = (√3/6)·s yields L = 2π·(√3/6)·s = (π/√3)·s with constant k_L = π/√3.',
      proof2Step3: 'Because L_x is linear in x, lengths do not add (L_a + L_b > L_c), while their squares satisfy L_c² = L_a² + L_b².',
      proof3Title: 'Proof 3. Pythagorean equality of circle areas',
      proof3Summary: 'C = (π / 12)·s² ⇒ C_c = C_a + C_b',
      proof3Step1: 'Substituting r = (√3/6)·s into disk area gives C = πr² = π·(3/36)·s² = (π/12)·s².',
      proof3Step2: 'By the Pythagorean theorem on △OAB, c² = a² + b². Multiply both sides by π/12.',
      proof3Step3: 'Hence C_c = C_a + C_b, and normalized shares equal C_a/C_c = a²/c² = cos²α and C_b/C_c = b²/c² = sin²α.',
      scopeNote:
        'Note: this layer studies only circles K_a, K_b, K_c inside T_a, T_b, T_c (separate from the base △OAB incircle).',
    },
    notationModal: {
      title: 'Canonical Notation & Adapter Specification',
      subtitle:
        'Unified Pythagoras — Four Circles geometric canon (O=(0,0), A=(0,a) on +Y, B=(b,0) on +X)',
      contractTitle: 'Mapping Principles',
      tableTitle: 'Canonical Object & Symbol Correspondence',
      colCanonical: 'Canonical ID',
      colSymbol: 'Symbol',
      colStandard: 'Standard',
      colCanonEquiv: 'Four Circles Canon',
      colLegacy: 'OPPOSITE_SIDE_V1 Bridge',
      colDefinition: 'Definition',
      close: 'Close',
      contract: {
        originSummary: 'O = (0, 0) · A = (0, a) on +Y · B = (b, 0) on +X',
        axisSideA: 'Leg OA strictly along +Oy: O=(0,0) → A=(0,a), length a = |OA|',
        axisSideB: 'Leg OB strictly along +Ox: O=(0,0) → B=(b,0), length b = |OB|',
        axisSideC: 'Hypotenuse AB connecting A=(0,a) and B=(b,0), length c = √(a² + b²)',
        nonDegeneracy: 'Non-degeneracy: strictly finite positive a > 0, b > 0.',
        extTa: 'T_a (△OAE_a) on OA (+Oy), Quadrant II, strictly E_a.x < 0, S_a = (√3/4)·a²',
        extTb: 'T_b (△OBE_b) on OB (+Ox), Quadrant IV, strictly E_b.y < 0, S_b = (√3/4)·b²',
        extTc:
          'T_c (△ABE_c) on AB, Quadrant I exterior, strictly a·E_c.x + b·E_c.y > a·b, S_c = (√3/4)·c²',
        boundaryRule: 'Base boundary endpoints and midpoints remain strictly on segments OA, OB, and AB.',
      },
      entries: {
        'triangle.vertexO': {
          fourCirclesEquiv: 'triangle.O = (0, 0)',
          shadowMapping: 'O = (0, 0) ↔ shadow vertexC = (0, 0)',
          definition: 'Right-angle vertex at coordinate origin (0, 0), γ = 90°',
        },
        'triangle.vertexA': {
          fourCirclesEquiv: 'triangle.A = (0, a)',
          shadowMapping: 'A = (0, a) ↔ shadow vertexA = (0, shadow.sideB)',
          definition: 'Upper acute vertex strictly on +Oy with interior angle α',
        },
        'triangle.vertexB': {
          fourCirclesEquiv: 'triangle.B = (b, 0)',
          shadowMapping: 'B = (b, 0) ↔ shadow vertexB = (shadow.sideA, 0)',
          definition: 'Right acute vertex strictly on +Ox with interior angle β',
        },
        'triangle.sideA': {
          fourCirclesEquiv: 'triangle.a (vertical leg OA, blue)',
          shadowMapping: 'sideA (|OA|) ↔ shadow.sideB (|AC|)',
          definition: 'Vertical leg A strictly on +Oy (opposite vertex B)',
        },
        'triangle.sideB': {
          fourCirclesEquiv: 'triangle.b (horizontal leg OB, emerald)',
          shadowMapping: 'sideB (|OB|) ↔ shadow.sideA (|BC|)',
          definition: 'Horizontal leg B strictly on +Ox (opposite vertex A)',
        },
        'triangle.sideC': {
          fourCirclesEquiv: 'triangle.c = √(a² + b²)',
          shadowMapping: 'sideC ↔ shadow.sideC',
          definition: 'Hypotenuse opposite right angle O (γ = 90°)',
        },
        'triangle.angleAlphaDeg': {
          fourCirclesEquiv: 'triangle.alphaDeg = atan2(b, a)',
          shadowMapping: 'angleAlphaDeg === shadow.angleAlphaDeg',
          definition: 'Interior acute angle at vertex A; tan(α) = b / a',
        },
        'triangle.angleBetaDeg': {
          fourCirclesEquiv: 'triangle.betaDeg = atan2(a, b)',
          shadowMapping: 'angleBetaDeg === shadow.angleBetaDeg',
          definition: 'Interior acute angle at vertex B; tan(β) = a / b',
        },
        'triangle.shapeRatio': {
          fourCirclesEquiv: 't = b / a = tan(α)',
          shadowMapping: 'b / a === shadow.sideA / shadow.sideB',
          definition: 'Dimensionless shape ratio |OB| / |OA| = tan(α)',
        },
        triangleTa: {
          fourCirclesEquiv: 'On OA in Quadrant II (same side as Q_a / K_a, blue)',
          shadowMapping: 'T_a (on OA) ↔ shadow T_b (on AC)',
          definition: 'Exterior equilateral triangle on vertical leg OA (+Oy), E_a = (-√3·a/2, a/2)',
        },
        triangleTb: {
          fourCirclesEquiv: 'On OB in Quadrant IV (same side as Q_b / K_b, emerald)',
          shadowMapping: 'T_b (on OB) ↔ shadow T_a (on BC)',
          definition: 'Exterior equilateral triangle on horizontal leg OB (+Ox), E_b = (b/2, -√3·b/2)',
        },
        triangleTc: {
          fourCirclesEquiv: 'On AB in Quadrant I (same side as Q_c / K_c)',
          shadowMapping: 'T_c ↔ shadow T_c',
          definition: 'Exterior equilateral triangle on hypotenuse AB, E_c = ((b+√3·a)/2, (a+√3·b)/2)',
        },
        'areaSa / areaSb / areaSc': {
          fourCirclesEquiv: 'Analogous to K_a, K_b, K_c areas (factor √3/4 instead of π/4)',
          shadowMapping: 'S_a ↔ shadow S_b, S_b ↔ shadow S_a, S_c ↔ shadow S_c',
          definition: 'Areas satisfying S_c = S_a + S_b; S_a/S_c = cos²α, S_b/S_c = sin²α',
        },
      },
    },
    hover: {
      vertexO: 'Right-angle vertex O',
      vertexODetails: 'O = (0, 0), γ = ∠AOB = 90° · origin, opposite hypotenuse AB',
      vertexA: 'Vertex A (on +Oy)',
      vertexB: 'Vertex B (on +Ox)',
      dragY: 'drag along Y-axis to adjust a = |OA|',
      dragX: 'drag along X-axis to adjust b = |OB|',
      sideA: 'Leg A: a = |OA| (+Y)',
      sideB: 'Leg B: b = |OB| (+X)',
      sideC: 'Hypotenuse c = |AB|',
      rightTriangle: 'Right Triangle △OAB',
      eqTa: 'Equilateral Triangle T_a (△OAE_a)',
      eqTb: 'Equilateral Triangle T_b (△OBE_b)',
      eqTc: 'Equilateral Triangle T_c (△ABE_c)',
      circleKa: 'Inscribed Circle K_a (⊂ T_a)',
      circleKb: 'Inscribed Circle K_b (⊂ T_b)',
      circleKc: 'Inscribed Circle K_c (⊂ T_c)',
      circleBelongsTo: 'inside',
      diameterShort: 'd',
    },
    errors: {
      invalidSide: 'Enter a positive finite number (0 < x ≤ 100000).',
      invalidScale: 'Scale factor λ must be strictly positive.',
    },
  },
};

export function isLanguageCode(value: unknown): value is LanguageCode {
  return value === 'ru' || value === 'uk' || value === 'en';
}

export function resolveLanguageCode(value: unknown): LanguageCode {
  if (isLanguageCode(value)) return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (normalized === 'uk' || normalized.startsWith('uk-') || normalized === 'ua') return 'uk';
    if (normalized === 'en' || normalized.startsWith('en-')) return 'en';
    if (normalized === 'ru' || normalized.startsWith('ru-')) return 'ru';
  }
  return DEFAULT_LANGUAGE;
}

export function loadSavedLanguage(): LanguageCode {
  try {
    if (typeof localStorage === 'undefined') return DEFAULT_LANGUAGE;
    const raw = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return raw ? resolveLanguageCode(raw) : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

export function saveLanguage(lang: LanguageCode): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(LANGUAGE_STORAGE_KEY, resolveLanguageCode(lang));
  } catch {
    // ignore storage quota/privacy errors
  }
}

function mergeWithFallback<T extends Record<string, unknown>>(
  primary: Partial<T> | undefined,
  fallback: T
): T {
  const result: Record<string, unknown> = {};
  for (const key of Object.keys(fallback)) {
    const fbVal = fallback[key];
    const pVal = primary ? primary[key] : undefined;
    if (fbVal !== null && typeof fbVal === 'object' && !Array.isArray(fbVal)) {
      result[key] = mergeWithFallback(
        pVal !== null && typeof pVal === 'object' ? (pVal as Record<string, unknown>) : undefined,
        fbVal as Record<string, unknown>
      );
    } else if (typeof pVal === 'string' && pVal.trim().length > 0) {
      result[key] = pVal;
    } else {
      result[key] = fbVal;
    }
  }
  return result as T;
}

/**
 * Returns the complete Translations dictionary for `lang`,
 * falling back cleanly through `ru` -> `en` for any missing/empty leaf.
 */
export function getTranslations(lang: unknown): Translations {
  const code = resolveLanguageCode(lang);
  if (code === DEFAULT_LANGUAGE) {
    return TRANSLATIONS[DEFAULT_LANGUAGE];
  }
  const baseFallback = mergeWithFallback(
    TRANSLATIONS[DEFAULT_LANGUAGE] as unknown as Record<string, unknown>,
    TRANSLATIONS.en as unknown as Record<string, unknown>
  );
  return mergeWithFallback(
    TRANSLATIONS[code] as unknown as Record<string, unknown>,
    baseFallback
  ) as unknown as Translations;
}

/**
 * Safe dot-path translation lookup with fallback chain [lang, 'ru', 'en'].
 */
export function translateKey(lang: unknown, keyPath: string): string {
  const code = resolveLanguageCode(lang);
  const chain: LanguageCode[] = [code, 'ru', 'en'];
  const parts = keyPath.split('.');
  for (const candidate of chain) {
    let cursor: unknown = TRANSLATIONS[candidate];
    for (const part of parts) {
      if (cursor !== null && typeof cursor === 'object' && part in (cursor as Record<string, unknown>)) {
        cursor = (cursor as Record<string, unknown>)[part];
      } else {
        cursor = undefined;
        break;
      }
    }
    if (typeof cursor === 'string' && cursor.trim().length > 0) {
      return cursor;
    }
  }
  return keyPath;
}
