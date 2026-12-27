# Area Under Curves and Coordinate Axes

## Introduction

Finding the area of a flat shape with straight edges like a rectangle or a triangle is simple because we have fixed geometric formulas. But when a boundary is curved, such as a parabola or a trigonometric graph, elementary geometry is no longer enough. Definite integration solves this by slicing the region into infinitely many paper-thin rectangles, computing the area of each tiny slice, and summing them up across the interval.

Think of it like measuring the area of a curved garden bed by laying down ultra-thin rectangular planks side by side: each plank has an area equal to its height multiplied by its tiny width, and adding all the planks together gives the exact area.

Before starting this lesson, make sure you are comfortable with:
- Evaluating basic definite integrals (polynomials, trigonometric functions, and absolute value functions).
- Finding $x$-intercepts and $y$-intercepts of standard curves.
- Sketching rough graphs of lines, parabolas, and modulus functions.

```mermaid
flowchart TD
    A["Identify the bounding curve and axis"] --> B{"Bounded with x-axis or y-axis?"}
    B -->|"x-axis (use vertical strip dx)"| C["Find x-intercepts in (a, b)"]
    C --> D{"Does y = f(x) change sign in [a, b]?"}
    D -->|"No, y >= 0"| E["A = integral from a to b of y dx"]
    D -->|"No, y <= 0"| F["A = |integral from a to b of y dx|"]
    D -->|"Yes, crosses at x = c"| G["Split at c: |int_a^c y dx| + |int_c^b y dx|"]
    B -->|"y-axis (use horizontal strip dy)"| H["Express x = g(y) and find y-limits c, d"]
    H --> I["A = integral from c to d of |g(y)| dy"]
```

---

## 1. Area Under a Curve and the $x$-axis (Vertical Strips)

When a region is bounded by a curve $y = f(x)$, the $x$-axis, and two vertical lines (ordinates) $x = a$ and $x = b$ with $b > a$, we slice the region vertically into thin strips parallel to the $y$-axis.

### Case (a): Curve Completely Above the $x$-axis

Suppose $y = f(x)$ lies entirely above (or on) the $x$-axis on the interval $[a, b]$, meaning $f(x) \ge 0$ for all $x \in [a, b]$.

![Shaded region under a positive curve y = f(x) above the x-axis between x = a and x = b](content/jee/mathematics/definite-integration/assets/integral-region.webp)
*Figure: Geometric interpretation of the definite integral as the area under a curve y = f(x) above the x-axis from x = a to x = b.*

**Derivation:**
Consider a thin vertical strip at distance $x$ from the $y$-axis, with infinitesimally small thickness $dx$ and height $y = f(x)$. Since the strip is nearly a rectangle:

$$
dA = y \, dx
$$

Summing the areas of all such strips from $x = a$ to $x = b$ gives the total area:

$$
A = \int_{a}^{b} y \, dx = \int_{a}^{b} f(x) \, dx
$$

### Example 1: Area Under $y = \sec^2 x$ Between $x = \frac{\pi}{6}$ and $x = \frac{\pi}{3}$

Find the area bounded by the curve $y = \sec^2 x$, the $x$-axis, and the lines $x = \frac{\pi}{6}$ and $x = \frac{\pi}{3}$.

**Idea / Strategy:**
Check whether $y = \sec^2 x$ is continuous and non-negative on $\left[\frac{\pi}{6}, \frac{\pi}{3}\right]$. Since $\sec^2 x > 0$ everywhere it is defined, we can apply the direct vertical-strip formula $A = \int_a^b y \, dx$.

**Step 1: Domain and sign check**
On $\left[\frac{\pi}{6}, \frac{\pi}{3}\right]$, $\cos x > 0$, so $\sec^2 x = \frac{1}{\cos^2 x}$ is continuous and strictly positive ($y > 0$). No splitting is needed.

**Step 2: Set up and evaluate the definite integral**

$$
A = \int_{\pi/6}^{\pi/3} \sec^2 x \, dx
$$

Since $\frac{d}{dx}(\tan x) = \sec^2 x$:

$$
A = \Big[ \tan x \Big]_{\pi/6}^{\pi/3}
$$

$$
A = \tan\left(\frac{\pi}{3}\right) - \tan\left(\frac{\pi}{6}\right)
$$

$$
A = \sqrt{3} - \frac{1}{\sqrt{3}} = \frac{3 - 1}{\sqrt{3}} = \frac{2}{\sqrt{3}} \text{ sq. units}
$$

### Example 2: Larger Area Bounded by $y = 4 + 3x - x^2$ and the Coordinate Axes

Compute the larger area bounded by the curve $y = 4 + 3x - x^2$ and the coordinate axes.

**Idea / Strategy:**
First find where the parabola cuts the $x$-axis ($y = 0$) and $y$-axis ($x = 0$). The coordinate axes divide the region under the parabola into separate parts; identify which part has the larger area and integrate over its $x$-interval.

**Step 1: Find the $x$-intercepts and $y$-intercept**
Set $y = 0$:

$$
4 + 3x - x^2 = 0
$$

$$
x^2 - 3x - 4 = 0
$$

$$
(x - 4)(x + 1) = 0 \implies x = -1, \, 4
$$

At $x = 0$, $y = 4$. Since the coefficient of $x^2$ is negative ($-1 < 0$), the parabola opens downward and lies above the $x$-axis for $x \in [-1, 4]$.

**Step 2: Identify the larger bounded region**
The $y$-axis ($x = 0$) splits the arch above the $x$-axis into two regions:
- Left region: bounded by the curve, $x$-axis, and $y$-axis on $[-1, 0]$ (base length $1$).
- Right region: bounded by the curve, $x$-axis, and $y$-axis on $[1]$ (base length $4$).

Clearly, the region on $[1]$ is the larger area.

**Step 3: Set up and evaluate the integral**

$$
A = \int_{0}^{4} y \, dx = \int_{0}^{4} (4 + 3x - x^2) \, dx
$$

$$
A = \left[ 4x + \frac{3x^2}{2} - \frac{x^3}{3} \right]_{0}^{4}
$$

$$
A = \left( 4(4) + \frac{3(16)}{2} - \frac{64}{3} \right) - 0
$$

$$
A = 16 + 24 - \frac{64}{3} = 40 - \frac{64}{3} = \frac{120 - 64}{3} = \frac{56}{3} \text{ sq. units}
$$

---

### Case (b): Curve Completely Below the $x$-axis

If $y = f(x)$ lies completely below the $x$-axis on $[a, b]$ (so $f(x) \le 0$ for all $x \in [a, b]$), then the definite integral $\int_a^b y \, dx$ will be negative because every strip height $y$ is negative. Since geometric area is always non-negative, we take the absolute value:

$$
A = \left| \int_{a}^{b} y \, dx \right| = -\int_{a}^{b} f(x) \, dx
$$

### Example 3: Area Bounded by $y = x^2 + x$ and the $x$-axis

Find the area bounded by the curve $y = x^2 + x$ and the $x$-axis.

**Idea / Strategy:**
Find the roots of $y = 0$ to determine the interval where the curve encloses a region with the $x$-axis. Check the sign of $y$ on that interval and apply the absolute value if the curve lies below the $x$-axis.

**Step 1: Find the $x$-intercepts**
Set $y = 0$:

$$
x^2 + x = 0 \implies x(x + 1) = 0 \implies x = -1, \, 0
$$

**Step 2: Check the sign of $y$ on $[-1, 0]$**
Since $x^2 + x$ is an upward-opening parabola, $y \le 0$ for all $x \in [-1, 0]$ (its vertex is at $\left(-\frac{1}{2}, -\frac{1}{4}\right)$).

**Step 3: Compute the area using absolute value**

$$
A = \left| \int_{-1}^{0} (x^2 + x) \, dx \right|
$$

$$
A = \left| \left[ \frac{x^3}{3} + \frac{x^2}{2} \right]_{-1}^{0} \right|
$$

$$
A = \left| 0 - \left( \frac{(-1)^3}{3} + \frac{(-1)^2}{2} \right) \right| = \left| -\left( -\frac{1}{3} + \frac{1}{2} \right) \right| = \left| -\frac{1}{6} \right| = \frac{1}{6} \text{ sq. units}
$$

---

### Case (c): Curve Crossing the $x$-axis

If the curve $y = f(x)$ crosses the $x$-axis at $x = c$ where $a < c < b$, then $y$ has opposite signs on $[a, c]$ and $[c, b]$. Integrating directly from $a$ to $b$ would cause the negative area below the axis to cancel out the positive area above the axis.

![Curve crossing the x-axis showing regions above and below the axis](assets/area-crossing-x-axis.webp)
*Figure: Regions above and below the x-axis have opposite signs in a definite integral, so geometric area requires splitting at the x-intercept and taking absolute values.*

To get the total geometric area, we **split the integral at every $x$-intercept** inside $(a, b)$ and take the absolute value of each piece:

$$
A = \left| \int_{a}^{c} y \, dx \right| + \left| \int_{c}^{b} y \, dx \right|
$$

More generally, for any curve on $[a, b]$:

$$
A = \int_{a}^{b} |f(x)| \, dx
$$

| Sign of $y = f(x)$ on $[a, b]$ | Integral Behavior | Area Formula |
| :--- | :--- | :--- |
| $f(x) \ge 0$ everywhere | $\int_a^b f(x) \, dx \ge 0$ | $A = \int_a^b y \, dx$ |
| $f(x) \le 0$ everywhere | $\int_a^b f(x) \, dx \le 0$ | $A = \left| \int_a^b y \, dx \right|$ |
| Crosses $x$-axis at $x = c$ | Partial cancellation if unsplit | $A = \left| \int_a^c y \, dx \right| + \left| \int_c^b y \, dx \right|$ |

### Example 4: Area Bounded by $y = |x - 2|$, $x = 1$, $x = 3$, and the $x$-axis

Find the area of the region bounded by the curves $y = |x - 2|$, $x = 1$, $x = 3$, and the $x$-axis.

**Idea / Strategy:**
The modulus function $y = |x - 2|$ changes its algebraic definition at $x = 2$, where it touches the $x$-axis. Split the integral at $x = 2$ into $[2, 3]$ and $[3, 4]$ so each piece is a simple linear function.

**Step 1: Define the piecewise function on $[2, 4]$**

$$
|x - 2| = \begin{cases} 2 - x, & 1 \le x \le 2 \\ x - 2, & 2 < x \le 3 \end{cases}
$$

Notice that $y \ge 0$ on the entire interval $[2, 4]$.

**Step 2: Split the integral at $x = 2$**

$$
A = \int_{1}^{3} |x - 2| \, dx = \int_{1}^{2} (2 - x) \, dx + \int_{2}^{3} (x - 2) \, dx
$$

**Step 3: Evaluate each integral**

$$
A = \left[ 2x - \frac{x^2}{2} \right]_{1}^{2} + \left[ \frac{x^2}{2} - 2x \right]_{2}^{3}
$$

For the first part:

$$
\left( 4 - 2 \right) - \left( 2 - \frac{1}{2} \right) = 2 - \frac{3}{2} = \frac{1}{2}
$$

For the second part:

$$
\left( \frac{9}{2} - 6 \right) - \left( 2 - 4 \right) = -\frac{3}{2} + 2 = \frac{1}{2}
$$

**Step 4: Add the two areas**

$$
A = \frac{1}{2} + \frac{1}{2} = 1 \text{ sq. unit}
$$

---

## 2. Area Under a Curve and the $y$-axis (Horizontal Strips)

Sometimes a curve is easier to express as $x = g(y)$ rather than $y = f(x)$, or the region is bounded by the $y$-axis and two horizontal lines $y = c$ and $y = d$ (with $d > c$).

**Derivation:**
Consider a thin horizontal strip at height $y$ from the $x$-axis, with infinitesimally small thickness $dy$ and horizontal length $|x| = |g(y)|$. The area of this thin horizontal rectangle is:

$$
dA = |x| \, dy = |g(y)| \, dy
$$

Summing all such horizontal strips from $y = c$ to $y = d$ gives:

$$
A = \int_{y=c}^{d} |g(y)| \, dy
$$

- If the curve lies completely to the **right** of the $y$-axis ($x \ge 0$), then $A = \int_{c}^{d} g(y) \, dy$.
- If the curve lies completely to the **left** of the $y$-axis ($x \le 0$), then $A = \left| \int_{c}^{d} g(y) \, dy \right|$.
- If the curve crosses the $y$-axis at $y = k \in (c, d)$, split the integral at $y = k$: $A = \left| \int_{c}^{k} g(y) \, dy \right| + \left| \int_{k}^{d} g(y) \, dy \right|$.

### Example 5: Choosing Horizontal Strips for a Curve Written in $y$

Find the area bounded by the parabola $x = y^2$, the $y$-axis, and the horizontal lines $y = 0$ and $y = 2$.

**Idea / Strategy:**
Since $x$ is already isolated as a function of $y$ ($x = g(y) = y^2$) and the limits are horizontal lines $y = 0$ and $y = 2$, horizontal strips of thickness $dy$ give the area in one step.

**Step 1: Check the sign of $x = g(y)$ on $[3]$**
For all $y \in [3]$, $x = y^2 \ge 0$, so the curve lies to the right of the $y$-axis.

**Step 2: Set up and evaluate the integral with respect to $y$**

$$
A = \int_{0}^{2} |y^2| \, dy = \int_{0}^{2} y^2 \, dy
$$

$$
A = \left[ \frac{y^3}{3} \right]_{0}^{2} = \frac{2^3}{3} - 0 = \frac{8}{3} \text{ sq. units}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Area with $x$-axis (above) | $A = \int_{a}^{b} y \, dx$ | $y = f(x) \ge 0$ on $[a, b]$, $b > a$ |
| Area with $x$-axis (below) | $A = \left| \int_{a}^{b} y \, dx \right|$ | $y = f(x) \le 0$ on $[a, b]$, $b > a$ |
| Area with $x$-axis (crossing) | $A = \left| \int_{a}^{c} y \, dx \right| + \left| \int_{c}^{b} y \, dx \right|$ | Curve crosses $x$-axis at $x = c \in (a, b)$ |
| Area with $y$-axis (horizontal strip) | $A = \int_{c}^{d} |g(y)| \, dy$ | $x = g(y)$ between $y = c$ and $y = d$ ($d > c$) |

---

## Common Mistakes and JEE Traps

1. **Integrating across an $x$-intercept without splitting:**
   - **Wrong:** Computing $\int_a^b f(x) \, dx$ directly when $f(x)$ changes sign inside $(a, b)$, which yields the *net signed area* instead of the *total geometric area*.
   - **Right:** Solve $f(x) = 0$ first, list all roots $c \in (a, b)$, and compute $\left|\int_a^c f(x) \, dx\right| + \left|\int_c^b f(x) \, dx\right|$.

2. **Forgetting the absolute value when the curve is below the $x$-axis:**
   - **Wrong:** Reporting a negative number as the area (e.g., $-\frac{1}{6}$ sq. units).
   - **Right:** Area is always non-negative; wrap the definite integral in $|\cdot|$ whenever $y \le 0$.

3. **Misreading "bounded by the curve and coordinate axes":**
   - **Wrong:** Integrating from root to root (e.g., $-1$ to $4$ in $y = 4 + 3x - x^2$) when the problem asks for the region bounded by *both* coordinate axes (specifically the larger of the two regions separated by the $y$-axis).
   - **Right:** Sketch the curve, mark both intercepts on the $x$-axis and $y$-axis, and check which interval ($[-1, 0]$ vs $[1]$) gives the larger region.

4. **Integrating a modulus function without breaking it at its corner:**
   - **Wrong:** Trying to integrate $|x - 2|$ directly as $\frac{(x-2)^2}{2}$ across $x = 2$.
   - **Right:** Split the integral at $x = 2$ where $x - 2 = 0$, using $2 - x$ for $x < 2$ and $x - 2$ for $x > 2$.

---

## Quick Check (Try It Yourself)

### Question 1
Find the area bounded by $y = \sec^2 x$, the $x$-axis, and the lines $x = 0$ and $x = \frac{\pi}{4}$.

<details>
<summary>Show Answer & Explanation</summary>

On $\left[0, \frac{\pi}{4}\right]$, $\sec^2 x > 0$ and is continuous.

$$
A = \int_{0}^{\pi/4} \sec^2 x \, dx = \Big[ \tan x \Big]_{0}^{\pi/4} = \tan\left(\frac{\pi}{4}\right) - \tan(0) = 1 - 0 = 1 \text{ sq. unit}
$$

</details>

### Question 2
Find the smaller area bounded by $y = 4 + 3x - x^2$ and the coordinate axes.

<details>
<summary>Show Answer & Explanation</summary>

The $x$-intercepts are $x = -1$ and $x = 4$, and the $y$-axis ($x = 0$) splits the arch into $[-1, 0]$ and $[1]$. The smaller region lies on $[-1, 0]$, where $y \ge 0$.

$$
A = \int_{-1}^{0} (4 + 3x - x^2) \, dx = \left[ 4x + \frac{3x^2}{2} - \frac{x^3}{3} \right]_{-1}^{0} = 0 - \left( -4 + \frac{3}{2} + \frac{1}{3} \right) = 4 - \frac{11}{6} = \frac{13}{6} \text{ sq. units}
$$

</details>

### Question 3
Find the area bounded by the curve $y = |x - 2|$, the $x$-axis, and the lines $x = 0$ and $x = 4$.

<details>
<summary>Show Answer & Explanation</summary>

Split the integral at $x = 2$, where $x - 2 = 0$:

$$A = \int_{0}^{2} (2 - x) \, dx + \int_{2}^{4} (x - 2) \, dx = \left[ 2x - \frac{x^2}{2} \right]_{0}^{2} + \left[ \frac{x^2}{2} - 2x \right]_{2}^{4}$$

$$A = (4 - 2 - 0) + \big((8 - 8) - (2 - 4)\big) = 2 + 2 = 4 \text{ sq. units}$$

</details>

