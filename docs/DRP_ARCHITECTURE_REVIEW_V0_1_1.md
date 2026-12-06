# Архитектурный обзор и журнал коррекций RFC `DRP v0.1.1`

**Проект:** `Pythagoras — Equilateral Triangles + Inscribed Circles`  
**Версия редакции:** `v0.1.0 → v0.1.1` *(только документальная архитектура; программная реализация не начата)*  
**Проверенные источники:** все 7 документов в `docs/` (`MATHEMATICAL_MODEL.md`, `MATHEMATICAL_FORMULA_INVENTORY.md`, `DYNAMIC_RELATIONS_CATALOG.md`, `MATHEMATICAL_DEPENDENCY_GRAPH.md`, `UMFP_FORMULA_PASSPORT_MAPPING.md`, `DYNAMIC_RELATION_PASSPORT_SPEC.md`, `MATHEMATICAL_VERIFICATION_REPORT.md`) + read-only сверка допусков и инвариантов с `src/canonical/` и `src/tests/`.

---

## 1. Исходные архитектурные проблемы и противоречия, выявленные при аудите

### 1.1. Концептуальные проблемы (из ревью `v0.1.0`)
1. **Несогласованность учёта коэффициентов (`7` vs `6`):** в `MATHEMATICAL_FORMULA_INVENTORY.md` категория `E` содержала **7** записей (включая `EQ-COEF-01`: `RAD2DEG = 180/π`), тогда как `DYNAMIC_RELATIONS_CATALOG.md` и `CoefficientPassport` содержали **6** без пояснения причины расхождения.
2. **Незавершённая двухслойность контракта DRP:** в тексте `v0.1.0` декларировались два слоя (`mathematicalLaw` и `geometricMechanism`), но в TypeScript-контракте 10 полей математического слоя лежали прямо в корне `DynamicRelationPassport`. Кроме того, внутри математических описаний присутствовали ссылки на оси (`+Oy`, `+Ox`, `O=(0,0)`) и UI-диапазон `runtimeUiBounds: [1e-6, 1e6]`.
3. **Пересечение ответственности `FormulaPassport` и `CoefficientPassport`:** черновик C1 в `v0.1.0` повторно хранил `exactExpression` и `baseConstants`, дублируя поля `FormulaPassport` (`umfp-core 0.1.x`).
4. **Недостаточная строгость границ изоморфизма:** 5 кластеров `structuralSchemaId` были описаны одной таблицей без формального разделения `SYMBOLIC_SIMILARITY`, `STRUCTURAL_ISOMORPHISM` и `MATHEMATICAL_EQUIVALENCE` (и без разграничения «изолированная формула» vs «связанная система с предпосылками»).
5. **Неявное разграничение размерности и однородности:** термин `unitDimension` и порядок по $s$ не имели явного правила, отличающего физико-геометрическую размерность (`L`, `L²`, `1`, `deg/rad`) от математической степени однородности $m$.

### 1.2. Фактические междокументные расхождения, обнаруженные при сплошной сверке 7 файлов
1. **Смещённые `localId` в JSON-примере `DRP-PYT-IC-001` (`v0.1.0`):**
   - `c = √(a²+b²)` был помечен `EQ-BASE-02` вместо **`RT-BASE-03`**;
   - `S = (√3/4)s²` был помечен `EQ-DER-02` вместо **`EQ-BASE-02`**;
   - `r_a²+r_b²=r_c²` был помечен `IC-INV-03` вместо **`IC-INV-04`**;
   - `L_a²+L_b²=L_c²` был помечен `IC-INV-04` вместо **`IC-INV-05`**;
   - `C_a+C_b=C_c` был помечен `IC-INV-05` вместо **`IC-INV-06`**;
   - `L_a+L_b>L_c` был помечен `IC-CON-02` (ортогональная проекция!) вместо **`IC-INV-03`**.  
   *(Все 6 исправлены в `DYNAMIC_RELATION_PASSPORT_SPEC.md` `v0.1.1`.)*
2. **Пропущенные `umfpSchemaId: null` в `DRP-PYT-IC-001` (`v0.1.0`):** для 7 формул (`F-BASE-02`, `F-EQ-02`, `F-IC-01`, `F-IC-04`, `F-IC-05`, `F-IC-07`, `F-TRIG-01`) стоял `null`, хотя в `UMFP_FORMULA_PASSPORT_MAPPING.md` уже были воспроизведены точные хэши `UMFP.SCH.*`. *(Заполнены в `v0.1.1`.)*
3. **Отсутствующие `finalValue` и неверный `tolerance` в `EXP-PYT-IC-2026-001` (`v0.1.0`):** у `IC-05` и `IC-06` не было невязки для конечного состояния `(6, 3)`, а `tolerance` был указан как `1e-12`, хотя фактический default в `canonicalValidators.ts:37` и `inscribedCirclesModel.ts:502` равен **`1e-10`** (`1e-12` используется в `equilateralGoldenSimulation.test.ts:14` для части эталонных утверждений). *(Воспроизведено и исправлено в `v0.1.1`.)*
4. **Трёхсистемные ID коэффициентов без явной таблицы соответствия:** `EQ-COEF-02..03`/`IC-COEF-01..04` (`Inventory`) vs `COEF-KH..KFILL` (`Catalog`/`DRP`) vs `F-COEF-01..06` (`UMFP Mapping`). *(Добавлена сквозная таблица соответствий; ни один ID не удалён.)*
5. **Устаревший заголовок в `docs/MATHEMATICAL_MODEL.md` §6 (зафиксировано, сам исходный файл не менялся):** указано «Eight Runtime Invariants» и допуск `10^{-12}`, тогда как в `src/canonical/canonicalValidators.ts` фактически **9** инвариантов (пропущен `boundary_side_incidence`, добавленный при более раннем аудите) и допуск по умолчанию `1e-10`. *(Рекомендуется синхронизировать отдельным микро-патчем при обновлении базовой документации.)*

---

## 2. Принятые архитектурные решения

1. **Разделение категории `E` на `E1` (6 геом.) и `E2` (1 перевод ед.):**
   - `EQ-COEF-01` (`RAD2DEG = 180/π`) сохранён в `MATHEMATICAL_FORMULA_INVENTORY.md` под тем же ID, классифицирован как `UNIT_CONVERSION` (`deg/rad`) и **явно исключён** из `CoefficientPassport`.
   - Сводная статистика согласована во всех документах: **62** формулы модели/верификации (вкл. `7` категории E = `6 E1 + 1 E2`) + **12** формул SVG/UI (`VIS-01`..`VIS-12`).
2. **Структурное разделение `DynamicRelationPassport` на `mathematicalLaw` и `geometricMechanism?`:**
   - `mathematicalLaw` полностью очищен от координат, осей `+Ox/+Oy`, `O=(0,0)` и UI-ограничений `[1e-6, 1e6]`.
   - `geometricMechanism` структурирован по 8 обязательным блокам (`canonicalSystem`, `coordinateConvention`, `degreesOfFreedom`, `vertexConstraints`, `halfPlaneConstraints`, `constructionOperations`, `transformationRules`, `geometricDependencies`) и ссылается на формулы только по ID, без их переписывания.
   - Введено явное различие между **математической** (`~_math`) и **операционной** (`~_op`) эквивалентностью паспортов.
3. **Разделение ответственности `FormulaPassport` vs `CoefficientPassport`:**
   - `exactExpression` и `baseConstants` **делегированы** в `FormulaPassport` (ссылка `formulaPassportRef.umfpStructuralId`).
   - В `CoefficientPassport` выделены 8 минимально обязательных полей (включая `mathematicalRole`, `dimension`, пару `homogeneityDegree`, `normalizedRelation`, `usedInRelations`) и 4 опциональных аналитических поля (`numericValue`, `relatedCoefficients`, `derivation`, `verification`).
4. **Классификация `k_fill = π/(3√3)` как `OTHER` с подролью `AREA_RATIO`:**
   - Внутри базового 4-элементного enum `{LINEAR_PROPORTIONALITY, AREA_PROPORTIONALITY, UNIT_CONVERSION, OTHER}` `k_fill` не форсирован ни в `LINEAR_PROPORTIONALITY`, ни в `AREA_PROPORTIONALITY`, поскольку выражает отношение *двух площадей* $C/S$ (`L²/L²`, порядок `0` по $s$ и `1` по $S$).
5. **Подтверждено дополнительное межкоэффициентное тождество $k_{\text{fill}} = k_L / 3$:**
   - Выведено из $\frac{C}{S} = \frac{\frac{1}{2}Lr}{\frac{1}{2}\cdot 3sr} = \frac{L}{3s} = \frac{k_L}{3} = \frac{\pi}{3\sqrt{3}}$.
6. **Трёхуровневая шкала сходства (`SYMBOLIC_SIMILARITY` / `STRUCTURAL_ISOMORPHISM` / `MATHEMATICAL_EQUIVALENCE` + `UNVERIFIED`):**
   - Для всех 5 кластеров `UMFP.SCH.*` раздельно зафиксированы статус *изолированно* (`STRUCTURAL_ISOMORPHISM`) и статус *в связанной системе стенда* (`MATHEMATICAL_EQUIVALENCE` при явных $D, \Gamma$, методе и ссылке на доказательство).
   - Добавлены контрпримеры: ложное `L_a + L_b = L_c` (та же схема `.52CEB5`) и конфликт символа `S` (площадь треугольника vs площадь круга в `.36A454`).
7. **Сохранность `MATHEMATICAL_VERIFICATION_REPORT.md`:**
   - Все 10 формальных 5-компонентных доказательств проверены; математических ошибок не обнаружено. В соответствии с ограничением RFC документ **не переписывался**.

---

## 3. Отклонённые решения

| Рассмотренный вариант | Почему отклонён |
| :--- | :--- |
| Включить `RAD2DEG = 180/π` в `CoefficientPassport` | Смешивает перевод угловых шкал (`deg/rad`) с безразмерными инвариантами подобия фигур. |
| Отнести `k_fill` к `AREA_PROPORTIONALITY` | Смешивает форм-факторы $S/s^2, C/s^2$ (порядок 2 по $s$) с отношением двух площадей $C/S$ (порядок 0 по $s$). |
| Отнести `k_fill` к `LINEAR_PROPORTIONALITY` | Хотя $C(S) = k_{\text{fill}} S$ линейна по $S$, её аргумент — площадь (`L²`), а не сторона (`L`); это исказит линейный класс `y = k·x`. |
| Хранить `exactExpression` и `baseConstants` повторно в `CoefficientPassport` | Нарушает единый источник истины с `FormulaPassport` (`umfp-core 0.1.x`), создавая риск рассинхронизации. |
| Объединить ID `Inventory` (`IC-COEF-*`), `DRP` (`COEF-*`) и `UMFP` (`F-COEF-*`) удалением старых | Нарушило бы правило сохранения существующих идентификаторов; вместо этого добавлена сквозная таблица соответствий. |
| Автоматически считать совпадение `UMFP.SCH.*` эквивалентностью | Ложно объединяет истинные и опровергнутые формулы (напр., `S_a+S_b=S_c` и ложное `L_a+L_b=L_c` имеют общую схему `.52CEB5`). |
| Начать реализацию JSON Schema / валидатора / экспорта уже сейчас | Запрещено рамками документального этапа до отдельного согласования архитектуры. |

---

## 4. Сводка изменений контрактов (`v0.1.0 → v0.1.1`)

- `schemaVersion`: `DRP-0.1.0` → **`DRP-0.1.1`**, `UMFP-COEF-0.1.0` → **`UMFP-COEF-0.1.1`**, `UMFP-EXP-0.1.0` → **`UMFP-EXP-0.1.1`**.
- `DynamicRelationPassport`: введён обязательный вложенный объект `mathematicalLaw: MathematicalLaw`; `geometricMechanism?: GeometricMechanism` пересобран в 8 структурированных полей.
- `ParameterDomainSpec`: поле `runtimeUiBounds` перенесено в `geometricMechanism.vertexConstraints.runtimeInputBounds`.
- `FormulaPassportRef`: `localId` → `inventoryId` + `mappingRefId?`; `expression` / `constantRefs` заменены на справочный `expressionPreview?` (источник истины — `FormulaPassport`).
- `CoefficientPassport`: добавлен обязательный `formulaPassportRef`; `dimension` разложен на `{ reduced, ratioForm }`; `homogeneityDegree` разложен на `{ selfDegree, targetFunctionDegreeInSide, targetFunctionDegreeInDirectArg }`; удалены дублирующие первичные `exactExpression` и `baseConstants`.
- `EquivalenceClassSpec`: добавлены обязательные `similarityLevel`, `domain`, `preconditions`, `proofMethod`, `proofRef`.
- `ExperimentRecord`: добавлено поле `toleranceSource: 'RUNTIME_VALIDATOR_DEFAULT' | 'GOLDEN_TEST_ASSERTION'`.

---

## 5. Классификация всех 7 записей категории `E`

| Inventory ID | DRP ID | UMFP Map ID | Символ | Точное выражение | `mathematicalRole` | Подроль | Размерность | В `CoefficientPassport`? |
| :--- | :--- | :--- | :---: | :---: | :--- | :---: | :---: | :---: |
| `EQ-COEF-01` | — | — *(`UNVERIFIED`)* | `RAD2DEG` | $180 / \pi$ | `UNIT_CONVERSION` | — | `deg / rad` | **Нет** |
| `EQ-COEF-02` | `COEF-KH` | `F-COEF-01` | $k_h$ | $\sqrt{3} / 2$ | `LINEAR_PROPORTIONALITY` | — | `1` (`L/L`) | **Да** |
| `EQ-COEF-03` | `COEF-KS` | `F-COEF-02` | $k_S$ | $\sqrt{3} / 4$ | `AREA_PROPORTIONALITY` | — | `1` (`L²/L²`) | **Да** |
| `IC-COEF-01` | `COEF-KR` | `F-COEF-03` | $k_r$ | $\sqrt{3} / 6$ | `LINEAR_PROPORTIONALITY` | — | `1` (`L/L`) | **Да** |
| `IC-COEF-02` | `COEF-KL` | `F-COEF-04` | $k_L$ | $\pi / \sqrt{3}$ | `LINEAR_PROPORTIONALITY` | — | `1` (`L/L`) | **Да** |
| `IC-COEF-03` | `COEF-KC` | `F-COEF-05` | $k_C$ | $\pi / 12$ | `AREA_PROPORTIONALITY` | — | `1` (`L²/L²`) | **Да** |
| `IC-COEF-04` | `COEF-KFILL` | `F-COEF-06` | $k_{\text{fill}}$ | $\pi / (3\sqrt{3})$ | `OTHER` | `AREA_RATIO` | `1` (`L²/L²`) | **Да** |

---

## 6. Сводка правил математической эквивалентности

1. `SYMBOLIC_SIMILARITY` $\not\Rightarrow$ `STRUCTURAL_ISOMORPHISM` $\not\Rightarrow$ `MATHEMATICAL_EQUIVALENCE`.
2. Совпадение `UMFP.SCH.*` без доказательства и предпосылок может давать максимум `STRUCTURAL_ISOMORPHISM`.
3. `MATHEMATICAL_EQUIVALENCE` допустима только при явных `(domain, preconditions, proofMethod, proofRef)`.
4. `MATHEMATICAL_EQUIVALENCE` — симметричное отношение (не причинность); `COMPUTATIONAL` — ориентированный ациклический поток (DAG).
5. При недостатке сведений или отсутствии запуска `generatePassport()` ставится `UNVERIFIED`.
6. Смена `GeometricMechanism` (напр., адаптер `OAB_V1 ↔ OPPOSITE_SIDE_V1`) может нарушать *операционную* эквивалентность, не нарушая *математической*.

---

## 7. Открытые вопросы (для согласования перед реализацией)

1. **Расширение `CoefficientRole` в `v0.2`:** стоит ли повысить подроль `AREA_RATIO` (для `k_fill = C/S`) до полноценного значения базового enum, а в перспективе — добавить `VOLUME_PROPORTIONALITY` / `VOLUME_RATIO`?
2. **Критерий включения простых целых множителей:** заслуживают ли `CoefficientPassport` тривиальные множители вроде `3` в $P_{\text{eq}} = 3s$, `2` в $d = 2r$ и `2π` в $L = 2\pi r$, или в каталог включаются только нетривиальные форм-факторы конкретных фигур (порог «что считать коэффициентом, а что параметром формулы»)?
3. **Паспортизация строгих неравенств (`IC-INV-03`):** оставлять `umfpStructuralId: null` в `DRP` или планировать поддержку операторов `<, >, ≤, ≥` в будущей версии `umfp-core`?
4. **Домен `cos/sin` и символ `C` vs `S` в `umfp-core`:** передавать ли `ParseContext.domainHint = 'GEOMETRY'` при будущей автоматической валидации или сохранять «чистый» запуск без hint и фиксировать семантический домен только в `DRP`?
5. **Унификация трёх пространств ID (`IC-COEF-*` / `COEF-*` / `F-COEF-*`):** оставить разделение по документам с таблицей соответствий или ввести единый канонический префикс при переходе к JSON-каталогу?
6. **Хэш `PTH-003` (`A = (π/4)s²`) и `EQ-COEF-01` (`RAD2DEG = 180/π`):** оба выражения сейчас помечены `UNVERIFIED` в `UMFP_FORMULA_PASSPORT_MAPPING.md`, т.к. не входили в исходный прогон 34 формул.
7. **Синхронизация `docs/MATHEMATICAL_MODEL.md` §6:** нужно ли обновить «Eight Runtime Invariants» → «Nine» и `10^{-12}` → `10^{-10}` (с указанием `boundary_side_incidence`)?
8. **Формальная проверка новизны `GEO-PYT-003`:** окончательно утвердить, вносится ли `GEO-PYT-003` как отдельная карточка в `insight-bank/geometry/pythagorean-family/` или как расширение `GEO-PYT-002`.

---

## 8. Риски будущей реализации

1. **Дрейф хэшей `umfp-core`:** при обновлении канонизатора `umfp-core` (напр. `0.1.x → 0.2.0`) все сохранённые `UMFP.STR.*` / `UMFP.SCH.*` потребуют перегенерации CI-скриптом.
2. **Случайная «протечка» канона в `mathematicalLaw`:** автоматический JSON Schema валидатор проверяет структуру, но не семантику текста; потребуется правило ревью (или linter на запрещённые координаты/оси в `mathematicalLaw`).
3. **Скрытое дублирование через `expressionPreview`:** если `expressionPreview` начнут использовать вместо резолва `FormulaPassport`, возникнет рассинхронизация; валидатор обязан сверять preview с `umfp-core`.
4. **Ложное повышение `STRUCTURAL_ISOMORPHISM` до `MATHEMATICAL_EQUIVALENCE`:** при автоматическом поиске изоморфных кластеров в других стендах UI/каталог не должен автоматически объединять их без проверенного `proofRef`.
5. **Переусложнение порога входа:** если требовать полный 10-полевой `MathematicalLaw` + 8-полевой `GeometricMechanism` для каждой элементарной формулы, авторы стендов начнут обходить схему; `DRP` должен применяться только к *связанным системам* зависимостей, а одиночные формулы оставаться в `FormulaPassport`.
6. **Отсутствие браузерного E2E в текущей песочнице:** визуальная интерактивность и перетаскивание вершин в реальном браузере требуют прогона в CI/локальной среде с установленным Chromium/Playwright.
