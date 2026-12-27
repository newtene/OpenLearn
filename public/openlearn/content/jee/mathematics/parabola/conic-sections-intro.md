# Introduction to Conic Sections and General Equation

## Introduction

Have you ever noticed the shape of a satellite dish, the path of a thrown cricket ball, or the elliptical orbit of Earth around the Sun? All of these curves belong to a single mathematical family called **conic sections** (or simply **conics**). They get their name because every one of them circles, ellipses, parabolas, and hyperbolas can be obtained simply by slicing a cone with a flat plane at different angles.

In JEE Mathematics, mastering the general second-degree equation and how it classifies different conics is essential. Before you study the parabola, ellipse, or hyperbola individually, you need to understand how they are unified under one geometric picture and one algebraic equation:

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

**Prerequisites:** Basic coordinate geometry (distance formula, perpendicular distance from a point to a line, and equations of straight lines) and familiarity with $2 \times 2$ / $3 \times 3$ determinants.

---

## Geometrical Interpretation of Conic Sections

Imagine a double right circular cone (two identical cones placed tip-to-tip along a common vertical axis). Let:

- $\phi$ be the **semi-vertical angle** of the cone (the angle between the vertical axis and any generator/slant edge of the cone, where $0^\circ < \phi < 90^\circ$).
- $\theta$ be the **angle made by the cutting plane $P$ with the vertical axis** of the cone ($0^\circ \le \theta \le 90^\circ$).

Depending on whether the plane passes through the vertex of the cone or not, we get two completely different families of sections.

### Case I: Plane $P$ Does Not Pass Through the Vertex

When the plane slices the cone without touching the vertex, it produces smooth **non-degenerate curves**:

| Condition on $\theta$ and $\phi$ | Resulting Conic Section | Geometric Intuition |
| :--- | :--- | :--- |
| $\theta = 90^\circ$ | **Circle** | The plane is perpendicular to the axis (horizontal cut), slicing one cone in a closed symmetric loop. |
| $\phi < \theta < 90^\circ$ | **Ellipse** | The plane is tilted, but still cuts across all generators of one cone, forming a stretched closed loop. |
| $\theta = \phi$ | **Parabola** | The plane is parallel to a generator of the cone, so it never closes and forms a single open curve. |
| $0^\circ \le \theta < \phi$ | **Hyperbola** | The plane is steeper than the generator, so it slices through **both** the upper and lower cones, creating two open branches. |

### Case II: Plane $P$ Passes Through the Vertex

When the plane passes directly through the vertex of the cone, the curve collapses into **degenerate conics** (pairs of straight lines):

| Condition on $\theta$ and $\phi$ | Resulting Section | Geometric Intuition |
| :--- | :--- | :--- |
| $\theta > \phi$ | **Two imaginary lines** | The plane only touches the cone at the single point (the vertex); no real lines lie on the cone's surface. |
| $\theta = \phi$ | **Two real and coincident lines** | The plane is tangent to the cone along a single generator line. |
| $\theta < \phi$ | **Two real and distinct lines** | The plane slices through the cone along two distinct generator lines intersecting at the vertex. |

### Example 1: Identifying a Conic from Cone and Plane Angles (Easy)

A double cone has semi-vertical angle $\phi = 35^\circ$. A plane $P$ that does **not** pass through the vertex intersects the cone at an angle $\theta = 60^\circ$ with the vertical axis. Identify the conic section formed.

**Idea / Strategy:** Check whether the plane passes through the vertex (Case I vs. Case II), then compare $\theta$ with $\phi$ and $90^\circ$.

**Step 1:** Since the plane does not pass through the vertex, we are in **Case I**.

**Step 2:** Compare the given angles: $\phi = 35^\circ$ and $\theta = 60^\circ$. Notice that:

$$
\phi < \theta < 90^\circ \quad (35^\circ < 60^\circ < 90^\circ)
$$

**Step 3:** From Case I, when $\phi < \theta < 90^\circ$, the plane cuts completely across one nappe of the cone at an oblique angle, forming an **ellipse**.

### Example 2: Degenerate Conic at the Vertex (Medium)

A plane $P$ passes through the vertex of a double cone with semi-vertical angle $\phi = 45^\circ$. Determine the nature of the intersection when:
1. $\theta = 45^\circ$
2. $\theta = 20^\circ$
3. $\theta = 75^\circ$

**Idea / Strategy:** Since the plane passes through the vertex, apply **Case II** by comparing $\theta$ with $\phi = 45^\circ$.

1. When $\theta = 45^\circ = \phi$, the plane is tangent to the cone along a generator, giving **two real and coincident lines**.
2. When $\theta = 20^\circ < \phi$, the plane cuts through both nappes along two generators, giving **two real and distinct lines** intersecting at the vertex.
3. When $\theta = 75^\circ > \phi$, the plane meets the cone only at the vertex, giving **two imaginary lines** (a single real point at the vertex).

---

## Mathematical Definition: Focus, Directrix, and Eccentricity

To work with conics in coordinate geometry, we translate the 3D cone picture into a 2D locus definition.

![Diagram of a parabola showing its focus F, directrix L, and equal distances from points on the curve to F and L](assets/parabola-focus-directrix.webp)
*Figure: Focal-directrix property of a conic illustrated for a parabola (e = 1).*

A **conic section** (or **conic**) is the locus of a point $P$ moving in a plane such that the ratio of its distance from a fixed point $S$ to its perpendicular distance from a fixed straight line is a constant:

$$
\frac{PS}{PM} = \text{constant} = e
$$

Here are the five foundational terms you must know:

- **Focus ($S$):** The fixed point $S(\alpha, \beta)$.
- **Directrix:** The fixed straight line $\ell x + my + n = 0$.
- **Eccentricity ($e$):** The constant non-negative ratio $e = \frac{PS}{PM}$.
- **Axis:** The straight line passing through the focus $S$ and perpendicular to the directrix.
- **Vertex:** A point of intersection of the conic with its axis.

### Example 3: Finding the Axis and Checking the Definition (Easy)

A conic has focus $S(2, 3)$ and directrix $3x - 4y + 7 = 0$. Find the equation of the axis of the conic.

**Idea / Strategy:** The axis passes through the focus $S$ and is perpendicular to the directrix.

**Step 1:** Find the slope of the directrix $3x - 4y + 7 = 0$:

$$
4y = 3x + 7 \implies y = \frac{3}{4}x + \frac{7}{4}
$$

So the slope of the directrix is $m_d = \frac{3}{4}$.

**Step 2:** Since the axis is perpendicular to the directrix, the slope of the axis is:

$$
m_{\text{axis}} = -\frac{1}{m_d} = -\frac{4}{3}
$$

**Step 3:** Use point-slope form through the focus $S(2, 3)$:

$$
y - 3 = -\frac{4}{3}(x - 2)
$$

$$
3y - 9 = -4x + 8 \implies 4x + 3y - 17 = 0
$$

Thus, the equation of the axis is $4x + 3y - 17 = 0$.

---

## General Equation of a Conic

Using the focal-directrix property, we can derive the general equation of any conic in the $xy$-plane.

Let $P(x, y)$ be any point on the conic with focus $S(\alpha, \beta)$, directrix $\ell x + my + n = 0$, and eccentricity $e$.

**Step 1:** Write $PS$ using the distance formula:

$$
PS = \sqrt{(x - \alpha)^2 + (y - \beta)^2}
$$

**Step 2:** Write $PM$ using the perpendicular distance from $P(x, y)$ to the line $\ell x + my + n = 0$:

$$
PM = \frac{|\ell x + my + n|}{\sqrt{\ell^2 + m^2}}
$$

**Step 3:** Apply the definition $PS = e \cdot PM$ and square both sides (since both sides are non-negative):

$$
PS^2 = e^2 PM^2
$$

$$
(x - \alpha)^2 + (y - \beta)^2 = e^2 \frac{(\ell x + my + n)^2}{\ell^2 + m^2}
$$

**Step 4:** Multiply through by $(\ell^2 + m^2)$ and expand. Every term has degree at most $2$ in $x$ and $y$, so this always simplifies to the **general second-degree equation**:

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

To classify what curve this equation represents, we compute the **discriminant $\Delta$**:

$$
\Delta \equiv abc + 2fgh - af^2 - bg^2 - ch^2
$$

Notice how the geometric condition (whether the focus lies on the directrix or not) maps directly to whether $\Delta = 0$ or $\Delta \neq 0$:

```mermaid
flowchart TD
    A["General Equation: ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0"] --> B{"Check Discriminant Delta"}
    B -->|"Delta = 0 (Focus on Directrix)"| C["Degenerate: Pair of Straight Lines"]
    C -->|"e > 1"| C1["Real & Distinct Lines intersecting at S"]
    C -->|"e = 1"| C2["Real & Coincident Lines perpendicular to directrix"]
    C -->|"e < 1"| C3["Imaginary Lines (only point S is real)"]
    B -->|"Delta != 0 (Focus NOT on Directrix)"| D["Non-Degenerate Conic"]
    D -->|"e = 1, h^2 = ab"| D1["Parabola"]
    D -->|"0 < e < 1, h^2 < ab"| D2["Ellipse"]
    D -->|"e > 1, h^2 > ab"| D3["Hyperbola"]
    D -->|"e = 0, h = 0, a = b != 0"| D4["Circle"]
```

### Example 4: Deriving the Locus When the Directrix Is the $y$-Axis and Focus Is the Origin (Easy)

Find the equation of the conic whose directrix is the $y$-axis ($x = 0$), focus is the origin $S(0, 0)$, and eccentricity is $e$.

**Idea / Strategy:** Apply $PS^2 = e^2 PM^2$ directly for any point $P(x, y)$ on the locus.

**Step 1:** Distance from $P(x, y)$ to the focus $S(0, 0)$:

$$
PS^2 = (x - 0)^2 + (y - 0)^2 = x^2 + y^2
$$

**Step 2:** Perpendicular distance from $P(x, y)$ to the $y$-axis ($x = 0$):

$$
PM = |x| \implies PM^2 = x^2
$$

**Step 3:** Substitute into $PS^2 = e^2 PM^2$:

$$
x^2 + y^2 = e^2 x^2
$$

$$
y^2 = x^2(e^2 - 1)
$$

**Domain / Edge-Case Check:** Notice that the focus $(0, 0)$ lies on the directrix $x = 0$! This means we are actually in Case I ($\Delta = 0$), so $y^2 = (e^2 - 1)x^2$ represents a pair of straight lines through the origin:
- If $e > 1$, $e^2 - 1 > 0$, giving two real and distinct lines $y = \pm \sqrt{e^2 - 1}\,x$.
- If $e = 1$, $y^2 = 0$, giving two coincident lines $y = 0$ (the $x$-axis, perpendicular to the $y$-axis).
- If $e < 1$, $e^2 - 1 < 0$, so $y^2 = -(1 - e^2)x^2$ has only the real solution $(0, 0)$ (two imaginary lines).

---

## Case I: Focus Lies on the Directrix ($\Delta = 0$)

When the focus $S$ lies on the directrix, the discriminant vanishes ($\Delta = 0$), and the general equation represents a **pair of straight lines**.

Why? Consider any point $P$ on the locus and drop a perpendicular $PM$ onto the directrix. Since $S$ also lies on the directrix, $\triangle PMS$ is a right-angled triangle at $M$. If $\theta$ is the angle between $PS$ and the directrix ($SM$), then:

$$
\sin\theta = \frac{PM}{PS} \implies e = \frac{PS}{PM} = \csc\theta
$$

Because $0^\circ < \theta \le 90^\circ$ (for a non-zero perpendicular), $\sin\theta$ can only take values in $(0, 1]$, which gives three subcases:

1. **If $e > 1$:** Then $\sin\theta = \frac{1}{e} < 1$, which is valid and gives an acute angle $\theta$. By symmetry on both sides of the directrix, the locus consists of **two real and distinct straight lines** $L_1$ and $L_2$ intersecting at $S$, each making angle $\theta$ with the directrix.
2. **If $e = 1$:** Then $\sin\theta = 1 \implies \theta = 90^\circ$. The two lines merge into **two real and coincident lines** passing through $S$ and perpendicular to the directrix.
3. **If $e < 1$:** Then $\sin\theta = \frac{1}{e} > 1$, which is impossible for any real angle $\theta$. Thus, the locus represents **two imaginary lines** (no real points other than $S$ satisfy the equation).

### Example 5: Locus When Focus Lies on Directrix with $e = 4$ (Medium)

Find the nature of the locus of a point $P$ that moves such that the ratio of its distance from $(0, 3)$ to its perpendicular distance from the line $x - 3y + 9 = 0$ is $4$.

**Idea / Strategy:** Always check first whether the focus lies on the directrix before expanding the algebra!

**Step 1:** Substitute the focus $S(0, 3)$ into the directrix equation $x - 3y + 9 = 0$:

$$
0 - 3(3) + 9 = 0 - 9 + 9 = 0
$$

Since the focus $(0, 3)$ satisfies the line equation, the focus **lies on the directrix** ($\Delta = 0$).

**Step 2:** Check the given eccentricity:

$$
e = 4 > 1
$$

**Step 3:** Since the focus lies on the directrix and $e > 1$, the locus is a **pair of real and distinct straight lines** intersecting at $(0, 3)$.

---

## Case II: Focus Does Not Lie on the Directrix ($\Delta \neq 0$)

When the focus $S$ does **not** lie on the directrix, $\Delta \neq 0$, and the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ represents a genuine **non-degenerate conic**. We classify it using the eccentricity $e$ and the quadratic-part discriminant $h^2 - ab$:

![Plot comparing an ellipse, parabola, and hyperbola sharing the same focus and directrix for eccentricities 1/2, 1, and 2](assets/conic-eccentricity-comparison.webp)
*Figure: Comparison of non-degenerate conics sharing a focus and directrix as eccentricity e varies.*

| Conic Section | Eccentricity ($e$) | $\Delta$ Condition | Algebraic Condition on $a, b, h$ |
| :--- | :--- | :--- | :--- |
| **Parabola** | $e = 1$ | $\Delta \neq 0$ | $h^2 = ab$ |
| **Ellipse** | $0 < e < 1$ | $\Delta \neq 0$ | $h^2 < ab$ (if $h = 0$, then $a \neq b$) |
| **Hyperbola** | $e > 1$ | $\Delta \neq 0$ | $h^2 > ab$ |
| **Circle** | $e = 0$ | $\Delta \neq 0$ | $h = 0$ and $a = b \neq 0$ |

### Example 6: Identifying a Conic from Its General Equation (Medium)

Identify the conic represented by the equation:

$$
x^2 + 2y^2 - 2xy + 8x + 10y - 36 = 0
$$

**Idea / Strategy:** Compare with $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ to extract $a, b, h, g, f, c$. First check $\Delta \neq 0$ to rule out a pair of lines, then check $h^2 - ab$.

**Step 1:** Read off the coefficients carefully (remember $2h$, $2g$, $2f$ have a factor of $2$):

$$
a = 1, \quad b = 2, \quad 2h = -2 \implies h = -1
$$

$$
2g = 8 \implies g = 4, \quad 2f = 10 \implies f = 5, \quad c = -36
$$

**Step 2:** Compute the discriminant $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$:

$$
\Delta = (1)(2)(-36) + 2(5)(4)(-1) - (1)(5)^2 - (2)(4)^2 - (-36)(-1)^2
$$

$$
\Delta = -72 - 40 - 25 - 32 + 36 = -133 \neq 0
$$

Since $\Delta \neq 0$, the equation does not represent a pair of straight lines.

**Step 3:** Compare $h^2$ and $ab$:

$$
h^2 = (-1)^2 = 1, \quad ab = (1)(2) = 2
$$

Since $h^2 < ab$ ($1 < 2$) and $\Delta \neq 0$, the given equation represents an **ellipse**.

### Example 7: Finding the Unknown Parameter for a Given Conic Type (JEE Level)

For what value of $\lambda$ does the equation $4x^2 + \lambda xy + 9y^2 + 8x - 12y + 7 = 0$ represent a **parabola** (assuming $\Delta \neq 0$)?

**Idea / Strategy:** For a parabola with $\Delta \neq 0$, we need $h^2 = ab$.

**Step 1:** Identify $a$, $b$, and $h$ from $4x^2 + \lambda xy + 9y^2 + 8x - 12y + 7 = 0$:

$$
a = 4, \quad b = 9, \quad 2h = \lambda \implies h = \frac{\lambda}{2}
$$

**Step 2:** Apply the parabola condition $h^2 = ab$:

$$
\left(\frac{\lambda}{2}\right)^2 = (4)(9) = 36
$$

$$
\frac{\lambda^2}{4} = 36 \implies \lambda^2 = 144 \implies \lambda = \pm 12
$$

**Step 3 (Domain / Degeneracy Check):** Verify $\Delta \neq 0$ for $\lambda = \pm 12$ (here $g = 4$, $f = -6$, $c = 7$).

- For $\lambda = 12$ ($h = 6$): notice $4x^2 + 12xy + 9y^2 = (2x + 3y)^2$, while the linear part is $8x - 12y = 4(2x - 3y)$, which is **not** proportional to $2x + 3y$. Hence $\Delta \neq 0$ and it is a valid parabola.
- For $\lambda = -12$ ($h = -6$): $4x^2 - 12xy + 9y^2 = (2x - 3y)^2$, and the linear part is $8x - 12y = 4(2x - 3y)$. Completing the square gives $(2x - 3y)^2 + 4(2x - 3y) + 7 = (2x - 3y + 2)^2 + 3 = 0$, which has no real solutions (parallel imaginary lines, $\Delta = 0$)! Let's confirm $\Delta$ for $h = -6$:

$$
\Delta = (4)(9)(7) + 2(-6)(4)(-6) - 4(-6)^2 - 9(4)^2 - 7(-6)^2 = 252 + 288 - 144 - 144 - 252 = 0
$$

Thus, $\lambda = -12$ gives $\Delta = 0$ (degenerate), and **only $\lambda = 12$** gives a genuine parabola! Always check $\Delta \neq 0$.

---

## Quick Formula Summary

| Concept | Formula / Relation | Condition / Domain |
| :--- | :--- | :--- |
| **Focal-Directrix Definition** | $\frac{PS}{PM} = e$ | $e \ge 0$, $P(x, y)$ on conic |
| **General Equation of a Conic** | $(x-\alpha)^2 + (y-\beta)^2 = e^2 \frac{(\ell x + my + n)^2}{\ell^2 + m^2}$ | Focus $(\alpha, \beta)$, Directrix $\ell x + my + n = 0$ |
| **Second-Degree Form** | $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ | General conic in $xy$-plane |
| **Discriminant ($\Delta$)** | $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$ | $\Delta = 0$ (degenerate), $\Delta \neq 0$ (non-degenerate) |
| **Degenerate Conics ($\Delta = 0$)** | $e = \csc\theta$ | $e > 1$ (distinct lines), $e = 1$ (coincident), $e < 1$ (imaginary) |
| **Parabola** | $e = 1$, $\Delta \neq 0$, $h^2 = ab$ | Single open curve |
| **Ellipse** | $0 < e < 1$, $\Delta \neq 0$, $h^2 < ab$ | If $h = 0$, then $a \neq b$ |
| **Hyperbola** | $e > 1$, $\Delta \neq 0$, $h^2 > ab$ | Two open branches |
| **Circle** | $e = 0$, $\Delta \neq 0$, $h = 0$, $a = b \neq 0$ | Special case of ellipse |

---

## Common Mistakes and JEE Traps

1. **Forgetting to check $\Delta \neq 0$ before classifying**
   - **Wrong:** Seeing $h^2 = ab$ in $4x^2 - 12xy + 9y^2 + 8x - 12y + 7 = 0$ and immediately calling it a parabola.
   - **Right:** Always check $\Delta \neq 0$ first. If $\Delta = 0$, the equation represents a pair of straight lines (real, coincident, or imaginary), regardless of $h^2 - ab$.

2. **Dropping the factor of $2$ in $2h, 2g, 2f$**
   - **Wrong:** Taking $h = -2$, $g = 8$, $f = 10$ from $x^2 + 2y^2 - 2xy + 8x + 10y - 36 = 0$.
   - **Right:** Divide the coefficients of $xy$, $x$, and $y$ by $2$: $h = -1$, $g = 4$, $f = 5$.

3. **Not checking if the focus lies on the directrix in locus problems**
   - **Wrong:** Expanding $(x - 0)^2 + (y - 3)^2 = 16 \frac{(x - 3y + 9)^2}{10}$ blindly and trying to classify it as a hyperbola just because $e = 4 > 1$.
   - **Right:** Plug the focus $(0, 3)$ into $x - 3y + 9 = 0$ first. Since it satisfies the line, $\Delta = 0$, and $e > 1$ means it is a **pair of real and distinct straight lines**, not a hyperbola.

---

## Quick Check (Try It Yourself)

1. A plane passing through the vertex of a double cone (semi-vertical angle $\phi = 30^\circ$) makes an angle $\theta = 25^\circ$ with the vertical axis. What is the section obtained?

<details>
<summary>Show Answer & Explanation</summary>

Since the plane passes through the vertex, we are in **Case II**. Here $\theta = 25^\circ < 30^\circ = \phi$, so the section is **two real and distinct straight lines** intersecting at the vertex.

</details>

2. Determine the conic represented by $2x^2 + 2y^2 - 4x + 8y + 5 = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 2$, $b = 2$, $h = 0$, $g = -2$, $f = 4$, $c = 5$.
First compute $\Delta$:

$$\Delta = (2)(2)(5) + 2(4)(-2)(0) - 2(4)^2 - 2(-2)^2 - 5(0)^2 = 20 + 0 - 32 - 8 - 0 = -20 \neq 0$$

Since $\Delta \neq 0$, $h = 0$, and $a = b = 2 \neq 0$, the equation represents a **circle**.

</details>

3. A point moves such that the ratio of its distance from $(1, 2)$ to its perpendicular distance from $2x - y = 0$ is $\frac{1}{2}$. What is the locus?

<details>
<summary>Show Answer & Explanation</summary>

Check if the focus $(1, 2)$ lies on the directrix $2x - y = 0$:

$$
2(1) - 2 = 0
$$

Yes, the focus lies on the directrix ($\Delta = 0$). Since $e = \frac{1}{2} < 1$, the locus represents **two imaginary lines** (no real points other than $(1, 2)$ satisfy the condition).

</details>

