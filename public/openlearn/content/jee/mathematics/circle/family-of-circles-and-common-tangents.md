# Family of Circles and Common Tangents to Two Circles

## Introduction

In coordinate geometry, finding the equation of a specific circle often seems to require solving three simultaneous equations for $g$, $f$, and $c$ in the general form $x^2 + y^2 + 2gx + 2fy + c = 0$. **Family of circles** gives you a much faster, cleaner shortcut: instead of solving for three unknowns, you write down an entire infinite set of circles sharing a given geometric property using a **single parameter $\lambda$**, and then use one extra condition (like a point or a radius) to pin down $\lambda$.

Think of $\lambda$ as a tuning dial. Locking in a shared property such as passing through two fixed points or touching a given line at a specific point constrains the circles to a one-parameter family. Turning the dial $\lambda$ morphs the circle's size and centre smoothly while preserving that shared property.

In the second half of this lesson, we study **common tangents to two circles**. Knowing how the distance between two centres $|C_1C_2|$ compares with the sum $r_1 + r_2$ and difference $|r_1 - r_2|$ of their radii immediately tells you how many real common tangents exist and where they intersect.

**Prerequisites:** You should be comfortable with the general equation of a circle $x^2 + y^2 + 2gx + 2fy + c = 0$ (centre $(-g, -f)$, radius $\sqrt{g^2 + f^2 - c}$), the diameter form $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$, the perpendicular distance from a point to a line, and the tangency condition $p = r$.

---

## Family of Circles (Part-I): Concentric & Intersection-Based Families

![Two intersecting circles with their radical axis passing through both intersection points](assets/radical-axis-intersecting-circles.webp)
*Figure: The radical axis of two intersecting circles passes through their two common points of intersection and is perpendicular to the line joining their centres.*

### 1. Concentric Circles (Fixed-Centre Family)

**Intuition:** Two or more circles are concentric if they share the exact same centre $(-g, -f)$ and differ only in their radii. In the general equation $x^2 + y^2 + 2gx + 2fy + c = 0$, the centre depends *only* on $g$ and $f$, while the constant term $c$ controls the radius.

**Formula and Proof:**

The family of circles concentric with $x^2 + y^2 + 2gx + 2fy + c = 0$ is given by:

$$
x^2 + y^2 + 2gx + 2fy + \lambda = 0
$$

where $\lambda \in \mathbb{R}$ is an arbitrary parameter.

*Proof:* Completing the square gives:

$$
(x + g)^2 + (y + f)^2 = g^2 + f^2 - \lambda
$$

For every value of $\lambda$, the centre remains fixed at $(-g, -f)$, while the radius is $r = \sqrt{g^2 + f^2 - \lambda}$.

*Domain check:* For this equation to represent a **real circle**, we must have $g^2 + f^2 - \lambda > 0$, i.e., $\lambda < g^2 + f^2$. (If $\lambda = g^2 + f^2$, it is a point circle; if $\lambda > g^2 + f^2$, it is an imaginary circle with a real centre.)

For example, $x^2 + y^2 + 4x + 2y + \lambda = 0$ represents a family of circles with fixed centre $(-2, -1)$ and variable radius $\sqrt{5 - \lambda}$ (real for $\lambda < 5$).

---

### 2. Family of Circles Through the Intersection of Two Circles

**Intuition:** Suppose two circles $S_1 = 0$ and $S_2 = 0$ intersect at points $A$ and $B$. Any linear combination of $S_1$ and $S_2$ vanishes whenever both $S_1$ and $S_2$ vanish, so it automatically passes through $A$ and $B$.

**Formula and Proof:**

Let the two circles (written in standard form with coefficient of $x^2$ and $y^2$ equal to $1$) be:

$$
S_1 \equiv x^2 + y^2 + 2g_1 x + 2f_1 y + c_1 = 0
$$

$$
S_2 \equiv x^2 + y^2 + 2g_2 x + 2f_2 y + c_2 = 0
$$

The equation of the family of circles passing through the points of intersection of $S_1 = 0$ and $S_2 = 0$ is:

$$
S_1 + \lambda S_2 = 0 \qquad (\lambda \ne -1)
$$

Equivalently, using the radical axis $S_1 - S_2 = 0$, this family can also be written as:

$$
S_1 + \lambda(S_1 - S_2) = 0 \qquad \text{or} \qquad S_1 + \lambda(S_2 - S_1) = 0
$$

*Proof:*
1. Expanding $S_1 + \lambda S_2 = 0$ gives $(1 + \lambda)x^2 + (1 + \lambda)y^2 + 2(g_1 + \lambda g_2)x + 2(f_1 + \lambda f_2)y + (c_1 + \lambda c_2) = 0$. Since $\lambda \ne -1$, the coefficients of $x^2$ and $y^2$ are equal and non-zero, and there is no $xy$ term, so it represents a circle.
2. If $P(x_0, y_0)$ is a point of intersection of $S_1 = 0$ and $S_2 = 0$, then $S_1(x_0, y_0) = 0$ and $S_2(x_0, y_0) = 0$. Substituting into $S_1 + \lambda S_2$ yields $0 + \lambda(0) = 0$, so every circle in the family passes through $P$.

*Why $\lambda \ne -1$?* When $\lambda = -1$, the $x^2$ and $y^2$ terms cancel out, leaving $S_1 - S_2 = 0$, which is the **straight line** (the radical axis / common chord) passing through the intersection points not a circle. Also note that $S_1 + \lambda S_2 = 0$ represents every circle through the intersection *except* $S_2 = 0$ itself (which corresponds to $\lambda \to \infty$).

### Example 1: Circle on the Common Chord as Diameter

If the circle $x^2 + y^2 + 2x + 3y + 1 = 0$ cuts $x^2 + y^2 + 4x + 3y + 2 = 0$ at $A$ and $B$, find the equation of the circle on $AB$ as diameter.

**Idea / Strategy:** The circle on $AB$ as diameter passes through the intersection points $A$ and $B$ of the two given circles, so it belongs to the family $S_1 + \lambda(S_2 - S_1) = 0$. Since $AB$ is a diameter, the centre of the required circle must lie on the line $AB$ (the radical axis $S_1 - S_2 = 0$).

**Solution:**

Let the two circles be:

$$
S_1 \equiv x^2 + y^2 + 2x + 3y + 1 = 0
$$

$$
S_2 \equiv x^2 + y^2 + 4x + 3y + 2 = 0
$$

The line $AB$ is the radical axis $S_2 - S_1 = 0$:

$$
(x^2 + y^2 + 4x + 3y + 2) - (x^2 + y^2 + 2x + 3y + 1) = 0 \implies 2x + 1 = 0
$$

Any circle passing through $A$ and $B$ is given by $S_1 + \lambda(2x + 1) = 0$:

$$
(x^2 + y^2 + 2x + 3y + 1) + \lambda(2x + 1) = 0
$$

Grouping terms in standard form:

$$
x^2 + y^2 + 2(\lambda + 1)x + 3y + (\lambda + 1) = 0
$$

The centre of this circle is $\left(-(\lambda + 1),\; -\frac{3}{2}\right)$.

Since $AB$ (the line $2x + 1 = 0$) is a diameter of the required circle, its centre must lie on $2x + 1 = 0$:

$$
2\big(-(\lambda + 1)\big) + 1 = 0 \implies -2\lambda - 2 + 1 = 0 \implies \lambda = -\frac{1}{2}
$$

Substituting $\lambda = -\frac{1}{2}$ back into the family equation:

$$
x^2 + y^2 + 2\left(-\frac{1}{2} + 1\right)x + 3y + \left(-\frac{1}{2} + 1\right) = 0
$$

$$
x^2 + y^2 + x + 3y + \frac{1}{2} = 0 \implies 2x^2 + 2y^2 + 2x + 6y + 1 = 0
$$

*Check:* The centre is $\left(-\frac{1}{2}, -\frac{3}{2}\right)$, which satisfies $2x + 1 = 0$, and $r^2 = \frac{1}{4} + \frac{9}{4} - \frac{1}{2} = 2 > 0$, confirming it is a real circle.

---

### Example 2: Circle Through Intersection of Two Circles Orthogonal to a Third Circle

Find the equation of the circle which passes through the points of intersection of the circles $x^2 + y^2 - 2x - 6y + 6 = 0$ and $x^2 + y^2 + 2x - 6y + 6 = 0$, and intersects the circle $x^2 + y^2 + 4x + 6y + 4 = 0$ orthogonally.

**Idea / Strategy:** Write the family of circles through the intersection of $S_1 = 0$ and $S_2 = 0$ as $S_1 + \lambda(S_2 - S_1) = 0$, then apply the orthogonality condition $2g_1g_2 + 2f_1f_2 = c_1 + c_2$ with the third circle $S_3 = 0$ to solve for $\lambda$.

**Solution:**

Let:

$$
S_1 \equiv x^2 + y^2 - 2x - 6y + 6 = 0
$$

$$
S_2 \equiv x^2 + y^2 + 2x - 6y + 6 = 0
$$

Subtracting $S_1$ from $S_2$ gives $S_2 - S_1 = 4x$. Thus, the family of circles through their intersection points is:

$$
S_1 + \lambda(S_2 - S_1) = 0
$$

$$
x^2 + y^2 - 2x - 6y + 6 + \lambda(4x) = 0
$$

$$
x^2 + y^2 + (4\lambda - 2)x - 6y + 6 = 0
$$

Comparing with $x^2 + y^2 + 2g_1 x + 2f_1 y + c_1 = 0$:

$$
g_1 = 2\lambda - 1, \qquad f_1 = -3, \qquad c_1 = 6
$$

For the third circle $S_3 \equiv x^2 + y^2 + 4x + 6y + 4 = 0$:

$$
g_2 = 2, \qquad f_2 = 3, \qquad c_2 = 4
$$

Applying the condition for orthogonality, $2g_1 g_2 + 2f_1 f_2 = c_1 + c_2$:

$$
2(2\lambda - 1)(2) + 2(-3)(3) = 6 + 4
$$

$$
4(2\lambda - 1) - 18 = 10 \implies 8\lambda - 22 = 10 \implies 8\lambda = 32 \implies \lambda = 4
$$

Substituting $\lambda = 4$ into the family equation gives:

$$
x^2 + y^2 + 14x - 6y + 6 = 0
$$

*Check:* Radius is $\sqrt{7^2 + (-3)^2 - 6} = \sqrt{52} > 0$, so the circle is real.

---

## Family of Circles (Part-II): Circle-Line, Two-Point & Tangent-Line Families

### 1. Family Through the Intersection of a Circle and a Line

**Intuition:** Just as two circles define a family through their two intersection points, a circle $S = 0$ and a line $L = 0$ (which acts like a "circle of infinite radius") define a family passing through their points of intersection.

**Formula and Proof:**

Let $S \equiv x^2 + y^2 + 2gx + 2fy + c = 0$ be a circle and $L \equiv lx + my + n = 0$ be a line. The family of circles passing through the points of intersection of $S = 0$ and $L = 0$ is:

$$
S + \lambda L = 0
$$

where $\lambda \in \mathbb{R}$ is an arbitrary constant.

*Proof:* Adding $\lambda(lx + my + n)$ to $x^2 + y^2 + 2gx + 2fy + c$ keeps the coefficients of $x^2$ and $y^2$ equal to $1$ and introduces no $xy$ term, so $S + \lambda L = 0$ is always a circle (whenever its radius is real). If $P(x_0, y_0)$ lies on both $S = 0$ and $L = 0$, then $S(x_0, y_0) + \lambda L(x_0, y_0) = 0 + \lambda(0) = 0$.

---

### 2. Family of Circles Passing Through Two Fixed Points $(x_1, y_1)$ and $(x_2, y_2)$

**Intuition:** Given two fixed points $A(x_1, y_1)$ and $B(x_2, y_2)$, we already know one specific circle passing through them: the circle with $AB$ as its diameter. We also know the line $L = 0$ passing through $A$ and $B$. Combining them using $S + \lambda L = 0$ generates *every* circle passing through $A$ and $B$.

**Formula:**

The family of circles passing through $(x_1, y_1)$ and $(x_2, y_2)$ is:

$$
(x - x_1)(x - x_2) + (y - y_1)(y - y_2) + \lambda L = 0
$$

where $L = 0$ is the equation of the line joining $(x_1, y_1)$ and $(x_2, y_2)$, i.e.:

$$
L \equiv (y - y_1)(x_2 - x_1) - (x - x_1)(y_2 - y_1) = 0
$$

### Example 3: Circle Through Two Given Points with a Specified Radius

Find the equation of the circle passing through the points $A(1, 1)$ and $B(0, 3)$ whose radius is $\sqrt{\frac{5}{2}}$.

**Idea / Strategy:** Write the family of circles through $A$ and $B$ using the diameter form plus $\lambda L = 0$, then equate the squared radius $g^2 + f^2 - c$ to $\frac{5}{2}$ to solve for $\lambda$.

**Solution:**

First, find the equation of the line $AB$ passing through $A(1, 1)$ and $B(0, 3)$:

$$
\text{Slope of } AB = \frac{3 - 1}{0 - 1} = -2
$$

$$
y - 3 = -2(x - 0) \implies 2x + y - 3 = 0
$$

Using the diameter form on $A(1, 1)$ and $B(0, 3)$ plus $\lambda L = 0$, the equation of the family of circles is:

$$
(x - 1)(x - 0) + (y - 1)(y - 3) + \lambda(2x + y - 3) = 0
$$

Expanding and collecting terms:

$$
x^2 - x + y^2 - 4y + 3 + 2\lambda x + \lambda y - 3\lambda = 0
$$

$$
x^2 + y^2 + (2\lambda - 1)x + (\lambda - 4)y + (3 - 3\lambda) = 0
$$

Here, $g = \frac{2\lambda - 1}{2}$, $f = \frac{\lambda - 4}{2}$, and $c = 3 - 3\lambda$. Since the radius is $\sqrt{\frac{5}{2}}$, we have $r^2 = g^2 + f^2 - c = \frac{5}{2}$:

$$
\left(\frac{2\lambda - 1}{2}\right)^2 + \left(\frac{\lambda - 4}{2}\right)^2 - (3 - 3\lambda) = \frac{5}{2}
$$

Multiply through by $4$:

$$
(4\lambda^2 - 4\lambda + 1) + (\lambda^2 - 8\lambda + 16) - 12 + 12\lambda = 10
$$

$$
5\lambda^2 + 5 = 10 \implies 5\lambda^2 = 5 \implies \lambda^2 = 1 \implies \lambda = \pm 1
$$

Taking $\lambda = 1$:

$$
x^2 + y^2 + (2(1) - 1)x + (1 - 4)y + (3 - 3(1)) = 0
$$

$$
x^2 + y^2 + x - 3y = 0
$$

*(Note: Taking $\lambda = -1$ gives the symmetric circle $x^2 + y^2 - 3x - 5y + 6 = 0$ on the other side of chord $AB$, which also passes through $(1, 1)$ and $(0, 3)$ with radius $\sqrt{\frac{5}{2}}$.)*

---

### 3. Family of Circles Touching a Line $L = 0$ at a Point $(x_1, y_1)$

**Intuition:** Imagine shrinking a circle that touches the line $L = 0$ at $(x_1, y_1)$ until its radius becomes zero. You get the **point circle** $(x - x_1)^2 + (y - y_1)^2 = 0$, which meets $L = 0$ at $(x_1, y_1)$ with multiplicity $2$ (tangency). Applying $S + \lambda L = 0$ to this point circle produces every circle tangent to $L = 0$ at $(x_1, y_1)$.

**Formula:**

The family of circles touching the line $L = 0$ at the point $(x_1, y_1)$ is:

$$
(x - x_1)^2 + (y - y_1)^2 + \lambda L = 0
$$

where $\lambda \in \mathbb{R}$ ($\lambda \ne 0$ for a non-degenerate circle).

### Example 4: Circle Touching the $x$-Axis at $(3, 0)$ and Passing Through $(1, -2)$

The circle passing through $(1, -2)$ and touching the axis of $x$ at $(3, 0)$ also passes through which of the following points?
(A) $(-5, 2)$ $\quad$ (B) $(2, -5)$ $\quad$ (C) $(5, -2)$ $\quad$ (D) $(-2, 5)$

**Idea / Strategy:** The $x$-axis has equation $L \equiv y = 0$. Write the family of circles touching $y = 0$ at $(3, 0)$ directly as $(x - 3)^2 + y^2 + \lambda y = 0$, and substitute $(1, -2)$ to find $\lambda$.

**Solution:**

Since the circle touches the $x$-axis ($y = 0$) at $(3, 0)$, its equation belongs to the family:

$$
(x - 3)^2 + (y - 0)^2 + \lambda y = 0
$$

It passes through $(1, -2)$, so substitute $x = 1, y = -2$:

$$
(1 - 3)^2 + (-2)^2 + \lambda(-2) = 0
$$

$$
4 + 4 - 2\lambda = 0 \implies 2\lambda = 8 \implies \lambda = 4
$$

Substituting $\lambda = 4$ gives the required circle:

$$
(x - 3)^2 + y^2 + 4y = 0 \implies x^2 + y^2 - 6x + 4y + 9 = 0
$$

Testing the options, for $(5, -2)$:

$$
5^2 + (-2)^2 - 6(5) + 4(-2) + 9 = 25 + 4 - 30 - 8 + 9 = 0
$$

Hence, the circle also passes through $(5, -2)$, so the correct option is **(C)**.

---

## Common Tangents to Two Circles

Consider two circles:

![Two circles with direct and transverse common tangents intersecting at external and internal homothetic centers](assets/circles-homothetic-centers.webp)
*Figure: The direct common tangents intersect at the external homothetic centre and the transverse common tangents intersect at the internal homothetic centre along the line joining the centres.*

$$
(x - x_1)^2 + (y - y_1)^2 = r_1^2 \qquad \text{and} \qquad (x - x_2)^2 + (y - y_2)^2 = r_2^2
$$

with centres $C_1(x_1, y_1)$, $C_2(x_2, y_2)$ and radii $r_1, r_2$ respectively. Let $d = |C_1C_2|$ be the distance between their centres.

A line tangent to both circles is called a **common tangent**. There are two types:
- **Direct Common Tangents (DCT):** Both circles lie on the **same side** of the tangent line. When extended, the two direct common tangents intersect at a point $P$ on the line joining the centres $C_1C_2$, dividing $C_1C_2$ **externally** in the ratio $r_1 : r_2$ (for $r_1 \ne r_2$; if $r_1 = r_2$, they are parallel).
- **Transverse Common Tangents (TCT):** The two circles lie on **opposite sides** of the tangent line. The two transverse common tangents intersect at a point $T$ on the segment $C_1C_2$, dividing $C_1C_2$ **internally** in the ratio $r_1 : r_2$.

Using the section formula, the coordinates of $P$ and $T$ are:

$$
P \equiv \left(\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2},\; \frac{r_1 y_2 - r_2 y_1}{r_1 - r_2}\right) \qquad (r_1 \ne r_2)
$$

$$
T \equiv \left(\frac{r_1 x_2 + r_2 x_1}{r_1 + r_2},\; \frac{r_1 y_2 + r_2 y_1}{r_1 + r_2}\right)
$$

### Five Cases Based on Centre Distance $|C_1C_2|$

```mermaid
flowchart TD
    A["Compare d = |C1C2| with r1 + r2 and |r1 - r2|"] --> B["Case I: d > r1 + r2"]
    A --> C["Case II: d = r1 + r2"]
    A --> D["Case III: |r1 - r2| < d < r1 + r2"]
    A --> E["Case IV: d = |r1 - r2|"]
    A --> F["Case V: d < |r1 - r2|"]
    B --> B1["4 real common tangents: 2 DCT, 2 TCT"]
    C --> C1["3 distinct real: 2 DCT distinct, 2 TCT coincident"]
    D --> D1["2 real common tangents: 2 DCT distinct, 2 TCT imaginary"]
    E --> E1["1 real common tangent: 2 coincident, 2 imaginary"]
    F --> F1["0 real common tangents: all 4 imaginary"]
```

| Case | Condition | Geometric Position | Direct Common Tangents | Transverse Common Tangents | Total Distinct Real Tangents |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Case-I** | $|C_1C_2| > r_1 + r_2$ | Circles are completely outside each other | $2$ real and distinct | $2$ real and distinct | $4$ |
| **Case-II** | $|C_1C_2| = r_1 + r_2$ | Circles touch externally | $2$ real and distinct | $2$ coincident (at point of contact) | $3$ |
| **Case-III** | $|r_1 - r_2| < |C_1C_2| < r_1 + r_2$ | Circles intersect at two distinct points | $2$ real and distinct | $2$ imaginary | $2$ |
| **Case-IV** | $|C_1C_2| = |r_1 - r_2|$ | Circles touch internally | $2$ coincident (at point of contact) | $2$ imaginary | $1$ |
| **Case-V** | $|C_1C_2| < |r_1 - r_2|$ | One circle lies completely inside the other | $2$ imaginary | $2$ imaginary | $0$ |

### Example 5: Condition for Two Circles to Touch Each Other

Prove that the circles $x^2 + y^2 + 2ax + c^2 = 0$ and $x^2 + y^2 + 2by + c^2 = 0$ touch each other if $\frac{1}{a^2} + \frac{1}{b^2} = \frac{1}{c^2}$.

**Idea / Strategy:** Two circles touch each other (either externally or internally) if and only if the distance between their centres equals the sum or difference of their radii: $|C_1C_2| = |r_1 \pm r_2|$.

**Solution:**

For the first circle $x^2 + y^2 + 2ax + c^2 = 0$:

$$
C_1 = (-a, 0), \qquad r_1 = \sqrt{a^2 - c^2}
$$

For the second circle $x^2 + y^2 + 2by + c^2 = 0$:

$$
C_2 = (0, -b), \qquad r_2 = \sqrt{b^2 - c^2}
$$

*(Domain check: For real circles, $a^2 > c^2$ and $b^2 > c^2$.)*

The distance between the centres is:

$$
|C_1C_2| = \sqrt{(-a - 0)^2 + (0 - (-b))^2} = \sqrt{a^2 + b^2}
$$

For the two circles to touch internally or externally, $|C_1C_2| = |r_1 \pm r_2|$:

$$
\sqrt{a^2 + b^2} = \left|\sqrt{a^2 - c^2} \pm \sqrt{b^2 - c^2}\right|
$$

Squaring both sides:

$$
a^2 + b^2 = (a^2 - c^2) + (b^2 - c^2) \pm 2\sqrt{a^2 - c^2}\sqrt{b^2 - c^2}
$$

$$
2c^2 = \pm 2\sqrt{(a^2 - c^2)(b^2 - c^2)}
$$

$$
c^2 = \pm \sqrt{a^2 b^2 - c^2(a^2 + b^2) + c^4}
$$

Squaring again:

$$
c^4 = a^2 b^2 - c^2(a^2 + b^2) + c^4
$$

$$
c^2(a^2 + b^2) = a^2 b^2
$$

Dividing both sides by $a^2 b^2 c^2$ (for $a, b, c \ne 0$):

$$
\frac{1}{a^2} + \frac{1}{b^2} = \frac{1}{c^2}
$$

---

### Example 6: External Touching Condition for a Variable Circle

Let $C$ be the circle with centre at $(1, 1)$ and radius $1$. If $T$ is the circle centred at $(0, y)$, passing through the origin and touching the circle $C$ externally, then find the radius of $T$.

**Idea / Strategy:** Since $T$ is centred at $(0, y)$ and passes through the origin $(0, 0)$, its radius is $r_2 = |y|$. Apply the external tangency condition $|C_1C_2| = r_1 + r_2$.

**Solution:**

For circle $C$: centre $C_1 = (1, 1)$ and radius $r_1 = 1$.

For circle $T$: centre $C_2 = (0, y)$ and it passes through $(0, 0)$, so its radius is $r_2 = \sqrt{(0 - 0)^2 + (y - 0)^2} = |y|$.

Since $T$ touches $C$ externally (Case-II):

$$|C_1C_2| = r_1 + r_2$$

$$\sqrt{(1 - 0)^2 + (1 - y)^2} = 1 + |y|$$

Taking $y > 0$ (as $C$ lies in the first quadrant, $y < 0$ would give $1 + (1-y)^2 > (1-y)^2$ vs $(1+|y|)^2$: let's check both! If $y > 0$, $|y| = y$):

$$1 + (1 - y)^2 = (1 + y)^2$$

$$1 + 1 - 2y + y^2 = 1 + 2y + y^2$$

$$2 - 2y = 1 + 2y \implies 4y = 1 \implies y = \frac{1}{4}$$

*(Check for $y < 0$: $|y| = -y$, so $1 + (1 - y)^2 = (1 - y)^2 \implies 1 = 0$, impossible.)*

Therefore, the radius of $T$ is $r_2 = \frac{1}{4}$.

---

### Example 7: Finding a Common Tangent Using the External Division Point

Find a direct common tangent of the two circles $x^2 + y^2 = 4$ and $(x - 3)^2 + y^2 = 1$.

**Idea / Strategy:** Find the point $P$ where the direct common tangents meet by dividing $C_1C_2$ externally in the ratio $r_1 : r_2$. Any tangent from $P$ to the first circle is also tangent to the second circle.

**Solution:**

Here, $C_1(0, 0)$ with $r_1 = 2$, and $C_2(3, 0)$ with $r_2 = 1$.

Notice $|C_1C_2| = 3 = r_1 + r_2$, so the circles touch externally (Case-II) and have $2$ distinct direct common tangents.

The intersection point $P(h, k)$ of the direct common tangents divides $C_1C_2$ externally in the ratio $2 : 1$:

$$h = \frac{2(3) - 1(0)}{2 - 1} = 6, \qquad k = \frac{2(0) - 1(0)}{2 - 1} = 0$$

So $P \equiv (6, 0)$. The equation of any line through $(6, 0)$ with slope $m$ is:

$$y - 0 = m(x - 6) \implies mx - y - 6m = 0$$

For this line to be tangent to $x^2 + y^2 = 4$, the perpendicular distance from $C_1(0, 0)$ must equal $r_1 = 2$:

$$\frac{|m(0) - 0 - 6m|}{\sqrt{m^2 + 1}} = 2 \implies \frac{|6m|}{\sqrt{m^2 + 1}} = 2$$

Squaring both sides:

$$36m^2 = 4(m^2 + 1) \implies 32m^2 = 4 \implies m^2 = \frac{1}{8} \implies m = \pm \frac{1}{2\sqrt{2}}$$

Taking $m = -\frac{1}{2\sqrt{2}}$ gives:

$$y = -\frac{1}{2\sqrt{2}}(x - 6) \implies x + 2\sqrt{2}y = 6$$

And taking $m = \frac{1}{2\sqrt{2}}$ gives the second direct common tangent $x - 2\sqrt{2}y = 6$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Concentric circles | $x^2 + y^2 + 2gx + 2fy + \lambda = 0$ | Real circle if $\lambda < g^2 + f^2$ |
| Family through intersection of two circles | $S_1 + \lambda S_2 = 0$ or $S_1 + \lambda(S_1 - S_2) = 0$ | $\lambda \ne -1$; $S_1, S_2$ in standard form |
| Family through intersection of circle and line | $S + \lambda L = 0$ | $\lambda \in \mathbb{R}$, $r > 0$ |
| Family through two points $(x_1, y_1), (x_2, y_2)$ | $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) + \lambda L = 0$ | $L = 0$ is the line through the two points |
| Family touching line $L = 0$ at $(x_1, y_1)$ | $(x - x_1)^2 + (y - y_1)^2 + \lambda L = 0$ | $\lambda \ne 0$ |
| Intersection of direct common tangents ($P$) | $\left(\frac{r_1 x_2 - r_2 x_1}{r_1 - r_2},\; \frac{r_1 y_2 - r_2 y_1}{r_1 - r_2}\right)$ | External division of $C_1C_2$ in $r_1 : r_2$ ($r_1 \ne r_2$) |
| Intersection of transverse common tangents ($T$) | $\left(\frac{r_1 x_2 + r_2 x_1}{r_1 + r_2},\; \frac{r_1 y_2 + r_2 y_1}{r_1 + r_2}\right)$ | Internal division of $C_1C_2$ in $r_1 : r_2$ |
| Number of real common tangents | $4$ (Case I), $3$ (Case II), $2$ (Case III), $1$ (Case IV), $0$ (Case V) | Compare $|C_1C_2|$ with $r_1 + r_2$ and $|r_1 - r_2|$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to normalize $x^2$ and $y^2$ coefficients before writing $S_1 - S_2 = 0$:**
   - **Wrong:** Subtracting $2x^2 + 2y^2 + 4x - 2 = 0$ directly from $x^2 + y^2 + 3x + y = 0$ to get the radical axis.
   - **Right:** Divide the first equation by $2$ so that both $S_1 = 0$ and $S_2 = 0$ have leading coefficients $1$ for $x^2$ and $y^2$, and *then* compute $S_1 - S_2 = 0$.

2. **Swapping $x_1$ and $x_2$ in the external/internal division formulas for $P$ and $T$:**
   - **Wrong:** Writing $P \equiv \left(\frac{r_1 x_1 - r_2 x_2}{r_1 - r_2},\; \frac{r_1 y_1 - r_2 y_2}{r_1 - r_2}\right)$.
   - **Right:** Since $\frac{C_1 P}{C_2 P} = \frac{r_1}{r_2}$, $r_1$ multiplies the coordinates of $C_2(x_2, y_2)$ and $r_2$ multiplies the coordinates of $C_1(x_1, y_1)$.

3. **Counting coincident tangents as two distinct tangents in Case-II and Case-IV:**
   - **Wrong:** Saying two externally touching circles have $4$ distinct real common tangents.
   - **Right:** In Case-II ($|C_1C_2| = r_1 + r_2$), the two transverse common tangents coincide into a single line at the point of contact, leaving **$3$ distinct real common tangents** (and in Case-IV, only **$1$**).

---

## Quick Check (Try It Yourself)

**1.** Find the equation of the circle passing through the origin $(0, 0)$ and the points of intersection of $x^2 + y^2 - 4x - 2y + 4 = 0$ and $x^2 + y^2 - 2x - 4y + 2 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Let $S_1 \equiv x^2 + y^2 - 4x - 2y + 4 = 0$ and $S_2 \equiv x^2 + y^2 - 2x - 4y + 2 = 0$.

The family of circles through their intersection is $S_1 + \lambda S_2 = 0$ ($\lambda \ne -1$):

$$(x^2 + y^2 - 4x - 2y + 4) + \lambda(x^2 + y^2 - 2x - 4y + 2) = 0$$

Since it passes through $(0, 0)$:

$$4 + 2\lambda = 0 \implies \lambda = -2$$

Substituting $\lambda = -2$:

$$(x^2 + y^2 - 4x - 2y + 4) - 2(x^2 + y^2 - 2x - 4y + 2) = 0$$

$$-x^2 - y^2 + 6y = 0 \implies x^2 + y^2 - 6y = 0$$

</details>

**2.** Find the equation of the circle touching the line $3x + 4y - 7 = 0$ at $(1, 1)$ and passing through $(2, 2)$.

<details>
<summary>Show Answer & Explanation</summary>

The family of circles touching $L \equiv 3x + 4y - 7 = 0$ at $(1, 1)$ is:

$$(x - 1)^2 + (y - 1)^2 + \lambda(3x + 4y - 7) = 0$$

Since it passes through $(2, 2)$:

$$(2 - 1)^2 + (2 - 1)^2 + \lambda(6 + 8 - 7) = 0 \implies 2 + 7\lambda = 0 \implies \lambda = -\frac{2}{7}$$

Substituting $\lambda = -\frac{2}{7}$ and multiplying by $7$:

$$7(x^2 - 2x + 1 + y^2 - 2y + 1) - 2(3x + 4y - 7) = 0$$

$$7x^2 + 7y^2 - 20x - 22y + 28 = 0$$

</details>

**3.** How many distinct real common tangents do the circles $x^2 + y^2 = 4$ and $x^2 + y^2 - 6x - 8y + 16 = 0$ have?

<details>
<summary>Show Answer & Explanation</summary>

For the first circle: $C_1 = (0, 0)$, $r_1 = 2$.

For the second circle: $C_2 = (3, 4)$, $r_2 = \sqrt{3^2 + 4^2 - 16} = 3$.

Distance between centres:

$$|C_1C_2| = \sqrt{3^2 + 4^2} = 5$$

Since $|C_1C_2| = 5 = r_1 + r_2 = 2 + 3$, this is **Case-II** (the circles touch externally). Therefore, there are **$3$ distinct real common tangents** ($2$ distinct direct common tangents and $2$ coincident transverse common tangents).

</details>

