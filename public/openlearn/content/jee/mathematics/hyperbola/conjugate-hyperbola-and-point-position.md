# Conjugate Hyperbola and Point Position

## Introduction

When you study a standard hyperbola, it opens horizontally along the $x$-axis, leaving the region above and below it open. If you swap the roles of the transverse and conjugate axes while keeping the exact same asymptotes, a second hyperbola emerges in those vertical gaps this is the **conjugate hyperbola**. Together, a hyperbola and its conjugate form a symmetric pair whose eccentricities are locked in a simple Pythagorean-like identity, and whose four foci always form the vertices of a square.

Understanding this pair and knowing how to test whether any given point $(x_1, y_1)$ lies inside, on, or outside a hyperbola is essential for JEE Main and Advanced coordinate geometry. Unlike a circle or an ellipse, the "inside" of a hyperbola is the region containing its foci (not its centre!), which makes sign-checking a frequent trap if you rely on intuition alone.

**Prerequisites:** Standard equation of a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, transverse and conjugate axes, eccentricity $e = \sqrt{1 + \frac{b^2}{a^2}}$, and shifted hyperbolas with centre $(\alpha, \beta)$.

---

## Conjugate Hyperbola

Two hyperbolas are **conjugate** to each other if the transverse axis and conjugate axis of one are respectively equal to the conjugate axis and transverse axis of the other.

![A hyperbola x^2 - y^2 = 1 and its conjugate x^2 - y^2 = -1 sharing the same asymptotes](assets/conjugate-hyperbolas.webp)
*Figure: The hyperbola $x^2 - y^2 = 1$ (blue) and its conjugate hyperbola $x^2 - y^2 = -1$ (green) sharing the same asymptotes (red).*

For the standard hyperbola:

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

the **conjugate hyperbola** is obtained by replacing $1$ with $-1$ on the right-hand side:

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1 \quad \Longleftrightarrow \quad \frac{y^2}{b^2} - \frac{x^2}{a^2} = 1
$$

| Property | Hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ | Conjugate Hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$ |
| :--- | :--- | :--- |
| Transverse axis length | $2a$ (along $x$-axis) | $2b$ (along $y$-axis) |
| Conjugate axis length | $2b$ (along $y$-axis) | $2a$ (along $x$-axis) |
| Vertices | $(\pm a, 0)$ | $(0, \pm b)$ |
| Foci | $(\pm ae_1, 0)$ | $(0, \pm be_2)$ |
| Eccentricity | $e_1 = \sqrt{1 + \frac{b^2}{a^2}}$ | $e_2 = \sqrt{1 + \frac{a^2}{b^2}}$ |
| Directrices | $x = \pm \frac{a}{e_1}$ | $y = \pm \frac{b}{e_2}$ |
| Length of latus rectum | $\frac{2b^2}{a}$ | $\frac{2a^2}{b}$ |

### Example 1: Finding the Eccentricity of a Conjugate Hyperbola

Find the eccentricity of the conjugate hyperbola to the hyperbola $x^2 - 3y^2 = 1$.

**Idea / Strategy:** Write the conjugate hyperbola by negating the right-hand side, express it in standard form $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$ to identify $a^2$ and $b^2$, and apply $e_2 = \sqrt{1 + \frac{a^2}{b^2}}$.

**Step 1:** Write the equation of the conjugate hyperbola to $x^2 - 3y^2 = 1$:

$$
x^2 - 3y^2 = -1 \implies -x^2 + 3y^2 = 1
$$

**Step 2:** Rewrite in standard form $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$:

$$
-\frac{x^2}{1} + \frac{y^2}{1/3} = 1
$$

Comparing with $-\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, we get:

$$
a^2 = 1, \quad b^2 = \frac{1}{3}
$$

**Step 3:** Compute the eccentricity $e_2$ of the conjugate hyperbola:

$$
e_2 = \sqrt{1 + \frac{a^2}{b^2}} = \sqrt{1 + \frac{1}{1/3}} = \sqrt{1 + 3} = \sqrt{4} = 2
$$

**Domain / Check:** Since $e_2 = 2 > 1$, it is a valid hyperbola eccentricity.

### Example 2: Finding All Parameters of a Conjugate-Form Hyperbola

Find the transverse axis, conjugate axis, eccentricity, foci, vertices, latus rectum, and directrices of the hyperbola $3x^2 - 6y^2 = -18$.

**Idea / Strategy:** Divide by $18$ so the right-hand side becomes $-1$, identifying it as a vertical hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$.

**Step 1:** Divide both sides by $18$:

$$
\frac{3x^2}{18} - \frac{6y^2}{18} = -1 \implies \frac{x^2}{6} - \frac{y^2}{3} = -1
$$

Here, $a^2 = 6$ and $b^2 = 3$, so $a = \sqrt{6}$ and $b = \sqrt{3}$.

**Step 2:** Compute the axes and eccentricity:

$$
\text{Transverse axis} = 2b = 2\sqrt{3}, \quad \text{Conjugate axis} = 2a = 2\sqrt{6}
$$

$$
e = \sqrt{1 + \frac{a^2}{b^2}} = \sqrt{1 + \frac{6}{3}} = \sqrt{3}
$$

**Step 3:** Find foci, vertices, latus rectum, and directrices (all aligned along the $y$-axis):

$$
\text{Foci: } (0, \pm be) = (0, \pm \sqrt{3}\cdot\sqrt{3}) = (0, \pm 3)
$$

$$
\text{Vertices: } (0, \pm b) = (0, \pm \sqrt{3})
$$

$$
\text{Latus rectum} = \frac{2a^2}{b} = \frac{2(6)}{\sqrt{3}} = 4\sqrt{3}
$$

$$
\text{Directrices: } y = \pm \frac{b}{e} = \pm \frac{\sqrt{3}}{\sqrt{3}} \implies y = \pm 1
$$

---

## Eccentricity Relation and Square of Foci

A hyperbola and its conjugate share two remarkable geometric properties connecting their eccentricities $e_1$ and $e_2$.

### Eccentricity Identity: $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$

**Proof:**

For the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$:

$$
e_1^2 = 1 + \frac{b^2}{a^2} = \frac{a^2 + b^2}{a^2} \implies \frac{1}{e_1^2} = \frac{a^2}{a^2 + b^2}
$$

For its conjugate hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$:

$$
e_2^2 = 1 + \frac{a^2}{b^2} = \frac{a^2 + b^2}{b^2} \implies \frac{1}{e_2^2} = \frac{b^2}{a^2 + b^2}
$$

Adding the two reciprocals:

$$
\frac{1}{e_1^2} + \frac{1}{e_2^2} = \frac{a^2}{a^2 + b^2} + \frac{b^2}{a^2 + b^2} = \frac{a^2 + b^2}{a^2 + b^2} = 1
$$

### Foci of a Hyperbola and Its Conjugate Form a Square

**Theorem:** The foci of a hyperbola and its conjugate are concyclic and form the vertices of a square.

**Proof:**

Let the foci of $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ be $F_1(-ae_1, 0)$ and $F_2(ae_1, 0)$, and the foci of its conjugate $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$ be $F_3(0, be_2)$ and $F_4(0, -be_2)$.

1. By symmetry about both coordinate axes, all four sides of the quadrilateral $F_1F_3F_2F_4$ are equal in length, and its diagonals $F_1F_2$ (along the $x$-axis) and $F_3F_4$ (along the $y$-axis) bisect each other at right angles at the origin $O(0, 0)$. Hence $F_1F_3F_2F_4$ is a **rhombus**.
2. To prove that $F_1F_3F_2F_4$ is a **square**, it suffices to show that its diagonals are equal, i.e., $ae_1 = be_2$:

$$
a^2e_1^2 = b^2e_2^2 \iff a^2e_1^2 = a^2(e_1^2 - 1)e_2^2
$$

Dividing both sides by $a^2$ (since $a > 0$):

$$
e_1^2 = e_1^2e_2^2 - e_2^2 \iff e_1^2 + e_2^2 = e_1^2e_2^2
$$

Dividing by $e_1^2e_2^2$ (since $e_1, e_2 > 1$):

$$
\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1
$$

Since this identity is always true, $ae_1 = be_2$. Therefore, all four foci are equidistant from the origin $O(0, 0)$ (so they are **concyclic** on the circle $x^2 + y^2 = a^2e_1^2$), and the quadrilateral $F_1F_3F_2F_4$ is a **square**.

### Example 3: Using Eccentricity Relation and the Foci Square (JEE Level)

A hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ has eccentricity $e_1 = \frac{5}{3}$. If the quadrilateral formed by the foci of the hyperbola and its conjugate hyperbola has an area of $50$ square units, find the eccentricity $e_2$ of the conjugate hyperbola and the equation of the hyperbola.

**Idea / Strategy:** Use $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$ to find $e_2$. Use the fact that the four foci form a square whose diagonals have equal length $2ae_1 = 2be_2$ to find $ae_1$, and then solve for $a$ and $b$.

**Step 1:** Find $e_2$ using $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$:

$$
\frac{1}{(5/3)^2} + \frac{1}{e_2^2} = 1 \implies \frac{9}{25} + \frac{1}{e_2^2} = 1 \implies \frac{1}{e_2^2} = \frac{16}{25} \implies e_2 = \frac{5}{4}
$$

(We take $e_2 > 0$ since eccentricity of a hyperbola is greater than $1$.)

**Step 2:** Use the area of the square $F_1F_3F_2F_4$:

The diagonals of the square have lengths $2ae_1$ and $2be_2$, with $ae_1 = be_2$. The area of a square in terms of its diagonals is:

$$
\text{Area} = \frac{1}{2} \times (2ae_1) \times (2be_2) = 2(ae_1)^2
$$

Setting this equal to $50$:

$$
2(ae_1)^2 = 50 \implies (ae_1)^2 = 25 \implies ae_1 = 5
$$

**Step 3:** Solve for $a$ and $b$:

$$
a = \frac{5}{e_1} = \frac{5}{5/3} = 3
$$

$$
b^2 = a^2(e_1^2 - 1) = 9\left(\frac{25}{9} - 1\right) = 16
$$

Thus, the equation of the hyperbola is:

$$
\frac{x^2}{9} - \frac{y^2}{16} = 1
$$

---

## Position of a Point $P(x_1, y_1)$ With Respect to a Hyperbola

Consider the standard hyperbola in $S = 0$ form:

$$
S \equiv \frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0
$$

For any point $P(x_1, y_1)$, define:

$$
S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1
$$

**Geometric Meaning of "Inside" and "Outside":**
Unlike an ellipse, the **inside** (within) of a hyperbola consists of the two disconnected regions that contain the foci, whereas the **outside** (without) is the central region containing the origin $(0, 0)$ and the conjugate axis.

**Proof:**

Suppose $P(x_1, y_1)$ lies in the first quadrant and consider a point $Q(x_1, y_2)$ directly on the hyperbola with the same $x$-coordinate ($y_2 \ge 0$). Since $Q$ lies on the hyperbola:

$$
\frac{x_1^2}{a^2} - \frac{y_2^2}{b^2} = 1 \implies y_2^2 = b^2\left(\frac{x_1^2}{a^2} - 1\right)
$$

Now, if $P(x_1, y_1)$ lies **outside** the hyperbola, it is farther from the $x$-axis than $Q(x_1, y_2)$ is (or $x_1$ lies in $(-a, a)$ where no real $y_2$ exists). In the region $|x_1| \ge a$:

$$
y_1^2 > y_2^2 \implies y_1^2 > b^2\left(\frac{x_1^2}{a^2} - 1\right) \implies \frac{y_1^2}{b^2} > \frac{x_1^2}{a^2} - 1 \implies \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1 < 0
$$

Thus, $S_1 < 0$ when $P$ lies outside. By the exact same inequality reversed, $S_1 > 0$ when $P$ lies inside, and $S_1 = 0$ when $P$ lies on the hyperbola.

| Value of $S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1$ | Position of $P(x_1, y_1)$ | Quick Check with Origin $(0, 0)$ |
| :--- | :--- | :--- |
| $S_1 > 0$ | **Inside** (within the focal branches) |   |
| $S_1 = 0$ | **On** the hyperbola |   |
| $S_1 < 0$ | **Outside** (central region) | At $(0, 0)$, $S_1 = -1 < 0$ (outside) |

### Example 4: Position of a Point Relative to a Standard Hyperbola

Find the position of the point $(2, 4)$ relative to the hyperbola $3x^2 - 5y^2 = 15$.

**Idea / Strategy:** Rewrite the hyperbola as $S = 3x^2 - 5y^2 - 15 = 0$ (keeping the $x^2$ coefficient positive) and evaluate $S_1$ at $(2, 4)$.

**Step 1:** Write the equation in $S = 0$ form with the $x^2$ term positive:

$$
S \equiv 3x^2 - 5y^2 - 15 = 0
$$

(Dividing by $15$ gives $\frac{x^2}{5} - \frac{y^2}{3} - 1 = 0$; since $15 > 0$, multiplying by $15$ preserves the sign of $S_1$.)

**Step 2:** Substitute $x_1 = 2$ and $y_1 = 4$:

$$
S_1 = 3(2)^2 - 5(4)^2 - 15 = 3(4) - 5(16) - 15 = 12 - 80 - 15 = -83
$$

**Step 3:** Conclude from the sign of $S_1$:

Since $S_1 = -83 < 0$, the point $(2, 4)$ lies **outside** the hyperbola.

### Example 5: Position of a Point Relative to a Shifted Hyperbola

Find the position of the point $(-1, 2)$ relative to the hyperbola $(x - 1)^2 - 2(y + 1)^2 = 1$.

**Idea / Strategy:** For a shifted hyperbola $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} - 1 = 0$, the exact same $S_1$ sign rule applies.

**Step 1:** Write $S = 0$ with the $(x - 1)^2$ term positive:

$$
S \equiv (x - 1)^2 - 2(y + 1)^2 - 1 = 0
$$

**Step 2:** Substitute $x_1 = -1$ and $y_1 = 2$:

$$
S_1 = (-1 - 1)^2 - 2(2 + 1)^2 - 1 = (-2)^2 - 2(3)^2 - 1 = 4 - 18 - 1 = -15
$$

**Step 3:** Conclude from the sign of $S_1$:

Since $S_1 = -15 < 0$, the point $(-1, 2)$ lies **outside** the hyperbola.

### Example 6: Finding Parameter Values for an Interior Point (JEE Level)

Find all real values of $k$ such that the point $(k, 2)$ lies inside the hyperbola $\frac{x^2}{9} - \frac{y^2}{4} = 1$. Also determine the position when $k = 3\sqrt{2}$.

**Idea / Strategy:** Set $S_1 > 0$ for the point $(k, 2)$ and solve the resulting quadratic inequality in $k$.

**Step 1:** Form the expression $S_1$ for $(k, 2)$:

$$
S_1 = \frac{k^2}{9} - \frac{2^2}{4} - 1 = \frac{k^2}{9} - 1 - 1 = \frac{k^2}{9} - 2
$$

**Step 2:** Apply the condition for an interior point ($S_1 > 0$):

$$
\frac{k^2}{9} - 2 > 0 \implies \frac{k^2}{9} > 2 \implies k^2 > 18
$$

Taking square roots on both sides:

$$
|k| > 3\sqrt{2} \implies k \in (-\infty, -3\sqrt{2}) \cup (3\sqrt{2}, \infty)
$$

**Step 3:** Check the boundary case $k = 3\sqrt{2}$:

$$
S_1 = \frac{(3\sqrt{2})^2}{9} - 2 = \frac{18}{9} - 2 = 0
$$

Thus, when $k = 3\sqrt{2}$, the point $(3\sqrt{2}, 2)$ lies **on** the hyperbola.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Conjugate hyperbola | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$ | Conjugate to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ ($a, b > 0$) |
| Conjugate eccentricity | $e_2 = \sqrt{1 + \frac{a^2}{b^2}}$ | $e_2 > 1$ |
| Eccentricity relation | $\frac{1}{e_1^2} + \frac{1}{e_2^2} = 1$ | $e_1, e_2 > 1$ |
| Foci square & concyclicity | $ae_1 = be_2$ | Foci $(\pm ae_1, 0), (0, \pm be_2)$ lie on $x^2 + y^2 = a^2e_1^2$ |
| Point position $S_1$ | $S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1$ | $S_1 > 0$: inside; $S_1 = 0$: on; $S_1 < 0$: outside |

---

## Common Mistakes and JEE Traps

1. **Confusing "Inside" and "Outside" for a Hyperbola**
   - **Wrong:** Assuming $S_1 < 0$ means inside (like a circle $x^2 + y^2 - r^2 < 0$ or ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} - 1 < 0$).
   - **Right:** For a hyperbola written as $\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$, the origin $(0, 0)$ gives $S_1 = -1 < 0$ and lies in the central gap *outside* the branches. Therefore, $S_1 < 0$ is **outside** and $S_1 > 0$ is **inside** (the regions containing the foci).

2. **Forgetting to Normalize the Sign of $S$ Before Testing a Point**
   - **Wrong:** Writing $S \equiv 15 - 3x^2 + 5y^2 = 0$ and concluding $S_1 > 0$ means inside.
   - **Right:** Always keep the $x^2$ term positive (standard form $\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$) before using the $S_1 > 0$ (inside) / $S_1 < 0$ (outside) rule.

3. **Swapping $a$ and $b$ in the Conjugate Hyperbola's Eccentricity**
   - **Wrong:** Using $e_2 = \sqrt{1 + \frac{b^2}{a^2}}$ for $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$.
   - **Right:** In $\frac{y^2}{b^2} - \frac{x^2}{a^2} = 1$, the semi-transverse axis is $b$ and the semi-conjugate axis is $a$, so $e_2 = \sqrt{1 + \frac{a^2}{b^2}}$.

---

## Quick Check (Try It Yourself)

1. Find the eccentricity of the conjugate hyperbola to $\frac{x^2}{16} - \frac{y^2}{9} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 16$ and $b^2 = 9$.

For the original hyperbola, $e_1 = \sqrt{1 + \frac{9}{16}} = \frac{5}{4}$.

For the conjugate hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = -1$:

$$e_2 = \sqrt{1 + \frac{a^2}{b^2}} = \sqrt{1 + \frac{16}{9}} = \sqrt{\frac{25}{9}} = \frac{5}{3}$$

(Check: $\frac{1}{e_1^2} + \frac{1}{e_2^2} = \frac{16}{25} + \frac{9}{25} = 1$.)

</details>

2. Determine whether the point $(5, 2)$ lies inside, on, or outside the hyperbola $\frac{x^2}{9} - \frac{y^2}{4} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Evaluate $S_1 = \frac{x_1^2}{9} - \frac{y_1^2}{4} - 1$ at $(5, 2)$:

$$
S_1 = \frac{5^2}{9} - \frac{2^2}{4} - 1 = \frac{25}{9} - 1 - 1 = \frac{25}{9} - 2 = \frac{7}{9} > 0
$$

Since $S_1 > 0$, the point $(5, 2)$ lies **inside** the hyperbola.

</details>

3. If the foci of a hyperbola and its conjugate hyperbola form a square of side length $4\sqrt{2}$, find the radius of the circle passing through all four foci.

<details>
<summary>Show Answer & Explanation</summary>

Let the foci be $(\pm ae_1, 0)$ and $(0, \pm be_2)$ with $ae_1 = be_2 = r$. Since they form a square of side length $s = 4\sqrt{2}$, the distance between $(ae_1, 0)$ and $(0, be_2)$ is:

$$
\sqrt{r^2 + r^2} = r\sqrt{2} = 4\sqrt{2} \implies r = 4
$$

Since all four foci lie at distance $r = 4$ from the origin $(0, 0)$, the circle passing through them has radius **$4$**.

</details>

