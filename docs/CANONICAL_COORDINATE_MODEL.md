# Каноническая координатная модель (`CANONICAL_COORDINATE_MODEL.md`)

**Проект:** *Pythagorean Triangle — Three Equilateral Extensions* (**PT3E**)  
**Активный контракт:** `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`  
**Расширения:** `CANONICAL_EQUILATERAL_EXTENSION_V1`, `INSCRIBED_CIRCLES_PROPORTIONALITY_V1`  
**Источники в коде:** `src/canonical/types.ts`, `src/canonical/semanticContract.ts`, `src/canonical/canonicalAdapter.ts`, `src/geometry/transforms.ts`, `src/math/inputValidation.ts`

> Словарь символов см. в [`CANONICAL_NOTATION.md`](./CANONICAL_NOTATION.md); компонентную структуру `src/` — в [`ARCHITECTURE_AND_COORDINATES.md`](./ARCHITECTURE_AND_COORDINATES.md). Настоящий документ фиксирует именно **координатные правила, проекции, границы доменов и адаптацию стандартов**.

---

## 1. Иерархия систем координат (разделение слоёв)

В PT3E строго разделены **три** пространства, чтобы экранные преобразования и выбор осей не смешивались с чистыми математическими законами (принцип RFC `DRP v0.1.1`):

| Слой | Пространство | Инвариантность / свойства | Где задан |
| :--- | :--- | :--- | :--- |
| **1. `MathematicalLaw`** | Абстрактная евклидова плоскость (безосная) | Законы $a^2+b^2=c^2$, $S_c=S_a+S_b$, $r_x=k_r x$, $C_c=C_a+C_b$ не зависят от выбора $O=(0,0)$ и осей $+Ox/+Oy$. | [`DYNAMIC_RELATION_PASSPORT_SPEC.md`](./DYNAMIC_RELATION_PASSPORT_SPEC.md) |
| **2. `GeometricMechanism` (мир)** | Правая декартова плоскость $\mathbb{R}^2$ (`+Ox` вправо, `+Oy` вверх) | Закрепляет канон `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`: $O=(0,0)$, $A=(0,a)$, $B=(b,0)$. | `src/canonical/semanticContract.ts` |
| **3. Экранная плоскость (SVG)** | Левая пиксельная плоскость (`+x_s` вправо, `+y_s` вниз) | Изотропный масштаб `scale` (`pxPerUnit`), сохраняющий истинные углы $90^\circ$ и $60^\circ$. Формулы `VIS-01..12` вне математической модели. | `src/geometry/transforms.ts` |

---

## 2. Неизменяемые правила канона `PYTHAGORAS_FOUR_CIRCLES_OAB_V1`

1. **Начало координат:** вершина прямого угла всегда $O = (0, 0)$, $\gamma = \angle AOB = 90^\circ$.
2. **Ось ординат (`+Oy`):** вершина $A = (0, a)$, вертикальный катет $OA$ длины $a = |OA| > 0$ (цветовой токен синий `#2563eb`).
3. **Ось абсцисс (`+Ox`):** вершина $B = (b, 0)$, горизонтальный катет $OB$ длины $b = |OB| > 0$ (цветовой токен изумрудный `#059669`).
4. **Гипотенуза:** отрезок $AB$ длины $c = |AB| = \sqrt{a^2 + b^2}$ (цветовой токен янтарный `#d97706`).
5. **Острые углы и параметр формы:**
   $$\alpha = \angle OAB = \operatorname{atan2}(b, a), \qquad \beta = \angle OBA = \operatorname{atan2}(a, b), \qquad t = \frac{b}{a} = \tan\alpha = \cot\beta.$$
   *Критическая проверка:* в каноне `OAB_V1` катет $a = |OA|$ является **прилежащим** к углу $\alpha$, а катет $b = |OB|$ — **противолежащим**. Поэтому $\cos\alpha = a/c$ и $\sin\alpha = b/c$ (а значит, $S_a/S_c = C_a/C_c = \cos^2\alpha$, $S_b/S_c = C_b/C_c = \sin^2\alpha$).
6. **Размещение надстроек по квадрантам:**
   - $T_a, K_a$ на $OA$: **II квадрант** ($x \le 0$, строгая внешность $E_{a,x} < 0,\ I_{a,x} < 0$).
   - $T_b, K_b$ на $OB$: **IV квадрант** ($y \le 0$, строгая внешность $E_{b,y} < 0,\ I_{b,y} < 0$).
   - $T_c, K_c$ на $AB$: **внешняя область I квадранта** ($ax + by \ge ab$, строгая внешность $a E_{c,x} + b E_{c,y} > ab$ и $a I_{c,x} + b I_{c,y} > ab$).
7. **Стартовое состояние:** $(a, b, c) = (4, 3, 5)$, $t = 0.75$ (совпадает с эталоном *Pythagoras — Four Circles*).

---

## 3. Области определения и практические домены

В проекте разграничиваются **математическая область**, **санитизация UI** и **уровни практического домена** (`src/math/inputValidation.ts`):

| Уровень | Условие на $(a, b)$ | Отношение $\rho = a/b$ | Источник в коде |
| :--- | :--- | :--- | :--- |
| **Математическая область** | $a, b \in (0, +\infty)$ конечные (`assertValidCanonicalSides`) | $(0, +\infty)$ | `inputValidation.ts:20-29` |
| **Санитизация UI (`clamp`)** | $a, b \in [10^{-6}, 10^{6}]$ (`sanitizePositiveSide`) | $[10^{-12}, 10^{12}]$ | `inputValidation.ts:31-34` |
| **`IN_LEVEL_1_VISUAL`** | $a, b \in [0.5, 15]$ | $\rho \in [1/24, 24]$ | `inputValidation.ts:44-53` |
| **`IN_LEVEL_2_RESEARCH`** | $a, b \in [0.001, 200]$ *(вне Level 1)* | $\rho \in [0.01, 100]$ | `inputValidation.ts:54-63` |
| **`OUT_OF_PRACTICAL_DOMAIN`** | Валидные положительные $a, b$ вне Level 2 | — | `inputValidation.ts:64` |

Некорректные значения (`≤ 0`, `NaN`, `±Infinity`) отклоняются исключением `InvalidTriangleInputError` (`RangeError`).  
*(Численное ограничение IEEE-754 binary64: при $a/b \gtrsim 10^8$ младшее слагаемое поглощается в сумме $a^2 + b^2$ при 53-битной мантиссе, хотя `Math.hypot` предотвращает переполнение.)*

---

## 4. Преобразование мир ↔ экран SVG (`VIS-01` .. `VIS-08`)

Реализовано в `src/geometry/transforms.ts` (вне математического ядра):

- **Прямая проекция (`worldToScreen`, `VIS-01`):**
  $$x_s = O_x + x \cdot \text{scale}, \qquad y_s = O_y - y \cdot \text{scale}.$$
- **Обратная проекция (`screenToWorld`, `VIS-02`):**
  $$x = \frac{x_s - O_x}{\text{scale}}, \qquad y = \frac{O_y - y_s}{\text{scale}}.$$
- **Изотропность:** единый коэффициент `scale = pxPerUnit` по обеим осям гарантирует отсутствие искажения углов и окружностей (`K_x` всегда рендерятся как точные круги радиуса $r_x \cdot \text{scale}$).
- **Ограничивающий прямоугольник (`computeModelBoundingBox`, `VIS-03`):** охватывает 6 ключевых точек $\{O, A, B, E_a, E_b, E_c\}$ (все круги $K_x \subset T_x$ автоматически лежат внутри выпуклой оболочки этих 6 точек). Поле `padding = 0.18 · max(Δx, Δy)`.
- **Автоподгонка (`computeFitViewport`, `VIS-04`):** `fillRatio = 0.78`, `scale ∈ [1e-4, 1e6]`, защита `mathW, mathH ≥ 1e-12` от деления на ноль.
- **Ресайз с сохранением центра (`resizeViewportPreservingCenter`, `VIS-05`):** при изменении размеров SVG-контейнера $(W, H) \to (W', H')$ мировая точка в центре кадра $(c_x, c_y)$ сохраняется с точностью `< 1e-12` (проверено в `adaptiveCoordinates.test.ts`).
- **Адаптивная сетка `1-2-5 × 10^k` (`computeAdaptiveGridStep`, `VIS-06`):** выбирает шаг $m \cdot 10^k,\ m \in \{1, 2, 5, 10\}$ в диапазоне масштабов от $10^{-3}$ до $10^{2}+$ с подавлением подписей делений в охранной зоне метки `O (0,0)`.

---

## 5. Двусторонний теневой мост (`CANONICAL_OPPOSITE_SIDE_V1`)

Для совместимости с традиционной школьной записью, где прямой угол обозначен $C = (0,0)$, а стороны $a$ и $b$ лежат *напротив* вершин $A$ и $B$, в `src/canonical/canonicalAdapter.ts` реализована биекция без потери координат (`DYN-06`):

| Физическая точка / величина | Активный канон `OAB_V1` | Теневой стандарт `OPPOSITE_SIDE_V1` |
| :--- | :--- | :--- |
| Вершина $(0, 0)$ | `vertexO` ($O$) | `vertexC` ($C$) |
| Вершина на $+Oy$ | `vertexA = (0, a)` | `vertexA = (0, shadowSideB)` |
| Вершина на $+Ox$ | `vertexB = (b, 0)` | `vertexB = (shadowSideA, 0)` |
| Длина вертикального отрезка | `sideA = a` | `shadowSideB = a` |
| Длина горизонтального отрезка | `sideB = b` | `shadowSideA = b` |
| Гипотенуза | `sideC = c` | `shadowSideC = c` |
| Отражение треугольников | $T_a$ (II кв.), $T_b$ (IV кв.) | сохраняют физические координаты |

Функция `verifyOppositeSideRoundTrip(a, b, 1e-12)` подтверждает тождественность координат всех вершин, гипотенузы, площадей и `shapeRatio` после преобразования туда и обратно (`canonicalAdapterAndValidation.test.ts`).
