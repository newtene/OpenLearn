# General Equation and Definition of an Ellipse

## Introduction

An **ellipse** is a closed, oval-shaped conic section that appears in planetary orbits, whispering galleries, and optical reflectors. Before working with its neat, centered standard form, you need to understand what an ellipse *actually is* geometrically without assuming it sits at the origin or aligns with the coordinate axes.

![Comparison of an ellipse, parabola, and hyperbola sharing a focus and directrix](assets/conic-eccentricity-comparison-svg.webp)
*Figure: Conic sections sharing a focus and directrix: an ellipse (e < 1), a parabola (e = 1), and a hyperbola (e > 1).*

Think of an ellipse as a tug-of-war between a fixed point (the **focus**) and a fixed straight line (the **directrix**). A point $P(x, y)$ traces an ellipse whenever its distance from the focus is a fixed fraction called the **eccentricity** $e$, with $0 < e < 1$ of its perpendicular distance from the directrix. Because $e < 1$, the point is always pulled closer to the focus than to the directrix, forcing the curve to loop back on itself into a closed curve.

**Prerequisites:**
- Distance formula between two points in the Cartesian plane
- Perpendicular distance from a point $(x_1, y_1)$ to a line $lx + my + n = 0$
- Basic familiarity with the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$

---

## Focus-Directrix Definition of an Ellipse

Let $S(\alpha, \beta)$ be a fixed point called the **focus**, and let $lx + my + n = 0$ be a fixed line called the **directrix** (with $l$ and $m$ not both zero, and $S$ not lying on the directrix, so $l\alpha + m\beta + n \neq 0$).

![Ellipse showing focus, directrix, and the constant eccentricity ratio PF/PD](assets/ellipse-directrix.webp)
*Figure: Focus-directrix property of an ellipse: the ratio of the distance from a point on the ellipse to the focus to its perpendicular distance to the directrix equals the constant eccentricity e.*

Let $P(x, y)$ be any point on the ellipse, and let $PM$ be the perpendicular dropped from $P$ onto the directrix. By definition, the ratio of the distance $PS$ (or $SP$) to the perpendicular distance $PM$ is a constant $e$, called the **eccentricity**:

$$
\frac{PS}{PM} = e \implies SP = e \cdot PM \quad (0 < e < 1)
$$

Using the distance formula and the perpendicular distance formula:

$$
SP = \sqrt{(x - \alpha)^2 + (y - \beta)^2}, \qquad PM = \frac{|lx + my + n|}{\sqrt{l^2 + m^2}}
$$

Squaring both sides of $SP = e \cdot PM$ removes the square root and the absolute value:

$$
(x - \alpha)^2 + (y - \beta)^2 = e^2 \frac{(lx + my + n)^2}{l^2 + m^2}
$$

Multiplying through by $l^2 + m^2$ gives the **focus-directrix equation** of the ellipse:

$$
(l^2 + m^2)\left\{(x - \alpha)^2 + (y - \beta)^2\right\} = e^2(lx + my + n)^2
$$

| Eccentricity $e$ | Conic Section | Geometric Behavior |
| :--- | :--- | :--- |
| $0 < e < 1$ | **Ellipse** | Closed curve; point stays closer to focus than directrix |
| $e = 1$ | Parabola | Open curve; equidistant from focus and directrix |
| $e > 1$ | Hyperbola | Open two-branched curve; closer to directrix than focus |

### Example 1: Finding the Equation of an Ellipse from Focus, Directrix, and Eccentricity

Find the equation of an ellipse whose focus is $(2, 3)$, eccentricity is $\frac{1}{3}$, and directrix is $x + 2y - 1 = 0$.

**Idea / Strategy:** Apply the focus-directrix definition $SP = e \cdot PM$ directly with $S(2, 3)$, $e = \frac{1}{3}$, and the line $x + 2y - 1 = 0$, then square both sides and simplify.

**Step 1: Check the domain and non-degeneracy conditions.**
- Eccentricity: $e = \frac{1}{3}$ satisfies $0 < e < 1$.
- Focus not on directrix: substituting $(2, 3)$ into $x + 2y - 1$ gives $2 + 2(3) - 1 = 7 \neq 0$.

**Step 2: Write $SP$ and $PM$ for a general point $P(x, y)$ on the ellipse.**

$$
SP = \sqrt{(x - 2)^2 + (y - 3)^2}
$$

$$
PM = \frac{|x + 2y - 1|}{\sqrt{1^2 + 2^2}} = \frac{|x + 2y - 1|}{\sqrt{5}}
$$

**Step 3: Equate $(SP)^2 = e^2 (PM)^2$.**

$$
(x - 2)^2 + (y - 3)^2 = \frac{1}{9} \left(\frac{x + 2y - 1}{\sqrt{5}}\right)^2
$$

$$
(x - 2)^2 + (y - 3)^2 = \frac{(x + 2y - 1)^2}{45}
$$

**Step 4: Cross-multiply and expand both sides.**

$$
45(x^2 + y^2 - 4x - 6y + 13) = x^2 + 4y^2 + 1 + 4xy - 2x - 4y
$$

$$
45x^2 + 45y^2 - 180x - 270y + 585 = x^2 + 4y^2 + 4xy - 2x - 4y + 1
$$

**Step 5: Bring all terms to one side.**

$$
44x^2 + 41y^2 - 4xy - 178x - 266y + 584 = 0
$$

This is the required equation of the ellipse.

---

### Example 2: Tilted Directrix Producing Equal $x^2$ and $y^2$ Coefficients

Find the equation of the ellipse with focus $S(1, -1)$, eccentricity $e = \frac{1}{2}$, and directrix $x - y + 3 = 0$.

**Idea / Strategy:** Use $(SP)^2 = e^2 (PM)^2$. Notice that because the directrix has $|l| = |m| = 1$, the coefficients of $x^2$ and $y^2$ will turn out equal, but the $xy$-term will be non-zero.

**Step 1: Verify $0 < e < 1$ and $S \notin \text{directrix}$.**
- $e = \frac{1}{2} \in (0, 1)$.
- At $(1, -1)$: $1 - (-1) + 3 = 5 \neq 0$.

**Step 2: Set up $(SP)^2 = e^2 (PM)^2$.**

$$
(x - 1)^2 + (y + 1)^2 = \left(\frac{1}{2}\right)^2 \frac{(x - y + 3)^2}{1^2 + (-1)^2}
$$

$$
x^2 - 2x + 1 + y^2 + 2y + 1 = \frac{(x - y + 3)^2}{8}
$$

**Step 3: Multiply by $8$ and expand.**

$$
8(x^2 + y^2 - 2x + 2y + 2) = x^2 + y^2 + 9 - 2xy + 6x - 6y
$$

$$
8x^2 + 8y^2 - 16x + 16y + 16 = x^2 + y^2 - 2xy + 6x - 6y + 9
$$

**Step 4: Collect like terms.**

$$
7x^2 + 2xy + 7y^2 - 22x + 22y + 7 = 0
$$

Notice that $a = 7$ and $b = 7$, yet this is still an ellipse (not a circle) because $h = 1 \neq 0$ and $h^2 = 1 < 49 = ab$.

---

### Example 3: JEE-Style Locus and Eccentricity Condition

A point $P(x, y)$ moves in the plane such that its distance from the origin $(0, 0)$ is $k$ times its perpendicular distance from the line $3x + 4y - 10 = 0$, where $k > 0$. For what values of $k$ does the locus of $P$ represent an ellipse? Also find the equation of the locus when $k = \frac{1}{2}$.

**Idea / Strategy:** Identify $k$ as the eccentricity $e$ in $SP = e \cdot PM$, check that the origin does not lie on the line, and apply $0 < e < 1$.

**Step 1: Check non-degeneracy and identify $k$.**
- Substituting $(0, 0)$ into $3x + 4y - 10$ gives $-10 \neq 0$, so the focus does not lie on the directrix.
- Comparing $SP = k \cdot PM$ with $SP = e \cdot PM$, the constant $k$ is the eccentricity $e$.
- For the locus to be an ellipse, we require $0 < e < 1$, so $0 < k < 1$.

**Step 2: Find the equation when $k = \frac{1}{2}$.**

$$
(x - 0)^2 + (y - 0)^2 = \left(\frac{1}{2}\right)^2 \frac{(3x + 4y - 10)^2}{3^2 + 4^2}
$$

$$
x^2 + y^2 = \frac{(3x + 4y - 10)^2}{100}
$$

**Step 3: Multiply by $100$ and expand.**

$$
100x^2 + 100y^2 = 9x^2 + 16y^2 + 100 + 24xy - 60x - 80y
$$

$$
91x^2 - 24xy + 84y^2 + 60x + 80y - 100 = 0
$$

---

## Derivation of the General Second-Degree Equation

Every equation derived from $(l^2 + m^2)\{(x - \alpha)^2 + (y - \beta)^2\} = e^2(lx + my + n)^2$ is a quadratic equation in $x$ and $y$. Expanding both sides gives:

$$
(l^2 + m^2)(x^2 + y^2 - 2\alpha x - 2\beta y + \alpha^2 + \beta^2) = e^2(l^2 x^2 + 2lmxy + m^2 y^2 + 2ln x + 2mn y + n^2)
$$

Grouping the second-degree, first-degree, and constant terms, this simplifies to the **general second-degree equation**:

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

where the quadratic coefficients are:

$$
a = m^2 + l^2(1 - e^2), \qquad b = l^2 + m^2(1 - e^2), \qquad h = -e^2 lm
$$

Now let us prove the three algebraic conditions that characterize an ellipse:

1. **Condition $h^2 < ab$:**
   Compute $ab - h^2$ using the expressions above:

$$
ab - h^2 = \left[m^2 + l^2(1 - e^2)\right]\left[l^2 + m^2(1 - e^2)\right] - e^4 l^2 m^2
$$

$$
= l^2 m^2 + m^4(1 - e^2) + l^4(1 - e^2) + l^2 m^2(1 - e^2)^2 - e^4 l^2 m^2
$$

Since $(1 - e^2)^2 - e^4 = 1 - 2e^2$, the $l^2 m^2$ terms combine to $l^2 m^2(2 - 2e^2) = 2l^2 m^2(1 - e^2)$:

$$
ab - h^2 = (1 - e^2)(l^4 + 2l^2 m^2 + m^4) = (1 - e^2)(l^2 + m^2)^2
$$

Because $0 < e < 1$, we have $1 - e^2 > 0$, and because $lx + my + n = 0$ is a valid line, $l^2 + m^2 > 0$. Therefore $ab - h^2 > 0$, which means:

$$
h^2 < ab
$$

2. **Condition $a \neq b$ when $h = 0$:**
   Since $h = -e^2 lm$ and $e \neq 0$, having $h = 0$ forces $lm = 0$ (the directrix is parallel to a coordinate axis).
   - If $l = 0$ (so $m \neq 0$), then $a = m^2$ and $b = m^2(1 - e^2) \neq a$.
   - If $m = 0$ (so $l \neq 0$), then $a = l^2(1 - e^2)$ and $b = l^2 \neq a$.
   Thus, whenever $h = 0$, we must have $a \neq b$ (otherwise $e = 0$, which gives a circle).

3. **Condition $\Delta \neq 0$:**
   The determinant of the general second-degree equation is:

$$
\Delta = \begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2
$$

Since the focus $S(\alpha, \beta)$ does not lie on the directrix, the conic does not degenerate into a single point or a pair of lines, so $\Delta \neq 0$.

```mermaid
flowchart TD
    A["General Equation: ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0"] --> B{"Is Delta != 0?"}
    B -- "No (Delta = 0)" --> C["Degenerate conic (point / pair of lines)"]
    B -- "Yes (Delta != 0)" --> D{"Is h^2 < ab?"}
    D -- "No" --> E["Parabola (h^2 = ab) or Hyperbola (h^2 > ab)"]
    D -- "Yes" --> F{"Is h = 0 and a = b?"}
    F -- "Yes" --> G["Circle"]
    F -- "No" --> H["Ellipse (non-degenerate)"]
```

### Example 4: Verifying the General Second-Degree Conditions

Verify that the equation $44x^2 + 41y^2 - 4xy - 178x - 266y + 584 = 0$ (obtained in Example 1) satisfies $h^2 < ab$, $a \neq b$ (if $h = 0$), and $\Delta \neq 0$.

**Idea / Strategy:** Match coefficients with $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ and test each condition.

**Step 1: Extract the coefficients.**
- $a = 44$, $2h = -4 \implies h = -2$, $b = 41$
- $2g = -178 \implies g = -89$, $2f = -266 \implies f = -133$, $c = 584$

**Step 2: Check $h^2 < ab$.**

$$
h^2 = (-2)^2 = 4, \qquad ab = 44 \times 41 = 1804
$$

Since $4 < 1804$, we have $h^2 < ab$. Also $h = -2 \neq 0$, so the $h = 0$ circle check does not apply (and $a \neq b$ anyway).

**Step 3: Check $\Delta \neq 0$.**

$$
\Delta = abc + 2fgh - af^2 - bg^2 - ch^2
$$

$$
= 44(41)(584) + 2(-133)(-89)(-2) - 44(-133)^2 - 41(-89)^2 - 584(-2)^2
$$

$$
= 1053536 - 47348 - 778316 - 324761 - 2336 = -99225 \neq 0
$$

All conditions for a non-degenerate ellipse are satisfied.

---

### Example 5: Finding Parameter Values for an Ellipse

Find all real values of $\lambda$ for which the equation $x^2 + 2\lambda xy + 9y^2 - 2x - 6y - 2 = 0$ represents an ellipse.

**Idea / Strategy:** Enforce $h^2 < ab$, check $\Delta \neq 0$, and verify the $h = 0 \implies a \neq b$ condition.

**Step 1: Identify coefficients.**
Here $a = 1$, $h = \lambda$, $b = 9$, $g = -1$, $f = -3$, and $c = -2$.

**Step 2: Apply $h^2 < ab$.**

$$
\lambda^2 < (1)(9) \implies \lambda^2 < 9 \implies -3 < \lambda < 3
$$

**Step 3: Check $h = 0 \implies a \neq b$.**
When $\lambda = 0$ (so $h = 0$), we have $a = 1$ and $b = 9$, so $a \neq b$ holds.

**Step 4: Compute $\Delta$ and check $\Delta \neq 0$.**

$$
\Delta = abc + 2fgh - af^2 - bg^2 - ch^2
$$

$$
= (1)(9)(-2) + 2(-3)(-1)(\lambda) - 1(-3)^2 - 9(-1)^2 - (-2)\lambda^2
$$

$$
= -18 + 6\lambda - 9 - 9 + 2\lambda^2 = 2\lambda^2 + 6\lambda - 36 = 2(\lambda + 6)(\lambda - 3)
$$

For $\Delta = 0$, we would need $\lambda = -6$ or $\lambda = 3$. Neither value lies in $(-3, 3)$.

**Step 5: Verify the locus is real.**
At $(0, 0)$, the left-hand side is $-2 < 0$, while for large $x, y$ with $h^2 < ab$ and $a > 0$, the quadratic expression becomes positive. By continuity, the equation has real solutions for all $\lambda \in (-3, 3)$.

Hence, the equation represents an ellipse for $\lambda \in (-3, 3)$.

---

### Example 6: JEE Trap   Distinguishing an Ellipse from a Circle and a Point

Find the values of $k$ and $c$ for which $(k - 1)x^2 + 4y^2 - 4x + 8y + c = 0$ represents a non-degenerate ellipse.

**Idea / Strategy:** Here $h = 0$, so we must be careful to exclude $a = b$ (which gives a circle), in addition to enforcing $h^2 < ab$ and $\Delta \neq 0$.

**Step 1: Identify coefficients and apply $h^2 < ab$.**
Here $a = k - 1$, $h = 0$, $b = 4$, $g = -2$, $f = 4$.

$$
h^2 < ab \implies 0 < 4(k - 1) \implies k > 1
$$

**Step 2: Apply $a \neq b$ since $h = 0$.**

$$
k - 1 \neq 4 \implies k \neq 5
$$

If $k = 5$, the equation becomes $4x^2 + 4y^2 - 4x + 8y + c = 0$, which is a circle (or empty/point), not an ellipse.

**Step 3: Enforce $\Delta \neq 0$ (and real locus).**

$$
\Delta = abc + 2fgh - af^2 - bg^2 - ch^2
$$

$$
= 4(k - 1)c + 0 - (k - 1)(16) - 4(4) - 0 = 4(k - 1)(c - 4) - 16
$$

Setting $\Delta \neq 0$ gives $(k - 1)(c - 4) \neq 4$, or $c \neq 4 + \frac{4}{k - 1}$.

Completing the square confirms when the ellipse is real:

$$
(k - 1)\left(x - \frac{2}{k - 1}\right)^2 + 4(y + 1)^2 = 4 + \frac{4}{k - 1} - c
$$

For a real ellipse, the right-hand side must be strictly positive, so $c < 4 + \frac{4}{k - 1}$.

Therefore, the equation represents a real ellipse for $k \in (1, \infty) \setminus \{5\}$ and $c < 4 + \frac{4}{k - 1}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Focus-Directrix Definition | $SP = e \cdot PM$ | $0 < e < 1$; $S(\alpha, \beta)$ not on directrix |
| Expanded Focus-Directrix Equation | $(l^2 + m^2)\{(x - \alpha)^2 + (y - \beta)^2\} = e^2(lx + my + n)^2$ | Directrix $lx + my + n = 0$ with $l^2 + m^2 \neq 0$ |
| General Second-Degree Equation | $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ | $\Delta \neq 0$, $h^2 < ab$, and $a \neq b$ when $h = 0$ |
| Discriminant Determinant $\Delta$ | $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$ | $\Delta \neq 0$ for a non-degenerate conic |

---

## Common Mistakes and JEE Traps

1. **Forgetting to divide by $\sqrt{l^2 + m^2}$ in $PM$:**
   - *Wrong:* Writing $PM = |lx + my + n|$ when using $SP = e \cdot PM$.
   - *Right:* Always normalize the directrix distance: $PM = \frac{|lx + my + n|}{\sqrt{l^2 + m^2}}$.

2. **Confusing $2h$ with $h$ in $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$:**
   - *Wrong:* Taking $h = -4$ for the term $-4xy$ when testing $h^2 < ab$.
   - *Right:* Since the standard form has $2hxy$, $-4xy$ gives $2h = -4 \implies h = -2$.

3. **Thinking $h^2 < ab$ alone guarantees an ellipse:**
   - *Wrong:* Concluding $2x^2 + 2y^2 - 4x + 8y + 1 = 0$ is an ellipse because $h^2 = 0 < 4 = ab$.
   - *Right:* When $h = 0$, you must also check $a \neq b$ (otherwise it is a circle) and $\Delta \neq 0$ (otherwise it is a single point).

4. **Using $a \neq b$ blindly when $h \neq 0$:**
   - *Wrong:* Rejecting $7x^2 + 2xy + 7y^2 - 22x + 22y + 7 = 0$ as a circle because $a = b = 7$.
   - *Right:* The condition $a \neq b$ applies only when $h = 0$. When $h \neq 0$, a rotated ellipse can have $a = b$ as long as $h^2 < ab$ and $\Delta \neq 0$.

---

## Quick Check (Try It Yourself)

1. Find the equation of the ellipse whose focus is $(1, 0)$, eccentricity is $\frac{1}{2}$, and directrix is $x + y + 1 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Using $SP^2 = e^2 PM^2$:

$$
(x - 1)^2 + y^2 = \frac{1}{4} \cdot \frac{(x + y + 1)^2}{1^2 + 1^2} = \frac{(x + y + 1)^2}{8}
$$

Multiplying by $8$ and expanding:

$$
8(x^2 - 2x + 1 + y^2) = x^2 + y^2 + 1 + 2xy + 2x + 2y
$$

$$
7x^2 - 2xy + 7y^2 - 18x - 2y + 7 = 0
$$

</details>

2. Does the equation $3x^2 - 6xy + 3y^2 + 4x - 2y + 1 = 0$ represent an ellipse? Why or why not?

<details>
<summary>Show Answer & Explanation</summary>

No. Here $a = 3$, $2h = -6 \implies h = -3$, and $b = 3$.

$$
h^2 = (-3)^2 = 9, \qquad ab = 3 \times 3 = 9
$$

Since $h^2 = ab$ (not $h^2 < ab$), it represents a parabola (provided $\Delta \neq 0$), not an ellipse.

</details>

3. For what value of $p$ does $px^2 + 5y^2 - 10x + 20y + 1 = 0$ fail to represent an ellipse while still satisfying $h^2 < ab$ and $\Delta \neq 0$?

<details>
<summary>Show Answer & Explanation</summary>

Here $h = 0$ and $b = 5$. For $h^2 < ab$, we need $p > 0$.

When $p = 5$, we have $h = 0$ and $a = b = 5$, which makes the equation $5x^2 + 5y^2 - 10x + 20y + 1 = 0$ a circle rather than an ellipse.

Checking $\Delta$ at $p = 5$: $a = b = 5, h = 0, g = -5, f = 10, c = 1$, so

$$
\Delta = 5(5)(1) - 5(10)^2 - 5(-5)^2 = 25 - 500 - 125 = -600 \neq 0
$$

Thus $p = 5$ satisfies $h^2 < ab$ and $\Delta \neq 0$ yet gives a circle instead of an ellipse.

</details>

