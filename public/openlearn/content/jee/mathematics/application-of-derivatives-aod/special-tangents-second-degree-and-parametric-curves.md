# Second-Degree Curves, Re-Intersecting Tangents, and Parametric Curves

## Introduction

In coordinate geometry and calculus, you often need to find the tangent or normal to a curve without first isolating $y$ as a simple function $y = f(x)$. Three situations show up repeatedly in JEE Main and JEE Advanced:

1. **General second-degree curves** (circles, parabolas, ellipses, hyperbolas, and pairs of straight lines) written in implicit form $S = 0$, where a single algebraic replacement rule $T = 0$ gives the tangent instantly.
2. **Re-intersecting tangents and external tangents**, where a tangent drawn at one point $P(x_1, y_1)$ cuts the curve again at $Q(x_2, y_2)$, or a tangent is drawn from an external point $Q(x_2, y_2)$ to touch the curve at $P(x_1, y_1)$.
3. **Parametric curves**, where both $x$ and $y$ are expressed in terms of an auxiliary parameter $t$ (such as $x = f(t), y = g(t)$), making it cumbersome or impossible to eliminate $t$ before differentiating.

**Prerequisites:** Basic differentiation rules (power rule, quotient rule, implicit differentiation), point-slope form of a straight line, and the perpendicularity condition $m_1 m_2 = -1$ for tangents and normals.

---

## 1. Tangent to a General Second-Degree Curve ($T = 0$)

A general second-degree equation in $x$ and $y$ has the form:

![Diagram of a tangent line touching a circle at a single point of contact](assets/tangent-to-circle.webp)
*Figure: A tangent line touching a circle at a single point of contact, illustrating the geometric setup for the T = 0 tangent equation.*

$$
S \equiv ax^2 + by^2 + 2hxy + 2gx + 2fy + c = 0
$$

If $P(x_1, y_1)$ is a point **lying on** the curve $S = 0$, then the equation of the tangent to the curve at $P(x_1, y_1)$ is given by $T = 0$, where:

$$
T \equiv axx_1 + byy_1 + h(xy_1 + yx_1) + g(x + x_1) + f(y + y_1) + c = 0
$$

### Intuition and Step-by-Step Derivation

Why does this symmetric replacement rule work? Differentiate $S = 0$ implicitly with respect to $x$:

$$
2ax + 2by\frac{dy}{dx} + 2h\left(x\frac{dy}{dx} + y\right) + 2g + 2f\frac{dy}{dx} = 0
$$

Dividing by $2$ and evaluating at $P(x_1, y_1)$:

$$
(ax_1 + hy_1 + g) + (hx_1 + by_1 + f)\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = 0
$$

$$
\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = -\frac{ax_1 + hy_1 + g}{hx_1 + by_1 + f}
$$

Using the point-slope form $y - y_1 = m(x - x_1)$ for the tangent at $P(x_1, y_1)$:

$$
(hx_1 + by_1 + f)(y - y_1) + (ax_1 + hy_1 + g)(x - x_1) = 0
$$

Expanding the left-hand side:

$$
axx_1 + byy_1 + h(xy_1 + yx_1) + gx + fy - \left(ax_1^2 + by_1^2 + 2hx_1y_1 + gx_1 + fy_1\right) = 0
$$

Since $P(x_1, y_1)$ lies on the curve $S = 0$, we have:

$$
ax_1^2 + by_1^2 + 2hx_1y_1 + 2gx_1 + 2fy_1 + c = 0
$$

$$
\implies -\left(ax_1^2 + by_1^2 + 2hx_1y_1 + gx_1 + fy_1\right) = gx_1 + fy_1 + c
$$

Substituting this back gives:

$$
axx_1 + byy_1 + h(xy_1 + yx_1) + g(x + x_1) + f(y + y_1) + c = 0
$$

This is exactly $T = 0$. In practice, you never need to re-derive it; simply apply the **replacement table** to $S = 0$:

| Original Term in $S$ | Replacement in $T$ |
|---|---|
| $x^2$ | $xx_1$ |
| $y^2$ | $yy_1$ |
| $2xy$ (or $xy$) | $xy_1 + yx_1$ (or $\frac{xy_1 + yx_1}{2}$) |
| $2x$ (or $x$) | $x + x_1$ (or $\frac{x + x_1}{2}$) |
| $2y$ (or $y$) | $y + y_1$ (or $\frac{y + y_1}{2}$) |
| Constant $c$ | $c$ |

**Domain / Validity Check:** $T = 0$ gives the tangent **only when $P(x_1, y_1)$ lies on the curve** ($S(x_1, y_1) = 0$) and the curve is smooth (not a singular point where both $ax_1 + hy_1 + g = 0$ and $hx_1 + by_1 + f = 0$).

### Example 1: Tangent to a Circle Using $T = 0$ (Easy)

Find the equation of the tangent to the circle $x^2 + y^2 - 3x + 10y = 15$ at the point $(4, -11)$.

**Idea / Strategy:** First rewrite the circle in standard $S = 0$ form, verify that $(4, -11)$ lies on it, and then apply the $T = 0$ replacement rule directly.

**Step 1: Rewrite as $S = 0$ and verify the point.**

$$
S \equiv x^2 + y^2 - 3x + 10y - 15 = 0
$$

Substituting $(x_1, y_1) = (4, -11)$:

$$
4^2 + (-11)^2 - 3(4) + 10(-11) - 15 = 16 + 121 - 12 - 110 - 15 = 0
$$

So $P(4, -11)$ lies on the circle.

**Step 2: Write $T = 0$.**

Replace $x^2 \to xx_1$, $y^2 \to yy_1$, $x \to \frac{x + x_1}{2}$, and $y \to \frac{y + y_1}{2}$:

$$
xx_1 + yy_1 - \frac{3}{2}(x + x_1) + 5(y + y_1) - 15 = 0
$$

**Step 3: Substitute $(x_1, y_1) = (4, -11)$ and simplify.**

$$
x(4) + y(-11) - \frac{3}{2}(x + 4) + 5(y - 11) - 15 = 0
$$

$$
4x - 11y - \frac{3}{2}x - 6 + 5y - 55 - 15 = 0
$$

$$
\left(4 - \frac{3}{2}\right)x + (-11 + 5)y - 76 = 0
$$

$$
\frac{5}{2}x - 6y - 76 = 0
$$

Multiplying through by $2$:

$$
5x - 12y - 152 = 0
$$

---

## 2. Re-Intersecting Tangents and Tangents from an External Point

Sometimes a tangent line is not the final answer you need to know **where it meets the curve again**, or you are given an **external point** and asked to find the point of contact on the curve. Both problems rely on the same geometric equality:

![Diagram showing tangent lines drawn from an exterior point to a curve](assets/tangent-from-exterior-point.webp)
*Figure: Tangents drawn from an external point to a curve, where the line slope equals the derivative at the point of contact.*

1. **Tangent at $P(x_1, y_1)$ meets the curve $y = f(x)$ again at $Q(x_2, y_2)$:**
   Because $Q(x_2, y_2)$ lies on the tangent drawn at $P(x_1, y_1)$, the slope of the chord $PQ$ equals the slope of the tangent at $P$:

$$
\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = \frac{y_2 - y_1}{x_2 - x_1}
$$

2. **Tangent drawn from an external point $Q(x_2, y_2)$ to the curve $y = f(x)$:**
   If the tangent from $Q(x_2, y_2)$ touches the curve at $P(x_1, y_1)$, then again the line $PQ$ is the tangent at $P$:

$$
\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = \frac{y_2 - y_1}{x_2 - x_1}
$$

**Edge-case check:** Ensure $x_2 \ne x_1$ when writing $\frac{y_2 - y_1}{x_2 - x_1}$ (if $x_2 = x_1$, the tangent is vertical). Also, when solving for $Q$, exclude the trivial root $Q = P$ (i.e., $t_2 = t_1$ or $x_2 = x_1$).

### Example 2: Normal to a Pair of Lines Meeting the Curve Again (Medium)

Find the quadrant in which the normal to the curve $x^2 + 2xy - 3y^2 = 0$ at $(1, 1)$ meets the curve again.

**Idea / Strategy:** Factorize the homogeneous second-degree equation to identify the two straight lines forming the curve. Find the normal to the line passing through $(1, 1)$, and intersect it with the other line.

**Step 1: Factorize the curve equation.**

$$
x^2 + 2xy - 3y^2 = 0
$$

$$
x^2 + 3xy - xy - 3y^2 = 0
$$

$$
x(x + 3y) - y(x + 3y) = 0
$$

$$
(x - y)(x + 3y) = 0
$$

Thus the curve consists of two lines: $x - y = 0$ and $x + 3y = 0$.

**Step 2: Find the normal at $(1, 1)$.**

The point $(1, 1)$ lies on $x - y = 0$ (whose slope is $1$) and does not lie on $x + 3y = 0$.
Therefore, the normal at $(1, 1)$ is perpendicular to $x - y = 0$, so its slope is $-1$. Its equation is:

$$
y - 1 = -1(x - 1) \implies x + y = 2
$$

**Step 3: Intersect the normal with the other branch of the curve.**

Solve $x + y = 2$ and $x + 3y = 0$ simultaneously:

$$
(x + 3y) - (x + y) = 0 - 2 \implies 2y = -2 \implies y = -1
$$

Substituting $y = -1$ into $x + y = 2$:

$$
x = 2 - (-1) = 3
$$

The normal meets the curve again at $(3, -1)$. Since $x = 3 > 0$ and $y = -1 < 0$, the point lies in the **fourth quadrant**.

### Example 3: Tangent to a Parametric Curve Re-Intersecting the Curve (JEE Level)

If the tangent at a point $P$, with parameter $t$, on the curve $x = 4t^2 + 3$, $y = 8t^3 - 1$ ($t \in \mathbb{R}$), meets the curve again at a point $Q$, find the coordinates of $Q$.

**Idea / Strategy:** Let $P$ have parameter $t_1$ and $Q$ have parameter $t_2$ ($t_2 \ne t_1$). Compute the tangent slope at $P$ using $\frac{dy}{dx} = \frac{dy/dt}{dx/dt}$, equate it to the chord slope $\frac{y_1 - y_2}{x_1 - x_2}$, and solve for $t_2$ in terms of $t_1$.

**Step 1: Find the slope of the tangent at $P(t_1)$.**

$$
\frac{dx}{dt} = 8t, \quad \frac{dy}{dt} = 24t^2
$$

For $t \ne 0$:

$$
\frac{dy}{dx} = \frac{24t^2}{8t} = 3t
$$

So at $P(4t_1^2 + 3, 8t_1^3 - 1)$, the slope of the tangent is $3t_1$.

**Step 2: Equate tangent slope to the slope of chord $PQ$.**

Let $Q$ correspond to parameter $t_2$, so $Q = (4t_2^2 + 3, 8t_2^3 - 1)$. Using $\left(\frac{dy}{dx}\right)_P = \frac{y_1 - y_2}{x_1 - x_2}$:

$$
\frac{(8t_1^3 - 1) - (8t_2^3 - 1)}{(4t_1^2 + 3) - (4t_2^2 + 3)} = 3t_1
$$

$$
\frac{8(t_1^3 - t_2^3)}{4(t_1^2 - t_2^2)} = 3t_1
$$

Factor $t_1^3 - t_2^3 = (t_1 - t_2)(t_1^2 + t_1 t_2 + t_2^2)$ and $t_1^2 - t_2^2 = (t_1 - t_2)(t_1 + t_2)$:

$$
\frac{2(t_1 - t_2)(t_1^2 + t_1 t_2 + t_2^2)}{(t_1 - t_2)(t_1 + t_2)} = 3t_1
$$

Since $Q$ is a distinct point ($t_2 \ne t_1$), we can cancel $t_1 - t_2$ (assuming $t_1 + t_2 \ne 0$):

$$
2(t_1^2 + t_1 t_2 + t_2^2) = 3t_1(t_1 + t_2)
$$

$$
2t_1^2 + 2t_1 t_2 + 2t_2^2 = 3t_1^2 + 3t_1 t_2
$$

$$
t_1^2 + t_1 t_2 - 2t_2^2 = 0
$$

Factoring the quadratic:

$$
(t_1 - t_2)(t_1 + 2t_2) = 0
$$

Since $t_1 \ne t_2$, we must have:

$$
t_1 = -2t_2 \implies t_2 = -\frac{t_1}{2}
$$

**Step 3: Find the coordinates of $Q$ in terms of $t$ (replacing $t_1$ with $t$).**

$$
x_2 = 4\left(-\frac{t}{2}\right)^2 + 3 = t^2 + 3
$$

$$
y_2 = 8\left(-\frac{t}{2}\right)^3 - 1 = -t^3 - 1
$$

Hence, the coordinates of $Q$ are $(t^2 + 3, -t^3 - 1)$.

---

## 3. Common Parametric Coordinates

Many curves cannot be written easily as a single equation in $x$ and $y$ alone. Instead, we express both $x$ and $y$ in terms of a third variable $t$ called a **parameter**:

![Parametric curve with its tangent line and perpendicular normal line at a point](assets/parametric-curve-tangent-normal.webp)
*Figure: A parametric curve shown with its tangent and normal lines at a chosen parameter value.*

$$
x = f(t), \quad y = g(t)
$$

Every point on the curve has the form $(f(t), g(t))$. By the chain rule, whenever $x'(t) \ne 0$, the slope of the tangent is:

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{y'(t)}{x'(t)}
$$

Once you have $\frac{dy}{dx}$ at a specific parameter $t = t_0$ and the coordinates $(x_0, y_0) = (f(t_0), g(t_0))$, the equations of the tangent and normal follow directly:

- **Tangent at $t = t_0$:** $y - g(t_0) = \left(\frac{dy}{dx}\right)_{t_0} (x - f(t_0))$
- **Normal at $t = t_0$:** $(y - g(t_0))\left(\frac{dy}{dx}\right)_{t_0} + (x - f(t_0)) = 0$ (valid when $\left(\frac{dy}{dx}\right)_{t_0} \ne 0$)

**Edge-case check:** If $x'(t_0) = 0$ and $y'(t_0) \ne 0$, the tangent is vertical ($x = f(t_0)$). If both $x'(t_0) = 0$ and $y'(t_0) = 0$, evaluate $\lim_{t \to t_0} \frac{y'(t)}{x'(t)}$ to find the limiting slope.

### Example 4: Slope of a Parametric Curve at a Given $x$-Coordinate (Easy)

Find the slope of the tangent to the curve $x = 3t^2 + 1$, $y = t^3 - 1$ at $x = 1$.

**Idea / Strategy:** Differentiate $x$ and $y$ with respect to $t$ to get $\frac{dy}{dx}$ as a function of $t$, then solve $x(t) = 1$ to find the parameter $t$ and evaluate the slope.

**Step 1: Compute $\frac{dx}{dt}$, $\frac{dy}{dt}$, and $\frac{dy}{dx}$.**

$$
\frac{dx}{dt} = 6t, \quad \frac{dy}{dt} = 3t^2
$$

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{3t^2}{6t} = \frac{t}{2} \quad (t \ne 0)
$$

**Step 2: Find $t$ corresponding to $x = 1$.**

$$
3t^2 + 1 = 1 \implies 3t^2 = 0 \implies t = 0
$$

**Step 3: Evaluate the slope at $t = 0$.**

Taking the limit as $t \to 0$ (or substituting into the simplified expression $\frac{t}{2}$):

$$
\text{Slope} = \frac{0}{2} = 0
$$

### Example 5: Tangent and Normal to a Rational Parametric Curve (Medium–JEE Level)

Find the equation of the tangent and normal to the curve $x = \frac{2at^2}{1 + t^2}$, $y = \frac{2at^3}{1 + t^2}$ at the point $t = \frac{1}{2}$.

**Idea / Strategy:** First find the point $(x_1, y_1)$ at $t = \frac{1}{2}$. Then differentiate $x(t)$ and $y(t)$ using the quotient rule to obtain $\frac{dy}{dx}$, evaluate it at $t = \frac{1}{2}$, and write both line equations.

**Step 1: Find the coordinates $(x_1, y_1)$ at $t = \frac{1}{2}$.**

$$
x_1 = \frac{2a\left(\frac{1}{2}\right)^2}{1 + \left(\frac{1}{2}\right)^2} = \frac{\frac{a}{2}}{\frac{5}{4}} = \frac{2a}{5}
$$

$$
y_1 = \frac{2a\left(\frac{1}{2}\right)^3}{1 + \left(\frac{1}{2}\right)^2} = \frac{\frac{a}{4}}{\frac{5}{4}} = \frac{a}{5}
$$

So the point is $\left(\frac{2a}{5}, \frac{a}{5}\right)$.

**Step 2: Differentiate $x$ and $y$ with respect to $t$.**

Using the quotient rule on $x = \frac{2at^2}{1 + t^2}$:

$$
\frac{dx}{dt} = 2a \cdot \frac{(1 + t^2)(2t) - t^2(2t)}{(1 + t^2)^2}
$$

Wait let us write the numerator cleanly without middle dots:

$$
\frac{dx}{dt} = \frac{2a\left[2t(1 + t^2) - 2t^3\right]}{(1 + t^2)^2} = \frac{4at}{(1 + t^2)^2}
$$

Similarly, for $y = \frac{2at^3}{1 + t^2}$:

$$
\frac{dy}{dt} = \frac{2a\left[3t^2(1 + t^2) - t^3(2t)\right]}{(1 + t^2)^2} = \frac{2at^2(3 + t^2)}{(1 + t^2)^2}
$$

**Step 3: Compute $\frac{dy}{dx}$ and evaluate at $t = \frac{1}{2}$.**

$$
\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{2at^2(3 + t^2)}{4at} = \frac{1}{2}t(3 + t^2)
$$

At $t = \frac{1}{2}$ (assuming $a \ne 0$):

$$
\left(\frac{dy}{dx}\right)_{t = 1/2} = \frac{1}{2}\left(\frac{1}{2}\right)\left(3 + \frac{1}{4}\right) = \frac{1}{4}\left(\frac{13}{4}\right) = \frac{13}{16}
$$

**Step 4: Write the equation of the tangent.**

$$
y - \frac{a}{5} = \frac{13}{16}\left(x - \frac{2a}{5}\right)
$$

$$
16y - \frac{16a}{5} = 13x - \frac{26a}{5}
$$

$$
13x - 16y = 2a
$$

**Step 5: Write the equation of the normal.**

Using $\left(y - \frac{a}{5}\right)\left(\frac{13}{16}\right) + \left(x - \frac{2a}{5}\right) = 0$:

$$
13\left(y - \frac{a}{5}\right) + 16\left(x - \frac{2a}{5}\right) = 0
$$

$$
16x + 13y - \frac{32a + 13a}{5} = 0
$$

$$
16x + 13y = 9a
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Tangent to second-degree curve $S = 0$ | $T \equiv axx_1 + byy_1 + h(xy_1 + yx_1) + g(x + x_1) + f(y + y_1) + c = 0$ | $(x_1, y_1)$ must lie on $S = 0$ |
| Tangent at $P(x_1, y_1)$ meeting curve again at $Q(x_2, y_2)$ | $\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = \frac{y_2 - y_1}{x_2 - x_1}$ | $x_2 \ne x_1$, $Q \ne P$ |
| Tangent from external point $Q(x_2, y_2)$ to $P(x_1, y_1)$ | $\left(\frac{dy}{dx}\right)_{(x_1, y_1)} = \frac{y_2 - y_1}{x_2 - x_1}$ | $x_2 \ne x_1$, $P$ lies on curve |
| Derivative of parametric curve $x = f(t), y = g(t)$ | $\frac{dy}{dx} = \frac{dy/dt}{dx/dt} = \frac{y'(t)}{x'(t)}$ | $x'(t) \ne 0$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails & Right Approach |
|---|---|
| Applying $T = 0$ directly when $(x_1, y_1)$ is an **external** point | If $S(x_1, y_1) \ne 0$, $T = 0$ gives the **chord of contact**, not a tangent! Always check $S(x_1, y_1) = 0$ first. For an external point, use $\left(\frac{dy}{dx}\right)_P = \frac{y_2 - y_1}{x_2 - x_1}$ or the discriminant condition. |
| Replacing $3x$ with $3(x + x_1)$ in $T = 0$ | Remember the general equation has **$2gx$** and **$2fy$**. So $x \to \frac{x + x_1}{2}$, meaning $-3x \to -\frac{3}{2}(x + x_1)$, not $-3(x + x_1)$. |
| Keeping the trivial root $t_2 = t_1$ in re-intersection problems | The chord $PQ$ equation naturally yields $(t_1 - t_2)$ as a factor. Always reject $t_2 = t_1$ since $Q$ is a *different* point on the curve. |
| Differentiating $x = f(t), y = g(t)$ and writing $\frac{dy}{dx} = \frac{dx/dt}{dy/dt}$ | Inverting the ratio gives $\frac{dx}{dy}$ (negative reciprocal of the normal slope), not $\frac{dy}{dx}$. Always put $y'(t)$ in the numerator and $x'(t)$ in the denominator. |

---

## Quick Check (Try It Yourself)

1. Use $T = 0$ to find the equation of the tangent to the curve $x^2 + xy + y^2 - 3 = 0$ at $(1, 1)$.

<details>
<summary>Show Answer & Explanation</summary>

First verify $(1, 1)$ lies on the curve: $1^2 + (1)(1) + 1^2 - 3 = 0$.

Apply $T = 0$ with $x^2 \to xx_1$, $xy \to \frac{xy_1 + yx_1}{2}$, $y^2 \to yy_1$:

$$xx_1 + \frac{xy_1 + yx_1}{2} + yy_1 - 3 = 0$$

Substitute $(x_1, y_1) = (1, 1)$:

$$x + \frac{x + y}{2} + y - 3 = 0 \implies \frac{3}{2}x + \frac{3}{2}y = 3 \implies x + y = 2$$

</details>

2. For the parametric curve $x = t^2$, $y = t^3$, find the slope of the tangent at $t = 2$.

<details>
<summary>Show Answer & Explanation</summary>

Compute the derivatives with respect to $t$:

$$\frac{dx}{dt} = 2t, \quad \frac{dy}{dt} = 3t^2$$

Therefore:

$$\frac{dy}{dx} = \frac{3t^2}{2t} = \frac{3t}{2} \quad (t \ne 0)$$

At $t = 2$, the slope of the tangent is $\frac{3(2)}{2} = 3$.

</details>

3. If the tangent at $P(t_1)$ on $x = 4t^2 + 3$, $y = 8t^3 - 1$ meets the curve again at $Q(t_2)$, what is $t_2$ when $t_1 = 4$?

<details>
<summary>Show Answer & Explanation</summary>

From the re-intersection relation derived in Example 3, $t_2 = -\frac{t_1}{2}$.

Substituting $t_1 = 4$:

$$t_2 = -\frac{4}{2} = -2$$

</details>

