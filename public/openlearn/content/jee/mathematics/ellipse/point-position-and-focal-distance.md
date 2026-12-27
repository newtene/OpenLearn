# Position of a Point and Focal Distances

## Introduction

When you study an ellipse on the coordinate plane, two immediate questions arise:

1. **Where does a given point lie?** Is it trapped inside the ellipse, sitting right on the boundary, or lying outside it?
2. **How far is a point on the ellipse from its two foci?** And is there a faster way to compute those distances than applying the coordinate distance formula $\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}$ every single time?

Think of an ellipse as a closed oval fence. Just as plugging coordinates into a circle's equation tells you whether you are inside, on, or outside the fence, plugging a point into the ellipse expression $S_1$ gives an instant verdict. Meanwhile, for any point *on* the ellipse, its distance to either focus called its **focal distance** (or focal radius) simplifies from a messy square root into a clean linear expression in a single coordinate!

**Prerequisites:** Before starting, make sure you are comfortable with:
- Standard equations of a horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) and a vertical ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a < b$).
- The shifted ellipse $\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1$ with centre $(h, k)$.
- Eccentricity $e$ ($0 < e < 1$), foci, and directrices using the focus-directrix property $SP = e \cdot PM$.

---

## Position of a Point with Respect to an Ellipse

### Intuition and Formula (Standard and Shifted Ellipses)

Let $S \equiv \frac{x^2}{a^2} + \frac{y^2}{b^2} - 1 = 0$ be a standard ellipse. For any point $P(x_1, y_1)$ in the plane, define the value obtained by substituting $(x_1, y_1)$ into the left-hand side:

$$
S_1 = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1
$$

Why does the sign of $S_1$ tell us where $P$ lies?
- At the origin $(0, 0)$ (which is strictly inside the ellipse), $\frac{0^2}{a^2} + \frac{0^2}{b^2} - 1 = -1 < 0$.
- For any point on the curve itself, $\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} = 1$, so $S_1 = 0$.
- As you move radially outward from the origin past the boundary, both $\frac{x_1^2}{a^2}$ and $\frac{y_1^2}{b^2}$ grow larger, making $\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} > 1$, so $S_1 > 0$.

The exact same logic holds for a **shifted ellipse** with centre $(h, k)$:

$$
S \equiv \frac{(x - h)^2}{a^2} + \frac{(y - k)^2}{b^2} - 1 = 0
$$

Here, we evaluate:

$$
S_1 = \frac{(x_1 - h)^2}{a^2} + \frac{(y_1 - k)^2}{b^2} - 1
$$

| Position of $P(x_1, y_1)$ | Standard Ellipse Condition | Shifted Ellipse Condition | Sign of $S_1$ |
| :--- | :--- | :--- | :--- |
| **Inside** the ellipse | $\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} < 1$ | $\frac{(x_1 - h)^2}{a^2} + \frac{(y_1 - k)^2}{b^2} < 1$ | $S_1 < 0$ |
| **On** the ellipse | $\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} = 1$ | $\frac{(x_1 - h)^2}{a^2} + \frac{(y_1 - k)^2}{b^2} = 1$ | $S_1 = 0$ |
| **Outside** the ellipse | $\frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} > 1$ | $\frac{(x_1 - h)^2}{a^2} + \frac{(y_1 - k)^2}{b^2} > 1$ | $S_1 > 0$ |

> **Important Convention:** Always write the ellipse equation in the form $S = 0$ with **positive coefficients** on $x^2$ and $y^2$ (or $(x-h)^2$ and $(y-k)^2$) and the constant term on the same side as a negative number (e.g., $\frac{x^2}{a^2} + \frac{y^2}{b^2} - 1 = 0$, or $Ax^2 + By^2 - C = 0$ with $A, B, C > 0$). That guarantees $S_1 < 0$ means inside and $S_1 > 0$ means outside.

---

### Example 1: Position of a Point Relative to a Standard Ellipse

Find the position of the point $(2, 6)$ with respect to the ellipse $x^2 + 5y^2 = 20$.

**Idea / Strategy:** Rewrite the ellipse in the form $S = 0$ with positive squared terms and the constant subtracted on the left-hand side, substitute $(x_1, y_1) = (2, 6)$ to compute $S_1$, and check its sign.

**Step 1: Write the equation in standard $S = 0$ form.**

$$
S \equiv x^2 + 5y^2 - 20 = 0
$$

(Equivalently, dividing by $20$ gives $\frac{x^2}{20} + \frac{y^2}{4} - 1 = 0$, which has the same sign when multiplied by $20 > 0$.)

**Step 2: Substitute $(x_1, y_1) = (2, 6)$ to find $S_1$.**

$$
S_1 = (2)^2 + 5(6)^2 - 20
$$

$$
S_1 = 4 + 5(36) - 20 = 4 + 180 - 20 = 164
$$

**Step 3: Conclude from the sign of $S_1$.**
Since $S_1 = 164 > 0$, the point $(2, 6)$ lies **outside the ellipse**.

---

### Example 2: Position of a Point Relative to a Shifted Ellipse

Determine the position of the point $(-4, 1)$ with respect to the ellipse $9(x - 2)^2 + 4(y + 1)^2 = 36$.

**Idea / Strategy:** Convert the shifted ellipse into $S = 0$ form (either keeping the positive integer coefficients and moving $36$ to the left, or dividing by $36$), then substitute $(x_1, y_1) = (-4, 1)$ to check the sign of $S_1$.

**Step 1: Write the shifted ellipse in $S = 0$ form.**
Dividing both sides by $36$:

$$
\frac{(x - 2)^2}{4} + \frac{(y + 1)^2}{9} - 1 = 0
$$

Here the centre is $(h, k) = (2, -1)$, $a^2 = 4$, and $b^2 = 9$.

**Step 2: Substitute $(x_1, y_1) = (-4, 1)$ into $S_1$.**

$$
S_1 = \frac{(-4 - 2)^2}{4} + \frac{(1 + 1)^2}{9} - 1
$$

$$
S_1 = \frac{(-6)^2}{4} + \frac{(2)^2}{9} - 1 = \frac{36}{4} + \frac{4}{9} - 1 = 9 + \frac{4}{9} - 1 = 8 + \frac{4}{9} = \frac{76}{9}
$$

**Step 3: Check the sign.**
Since $S_1 = \frac{76}{9} > 0$, the point $(-4, 1)$ lies **outside the ellipse**.

*(Note: Using $S_1 = 9(x_1 - 2)^2 + 4(y_1 + 1)^2 - 36$ directly gives $9(36) + 4(4) - 36 = 304 > 0$, leading to the exact same conclusion.)*

---

## Focal Distances of a Point on an Ellipse

The distance of any point $P(x_1, y_1)$ on an ellipse from a focus is called its **focal distance**. Instead of using the distance formula between $P(x_1, y_1)$ and the focus, we use the defining property of a conic:

![Diagram of an ellipse showing the centre, foci, directrix, and a point P on the curve with its distances to the foci and directrix.](assets/ellipse-focal-distance-directrix.webp)
*Figure: Geometric relationship between a point P on an ellipse, its two foci, and the directrix, illustrating the constant sum of focal distances.*

$$
PF = e \cdot PM
$$

where $PM$ is the perpendicular distance from $P$ to the corresponding directrix. Because the directrices of a standard ellipse are either vertical lines ($x = \pm \frac{a}{e}$) or horizontal lines ($y = \pm \frac{b}{e}$), the perpendicular distance $PM$ is effortless to compute!

### Horizontal Ellipse ($a > b$)

Consider the standard horizontal ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a > b$ and eccentricity $e = \sqrt{1 - \frac{b^2}{a^2}}$.

- The two foci are $F_1(ae, 0)$ (on the positive $x$-axis) and $F_2(-ae, 0)$ (on the negative $x$-axis).
- Their corresponding directrices are $x = \frac{a}{e}$ and $x = -\frac{a}{e}$.

**Step-by-step Proof:**
Let $P(x_1, y_1)$ be any point on the ellipse. Since $P$ lies on the ellipse, its $x$-coordinate satisfies $-a \le x_1 \le a$. Because $0 < e < 1$, we have $a < \frac{a}{e}$, so $P$ always lies strictly between the two directrices $x = -\frac{a}{e}$ and $x = \frac{a}{e}$.

1. **Distance from $F_1(ae, 0)$:**
   The perpendicular distance from $P(x_1, y_1)$ to the directrix $x = \frac{a}{e}$ is $PM_1 = \frac{a}{e} - x_1$. Therefore:

   

$$
PF_1 = e \cdot PM_1 = e\left(\frac{a}{e} - x_1\right) = a - ex_1
$$

2. **Distance from $F_2(-ae, 0)$:**
   The perpendicular distance from $P(x_1, y_1)$ to the directrix $x = -\frac{a}{e}$ is $PM_2 = x_1 - \left(-\frac{a}{e}\right) = \frac{a}{e} + x_1$. Therefore:

   

$$
PF_2 = e \cdot PM_2 = e\left(\frac{a}{e} + x_1\right) = a + ex_1
$$

3. **Sum of the focal distances:**
   Adding the two expressions cancels $ex_1$:

   

$$
PF_1 + PF_2 = (a - ex_1) + (a + ex_1) = 2a
$$

This proves the classic string property of an ellipse: **for any point on a horizontal ellipse, the sum of its focal distances is constant and equal to the length of the major axis ($2a$).**

---

### Vertical Ellipse ($a < b$)

Now consider the standard vertical ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ with $a < b$ and eccentricity $e = \sqrt{1 - \frac{a^2}{b^2}}$.

- The major axis lies along the $y$-axis, so the foci are $F_1(0, be)$ (on the positive $y$-axis) and $F_2(0, -be)$ (on the negative $y$-axis).
- Their corresponding directrices are $y = \frac{b}{e}$ and $y = -\frac{b}{e}$.

**Step-by-step Proof:**
For any point $P(x_1, y_1)$ on this ellipse, $-b \le y_1 \le b$, and since $0 < e < 1$, $P$ lies strictly between the horizontal directrices $y = -\frac{b}{e}$ and $y = \frac{b}{e}$.

1. **Distance from $F_1(0, be)$:**

   

$$
PF_1 = e\left(\frac{b}{e} - y_1\right) = b - ey_1
$$

2. **Distance from $F_2(0, -be)$:**

   

$$
PF_2 = e\left(\frac{b}{e} + y_1\right) = b + ey_1
$$

3. **Sum of the focal distances:**

   

$$
PF_1 + PF_2 = (b - ey_1) + (b + ey_1) = 2b
$$

Here again, the sum of the focal distances is constant and equal to the length of the major axis ($2b$).

---

### Extreme Focal Length Notes

From the geometry of the ellipse, note the following key reference facts:
- **Greatest focal length** $=$ Length of semi-major axis.
- **Least focal length** $=$ Length of semi-minor axis.

*(Domain check for problems: Before applying $a \pm ex_1$ or $b \pm ey_1$, always verify that $P$ actually lies on the ellipse that is, $|x_1| \le a$ for $a > b$, or $|y_1| \le b$ for $a < b$.)*

---

### Example 3: Focal Distance on a Horizontal Ellipse from the Negative Focus

Find the focal distance, from the focus on the negative $x$-axis, of a point on the ellipse $\frac{x^2}{49} + \frac{y^2}{36} = 1$ whose abscissa is $4$.

**Idea / Strategy:** Identify $a$ and $b$ to confirm the ellipse is horizontal ($a > b$), compute the eccentricity $e$, verify that the given abscissa $x_1 = 4$ lies within $[-a, a]$, and use $PF_2 = a + ex_1$ for the focus on the negative $x$-axis.

**Step 1: Identify $a$, $b$, and orientation.**
Comparing $\frac{x^2}{49} + \frac{y^2}{36} = 1$ with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

$$
a^2 = 49 \implies a = 7, \qquad b^2 = 36 \implies b = 6
$$

Since $a > b$, this is a horizontal ellipse. Also, the abscissa $x_1 = 4$ satisfies $-7 \le 4 \le 7$, so such points exist on the ellipse.

**Step 2: Calculate the eccentricity $e$.**
Using $b^2 = a^2(1 - e^2)$:

$$
e = \sqrt{1 - \frac{b^2}{a^2}} = \sqrt{1 - \frac{36}{49}} = \sqrt{\frac{13}{49}} = \frac{\sqrt{13}}{7}
$$

**Step 3: Apply the focal distance formula for the negative $x$-axis focus.**
The focus on the negative $x$-axis is $F_2(-ae, 0)$, so the focal distance is:

$$
PF_2 = a + ex_1 = 7 + \left(\frac{\sqrt{13}}{7}\right)(4) = 7 + \frac{4\sqrt{13}}{7} = \frac{49 + 4\sqrt{13}}{7}
$$

---

### Example 4: Focal Distance on a Vertical Ellipse from the Positive Focus

Find the focal distance, from the focus on the positive $y$-axis, of a point on the ellipse $\frac{x^2}{16} + \frac{y^2}{25} = 1$ whose ordinate is $1$.

**Idea / Strategy:** Notice that $b^2 > a^2$, so the major axis is along the $y$-axis (vertical ellipse). Compute $e$ using $a^2 = b^2(1 - e^2)$, check $|y_1| \le b$, and apply $PF_1 = b - ey_1$ for the focus on the positive $y$-axis.

**Step 1: Identify $a$, $b$, and orientation.**
Comparing $\frac{x^2}{16} + \frac{y^2}{25} = 1$ with $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

$$
a^2 = 16 \implies a = 4, \qquad b^2 = 25 \implies b = 5
$$

Since $a < b$, this is a **vertical ellipse**. The given ordinate $y_1 = 1$ satisfies $-5 \le 1 \le 5$, so the point lies on the ellipse.

**Step 2: Calculate the eccentricity $e$.**
For a vertical ellipse, $a^2 = b^2(1 - e^2)$:

$$
e = \sqrt{1 - \frac{a^2}{b^2}} = \sqrt{1 - \frac{16}{25}} = \sqrt{\frac{9}{25}} = \frac{3}{5}
$$

**Step 3: Apply the focal distance formula for the positive $y$-axis focus.**
The focus on the positive $y$-axis is $F_1(0, be)$, so the focal distance is:

$$
PF_1 = b - ey_1 = 5 - \left(\frac{3}{5}\right)(1) = 5 - \frac{3}{5} = \frac{22}{5}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Position w.r.t. Standard Ellipse** | $S_1 = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1$ | $S_1 < 0$ inside, $S_1 = 0$ on, $S_1 > 0$ outside |
| **Position w.r.t. Shifted Ellipse** | $S_1 = \frac{(x_1 - h)^2}{a^2} + \frac{(y_1 - k)^2}{b^2} - 1$ | $S_1 < 0$ inside, $S_1 = 0$ on, $S_1 > 0$ outside |
| **Focal Distances (Horizontal)** | $PF_1 = a - ex_1$, $PF_2 = a + ex_1$ | $a > b$, $F_1(ae, 0)$, $F_2(-ae, 0)$, $-a \le x_1 \le a$ |
| **Sum of Focal Distances (Horizontal)** | $PF_1 + PF_2 = 2a$ | $a > b$, $P$ on the ellipse |
| **Focal Distances (Vertical)** | $PF_1 = b - ey_1$, $PF_2 = b + ey_1$ | $a < b$, $F_1(0, be)$, $F_2(0, -be)$, $-b \le y_1 \le b$ |
| **Sum of Focal Distances (Vertical)** | $PF_1 + PF_2 = 2b$ | $a < b$, $P$ on the ellipse |
| **Extreme Focal Length Notes** | Greatest = semi-major axis; Least = semi-minor axis | Standard ellipse |

---

## Common Mistakes and JEE Traps

1. **Wrong sign when testing $S_1$:**
   - **Wrong:** Writing $20 - x^2 - 5y^2 = 0$ and concluding that $S_1 > 0$ means outside.
   - **Right:** Always keep the squared terms positive and the constant negative on the left: $S \equiv x^2 + 5y^2 - 20 = 0$. Only then does $S_1 > 0$ mean outside and $S_1 < 0$ mean inside.

2. **Swapping $a - ex_1$ and $a + ex_1$:**
   - **Wrong:** Using $a - ex_1$ for the focus $(-ae, 0)$ on the negative $x$-axis.
   - **Right:** Think about the sign: if $x_1 > 0$, the point is *closer* to $(ae, 0)$ and *farther* from $(-ae, 0)$. So $(ae, 0)$ gets $a - ex_1$, and $(-ae, 0)$ gets $a + ex_1$.

3. **Using horizontal formulas on a vertical ellipse:**
   - **Wrong:** For $\frac{x^2}{16} + \frac{y^2}{25} = 1$, using $e = \sqrt{1 - \frac{25}{16}}$ or $PF_1 = a - ex_1$.
   - **Right:** Whenever $b > a$, the major axis is along the $y$-axis: use $e = \sqrt{1 - \frac{a^2}{b^2}}$ and $PF_1 = b - ey_1$, $PF_2 = b + ey_1$.

4. **Using focal distance formulas for a point NOT on the ellipse:**
   - **Wrong:** Applying $a - ex_1$ to any arbitrary point $(x_1, y_1)$ in the plane.
   - **Right:** $PF_1 = a - ex_1$ and $PF_2 = a + ex_1$ hold **only** for points $P(x_1, y_1)$ that lie *on* the ellipse.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the position of the point $(3, -1)$ with respect to the ellipse $2x^2 + 9y^2 = 18$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the ellipse as $S \equiv 2x^2 + 9y^2 - 18 = 0$.

Substitute $(x_1, y_1) = (3, -1)$:

$$S_1 = 2(3)^2 + 9(-1)^2 - 18 = 18 + 9 - 18 = 9 > 0$$

Since $S_1 > 0$, the point $(3, -1)$ lies **outside the ellipse**.

</details>

**Question 2:** Find the focal distance of a point on the ellipse $\frac{x^2}{25} + \frac{y^2}{9} = 1$ with abscissa $x_1 = 2$ from the focus on the positive $x$-axis.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 25 \implies a = 5$ and $b^2 = 9 \implies b = 3$, so $a > b$ (horizontal ellipse).

The eccentricity is:

$$e = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}$$

The focal distance from $F_1(ae, 0)$ (positive $x$-axis focus) is:

$$
PF_1 = a - ex_1 = 5 - \frac{4}{5}(2) = 5 - \frac{8}{5} = \frac{17}{5}
$$

</details>

**Question 3:** A point $P$ lies on the vertical ellipse $\frac{x^2}{9} + \frac{y^2}{25} = 1$ and has ordinate $y_1 = -3$. Find its distances from both foci $F_1(0, be)$ and $F_2(0, -be)$, and verify their sum.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 3$, $b = 5$ ($a < b$), so:

$$
e = \sqrt{1 - \frac{9}{25}} = \frac{4}{5}
$$

With $y_1 = -3$:

$$
PF_1 = b - ey_1 = 5 - \frac{4}{5}(-3) = 5 + \frac{12}{5} = \frac{37}{5}
$$

$$
PF_2 = b + ey_1 = 5 + \frac{4}{5}(-3) = 5 - \frac{12}{5} = \frac{13}{5}
$$

Sum check: $PF_1 + PF_2 = \frac{37}{5} + \frac{13}{5} = \frac{50}{5} = 10 = 2b$, which matches the major axis length.

</details>

