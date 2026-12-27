# General Equation and Standard Hyperbolas

## Introduction

Why do cooling towers at power plants, the shockwave of a supersonic jet, and the path of a comet swinging past the sun at escape speed all share the same curve? Each of these traces a **hyperbola**   an open, two-branched conic section formed when a plane slices both halves of a double cone. Unlike a circle or an ellipse, which close back on themselves, a hyperbola shoots outward toward infinity along two symmetric branches.

In coordinate geometry, you can think of a hyperbola as an ellipse whose "stretching factor" (eccentricity) has crossed $1$. That single change flips a plus sign into a minus sign in the standard equation and transforms the geometry from a closed loop into two mirror-image arcs.

**Prerequisites:** Before starting, you should be comfortable with:
- The distance formula between two points and the perpendicular distance from a point to a line.
- Basic coordinate geometry of straight lines and circles.
- The idea of eccentricity $e$ from the parabola ($e = 1$) and ellipse ($0 < e < 1$).

---

## Focus-Directrix Definition and General Equation

Just like a parabola or an ellipse, a hyperbola is defined by a fixed point called the **focus** $S$, a fixed straight line called the **directrix**, and a constant ratio called the **eccentricity** $e$.

![Diagram showing a hyperbola with its focus F and directrix passing through D](assets/hyperbola-focus-directrix.webp)
*Figure: Geometric relationship between a hyperbola, its focus, and its directrix.*

Let $S(\alpha, \beta)$ be the focus and $\ell x + my + n = 0$ be the equation of the directrix. If $P(x, y)$ is any point on the hyperbola and $PM$ is the perpendicular dropped from $P$ onto the directrix, then by definition:

$$
\frac{PS}{PM} = e \implies SP = e \cdot PM
$$

For a hyperbola, the eccentricity satisfies $e > 1$, meaning the point $P$ is always farther from the focus than from the directrix.

### Derivation of the General Second-Degree Equation

**Step 1:** Write the squared distance $SP^2$ from $P(x, y)$ to $S(\alpha, \beta)$:

$$
SP^2 = (x - \alpha)^2 + (y - \beta)^2
$$

**Step 2:** Write the squared perpendicular distance $PM^2$ from $P(x, y)$ to the line $\ell x + my + n = 0$:

$$
PM^2 = \frac{(\ell x + my + n)^2}{\ell^2 + m^2}
$$

**Step 3:** Substitute into $SP^2 = e^2 \cdot PM^2$ and clear the denominator:

$$
(x - \alpha)^2 + (y - \beta)^2 = e^2 \frac{(\ell x + my + n)^2}{\ell^2 + m^2}
$$

$$
(\ell^2 + m^2)\left\{(x - \alpha)^2 + (y - \beta)^2\right\} = e^2(\ell x + my + n)^2
$$

**Step 4:** Expanding both sides and collecting like terms gives the general second-degree equation in $x$ and $y$:

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

For this general equation to represent a **hyperbola**, two algebraic conditions must hold:
1. **Non-degeneracy:** $\Delta \neq 0$, where $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$. (If $\Delta = 0$, the equation collapses into a pair of straight lines instead of a curve.)
2. **Hyperbolic condition:** $h^2 > ab$. (Compare this with $h^2 = ab$ for a parabola and $h^2 < ab$ for an ellipse.)

```mermaid
flowchart TD
    A["General Equation: ax² + 2hxy + by² + 2gx + 2fy + c = 0"] --> B{"Is Δ ≠ 0?"}
    B -- "No (Δ = 0)" --> C["Degenerate: Pair of Straight Lines"]
    B -- "Yes (Δ ≠ 0)" --> D{"Check h² vs ab"}
    D -- "h² > ab" --> E["Hyperbola"]
    D -- "h² = ab" --> F["Parabola"]
    D -- "h² < ab" --> G["Ellipse"]
```

### Example 1: Finding the General Equation from Focus, Eccentricity, and Directrix (Easy)

Find the equation of a hyperbola whose focus is $(1, 2)$, eccentricity is $\sqrt{3}$, and directrix is $2x + 3y = 0$.

**Idea / Strategy:** Use the focus-directrix definition $SP = e \cdot PM$ directly in squared form $SP^2 = e^2 \cdot PM^2$ to avoid square roots, then expand and simplify into the general second-degree form.

**Step 1:** Identify the given quantities:
- Focus $S = (1, 2)$
- Eccentricity $e = \sqrt{3}$
- Directrix: $2x + 3y = 0$

Let $P(x, y)$ be any point on the hyperbola, and let $PM$ be the perpendicular from $P(x, y)$ onto $2x + 3y = 0$.

**Step 2:** Apply $SP^2 = e^2 \cdot PM^2$:

$$
(x - 1)^2 + (y - 2)^2 = \left(\sqrt{3}\right)^2 \left(\frac{|2x + 3y|}{\sqrt{2^2 + 3^2}}\right)^2
$$

$$
(x - 1)^2 + (y - 2)^2 = 3 \left(\frac{2x + 3y}{\sqrt{13}}\right)^2
$$

**Step 3:** Multiply both sides by $13$ and expand:

$$
13(x^2 + y^2 - 2x - 4y + 5) = 3(4x^2 + 9y^2 + 12xy)
$$

$$
13x^2 + 13y^2 - 26x - 52y + 65 = 12x^2 + 27y^2 + 36xy
$$

**Step 4:** Move all terms to one side:

$$
x^2 - 14y^2 - 36xy - 26x - 52y + 65 = 0
$$

**Domain / Sanity Check:** Here $a = 1$, $b = -14$, and $2h = -36 \implies h = -18$. Thus $h^2 = 324 > ab = -14$, confirming the equation represents a hyperbola.

---

## Standard Hyperbola: Transverse Axis Along the x-Axis

When we place the centre of the hyperbola at the origin $(0, 0)$ and align its main symmetry axis along the $x$-axis, the general equation simplifies dramatically to the **standard equation**:

![Standard hyperbola showing foci F1 and F2, directrices D1 and D2, centre C, and asymptotes](assets/hyperbola-asymptotes.webp)
*Figure: Key elements of a standard hyperbola: foci, directrices, centre, and asymptotes.*

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

where $a > 0$, $b > 0$, and $b^2 = a^2(e^2 - 1)$.

### Key Parameters and Derivations

1. **Eccentricity ($e$):**
   From $b^2 = a^2(e^2 - 1)$, we get $a^2 e^2 = a^2 + b^2$, so:

   

$$
e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \left(\frac{\text{Length of Conjugate Axis}}{\text{Length of Transverse Axis}}\right)^2}
$$

   Since $b^2/a^2 > 0$, we always have $e > 1$.

2. **Vertices:**
   Setting $y = 0$ in $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ gives $x^2 = a^2 \implies x = \pm a$.
   Thus, the vertices are $A(a, 0)$ and $A'(-a, 0)$.

3. **Transverse and Conjugate Axes (Principal Axes):**
   - **Transverse Axis:** The line segment $A'A$ joining the vertices $(-a, 0)$ and $(a, 0)$, of length $2a$. Both foci $S'$ and $S$ lie on the line containing this axis.
   - **Conjugate Axis:** The line segment $B'B$ joining $B'(0, -b)$ and $B(0, b)$, of length $2b$. The hyperbola does not actually intersect the $y$-axis (setting $x = 0$ gives $y^2 = -b^2$, which has no real solution), so $B$ and $B'$ are virtual reference points that define the "width" of the hyperbola.
   - Together, the transverse axis and conjugate axis are called the **Principal axes** of the hyperbola.

4. **Foci and Focal Length:**
   The two foci are $S(ae, 0)$ and $S'(-ae, 0)$. The distance between them is $SS' = 2ae$, called the **focal length**.

5. **Directrices:**
   The two directrices are vertical lines parallel to the conjugate axis:

   

$$
x = \frac{a}{e} \quad \text{and} \quad x = -\frac{a}{e}
$$

6. **Latus Rectum:**
   A **latus rectum** is a chord passing through a focus and perpendicular to the transverse axis.
   - **Equations:** $x = ae$ and $x = -ae$.
   - **Ends:** Substitute $x = \pm ae$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$:

     

$$
\frac{a^2 e^2}{a^2} - \frac{y^2}{b^2} = 1 \implies \frac{y^2}{b^2} = e^2 - 1 = \frac{b^2}{a^2} \implies y = \pm \frac{b^2}{a}
$$

     So the four endpoints are $\left(ae, \frac{b^2}{a}\right)$, $\left(ae, -\frac{b^2}{a}\right)$, $\left(-ae, \frac{b^2}{a}\right)$, and $\left(-ae, -\frac{b^2}{a}\right)$.
   - **Length:**

     

$$
\text{Length of Latus Rectum} = \frac{2b^2}{a} = \frac{(\text{Length of Conjugate Axis})^2}{\text{Length of Transverse Axis}} = 2a(e^2 - 1)
$$

     Notice also that the distance from a focus $(ae, 0)$ to its corresponding directrix $x = a/e$ is $ae - \frac{a}{e} = \frac{a(e^2 - 1)}{e}$, so:

     

$$
\text{Length of Latus Rectum} = 2e \times (\text{distance from focus to directrix})
$$

### Example 2: Finding All Parameters of a Standard Horizontal Hyperbola (Easy)

Find all parameters of the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$.

**Idea / Strategy:** Match the equation directly with $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ to read off $a$ and $b$, compute $e$ first, and then plug $a, b, e$ into each standard formula.

**Step 1:** Identify $a$ and $b$:

$$
a^2 = 9 \implies a = 3, \qquad b^2 = 16 \implies b = 4
$$

**Step 2:** Compute the eccentricity $e$:

$$
e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \frac{16}{9}} = \sqrt{\frac{25}{9}} = \frac{5}{3}
$$

**Step 3:** Find all remaining parameters:
- **Foci:** $(\pm ae, 0) = \left(\pm 3 \times \frac{5}{3}, 0\right) = (\pm 5, 0)$
- **Vertices:** $(\pm a, 0) = (\pm 3, 0)$
- **Transverse axis length:** $2a = 6$; **Conjugate axis length:** $2b = 8$
- **Length of latus rectum:** $\frac{2b^2}{a} = \frac{2 \times 16}{3} = \frac{32}{3}$
- **Ends of latus rectum:** $\left(\pm ae, \pm \frac{b^2}{a}\right) = \left(\pm 5, \pm \frac{16}{3}\right)$
- **Directrices:** $x = \pm \frac{a}{e} = \pm \frac{3}{5/3} = \pm \frac{9}{5}$

**Edge-Case Check:** Notice that $a = 3 < b = 4$ here! Unlike an ellipse (where $a > b$ decides the major axis), in a hyperbola the **positive term** ($x^2/9$) always determines the transverse axis, regardless of whether $a$ is smaller or larger than $b$.

---

## Focal Distances and the Focal Property

For any point $P(x, y)$ on the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, we can compute its distances to the two foci $S(ae, 0)$ and $S'(-ae, 0)$ without using the distance formula in $y$, simply by using the focus-directrix definition $SP = e \cdot PM$.

### Step-by-Step Derivation

Consider a point $P(x, y)$ on the **right branch** ($x \ge a$).
- The directrix corresponding to $S(ae, 0)$ is $x = \frac{a}{e}$. Since $x \ge a > \frac{a}{e}$ (as $e > 1$), the perpendicular distance from $P$ to this directrix is $PM = x - \frac{a}{e}$. Therefore:

  

$$
PS = e \cdot PM = e\left(x - \frac{a}{e}\right) = ex - a
$$

- The directrix corresponding to $S'(-ae, 0)$ is $x = -\frac{a}{e}$. The perpendicular distance from $P$ to this directrix is $PM' = x - \left(-\frac{a}{e}\right) = x + \frac{a}{e}$. Therefore:

  

$$
PS' = e \cdot PM' = e\left(x + \frac{a}{e}\right) = ex + a
$$

*(If $P(x, y)$ lies on the **left branch** where $x \le -a$, then $PS = a - ex$ and $PS' = -ex - a$, which can be written concisely as $PS = |ex - a|$ and $PS' = |ex + a|$.)*

Subtracting the two focal distances gives the **Focal Property**:

$$
|PS - PS'| = 2a = \text{Length of Transverse Axis}
$$

That is, **the difference of the focal distances of any point on a hyperbola is constant and equal to the length of the transverse axis**.

### Example 3: Using Focal Distances and the Focal Property (Medium)

A point $P(x, y)$ lies on the right branch of the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$ such that its distance from the right focus $S(5, 0)$ is $7$. Find its distance from the left focus $S'(-5, 0)$ and determine the coordinates of $P$.

**Idea / Strategy:** Use the focal property $|PS - PS'| = 2a$ to find $PS'$ immediately, and use $PS = ex - a$ to solve for $x$, then substitute back into the hyperbola equation for $y$.

**Step 1:** From $\frac{x^2}{9} - \frac{y^2}{16} = 1$, we have $a = 3$, $b = 4$, and $e = \frac{5}{3}$ (as found in Example 2).

**Step 2:** Since $P$ lies on the right branch, $PS' > PS$, so:

$$
PS' - PS = 2a \implies PS' - 7 = 2(3) = 6 \implies PS' = 13
$$

**Step 3:** Use the focal distance formula $PS = ex - a$ for the right branch:

$$
7 = \frac{5}{3}x - 3 \implies \frac{5}{3}x = 10 \implies x = 6
$$

**Step 4:** Substitute $x = 6$ into $\frac{x^2}{9} - \frac{y^2}{16} = 1$:

$$
\frac{36}{9} - \frac{y^2}{16} = 1 \implies 4 - \frac{y^2}{16} = 1 \implies \frac{y^2}{16} = 3 \implies y = \pm 4\sqrt{3}
$$

Thus, $PS' = 13$ and $P$ is $(6, 4\sqrt{3})$ or $(6, -4\sqrt{3})$.

**Domain Check:** Since $x = 6 \ge a = 3$, the point indeed lies on the right branch, validating $PS = ex - a$.

---

## Second Standard Hyperbola: Transverse Axis Along the y-Axis

What happens if the hyperbola opens **upward and downward** instead of left and right? Its transverse axis lies along the $y$-axis, and its equation is:

![A standard hyperbola and its conjugate hyperbola sharing the same asymptotes](assets/conjugate-hyperbolas.webp)
*Figure: A standard horizontal hyperbola together with its vertical conjugate hyperbola.*

$$
\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1 \qquad \left(\text{equivalently, } \frac{x^2}{a^2} - \frac{y^2}{b^2} = -1\right)
$$

In this orientation, the roles of $x$ and $y$ (and $a$ and $b$) swap:
- **Transverse Axis:** $B'B$ along the $y$-axis, of length $2b$.
- **Conjugate Axis:** $A'A$ along the $x$-axis, of length $2a$.
- **Relation and Eccentricity:** $a^2 = b^2(e^2 - 1)$, so:

  

$$
e = \sqrt{1 + \frac{a^2}{b^2}}
$$

- **Vertices:** $B(0, b)$ and $B'(0, -b)$.
- **Foci:** $S(0, be)$ and $S'(0, -be)$, with focal length $SS' = 2be$.
- **Directrices:** $y = \frac{b}{e}$ and $y = -\frac{b}{e}$.
- **Latus Rectum:**
  - Equations: $y = \pm be$.
  - Length: $LL' = L_1L_1' = \frac{2a^2}{b} = 2b(e^2 - 1)$.
  - Ends: $\left(\pm \frac{a^2}{b}, \pm be\right)$.

*(Note: The pair of hyperbolas $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$ are called **conjugate hyperbolas** of each other, because the transverse axis of one is the conjugate axis of the other.)*

### Comparison of the Two Standard Hyperbolas

| Parameter | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ | $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$ |
|---|---|---|
| Centre | $(0, 0)$ | $(0, 0)$ |
| Transverse Axis | Along $x$-axis, length $2a$ | Along $y$-axis, length $2b$ |
| Conjugate Axis | Along $y$-axis, length $2b$ | Along $x$-axis, length $2a$ |
| Vertices | $(\pm a, 0)$ | $(0, \pm b)$ |
| Foci | $(\pm ae, 0)$ | $(0, \pm be)$ |
| Eccentricity $e$ | $\sqrt{1 + \frac{b^2}{a^2}}$ | $\sqrt{1 + \frac{a^2}{b^2}}$ |
| Directrices | $x = \pm \frac{a}{e}$ | $y = \pm \frac{b}{e}$ |
| Length of Latus Rectum | $\frac{2b^2}{a}$ | $\frac{2a^2}{b}$ |
| Ends of Latus Rectum | $\left(\pm ae, \pm \frac{b^2}{a}\right)$ | $\left(\pm \frac{a^2}{b}, \pm be\right)$ |

### Example 4: Finding All Parameters of a Vertical Hyperbola (Medium)

Find all parameters of the hyperbola $3x^2 - 6y^2 = -18$.

**Idea / Strategy:** Always convert the equation so that the right-hand side is $+1$ or $-1$ with positive denominators. Because the right-hand side is negative, dividing by $18$ reveals a second standard (conjugate) hyperbola opening along the $y$-axis.

**Step 1:** Divide both sides of $3x^2 - 6y^2 = -18$ by $18$:

$$
\frac{x^2}{6} - \frac{y^2}{3} = -1 \quad \Longleftrightarrow \quad \frac{y^2}{3} - \frac{x^2}{6} = 1
$$

**Step 2:** Identify $a^2$ and $b^2$:

$$
a^2 = 6 \implies a = \sqrt{6}, \qquad b^2 = 3 \implies b = \sqrt{3}
$$

**Step 3:** Compute the eccentricity $e$:

$$
e = \sqrt{1 + \frac{a^2}{b^2}} = \sqrt{1 + \frac{6}{3}} = \sqrt{1 + 2} = \sqrt{3}
$$

**Step 4:** List all parameters using the $y$-axis formulas:
- **Transverse axis length:** $2b = 2\sqrt{3}$ (along the $y$-axis)
- **Conjugate axis length:** $2a = 2\sqrt{6}$ (along the $x$-axis)
- **Foci:** $(0, \pm be) = (0, \pm \sqrt{3} \cdot \sqrt{3}) = (0, \pm 3)$
- **Vertices:** $(0, \pm b) = (0, \pm \sqrt{3})$
- **Length of latus rectum:** $\frac{2a^2}{b} = \frac{2 \times 6}{\sqrt{3}} = \frac{12}{\sqrt{3}} = 4\sqrt{3}$
- **Directrices:** $y = \pm \frac{b}{e} = \pm \frac{\sqrt{3}}{\sqrt{3}} = \pm 1$

**Edge-Case Check:** Always check the sign of the constant term before picking formulas! If you accidentally ignored the minus sign on $-18$, you would swap the vertices and foci onto the wrong axis.

---

## Shifted Hyperbola

If the centre of the hyperbola is shifted from $(0, 0)$ to $(\alpha, \beta)$ while keeping its axes parallel to the coordinate axes, we simply replace $x$ with $(x - \alpha)$ and $y$ with $(y - \beta)$:

1. **Transverse axis parallel to the $x$-axis:**

   

$$
\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1
$$

   Here, the transverse axis lies along the horizontal line $y = \beta$, vertices are $(\alpha \pm a, \beta)$, foci are $(\alpha \pm ae, \beta)$, and directrices are $x = \alpha \pm \frac{a}{e}$.

2. **Transverse axis parallel to the $y$-axis:**

   

$$
\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = -1
$$

   Here, the transverse axis lies along the vertical line $x = \alpha$, vertices are $(\alpha, \beta \pm b)$, foci are $(\alpha, \beta \pm be)$, and directrices are $y = \beta \pm \frac{b}{e}$.

### Example 5: Shifted Horizontal Hyperbola from Centre, Focus, and Transverse Axis (Medium)

Find the equation of the hyperbola whose centre is $(1, 0)$, focus is $(6, 0)$, and transverse axis is $6$.

**Idea / Strategy:** Compare the coordinates of the centre and focus to see which axis is horizontal or vertical. Both have $y = 0$, so the transverse axis is horizontal.

**Step 1:** Since the centre is $(\alpha, \beta) = (1, 0)$ and the focus $(6, 0)$ lies on the horizontal line $y = 0$, the equation has the form:

$$
\frac{(x - 1)^2}{a^2} - \frac{y^2}{a^2(e^2 - 1)} = 1
$$

**Step 2:** Use the transverse axis length to find $a$:

$$
2a = 6 \implies a = 3
$$

**Step 3:** Use the distance between the centre $(1, 0)$ and the focus $(6, 0)$ to find $ae$:

$$
ae = |6 - 1| = 5 \implies 3e = 5 \implies e = \frac{5}{3}
$$

**Step 4:** Compute $b^2 = a^2(e^2 - 1)$:

$$
b^2 = 9\left(\frac{25}{9} - 1\right) = 9\left(\frac{16}{9}\right) = 16
$$

**Step 5:** Substitute $a^2 = 9$ and $b^2 = 16$ into the shifted equation:

$$
\frac{(x - 1)^2}{9} - \frac{y^2}{16} = 1
$$

### Example 6: Shifted Vertical Hyperbola from Centre, Vertex, and Eccentricity (JEE Level)

Find the equation of the hyperbola whose centre is $(-3, 2)$, one vertex is $(-3, 4)$, and eccentricity is $\frac{5}{2}$.

**Idea / Strategy:** The centre and vertex share the same $x$-coordinate ($x = -3$), meaning the transverse axis is vertical (parallel to the $y$-axis). Use the second shifted form with $-1$ on the right-hand side.

**Step 1:** Write the shifted vertical form with centre $(\alpha, \beta) = (-3, 2)$:

$$
\frac{(x + 3)^2}{a^2} - \frac{(y - 2)^2}{b^2} = -1
$$

**Step 2:** Find $b$, the distance between the centre $(-3, 2)$ and the vertex $(-3, 4)$:

$$
b = |4 - 2| = 2 \implies b^2 = 4
$$

**Step 3:** Use $e = \frac{5}{2}$ and $a^2 = b^2(e^2 - 1)$ to find $a^2$:

$$
a^2 = 4\left(\left(\frac{5}{2}\right)^2 - 1\right) = 4\left(\frac{25}{4} - 1\right) = 4\left(\frac{21}{4}\right) = 21
$$

*(Note: The focus distance from the centre is $be = 2 \times \frac{5}{2} = 5$, so the foci are at $(-3, 2 \pm 5)$, i.e., $(-3, 7)$ and $(-3, -3)$.)*

**Step 4:** Substitute $a^2 = 21$ and $b^2 = 4$ into the equation and expand if needed:

$$
\frac{(x + 3)^2}{21} - \frac{(y - 2)^2}{4} = -1
$$

Multiplying through by $84$:

$$
4(x + 3)^2 - 21(y - 2)^2 = -84
$$

$$
4(x^2 + 6x + 9) - 21(y^2 - 4y + 4) = -84
$$

$$
4x^2 - 21y^2 + 24x + 84y + 36 = 0
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Focus-Directrix Definition | $SP = e \cdot PM$ | $e > 1$ for hyperbola |
| General Second-Degree Equation | $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ | $\Delta \neq 0$ and $h^2 > ab$ |
| Standard Horizontal Hyperbola | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ | $a, b > 0$; $b^2 = a^2(e^2 - 1)$ |
| Horizontal Eccentricity | $e = \sqrt{1 + \frac{b^2}{a^2}}$ | $e > 1$ |
| Horizontal Foci, Vertices, Directrices | Foci $(\pm ae, 0)$, Vertices $(\pm a, 0)$, Directrices $x = \pm \frac{a}{e}$ | Standard horizontal form |
| Horizontal Latus Rectum | Length $= \frac{2b^2}{a} = 2a(e^2 - 1)$, Ends $\left(\pm ae, \pm \frac{b^2}{a}\right)$ | Line $x = \pm ae$ |
| Focal Distances & Focal Property | $PS = ex - a$, $PS' = ex + a$; $\lvert PS - PS' \rvert = 2a$ | Right branch ($x \ge a$) |
| Standard Vertical Hyperbola | $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$ | $a, b > 0$; $a^2 = b^2(e^2 - 1)$ |
| Vertical Eccentricity & Latus Rectum | $e = \sqrt{1 + \frac{a^2}{b^2}}$, Length $= \frac{2a^2}{b}$ | Foci $(0, \pm be)$, Directrices $y = \pm \frac{b}{e}$ |
| Shifted Hyperbola | $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = \pm 1$ | Centre $(\alpha, \beta)$; $+1$ horizontal, $-1$ vertical |

---

## Common Mistakes and JEE Traps

1. **Picking the transverse axis by comparing $a$ and $b$:**
   - **Wrong:** In $\frac{x^2}{9} - \frac{y^2}{16} = 1$, thinking the transverse axis is along the $y$-axis because $16 > 9$.
   - **Right:** Unlike an ellipse, the **sign** determines the transverse axis, not the size of the denominators. The $x^2$ term is positive, so the transverse axis is along the $x$-axis ($a = 3, b = 4$).

2. **Forgetting to normalize the right-hand side sign:**
   - **Wrong:** Reading $3x^2 - 6y^2 = -18$ as a horizontal hyperbola.
   - **Right:** Divide by $18$ to get $\frac{x^2}{6} - \frac{y^2}{3} = -1$, which is $\frac{y^2}{3} - \frac{x^2}{6} = 1$   a vertical hyperbola opening along the $y$-axis.

3. **Mixing up $b^2 = a^2(1 - e^2)$ (ellipse) with $b^2 = a^2(e^2 - 1)$ (hyperbola):**
   - **Wrong:** Using $a^2 e^2 = a^2 - b^2$ for a hyperbola.
   - **Right:** For a hyperbola, $e > 1$, so $a^2 e^2 = a^2 + b^2$ and $b^2 = a^2(e^2 - 1)$.

4. **Using $ae$ from the origin instead of from the shifted centre:**
   - **Wrong:** For centre $(1, 0)$ and focus $(6, 0)$, taking $ae = 6$.
   - **Right:** $ae$ is the distance between the **centre** and the **focus**, so $ae = 6 - 1 = 5$.

---

## Quick Check (Try It Yourself)

### Question 1
Find the eccentricity and the length of the latus rectum of the hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 16 \implies a = 4$ and $b^2 = 9 \implies b = 3$.

1. **Eccentricity:**

$$e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \frac{9}{16}} = \sqrt{\frac{25}{16}} = \frac{5}{4}$$

2. **Length of latus rectum:**

$$\frac{2b^2}{a} = \frac{2 \times 9}{4} = \frac{9}{2}$$

</details>

### Question 2
Find the equation of the hyperbola with focus $(0, 0)$, directrix $x + y - 1 = 0$, and eccentricity $\sqrt{2}$.

<details>
<summary>Show Answer & Explanation</summary>

Let $P(x, y)$ be any point on the hyperbola. By $SP^2 = e^2 \cdot PM^2$:

$$(x - 0)^2 + (y - 0)^2 = (\sqrt{2})^2 \left(\frac{x + y - 1}{\sqrt{1^2 + 1^2}}\right)^2$$

$$x^2 + y^2 = 2 \cdot \frac{(x + y - 1)^2}{2} = (x + y - 1)^2$$

Expanding the right-hand side:

$$x^2 + y^2 = x^2 + y^2 + 1 + 2xy - 2x - 2y$$

$$2xy - 2x - 2y + 1 = 0$$

*(Check: $a = 0, b = 0, h = 1$, so $h^2 = 1 > ab = 0$, which is indeed a hyperbola.)*

</details>

### Question 3
Find the vertices, foci, and directrices of the shifted hyperbola $\frac{(x - 2)^2}{9} - \frac{(y + 1)^2}{16} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Here the centre is $(\alpha, \beta) = (2, -1)$, $a = 3$, and $b = 4$. Since the right-hand side is $+1$, the transverse axis is horizontal ($y = -1$).

1. **Eccentricity:** $e = \sqrt{1 + \frac{16}{9}} = \frac{5}{3}$, so $ae = 5$.
2. **Vertices:** $(\alpha \pm a, \beta) = (2 \pm 3, -1)$, which gives $(5, -1)$ and $(-1, -1)$.
3. **Foci:** $(\alpha \pm ae, \beta) = (2 \pm 5, -1)$, which gives $(7, -1)$ and $(-3, -1)$.
4. **Directrices:** $x = \alpha \pm \frac{a}{e} = 2 \pm \frac{9}{5}$, which gives $x = \frac{19}{5}$ and $x = \frac{1}{5}$.

</details>

