## Introduction

When a tangent and a normal are drawn at a point $P$ on a curve $y = f(x)$, they intersect the $x$-axis at specific points, forming right-angled triangles with the vertical line dropped from $P$ to the $x$-axis. Measuring the lengths of these segments the **tangent**, **normal**, **subtangent**, and **subnormal** turns geometric properties of a curve into clean algebraic expressions involving $y$ and $\frac{dy}{dx}$.

Think of it like casting a shadow on the ground: if a rod leans from a point $P$ on a curve down to the $x$-axis along the tangent (or normal) line, the rod itself is the **length of the tangent** (or **normal**), and its horizontal shadow on the $x$-axis is the **subtangent** (or **subnormal**).

**Prerequisites:**
- Slope of a tangent $m = \left.\frac{dy}{dx}\right|_{(h, k)}$ and slope of a normal $-\frac{1}{m}$
- Point-slope form of a straight line and the distance formula between two points
- Basic differentiation (including parametric differentiation $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$)

---

## Geometry of Tangent, Normal, Subtangent, and Subnormal

Consider a smooth curve $y = f(x)$ and let $P(h, k)$ be any point on it.

![Geometric diagram showing a curve with tangent, normal, subtangent, and subnormal segments on the x-axis](assets/subtangent-subnormal-diagram.webp)
*Figure: Geometric relationship between the tangent, normal, subtangent, and subnormal segments for a point on a curve.*

1. Drop a perpendicular from $P(h, k)$ onto the $x$-axis. The foot of this perpendicular (the projection of $P$ on the $x$-axis) is $M(h, 0)$.
2. Draw the **tangent** to the curve at $P(h, k)$, and let it meet the $x$-axis at $T$.
3. Draw the **normal** to the curve at $P(h, k)$, and let it meet the $x$-axis at $N$.

From this setup, we define four key segments:
- **Length of Tangent:** The segment $PT$ between the point of tangency $P$ and the $x$-intercept $T$ of the tangent.
- **Length of Normal:** The segment $PN$ between the point $P$ and the $x$-intercept $N$ of the normal.
- **Length of Subtangent:** The segment $TM$, which is the projection of $PT$ onto the $x$-axis.
- **Length of Subnormal:** The segment $MN$, which is the projection of $PN$ onto the $x$-axis.

### Finding the Coordinates of $T$ and $N$

Let $m = \left.\frac{dy}{dx}\right|_{(h, k)}$ be the slope of the tangent at $P(h, k)$.

**For the $x$-intercept $T$ of the tangent:**
The equation of the tangent at $P(h, k)$ is:

$$
y - k = m(x - h)
$$

To find where it meets the $x$-axis, put $y = 0$ (assuming $m \neq 0$):

$$
0 - k = m(x - h) \implies x - h = -\frac{k}{m} \implies x = h - \frac{k}{m}
$$

Thus, the coordinates of $T$ are:

$$
T = \left(h - \frac{k}{m}, 0\right)
$$

**For the $x$-intercept $N$ of the normal:**
Since the normal is perpendicular to the tangent, its slope is $-\frac{1}{m}$ (assuming $m \neq 0$). The equation of the normal at $P(h, k)$ is:

$$
y - k = -\frac{1}{m}(x - h)
$$

Put $y = 0$ to find where the normal meets the $x$-axis:

$$
0 - k = -\frac{1}{m}(x - h) \implies x - h = mk \implies x = h + mk
$$

Thus, the coordinates of $N$ are:

$$
N = (h + mk, 0)
$$

---

## Formulas for Lengths of Tangent, Normal, Subtangent, and Subnormal

Using the distance formula between $P(h, k)$, $M(h, 0)$, $T\left(h - \frac{k}{m}, 0\right)$, and $N(h + mk, 0)$, we derive all four lengths directly.

### 1. Length of Tangent ($PT$)

$$
PT = \sqrt{\left(h - \left(h - \frac{k}{m}\right)\right)^2 + (k - 0)^2} = \sqrt{\left(\frac{k}{m}\right)^2 + k^2} = |k|\sqrt{1 + \frac{1}{m^2}}
$$

### 2. Length of Normal ($PN$)

$$
PN = \sqrt{\left(h - (h + mk)\right)^2 + (k - 0)^2} = \sqrt{(-mk)^2 + k^2} = |k|\sqrt{1 + m^2}
$$

### 3. Length of Subtangent ($TM$)

$$
TM = \left|h - \left(h - \frac{k}{m}\right)\right| = \left|\frac{k}{m}\right|
$$

### 4. Length of Subnormal ($MN$)

$$
MN = |(h + mk) - h| = |km|
$$

Notice the absolute value bars around $k$, $\frac{k}{m}$, and $km$: **lengths are always non-negative**, even when $k$ or $m$ is negative.

### Example 1: Ratio of Length of Subnormal to Length of Subtangent

Find the value of $\frac{\text{Length of subnormal}}{\text{Length of subtangent}}$ at any point $(x, y)$ on a curve $y = f(x)$ (where $y \neq 0$ and $\frac{dy}{dx} \neq 0$).

**Idea / Strategy:** Substitute the standard formulas for the length of subnormal ($|km|$) and length of subtangent ($\left|\frac{k}{m}\right|$) at a general point $(x, y)$ with slope $m = \frac{dy}{dx}$, then simplify.

**Step 1:** Write both lengths at $(x, y)$ with $m = \frac{dy}{dx}$:

$$
\text{Length of subnormal} = \left|y \frac{dy}{dx}\right|, \qquad \text{Length of subtangent} = \left|\frac{y}{\frac{dy}{dx}}\right|
$$

**Step 2:** Divide the two expressions (since $y \neq 0$ and $\frac{dy}{dx} \neq 0$, $|y|$ cancels cleanly):

$$
\frac{\text{Length of subnormal}}{\text{Length of subtangent}} = \frac{\left|y \frac{dy}{dx}\right|}{\left|\frac{y}{\frac{dy}{dx}}\right|} = \left|\frac{dy}{dx}\right|^2 = \left(\frac{dy}{dx}\right)^2
$$

Therefore, the ratio equals the **square of the slope of the tangent** at that point.

### Example 2: Length of Tangent to a Parametric Curve

Find the length of the tangent to the curve $x = a(\theta + \sin\theta)$, $y = a(1 - \cos\theta)$ at the point with parameter $\theta$ (where $a > 0$ and $\theta \in (0, 2\pi)$).

**Idea / Strategy:** For parametric curves, first compute $\frac{dy}{dx} = \frac{dy/d\theta}{dx/d\theta}$ using half-angle trigonometric identities, then substitute $y$ and $m = \frac{dy}{dx}$ into $PT = |y|\sqrt{1 + \frac{1}{m^2}}$.

**Step 1:** Differentiate $x$ and $y$ with respect to $\theta$:

$$
\frac{dx}{d\theta} = a(1 + \cos\theta), \qquad \frac{dy}{d\theta} = a\sin\theta
$$

**Step 2:** Compute the slope $m = \frac{dy}{dx}$ using $\sin\theta = 2\sin\frac{\theta}{2}\cos\frac{\theta}{2}$ and $1 + \cos\theta = 2\cos^2\frac{\theta}{2}$ (valid when $\cos\frac{\theta}{2} \neq 0$):

$$
m = \frac{dy}{dx} = \frac{a\sin\theta}{a(1 + \cos\theta)} = \frac{2\sin\frac{\theta}{2}\cos\frac{\theta}{2}}{2\cos^2\frac{\theta}{2}} = \tan\frac{\theta}{2}
$$

**Step 3:** Express $y$ in terms of $\frac{\theta}{2}$ using $1 - \cos\theta = 2\sin^2\frac{\theta}{2}$:

$$
y = a(1 - \cos\theta) = 2a\sin^2\frac{\theta}{2}
$$

**Step 4:** Substitute $y$ and $\frac{1}{m} = \frac{dx}{dy} = \cot\frac{\theta}{2}$ into the length of tangent formula:

$$
PT = |y|\sqrt{1 + \left(\frac{dx}{dy}\right)^2} = \left|2a\sin^2\frac{\theta}{2}\right|\sqrt{1 + \cot^2\frac{\theta}{2}}
$$

Since $1 + \cot^2\frac{\theta}{2} = \csc^2\frac{\theta}{2}$ and $a > 0$, $\theta \in (0, 2\pi)$ gives $\sin\frac{\theta}{2} > 0$:

$$
PT = 2a\sin^2\frac{\theta}{2} \cdot \left|\csc\frac{\theta}{2}\right| = 2a\sin^2\frac{\theta}{2} \cdot \frac{1}{\sin\frac{\theta}{2}} = 2a\sin\frac{\theta}{2}
$$

Thus, the length of the tangent is $2a\sin\frac{\theta}{2}$ (or in general $\left|2a\sin\frac{\theta}{2}\right|$).

### Example 3: Sum of Lengths of Tangent and Subtangent for a Logarithmic Curve

For the curve $y = a \ln(x^2 - a^2)$, show that the sum of the lengths of the tangent and subtangent at any point $(x_1, y_1)$ is proportional to $\frac{x_1 y_1}{a}$ (that is, proportional to the product of the coordinates of the point of tangency).

**Idea / Strategy:** Differentiate $y = a\ln(x^2 - a^2)$ at $x = x_1$ to get $m$, compute $|y_1|\sqrt{1 + \frac{1}{m^2}} + \left|\frac{y_1}{m}\right|$, and look for a perfect square inside the radical.

**Step 1:** Check the domain and find the slope $m$ at $(x_1, y_1)$.
For $\ln(x_1^2 - a^2)$ to be defined in $\mathbb{R}$, we must have $x_1^2 - a^2 > 0$, i.e., $x_1^2 > a^2$. Differentiating with respect to $x$:

$$
m = \left.\frac{dy}{dx}\right|_{x=x_1} = \frac{2ax_1}{x_1^2 - a^2}
$$

Note that $x_1 \neq 0$ because $x_1^2 > a^2 \ge 0$, so $m \neq 0$ (assuming $a \neq 0$).

**Step 2:** Write the sum of the lengths of the tangent and subtangent:

$$
PT + TM = |y_1|\sqrt{1 + \frac{1}{m^2}} + \left|\frac{y_1}{m}\right|
$$

Substitute $\frac{1}{m} = \frac{x_1^2 - a^2}{2ax_1}$:

$$
PT + TM = |y_1|\sqrt{1 + \frac{(x_1^2 - a^2)^2}{4a^2 x_1^2}} + \left|\frac{y_1(x_1^2 - a^2)}{2ax_1}\right|
$$

**Step 3:** Combine the terms inside the square root into a single fraction:

$$
1 + \frac{(x_1^2 - a^2)^2}{4a^2 x_1^2} = \frac{4a^2 x_1^2 + x_1^4 - 2a^2 x_1^2 + a^4}{4a^2 x_1^2} = \frac{x_1^4 + 2a^2 x_1^2 + a^4}{4a^2 x_1^2} = \frac{(x_1^2 + a^2)^2}{4a^2 x_1^2}
$$

Taking the square root (since $x_1^2 + a^2 > 0$):

$$
\sqrt{1 + \frac{1}{m^2}} = \frac{x_1^2 + a^2}{2|ax_1|}
$$

**Step 4:** Since $x_1^2 - a^2 > 0$, we have $\left|x_1^2 - a^2\right| = x_1^2 - a^2$. Adding the two terms:

$$
PT + TM = |y_1|\frac{x_1^2 + a^2}{2|ax_1|} + |y_1|\frac{x_1^2 - a^2}{2|ax_1|} = |y_1|\frac{(x_1^2 + a^2) + (x_1^2 - a^2)}{2|ax_1|} = \frac{|y_1|(2x_1^2)}{2|ax_1|} = \frac{|x_1 y_1|}{|a|} = \left|\frac{x_1 y_1}{a}\right|
$$

Hence, the sum of the lengths of the tangent and subtangent at $(x_1, y_1)$ equals $\left|\frac{x_1 y_1}{a}\right|$, which is proportional to the product of the coordinates $x_1 y_1$ of the point of tangency.

---

## Initial Ordinate, Radius Vector, and Vectorial Angle

In JEE problems involving tangents to a curve at a point $P(x, y)$, three additional geometric terms frequently appear:

- **Initial Ordinate:** The $Y$-intercept of the tangent at point $P(x, y)$, represented by the segment $OA$ where $O$ is the origin and $A$ is the point where the tangent meets the $y$-axis.
  - Putting $x_{\text{line}} = 0$ in the tangent equation $Y - y = m(X - x)$ gives the $y$-intercept:
    

$$
OA = y - x\frac{dy}{dx}
$$

- **Radius Vector (Polar Radius):** The line segment $OP$ joining the origin $O(0, 0)$ to the point $P(x, y)$ on the curve. Its length is $OP = \sqrt{x^2 + y^2}$.
- **Vectorial Angle:** The angle $\alpha$ made by the radius vector $OP$ with the positive direction of the $x$-axis, measured in the **anticlockwise** direction.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Slope of tangent at $P(h, k)$ | $m = \left.\frac{dy}{dx}\right\|_{(h, k)}$ | Curve is differentiable at $P$ |
| $x$-intercept of tangent ($T$) | $T\left(h - \frac{k}{m}, 0\right)$ | $m \neq 0$ (non-horizontal tangent) |
| $x$-intercept of normal ($N$) | $N(h + mk, 0)$ | $m \neq 0$ |
| Length of Tangent ($PT$) | $\|k\|\sqrt{1 + \frac{1}{m^2}}$ | $m \neq 0$ |
| Length of Normal ($PN$) | $\|k\|\sqrt{1 + m^2}$ | $m$ is finite |
| Length of Subtangent ($TM$) | $\left\|\frac{k}{m}\right\|$ | $m \neq 0$ |
| Length of Subnormal ($MN$) | $\|km\|$ | $m$ is finite |
| Initial Ordinate ($OA$) | $y - x\frac{dy}{dx}$ | Tangent is non-vertical |
| Radius Vector ($OP$) | $\sqrt{x^2 + y^2}$ | Segment joining origin $O$ to $P(x, y)$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Dropping absolute value signs** | Writing length of subtangent as $\frac{k}{m}$ or length of subnormal as $km$, which can be negative when $k$ or $m$ is negative. | Always use modulus: $TM = \left\|\frac{k}{m}\right\|$ and $MN = \|km\|$, since geometric lengths are non-negative. |
| **Swapping $m$ and $\frac{1}{m}$ in $PT$ and $PN$** | Using $\|k\|\sqrt{1 + m^2}$ for the length of tangent and $\|k\|\sqrt{1 + \frac{1}{m^2}}$ for the length of normal. | Remember: **subtangent** is $\left\|\frac{k}{m}\right\|$ and **tangent** is $\|k\|\sqrt{1 + \frac{1}{m^2}}$; **subnormal** is $\|km\|$ and **normal** is $\|k\|\sqrt{1 + m^2}$. |
| **Confusing $\theta$ with $\alpha$** | Treating the inclination $\theta$ of the tangent with the $x$-axis as the vectorial angle $\alpha$. | $\theta$ is the angle of the **tangent** $TP$ with the positive $x$-axis ($\tan\theta = \frac{dy}{dx}$), whereas $\alpha$ is the anticlockwise angle of the **radius vector** $OP$ with the positive $x$-axis. |

---

## Quick Check (Try It Yourself)

1. At the point $(1, 2)$ on a curve, the slope of the tangent is $m = -2$. Find the length of the subtangent and the length of the subnormal at $(1, 2)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $h = 1$, $k = 2$, and $m = -2$.

- **Length of subtangent:**

$$
TM = \left|\frac{k}{m}\right| = \left|\frac{2}{-2}\right| = |-1| = 1
$$

- **Length of subnormal:**

$$
MN = |km| = |2(-2)| = |-4| = 4
$$

</details>

2. Find the $x$-intercepts $T$ and $N$ of the tangent and normal to the curve $y = x^2$ at the point $P(2, 4)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $h = 2$, $k = 4$, and $\frac{dy}{dx} = 2x$, so at $P(2, 4)$ we have $m = 2(2) = 4$.

- **$x$-intercept of tangent ($T$):**

$$
T = \left(h - \frac{k}{m}, 0\right) = \left(2 - \frac{4}{4}, 0\right) = (1, 0)
$$

- **$x$-intercept of normal ($N$):**

$$
N = (h + mk, 0) = (2 + 4 \times 4, 0) = (18, 0)
$$

</details>

3. Find the length of the normal to the curve $y = e^x$ at the point $(0, 1)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $h = 0$, $k = 1$, and $\frac{dy}{dx} = e^x$, so at $(0, 1)$ we have $m = e^0 = 1$.

$$
PN = |k|\sqrt{1 + m^2} = |1|\sqrt{1 + 1^2} = \sqrt{2}
$$

</details>

