# RFC: UMFP Dynamic Relation Passport Specification (`DRP v0.1.1`)

**Проект-полигон:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**) — равносторонние треугольники и вписанные окружности  
**Базовый геометрический канон (для операционного слоя):** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` + `CANONICAL_EQUILATERAL_EXTENSION_V1` + `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`  
**Совместимость с ядром UMFP:** `umfp-core 0.1.x` (`https://github.com/a50kv109/universal-Mathematical-formula-Passport`)  
**Статус документа:** Research Specification / Corrected Draft RFC `v0.1.1` *(только документальная редакция; Фаза B не реализуется до утверждения; без модификации `umfp-core`, runtime-модели, UI и без создания программных валидаторов)*  
**Математические домены:** строго `ALGEBRA` и `GEOMETRY` *(с диагностическим полем `engineReportedDomain` для консервативного вывода `umfp-core 0.1.x`)*

> **Что исправлено в `v0.1.1` относительно `v0.1.0`:** (1) `mathematicalLaw` выделен в явный вложенный объект, полностью независимый от координат, канона и UI-границ; (2) `geometricMechanism` расширен до 8 структурных полей без дублирования математических формул; (3) проведена строгая граница между `FormulaPassport` и `CoefficientPassport` с разделением полей на обязательные / опциональные / делегируемые; (4) введены три уровня сходства (`SYMBOLIC_SIMILARITY`, `STRUCTURAL_ISOMORPHISM`, `MATHEMATICAL_EQUIVALENCE`, + `UNVERIFIED`); (5) исправлены 6 несоответствий `localId`, заполнены реальные `umfpSchemaId` и недостающие невязки `(6,3)` в JSON-примерах. Полный журнал решений см. в [`DRP_ARCHITECTURE_REVIEW_V0_1_1.md`](./DRP_ARCHITECTURE_REVIEW_V0_1_1.md).

---

## 1. Назначение и три уровня паспортной системы

Классический паспорт `umfp-core` (`FormulaPassport`, **E1**) паспортизует **единичное символьное выражение** через AST, детерминированный `structuralId` (`UMFP.STR.*`), `structuralSchemaId` (`UMFP.SCH.*`) и реестр констант `CONSTANT_REGISTRY`.

Для интерактивных геометрических лабораторий формируется неинвазивная трёхуровневая система:

| Сущность | Код | Ключевой вопрос | Источник истины для |
| :--- | :---: | :--- | :--- |
| **`FormulaPassport`** (`umfp-core`) | **E1** | *Что это за математическое выражение?* | AST, `sourceExpression`/`canonicalExact`, `UMFP.STR.*`, `UMFP.SCH.*`, `constants` (`CONSTANT_REGISTRY`) |
| **`DynamicRelationPassport`** | **E2** | *Как величины и формулы связаны и изменяются?* | `mathematicalLaw` (переменные, граф, однородность, инварианты, производные, доказательство) + опциональный `geometricMechanism` |
| **`CoefficientPassport`** | **C1** | *Какую функциональную роль играет устойчивый коэффициент?* | `mathematicalRole`, нормируемое отношение, размерность, однородность, межкоэффициентные связи, участие в `DRP` |
| **`ExperimentRecord`** | **E3** | *Как мы численно проверяли систему на стенде?* | Переходы параметров, float64-невязки, воспроизводимость *(**никогда** не подменяет доказательство)* |

---

## 2. Неинвазивная архитектура экосистемы UMFP

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                          UMFP Research Ecosystem                        │
├──────────────────────┬───────────────────────┬──────────────────────────┤
│  1. umfp-core        │  2. dynamic-relations │  3. insight-bank         │
│  (НЕИЗМЕННОЕ ЯДРО)   │  (НОВАЯ НАДСТРОЙКА)   │  (АНАЛИТИЧЕСКАЯ БАЗА)    │
│                      │                       │                          │
│  • FormulaPassport   │  • DynamicRelation-   │  • GEO-PYT-002           │
│    (E1)              │    Passport (E2)      │  • GEO-PYT-003 (cand.)   │
│  • AST / canonical   │    ├─ mathematicalLaw │  • PTH-001 .. PTH-005    │
│  • UMFP.STR.*        │    └─ geometricMech.? │  • Доказательства и      │
│  • UMFP.SCH.*        │  • Coefficient-       │    междоменные связи     │
│  • CONSTANT_REGISTRY │    Passport (C1)      │                          │
├──────────────────────┴───────────────────────┴──────────────────────────┤
│  4. experiment-records (ИЗОЛИРОВАННЫЙ СЛОЙ ЧИСЛОВЫХ НАБЛЮДЕНИЙ)         │
│  • ExperimentRecord (E3): переходы параметров, float64-невязки,         │
│    метаданные стенда, ссылки на E2. proofReplacementAllowed === false   │
└─────────────────────────────────────────────────────────────────────────┘
```

### Принцип невмешательства в `umfp-core 0.1.x`
1. `src/umfp-core/types.ts`, парсер, канонизатор и алгоритмы расчёта `UMFP.STR.*` / `UMFP.SCH.*` **не изменяются**.
2. **E2** и **C1** ссылаются на **E1** строго по неизменяемым ссылкам (`FormulaPassportRef`) и не дублируют первичное хранение AST, `canonicalExact` и `constants`.
3. **E3** (`ExperimentRecord`) хранится отдельно от **E2** и фиксирует только статус *числового свидетельства* (`COMPUTATIONALLY_CONFIRMED`).

---

## 3. Двухслойная архитектура DRP и два вида эквивалентности

В `DRP v0.1.1` разделение на математический и операционный слои реализовано **структурно** — двумя отдельными вложенными объектами:

```text
DynamicRelationPassport (E2)
├─ метаданные (schemaVersion, relationId, relationName, relationFamily, ...)
├─ mathematicalLaw          [ОБЯЗАТЕЛЬНЫЙ — чистый закон, без осей, вершин и UI]
├─ geometricMechanism?      [ОПЦИОНАЛЬНЫЙ — канон координат, кинематика, полуплоскости]
├─ verification             [статусы 4 уровней проверки, ссылки на тесты и E3]
└─ limitations              [известные математические, численные и инструментальные границы]
```

### Математическая эквивалентность vs Операционная эквивалентность паспортов

| Вид эквивалентности | Определение | Пример |
| :--- | :--- | :--- |
| **Математическая (`DRP₁ ~_math DRP₂`)** | Совпадение или доказанная взаимная выводимость слоёв `mathematicalLaw` на согласованной области $D$ (при допустимом переименовании символов), **независимо** от `geometricMechanism`. | Один и тот же закон $C_c = C_a + C_b$ в каноне `OAB_V1` ($A\in +Oy, B\in +Ox$) и в стенде, управляемом одним углом $\alpha$ без осей. |
| **Операционная (`DRP₁ ~_op DRP₂`)** | `DRP₁ ~_math DRP₂` **И** согласованность `geometricMechanism` (тот же `canonicalSystem`, ориентация полуплоскостей и эквивалентные степени свободы). | Две ревизии стенда `Equilateral Triangles` в едином каноне `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`. |

> **Запрет протечки канона:** внутри `mathematicalLaw` запрещены ссылки на `O=(0,0)`, оси `+Ox`/`+Oy`, названия UI-контролов, экранные координаты `VIS-*` и UI-диапазоны ввода (`[1e-6, 1e6]`). Всё это живёт в `geometricMechanism` и `verification`.

---

## 4. Таксономия сущностей и контракты (`DRP v0.1.1`)

*(Все TypeScript-блоки ниже являются **спецификацией**, а не runtime-кодом.)*

### 4.1. E1 — `FormulaPassportRef` (ссылка на неизменённый `umfp-core 0.1.x`)

```ts
export type UmfpAllowedDomain = 'ALGEBRA' | 'GEOMETRY';
export type UmfpReportedDomain = UmfpAllowedDomain | 'UNKNOWN';

export interface FormulaPassportRef {
  /** Локальный ID из docs/MATHEMATICAL_FORMULA_INVENTORY.md (напр. "RT-BASE-02", "IC-DER-01") */
  inventoryId: string;
  /** Справочный ID из docs/UMFP_FORMULA_PASSPORT_MAPPING.md (напр. "F-BASE-01", "F-IC-01") */
  mappingRefId?: string;
  /** Роль формулы в системе */
  role:
    | 'AXIOM_OR_ROOT'
    | 'DEFINITION'
    | 'COEFFICIENT_IDENTITY'
    | 'DERIVED_LAW'
    | 'INVARIANT'
    | 'STRICT_INEQUALITY';
  /** Детерминированный хэш структуры umfp-core 0.1.x (null, если строгое неравенство не паспортизуется) */
  umfpStructuralId: string | null;
  /** Детерминированный хэш схемы umfp-core 0.1.x */
  umfpSchemaId: string | null;
  /** Версия umfp-core, воспроизведшая хэши */
  umfpVersion: string;
  /** Семантический математический домен (строго ALGEBRA | GEOMETRY) */
  domain: UmfpAllowedDomain;
  /** Буквальный домен umfp-core 0.1.x при расхождении (напр. ALGEBRA или UNKNOWN для cos/sin) */
  engineReportedDomain?: UmfpReportedDomain;
  /** Справочный кэш записи (НЕ первичный источник: первичный — FormulaPassport.canonicalExact) */
  expressionPreview?: string;
  note?: string;
}
```

### 4.2. Классификация сходства и эквивалентности (Задача D)

```ts
export type SimilarityLevel =
  | 'SYMBOLIC_SIMILARITY'     // Поверхностное сходство записи (слабейший уровень)
  | 'STRUCTURAL_ISOMORPHISM'  // Совпадение UMFP.SCH.* или изоморфизм графа зависимостей
  | 'MATHEMATICAL_EQUIVALENCE'// Доказанная равносильность P ⇔ Q на области D при условиях Γ
  | 'UNVERIFIED';             // Недостаточно данных / не прогонялось / нет доказательства

export interface EquivalenceClassSpec {
  classId: string;
  similarityLevel: SimilarityLevel; // для эквивалентности обязано быть 'MATHEMATICAL_EQUIVALENCE'
  description: string;
  members: string[];                // inventoryId формул
  domain: string;                   // явная область D
  preconditions: string[];          // явные предпосылки Γ
  proofMethod: string;              // напр. 'REVERSIBLE_POSITIVE_CONSTANT_SCALING'
  proofRef: string;                 // ссылка на доказательство
  nonCausalityNote: string;
}
```

**Правила:**
1. `STRUCTURAL_ISOMORPHISM` **не влечёт** `MATHEMATICAL_EQUIVALENCE` (пример: ложное `L_a + L_b = L_c` имеет ту же схему `.52CEB5`, что и истинные `S_a + S_b = S_c`, `C_a + C_b = C_c`).
2. Одинаковая схема AST **не доказывает** одинаковый геометрический смысл (`S = π·r²` и `C = π·r²` имеют схему `.36A454`, но в нашем стенде $S$ — площадь *треугольника*, а $C$ — площадь *круга*).
3. Запись с `similarityLevel === 'MATHEMATICAL_EQUIVALENCE'` невалидна без непустых `domain`, `preconditions`, `proofMethod`, `proofRef`.
4. При отсутствии доказательства указывается `STRUCTURAL_ISOMORPHISM` (если проверен хэш `UMFP.SCH.*`) или `UNVERIFIED`.

### 4.3. Семейства зависимостей (`relationFamily`) и типы рёбер графа

```ts
export type RelationFamily =
  | 'LINEAR_PROPORTIONALITY'
  | 'QUADRATIC_DEPENDENCY'
  | 'INVERSE_DEPENDENCY'
  | 'COMPOSITE_DEPENDENCY'
  | 'SCALING_LAW'
  | 'INVARIANT_RELATION'
  | 'DIFFERENTIAL_RELATION'
  | 'NON_ADDITIVE_INEQUALITY'
  | 'SYSTEM_RELATION';

export type DependencyEdgeType =
  | 'COMPUTATIONAL'       // ──▶ порядок вычисления (строгий DAG)
  | 'SHARED_COEFFICIENT'  // ..▶ общий геометрический коэффициент COEF-*
  | 'LOGICAL_IMPLICATION' // ══▶ однонаправленный дедуктивный вывод P ⇒ Q
  | 'LOGICAL_EQUIVALENCE';// ◀══▶ взаимная выводимость P ⇔ Q (НЕ причинность!)

export type CredibilityStatus =
  | 'VERIFIED'
  | 'DERIVED'
  | 'COMPUTATIONALLY_CONFIRMED'
  | 'CONJECTURE'
  | 'ANALOGY'
  | 'APPROXIMATE';
```

### 4.4. E2 — `DynamicRelationPassport` (обновлённый двухслойный контракт `DRP-0.1.1`)

```ts
export interface VariableDescriptor {
  symbol: string;
  name: string;                    // без привязки к осям +Ox/+Oy!
  domain: string;                  // напр. "(0, +∞)"
  dimension: 'L' | 'L^2' | '1' | 'rad' | 'deg';
  homogeneityDegree: number;       // степень однородности m при (a,b) -> (λa, λb)
  role?: 'FREE_PARAMETER' | 'INTERMEDIATE' | 'OBSERVABLE' | 'SHARE' | 'EXCESS';
}

export interface CoefficientPassportRef {
  coefficientId: string;           // "COEF-KS", "COEF-KR", ... (ссылка на C1)
  inventoryId: string;             // "EQ-COEF-03", "IC-COEF-01", ...
  symbol: string;
  formulaPassportId: string;       // ссылка на E1 (UMFP.STR.*); exactExpression/baseConstants НЕ дублируются
  mathematicalRole: CoefficientRole;
  subRole?: 'AREA_RATIO';
}

export interface DependencyGraphSpec {
  nodes: Array<{
    id: string;
    kind: 'PARAMETER' | 'VARIABLE' | 'COEFFICIENT' | 'FORMULA' | 'INVARIANT' | 'INEQUALITY';
    label: string;
  }>;
  edges: Array<{
    from: string;
    to: string;
    edgeType: DependencyEdgeType;
    justification?: string;
  }>;
  equivalenceClasses?: EquivalenceClassSpec[];
}

/** Только чистая математическая область (UI-границы вынесены в GeometricMechanism.vertexConstraints!) */
export interface ParameterDomainSpec {
  mathematicalDomain: string;
  degenerateBoundaries: string[];
  nonDifferentiableExclusions: string[];
}

export interface ScalingLawSpec {
  transformation: string;          // "(a, b) ↦ (λa, λb), λ > 0"
  dimensionVsHomogeneityNote: string;
  levels: Array<{
    degree: number;                // 0, 1, 2
    label: string;
    multiplier: string;            // "1", "λ", "λ²"
    symbols: string[];
  }>;
}

export interface InvariantSpec {
  id: string;
  inventoryId: string;
  expression: string;
  kind: 'EQUALITY' | 'STRICT_INEQUALITY' | 'RATIO_CONSTANCY';
  runtimeValidatorId?: string;
  credibility: 'VERIFIED' | 'DERIVED';
}

export interface DerivativeEntry {
  dependent: string;
  withRespectTo: string;
  firstPartialExact: string;
  secondPartialExact?: string;
  elasticityExact?: string;
  applicabilityCondition: string;
}

export interface FormalProofBlock {
  proofId: string;
  status: 'VERIFIED' | 'DERIVED';
  premises: string[];              // без привязки к координатам стенда!
  definitions: string[];
  steps: string[];
  conclusion: string;
  applicabilityDomain: string;
  failureModes: string[];
  externalDocRef?: string;
}

/** СЛОЙ 1: Независимый от координат, канона и UI математический закон */
export interface MathematicalLaw {
  independentVariables: VariableDescriptor[];
  dependentVariables: VariableDescriptor[];
  formulaRefs: FormulaPassportRef[];
  coefficients: CoefficientPassportRef[];
  dependencyGraph: DependencyGraphSpec;
  parameterDomain: ParameterDomainSpec;
  scalingLaw: ScalingLawSpec;
  invariants: InvariantSpec[];
  derivatives?: DerivativeEntry[];
  proof: FormalProofBlock;
}

/** СЛОЙ 2 (опциональный): Конкретная геометрическая реализация (без дублирования алгебраических формул!) */
export interface GeometricMechanism {
  canonicalSystem: {
    baseContractId: string;        // напр. "PYTHAGORAS_FOUR_CIRCLES_OAB_V1"
    extensionContractIds: string[];
    bridgeContractIds?: string[];  // напр. "CANONICAL_OPPOSITE_SIDE_V1" (ссылка DYN-06)
  };
  coordinateConvention: {
    originAnchor: string;          // напр. "O = (0, 0)"
    axisAssignments: Record<string, string>;
    angleConvention: Record<string, string>;
    formulaRefIds: string[];       // ссылки на RT-BASE-01 и др., без повтора формул
  };
  degreesOfFreedom: Array<{
    handleId: string;
    mappedSymbol: string;          // ссылка на mathematicalLaw.independentVariables[].symbol
    motionManifold: string;        // напр. "positive ray +Oy"
  }>;
  vertexConstraints: {
    geometricConstraints: string[];
    runtimeInputBounds?: Record<string, [number, number]>; // перенесено из parameterDomain!
    validationFormulaRefId?: string;                       // напр. "VER-10"
  };
  halfPlaneConstraints: Array<{
    objectId: string;
    regionLabel: string;
    formulaRefId: string;          // ссылка на EQ-INV-03
    runtimeValidatorId: string;    // "exterior_non_overlapping"
  }>;
  constructionOperations: Array<{
    step: number;
    operation: string;
    formulaRefIds: string[];       // ссылки на EQ-CON-*, IC-CON-*
  }>;
  transformationRules: Array<{
    ruleId: string;                // "DYN-01".."DYN-06"
    description: string;
  }>;
  geometricDependencies: Array<{
    relation: string;              // напр. "T_a incident to segment OA", "K_a inscribed in T_a"
    runtimeValidatorId?: string;
  }>;
}

export interface VerificationMetadata {
  mathematicalStatus: 'CONFIRMED' | 'PARTIAL' | 'OPEN';
  numericalStatus: 'CONFIRMED' | 'NOT_RUN' | 'FAILED';
  visualAuditStatus: 'CONFIRMED' | 'NOT_RUN' | 'FAILED';
  browserE2EStatus: 'CONFIRMED' | 'NOT_RUN' | 'FAILED';
  automatedTestRefs: string[];
  runtimeValidatorTolerance: number; // 1e-10 (canonicalValidators.ts:37, inscribedCirclesModel.ts:502)
  goldenTestToleranceNote: string;
  experimentRecordRefs: string[];    // ссылки на E3 (строго отдельно от proof!)
}

export interface DynamicRelationPassport {
  schemaVersion: 'DRP-0.1.1';
  umfpCoreCompatibility: '0.1.x';
  relationId: string;
  relationName: string;
  domain: UmfpAllowedDomain[];
  relationFamily: RelationFamily;
  secondaryFamilies?: RelationFamily[];
  axisClassification?: Record<string, RelationFamily>;
  credibilityStatus: CredibilityStatus;
  insightBankRefs?: string[];

  mathematicalLaw: MathematicalLaw;
  geometricMechanism?: GeometricMechanism;

  verification: VerificationMetadata;
  limitations: string[];
}
```

#### Таблица миграции полей `DRP v0.1.0 → v0.1.1`

| Поле в `v0.1.0` | Действие | Положение в `v0.1.1` | Причина |
| :--- | :---: | :--- | :--- |
| `independentVariables` .. `proof` (10 полей на корне) | **Перенесено** | `mathematicalLaw.*` | Реальное структурное выделение Слоя 1 |
| `parameterDomain.runtimeUiBounds` | **Перенесено** | `geometricMechanism.vertexConstraints.runtimeInputBounds` | UI-диапазон `[1e-6, 1e6]` — свойство стенда, а не закона |
| `VariableDescriptor.unitDimension` | **Переименовано** | `VariableDescriptor.dimension` (`'L' \| 'L^2' \| '1' \| ...`) | Явное разграничение размерности и `homogeneityDegree` |
| `FormulaPassportRef.localId` | **Переименовано** | `inventoryId` + опц. `mappingRefId` | Исключение путаницы между `Inventory` и `F-*` |
| `FormulaPassportRef.expression` / `constantRefs` | **Делегировано** | Хранится в `FormulaPassport` (оставлен опц. `expressionPreview`) | Исключение дублирования E1 |
| `CoefficientRef.exactExpression` / `constantRefs` | **Удалено из E2** | `CoefficientPassportRef` → ссылка на `C1` и `E1` | Единый источник истины |
| `GeometricMechanismBlock` (6 плоских полей) | **Расширено** | `GeometricMechanism` (8 структурированных полей) | Полное покрытие канона, степеней свободы и правил без повтора формул |
| `uiFeedbackLoops` | **Исключено из ядра** | Зафиксировано в `MATHEMATICAL_DEPENDENCY_GRAPH.md` §6 | Отделение UI-событий (`VIS-*`) от геометрии |
| `EquivalenceClassSpec` | **Усилено** | Добавлены `similarityLevel`, `domain`, `preconditions`, `proofMethod`, `proofRef` | Исключение смешения изоморфизма и эквивалентности |

---

### 4.5. E3 — `ExperimentRecord` (изолированный паспорт числового наблюдения)

```ts
export interface ExperimentRecord {
  schemaVersion: 'UMFP-EXP-0.1.1';
  experimentId: string;
  title: string;
  relationPassportRef: string;
  proofReplacementAllowed: false; // константный запрет на уровне схемы
  epistemicStatus: 'COMPUTATIONALLY_CONFIRMED' | 'COUNTEREXAMPLE_FOUND' | 'NUMERICALLY_UNSTABLE';
  executedAt: string;
  sourceLab: {
    project: string;
    canonContract: string;
    extensionContracts: string[];
    runtimeArithmetic: 'IEEE-754-binary64';
  };
  scenarioType: 'POINT_CHECK' | 'PARAMETER_TRANSITION' | 'SWEEP' | 'PERTURBATION_NEGATIVE_TEST';
  initialState: Record<string, number>;
  finalState?: Record<string, number>;
  observedValues: {
    initial: Record<string, number>;
    final?: Record<string, number>;
    deltas?: Record<string, number>;
    ratios?: Record<string, number>;
  };
  invariantResiduals: Array<{
    invariantId: string;
    residualType: 'RELATIVE' | 'ABSOLUTE';
    initialValue: number;
    finalValue?: number;
    tolerance: number;
    toleranceSource: 'RUNTIME_VALIDATOR_DEFAULT' | 'GOLDEN_TEST_ASSERTION';
    passed: boolean;
  }>;
  nonAdditivityCheck?: Array<{
    expression: string;
    initialExcess: number;
    finalExcess?: number;
    strictlyPositive: boolean;
  }>;
  reproducibility: {
    scriptOrSuite: string;
    deterministic: boolean;
    notes: string;
  };
}
```

---

### 4.6. C1 — `CoefficientPassport` и граница ответственности с `FormulaPassport` (Задача C)

**Принцип разделения ответственности:**
- **`FormulaPassport` (`umfp-core 0.1.x`)** описывает *математическое выражение* (`k_r = √3/6` → `UMFP.STR.ALG.9CC8F3`, AST, константы `CONSTANT_REGISTRY`).
- **`CoefficientPassport` (C1)** описывает *функциональную роль коэффициента в системе математических отношений* (что он нормирует, какие величины связывает, какой порядок однородности имеет связываемое отношение, в каких `DRP` он участвует и как алгебраически связан с другими коэффициентами).

#### Классификация 13 исследованных полей `CoefficientPassport`

| Поле | Статус в C1 | Обоснование |
| :--- | :---: | :--- |
| `coefficientId` | **Обязательное (min)** | Уникальный ключ (`COEF-KH`..`COEF-KFILL`) |
| `coefficientName` | **Обязательное (min)** | Человекочитаемое наименование роли |
| `formulaPassportRef` *(добавлено)* | **Обязательное (min)** | Неизменяемая ссылка на `FormulaPassport` (`UMFP.STR.*`), устраняющая дублирование E1 |
| `mathematicalRole` | **Обязательное (min)** | Класс роли: `'LINEAR_PROPORTIONALITY' \| 'AREA_PROPORTIONALITY' \| 'UNIT_CONVERSION' \| 'OTHER'` |
| `dimension` | **Обязательное (min)** | Геометрическая/физическая размерность (`'1'` с указанием отношения `'L/L'` или `'L^2/L^2'`; для `RAD2DEG` — `'deg/rad'`) |
| `homogeneityDegree` | **Обязательное (min)** | Пара `{ selfDegree: 0, targetFunctionDegreeInBase: 0 \| 1 \| 2 }` — не смешивать однородность самой константы (`0`) с порядком связываемой функции! |
| `normalizedRelation` | **Обязательное (min)** | Форма нормировки (`r / s`, `S / s^2`, `C / S`) и связанные переменные |
| `usedInRelations` | **Обязательное (min)** | Список `DRP-*` / `DR-*`, зависящих от коэффициента |
| `numericValue` | **Опциональное (analytic)** | Справочное округление `float64` (для быстрой инспекции; не источник истины) |
| `relatedCoefficients` | **Опциональное (analytic)** | Доказанные тождества с другими `COEF-*` (напр. `k_r = k_h / 3`) |
| `derivation` | **Опциональное (analytic)** | Ссылка на шаг вывода из геометрических определений |
| `verification` | **Опциональное (analytic)** | Статус (`DERIVED`) и ссылки на автотесты (`IC-03`, `IC-04`, ...) |
| `exactExpression` | **НЕ дублировать (делегировать E1)** | Первичный источник — `FormulaPassport.canonicalExact` / `sourceExpression`. Хранение второй копии создаёт риск рассинхронизации. |
| `baseConstants` | **НЕ дублировать (делегировать E1)** | Первичный источник — `FormulaPassport.constants` (`CONSTANT_REGISTRY`). Читается через `formulaPassportRef`. |

```ts
export type CoefficientRole =
  | 'LINEAR_PROPORTIONALITY'
  | 'AREA_PROPORTIONALITY'
  | 'UNIT_CONVERSION'
  | 'OTHER';

export interface CoefficientPassport {
  schemaVersion: 'UMFP-COEF-0.1.1';
  /** Минимально необходимые поля */
  coefficientId: string;
  inventoryId: string;
  coefficientName: string;
  symbol: string;
  formulaPassportRef: {
    mappingRefId: string;          // напр. "F-COEF-03"
    umfpStructuralId: string;      // напр. "UMFP.STR.ALG.9CC8F3"
    umfpSchemaId: string;          // напр. "UMFP.SCH.ALG.94E1CD"
    umfpVersion: '0.1.x';
  };
  mathematicalRole: CoefficientRole;
  subRole?: 'AREA_RATIO';          // обязательно при OTHER для k_fill
  dimension: {
    reduced: '1' | 'deg/rad';
    ratioForm: 'L/L' | 'L^2/L^2' | 'deg/rad';
  };
  homogeneityDegree: {
    selfDegree: 0;                 // сам коэффициент инвариантен к λ
    targetFunctionDegreeInSide: 0 | 1 | 2;
    targetFunctionDegreeInDirectArg: 1 | 2;
  };
  normalizedRelation: {
    numerator: string;
    denominator: string;
    expressionForm: string;        // напр. "r / s"
    domainCondition: string;       // напр. "s > 0"
  };
  usedInRelations: string[];       // ID из DRP / DR

  /** Опциональные аналитические поля (exactExpression и baseConstants делегированы E1!) */
  numericValue?: number;
  relatedCoefficients?: Array<{
    targetCoefficientId: string;
    exactIdentity: string;
    proofBasis: string;
  }>;
  derivation?: {
    fromDefinitions: string[];
    summary: string;
    proofRef: string;
  };
  verification?: {
    credibility: 'VERIFIED' | 'DERIVED';
    testRefs: string[];
  };
}
```

#### Сопоставление трёх ключевых архетипов коэффициентов

| Коэффициент | `mathematicalRole` | Нормируемое отношение | Размерность | Порядок по $s$ / по прямому арг. | Почему нельзя смешивать |
| :--- | :--- | :---: | :---: | :---: | :--- |
| $k_r = \frac{\sqrt{3}}{6}$ (`COEF-KR`) | `LINEAR_PROPORTIONALITY` | $r / s$ | `1` (`L/L`) | `1` / `1` | Связывает две **линейные** величины ($r = k_r s$); переносит Пифагора через квадраты ($r_c^2 = r_a^2 + r_b^2$). |
| $k_S = \frac{\sqrt{3}}{4}$ (`COEF-KS`) | `AREA_PROPORTIONALITY` | $S / s^2$ | `1` (`L²/L²`) | `2` / `2` | Переводит **квадрат стороны** в **площадь** ($S = k_S s^2$); даёт прямую аддитивность ($S_c = S_a + S_b$). |
| $k_{\text{fill}} = \frac{\pi}{3\sqrt{3}}$ (`COEF-KFILL`) | `OTHER` *(`AREA_RATIO`)* | $C / S$ | `1` (`L²/L²`) | `0` / `1` *(по $S$)* | Связывает **две площади** ($C = k_{\text{fill}} S$); задаёт долю заполнения ($\approx 60.46\%$) и переносит аддитивность $S \leftrightarrow C$. |

*(Исключено из каталога `CoefficientPassport`: `EQ-COEF-01` — `RAD2DEG = 180/π`, `mathematicalRole: 'UNIT_CONVERSION'`, `dimension: 'deg/rad'`.)*

#### Проверенные межкоэффициентные зависимости (все подтверждены определениями)
- $k_S = \frac{1}{2}k_h$, $\quad k_r = \frac{1}{3}k_h = \frac{2}{3}k_S$
- $k_L = 2\pi k_r = \frac{2\pi}{3}k_h$
- $k_C = \pi k_r^2 = \frac{k_L^2}{4\pi} = \frac{\pi}{9}k_h^2 = \frac{4\pi}{9}k_S^2 = k_{\text{fill}} k_S$
- $k_{\text{fill}} = \frac{k_C}{k_S} = \frac{k_L}{3} = \frac{2\pi}{3}k_r = \frac{2\pi}{9}k_h = \frac{4\pi}{9}k_S$ *(так как $C/S = (\frac{1}{2}Lr)/(\frac{1}{2}\cdot 3sr) = L/(3s) = k_L/3$)*

---

## 5. Эталонный JSON-пример E2: `DRP-PYT-IC-001` (`DRP-0.1.1`)

Все `inventoryId` сверены с `MATHEMATICAL_FORMULA_INVENTORY.md`, все `umfpStructuralId` и `umfpSchemaId` воспроизведены из `umfp-core 0.1.x` (`UMFP_FORMULA_PASSPORT_MAPPING.md`).

```json
{
  "schemaVersion": "DRP-0.1.1",
  "umfpCoreCompatibility": "0.1.x",
  "relationId": "DRP-PYT-IC-001",
  "relationName": "Pythagorean Inscribed Circles Proportionality & Additive Area System",
  "domain": ["GEOMETRY", "ALGEBRA"],
  "relationFamily": "SYSTEM_RELATION",
  "secondaryFamilies": [
    "LINEAR_PROPORTIONALITY",
    "QUADRATIC_DEPENDENCY",
    "SCALING_LAW",
    "INVARIANT_RELATION",
    "NON_ADDITIVE_INEQUALITY",
    "DIFFERENTIAL_RELATION"
  ],
  "axisClassification": {
    "a": "COMPOSITE_DEPENDENCY",
    "b": "COMPOSITE_DEPENDENCY",
    "homothety_lambda": "SCALING_LAW"
  },
  "credibilityStatus": "DERIVED",
  "insightBankRefs": ["PTH-001", "GEO-PYT-002", "GEO-PYT-003"],
  "mathematicalLaw": {
    "independentVariables": [
      {
        "symbol": "a",
        "name": "First leg length of right triangle",
        "domain": "(0, +∞)",
        "dimension": "L",
        "homogeneityDegree": 1,
        "role": "FREE_PARAMETER"
      },
      {
        "symbol": "b",
        "name": "Second leg length of right triangle",
        "domain": "(0, +∞)",
        "dimension": "L",
        "homogeneityDegree": 1,
        "role": "FREE_PARAMETER"
      }
    ],
    "dependentVariables": [
      {
        "symbol": "c",
        "name": "Hypotenuse length of right triangle",
        "domain": "(0, +∞)",
        "dimension": "L",
        "homogeneityDegree": 1,
        "role": "INTERMEDIATE"
      },
      {
        "symbol": "α",
        "name": "Acute angle adjacent to leg a and opposite to leg b",
        "domain": "(0, π/2)",
        "dimension": "rad",
        "homogeneityDegree": 0,
        "role": "INTERMEDIATE"
      },
      {
        "symbol": "S_a, S_b, S_c",
        "name": "Areas of equilateral triangles on sides a, b, c",
        "domain": "(0, +∞)",
        "dimension": "L^2",
        "homogeneityDegree": 2,
        "role": "OBSERVABLE"
      },
      {
        "symbol": "r_a, r_b, r_c",
        "name": "Inscribed circle radii of the three equilateral triangles",
        "domain": "(0, +∞)",
        "dimension": "L",
        "homogeneityDegree": 1,
        "role": "OBSERVABLE"
      },
      {
        "symbol": "L_a, L_b, L_c",
        "name": "Inscribed circle circumferences",
        "domain": "(0, +∞)",
        "dimension": "L",
        "homogeneityDegree": 1,
        "role": "OBSERVABLE"
      },
      {
        "symbol": "C_a, C_b, C_c",
        "name": "Inscribed circle areas",
        "domain": "(0, +∞)",
        "dimension": "L^2",
        "homogeneityDegree": 2,
        "role": "OBSERVABLE"
      },
      {
        "symbol": "C_a/C_c, C_b/C_c",
        "name": "Normalized inscribed circle area shares",
        "domain": "(0, 1)",
        "dimension": "1",
        "homogeneityDegree": 0,
        "role": "SHARE"
      }
    ],
    "formulaRefs": [
      {
        "inventoryId": "RT-BASE-02",
        "mappingRefId": "F-BASE-01",
        "role": "AXIOM_OR_ROOT",
        "umfpStructuralId": "UMFP.STR.GEO.E6762B",
        "umfpSchemaId": "UMFP.SCH.GEO.A4FC92",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "expressionPreview": "a^2 + b^2 = c^2"
      },
      {
        "inventoryId": "RT-BASE-03",
        "mappingRefId": "F-BASE-02",
        "role": "DEFINITION",
        "umfpStructuralId": "UMFP.STR.ALG.98F8AA",
        "umfpSchemaId": "UMFP.SCH.ALG.4C3803",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "c = \\sqrt{a^2 + b^2}"
      },
      {
        "inventoryId": "EQ-BASE-02",
        "mappingRefId": "F-EQ-02",
        "role": "DERIVED_LAW",
        "umfpStructuralId": "UMFP.STR.ALG.1E19E4",
        "umfpSchemaId": "UMFP.SCH.ALG.0D267A",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "S = \\frac{\\sqrt{3}}{4} * s^2"
      },
      {
        "inventoryId": "EQ-INV-01",
        "mappingRefId": "F-EQ-04",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.9ADDA7",
        "umfpSchemaId": "UMFP.SCH.ALG.52CEB5",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "S_a + S_b = S_c"
      },
      {
        "inventoryId": "IC-DER-01",
        "mappingRefId": "F-IC-01",
        "role": "DERIVED_LAW",
        "umfpStructuralId": "UMFP.STR.ALG.5C0B48",
        "umfpSchemaId": "UMFP.SCH.ALG.A3F956",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "r = \\frac{\\sqrt{3}}{6} * s"
      },
      {
        "inventoryId": "IC-BASE-02",
        "mappingRefId": "F-IC-04",
        "role": "DEFINITION",
        "umfpStructuralId": "UMFP.STR.ALG.10DF1D",
        "umfpSchemaId": "UMFP.SCH.ALG.353545",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "L = 2 * \\pi * r"
      },
      {
        "inventoryId": "IC-DER-02",
        "mappingRefId": "F-IC-05",
        "role": "DERIVED_LAW",
        "umfpStructuralId": "UMFP.STR.ALG.0643D3",
        "umfpSchemaId": "UMFP.SCH.ALG.1809A1",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "L = \\frac{\\pi}{\\sqrt{3}} * s"
      },
      {
        "inventoryId": "IC-BASE-03",
        "mappingRefId": "F-IC-06",
        "role": "DEFINITION",
        "umfpStructuralId": "UMFP.STR.ALG.A18265",
        "umfpSchemaId": "UMFP.SCH.ALG.36A454",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "C = \\pi * r^2",
        "note": "Структурно изоморфна эталону S = π·r² (UMFP.STR.GEO.9CEC11); в стенде символ S зарезервирован за площадью треугольника."
      },
      {
        "inventoryId": "IC-DER-03",
        "mappingRefId": "F-IC-07",
        "role": "DERIVED_LAW",
        "umfpStructuralId": "UMFP.STR.ALG.59D1D9",
        "umfpSchemaId": "UMFP.SCH.ALG.EA017F",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "C = \\frac{\\pi}{12} * s^2"
      },
      {
        "inventoryId": "IC-INV-01",
        "mappingRefId": "F-IC-08",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.0CF387",
        "umfpSchemaId": "UMFP.SCH.ALG.9F3CD2",
        "umfpVersion": "0.1.x",
        "domain": "ALGEBRA",
        "expressionPreview": "r_a / a = r_b / b"
      },
      {
        "inventoryId": "IC-INV-02",
        "mappingRefId": "F-IC-09",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.5D83C4",
        "umfpSchemaId": "UMFP.SCH.ALG.9F3CD2",
        "umfpVersion": "0.1.x",
        "domain": "ALGEBRA",
        "expressionPreview": "L_a / a = L_b / b"
      },
      {
        "inventoryId": "IC-INV-03",
        "role": "STRICT_INEQUALITY",
        "umfpStructuralId": null,
        "umfpSchemaId": null,
        "umfpVersion": "0.1.x",
        "domain": "ALGEBRA",
        "expressionPreview": "r_a + r_b > r_c, L_a + L_b > L_c",
        "note": "Строгие неравенства; не паспортизуются как равенства в umfp-core 0.1.x. Опровергают ложное L_c = L_a + L_b."
      },
      {
        "inventoryId": "IC-INV-04",
        "mappingRefId": "F-IC-10",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.7A6A21",
        "umfpSchemaId": "UMFP.SCH.ALG.A4FC92",
        "umfpVersion": "0.1.x",
        "domain": "ALGEBRA",
        "expressionPreview": "r_a^2 + r_b^2 = r_c^2"
      },
      {
        "inventoryId": "IC-INV-05",
        "mappingRefId": "F-IC-11",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.6BDE53",
        "umfpSchemaId": "UMFP.SCH.ALG.A4FC92",
        "umfpVersion": "0.1.x",
        "domain": "ALGEBRA",
        "expressionPreview": "L_a^2 + L_b^2 = L_c^2"
      },
      {
        "inventoryId": "IC-INV-06",
        "mappingRefId": "F-IC-12",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.4AA9F6",
        "umfpSchemaId": "UMFP.SCH.ALG.52CEB5",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "ALGEBRA",
        "expressionPreview": "C_a + C_b = C_c"
      },
      {
        "inventoryId": "IC-INV-06",
        "mappingRefId": "F-IC-13",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.ALG.96ED3B",
        "umfpSchemaId": "UMFP.SCH.ALG.669652",
        "umfpVersion": "0.1.x",
        "domain": "ALGEBRA",
        "expressionPreview": "C_a / C_c + C_b / C_c = 1",
        "note": "Нормированная форма разбиения единицы для IC-INV-06."
      },
      {
        "inventoryId": "EQ-INV-02",
        "mappingRefId": "F-TRIG-01",
        "role": "INVARIANT",
        "umfpStructuralId": "UMFP.STR.UNK.BDB535",
        "umfpSchemaId": "UMFP.SCH.UNK.491BF2",
        "umfpVersion": "0.1.x",
        "domain": "GEOMETRY",
        "engineReportedDomain": "UNKNOWN",
        "expressionPreview": "cos(\\alpha)^2 + sin(\\alpha)^2 = 1",
        "note": "umfp-core 0.1.x консервативно возвращает UNKNOWN для cos/sin."
      }
    ],
    "coefficients": [
      {
        "coefficientId": "COEF-KS",
        "inventoryId": "EQ-COEF-03",
        "symbol": "k_S",
        "formulaPassportId": "UMFP.STR.ALG.EE9637",
        "mathematicalRole": "AREA_PROPORTIONALITY"
      },
      {
        "coefficientId": "COEF-KR",
        "inventoryId": "IC-COEF-01",
        "symbol": "k_r",
        "formulaPassportId": "UMFP.STR.ALG.9CC8F3",
        "mathematicalRole": "LINEAR_PROPORTIONALITY"
      },
      {
        "coefficientId": "COEF-KL",
        "inventoryId": "IC-COEF-02",
        "symbol": "k_L",
        "formulaPassportId": "UMFP.STR.ALG.727E00",
        "mathematicalRole": "LINEAR_PROPORTIONALITY"
      },
      {
        "coefficientId": "COEF-KC",
        "inventoryId": "IC-COEF-03",
        "symbol": "k_C",
        "formulaPassportId": "UMFP.STR.ALG.62E0D9",
        "mathematicalRole": "AREA_PROPORTIONALITY"
      },
      {
        "coefficientId": "COEF-KFILL",
        "inventoryId": "IC-COEF-04",
        "symbol": "k_fill",
        "formulaPassportId": "UMFP.STR.ALG.02DA45",
        "mathematicalRole": "OTHER",
        "subRole": "AREA_RATIO"
      }
    ],
    "dependencyGraph": {
      "nodes": [
        { "id": "a_b", "kind": "PARAMETER", "label": "(a, b) ∈ ℝ₊²" },
        { "id": "RT-BASE-03", "kind": "VARIABLE", "label": "c = √(a² + b²)" },
        { "id": "RT-BASE-02", "kind": "FORMULA", "label": "a² + b² = c² (PTH-001)" },
        { "id": "COEF-KS", "kind": "COEFFICIENT", "label": "k_S" },
        { "id": "COEF-KR", "kind": "COEFFICIENT", "label": "k_r" },
        { "id": "COEF-KL", "kind": "COEFFICIENT", "label": "k_L" },
        { "id": "COEF-KC", "kind": "COEFFICIENT", "label": "k_C" },
        { "id": "COEF-KFILL", "kind": "COEFFICIENT", "label": "k_fill" },
        { "id": "EQ-INV-01", "kind": "INVARIANT", "label": "S_a + S_b = S_c" },
        { "id": "IC-INV-03", "kind": "INEQUALITY", "label": "r_a+r_b>r_c, L_a+L_b>L_c" },
        { "id": "IC-INV-04", "kind": "INVARIANT", "label": "r_a² + r_b² = r_c²" },
        { "id": "IC-INV-05", "kind": "INVARIANT", "label": "L_a² + L_b² = L_c²" },
        { "id": "IC-INV-06", "kind": "INVARIANT", "label": "C_a + C_b = C_c" }
      ],
      "edges": [
        { "from": "a_b", "to": "RT-BASE-03", "edgeType": "COMPUTATIONAL" },
        { "from": "COEF-KS", "to": "EQ-INV-01", "edgeType": "SHARED_COEFFICIENT" },
        { "from": "COEF-KR", "to": "IC-INV-04", "edgeType": "SHARED_COEFFICIENT" },
        { "from": "COEF-KL", "to": "IC-INV-05", "edgeType": "SHARED_COEFFICIENT" },
        { "from": "COEF-KC", "to": "IC-INV-06", "edgeType": "SHARED_COEFFICIENT" },
        { "from": "COEF-KFILL", "to": "IC-INV-06", "edgeType": "SHARED_COEFFICIENT" },
        { "from": "RT-BASE-02", "to": "EQ-INV-01", "edgeType": "LOGICAL_EQUIVALENCE", "justification": "Умножение/деление на k_S > 0" },
        { "from": "RT-BASE-02", "to": "IC-INV-04", "edgeType": "LOGICAL_EQUIVALENCE", "justification": "Умножение/деление на k_r² = 1/12 > 0" },
        { "from": "RT-BASE-02", "to": "IC-INV-05", "edgeType": "LOGICAL_EQUIVALENCE", "justification": "Умножение/деление на k_L² = π²/3 > 0" },
        { "from": "RT-BASE-02", "to": "IC-INV-06", "edgeType": "LOGICAL_EQUIVALENCE", "justification": "Умножение/деление на k_C = π/12 > 0" },
        { "from": "EQ-INV-01", "to": "IC-INV-06", "edgeType": "LOGICAL_EQUIVALENCE", "justification": "C_x = k_fill · S_x, k_fill > 0" },
        { "from": "RT-BASE-02", "to": "IC-INV-03", "edgeType": "LOGICAL_IMPLICATION", "justification": "(a+b)² = c² + 2ab > c² ⇒ a+b > c ⇒ k_r(a+b) > k_r c, k_L(a+b) > k_L c" }
      ],
      "equivalenceClasses": [
        {
          "classId": "EQC-PYT-QUADRATIC",
          "similarityLevel": "MATHEMATICAL_EQUIVALENCE",
          "description": "Класс пифагоровой эквивалентности для подобных равносторонних треугольников и их вписанных окружностей",
          "members": ["RT-BASE-02", "EQ-INV-01", "IC-INV-04", "IC-INV-05", "IC-INV-06"],
          "domain": "a > 0, b > 0, c > 0",
          "preconditions": [
            "S_x = k_S · x², k_S = √3/4 > 0",
            "r_x = k_r · x, k_r = √3/6 > 0",
            "L_x = k_L · x, k_L = π/√3 > 0",
            "C_x = k_C · x², k_C = π/12 > 0"
          ],
          "proofMethod": "REVERSIBLE_POSITIVE_CONSTANT_SCALING",
          "proofRef": "docs/MATHEMATICAL_VERIFICATION_REPORT.md#доказательство-1,5,6,7",
          "nonCausalityNote": "Внутри класса нет физической причинности; все пять равенств взаимно выводимы только при указанных предпосылках."
        }
      ]
    },
    "parameterDomain": {
      "mathematicalDomain": "a > 0, b > 0, (a, b) ∈ ℝ²",
      "degenerateBoundaries": [
        "a = 0 (вырождение треугольника и окружности на стороне a)",
        "b = 0 (вырождение треугольника и окружности на стороне b)",
        "a = b = 0 (точечное вырождение, деление на c = 0 и C_c = 0 не определено)"
      ],
      "nonDifferentiableExclusions": [
        "Граница a = 0 ∨ b = 0 (вне открытой области ℝ₊²)",
        "Операции с модулем/максимумом в валидаторах невязок (VER-01..VER-09)"
      ]
    },
    "scalingLaw": {
      "transformation": "(a, b) ↦ (λa, λb), λ > 0",
      "dimensionVsHomogeneityNote": "Степень однородности m характеризует отклик на гомотетию λ и не тождественна физической размерности (напр., k_fill = C/S имеет размерность L²/L² = 1 и m = 0).",
      "levels": [
        {
          "degree": 0,
          "label": "Scale-invariant ratios & angles",
          "multiplier": "1",
          "symbols": ["α", "β", "t=b/a", "r_x/x", "L_x/x", "C_x/S_x", "S_a/S_c", "C_a/C_c", "S_b/S_c", "C_b/C_c"]
        },
        {
          "degree": 1,
          "label": "Linear class (y = k·x)",
          "multiplier": "λ",
          "symbols": ["a", "b", "c", "h_a", "h_b", "h_c", "r_a", "r_b", "r_c", "L_a", "L_b", "L_c"]
        },
        {
          "degree": 2,
          "label": "Quadratic class (y = k·x²)",
          "multiplier": "λ²",
          "symbols": ["S_a", "S_b", "S_c", "C_a", "C_b", "C_c", "r_a²", "r_b²", "r_c²", "L_a²", "L_b²", "L_c²"]
        }
      ]
    },
    "invariants": [
      { "id": "IC-03", "inventoryId": "IC-INV-01", "expression": "r_a / a = r_b / b = r_c / c = √3 / 6", "kind": "RATIO_CONSTANCY", "runtimeValidatorId": "IC-03", "credibility": "DERIVED" },
      { "id": "IC-04", "inventoryId": "IC-INV-02", "expression": "L_a / a = L_b / b = L_c / c = π / √3", "kind": "RATIO_CONSTANCY", "runtimeValidatorId": "IC-04", "credibility": "DERIVED" },
      { "id": "IC-05", "inventoryId": "IC-INV-04", "expression": "r_c² = r_a² + r_b²", "kind": "EQUALITY", "runtimeValidatorId": "IC-05", "credibility": "DERIVED" },
      { "id": "IC-06", "inventoryId": "IC-INV-05", "expression": "L_c² = L_a² + L_b²", "kind": "EQUALITY", "runtimeValidatorId": "IC-06", "credibility": "DERIVED" },
      { "id": "IC-07", "inventoryId": "IC-INV-06", "expression": "C_c = C_a + C_b", "kind": "EQUALITY", "runtimeValidatorId": "IC-07", "credibility": "DERIVED" },
      { "id": "IC-08", "inventoryId": "IC-INV-06", "expression": "C_a / C_c = S_a / S_c = cos²α = a² / c²", "kind": "EQUALITY", "runtimeValidatorId": "IC-08", "credibility": "DERIVED" },
      { "id": "IC-09", "inventoryId": "IC-INV-06", "expression": "C_b / C_c = S_b / S_c = sin²α = b² / c²", "kind": "EQUALITY", "runtimeValidatorId": "IC-09", "credibility": "DERIVED" },
      { "id": "IC-NONADD-R", "inventoryId": "IC-INV-03", "expression": "r_a + r_b > r_c", "kind": "STRICT_INEQUALITY", "credibility": "DERIVED" },
      { "id": "IC-NONADD-L", "inventoryId": "IC-INV-03", "expression": "L_a + L_b > L_c", "kind": "STRICT_INEQUALITY", "credibility": "DERIVED" }
    ],
    "derivatives": [
      {
        "dependent": "r_c",
        "withRespectTo": "a",
        "firstPartialExact": "(√3 / 6) * (a / c)",
        "secondPartialExact": "(√3 / 6) * (b² / c³)",
        "elasticityExact": "a² / c² = cos²α",
        "applicabilityCondition": "a > 0, b > 0"
      },
      {
        "dependent": "L_c",
        "withRespectTo": "a",
        "firstPartialExact": "(π / √3) * (a / c)",
        "secondPartialExact": "(π / √3) * (b² / c³)",
        "elasticityExact": "a² / c² = cos²α",
        "applicabilityCondition": "a > 0, b > 0"
      },
      {
        "dependent": "C_a",
        "withRespectTo": "a",
        "firstPartialExact": "(π / 6) * a",
        "secondPartialExact": "π / 6",
        "elasticityExact": "2",
        "applicabilityCondition": "a > 0, b > 0"
      },
      {
        "dependent": "C_c",
        "withRespectTo": "a",
        "firstPartialExact": "(π / 6) * a",
        "secondPartialExact": "π / 6",
        "elasticityExact": "2 * (a² / c²) = 2 cos²α",
        "applicabilityCondition": "a > 0, b > 0"
      }
    ],
    "proof": {
      "proofId": "PRF-PYT-IC-001",
      "status": "DERIVED",
      "premises": [
        "Невырожденный прямоугольный треугольник на евклидовой плоскости с катетами a > 0, b > 0 и гипотенузой c > 0.",
        "Теорема Пифагора: a² + b² = c² (RT-BASE-02 / PTH-001).",
        "На сторонах a, b, c построены равносторонние треугольники с вписанными в них окружностями."
      ],
      "definitions": [
        "Для равностороннего треугольника со стороной s > 0: h = (√3/2)s, S = (√3/4)s², P = 3s.",
        "Вписанный радиус r = 2S / P; длина окружности L = 2πr; площадь круга C = πr²."
      ],
      "steps": [
        "r(s) = 2·((√3/4)s²) / (3s) = (√3/6)s = k_r·s.",
        "L(s) = 2π·(√3/6)s = (π/√3)s = k_L·s.",
        "C(s) = π·((√3/6)s)² = (π/12)s² = k_C·s² = (π/(3√3))·S(s).",
        "r_a² + r_b² = k_r²(a² + b²) = k_r² c² = r_c².",
        "L_a² + L_b² = k_L²(a² + b²) = k_L² c² = L_c².",
        "C_a + C_b = k_C(a² + b²) = k_C c² = C_c.",
        "(a+b)² = c² + 2ab > c² ⇒ a + b > c ⇒ r_a + r_b > r_c и L_a + L_b > L_c."
      ],
      "conclusion": "Линейные величины r_x, L_x (m=1) пропорциональны сторонам, строго субаддитивны (L_a+L_b>L_c) и переносят теорему Пифагора через квадраты; квадратичные площади C_x (m=2) удовлетворяют прямому аддитивному равенству C_c = C_a + C_b.",
      "applicabilityDomain": "Евклидова плоскость ℝ², открытый квадрант a > 0, b > 0.",
      "failureModes": [
        "Прямой угол нарушен (γ ≠ 90°): требуется теорема косинусов C_c = C_a + C_b - 2√(C_a C_b) cos γ.",
        "Вырождение a = 0 или b = 0: теряется строгость неравенств и делимость на C_c при a = b = 0.",
        "Неевклидова геометрия: нарушаются a² + b² = c² и r = (√3/6)s."
      ],
      "externalDocRef": "docs/MATHEMATICAL_VERIFICATION_REPORT.md"
    }
  },
  "geometricMechanism": {
    "canonicalSystem": {
      "baseContractId": "PYTHAGORAS_FOUR_CIRCLES_OAB_V1",
      "extensionContractIds": [
        "CANONICAL_EQUILATERAL_EXTENSION_V1",
        "INSCRIBED_CIRCLES_PROPORTIONALITY_V1"
      ],
      "bridgeContractIds": ["CANONICAL_OPPOSITE_SIDE_V1"]
    },
    "coordinateConvention": {
      "originAnchor": "O = (0, 0) — вершина прямого угла",
      "axisAssignments": {
        "a": "вертикальный катет OA на положительной полуоси +Oy",
        "b": "горизонтальный катет OB на положительной полуоси +Ox",
        "c": "гипотенуза AB в первом квадранте"
      },
      "angleConvention": {
        "α": "∠OAB при вершине A (прилежащий катет OA = a, противолежащий OB = b)",
        "β": "∠OBA при вершине B (прилежащий катет OB = b, противолежащий OA = a)"
      },
      "formulaRefIds": ["RT-BASE-01", "RT-DER-01", "RT-DER-02"]
    },
    "degreesOfFreedom": [
      { "handleId": "vertex_A", "mappedSymbol": "a", "motionManifold": "open ray {(0, y) : y > 0}" },
      { "handleId": "vertex_B", "mappedSymbol": "b", "motionManifold": "open ray {(x, 0) : x > 0}" }
    ],
    "vertexConstraints": {
      "geometricConstraints": [
        "O закреплена в (0, 0)",
        "A.x = 0, A.y > 0",
        "B.y = 0, B.x > 0"
      ],
      "runtimeInputBounds": {
        "a": [0.000001, 1000000],
        "b": [0.000001, 1000000]
      },
      "validationFormulaRefId": "VER-10"
    },
    "halfPlaneConstraints": [
      { "objectId": "T_a, K_a", "regionLabel": "Quadrant II exterior (strict x < 0)", "formulaRefId": "EQ-INV-03", "runtimeValidatorId": "exterior_non_overlapping" },
      { "objectId": "T_b, K_b", "regionLabel": "Quadrant IV exterior (strict y < 0)", "formulaRefId": "EQ-INV-03", "runtimeValidatorId": "exterior_non_overlapping" },
      { "objectId": "T_c, K_c", "regionLabel": "Quadrant I exterior beyond AB", "formulaRefId": "EQ-INV-03", "runtimeValidatorId": "exterior_non_overlapping" }
    ],
    "constructionOperations": [
      { "step": 1, "operation": "Размещение O, A, B в каноне OAB", "formulaRefIds": ["RT-BASE-01"] },
      { "step": 2, "operation": "Середина базовой стороны и единичная внешняя нормаль от противоположной вершины", "formulaRefIds": ["EQ-CON-01", "EQ-CON-02"] },
      { "step": 3, "operation": "Построение внешних вершин E_a, E_b, E_c и центроидов G_a, G_b, G_c", "formulaRefIds": ["EQ-CON-03", "EQ-CON-04", "EQ-CON-05"] },
      { "step": 4, "operation": "Построение инцентров I_a, I_b, I_c (взвешенное среднее длин сторон — пересечение биссектрис)", "formulaRefIds": ["IC-CON-01"] },
      { "step": 5, "operation": "Ортогональные проекции на 3 стороны (точки касания) и радиус как среднее 3 перпендикуляров", "formulaRefIds": ["IC-CON-02", "IC-CON-03"] }
    ],
    "transformationRules": [
      { "ruleId": "DYN-01", "description": "Гомотетия (a, b) ↦ (λa, λb): линейные объекты и координаты" },
      { "ruleId": "DYN-02", "description": "Гомотетия (a, b) ↦ (λa, λb): площади" },
      { "ruleId": "DYN-03", "description": "Гомотетия (a, b) ↦ (λa, λb): инвариантность углов и долей" },
      { "ruleId": "DYN-04", "description": "Инволюция обмена катетов (a, b) ↦ (b, a) (отражение относительно y = x)" },
      { "ruleId": "DYN-05", "description": "Интерактивный пересчёт b по выбранному углу α" },
      { "ruleId": "DYN-06", "description": "Двусторонний адаптер OAB_V1 ↔ OPPOSITE_SIDE_V1" }
    ],
    "geometricDependencies": [
      { "relation": "T_a инцидентен OA, T_b инцидентен OB, T_c инцидентен AB", "runtimeValidatorId": "boundary_side_incidence" },
      { "relation": "K_a ⊂ T_a, K_b ⊂ T_b, K_c ⊂ T_c с касанием всех 3 сторон строго внутри отрезков", "runtimeValidatorId": "IC-02" }
    ]
  },
  "verification": {
    "mathematicalStatus": "CONFIRMED",
    "numericalStatus": "CONFIRMED",
    "visualAuditStatus": "CONFIRMED",
    "browserE2EStatus": "NOT_RUN",
    "automatedTestRefs": [
      "src/tests/inscribedCircles.test.ts",
      "src/tests/equilateralGoldenSimulation.test.ts",
      "src/tests/legSwapSymmetry.test.ts",
      "src/tests/canonicalAdapterAndValidation.test.ts"
    ],
    "runtimeValidatorTolerance": 1e-10,
    "goldenTestToleranceNote": "Runtime-валидаторы по умолчанию используют 1e-10; модульные тесты проверяют отдельные эталоны с допуском 1e-12..1e-14. Наблюдаемые невязки на 20-точечном sweep ≤ 7.42e-16.",
    "experimentRecordRefs": ["EXP-PYT-IC-2026-001"]
  },
  "limitations": [
    "umfp-core 0.1.x классифицирует cos/sin как UNKNOWN и чувствителен к имени символа площади (C vs S).",
    "В IEEE-754 float64 при экстремальных отношениях катетов (a/b ≳ 1e8) происходит поглощение младшего слагаемого в a² + b².",
    "Интерактивный браузерный E2E не выполнялся из-за отсутствия headless-браузера в среде."
  ]
}
```

---

## 6. Эталонный JSON-пример C1: `COEF-KR` (`UMFP-COEF-0.1.1`)

Обратите внимание: `exactExpression` и `baseConstants` **не** дублируются — они читаются из `FormulaPassport` по `UMFP.STR.ALG.9CC8F3`.

```json
{
  "schemaVersion": "UMFP-COEF-0.1.1",
  "coefficientId": "COEF-KR",
  "inventoryId": "IC-COEF-01",
  "coefficientName": "Equilateral triangle inradius-to-side linear proportionality coefficient",
  "symbol": "k_r",
  "formulaPassportRef": {
    "mappingRefId": "F-COEF-03",
    "umfpStructuralId": "UMFP.STR.ALG.9CC8F3",
    "umfpSchemaId": "UMFP.SCH.ALG.94E1CD",
    "umfpVersion": "0.1.x"
  },
  "mathematicalRole": "LINEAR_PROPORTIONALITY",
  "dimension": {
    "reduced": "1",
    "ratioForm": "L/L"
  },
  "homogeneityDegree": {
    "selfDegree": 0,
    "targetFunctionDegreeInSide": 1,
    "targetFunctionDegreeInDirectArg": 1
  },
  "normalizedRelation": {
    "numerator": "r",
    "denominator": "s",
    "expressionForm": "r / s",
    "domainCondition": "s > 0, equilateral triangle"
  },
  "usedInRelations": ["DRP-PYT-IC-001", "DR-07", "DR-08"],
  "numericValue": 0.2886751345948129,
  "relatedCoefficients": [
    { "targetCoefficientId": "COEF-KH", "exactIdentity": "k_r = k_h / 3", "proofBasis": "Центроид/инцентр делит высоту 2:1 от вершины" },
    { "targetCoefficientId": "COEF-KS", "exactIdentity": "k_r = (2 / 3) * k_S", "proofBasis": "r = 2S / (3s) = (2/3)(S/s²)·s" },
    { "targetCoefficientId": "COEF-KL", "exactIdentity": "k_L = 2 * π * k_r", "proofBasis": "L = 2πr" },
    { "targetCoefficientId": "COEF-KC", "exactIdentity": "k_C = π * k_r^2", "proofBasis": "C = πr²" },
    { "targetCoefficientId": "COEF-KFILL", "exactIdentity": "k_fill = (2 * π / 3) * k_r", "proofBasis": "k_fill = k_L / 3 = (2π/3)k_r" }
  ],
  "derivation": {
    "fromDefinitions": ["r = 2S / P", "S = (√3/4)s²", "P = 3s"],
    "summary": "r(s) = 2·((√3/4)s²)/(3s) = (√3/6)s ⇒ r/s = √3/6",
    "proofRef": "docs/MATHEMATICAL_VERIFICATION_REPORT.md#доказательство-2"
  },
  "verification": {
    "credibility": "DERIVED",
    "testRefs": ["src/tests/inscribedCircles.test.ts (IC-03)"]
  }
}
```

---

## 7. Эталонный JSON-пример E3: `EXP-PYT-IC-2026-001` (`UMFP-EXP-0.1.1`)

Все невязки воспроизведены напрямую на `calculateCanonicalEquilateralPythagoras` и `calculateInscribedCirclesModel` в `IEEE-754 binary64`; `tolerance` приведён к фактическому значению runtime-валидаторов (`1e-10`).

```json
{
  "schemaVersion": "UMFP-EXP-0.1.1",
  "experimentId": "EXP-PYT-IC-2026-001",
  "title": "Leg-A stretching transition (4, 3) -> (6, 3) preserving all inscribed-circle invariants",
  "relationPassportRef": "DRP-PYT-IC-001",
  "proofReplacementAllowed": false,
  "epistemicStatus": "COMPUTATIONALLY_CONFIRMED",
  "executedAt": "2026-12-05T08:00:00Z",
  "sourceLab": {
    "project": "Pythagoras — Equilateral Triangles",
    "canonContract": "PYTHAGORAS_FOUR_CIRCLES_OAB_V1",
    "extensionContracts": [
      "CANONICAL_EQUILATERAL_EXTENSION_V1",
      "INSCRIBED_CIRCLES_PROPORTIONALITY_V1"
    ],
    "runtimeArithmetic": "IEEE-754-binary64"
  },
  "scenarioType": "PARAMETER_TRANSITION",
  "initialState": { "a": 4, "b": 3 },
  "finalState": { "a": 6, "b": 3 },
  "observedValues": {
    "initial": {
      "c": 5.0,
      "alphaDeg": 36.869898,
      "S_a": 6.928203,
      "S_b": 3.897114,
      "S_c": 10.825318,
      "r_a": 1.154701,
      "r_b": 0.866025,
      "r_c": 1.443376,
      "L_a": 7.255197,
      "L_b": 5.441398,
      "L_c": 9.068997,
      "C_a": 4.188790,
      "C_b": 2.356194,
      "C_c": 6.544985,
      "shareA": 0.640000,
      "shareB": 0.360000
    },
    "final": {
      "c": 6.708204,
      "alphaDeg": 26.565051,
      "S_a": 15.588457,
      "S_b": 3.897114,
      "S_c": 19.485572,
      "r_a": 1.732051,
      "r_b": 0.866025,
      "r_c": 1.936492,
      "L_a": 10.882796,
      "L_b": 5.441398,
      "L_c": 12.167336,
      "C_a": 9.424778,
      "C_b": 2.356194,
      "C_c": 11.780972,
      "shareA": 0.800000,
      "shareB": 0.200000
    },
    "deltas": {
      "a": 2.0,
      "b": 0.0,
      "c": 1.708204,
      "C_a": 5.235988,
      "C_b": 0.0,
      "C_c": 5.235988,
      "shareA": 0.160000,
      "shareB": -0.160000
    },
    "ratios": {
      "a_final_over_initial": 1.5,
      "r_a_final_over_initial": 1.5,
      "L_a_final_over_initial": 1.5,
      "S_a_final_over_initial": 2.25,
      "C_a_final_over_initial": 2.25
    }
  },
  "invariantResiduals": [
    {
      "invariantId": "EQ-INV-01",
      "residualType": "RELATIVE",
      "initialValue": 1.6409281590473082e-16,
      "finalValue": 0.0,
      "tolerance": 1e-10,
      "toleranceSource": "RUNTIME_VALIDATOR_DEFAULT",
      "passed": true
    },
    {
      "invariantId": "IC-05",
      "residualType": "RELATIVE",
      "initialValue": 2.1316282072803e-16,
      "finalValue": 2.3684757858669996e-16,
      "tolerance": 1e-10,
      "toleranceSource": "RUNTIME_VALIDATOR_DEFAULT",
      "passed": true
    },
    {
      "invariantId": "IC-06",
      "residualType": "RELATIVE",
      "initialValue": 5.183498233128828e-16,
      "finalValue": 1.9198141604180845e-16,
      "tolerance": 1e-10,
      "toleranceSource": "RUNTIME_VALIDATOR_DEFAULT",
      "passed": true
    },
    {
      "invariantId": "IC-07",
      "residualType": "RELATIVE",
      "initialValue": 2.7140733281822e-16,
      "finalValue": 1.5078185156567777e-16,
      "tolerance": 1e-10,
      "toleranceSource": "RUNTIME_VALIDATOR_DEFAULT",
      "passed": true
    }
  ],
  "nonAdditivityCheck": [
    {
      "expression": "r_a + r_b - r_c",
      "initialExcess": 0.5773502691896257,
      "finalExcess": 0.6615845382496073,
      "strictlyPositive": true
    },
    {
      "expression": "L_a + L_b - L_c",
      "initialExcess": 3.627598728468435,
      "finalExcess": 4.156858250187122,
      "strictlyPositive": true
    }
  ],
  "reproducibility": {
    "scriptOrSuite": "calculateCanonicalEquilateralPythagoras + calculateInscribedCirclesModel (IEEE-754 float64)",
    "deterministic": true,
    "notes": "Точное ΔC_c = ΔC_a = (π/12)(6² - 4²) = 5π/3 ≈ 5.235988, поскольку b=3 фиксирован и ΔC_b = 0."
  }
}
```

---

## 8. Правила валидации паспортов `DRP v0.1.1` *(для будущего валидатора)*

1. **Строгость доменов:** `domain` допускает только `ALGEBRA` и `GEOMETRY` (`UNKNOWN` допустим *только* в `engineReportedDomain`).
2. **Подлинность ссылок E1:** каждый ненулевой `umfpStructuralId` / `umfpSchemaId` должен воспроизводиться функцией `generatePassport(expr, { numberDomain: 'REAL' })` указанной `umfpVersion` (`parseStatus === "parsed"`, `validationErrors.length === 0`).
3. **Изоляция `mathematicalLaw`:** удаление опционального `geometricMechanism` не нарушает валидность E2; внутри `mathematicalLaw` запрещены ссылки на конкретные оси, каноны координат, UI-ограничения и `VIS-*`.
4. **Отсутствие дублирования E1 в C1/E2:** `CoefficientPassport` обязан ссылаться на `FormulaPassport` через `formulaPassportRef` и не должен хранить независимые первичные копии `exactExpression` и `baseConstants`.
5. **Отсутствие дублирования формул в `GeometricMechanism`:** операционный слой ссылается на `formulaRefIds` (`RT-BASE-*`, `EQ-CON-*`, `IC-CON-*`, `DYN-*`), а не переписывает алгебраические законы.
6. **Ацикличность вычислительного подграфа:** рёбра `COMPUTATIONAL` образуют строгий DAG; циклы допустимы только как `LOGICAL_EQUIVALENCE` внутри `EquivalenceClassSpec`.
7. **Запрет подмены эквивалентности изоморфизмом:** любая запись с `similarityLevel === 'MATHEMATICAL_EQUIVALENCE'` обязана иметь непустые `domain`, `preconditions`, `proofMethod`, `proofRef`. Совпадение `UMFP.SCH.*` без доказательства классифицируется максимум как `STRUCTURAL_ISOMORPHISM`.
8. **Разделение доказательств и экспериментов:** `ExperimentRecord.proofReplacementAllowed` всегда равен `false`; паспорт E2 со статусом `VERIFIED` или `DERIVED` обязан содержать полный 5-компонентный `proof`.
9. **Запрет ложной линейной аддитивности:** для линейного класса $y_x = k x$ ($k>0$, $m=1$) на сторонах невырожденного прямоугольного треугольника запрещено декларировать $y_c = y_a + y_b$; фиксируются $y_a + y_b > y_c$ и $y_c^2 = y_a^2 + y_b^2$.
10. **Отделение `UNIT_CONVERSION`:** коэффициенты класса `UNIT_CONVERSION` (`EQ-COEF-01`: `RAD2DEG`) не включаются в геометрический реестр `CoefficientPassport`.
