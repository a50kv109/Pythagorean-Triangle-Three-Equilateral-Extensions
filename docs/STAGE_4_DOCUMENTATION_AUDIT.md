# Контрольный аудит документации и фиксации GMRF v0.1 (Этап 4)

**Проект:** *Pythagorean Triangle — Three Equilateral Extensions (**PT3E**)*  
**Методика:** *Geometric Mathematical Relations Framework (**GMRF v0.1**)* (`PROPOSED`)  
**Дата:** `2026-12-06`  
**Основание:** [`STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md`](./STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md) *(сохранён без изменений как исторический документ)* и утверждённые решения автора **`R1–R6`**.

---

## 1. Итоговая таблица обработки замечаний `D-01` – `D-08`

Допустимые статусы: **`FIXED`** · **`CONFIRMED_NO_CHANGE`** · **`DEFERRED`** · **`NEEDS_AUTHOR_DECISION`**.

| ID | Исходное место | Фактическое основание (перепроверено по коду) | Выполненная минимальная правка | Статус |
| :-: | :--- | :--- | :--- | :---: |
| **`D-01`** | [`CANONICAL_NOTATION.md`](./CANONICAL_NOTATION.md):55,61 | В `src/canonical/canonicalEquilateralModel.ts` определены `export const EQUILATERAL_ALTITUDE_FACTOR` (стр. 23) и неэкспортируемая `const RAD2DEG` (стр. 20), а не `EQUILATERAL_HEIGHT_FACTOR` / `RAD_TO_DEG`. | Заменены оба идентификатора с пометкой статуса `export` и номера строки. | **`FIXED`** |
| **`D-02`** | [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md):131–134, 201 | Повторная проверка `src/App.tsx` и `VerificationModal.tsx` подтвердила сдвиг: `inscribed = useMemo(...)` находится на `App.tsx:133` (не `121`); fallback `calculateInscribedCirclesModel` — на `VerificationModal.tsx:42-45` (стр. `43`, не `35`); `handleSwapLegs` (`DYN-04`) — на `App.tsx:191-193` (не `177-179`); `handleApplyScale` (`DYN-01/02`) — на `App.tsx:195-201` (не `181-187`). | Обновлены все 4 ссылки `file:line`; все 90+ ссылок проверены на существование и диапазон строк. | **`FIXED`** |
| **`D-03`** | [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md):179–221; [`MATHEMATICAL_MODEL.md`](./MATHEMATICAL_MODEL.md):140–156 *(заморож. Stage 1 доки не трогались)* | **19** — это записи `CheckResult` от 2 функций (`9 + 10`), включая пертурбационный прогон `IC-10` и предусловия, но **без** строго доказанного `IC-INV-03`. В таблицах допусков отсутствовали `1e-11` (`TOL_DEG`, `equilateralGoldenSimulation.test.ts:15,116`) и `1e-9` (`world↔screen`, `adaptiveCoordinates.test.ts:31-32`). | Переименованы заголовки (§3 и §7), введено 5-уровневое разделение контроля, `IC-10` помечен как проба, `IC-INV-03` явно закреплён как самостоятельный инвариант **вне** 19 записей (`R2`), добавлены полные таблицы допусков (`1e-300..1e-9`). Замороженные отчёты Stage 1 оставлены нетронутыми. | **`FIXED`** |
| **`D-04`** | [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md):9–18, 90–96, 112–140 | §6 «Динамические коэффициенты» объединял коэффициенты с размерными производными ($\partial_a S_c, \partial_a C_c \sim L$; $\partial_a \sigma_a \sim L^{-1}$), эластичностями и $\lambda^m$. Тождества не отделяли символьный вывод от `float64`-проверки. | Введена явная таблица `E1 / E2 / E3 / S1 / S2` как **разных** математических сущностей; §5–§6 переименованы с указанием размерностей; в §3 добавлена таблица из 16 тождеств, **раздельно** показывающая символьный вывод (`DERIVED`), численную проверку (`float64`, `VERIFIED`), макс. невязку (`≤ 2.22e-16`) и область применимости. | **`FIXED`** |
| **`D-05`** | [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md):26–34, 94, 138–187; [`GMRF_PT3E_CASE_STUDY.md`](./research-methodology/GMRF_PT3E_CASE_STUDY.md):57–69 | 62 ID включают ≥9 составных записей (≈78+ атомарных выражений); `F-EQ-01` ($h=\frac{\sqrt{3}}{2}s$) встроен в `EQ-CON-03`; `VER-01..10` включают 9 метрик невязки и 1 инженерную санитизацию (`VER-10`). **Доп. уточнение Stage 4:** в `MATHEMATICAL_FORMULA_INVENTORY.md` `RT-BASE-02/03` уже имеют Ось 1 = **`COUPLING`** (кат. `A`), а не `BASE` — ошибочная строка в `GMRF_PT3E_CASE_STUDY.md` синхронизирована. | Зафиксированы 2 независимые оси: 4 класса (`BASE: 9, COUPLING: 29, AUXILIARY: 21, CONVERSION: 3`) + ортогональный тег **`VERIFICATION`** (12 записей, **без** 5-го класса, `R3`); раскрыта природа `VER-01..10`; добавлено пояснение `62 ID ≈ 78+ атом.` и кросс-ссылка на `F-EQ-01`. Все 62 ID сохранены. | **`FIXED`** |
| **`D-06`** | [`DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md):149,153; [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md):287; [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md):127; [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md):83–95,159–161 | Подтверждены: символ `w_a` вместо $\sigma_a$; 2 устаревшие подписи `DRP v0.1` (исторические упоминания в `RESEARCH_HISTORY.md:62,70` корректны); отсутствие ребра `KL -.-> KFILL` и стрелки `-->` вместо `==>` к `FILL_INV` / `SHARE_C`. | Заменены `w_a → \sigma_a`, `DRP v0.1 → DRP v0.1.1 (PROPOSED)`, добавлено ребро `KL -.->\|"÷ 3"\| KFILL`, унифицированы логические стрелки `==>`. | **`FIXED`** |
| **`D-07`** | [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md), [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) | `DRP v0.1.1`, `CoefficientPassport` и `ExperimentRecord` уже корректно помечены как черновики RFC (`PROPOSED`); `umfp-core 0.1.x` не изменён. Две записи (`PTH-003` и `EQ-COEF-01`) остаются без хэшей (`UNVERIFIED`). | Основной статус RFC изменений не требует. Решение о хэшировании `PTH-003` и `EQ-COEF-01` через `umfp-core` отложено на Фазу B. | **`CONFIRMED_NO_CHANGE`** *(статус RFC)* / **`DEFERRED`** *(хэши `PTH-003`, `EQ-COEF-01`)* |
| **`D-08`** | [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md):74–80,130–134,169–175 | DAG ацикличен (`0` циклов); 5 кластеров `UMFP.SCH.*` с контрпримерами корректны. Выявлена неявная внешняя предпосылка евклидовости (аксиома параллельных) в ребре `AX_O ==> PYTH`. | Добавлен явный `subgraph ExtPrem` (`EXT:E2`, `EXT:SQRT3`, `EXT:PI`), явно перечислены 5 внешних предпосылок в §4.1 и добавлено пояснение о разделении вычислительного **DAG** (`-->`) и **логического слоя** (`==>`). | **`FIXED`** *(DAG/кластеры: **`CONFIRMED_NO_CHANGE`**)* |

*(Статус `NEEDS_AUTHOR_DECISION` относится только к выбору следующих шагов вне скоупа Stage 4 — см. §7 ниже.)*

---

## 2. Итоговая двухосевая классификация формул (решение `R3`)

**Ось 1** — математическая роль (ровно **4** непересекающихся класса; пятый класс **не создавался**).  
**Ось 2** — ортогональный тег **`VERIFICATION`** (назначение в процессе проверки; не подменяет класс и не заменяет статус доказательства).

| Класс (Ось 1) | Уникальных ID | С тегом `VERIFICATION` (Ось 2) | Составных записей (`[k]`) | Примечания |
| :---: | :---: | :---: | :---: | :--- |
| **`BASE`** | **9** | 0 | 1 (`RT-DER-05` [2]) | `RT-BASE-04` помечена `ambient-space` |
| **`COUPLING`** | **29** | 0 | 4 (`RT-INV-01` [2], `EQ-INV-02` [3], `IC-INV-03` [2], `IC-INV-06` [3]) | Вкл. `RT-BASE-02/03` (кат. `A`), 6 `E1`-коэффициентов, `IC-INV-03` (вне 19 `CheckResult`) |
| **`AUXILIARY`** | **21** | **12** *(`VER-01..10`, `EQ-CON-04`, `RT-BASE-05`)* | 4 (`EQ-CON-03` [2, вкл. `F-EQ-01`], `EQ-CON-04` [3], `VER-08` [2], `VER-09` [3]) | `VER-01..09` — метрики невязки; `VER-10` — инженерная санитизация `clamp` |
| **`CONVERSION`** | **3** | 0 | 0 | `EQ-COEF-01` (`RAD2DEG`), `DYN-05`, `DYN-06` |
| **Итого модель** | **62 ID** *(≈78+ атом.)* | **12** | **9** | **0** пропусков, **0** дубликатов ID |
| *Вне модели (`VIS-*`)* | *12* | — | — | Строго изолированы (экранный SVG/UI-рендер) |

---

## 3. Итоговая система `E1 / E2 / E3 / S1 / S2` (`COEFFICIENT_SYSTEM.md`)

| Код | Математическая природа *(разные классы объектов!)* | Размерность | Примеры в PT3E | В `CoefficientPassport`? |
| :-: | :--- | :---: | :--- | :---: |
| **`E1`** | Постоянные безразмерные геометрические коэффициенты | `1` | $k_h, k_S, k_r, k_L, k_C, k_{\text{fill}}$ (**6 шт.**) | **Да** |
| **`E2`** | Преобразование единиц измерения | `deg / rad` | `RAD2DEG = 180/π` (**1 шт.**) | **Нет** *(исключён)* |
| **`E3`** | Параметрические функции формы ($m = 0$) | `1` | $t, \rho, \cos\alpha, \sin\alpha, \sigma_a, \sigma_b, S_a/S_b$ | **Нет** *(условно при фикс. форме)* |
| **`S1`** | Характеристики группового масштабирования | `1` | $\lambda^0, \lambda^1, \lambda^2$ | **Нет** |
| **`S2`** | Локальные чувствительности: частные производные и эластичности | `1`, **`L`**, **`L⁻¹`** | $\partial_a c$, $\partial_a S_c \sim L$, $\partial_a C_c \sim L$, $\partial_a \sigma_a \sim L^{-1}$, $E_a(f)$ | **Нет** |

Для всех **16** межкоэффициентных тождеств в [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md) §3 **раздельно** представлены: (а) символьный алгебраический вывод (`DERIVED`), (б) численная проверка (`float64`, `VERIFIED`), (в) максимальная абсолютная невязка (`0.00e+0` .. `2.22e-16`), (г) область применимости.

---

## 4. Подтверждение статуса `IC-INV-03` и контрольных слоёв (`R2`)

- **`IC-INV-03`** ($r_a + r_b > r_c$ и $L_a + L_b > L_c$, мост избытка $\Delta r = \frac{\sqrt{3}}{3} r_{\triangle OAB}$) — **самостоятельный доказанный математический инвариант** (Доказательство 8, статус `DERIVED`).
- Вычисляется в `src/canonical/inscribedCirclesModel.ts:252-256`, проверяется тестовыми `assertions` в `src/tests/inscribedCircles.test.ts`.
- **НЕ включён** в 19 записей runtime `CheckResult` (`validateCanonicalEquilateralInvariants` → 9, `validateInscribedCirclesInvariants` → 10, где `IC-10` — пертурбационный прогон по 5 возмущённым парам).
- В актуальной документации формулировка «19 инвариантов» устранена; исторические замороженные документы Stage 1 (`PROJECT_INVENTORY_REPORT.md`, `README_PT3E_DRAFT.md`) и Stage 3 (`STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md`) сохранены без изменений.

---

## 5. Проверка фиксации пакета `GMRF v0.1` (`R4`)

| Требование §7–§8 | Проверка | Результат |
| :--- | :--- | :---: |
| Версия `v0.1`, статус `PROPOSED` | Прописано во всех 4 файлах `docs/research-methodology/` | **PASS** |
| Апробация: один стенд `PT3E` (`N = 1`) | Явно указано во всех 4 файлах | **PASS** |
| Переносимость: `CONJECTURE` | Явно указано во всех 4 файлах | **PASS** |
| Программная реализация / автоверификация графа: отсутствуют | Явно указано во всех 4 файлах | **PASS** |
| 7 принципиальных правил GMRF v0.1 | Зафиксированы в `GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md` и отражены в `GMRF_CHANGELOG.md` | **PASS** |
| Отсутствие привязки к `OAB` как обязательному канону | Проверено в `GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md` и `GMRF_TRANSFER_GUIDE.md` | **PASS** |
| Создан `docs/research-methodology/GMRF_CHANGELOG.md` | Создан с декомпозицией (известная практика / адаптация / неподтверждённое) и критериями `v0.2` | **PASS** |

---

## 6. Проверка ограничений, границ и целостности

| Проверка | Результат |
| :--- | :---: |
| Изменения в `src/` (39 файлов), `umfp-core`, UI, SVG, мат. контрактах | **0 изменений** (`PASS`) |
| Изменения в `package.json`, `bun.lock`, `metadata.json` | **0 изменений** (`PASS`) |
| Изменения в 10 математических доказательствах (`MATHEMATICAL_VERIFICATION_REPORT.md` §2) | **0 изменений** (`PASS`) |
| Изменения в исторических аудитах (`STAGE_2_*`, `STAGE_3_*`, заморож. Stage 1) | **0 изменений** (`PASS`) |
| Отсутствие `LICENSE`, `passports/`, `experiments/`, runtime GMRF, JSON-валидаторов, GitHub-репо | **Подтверждено** (`PASS`) |
| Отсутствие переноса `F01–F19` и `Stage 7.2` из внешнего проекта (`R5`) | **Подтверждено** (`PASS`) |
| Внутренние относительные ссылки во всех `.md` файлах | Проверяется скриптом Stage 4 (`0` битых) |
| Тесты (`npm test`, 7/7 сьютов), сборка (`compile_applet`), типы (`tsc --noEmit`) | Проверяется в итоговом прогоне Stage 4 |

---

## 7. Открытые вопросы (`NEEDS_AUTHOR_DECISION`)

1. **Выбор лицензии (`LICENSE`):** какой тип лицензии утвердить перед публикацией Phase A (отложено с Stage 1/2 до аудита прав)?
2. **Хэширование `PTH-003` и `EQ-COEF-01` (`D-07`):** прогонять ли `A = (π/4)s²` и `RAD2DEG = 180/π` через `umfp-core 0.1.x` на Фазе B, или оставить `EQ-COEF-01` без хэша вне `CoefficientPassport`?
3. **Роль `AREA_RATIO` для `k_fill` (`COEF-KFILL`):** повышать ли `AREA_RATIO` с подроли `OTHER` до базового значения `enum` в будущей `DRP v0.2`?
4. **Выбор тестовых стендов для проверки переносимости `GMRF v0.1 → v0.2`:** утвердить *Pythagoras — Four Circles* как родственный стенд и выбрать конкретный **не-пифагоров** стенд (напр., треугольник со сменой топологии и окружностью Эйлера или эллипс с фокусами).
5. **Опциональные ссылки в корневых `README.md` / `README_RU.md`:** добавлять ли в карту документации `README` прямой блок ссылок на `docs/research-methodology/` (`GMRF v0.1`) на предпубликационном шаге?

---

## 8. Заключение о готовности

Документация **PT3E (Phase A)** и методологический пакет **`GMRF v0.1` (`PROPOSED`)** приведены во взаимное соответствие с исходным кодом, все подтверждённые замечания `D-01..D-08` обработаны точечно без изменения математического ядра и доказательств. Комплект **готов к предпубликационному этапу** (утверждение `LICENSE`, финальная ревизия `README` и отдельное решение автора о создании GitHub-репозитория).
