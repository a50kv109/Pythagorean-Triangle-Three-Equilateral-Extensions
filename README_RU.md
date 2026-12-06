# Пифагоров треугольник с тремя равносторонними надстройками (PT3E)

> **Английское название:** *Pythagorean Triangle — Three Equilateral Extensions (**PT3E**)*  
> **Публичный GitHub-репозиторий:** [`a50kv109/Pythagorean-Triangle-Three-Equilateral-Extensions`](https://github.com/a50kv109/Pythagorean-Triangle-Three-Equilateral-Extensions) *(опубликован, открытый исходный код по [MIT License](./LICENSE))*  
> **Важное уточнение:** **PT3E** исследует **геометрическую конструкцию и систему математических отношений на ней** — один прямоугольный треугольник $\triangle OAB$ с тремя внешними равносторонними треугольниками ($T_a, T_b, T_c$) и их вписанными окружностями ($K_a, K_b, K_c$), а **не** целочисленные пифагоровы тройки (*Pythagorean Triples*). Проект является самостоятельным и **не объединяется** со смежным стендом [*Pythagoras — Four Circles*](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab).

[English version (`README.md`)](./README.md) | **Русская версия** | [Журнал изменений (`CHANGELOG.md`)](./CHANGELOG.md) | [Лицензия (`MIT`)](./LICENSE)

---

## 1. Главная исследовательская линия

Главная задача **PT3E** — **не** просто построение трёх равносторонних треугольников на сторонах прямоугольного. Проект направлен на **выявление системы математических отношений между простыми геометрическими основаниями** (при их сцеплении через общие стороны, касание и ортогональность) и на разработку формального, неинвазивного способа их описания поверх ядра [`umfp-core 0.1.x`](https://github.com/a50kv109/universal-Mathematical-formula-Passport):

- Строгое разделение **формул модели и верификации (`62`)** и **формул SVG/UI-визуализации (`12`, `VIS-01..12`)**.
- Ручная, математически обоснованная классификация всех 62 формул на **`BASE` (`9`)**, **`COUPLING` (`29`)**, **`AUXILIARY` (`21`)** и **`CONVERSION` (`3`)**.
- Трёхуровневая **система коэффициентов связности** (постоянные `COEF-KH..KFILL`, параметрические и динамические) с исключением коэффициента перевода единиц `RAD2DEG = 180/π`.
- Двухслойный черновик **Dynamic Relation Passport (`DRP v0.1.1` RFC)**: чистый закон `MathematicalLaw` отделён от координатной кинематики `GeometricMechanism`.
- Разграничение **`FormulaPassport`** (AST, выражения, константы) и **`CoefficientPassport`** (функциональная роль, граф межкоэффициентных связей).
- Четырёхуровневая таксономия сходства: `SYMBOLIC_SIMILARITY` $\not\Rightarrow$ `STRUCTURAL_ISOMORPHISM` $\not\Rightarrow$ `MATHEMATICAL_EQUIVALENCE` | `UNVERIFIED`.

---

## 2. Геометрическая конструкция и канон (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)

Область определения: строго положительные конечные вещественные катеты $(a, b) \in \mathbb{R}_{>0}^2$. Стартовый пресет: $(a, b, c) = (4, 3, 5)$.

```text
                      +Y
                       │               * E_c = ((b+√3·a)/2, (a+√3·b)/2)
                       │             ╱   ╲       T_c (Q-I внеш., янтарный #d97706)
                       │           ╱ (K_c) ╲     сторона c = √(a² + b²)
                       │         ╱           ╲
                 A(0,a)●━━━━━━━╱━━━━━━━━━━━━━━╲
               ╱ │     │╲                     ╱
             ╱   │     │  ╲  c              ╱
  E_a *    (K_a) │  a  │    ╲             ╱
  (Q-II)     ╲   │     │      ╲         ╱
  T_a (синий)  ╲ │     │        ╲     ╱
 ──────────────────────O━━━━━━━━━━●───────────────── +X
                       │╲   b   ╱ B(b,0)
                       │  ╲(K_b)╱  T_b (Q-IV, изумрудный #059669)
                       │    ╲ ╱
                       │     * E_b = (b/2, -√3·b/2)
```

- **Базовый треугольник:** $O = (0, 0)$ ($\angle AOB = 90^\circ$), $A = (0, a) \in +Oy$, $B = (b, 0) \in +Ox$, $c = |AB| = \sqrt{a^2 + b^2}$.
- **Острые углы и форма:** $\alpha = \angle OAB = \operatorname{atan2}(b, a)$, $\beta = \angle OBA = \operatorname{atan2}(a, b)$, $t = b/a = \tan\alpha$.
- **Внешние равносторонние треугольники (`CANONICAL_EQUILATERAL_EXTENSION_V1`):**
  - $T_a = \triangle OAE_a$ на $OA$ (**II квадрант**, $x \le 0$, синий `#2563eb`), $E_a = \left(-\frac{\sqrt{3}}{2}a,\ \frac{a}{2}\right)$.
  - $T_b = \triangle OBE_b$ на $OB$ (**IV квадрант**, $y \le 0$, изумрудный `#059669`), $E_b = \left(\frac{b}{2},\ -\frac{\sqrt{3}}{2}b\right)$.
  - $T_c = \triangle ABE_c$ на $AB$ (**внешняя область I квадранта**, $ax + by \ge ab$, янтарный `#d97706`), $E_c = \left(\frac{b+\sqrt{3}a}{2},\ \frac{a+\sqrt{3}b}{2}\right)$.
- **Вписанные окружности (`INSCRIBED_CIRCLES_PROPORTIONALITY_V1`):** $K_a \subset T_a,\ K_b \subset T_b,\ K_c \subset T_c$ строятся конструктивно (инцентр $I_x$ по взвешенным сторонам + ортогональные проекции на все 3 стороны).
- **Двунаправленный теневой адаптер (`canonicalAdapter.ts`):** биекция без потерь между `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` и школьной схемой `CANONICAL_OPPOSITE_SIDE_V1`.

---

## 3. Подтверждённые математические результаты

Все 10 пятикомпонентных доказательств и реестр статусов `S-01..S-17` приведены в [`docs/MATHEMATICAL_VERIFICATION_REPORT.md`](./docs/MATHEMATICAL_VERIFICATION_REPORT.md).

### Формулы на одной стороне ($s \in \{a, b, c\}$)

| Величина | Формула | Однородность $m$ | Постоянный коэффициент (`E1`) | Статус |
| :--- | :--- | :---: | :--- | :---: |
| Высота треугольника | $h(s) = k_h s$ | $1$ | $k_h = \frac{\sqrt{3}}{2} \approx 0.8660254$ | `DERIVED` |
| Площадь треугольника | $S(s) = k_S s^2$ | $2$ | $k_S = \frac{\sqrt{3}}{4} \approx 0.4330127$ | `DERIVED` |
| Радиус вписанной окр. | $r(s) = k_r s = h/3$ | $1$ | $k_r = \frac{\sqrt{3}}{6} \approx 0.2886751$ | `DERIVED` |
| Длина вписанной окр. | $L(s) = 2\pi r = k_L s$ | $1$ | $k_L = \frac{\pi}{\sqrt{3}} \approx 1.8137994$ | `DERIVED` |
| Площадь вписанного круга | $C(s) = \pi r^2 = k_C s^2$ | $2$ | $k_C = \frac{\pi}{12} \approx 0.2617994$ | `DERIVED` |
| Доля заполнения | $C(s) / S(s) = k_{\text{fill}}$ | $0$ | $k_{\text{fill}} = \frac{\pi}{3\sqrt{3}} = \frac{k_L}{3} \approx 0.6045998$ | `DERIVED` |

### Ключевые законы связности и неаддитивности ($a > 0,\ b > 0$)

| Отношение | Формула | Статус |
| :--- | :--- | :---: |
| Классическая теорема Пифагора | $a^2 + b^2 = c^2$ | `VERIFIED` |
| Аддитивность площадей треугольников | $S_c = S_a + S_b$ | `DERIVED` |
| Линейная пропорциональность | $r_a/a = r_b/b = r_c/c = \frac{\sqrt{3}}{6}$, $\;L_a/a = L_b/b = L_c/c = \frac{\pi}{\sqrt{3}}$ | `DERIVED` |
| **Строгая неаддитивность** *(предупреждение)* | **$r_a + r_b > r_c$**, **$L_a + L_b > L_c$** *(равенства $r_c=r_a+r_b$ и $L_c=L_a+L_b$ **ложны**!)* | `DERIVED` |
| Законы для квадратов радиусов и длин | $r_c^2 = r_a^2 + r_b^2$, $\quad L_c^2 = L_a^2 + L_b^2$ | `DERIVED` |
| Аддитивность площадей кругов | $C_c = C_a + C_b$ | `DERIVED` |
| Нормированные тригонометрические доли | $\frac{S_a}{S_c} = \frac{C_a}{C_c} = \cos^2\alpha$, $\quad \frac{S_b}{S_c} = \frac{C_b}{C_c} = \sin^2\alpha$ | `DERIVED` |
| Мост избытков ($r_{\triangle OAB}=\frac{a+b-c}{2}$) | $r_a+r_b-r_c = \frac{\sqrt{3}}{3}r_{\triangle OAB}$, $\;L_a+L_b-L_c = \frac{2\pi}{\sqrt{3}}r_{\triangle OAB}$ | `DERIVED` |

---

## 4. Двухфазная архитектура и статус проекта

- **Фаза A — основная документация и рабочий стенд *(текущий этап)***: согласованные `README.md`, `README_RU.md`, `CHANGELOG.md`, `docs/` и неизменный стенд `src/` (39 файлов).
- **Фаза B — исследовательские паспорта *(отложена до утверждения `DRP v0.1.1`)***: отдельные JSON-файлы `FormulaPassport`, `CoefficientPassport`, `DynamicRelationPassport`, `ExperimentRecord` и неинвазивный валидатор. Пустые каталоги не создаются.

| Область | Статус | Детали |
| :--- | :---: | :--- |
| Интерактивный стенд (`React/Vite/SVG`) | **Работает** | **5** модулей (`geometric_model`, `pythagoras_theorem`, `area_exploration`, `inscribed_circles`, `experiments`), перетаскивание $A/B$ вдоль осей, адаптивная сетка `1-2-5 × 10^k`, **RU / UK / EN** (`298` ключей × `3`), Undo/Redo, экспорт SVG/PNG/CSV/JSON. |
| Runtime-проверки и тесты | **Пройдены** | **19** проверок в реальном времени (`9` канонических + `10` `IC-01..IC-10`, default `tol = 1e-10`; не смешиваются с точными математическими инвариантами), **7** тест-сьютов (`npm test`), 20-точечный sweep (`3e-6..1e6`, макс. невязка `7.42e-16`), `0` наложений SVG (`V-01` закрыт). |
| Документация и RFC `DRP v0.1.1` | **Консолидирована (Stage 2)** | Все документы Фазы A согласованы; отчёт — [`docs/STAGE_2_DOCUMENTATION_AUDIT.md`](./docs/STAGE_2_DOCUMENTATION_AUDIT.md). |
| Внешние `F01–F19` / `Stage 7.2` (Remix) | **Исключены** | Отсутствуют в PT3E; не переносятся до отдельной проверки Remix (чтобы не смешивать с *Pythagoras — Four Circles*). |
| Браузерный E2E (`Chromium/Playwright`) | **Не запускался** | В текущей песочнице отсутствует headless-браузер. |

---

## 5. Локальный запуск

```bash
npm install
npm run dev      # Запуск dev-сервера Vite на порту 3000
npm test         # Запуск всех 7 автоматических тест-сьютов (tsx src/tests/runAllTests.ts)
npm run lint     # Проверка типов TypeScript (tsc --noEmit)
npm run build    # Сборка production-версии
```

*(Примечание: рабочий `package.json` сохранён без удаления шаблонных пакетов среды; разбор фактических и неиспользуемых зависимостей см. в [`docs/ARCHITECTURE_AND_COORDINATES.md`](./docs/ARCHITECTURE_AND_COORDINATES.md) §5.)*

---

## 6. Карта документации

- [`docs/PROJECT_OVERVIEW.md`](./docs/PROJECT_OVERVIEW.md) — Главная исследовательская идея, границы проекта, 7 новаций, двухфазная схема
- [`docs/GEOMETRIC_CONSTRUCTION.md`](./docs/GEOMETRIC_CONSTRUCTION.md) — Пошаговое евклидово и конструктивное построение $\triangle OAB$, $T_x$, $K_x$
- [`docs/CANONICAL_COORDINATE_MODEL.md`](./docs/CANONICAL_COORDINATE_MODEL.md) — Координатные слои, правила `OAB_V1`, домены ввода, проекции мир ↔ SVG, адаптер
- [`docs/CANONICAL_NOTATION.md`](./docs/CANONICAL_NOTATION.md) — Полный словарь символов (`T_x`, `K_x`, `COEF-*`) и соответствие теневой схеме
- [`docs/MATHEMATICAL_MODEL.md`](./docs/MATHEMATICAL_MODEL.md) — Аналитические формулы, эталонные таблицы, инварианты vs 19 runtime-проверок (`1e-10` vs `1e-12`)
- [`docs/MATHEMATICAL_FORMULA_INVENTORY.md`](./docs/MATHEMATICAL_FORMULA_INVENTORY.md) — 62 формулы (`A–H` + `BASE`/`COUPLING`/`AUXILIARY`/`CONVERSION`) + 12 изолированных `VIS-*`
- [`docs/COEFFICIENT_SYSTEM.md`](./docs/COEFFICIENT_SYSTEM.md) — Постоянные, параметрические и динамические коэффициенты + граф межкоэффициентных связей
- [`docs/DYNAMIC_RELATIONS_CATALOG.md`](./docs/DYNAMIC_RELATIONS_CATALOG.md) — `DR-01..DR-12`, масштабирование $y=kx$ vs $y=kx^2$, 12 производных, эластичности
- [`docs/MATHEMATICAL_DEPENDENCY_GRAPH.md`](./docs/MATHEMATICAL_DEPENDENCY_GRAPH.md) — Типизированный DAG (ASCII + Mermaid, 4 типа рёбер, граница слоёв)
- [`docs/UMFP_FORMULA_PASSPORT_MAPPING.md`](./docs/UMFP_FORMULA_PASSPORT_MAPPING.md) — 34 воспроизведённых паспорта `umfp-core 0.1.x`, 5 кластеров `UMFP.SCH.*`, классификация сходства
- [`docs/DYNAMIC_RELATION_PASSPORT_SPEC.md`](./docs/DYNAMIC_RELATION_PASSPORT_SPEC.md) — RFC `DRP v0.1.1` и 3 эталонных JSON-примера
- [`docs/MATHEMATICAL_VERIFICATION_REPORT.md`](./docs/MATHEMATICAL_VERIFICATION_REPORT.md) — 10 пятикомпонентных доказательств, sweep-аудит и реестр статусов `S-01..S-17`
- [`docs/RESEARCH_HISTORY.md`](./docs/RESEARCH_HISTORY.md) — Доказательная хронология, журнал решений Stage 2, открытые вопросы
- [`docs/ARCHITECTURE_AND_COORDINATES.md`](./docs/ARCHITECTURE_AND_COORDINATES.md) — Фактическое дерево `src/` (39 файлов), адаптивная сетка, зависимости
- [`docs/STAGE_2_DOCUMENTATION_AUDIT.md`](./docs/STAGE_2_DOCUMENTATION_AUDIT.md) — Отчёт контроля качества Stage 2 и оценка готовности к GitHub

*Сохранённые без изменений базовые/исторические записи:* [`docs/PROJECT_INVENTORY_REPORT.md`](./docs/PROJECT_INVENTORY_REPORT.md), [`docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md`](./docs/DRP_ARCHITECTURE_REVIEW_V0_1_1.md), [`docs/VERIFICATION_REPORT.md`](./docs/VERIFICATION_REPORT.md).

---

## 7. Лицензия (License)

Репозиторий уже опубликован и открыт для **образовательного, исследовательского и практического использования**.

Оригинальный исходный код и документация проекта **Pythagorean Triangle — Three Equilateral Extensions (PT3E)** распространяются под лицензией **MIT License** (`Copyright (c) 2026 a50kv109`) в пределах прав автора. Полный текст лицензии приведён в файле [`LICENSE`](./LICENSE).

Сторонние библиотеки, шрифты и внешние зависимости продолжают распространяться на условиях собственных лицензий (сводку прямых зависимостей и заметки о происхождении вложенных файлов см. в [`docs/PUBLICATION_READINESS_AUDIT.md`](./docs/PUBLICATION_READINESS_AUDIT.md)).
