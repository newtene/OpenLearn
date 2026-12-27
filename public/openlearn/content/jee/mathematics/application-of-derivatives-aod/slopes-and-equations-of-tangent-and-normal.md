# Slopes and Equations of Tangent and Normal

## Introduction

Imagine riding a bicycle along a winding mountain road at night. At any instant, your headlight beam points straight ahead along the direction the road is heading at that exact spot even though the road itself curves away. That beam of light is the **tangent** to the curve, and the line perpendicular to your headlight beam (pointing directly sideways from the road) is the **normal**.

In JEE Mathematics, **Application of Derivatives (AOD)** bridges algebra and geometry through these two lines. Whether you are finding where a curve flattens out, determining the angle at which two paths cross, or writing equations of lines touching conics and transcendental curves, everything starts with the slope and equation of a tangent and normal.

**Prerequisites:**
- Basic differentiation rules (power, product, quotient, chain rule, implicit and parametric differentiation)
- Coordinate geometry of a straight line (point-slope form $y - y_1 = m(x - x_1)$, perpendicularity condition $m_1 m_2 = -1$, and angle between two lines)

---

## Geometrical Interpretation of the Derivative and Slope of Tangent

![A smooth curve with a straight tangent line touching it at a single point](assets/tangent-calculus.webp)
*Figure: Geometric interpretation of the derivative: the tangent line touches the curve at a single point of contact, with its slope equal to $\tan\theta$.*

### Intuition and Derivation

Suppose $y = f(x)$ represents a smooth curve in the $xy$-plane, and $P(x_1, y_1)$ is a point on it. Take a nearby point $Q(x_1 + \delta x, y_1 + \delta y)$ on the curve. The secant line $PQ$ has slope:

$$
m_{PQ} = \frac{f(x_1 + \delta x) - f(x_1)}{\delta x}
$$

As $Q$ slides along the curve toward $P$ ($\delta x \to 0$), the secant line $PQ$ rotates and approaches a limiting straight line that just touches the curve at $P$. This limiting line is the **tangent** to the curve at $P$.

Therefore, the derivative $\frac{dy}{dx}$ evaluated at $P(x_1, y_1)$ gives the **slope of the tangent** to the curve at $P$:

$$
\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = \tan\theta
$$

where $\theta$ is the angle that the tangent makes with the **positive direction of the $x$-axis** (measured counterclockwise), so:

$$
\theta = \tan^{-1}\left(\frac{dy}{dx}\right)
$$

### Example 1: Angle Between Two Tangents on a Parabola (Easy)

Find the angle between the tangents to the curve $y = x^2 - 5x + 6$ at the points $(2, 0)$ and $(3, 0)$.

**Idea / Strategy:** Compute $\frac{dy}{dx}$ to get the general slope formula, evaluate it at both points to find $m_1$ and $m_2$, and then check the angle between the two lines.

**Step 1: Differentiate the curve with respect to $x$.**

$$
\frac{dy}{dx} = 2x - 5
$$

**Step 2: Find the slopes at the two given points.**

At $(2, 0)$:

$$
m_1 = \left(\frac{dy}{dx}\right)_{(2, 0)} = 2(2) - 5 = -1
$$

At $(3, 0)$:

$$
m_2 = \left(\frac{dy}{dx}\right)_{(3, 0)} = 2(3) - 5 = 1
$$

**Step 3: Find the angle between the tangents.**

Check the product of the slopes:

$$
m_1 m_2 = (-1)(1) = -1
$$

Since the product of the slopes is $-1$, the two tangents are perpendicular to each other. Hence, the angle between them is $\frac{\pi}{2}$.

### Example 2: Slope of Tangent to a Parametric Curve (Medium)

Find the slope of the tangent to the parametric curve $x = 3t^2 + 1$, $y = t^3 - 1$ at $x = 1$.

**Idea / Strategy:** Use the parametric derivative $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, find the parameter $t$ corresponding to $x = 1$, and evaluate the slope.

**Step 1: Differentiate $x$ and $y$ with respect to $t$.**

$$
\frac{dx}{dt} = 6t, \qquad \frac{dy}{dt} = 3t^2
$$

**Step 2: Form $\frac{dy}{dx}$ and check the domain.**

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^2}{6t} = \frac{t}{2} \quad (t \neq 0)
$$

**Step 3: Find $t$ when $x = 1$ and evaluate the limiting slope.**

$$
3t^2 + 1 = 1 \implies t^2 = 0 \implies t = 0
$$

Taking the limit as $t \to 0$, $\frac{t}{2} \to 0$. Thus, the slope of the tangent at $x = 1$ is $0$.

---

## Slope of Normal

### Intuition and Derivation

The **normal** to a curve at $P(x_1, y_1)$ is the straight line passing through $P$ and **perpendicular** to the tangent at $P$.

Because two non-vertical perpendicular lines satisfy $m_{\text{tangent}} \cdot m_{\text{normal}} = -1$, the slope of the normal at $P$ is:

$$
m_N = -\frac{1}{\text{slope of tangent at } P} = -\frac{1}{\left(\frac{dy}{dx}\right)_P} = -\left(\frac{dx}{dy}\right)_P
$$

**Normal Angle Relation:** If the normal makes an angle $\theta$ with the positive direction of the $x$-axis, then its slope is $\tan\theta$:

$$
-\frac{dx}{dy} = \tan\theta \implies \frac{dy}{dx} = -\cot\theta
$$

*(Domain check: If $\left(\frac{dy}{dx}\right)_P = 0$, the tangent is horizontal, so the normal is vertical and its slope is undefined, with equation $x = x_1$.)*

---

## Equations of Tangent and Normal at $P(x_1, y_1)$

![Graph of the parabola f(x) = x^2 with a tangent line drawn at the point (2, 4)](assets/parabola-tangent-2-4.webp)
*Figure: Tangent line to the parabola $f(x) = x^2$ at the point of contact $(2, 4)$.*

### Standard Point-Slope Forms

Using the point-slope form of a straight line passing through $P(x_1, y_1)$:

### Equation of Tangent

$$
y - y_1 = \left(\frac{dy}{dx}\right)_{(x_1, y_1)} (x - x_1)
$$

Here, the point $P(x_1, y_1)$ is called the **point of contact**.

### Equation of Normal

$$
y - y_1 = -\frac{1}{\left(\frac{dy}{dx}\right)_{(x_1, y_1)}} (x - x_1)
$$

Here, the point $P(x_1, y_1)$ is called the **foot of normal**.

### Example 3: Equation of Normal to an Implicit Trigonometric Curve (JEE Main Level)

Find the equation of a normal to the curve $\sin y = x \sin\left(\frac{\pi}{3} + y\right)$ at $x = 0$.

**Idea / Strategy:** First find the $y$-coordinate at $x = 0$. Instead of differentiating implicitly for $\frac{dy}{dx}$ directly, isolate $x$ in terms of $y$ and compute $\frac{dx}{dy}$, which immediately gives the slope of the normal via $m_N = -\frac{dx}{dy}$.

**Step 1: Find the foot of normal at $x = 0$.**

Substitute $x = 0$ into the curve equation:

$$
\sin y = 0 \implies y = 0
$$

So the point on the curve is $(0, 0)$.

**Step 2: Express $x$ as a function of $y$ and differentiate with respect to $y$.**

Provided $\sin\left(\frac{\pi}{3} + y\right) \neq 0$:

$$
x = \frac{\sin y}{\sin\left(\frac{\pi}{3} + y\right)}
$$

Using the quotient rule:

$$
\frac{dx}{dy} = \frac{\sin\left(\frac{\pi}{3} + y\right)\cos y - \sin y \cos\left(\frac{\pi}{3} + y\right)}{\sin^2\left(\frac{\pi}{3} + y\right)}
$$

Using $\sin A \cos B - \cos A \sin B = \sin(A - B)$:

$$
\frac{dx}{dy} = \frac{\sin\left(\frac{\pi}{3} + y - y\right)}{\sin^2\left(\frac{\pi}{3} + y\right)} = \frac{\sin\left(\frac{\pi}{3}\right)}{\sin^2\left(\frac{\pi}{3} + y\right)}
$$

**Step 3: Evaluate $\frac{dx}{dy}$ and $\frac{dy}{dx}$ at $(0, 0)$.**

$$
\left(\frac{dx}{dy}\right)_{(0, 0)} = \frac{\sin\left(\frac{\pi}{3}\right)}{\sin^2\left(\frac{\pi}{3}\right)} = \frac{1}{\sin\left(\frac{\pi}{3}\right)} = \frac{2}{\sqrt{3}}
$$

Therefore, $\left(\frac{dy}{dx}\right)_{(0, 0)} = \frac{\sqrt{3}}{2}$, and the slope of the normal is:

$$
m_N = -\left(\frac{dx}{dy}\right)_{(0, 0)} = -\frac{2}{\sqrt{3}}
$$

**Step 4: Write the equation of the normal at $(0, 0)$.**

$$
y - 0 = -\frac{2}{\sqrt{3}}(x - 0) \implies \sqrt{3}y + 2x = 0 \implies 2x + \sqrt{3}y = 0
$$

### Example 4: Tangent and Normal to a Parametric Curve (JEE Advanced Level)

Find the equations of the tangent and normal to the curve $x = \frac{2at^2}{1 + t^2}$, $y = \frac{2at^3}{1 + t^2}$ at the point $t = \frac{1}{2}$.

**Idea / Strategy:** Compute the coordinates $(x_1, y_1)$ at $t = \frac{1}{2}$, find $\frac{dx}{dt}$ and $\frac{dy}{dt}$ using the quotient rule, divide to get $\frac{dy}{dx}$, and plug into both line equations.

**Step 1: Find the coordinates at $t = \frac{1}{2}$.**

$$
x_1 = \frac{2a\left(\frac{1}{4}\right)}{1 + \frac{1}{4}} = \frac{\frac{a}{2}}{\frac{5}{4}} = \frac{2a}{5}
$$

$$
y_1 = \frac{2a\left(\frac{1}{8}\right)}{1 + \frac{1}{4}} = \frac{\frac{a}{4}}{\frac{5}{4}} = \frac{a}{5}
$$

So the point is $P\left(\frac{2a}{5}, \frac{a}{5}\right)$.

**Step 2: Compute $\frac{dx}{dt}$ and $\frac{dy}{dt}$.**

$$
\frac{dx}{dt} = 2a \cdot \frac{(1 + t^2)(2t) - t^2(2t)}{(1 + t^2)^2} = \frac{4at}{(1 + t^2)^2}
$$

$$
\frac{dy}{dt} = 2a \cdot \frac{(1 + t^2)(3t^2) - t^3(2t)}{(1 + t^2)^2} = \frac{2at^2(3 + t^2)}{(1 + t^2)^2}
$$

**Step 3: Find $\frac{dy}{dx}$ at $t = \frac{1}{2}$.**

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{2at^2(3 + t^2)}{4at} = \frac{1}{2}t(3 + t^2) \quad (t \neq 0)
$$

At $t = \frac{1}{2}$:

$$
m = \frac{1}{2}\left(\frac{1}{2}\right)\left(3 + \frac{1}{4}\right) = \frac{1}{4}\left(\frac{13}{4}\right) = \frac{13}{16}
$$

**Step 4: Write the equations of the tangent and normal.**

- **Tangent:**

$$
y - \frac{a}{5} = \frac{13}{16}\left(x - \frac{2a}{5}\right)
$$

$$
16y - \frac{16a}{5} = 13x - \frac{26a}{5} \implies 13x - 16y = 2a
$$

- **Normal:** Since $m_N = -\frac{16}{13}$:

$$
y - \frac{a}{5} = -\frac{16}{13}\left(x - \frac{2a}{5}\right)
$$

$$
13\left(y - \frac{a}{5}\right) + 16\left(x - \frac{2a}{5}\right) = 0 \implies 16x + 13y = 9a
$$

---

## Five Special Cases of Tangents

In JEE problems, you are often given a geometric condition about the tangent instead of the point of contact. Each condition translates directly into a derivative equation:

### Case 1: Tangent Parallel to the $x$-Axis (Horizontal Tangent)

If the tangent at $P(x_1, y_1)$ is parallel to the $x$-axis (or perpendicular to the $y$-axis), then $\theta = 0$, so its slope is zero:

$$
m = \left(\frac{dy}{dx}\right)_{(x_1, y_1)} = 0
$$

### Case 2: Tangent Parallel to the $y$-Axis (Vertical Tangent)

If the tangent at $P(x_1, y_1)$ is parallel to the $y$-axis (or perpendicular to the $x$-axis), then $\theta = \frac{\pi}{2}$, and its slope is not defined. In this case, the tangent is called a **vertical tangent**, and:

![Cube root curve passing through the origin with a vertical tangent line along the y-axis](assets/vertical-tangent.webp)
*Figure: A vertical tangent at the origin where the tangent is parallel to the $y$-axis and $\frac{dx}{dy} = 0$.*

$$
\left(\frac{dx}{dy}\right)_{(x_1, y_1)} = 0
$$

### Case 3: Tangent Making Equal Angles with the Coordinate Axes

If at any point $P(x_1, y_1)$ the tangent makes equal angles with the coordinate axes, then $\theta = \frac{\pi}{4}$ or $\theta = \frac{3\pi}{4}$. Hence:

$$
\tan\theta = \left(\frac{dy}{dx}\right)_P = \pm 1
$$

### Case 4: Tangent Equally Inclined to the Coordinate Axes

A line is equally inclined to the coordinate axes when its acute angle with both axes is $45^\circ$ (i.e., $\theta = 45^\circ$ or $135^\circ$ with the positive $x$-axis). Therefore:

$$
\left(\frac{dy}{dx}\right)_P = \pm 1
$$

### Case 5: Tangent Making Equal Non-Zero Intercepts on the Coordinate Axes

If a line makes equal non-zero intercepts $a$ on both the $x$-axis and $y$-axis, its intercept form is $\frac{x}{a} + \frac{y}{a} = 1$, or $x + y = a$, which has slope $-1$. Hence:

$$
\left(\frac{dy}{dx}\right)_P = -1
$$

*(Note: Unlike Cases 3 and 4, equal non-zero intercepts force the slope to be strictly $-1$, because a line with slope $+1$ has intercepts of opposite signs!)*

### Example 5: Horizontal Tangent to a Rational Curve (Easy)

Find the equation of the tangent to the curve $y = x + \frac{4}{x^2}$ that is parallel to the $x$-axis.

**Idea / Strategy:** A tangent parallel to the $x$-axis has $\frac{dy}{dx} = 0$. Solve $\frac{dy}{dx} = 0$ for $x$, check that $x \neq 0$ (domain restriction), find $y$, and write the horizontal line equation $y = y_1$.

**Step 1: Differentiate $y$ with respect to $x$.**

For $x \neq 0$:

$$
\frac{dy}{dx} = 1 - \frac{8}{x^3}
$$

**Step 2: Set $\frac{dy}{dx} = 0$ and solve for $x$.**

$$
1 - \frac{8}{x^3} = 0 \implies \frac{8}{x^3} = 1 \implies x^3 = 8 \implies x = 2
$$

**Step 3: Find the $y$-coordinate and the tangent equation.**

At $x = 2$:

$$
y_1 = 2 + \frac{4}{2^2} = 2 + 1 = 3
$$

So the point of contact is $(2, 3)$, and the equation of the tangent is:

$$
y - 3 = 0(x - 2) \implies y = 3
$$

### Example 6: Horizontal Tangent on an Implicit Exponential Curve (Medium)

Find the point where the curve $y - e^{xy} + x = 0$ has a horizontal tangent.

**Idea / Strategy:** Differentiate implicitly with respect to $x$, substitute $\frac{dy}{dx} = 0$ for a horizontal tangent, and solve together with the original curve equation.

**Step 1: Differentiate implicitly with respect to $x$.**

$$
\frac{dy}{dx} - e^{xy}\left(x\frac{dy}{dx} + y\right) + 1 = 0
$$

**Step 2: Apply the horizontal tangent condition $\frac{dy}{dx} = 0$.**

$$
0 - e^{xy}(x \cdot 0 + y) + 1 = 0 \implies 1 - y e^{xy} = 0 \implies y e^{xy} = 1
$$

**Step 3: Solve using the original curve equation.**

From $y - e^{xy} + x = 0$, we have $e^{xy} = x + y$. Substituting into $y e^{xy} = 1$:

- Testing $x = 0$: $y e^0 = 1 \implies y = 1$.
- Verify $(0, 1)$ on the original curve: $1 - e^{0} + 0 = 1 - 1 + 0 = 0$.

Thus, the curve has a horizontal tangent at $(0, 1)$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Slope of tangent at $P(x_1, y_1)$ | $m_T = \left(\frac{dy}{dx}\right)_P = \tan\theta$ | Curve differentiable at $P$; $\theta \neq \frac{\pi}{2}$ |
| Slope of normal at $P(x_1, y_1)$ | $m_N = -\frac{1}{\left(\frac{dy}{dx}\right)_P} = -\left(\frac{dx}{dy}\right)_P$ | $\left(\frac{dy}{dx}\right)_P \neq 0$ |
| Normal angle relation | $\frac{dy}{dx} = -\cot\theta$ | $\theta$ = angle of normal with $+x$-axis |
| Equation of tangent at $P(x_1, y_1)$ | $y - y_1 = \left(\frac{dy}{dx}\right)_P (x - x_1)$ | $P$ is the point of contact |
| Equation of normal at $P(x_1, y_1)$ | $y - y_1 = -\frac{1}{\left(\frac{dy}{dx}\right)_P}(x - x_1)$ | $P$ is the foot of normal |
| Tangent parallel to $x$-axis | $\left(\frac{dy}{dx}\right)_P = 0$ | $\theta = 0$ |
| Tangent parallel to $y$-axis | $\left(\frac{dx}{dy}\right)_P = 0$ | $\theta = \frac{\pi}{2}$ (vertical tangent) |
| Equal angles / equally inclined to axes | $\left(\frac{dy}{dx}\right)_P = \pm 1$ | $\theta = \frac{\pi}{4}$ or $\frac{3\pi}{4}$ |
| Equal non-zero intercepts on axes | $\left(\frac{dy}{dx}\right)_P = -1$ | Intercepts $a = b \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Confusing "equally inclined to axes" with "equal non-zero intercepts":**
   - **Wrong:** Setting $\frac{dy}{dx} = \pm 1$ when the tangent makes equal non-zero intercepts on the axes.
   - **Right:** A line with equal non-zero intercepts $a$ satisfies $\frac{x}{a} + \frac{y}{a} = 1$, which has slope **strictly $-1$**. Use $\pm 1$ only for "equally inclined" or "equal angles with axes".

2. **Dividing by $\frac{dy}{dx}$ when $\frac{dy}{dx} = 0$:**
   - **Wrong:** Writing the normal as $y - y_1 = -\frac{1}{0}(x - x_1)$ and panicking.
   - **Right:** When $\left(\frac{dy}{dx}\right)_P = 0$, the tangent is horizontal ($y = y_1$) and the normal is vertical ($x = x_1$).

3. **Forgetting to check whether the point lies on the curve:**
   - **Wrong:** Substituting an arbitrary external point $(x_1, y_1)$ directly into $y - y_1 = f'(x_1)(x - x_1)$.
   - **Right:** $y - y_1 = \left(\frac{dy}{dx}\right)_P(x - x_1)$ applies **only** when $P(x_1, y_1)$ is the point of contact on the curve.

---

## Quick Check (Try It Yourself)

1. Find the slope of the normal to the curve $y = x^3 - 3x + 2$ at the point $(2, 4)$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiate with respect to $x$:

$$\frac{dy}{dx} = 3x^2 - 3$$

At $x = 2$, the slope of the tangent is:

$$m_T = 3(2)^2 - 3 = 9$$

Therefore, the slope of the normal is:

$$m_N = -\frac{1}{m_T} = -\frac{1}{9}$$

</details>

2. Find the point(s) on the curve $y = x^2 - 4x + 5$ where the tangent is parallel to the $x$-axis.

<details>
<summary>Show Answer & Explanation</summary>

For a tangent parallel to the $x$-axis, $\frac{dy}{dx} = 0$:

$$\frac{dy}{dx} = 2x - 4 = 0 \implies x = 2$$

Substitute $x = 2$ into the curve equation:

$$y = (2)^2 - 4(2) + 5 = 4 - 8 + 5 = 1$$

The point is $(2, 1)$.

</details>

3. If the tangent at a point $P$ on the curve $y = x^3 - 4x^2 + 3x + 1$ makes equal non-zero intercepts on the coordinate axes, find the $x$-coordinate(s) of $P$.

<details>
<summary>Show Answer & Explanation</summary>

A tangent making equal non-zero intercepts on the coordinate axes has slope $\frac{dy}{dx} = -1$.

Differentiating the curve:

$$\frac{dy}{dx} = 3x^2 - 8x + 3$$

Set $\frac{dy}{dx} = -1$:

$$3x^2 - 8x + 3 = -1 \implies 3x^2 - 8x + 4 = 0$$

Factoring:

$$(3x - 2)(x - 2) = 0 \implies x = \frac{2}{3} \text{ or } x = 2$$

</details>

