# Обзор проекта PT3E (`PROJECT_OVERVIEW.md`)

**Утверждённое название проекта:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**) — *Пифагоров треугольник с тремя равносторонними надстройками*  
**Предлагаемое имя GitHub-репозитория:** `pythagorean-triangle-three-equilateral-extensions`  
**Геометрический канон:** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` + `CANONICAL_EQUILATERAL_EXTENSION_V1` + `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`  
**Статус:** Фаза A — консолидированная документация (Stage 2; публикация и Фаза B ожидают отдельного утверждения)

> **Терминологическое разграничение:** PT3E исследует **геометрическую конструкцию** — один прямоугольный треугольник $\triangle OAB$ с тремя внешними равносторонними треугольниками ($T_a, T_b, T_c$) и их вписанными окружностями ($K_a, K_b, K_c$), а **не** теорию целочисленных пифагоровых троек (*Pythagorean Triples*).

---

## 1. Главная исследовательская идея

Главная цель PT3E — **не** просто интерактивное построение трёх равносторонних треугольников на сторонах прямоугольного треугольника. В основе проекта лежит более общая исследовательская линия:

> **Выявление системы математических отношений между простыми геометрическими основаниями и создание формального, неинвазивного способа их описания, классификации и паспортизации.**

Когда три изолированные фигуры (прямоугольный треугольник $\triangle OAB$, равносторонний треугольник со стороной $s$, окружность радиуса $r$) соединяются через общие стороны $a, b, c$, касание $K_x \subset T_x$ и ортогональность $\angle AOB = 90^\circ$, возникают **формулы связности** и **устойчивые коэффициенты**, ведущие себя по строгим законам однородности ($m = 0, 1, 2$):

- **Линейные величины ($m=1$):** $h_x, r_x, L_x$ сохраняют постоянные отношения к сторонам ($k_h = \frac{\sqrt{3}}{2}$, $k_r = \frac{\sqrt{3}}{6}$, $k_L = \frac{\pi}{\sqrt{3}}$), **не являются аддитивными** ($r_a + r_b > r_c$, $L_a + L_b > L_c$ строго при $a, b > 0$), но их **квадраты** удовлетворяют теореме Пифагора ($r_c^2 = r_a^2 + r_b^2$, $L_c^2 = L_a^2 + L_b^2$).
- **Квадратичные величины ($m=2$):** площади треугольников $S_x = k_S x^2$ ($k_S = \frac{\sqrt{3}}{4}$) и площади вписанных кругов $C_x = k_C x^2$ ($k_C = \frac{\pi}{12}$) **непосредственно аддитивны** ($S_c = S_a + S_b$, $C_c = C_a + C_b$).
- **Инварианты формы ($m=0$):** доля заполнения $k_{\text{fill}} = C_x / S_x = \frac{\pi}{3\sqrt{3}} = k_L / 3 \approx 60.46\%$ не зависит ни от масштаба $\lambda$, ни от угла $\alpha$, тогда как нормированные доли площадей $\sigma_a = \cos^2\alpha$ и $\sigma_b = \sin^2\alpha$ зависят только от формы $t = b/a$.

---

## 2. Границы проекта и разделение со смежным стендом

**PT3E — самостоятельный исследовательский стенд.**

| Параметр | **PT3E** *(настоящий проект)* | **Pythagoras — Four Circles** *(смежный эталон)* |
| :--- | :--- | :--- |
| Общий канон | `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` ($O=(0,0)$, $A=(0,a)$, $B=(b,0)$) | `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` |
| Надстройки на сторонах | Три равносторонних треугольника $T_a, T_b, T_c$ и их вписанные окружности $K_a, K_b, K_c$ | Квадраты $Q_a, Q_b, Q_c$, четыре круга ($K_a, K_b, K_c, K_i$), окружность Фалеса $K_o$, разбиение через инцентр $I$ |
| Активные модули UI | **5** (`geometric_model`, `pythagoras_theorem`, `area_exploration`, `inscribed_circles`, `experiments`) | 7+ вкладок (отдельный репозиторий [`Pythagoras-circles-Canon-Geometry-lab`](https://github.com/a50kv109/Pythagoras-circles-Canon-Geometry-lab)) |
| Формульные ID | `RT-*`, `EQ-*`, `IC-*`, `DYN-*`, `VER-*` (62 формулы) + `VIS-01..12` | Отдельная номенклатура |
| Паспорта `F01–F19` и `Stage 7.2` | **Отсутствуют; не переносятся** | *Предположительно* относятся к внешнему Remix-проекту (требуется отдельная проверка автором) |

**Принятое правило целостности:** материалы `F01–F19` и `Stage 7.2` считаются **внешними и неподтверждёнными для PT3E** до отдельной ревизии исходного проекта в Remix. Они не объединяются с документацией PT3E.

*(Единственная доказанная математическая точка соприкосновения, зафиксированная в PT3E: линейные избытки $\Delta r = r_a + r_b - r_c = \frac{\sqrt{3}}{3} r_{\triangle OAB}$ и $\Delta L = L_a + L_b - L_c = \frac{2\pi}{\sqrt{3}} r_{\triangle OAB}$, где $r_{\triangle OAB} = \frac{a+b-c}{2}$ — радиус вписанной окружности базового $\triangle OAB$; см. Доказательство 8 в [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md).)*

---

## 3. Семь исследовательских новаций (разделение фактов и предложений)

Ниже разграничены **подтверждённые математические результаты**, **архитектурные спецификации (RFC)** и **структурные аналогии / открытые направления**. Никаких неподтверждённых заявок на внешний академический приоритет не делается.

| # | Новация / направление | Тип статуса | Где зафиксировано | Суть |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Разделение `BASE` и `COUPLING` формул** (+ `AUXILIARY`, `CONVERSION`) | *Методологическая классификация* (основана на доказанных формулах) | [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) | Формулы изолированных фигур (`BASE`) отделены от формул связности (`COUPLING`), вспомогательных вычислений/валидаторов (`AUXILIARY`), смены единиц/координат (`CONVERSION`) и экранного рендера (`VIS-*`). |
| **2** | **Трёхуровневая система коэффициентов связности** | *Подтверждённые тождества* + *таксономия* | [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md), [`DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md) | Разграничение постоянных (`COEF-KH..KFILL`), параметрических ($t, \cos\alpha, \sin\alpha, \sigma_a, \sigma_b$) и динамических (производные, эластичности, $\lambda^m$) коэффициентов при строгом исключении `RAD2DEG = 180/π` (`UNIT_CONVERSION`). |
| **3** | **Разделение `MathematicalLaw` и `GeometricMechanism`** | *Архитектурное предложение (`DRP v0.1.1` RFC)* | [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md) | Чистый математический закон отделён от координатной привязки (`O=(0,0)`, оси `+Oy/+Ox`, UI-границы); различаются математическая ($\sim_{\text{math}}$) и операционная ($\sim_{\text{op}}$) эквивалентность. |
| **4** | **Разграничение `FormulaPassport` и `CoefficientPassport`** | *Архитектурное предложение (`DRP v0.1.1` RFC)* | [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md), [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md) | `FormulaPassport` (`umfp-core`) — источник истины для AST, `exactExpression` и `CONSTANT_REGISTRY`; `CoefficientPassport` описывает функциональную роль и межкоэффициентные связи без дублирования выражения. |
| **5** | **Четырёхуровневая классификация сходства** | *Методологическое правило + аудит 5 кластеров `UMFP.SCH.*`* | [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) | `SYMBOLIC_SIMILARITY` $\not\Rightarrow$ `STRUCTURAL_ISOMORPHISM` $\not\Rightarrow$ `MATHEMATICAL_EQUIVALENCE` (требует область, предпосылки, метод и ссылку на доказательство) \| `UNVERIFIED`. С контрпримером `L_a + L_b = L_c`. |
| **6** | **Граф межкоэффициентных отношений** | *Подтверждённый математический результат (`DERIVED`)* | [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md), [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md) | Замкнутая сеть алгебраических тождеств между 6 геометрическими константами, включая $k_{\text{fill}} = k_C / k_S = k_L / 3 = \frac{2\pi}{3}k_r$. |
| **7** | **Неинвазивная связь PT3E с UMFP** | *Воспроизведённый эксперимент (`34` паспорта) + RFC* | [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md), [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md) | 34 выражения разобраны движком `umfp-core 0.1.x` без его изменения (`0` ошибок); подготовлена заготовка карточки `GEO-PYT-003` и изолированный `ExperimentRecord` (`proofReplacementAllowed: false`). |

---

## 4. Двухфазная архитектура публикации

- **Фаза A — основная документация и рабочий стенд *(текущий этап)***:
  - Корневые `README.md`, `README_RU.md`, `CHANGELOG.md`;
  - Согласованный комплект документации в `docs/`;
  - Неизменный рабочий стенд `src/` (39 файлов, 5 модулей, 19 runtime-проверок, 7 тестовых сьютов, локализация `RU / UK / EN`);
  - Контрольные скриншоты аудита в `public/assets/aistudio/`.
- **Фаза B — исследовательские паспорта *(отложена до утверждения `DRP v0.1.1`)***:
  - Автономные JSON-файлы `FormulaPassport`, `CoefficientPassport`, `DynamicRelationPassport`, `ExperimentRecord`;
  - Неинвазивный JSON-валидатор поверх неизменного `umfp-core 0.1.x`;
  - *Пустые каталоги для Фазы B в Фазе A намеренно не создаются.*

---

## 5. Карта документации

| Документ | Роль |
| :--- | :--- |
| [`../README.md`](../README.md) / [`../README_RU.md`](../README_RU.md) | Точки входа (EN / RU) |
| [`GEOMETRIC_CONSTRUCTION.md`](./GEOMETRIC_CONSTRUCTION.md) | Пошаговое евклидово и конструктивное построение `△OAB`, `T_x`, `K_x` |
| [`CANONICAL_COORDINATE_MODEL.md`](./CANONICAL_COORDINATE_MODEL.md) | Канон `OAB_V1`, мир ↔ SVG, домены ввода, теневой адаптер |
| [`CANONICAL_NOTATION.md`](./CANONICAL_NOTATION.md) | Словарь символов и таблица соответствий |
| [`MATHEMATICAL_MODEL.md`](./MATHEMATICAL_MODEL.md) | Аналитические формулы, эталонные таблицы, 19 runtime-проверок vs инварианты |
| [`MATHEMATICAL_FORMULA_INVENTORY.md`](./MATHEMATICAL_FORMULA_INVENTORY.md) | 62 формулы (`A–H` + `BASE/COUPLING/AUXILIARY/CONVERSION`) + 12 `VIS-*` |
| [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md) | Постоянные, параметрические и динамические коэффициенты, граф тождеств |
| [`DYNAMIC_RELATIONS_CATALOG.md`](./DYNAMIC_RELATIONS_CATALOG.md) | `DR-01..DR-12`, однородность $y=kx$ vs $y=kx^2$, производные, эластичности |
| [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](./MATHEMATICAL_DEPENDENCY_GRAPH.md) | Типизированный DAG (ASCII + Mermaid), 4 типа рёбер |
| [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md) | 34 хэша `umfp-core 0.1.x`, 5 кластеров `UMFP.SCH.*`, таксономия сходства |
| [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md) | RFC `DRP v0.1.1` и 3 эталонных JSON-примера |
| [`MATHEMATICAL_VERIFICATION_REPORT.md`](./MATHEMATICAL_VERIFICATION_REPORT.md) | 10 пятикомпонентных доказательств, реестр статусов утверждений, sweep |
| [`RESEARCH_HISTORY.md`](./RESEARCH_HISTORY.md) | Доказательная хронология, журнал решений и открытые вопросы |
| [`ARCHITECTURE_AND_COORDINATES.md`](./ARCHITECTURE_AND_COORDINATES.md) | Структура `src/`, адаптивная сетка и реестр зависимостей |
| [`STAGE_2_DOCUMENTATION_AUDIT.md`](./STAGE_2_DOCUMENTATION_AUDIT.md) | Отчёт контроля качества Stage 2 и готовность к GitHub |
