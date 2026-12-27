# Slope of a Line and Standard Forms of Straight Lines

## Introduction

In coordinate geometry, a straight line is the simplest geometric figure, yet it forms the backbone of almost every topic in JEE Mathematics from tangents and normals in calculus to chords of conics and linear programming. Understanding how to measure the tilt of a line (its **slope**) and how to write its algebraic equation in the most convenient **standard form** allows you to translate geometric conditions directly into clean algebra.

Think of **slope** like the steepness of a staircase or a mountain road: it tells you how many units you rise (or fall) vertically for every unit you move horizontally to the right. Once you know a line's steepness and at least one anchor point (or its intercepts on the axes), the entire infinite line is uniquely locked in place.

**Prerequisites:** Basic familiarity with the Cartesian coordinate plane $(x, y)$, trigonometric ratios of standard angles ($\tan\theta$ for $0^\circ \le \theta < 180^\circ$), the section formula for dividing a line segment, and solving $2 \times 2$ linear equations or $3 \times 3$ determinants.

---

## Slope of a Line

![Diagram illustrating the slope of a straight line as rise over run in the Cartesian plane](assets/slope-definition.webp)
*Figure: Geometric interpretation of the slope of a straight line as the ratio of vertical change to horizontal change.*

### Inclination and Slope ($m = \tan\theta$)

If a given straight line makes an angle $\theta$ with the **positive direction of the $x$-axis** (measured anticlockwise), where

$$
0^\circ \le \theta < 180^\circ \quad (\theta \ne 90^\circ)
$$

then the **slope** (or gradient) of the line is defined as $\tan\theta$ and is denoted by $m$:

$$
m = \tan\theta
$$

**Special Horizontal and Vertical Cases:**
- **Horizontal line ($\theta = 0^\circ$):** $m = \tan 0^\circ = 0$. The line is parallel to the $x$-axis (or is the $x$-axis itself).
- **Vertical line ($\theta = 90^\circ$):** $\tan 90^\circ$ is undefined, so the slope $m$ **does not exist**. The line is parallel to the $y$-axis (or is the $y$-axis itself).

### Two-Point Slope Formula

Suppose a non-vertical line passes through two distinct points $A(x_1, y_1)$ and $B(x_2, y_2)$ with $x_1 \ne x_2$. Drop perpendiculars from $A$ and $B$ to the $x$-axis, and draw a horizontal line through $A$ to meet the vertical line through $B$. This forms a right-angled triangle with horizontal base $x_2 - x_1$, vertical height $y_2 - y_1$, and angle $\theta$ at $A$. Therefore:

$$
m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1} \quad (x_1 \ne x_2)
$$

Note that the order of points does not matter as long as you are consistent in both numerator and denominator: $\frac{y_2 - y_1}{x_2 - x_1} = \frac{y_1 - y_2}{x_1 - x_2}$.

### Parallel and Perpendicular Lines

Let $m_1$ and $m_2$ be the slopes of two given lines (assuming neither line is parallel to the $y$-axis, so both slopes exist):

| Relationship | Condition on Slopes | Geometric Meaning |
| :--- | :--- | :--- |
| **Parallel lines** | $m_1 = m_2$ | Both lines have the same inclination $\theta_1 = \theta_2$. |
| **Perpendicular lines** | $m_1 m_2 = -1$ | Inclinations differ by $90^\circ$ ($\theta_2 = \theta_1 + 90^\circ$, so $\tan\theta_2 = -\cot\theta_1$). |

Both conditions work in reverse as well: if $m_1 = m_2$, the lines are parallel (or coincident); if $m_1 m_2 = -1$, the lines are perpendicular.

### Example 1: Finding Slope from Inclination (Easy)

Find the slope of a line making an angle $\theta$ with the positive direction of the $x$-axis when:
(i) $\theta = 45^\circ$
(ii) $\theta = 120^\circ$

**Idea / Strategy:** Use the definition $m = \tan\theta$ directly, and for obtuse angles use the identity $\tan(180^\circ - \alpha) = -\tan\alpha$.

**Solution:**

(i) For $\theta = 45^\circ$:

$$
m = \tan 45^\circ = 1
$$

(ii) For $\theta = 120^\circ$:

$$
m = \tan 120^\circ = \tan(180^\circ - 60^\circ) = -\tan 60^\circ = -\sqrt{3}
$$

### Example 2: Slope Through Two Given Points (Easy)

Find the slope of the line passing through $(1, 2)$ and $(0, -1)$.

**Idea / Strategy:** Check that $x_1 \ne x_2$ so the line is not vertical, then apply $m = \frac{y_2 - y_1}{x_2 - x_1}$.

**Solution:**

Here $(x_1, y_1) = (1, 2)$ and $(x_2, y_2) = (0, -1)$. Since $x_2 - x_1 = 0 - 1 = -1 \ne 0$, the slope exists:

$$
m = \frac{2 - (-1)}{1 - 0} = \frac{3}{1} = 3
$$

### Example 3: Collinearity Using Slopes (Medium)

Find the value of $K$ for which the points $(K + 1, 2 - K)$, $(1 - K, -K)$, and $(2 + K, 3 - K)$ are collinear.

**Idea / Strategy:** Three points $A, B, C$ are collinear if and only if the slope of $AB$ equals the slope of $BC$ (checking separately whether any two points share the same $x$-coordinate, which would make a segment vertical).

**Solution:**

Let $A(K+1, 2-K)$, $B(1-K, -K)$, and $C(2+K, 3-K)$.

First check the vertical-line edge case: if $x_A = x_B$, then $K + 1 = 1 - K \implies K = 0$. Substituting $K = 0$ gives $A(1, 2)$, $B(1, 0)$, and $C(2, 3)$. Here $AB$ is vertical ($x = 1$), while $C$ has $x = 2 \ne 1$, so the points are not collinear for $K = 0$.

For $K \ne 0$ and $1 + 2K \ne 0$, equate the slopes of $AB$ and $BC$:

$$
m_{AB} = \frac{(2 - K) - (-K)}{(K + 1) - (1 - K)} = \frac{2}{2K} = \frac{1}{K}
$$

$$
m_{BC} = \frac{-K - (3 - K)}{(1 - K) - (2 + K)} = \frac{-3}{-1 - 2K} = \frac{3}{1 + 2K}
$$

Setting $m_{AB} = m_{BC}$:

$$
\frac{1}{K} = \frac{3}{1 + 2K}
$$

Cross-multiplying gives:

$$
1 + 2K = 3K \implies K = 1
$$

Checking $K = 1$: the points are $(2, 1)$, $(0, -1)$, and $(3, 2)$, and $m_{AB} = 1$, $m_{BC} = 1$. Thus $K = 1$.

### Example 4: Proving Collinearity with Symmetric Coordinates (Medium)

Show that the points $(b, c + a)$, $(c, a + b)$, and $(a, b + c)$ are collinear (assuming $a, b, c$ are distinct).

**Idea / Strategy:** Compute the slopes between pairs of points and verify they are equal.

**Solution:**

Let $P(b, c+a)$, $Q(c, a+b)$, and $R(a, b+c)$. Since $a, b, c$ are distinct, no two $x$-coordinates are equal:

$$
m_{PQ} = \frac{(a + b) - (c + a)}{c - b} = \frac{b - c}{c - b} = -1
$$

$$
m_{QR} = \frac{(b + c) - (a + b)}{a - c} = \frac{c - a}{a - c} = -1
$$

$$
m_{RP} = \frac{(c + a) - (b + c)}{b - a} = \frac{a - b}{b - a} = -1
$$

Since $m_{PQ} = m_{QR} = -1$ and $Q$ is a common point, the three points are collinear.

---

## Straight Line Equations and Lines Parallel to Axes

A relation between $x$ and $y$ that is satisfied by the coordinates of every point lying on a line (and no other point) is called the **equation of the straight line**.

Every **first-degree equation** in $x$ and $y$,

$$
ax + by + c = 0 \quad (a \text{ and } b \text{ not simultaneously } 0)
$$

always represents a straight line.

### Equations of Coordinate Axes and Parallel Lines

| Line Description | Equation | Slope $m$ |
| :--- | :--- | :--- |
| The $x$-axis | $y = 0$ | $0$ |
| Line parallel to $x$-axis at distance $a$ ($a > 0$) | $y = a$ or $y = -a$ | $0$ |
| The $y$-axis | $x = 0$ | Undefined |
| Line parallel to $y$-axis at distance $b$ ($b > 0$) | $x = b$ or $x = -b$ | Undefined |

### Example 5: Proof That Every First-Degree Equation Represents a Straight Line (JEE Level)

Prove that every first-degree equation $ax + by + c = 0$ (where $a, b, c$ are constants and $a, b$ are not both zero) represents a straight line.

**Idea / Strategy:** Pick any two points $P$ and $Q$ on the curve $ax + by + c = 0$, take an arbitrary point $R$ on the line segment $PQ$ using the section formula in ratio $\lambda : 1$, and show that $R$ also satisfies $ax + by + c = 0$.

**Solution:**

Let $ax + by + c = 0$ be a first-degree equation in $x$ and $y$, where $a, b, c$ are constants.

Let $P(x_1, y_1)$ and $Q(x_2, y_2)$ be any two points on the locus represented by $ax + by + c = 0$. Then both points satisfy the equation:

$$
ax_1 + by_1 + c = 0 \quad \text{and} \quad ax_2 + by_2 + c = 0
$$

Let $R$ be any point on the line joining $P$ and $Q$ that divides $PQ$ in the ratio $\lambda : 1$ ($\lambda \ne -1$). By the section formula, the coordinates of $R$ are:

$$
R\left(\frac{\lambda x_2 + x_1}{\lambda + 1}, \; \frac{\lambda y_2 + y_1}{\lambda + 1}\right)
$$

Substitute the coordinates of $R$ into the left-hand side of $ax + by + c = 0$:

$$
a\left(\frac{\lambda x_2 + x_1}{\lambda + 1}\right) + b\left(\frac{\lambda y_2 + y_1}{\lambda + 1}\right) + c = \frac{\lambda(ax_2 + by_2 + c) + (ax_1 + by_1 + c)}{\lambda + 1}
$$

Since $ax_1 + by_1 + c = 0$ and $ax_2 + by_2 + c = 0$, the numerator becomes:

$$
\frac{\lambda(0) + 0}{\lambda + 1} = 0
$$

Thus, every point $R$ on the line through $P$ and $Q$ lies on $ax + by + c = 0$. Hence, $ax + by + c = 0$ represents a straight line.

---

## Standard Forms of Equations of a Straight Line

Depending on what geometric information is given in a problem, you can choose one of five standard forms to write the line's equation immediately.

```mermaid
flowchart TD
    A["What information is given?"] --> B["Slope m & y-intercept c"]
    A --> C["Slope m & point (x1, y1)"]
    A --> D["Two points (x1, y1), (x2, y2)"]
    A --> E["x-intercept a & y-intercept b"]
    A --> F["General linear relation"]
    B --> B1["Slope-Intercept: y = mx + c"]
    C --> C1["Point-Slope: y - y1 = m(x - x1)"]
    D --> D1["Two-Point or Determinant Form"]
    E --> E1["Intercept Form: x/a + y/b = 1"]
    F --> F1["General Form: ax + by + c = 0"]
```

### 1. Slope-Intercept Form

Let $m$ be the slope of a line and $c$ be its intercept on the $y$-axis (meaning the line passes through $(0, c)$). Using the slope formula with any point $(x, y)$ on the line and $(0, c)$ gives $\frac{y - c}{x - 0} = m$, or:

![Graph of a straight line showing its slope and y-intercept](assets/slope-intercept-form.webp)
*Figure: A straight line represented in slope-intercept form, highlighting its y-intercept and slope.*

$$
y = mx + c
$$

**Special case:** If the line passes through the origin $(0, 0)$, then $c = 0$, and the equation simplifies to:

$$
y = mx
$$

### 2. Point-Slope Form

If $m$ is the slope of a line and it passes through a fixed point $(x_1, y_1)$, then for any other point $(x, y)$ on the line, $\frac{y - y_1}{x - x_1} = m$, which gives:

$$
y - y_1 = m(x - x_1)
$$

This is valid even at $(x, y) = (x_1, y_1)$, where both sides equal $0$.

### Example 6: Triangle Area with Perpendicular Lines (JEE Level)

A line $L$ passes through the points $(1, 1)$ and $(0, 2)$, and another line $M$ which is perpendicular to $L$ passes through the point $\left(0, -\frac{1}{2}\right)$. Find the area of the triangle formed by these lines with the $y$-axis.

**Idea / Strategy:** Find the equation of $L$ using Point-Slope form, find the perpendicular slope for $M$, write $M$'s equation, solve for their intersection point, and compute the area of the triangle bounded by $L$, $M$, and the $y$-axis ($x = 0$).

**Solution:**

First, find the slope of line $L$ passing through $(1, 1)$ and $(0, 2)$:

$$
m_L = \frac{2 - 1}{0 - 1} = -1
$$

Using Point-Slope form with $(1, 1)$:

$$
y - 1 = -1(x - 1) \implies y = -x + 2
$$

This meets the $y$-axis ($x = 0$) at $P(0, 2)$.

Since $M$ is perpendicular to $L$, its slope satisfies $m_L m_M = -1$:

$$
(-1) \cdot m_M = -1 \implies m_M = 1
$$

Since $M$ passes through $R\left(0, -\frac{1}{2}\right)$ with slope $1$, its Slope-Intercept form is:

$$
y = x - \frac{1}{2}
$$

Now find the point of intersection $Q$ of $L$ and $M$ by equating $y$:

$$
-x + 2 = x - \frac{1}{2} \implies 2x = \frac{5}{2} \implies x = \frac{5}{4}
$$

Substitute $x = \frac{5}{4}$ into $y = -x + 2$:

$$
y = -\frac{5}{4} + 2 = \frac{3}{4}
$$

So $Q = \left(\frac{5}{4}, \frac{3}{4}\right)$.

The triangle $PQR$ has base $PR$ along the $y$-axis from $R\left(0, -\frac{1}{2}\right)$ to $P(0, 2)$:

$$
\text{Base } PR = 2 - \left(-\frac{1}{2}\right) = \frac{5}{2}
$$

The height from $Q\left(\frac{5}{4}, \frac{3}{4}\right)$ to the $y$-axis is $|x_Q| = \frac{5}{4}$. Therefore:

$$
\text{Area of } \triangle PQR = \frac{1}{2} \times \frac{5}{2} \times \frac{5}{4} = \frac{25}{16}\text{ sq. units}
$$

---

### 3. Two-Point Form (and Determinant Form)

For a line passing through two distinct points $(x_1, y_1)$ and $(x_2, y_2)$ with $x_1 \ne x_2$, substituting $m = \frac{y_2 - y_1}{x_2 - x_1}$ into the Point-Slope form gives:

$$
y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)
$$

Equivalently, since any point $(x, y)$ on the line is collinear with $(x_1, y_1)$ and $(x_2, y_2)$, the area of the triangle formed by them is zero, yielding the **determinant form** (which also handles vertical lines $x_1 = x_2$ cleanly):

$$
\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0
$$

### Example 7: Equation of a Median in Determinant Form (Medium)

In $\triangle ABC$ with vertices $A(x_1, y_1)$, $B(x_2, y_2)$, and $C(x_3, y_3)$, find the equation of the median through $A$.

**Idea / Strategy:** The median through $A$ joins $A(x_1, y_1)$ to the midpoint $M$ of $BC$. Find $M$ using the midpoint formula, then apply the determinant form for a line through two points.

**Solution:**

The midpoint $M$ of side $BC$ is:

$$
M = \left(\frac{x_2 + x_3}{2}, \; \frac{y_2 + y_3}{2}\right)
$$

The equation of the median $AM$ passing through $A(x_1, y_1)$ and $M\left(\frac{x_2 + x_3}{2}, \frac{y_2 + y_3}{2}\right)$ is:

$$
\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ \frac{x_2 + x_3}{2} & \frac{y_2 + y_3}{2} & 1 \end{vmatrix} = 0
$$

Multiplying the third row by $2$ (which does not change the zero determinant), we can also split it as:

$$
\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} + \begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0
$$

---

### 4. Intercept Form

If a line makes non-zero intercepts $a$ on the $x$-axis and $b$ on the $y$-axis, it passes through $A(a, 0)$ and $B(0, b)$ with $a \ne 0, b \ne 0$. Using the Two-Point form:

![Straight line intersecting the x-axis and y-axis to illustrate the intercept form](assets/intercept-form.webp)
*Figure: A line crossing the x-axis and y-axis at its x-intercept and y-intercept, forming a right triangle with the origin.*

$$
y - 0 = \frac{b - 0}{0 - a}(x - a) \implies ay = -bx + ab \implies bx + ay = ab
$$

Dividing both sides by $ab$ gives the **Intercept Form**:

$$
\frac{x}{a} + \frac{y}{b} = 1
$$

**Key Geometric Properties of $\triangle AOB$ (where $O$ is the origin):**
1. **Length of intercept between the coordinate axes:** $AB = \sqrt{a^2 + b^2}$.
2. **Area of $\triangle AOB$:** $\text{Area} = \frac{1}{2} OA \cdot OB = \frac{1}{2}|ab|$ (or $\frac{1}{2}ab$ when $a, b > 0$).

### Example 8: Line with Given Sum of Intercepts (Medium)

Find the equations of the lines passing through the point $(3, 4)$ such that the sum of their intercepts on the coordinate axes is $14$.

**Idea / Strategy:** Assume the line in intercept form $\frac{x}{a} + \frac{y}{b} = 1$, substitute the point $(3, 4)$ and the condition $a + b = 14$, and solve the resulting quadratic in $a$.

**Solution:**

Let the equation of the line be:

$$
\frac{x}{a} + \frac{y}{b} = 1 \quad (a \ne 0, \; b \ne 0)
$$

Since it passes through $(3, 4)$:

$$
\frac{3}{a} + \frac{4}{b} = 1
$$

Given that the sum of intercepts is $14$:

$$
a + b = 14 \implies b = 14 - a
$$

Substituting $b = 14 - a$ into $\frac{3}{a} + \frac{4}{b} = 1$:

$$
\frac{3}{a} + \frac{4}{14 - a} = 1
$$

Multiplying through by $a(14 - a)$ (noting $a \ne 0, 14$):

$$
3(14 - a) + 4a = a(14 - a)
$$

$$
42 - 3a + 4a = 14a - a^2
$$

$$
a^2 - 13a + 42 = 0
$$

Factoring the quadratic:

$$
(a - 7)(a - 6) = 0 \implies a = 7 \text{ or } a = 6
$$

- When $a = 7$, $b = 14 - 7 = 7$, giving $\frac{x}{7} + \frac{y}{7} = 1 \implies x + y = 7$.
- When $a = 6$, $b = 14 - 6 = 8$, giving $\frac{x}{6} + \frac{y}{8} = 1 \implies 4x + 3y = 24$.

Hence, the required lines are $x + y = 7$ and $4x + 3y = 24$.

### Example 9: Locus of the Foot of the Perpendicular on a Moving Line (JEE Level)

Two points $A$ and $B$ move on the positive $x$-axis and positive $y$-axis respectively, such that $OA + OB = K$ (where $K > 0$ is a constant). Show that the locus of the foot of the perpendicular from the origin $O$ on the line $AB$ is $(x + y)(x^2 + y^2) = Kxy$.

**Idea / Strategy:** Write $AB$ in intercept form $\frac{x}{a} + \frac{y}{b} = 1$ with $a + b = K$. Let $M(h, k)$ be the foot of the perpendicular from $O$. Use $m_{AB} \cdot m_{OM} = -1$ and $M \in AB$ to express $a$ and $b$ in terms of $h, k, K$, then eliminate $a$ and $b$.

**Solution:**

Let $A(a, 0)$ and $B(0, b)$ with $a > 0, b > 0$. The equation of line $AB$ is:

$$
\frac{x}{a} + \frac{y}{b} = 1
$$

Given that $OA + OB = K$:

$$
a + b = K
$$

Let $M(h, k)$ be the foot of the perpendicular from $O(0, 0)$ to $AB$. Since $a, b > 0$, the foot lies in the first quadrant ($h > 0, k > 0$).

The slope of $AB$ is $m_{AB} = -\frac{b}{a}$, and the slope of $OM$ is $m_{OM} = \frac{k}{h}$. Since $OM \perp AB$:

$$
m_{AB} \cdot m_{OM} = -1 \implies \left(-\frac{b}{a}\right)\left(\frac{k}{h}\right) = -1 \implies ah = bk
$$

From $ah = bk$, we have $\frac{a}{k} = \frac{b}{h}$. By ratio and proportion using $a + b = K$:

$$
\frac{a}{k} = \frac{b}{h} = \frac{a + b}{k + h} = \frac{K}{h + k}
$$

Thus:

$$
a = \frac{kK}{h + k} \quad \text{and} \quad b = \frac{hK}{h + k}
$$

Since $M(h, k)$ lies on line $AB$, it satisfies $\frac{x}{a} + \frac{y}{b} = 1$:

$$
\frac{h}{a} + \frac{k}{b} = 1
$$

Substitute $a$ and $b$:

$$
\frac{h(h + k)}{kK} + \frac{k(h + k)}{hK} = 1
$$

Multiply both sides by $hkK$:

$$
h^2(h + k) + k^2(h + k) = Khk
$$

$$
(h + k)(h^2 + k^2) = Khk
$$

Replacing $(h, k)$ by $(x, y)$, the required locus is:

$$
(x + y)(x^2 + y^2) = Kxy
$$

---

### 5. General Form and Conversion to Normal Form

The first-degree equation

![Coordinate plane showing the x-intercept and y-intercept points of a straight line](assets/x-and-y-intercepts.webp)
*Figure: Visualizing the x-intercept and y-intercept where a general straight line crosses the coordinate axes.*

$$
ax + by + c = 0 \quad (a, b \text{ not simultaneously } 0)
$$

is called the **General Form** of a straight line. Rewriting it in Slope-Intercept or Intercept form immediately gives:

1. **Slope:** $m = -\frac{a}{b} = -\frac{\text{coefficient of } x}{\text{coefficient of } y}$ (valid when $b \ne 0$).
2. **$x$-intercept:** $-\frac{c}{a}$ (valid when $a \ne 0$; obtained by setting $y = 0$).
3. **$y$-intercept:** $-\frac{c}{b}$ (valid when $b \ne 0$; obtained by setting $x = 0$).

**Converting General Form to Normal Form:**
The **Normal Form** of a straight line is $x\cos\alpha + y\sin\alpha = p$, where $p > 0$ is the length of the perpendicular from the origin to the line and $\alpha$ ($0 \le \alpha < 2\pi$) is the angle this perpendicular makes with the positive $x$-axis.

To convert $ax + by + c = 0$ to Normal Form:
1. Move the constant $c$ to the right-hand side: $ax + by = -c$.
2. Make the right-hand side **positive** (if $-c < 0$, multiply the entire equation by $-1$ so that $-ax - by = c > 0$).
3. Divide the entire equation by $\sqrt{a^2 + b^2}$.

Then the coefficients of $x$ and $y$ give $\cos\alpha$ and $\sin\alpha$, and the right-hand side gives $p > 0$.

### Example 10: Finding Parameter for Perpendicular Lines in General Form (Easy)

If $x + 4y - 5 = 0$ and $4x + ky + 7 = 0$ are two perpendicular lines, find the value of $k$.

**Idea / Strategy:** Extract the slopes $m_1$ and $m_2$ using $m = -\frac{a}{b}$ and apply the perpendicularity condition $m_1 m_2 = -1$.

**Solution:**

For the first line $x + 4y - 5 = 0$:

$$
m_1 = -\frac{1}{4}
$$

Since $m_1 \ne 0$, the second line cannot be vertical, so $k \ne 0$. Its slope is:

$$
m_2 = -\frac{4}{k}
$$

Since the two lines are perpendicular, $m_1 m_2 = -1$:

$$
\left(-\frac{1}{4}\right)\left(-\frac{4}{k}\right) = -1 \implies \frac{1}{k} = -1 \implies k = -1
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Slope from inclination | $m = \tan\theta$ | $0^\circ \le \theta < 180^\circ, \; \theta \ne 90^\circ$ |
| Slope from two points | $m = \frac{y_2 - y_1}{x_2 - x_1}$ | $x_1 \ne x_2$ |
| Horizontal / vertical line | $m = 0$ ($\theta = 0^\circ$) / $m$ undefined ($\theta = 90^\circ$) | $y = \pm a$ / $x = \pm b$ |
| Parallel / perpendicular lines | $m_1 = m_2$ / $m_1 m_2 = -1$ | Neither line parallel to $y$-axis |
| Slope-Intercept form | $y = mx + c$ ($y = mx$ through origin) | Non-vertical line |
| Point-Slope form | $y - y_1 = m(x - x_1)$ | Non-vertical line |
| Two-Point form | $y - y_1 = \frac{y_2 - y_1}{x_2 - x_1}(x - x_1)$ | $x_1 \ne x_2$ |
| Determinant form | $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$ | Distinct points $(x_1, y_1), (x_2, y_2)$ |
| Intercept form | $\frac{x}{a} + \frac{y}{b} = 1$ | $a \ne 0, \; b \ne 0$ |
| Axis intercept length & area | $AB = \sqrt{a^2 + b^2}$, $\text{Area}(\triangle AOB) = \frac{1}{2}|ab|$ | $A(a, 0), B(0, b)$ |
| General form properties | $m = -\frac{a}{b}$, $x$-int $= -\frac{c}{a}$, $y$-int $= -\frac{c}{b}$ | $ax + by + c = 0$ ($b \ne 0$ for $m$) |
| Normal form conversion | Divide by $\sqrt{a^2 + b^2}$ after making RHS positive | $x\cos\alpha + y\sin\alpha = p, \; p > 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the vertical-line exception in slope conditions:**
   - **Wrong:** Assuming perpendicular lines always satisfy $m_1 m_2 = -1$, and concluding that $x = 3$ and $y = 5$ cannot be tested.
   - **Right:** $x = 3$ has undefined slope and $y = 5$ has slope $0$; they are perpendicular even though $m_1 m_2 = -1$ cannot be evaluated. Always check for vertical lines ($x_1 = x_2$ or $b = 0$) first.

2. **Wrong sign when reading slope or intercepts from General Form:**
   - **Wrong:** Saying the slope of $3x - 2y + 6 = 0$ is $\frac{3}{-2}$ without the leading minus sign, or saying the $y$-intercept is $6$.
   - **Right:** For $ax + by + c = 0$, $m = -\frac{a}{b} = -\frac{3}{-2} = \frac{3}{2}$, and the $y$-intercept is $-\frac{c}{b} = -\frac{6}{-2} = 3$.

3. **Using Intercept Form for lines passing through the origin:**
   - **Wrong:** Trying to write a line through $(0, 0)$ as $\frac{x}{a} + \frac{y}{b} = 1$.
   - **Right:** A line through the origin has $a = 0$ and $b = 0$, so $\frac{x}{a} + \frac{y}{b} = 1$ is undefined. Use $y = mx$ (or $x = 0$ if vertical) for lines through the origin.

4. **Forgetting to make the RHS positive before converting to Normal Form:**
   - **Wrong:** Dividing $3x + 4y + 10 = 0$ directly by $5$ to get $\frac{3}{5}x + \frac{4}{5}y = -2$ and calling $p = -2$.
   - **Right:** First rewrite as $-3x - 4y = 10$ so the RHS is positive, then divide by $\sqrt{(-3)^2 + (-4)^2} = 5$ to get $-\frac{3}{5}x - \frac{4}{5}y = 2$, giving $p = 2 > 0$.

---

## Quick Check (Try It Yourself)

1. A line makes an angle of $150^\circ$ with the positive $x$-axis and passes through $(2, -3)$. Write its equation in Point-Slope form and convert it to General Form.

<details>
<summary>Show Answer & Explanation</summary>

The slope is:

$$m = \tan 150^\circ = \tan(180^\circ - 30^\circ) = -\tan 30^\circ = -\frac{1}{\sqrt{3}}$$

Using Point-Slope form with $(x_1, y_1) = (2, -3)$:

$$y - (-3) = -\frac{1}{\sqrt{3}}(x - 2) \implies \sqrt{3}(y + 3) = -(x - 2)$$

Rearranging to General Form gives:

$$x + \sqrt{3}y + 3\sqrt{3} - 2 = 0$$

</details>

2. Find the $x$-intercept, $y$-intercept, and the length of the segment intercepted between the coordinate axes for the line $5x - 12y + 60 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $5x - 12y + 60 = 0$ in Intercept Form by moving $60$ to the RHS and dividing by $-60$:

$$5x - 12y = -60 \implies \frac{x}{-12} + \frac{y}{5} = 1$$

Thus, the $x$-intercept is $a = -12$ and the $y$-intercept is $b = 5$.

The length of the intercept between the coordinate axes is:

$$\sqrt{a^2 + b^2} = \sqrt{(-12)^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13\text{ units}$$

</details>

3. Convert the line $\sqrt{3}x - y + 8 = 0$ into Normal Form $x\cos\alpha + y\sin\alpha = p$ and state the values of $p$ and $\alpha$.

<details>
<summary>Show Answer & Explanation</summary>

Move the constant to the RHS and make it positive:

$$\sqrt{3}x - y = -8 \implies -\sqrt{3}x + y = 8$$

Divide by $\sqrt{(-\sqrt{3})^2 + 1^2} = \sqrt{3 + 1} = 2$:

$$-\frac{\sqrt{3}}{2}x + \frac{1}{2}y = 4$$

Comparing with $x\cos\alpha + y\sin\alpha = p$:
- $p = 4$
- $\cos\alpha = -\frac{\sqrt{3}}{2}$ and $\sin\alpha = \frac{1}{2}$, which lies in the second quadrant, so $\alpha = 150^\circ$ (or $\frac{5\pi}{6}$).

</details>

