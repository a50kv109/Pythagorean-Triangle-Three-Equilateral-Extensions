# UMFP_FORMULA_PASSPORT_MAPPING.md

**Проект:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**) *(самостоятельный стенд; внешние паспорта `F01–F19` / `Stage 7.2` из Remix не входят в этот документ)*  
**Референсный репозиторий:** [`a50kv109/universal-Mathematical-formula-Passport`](https://github.com/a50kv109/universal-Mathematical-formula-Passport) (`umfpVersion: "0.1.x"`)  
**Метод проверки:** фактический запуск `generatePassport(expression, { numberDomain: 'REAL' })` из `src/umfp-core/passport.ts` (без изменения кода `umfp-core`)  
**Статус документа:** Research Specification v0.1.1 (Этап E + строгая классификация сходства/эквивалентности по RFC DRP v0.1.1)

---

## 1. Соответствие константам `CONSTANT_REGISTRY` (`src/umfp-core/constantRegistry.ts`)

Все иррациональные константы нашего стенда **уже присутствуют** в действующем реестре `umfp-core 0.1.x` — расширение `constantRegistry.ts` не требуется:

| Символ в стенде | `constantId` в UMFP | `kind` | `numberDomain` | `exactValue` | `minimalPolynomial` |
| :---: | :--- | :--- | :---: | :--- | :--- |
| $\pi$ | `MATH_CONST_PI` | `TRANSCENDENTAL` | `REAL` | `π` | `null` |
| $\sqrt{3}$ | `MATH_CONST_SQRT3` | `ALGEBRAIC` | `REAL` | `sqrt(3)` | `x^2 - 3` |
| $\sqrt{2}$ *(в пресете `(4,4,4√2)`)* | `MATH_CONST_SQRT2` | `ALGEBRAIC` | `REAL` | `sqrt(2)` | `x^2 - 2` |
| $0, 1$ | `MATH_NUM_ZERO`, `MATH_NUM_ONE` | `NUMERIC_SPECIAL` | `REAL` | `0`, `1` | `x`, `x - 1` |

---

## 2. Соответствие существующим записям `insight-bank/`

В `insight-bank/geometry/pythagorean-family/` уже существуют 6 пилотных записей:

| ID в Insight Bank | Название | Связь с нашим стендом | Статус |
| :--- | :--- | :--- | :---: |
| `PTH-001` | Классическая теорема Пифагора (`a^2 + b^2 = c^2`) | Корневая аксиома/теорема (`RT-BASE-02`) | `VERIFIED` |
| `PTH-002` | Подобные фигуры на сторонах (`S_a + S_b = S_c`) | Общий принцип переноса для $T_x$ ($k=\frac{\sqrt{3}}{4}$) и $K_x$ ($k=\frac{\pi}{12}$) | `DERIVED` |
| `PTH-003` | Окружности в квадратах на сторонах (`A = πa²/4`) | Структурная аналогия (в квадрате $k=\frac{\pi}{4}$, в равност. $\triangle$ — $k_C=\frac{\pi}{12}$, ровно в 3 раза меньше!) | `DERIVED` |
| `PTH-004` | Четыре окружности (эталон `Four Circles`) | Эталон геометрического канона `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` | `DERIVED` |
| `PTH-005` | Высота и проекции на гипотенузу | Смежная запись семейства | `DERIVED` |
| **`GEO-PYT-002`** | **Равносторонние треугольники на сторонах** | **Прямое соответствие базовому слою (`EQ-BASE-02`, `EQ-INV-01`)** | `DERIVED` |
| *`GEO-PYT-003` (предлагается)* | *Вписанные окружности равносторонних треугольников* | *Новый слой `INSCRIBED_CIRCLES_PROPORTIONALITY_V1` ($r_x, L_x, C_x$)* | *`DERIVED` (кандидат)* |

---

## 3. Воспроизведённые паспорта `FormulaPassport` (`umfp-core 0.1.x`)

Все 34 выражения ниже разобраны без единой ошибки (`parseStatus: "parsed"`, `validationErrors: []`) вызовом `generatePassport(expr, { numberDomain: 'REAL' })` **без** `domainHint`, чтобы показать реальное консервативное поведение движка `umfp-core`:

| Ref ID | Выражение (вход `generatePassport`) | `structuralId` | `structuralSchemaId` | `logicalClassId` | Конструкции | Константы UMFP | Домен (`method`) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `F-BASE-01` | `a^2 + b^2 = c^2` | `UMFP.STR.GEO.E6762B` | `UMFP.SCH.GEO.A4FC92` | `UMFP.LC.EQUATION_RELATION.22F9` | `{}` | — | **`GEOMETRY`** (`known_identity`) |
| `F-BASE-02` | `c = \sqrt{a^2 + b^2}` | `UMFP.STR.ALG.98F8AA` | `UMFP.SCH.ALG.4C3803` | `UMFP.LC.EQUATION_RELATION.0435` | `RADICAL: 1` | — | `ALGEBRA` (`structural_rules`) |
| `F-BASE-03` | `t = b / a` | `UMFP.STR.ALG.0A0A4A` | `UMFP.SCH.ALG.7405D9` | `UMFP.LC.EQUATION_RELATION.5089` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-BASE-04` | `S = (a * b) / 2` | `UMFP.STR.ALG.B2C0DF` | `UMFP.SCH.ALG.80DFF4` | `UMFP.LC.EQUATION_RELATION.5089` | `FRACTION: 1` | — | `ALGEBRA` (`structural_rules`) |
| `F-BASE-05` | `P = a + b + c` | `UMFP.STR.ALG.928A5F` | `UMFP.SCH.ALG.1BC328` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-BASE-06` | `\alpha + \beta = 90` | `UMFP.STR.ALG.91D6E9` | `UMFP.SCH.ALG.496D64` | `UMFP.LC.EQUATION_RELATION.6A85` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-BASE-07` | `S = \pi * r^2` *(эталон)* | `UMFP.STR.GEO.9CEC11` | `UMFP.SCH.GEO.36A454` | `UMFP.LC.EQUATION_RELATION.22F9` | `{}` | `PI` | **`GEOMETRY`** (`known_identity`) |
| `F-EQ-01` | `h = \frac{\sqrt{3}}{2} * s` | `UMFP.STR.ALG.0AEEBF` | `UMFP.SCH.ALG.78681A` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-EQ-02` | `S = \frac{\sqrt{3}}{4} * s^2` | `UMFP.STR.ALG.1E19E4` | `UMFP.SCH.ALG.0D267A` | `UMFP.LC.EQUATION_RELATION.2B5D` | `FRAC:1, RAD:1` | `SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-EQ-03` | `P = 3 * s` | `UMFP.STR.ALG.A5D33B` | `UMFP.SCH.ALG.DB7191` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-EQ-04` | `S_a + S_b = S_c` | `UMFP.STR.ALG.9ADDA7` | `UMFP.SCH.ALG.52CEB5` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-EQ-05` | `S_a / S_c + S_b / S_c = 1` | `UMFP.STR.ALG.5971C9` | `UMFP.SCH.ALG.669652` | `UMFP.LC.EQUATION_RELATION.E796` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-EQ-06` | `a * x + b * y = a * b` | `UMFP.STR.ALG.BA6680` | `UMFP.SCH.ALG.35A4B0` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-COEF-01` | `k_h = \frac{\sqrt{3}}{2}` | `UMFP.STR.ALG.18FA3E` | `UMFP.SCH.ALG.E2298B` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-COEF-02` | `k_S = \frac{\sqrt{3}}{4}` | `UMFP.STR.ALG.EE9637` | `UMFP.SCH.ALG.91B5F9` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-COEF-03` | `k_r = \frac{\sqrt{3}}{6}` | `UMFP.STR.ALG.9CC8F3` | `UMFP.SCH.ALG.94E1CD` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-COEF-04` | `k_L = \frac{\pi}{\sqrt{3}}` | `UMFP.STR.ALG.727E00` | `UMFP.SCH.ALG.47E9E6` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `PI, SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-COEF-05` | `k_C = \frac{\pi}{12}` | `UMFP.STR.ALG.62E0D9` | `UMFP.SCH.ALG.5B8928` | `UMFP.LC.EQUATION_RELATION.5089` | `FRAC:1` | `PI` | `ALGEBRA` (`structural_rules`) |
| `F-COEF-06` | `k_{fill} = \frac{\pi}{3 * \sqrt{3}}` | `UMFP.STR.ALG.02DA45` | `UMFP.SCH.ALG.624030` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `PI, SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-IC-01` | `r = \frac{\sqrt{3}}{6} * s` | `UMFP.STR.ALG.5C0B48` | `UMFP.SCH.ALG.A3F956` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-IC-02` | `r = h / 3` | `UMFP.STR.ALG.C1E0DA` | `UMFP.SCH.ALG.A295AF` | `UMFP.LC.EQUATION_RELATION.5089` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-03` | `d = 2 * r` | `UMFP.STR.ALG.927560` | `UMFP.SCH.ALG.C99DB3` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-04` | `L = 2 * \pi * r` | `UMFP.STR.ALG.10DF1D` | `UMFP.SCH.ALG.353545` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | `PI` | `ALGEBRA` (`structural_rules`) |
| `F-IC-05` | `L = \frac{\pi}{\sqrt{3}} * s` | `UMFP.STR.ALG.0643D3` | `UMFP.SCH.ALG.1809A1` | `UMFP.LC.EQUATION_RELATION.C00D` | `FRAC:1, RAD:1` | `PI, SQRT3` | `ALGEBRA` (`structural_rules`) |
| `F-IC-06` | `C = \pi * r^2` | `UMFP.STR.ALG.A18265` | `UMFP.SCH.ALG.36A454` | `UMFP.LC.EQUATION_RELATION.22F9` | `{}` | `PI` | `ALGEBRA` (`structural_rules`) |
| `F-IC-07` | `C = \frac{\pi}{12} * s^2` | `UMFP.STR.ALG.59D1D9` | `UMFP.SCH.ALG.EA017F` | `UMFP.LC.EQUATION_RELATION.1213` | `FRAC:1` | `PI` | `ALGEBRA` (`structural_rules`) |
| `F-IC-08` | `r_a / a = r_b / b` | `UMFP.STR.ALG.0CF387` | `UMFP.SCH.ALG.9F3CD2` | `UMFP.LC.EQUATION_RELATION.5089` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-09` | `L_a / a = L_b / b` | `UMFP.STR.ALG.5D83C4` | `UMFP.SCH.ALG.9F3CD2` | `UMFP.LC.EQUATION_RELATION.5089` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-10` | `r_a^2 + r_b^2 = r_c^2` | `UMFP.STR.ALG.7A6A21` | `UMFP.SCH.ALG.A4FC92` | `UMFP.LC.EQUATION_RELATION.22F9` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-11` | `L_a^2 + L_b^2 = L_c^2` | `UMFP.STR.ALG.6BDE53` | `UMFP.SCH.ALG.A4FC92` | `UMFP.LC.EQUATION_RELATION.22F9` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-12` | `C_a + C_b = C_c` | `UMFP.STR.ALG.4AA9F6` | `UMFP.SCH.ALG.52CEB5` | `UMFP.LC.EQUATION_RELATION.24C0` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-13` | `C_a / C_c + C_b / C_c = 1` | `UMFP.STR.ALG.96ED3B` | `UMFP.SCH.ALG.669652` | `UMFP.LC.EQUATION_RELATION.E796` | `{}` | — | `ALGEBRA` (`structural_rules`) |
| `F-IC-14` | `x_I = (l_0*x_0+l_1*x_1+l_2*x_2)/(l_0+l_1+l_2)` | `UMFP.STR.ALG.E41356` | `UMFP.SCH.ALG.20ECCA` | `UMFP.LC.EQUATION_RELATION.5089` | `FRAC:1` | — | `ALGEBRA` (`structural_rules`) |
| `F-TRIG-01` | `cos(\alpha)^2 + sin(\alpha)^2 = 1` | `UMFP.STR.UNK.BDB535` | `UMFP.SCH.UNK.491BF2` | `UMFP.LC.EQUATION_RELATION.22F9` | `{}` | — | `UNKNOWN` (`unknown`, `low`) |

> **Сверка `F-COEF-01..06` (6 геометрических коэффициентов из 7 записей категории E):**  
> `F-COEF-01`=`EQ-COEF-02`/`COEF-KH`, `F-COEF-02`=`EQ-COEF-03`/`COEF-KS`, `F-COEF-03`=`IC-COEF-01`/`COEF-KR`, `F-COEF-04`=`IC-COEF-02`/`COEF-KL`, `F-COEF-05`=`IC-COEF-03`/`COEF-KC`, `F-COEF-06`=`IC-COEF-04`/`COEF-KFILL`. Седьмая запись инвентаризации — `EQ-COEF-01` (`RAD2DEG = 180/π`, класс `UNIT_CONVERSION`) — намеренно **не** включена в серию `F-COEF-*` и в `CoefficientPassport`, поскольку задаёт перевод угловых единиц (`deg/rad`), а не геометрическое отношение (его хэш в `umfp-core` на этом этапе не снимался: статус `UNVERIFIED` / вне области `CoefficientPassport`).

---

## 4. Классификация математического сходства и аудит 5 кластеров (`structuralSchemaId`)

### 4.1. Три строго различных уровня (+ `UNVERIFIED`)

| Уровень | Определение | Что может служить основанием? |
| :--- | :--- | :--- |
| **`SYMBOLIC_SIMILARITY`** | Поверхностное сходство символьной записи или типографики (одинаковые буквы, порядок слагаемых, схожие обозначения). | Лексическое сравнение строк. **Не** гарантирует ни одинаковый AST, ни истинность. |
| **`STRUCTURAL_ISOMORPHISM`** | Точное совпадение нормализованной структуры выражения (суффикс `UMFP.SCH.*` в `umfp-core`) или изоморфизм ориентированного графа зависимостей с точностью до переименования узлов. | Детерминированный хэш `structuralSchemaId` / биекция графов. **Не** доказывает геометрический смысл или взаимную выводимость. |
| **`MATHEMATICAL_EQUIVALENCE`** | Доказанная двусторонняя логическая равносильность $P \iff Q$ **на заданной области определения $D$ при явных предпосылках $\Gamma$**. | Формальное доказательство с указанием `domain`, `preconditions`, `proofMethod` и `proofRef`. |
| **`UNVERIFIED`** | Достаточного доказательства для перехода к `MATHEMATICAL_EQUIVALENCE` нет (или выражение не прогонялось через `umfp-core`). | Фиксируется честно, без предположений. |

### 4.2. Обязательные правила валидации (для RFC `DRP v0.1.1`)

1. **`STRUCTURAL_ISOMORPHISM` $\not\Rightarrow$ `MATHEMATICAL_EQUIVALENCE`.** Совпадение `UMFP.SCH.*` — это *гипотеза для анализа*, а не доказательство равносильности.
2. **Одинаковая схема AST $\not\Rightarrow$ одинаковый геометрический смысл.** Даже **ложное** утверждение `L_a + L_b = L_c` имеет ту же схему `x + y = z` (`.52CEB5`), что и истинные законы площадей `S_a + S_b = S_c` и `C_a + C_b = C_c`.
3. **Эквивалентность всегда условна.** Любая запись `MATHEMATICAL_EQUIVALENCE` обязана указывать область определения $D$ и набор связывающих предпосылок $\Gamma$.
4. **Обязательный метод проверки.** Для каждого утверждения `MATHEMATICAL_EQUIVALENCE` должен быть указан метод доказательства (`proofMethod`) и ссылка на доказательство (`proofRef`).

### 4.3. Проверка пяти кластеров `structuralSchemaId`

Реальный запуск `umfp-core 0.1.x` выявил **пять кластеров** с одинаковым суффиксом `structuralSchemaId`. В таблице ниже раздельно указаны их статус **как изолированных формул** (то, что видит сам `umfp-core`) и статус **внутри связанной системы стенда** (при явных предпосылках):

| Суффикс схемы | Формулы в кластере | `logicalClassId` | Статус *изолированно* (`umfp-core`) | Статус *в системе стенда* | Область $D$ и предпосылки $\Gamma$ | Метод доказательства / контрпример |
| :---: | :--- | :--- | :---: | :---: | :--- | :--- |
| **`.A4FC92`** | `a^2+b^2=c^2` (`GEO`), `r_a^2+r_b^2=r_c^2` (`ALG`), `L_a^2+L_b^2=L_c^2` (`ALG`) | `...22F9` | **`STRUCTURAL_ISOMORPHISM`** | **`MATHEMATICAL_EQUIVALENCE`** | $a,b,c>0$; $r_x = k_r x$, $L_x = k_L x$, $k_r=\frac{\sqrt{3}}{6}>0$, $k_L=\frac{\pi}{\sqrt{3}}>0$ | Обратимое масштабирование на $k_r^2=\frac{1}{12}>0$ и $k_L^2=\frac{\pi^2}{3}>0$ (`VERIF` док-ва 5, 6). Без $\Gamma$ для независимых троек — **только** изоморфизм. |
| **`.52CEB5`** | `S_a+S_b=S_c` (`ALG`), `C_a+C_b=C_c` (`ALG`) | `...24C0` | **`STRUCTURAL_ISOMORPHISM`** | **`MATHEMATICAL_EQUIVALENCE`** | $a,b,c>0$; $C_x = k_{\text{fill}} S_x$, $k_{\text{fill}}=\frac{\pi}{3\sqrt{3}}>0$ | Обратимое масштабирование на $k_{\text{fill}}>0$ (`VERIF` док-ва 1, 4, 7). **Контрпример:** ложное `L_a+L_b=L_c` имеет ту же схему `.52CEB5`, но строго опровергнуто ($L_a+L_b>L_c$). |
| **`.669652`** | `S_a/S_c+S_b/S_c=1` (`ALG`), `C_a/C_c+C_b/C_c=1` (`ALG`) | `...E796` | **`STRUCTURAL_ISOMORPHISM`** | **`MATHEMATICAL_EQUIVALENCE`** | $S_c>0, C_c>0$; $C_x = k_{\text{fill}} S_x$, $k_{\text{fill}}>0$ | Сокращение $k_{\text{fill}}$ в каждой дроби ($\frac{C_x}{C_c}=\frac{S_x}{S_c}$) + деление на $S_c, C_c > 0$ (`VERIF` док-во 9). |
| **`.9F3CD2`** | `r_a/a = r_b/b` (`ALG`), `L_a/a = L_b/b` (`ALG`) | `...5089` | **`STRUCTURAL_ISOMORPHISM`** | **`MATHEMATICAL_EQUIVALENCE`** | $a,b>0$; $L_x = 2\pi r_x$, $2\pi > 0$ | Умножение/деление обеих частей на $2\pi>0$ (`VERIF` док-ва 2, 3). *Уточнение:* равенство отношений слабее, чем $r_x = \frac{\sqrt{3}}{6}x$, и верно для любых окружностей, связанных с $a,b$. |
| **`.36A454`** | `S = \pi * r^2` (`GEO`), `C = \pi * r^2` (`ALG`) | `...22F9` | **`STRUCTURAL_ISOMORPHISM`** *(и `SYMBOLIC_SIMILARITY`)* | **`MATHEMATICAL_EQUIVALENCE`** *только при $S \equiv C$* | $r>0$; отождествление семантики $S := \text{area(circle)} = C$ | $\alpha$-переименование переменной (`VARIABLE_RENAMING_IDENTITY`). **Внимание:** в обозначениях нашего стенда $S$ — площадь *треугольника*, а $C$ — площадь *круга*; без явного $S \equiv C$ формулы **не** эквивалентны! |

### 4.4. Сопоставление `PTH-003` (квадраты) и кандидата `GEO-PYT-003` (равносторонние $\triangle$)

- Между формулами $A(s) = \frac{\pi}{4}s^2$ (`PTH-003`) и $C(s) = \frac{\pi}{12}s^2$ (`GEO-PYT-003`) как числовыми функциями: **`STRUCTURAL_ISOMORPHISM`** (обе вида $y = k s^2$, но $k$ различны; хэш `A = \frac{\pi}{4}*s^2` в данном прогоне не снимался — точное совпадение `UMFP.SCH.*` имеет статус **`UNVERIFIED`** до запуска `generatePassport`).
- Между аддитивными законами $A_a + A_b = A_c$ и $C_a + C_b = C_c$ на *одном и том же* прямоугольном треугольнике ($a,b,c>0$): **`MATHEMATICAL_EQUIVALENCE`** (через $A_x = 3 C_x$, положительная константа $3 > 0$).

---

## 5. Ключевые наблюдения о границах `umfp-core 0.1.x`

1. **Чувствительность `known_identity` к имени символа:** `S = πr²` получает `GEOMETRY (known_identity)`, а `C = πr²` (обозначение площади круга в нашем стенде) получает `ALGEBRA (structural_rules)` — хотя их AST-схема (`.36A454`) совпадает. **Не нужно менять `umfp-core` сейчас:** при вызове из геометрического стенда достаточно передавать `ParseContext.domainHint = 'GEOMETRY'` либо связывать через `DynamicRelationPassport`.
2. **Консервативность к немоделированным функциям:** `cos(α)² + sin(α)² = 1` (а также `atan2(b, a)`) получает `domain: UNKNOWN` в `0.1.x`. Тригонометрические доли корректно документируются на уровне `DynamicRelationPassport` / `insight-bank/`, не переопределяя вывод `umfp-core`.
3. **Различие двух уровней домена:** `FormulaPassport.domainClassification` — это *синтаксическая классификация изолированной записи* (остаётся неизменной). Семантическая принадлежность `GEOMETRY` для системы `S_a + S_b = S_c` / `C_a + C_b = C_c` фиксируется во внешнем слое `dynamic-relations/` и `insight-bank/`.
4. **Почему `FormulaPassport` недостаточно для стенда:** `F-IC-01` (`r = (√3/6)·s`), `F-BASE-01` (`a²+b²=c²`) и `F-IC-10` (`r_a²+r_b²=r_c²`) в `umfp-core` выглядят как три несвязанных JSON-объекта. Связь между ними, общие коэффициенты $k_r, k_L, k_C$, направление параметрического отклика и неаддитивность $r_a + r_b > r_c$ должны жить в `DynamicRelationPassport` (черновик RFC `DRP v0.1.1`, статус `PROPOSED`).

---

## 6. Предлагаемое соответствие полей `FormulaPassport` ↔ Спецификация E1

| Поле из E1 | Существующее поле `FormulaPassport` (`umfp-core 0.1.x`) | Где хранить, если отсутствует в `0.1.x` |
| :--- | :--- | :--- |
| `formulaId` | `structuralId` (детерминированный хэш, напр. `UMFP.STR.ALG.5C0B48`) | Внешний реестр стенда (`IC-DER-01`) |
| `expression` | `sourceExpression` + `canonicalExact` | — |
| `variables` | `features.freeVariables`, `features.boundVariables`, `features.variables` | — |
| `constants` | `constants: PassportConstantEntry[]` (`CONSTANT_REGISTRY`) | — |
| `mathematicalDomain` | `domains`, `domainClassification` (`ALGEBRA \| GEOMETRY \| UNKNOWN`) | Контекстный `domainHint` |
| `preconditions` | `constraints: DomainConstraint[]` (напр. `a != 0`) | Доп. геометрические условия ($a>0, \angle O=90°$) — в DRP / Insight Bank |
| `derivation` | *(отсутствует в `umfp-core`)* | `insight-bank/` и `DynamicRelationPassport.proof` |
| `proofStatus` | *(отсутствует; не путать с `domainClassification.confidence`!)* | Статус `VERIFIED \| DERIVED \| CONJECTURE \| ANALOGY` |
| `verificationRefs` | *(отсутствует)* | `ExperimentRecord` и ссылки на автотесты |
| `implementationRefs` | *(отсутствует)* | Слой привязки стенда (`src/canonical/...:line`) |

> **Граница с `CoefficientPassport` (C1):** `F-COEF-01..06` уже являются полноценными записями `FormulaPassport` (источник истины для `sourceExpression` / `canonicalExact` и `constants: PassportConstantEntry[]`). Поэтому `CoefficientPassport` ссылается на них по `formulaPassportRef` (`structuralId`) и **не** дублирует первичное хранение `exactExpression` и `baseConstants` (подробно — в `DYNAMIC_RELATION_PASSPORT_SPEC.md` §4.6).

---

## 7. Заготовка новой записи Insight Bank: `GEO-PYT-003` *(для будущего согласования)*

- **ID:** `GEO-PYT-003` (`insight-bank/geometry/pythagorean-family/GEO-PYT-003.md`)
- **Название:** Вписанные окружности равносторонних треугольников на сторонах прямоугольного треугольника (Linear Proportionality → Quadratic Pythagorean Transfer)
- **Категория:** `Geometric Extensions`
- **Статус достоверности:** `DERIVED` (строго выведено из `PTH-001` и `GEO-PYT-002`)
- **Новизна относительно `PTH-001`..`PTH-005` и `GEO-PYT-002`:** одновременно демонстрирует перенос по двум классам однородности ($m=1$: $r_x, L_x$ с $r_c^2=r_a^2+r_b^2$, $L_c^2=L_a^2+L_b^2$ и строгой субаддитивностью $r_a+r_b>r_c$, $L_a+L_b>L_c$; $m=2$: $C_c=C_a+C_b$), коэффициент заполнения $k_{\text{fill}} = \frac{\pi}{3\sqrt{3}} = \frac{k_L}{3}$, и прямую связь линейных избытков с радиусом $r_{\triangle OAB}$ круга $K_i$ из `PTH-004` (`r_a+r_b-r_c = (√3/3)·r_△OAB`, `L_a+L_b-L_c = (2π/√3)·r_△OAB`).
- **Ключевые формулы:** `r = (√3/6)s`, `L = (π/√3)s`, `C = (π/12)s²`, `r_c² = r_a² + r_b²`, `L_c² = L_a² + L_b²`, `C_c = C_a + C_b` (и явное предупреждение `r_a + r_b > r_c`, `L_a + L_b > L_c`)
- **Связи:** `MATHEMATICAL_EQUIVALENCE` с `PTH-001` и `GEO-PYT-002` (при $a,b,c>0$, $\angle O = 90°$ и фиксированных $k_S, k_r, k_L, k_C > 0$); `STRUCTURAL_ISOMORPHISM` с `PTH-003` по форме $y=ks^2$ ($k_{\text{square}} = \frac{\pi}{4} = 3 \cdot k_C$, хэш `PTH-003` — `UNVERIFIED` в текущем прогоне).
