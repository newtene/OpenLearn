## Introduction

Finding the area under a single curve against an axis is only the first step in integral calculus. In JEE Mathematics, most area problems ask for the region enclosed by a symmetric curve (such as an ellipse, circle, or multi-loop curve) or the region trapped between two intersecting curves.

Think of this like measuring the area of a symmetrical garden or a leaf-shaped courtyard: if all four quarters of a shape are mirror images, you only need to measure one quarter and multiply by four. When two curves enclose a region, you slice that region into infinitely thin rectangular strips either vertical or horizontal and sum the difference between the outer boundary and the inner boundary.

**Prerequisites:**
- Definite integration of polynomials and standard algebraic forms such as $\int \sqrt{a^2 - x^2}\,dx$.
- Solving quadratic and algebraic equations to find points of intersection.
- Basic curve sketching (parabolas, circles, ellipses, and straight lines).

---

## Symmetric Area

When a curve's equation has a balanced structure, its graph repeats identically across coordinate axes or quadrants. Recognizing symmetry before integrating cuts your calculation work in half or even to one-fourth and prevents sign errors when parts of the curve lie below the $x$-axis or to the left of the $y$-axis.

![Ellipse showing four-quadrant symmetry about both axes](assets/ellipse-four-quadrant-symmetry.webp)
*Figure: Four-quadrant symmetry of a standard ellipse about the x-axis and y-axis.*

### How to Test for Symmetry

You can test any curve $F(x, y) = 0$ for symmetry directly from its equation:

| Symmetry Type | Algebraic Test on $F(x, y) = 0$ | Geometric Meaning |
| :--- | :--- | :--- |
| About the $x$-axis | All powers of $y$ are even (replacing $y$ by $-y$ leaves equation unchanged) | Upper half and lower half are mirror images |
| About the $y$-axis | All powers of $x$ are even (replacing $x$ by $-x$ leaves equation unchanged) | Left half and right half are mirror images |
| In all four quadrants | Powers of both $x$ and $y$ are even | All four quadrants have identical areas |
| About the line $y = x$ | Interchanging $x$ and $y$ leaves the equation unchanged | Graph is symmetric across the $45^\circ$ line |
| In opposite quadrants | Replacing $(x, y)$ by $(-x, -y)$ leaves the equation unchanged | Symmetric through the origin |

### Four-Quadrant Symmetry Theorem

If a closed curve is symmetric in all four quadrants, then the areas in the first, second, third, and fourth quadrants are all equal. Therefore:

![Symmetric two-loop lemniscate curve](assets/lemniscate-two-loops.webp)
*Figure: Symmetric two-loop lemniscate illustrating equal-area loops across axes.*

$$
\text{Total Area} = 4 \times (\text{Area in any one of the quadrants})
$$

**Step-by-step justification:**
1. Because replacing $x$ with $-x$ does not change the equation, the region in Quadrant II is the exact reflection of Quadrant I across the $y$-axis, so $\text{Area}_{\text{II}} = \text{Area}_{\text{I}}$.
2. Because replacing $y$ with $-y$ does not change the equation, Quadrants III and IV are the exact reflections of Quadrants II and I across the $x$-axis, so $\text{Area}_{\text{III}} = \text{Area}_{\text{II}}$ and $\text{Area}_{\text{IV}} = \text{Area}_{\text{I}}$.
3. Summing all four quadrants gives:

$$
\text{Total Area} = \text{Area}_{\text{I}} + \text{Area}_{\text{II}} + \text{Area}_{\text{III}} + \text{Area}_{\text{IV}} = 4 \times \text{Area}_{\text{I}}
$$

In practice, we almost always compute $\text{Area}_{\text{I}}$ because both $x \ge 0$ and $y \ge 0$ in the first quadrant, keeping all signs positive.

### Example 1: Area Bounded by an Ellipse

Find the area bounded by the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$.

**Idea / Strategy:** Check the powers of $x$ and $y$ to confirm four-quadrant symmetry, express $y$ in terms of $x$ in the first quadrant, integrate from $x = 0$ to $x = 3$, and multiply by $4$.

**Step 1: Check symmetry and intercepts.**
Both $x$ and $y$ appear only with even powers ($x^2$ and $y^2$), so the ellipse is symmetric in all four quadrants.
- Setting $y = 0$ gives $\frac{x^2}{9} = 1 \implies x = \pm 3$.
- Setting $x = 0$ gives $\frac{y^2}{4} = 1 \implies y = \pm 2$.

**Step 2: Express $y$ in the first quadrant ($x \ge 0, y \ge 0$).**

$$
\frac{y^2}{4} = 1 - \frac{x^2}{9} = \frac{9 - x^2}{9}
$$

Taking the positive square root (since $y \ge 0$ in Quadrant I) for $0 \le x \le 3$:

$$
y = \frac{2}{3}\sqrt{9 - x^2}
$$

**Step 3: Compute the first-quadrant area.**

$$
A_{\text{I}} = \int_{0}^{3} \frac{2}{3}\sqrt{9 - x^2}\,dx
$$

Using the standard formula $\int \sqrt{a^2 - x^2}\,dx = \frac{x}{2}\sqrt{a^2 - x^2} + \frac{a^2}{2}\sin^{-1}\left(\frac{x}{a}\right)$ with $a = 3$:

$$
A_{\text{I}} = \frac{2}{3}\left[\frac{x}{2}\sqrt{9 - x^2} + \frac{9}{2}\sin^{-1}\left(\frac{x}{3}\right)\right]_{0}^{3}
$$

Substitute the limits:
- At $x = 3$: $\frac{3}{2}\sqrt{9 - 9} + \frac{9}{2}\sin^{-1}(1) = 0 + \frac{9}{2}\left(\frac{\pi}{2}\right) = \frac{9\pi}{4}$.
- At $x = 0$: $0 + \frac{9}{2}\sin^{-1}(0) = 0$.

$$
A_{\text{I}} = \frac{2}{3} \times \frac{9\pi}{4} = \frac{3\pi}{2}
$$

**Step 4: Multiply by $4$ for the total area.**

$$
\text{Total Area} = 4 \times \frac{3\pi}{2} = 6\pi \text{ sq. units}
$$

### Example 2: Parametric Form of an Ellipse

Find the area bounded by the curve $x = 2\cos t$ and $y = 3\sin t$, where $t$ is a parameter.

**Idea / Strategy:** Eliminate the parameter $t$ using $\cos^2 t + \sin^2 t = 1$ to obtain the standard Cartesian equation, then apply four-quadrant symmetry.

**Step 1: Eliminate the parameter $t$.**

$$
\cos t = \frac{x}{2}, \quad \sin t = \frac{y}{3}
$$

Squaring and adding both equations:

$$
\frac{x^2}{4} + \frac{y^2}{9} = \cos^2 t + \sin^2 t = 1
$$

**Step 2: Apply symmetry.**
This is an ellipse symmetric in all four quadrants with $x$-intercepts $(\pm 2, 0)$ and $y$-intercepts $(0, \pm 3)$.
In the first quadrant, $y = \frac{3}{2}\sqrt{4 - x^2}$ for $0 \le x \le 2$:

$$
A_{\text{I}} = \int_{0}^{2} \frac{3}{2}\sqrt{4 - x^2}\,dx = \frac{3}{2}\left[\frac{x}{2}\sqrt{4 - x^2} + \frac{4}{2}\sin^{-1}\left(\frac{x}{2}\right)\right]_{0}^{2} = \frac{3}{2}\left(2 \times \frac{\pi}{2}\right) = \frac{3\pi}{2}
$$

$$
\text{Total Area} = 4 \times \frac{3\pi}{2} = 6\pi \text{ sq. units}
$$

### Example 3: Area of a Loop and Whole Curve

Find the area of one loop as well as the whole area of the curve $a^2 y^2 = x^2(a^2 - x^2)$, where $a > 0$.

**Idea / Strategy:** Use symmetry about both axes to find the domain of $x$, integrate the upper branch of the right-hand loop from $x = 0$ to $x = a$, double it for one loop, and double again for the whole curve.

**Step 1: Check symmetry and domain.**
- Both $x$ and $y$ have only even powers, so the curve is symmetric about both the $x$-axis and the $y$-axis.
- For $y$ to be real, $a^2 - x^2 \ge 0 \implies -a \le x \le a$.
- Setting $y = 0$ gives $x^2(a^2 - x^2) = 0 \implies x = 0, a, -a$. Thus, the curve forms two symmetric loops: one for $x \in [0, a]$ and one for $x \in [-a, 0]$.

**Step 2: Find the area of one loop ($x \in [0, a]$).**
In the first quadrant ($x \ge 0, y \ge 0$):

$$
y = \frac{x}{a}\sqrt{a^2 - x^2}
$$

By symmetry about the $x$-axis, the area of the right-hand loop is twice the first-quadrant area:

$$
\text{Area of one loop} = 2\int_{0}^{a} y\,dx = 2\int_{0}^{a} \frac{x}{a}\sqrt{a^2 - x^2}\,dx
$$

Let $u = a^2 - x^2$, so $du = -2x\,dx \implies 2x\,dx = -du$.
- When $x = 0$, $u = a^2$.
- When $x = a$, $u = 0$.

$$
\text{Area of one loop} = \frac{1}{a}\int_{a^2}^{0} \sqrt{u}\,(-du) = \frac{1}{a}\int_{0}^{a^2} u^{1/2}\,du
$$

$$
= \frac{1}{a}\left[\frac{u^{3/2}}{3/2}\right]_{0}^{a^2} = \frac{2}{3a}\left(a^3 - 0\right) = \frac{2}{3}a^2 \text{ sq. units}
$$

**Step 3: Find the whole area.**
Since there are two identical loops (one on $[0, a]$ and one on $[-a, 0]$):

$$
\text{Total Area} = 2 \times \frac{2}{3}a^2 = \frac{4}{3}a^2 \text{ sq. units}
$$

---

## Area Enclosed Between Two Curves

When a region is bounded by two curves rather than a curve and a coordinate axis, the key idea is to choose whether to slice the region **vertically** or **horizontally** so that every strip stretches cleanly from one boundary curve to the other.

![Shaded region between two curves f(x) and g(x) over an interval](assets/area-between-curves.webp)
*Figure: The area enclosed between two curves is obtained by integrating the vertical distance between the upper curve and the lower curve.*

```mermaid
flowchart TD
    A["Region enclosed between two curves"] --> B{"Do the curves cross inside the interval?"}
    B -- "Yes, at x = c" --> C["Split integral at x = c or use |f(x) - g(x)|"]
    B -- "No" --> D{"Which strip stays between the same two curves?"}
    D -- "Top y = f(x), Bottom y = g(x)" --> E["Vertical strip: integral of f(x) - g(x) dx"]
    D -- "Right x = f(y), Left x = g(y)" --> F["Horizontal strip: integral of f(y) - g(y) dy"]
```

### Method 1: Vertical Strip ($dx$)

Suppose two curves $y = f(x)$ and $y = g(x)$ intersect at $x = x_1$ and $x = x_2$ (with $x_1 < x_2$), and $f(x) > g(x)$ throughout the interval $(x_1, x_2)$.

Consider a thin vertical rectangular strip at position $x$ of width $dx$:
- Its top edge lies on $y = f(x)$ and its bottom edge lies on $y = g(x)$.
- The height of the strip is $f(x) - g(x)$ (note that this remains positive even if one or both curves lie below the $x$-axis!).
- Its elemental area is $dA = [f(x) - g(x)]\,dx$.

Summing all strips from $x_1$ to $x_2$:

$$
A = \int_{x_1}^{x_2} [f(x) - g(x)]\,dx
$$

where $x_1$ and $x_2$ are the roots of the equation $f(x) = g(x)$.

### Method 2: Horizontal Strip ($dy$)

Sometimes, a vertical strip would hit the same curve twice or require splitting the integral, whereas a horizontal strip stretches cleanly from a left curve to a right curve.

Suppose two curves $x = f(y)$ (on the right) and $x = g(y)$ (on the left) intersect at $y = y_1$ and $y = y_2$ (with $y_1 < y_2$), and $f(y) > g(y)$ on $(y_1, y_2)$.

Consider a thin horizontal rectangular strip at height $y$ of thickness $dy$:
- Its right edge lies on $x = f(y)$ and its left edge lies on $x = g(y)$.
- The horizontal length of the strip is $f(y) - g(y)$.
- Its elemental area is $dA = [f(y) - g(y)]\,dy$.

Summing all strips from $y_1$ to $y_2$:

$$
A = \int_{y_1}^{y_2} [f(y) - g(y)]\,dy
$$

where $y_1$ and $y_2$ are the roots of the equation $f(y) = g(y)$.

### Method 3: Curves That Cross Inside the Interval

If $y = f(x)$ and $y = g(x)$ intersect at an interior point $x = c$ between $a$ and $b$ (say $g(x) \ge f(x)$ on $[a, c]$ and $f(x) \ge g(x)$ on $[c, b]$), integrating $f(x) - g(x)$ directly from $a$ to $b$ would cause the two regions to partially cancel out because one difference is negative.

To always get the positive enclosed area, split the integral at the intersection point $x = c$:

$$
A = \int_{a}^{c} (g(x) - f(x))\,dx + \int_{c}^{b} (f(x) - g(x))\,dx = \int_{a}^{b} |f(x) - g(x)|\,dx
$$

### Example 4: Area Enclosed Between Two Parabolas ($y = x^2$ and $y = 2 - x^2$)

Find the area enclosed between the curves $y = x^2$ and $y = 2 - x^2$.

**Idea / Strategy:** Find the intersection points by equating the two expressions for $y$, identify which curve is on top, and use symmetry about the $y$-axis to simplify the definite integral.

**Step 1: Find the points of intersection.**

$$
x^2 = 2 - x^2 \implies 2x^2 = 2 \implies x^2 = 1 \implies x = \pm 1
$$

Substituting $x = \pm 1$ into $y = x^2$ gives $y = 1$. So the curves intersect at $(-1, 1)$ and $(1, 1)$.

**Step 2: Identify the upper and lower curves.**
At $x = 0$:
- $y = 2 - x^2$ gives $y = 2$.
- $y = x^2$ gives $y = 0$.

Thus, on $[-1, 1]$, the downward-opening parabola $y = 2 - x^2$ is the upper curve and $y = x^2$ is the lower curve.

**Step 3: Set up and evaluate the integral (using $y$-axis symmetry).**
Both functions contain only even powers of $x$, so the enclosed region is symmetric about the $y$-axis:

$$
A = \int_{-1}^{1} \left[(2 - x^2) - x^2\right]\,dx = 2\left[\int_{0}^{1} (2 - x^2)\,dx - \int_{0}^{1} x^2\,dx\right]
$$

$$
A = 2\int_{0}^{1} (2 - 2x^2)\,dx = 4\int_{0}^{1} (1 - x^2)\,dx
$$

$$
A = 4\left[x - \frac{x^3}{3}\right]_{0}^{1} = 4\left(1 - \frac{1}{3}\right) = 4\left(\frac{2}{3}\right) = \frac{8}{3} \text{ sq. units}
$$

### Example 5: Standard Area Between Two Perpendicular Parabolas

Derive the area bounded by the parabolas $y^2 = 4ax$ and $x^2 = 4by$, where $a > 0$ and $b > 0$.

**Idea / Strategy:** Solve the two equations simultaneously to find the intersection points, then integrate $(\text{upper curve} - \text{lower curve})$ using a vertical strip.

**Step 1: Find the points of intersection.**
From $x^2 = 4by$, we have $y = \frac{x^2}{4b}$. Substitute this into $y^2 = 4ax$:

$$
\left(\frac{x^2}{4b}\right)^2 = 4ax \implies \frac{x^4}{16b^2} = 4ax \implies x^4 - 64ab^2 x = 0
$$

$$
x\left(x^3 - 64ab^2\right) = 0 \implies x = 0 \quad \text{or} \quad x = 4a^{1/3}b^{2/3}
$$

Let $x_2 = 4a^{1/3}b^{2/3}$. Since $a > 0$ and $b > 0$, both curves meet in the first quadrant at $(0, 0)$ and $(4a^{1/3}b^{2/3}, 4a^{2/3}b^{1/3})$.

**Step 2: Identify the upper and lower curves on $[0, x_2]$.**
In the first quadrant ($x \ge 0, y \ge 0$), $y^2 = 4ax \implies y = 2\sqrt{ax}$ lies above $y = \frac{x^2}{4b}$.

**Step 3: Integrate with a vertical strip.**

$$
A = \int_{0}^{x_2} \left(2\sqrt{ax} - \frac{x^2}{4b}\right)\,dx = \left[2\sqrt{a}\cdot\frac{2}{3}x^{3/2} - \frac{x^3}{12b}\right]_{0}^{4a^{1/3}b^{2/3}}
$$

Compute each term at $x = 4a^{1/3}b^{2/3}$:
- $x^{3/2} = \left(4a^{1/3}b^{2/3}\right)^{3/2} = 8a^{1/2}b$, so $\frac{4\sqrt{a}}{3}x^{3/2} = \frac{32ab}{3}$.
- $x^3 = 64ab^2$, so $\frac{x^3}{12b} = \frac{64ab^2}{12b} = \frac{16ab}{3}$.

$$
A = \frac{32ab}{3} - \frac{16ab}{3} = \frac{16ab}{3} \text{ sq. units}
$$

*(This standard result is worth remembering for JEE: for $y^2 = 4ax$ and $x^2 = 4by$, the enclosed area is $\frac{16ab}{3}$.)*

### Example 6: Shifting the Origin for Circle and Parabola

Find the area of the region common to the circle $x^2 + y^2 + 4x + 6y - 3 = 0$ and the parabola $x^2 + 4x = 6y + 14$.

**Idea / Strategy:** Complete the square on both curves, shift the origin to their common center/vertex $(-2, -3)$ (since area is invariant under translation of axes), and integrate using symmetry and horizontal strips.

**Step 1: Rewrite both equations by completing the square.**
For the circle:

$$
(x^2 + 4x + 4) + (y^2 + 6y + 9) = 3 + 4 + 9 \implies (x + 2)^2 + (y + 3)^2 = 16
$$

For the parabola:

$$
(x^2 + 4x + 4) = 6y + 14 + 4 \implies (x + 2)^2 = 6(y + 3)
$$

**Step 2: Shift the origin to $(-2, -3)$.**
Let $X = x + 2$ and $Y = y + 3$. The equations become:

$$
X^2 + Y^2 = 16 \quad \text{and} \quad X^2 = 6Y
$$

**Step 3: Find the points of intersection.**
Substitute $X^2 = 6Y$ into $X^2 + Y^2 = 16$:

$$
Y^2 + 6Y - 16 = 0 \implies (Y + 8)(Y - 2) = 0
$$

Since $X^2 = 6Y \ge 0$, we must have $Y \ge 0$, so $Y = 2$. Then $X^2 = 12 \implies X = \pm 2\sqrt{3}$.
The curves intersect at $(-2\sqrt{3}, 2)$ and $(2\sqrt{3}, 2)$ in the shifted coordinates.

**Step 4: Set up the integral using $Y$-axis symmetry and horizontal strips.**
Both curves are symmetric about the $Y$-axis. For $Y \in [1]$, the right boundary is the parabola $X = \sqrt{6Y}$; for $Y \in [1, 2]$, the right boundary is the circle $X = \sqrt{16 - Y^2}$:

$$
A = 2\left[\int_{0}^{2} \sqrt{6Y}\,dY + \int_{2}^{4} \sqrt{16 - Y^2}\,dY\right]
$$

Evaluate the first integral:

$$
\int_{0}^{2} \sqrt{6}\,Y^{1/2}\,dY = \sqrt{6}\left[\frac{2}{3}Y^{3/2}\right]_{0}^{2} = \frac{2\sqrt{6}}{3}(2\sqrt{2}) = \frac{8\sqrt{3}}{3}
$$

Evaluate the second integral:

$$
\int_{2}^{4} \sqrt{16 - Y^2}\,dY = \left[\frac{Y}{2}\sqrt{16 - Y^2} + \frac{16}{2}\sin^{-1}\left(\frac{Y}{4}\right)\right]_{2}^{4}
$$

$$
= \left(0 + 8\cdot\frac{\pi}{2}\right) - \left(1\cdot\sqrt{12} + 8\cdot\frac{\pi}{6}\right) = 4\pi - 2\sqrt{3} - \frac{4\pi}{3} = \frac{8\pi}{3} - 2\sqrt{3}
$$

**Step 5: Combine to find the total area.**

$$
A = 2\left(\frac{8\sqrt{3}}{3} - 2\sqrt{3} + \frac{8\pi}{3}\right) = 2\left(\frac{2\sqrt{3}}{3} + \frac{8\pi}{3}\right) = \frac{4\sqrt{3}}{3} + \frac{16\pi}{3} \text{ sq. units}
$$

### Example 7: JEE Level   Minimizing the Area Between a Parabola and a Line

If the area bounded by $y = x^2 + 2x - 3$ and the line $y = kx + 1$ is least, find $k$ and also the least area.

**Idea / Strategy:** Express the enclosed area in terms of the roots $x_1, x_2$ of the intersection equation using Vieta's formulas, write $(x_2 - x_1)^3$ in terms of $k$, and minimize the resulting expression.

**Step 1: Set up the intersection equation.**

$$
x^2 + 2x - 3 = kx + 1 \implies x^2 + (2 - k)x - 4 = 0
$$

Let the roots be $x_1$ and $x_2$ ($x_1 < x_2$). Since the constant term is $-4 < 0$, the discriminant $(2 - k)^2 + 16 > 0$ for all real $k$, so two distinct real intersection points always exist. By Vieta's formulas:

$$
x_1 + x_2 = k - 2, \quad x_1 x_2 = -4
$$

**Step 2: Express the enclosed area.**
Between $x_1$ and $x_2$, the line $y = kx + 1$ lies above the upward-opening parabola $y = x^2 + 2x - 3$:

$$
A = \int_{x_1}^{x_2} \left[(kx + 1) - (x^2 + 2x - 3)\right]\,dx = \int_{x_1}^{x_2} \left[-x^2 + (k - 2)x + 4\right]\,dx
$$

$$
A = \left[-\frac{x^3}{3} + (k - 2)\frac{x^2}{2} + 4x\right]_{x_1}^{x_2}
$$

Factor out $(x_2 - x_1)$:

$$
A = (x_2 - x_1)\left[-\frac{1}{3}(x_2^2 + x_1 x_2 + x_1^2) + \frac{k - 2}{2}(x_2 + x_1) + 4\right]
$$

Using $x_1^2 + x_1 x_2 + x_2^2 = (x_1 + x_2)^2 - x_1 x_2 = (k - 2)^2 + 4$ and $x_1 + x_2 = k - 2$:

$$
A = (x_2 - x_1)\left[-\frac{(k - 2)^2 + 4}{3} + \frac{(k - 2)^2}{2} + 4\right]
$$

$$
A = (x_2 - x_1)\left[\frac{(k - 2)^2}{6} + \frac{8}{3}\right] = (x_2 - x_1)\frac{(k - 2)^2 + 16}{6}
$$

Since $x_2 - x_1 = \sqrt{(x_1 + x_2)^2 - 4x_1 x_2} = \sqrt{(k - 2)^2 + 16}$:

$$
A = \frac{\left[(k - 2)^2 + 16\right]^{3/2}}{6}
$$

**Step 3: Minimize the area.**
Because $(k - 2)^2 \ge 0$, $A$ is minimum when $(k - 2)^2 = 0$, which gives $k = 2$.

$$
A_{\min} = \frac{16^{3/2}}{6} = \frac{64}{6} = \frac{32}{3} \text{ sq. units}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Four-quadrant symmetric area | $A = 4 \times A_{\text{I}}$ | Curve is symmetric in all four quadrants (all powers of $x$ and $y$ are even) |
| Area between two curves (vertical strip) | $A = \int_{x_1}^{x_2} [f(x) - g(x)]\,dx$ | $f(x) > g(x)$ on $(x_1, x_2)$; $x_1, x_2$ are roots of $f(x) = g(x)$ |
| Area between two curves (horizontal strip) | $A = \int_{y_1}^{y_2} [f(y) - g(y)]\,dy$ | $f(y) > g(y)$ on $(y_1, y_2)$; $y_1, y_2$ are roots of $f(y) = g(y)$ |
| Area between crossing curves | $A = \int_{a}^{c} (g(x) - f(x))\,dx + \int_{c}^{b} (f(x) - g(x))\,dx = \int_{a}^{b} |f(x) - g(x)|\,dx$ | Curves $y = f(x)$ and $y = g(x)$ cross at $x = c \in (a, b)$ |
| Area between $y^2 = 4ax$ and $x^2 = 4by$ | $A = \frac{16ab}{3}$ | $a > 0, b > 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to split the integral when curves cross:**
   - **Wrong:** Integrating $\int_{a}^{b} [f(x) - g(x)]\,dx$ directly when $f(x)$ and $g(x)$ cross at $x = c \in (a, b)$, which causes positive and negative signed areas to cancel.
   - **Right:** Solve $f(x) = g(x)$ first to find all intersection points inside $(a, b)$, then split the integral at each crossing (or integrate $|f(x) - g(x)|$).

2. **Assuming four-quadrant symmetry without checking both variables:**
   - **Wrong:** Multiplying the first-quadrant area by $4$ for $y^2 = 4ax$ or $y = 2 - x^2$.
   - **Right:** Four-quadrant symmetry holds only when **both** $x$ and $y$ appear with even powers (or are unaltered by $x \to -x$ and $y \to -y$ independently). A parabola like $y = 2 - x^2$ is symmetric only about the $y$-axis (multiply by $2$, not $4$).

3. **Mixing up upper/lower limits in horizontal strips:**
   - **Wrong:** Writing $\int_{x_1}^{x_2} [f(y) - g(y)]\,dy$ using $x$-coordinates as limits of a $dy$ integral.
   - **Right:** A $dy$ integral must use the $y$-coordinates ($y_1$ to $y_2$) of the intersection points and express both curves as $x = f(y)$ (right) and $x = g(y)$ (left).

---

## Quick Check (Try It Yourself)

1. Find the area bounded by the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Since both $x$ and $y$ have even powers, the ellipse is symmetric in all four quadrants. In the first quadrant ($0 \le x \le 4, y \ge 0$), $y = \frac{3}{4}\sqrt{16 - x^2}$:

$$A_{\text{I}} = \int_{0}^{4} \frac{3}{4}\sqrt{16 - x^2}\,dx = \frac{3}{4}\left[\frac{x}{2}\sqrt{16 - x^2} + 8\sin^{-1}\left(\frac{x}{4}\right)\right]_{0}^{4} = \frac{3}{4}\left(8 \times \frac{\pi}{2}\right) = 3\pi$$

$$\text{Total Area} = 4 \times 3\pi = 12\pi \text{ sq. units}$$

</details>

2. Find the area enclosed between the parabolas $y^2 = 4x$ and $x^2 = 4y$.

<details>
<summary>Show Answer & Explanation</summary>

Using the standard formula $A = \frac{16ab}{3}$ for $y^2 = 4ax$ and $x^2 = 4by$ with $a = 1$ and $b = 1$:

$$A = \frac{16(1)(1)}{3} = \frac{16}{3} \text{ sq. units}$$

</details>

3. Find the area enclosed between $y = x^2$ and $y = x$.

<details>
<summary>Show Answer & Explanation</summary>

Solving $x^2 = x$ gives $x = 0$ and $x = 1$. On $[3]$, $x \ge x^2$, so the line $y = x$ is the upper curve:

$$A = \int_{0}^{1} (x - x^2)\,dx = \left[\frac{x^2}{2} - \frac{x^3}{3}\right]_{0}^{1} = \frac{1}{2} - \frac{1}{3} = \frac{1}{6} \text{ sq. units}$$

</details>

