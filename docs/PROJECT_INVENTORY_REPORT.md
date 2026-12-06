# Отчёт о полной инвентаризации проекта, восстановлении математического ядра и подготовке к публикации (First Pass)

**Предварительное (рабочее) название проекта:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**) — *Пифагоров треугольник с тремя равносторонними надстройками*  
**Предварительное (рабочее) имя GitHub-репозитория:** `pythagorean-triangle-three-equilateral-extensions`  
**Важное разграничение:** проект посвящён **геометрической конструкции** (один прямоугольный треугольник $\triangle OAB$ с тремя внешними равносторонними треугольниками $T_a, T_b, T_c$ и их вписанными окружностями $K_a, K_b, K_c$), а **не** целочисленным пифагоровым тройкам (*Pythagorean Triples*).  
**Текущее техническое имя апплета (`metadata.json`, не изменялось):** `Pythagoras Equilateral Triangle Geometry Lab` (`package.json`: `"react-example"`, `"version": "0.0.0"`).  
**Режим работы:** Первый исследовательско-документальный проход. Исходный код (`src/`), `umfp-core`, канон `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`, исходные `README.md`/`README_RU.md` и все 11 ранее существовавших файлов в `docs/` **не изменялись и не удалялись**. Пустые каталоги и фиктивные документы **не создавались**.

---

## 1. Полный перечень найденных файлов и их назначение

На момент начала инвентаризации в рабочем пространстве (без `node_modules/`, `dist/`, `.aistudio/`) обнаружено **62 файла**: `10` в корне, `11` в `docs/`, `2` PNG в `public/assets/aistudio/`, `39` в `src/`.  
*(Примечание: каталог `.git` отсутствует; контейнер сбросил mtime всех файлов на `2026-12-06 15:15 UTC`.)*

### 1.1. Корневые файлы (10)

| Файл | Размер (байт) | Назначение | Статус |
| :--- | ---: | :--- | :--- |
| `README.md` | 4 299 | Англоязычный README (описывает только базовые треугольники `T_x`, 4 модуля, 9 инвариантов, 4 дока) | **Устарел** (до слоя `K_x` и UMFP) |
| `README_RU.md` | 6 022 | Русскоязычный README (аналогичный срез) | **Устарел** (до слоя `K_x` и UMFP) |
| `package.json` | 986 | Зависимости и npm-скрипты (`dev`, `build`, `preview`, `clean`, `lint`, `test`) | **Требует очистки перед публикацией** |
| `metadata.json` | 455 | Метаданные апплета AI Studio (`Pythagoras Equilateral Triangle Geometry Lab`) | Служебный (не переименовывать в AI Studio) |
| `index.html` | 1 644 | HTML-точка входа (title, meta, KaTeX/Vite root) | Актуален |
| `tsconfig.json` | 561 | Конфигурация TypeScript | Актуален |
| `vite.config.ts` | 1 476 | Конфигурация Vite (порт 3000) | Актуален |
| `.env.example` | 445 | Шаблон переменных среды (`GEMINI_API_KEY`, `APP_URL`) — в `src/` не используются | Шаблон среды |
| `.gitignore` | 73 | Исключения git | Актуален (минимальный) |
| `bun.lock` | 69 010 | Lock-файл Bun при использовании `npm` в инструкциях | Неоднородность пакетного менеджера |

### 1.2. Документация в `docs/` (11 существовавших файлов)

| Файл | Строк | Размер | Назначение | Статус |
| :--- | ---: | ---: | :--- | :--- |
| `docs/MATHEMATICAL_FORMULA_INVENTORY.md` | 192 | 37 920 | Полная инвентаризация: **62** формулы модели/верификации (`A–H`, вкл. `7` категории E = `6 E1 + 1 E2`) + **12** формул визуализации (`VIS-01..12`) | **Актуален (`v0.1.1`)** |
| `docs/DYNAMIC_RELATIONS_CATALOG.md` | 176 | 25 194 | Каталог 6 геометрических коэффициентов (`COEF-KH..KFILL`), 12 динамических отношений (`DR-01..12`), масштабирование $y=kx$ vs $y=kx^2$, производные, эластичности, переход $(4,3)\to(6,3)$ | **Актуален (`v0.1.1`)** |
| `docs/MATHEMATICAL_DEPENDENCY_GRAPH.md` | 228 | 16 835 | Типизированный граф зависимостей (ASCII + Mermaid), 4 типа рёбер, классы эквивалентности, матрица коэффициентов, граница слоёв и UI-петли | **Актуален (`v0.1.1`)** |
| `docs/UMFP_FORMULA_PASSPORT_MAPPING.md` | 157 | 24 613 | Реальный прогон 34 формул через `generatePassport()` (`umfp-core 0.1.x`), 5 кластеров `UMFP.SCH.*`, 3-уровневая классификация сходства/эквивалентности, заготовка `GEO-PYT-003` | **Актуален (`v0.1.1`)** |
| `docs/DYNAMIC_RELATION_PASSPORT_SPEC.md` | 1 303 | 69 163 | RFC `DRP v0.1.1`: двухслойный контракт (`MathematicalLaw` + `GeometricMechanism?`), `CoefficientPassport`, `ExperimentRecord`, таблица миграции, 3 валидных JSON-примера | **Актуален (`v0.1.1`)** |
| `docs/MATHEMATICAL_VERIFICATION_REPORT.md` | 287 | 30 871 | Этап G: 10 формальных 5-компонентных доказательств, отображение 19 runtime-инвариантов и 7 тестовых сьютов, сводка 20-точечного аудита и V-01 | **Актуален (`v0.1`)** |
| `docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md` | 129 | 20 866 | Журнал архитектурного ревью `v0.1.0 → v0.1.1`: проблемы, противоречия, принятые/отклонённые решения, открытые вопросы, риски | **Актуален (`v0.1.1`)** |
| `docs/MATHEMATICAL_MODEL.md` | 99 | 7 027 | Базовая аналитическая модель `△OAB` и `T_a, T_b, T_c`, эталонная таблица 8 случаев | **Частично устарел** (нет слоя `K_x`; §6 указывает 8 инвариантов вместо 9 и `1e-12` вместо `1e-10`) |
| `docs/CANONICAL_NOTATION.md` | 47 | 3 597 | Стандарт `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` и адаптер `CANONICAL_OPPOSITE_SIDE_V1` | **Частично устарел** (нет обозначений слоя `K_x`) |
| `docs/ARCHITECTURE_AND_COORDINATES.md` | 60 | 3 959 | Описание модулей `src/` и адаптивной сетки `1-2-5 × 10^k` | **Устарел** (3 несуществующих файла, 8 инвариантов, RU/EN вместо RU/UK/EN, 5 тестов вместо 7) |
| `docs/VERIFICATION_REPORT.md` | 44 | 3 786 | Ранний отчёт об аудите канона против `Four Circles` (5 сьютов, 8 инвариантов) | **Устарел** (исторически ценен как фиксация корневой причины ранней ошибки `a ↔ b`) |

### 1.3. Изображения в `public/assets/aistudio/` (2)

| Файл | Размер | Содержание | Назначение / статус |
| :--- | ---: | :--- | :--- |
| `_________________2026-12-04_21-50-45_c371e9b0.png` | 254 659 | Скриншот ранней **доканонической** версии стенда (`C (0,0)`, перепутанные `a`/`b`, `T_a` в IV кв., обрезанная вершина `E_c`) | Исторический артефакт аудита от `2026-12-04` (имя повреждено транслитерацией кириллицы) |
| `_________________2026-12-04_21-51-06_6d7b06a9.png` | 242 866 | Скриншот эталонного стенда **Pythagoras — Four Circles** (`01. Четыре круга` .. `05. Окружность Фалеса K_o`, квадраты `Q_a`, `K_i`, `Разбиение через I`) | Внешний эталон от `2026-12-04` |

### 1.4. Исходный код `src/` (39 файлов)

- **Точка входа (3):** `src/main.tsx`, `src/App.tsx` (15.9 KB), `src/index.css`.
- **Математическое ядро и канон `src/canonical/` (7):**
  - `types.ts` (135 строк) — типы `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` и теневого стандарта;
  - `semanticContract.ts` (175 строк) — канонические правила осей и таблица соответствий;
  - `canonicalEquilateralModel.ts` (263 строки) — чистая математика $\triangle OAB$ и $T_a, T_b, T_c$;
  - `canonicalValidators.ts` (284 строки) — **9** runtime-инвариантов (default `tolerance = 1e-10`);
  - `canonicalAdapter.ts` (211 строк) — двусторонний мост `OAB_V1 ↔ OPPOSITE_SIDE_V1`;
  - `inscribedCirclesModel.ts` (538 строк) — слой `INSCRIBED_CIRCLES_PROPORTIONALITY_V1` ($K_a, K_b, K_c$) + **10** runtime-инвариантов `IC-01..IC-10` (default `tolerance = 1e-10`);
  - `index.ts` (11 строк) — barrel-экспорт.
- **Координаты и утилиты математики (3):** `src/geometry/transforms.ts` (проекция мир ↔ SVG, автоподгонка, сетка `1-2-5 × 10^k`), `src/math/inputValidation.ts`, `src/math/presets.ts`.
- **Общие компоненты `src/components/common/` (3):** `Header.tsx`, `BottomToolbar.tsx`, `MathFormula.tsx` (KaTeX).
- **SVG-геометрия `src/components/geometry/` (5):** `GeometryBoard.tsx`, `CoordinateGrid.tsx`, `EquilateralTrianglesView.tsx`, `InscribedCirclesView.tsx`, `InteractivePoint.tsx`.
- **Панели и модалки `src/components/panels/` (8):** `ControlsPanel.tsx`, `GeometricModelPanel.tsx`, `PythagorasTheoremPanel.tsx`, `AreaExplorationPanel.tsx`, `InscribedCirclesPanel.tsx`, `ExperimentsPanel.tsx`, `NotationModal.tsx`, `VerificationModal.tsx`.
- **Локализация и типы (2):** `src/i18n/translations.ts` (82.4 KB; **RU / UK / EN**, 298 ключей × 3 языка), `src/types/lab.ts` (`LabModuleId` — **5** модулей, `SPDX-License-Identifier: MIT`).
- **Автотесты `src/tests/` (8 файлов = 7 сьютов + runner):** `equilateralGoldenSimulation.test.ts`, `legSwapSymmetry.test.ts`, `canonicalAdapterAndValidation.test.ts`, `adaptiveCoordinates.test.ts`, `inscribedCircles.test.ts`, `i18nCompleteness.test.ts`, `renderSmoke.test.ts`, `runAllTests.ts`.

---

## 2. Актуальные материалы

Полностью согласованы с текущим состоянием кода и между собой:
- Весь пакет `src/canonical/*.ts` и все 7 тестовых сьютов `src/tests/*.test.ts`.
- Пакет исследовательской спецификации `v0.1.1`: `MATHEMATICAL_FORMULA_INVENTORY.md`, `DYNAMIC_RELATIONS_CATALOG.md`, `MATHEMATICAL_DEPENDENCY_GRAPH.md`, `UMFP_FORMULA_PASSPORT_MAPPING.md`, `DYNAMIC_RELATION_PASSPORT_SPEC.md`, `DRP_ARCHITECTURE_REVIEW_V0_1_1.md`.
- Отчёт с формальными доказательствами: `MATHEMATICAL_VERIFICATION_REPORT.md` (`v0.1`).

## 3. Устаревшие материалы

| Документ | Срез создания | Что устарело |
| :--- | :--- | :--- |
| `docs/ARCHITECTURE_AND_COORDINATES.md` | После аудита канона `OAB_V1` | Указывает 3 несуществующих файла (`src/math/format.ts`, `src/math/domainClassifier.ts`, `src/utils/exportUtils.ts`), пропускает 10+ реальных файлов (весь слой `inscribedCircles*`, `i18nCompleteness.test.ts`, `common/*`), пишет «8 invariants», «bilingual RU/EN», 5 тестов. |
| `docs/VERIFICATION_REPORT.md` | После аудита канона `OAB_V1` | Описывает 5 сьютов и 8 инвариантов (до `boundary_side_incidence`, `inscribedCircles.test.ts`, `i18nCompleteness.test.ts`). |
| `docs/MATHEMATICAL_MODEL.md` | После аудита канона `OAB_V1` | Нет раздела про $K_a, K_b, K_c$; §6 пишет «Eight Runtime Invariants» и допуск `10^{-12}` вместо 9 инвариантов и `1e-10`. |
| `docs/CANONICAL_NOTATION.md` | После аудита канона `OAB_V1` | Нет символов слоя вписанных окружностей (`K_x`, `I_x`, `r_x`, `L_x`, `C_x`, `k_r`, `k_L`, `k_C`, `k_fill`). |
| `README.md` и `README_RU.md` | После добавления UK-локализации | Указывают 4 модуля вместо 5, 9 инвариантов вместо 19, ссылаются только на 4 старых документа (без слоя `K_x` и 7 UMFP/DRP-документов). |

## 4. Пересекающиеся / дублирующие документы

- `docs/VERIFICATION_REPORT.md` (ранний отчёт аудита канона) частично перекрывается с `docs/MATHEMATICAL_VERIFICATION_REPORT.md` (полный отчёт доказательств и аудитов). **Рекомендация:** не удалять, а сохранить ранний отчёт как историческое свидетельство исправления ориентации `OAB_V1` (или перенести в архивный подраздел после согласования).
- `README.md` и `README_RU.md` дублируют друг друга по структуре (двуязычная пара) и частично повторяют таблицы канона из `CANONICAL_NOTATION.md` и `MATHEMATICAL_MODEL.md`.
- Таблица 6 коэффициентов (`k_h..k_fill`) в сжатом виде присутствует в `MATHEMATICAL_FORMULA_INVENTORY.md`, `DYNAMIC_RELATIONS_CATALOG.md`, `MATHEMATICAL_DEPENDENCY_GRAPH.md` и `DRP_ARCHITECTURE_REVIEW_V0_1_1.md` (с `v0.1.1` значения и классификация синхронизированы, но выделенного `COEFFICIENT_SYSTEM.md` пока нет).

## 5. Зафиксированные противоречия (не исправлялись молча!)

| # | Где обнаружено | Что утверждается | Факт в коде / актуальных документах |
| :-: | :--- | :--- | :--- |
| **C-01** | `docs/ARCHITECTURE_AND_COORDINATES.md:16,17,28` | Перечислены `src/math/format.ts`, `src/math/domainClassifier.ts`, `src/utils/exportUtils.ts` | Этих 3 файлов в `src/` **не существует** (актуальный файл валидации — `src/math/inputValidation.ts`). |
| **C-02** | `docs/MATHEMATICAL_MODEL.md:88`, `docs/ARCHITECTURE_AND_COORDINATES.md:11`, `docs/VERIFICATION_REPORT.md:26` | 8 runtime-инвариантов | В `src/canonical/canonicalValidators.ts` фактически **9** инвариантов (пропущен `boundary_side_incidence`), плюс **10** в `inscribedCirclesModel.ts` (`IC-01..IC-10`) = **19** всего. |
| **C-03** | `docs/MATHEMATICAL_MODEL.md:98` | Допуск `10^{-12}` для `pythagorean_additive_area_law` | Default `tolerance` в `canonicalValidators.ts:37` и `inscribedCirclesModel.ts:502` равен **`1e-10`** (`1e-12` — порог в части assert'ов `equilateralGoldenSimulation.test.ts:14`). |
| **C-04** | `README.md:46`, `README_RU.md:46` | «4 interactive modules» | В `src/types/lab.ts` (`LabModuleId`) фактически **5** модулей (`geometric_model`, `pythagoras_theorem`, `area_exploration`, `inscribed_circles`, `experiments`). |
| **C-05** | `README.md:49`, `README_RU.md:49` | «9 live geometric invariants» | Фактически **19** (9 канонических + 10 `IC-01..IC-10`). |
| **C-06** | `docs/ARCHITECTURE_AND_COORDINATES.md:26` | «Bilingual RU / EN strings» | В `src/i18n/translations.ts` фактически **trilingual RU / UK / EN** (298 ключей × 3 языка). |
| **C-07** | `docs/ARCHITECTURE_AND_COORDINATES.md:29-35`, `docs/VERIFICATION_REPORT.md:24-30` | 5 тестовых сьютов | В `src/tests/` фактически **7** сьютов (плюс `runAllTests.ts`): пропущены `inscribedCircles.test.ts` и `i18nCompleteness.test.ts`. |
| **C-08** | `package.json:2,15,19,20,23` | `"name": "react-example"`, `"version": "0.0.0"`, зависимости `@google/genai`, `express`, `dotenv`, `motion` | Поиск по `src/` показал **0 импортов** этих 4 пакетов (остатки шаблона AI Studio). |
| **C-09** | Корень репозитория | `bun.lock` при `npm install` / `npm test` в README | Присутствует lock-файл Bun, отсутствует `package-lock.json`. |
| **C-10** | `src/` vs корень | Заголовки `SPDX-License-Identifier: MIT` в `src/*.ts` | Корневой файл `LICENSE` отсутствует. |
| **C-11** | Контекст задания vs фактический проект | Упоминаются паспорта `F01–F19`, квадраты, окружность Фалеса, разбиение площадей через инцентр и `Stage 7.2` | **В данном рабочем пространстве отсутствуют** (см. §6 ниже). |

## 6. Отсутствующие материалы (включая проверку `F01–F19` и `Stage 7.2`)

- **Паспорта формул `F01–F19` и материалы `Stage 7.2`:** автоматический поиск по всему `src/` и `docs/` вернул **0 совпадений** (`NONE_FOUND`).
  - *Важное наблюдение для сверки с автором (не выдаётся за доказанный факт о Remix):* перечисленные объекты — **квадраты `Q_a`**, **окружность Фалеса `K_o`**, **вписанный круг `K_i`**, **разбиение площадей через `I`** — буквально присутствуют на вкладках и слоях **соседнего эталонного стенда `Pythagoras — Four Circles`** (подтверждается скриншотом `public/assets/aistudio/...2026-12-04_21-51-06...png`: вкладки `01. Четыре круга`, `02. Тождество √K`, `03. Вписанный круг K_i`, `04. Спектральный анализ`, `05. Окружность Фалеса K_o`). В текущем же проекте (`PT3E`) находятся 62 формулы инвентаризации (`RT-*`, `EQ-*`, `IC-*`, `DYN-*`, `VER-*`), 34 воспроизведённых `umfp-core 0.1.x` хэша (`F-BASE-*`, `F-EQ-*`, `F-COEF-*`, `F-IC-*`, `F-TRIG-01`) и 19 runtime-инвариантов. Перед объединением необходимо проверить внешнее рабочее пространство Remix, чтобы **не смешать два разных стенда**.
- **Стандартные файлы GitHub-репозитория:** `LICENSE`, `CHANGELOG.md`, `.github/workflows/`.
- **Отдельные JSON-файлы паспортов:** каталогов `passports/formulas/`, `passports/coefficients/`, `passports/dynamic-relations/` и `experiments/experiment-records/` нет (сейчас 3 эталонных JSON встроены внутрь `docs/DYNAMIC_RELATION_PASSPORT_SPEC.md`).
- **Каталог схем `diagrams/`:** отсутствует (2 PNG-скриншота лежат в `public/assets/aistudio/` с повреждёнными кириллическими именами).
- **Отдельные документы из предварительного дерева:** `PROJECT_OVERVIEW.md`, `GEOMETRIC_CONSTRUCTION.md`, `CANONICAL_COORDINATE_MODEL.md`, `COEFFICIENT_SYSTEM.md` (их содержание частично распределено по существующим `docs/`).
- **История Git (`.git`):** отсутствует в контейнере AI Studio.

## 7. Результаты исследования, ещё не оформленные как отдельные артефакты

1. Систематическое разделение 62 формул на **Формулы оснований (Base Formulas)** и **Формулы связности (Coupling / Relation Formulas)** — зафиксировано в §10 настоящего отчёта, но ещё не вынесено в `MATHEMATICAL_FORMULA_INVENTORY.md` (т.к. исходные доки в первом проходе не редактируются).
2. Отдельный документ `COEFFICIENT_SYSTEM.md` (постоянные, параметрические и динамические коэффициенты + граф межкоэффициентных тождеств, включая $k_{\text{fill}} = k_L / 3$).
3. Отдельная карточка `GEO-PYT-003.md` для внешнего `insight-bank` (сейчас только заготовка в `UMFP_FORMULA_PASSPORT_MAPPING.md` §7).
4. Мост-следствие между `PT3E` и `Four Circles` ($r_a + r_b - r_c = \frac{\sqrt{3}}{3} r_{\triangle OAB}$, $L_a + L_b - L_c = \frac{2\pi}{\sqrt{3}} r_{\triangle OAB}$) — доказано в `MATHEMATICAL_VERIFICATION_REPORT.md` (Доказательство 8), но пока не имеет отдельного паспорта/записи в каталоге `DR-*`.
5. Обновлённый `README.md` / `README_RU.md` в корне (черновик подготовлен в [`docs/README_PT3E_DRAFT.md`](./README_PT3E_DRAFT.md) без перезаписи исходных файлов).

## 8. Сведения, которые нельзя подтвердить по доступным материалам

- Точные даты, время и авторы промежуточных правок (отсутствует `.git`, контейнер обнулил `mtime` на `2026-12-06 15:15 UTC`).
- Состав, наличие и принадлежность паспортов `F01–F19` и артефактов `Stage 7.2` во внешнем окружении Remix.
- Точные хэши `umfp-core 0.1.x` для `PTH-003` (`A = (π/4)s²`) и `EQ-COEF-01` (`RAD2DEG = 180/π`) — статус `UNVERIFIED` (не входили в исходный прогон 34 выражений).
- Интерактивное поведение указателя (drag, DPR, реальные bounding boxes шрифтов) в живом Chromium/Firefox — headless-браузер отсутствует в песочнице.
- Научная новизна (приоритет относительно внешней математической литературы) — сравнительный литературный обзор не проводился.

---

## 9. Восстановленное математическое ядро (Этап 2)

Проверено непосредственно по `src/canonical/canonicalEquilateralModel.ts` и `src/canonical/inscribedCirclesModel.ts` (канон `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`, область $(a, b) \in \mathbb{R}_{>0}^2$).

### 9.1. Базовый прямоугольный треугольник $\triangle OAB$

| Объект / величина | Формула / координаты | Статус | Источник в коде |
| :--- | :--- | :---: | :--- |
| Вершины | $O=(0,0),\quad A=(0,a) \in +Oy,\quad B=(b,0) \in +Ox$ | `VERIFIED` *(аксиома канона)* | `canonicalEquilateralModel.ts:56-58` |
| Катеты и гипотенуза | $OA = a > 0,\quad OB = b > 0,\quad c = AB = \sqrt{a^2+b^2}$ (`Math.hypot`) | `VERIFIED` (`PTH-001`) | `canonicalEquilateralModel.ts:54` |
| Теорема Пифагора | $a^2 + b^2 = c^2$ | `VERIFIED` | `semanticContract.ts:38` |
| Острые углы | $\alpha = \angle OAB = \operatorname{atan2}(b, a),\quad \beta = \angle OBA = \operatorname{atan2}(a, b),\quad \alpha+\beta=\frac{\pi}{2}$ | `DERIVED` | `canonicalEquilateralModel.ts:61-64` |
| Параметр формы | $t = \dfrac{b}{a} = \tan\alpha,\quad \rho = \dfrac{a}{b} = \dfrac{1}{t} = \tan\beta$ | `VERIFIED` *(определение)* | `canonicalEquilateralModel.ts:69,91` |
| Периметр и площадь | $P_\triangle = a+b+c,\quad p = \dfrac{P_\triangle}{2},\quad S_{\triangle OAB} = \dfrac{1}{2}ab$ | `VERIFIED` | `canonicalEquilateralModel.ts:66-68` |

### 9.2. Три внешних равносторонних треугольника ($T_a, T_b, T_c$)

| Объект | Квадрант / сторона | Внешняя вершина $E_x$ | Центроид $G_x$ (= инцентр $I_x$) | Высота $h_x$ | Площадь $S_x$ | Статус |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| **$T_a = \triangle OAE_a$** | II кв. ($x \le 0$), на $OA$ | $\left(-\frac{\sqrt{3}}{2}a,\ \frac{a}{2}\right)$ | $\left(-\frac{\sqrt{3}}{6}a,\ \frac{a}{2}\right)$ | $\frac{\sqrt{3}}{2}a$ | $\frac{\sqrt{3}}{4}a^2$ | `DERIVED` |
| **$T_b = \triangle OBE_b$** | IV кв. ($y \le 0$), на $OB$ | $\left(\frac{b}{2},\ -\frac{\sqrt{3}}{2}b\right)$ | $\left(\frac{b}{2},\ -\frac{\sqrt{3}}{6}b\right)$ | $\frac{\sqrt{3}}{2}b$ | $\frac{\sqrt{3}}{4}b^2$ | `DERIVED` |
| **$T_c = \triangle ABE_c$** | I кв. внеш. ($ax+by \ge ab$), на $AB$ | $\left(\frac{b+\sqrt{3}a}{2},\ \frac{a+\sqrt{3}b}{2}\right)$ | $\left(\frac{b}{2}+\frac{\sqrt{3}}{6}a,\ \frac{a}{2}+\frac{\sqrt{3}}{6}b\right)$ | $\frac{\sqrt{3}}{2}c$ | $\frac{\sqrt{3}}{4}c^2$ | `DERIVED` |

- Строгая внешность (`EQ-INV-03`, `DERIVED`): $E_{a,x} < 0$, $E_{b,y} < 0$, $a E_{c,x} + b E_{c,y} - ab = \frac{\sqrt{3}}{2}c^2 > 0$.
- Суммарная площадь (`EQ-DER-02`, `DERIVED`): $S_{\text{total}} = S_{\triangle OAB} + S_a + S_b + S_c$.
- Периметр каждого равностороннего треугольника (`EQ-BASE-01`, `VERIFIED`): $P_{\text{eq}}(s) = 3s$.

### 9.3. Вписанные окружности ($K_a, K_b, K_c$)

В `inscribedCirclesModel.ts` инцентр $I_x$ вычисляется конструктивно как взвешенное среднее вершин по длинам противоположных сторон (`IC-CON-01`), а точки касания — ортогональными проекциями на 3 стороны (`IC-CON-02`). Для равностороннего треугольника со стороной $s \in \{a, b, c\}$:

- **Радиус (`IC-DER-01`, `DERIVED`):** $r(s) = \dfrac{2S}{P} = \dfrac{\sqrt{3}}{6}s = \dfrac{h}{3} = k_r s$, $\quad d(s) = 2r(s)$.
- **Длина окружности (`IC-DER-02`, `DERIVED`):** $L(s) = 2\pi r(s) = \dfrac{\pi}{\sqrt{3}}s = k_L s$.
- **Площадь круга (`IC-DER-03`, `DERIVED`):** $C(s) = \pi r(s)^2 = \dfrac{\pi}{12}s^2 = k_C s^2$.
- **Доля заполнения (`IC-COEF-04`, `DERIVED`):** $\dfrac{C(s)}{S(s)} = \dfrac{\pi}{3\sqrt{3}} = k_{\text{fill}} \approx 0.6045997881$.

### 9.4. Ключевые зависимости и строгие неравенства (с эталоном `(4, 3, 5)`)

| Утверждение | Формула | Статус | Замечание |
| :--- | :--- | :---: | :--- |
| Аддитивность площадей треугольников | $S_c = S_a + S_b$ | `DERIVED` | `(4,3,5)`: `6.928203 + 3.897114 = 10.825318` |
| Пропорциональность радиусов | $r_a/a = r_b/b = r_c/c = \sqrt{3}/6$ | `DERIVED` | Линейный класс ($m=1$) |
| Пропорциональность длин окружностей | $L_a/a = L_b/b = L_c/c = \pi/\sqrt{3}$ | `DERIVED` | Линейный класс ($m=1$) |
| **Запрет линейной аддитивности** | **$r_a + r_b > r_c$**, **$L_a + L_b > L_c$** | `DERIVED` | $r_c = r_a+r_b$ и $L_c = L_a+L_b$ **строго ложны** при $a,b>0$! |
| Пифагоров закон квадратов радиусов | $r_c^2 = r_a^2 + r_b^2$ | `DERIVED` | Квадраты имеют однородность $m=2$ |
| Пифагоров закон квадратов длин | $L_c^2 = L_a^2 + L_b^2$ | `DERIVED` | Квадраты имеют однородность $m=2$ |
| Аддитивность площадей кругов | $C_c = C_a + C_b$ | `DERIVED` | `(4,3,5)`: `4.188790 + 2.356194 = 6.544985` |
| Нормированные доли площадей | $\frac{S_a}{S_c} = \frac{C_a}{C_c} = \cos^2\alpha,\ \frac{S_b}{S_c} = \frac{C_b}{C_c} = \sin^2\alpha$ | `DERIVED` | Сумма равна $1$; при `(4,3,5)`: `0.64 / 0.36` |
| Мост избытков к $K_i$ (`Four Circles`) | $r_a+r_b-r_c = \frac{\sqrt{3}}{3}r_{\triangle OAB}$, $L_a+L_b-L_c = \frac{2\pi}{\sqrt{3}}r_{\triangle OAB}$ | `DERIVED` | $r_{\triangle OAB}=(a+b-c)/2$; при `(4,3,5)`: `0.577350` и `3.627599` |
| Сравнение с квадратами (`PTH-003`) | $A_{\text{sq}}(s) = \frac{\pi}{4}s^2 = 3 C(s)$ | `ANALOGY` *(как геом. семейства)* / `DERIVED` *(как $A=3C$)* | Хэш `PTH-003` в `umfp-core` не снимался (`UNVERIFIED`) |

*(Гипотезы со статусом `CONJECTURE` в текущей математической модели отсутствуют.)*

---

## 10. Реестр исследовательских новаций (Этап 3)

*(Ниже зафиксированы концептуально-архитектурные направления проекта без неподтверждённых заявок на внешний научный приоритет.)*

### 10.1. Формулы оснований (*Base Formulas*) vs Формулы связности (*Coupling / Relation Formulas*)

| Тип | Определение | Примеры из `PT3E` (по `MATHEMATICAL_FORMULA_INVENTORY.md`) |
| :--- | :--- | :--- |
| **Формулы оснований (`Base Formulas`)** | Описывают **отдельный** геометрический объект или фигуру изолированно, вне её сцепления с другими объектами системы. | **$\triangle OAB$:** $P_\triangle=a+b+c$ (`RT-DER-05`), $S_\triangle=\frac{1}{2}ab$ (`RT-DER-06`), метрика $d(P,Q)$ (`RT-BASE-04`). **Один равност. $\triangle(s)$:** $P_{\text{eq}}=3s$ (`EQ-BASE-01`), $h=\frac{\sqrt{3}}{2}s$ (`EQ-CON-03`), $S=\frac{\sqrt{3}}{4}s^2$ (`EQ-BASE-02`). **Одна окружность $(r)$:** $d=2r$ (`IC-BASE-01`), $L=2\pi r$ (`IC-BASE-02`), $C=\pi r^2$ (`IC-BASE-03`). |
| **Формулы связности (`Coupling / Relation Formulas`)** | Описывают математические отношения, возникающие **между несколькими основаниями** вследствие их совместного геометрического крепления (общих сторон $a,b,c$, вписанности $K_x \subset T_x$ и условия $\angle O = 90^\circ$). | **Внутри $\triangle OAB$:** $a^2+b^2=c^2$ (`RT-BASE-02`), $\alpha+\beta=90^\circ$ (`RT-INV-01`). **Между $T_x$ и $K_x$:** $r(s)=\frac{\sqrt{3}}{6}s$ (`IC-DER-01`), $L(s)=\frac{\pi}{\sqrt{3}}s$ (`IC-DER-02`), $C(s)=\frac{\pi}{12}s^2$ (`IC-DER-03`), $C/S = k_{\text{fill}}$. **Между тремя надстройками:** $S_c=S_a+S_b$ (`EQ-INV-01`), $r_c^2=r_a^2+r_b^2$ (`IC-INV-04`), $L_c^2=L_a^2+L_b^2$ (`IC-INV-05`), $C_c=C_a+C_b$ (`IC-INV-06`), $r_a/a=r_b/b=r_c/c$ (`IC-INV-01`), $L_a/a=L_b/b=L_c/c$ (`IC-INV-02`), $r_a+r_b>r_c$, $L_a+L_b>L_c$ (`IC-INV-03`), доли $\cos^2\alpha, \sin^2\alpha$ (`EQ-INV-02`, `IC-INV-06`). |

*(Примечание: формулы рендера `VIS-01..12` и численных невязок `VER-01..10` не относятся ни к `Base`, ни к `Coupling` — они образуют отдельные слои визуализации и верификации.)*

### 10.2. Трёхуровневая система коэффициентов связности

| Класс коэффициента | Природа | Экземпляры в `PT3E` | Примечание |
| :--- | :--- | :--- | :--- |
| **Постоянные** | Инвариантны на всей области $(a,b)\in\mathbb{R}_{>0}^2$ ($m=0$) | $k_h=\frac{\sqrt{3}}{2}$, $k_S=\frac{\sqrt{3}}{4}$, $k_r=\frac{\sqrt{3}}{6}$, $k_L=\frac{\pi}{\sqrt{3}}$, $k_C=\frac{\pi}{12}$, $k_{\text{fill}}=\frac{\pi}{3\sqrt{3}}$ | Входят в `CoefficientPassport`. *(Константа `RAD2DEG=180/π` — `UNIT_CONVERSION`, исключена!)* |
| **Параметрические** | Зависят от **формы** $(t=b/a,\ \alpha)$, но инвариантны при гомотетии $\lambda>0$ ($m=0$) | $t=b/a$, $\rho=a/b$, $\cos\alpha=a/c$, $\sin\alpha=b/c$, доли $\sigma_a=\cos^2\alpha=\frac{1}{1+t^2}$, $\sigma_b=\sin^2\alpha=\frac{t^2}{1+t^2}$, $S_a/S_b=1/t^2$ | Управляют распределением величин между катетами и гипотенузой. |
| **Динамические** | Описывают **локальный отклик** при изменении $(a,b)$ или $\lambda$ | Частные производные ($\partial_a c=\cos\alpha$, $\partial_a r_c=k_r\cos\alpha$, $\partial_a C_c=\partial_a C_a=\frac{\pi}{6}a$, $\partial_a w_a=\frac{2ab^2}{c^4}$), эластичности ($E_a(r_c)=\cos^2\alpha$, $E_a(C_c)=2\cos^2\alpha$, $E_a+E_b=m$), масштабные множители $\lambda^0, \lambda^1, \lambda^2$ | Не являются самостоятельными законами без исходных формул и области дифференцируемости. |

### 10.3. Прочие зафиксированные новации
- **Двухслойный `DynamicRelationPassport` (`DRP v0.1.1`):** `MathematicalLaw` (чистый закон без осей, вершин и UI) + опциональный `GeometricMechanism` (конкретный канон, 8 полей, ссылки на формулы без дублирования).
- **Разделение `FormulaPassport` vs `CoefficientPassport`:** `FormulaPassport` описывает *выражение* (`canonicalExact`, AST, `CONSTANT_REGISTRY`), `CoefficientPassport` — *функциональную роль* коэффициента без дублирования `exactExpression` и `baseConstants`.
- **Четырёхсостоянная классификация эквивалентности:** `SYMBOLIC_SIMILARITY` | `STRUCTURAL_ISOMORPHISM` | `MATHEMATICAL_EQUIVALENCE` (только с `domain`, `preconditions`, `proofMethod`, `proofRef`) | `UNVERIFIED`.
- **Граф отношений коэффициентов (подтверждён определениями):**
  - $k_S = \frac{1}{2}k_h$, $\;k_r = \frac{1}{3}k_h = \frac{2}{3}k_S$, $\;k_L = 2\pi k_r = \frac{2\pi}{3}k_h$,
  - $k_C = \pi k_r^2 = \frac{k_L^2}{4\pi} = \frac{\pi}{9}k_h^2 = \frac{4\pi}{9}k_S^2 = k_{\text{fill}}\cdot k_S$,
  - $k_{\text{fill}} = \frac{k_C}{k_S} = \frac{k_L}{3} = \frac{2\pi}{3}k_r = \frac{2\pi}{9}k_h = \frac{4\pi}{9}k_S$.
- **Два порождающих класса однородности:** $y=kx$ ($m=1 \Rightarrow y_c^2=y_a^2+y_b^2$, $y_a+y_b>y_c$) vs $y=kx^2$ ($m=2 \Rightarrow y_c=y_a+y_b$), строго разделяющие размерность и степень однородности.

---

## 11. Предлагаемая окончательная структура GitHub-репозитория (Этап 4)

Скорректирована под **фактически существующие материалы** — без пустых каталогов и фиктивных заглушек:

```text
pythagorean-triangle-three-equilateral-extensions/   # (рабочее имя)
├── README.md                          # ← заменить из docs/README_PT3E_DRAFT.md после согласования
├── README_RU.md                       # ← обновить синхронно после согласования
├── LICENSE                            # [СОЗДАТЬ: MIT, согласовано с SPDX в src/]
├── CHANGELOG.md                       # [СОЗДАТЬ при релизе v0.1.0]
├── package.json                       # [ОЧИСТИТЬ name/version и неиспользуемые зависимости]
├── index.html, tsconfig.json, vite.config.ts, .gitignore
│
├── docs/
│   ├── PROJECT_INVENTORY_REPORT.md    # ✓ создан (полная инвентаризация + новации)
│   ├── RESEARCH_HISTORY.md            # ✓ создан (доказательная хронология)
│   ├── MATHEMATICAL_MODEL.md          # [ОБНОВИТЬ: добавить K_x, 9 инвариантов, tol=1e-10]
│   ├── CANONICAL_NOTATION.md          # [ОБНОВИТЬ: добавить символы K_x, I_x, r_x, L_x, C_x]
│   ├── ARCHITECTURE_AND_COORDINATES.md# [ОБНОВИТЬ: убрать 3 несущ. файла, добавить K_x и UK]
│   ├── MATHEMATICAL_FORMULA_INVENTORY.md   # ✓ актуален (v0.1.1; далее разметить Base/Coupling)
│   ├── DYNAMIC_RELATIONS_CATALOG.md        # ✓ актуален (v0.1.1)
│   ├── MATHEMATICAL_DEPENDENCY_GRAPH.md    # ✓ актуален (v0.1.1)
│   ├── UMFP_FORMULA_PASSPORT_MAPPING.md    # ✓ актуален (v0.1.1)
│   ├── DYNAMIC_RELATION_PASSPORT_SPEC.md   # ✓ актуален (v0.1.1)
│   ├── MATHEMATICAL_VERIFICATION_REPORT.md # ✓ актуален (10 доказательств)
│   ├── DRP_ARCHITECTURE_REVIEW_V0_1_1.md   # ✓ актуален (журнал ревью)
│   └── archive/
│       └── VERIFICATION_REPORT_CANON_AUDIT.md  # ← перенос раннего VERIFICATION_REPORT.md
│
├── diagrams/                          # [СОЗДАТЬ только при переносе/создании реальных схем]
│   └── (переименованные PNG аудита или экспорт SVG из стенда)
│
└── src/                               # ✓ готовый рабочий стенд (39 файлов, 7 тест-сьютов)
```

> **Почему `passports/` и `experiments/experiment-records/` НЕ включены в Фазу A:** до согласования RFC `DRP v0.1.1` и создания валидатора эти каталоги были бы пустыми. Их следует добавлять в **Фазе B** вместе с извлечением JSON-файлов (`DRP-PYT-IC-001.json`, `COEF-*.json`, `EXP-PYT-IC-2026-001.json`) из спецификации.  
> **Почему не созданы отдельные `PROJECT_OVERVIEW.md`, `GEOMETRIC_CONSTRUCTION.md`, `CANONICAL_COORDINATE_MODEL.md`:** их содержание уже компактно покрыто `README.md`, `MATHEMATICAL_MODEL.md` и `CANONICAL_NOTATION.md`; дробление породило бы лишнее дублирование. Выделить `COEFFICIENT_SYSTEM.md` имеет смысл в Фазе B.

---

## 12. Список открытых вопросов

1. **Происхождение `F01–F19` и `Stage 7.2`:** подтвердить, относятся ли эти паспорта к внешнему Remix-проекту **`Pythagoras — Four Circles`** (квадраты, окружность Фалеса, $K_i$) или есть отдельная ветка с файлами для `PT3E`.
2. **Утверждение рабочего названия:** закрепляем ли `Pythagorean Triangle — Three Equilateral Extensions (PT3E)` / `pythagorean-triangle-three-equilateral-extensions`?
3. **Разметка `Base` vs `Coupling`:** добавлять ли колонку `Base / Coupling` прямо в `MATHEMATICAL_FORMULA_INVENTORY.md` на следующем проходе?
4. **Открытые вопросы `DRP v0.1.1`** (подробно в `DRP_ARCHITECTURE_REVIEW_V0_1_1.md` §7): повышение `AREA_RATIO` до базового enum в `v0.2`; порог включения тривиальных множителей (`3`, `2`, `2π`) в `CoefficientPassport`; строгие неравенства и `domainHint` в `umfp-core`; хэши `PTH-003` и `RAD2DEG` (`UNVERIFIED`); утверждение `GEO-PYT-003`.
5. **Очистка `package.json` и `bun.lock`:** удалять ли неиспользуемые шаблон-зависимости (`@google/genai`, `express`, `dotenv`, `motion`) и `.env.example` при экспорте в самостоятельный GitHub-репозиторий (оставляя копию AI Studio совместимой со средой)?
6. **Лицензия:** подтвердить публикацию под **MIT** (уже указано в `SPDX-License-Identifier: MIT` внутри `src/`).

---

## 13. План переноса и публикации в GitHub *(после согласования)*

1. **Этап 1 — Сверка с Remix:** проверить внешнюю копию `F01–F19` / `Stage 7.2` и разделить, что принадлежит `Four Circles`, а что — `PT3E`.
2. **Этап 2 — Синхронизация устаревших доков:** обновить `MATHEMATICAL_MODEL.md`, `CANONICAL_NOTATION.md`, `ARCHITECTURE_AND_COORDINATES.md`, переместить ранний `VERIFICATION_REPORT.md` в `docs/archive/`, добавить колонку `Base / Coupling` в инвентаризацию.
3. **Этап 3 — Замена `README.md` / `README_RU.md` и корневых файлов:** утвердить `docs/README_PT3E_DRAFT.md`, добавить `LICENSE` (MIT) и `CHANGELOG.md`, привести `diagrams/` в порядок (убрать повреждённые имена из `public/assets/aistudio/`).
4. **Этап 4 — Очистка сборки для GitHub:** обновить `package.json` (`name`, `version: "0.1.0"`, убрать неиспользуемые зависимости в GitHub-копии), унифицировать lock-файл, добавить GitHub Actions (`npm ci && npm run lint && npm test && npm run build`).
5. **Этап 5 — Браузерная E2E-проверка:** прогнать живой drag вершин, SVG-экспорт и KaTeX-типографику в Chromium/Firefox.
6. **Этап 6 — Инициализация и публикация репозитория:** создать `pythagorean-triangle-three-equilateral-extensions`, проставить тег `v0.1.0`, перекрёстно связать с `Pythagoras-circles-Canon-Geometry-lab` и `universal-Mathematical-formula-Passport`.
7. **Этап 7 (Фаза B, отдельно) — Реализация паспортов:** после утверждения RFC `DRP v0.1.1` создать `passports/`, `experiments/experiment-records/` и CI-валидатор поверх неизменного `umfp-core`.
