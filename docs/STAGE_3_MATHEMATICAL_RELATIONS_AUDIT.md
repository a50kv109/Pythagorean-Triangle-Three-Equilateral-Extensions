# Контрольный аудит математической документации и системы связей (Этап 3)

**Проект:** *Pythagorean Triangle — Three Equilateral Extensions (**PT3E**)*  
**Связанный стенд-эталон (раздельно):** *Pythagoras — Four Circles* (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)  
**Статус документа:** Independent Stage 3 Control Audit (`VERIFIED` по состоянию исходного кода на конец Этапа 2)  
**Политика неизменности:** В рамках Этапа 3 **ни один существующий файл** (39 файлов `src/`, 8 корневых конфигов, `README.md`, `README_RU.md`, `CHANGELOG.md`, 19 ранее созданных документов в `docs/`) **не редактировался**. Все найденные расхождения зафиксированы ниже с точными ссылками и рекомендациями, **без автоисправлений**.

---

## 1. Цель, объём и методика аудита

Контрольный аудит Этапа 3 проведён независимо поверх результатов Этапа 2 ([`STAGE_2_DOCUMENTATION_AUDIT.md`](./STAGE_2_DOCUMENTATION_AUDIT.md)) перед формализацией переносимой методики **GMRF** ([`GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md`](./research-methodology/GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md)).

### 1.1. Таксономия статусов достоверности

| Статус | Значение | Требуемое основание |
| :--- | :--- | :--- |
| **`VERIFIED`** | Подтверждено прямым сопоставлением с исходным кодом, автоматическими тестами (`npm test`) или воспроизводимым расчётом | Файл, строка, результат прогона |
| **`DERIVED`** | Строго выведено алгебраически/геометрически из явно зафиксированных оснований на заданной области определения $D$ | Доказательство (5-компонентное) + область $D$ |
| **`CONJECTURE`** | Правдоподобное утверждение или гипотеза без строгого доказательства | Явная формулировка гипотезы и отсутствующих шагов |
| **`ANALOGY`** | Структурное или визуальное сопоставление разных систем без доказанной эквивалентности | Сравнение + границы переноса / контрпример |
| **`PROPOSED`** | Исследовательское или архитектурное предложение (черновик спецификации, RFC, методика) | Документ-предложение; **не** внедрено в код |

### 1.2. Проверенный контур документации (13 ключевых документов + 4 исторических)

1. [`PROJECT_OVERVIEW.md`](./PROJECT_OVERVIEW.md) — обзор проекта, границ и канона.
2. [`GEOMETRIC_CONSTRUCTION.md`](./GEOMETRIC_CONSTRUCTION.md) — конструктивное построение $\triangle OAB$, $T_a, T_b, T_c$, $K_a, K_b, K_c$.
3. [`CANONICAL_COORDINATE_MODEL.md`](./CANONICAL_COORDINATE_MODEL.md) — контракт `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` и расширения.
4. [`CANONICAL_NOTATION.md`](./CANONICAL_NOTATION.md) — символы, цвета, имена констант в коде *(обнаружен дефект `D-01`)*.
5. [`MATHEMATICAL_MODEL.md`](./MATHEMATICAL_MODEL.md) — замкнутая сводка формул, областей и однородности.
6. [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md) — константы, параметрические отношения и «динамические коэффициенты» *(обнаружен дефект `D-04`)*.
7. [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) — реестр 62 формул модели + 12 `VIS-*` *(обнаружены `D-02`, `D-05`)*.
8. [`DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md) — каталог динамических связей *(обнаружен `D-06`)*.
9. [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md) — граф зависимостей и Mermaid-диаграммы *(обнаружены `D-06`, `D-08`)*.
10. [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md) — 10 доказательств, отображение проверок и допуски *(обнаружены `D-03`, `D-06`)*.
11. [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) — соответствие `umfp-core 0.1.x` и 5 кластеров `UMFP.SCH.*` *(обнаружены `D-06`, `D-07`)*.
12. [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md) — RFC `DRP v0.1.1` *(проверено: `D-07`)*.
13. [`RESEARCH_HISTORY.md`](./RESEARCH_HISTORY.md), [`ARCHITECTURE_AND_COORDINATES.md`](./ARCHITECTURE_AND_COORDINATES.md), [`STAGE_2_DOCUMENTATION_AUDIT.md`](./STAGE_2_DOCUMENTATION_AUDIT.md).
- Замороженные исторические артефакты (проверены на предмет контекстных упоминаний): [`VERIFICATION_REPORT.md`](./VERIFICATION_REPORT.md), [`PROJECT_INVENTORY_REPORT.md`](./PROJECT_INVENTORY_REPORT.md), [`DRP_ARCHITECTURE_REVIEW_V0_1_1.md`](./DRP_ARCHITECTURE_REVIEW_V0_1_1.md), [`README_PT3E_DRAFT.md`](./README_PT3E_DRAFT.md).

**Ключевые файлы кода, сверенные построчно:** `src/canonical/canonicalEquilateralModel.ts`, `src/canonical/inscribedCirclesModel.ts`, `src/canonical/canonicalValidators.ts`, `src/canonical/canonicalAdapter.ts`, `src/canonical/semanticContract.ts`, `src/App.tsx`, `src/components/panels/AreaExplorationPanel.tsx`, `src/components/panels/VerificationModal.tsx`, `src/geometry/transforms.ts`, а также все 7 тестовых сьютов в `src/tests/`.

---

## 2. Итоговый реестр находок (`D-01` – `D-08`)

| ID | Категория | Серьёзность | Затронутые файлы | Краткая суть | Статус |
| :--- | :--- | :---: | :--- | :--- | :---: |
| **`D-01`** | Подтверждённая ошибка (дрейф код↔док) | **Средняя** | [`CANONICAL_NOTATION.md`](./CANONICAL_NOTATION.md):55,61 | Указаны несуществующие идентификаторы `EQUILATERAL_HEIGHT_FACTOR` и `RAD_TO_DEG` вместо реальных `EQUILATERAL_ALTITUDE_FACTOR` и `RAD2DEG` | `VERIFIED` |
| **`D-02`** | Незначительный дрейф номеров строк | **Низкая** | [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) | Все 90 ссылок `file:line` существуют и в пределах длины файла, но 2 UI-ссылки сдвинуты (`App.tsx:121` — пустая строка; `VerificationModal.tsx:35` — `t,`) | `VERIFIED` |
| **`D-03`** | Смешение уровней контроля («19 инвариантов») и неполный список допусков | **Средняя** | [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md):179; заморож. [`README_PT3E_DRAFT.md`](./README_PT3E_DRAFT.md), [`PROJECT_INVENTORY_REPORT.md`](./PROJECT_INVENTORY_REPORT.md) | 19 записей runtime-валидаторов включают `IC-10` (пертурбационный прогон) и предусловия контракта, но **не** включают строгий инвариант `IC-INV-03`; в таблице допусков пропущены `1e-11` и `1e-9` | `VERIFIED` |
| **`D-04`** | Онтологическое смешение («динамические коэффициенты») | **Средняя** | [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md):128–142 | Частные производные (размерности $L$, $L^{-1}$), эластичности и множители гомотетии $\lambda^m$ объединены под заголовком «Динамические коэффициенты» вместе с безразмерными коэффициентами | `VERIFIED` |
| **`D-05`** | Гранулярность и пограничные классы в реестре формул | **Низкая / методич.** | [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) | 62 уникальных ID — это реестровые записи, а не 62 атомарных скалярных уравнения (≥9 составных строк → ~78+ выражений); `h = (√3/2)s` (`F-EQ-01`) не имеет отдельной строки; `VER-01..10` слиты с `AUXILIARY` | `VERIFIED` |
| **`D-06`** | Локальный дрейф обозначений, версий и пропущенное ребро графа | **Низкая** | [`DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md):149,153; [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md):287; [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md):127; [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md):83–94 | `w_a` вместо $\sigma_a$; две устаревшие подписи `DRP v0.1` вместо `DRP v0.1.1`; в Mermaid-подграфе `Coefs` отсутствует ребро `KL -.-> KFILL` ($k_{\text{fill}} = k_L / 3$) | `VERIFIED` |
| **`D-07`** | Проверка статуса `DRP v0.1.1` и неподтверждённых хэшей | **Информ. (подтв.)** | [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md), [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) | `DRP v0.1.1`, `CoefficientPassport` и `ExperimentRecord` корректно помечены как draft RFC; `umfp-core` не изменён. Две формулы остаются `UNVERIFIED` (`PTH-003`, `EQ-COEF-01`) | `VERIFIED` |
| **`D-08`** | Проверка целостности DAG и дисциплины сходства | **Информ. (подтв.)** | [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md), [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) | Вычислительный граф ацикличен (0 циклов); 5 кластеров `UMFP.SCH.*` строго отделяют `STRUCTURAL_ISOMORPHISM` от `MATHEMATICAL_EQUIVALENCE` с контрпримерами; отмечена неявная евклидова предпосылка `AX_O ==> PYTH` | `VERIFIED` |

> **Зафиксированное отсутствие переноса внешних артефактов (`VERIFIED`):** коды `F01–F19` и ссылки на невалидированную `Stage 7.2` в документации PT3E не используются как перенесённые сущности.

---

## 3. Проверка классификации формул (`62 + 12`)

### 3.1. Подтверждённый состав реестра

Независимый подсчёт в [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) подтверждает **точное разбиение без дубликатов и пропусков** (`VERIFIED`):

| Класс | Кол-во ID | Доля от 62 | Диапазон / роль |
| :--- | :---: | :---: | :--- |
| **`BASE`** | **9** | 14.5% | Базовые определения, метрика, пифагорово тождество, области и ориентация $\triangle OAB$ |
| **`COUPLING`** | **29** | 46.8% | Коэффициенты связности, зависимости $h, S, r, L, C$, инварианты слоёв $T_x$ и $K_x$, доли площадей, неаддитивность |
| **`AUXILIARY`** | **21** | 33.9% | Конструктивные построения (`EQ-CON-*`, `IC-CON-*`), вспомогательные геометрические выражения и **10 формул верификации `VER-01..VER-10`** |
| **`CONVERSION`** | **3** | 4.8% | Перевод радианы↔градусы (`RAD2DEG`), преобразования масштаба/представления |
| **Итого модель** | **62** | **100.0%** | **0** пропущенных ID, **0** дубликатов ID |
| **`VIS-*` (изолированно)** | **12** | — | SVG/UI-преобразования экрана, шрифтов, отступов, сетки (в ядро модели **не** входят) |

### 3.2. Гранулярность: реестровые записи vs атомарные скалярные уравнения (`D-05`)

Число **62** обозначает количество **реестровых записей (ID)**, но **не** количество атомарных скалярных уравнений. Как минимум **9 записей** являются составными (объединяют 2 или 3 отдельных выражения):

| ID записи | Составных выражений | Комментарий |
| :--- | :---: | :--- |
| `RT-DER-05` | 2 | Пара тригонометрических/производных отношений |
| `RT-INV-01` | 2 | Пара базовых соотношений треугольника |
| `EQ-CON-03` | 2 | Включает высоту $h = \frac{\sqrt{3}}{2}s$ **внутри** векторного шага $E = M + h\mathbf{n}$ |
| `EQ-CON-04` | 3 | Тройка однотипных построений по сторонам $a, b, c$ |
| `EQ-INV-02` | 3 | Проверка по трём сторонам / треугольникам |
| `IC-INV-03` | 2 | Два строгих неравенства: $r_a + r_b > r_c$ и $L_a + L_b > L_c$ |
| `IC-INV-06` | 3 | Тройка проверок по окружностям $K_a, K_b, K_c$ |
| `VER-08` | 2 | Пара невязок |
| `VER-09` | 3 | Тройка невязок |

При полной декомпозиции составных строк получается **~78+ атомарных скалярных выражений**.

**Конкретная асимметрия с UMFP:** формула высоты равностороннего треугольника $h = \frac{\sqrt{3}}{2} s$ имеет **отдельный паспорт** `F-EQ-01` (`UMFP.STR.ALG.0AEEBF`, `UMFP.SCH.ALG.78681A`) в [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md):52, однако в [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) у неё **нет самостоятельной строки** — она встроена внутрь `EQ-CON-03`.

### 3.3. Пограничные и спорные классификации (`D-05`)

| ID / группа | Текущий класс | Спорный аспект (альтернативная трактовка) | Рекомендация (без автоправки) |
| :--- | :--- | :--- | :--- |
| `EQ-COEF-02` ($k_h$), `EQ-COEF-03` ($k_S$) | `COUPLING` | Являются **внутрифигурными** константами изолированного равностороннего треугольника $T(s)$, тогда как `IC-COEF-01..04` связывают **две** фигуры ($T(s)$ и $K(s)$). | Ввести подтег `intra-figure` vs `inter-figure` без ломки 4 основных классов. |
| `RT-BASE-02` ($a^2+b^2=c^2$), `RT-BASE-03` ($c=\sqrt{a^2+b^2}$) | `BASE` | Двойная роль: фундаментальный закон базового $\triangle OAB$ (`BASE`), но одновременно **связующее уравнение** между тремя длинами $a, b, c$ через условие $\angle O = 90^\circ$ (`COUPLING`). | Сохранить `primaryClass: BASE`, явно указывать `secondaryRole: COUPLING` (учтено в GMRF, этап `C`). |
| `RT-BASE-04` (евклидова метрика) | `BASE` | Является **аксиомой фонового пространства** $\mathbb{R}^2$, а не формулой конкретной фигуры. | Помечать тегом `external-premise / ambient-space` при анализе замкнутости. |
| `EQ-INV-03` (полуплоскости) | `COUPLING` | Смешивает **координатные неравенства контракта** (`E_a.x < 0`, `E_b.y < 0` — `GeometricMechanism`) с инвариантным свойством непересечения с внутренностью $\triangle OAB$. | Разделять геометрический факт и координатное представление. |
| `VER-01..VER-10` | `AUXILIARY` | 10 формул численных невязок и ограничения ввода (clamp) объединены с геометрическими построениями (`EQ-CON-*`, `IC-CON-*`). | Выделить ортогональный подслой **`VERIFICATION`** (сохраняя `62` неизменными при перекрёстных ссылках). |

### 3.4. Проверка ссылок `file.ts:line` (`D-01`, `D-02`)

Проверены все **90** ссылок вида `file.ts:line` в [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md):
- `missingFile = 0`, `outOfRange = 0` (`VERIFIED`).
- Все проверенные ссылки на математическое ядро (`canonicalEquilateralModel.ts:20,22,23,54,91,170,171`, `inscribedCirclesModel.ts:22-25,176,203-205,502`, `canonicalValidators.ts:37`, `semanticContract.ts:38`, `AreaExplorationPanel.tsx:65`) **точны до строки**.
- Обнаруженный дрейф в 2 UI-ссылках (`D-02`):
  - `src/App.tsx:121` — **пустая строка** (разделитель между `loadSavedConfigs()` и `isStepAnimating`); вычисление `model` (`calculateCanonicalEquilateralPythagoras`) начинается на `src/App.tsx:128–131`, а `calculateInscribedCirclesModel` расположено сразу ниже.
  - `src/App.tsx:177` — `const handleSetBoth = useCallback(` (общий обработчик, используемый и для swap, и для scale; `setSideA(cleanA)` на строке 181).
  - `src/components/panels/VerificationModal.tsx:35` — строка `t,` в деструктуризации props; реальные вызовы: `validateCanonicalEquilateralInvariants` (стр. **38**), fallback `calculateInscribedCirclesModel` (стр. **43**), `validateInscribedCirclesInvariants` (стр. **48**).

**Подтверждённые расхождения имён констант в [`CANONICAL_NOTATION.md`](./CANONICAL_NOTATION.md) (`D-01`):**

| Строка в `CANONICAL_NOTATION.md` | Указано в документации | Реальный идентификатор в `src/canonical/canonicalEquilateralModel.ts` | Экспорт |
| :---: | :--- | :--- | :---: |
| **55** | `EQUILATERAL_HEIGHT_FACTOR` | **`EQUILATERAL_ALTITUDE_FACTOR`** (стр. 23) | `export const` |
| **61** | `RAD_TO_DEG` | **`RAD2DEG`** (`const RAD2DEG = 180 / Math.PI;`, стр. 20) | не экспортируется |

Остальные 5 констант (`EQUILATERAL_AREA_FACTOR`, `INSCRIBED_RADIUS_FACTOR`, `INSCRIBED_CIRCUMFERENCE_FACTOR`, `INSCRIBED_AREA_FACTOR`, `INSCRIBED_FILL_RATIO`) совпадают с исходным кодом **дословно** (`VERIFIED`).

---

## 4. Аудит системы коэффициентов и откликов (`D-04`)

### 4.1. Строгое онтологическое разделение сущностей

В [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md) корректно выделены 6 постоянных коэффициентов (`E1`) и исключён `RAD2DEG` (`E2`), однако раздел **6 («Динамические коэффициенты»)** смешивает коэффициенты с **дифференциальными характеристиками чувствительности** и **множителями группового действия**. Ниже приведено корректное разграничение:

| Категория | Сущность | Выражение | Область $D$ | Размерность | Зависимость от $(a,b)$ | Базовые формулы | Истинный коэффициент? |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :---: |
| **1. Постоянные коэффициенты (`E1`)** | $k_h$ | $\sqrt{3}/2 \approx 0.8660254$ | $\mathbb{R}_{>0}$ | $1$ | Нет | $h = k_h s$ (`F-EQ-01`) | **Да** |
| | $k_S$ | $\sqrt{3}/4 \approx 0.4330127$ | $\mathbb{R}_{>0}$ | $1$ | Нет | $S = k_S s^2$ (`EQ-DER-01`) | **Да** |
| | $k_r$ | $\sqrt{3}/6 \approx 0.2886751$ | $\mathbb{R}_{>0}$ | $1$ | Нет | $r = k_r s$ (`IC-DER-01`) | **Да** |
| | $k_L$ | $\pi/\sqrt{3} \approx 1.8137994$ | $\mathbb{R}_{>0}$ | $1$ | Нет | $L = k_L s$ (`IC-DER-02`) | **Да** |
| | $k_C$ | $\pi/12 \approx 0.2617994$ | $\mathbb{R}_{>0}$ | $1$ | Нет | $C = k_C s^2$ (`IC-DER-03`) | **Да** |
| | $k_{\text{fill}}$ | $\pi/(3\sqrt{3}) \approx 0.6045998$ | $\mathbb{R}_{>0}$ | $1$ | Нет | $C/S = k_{\text{fill}}$ (`IC-COEF-04`) | **Да** (отношение площадей) |
| **2. Перевод единиц (`E2`)** | `RAD2DEG` | $180/\pi \approx 57.2957795$ | $\mathbb{R}$ | $\text{deg}/\text{rad}$ | Нет | $\alpha^\circ = \frac{180}{\pi}\alpha$ (`EQ-COEF-01`) | **Нет** (исключён из `CoefficientPassport`) |
| **3. Параметрические функции формы ($m=0$)** | $t, \rho$ | $b/a,\; a/b$ | $\mathbb{R}_{>0}^2$ | $1$ | От $b/a$ | $\tan\alpha, \cot\alpha$ | **Условно** (при фиксир. форме) |
| | $\cos\alpha, \sin\alpha$ | $a/c,\; b/c$ | $\mathbb{R}_{>0}^2$ | $1$ | От $b/a$ | $a = c\cos\alpha,\; b = c\sin\alpha$ | **Условно** (проекционные множители) |
| | $\sigma_a, \sigma_b$ | $a^2/c^2,\; b^2/c^2$ | $\mathbb{R}_{>0}^2$ | $1$ | От $b/a$ | $S_a = \sigma_a S_c,\; C_a = \sigma_a C_c$ | **Условно** (долевые веса) |
| | $S_a/S_b$ | $a^2/b^2 = 1/t^2$ | $\mathbb{R}_{>0}^2$ | $1$ | От $b/a$ | `EQ-INV-*` | **Условно** (отношение мер) |
| **4. Частные производные (Якобиан)** | $\partial_a c$ | $a/c = \cos\alpha$ | $\mathbb{R}_{>0}^2$ | $1$ | От $b/a$ | $c = \sqrt{a^2+b^2}$ | **НЕТ** — локальная скорость |
| | $\partial_a S_c$ | $(\sqrt{3}/2) a = 2 k_S a$ | $\mathbb{R}_{>0}^2$ | **$L$** | От $a$ | $S_c = k_S(a^2+b^2)$ | **НЕТ** — размерная производная! |
| | $\partial_a C_c$ | $(\pi/6) a = 2 k_C a$ | $\mathbb{R}_{>0}^2$ | **$L$** | От $a$ | $C_c = k_C(a^2+b^2)$ | **НЕТ** — размерная производная! |
| | $\partial_a \sigma_a$ | $2ab^2 / c^4$ | $\mathbb{R}_{>0}^2$ | **$L^{-1}$** | От $(a,b)$ | $\sigma_a = a^2/(a^2+b^2)$ | **НЕТ** — размерная производная! |
| **5. Логарифмическая чувствительность** | $E_a(f)$ | $\frac{a}{f}\frac{\partial f}{\partial a}$ | $f>0$ | $1$ | От $b/a$ | Напр., $E_a(S_c)=2\sigma_a$, $E_a(c)=\sigma_a$ | **НЕТ** — эластичность |
| **6. Множители гомотетии** | $\lambda^m$ | $\lambda^0, \lambda^1, \lambda^2$ | $\lambda>0$ | $1$ | От $\lambda$ | $f(\lambda a,\lambda b)=\lambda^m f(a,b)$ | **НЕТ** — действие группы $\mathbb{R}_{>0}$ |

> **Ключевой вывод по `D-04`:** называть $\partial_a S_c$ (размерность длины $L$) или $\partial_a \sigma_a$ (размерность обратной длины $L^{-1}$) «коэффициентами» математически некорректно: они зависят от выбора единицы длины. В спецификации GMRF (этап `E`) дифференциальные чувствительности и эластичности вынесены в **самостоятельный класс**, отдельный от коэффициентов связности.

### 4.2. Независимая численная перепроверка межкоэффициентных тождеств (IEEE-754 float64)

Все 16 тождеств, связывающих $k_h, k_S, k_r, k_L, k_C, k_{\text{fill}}$, перепроверены аналитически (`DERIVED`) и в `float64` (`VERIFIED`, максимальная абсолютная невязка **$2.22 \times 10^{-16} = 1\;\text{ulp}(1)$**):

| # | Тождество | Абс. невязка (`float64`) | Статус |
| :---: | :--- | :---: | :---: |
| 1 | $k_h = 2 k_S$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 2 | $k_h = 3 k_r$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 3 | $k_S = \frac{3}{2} k_r$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 4 | $k_L = 2\pi k_r$ | `2.22e-16` | `DERIVED` + `VERIFIED` |
| 5 | $k_C = \pi k_r^2$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 6 | $k_C = \frac{1}{2} k_L k_r$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 7 | $k_C = k_L^2 / (4\pi)$ | `5.55e-17` | `DERIVED` + `VERIFIED` |
| 8 | $k_{\text{fill}} = k_C / k_S$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 9 | $k_{\text{fill}} = k_L / 3$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 10 | $k_{\text{fill}} = \frac{2\pi}{3} k_r$ | `1.11e-16` | `DERIVED` + `VERIFIED` |
| 11 | $k_{\text{fill}} = \frac{4\pi}{9} k_S$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 12 | $k_{\text{fill}} = \frac{2\pi}{9} k_h$ | `0.00e+0` | `DERIVED` + `VERIFIED` |
| 13 | $k_S \cdot k_h = 3/8$ | `5.55e-17` | `DERIVED` + `VERIFIED` |
| 14 | $k_h \cdot k_r = 1/4$ | `2.78e-17` | `DERIVED` + `VERIFIED` |
| 15 | $k_S \cdot k_r = 1/8$ | `1.39e-17` | `DERIVED` + `VERIFIED` |
| 16 | $k_L \cdot k_h = \pi/2$ | `0.00e+0` | `DERIVED` + `VERIFIED` |

*(Также подтверждены эквивалентные подстановки из [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md):92–93: $k_L = \frac{2\pi}{3}k_h = \frac{4\pi}{3}k_S$, $k_C = \frac{\pi}{9}k_h^2 = \frac{4\pi}{9}k_S^2 = k_{\text{fill}} k_S$, а также мост избытка $\Delta r = r_a + r_b - r_c = k_r(a+b-c) = \frac{\sqrt{3}}{3} r_{\triangle OAB}$ с нулевой невязкой на $(3,4,5)$.)*

---

## 5. Пятиуровневое разделение контроля и аудит «19 инвариантов» (`D-03`)

В тексте [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md):179 сохранился заголовок `## 3. Отображение 19 runtime-инвариантов на доказательства и тесты`, а в замороженных документах Этапа 1 ([`README_PT3E_DRAFT.md`](./README_PT3E_DRAFT.md):140,188, [`PROJECT_INVENTORY_REPORT.md`](./PROJECT_INVENTORY_REPORT.md):40,89) встречается формулировка `19 live invariants` / `19 инвариантов`.

Независимый аудит устанавливает, что **«19» — это количество объектов-записей (`CheckResult`), возвращаемых двумя runtime-функциями**, а не 19 математических инвариантов. Ниже приведено строгое **5-уровневое разделение**:

| Уровень | Сущность | Область / допуск | Примеры в PT3E | Является ли мат. инвариантом? |
| :---: | :--- | :--- | :--- | :---: |
| **1** | **Точные математические инварианты** | Нулевой допуск, $\forall (a,b)\in\mathbb{R}_{>0}^2$ | $a^2+b^2=c^2$; $S_c=S_a+S_b$; $r_x/x=k_r$; $L_x/x=k_L$; $r_c^2=r_a^2+r_b^2$; $L_c^2=L_a^2+L_b^2$; $C_c=C_a+C_b$; $\sigma_a=\cos^2\alpha$; $\sigma_b=\sin^2\alpha$; $C_x/S_x=k_{\text{fill}}$; строгая внешность $E_x$; **строгая неаддитивность `IC-INV-03` ($r_a+r_b>r_c,\; L_a+L_b>L_c$)** | **Да** |
| **2** | **Предусловия координатного контракта и конструкции** | Выбор осей и корректность построения (внутри 19 записей) | `canon_oab_axis_orientation` (зависит от выбора осей!), `boundary_side_incidence`, `equilateral_side_equality`, `equilateral_angles_60`, `IC-01` ($r_x>0$), `IC-02` (касание) | **Частично** (часть — конвенция `GeometricMechanism`) |
| **3** | **Экспериментальные / пертурбационные пробы** | Конечный набор точек $(a,b)$ | **`IC-10`** — **не инвариант**, а повторный запуск `IC-01..IC-09` на 5 возмущённых парах (`[b,a]`, `[2.5a,2.5b]`, `[max(1e-4,0.35a),1.65b]`, `[a,a]`, `[0.1a,10b]`); офлайн-прогон 20 конфигураций (`3e-6..1e6`, max невязка `7.42e-16`); `EXP-PYT-IC-2026-001` | **Нет** (эксперимент) |
| **4** | **Функции runtime-валидации** | 2 экспортируемые функции в `src/canonical/` | `validateCanonicalEquilateralInvariants` (**9** `CanonicalInvariantCheckResult`) + `validateInscribedCirclesInvariants` (**10** `InscribedCircleInvariantCheckResult`) = **19 записей** в `VerificationModal` | **Нет** (программная обёртка) |
| **5** | **Утверждения модульных тестов (`src/tests/`)** | 7 тестовых сьютов, `npm test` | `expect(...)` / `assert` с явными числовыми порогами | **Нет** (тестовый оракул) |

> **Критическое наблюдение (`D-03`):** строго доказанный математический инвариант линейной неаддитивности **`IC-INV-03`** ($r_a+r_b>r_c$, $L_a+L_b>L_c$, Доказательство 8, вычисляется в `inscribedCirclesModel.ts:252–256`, покрыт в `inscribedCircles.test.ts`) **отсутствует** среди 19 записей runtime-валидаторов, тогда как **пертурбационный прогон `IC-10`** в эти 19 записей **включён**.

### 5.1. Полный спектр числовых допусков в коде и тестах

Этап 2 упоминал преимущественно `1e-10`, `1e-12`, `1e-14`. Аудит всех 7 сьютов и модулей `src/` выявил **два пропущенных порога (`1e-11` и `1e-9`)**:

| Порог | Где применяется в `src/` | Примечание | Учтён в Этапе 2? |
| :---: | :--- | :--- | :---: |
| **`1e-300`** | Безопасное деление (защита от underflow) | Численный предохранитель, не допуск | Да |
| **`1e-15`** | `src/tests/inscribedCircles.test.ts:27–30` | Сверка констант `k_r, k_L, k_C, k_fill` | Да (в паре с `1e-14`) |
| **`1e-14`** | `src/tests/inscribedCircles.test.ts:56–82, 142–145` | Невязки для $(4,3)$ и равнобедренного случая | Да |
| **`1e-12`** | `canonicalAdapter.ts:200`; `equilateralGoldenSimulation.test.ts:14` (`TOL_REL`); `legSwapSymmetry.test.ts:12`; `canonicalAdapterAndValidation.test.ts:36–39,57`; `inscribedCircles.test.ts:47–55`; `adaptiveCoordinates.test.ts:75–76`; `transforms.ts:106,157,172` | Относительный допуск и защита знаменателя | Да |
| **`1e-11`** | `src/tests/equilateralGoldenSimulation.test.ts:15, 116` (`TOL_DEG`) | Угловой допуск в градусах | **Нет (пропущен)** |
| **`1e-10`** | `canonicalValidators.ts:37`, `inscribedCirclesModel.ts:502` | Значение по умолчанию `tolerance` (для углов фактически `180 * tolerance = 1.8e-8°`) | Да |
| **`1e-9`** | `src/tests/adaptiveCoordinates.test.ts:31–32` | Round-trip преобразование `world ↔ screen` | **Нет (пропущен)** |

---

## 6. Проверка графа зависимостей, сходства и статуса `DRP v0.1.1`

### 6.1. Граф зависимостей (`D-06`, `D-08`)

- **Ацикличность (`VERIFIED`):** вычислительный поток `(sideA, sideB) → calculateCanonicalEquilateralPythagoras → calculateInscribedCirclesModel → UI/validators` образует строгий **DAG (0 циклов)**. Ни один UI-компонент не пересчитывает `model` или `inscribed` локально (кроме `VerificationModal`, который использует `currentInscribed ?? calculateInscribedCirclesModel(currentModel)` как fallback и строит матрицу пресетов).
- **Условный класс эквивалентности (`DERIVED`):** цепочка
  $$a^2+b^2=c^2 \iff S_a+S_b=S_c \iff r_a^2+r_b^2=r_c^2 \iff L_a^2+L_b^2=L_c^2 \iff C_a+C_b=C_c$$
  корректно зафиксирована как **условная** при $(a,b)\in\mathbb{R}_{>0}^2$ и фиксированных положительных $k_S, k_r, k_L, k_C > 0$, а не как причинно-следственная стрелка или AST-изоморфизм.
- **Пропущенное ребро в Mermaid (`D-06`):** в [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md):83–94 в подграфе `Coefs` отсутствует доказанное ребро `KL -.-> KFILL` ($k_{\text{fill}} = k_L / 3$), хотя оно присутствует в [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md):86. Также в §3 используются обычные стрелки `-->` для `AREA_S --> FILL_INV` и `ANGLES --> SHARE_C` без типового различия.
- **Неявная аксиома (`D-08`):** стрелка `AX_O ==> PYTH` (от $\angle O = 90^\circ$ к $a^2+b^2=c^2$) опирается на **неявный внешний постулат** — евклидовость плоскости (аксиому параллельных). В гиперболической или сферической геометрии из $\angle O = 90^\circ$ теорема Пифагора не следует.

### 6.2. Дисциплина сходства (`UMFP.SCH.*`, 5 кластеров)

Все 5 кластеров `structuralSchemaId` (`.A4FC92`, `.52CEB5`, `.669652`, `.9F3CD2`, `.36A454`) в [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) проверены (`VERIFIED`):
- Уровень **`STRUCTURAL_ISOMORPHISM`** строго отделён от **`MATHEMATICAL_EQUIVALENCE`**.
- Зафиксированы реальные контрпримеры:
  - В кластере `.52CEB5` ($x + y = z$): формула $L_a + L_b = L_c$ синтаксически изоморфна $S_a + S_b = S_c$, но **ложна** (верно строгое $L_a + L_b > L_c$).
  - В кластере `.36A454` ($u = k \cdot v^2$): символ `S` в `umfp-core 0.1.x` (`F-BASE-07`) означает площадь **круга** ($\pi r^2$), тогда как в PT3E $S_x$ — площадь **равностороннего треугольника** ($\frac{\sqrt{3}}{4}x^2$), а площадь круга обозначается $C_x$.

### 6.3. Статус `DRP v0.1.1` и мелкие текстовые дрейфы (`D-06`, `D-07`)

- **Статус `DRP v0.1.1` (`VERIFIED`):** во всех актуальных документах `DRP v0.1.1`, `CoefficientPassport` и `ExperimentRecord` последовательно обозначены как **черновые спецификации (draft RFC, Phase B отложена)**. JSON-валидатор не реализован, `umfp-core 0.1.x` не модифицировался, 34 хэша `FormulaPassport` воспроизведены корректно.
- **Нехэшированные записи (`UNVERIFIED`):** `PTH-003` ($A = \frac{\pi}{4}s^2$, окружность в квадрате) и `EQ-COEF-01` (`RAD2DEG = 180/\pi`).
- **Дрейф символа доли площади (`D-06`):** в [`DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md):149,153 используется **`w_a`**, тогда как в [`MATHEMATICAL_MODEL.md`](./MATHEMATICAL_MODEL.md):91–114 и [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md) — **$\sigma_a$**.
- **Устаревшие подписи версии (`D-06`):** строка `DRP v0.1` (вместо `DRP v0.1.1`) сохранилась в [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md):287 и [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md):127 *(исторические упоминания Этапа 6 в [`RESEARCH_HISTORY.md`](./RESEARCH_HISTORY.md):62,70 корректны и правки не требуют)*.

---

## 7. Сводка рекомендаций (отложены до решения автора)

1. **`D-01` (приоритет высокий для синхронности с кодом):** в `CANONICAL_NOTATION.md` заменить `EQUILATERAL_HEIGHT_FACTOR` → `EQUILATERAL_ALTITUDE_FACTOR` и `RAD_TO_DEG` → `RAD2DEG (non-exported)`.
2. **`D-03`:** переименовать заголовок §3 в `MATHEMATICAL_VERIFICATION_REPORT.md` на *«Отображение 19 записей runtime-валидаторов на доказательства и тесты»*, явно вынести `IC-10` как пертурбационный прогон, отметить отсутствие `IC-INV-03` среди 19 записей и добавить пороги `1e-11` (`TOL_DEG`) и `1e-9` (world↔screen).
3. **`D-04`:** переименовать §6 в `COEFFICIENT_SYSTEM.md` в *«Характеристики локальной чувствительности и масштабирования (не коэффициенты связности)»* с указанием размерностей $\partial_a S_c \sim L$, $\partial_a C_c \sim L$, $\partial_a \sigma_a \sim L^{-1}$.
4. **`D-05`:** добавить в `MATHEMATICAL_FORMULA_INVENTORY.md` пояснение «62 записи ≈ 78+ атомарных выражений», кросс-ссылку на `F-EQ-01` ($h = \frac{\sqrt{3}}{2}s$) и подслой `VERIFICATION` для `VER-01..10`.
5. **`D-02` & `D-06`:** обновить 2 UI-ссылки (`App.tsx:128`, `VerificationModal.tsx:38,43,48`), унифицировать `w_a → \sigma_a`, заменить 2 устаревших `DRP v0.1 → DRP v0.1.1` и добавить ребро `KL -.-> KFILL` в Mermaid-подграф `MATHEMATICAL_DEPENDENCY_GRAPH.md`.

---

## 8. Открытые вопросы к автору

1. Нужно ли на следующем этапе (перед публикацией GitHub-репозитория) применить пакет точечных правок `D-01..D-06` к документам Этапа 2, или оставить документацию Этапа 2 как есть и приложить данный аудит?
2. Стоит ли в будущем добавлять `IC-INV-03` ($r_a+r_b>r_c$, $L_a+L_b>L_c$) как **20-ю** запись runtime-валидатора (не меняя математику) или оставить текущую границу `9 + 10 = 19`?
3. Следует ли сохранять 4 класса формул (`BASE`, `COUPLING`, `AUXILIARY`, `CONVERSION`) с ортогональным тегом `VERIFICATION`, либо выделить `VERIFICATION` в 5-й самостоятельный класс в реестре PT3E?
4. Нужно ли прогнать `PTH-003` ($A = \frac{\pi}{4}s^2$) и `EQ-COEF-01` (`RAD2DEG = 180/\pi`) через `umfp-core 0.1.x` на фазе B или оставить `EQ-COEF-01` вне `CoefficientPassport` без хэша?
