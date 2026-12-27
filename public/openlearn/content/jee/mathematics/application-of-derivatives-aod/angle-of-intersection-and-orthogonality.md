# Angle of Intersection of Two Curves and Orthogonality

## Introduction

When two roads cross at an intersection, the angle at which they meet determines how sharply a driver must turn. Even if the roads are curved, right at the crossing point each road looks like a straight line its **tangent**. In coordinate geometry and calculus, the **angle of intersection of two curves** is built on this exact idea: we zoom in to the point of intersection and measure the angle between their tangents.

Understanding how curves intersect is essential for JEE Mathematics (Application of Derivatives) and plays a major role in physics and engineering for example, electric field lines and equipotential surfaces always intersect at $90^\circ$ (they are **orthogonal**).

**Prerequisites:**
- Finding $\frac{dy}{dx}$ using standard differentiation and implicit differentiation.
- Interpreting $\frac{dy}{dx}$ at a point $(x_1, y_1)$ as the slope $m$ of the tangent to the curve at that point.
- The formula for the angle $\theta$ between two straight lines with slopes $m_1$ and $m_2$.

---

## Angle of Intersection of Two Curves

### Intuition and Definition

Suppose two smooth curves $C_1: y = f_1(x)$ and $C_2: y = f_2(x)$ intersect at a common point $P(x_1, y_1)$. If we zoom in very closely around $P$, each curve becomes indistinguishable from its tangent line at $P$.

Therefore, the **angle of intersection** $\theta$ of two curves at a point of intersection $P$ is defined as the acute angle between the two **tangents** to the curves at $P$ (or equivalently, the angle between their **normals** at $P$, since each normal is perpendicular to its respective tangent).

### Formula and Derivation

Let the two curves intersect at $P(x_1, y_1)$.
1. Let the tangent to the first curve at $P$ make an angle $\alpha_1$ with the positive $x$-axis, so its slope is:

$$
m_1 = \left(\frac{dy_1}{dx}\right)_P = \tan\alpha_1
$$

2. Let the tangent to the second curve at $P$ make an angle $\alpha_2$ with the positive $x$-axis, so its slope is:

$$
m_2 = \left(\frac{dy_2}{dx}\right)_P = \tan\alpha_2
$$

The angle between these two tangents is $|\alpha_1 - \alpha_2|$. Using the trigonometric identity for $\tan(\alpha_1 - \alpha_2)$:

$$
\tan(\alpha_1 - \alpha_2) = \frac{\tan\alpha_1 - \tan\alpha_2}{1 + \tan\alpha_1 \tan\alpha_2} = \frac{m_1 - m_2}{1 + m_1 m_2}
$$

Since we take the acute angle $\theta \in \left[0, \frac{\pi}{2}\right]$ as the angle of intersection, we take the absolute value:

$$
\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|
$$

**Special Cases to Watch:**
- **Curves touch each other ($\theta = 0^\circ$):** If $m_1 = m_2$, then $\tan\theta = 0$, so the curves share a common tangent at $P$.
- **Perpendicular intersection ($\theta = 90^\circ$):** If $1 + m_1 m_2 = 0$ (that is, $m_1 m_2 = -1$), then $\tan\theta$ is undefined and $\theta = \frac{\pi}{2}$.
- **Vertical tangent:** If one tangent is vertical (slope undefined, $\frac{dx}{dy} = 0$) and the other has finite slope $m_2$, then the angle between them satisfies $\tan\theta = \frac{1}{|m_2|}$ (or $\theta = \frac{\pi}{2}$ if $m_2 = 0$).

---

### Example 1: Angle of Intersection of Two Parabolas at a Given Point

Find the angle of intersection between the curves $x^2 = 32y$ and $y^2 = 4x$ at the point $(16, 8)$.

**Idea / Strategy:** First verify that $(16, 8)$ lies on both curves. Then differentiate each equation implicitly to find the tangent slopes $m_1$ and $m_2$ at $(16, 8)$, and substitute them into the $\tan\theta$ formula.

**Step 1: Verify the point of intersection**
- For $x^2 = 32y$: $16^2 = 256$ and $32(8) = 256$. Satisfied.
- For $y^2 = 4x$: $8^2 = 64$ and $4(16) = 64$. Satisfied.

**Step 2: Find the slope $m_1$ of the first curve $x^2 = 32y$**

Differentiating both sides with respect to $x$:

$$
2x = 32\frac{dy}{dx} \implies \frac{dy}{dx} = \frac{x}{16}
$$

At $(16, 8)$:

$$
m_1 = \left(\frac{dy}{dx}\right)_{(16,8)} = \frac{16}{16} = 1
$$

**Step 3: Find the slope $m_2$ of the second curve $y^2 = 4x$**

Differentiating both sides with respect to $x$:

$$
2y\frac{dy}{dx} = 4 \implies \frac{dy}{dx} = \frac{2}{y}
$$

At $(16, 8)$ (note $y = 8 \neq 0$, so the derivative is well-defined):

$$
m_2 = \left(\frac{dy}{dx}\right)_{(16,8)} = \frac{2}{8} = \frac{1}{4}
$$

**Step 4: Compute the angle of intersection $\theta$**

$$
\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right| = \left|\frac{1 - \frac{1}{4}}{1 + (1)\left(\frac{1}{4}\right)}\right| = \left|\frac{\frac{3}{4}}{\frac{5}{4}}\right| = \frac{3}{5}
$$

Therefore, the angle of intersection at $(16, 8)$ is:

$$
\theta = \tan^{-1}\left(\frac{3}{5}\right)
$$

---

## Orthogonal Curves

![Three mutually orthogonal circles with perpendicular tangent lines at their intersection points](content/jee/mathematics/circle/assets/orthogonal-circles.webp)
*Figure: Orthogonal circles intersect such that their tangent lines at every point of intersection are perpendicular.*

![A family of parabolas intersecting a family of orthogonal curves at right angles](content/jee/mathematics/differential-equations/assets/parabolas-orthogonal-trajectories.webp)
*Figure: Families of curves that intersect at right angles at every point of intersection.*

### Intuition and Definition

Two curves are said to be **orthogonal** (or to intersect orthogonally) if their angle of intersection is $90^\circ$ ($\frac{\pi}{2}$) at **every point of intersection**.

Notice the phrase **"at every point of intersection"**. If two curves cross at two points say $P$ and $Q$ and they are perpendicular at $P$ but meet at $30^\circ$ at $Q$, they are **not** orthogonal curves.

### Condition for Orthogonality

From the angle of intersection formula:

$$
\tan\theta = \left|\frac{m_1 - m_2}{1 + m_1 m_2}\right|
$$

For $\theta = 90^\circ$, the denominator must be zero:

$$
1 + m_1 m_2 = 0 \implies m_1 m_2 = -1
$$

In derivative notation, two curves are orthogonal if at **every** point of intersection $P$:

$$
\left(\frac{dy_1}{dx}\right)_P \left(\frac{dy_2}{dx}\right)_P = -1
$$

**Edge Case (Axes-Parallel Tangents):** If at an intersection point one curve has a horizontal tangent ($\frac{dy}{dx} = 0$) and the other has a vertical tangent ($\frac{dx}{dy} = 0$), their tangents are still perpendicular ($90^\circ$), even though the product $0 \times \infty$ is not directly evaluated as $m_1 m_2 = -1$. Always check the geometry at points where $\frac{dy}{dx}$ is $0$ or undefined!

---

### Example 2: Checking Orthogonality of $y^2 = x$ and $x^2 = y$

Check whether the curves $y^2 = x$ and $x^2 = y$ are orthogonal.

**Idea / Strategy:** Solve the two equations simultaneously to find **all** points of intersection. Then check the angle between their tangents at **each** intersection point.

**Step 1: Find all points of intersection**

Substitute $y = x^2$ into $y^2 = x$:

$$
(x^2)^2 = x \implies x^4 - x = 0 \implies x(x^3 - 1) = 0
$$

This gives $x = 0$ or $x = 1$.
- When $x = 0$, $y = 0^2 = 0 \implies (0, 0)$.
- When $x = 1$, $y = 1^2 = 1 \implies (1, 1)$.

So the curves intersect at two points: $(0, 0)$ and $(1, 1)$.

**Step 2: Check the angle at $(1, 1)$**

For $y^2 = x$:

$$
2y\frac{dy_1}{dx} = 1 \implies \frac{dy_1}{dx} = \frac{1}{2y}
$$

At $(1, 1)$, $m_1 = \frac{1}{2(1)} = \frac{1}{2}$.

For $x^2 = y$:

$$
\frac{dy_2}{dx} = 2x
$$

At $(1, 1)$, $m_2 = 2(1) = 2$.

Multiply the slopes:

$$
m_1 m_2 = \left(\frac{1}{2}\right)(2) = 1 \neq -1
$$

Thus, the curves are **not** orthogonal at $(1, 1)$.

**Step 3: Check the angle at $(0, 0)$**

- For $y^2 = x$, at $(0, 0)$ we have $\frac{dx}{dy} = 2y = 0$, which means the tangent is the **$y$-axis** (vertical tangent).
- For $x^2 = y$, at $(0, 0)$ we have $\frac{dy}{dx} = 2x = 0$, which means the tangent is the **$x$-axis** (horizontal tangent).

Since the $x$-axis and $y$-axis are perpendicular, the curves are orthogonal at $(0, 0)$.

**Conclusion:** Because the curves are orthogonal at $(0, 0)$ but **not** at $(1, 1)$, the curves $y^2 = x$ and $x^2 = y$ are **not orthogonal**.

---

### Example 3: Finding Parameter $a$ for Orthogonal Intersection

If the curves $y = 1 - ax^2$ and $y = x^2$ intersect orthogonally, find the value of $a$.

**Idea / Strategy:** Express the slopes $m_1$ and $m_2$ in terms of $x$, apply the orthogonality condition $m_1 m_2 = -1$ to get an equation in $a$ and $x^2$, and combine it with the intersection condition $1 - ax^2 = x^2$ to eliminate $x^2$.

**Step 1: Find the slopes of both curves**

- For $y = 1 - ax^2$:

$$
m_1 = \frac{dy_1}{dx} = -2ax
$$

- For $y = x^2$:

$$
m_2 = \frac{dy_2}{dx} = 2x
$$

**Step 2: Apply the orthogonality condition**

At any point of intersection $(x, y)$:

$$
m_1 m_2 = -1 \implies (-2ax)(2x) = -1 \implies 4ax^2 = 1 \quad \text{--- (1)}
$$

*(Note: From $4ax^2 = 1$, we must have $x \neq 0$ and $a > 0$, so neither tangent is horizontal or vertical at the intersection.)*

**Step 3: Use the intersection condition**

At the point of intersection, both $y$-values are equal:

$$
1 - ax^2 = x^2 \implies (1 + a)x^2 = 1 \quad \text{--- (2)}
$$

**Step 4: Eliminate $x^2$ to solve for $a$**

From equation (2), $x^2 = \frac{1}{1 + a}$. Substituting this into equation (1):

$$
4a\left(\frac{1}{1 + a}\right) = 1 \implies 4a = 1 + a \implies 3a = 1 \implies a = \frac{1}{3}
$$

**Step 5: Verify all intersection points**

When $a = \frac{1}{3}$, equation (2) gives $x^2 = \frac{1}{1 + 1/3} = \frac{3}{4} > 0$, so there are two real intersection points at $x = \pm\frac{\sqrt{3}}{2}$. Since $m_1 m_2 = -4ax^2$ depends only on $x^2$, the product $m_1 m_2 = -1$ holds at **both** points of intersection.

Hence, $a = \frac{1}{3}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Slope of tangent at $P(x_1, y_1)$ | $m = \left(\frac{dy}{dx}\right)_P$ | Curve must be differentiable at $P$ |
| Angle of intersection $\theta$ | $\tan\theta = \left\|\frac{m_1 - m_2}{1 + m_1 m_2}\right\|$ | $\theta \in \left[0, \frac{\pi}{2}\right]$; $1 + m_1 m_2 \neq 0$ |
| Curves touch (tangent at $P$) | $m_1 = m_2$ | $\theta = 0^\circ$ |
| Orthogonal curves | $\left(\frac{dy_1}{dx}\right)_P \left(\frac{dy_2}{dx}\right)_P = -1$ | Must hold at **every** point of intersection $P$ |
| Vertical & horizontal tangents | $\left(\frac{dx_1}{dy}\right)_P = 0$ and $\left(\frac{dy_2}{dx}\right)_P = 0$ | Curves are perpendicular ($\theta = 90^\circ$) at $P$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Checking only one intersection point** | Checking $m_1 m_2 = -1$ at $(0, 0)$ for $y^2 = x$ and $x^2 = y$, and concluding the curves are orthogonal. | Find **all** points of intersection first. If $m_1 m_2 \neq -1$ at even one intersection point (like $(1, 1)$), the curves are **not** orthogonal. |
| **Missing horizontal/vertical tangents** | Plugging $x = 0$ into $\frac{dy}{dx} = \frac{1}{2y}$ for $y^2 = x$ and assuming the curve has no tangent at $(0, 0)$. | Check $\frac{dx}{dy} = 2y = 0$ at $(0, 0)$: it is a vertical tangent ($y$-axis), which is perpendicular to a horizontal tangent ($x$-axis). |
| **Dropping the absolute value in $\tan\theta$** | Writing $\tan\theta = \frac{m_1 - m_2}{1 + m_1 m_2}$ and getting a negative value, leading to an obtuse angle. | Always use $\tan\theta = \left\|\frac{m_1 - m_2}{1 + m_1 m_2}\right\|$ so that $\theta$ is the acute angle of intersection in $\left[0, \frac{\pi}{2}\right]$. |

---

## Quick Check (Try It Yourself)

1. Find the angle of intersection of the curves $y^2 = 4x$ and $x^2 = 4y$ at the point $(4, 4)$.

<details>
<summary>Show Answer & Explanation</summary>

For $y^2 = 4x$: $2y\frac{dy}{dx} = 4 \implies \frac{dy}{dx} = \frac{2}{y}$. At $(4, 4)$, $m_1 = \frac{2}{4} = \frac{1}{2}$.

For $x^2 = 4y$: $2x = 4\frac{dy}{dx} \implies \frac{dy}{dx} = \frac{x}{2}$. At $(4, 4)$, $m_2 = \frac{4}{2} = 2$.

$$
\tan\theta = \left|\frac{2 - \frac{1}{2}}{1 + (2)\left(\frac{1}{2}\right)}\right| = \left|\frac{\frac{3}{2}}{2}\right| = \frac{3}{4}
$$

So the angle of intersection is $\theta = \tan^{-1}\left(\frac{3}{4}\right)$.

</details>

2. Determine the value of $a$ for which the curves $y = 2 - ax^2$ and $y = x^2$ intersect orthogonally.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating both curves gives $m_1 = -2ax$ and $m_2 = 2x$.

For orthogonality, $m_1 m_2 = -1 \implies -4ax^2 = -1 \implies 4ax^2 = 1$.

At the point of intersection, $2 - ax^2 = x^2 \implies (1 + a)x^2 = 2 \implies x^2 = \frac{2}{1 + a}$.

Substituting $x^2$ into $4ax^2 = 1$:

$$
4a\left(\frac{2}{1 + a}\right) = 1 \implies 8a = 1 + a \implies 7a = 1 \implies a = \frac{1}{7}
$$

</details>

3. Two curves intersect at a single point $P$, where the first curve has a horizontal tangent and the second curve has a vertical tangent. What is their angle of intersection at $P$, and are the curves orthogonal?

<details>
<summary>Show Answer & Explanation</summary>

A horizontal tangent is parallel to the $x$-axis, and a vertical tangent is parallel to the $y$-axis. Therefore, the angle between the two tangents at $P$ is $90^\circ$ ($\frac{\pi}{2}$).

Since $P$ is the only point of intersection and the angle of intersection at $P$ is $90^\circ$, the curves are **orthogonal**.

</details>

