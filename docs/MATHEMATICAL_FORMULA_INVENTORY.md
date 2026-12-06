# MATHEMATICAL_FORMULA_INVENTORY.md

**Проект:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**) — равносторонние треугольники и вписанные окружности  
**Канонический геометрический контракт:** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` + `CANONICAL_EQUILATERAL_EXTENSION_V1` + `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`  
**Целевой стандарт паспортизации:** UMFP `0.1.x` (допустимые домены строго ограничены: `ALGEBRA`, `GEOMETRY`)  
**Статус документа:** Research Specification v0.1.1 + структурная классификация Stage 2 / уточнение Stage 4 (4 класса `BASE` / `COUPLING` / `AUXILIARY` / `CONVERSION` + ортогональный тег `VERIFICATION`, решение `R3`; исходный код, контракты и `umfp-core` не изменяются)

---

## 1. Принципы инвентаризации и классификации

1. **Строгое разделение слоёв:** формулы математической модели (Раздел 3) полностью отделены от экранно-координатных и UI-формул визуализации SVG (Раздел 6). Формулы `VIS-01..12` **не получают** математических меток `BASE` / `COUPLING` и не смешиваются с математическими законами.
2. **Ограничение доменов UMFP:** для каждой формулы указан математический домен строго из `{ALGEBRA, GEOMETRY}`. *(Консервативная классификация движка `umfp-core 0.1.x`, которая может возвращать `ALGEBRA` или `UNKNOWN` без `domainHint`, приведена отдельно в [`UMFP_FORMULA_PASSPORT_MAPPING.md`](./UMFP_FORMULA_PASSPORT_MAPPING.md).)*
3. **Исключение дубликатов:** математически эквивалентные записи и проверочные перевычисления не дублируются как отдельные сущности, а сведены в таблицу эквивалентностей и переиспользований (Раздел 5). Все существующие идентификаторы (`EQ-COEF-*`, `RT-*`, `EQ-*`, `IC-*`, `DYN-*`, `VER-*`, `VIS-*`) сохранены без переименования.
4. **Функциональные категории (Этап B, `A–H`):**
   - **A** — Базовые математические формулы (исходные определения и фундаментальные теоремы).
   - **B** — Производные формулы, алгебраически выведенные из других формул.
   - **C** — Формулы геометрического построения (координаты вершин, нормалей, центроидов, инцентров, проекций).
   - **D** — Формулы динамического изменения (отклик на изменение `a, b`, перестановка катетов, интерактивное обновление).
   - **E** — Коэффициенты и константы масштабирования (**7 записей**), разделённые на два несмешиваемых подкласса:
     - **E1** — Геометрические коэффициенты подобия и отношений (**6 записей**; подлежат паспортизации в `CoefficientPassport`, см. [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md)).
     - **E2** — Коэффициенты преобразования единиц измерения (**1 запись**: `EQ-COEF-01` / `RAD2DEG`; **исключён** из `CoefficientPassport`).
   - **F** — Инварианты (сохраняемые равенства, отношения и строгие неравенства).
   - **G** — Формулы масштабного преобразования (однородность при `(a, b) → (λa, λb)`).
   - **H** — Формулы проверки, невязок и численной верификации (относительные/абсолютные ошибки валидаторов).
5. **Две независимые оси структурной классификации (Stage 2 + решение `R3` Stage 4):**
   - **Ось 1 — математическая роль формулы в системе (ровно 4 непересекающихся класса, *без* пятого класса):**
     - **`BASE`** — *формула геометрического основания*: описывает изолированную фигуру или базовую метрику вне её сцепления с другими фигурами конструкции.
     - **`COUPLING`** — *формула математической связности*: выражает закон, коэффициент, инвариант или симметрию, возникающие при соединении элементов и оснований (общие стороны, касание, ортогональность $\angle O = 90^\circ$, гомотетия).
     - **`AUXILIARY`** — *вспомогательная формула*: конструктивно-координатная операция (`GeometricMechanism`), промежуточная агрегация или формула численной невязки / санитизации (`VER-*`).
     - **`CONVERSION`** — *преобразование единиц или обозначений*: смена угловой шкалы (`rad → deg`), перепараметризация входа или биекция между стандартами обозначений (`OAB_V1 ↔ OPPOSITE_SIDE_V1`).
   - **Ось 2 — назначение в процессе проверки (ортогональный тег, *не* пятый класс):**
     - **`VERIFICATION`** — тег, указывающий, что запись используется для проверки / контроля корректности реализации (например, `AUXILIARY` + `VERIFICATION` для численных невязок `VER-01..VER-09` или `AUXILIARY` + `VERIFICATION` для кросс-проверочных формул `EQ-CON-04`, `RT-BASE-05`). Присвоение тега `VERIFICATION` **не** меняет основной класс формулы и **не** подменяет её статус доказательства (`VERIFIED | DERIVED | CONJECTURE | ANALOGY | PROPOSED`).
6. **Различие реестровых идентификаторов и атомарных выражений (`D-05`):** число **62** обозначает количество **уникальных реестровых ID**, а не количество атомарных скалярных уравнений. Не менее **9 записей** являются составными (`RT-DER-05` [2], `RT-INV-01` [2], `EQ-CON-03` [2], `EQ-CON-04` [3], `EQ-INV-02` [3], `IC-INV-03` [2], `IC-INV-06` [3], `VER-08` [2], `VER-09` [3]) — при полной декомпозиции получается **~78+ атомарных скалярных выражений**. Формула высоты $h = \frac{\sqrt{3}}{2}s$ имеет отдельный паспорт UMFP `F-EQ-01` (`UMFP.STR.ALG.0AEEBF`), но в настоящем реестре вложена внутрь составной записи `EQ-CON-03` (без создания дублирующего ID).

> **Важно о независимости осей `A–H`, `BASE/COUPLING/AUXILIARY/CONVERSION` и тега `VERIFICATION`:** эти классификации **ортогональны**. Например, теорема Пифагора `RT-BASE-02` ($a^2+b^2=c^2$) относится к категории `A` (фундаментальная исходная теорема), но по структурной роли (Ось 1) является **`COUPLING`** (связывает три стороны $\triangle OAB$ через условие $\angle O = 90^\circ$). Записи `VER-01..VER-10` сохраняют основной класс **`AUXILIARY`**, а не выделяются в 5-й класс.

---

## 2. Сводная статистика инвентаризации

| Блок | Уникальных ID | Категории | `BASE` | `COUPLING` | `AUXILIARY` | `CONVERSION` | Слой |
| :--- | :---: | :--- | :---: | :---: | :---: | :---: | :--- |
| 3.1. Коэффициенты и константы (Кат. E) | **7** *(6 E1 + 1 E2)* | E1 (6), E2 (1) | 0 | 6 | 0 | 1 | Математическая модель |
| 3.2. Базовый прямоугольный $\triangle OAB$ | **12** | A, B, C, F | 3 | 6 | 3 | 0 | Математическая модель |
| 3.3. Равносторонние $\triangle$ `T_a, T_b, T_c` | **12** | A, B, C, F | 3 | 4 | 5 | 0 | Математическая модель |
| 3.4. Вписанные окружности `K_a, K_b, K_c` | **15** | A, B, C, F | 3 | 9 | 3 | 0 | Математическая модель |
| 3.5. Динамические, масштабные и мостовые | **6** | D, G | 0 | 4 | 0 | 2 | Математическая модель |
| 3.6. Формулы проверки и невязок (`VER-*`) | **10** | H | 0 | 0 | 10 | 0 | Слой верификации |
| **Итого (модель + верификация)** | **62** | **A–H** | **9** | **29** | **21** | **3** | — |
| 6. Экранная геометрия, SVG и UI *(вне модели)* | **12** | VIS | — | — | — | — | Визуализация / SVG *(отдельно)* |

> **Сверка учёта коэффициентов (v0.1.1):** в инвентаризации учтено **7** записей категории E (`EQ-COEF-01`..`03`, `IC-COEF-01`..`04`). Из них **6** (`EQ-COEF-02`, `EQ-COEF-03`, `IC-COEF-01`..`04`) являются безразмерными геометрическими коэффициентами подобия и входят в `COEFFICIENT_SYSTEM.md`, `DYNAMIC_RELATIONS_CATALOG.md` и `CoefficientPassport` (`COEF-KH`..`COEF-KFILL`). Запись `EQ-COEF-01` (`RAD2DEG = 180/π`) относится к классу `UNIT_CONVERSION` (`CONVERSION`) и намеренно исключена из геометрического каталога коэффициентов.

---

## 3. Полный перечень формул математической модели

### 3.1. Коэффициенты и константы масштабирования (Категория E: 6 геометрических + 1 преобразование единиц)

| ID | Подкат. | Сущность | Кросс-ID (`DRP` / `UMFP Map`) | Математическая запись | Класс роли (`mathematicalRole`) | Размерность | В `CoefficientPassport`? | Переменные / константы | Домен | Место в коде | Математическое обоснование классификации |
| :--- | :---: | :---: | :--- | :--- | :--- | :---: | :---: | :--- | :---: | :--- | :--- |
| `EQ-COEF-01` | E2 | **`CONVERSION`** | — *(исключён)* | $\text{RAD2DEG} = \dfrac{180}{\pi}$ | `UNIT_CONVERSION` | `deg / rad` | **Нет** | $\pi$ | `GEOMETRY` | `canonicalEquilateralModel.ts:20` | Меняет лишь единицу записи *одного и того же* плоского угла (`rad → deg`); не задаёт геометрической фигуры или отношения между ними. |
| `EQ-COEF-02` | E1 | **`COUPLING`** | `COEF-KH` / `F-COEF-01` | $k_h = \dfrac{\sqrt{3}}{2}$ | `LINEAR_PROPORTIONALITY` | `1` (`L/L`) | **Да** | $\sqrt{3}$ | `GEOMETRY` | `canonicalEquilateralModel.ts:23` | Внутрифигурный коэффициент линейной связности $h/s = \sin 60^\circ$ в равностороннем $\triangle$; корневой узел графа коэффициентов (`k_S, k_r, k_L, k_C, k_fill`). |
| `EQ-COEF-03` | E1 | **`COUPLING`** | `COEF-KS` / `F-COEF-02` | $k_S = \dfrac{\sqrt{3}}{4}$ | `AREA_PROPORTIONALITY` | `1` (`L²/L²`) | **Да** | $\sqrt{3}$ | `GEOMETRY` | `canonicalEquilateralModel.ts:22` | Внутрифигурный квадратичный форм-фактор $S/s^2 = \frac{1}{2}k_h$; его постоянство для всех трёх $T_x$ обеспечивает перенос $a^2+b^2=c^2 \to S_a+S_b=S_c$. |
| `IC-COEF-01` | E1 | **`COUPLING`** | `COEF-KR` / `F-COEF-03` | $k_r = \dfrac{\sqrt{3}}{6}$ | `LINEAR_PROPORTIONALITY` | `1` (`L/L`) | **Да** | $\sqrt{3}$ | `GEOMETRY` | `inscribedCirclesModel.ts:22` | Межфигурный коэффициент линейной связности $r/s = k_h/3$, сцепляющий окружность $K_x$ с описывающим её равносторонним треугольником $T_x$. |
| `IC-COEF-02` | E1 | **`COUPLING`** | `COEF-KL` / `F-COEF-04` | $k_L = \dfrac{\pi}{\sqrt{3}}$ | `LINEAR_PROPORTIONALITY` | `1` (`L/L`) | **Да** | $\pi, \sqrt{3}$ | `GEOMETRY` | `inscribedCirclesModel.ts:23` | Межфигурный коэффициент линейной связности $L/s = 2\pi k_r$ между стороной $T_x$ и длиной окружности $K_x$. |
| `IC-COEF-03` | E1 | **`COUPLING`** | `COEF-KC` / `F-COEF-05` | $k_C = \dfrac{\pi}{12}$ | `AREA_PROPORTIONALITY` | `1` (`L²/L²`) | **Да** | $\pi$ | `GEOMETRY` | `inscribedCirclesModel.ts:24` | Межфигурный квадратичный коэффициент $C/s^2 = \pi k_r^2$, переносящий теорему Пифагора в аддитивность площадей кругов $C_c = C_a + C_b$. |
| `IC-COEF-04` | E1 | **`COUPLING`** | `COEF-KFILL` / `F-COEF-06` | $k_{\text{fill}} = \dfrac{\pi}{3\sqrt{3}}$ | `OTHER` *(`AREA_RATIO`)* | `1` (`L²/L²`) | **Да** | $\pi, \sqrt{3}$ | `GEOMETRY` | `inscribedCirclesModel.ts:25` | Межфигурный коэффициент заполнения $C/S = k_C/k_S = k_L/3$, связывающий площади двух разнородных оснований ($K_x$ и $T_x$). |

> **Обоснование исключения `EQ-COEF-01` (`RAD2DEG = 180/π`):** эта константа не выражает внутреннего геометрического отношения между величинами фигуры; она лишь меняет числовую шкалу записи *одного и того же* плоского угла (`rad → deg`, единица `deg/rad`). Смена угловой шкалы не меняет форму треугольника, инварианты подобия, однородность масштабирования и пифагоровы равенства.  
> **Обоснование классификации `IC-COEF-04` (`k_fill`):** в отличие от `k_S = S/s²` и `k_C = C/s²` (переводящих квадрат линейной стороны в площадь), `k_fill = C/S` является отношением *двух площадей* (доля заполнения, порядок $0$ по $s$ и порядок $1$ по $S$). В рамках четырёх базовых классов `{LINEAR_PROPORTIONALITY, AREA_PROPORTIONALITY, UNIT_CONVERSION, OTHER}` ему назначен класс `OTHER` с явной подролью `AREA_RATIO`.

### 3.2. Базовый прямоугольный треугольник `△OAB` (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`)

| ID | Кат. | Сущность | Математическая запись | Переменные | Домен | Место в коде | Ограничения | Доказательство / тест | Математическое обоснование классификации |
| :--- | :---: | :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| `RT-BASE-01` | C | **`AUXILIARY`** | $O = (0, 0),\ A = (0, a),\ B = (b, 0)$ | $a, b$ | `GEOMETRY` | `canonicalEquilateralModel.ts:56-58` | $a,b>0$ конечн. | Аксиома канона / `canonicalAdapterAndValidation` | Фиксирует координатную привязку в `GeometricMechanism` (`OAB_V1`); сами математические законы инвариантны к повороту и сдвигу. |
| `RT-BASE-02` | A | **`COUPLING`** | $a^2 + b^2 = c^2$ | $a, b, c$ | `GEOMETRY` | `semanticContract.ts:38`, `canonicalValidators.ts:72` | $\angle O = 90°,\ a,b>0$ | `VERIFIED` (`PTH-001`) / `equilateralGoldenSimulation` | Фундаментальное уравнение связности трёх сторон треугольника, возникающее из условия ортогональности $\angle AOB = 90^\circ$. |
| `RT-BASE-03` | A | **`COUPLING`** | $c = \sqrt{a^2 + b^2}$ (`Math.hypot(a,b)`) | $a, b, c$ | `GEOMETRY` | `canonicalEquilateralModel.ts:54` | $a,b>0$ | Следствие `RT-BASE-02` / `equilateralGoldenSimulation` | Явная функциональная форма пифагоровой связности, выражающая гипотенузу $c$ через независимые катеты $(a, b)$. |
| `RT-BASE-04` | C | **`BASE`** | $d(P,Q) = \sqrt{(q_x-p_x)^2 + (q_y-p_y)^2}$ | $P, Q \in \mathbb{R}^2$ | `GEOMETRY` | `canonicalEquilateralModel.ts:25-27` | $P,Q$ конечны | Определение метрики / все тесты | Аксиоматическое определение евклидова расстояния в $\mathbb{R}^2$, базовое для измерения любой изолированной фигуры. |
| `RT-BASE-05` | C | **`AUXILIARY`** | $\theta = \operatorname{atan2}(|\vec{u}_1 \times \vec{u}_2|, \vec{u}_1 \cdot \vec{u}_2) \cdot \frac{180}{\pi}$ | $V, P_1, P_2$ | `GEOMETRY` | `canonicalEquilateralModel.ts:29-41` | $P_1, P_2 \neq V$ | Определение / `canonicalAdapterAndValidation` | Вспомогательная векторная формула измерения произвольного угла по координатам вершин (с переводом в градусы для валидатора). |
| `RT-DER-01` | B | **`COUPLING`** | $\alpha = \operatorname{atan2}(b, a)$ | $a, b, \alpha$ | `GEOMETRY` | `canonicalEquilateralModel.ts:61` | $a,b>0$ | Из $\triangle OAB$ / `canonicalAdapterAndValidation` | Связывает острый угол $\alpha = \angle OAB$ с парой катетов $(a, b)$ через прямоугольность $\triangle OAB$. |
| `RT-DER-02` | B | **`COUPLING`** | $\beta = \operatorname{atan2}(a, b)$ | $a, b, \beta$ | `GEOMETRY` | `canonicalEquilateralModel.ts:63` | $a,b>0$ | Из $\triangle OAB$ / `canonicalAdapterAndValidation` | Связывает острый угол $\beta = \angle OBA$ с парой катетов $(a, b)$ через прямоугольность $\triangle OAB$. |
| `RT-DER-03` | B | **`COUPLING`** | $t = \dfrac{b}{a} = \tan\alpha$ | $a, b, t$ | `ALGEBRA` | `canonicalEquilateralModel.ts:69` | $a > 0$ | Определение / `legSwapSymmetry` | Параметрический коэффициент формы, связывающий оба катета, угол $\alpha$ и распределение площадей $\sigma_a = \frac{1}{1+t^2}$. |
| `RT-DER-04` | B | **`AUXILIARY`** | $\rho = \dfrac{a}{b} = \dfrac{1}{t} = \tan\beta$ | $a, b, \rho$ | `ALGEBRA` | `canonicalEquilateralModel.ts:91`, `inputValidation.ts:43` | $b > 0$ | Определение / `canonicalAdapterAndValidation` | Вспомогательная обратная величина $1/t$, не вводящая новой связи (применяется в `classifyPracticalDomain`). |
| `RT-DER-05` | A | **`BASE`** | $P_{\triangle} = a + b + c,\quad p = \dfrac{P_{\triangle}}{2}$ | $a, b, c$ | `GEOMETRY` | `canonicalEquilateralModel.ts:66-67` | $a,b,c > 0$ | Определение / `equilateralGoldenSimulation` | Собственная метрическая характеристика изолированного треугольника (сумма длин его сторон). |
| `RT-DER-06` | A | **`BASE`** | $S_{\triangle OAB} = \dfrac{1}{2} a b$ | $a, b$ | `GEOMETRY` | `canonicalEquilateralModel.ts:68` | $\angle O = 90°,\ a,b>0$ | Классическая / `equilateralGoldenSimulation` | Собственная формула площади изолированного прямоугольного треугольника без привлечения внешних надстроек. |
| `RT-INV-01` | F | **`COUPLING`** | $\vec{OA}\cdot\vec{OB} = 0,\quad \alpha + \beta = 90°$ | $O,A,B,\alpha,\beta$ | `GEOMETRY` | `canonicalValidators.ts:70-73` | $a,b>0$ | Строгое / `canonicalAdapterAndValidation` | Закон взаимного ограничения катетов и острых углов, порождающий пифагорову связность всей конструкции. |

### 3.3. Равносторонние треугольники `T_a, T_b, T_c` (`CANONICAL_EQUILATERAL_EXTENSION_V1`)

| ID | Кат. | Сущность | Математическая запись | Переменные | Домен | Место в коде | Ограничения | Доказательство / тест | Математическое обоснование классификации |
| :--- | :---: | :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| `EQ-CON-01` | C | **`AUXILIARY`** | $M = \left(\dfrac{x_0+x_1}{2},\ \dfrac{y_0+y_1}{2}\right)$ | $P_0, P_1$ | `GEOMETRY` | `canonicalEquilateralModel.ts:114-117` | $P_0 \neq P_1$ | Определение / `canonicalAdapterAndValidation` | Промежуточная конструктивная точка (середина основания) для вычисления вершины $E$. |
| `EQ-CON-02` | C | **`AUXILIARY`** | $\vec{n} = \pm\left(-\dfrac{y_1-y_0}{s},\ \dfrac{x_1-x_0}{s}\right),\ \vec{n}\cdot(R-M) \le 0$ | $P_0, P_1, R, s$ | `GEOMETRY` | `canonicalEquilateralModel.ts:120-127` | $s>0,\ R \notin P_0P_1$ | Ортогональность / `canonicalAdapterAndValidation` | Вспомогательный алгоритм выбора знака единичной внешней нормали в координатном слое. |
| `EQ-CON-03` | C | **`AUXILIARY`** | $E = M + h\,\vec{n},\quad h = k_h s = \dfrac{\sqrt{3}}{2}s$ | $M, \vec{n}, s, \sqrt{3}$ | `GEOMETRY` | `canonicalEquilateralModel.ts:129-133` | $s > 0$ | Строгое / `equilateralGoldenSimulation` | Координатное построение вершины $E$ в слое `GeometricMechanism` *(составная запись [2]: встроенная высота $h = k_h s$ имеет отдельный паспорт UMFP **`F-EQ-01`** и опирается на `EQ-COEF-02`)*. |
| `EQ-CON-04` | C | **`AUXILIARY`** | $E_a = \left(-\dfrac{\sqrt{3}}{2}a,\ \dfrac{a}{2}\right),\ E_b = \left(\dfrac{b}{2},\ -\dfrac{\sqrt{3}}{2}b\right),\ E_c = \left(\dfrac{b+\sqrt{3}a}{2},\ \dfrac{a+\sqrt{3}b}{2}\right)$ | $a, b, \sqrt{3}$ | `GEOMETRY` | `canonicalValidators.ts:161-166`, `canonicalAdapter.ts:130-135` | $a,b>0$ | Вывод из `EQ-CON-03` / `canonicalAdapterAndValidation` | Замкнутые координаты в фиксированных осях `OAB_V1` (используются для аналитической кросс-проверки построения). |
| `EQ-CON-05` | C | **`BASE`** | $G = \left(\dfrac{x_0+x_1+x_2}{3},\ \dfrac{y_0+y_1+y_2}{3}\right)$ | $P_0, P_1, E$ | `GEOMETRY` | `canonicalEquilateralModel.ts:135-138` | Невырожд. $\triangle$ | Определение / `inscribedCircles` | Собственное аффинно-инвариантное определение барицентра (центроида) изолированного треугольника. |
| `EQ-BASE-01` | A | **`BASE`** | $P_{\text{eq}} = 3s$ | $s$ | `GEOMETRY` | `canonicalEquilateralModel.ts:170` | $s > 0$ | Определение / `equilateralGoldenSimulation` | Собственный периметр изолированного равностороннего треугольника со стороной $s$. |
| `EQ-BASE-02` | B | **`BASE`** | $S(s) = k_S s^2 = \dfrac{\sqrt{3}}{4}s^2$ ($s \in \{a,b,c\}$) | $s, \sqrt{3}$ | `GEOMETRY` | `canonicalEquilateralModel.ts:171` | $s > 0$ | Строгое (`\frac{1}{2}sh`) / `equilateralGoldenSimulation` | Собственная площадь одного изолированного равностороннего треугольника (справедлива вне привязки к $\triangle OAB$). |
| `EQ-INV-01` | F | **`COUPLING`** | $S_c = S_a + S_b$ | $S_a, S_b, S_c$ | `GEOMETRY` | `canonicalEquilateralModel.ts:235-238` | $\angle O = 90°,\ a,b>0$ | `DERIVED` (`GEO-PYT-002`) / `equilateralGoldenSimulation` | Закон межфигурной связности трёх треугольников $T_a, T_b, T_c$, сцепленных через общие стороны $\triangle OAB$. |
| `EQ-INV-02` | F | **`COUPLING`** | $\dfrac{S_a}{S_c} = \cos^2\alpha = \sin^2\beta,\ \dfrac{S_b}{S_c} = \sin^2\alpha = \cos^2\beta,\ \dfrac{S_a}{S_c}+\dfrac{S_b}{S_c}=1$ | $S_x, \alpha, \beta$ | `ALGEBRA` | `canonicalEquilateralModel.ts:240-241, 259`, `canonicalValidators.ts:198-208` | $a,b > 0$ | Строгое / `canonicalAdapterAndValidation` | Связывает доли площадей надстроек $T_a, T_b, T_c$ с острыми углами базового треугольника $\triangle OAB$. |
| `EQ-DER-01` | B | **`COUPLING`** | $\dfrac{S_a}{S_b} = \dfrac{a^2}{b^2} = \dfrac{1}{t^2}$ | $S_a, S_b, a, b, t$ | `ALGEBRA` | `canonicalEquilateralModel.ts:260` | $a,b > 0$ | Строгое / `legSwapSymmetry` | Связывает две катетные надстройки $T_a$ и $T_b$ между собой через параметр формы $t$ базового $\triangle OAB$. |
| `EQ-DER-02` | B | **`AUXILIARY`** | $S_{\text{total}} = S_{\triangle OAB} + S_a + S_b + S_c$ | $S_\triangle, S_a, S_b, S_c$ | `GEOMETRY` | `canonicalEquilateralModel.ts:261` | Неперекр. $T_x$ | Аддитивность / `equilateralGoldenSimulation` | Вспомогательная суммарная метрика (общая площадь объединения непересекающихся областей); не вводит нового закона. |
| `EQ-INV-03` | F | **`COUPLING`** | $E_a.x < 0,\ E_b.y < 0,\ a E_c.x + b E_c.y - ab = \dfrac{\sqrt{3}}{2}c^2 > 0$ | $a, b, c, E_x$ | `GEOMETRY` | `canonicalValidators.ts:151-160` | $a,b>0$ | Строгое (Док. 10) / `canonicalAdapterAndValidation` | Геометрические неравенства взаимного расположения: запрещают перекрытие между $T_a, T_b, T_c$ и внутренностью $\triangle OAB$. |

### 3.4. Вписанные окружности `K_a, K_b, K_c` (`INSCRIBED_CIRCLES_PROPORTIONALITY_V1`)

| ID | Кат. | Сущность | Математическая запись | Переменные | Домен | Место в коде | Ограничения | Доказательство / тест | Математическое обоснование классификации |
| :--- | :---: | :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| `IC-CON-01` | C | **`AUXILIARY`** | $I = \dfrac{l_0 v_0 + l_1 v_1 + l_2 v_2}{l_0 + l_1 + l_2}$, где $l_i = \|v_{i+1}-v_{i+2}\|$ | $v_0, v_1, v_2$ | `GEOMETRY` | `inscribedCirclesModel.ts:157-168` | Невырожд. $\triangle$ | Теорема об инцентре / `inscribedCircles` (`IC-02`) | Конструктивный барицентрический алгоритм нахождения точки пересечения биссектрис по координатам вершин. |
| `IC-CON-02` | C | **`AUXILIARY`** | $u = \dfrac{(P-A)\cdot(B-A)}{\|B-A\|^2},\ F = A + u(B-A),\ d = \|P-F\|$ | $P, A, B$ | `GEOMETRY` | `inscribedCirclesModel.ts:121-136` | $A \neq B$ | Проекция / `inscribedCircles` (`IC-02`) | Вспомогательная векторная операция ортогональной проекции центра на сторону для вычисления точки касания. |
| `IC-CON-03` | C | **`AUXILIARY`** | $r = \dfrac{d_0 + d_1 + d_2}{3}$ | $d_0, d_1, d_2$ | `GEOMETRY` | `inscribedCirclesModel.ts:176` | $d_0=d_1=d_2>0$ | Определение / `inscribedCircles` (`IC-01`, `IC-02`) | Численное усреднение трёх равных перпендикуляров (обеспечивает независимость конструктивного $r$ от формулы $k_r s$). |
| `IC-DER-01` | B | **`COUPLING`** | $r(s) = k_r s = \dfrac{\sqrt{3}}{6}s = \dfrac{h}{3}$ ($s \in \{a,b,c\}$) | $r, s, h, \sqrt{3}$ | `GEOMETRY` | `inscribedCirclesModel.ts:22, 203` | $s > 0$, равност. $\triangle$ | Строгое (Док. 2) / `inscribedCircles` (`IC-03`) | Основная формула межфигурной связности: определяет радиус окружности $K$ через сторону $s$ описанного треугольника $T$. |
| `IC-BASE-01` | A | **`BASE`** | $d = 2r$ | $d, r$ | `GEOMETRY` | `inscribedCirclesModel.ts:177` | $r > 0$ | Определение / `renderSmoke` | Собственное определение диаметра изолированной окружности радиуса $r$. |
| `IC-BASE-02` | A | **`BASE`** | $L = 2\pi r$ | $L, r, \pi$ | `GEOMETRY` | `inscribedCirclesModel.ts:178` | $r > 0$ | Классическая / `inscribedCircles` (`IC-04`) | Собственная формула длины изолированной окружности радиуса $r$. |
| `IC-DER-02` | B | **`COUPLING`** | $L(s) = k_L s = \dfrac{\pi}{\sqrt{3}}s$ ($s \in \{a,b,c\}$) | $L, s, \pi, \sqrt{3}$ | `GEOMETRY` | `inscribedCirclesModel.ts:23, 204` | $s > 0$, равност. $\triangle$ | Строгое (Док. 3) / `inscribedCircles` (`IC-04`) | Межфигурная связность длины окружности $K$ со стороной $s$ треугольника $T$ (композиция `IC-BASE-02` и `IC-DER-01`). |
| `IC-BASE-03` | A | **`BASE`** | $C = \pi r^2$ | $C, r, \pi$ | `GEOMETRY` | `inscribedCirclesModel.ts:179` | $r > 0$ | Классическая / `inscribedCircles` (`IC-07`) | Собственная формула площади изолированного круга радиуса $r$. |
| `IC-DER-03` | B | **`COUPLING`** | $C(s) = k_C s^2 = \dfrac{\pi}{12}s^2$ ($s \in \{a,b,c\}$) | $C, s, \pi$ | `GEOMETRY` | `inscribedCirclesModel.ts:24` | $s > 0$, равност. $\triangle$ | Строгое (Док. 4) / `inscribedCircles` (`IC-07`) | Межфигурная связность площади круга $K$ со стороной $s$ треугольника $T$ (композиция `IC-BASE-03` и `IC-DER-01`). |
| `IC-INV-01` | F | **`COUPLING`** | $\dfrac{r_a}{a} = \dfrac{r_b}{b} = \dfrac{r_c}{c} = \dfrac{\sqrt{3}}{6}$ | $r_x, a, b, c, \sqrt{3}$ | `ALGEBRA` | `inscribedCirclesModel.ts:203, 277-281` | $a,b > 0$ | Строгое (Док. 2) / `inscribedCircles` (`IC-03`) | Инвариант синхронной линейной пропорциональности трёх радиусов сторонам $\triangle OAB$. |
| `IC-INV-02` | F | **`COUPLING`** | $\dfrac{L_a}{a} = \dfrac{L_b}{b} = \dfrac{L_c}{c} = \dfrac{\pi}{\sqrt{3}}$ | $L_x, a, b, c, \pi, \sqrt{3}$ | `ALGEBRA` | `inscribedCirclesModel.ts:204, 283-290` | $a,b > 0$ | Строгое (Док. 3) / `inscribedCircles` (`IC-04`) | Инвариант синхронной линейной пропорциональности трёх длин окружностей сторонам $\triangle OAB$. |
| `IC-INV-03` | F | **`COUPLING`** | $r_a + r_b > r_c,\quad L_a + L_b > L_c$ | $r_x, L_x$ | `ALGEBRA` | `inscribedCirclesModel.ts:252-256` | $a,b > 0$ | Строгое (Док. 8) / `inscribedCircles` | Самостоятельный математический инвариант строгой неаддитивности (опровергает $r_c=r_a+r_b$ и $L_c=L_a+L_b$); по решению `R2` **не** включается в 19 записей runtime `CheckResult`. |
| `IC-INV-04` | F | **`COUPLING`** | $r_c^2 = r_a^2 + r_b^2$ | $r_a, r_b, r_c$ | `ALGEBRA` | `inscribedCirclesModel.ts:258-261` | $\angle O = 90°,\ a,b>0$ | `DERIVED` (Док. 5) / `inscribedCircles` (`IC-05`) | Квадратичный пифагоров закон связности радиусов трёх окружностей. |
| `IC-INV-05` | F | **`COUPLING`** | $L_c^2 = L_a^2 + L_b^2$ | $L_a, L_b, L_c$ | `ALGEBRA` | `inscribedCirclesModel.ts:263-267` | $\angle O = 90°,\ a,b>0$ | `DERIVED` (Док. 6) / `inscribedCircles` (`IC-06`) | Квадратичный пифагоров закон связности длин трёх окружностей. |
| `IC-INV-06` | F | **`COUPLING`** | $C_c = C_a + C_b,\ \dfrac{C_a}{C_c}=\cos^2\alpha,\ \dfrac{C_b}{C_c}=\sin^2\alpha$ | $C_a, C_b, C_c, \alpha$ | `GEOMETRY` | `inscribedCirclesModel.ts:269-275, 406-418` | $\angle O = 90°,\ a,b>0$ | `DERIVED` (Док. 7, 9) / `inscribedCircles` (`IC-07`..`IC-09`) | Аддитивный закон площадей трёх вписанных кругов и их тригонометрическое сцепление с углом $\alpha$. |

*(Примечание: отношение $C/S = k_{\text{fill}} = \pi/(3\sqrt{3})$ вычисляется в `inscribedCirclesModel.ts:205` и учтено под `IC-COEF-04`.)*

### 3.5. Динамические, масштабные и мостовые преобразования (Категории D, G)

| ID | Кат. | Сущность | Математическая запись | Переменные | Домен | Место в коде | Ограничения | Доказательство / тест | Математическое обоснование классификации |
| :--- | :---: | :---: | :--- | :--- | :---: | :--- | :--- | :--- | :--- |
| `DYN-01` | G | **`COUPLING`** | $(a', b') = (\lambda a, \lambda b) \implies c'=\lambda c,\ r'=\lambda r,\ L'=\lambda L$ | $a,b,\lambda$ | `GEOMETRY` | `App.tsx:195-201` (`handleApplyScale` → `handleSetBoth:177-189`) | $\lambda > 0$ конечн. | Строгое / `legSwapSymmetry` | Закон совместной однородности степени $m=1$, синхронно связывающий линейные величины всех слоёв при гомотетии. |
| `DYN-02` | G | **`COUPLING`** | $(a', b') = (\lambda a, \lambda b) \implies S'=\lambda^2 S,\ C'=\lambda^2 C$ | $a,b,\lambda$ | `GEOMETRY` | `App.tsx:195-201`, `legSwapSymmetry.test.ts` | $\lambda > 0$ | Строгое / `legSwapSymmetry` | Закон совместной однородности степени $m=2$, связывающий площади всех треугольников и кругов при гомотетии. |
| `DYN-03` | G | **`COUPLING`** | $(a', b') = (\lambda a, \lambda b) \implies t'=t,\ \alpha'=\alpha,\ \beta'=\beta$ | $a,b,\lambda$ | `GEOMETRY` | `legSwapSymmetry.test.ts` | $\lambda > 0$ | Строгое / `legSwapSymmetry` | Закон масштабной инвариантности ($m=0$) безразмерных углов и отношений формы. |
| `DYN-04` | D | **`COUPLING`** | $\sigma(a,b) = (b,a) \implies T_a \leftrightarrow T_b,\ K_a \leftrightarrow K_b,\ (x,y)\mapsto(y,x)$ | $a,b$ | `GEOMETRY` | `App.tsx:191-193` (`handleSwapLegs` → `handleSetBoth:177-189`) | $a,b > 0$ | Строгое ($\sigma^2 = \text{id}$) / `legSwapSymmetry` | Глобальная инволютивная симметрия конструкции (отражение отн. $y=x$), попарно связывающая катетные надстройки. |
| `DYN-05` | D | **`CONVERSION`** | $b = a \tan\alpha$ | $a, \alpha, b$ | `GEOMETRY` | `AreaExplorationPanel.tsx:65` | $\alpha \in [2°, 88°],\ a>0$ | Обратная к `RT-DER-01` / UI smoke | Перепараметризация входа `(a, α) → (a, b)` для интерактивного выбора угла; не вводит нового инварианта сверх `RT-DER-01`. |
| `DYN-06` | D | **`CONVERSION`** | $a_{\text{OAB}} \leftrightarrow b_{\text{shadow}},\ b_{\text{OAB}} \leftrightarrow a_{\text{shadow}}$ | $a, b$ | `ALGEBRA` | `canonicalAdapter.ts:60-73` | $a,b > 0$ | Биекция / `canonicalAdapterAndValidation` | Преобразование системы обозначений между `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` и `CANONICAL_OPPOSITE_SIDE_V1` при неизменной физической геометрии. |

### 3.6. Записи проверки, численных невязок и санитизации ввода (Категория H; основной класс `AUXILIARY` + тег `VERIFICATION`)

> **Анализ действительной природы `VER-01..VER-10` (Stage 4, `R3`):** эти 10 записей **не** переводятся автоматически в самостоятельные геометрические законы и **не** образуют 5-го класса. По Оси 1 (математическая роль) все они остаются **`AUXILIARY`**, а по Оси 2 (назначение проверки) получают ортогональный тег **`VERIFICATION`**. По своей природе они делятся на:
> - **9 метрик численной невязки `float64` (`VER-01..VER-09`)** — нормированные или абсолютные разности `|lhs - rhs|` для runtime-валидаторов;
> - **1 инженерную процедуру санитизации/классификации ввода (`VER-10`)** — `clamp` и разметка практического диапазона UI (не является формулой геометрической модели).

| ID | Кат. | Ось 1 (класс) | Ось 2 (тег) | Природа записи | Математическая запись | Домен | Место в коде | Допуск (default) | Математическое обоснование классификации |
| :--- | :---: | :---: | :---: | :--- | :--- | :---: | :--- | :---: | :--- |
| `VER-01` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки | $\delta_{\text{orient}} = \max(\|O\|, |A_x|, |A_y-a|, |B_x-b|, |B_y|, |l_{OA}-a|, |l_{OB}-b|) / \max(a,b)$ | `ALGEBRA` | `canonicalValidators.ts:51-61` | `1e-10` | Нормированная численная невязка координатной привязки `RT-BASE-01`. |
| `VER-02` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки | $\delta_{\text{eqSide}} = \max_i |e_i - s| / s$ | `ALGEBRA` | `canonicalValidators.ts:13-21` | `1e-10` | Численная метрика равенства длин сторон $T_a, T_b, T_c$. |
| `VER-03` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки | $\delta_{60°} = \max_i |\theta_i - 60°|$ | `ALGEBRA` | `canonicalValidators.ts:23-29` | `180·1e-10°` | Численное отклонение 9 внутренних углов от $60^\circ$. |
| `VER-04` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки | $\delta_{\text{line}} = |a x + b y - a b| / (a b)$ | `ALGEBRA` | `canonicalValidators.ts:107-112` | `1e-10` | Численная проверка инцидентности точек прямой гипотенузы $AB$. |
| `VER-05` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки | $\delta_{\text{half}} = \left|(a E_{c,x} + b E_{c,y} - ab) - \frac{\sqrt{3}}{2}c^2\right| / \left(\frac{\sqrt{3}}{2}c^2\right)$ | `ALGEBRA` | `canonicalValidators.ts:153-160` | `1e-10` | Относительная невязка избытка внешней полуплоскости `EQ-INV-03`. |
| `VER-06` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки | $\varepsilon_S = |S_a + S_b - S_c| / S_c$ | `ALGEBRA` | `canonicalEquilateralModel.ts:236-238` | `1e-10` | Относительная невязка закона `EQ-INV-01` ($S_c = S_a + S_b$). |
| `VER-07` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки + предикат | $\delta_{\text{tan}} = \max_{x,i} |d(I_x, e_{x,i}) - r_x| / r_x,\quad u_{x,i} \in (0,1)$ | `ALGEBRA` | `inscribedCirclesModel.ts:345-369` | `1e-10` | Численная проверка касания всех 3 сторон и строго внутренней проекции (`IC-02`). |
| `VER-08` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки *(сост. [2])* | $\delta_{k_r} = \max_x |r_x/s_x - k_r|/k_r,\quad \delta_{k_L} = \max_x |L_x/s_x - k_L|/k_L$ | `ALGEBRA` | `inscribedCirclesModel.ts:277-290, 372-393` | `1e-10` | Относительный разброс наблюдаемых отношений от $k_r, k_L$ (`IC-03`, `IC-04`). |
| `VER-09` | H | **`AUXILIARY`** | `VERIFICATION` | Метрика невязки *(сост. [3])* | $\varepsilon_{r^2} = |r_a^2+r_b^2-r_c^2|/r_c^2,\ \varepsilon_{L^2} = |L_a^2+L_b^2-L_c^2|/L_c^2,\ \varepsilon_C = |C_a+C_b-C_c|/C_c$ | `ALGEBRA` | `inscribedCirclesModel.ts:261, 266, 272` | `1e-10` | Относительные невязки пифагоровых законов окружностей (`IC-05`..`IC-07`). |
| `VER-10` | H | **`AUXILIARY`** | `VERIFICATION` | Инж. санитизация ввода | $\text{clamp}(v, 10^{-6}, 10^{6})$ и классификация практического домена (Level 1 / 2) | `ALGEBRA` | `inputValidation.ts:20-65` | — | Инженерная санитизация пользовательского ввода и разметка диапазона (не мат. формула). |

---

## 4. Итоговые матрицы классификации

### 4.1. Матрица функциональных категорий (Этап B, `A–H`)

| Категория | Описание | Идентификаторы формул |
| :---: | :--- | :--- |
| **A** | Базовые формулы | `RT-BASE-02`, `RT-BASE-03`, `RT-DER-05`, `RT-DER-06`, `EQ-BASE-01`, `IC-BASE-01`, `IC-BASE-02`, `IC-BASE-03` |
| **B** | Производные формулы | `RT-DER-01`, `RT-DER-02`, `RT-DER-03`, `RT-DER-04`, `EQ-BASE-02`, `EQ-DER-01`, `EQ-DER-02`, `IC-DER-01`, `IC-DER-02`, `IC-DER-03` |
| **C** | Геометрическое построение | `RT-BASE-01`, `RT-BASE-04`, `RT-BASE-05`, `EQ-CON-01`, `EQ-CON-02`, `EQ-CON-03`, `EQ-CON-04`, `EQ-CON-05`, `IC-CON-01`, `IC-CON-02`, `IC-CON-03` |
| **D** | Динамическое изменение | `DYN-04`, `DYN-05`, `DYN-06` |
| **E** | Коэффициенты и константы (**7** = 6 E1 + 1 E2) | **E1 (геом., 6):** `EQ-COEF-02`, `EQ-COEF-03`, `IC-COEF-01`, `IC-COEF-02`, `IC-COEF-03`, `IC-COEF-04` · **E2 (перевод ед., 1):** `EQ-COEF-01` |
| **F** | Инварианты | `RT-INV-01`, `EQ-INV-01`, `EQ-INV-02`, `EQ-INV-03`, `IC-INV-01`, `IC-INV-02`, `IC-INV-03`, `IC-INV-04`, `IC-INV-05`, `IC-INV-06` |
| **G** | Масштабные преобразования | `DYN-01`, `DYN-02`, `DYN-03` |
| **H** | Численная верификация | `VER-01` .. `VER-10` |

### 4.2. Матрица структурных сущностей: Ось 1 (4 класса) × Ось 2 (ортогональный тег `VERIFICATION`)

| Класс (Ось 1) | Всего ID | В т.ч. с тегом `VERIFICATION` (Ось 2) | Идентификаторы формул | Ключевой критерий отнесения |
| :---: | :---: | :---: | :--- | :--- |
| **`BASE`** | **9** | 0 | `RT-BASE-04` *(ambient-space)*, `RT-DER-05` *([2])*, `RT-DER-06`, `EQ-CON-05`, `EQ-BASE-01`, `EQ-BASE-02`, `IC-BASE-01`, `IC-BASE-02`, `IC-BASE-03` | Описывает *изолированную* геометрическую фигуру или аксиому метрики вне сцепления с другими объектами. |
| **`COUPLING`** | **29** | 0 *(проверяются через `VER-*`)* | `EQ-COEF-02` *(intra)*, `EQ-COEF-03` *(intra)*, `IC-COEF-01`..`04` *(inter)*, `RT-BASE-02` *(кат. A)*, `RT-BASE-03` *(кат. A)*, `RT-DER-01`, `RT-DER-02`, `RT-DER-03`, `RT-INV-01` *([2])*, `EQ-INV-01`, `EQ-INV-02` *([3])*, `EQ-DER-01`, `EQ-INV-03`, `IC-DER-01`, `IC-DER-02`, `IC-DER-03`, `IC-INV-01`, `IC-INV-02`, `IC-INV-03` *([2], вне 19 чеков)*, `IC-INV-04`, `IC-INV-05`, `IC-INV-06` *([3])*, `DYN-01`, `DYN-02`, `DYN-03`, `DYN-04` | Выражает отношение, коэффициент, закон, неравенство или симметрию, порождённые *сцеплением* элементов. |
| **`AUXILIARY`** | **21** | **12** *(`VER-01..10` + кросс-проверки `EQ-CON-04`, `RT-BASE-05`)* | `RT-BASE-01`, `RT-BASE-05` *(+`VERIFICATION`)*, `RT-DER-04`, `EQ-CON-01`, `EQ-CON-02`, `EQ-CON-03` *([2], вкл. `F-EQ-01`)*, `EQ-CON-04` *([3], +`VERIFICATION`)*, `EQ-DER-02`, `IC-CON-01`, `IC-CON-02`, `IC-CON-03`, `VER-01`..`VER-10` *(+`VERIFICATION`; `VER-08` [2], `VER-09` [3])* | Координатно-конструктивная процедура (`GeometricMechanism`), обратная/суммарная агрегация или численная невязка / санитизация `VER-*`. |
| **`CONVERSION`** | **3** | 0 | `EQ-COEF-01`, `DYN-05`, `DYN-06` | Смена единиц измерения (`rad → deg`), перепараметризация входа `(a,α)→(a,b)` или перевод стандарта обозначений (`OAB_V1 ↔ OPPOSITE_SIDE_V1`). |
| **Итого модель** | **62 ID** *(≈78+ атом.)* | **12** *(10 `VER-*` + 2 вспомогат.)* | **0** пропусков, **0** дубликатов ID | Пятый класс **не создаётся** (решение `R3`). |
| *Вне модели (`VIS`)* | *12* | — | `VIS-01` .. `VIS-12` | Экранная проекция, сетка и SVG/UI-рендер (Раздел 6). |

### 4.3. Разбор пограничных решений
- **`EQ-COEF-02` ($k_h$) и `EQ-COEF-03` ($k_S$):** отнесены к `COUPLING` как *внутрифигурные* (`intra-figure`) безразмерные коэффициенты пропорциональности (связывающие сторону $s$ с $h$ и $S$ и задающие корень графа `COEFFICIENT_SYSTEM.md`), в отличие от *межфигурных* (`inter-figure`) `IC-COEF-01..04`. Формулы изолированной фигуры `EQ-BASE-02` ($S = \frac{\sqrt{3}}{4}s^2$) и `EQ-BASE-01` ($P = 3s$) остаются `BASE`.
- **`RT-BASE-02` ($a^2+b^2=c^2$) и `RT-BASE-03` ($c=\sqrt{a^2+b^2}$):** имеют двойную природу — категорию `A` (корневая теорема базового $\triangle OAB$), но по структурной Оси 1 отнесены к **`COUPLING`**, поскольку связывают три стороны треугольника через условие $\angle O = 90^\circ$.
- **`RT-BASE-04` (евклидова метрика):** сохраняет класс `BASE` с пометкой `ambient-space` (аксиома фонового пространства $\mathbb{E}^2$, а не конкретной фигуры).
- **`EQ-CON-03` ($E = M + h\vec{n}$):** классифицирована как `AUXILIARY` (составная запись [2]), поскольку в коде строит координаты внешней вершины в слое `GeometricMechanism`; встроенная высота $h = \frac{\sqrt{3}}{2}s$ паспортизована отдельно в UMFP как **`F-EQ-01`**.
- **`EQ-INV-03` (внешние полуплоскости):** сочетает координатные неравенства контракта `OAB_V1` ($E_a.x < 0$, $E_b.y < 0$ — `GeometricMechanism`) с инвариантным свойством непересечения с внутренностью $\triangle OAB$.
- **`DYN-05` ($b = a\tan\alpha$):** классифицирована как `CONVERSION`, поскольку в `AreaExplorationPanel.tsx` переводит пользовательский выбор угла $\alpha$ обратно в канонический параметр $b$, не добавляя нового закона сверх `RT-DER-01`.

---

## 5. Идентифицированные дубликаты и эквивалентные перевычисления

| Математическая сущность | Основной источник истины | Вторичное вхождение в коде | Классификация дублирования |
| :--- | :--- | :--- | :--- |
| $S(s) = (\sqrt{3}/4)s^2$ | `canonicalEquilateralModel.ts:171` | `canonicalValidators.ts:184-186`, `canonicalAdapter.ts:120-122` | **Обоснованное:** независимая проверка в валидаторе / адаптере |
| Координаты $E_a, E_b, E_c$ | `canonicalEquilateralModel.ts:120-133` (векторная нормаль) | `canonicalValidators.ts:161-166`, `canonicalAdapter.ts:130-135` (замкнутая форма) | **Обоснованное:** кросс-проверка построения аналитической формулой |
| $r(s)$: геом. проекция vs $(\sqrt{3}/6)s$ | `inscribedCirclesModel.ts:157-176` (перпендикуляры) | `inscribedCirclesModel.ts:22, 277-281` (`k_r = √3/6`) | **Обоснованное:** проверка `IC-03` против геометрического построения |
| $L = 2\pi r$ vs $(\pi/\sqrt{3})s$ | `inscribedCirclesModel.ts:178` | `inscribedCirclesModel.ts:23, 283-290` (`k_L = π/√3`) | **Эквивалентная запись** (подстановка `IC-DER-01` в `IC-BASE-02`) |
| $C = \pi r^2$ vs $(\pi/12)s^2$ | `inscribedCirclesModel.ts:179` | `inscribedCirclesModel.ts:24` (`k_C = π/12`) | **Эквивалентная запись** (подстановка `IC-DER-01` в `IC-BASE-03`) |
| $\cos^2\alpha,\ \sin^2\alpha$ | `canonicalValidators.ts:198-207` | `inscribedCirclesModel.ts:412-417`, `InscribedCirclesPanel.tsx:52-53` | **Лёгкое UI-перевычисление** (2 триг. вызова для отображения эталонной колонки таблицы; модель не дублирует) |
| $\rho = a/b$ | `canonicalEquilateralModel.ts:91` | `inputValidation.ts:43` | **Обоснованное:** `inputValidation` вызывается до построения модели |
| `calculateInscribedCirclesModel(model)` | `App.tsx:133` (`useMemo`, после `model` на `App.tsx:128-131`) | `VerificationModal.tsx:42-45` (стр. `43`, fallback, только если проп `currentInscribed` не передан) | **Единый источник соблюдён** (в runtime проп всегда передаётся из `App.tsx`) |

---

## 6. Формулы визуализации и экранной геометрии SVG *(НЕ являются частью математической модели)*

> **Правило изоляции:** выражения `VIS-01..12` отвечают исключительно за отображение в пикселях SVG и пользовательский интерфейс. Они **не относятся** к `BASE`, `COUPLING`, `AUXILIARY` (математическим) или `CONVERSION` (единиц измерения) и не подлежат паспортизации в `MathematicalLaw`.

| ID | Формула / выражение | Назначение | Файл и строки |
| :--- | :--- | :--- | :--- |
| `VIS-01` | $x_s = O_x + x \cdot \text{scale},\quad y_s = O_y - y \cdot \text{scale}$ | Проекция математических координат в SVG (`+Y` вниз) | `geometry/transforms.ts:27-36` |
| `VIS-02` | $x = (x_s - O_x)/\text{scale},\quad y = (O_y - y_s)/\text{scale}$ | Обратное преобразование при перетаскивании | `geometry/transforms.ts:41-50` |
| `VIS-03` | $\text{pad} = 0.18 \cdot \max(\Delta x, \Delta y)$ | Поля ограничивающего прямоугольника сцены | `geometry/transforms.ts:56-91` |
| `VIS-04` | $\text{scale} = \text{clamp}(\min(W\cdot f / w_m,\ H\cdot f / h_m),\ 10^{-4},\ 10^6)$ | Автоподбор масштаба `computeFitViewport` | `geometry/transforms.ts:96-122` |
| `VIS-05` | $O'_x = W'/2 - c_x\cdot\text{scale},\ O'_y = H'/2 + c_y\cdot\text{scale}$ | Сохранение центра при изменении размера окна | `geometry/transforms.ts:127-143` |
| `VIS-06` | Шаг сетки $m \cdot 10^{\lfloor \log_{10}(\text{px}_{\min}/\text{scale})\rfloor},\ m\in\{1,2,5,10\}$ | Адаптивная координатная сетка `1-2-5 × 10^k` | `geometry/transforms.ts:149-178` |
| `VIS-07` | $O'_x = m_x - (m_x - O_x)(s'/s)$ | Масштабирование колесом мыши вокруг курсора | `GeometryBoard.tsx:210-226` |
| `VIS-08` | $\text{step} = 10^{\lfloor \log_{10}(4/\text{scale})\rfloor}$ | Адаптивное округление шага перетаскивания (~4 px) | `GeometryBoard.tsx:53-60` |
| `VIS-09` | SVG-дуга сектора угла `M cx cy L x1 y1 A r r 0 0 sweep x2 y2 Z` | Отрисовка дуг углов $\alpha, \beta, 60°$ | `EquilateralTrianglesView.tsx:28-48` |
| `VIS-10` | Штрихи равенства сторон перпендикулярно отрезку | Символы равенства сторон $T_a, T_b, T_c$ | `EquilateralTrianglesView.tsx:50-86` |
| `VIS-11` | Вынос подписей `T_x/S_x` по нормали ребра `[s0, s2]` + `awaySign` для `r_x` | Предотвращение перекрытий SVG-подписей (исправление V-01) | `EquilateralTrianglesView.tsx:129-147`, `InscribedCirclesView.tsx:96-119` |
| `VIS-12` | Пропорциональные шкалы `% = v / v_{\max} \cdot 100` и кривые `cos²α / sin²α` | Интерактивные графики и полосы сравнения в панелях | `PythagorasTheoremPanel.tsx:43-46`, `AreaExplorationPanel.tsx:39-53`, `InscribedCirclesPanel.tsx:66-73` |
