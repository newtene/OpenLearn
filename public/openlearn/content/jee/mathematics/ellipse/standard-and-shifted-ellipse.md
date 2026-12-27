## Introduction

An ellipse is one of the most important curves in coordinate geometry and physics from planetary orbits around the Sun to whispering galleries and optical reflectors. In JEE Mathematics, the ellipse is a staple of the Conic Sections unit, and nearly every problem tests how quickly you can read or reconstruct its geometry from its algebraic equation.

Think of an ellipse as a **stretched or squashed circle**. A circle has one centre and one radius in every direction. When you stretch a circle horizontally or vertically, the single centre splits into two **foci**, the constant radius splits into two **semi-axes** (a longer one and a shorter one), and the curve is governed by a single measure of "stretchedness" called **eccentricity** ($e$).

Before diving in, make sure you are comfortable with:
- The distance formula between two points and the perpendicular distance from a point to a line.
- Completing the square for quadratic expressions in $x$ and $y$.
- The definition of a conic section: $SP = e \cdot PM$, where $0 < e < 1$ for an ellipse.

---

## Standard Equation of an Ellipse ($a > b$)

![Diagram showing an ellipse with centre, focus, point on curve, and vertical directrix](assets/ellipse-directrix.webp)
*Figure: Geometric definition of an ellipse via its focus and directrix, illustrating the constant eccentricity ratio.*

### Derivation from Focus and Directrix

By definition, an ellipse is the locus of a point $P(x, y)$ whose distance from a fixed point (the **focus** $S$) bears a constant ratio $e$ ($0 < e < 1$, called the **eccentricity**) to its perpendicular distance from a fixed line (the **directrix**):

$$
SP = e \cdot PM
$$

To obtain the simplest possible equation, place the **centre** at the origin $C(0, 0)$ and align the **principal axes** along the coordinate axes. Let the focus be $S(ae, 0)$ and the corresponding directrix be the vertical line $x = \frac{a}{e}$ (where $a > 0$ and $0 < e < 1$).

For any point $P(x, y)$ on the ellipse:
- Distance to the focus: $SP = \sqrt{(x - ae)^2 + y^2}$
- Perpendicular distance to the directrix $x - \frac{a}{e} = 0$: $PM = \left|x - \frac{a}{e}\right|$

Applying $SP^2 = e^2 PM^2$:

$$
(x - ae)^2 + y^2 = e^2 \left(x - \frac{a}{e}\right)^2 = (ex - a)^2
$$

Expanding both sides:

$$
x^2 - 2aex + a^2e^2 + y^2 = e^2x^2 - 2aex + a^2
$$

Cancelling $-2aex$ and grouping $x^2$ and $y^2$ terms:

$$
x^2(1 - e^2) + y^2 = a^2(1 - e^2)
$$

Dividing both sides by $a^2(1 - e^2)$:

$$
\frac{x^2}{a^2} + \frac{y^2}{a^2(1 - e^2)} = 1
$$

Since $0 < e < 1$, the quantity $a^2(1 - e^2)$ is strictly positive and less than $a^2$. Define $b > 0$ by:

$$
b^2 = a^2(1 - e^2) \implies a^2 - b^2 = a^2e^2
$$

Substituting $b^2$ gives the **standard equation of a horizontal ellipse**:

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \quad (a > b)
$$

Because of symmetry about both the $x$-axis and the $y$-axis, the ellipse automatically has a **second focus** $S'(-ae, 0)$ and a **second directrix** $x = -\frac{a}{e}$.

### Key Terminology and Geometric Elements

For the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$:

![Diagram of an ellipse labelling the semi-major axis a and semi-minor axis b](assets/ellipse-axes.webp)
*Figure: Semi-major axis (a) and semi-minor axis (b) of a standard horizontal ellipse.*

- **Centre:** The point that bisects every chord of the conic passing through it. Here, the origin $C(0, 0)$ is the centre.
- **Vertices:** The points where the ellipse intersects the major axis: $A(a, 0)$ and $A'(-a, 0)$.
- **Major Axis:** The line segment $A'A$ containing the foci $S'$ and $S$, of length $2a$ ($a > b$). The intersection of the major axis with the directrices gives the **feet of the directrices** at $\left(\pm \frac{a}{e}, 0\right)$.
- **Minor Axis:** The $y$-axis intersects the ellipse at $B(0, b)$ and $B'(0, -b)$. The line segment $B'B$ of length $2b$ ($b < a$) is the minor axis.
- **Principal Axes:** The major axis and minor axis together are called the principal axes.
- **Foci:** $S(ae, 0)$ and $S'(-ae, 0)$. The distance between the two foci is $2ae$.
- **Directrices:** $x = \frac{a}{e}$ and $x = -\frac{a}{e}$.
- **Diameter:** Any chord of the ellipse passing through the centre $C(0, 0)$.
- **Focal Chord:** Any chord passing through a focus ($S$ or $S'$).
- **Double Ordinate:** Any chord perpendicular to the major axis.
- **Latus Rectum ($LL'$):** A focal chord perpendicular to the major axis.
  - Its equations are $x = \pm ae$.
  - Substituting $x = ae$ into $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ gives:

$$
\frac{a^2e^2}{a^2} + \frac{y^2}{b^2} = 1 \implies \frac{y^2}{b^2} = 1 - e^2 = \frac{b^2}{a^2} \implies y = \pm \frac{b^2}{a}
$$

  - Therefore, the **length of the latus rectum** is:

$$
LL' = \frac{2b^2}{a} = \frac{(\text{minor axis})^2}{\text{major axis}} = 2a(1 - e^2)
$$

### Example 1: Eccentricity from Latus Rectum and Semi-Minor Axis

Find the eccentricity of the standard ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) if the length of its latus rectum is equal to its semi-minor axis.

**Idea / Strategy:** Translate the geometric condition directly into an algebraic equation relating $a$ and $b$, then use $b^2 = a^2(1 - e^2)$ to eliminate $a$ and $b$.

**Step 1:** Write the given condition.
Length of latus rectum $= \frac{2b^2}{a}$ and semi-minor axis $= b$.

$$
\frac{2b^2}{a} = b
$$

**Step 2:** Simplify the relation (note $b > 0$, so we can divide by $b$).

$$
\frac{2b}{a} = 1 \implies 2b = a \implies 4b^2 = a^2
$$

**Step 3:** Substitute $b^2 = a^2(1 - e^2)$.

$$
4a^2(1 - e^2) = a^2
$$

Since $a > 0$, divide both sides by $a^2$:

$$
4(1 - e^2) = 1 \implies 1 - e^2 = \frac{1}{4} \implies e^2 = \frac{3}{4}
$$

**Step 4:** Take the positive square root (since $0 < e < 1$ for an ellipse).

$$
e = \frac{\sqrt{3}}{2}
$$

### Example 2: Finding All Parameters of a Standard Ellipse

Find the lengths of the major and minor axes, eccentricity, coordinates of the foci, equations of the directrices, and length of the latus rectum of the ellipse $9x^2 + 25y^2 = 225$.

**Idea / Strategy:** Rewrite the equation in standard form $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ by dividing by the constant term, then compare $a$ and $b$.

**Step 1:** Convert to standard form.

$$
\frac{9x^2}{225} + \frac{25y^2}{225} = 1 \implies \frac{x^2}{25} + \frac{y^2}{9} = 1
$$

Here $a^2 = 25 \implies a = 5$, and $b^2 = 9 \implies b = 3$. Since $a > b$, the major axis lies along the $x$-axis.

**Step 2:** Find the axes lengths.
- Major axis $= 2a = 10$
- Minor axis $= 2b = 6$

**Step 3:** Compute eccentricity $e$.

$$
b^2 = a^2(1 - e^2) \implies 9 = 25(1 - e^2) \implies 1 - e^2 = \frac{9}{25} \implies e^2 = \frac{16}{25} \implies e = \frac{4}{5}
$$

**Step 4:** Compute foci, directrices, and latus rectum.
- $ae = 5 \times \frac{4}{5} = 4$, so the **foci** are $(4, 0)$ and $(-4, 0)$.
- $\frac{a}{e} = \frac{5}{4/5} = \frac{25}{4}$, so the **directrices** are $x = \pm \frac{25}{4}$.
- **Length of latus rectum:** $\frac{2b^2}{a} = \frac{2(9)}{5} = \frac{18}{5}$, with equations $x = \pm 4$.

---

## Vertical Ellipse ($a < b$)

What happens when the denominator under $y^2$ is larger than the denominator under $x^2$? That is, we still write the equation as:

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \quad \text{but with } a < b
$$

Now the ellipse is stretched **vertically** along the $y$-axis rather than horizontally along the $x$-axis. Everything swaps roles between $x$ and $y$ (and between $a$ and $b$):

- **Semi-major axis** is $b$ (along the $y$-axis); **major axis** length is $2b$.
- **Semi-minor axis** is $a$ (along the $x$-axis); **minor axis** length is $2a$.
- **Eccentricity relation:** $a^2 = b^2(1 - e^2) \implies b^2 - a^2 = b^2e^2$.
- **Foci:** $F_1(0, be)$ and $F_2(0, -be)$.
- **Vertices:** $(0, \pm b)$ (and co-vertices at $(\pm a, 0)$).
- **Directrices:** $y = \pm \frac{b}{e}$.
- **Latus Rectum:** Length is $\frac{2a^2}{b} = 2b(1 - e^2)$, and equations are $y = \pm be$.

| Property | Horizontal Ellipse ($a > b$) | Vertical Ellipse ($a < b$) |
| :--- | :--- | :--- |
| Standard Equation | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ |
| Major Axis | Along $x$-axis, length $2a$ | Along $y$-axis, length $2b$ |
| Minor Axis | Along $y$-axis, length $2b$ | Along $x$-axis, length $2a$ |
| Eccentricity Formula | $b^2 = a^2(1 - e^2)$ | $a^2 = b^2(1 - e^2)$ |
| Foci | $(\pm ae, 0)$ | $(0, \pm be)$ |
| Vertices | $(\pm a, 0)$ | $(0, \pm b)$ |
| Directrices | $x = \pm \frac{a}{e}$ | $y = \pm \frac{b}{e}$ |
| Latus Rectum Length | $\frac{2b^2}{a} = 2a(1 - e^2)$ | $\frac{2a^2}{b} = 2b(1 - e^2)$ |
| Latus Rectum Equations | $x = \pm ae$ | $y = \pm be$ |

### Example 3: Parameters of a Vertical Ellipse

Find the eccentricity, foci, vertices, directrices, and length of the latus rectum of the ellipse $\frac{x^2}{16} + \frac{y^2}{25} = 1$.

**Idea / Strategy:** Identify $a^2$ and $b^2$, notice that $a < b$, and apply the vertical ellipse formulas.

**Step 1:** Identify $a$ and $b$.
Here $a^2 = 16 \implies a = 4$, and $b^2 = 25 \implies b = 5$. Since $a < b$, the major axis is along the $y$-axis.

**Step 2:** Find eccentricity $e$.

$$
a^2 = b^2(1 - e^2) \implies 16 = 25(1 - e^2) \implies 1 - e^2 = \frac{16}{25} \implies e^2 = \frac{9}{25} \implies e = \frac{3}{5}
$$

**Step 3:** Find foci, vertices, directrices, and latus rectum.
- $be = 5 \times \frac{3}{5} = 3$, so the **foci** are $(0, 3)$ and $(0, -3)$.
- **Vertices:** $(0, \pm 5)$.
- **Directrices:** $y = \pm \frac{b}{e} = \pm \frac{5}{3/5} = \pm \frac{25}{3}$.
- **Latus rectum length:** $\frac{2a^2}{b} = \frac{2(16)}{5} = \frac{32}{5}$, with equations $y = \pm 3$.

### Example 4 (JEE Level): Standard Ellipse with Minor Axis Equal to Distance Between Foci

Find the equation of the standard ellipse with respect to the coordinate axes whose minor axis is equal to the distance between its foci and whose latus rectum is $10$.

**Idea / Strategy:** Notice that "standard ellipse with respect to the coordinate axes" does NOT specify whether the major axis is along the $x$-axis ($a > b$) or the $y$-axis ($a < b$). We must solve **both cases**!

**Case 1: Horizontal Ellipse ($a > b$)**

**Step 1:** Express the given conditions in terms of $a, b, e$.
- Minor axis $=$ distance between foci:

$$
2b = 2ae \implies b = ae
$$

- Latus rectum $= 10$:

$$
\frac{2b^2}{a} = 10 \implies b^2 = 5a
$$

**Step 2:** Use $b^2 = a^2 - a^2e^2$ and substitute $ae = b$:

$$
b^2 = a^2 - b^2 \implies 2b^2 = a^2
$$

**Step 3:** Substitute $b^2 = 5a$ into $a^2 = 2b^2$:

$$
a^2 = 2(5a) = 10a
$$

Since $a > 0$, we get $a = 10$, so $a^2 = 100$ and $b^2 = 5(10) = 50$.

**Step 4:** Write the equation:

$$
\frac{x^2}{100} + \frac{y^2}{50} = 1 \implies x^2 + 2y^2 = 100
$$

**Case 2: Vertical Ellipse ($a < b$)**

**Step 1:** By symmetry, swap $a$ and $b$:
- Minor axis $= 2a$ and distance between foci $= 2be \implies a = be$.
- Latus rectum $= \frac{2a^2}{b} = 10 \implies a^2 = 5b$.
- Using $a^2 = b^2 - b^2e^2 = b^2 - a^2 \implies b^2 = 2a^2$.

**Step 2:** Substitute $a^2 = 5b$:

$$
b^2 = 10b \implies b = 10 \quad (b > 0)
$$

Thus $b^2 = 100$ and $a^2 = 50$.

**Step 3:** Write the equation:

$$
\frac{x^2}{50} + \frac{y^2}{100} = 1 \implies 2x^2 + y^2 = 100
$$

Hence, **both** $x^2 + 2y^2 = 100$ and $2x^2 + y^2 = 100$ satisfy the conditions.

---

## Shifted Ellipse (Axes Parallel to Coordinate Axes)

If an ellipse has its axes parallel to the coordinate axes, but its centre is **translated (shifted)** from $(0, 0)$ to $(h, k)$, we simply replace $x$ by $X = x - h$ and $y$ by $Y = y - k$:

![Shifted ellipse centred at (h, k) with semi-major axis a, semi-minor axis b, and foci F1 and F2](assets/shifted-ellipse.webp)
*Figure: A shifted ellipse centred at (h, k) with axes parallel to the coordinate axes and foci at distance c = ae from the centre.*

$$
\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1
$$

Because shifting only translates the curve without rotating or resizing it, **all lengths** (major axis, minor axis, latus rectum) and the **eccentricity** $e$ remain unchanged. Only the **coordinates** of the centre, foci, vertices, and the **equations** of the axes and directrices shift by $(+h, +k)$.

### Case A: Shifted Horizontal Ellipse ($a > b$)

- **Centre:** $C(h, k)$
- **Major axis:** Along $y = k$, length $2a$
- **Minor axis:** Along $x = h$, length $2b$
- **Eccentricity:** $b^2 = a^2(1 - e^2)$
- **Foci:** $F_1(h + ae, k)$ and $F_2(h - ae, k)$
- **Vertices:** $(h \pm a, k)$
- **Directrices:** $x = h \pm \frac{a}{e}$
- **Latus Rectum:** Length $\frac{2b^2}{a}$, equations $x = h \pm ae$

### Case B: Shifted Vertical Ellipse ($a < b$)

- **Centre:** $C(h, k)$
- **Major axis:** Along $x = h$, length $2b$
- **Minor axis:** Along $y = k$, length $2a$
- **Eccentricity:** $a^2 = b^2(1 - e^2)$
- **Foci:** $F_1(h, k + be)$ and $F_2(h, k - be)$
- **Vertices:** $(h, k \pm b)$
- **Directrices:** $y = k \pm \frac{b}{e}$
- **Latus Rectum:** Length $\frac{2a^2}{b}$, equations $y = k \pm be$

### Example 5: Analysing a Shifted Horizontal Ellipse

Find the centre, equations and lengths of the major and minor axes, eccentricity, length of the latus rectum, and coordinates of the foci of the ellipse $\frac{(x - 2)^2}{25} + \frac{(y - 4)^2}{16} = 1$.

**Idea / Strategy:** Substitute $X = x - 2$ and $Y = y - 4$ to reduce the equation to standard form $\frac{X^2}{5^2} + \frac{Y^2}{4^2} = 1$, compute all elements in $(X, Y)$, and shift back to $(x, y)$.

**Step 1:** Shift the origin to $(2, 4)$ by setting $X = x - 2$ and $Y = y - 4$:

$$
\frac{X^2}{5^2} + \frac{Y^2}{4^2} = 1
$$

Here $a = 5$ and $b = 4$ ($a > b$).

**Step 2:** Find the centre and axes.
- **Centre:** $X = 0, Y = 0 \implies x = 2, y = 4$, so $C \equiv (2, 4)$.
- **Major axis:** $Y = 0 \implies y = 4$; length $2a = 10$.
- **Minor axis:** $X = 0 \implies x = 2$; length $2b = 8$.

**Step 3:** Find eccentricity and latus rectum.

$$
e = \sqrt{\frac{a^2 - b^2}{a^2}} = \sqrt{\frac{25 - 16}{25}} = \frac{3}{5}
$$

$$
\text{Length of latus rectum} = \frac{2b^2}{a} = \frac{2 \times 16}{5} = \frac{32}{5}
$$

**Step 4:** Find the foci.
In $(X, Y)$ coordinates, foci are $(\pm ae, 0) = (\pm 3, 0)$.
- $S \equiv (X = 3, Y = 0) \implies (x - 2 = 3, y - 4 = 0) \implies S \equiv (5, 4)$
- $S' \equiv (X = -3, Y = 0) \implies (x - 2 = -3, y - 4 = 0) \implies S' \equiv (-1, 4)$

### Example 6 (JEE Level): Shifted Vertical Ellipse from Expanded Form

Find the centre, eccentricity, foci, directrices, and length of the latus rectum of the ellipse $9(x - 2)^2 + 4(y + 1)^2 = 36$.

**Idea / Strategy:** Divide by $36$ to put the equation in shifted standard form, check whether $a > b$ or $a < b$, and apply the shifted vertical ellipse formulas.

**Step 1:** Divide both sides by $36$:

$$
\frac{(x - 2)^2}{4} + \frac{(y + 1)^2}{9} = 1
$$

Here $h = 2, k = -1$, $a^2 = 4 \implies a = 2$, and $b^2 = 9 \implies b = 3$. Since $a < b$, this is a **shifted vertical ellipse**.

**Step 2:** Find the centre and axes.
- **Centre:** $(2, -1)$
- **Major axis:** $x = 2$ (length $2b = 6$)
- **Minor axis:** $y = -1$ (length $2a = 4$)

**Step 3:** Find eccentricity $e$.

$$
a^2 = b^2(1 - e^2) \implies 4 = 9(1 - e^2) \implies 1 - e^2 = \frac{4}{9} \implies e^2 = \frac{5}{9} \implies e = \frac{\sqrt{5}}{3}
$$

**Step 4:** Find foci, directrices, and latus rectum.
- $be = 3 \times \frac{\sqrt{5}}{3} = \sqrt{5}$, so the **foci** are $(2, -1 + \sqrt{5})$ and $(2, -1 - \sqrt{5})$.
- $\frac{b}{e} = \frac{3}{\sqrt{5}/3} = \frac{9}{\sqrt{5}}$, so the **directrices** are $y = -1 \pm \frac{9}{\sqrt{5}}$.
- **Latus rectum length:** $\frac{2a^2}{b} = \frac{2(4)}{3} = \frac{8}{3}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Standard horizontal ellipse | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ | $a > b > 0$, centre $(0, 0)$ |
| Horizontal eccentricity | $b^2 = a^2(1 - e^2)$ | $0 < e < 1$, $a > b$ |
| Horizontal foci & directrices | $(\pm ae, 0)$ and $x = \pm \frac{a}{e}$ | $a > b$ |
| Horizontal latus rectum | $\frac{2b^2}{a} = 2a(1 - e^2)$, $x = \pm ae$ | $a > b$ |
| Standard vertical ellipse | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ | $0 < a < b$, centre $(0, 0)$ |
| Vertical eccentricity | $a^2 = b^2(1 - e^2)$ | $0 < e < 1$, $a < b$ |
| Vertical foci & directrices | $(0, \pm be)$ and $y = \pm \frac{b}{e}$ | $a < b$ |
| Vertical latus rectum | $\frac{2a^2}{b} = 2b(1 - e^2)$, $y = \pm be$ | $a < b$ |
| Shifted ellipse | $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$ | Centre $(h, k)$, axes parallel to coordinate axes |
| Shifted horizontal foci & directrices | $(h \pm ae, k)$ and $x = h \pm \frac{a}{e}$ | $a > b$ |
| Shifted vertical foci & directrices | $(h, k \pm be)$ and $y = k \pm \frac{b}{e}$ | $a < b$ |

---

## Common Mistakes and JEE Traps

1. **Assuming $a$ is always the semi-major axis:**
   - **Wrong:** Using $b^2 = a^2(1 - e^2)$ and foci $(\pm ae, 0)$ for $\frac{x^2}{9} + \frac{y^2}{25} = 1$ just because $a^2 = 9$ is under $x^2$.
   - **Right:** Always compare the two denominators first! Since $9 < 25$, $a < b$, so the major axis is along the $y$-axis: $a^2 = b^2(1 - e^2)$, foci are $(0, \pm be)$, and latus rectum is $\frac{2a^2}{b}$.

2. **Forgetting the vertical case when the orientation is not fixed:**
   - **Wrong:** Giving only $x^2 + 2y^2 = 100$ when asked for a "standard ellipse with respect to coordinate axes" (as in Example 4).
   - **Right:** Unless the problem states "major axis along the $x$-axis" or "$a > b$", check both $a > b$ and $a < b$ JEE Advanced multiple-correct questions frequently include both!

3. **Confusing the signs in shifted centre $(h, k)$:**
   - **Wrong:** Reading the centre of $\frac{(x + 3)^2}{16} + \frac{(y - 1)^2}{9} = 1$ as $(3, -1)$.
   - **Right:** Compare with $\frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} = 1$, or simply set $x + 3 = 0$ and $y - 1 = 0$ to get the centre $(-3, 1)$.

---

## Quick Check (Try It Yourself)

1. Find the eccentricity and length of the latus rectum of the ellipse $4x^2 + 9y^2 = 36$.

<details>
<summary>Show Answer & Explanation</summary>

Divide by $36$ to get the standard form:

$$\frac{x^2}{9} + \frac{y^2}{4} = 1$$

Here $a^2 = 9 \implies a = 3$ and $b^2 = 4 \implies b = 2$ ($a > b$).
- Eccentricity:

$$e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{4}{9}} = \frac{\sqrt{5}}{3}$$

- Length of latus rectum:

$$\frac{2b^2}{a} = \frac{2(4)}{3} = \frac{8}{3}$$

</details>

2. Find the foci and equations of the directrices of the ellipse $25x^2 + 9y^2 = 225$.

<details>
<summary>Show Answer & Explanation</summary>

Divide by $225$:

$$\frac{x^2}{9} + \frac{y^2}{25} = 1$$

Here $a = 3$ and $b = 5$, so $a < b$ (vertical ellipse).
- Eccentricity:

$$e = \sqrt{1 - \frac{a^2}{b^2}} = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$$

- Foci: $(0, \pm be) = (0, \pm 4)$.
- Directrices: $y = \pm \frac{b}{e} = \pm \frac{5}{4/5} = \pm \frac{25}{4}$.

</details>

3. Find the centre and foci of the shifted ellipse $4(x + 1)^2 + 9(y - 2)^2 = 36$.

<details>
<summary>Show Answer & Explanation</summary>

Divide by $36$:

$$\frac{(x + 1)^2}{9} + \frac{(y - 2)^2}{4} = 1$$

Here $h = -1, k = 2$, $a = 3$, and $b = 2$ ($a > b$, horizontal shifted ellipse).
- Centre: $(-1, 2)$.
- Eccentricity: $e = \sqrt{1 - \frac{4}{9}} = \frac{\sqrt{5}}{3}$, so $ae = 3 \cdot \frac{\sqrt{5}}{3} = \sqrt{5}$.
- Foci: $(h \pm ae, k) = (-1 \pm \sqrt{5}, 2)$.

</details>

