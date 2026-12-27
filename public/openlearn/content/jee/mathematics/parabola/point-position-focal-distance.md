## Introduction

Suppose you are standing on a coordinate plane and there is a parabolic curve $y^2 = 4ax$ drawn on the ground. Two very natural geometric questions arise:
1. **Where are you standing?** Are you inside the curve, right on it, or outside it? Knowing this immediately tells you how many tangent lines can be drawn from your position to the parabola.
2. **How far are you from the focus?** If you are standing on the parabola, how far are you from its focus $S$? Thanks to the defining property of a parabola ($PS = PM$), you do not even need the distance formula with square roots a simple linear expression gives the answer!

**Prerequisites:** Before starting, you should be comfortable with:
- The standard equations of a parabola ($y^2 = \pm 4ax$ and $x^2 = \pm 4ay$ with $a > 0$) and their shifted forms.
- The focus-directrix definition of a parabola: for any point $P$ on the parabola, its distance from the focus $S$ equals its perpendicular distance from the directrix ($PS = PM$).

---

## Position of a Point Relative to a Parabola

A parabola divides the coordinate plane into three distinct regions: **inside**, **on**, and **outside** the curve. To test where a given point $P(x_1, y_1)$ lies relative to a parabola $P(x, y) = 0$, we use the **sign of $S_1 = P(x_1, y_1)$**.

**Mandatory First Step:** Before substituting $(x_1, y_1)$, always rearrange the equation $P(x, y) = 0$ so that the **coefficients of $x^2$ and $y^2$ are non-negative**.

Once the coefficients of $x^2$ and $y^2$ are non-negative, evaluate $S_1 = P(x_1, y_1)$:

| Value of $S_1 = P(x_1, y_1)$ | Position of Point $(x_1, y_1)$ | Number of Tangents from $(x_1, y_1)$ to the Parabola |
|---|---|---|
| $S_1 < 0$ | **Inside** the parabola | $0$ tangents |
| $S_1 = 0$ | **On** the parabola | $1$ tangent |
| $S_1 > 0$ | **Outside** the parabola | $2$ tangents |

### Proof for the Standard Parabola $y^2 = 4ax$

Let $P(x_1, y_1)$ be any point in the plane, and let the parabola be:

$$
S \equiv y^2 - 4ax = 0 \quad (a > 0)
$$

Draw the ordinate (vertical line) through $P(x_1, y_1)$ to meet the parabola at $Q(x_1, y_2)$ and the $x$-axis at $R(x_1, 0)$. Since $Q(x_1, y_2)$ lies on the parabola, its coordinates satisfy:

$$
y_2^2 = 4ax_1
$$

Now compare the vertical distances $PR$ and $QR$:
1. **If $P$ lies outside the parabola**, the point $P$ is farther from the $x$-axis than $Q$ is, so $PR > QR$, which gives $PR^2 > QR^2$:

$$
y_1^2 > y_2^2 \implies y_1^2 > 4ax_1 \implies y_1^2 - 4ax_1 > 0 \implies S_1 > 0
$$

2. **If $P$ lies inside the parabola**, $P$ is closer to the $x$-axis than $Q$ is, so $PR < QR$, which gives $PR^2 < QR^2$:

$$
y_1^2 < y_2^2 \implies y_1^2 < 4ax_1 \implies y_1^2 - 4ax_1 < 0 \implies S_1 < 0
$$

3. **If $P$ lies on the parabola**, $P$ coincides with $Q$, so $y_1^2 = 4ax_1 \implies S_1 = 0$.

These same inequalities hold for **any** parabola once its $x^2$ and $y^2$ coefficients are made non-negative.

### Example 1: Testing Concrete Points Relative to $y^2 = 4x$

Determine whether the points $A(1, 1)$ and $B(2, 3)$ lie inside, on, or outside the parabola $y^2 = 4x$, and state how many tangents can be drawn from each point to the parabola.

**Idea / Strategy:** Write the parabola as $S \equiv y^2 - 4x = 0$ (the coefficient of $y^2$ is $+1 > 0$), substitute each point to find $S_1$, and check its sign.

1. **For $A(1, 1)$:**

$$
S_1 = (1)^2 - 4(1) = 1 - 4 = -3 < 0
$$

Since $S_1 < 0$, $A(1, 1)$ lies **inside** the parabola, and **$0$ tangents** can be drawn from $A$.

2. **For $B(2, 3)$:**

$$
S_1 = (3)^2 - 4(2) = 9 - 8 = 1 > 0
$$

Since $S_1 > 0$, $B(2, 3)$ lies **outside** the parabola, and **$2$ tangents** can be drawn from $B$.

### Example 2: Rearranging Before Testing ($4y - x^2 = 0$)

Find the position of the point $P(1, -2)$ relative to the parabola $4y - x^2 = 0$.

**Idea / Strategy:** Do not substitute directly into $4y - x^2$ because the coefficient of $x^2$ is negative ($-1$). First make the $x^2$ coefficient non-negative.

1. Multiply by $-1$ to get the standard form with a non-negative $x^2$ coefficient:

$$
S \equiv x^2 - 4y = 0
$$

2. Substitute $P(1, -2)$ into $S$:

$$
S_1 = (1)^2 - 4(-2) = 1 + 8 = 9 > 0
$$

Since $S_1 > 0$, the point $P(1, -2)$ lies **outside** the parabola (and $2$ tangents can be drawn from $P$).

### Example 3: Finding Parameter Values $\alpha$ for $(y - 2)^2 = 4(x - 3)$

For what values of $\alpha$ does the point $P(\alpha, \alpha)$ lie inside, on, or outside the parabola $(y - 2)^2 = 4(x - 3)$?

**Idea / Strategy:** Expand the equation into $P(x, y) = 0$ with a positive $y^2$ coefficient, compute $S_1 = P(\alpha, \alpha)$, and analyze the sign of the resulting quadratic in $\alpha$.

1. Rewrite the parabola equation:

$$
(y - 2)^2 = 4(x - 3) \implies y^2 - 4y + 4 = 4x - 12 \implies y^2 - 4y - 4x + 16 = 0
$$

Here the coefficient of $y^2$ is $+1 > 0$.

2. Substitute $P(\alpha, \alpha)$ to get $S_1$:

$$
S_1 = \alpha^2 - 4\alpha - 4\alpha + 16 = \alpha^2 - 8\alpha + 16 = (\alpha - 4)^2
$$

3. Analyze the three cases:

| Condition | Inequality | Solution for $\alpha$ |
|---|---|---|
| Inside ($S_1 < 0$) | $(\alpha - 4)^2 < 0$ | No real value of $\alpha$ exists (a square cannot be negative) |
| On ($S_1 = 0$) | $(\alpha - 4)^2 = 0$ | $\alpha = 4$ |
| Outside ($S_1 > 0$) | $(\alpha - 4)^2 > 0$ | $\alpha \in \mathbb{R} - \{4\}$ |

---

## Focal Distance (Focal Radii)

The **focal distance** (also called the **focal radius**) of a point $P$ on a parabola is its distance $PS$ from the focus $S$. By the fundamental definition of a parabola, $PS = PM$, where $PM$ is the perpendicular distance of $P$ from the directrix.

![Diagram showing a point on a parabola equidistant from the focus and the directrix](assets/parabola-focal-distance-svg.webp)
*Figure: By the definition of a parabola, the focal distance from a point on the curve to the focus equals its perpendicular distance to the directrix.*

### Derivation for $y^2 = 4ax$ ($a > 0$)

Let $P(h, k)$ be a point on the parabola $y^2 = 4ax$ ($a > 0$).
- The focus is $S(a, 0)$ and the directrix is $x + a = 0$ (meeting the axis at $N(-a, 0)$).
- Drop perpendicular $PM$ onto the directrix and $PQ$ onto the $x$-axis ($Q$ is $(h, 0)$).
- Since $P$ lies on $y^2 = 4ax$ with $a > 0$, we have $h \ge 0$.
- Therefore, the focal distance is:

$$
PS = PM = ON + OQ = a + h = |h| + a
$$

### Focal Distance Formulas for All Standard and Shifted Parabolas ($a > 0$)

For any point $P(h, k)$ lying **on** the parabola (with $a > 0$):

| Parabola Equation | Focal Distance of $P(h, k)$ |
|---|---|
| $y^2 = 4ax$ or $y^2 = -4ax$ | $\|h\| + a$ |
| $x^2 = 4ay$ or $x^2 = -4ay$ | $\|k\| + a$ |
| $(y - \beta)^2 = \pm 4a(x - \alpha)$ | $\|h - \alpha\| + a$ |
| $(x - \alpha)^2 = \pm 4a(y - \beta)$ | $\|k - \beta\| + a$ |

### Special Cases of Focal Distance

Because $|h| \ge 0$ (or $|k| \ge 0$, $|h - \alpha| \ge 0$, $|k - \beta| \ge 0$), the focal distance of any point on a parabola satisfies:

1. **Minimum focal distance:** The minimum focal distance of any point on the parabola is **$a$**.
2. **Focal distance $> a$:** **Two** points on the parabola have this focal distance (symmetric about the axis).
3. **Focal distance $= a$:** **Only one** point on the parabola has this focal distance, and that point is the **vertex** of the parabola.
4. **Focal distance $< a$:** **No** point on the parabola can have a focal distance less than $a$.

### Example 4: Points on $y^2 = 12x$ with Given Focal Radii

Find the points on the parabola $y^2 = 12x$ having focal radii: (a) $4$, (b) $3$, and (c) $2$.

**Idea / Strategy:** Compare $y^2 = 12x$ with $y^2 = 4ax$ to find $a$, use $\text{Focal distance} = |h| + a$ for a point $(h, k)$ on the curve, and check domain validity ($h \ge 0$).

Comparing $y^2 = 12x$ with $y^2 = 4ax$:

$$
4a = 12 \implies a = 3
$$

For any point $(h, k)$ on $y^2 = 12x$, we must have $h \ge 0$, and the focal distance is $|h| + 3$.

1. **(a) Focal radius $= 4$:**

$$
|h| + 3 = 4 \implies |h| = 1 \implies h = 1 \quad (\text{since } h \ge 0)
$$

Substitute $x = 1$ into $y^2 = 12x$:

$$
y^2 = 12(1) = 12 \implies y = \pm 2\sqrt{3}
$$

Thus, there are **two points**: $(1, 2\sqrt{3})$ and $(1, -2\sqrt{3})$.

2. **(b) Focal radius $= 3$:**

$$
|h| + 3 = 3 \implies |h| = 0 \implies h = 0
$$

Substitute $x = 0$ into $y^2 = 12x$: $y = 0$.
Thus, there is **only one point**, the vertex $(0, 0)$.

3. **(c) Focal radius $= 2$:**

$$
|h| + 3 = 2 \implies |h| = -1
$$

Since $|h|$ cannot be negative (equivalently, $2 < a = 3$), **no such points exist**.

### Example 5: Focal Distance on $x^2 = -4y$

Find the focal distance of the point $P(4, -4)$ on the parabola $x^2 = -4y$.

**Idea / Strategy:** First verify that $P$ lies on the parabola, identify $a > 0$ from $x^2 = -4ay$, and apply $|k| + a$.

1. Check $P(4, -4)$ on $x^2 = -4y$: $4^2 = 16$ and $-4(-4) = 16$, so $P$ lies on the parabola.
2. Comparing $x^2 = -4y$ with $x^2 = -4ay$ gives $4a = 4 \implies a = 1$.
3. Using the formula for $x^2 = -4ay$:

$$
\text{Focal distance} = |k| + a = |-4| + 1 = 4 + 1 = 5
$$

*(Check: The focus is $S(0, -1)$, and $PS = \sqrt{(4 - 0)^2 + (-4 + 1)^2} = \sqrt{16 + 9} = 5$.)*

### Example 6: Points on a Shifted Parabola $(y - 1)^2 = -8(x - 2)$

Find the points on the parabola $(y - 1)^2 = -8(x - 2)$ whose focal distance is $5$.

**Idea / Strategy:** Match with $(y - \beta)^2 = -4a(x - \alpha)$ ($a > 0$), use $|h - \alpha| + a = 5$, and enforce the domain condition $(x - 2) \le 0$ so that $(y - 1)^2 \ge 0$.

1. Here $\alpha = 2$, $\beta = 1$, and $4a = 8 \implies a = 2 > 0$.
2. Let $P(h, k)$ be a point on the parabola with focal distance $5$:

$$
|h - 2| + 2 = 5 \implies |h - 2| = 3 \implies h - 2 = \pm 3
$$

3. Since $(y - 1)^2 = -8(x - 2) \ge 0$, we must have $x - 2 \le 0$, so $h - 2 = -3 \implies h = -1$. (The choice $h - 2 = +3$ gives $h = 5$, which makes $-8(5 - 2) = -24 < 0$ and is invalid.)
4. Substitute $h = -1$ into $(k - 1)^2 = -8(h - 2)$:

$$
(k - 1)^2 = -8(-1 - 2) = 24 \implies k - 1 = \pm 2\sqrt{6} \implies k = 1 \pm 2\sqrt{6}
$$

Thus, the required points are $(-1, 1 + 2\sqrt{6})$ and $(-1, 1 - 2\sqrt{6})$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Point inside parabola | $S_1 = P(x_1, y_1) < 0$ | $x^2, y^2$ coefficients $\ge 0$; $0$ tangents |
| Point on parabola | $S_1 = P(x_1, y_1) = 0$ | $x^2, y^2$ coefficients $\ge 0$; $1$ tangent |
| Point outside parabola | $S_1 = P(x_1, y_1) > 0$ | $x^2, y^2$ coefficients $\ge 0$; $2$ tangents |
| Focal distance ($y^2 = \pm 4ax$) | $\|h\| + a$ | $P(h, k)$ on parabola, $a > 0$ |
| Focal distance ($x^2 = \pm 4ay$) | $\|k\| + a$ | $P(h, k)$ on parabola, $a > 0$ |
| Focal distance (shifted, $x$-axis parallel) | $\|h - \alpha\| + a$ | $(y - \beta)^2 = \pm 4a(x - \alpha)$, $a > 0$ |
| Focal distance (shifted, $y$-axis parallel) | $\|k - \beta\| + a$ | $(x - \alpha)^2 = \pm 4a(y - \beta)$, $a > 0$ |
| Number of points with focal distance $d$ | $2$ if $d > a$; $1$ (vertex) if $d = a$; $0$ if $d < a$ | Minimum focal distance is $a$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to make $x^2$ and $y^2$ coefficients non-negative before testing $S_1$:**
   - **Wrong:** Testing $(1, -2)$ in $4y - x^2 = 0$ gives $4(-2) - 1 = -9 < 0$ and concluding "inside."
   - **Right:** Rewrite as $x^2 - 4y = 0$ first; then $S_1 = 1 - 4(-2) = +9 > 0$, so the point is **outside**.

2. **Dropping the absolute value or forgetting the opening direction in $|h - \alpha| + a$:**
   - **Wrong:** Setting $h - \alpha = +3$ for a left-opening parabola $(y - \beta)^2 = -4a(x - \alpha)$ without checking if $x - \alpha \le 0$.
   - **Right:** Solve $|h - \alpha| + a = d$ and keep only the branch that satisfies the domain of the parabola.

3. **Using $a$ with a negative sign in focal distance formulas:**
   - **Wrong:** For $y^2 = -12x$, writing $4a = -12 \implies a = -3$ and focal distance $= |h| - 3$.
   - **Right:** Always take $a > 0$ ($a = 3$) so the focal distance is $|h| + a = |h| + 3$.

---

## Quick Check (Try It Yourself)

1. Determine the position of the point $(2, -3)$ relative to the parabola $y^2 = 8x$, and state how many tangents can be drawn from it.

<details>
<summary>Show Answer & Explanation</summary>

Write the parabola as $S \equiv y^2 - 8x = 0$ (coefficient of $y^2$ is $+1 > 0$). Substitute $(2, -3)$:

$$
S_1 = (-3)^2 - 8(2) = 9 - 16 = -7 < 0
$$

Since $S_1 < 0$, the point $(2, -3)$ lies **inside** the parabola, so **$0$ tangents** can be drawn from it.

</details>

2. How many points on the parabola $x^2 = 16y$ have a focal distance of $3$?

<details>
<summary>Show Answer & Explanation</summary>

Comparing $x^2 = 16y$ with $x^2 = 4ay$ gives $4a = 16 \implies a = 4$. The minimum focal distance of any point on the parabola is $a = 4$. Since $3 < 4$, **no ($0$) points** on the parabola have a focal distance of $3$.

</details>

3. Find all real values of $k$ for which the point $(k, 2)$ lies outside the parabola $y^2 = 4x$.

<details>
<summary>Show Answer & Explanation</summary>

Write the parabola as $S \equiv y^2 - 4x = 0$. For $(k, 2)$ to lie outside the parabola, we need $S_1 > 0$:

$$
2^2 - 4(k) > 0 \implies 4 - 4k > 0 \implies k < 1
$$

Thus, $k \in (-\infty, 1)$.

</details>

