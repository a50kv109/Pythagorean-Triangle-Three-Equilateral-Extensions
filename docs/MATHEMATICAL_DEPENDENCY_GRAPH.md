# MATHEMATICAL_DEPENDENCY_GRAPH.md

**Проект:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**) — равносторонние треугольники и вписанные окружности  
**Контракт:** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1` + `CANONICAL_EQUILATERAL_EXTENSION_V1` + `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`  
**Статус документа:** Research Specification v0.1.1 (Этап F + уточнения двухслойности, коэффициентов и эквивалентности по RFC DRP v0.1.1; см. также [`COEFFICIENT_SYSTEM.md`](./COEFFICIENT_SYSTEM.md))

---

## 1. Типология рёбер графа (запрет ложной причинности)

Чтобы не путать порядок вычисления в программе, математический вывод и равносильность формул, в графе используются **четыре строго различных типа связей**:

| Тип ребра | Обозначение | Смысл | Симметрично? | Пример |
| :--- | :---: | :--- | :---: | :--- |
| **Вычислительная зависимость** | `──▶` | В реализации (`calculate*`) выход узла X подаётся на вход узла Y | Нет (DAG) | `a, b ──▶ c = hypot(a, b)` |
| **Общий коэффициент** | `..▶` | Семейство величин масштабируется одной константой $k$ | Нет | `k_r = √3/6 ..▶ r_a, r_b, r_c` |
| **Логическое следствие** | `══▶` | Утверждение Y строго доказывается из предпосылок X | Нет | `(a²+b²=c²) ∧ (r_x=k_r x) ══▶ r_c²=r_a²+r_b²` |
| **Математическая эквивалентность** | `◀══▶` | Взаимно выводимые утверждения **только** при явно указанной области определения, предпосылках и методе доказательства *(НЕ причинность и НЕ просто совпадение AST!)* | Да | `a²+b²=c² ◀══▶ S_a+S_b=S_c ◀══▶ C_a+C_b=C_c` *(при $a,b,c>0$ и $k_S,k_C>0$)* |

> **Разделение слоёв (RFC DRP v0.1.1):** в диаграммах ниже узлы величин и тождеств ($a, b, c, t, \alpha, \beta, S_x, r_x, L_x, C_x$, коэффициенты `COEF-*`, законы `PTH-001`, `EQ-INV-01`, `IC-INV-*`) относятся к **слою `MathematicalLaw`** (не зависят от осей и координат). Узлы координат, вершин, нормалей, инцентров и проекций ($O, A, B, E_x, G_x, I_x, T_{x,i}$, `EQ-INV-03`) относятся к **операционному слою `GeometricMechanism`** (`PYTHAGORAS_FOUR_CIRCLES_OAB_V1`). Экранная проекция `toScreen` находится вне обоих слоёв (`VIS-*`).

---

## 2. Обзорный граф вычислительного потока (ASCII DAG)

```text
                [НЕЗАВИСИМЫЕ ПАРАМЕТРЫ: a > 0, b > 0]
                     │                         │
         ┌───────────┼─────────────┬───────────┼───────────┐
         ▼           ▼             ▼           ▼           ▼
     A=(0,a)     B=(b,0)     c=√(a²+b²)    t = b/a     α=atan2(b,a)
     O=(0,0)        │        [RT-BASE-03]  [RT-DER-03] β=atan2(a,b)
         │          │              │                   [RT-DER-01/02]
         ▼          ▼              ▼                         │
   ┌──────────┬──────────┬──────────────────┐                │
   │ T_a (OA) │ T_b (OB) │ T_c (AB, Q-I ext)│ ◀.. k_h=√3/2   │
   │  E_a, G_a│  E_b, G_b│  E_c, G_c        │                │
   └────┬─────┴────┬─────┴────────┬─────────┘                │
        │          │              │                          │
        ├──────────┴──────────────┤  ◀.. k_S = √3/4          │
        │                         ▼                          │
        │               [S_a, S_b, S_c]                      │
        │               │            │                       │
        │               ▼            ▼                       │
        │         S_c = S_a+S_b   S_a/S_c, S_b/S_c ◀─────────┤
        │          [EQ-INV-01]     [EQ-INV-02]               │
        │                                                    │
        ▼ (инцентры I_x по биссектрисам + проекции T_{x,0..2})
   ┌────────────────────────────────────────┐                │
   │     K_a ⊂ T_a   K_b ⊂ T_b   K_c ⊂ T_c  │                │
   │     r_a = d_a   r_b = d_b   r_c = d_c  │ ◀.. k_r=√3/6   │
   └─────────┬──────────────┬───────────────┘                │
             │              │                                │
    (× 2π)   ▼              ▼ (× πr²)                        │
      [L_a, L_b, L_c]   [C_a, C_b, C_c]  ◀.. k_C = π/12      │
       ◀.. k_L=π/√3        │         │                       │
             │             │         ▼                       │
             ▼             │   C_a/C_c, C_b/C_c ◀────────────┘
     ┌───────┴───────┐     │     [IC-INV-06]
     ▼               ▼     ▼
 r_c²=r_a²+r_b²  L_c²=L_a²+L_b²  C_c=C_a+C_b
  [IC-INV-04]     [IC-INV-05]    [IC-INV-06]
  (и r_a+r_b>r_c) (и L_a+L_b>L_c)

   ═══ Граница слоя: далее ТОЛЬКО экранная проекция (SVG) ═══
   (O, A, B, E_x, I_x, T_{x,i}, r_x) ──▶ toScreen(origin, scale) ──▶ SVG DOM
```

---

## 3. Полный граф зависимостей (Mermaid)

```mermaid
flowchart TD
  subgraph ExtPrem["Внешние математические предпосылки (EXT:*)"]
    EXT_E2["EXT:E2 — евклидова плоскость (аксиома параллельных, метрика)"]
    EXT_SQ3["EXT:SQRT3 — геометрия 60° (равносторонний △)"]
    EXT_PI["EXT:PI — евклидова окружность (π, L=2πr, C=πr²)"]
  end

  subgraph Inputs["Уровень 0: Независимые параметры и аксиомы"]
    P_A["a > 0 (|OA| на +Oy)"]
    P_B["b > 0 (|OB| на +Ox)"]
    AX_O["∠AOB = 90°, O = (0,0)"]
    PYTH["RT-BASE-02: a² + b² = c² (VERIFIED)"]
  end

  subgraph Coefs["Реестр геом. коэффициентов (Подкатегория E1: 6 шт.; EQ-COEF-01 RAD2DEG исключён)"]
    KH["k_h = √3/2"]
    KS["k_S = √3/4 = ½·k_h"]
    KR["k_r = √3/6 = ⅓·k_h"]
    KL["k_L = π/√3 = 2π·k_r"]
    KC["k_C = π/12 = π·k_r²"]
    KFILL["k_fill = π/(3√3) = k_C/k_S = k_L/3"]
    KH -.-> KS
    KH -.-> KR
    KR -.-> KL
    KR -.-> KC
    KC -.-> KFILL
    KS -.-> KFILL
    KL -.->|"÷ 3"| KFILL
  end

  subgraph BaseTri["Уровень 1: Прямоугольный треугольник △OAB"]
    V_OAB["O=(0,0), A=(0,a), B=(b,0)"]
    SIDE_C["c = √(a² + b²)"]
    RATIO_T["t = b/a, ρ = a/b"]
    ANGLES["α = atan2(b,a), β = atan2(a,b)"]
    AREA_OAB["S_△ = ½·a·b, P_△ = a+b+c"]
  end

  subgraph EqTris["Уровень 2: Равносторонние треугольники T_a, T_b, T_c"]
    APEX["E_a, E_b, E_c (M + k_h·s·n)"]
    AREA_S["S_a, S_b, S_c = k_S·s²"]
    INV_S["S_c = S_a + S_b (EQ-INV-01)"]
    SHARE_S["S_a/S_c = cos²α, S_b/S_c = sin²α"]
  end

  subgraph Incircles["Уровень 3: Вписанные окружности K_a, K_b, K_c"]
    IC_CTR["I_a, I_b, I_c (инцентры) + T_{x,0..2}"]
    IC_R["r_a, r_b, r_c (= k_r·s)"]
    IC_L["L_a, L_b, L_c = 2π·r_x (= k_L·s)"]
    IC_C["C_a, C_b, C_c = π·r_x² (= k_C·s²)"]
  end

  subgraph Invariants["Уровень 4: Инварианты и законы сохранения"]
    PROP_R["r_a/a = r_b/b = r_c/c = k_r (IC-03)"]
    PROP_L["L_a/a = L_b/b = L_c/c = k_L (IC-04)"]
    NONADD["r_a+r_b > r_c, L_a+L_b > L_c"]
    INV_R2["r_c² = r_a² + r_b² (IC-05)"]
    INV_L2["L_c² = L_a² + L_b² (IC-06)"]
    INV_C["C_c = C_a + C_b (IC-07)"]
    SHARE_C["C_a/C_c = cos²α, C_b/C_c = sin²α (IC-08/09)"]
    FILL_INV["C_x / S_x = k_fill"]
  end

  EXT_E2 ==> PYTH
  EXT_SQ3 ==> KH
  EXT_PI ==> KL & KC
  P_A --> V_OAB & SIDE_C & RATIO_T & ANGLES & AREA_OAB
  P_B --> V_OAB & SIDE_C & RATIO_T & ANGLES & AREA_OAB
  AX_O ==> PYTH
  PYTH ==> SIDE_C

  V_OAB --> APEX
  SIDE_C --> APEX & AREA_OAB
  KH -.-> APEX
  SIDE_C --> AREA_S
  P_A --> AREA_S
  P_B --> AREA_S
  KS -.-> AREA_S
  AREA_S ==> INV_S
  PYTH ==> INV_S
  AREA_S --> SHARE_S
  ANGLES --> SHARE_S

  APEX --> IC_CTR
  V_OAB --> IC_CTR
  IC_CTR --> IC_R
  KR -.-> IC_R
  IC_R --> IC_L
  KL -.-> IC_L
  IC_R --> IC_C
  KC -.-> IC_C

  IC_R ==> PROP_R & NONADD & INV_R2
  IC_L ==> PROP_L & NONADD & INV_L2
  IC_C ==> INV_C & SHARE_C & FILL_INV
  AREA_S ==> FILL_INV
  KFILL -.-> FILL_INV
  ANGLES ==> SHARE_C
  PYTH ==> INV_R2 & INV_L2 & INV_C
```

> **Примечание о двух слоях графа (GMRF v0.1, Stage 4):** выше на одной схеме показаны два **разных** типа связей — вычислительный ациклический поток **DAG** (`-->`, строго без циклов) и **логический слой вывода** (`==>`, `EXT:*`). Вычислительный DAG определяет порядок расчёта в коде; логический слой показывает дедуктивную зависимость и не задаёт порядка исполнения.

---

## 4. Разделение: исходные утверждения, следствия и эквивалентности

### 4.1. Независимые исходные утверждения и внешние предпосылки (`EXT:*`)
1. **`EXT:E2` — аксиоматика евклидовой плоскости** *(включая постулат параллельных и евклидову метрику `RT-BASE-04`)*: без неё из $\angle AOB = 90^\circ$ теорема Пифагора **не** следует (в сферической и гиперболической геометриях $a^2+b^2=c^2$ неверно). Координатный канон `OAB`: $O=(0,0)$, $A=(0,a)$, $B=(b,0)$, $a>0$, $b>0$ (`RT-BASE-01`, `GeometricMechanism`).
2. **`EXT:PTH-001` — классическая теорема Пифагора (`PTH-001`):** $a^2 + b^2 = c^2$ (`RT-BASE-02`).
3. **`EXT:R` — свойства упорядоченного поля $\mathbb{R}$ и $\sqrt{\cdot}$ на $\mathbb{R}_{>0}$** *(отсюда же неравенство треугольника $a + b > c$ при $a,b>0$ и $a^2+b^2=c^2$)*.
4. **`EXT:SQRT3` — свойства равностороннего треугольника в $\mathbb{E}^2$:** стороны равны $s$, углы равны $60°$, совпадение высоты/медианы/биссектрисы, деление медианы $2:1$ ($r = h/3$).
5. **`EXT:PI` — классические формулы окружности и круга в $\mathbb{E}^2$:** константа $\pi > 0$, $L = 2\pi r$ (`IC-BASE-02`), $C = \pi r^2$ (`IC-BASE-03`).

### 4.2. Строгие следствия (однонаправленные выводы)
- Из `RT-BASE-01` + `EQ-CON-03` ⟹ `EQ-INV-03` (строгие внешние полуплоскости $E_a.x < 0$, $E_b.y < 0$, $aE_{c,x}+bE_{c,y} - ab = \frac{\sqrt{3}}{2}c^2 > 0$).
- Из `k_h = √3/2` ⟹ `k_S = √3/4` и `k_r = √3/6`.
- Из `k_r = √3/6` + $L=2\pi r$ ⟹ `k_L = π/√3`.
- Из `k_r = √3/6` + $C=\pi r^2$ ⟹ `k_C = π/12` и `k_fill = π/(3√3)`.
- Из $a + b > c$ + $k_r > 0, k_L > 0$ ⟹ $r_a + r_b > r_c$ и $L_a + L_b > L_c$ (`IC-INV-03`).

### 4.3. Классы математической эквивалентности *(НЕ причинность и НЕ просто изоморфизм AST!)*

> **Уровень сходства (см. `UMFP_FORMULA_PASSPORT_MAPPING.md` §4):** ниже речь идёт именно о **`MATHEMATICAL_EQUIVALENCE`**, а не о `STRUCTURAL_ISOMORPHISM`. Взаимная выводимость доказана **только** на области $D = \{(a,b) \in \mathbb{R}_{>0}^2\}$ при **явных предпосылках** $\Gamma$: $S_x = k_S x^2$, $r_x = k_r x$, $L_x = k_L x$, $C_x = k_C x^2$ с фиксированными положительными коэффициентами $k_S = \frac{\sqrt{3}}{4} > 0$, $k_r = \frac{\sqrt{3}}{6} > 0$, $k_L = \frac{\pi}{\sqrt{3}} > 0$, $k_C = \frac{\pi}{12} > 0$ (метод доказательства: обратимое масштабирование на положительную константу; `MATHEMATICAL_VERIFICATION_REPORT.md`, доказательства 1, 5, 6, 7).

$$a^2 + b^2 = c^2 \;\Longleftrightarrow\; S_a + S_b = S_c \;\Longleftrightarrow\; r_a^2 + r_b^2 = r_c^2 \;\Longleftrightarrow\; L_a^2 + L_b^2 = L_c^2 \;\Longleftrightarrow\; C_a + C_b = C_c$$

*(Без предпосылок $\Gamma$ эти уравнения **не эквивалентны**; например, `a²+b²=c²` и `r_a²+r_b²=r_c²` для независимых троек обладают лишь `STRUCTURAL_ISOMORPHISM` по схеме `.A4FC92`.)*

> **Методологическая оговорка:** неверно утверждать, что «$r_c^2 = r_a^2 + r_b^2$ физически вызывает $C_c = C_a + C_b$» или наоборот. В вычислительном графе (`inscribedCirclesModel.ts`) `C_x` вычисляется *после* `r_x` (`area = Math.PI * radius * radius`), но как математические утверждения оба равенства являются **эквивалентными масштабными проекциями** теоремы Пифагора $a^2 + b^2 = c^2$.
>
> **Различие математической и операционной эквивалентности:** при смене координатного канона (например, `OAB_V1` $\leftrightarrow$ `OPPOSITE_SIDE_V1` через адаптер `DYN-06`) данный класс `MATHEMATICAL_EQUIVALENCE` сохраняется целиком, хотя операционный слой `GeometricMechanism` меняется.

Аналогично попарно эквивалентны нормированные доли (при $a, b > 0$, $\alpha = \operatorname{atan2}(b, a)$):

$$\frac{a^2}{c^2} = \frac{S_a}{S_c} = \frac{r_a^2}{r_c^2} = \frac{L_a^2}{L_c^2} = \frac{C_a}{C_c} = \cos^2\alpha = \sin^2\beta = \frac{1}{1+t^2}$$

$$\frac{b^2}{c^2} = \frac{S_b}{S_c} = \frac{r_b^2}{r_c^2} = \frac{L_b^2}{L_c^2} = \frac{C_b}{C_c} = \sin^2\alpha = \cos^2\beta = \frac{t^2}{1+t^2}$$

---

## 5. Матрица общих геометрических коэффициентов *(6 из 7 записей категории E)*

| ID (`DRP` / `Inventory`) | Коэффициент | Класс роли (`mathematicalRole`) | Затронутые узлы модели | Затронутые инварианты |
| :--- | :---: | :--- | :--- | :--- |
| `COEF-KH` / `EQ-COEF-02` | $k_h = \frac{\sqrt{3}}{2}$ | `LINEAR_PROPORTIONALITY` | `altitude` ($h_a, h_b, h_c$), `exteriorApex` ($E_a, E_b, E_c$) | `exterior_non_overlapping`, `equilateral_side_equality`, `equilateral_angles_60` |
| `COEF-KS` / `EQ-COEF-03` | $k_S = \frac{\sqrt{3}}{4}$ | `AREA_PROPORTIONALITY` | `areaSa`, `areaSb`, `areaSc` | `equilateral_area_formula`, `pythagorean_additive_area_law`, `area_shares_unity` |
| `COEF-KR` / `IC-COEF-01` | $k_r = \frac{\sqrt{3}}{6}$ | `LINEAR_PROPORTIONALITY` | `circleKa.radius`, `circleKb.radius`, `circleKc.radius` | `IC-01`, `IC-02`, `IC-03`, `IC-05` |
| `COEF-KL` / `IC-COEF-02` | $k_L = \frac{\pi}{\sqrt{3}}$ | `LINEAR_PROPORTIONALITY` | `circleKa.circumference`, `circleKb.circumference`, `circleKc.circumference` | `IC-04`, `IC-06` |
| `COEF-KC` / `IC-COEF-03` | $k_C = \frac{\pi}{12}$ | `AREA_PROPORTIONALITY` | `circleKa.area`, `circleKb.area`, `circleKc.area` | `IC-07`, `IC-08`, `IC-09` |
| `COEF-KFILL` / `IC-COEF-04` | $k_{\text{fill}} = \frac{\pi}{3\sqrt{3}} = \frac{k_L}{3}$ | `OTHER` *(`AREA_RATIO`)* | `areaToTriangleAreaRatio` ($C_a/S_a, C_b/S_b, C_c/S_c$) | Перенос $S_a+S_b=S_c \iff C_a+C_b=C_c$ |

*(Седьмая запись категории E — `EQ-COEF-01`: `RAD2DEG = 180/π`, класс `UNIT_CONVERSION` — используется только для перевода меры углов $\alpha, \beta, \theta$ из радиан в градусы и не участвует в графе геометрических коэффициентов подобия.)*

---

## 6. Интерактивные петли обратной связи (только UI-слой)

```text
Перетаскивание вершины A (+Oy) ──▶ roundToAdaptiveDragStep ──▶ sanitizePositiveSide ──▶ setSideA ──▶ useMemo(model) ──▶ useMemo(inscribed)
Перетаскивание вершины B (+Ox) ──▶ roundToAdaptiveDragStep ──▶ sanitizePositiveSide ──▶ setSideB ──▶ useMemo(model) ──▶ useMemo(inscribed)
Клик на график cos²α / sin²α   ──▶ b = a · tan(α_clamped)  ──▶ sanitizePositiveSide ──▶ setSideB ──▶ useMemo(model) ──▶ useMemo(inscribed)
Кнопка a ↔ b                   ──▶ handleSetBoth(b, a)     ──▶ pushHistory          ──▶ пересчёт обоих useMemo (однократно)
Масштаб λ                      ──▶ handleSetBoth(λa, λb)   ──▶ pushHistory          ──▶ пересчёт обоих useMemo (однократно)
```

Ни один UI-компонент (`InscribedCirclesView`, `InscribedCirclesPanel`, `EquilateralTrianglesView`, `PythagorasTheoremPanel`) не пересчитывает `model` или `inscribed` локально — циклов зависимостей нет.
