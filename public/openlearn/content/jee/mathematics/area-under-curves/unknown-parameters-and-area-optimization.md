# Unknown Parameters and Area Optimization

## Introduction

In standard area-under-the-curve problems, every equation is completely known and your goal is to compute a single numerical area. In JEE Mathematics, however, problems frequently reverse this workflow: **you are given the area (or a condition on the area, such as equal division or minimum area) and asked to find an unknown parameter, a dividing line, or the original function itself.**

Think of this like engineering a container to hold a specified volume of water, or tilting a lid over a parabolic bowl until the trapped space is as small as possible. Instead of just evaluating a definite integral, you will combine definite integration with differentiation (the Newton–Leibniz rule), coordinate geometry (tangents and discriminants), and maxima–minima calculus.

**Prerequisites:**
- Evaluating definite integrals and splitting integrals across $x$-axis crossings using absolute value: $A = \int_a^b |f(x)| \, dx$.
- Area between two curves: $A = \int_{x_1}^{x_2} [f(x) - g(x)] \, dx$ when $f(x) \ge g(x)$ on $[x_1, x_2]$.
- Basic differentiation, quadratic discriminants ($D = b^2 - 4ac$), and first-derivative tests for minima.

---

## 1. Differentiating an Area Integral with Respect to Its Upper Limit

When a non-negative function $y = f(x)$ is bounded by the $x$-axis, $x = a$, and a variable right boundary $x = t$, the enclosed area is itself a function of $t$:

![Geometric illustration of differentiating an area integral with respect to its moving upper limit](assets/ftc-geometric.webp)
*Figure: Geometric interpretation of the Fundamental Theorem of Calculus showing how a small change in the upper limit adds a thin rectangular strip of height f(x).*

$$
A(t) = \int_a^t f(x) \, dx \quad (f(x) \ge 0 \text{ on } [a, t])
$$

**Intuition:** Imagine sliding the vertical wall at $x = t$ slightly to the right by a tiny width $dt$. The new sliver of area added is a thin rectangle of height $f(t)$ and width $dt$, so $dA \approx f(t) \, dt$. Dividing by $dt$ gives the rate at which area accumulates, which is simply the height of the curve at the moving boundary.

**Derivation (Fundamental Theorem of Calculus):**
If $F(x)$ is an antiderivative of a continuous function $f(x)$ (so $F'(x) = f(x)$), then:

$$
A(t) = \int_a^t f(x) \, dx = F(t) - F(a)
$$

Differentiating both sides with respect to $t$ (noting that $F(a)$ is a constant):

$$
\frac{dA}{dt} = F'(t) - 0 = f(t)
$$

This lets you recover an unknown function $f(t)$ directly from an algebraic or trigonometric expression for its accumulated area $A(t)$.

### Example 1: Recovering $f(\pi/4)$ from a Variable Area Function

Let $y = f(x)$ be a non-negative function such that the area bounded by $y = f(x)$, the $x$-axis, $x = 0$, and $x = t$ for $t \in \left(0, \frac{\pi}{2}\right)$ is $\sin t - t \cos t$ for all $t \in \left(0, \frac{\pi}{2}\right)$. Find $f\left(\frac{\pi}{4}\right)$.

**Idea / Strategy:** Since $f(x) \ge 0$ on $(0, \pi/2)$, the given area equals the definite integral $\int_0^t f(x) \, dx$. Differentiate both sides with respect to $t$ to isolate $f(t)$, then substitute $t = \frac{\pi}{4}$.

**Step 1: Set up the integral equation.**
Because $y = f(x)$ is non-negative on $\left(0, \frac{\pi}{2}\right)$, no absolute value sign is needed:

$$
\int_0^t f(x) \, dx = \sin t - t \cos t
$$

**Step 2: Differentiate both sides with respect to $t$.**
Applying the derivative to the left-hand side gives $f(t)$. On the right-hand side, apply the product rule to $t \cos t$:

$$
f(t) = \frac{d}{dt}(\sin t) - \frac{d}{dt}(t \cos t)
$$

$$
f(t) = \cos t - \left(\cos t + t(-\sin t)\right)
$$

$$
f(t) = \cos t - \cos t + t \sin t = t \sin t
$$

**Step 3: Check non-negativity and evaluate at $t = \frac{\pi}{4}$.**
For $t \in \left(0, \frac{\pi}{2}\right)$, both $t > 0$ and $\sin t > 0$, so $f(t) = t \sin t > 0$, confirming the non-negativity condition. Substituting $t = \frac{\pi}{4}$:

$$
f\left(\frac{\pi}{4}\right) = \frac{\pi}{4} \sin\left(\frac{\pi}{4}\right) = \frac{\pi}{4} \cdot \frac{1}{\sqrt{2}} = \frac{\pi}{4\sqrt{2}}
$$

---

## 2. Equal-Area and Ratio Division by Lines or Ordinates

A classic parameter-determination problem gives a fixed region and asks for a vertical ordinate $x = k$ or a line $y = mx$ that splits the region into two parts with equal areas (or a given area ratio $p : q$).

![Shaded region under a curve between two vertical bounds representing a definite integral](assets/area-crossing-x-axis.webp)
*Figure: Definite integral represented as the shaded area under a curve between two vertical boundaries.*

**Intuition:** Think of slicing a cake. If you know the total area $A_{\text{total}}$ of the region, then:
- Splitting into **two equal areas** means each piece has area $\frac{1}{2} A_{\text{total}}$.
- Splitting in the **ratio $p : q$** by a vertical line $x = k$ between $a$ and $b$ means $\int_a^k y \, dx = \frac{p}{q} \int_k^b y \, dx$, or equivalently $\int_a^k y \, dx = \frac{p}{p + q} A_{\text{total}}$.

Whenever one of the sub-regions is a simple geometric shape (like a right triangle), using geometry ($\frac{1}{2} \times \text{base} \times \text{height}$) instead of a second integral makes the algebra much faster.

### Example 2: Dividing the Area Under $y = \cos x$ in a $3:1$ Ratio

Find the value of $k$ in $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ such that:

$$
\int_{-\pi/2}^k \cos x \, dx = 3 \int_k^{\pi/2} \cos x \, dx
$$

**Idea / Strategy:** On $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\cos x \ge 0$, so both integrals represent genuine positive areas. Evaluate each definite integral directly in terms of $\sin k$ and solve the resulting linear equation in $\sin k$.

**Step 1: Evaluate both definite integrals.**
Using $\int \cos x \, dx = \sin x$:

$$
\left[\sin x\right]_{-\pi/2}^k = 3 \left[\sin x\right]_k^{\pi/2}
$$

$$
\sin k - \sin\left(-\frac{\pi}{2}\right) = 3 \left(\sin\left(\frac{\pi}{2}\right) - \sin k\right)
$$

**Step 2: Simplify using standard trigonometric values.**
Since $\sin\left(-\frac{\pi}{2}\right) = -1$ and $\sin\left(\frac{\pi}{2}\right) = 1$:

$$
\sin k - (-1) = 3(1 - \sin k)
$$

$$
\sin k + 1 = 3 - 3 \sin k
$$

**Step 3: Solve for $k$.**

$$
4 \sin k = 2 \implies \sin k = \frac{1}{2}
$$

Since $k \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, the unique solution is:

$$
k = \frac{\pi}{6}
$$

### Example 3: Line Through the Origin Dividing a Curvilinear Triangle Equally

Find the equation of the line passing through the origin and dividing the curvilinear triangle with vertex at the origin, bounded by the curves $y = 2x - x^2$, $y = 0$, and $x = 1$, into two parts of equal areas.

**Idea / Strategy:** First compute the total area of the curvilinear triangle $OBA$ bounded by $y = 2x - x^2$, $y = 0$, and $x = 1$. Then let the dividing line $OC$ through $(0, 0)$ meet the vertical boundary $x = 1$ at $C(1, y_0)$. Because the lower part $\triangle OCB$ is a right triangle, equate its geometric area to half the total area to find $y_0$ and the slope of $OC$.

**Step 1: Sketch and compute the total area of region $OBA$.**
The parabola $y = 2x - x^2 = x(2 - x)$ passes through $(0, 0)$ and $(1, 1)$, and lies above the $x$-axis on $[1]$. Let $O = (0, 0)$, $B = (1, 0)$, and $A = (1, 1)$.

$$
\text{Area}(OBA) = \int_0^1 (2x - x^2) \, dx = \left[x^2 - \frac{x^3}{3}\right]_0^1 = 1 - \frac{1}{3} = \frac{2}{3} \text{ sq. units}
$$

**Step 2: Set each half-area to $A_1 = \frac{1}{3}$.**
Since the line divides the total area $\frac{2}{3}$ into two equal parts $A_1$:

$$
A_1 = \frac{1}{2} \times \frac{2}{3} = \frac{1}{3} \text{ sq. units}
$$

**Step 3: Use triangle geometry to locate point $C(1, y_0)$.**
Let the line through $O(0, 0)$ intersect the vertical line $x = 1$ at $C(1, y_0)$ (with $0 < y_0 < 1$). The lower region is the right-angled triangle $\triangle OCB$ with base $OB = 1$ and height $CB = y_0$:

$$
\text{Area}(\triangle OCB) = \frac{1}{2} \times 1 \times y_0 = \frac{1}{3} \implies y_0 = \frac{2}{3}
$$

Thus $C$ has coordinates $\left(1, \frac{2}{3}\right)$ (and indeed $\frac{2}{3} < 1$, so $C$ lies strictly below $A(1, 1)$).

**Step 4: Write the equation of line $OC$.**
The slope of line $OC$ is:

$$
m = \frac{\frac{2}{3} - 0}{1 - 0} = \frac{2}{3}
$$

Therefore, the required line is:

$$
y = \frac{2}{3}x
$$

---

## 3. Recovering a Curve from Its Slope and Computing Its Area

Sometimes the curve $y = f(x)$ is not given explicitly. Instead, you are given its slope $\frac{dy}{dx}$ and a point $(x_0, y_0)$ through which it passes.

**Intuition:** Integrating the slope $\frac{dy}{dx}$ gives a family of parallel curves differing only by a vertical shift $+c$. Passing through a single known point $(x_0, y_0)$ locks down $c$, after which you find the $x$-intercepts and integrate as usual.

### Example 4: Finding the Curve from Its Slope and Computing Its Area with the $x$-Axis

Let $y$ be the function which passes through $(1, 2)$ having slope $(2x + 1)$. Find the area bounded between the curve and the $x$-axis.

**Idea / Strategy:** Integrate $\frac{dy}{dx} = 2x + 1$, substitute $(1, 2)$ to find the integration constant $c$, find where the resulting parabola crosses the $x$-axis, and integrate $|y|$ between those roots.

**Step 1: Integrate the slope to find $y$.**

$$
\frac{dy}{dx} = 2x + 1 \implies y = \int (2x + 1) \, dx = x^2 + x + c
$$

**Step 2: Use the point $(1, 2)$ to determine $c$.**
Substituting $x = 1$ and $y = 2$:

$$
2 = (1)^2 + 1 + c \implies c = 0
$$

So the curve is $y = x^2 + x$.

**Step 3: Find the $x$-intercepts and sign of $y$.**
Setting $y = 0$:

$$
x^2 + x = 0 \implies x(x + 1) = 0 \implies x = -1, \, 0
$$

On the interval $(-1, 0)$, $x^2 + x < 0$ (the parabola opens upward with vertex $V\left(-\frac{1}{2}, -\frac{1}{4}\right)$ below the $x$-axis).

**Step 4: Compute the enclosed area.**

$$
A = \left|\int_{-1}^0 (x^2 + x) \, dx\right| = \left|\left[\frac{x^3}{3} + \frac{x^2}{2}\right]_{-1}^0\right|
$$

$$
A = \left|0 - \left(\frac{(-1)^3}{3} + \frac{(-1)^2}{2}\right)\right| = \left|-\left(-\frac{1}{3} + \frac{1}{2}\right)\right| = \frac{1}{6} \text{ sq. unit}
$$

---

## 4. Tangent-Bounded Regions

When a region is bounded by a curve and tangents drawn to it from an external point (such as the origin), you must first determine the unknown slope $m$ of the tangent(s) before setting up the area integral.

**Intuition:** A line through the origin has the form $y = mx$. For it to be tangent to a parabola $y = ax^2 + bx + c$, the intersection equation $ax^2 + bx + c = mx$ must have **two coincident roots**, which happens if and only if its discriminant $D = 0$.

### Example 5: Area Bounded by $y = x^2 + 1$ and Tangents from the Origin

Find the area bounded by $y = x^2 + 1$ and the tangents to it drawn from the origin.

**Idea / Strategy:** Note that $y = x^2 + 1$ is an even function (symmetric about the $y$-axis). Write the tangent from $(0, 0)$ as $y = mx$, impose $D = 0$ on $x^2 + 1 = mx$ to find $m$ and the points of tangency, and use symmetry to double the first-quadrant area.

**Step 1: Find the tangent slopes $m$ using $D = 0$.**
Substitute $y = mx$ into $y = x^2 + 1$:

$$
mx = x^2 + 1 \implies x^2 - mx + 1 = 0
$$

For tangency, the quadratic must have a repeated root, so its discriminant is zero:

$$
D = (-m)^2 - 4(1)(1) = 0 \implies m^2 = 4 \implies m = \pm 2
$$

**Step 2: Find the points of tangency.**
For $m = 2$, the equation becomes $x^2 - 2x + 1 = 0 \implies (x - 1)^2 = 0 \implies x = 1$, giving $y = 2(1) = 2$.
By symmetry (for $m = -2$), the other point of tangency is $(-1, 2)$.

**Step 3: Compute the bounded area using $y$-axis symmetry.**
For $x \in [1]$, the parabola $y = x^2 + 1$ lies above the tangent $y = 2x$ (since $x^2 + 1 - 2x = (x - 1)^2 \ge 0$). Doubling the area in the first quadrant:

$$
A = 2 \int_0^1 \left[(x^2 + 1) - 2x\right] dx = 2 \int_0^1 (x - 1)^2 \, dx
$$

$$
A = 2 \left[\frac{(x - 1)^3}{3}\right]_0^1 = 2 \left(0 - \frac{(-1)^3}{3}\right) = 2 \left(\frac{1}{3}\right) = \frac{2}{3} \text{ sq. units}
$$

---

## 5. Minimizing Enclosed Area (Area Optimization)

In area optimization problems, a parameter (such as a vertical shift $a$ of a curve, or the slope $k$ of a cutting line) varies, and you must choose its value to **minimize** the enclosed area.

![Area enclosed between two intersecting curves f(x) and g(x)](assets/area-between-curves.webp)
*Figure: Region enclosed between two curves between their points of intersection, where the total area depends on the relative position of the curves.*

There are two main patterns you will encounter in JEE problems:

1. **Vertical Shift of a Monotonic Curve (Root-Midpoint Principle):**
   Suppose $f(x)$ is strictly monotonic (either strictly increasing or strictly decreasing) on $[p, q]$ and crosses the $x$-axis at $x = c \in (p, q)$ as a vertical shift parameter $a$ varies (so $f(x) = g(x) + a$ with $f(c) = 0$). Then the total area between $y = f(x)$, the $x$-axis, $x = p$, and $x = q$ is:

   

$$
A = \int_p^q |f(x)| \, dx = \left|\int_p^c f(x) \, dx\right| + \left|\int_c^q f(x) \, dx\right|
$$

   Differentiating $A$ with respect to $c$ (using the Newton–Leibniz rule and $f(c) = 0$) yields $f(c) \cdot 1 - f(c) \cdot 1$ plus the boundary contributions from $a$: specifically, $\frac{dA}{da} = (c - p) - (q - c) = 0$ (up to sign), which forces:

   

$$
c = \frac{p + q}{2}
$$

   **In plain English:** For a monotonic curve on $[p, q]$, the enclosed area with the $x$-axis is minimized when the curve crosses the $x$-axis **at the exact midpoint** of $[p, q]$!

2. **Variable Line Cutting a Parabola:**
   Express the enclosed area $A(k)$ directly as a function of the parameter $k$ using Vieta's formulas ($x_1 + x_2$, $x_1 x_2$, and $|x_2 - x_1| = \sqrt{(x_1 + x_2)^2 - 4x_1 x_2}$), then minimize $A(k)$ by completing the square or setting $A'(k) = 0$.

### Example 6: Minimizing Area of a Monotonic Cubic on $(0, 2)$

Consider a function $f(x)$ whose derivative is $f'(x) = x^2 - 2x = x(x - 2)$, so that $f(x) = \frac{x^3}{3} - x^2 + a$ is monotonic on $(0, 2)$. Find the value of the constant $a$ for which the area bounded by $y = f(x)$, the $x$-axis, $x = 0$, and $x = 2$ is minimum.

**Idea / Strategy:** Verify that $f(x)$ is monotonic on $(0, 2)$, apply the midpoint crossing condition for minimum area to find the $x$-intercept $c$, and substitute $f(c) = 0$ to solve for $a$.

**Step 1: Verify monotonicity on $(0, 2)$.**
We are given $f'(x) = x(x - 2)$. For all $x \in (0, 2)$, $x > 0$ and $(x - 2) < 0$, so:

$$
f'(x) < 0 \quad \forall \, x \in (0, 2)
$$

Thus $f(x)$ is strictly decreasing (monotonic) on $(0, 2)$.

**Step 2: Apply the minimum-area crossing condition.**
Let $f(x)$ cross the $x$-axis at $x = c \in (0, 2)$. Since $f(x)$ is decreasing, $f(x) > 0$ on $(0, c)$ and $f(x) < 0$ on $(c, 2)$, so:

$$
A(a) = \int_0^c \left(\frac{x^3}{3} - x^2 + a\right) dx - \int_c^2 \left(\frac{x^3}{3} - x^2 + a\right) dx
$$

Differentiating with respect to $a$ (noting that $f(c) = 0$, so the $\frac{dc}{da}$ boundary terms cancel):

$$
\frac{dA}{da} = \int_0^c 1 \, dx - \int_c^2 1 \, dx = c - (2 - c) = 2c - 2
$$

Setting $\frac{dA}{da} = 0$ gives the midpoint of $(0, 2)$:

$$
c = \frac{0 + 2}{2} = 1
$$

(Moreover, $\frac{d^2 A}{da^2} = 2\frac{dc}{da} = -\frac{2}{f'(c)} > 0$ since $f'(1) = -1 < 0$, confirming a minimum.)

**Step 3: Solve for $a$ using $f(1) = 0$.**

$$
f(1) = \frac{1^3}{3} - 1^2 + a = 0 \implies \frac{1}{3} - 1 + a = 0 \implies a = \frac{2}{3}
$$

### Example 7: Least Area Bounded by $y = x^2 + 2x - 3$ and the Line $y = kx + 1$

If the area bounded by the parabola $y = x^2 + 2x - 3$ and the line $y = kx + 1$ is least, find $k$ and also the least area.

**Idea / Strategy:** Find the quadratic equation for the intersection abscissas $x_1$ and $x_2$, express the area integral $\int_{x_1}^{x_2} \left[(kx + 1) - (x^2 + 2x - 3)\right] dx$ purely in terms of $x_1 + x_2$ and $x_1 x_2$ using Vieta's formulas, simplify to a function of $(k - 2)^2$, and minimize by inspection.

**Step 1: Find the intersection equation and Vieta's relations.**
Equating the line and the parabola:

$$
x^2 + 2x - 3 = kx + 1 \implies x^2 + (2 - k)x - 4 = 0
$$

Since the discriminant is $(2 - k)^2 + 16 > 0$ for all real $k$, the line always intersects the parabola at two distinct real points $x_1 < x_2$. By Vieta's formulas:

$$
x_1 + x_2 = k - 2, \qquad x_1 x_2 = -4
$$

**Step 2: Set up and evaluate the area integral.**
Between $x_1$ and $x_2$, the line lies above the upward-opening parabola:

$$
A = \int_{x_1}^{x_2} \left[(kx + 1) - (x^2 + 2x - 3)\right] dx = \int_{x_1}^{x_2} \left[(k - 2)x - x^2 + 4\right] dx
$$

$$
A = \left[(k - 2)\frac{x^2}{2} - \frac{x^3}{3} + 4x\right]_{x_1}^{x_2}
$$

$$
A = (k - 2)\frac{x_2^2 - x_1^2}{2} - \frac{x_2^3 - x_1^3}{3} + 4(x_2 - x_1)
$$

**Step 3: Factor out $(x_2 - x_1)$ and substitute Vieta's relations.**

$$
A = (x_2 - x_1)\left[\frac{k - 2}{2}(x_2 + x_1) - \frac{1}{3}\left(x_2^2 + x_1 x_2 + x_1^2\right) + 4\right]
$$

Rewrite $x_2^2 + x_1 x_2 + x_1^2 = (x_1 + x_2)^2 - x_1 x_2$, and use $x_2 - x_1 = \sqrt{(x_1 + x_2)^2 - 4x_1 x_2}$:

$$
A = \sqrt{(k - 2)^2 - 4(-4)} \left[\frac{(k - 2)^2}{2} - \frac{1}{3}\left((k - 2)^2 - (-4)\right) + 4\right]
$$

$$
A = \sqrt{(k - 2)^2 + 16} \left[\frac{(k - 2)^2}{2} - \frac{(k - 2)^2}{3} - \frac{4}{3} + 4\right]
$$

$$
A = \sqrt{(k - 2)^2 + 16} \left[\frac{(k - 2)^2}{6} + \frac{8}{3}\right] = \sqrt{(k - 2)^2 + 16} \left[\frac{(k - 2)^2 + 16}{6}\right]
$$

$$
A(k) = \frac{\left[(k - 2)^2 + 16\right]^{3/2}}{6}
$$

**Step 4: Minimize $A(k)$.**
Since $(k - 2)^2 \ge 0$ for all real $k$, $A(k)$ is minimum when $(k - 2)^2 = 0$, i.e., $k = 2$. Substituting $k = 2$:

$$
A_{\min} = \frac{16^{3/2}}{6} = \frac{64}{6} = \frac{32}{3} \text{ sq. units}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Differentiating area integral | $\frac{d}{dt} \int_a^t f(x) \, dx = f(t)$ | $f(x) \ge 0$ and continuous on $[a, t]$ |
| Ratio division by $x = k$ | $\int_a^k f(x) \, dx = \frac{p}{q} \int_k^b f(x) \, dx$ | $f(x) \ge 0$ on $[a, b]$, $a < k < b$ |
| Tangency to parabola | $D = b^2 - 4ac = 0$ | Line $y = mx$ tangent to quadratic $y = ax^2 + bx + c$ |
| Minimum area of monotonic curve | $f\left(\frac{p + q}{2}\right) = 0$ | $f(x)$ strictly monotonic on $(p, q)$ |
| Parabola–line enclosed area | $A = \frac{\left[(x_1 + x_2)^2 - 4x_1 x_2\right]^{3/2}}{6}$ | Line $y = kx + c$ cutting $y = x^2 + px + q$ at $x_1 < x_2$ |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails & What to Do Instead (Right) |
| :--- | :--- |
| **Forgetting absolute value when $f(x)$ changes sign:** Writing $\int_a^t f(x)\,dx = A(t)$ even when $f(x) < 0$. | Differentiation gives $-f(t)$ where $f(x) < 0$. Always check the sign of $f(x)$ on the given interval before dropping $|\cdot|$. |
| **Using the midpoint rule on non-monotonic curves:** Assuming $f\left(\frac{p+q}{2}\right) = 0$ always minimizes $\int_p^q |f(x)| \, dx$. | The midpoint rule only holds when $f(x)$ is **strictly monotonic** on $(p, q)$ (so it crosses the $x$-axis at most once). Always check the sign of $f'(x)$ first. |
| **Integrating only one side of a symmetric tangent region:** Computing $\int_0^1 [(x^2+1) - 2x]\,dx$ and forgetting to multiply by $2$. | Two tangents from the origin bound a symmetric region across the $y$-axis; remember to double the first-quadrant area. |

---

## Quick Check (Try It Yourself)

1. A non-negative function $y = f(x)$ satisfies $\int_0^t f(x) \, dx = t^2 + \sin t$ for $t \in \left(0, \frac{\pi}{2}\right)$. Find $f\left(\frac{\pi}{3}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Differentiating both sides with respect to $t$:

$$f(t) = 2t + \cos t$$

Evaluating at $t = \frac{\pi}{3}$:

$$f\left(\frac{\pi}{3}\right) = \frac{2\pi}{3} + \cos\left(\frac{\pi}{3}\right) = \frac{2\pi}{3} + \frac{1}{2}$$

</details>

2. Find $k \in \left(0, \frac{\pi}{2}\right)$ such that the vertical line $x = k$ divides the area bounded by $y = \sin x$, the $x$-axis, $x = 0$, and $x = \frac{\pi}{2}$ into two equal parts.

<details>
<summary>Show Answer & Explanation</summary>

Since $\sin x \ge 0$ on $\left[0, \frac{\pi}{2}\right]$:

$$\int_0^k \sin x \, dx = \int_k^{\pi/2} \sin x \, dx$$

$$\left[-\cos x\right]_0^k = \left[-\cos x\right]_k^{\pi/2} \implies 1 - \cos k = \cos k - 0 \implies 2\cos k = 1 \implies \cos k = \frac{1}{2}$$

For $k \in \left(0, \frac{\pi}{2}\right)$, this gives $k = \frac{\pi}{3}$.

</details>

3. Find the area bounded by the parabola $y = x^2 + 4$ and the tangents drawn to it from the origin.

<details>
<summary>Show Answer & Explanation</summary>

Let the tangent from $(0, 0)$ be $y = mx$. Substituting into $y = x^2 + 4$ gives $x^2 - mx + 4 = 0$.

For tangency, $D = m^2 - 16 = 0 \implies m = \pm 4$. For $m = 4$, $(x - 2)^2 = 0 \implies x = 2$.

By symmetry about the $y$-axis:

$$A = 2 \int_0^2 \left[(x^2 + 4) - 4x\right] dx = 2 \int_0^2 (x - 2)^2 \, dx = 2 \left[\frac{(x - 2)^3}{3}\right]_0^2 = 2\left(0 + \frac{8}{3}\right) = \frac{16}{3} \text{ sq. units}$$

</details>

