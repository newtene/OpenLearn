# Shifting of Origin for Area Simplification

## Introduction

When finding the area enclosed between two curves, the algebra can quickly become messy if the curves are not centred at the origin $(0, 0)$. You might face equations like $x^2 + y^2 + 4x + 6y - 3 = 0$ and $x^2 + 4x = 6y + 14$, where solving for $y$ directly produces bulky square roots with linear terms inside them.

**Why it matters:** Imagine measuring the area of a rectangular table in a room. Moving the corner of your measuring tape from one corner of the room to a corner of the table does not change the size of the table it only makes the numbers much easier to read. In coordinate geometry, **shifting the origin** (translating the coordinate axes without rotating them) leaves every area completely unchanged while turning complicated, off-centre conic equations into clean standard forms.

**Prerequisites:**
- Completing the square for quadratic expressions in $x$ and $y$.
- Standard equations of a parabola, circle, and ellipse.
- Definite integration of $\sqrt{a^2 - x^2}$ and power functions $x^n$.

---

## Principle of Shifting the Origin (Translation of Axes)

If we shift the origin from $(0, 0)$ to a new point $(h, k)$ while keeping the new axes parallel to the original $x$- and $y$-axes, the old coordinates $(x, y)$ and new coordinates $(X, Y)$ are related by:

![Diagram showing translation of coordinate axes from origin O to a new shifted origin](assets/axis-translation.webp)
*Figure: Translation of coordinate axes shifts the origin without rotating the axes, preserving all lengths and areas.*

$$
x = X + h, \qquad y = Y + k
$$

Equivalently, $X = x - h$ and $Y = y - k$.

### Why Area Remains Invariant

Because the transformation $X = x - h$ and $Y = y - k$ is a pure translation (a rigid shift with no stretching or rotation):
- A horizontal step $dx = d(X + h) = dX$ has the exact same width in both frames.
- A vertical step $dy = d(Y + k) = dY$ has the exact same height in both frames.
- Any small rectangular strip of area $dx\,dy$ becomes $dX\,dY$, and the relative vertical or horizontal distance between two curves is unchanged: $f(x) - g(x) = F(X) - G(X)$.

Therefore, **the area of any bounded region is invariant under a shift of origin**.

```mermaid
flowchart TD
    A["1. Complete the square for both curves"] --> B["2. Identify common vertex or centre (h, k)"]
    B --> C["3. Substitute X = x - h and Y = y - k"]
    C --> D["4. Solve intersections, use symmetry, and integrate in (X, Y)"]
```

### Standard Area Between Two Perpendicular Parabolas

Consider two standard parabolas centred at the origin:

$$
Y^2 = 4aX \quad \text{and} \quad X^2 = 4bY \qquad (a > 0, \; b > 0)
$$

**Step-by-step derivation:**
1. **Find the intersection points:** From $X^2 = 4bY$, we have $Y = \frac{X^2}{4b}$. Substituting into $Y^2 = 4aX$:

$$
\left(\frac{X^2}{4b}\right)^2 = 4aX \implies \frac{X^4}{16b^2} = 4aX \implies X\left(X^3 - 64ab^2\right) = 0
$$

This gives $X = 0$ and $X = 4a^{1/3}b^{2/3}$.
2. **Set up the integral:** Between $X = 0$ and $X_0 = 4a^{1/3}b^{2/3}$, the upper curve is $Y = 2\sqrt{aX}$ and the lower curve is $Y = \frac{X^2}{4b}$:

$$
A = \int_{0}^{X_0} \left(2\sqrt{a}\,X^{1/2} - \frac{X^2}{4b}\right) dX = \left[\frac{4\sqrt{a}}{3}X^{3/2} - \frac{X^3}{12b}\right]_{0}^{4a^{1/3}b^{2/3}}
$$

3. **Evaluate at the upper limit:** Since $X_0^{3/2} = 8a^{1/2}b$ and $X_0^3 = 64ab^2$:

$$
A = \frac{4\sqrt{a}}{3}\left(8a^{1/2}b\right) - \frac{64ab^2}{12b} = \frac{32ab}{3} - \frac{16ab}{3} = \frac{16ab}{3}
$$

Whenever two translated parabolas share a common vertex $(h, k)$ and open along perpendicular axes, shifting the origin to $(h, k)$ immediately reduces the problem to this standard result.

### Example 1: Area Enclosed Between Two Translated Parabolas

Find the area enclosed between the parabolas $y^2 = 4(x - 2)$ and $(x - 2)^2 = 16y$.

**Idea / Strategy:** Both equations contain $(x - 2)$ and $y$, so both parabolas have their vertex at $(2, 0)$. Shift the origin to $(2, 0)$ to turn them into standard origin-centred parabolas.

**Step 1: Shift the origin.**
Let $X = x - 2$ and $Y = y$. The equations become:

$$
Y^2 = 4X \qquad \text{and} \qquad X^2 = 16Y
$$

**Step 2: Find the intersection points in the $(X, Y)$ frame.**
From $X^2 = 16Y$, we get $Y = \frac{X^2}{16}$. Substituting into $Y^2 = 4X$:

$$
\frac{X^4}{256} = 4X \implies X\left(X^3 - 1024\right) = 0
$$

So $X = 0$ or $X = 1024^{1/3} = 8 \cdot 2^{1/3}$.

**Step 3: Integrate to find the enclosed area.**
For $0 \le X \le 8 \cdot 2^{1/3}$, the upper curve is $Y = 2\sqrt{X}$ (since $Y \ge 0$ in the first quadrant) and the lower curve is $Y = \frac{X^2}{16}$:

$$
A = \int_{0}^{8 \cdot 2^{1/3}} \left(2X^{1/2} - \frac{X^2}{16}\right) dX = \left[\frac{4}{3}X^{3/2} - \frac{X^3}{48}\right]_{0}^{8 \cdot 2^{1/3}}
$$

Evaluating at $X = 8 \cdot 2^{1/3}$:
- $X^{3/2} = \left(2^{10/3}\right)^{3/2} = 2^5 = 32$
- $X^3 = 1024$

$$
A = \frac{4}{3}(32) - \frac{1024}{48} = \frac{128}{3} - \frac{64}{3} = \frac{64}{3} \text{ sq. units}
$$

**Verification with the standard formula:** Comparing $Y^2 = 4X$ and $X^2 = 16Y$ with $Y^2 = 4aX$ and $X^2 = 4bY$, we have $a = 1$ and $b = 4$. Thus:

$$
A = \frac{16ab}{3} = \frac{16(1)(4)}{3} = \frac{64}{3} \text{ sq. units}
$$

---

## Shifting Origin for Translated Circles, Parabolas, and Ellipses

When a problem asks for the **common (overlapping) area** of two conics given in general second-degree form, completing the square often reveals that they share the same centre or vertex $(h, k)$.

Shifting the origin to $(h, k)$ gives two major advantages:
1. **Reveals symmetry:** Once centred at $(0, 0)$ in the $(X, Y)$ plane, equations involving $X^2$ or $Y^2$ become symmetric about the $Y$-axis or $X$-axis, allowing you to compute half the area and double it.
2. **Simplifies integration:** Standard integrals like $\int \sqrt{R^2 - Y^2}\, dY$ or $\int \sqrt{a^2 - X^2}\, dX$ apply directly using:

$$
\int \sqrt{a^2 - t^2}\, dt = \frac{t}{2}\sqrt{a^2 - t^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{t}{a}\right) + C
$$

### Example 2: Area Common to a Shifted Circle and a Shifted Parabola

Find the area of the region common to the circle $x^2 + y^2 + 4x + 6y - 3 = 0$ and the parabola $x^2 + 4x = 6y + 14$.

**Idea / Strategy:** Complete the square for both curves to locate the centre of the circle and the vertex of the parabola, shift the origin there, and integrate along the $Y$-axis using symmetry.

**Step 1: Complete the square.**
For the circle:

$$
(x^2 + 4x + 4) + (y^2 + 6y + 9) = 3 + 4 + 9 \implies (x + 2)^2 + (y + 3)^2 = 16
$$

This is a circle with centre $(-2, -3)$ and radius $4$.

For the parabola:

$$
x^2 + 4x + 4 = 6y + 14 + 4 \implies (x + 2)^2 = 6(y + 3)
$$

This is an upward-opening parabola with vertex at $(-2, -3)$.

**Step 2: Shift the origin to $(-2, -3)$.**
Set $X = x + 2$ and $Y = y + 3$. The equations simplify to:

$$
X^2 + Y^2 = 16 \qquad \text{and} \qquad X^2 = 6Y
$$

**Step 3: Find the points of intersection.**
Substitute $X^2 = 6Y$ into $X^2 + Y^2 = 16$:

$$
Y^2 + 6Y - 16 = 0 \implies (Y + 8)(Y - 2) = 0
$$

Since $X^2 = 6Y \ge 0$, we must have $Y \ge 0$, so $Y = 2$ (rejecting $Y = -8$). Substituting $Y = 2$ back gives $X^2 = 12 \implies X = \pm 2\sqrt{3}$.

Thus, in the shifted frame, the curves intersect at $(-2\sqrt{3}, 2)$ and $(2\sqrt{3}, 2)$.

**Step 4: Set up and evaluate the area integral.**
Both curves are symmetric about the $Y$-axis ($X$ appears only as $X^2$). Splitting the right-half ($X \ge 0$) horizontally from $Y = 0$ to $Y = 4$:
- For $0 \le Y \le 2$, the right boundary is the parabola $X = \sqrt{6Y}$.
- For $2 \le Y \le 4$, the right boundary is the circle $X = \sqrt{16 - Y^2}$.

$$
A = 2 \left[ \int_{0}^{2} \sqrt{6Y}\, dY + \int_{2}^{4} \sqrt{16 - Y^2}\, dY \right]
$$

Evaluate the first integral:

$$
\int_{0}^{2} \sqrt{6}\, Y^{1/2}\, dY = \sqrt{6} \cdot \frac{2}{3}\left[Y^{3/2}\right]_{0}^{2} = \frac{2\sqrt{6}}{3}(2\sqrt{2}) = \frac{8\sqrt{3}}{3}
$$

Evaluate the second integral:

$$
\int_{2}^{4} \sqrt{16 - Y^2}\, dY = \left[\frac{Y}{2}\sqrt{16 - Y^2} + \frac{16}{2}\sin^{-1}\left(\frac{Y}{4}\right)\right]_{2}^{4}
$$

$$
= \left(0 + 8\sin^{-1}(1)\right) - \left(\frac{2}{2}\sqrt{12} + 8\sin^{-1}\left(\frac{1}{2}\right)\right) = 4\pi - \left(2\sqrt{3} + \frac{4\pi}{3}\right) = \frac{8\pi}{3} - 2\sqrt{3}
$$

Combine both parts and multiply by $2$:

$$
A = 2 \left[ \frac{8\sqrt{3}}{3} + \frac{8\pi}{3} - 2\sqrt{3} \right] = 2 \left[ \frac{2\sqrt{3}}{3} + \frac{8\pi}{3} \right] = \frac{4\sqrt{3}}{3} + \frac{16\pi}{3} \text{ sq. units}
$$

---

### Example 3: Area Common to a Shifted Parabola and a Shifted Ellipse

Find the area common to the curves $C_1: 4(y^2 - 2y) = 3x - 7$ and $C_2: (x^2 - 2x) + 4(y^2 - 2y) = -1$.

**Idea / Strategy:** Complete the square in both $x$ and $y$ to see that $C_1$ is a parabola and $C_2$ is an ellipse, both centred/vertexed at $(1, 1)$. Shift the origin to $(1, 1)$ and integrate along the $X$-axis using symmetry.

**Step 1: Complete the square.**
For $C_1$:

$$
4(y^2 - 2y + 1) = 3x - 7 + 4 \implies 4(y - 1)^2 = 3(x - 1)
$$

This is a right-opening parabola with vertex at $(1, 1)$.

For $C_2$:

$$
(x^2 - 2x + 1) + 4(y^2 - 2y + 1) = -1 + 1 + 4 \implies (x - 1)^2 + 4(y - 1)^2 = 4
$$

Dividing by $4$:

$$
\frac{(x - 1)^2}{2^2} + \frac{(y - 1)^2}{1^2} = 1
$$

This is an ellipse with centre at $(1, 1)$, semi-major axis $2$, and semi-minor axis $1$.

**Step 2: Shift the origin to $(1, 1)$.**
Let $X = x - 1$ and $Y = y - 1$. The two curves become:

$$
4Y^2 = 3X \qquad \text{and} \qquad \frac{X^2}{4} + \frac{Y^2}{1} = 1
$$

**Step 3: Find the intersection points in the $(X, Y)$ frame.**
From $4Y^2 = 3X$, we have $Y^2 = \frac{3}{4}X$. Substituting into the ellipse equation:

$$
\frac{X^2}{4} + \frac{3X}{4} = 1 \implies X^2 + 3X - 4 = 0 \implies (X + 4)(X - 1) = 0
$$

Since $4Y^2 = 3X \ge 0$, we must have $X \ge 0$, so $X = 1$ (rejecting $X = -4$).
When $X = 1$, $Y^2 = \frac{3}{4} \implies Y = \pm\frac{\sqrt{3}}{2}$.

Thus, the curves meet at $\left(1, \frac{\sqrt{3}}{2}\right)$ and $\left(1, -\frac{\sqrt{3}}{2}\right)$.

**Step 4: Set up and evaluate the area integral.**
Both curves are symmetric about the $X$-axis ($Y$ appears only as $Y^2$). Focusing on the upper half ($Y \ge 0$) from $X = 0$ to $X = 2$:
- For $0 \le X \le 1$, the upper boundary is the parabola $Y = \frac{\sqrt{3}}{2}\sqrt{X}$.
- For $1 \le X \le 2$, the upper boundary is the ellipse $Y = \frac{1}{2}\sqrt{4 - X^2}$.

$$
A = 2 \left[ \int_{0}^{1} \frac{\sqrt{3}}{2}\sqrt{X}\, dX + \int_{1}^{2} \frac{1}{2}\sqrt{4 - X^2}\, dX \right]
$$

Evaluate the first integral:

$$
\frac{\sqrt{3}}{2} \int_{0}^{1} X^{1/2}\, dX = \frac{\sqrt{3}}{2} \cdot \frac{2}{3}\left[X^{3/2}\right]_{0}^{1} = \frac{\sqrt{3}}{3}
$$

Evaluate the second integral:

$$
\frac{1}{2} \int_{1}^{2} \sqrt{4 - X^2}\, dX = \frac{1}{2} \left[\frac{X}{2}\sqrt{4 - X^2} + \frac{4}{2}\sin^{-1}\left(\frac{X}{2}\right)\right]_{1}^{2}
$$

$$
= \frac{1}{2} \left[ \left(0 + 2\sin^{-1}(1)\right) - \left(\frac{\sqrt{3}}{2} + 2\sin^{-1}\left(\frac{1}{2}\right)\right) \right] = \frac{1}{2}\left(\pi - \frac{\sqrt{3}}{2} - \frac{\pi}{3}\right) = \frac{\pi}{3} - \frac{\sqrt{3}}{4}
$$

Combine both parts and multiply by $2$:

$$
A = 2 \left[ \frac{\sqrt{3}}{3} + \frac{\pi}{3} - \frac{\sqrt{3}}{4} \right] = 2 \left[ \frac{\sqrt{3}}{12} + \frac{\pi}{3} \right] = \frac{\sqrt{3}}{6} + \frac{2\pi}{3} \text{ sq. units}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Coordinate Shift (Translation) | $x = X + h, \; y = Y + k$ | New origin at $(h, k)$, axes parallel to original |
| Area Invariance | $\iint dx\,dy = \iint dX\,dY$ | Valid for any pure translation $(h, k) \in \mathbb{R}^2$ |
| Area Between Perpendicular Parabolas | $A = \dfrac{16ab}{3}$ | $Y^2 = 4aX$ and $X^2 = 4bY$ with $a > 0, b > 0$ |
| Circle / Ellipse Strip Integral | $\int \sqrt{a^2 - t^2}\, dt = \dfrac{t}{2}\sqrt{a^2 - t^2} + \dfrac{a^2}{2}\sin^{-1}\left(\dfrac{t}{a}\right)$ | $\lvert t \rvert \le a$, $a > 0$ |

---

## Common Mistakes and JEE Traps

1. **Wrong sign when identifying $(h, k)$:**
   - **Wrong:** Seeing $(x + 2)^2 + (y + 3)^2 = 16$ and shifting the origin to $(2, 3)$.
   - **Right:** Set $X = x + 2 = 0$ and $Y = y + 3 = 0$, which places the new origin at $(-2, -3)$.

2. **Forgetting to reject extraneous intersection roots from domain constraints:**
   - **Wrong:** Solving $Y^2 + 6Y - 16 = 0$ and keeping $Y = -8$ along with $Y = 2$.
   - **Right:** Check the parabola $X^2 = 6Y$. Since $X^2 \ge 0$, we must have $Y \ge 0$, so $Y = -8$ is impossible for real $X$.

3. **Forgetting to double the integral when using symmetry:**
   - **Wrong:** Integrating only the first-quadrant half ($X \ge 0$ or $Y \ge 0$) and reporting that value as the total area.
   - **Right:** Whenever symmetry about an axis is used to restrict to $X \ge 0$ or $Y \ge 0$, multiply the resulting integral by $2$.

---

## Quick Check (Try It Yourself)

1. Find the area enclosed between the two parabolas $(y - 3)^2 = 8(x - 1)$ and $(x - 1)^2 = 8(y - 3)$.

<details>
<summary>Show Answer & Explanation</summary>

Shift the origin to $(1, 3)$ by setting $X = x - 1$ and $Y = y - 3$. The equations become:

$$Y^2 = 8X \qquad \text{and} \qquad X^2 = 8Y$$

Comparing with $Y^2 = 4aX$ and $X^2 = 4bY$, we get $a = 2$ and $b = 2$. Using the standard area formula:

$$A = \frac{16ab}{3} = \frac{16(2)(2)}{3} = \frac{64}{3} \text{ sq. units}$$

</details>

2. To simplify the system $(x + 3)^2 + (y - 2)^2 = 25$ and $(x + 3)^2 = 4(y - 2)$, where should you shift the origin, and what are the simplified equations?

<details>
<summary>Show Answer & Explanation</summary>

Shift the origin to $(-3, 2)$ by setting $X = x + 3$ and $Y = y - 2$. The simplified equations are:

$$X^2 + Y^2 = 25 \qquad \text{and} \qquad X^2 = 4Y$$

</details>

3. Find the area bounded by the parabola $(x - 2)^2 = 4(y - 1)$ and the horizontal line $y = 2$.

<details>
<summary>Show Answer & Explanation</summary>

Shift the origin to $(2, 1)$ by setting $X = x - 2$ and $Y = y - 1$. The parabola becomes $X^2 = 4Y$, and the line $y = 2$ becomes $Y = 1$.

They intersect at $X^2 = 4(1) \implies X = \pm 2$. By symmetry about the $Y$-axis:

$$
A = 2 \int_{0}^{2} \left(1 - \frac{X^2}{4}\right) dX = 2 \left[X - \frac{X^3}{12}\right]_{0}^{2} = 2\left(2 - \frac{8}{12}\right) = \frac{8}{3} \text{ sq. units}
$$

</details>

