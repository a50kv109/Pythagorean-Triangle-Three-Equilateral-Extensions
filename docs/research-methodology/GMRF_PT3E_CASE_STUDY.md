# Кейс-стади #1: применение GMRF v0.1 к проекту PT3E

**Объект исследования:** *Pythagorean Triangle — Three Equilateral Extensions (**PT3E**)*  
**Методическая база:** [`GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md`](./GEOMETRIC_MATHEMATICAL_RELATIONS_FRAMEWORK.md) — **версия `v0.1`**, статус **`PROPOSED`** *(журнал: [`GMRF_CHANGELOG.md`](./GMRF_CHANGELOG.md))*  
**Эмпирическая апробация:** один стенд (`PT3E`, **$N = 1$**) · **Переносимость:** **`CONJECTURE`** · **Программная реализация / автоверификация графа:** отсутствуют  
**Контрольные аудиты:** [`STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md`](../STAGE_3_MATHEMATICAL_RELATIONS_AUDIT.md) (исторический), [`STAGE_4_DOCUMENTATION_AUDIT.md`](../STAGE_4_DOCUMENTATION_AUDIT.md) (`VERIFIED`)  
**Примечание:** Все числовые и алгебраические результаты взяты строго из подтверждённой модели PT3E **без изобретения новых утверждений**.

> **Важная оговорка о статусе:** успешное описание PT3E с помощью GMRF **не доказывает** универсальность GMRF, поскольку сама методика была извлечена из опыта работы над PT3E. Независимая проверка требует переноса на другие стенды (см. [`GMRF_TRANSFER_GUIDE.md`](./GMRF_TRANSFER_GUIDE.md)).

---

## 1. Сводная карта: этапы GMRF `A–J` → реальные данные PT3E

| Этап | Сущность GMRF | Конкретное наполнение в PT3E | Первоисточник в репозитории | Статус |
| :---: | :--- | :--- | :--- | :---: |
| **A** | Геометрические основания | $\mathbb{E}^2$, $D=\{(a,b)\in\mathbb{R}^2: a>0, b>0\}$, 3 слоя: $\triangle OAB \to \{T_a,T_b,T_c\} \to \{K_a,K_b,K_c\}$ | [`GEOMETRIC_CONSTRUCTION.md`](../GEOMETRIC_CONSTRUCTION.md), [`CANONICAL_COORDINATE_MODEL.md`](../CANONICAL_COORDINATE_MODEL.md) | `VERIFIED` |
| **B** | Инвентаризация формул | **62** реестровые записи (~**78+** атомарных выражений, 9 составных строк) + **12** изолированных `VIS-*`; 90 ссылок `file:line` | [`MATHEMATICAL_FORMULA_INVENTORY.md`](../MATHEMATICAL_FORMULA_INVENTORY.md) | `VERIFIED` |
| **C** | Классификация | `9 BASE + 29 COUPLING + 21 AUXILIARY + 3 CONVERSION = 62` *(в т.ч. 10 `VER-01..10` внутри `AUXILIARY`)* | [`MATHEMATICAL_FORMULA_INVENTORY.md`](../MATHEMATICAL_FORMULA_INVENTORY.md) | `VERIFIED` |
| **D** | Типология связей (8 типов) | Реализованы все 8 типов, включая 5 кластеров `UMFP.SCH.*` с контрпримерами | [`DYNAMIC_RELATIONS_CATALOG.md`](../DYNAMIC_RELATIONS_CATALOG.md), [`UMFP_FORMULA_PASSPORT_MAPPING.md`](../UMFP_FORMULA_PASSPORT_MAPPING.md) | `DERIVED` / `VERIFIED` |
| **E** | Коэффициенты и отклики | **6** `E1` ($k_h, k_S, k_r, k_L, k_C, k_{\text{fill}}$), **1** `E2` (`RAD2DEG`), `E3` ($t,\rho,\cos\alpha,\sin\alpha,\sigma_a,\sigma_b$), `S1` ($\lambda^m$), `S2` (производные, эластичности) | [`COEFFICIENT_SYSTEM.md`](../COEFFICIENT_SYSTEM.md) + аудит `D-04` | `DERIVED` / `VERIFIED` |
| **F** | Типизированный граф | Ациклический вычислительный DAG (0 циклов) + логический слой (`EQUIVALENT` на $D$) | [`MATHEMATICAL_DEPENDENCY_GRAPH.md`](../MATHEMATICAL_DEPENDENCY_GRAPH.md) | `VERIFIED` |
| **G** | Замкнутость системы | Операционно замкнута; **относительно** дедуктивно замкнута при явных `EXT:*` (постулат параллельных, $\pi$, метрика $\mathbb{R}^2$) | Раздел 2.7 ниже | `DERIVED` |
| **H** | Многоуровневая верификация | 10 доказательств, 20-точечный прогон (`max res 7.42e-16`), 2 runtime-функции (**19** записей, `IC-10` — проба), 7 test-сьютов, допуски `1e-300..1e-9` | [`MATHEMATICAL_VERIFICATION_REPORT.md`](../MATHEMATICAL_VERIFICATION_REPORT.md) + аудит `D-03` | `VERIFIED` |
| **I** | Паспортизация | **34** воспроизведённых `FormulaPassport` (`umfp-core 0.1.x`); `DRP v0.1.1`, `CoefficientPassport`, `ExperimentRecord` — **draft RFC** | [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](../DYNAMIC_RELATION_PASSPORT_SPEC.md), [`UMFP_FORMULA_PASSPORT_MAPPING.md`](../UMFP_FORMULA_PASSPORT_MAPPING.md) | `VERIFIED` / `PROPOSED` |
| **J** | Перенос на другой стенд | **Не выполнялся** в рамках PT3E; подготовлен только алгоритм и шаблон | [`GMRF_TRANSFER_GUIDE.md`](./GMRF_TRANSFER_GUIDE.md) | `PROPOSED` |

---

## 2. Пошаговый разбор этапов `A–J` на данных PT3E

### 2.1. Этап A — Геометрические основания (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)

- **Фоновое пространство:** евклидова плоскость $\mathbb{E}^2$ с декартовыми координатами $(x, y)$ и евклидовой нормой $\|\cdot\|_2$.
- **Независимые параметры и домен:** $(a, b) \in D = \mathbb{R}_{>0}^2$ (вырожденные случаи $a=0$ или $b=0$ исключены).
- **Слои объектов (отдельно от формул):**
  - **Слой 0 (`OBJ:OAB`):** прямоугольный треугольник $\triangle OAB$ с прямым углом при $O$.
  - **Слой 1 (`CANONICAL_EQUILATERAL_EXTENSION_V1`):** три **внешних** равносторонних треугольника: $T_a$ на $OA$ (II четверть, вершина $E_a$), $T_b$ на $OB$ (IV четверть, вершина $E_b$), $T_c$ на $AB$ (внешняя часть I четверти, вершина $E_c$).
  - **Слой 2 (`INSCRIBED_CIRCLES_PROPORTIONALITY_V1`):** три вписанные окружности $K_a \subset T_a$, $K_b \subset T_b$, $K_c \subset T_c$ с центрами $I_a, I_b, I_c$ (совпадающими с центроидами равносторонних треугольников).
- **Разделение `GeometricMechanism` vs `MathematicalLaw`:**
  - *Механизм (канон координат):* $O=(0,0)$, $A=(0,a) \in +Oy$ (`#2563eb`), $B=(b,0) \in +Ox$ (`#059669`), гипотенуза $AB$ (`#d97706`), $\alpha = \angle OAB = \operatorname{atan2}(b,a)$, $\beta = \angle OBA = \operatorname{atan2}(a,b)$, $t = b/a = \tan\alpha$.
  - *Закон (инвариантен к изометриям $\mathbb{E}^2$):* $S_c = S_a + S_b$, $r_x/x = \sqrt{3}/6$, $r_c^2 = r_a^2 + r_b^2$, $C_c = C_a + C_b$, $r_a + r_b > r_c$, $L_a + L_b > L_c$.

### 2.2. Этап B — Инвентаризация формул

- В [`MATHEMATICAL_FORMULA_INVENTORY.md`](../MATHEMATICAL_FORMULA_INVENTORY.md) зафиксировано **62** уникальных ID модели (`0` пропусков, `0` дубликатов) и **12** изолированных UI/SVG-записей `VIS-01..12`.
- Все **90** ссылок `file:line` указывают на существующие файлы в пределах их длины (2 UI-ссылки имеют мелкий сдвиг строк — см. `D-02` в аудите).
- **Урок гранулярности (применён в GMRF):** 9 записей (`RT-DER-05`, `RT-INV-01`, `EQ-CON-03`, `EQ-CON-04`, `EQ-INV-02`, `IC-INV-03`, `IC-INV-06`, `VER-08`, `VER-09`) являются **составными** → при полной декомпозиции получается **~78+ атомарных выражений**. Формула высоты $h = \frac{\sqrt{3}}{2}s$ (`F-EQ-01`) в реестре вложена внутрь `EQ-CON-03` ($E = M + h\mathbf{n}$).

### 2.3. Этап C — Классификация формул

| Класс (Ось 1) | ID | Примеры из PT3E | Примечания по GMRF v0.1 (вкл. Ось 2 `VERIFICATION`) |
| :--- | :---: | :--- | :--- |
| **`BASE`** | 9 | `RT-BASE-04` (евклидова метрика), `RT-DER-05` ($P_\triangle, p$), `RT-DER-06` ($S_\triangle$), `EQ-CON-05`, `EQ-BASE-01/02`, `IC-BASE-01..03` | `RT-BASE-04` — тег `ambient-space`; 0 записей с тегом `VERIFICATION` |
| **`COUPLING`** | 29 | `RT-BASE-02` ($a^2+b^2=c^2$), `RT-BASE-03` ($c=\sqrt{a^2+b^2}$), `E1` ($k_h..k_{\text{fill}}$), $r_x, L_x, C_x$, `EQ-INV-01..03`, `IC-INV-01..06`, `DYN-01..04` | `RT-BASE-02/03` имеют кат. `A` (фундаментальная теорема) и Ось 1 `COUPLING`; `EQ-COEF-02/03` — `intra-figure`, `IC-COEF-01..04` — `inter-figure`; `IC-INV-03` — самостоятельный инвариант вне 19 `CheckResult` (`R2`) |
| **`AUXILIARY`** | 21 | `EQ-CON-*`, `IC-CON-*`, `RT-BASE-01/05`, `RT-DER-04`, `EQ-DER-02` (11 геом./вспом.) + **`VER-01..VER-10`** (9 метрик невязки + 1 санитизация ввода) | **12** записей получают ортогональный тег **`VERIFICATION`** (`VER-01..10`, `EQ-CON-04`, `RT-BASE-05`); пятый класс **не** создаётся (`R3`) |
| **`CONVERSION`** | 3 | `EQ-COEF-01` (`RAD2DEG = 180/π`), `DYN-05`, `DYN-06` | Исключены из `CoefficientPassport` |

### 2.4. Этап D — Типология связей на примерах PT3E

| Тип GMRF | Реальный пример в PT3E | Статус |
| :--- | :--- | :---: |
| `DERIVES` | $\{a^2+b^2=c^2,\; S_x=k_S x^2,\; k_S>0\} \Rightarrow S_a+S_b=S_c$ (Док-во 1) | `DERIVED` |
| `EQUIVALENT` | $a^2+b^2=c^2 \iff S_a+S_b=S_c \iff r_a^2+r_b^2=r_c^2 \iff L_a^2+L_b^2=L_c^2 \iff C_a+C_b=C_c$ *(при $a,b>0$ и фиксир. $k_S,k_r,k_L,k_C>0$)* | `DERIVED` |
| `PARAMETRIC_OF` | $\sigma_a = \frac{S_a}{S_c} = \frac{C_a}{C_c} = \frac{r_a^2}{r_c^2} = \frac{L_a^2}{L_c^2} = \cos^2\alpha = \frac{1}{1+t^2}$ | `DERIVED` |
| `FUNCTION_OF` | `(a, b) -> c -> (S_c, r_c, L_c, C_c)` в `canonicalEquilateralModel.ts` / `inscribedCirclesModel.ts` | `VERIFIED` |
| `CONSTRAINS` | $a > 0,\; b > 0,\; \angle AOB = 90^\circ$, внешняя нормаль $\mathbf{n}$ | `VERIFIED` |
| `INVARIANT_UNDER` | $C_x/S_x = \pi/(3\sqrt{3})$ (при любых $a,b>0$ и гомотетии $\lambda>0$); **строгая неаддитивность `IC-INV-03`:** $r_a+r_b > r_c$ и $L_a+L_b > L_c$, причём мост избытка $\Delta r = r_a + r_b - r_c = k_r(a+b-c) = \frac{\sqrt{3}}{3} r_{\triangle OAB}$ | `DERIVED` |
| `STRUCTURAL_ISOMORPHISM` | Кластер `.52CEB5` ($x+y=z$): $S_a+S_b=S_c$ (**истинно**) vs $L_a+L_b=L_c$ (**ложно!**). Кластер `.36A454` ($u=kv^2$): `S = πr²` (круг в `umfp-core`) vs `S_x = (√3/4)x²` (треугольник в PT3E) | `VERIFIED` |
| `ANALOGY` | `PTH-003` (круг в квадрате, $A_{\text{sq}} = \frac{\pi}{4}s^2$) vs `GEO-PYT-003` (круг в равност. $\triangle$, $C = \frac{\pi}{12}s^2 = \frac{1}{3}A_{\text{sq}}$) | `ANALOGY` *(соотношение $1/3$ — `DERIVED`, хэш `PTH-003` — `UNVERIFIED`)* |

### 2.5. Этап E — Система коэффициентов PT3E (после очистки по `D-04`)

- **Истинные безразмерные коэффициенты `E1` (ровно 6):**
  $$k_h = \frac{\sqrt{3}}{2},\quad k_S = \frac{\sqrt{3}}{4},\quad k_r = \frac{\sqrt{3}}{6},\quad k_L = \frac{\pi}{\sqrt{3}},\quad k_C = \frac{\pi}{12},\quad k_{\text{fill}} = \frac{\pi}{3\sqrt{3}}.$$
  Все **16** межкоэффициентных тождеств проверены аналитически и в `float64` (`max |Δ| = 2.22e-16`; напр., $k_{\text{fill}} = k_C/k_S = k_L/3$, $k_C = \pi k_r^2 = k_L^2/(4\pi) = \frac{1}{2}k_L k_r$).
  - Порождающие уровни: **линейный** ($y=kx$, $m=1$: $h, r, L \implies y_c^2=y_a^2+y_b^2$, но $y_a+y_b>y_c$) и **квадратичный** ($y=kx^2$, $m=2$: $S, C \implies y_c=y_a+y_b$).
- **Исключённый перевод единиц `E2` (1):** `RAD2DEG = 180/π` (размерность `deg/rad`, не экспортируется в `canonicalEquilateralModel.ts:20`).
- **Функции формы `E3` ($m=0$):** $t=b/a$, $\rho=a/b$, $\cos\alpha$, $\sin\alpha$, $\sigma_a=\cos^2\alpha$, $\sigma_b=\sin^2\alpha$, $S_a/S_b=1/t^2$.
- **Групповое масштабирование `S1` (не коэффициенты):** $\lambda^0, \lambda^1, \lambda^2$ при $(a,b)\mapsto(\lambda a, \lambda b)$.
- **Дифференциальные чувствительности `S2` (не коэффициенты!):**
  - Частные производные: $\partial_a c = \cos\alpha$ ($1$), $\partial_a S_c = \frac{\sqrt{3}}{2}a$ (**$L$**), $\partial_a C_c = \frac{\pi}{6}a$ (**$L$**), $\partial_a \sigma_a = 2ab^2/c^4$ (**$L^{-1}$**).
  - Эластичности: $E_a(c) = \sigma_a$, $E_a(S_c) = E_a(C_c) = 2\sigma_a$, $E_a(r_c) = E_a(L_c) = \sigma_a$.

### 2.6. Этап F — Типизированный граф зависимостей PT3E (свёрнутая схема)

```mermaid
flowchart LR
  subgraph EXT ["Внешние посылки EXT:*"]
    E_EUCL["EXT:E2 (аксиома параллельных, метрика)"]
    E_PI["EXT:PI (константа π, круг)"]
    E_SQRT3["EXT:SQRT3 (геометрия 60°)"]
  end

  subgraph PRM ["Параметры PRM:*"]
    PA["PRM:a > 0"]
    PB["PRM:b > 0"]
  end

  subgraph COEF ["Коэффициенты E1 (COEF:*)"]
    KH["k_h = √3/2"]
    KS["k_S = √3/4"]
    KR["k_r = √3/6"]
    KL["k_L = π/√3"]
    KC["k_C = π/12"]
    KFILL["k_fill = π/(3√3)"]
    KH --> KS
    KH --> KR
    KR --> KL
    KR --> KC
    KC --> KFILL
    KL -.->|"k_L / 3"| KFILL
  end

  subgraph CORE ["Логический и вычислительный слой"]
    PYTH["FRM:RT-BASE-02 (a²+b²=c²)"]
    SX["FRM:S_x = k_S·x²"]
    RX["FRM:r_x = k_r·x"]
    LX["FRM:L_x = k_L·x"]
    CX["FRM:C_x = k_C·x²"]
    EQ_S["INV:S_c = S_a+S_b"]
    EQ_R["INV:r_c² = r_a²+r_b²"]
    EQ_L["INV:L_c² = L_a²+L_b²"]
    EQ_C["INV:C_c = C_a+C_b"]
    NONADD["INV:IC-INV-03 (r_a+r_b > r_c, L_a+L_b > L_c)"]
    FILL["INV:C_x/S_x = k_fill"]
  end

  E_EUCL ==> PYTH
  E_SQRT3 ==> KH
  E_PI ==> KL
  E_PI ==> KC
  PA --> PYTH
  PB --> PYTH
  PYTH <==> EQ_S
  PYTH <==> EQ_R
  PYTH <==> EQ_L
  PYTH <==> EQ_C
  KS --> SX --> EQ_S
  KR --> RX --> EQ_R
  KL --> LX --> EQ_L
  KC --> CX --> EQ_C
  KFILL --> FILL
  RX ==> NONADD
  LX ==> NONADD
```

*(Ребро `KL -.-> KFILL` включено явно — ср. находку `D-06`.)*

### 2.7. Этап G — Анализ замкнутости PT3E

- **Операционная (вычислительная) замкнутость:** **ДА (`VERIFIED`)**. Все величины модели однозначно вычисляются из `(sideA, sideB)` и констант `Math.sqrt(3)`, `Math.PI` за один ациклический проход (`0` циклов).
- **Относительная дедуктивная замкнутость:** **ДА (`DERIVED`)**, *строго относительно* следующего списка **внешних посылок `EXT:*`**:
  1. Аксиомы евклидовой плоскости $\mathbb{E}^2$ (включая постулат параллельных, необходимый для `PTH-001` $a^2+b^2=c^2$).
  2. Свойства упорядоченного поля $\mathbb{R}$ и строгого корня $\sqrt{\cdot}$ на $\mathbb{R}_{>0}$.
  3. Свойства равностороннего треугольника ($60^\circ$, совпадение высоты/медианы/биссектрисы, деление медианы $2:1 \implies r = h/3$).
  4. Евклидовы формулы окружности ($L = 2\pi r$, $C = \pi r^2$, определение $\pi > 0$).
  5. Неравенство треугольника $a + b > c$ для $\triangle OAB$ (выводимо из $a^2+b^2=c^2$ и $2ab>0$).
- **Полная формальная замкнутость (Lean/Coq):** **НЕТ** (не ставилась как цель).
- **Открытая межстендовая связь (требует внешнего объекта):** тождество $\Delta r = \frac{\sqrt{3}}{3} r_{\triangle OAB}$ связывает слой $K_x$ с вписанной окружностью самого $\triangle OAB$ ($r_{\triangle OAB} = \frac{a+b-c}{2}$), которая является **центральным объектом смежного стенда** *Pythagoras — Four Circles*, но не визуализируется как самостоятельный слой в PT3E.

### 2.8. Этап H — Многоуровневая верификация PT3E

- **Аналитические доказательства:** 10 пятикомпонентных доказательств в [`MATHEMATICAL_VERIFICATION_REPORT.md`](../MATHEMATICAL_VERIFICATION_REPORT.md) (Док-ва 1–10, включая Док-во 8 для `IC-INV-03` и Док-во 10 для строгих внешних полуплоскостей).
- **Численные эксперименты:** офлайн-прогон на **20 конфигурациях** от `(3e-6, 4e-6)` до `(1e6, 1e6)` (диапазон масштабов $1 : 10^{12}$, максимальная относительная невязка **`7.42e-16`**); пертурбационный прогон **`IC-10`** (5 возмущённых пар); запись `EXP-PYT-IC-2026-001`.
- **Runtime-валидаторы:** **2** функции (`validateCanonicalEquilateralInvariants` → **9** записей, `validateInscribedCirclesInvariants` → **10** записей = **19** записей `CheckResult`). **`IC-INV-03`** в эти 19 записей не входит (`D-03`).
- **Автотесты и допуски:** **7** тестовых сьютов (`npm test`, 7/7 PASS); полный спектр порогов: `1e-300`, `1e-15`, `1e-14`, `1e-12`, **`1e-11`** (`TOL_DEG`), `1e-10`, **`1e-9`** (`world↔screen`).

### 2.9. Этап I — Паспортизация PT3E

- **Реализовано (`umfp-core 0.1.x`):** **34** воспроизведённых `FormulaPassport` (в т.ч. `F-EQ-01` для $h = \frac{\sqrt{3}}{2}s$).
- **Черновик (`PROPOSED`, Phase B отложена):** `DRP v0.1.1`, `CoefficientPassport`, `ExperimentRecord`, заготовка `insight-bank` `GEO-PYT-003`.
- **Нехэшировано (`UNVERIFIED`):** `PTH-003` ($A = \frac{\pi}{4}s^2$) и `EQ-COEF-01` (`RAD2DEG = 180/\pi`).

### 2.10. Этап J — Перенос (не апробирован)

Этап `J` на PT3E **не может** быть проверен (нельзя проверить перенос методики на тот же стенд, из которого она выведена). Первый естественный кандидат на **родственный** перенос — *Pythagoras — Four Circles*; для подлинной проверки нужны также **не-пифагоровы** стенды.

---

## 3. Строгое разделение четырёх слоёв результата

| Слой | Что именно к нему относится | Статус |
| :--- | :--- | :---: |
| **1. Конкретные результаты PT3E** | 62 формулы + 12 `VIS-*`, 6 констант `E1` и 16 тождеств (`max |Δ|=2.22e-16`), 10 доказательств, 3-уровневая закономерность ($r, L$ линейны и неаддитивны; $r^2, L^2, S, C$ пифагоровы), $\Delta r = \frac{\sqrt{3}}{3} r_{\triangle OAB}$, 20-точечный прогон (`7.42e-16`), 34 хэша UMFP, 8 находок аудита `D-01..D-08`. | `VERIFIED` / `DERIVED` |
| **2. Общая переносимая часть метода** | Разделение `объекты ≠ формулы`, изоляция `VIS-*`, правило `атомарные vs составные ID`, 4+1 классификация, 8 типов связей с контрпримерами, отсечка `E1` от `E2`/`S1`/`S2`, DAG + логический слой, 3 уровня замкнутости (`EXT:*`), 5-уровневое разделение контроля (инвариант ≠ чек ≠ тест). | `PROPOSED` |
| **3. Гипотезы и аналогии** | Параллелизм `PTH-003` ↔ `GEO-PYT-003` ($1:3$ как семейство правильных $n$-угольников на сторонах $\triangle OAB$); гипотеза о достаточности 4+1 классов и 10 этапов для произвольных геом. стендов. | `ANALOGY` / `CONJECTURE` |
| **4. Элементы GMRF, НЕ проверенные на других стендах** | Перенос на стенды со **сменой топологии** (остроугольный ↔ тупоугольный $\triangle$), **многозначными построениями** ($\pm\sqrt{\cdot}$), **неевклидовой геометрией**, **3D-моделями**, **кривыми без простой гомотетии** (эллипсы, гиперболы) и **автоматическая валидация** JSON-схемы `DRP v0.1.1`. | **Не проверено** (`N = 1`) |
