# Position of Points, Perpendicular Distance, and Parallel Lines

## Introduction

In coordinate geometry, once you know how to write the equation of a straight line, the next natural questions are geometric and spatial: *Which side of a boundary does a point lie on? How far is a point from a line? How wide is the strip between two parallel lines, and what is the area of a parallelogram formed by intersecting pairs of parallel lines?*

Think of a straight line $ax + by + c = 0$ as a straight fence drawn across a flat field. Every point on the field is either on the fence, on one side of it, or on the other side. Measuring the shortest distance from any point to that fence the perpendicular distance lets us solve optimization problems, test whether lines can be drawn under distance constraints, and compute areas of polygons without ever finding their vertices.

**Prerequisites:** You should be comfortable with the general equation of a straight line $ax + by + c = 0$, slope-intercept form $y = mx + c$, point-slope form $y - y_1 = m(x - x_1)$, the distance formula between two points, and the condition for perpendicular lines ($m_1 m_2 = -1$).

---

## Position of Two Points with Respect to a Given Line

### Intuition and Formula

Consider a straight line $L \equiv ax + by + c = 0$. For any point $(x, y)$ in the plane, the linear expression $L(x, y) = ax + by + c$ evaluates to a real number:
- If $(x, y)$ lies **on** the line, then $ax + by + c = 0$.
- If $(x, y)$ does **not** lie on the line, then $ax + by + c \neq 0$, so it is either strictly positive or strictly negative.

The line $L = 0$ divides the Cartesian plane into two open half-planes: one where $ax + by + c > 0$ and another where $ax + by + c < 0$. Therefore, for any two points $P(x_1, y_1)$ and $Q(x_2, y_2)$ not lying on $L = 0$:

- If $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$ have the **same sign** (equivalently, $(ax_1 + by_1 + c)(ax_2 + by_2 + c) > 0$), then $P$ and $Q$ lie on the **same side** of the line $ax + by + c = 0$.
- If $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$ have **opposite signs** (equivalently, $(ax_1 + by_1 + c)(ax_2 + by_2 + c) < 0$), then $P$ and $Q$ lie on **opposite sides** of the line $ax + by + c = 0$.

### Step-by-Step Proof

Suppose the line $ax + by + c = 0$ meets the line joining $P(x_1, y_1)$ and $Q(x_2, y_2)$ at a point $R$ that divides $PQ$ in the ratio $\lambda : 1$. By the section formula, the coordinates of $R$ are:

$$
R = \left(\frac{\lambda x_2 + x_1}{\lambda + 1},\; \frac{\lambda y_2 + y_1}{\lambda + 1}\right)
$$

Since $R$ lies on $ax + by + c = 0$, substituting its coordinates into the line equation gives:

$$
a\left(\frac{\lambda x_2 + x_1}{\lambda + 1}\right) + b\left(\frac{\lambda y_2 + y_1}{\lambda + 1}\right) + c = 0
$$

Multiplying through by $\lambda + 1$ (where $\lambda \neq -1$):

$$
\lambda(ax_2 + by_2 + c) + (ax_1 + by_1 + c) = 0 \implies \lambda = -\frac{ax_1 + by_1 + c}{ax_2 + by_2 + c}
$$

- If $P$ and $Q$ lie on **opposite sides** of the line, then $R$ lies **between** $P$ and $Q$ (internal division), so $\lambda > 0$. This happens if and only if $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$ have **opposite signs**.
- If $P$ and $Q$ lie on the **same side** of the line, then $R$ lies **outside** the segment $PQ$ (external division), so $\lambda < 0$. This happens if and only if $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$ have the **same sign**.

### Example 1: Finding the Range of a Parameter for Points on Opposite Sides (Easy)

If the points $(1, 2)$ and $(3, 4)$ are to be on the opposite sides of the line $3x - 5y + a = 0$, find the range of $a$.

**Idea / Strategy:** Substitute both points into $L(x, y) = 3x - 5y + a$. Since they lie on opposite sides, the product $L(1, 2) \cdot L(3, 4)$ must be strictly negative.

**Step 1:** Evaluate $L(x, y) = 3x - 5y + a$ at $(1, 2)$ and $(3, 4)$.

$$
L(1, 2) = 3(1) - 5(2) + a = 3 - 10 + a = a - 7
$$

$$
L(3, 4) = 3(3) - 5(4) + a = 9 - 20 + a = a - 11
$$

**Step 2:** Apply the opposite-sides condition $L(1, 2) L(3, 4) < 0$.

$$
(a - 7)(a - 11) < 0
$$

**Step 3:** Use a sign chart to solve the inequality.

| Interval | Sign of $(a - 7)$ | Sign of $(a - 11)$ | Sign of $(a - 7)(a - 11)$ |
|---|---|---|---|
| $a < 7$ | $-$ | $-$ | $+$ |
| $7 < a < 11$ | $+$ | $-$ | $-$ |
| $a > 11$ | $+$ | $+$ | $+$ |

**Edge-case check:** At $a = 7$ or $a = 11$, one of the points lies *on* the line rather than strictly on one side, so the endpoints are excluded.

Thus, $7 < a < 11$.

### Example 2: Proving a Line Passes Through the Interior of a Triangle (Medium)

Prove that the line $x + y - 1 = 0$ passes through the inside of the triangle formed by the points $(0, 0)$, $(3, 0)$, and $(2, 1)$.

**Idea / Strategy:** A line passes through the interior of a triangle if and only if it separates the three vertices meaning one vertex lies on one side of the line and the other two vertices lie on the opposite side (with none of the vertices on the line).

**Step 1:** Define $L(x, y) = x + y - 1$ and evaluate it at each vertex.

$$
L(0, 0) = 0 + 0 - 1 = -1 < 0 \quad (\text{negative})
$$

$$
L(3, 0) = 3 + 0 - 1 = 2 > 0 \quad (\text{positive})
$$

$$
L(2, 1) = 2 + 1 - 1 = 2 > 0 \quad (\text{positive})
$$

**Step 2:** Interpret the signs.

The vertex $(0, 0)$ gives a negative value, while both $(3, 0)$ and $(2, 1)$ give positive values. Hence, $(0, 0)$ lies on one side of the line $x + y - 1 = 0$, and the other two vertices $(3, 0)$ and $(2, 1)$ lie on the opposite side.

Therefore, the line $x + y - 1 = 0$ intersects two sides of the triangle and passes through its interior.

---

## Length of Perpendicular from a Point to a Line

![Diagram illustrating the perpendicular distance from a point to a straight line](assets/foot-of-perpendicular.webp)
*Figure: Geometric setup for the perpendicular distance from a point to a line.*

### Intuition and Formula

The distance from a point $P(x_1, y_1)$ to a line $ax + by + c = 0$ is defined as the **shortest** distance from $P$ to any point on the line, which is the length of the perpendicular dropped from $P$ onto the line.

The length of the perpendicular $p$ from $P(x_1, y_1)$ to the line $ax + by + c = 0$ is:

$$
p = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}
$$

**Special Case (Distance from the Origin):** Setting $(x_1, y_1) = (0, 0)$ gives the perpendicular distance from the origin $O(0, 0)$ to $ax + by + c = 0$:

$$
p = \frac{|c|}{\sqrt{a^2 + b^2}}
$$

### Step-by-Step Derivation

Let $M(\alpha, \beta)$ be the foot of the perpendicular from $P(x_1, y_1)$ to the line $ax + by + c = 0$.

1. The slope of the given line is $-\frac{a}{b}$ (assuming $a, b \neq 0$; if $a = 0$ or $b = 0$, the line is horizontal or vertical and the formula holds directly). Thus, the slope of $PM$ is $\frac{b}{a}$, giving:

$$
\frac{\beta - y_1}{\alpha - x_1} = \frac{b}{a} \implies \frac{\alpha - x_1}{a} = \frac{\beta - y_1}{b} = k
$$

2. Hence $\alpha = x_1 + ak$ and $\beta = y_1 + bk$. Since $M(\alpha, \beta)$ lies on $ax + by + c = 0$:

$$
a(x_1 + ak) + b(y_1 + bk) + c = 0 \implies k(a^2 + b^2) = -(ax_1 + by_1 + c)
$$

$$
k = -\frac{ax_1 + by_1 + c}{a^2 + b^2}
$$

3. The perpendicular distance $PM$ is:

$$
p = \sqrt{(\alpha - x_1)^2 + (\beta - y_1)^2} = \sqrt{(ak)^2 + (bk)^2} = |k|\sqrt{a^2 + b^2} = \frac{|ax_1 + by_1 + c|}{\sqrt{a^2 + b^2}}
$$

### Example 3: Testing Whether a Line Exists at a Given Distance (Medium)

Prove that no line can be drawn through the point $(4, -5)$ so that its distance from $(-2, 3)$ will be equal to $12$.

**Idea / Strategy:** Assume such a line exists with slope $m$, write its equation in point-slope form, and set its perpendicular distance from $(-2, 3)$ equal to $12$. If the resulting quadratic in $m$ has a negative discriminant (and the vertical line case also fails), no real line exists.

**Step 1:** Write the equation of a non-vertical line through $(4, -5)$ with slope $m$.

$$
y + 5 = m(x - 4) \implies mx - y - 4m - 5 = 0
$$

**Step 2:** Set the perpendicular distance from $(-2, 3)$ to this line equal to $12$.

$$
\frac{|m(-2) - 3 - 4m - 5|}{\sqrt{m^2 + (-1)^2}} = 12
$$

$$
|-6m - 8| = 12\sqrt{m^2 + 1}
$$

**Step 3:** Square both sides and simplify.

$$
(6m + 8)^2 = 144(m^2 + 1)
$$

$$
4(3m + 4)^2 = 144(m^2 + 1)
$$

Divide both sides by $4$:

$$
(3m + 4)^2 = 36(m^2 + 1)
$$

$$
9m^2 + 24m + 16 = 36m^2 + 36
$$

$$
27m^2 - 24m + 20 = 0
$$

**Step 4:** Check the discriminant $\Delta = B^2 - 4AC$.

$$
\Delta = (-24)^2 - 4(27)(20) = 576 - 2160 = -1584 < 0
$$

Since $\Delta < 0$, there is no real value of $m$.

**Edge-case check (vertical line):** A vertical line through $(4, -5)$ is $x = 4$. Its distance from $(-2, 3)$ is $|4 - (-2)| = 6 \neq 12$.

Hence, no such line is possible. *(Geometrically, the distance between $(4, -5)$ and $(-2, 3)$ is $\sqrt{(4 - (-2))^2 + (-5 - 3)^2} = \sqrt{36 + 64} = 10 < 12$, and the perpendicular distance from a point to a line through $(4, -5)$ can never exceed $10$.)*

### Example 4: Fixed Point of a Variable Line with Zero Algebraic Sum of Perpendiculars (JEE Level)

If the algebraic sum of perpendiculars from $n$ given points on a variable straight line is zero, prove that the variable straight line passes through a fixed point.

**Idea / Strategy:** Write the signed perpendicular distance from each point $(x_i, y_i)$ to the variable line $ax + by + c = 0$, sum them to zero, and rewrite the resulting relation as $a(\text{constant}) + b(\text{constant}) + c = 0$ to identify the fixed point.

**Step 1:** Let the $n$ given points be $(x_i, y_i)$ for $i = 1, 2, \dots, n$, and let the variable straight line be $ax + by + c = 0$.

The algebraic (signed) perpendicular distance from $(x_i, y_i)$ to the line is $\frac{ax_i + by_i + c}{\sqrt{a^2 + b^2}}$.

**Step 2:** Set the sum of these $n$ signed perpendiculars equal to zero.

$$
\sum_{i=1}^{n} \frac{ax_i + by_i + c}{\sqrt{a^2 + b^2}} = 0
$$

Since $\sqrt{a^2 + b^2} > 0$, multiply both sides by $\sqrt{a^2 + b^2}$:

$$
\sum_{i=1}^{n} (ax_i + by_i + c) = 0
$$

$$
a\sum_{i=1}^{n} x_i + b\sum_{i=1}^{n} y_i + cn = 0
$$

**Step 3:** Divide both sides by $n$ (where $n \ge 1$).

$$
a\left(\frac{\sum_{i=1}^{n} x_i}{n}\right) + b\left(\frac{\sum_{i=1}^{n} y_i}{n}\right) + c = 0
$$

This equation shows that the coordinates $\left(\frac{\sum x_i}{n},\; \frac{\sum y_i}{n}\right)$ always satisfy $ax + by + c = 0$.

Hence, the variable straight line always passes through the fixed point $\left(\frac{\sum x_i}{n},\; \frac{\sum y_i}{n}\right)$ (the centroid of the $n$ points).

---

## Distance Between Two Parallel Lines and Area of a Parallelogram

![Diagram showing the base and perpendicular height of a parallelogram](assets/parallelogram-area.webp)
*Figure: Relationship between the base, perpendicular height, and area of a parallelogram.*

### Intuition and Formulas

Two parallel lines never intersect and maintain a constant perpendicular gap between them everywhere. If we write both parallel lines with the **exact same coefficients** of $x$ and $y$:

$$
L_1 \equiv ax + by + c_1 = 0 \quad \text{and} \quad L_2 \equiv ax + by + c_2 = 0
$$

then the distance $d$ between them is:

$$
d = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}
$$

**Critical Condition:** Always make the coefficients of $x$ and $y$ identical in both equations before subtracting $c_1$ and $c_2$.

**Area of a Parallelogram:**

1. If $p_1$ and $p_2$ are the perpendicular distances between the two pairs of opposite sides of a parallelogram, and $\theta$ is the angle between any two adjacent sides, then:

$$
\text{Area} = \frac{p_1 p_2}{\sin\theta}
$$

2. If the parallelogram is bounded by the two pairs of parallel lines $y = m_1 x + c_1$, $y = m_1 x + c_2$ and $y = m_2 x + d_1$, $y = m_2 x + d_2$ (with $m_1 \neq m_2$), then:

$$
\text{Area} = \left|\frac{(c_1 - c_2)(d_1 - d_2)}{m_1 - m_2}\right|
$$

### Step-by-Step Derivations

**1. Distance between parallel lines:** Pick any point $(x_1, y_1)$ on $L_1$, so $ax_1 + by_1 = -c_1$. Its perpendicular distance to $L_2 \equiv ax + by + c_2 = 0$ is:

$$
d = \frac{|ax_1 + by_1 + c_2|}{\sqrt{a^2 + b^2}} = \frac{|-c_1 + c_2|}{\sqrt{a^2 + b^2}} = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}
$$

**2. Area of a parallelogram:** Let the base of the parallelogram have length $b$ and let $p_1$ be the altitude (perpendicular distance) to that base, so $\text{Area} = b \cdot p_1$. The adjacent side of length $a$ makes an angle $\theta$ with the base, and the perpendicular distance between the other pair of parallel sides is $p_2 = b \sin\theta$, so $b = \frac{p_2}{\sin\theta}$. Substituting gives:

$$
\text{Area} = \frac{p_1 p_2}{\sin\theta}
$$

For the lines $m_1 x - y + c_1 = 0$, $m_1 x - y + c_2 = 0$ and $m_2 x - y + d_1 = 0$, $m_2 x - y + d_2 = 0$:

$$
p_1 = \frac{|c_1 - c_2|}{\sqrt{1 + m_1^2}}, \qquad p_2 = \frac{|d_1 - d_2|}{\sqrt{1 + m_2^2}}
$$

Since $\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|$, using $\sin\theta = \frac{|m_1 - m_2|}{\sqrt{(1 + m_1^2)(1 + m_2^2)}}$ yields:

$$
\text{Area} = \frac{\frac{|c_1 - c_2|}{\sqrt{1 + m_1^2}} \cdot \frac{|d_1 - d_2|}{\sqrt{1 + m_2^2}}}{\frac{|m_1 - m_2|}{\sqrt{(1 + m_1^2)(1 + m_2^2)}}} = \left|\frac{(c_1 - c_2)(d_1 - d_2)}{m_1 - m_2}\right|
$$

### Example 5: Finding the Remaining Sides of Two Squares (JEE Level)

Three lines $x + 2y + 3 = 0$, $x + 2y - 7 = 0$, and $2x - y - 4 = 0$ form $3$ sides of two squares. Find the equations of the remaining sides of these squares.

**Idea / Strategy:** Identify which two lines are parallel (they form opposite sides of both squares, so the distance between them equals the side length of each square). Check that the third line is perpendicular to them (forming the shared middle side $B$). The fourth side of each square ($A$ or $C$) is parallel to the third line and at the same side-length distance from it.

**Step 1:** Check the relationship between the three lines.

- Lines $x + 2y + 3 = 0$ and $x + 2y - 7 = 0$ have identical $x, y$ coefficients, so they are parallel (each has slope $-\frac{1}{2}$).
- Line $2x - y - 4 = 0$ has slope $2$. Since $\left(-\frac{1}{2}\right)(2) = -1$, it is perpendicular to both parallel lines.

**Step 2:** Find the side length of the squares (the distance between the two parallel lines).

$$
d = \frac{|3 - (-7)|}{\sqrt{1^2 + 2^2}} = \frac{10}{\sqrt{5}} = 2\sqrt{5}
$$

**Step 3:** Write the general equation of the remaining sides $A$ and $C$.

Since $A$ and $C$ are parallel to $B$ ($2x - y - 4 = 0$), they have the form:

$$
2x - y + k = 0
$$

**Step 4:** Set the distance between $2x - y + k = 0$ and $2x - y - 4 = 0$ equal to $2\sqrt{5}$.

$$
\frac{|k - (-4)|}{\sqrt{2^2 + (-1)^2}} = 2\sqrt{5}
$$

$$
\frac{|k + 4|}{\sqrt{5}} = 2\sqrt{5} \implies |k + 4| = 10
$$

Therefore, $k + 4 = 10$ or $k + 4 = -10$, which gives $k = 6$ or $k = -14$.

Hence, the equations of the fourth sides of the two squares are:
1. $2x - y + 6 = 0$
2. $2x - y - 14 = 0$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Position of two points $P(x_1, y_1)$, $Q(x_2, y_2)$ vs. $ax + by + c = 0$ | Same sign $\implies$ same side; opposite signs $\implies$ opposite sides | Evaluate $ax_1 + by_1 + c$ and $ax_2 + by_2 + c$ (neither zero) |
| Perpendicular distance from $(x_1, y_1)$ to $ax + by + c = 0$ | $p = \dfrac{\|ax_1 + by_1 + c\|}{\sqrt{a^2 + b^2}}$ | $a$ and $b$ not both zero |
| Perpendicular distance from origin $(0, 0)$ to $ax + by + c = 0$ | $p = \dfrac{\|c\|}{\sqrt{a^2 + b^2}}$ | $a$ and $b$ not both zero |
| Distance between two parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$ | $d = \dfrac{\|c_1 - c_2\|}{\sqrt{a^2 + b^2}}$ | Coefficients of $x$ and $y$ must be equal in both lines |
| Area of parallelogram (heights $p_1, p_2$, angle $\theta$) | $\text{Area} = \dfrac{p_1 p_2}{\sin\theta}$ | $0 < \theta < \pi$ |
| Area of parallelogram ($y = m_1 x + c_1, c_2$ and $y = m_2 x + d_1, d_2$) | $\text{Area} = \left\|\dfrac{(c_1 - c_2)(d_1 - d_2)}{m_1 - m_2}\right\|$ | $m_1 \neq m_2$ |

---

## Common Mistakes and JEE Traps

1. **Subtracting constants before matching $x$ and $y$ coefficients in parallel lines:**
   - **Wrong:** For $3x + 4y - 5 = 0$ and $6x + 8y + 15 = 0$, computing $\frac{|-5 - 15|}{\sqrt{3^2 + 4^2}} = 4$.
   - **Right:** First scale one equation so the $x$ and $y$ coefficients match: $6x + 8y - 10 = 0$ and $6x + 8y + 15 = 0$, then $d = \frac{|-10 - 15|}{\sqrt{6^2 + 8^2}} = \frac{25}{10} = \frac{5}{2}$.

2. **Forgetting the vertical line case when using slope $m$:**
   - **Wrong:** Concluding no line exists solely because the quadratic in $m$ has no real roots.
   - **Right:** Always check the vertical line $x = x_1$ separately, because slope $m$ does not cover vertical lines.

3. **Reversing the sign rule for same vs. opposite sides:**
   - **Wrong:** Thinking $(ax_1 + by_1 + c)(ax_2 + by_2 + c) > 0$ means opposite sides.
   - **Right:** Same sign (positive product) means **same side**; opposite signs (negative product) means **opposite sides**.

---

## Quick Check (Try It Yourself)

**Question 1:** Do the points $(1, 1)$ and $(-2, 3)$ lie on the same side or opposite sides of the line $2x + 3y - 6 = 0$?

<details>
<summary>Show Answer & Explanation</summary>

Evaluate $L(x, y) = 2x + 3y - 6$ at both points:

$$L(1, 1) = 2(1) + 3(1) - 6 = -1 < 0$$

$$L(-2, 3) = 2(-2) + 3(3) - 6 = -4 + 9 - 6 = -1 < 0$$

Since both values are negative (same sign), the points $(1, 1)$ and $(-2, 3)$ lie on the **same side** of the line.

</details>

**Question 2:** Find the distance between the parallel lines $3x - 4y + 7 = 0$ and $6x - 8y - 1 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

First make the coefficients of $x$ and $y$ equal by multiplying the first equation by $2$:

$$6x - 8y + 14 = 0 \quad \text{and} \quad 6x - 8y - 1 = 0$$

Now apply $d = \frac{|c_1 - c_2|}{\sqrt{a^2 + b^2}}$:

$$d = \frac{|14 - (-1)|}{\sqrt{6^2 + (-8)^2}} = \frac{15}{\sqrt{36 + 64}} = \frac{15}{10} = \frac{3}{2}$$

</details>

**Question 3:** Find the area of the parallelogram bounded by the lines $y = 2x + 1$, $y = 2x + 5$, $y = -x + 2$, and $y = -x + 8$.

<details>
<summary>Show Answer & Explanation</summary>

Here $m_1 = 2$, $c_1 = 1$, $c_2 = 5$, and $m_2 = -1$, $d_1 = 2$, $d_2 = 8$. Using the parallelogram area formula:

$$\text{Area} = \left|\frac{(c_1 - c_2)(d_1 - d_2)}{m_1 - m_2}\right| = \left|\frac{(1 - 5)(2 - 8)}{2 - (-1)}\right| = \left|\frac{(-4)(-6)}{3}\right| = \frac{24}{3} = 8 \text{ sq. units}$$

</details>

