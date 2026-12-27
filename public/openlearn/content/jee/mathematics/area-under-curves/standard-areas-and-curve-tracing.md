# Standard Areas and Curve Tracing

## Introduction

In JEE Mathematics, calculating the area bounded by curves is rarely about difficult integration alone. Most errors happen **before** the integral is even written: choosing the wrong upper and lower curves, missing a second loop, or integrating across a vertical asymptote without noticing it.

Think of curve tracing as reading a map before starting a road trip. If you know where the road is symmetric, where it crosses the axes, and where it shoots off to infinity, you can often compute the entire area by integrating over just **one** quadrant and multiplying by $2$ or $4$. Even better, certain classic shapes like two perpendicular parabolas appear so frequently in JEE problems that memorizing their standard area formula saves minutes of algebra.

**Prerequisites:**
- Definite integration (power rule, substitution, and $\int \sqrt{a^2 - x^2}\,dx$-type forms)
- Basic differentiation ($\frac{dy}{dx}$ for tangents and monotonicity)
- Standard equations of parabolas ($y^2 = 4ax$, $x^2 = 4by$)

---

## Standard Areas: Two Intersecting Parabolas

When two perpendicular parabolas one opening rightward along the $x$-axis and one opening upward along the $y$-axis intersect at the origin and one other point in the first quadrant, they enclose a symmetric lens-shaped region.

![Diagram showing the enclosed area between two intersecting curves f(x) and g(x)](assets/area-between-two-curves.webp)
*Figure: Area enclosed between an upper curve and a lower curve between their intersection limits.*

**Theorem:** The area bounded by the parabolas $y^2 = 4ax$ and $x^2 = 4by$ (where $a > 0$ and $b > 0$) is:

$$
A = \frac{16ab}{3}\text{ sq. units}
$$

### Step-by-Step Proof and Derivation

1. **Find the points of intersection:**
   We solve the system:

   

$$
y^2 = 4ax \quad \text{and} \quad x^2 = 4by
$$

   In the first quadrant ($x \ge 0, y \ge 0$), the first equation gives $y = \sqrt{4ax} = 2\sqrt{a}\,x^{1/2}$. Substituting this into $x^2 = 4by$ yields:

   

$$
x^2 = 4b\sqrt{4ax}
$$

   Squaring both sides:

   

$$
x^4 = 16b^2(4ax) \implies x^4 = 64 b^2 a x
$$

   

$$
x(x^3 - 64 a b^2) = 0
$$

   This gives two real solutions: $x = 0$ and $x = 4 a^{1/3} b^{2/3}$.

2. **Identify the upper and lower curves on $[0, 4 a^{1/3} b^{2/3}]$:**
   - Upper curve: $y_{\text{upper}} = 2\sqrt{a}\,x^{1/2}$
   - Lower curve: $y_{\text{lower}} = \frac{x^2}{4b}$

3. **Set up and evaluate the definite integral:**

   

$$
A = \int_0^{4 a^{1/3} b^{2/3}} \left(2\sqrt{a}\,x^{1/2} - \frac{x^2}{4b}\right) dx
$$

   

$$
A = \left[ \frac{4\sqrt{a}}{3} x^{3/2} - \frac{x^3}{12b} \right]_0^{4 a^{1/3} b^{2/3}}
$$

   At the upper limit $x = 4 a^{1/3} b^{2/3}$:
   - $x^{3/2} = (4 a^{1/3} b^{2/3})^{3/2} = 8 a^{1/2} b$, so $\frac{4\sqrt{a}}{3} x^{3/2} = \frac{32ab}{3}$.
   - $x^3 = 64 a b^2$, so $\frac{x^3}{12b} = \frac{64 a b^2}{12b} = \frac{16ab}{3}$.

   Subtracting the lower limit ($0$):

   

$$
A = \frac{32ab}{3} - \frac{16ab}{3} = \frac{16ab}{3}\text{ sq. units}
$$

### Example 1: Direct Application with $b = 1$ (Easy)

Find the area bounded by the parabolas $y^2 = \frac{1}{4}x$ and $x^2 = 4y$.

**Idea / Strategy:** Match both equations to the standard forms $y^2 = 4ax$ and $x^2 = 4by$, verify $a > 0$ and $b > 0$, and apply $A = \frac{16ab}{3}$.

1. **Identify parameters $a$ and $b$:**
   - From $y^2 = \frac{1}{4}x$, we have $4a = \frac{1}{4} \implies a = \frac{1}{16} > 0$.
   - From $x^2 = 4y$, we have $4b = 4 \implies b = 1 > 0$.

2. **Apply the standard area formula:**

   

$$
A = \frac{16ab}{3} = \frac{16 \times \frac{1}{16} \times 1}{3} = \frac{1}{3}\text{ sq. units}
$$

3. **Domain & sanity check:** Both $a$ and $b$ are positive, so the parabolas intersect at $(0, 0)$ and $(1, \frac{1}{4})$ in the first quadrant, enclosing a bounded region of area $\frac{1}{3}$ sq. units.

### Example 2: Shifted Parabolas via Origin Shift (Medium)

Find the area enclosed between the parabolas $y^2 = 4(x - 2)$ and $(x - 2)^2 = 16y$.

**Idea / Strategy:** Area is invariant under shifting the origin. Shift the origin to $(2, 0)$ to reduce both equations to standard form, then apply $A = \frac{16ab}{3}$.

1. **Shift the origin:**
   Let $X = x - 2$ and $Y = y$. The equations become:

   

$$
Y^2 = 4X \quad \text{and} \quad X^2 = 16Y
$$

2. **Identify parameters $a$ and $b$:**
   - From $Y^2 = 4X$, $4a = 4 \implies a = 1 > 0$.
   - From $X^2 = 16Y$, $4b = 16 \implies b = 4 > 0$.

3. **Compute the area:**

   

$$
A = \frac{16ab}{3} = \frac{16 \times 1 \times 4}{3} = \frac{64}{3}\text{ sq. units}
$$

---

## Curve Tracing for Area Under Curves

When an equation is not a standard conic or line, sketching its graph first is essential to set up the correct integration limits and exploit symmetry.

```mermaid
flowchart TD
    A["Given Curve Equation F(x, y) = 0"] --> B["1. Check Symmetry (x-axis, y-axis, y=x, opposite quadrants)"]
    B --> C["2. Find Axis Intercepts (put y=0 and x=0)"]
    C --> D["3. Find Horizontal Tangents (solve dy/dx = 0)"]
    D --> E["4. Check Monotonicity, Domain & Behavior as x -> +-infinity"]
    E --> F["Sketch Curve & Set Up Definite Integral using Symmetry"]
```

### 1. Symmetry Rules

The symmetry of a curve $F(x, y) = 0$ is determined by checking how the equation behaves under sign changes or variable swaps:

![Lemniscate of Gerono figure-eight curve showing axis symmetry](assets/lemniscate-two-loops.webp)
*Figure: Lemniscate of Gerono illustrating symmetry about both coordinate axes for curve tracing.*

| Condition on the Equation | Symmetry of the Curve | Shortcut for Total Area |
| :--- | :--- | :--- |
| All powers of $y$ are even (unchanged when $y \to -y$) | Symmetrical about the $x$-axis | $2 \times (\text{Area above } x\text{-axis})$ |
| All powers of $x$ are even (unchanged when $x \to -x$) | Symmetrical about the $y$-axis | $2 \times (\text{Area to the right of } y\text{-axis})$ |
| All powers of both $x$ and $y$ are even | Symmetrical about both $x$-axis and $y$-axis (all four quadrants) | $4 \times (\text{Area in the first quadrant})$ |
| Equation unchanged on interchanging $x$ and $y$ | Symmetrical about the line $y = x$ | $2 \times (\text{Area on one side of } y = x)$ |
| Equation unaltered on changing signs of both $x$ and $y$ ($x \to -x, y \to -y$) | Symmetry in opposite quadrants (e.g., Quadrant I and III) | $2 \times (\text{Area in one quadrant})$ |

### 2. Horizontal Tangents ($\frac{dy}{dx} = 0$)

Find $\frac{dy}{dx}$ and equate it to zero to locate the points on the curve where the tangent is parallel to the $x$-axis (horizontal tangents). These points give the local maxima or minima of the curve's height.

![Curve showing horizontal tangents at local extrema](assets/horizontal-tangents-extrema.webp)
*Figure: Points where the derivative equals zero give horizontal tangents used to locate extrema while tracing curves.*

### 3. Axis Intercepts

- Set $y = 0$ and solve for $x$ to find where the curve crosses the $x$-axis.
- Set $x = 0$ and solve for $y$ to find where the curve crosses the $y$-axis.

### 4. Monotonicity and Behavior at Infinity

Examine the intervals where $f(x)$ is increasing ($\frac{dy}{dx} > 0$) or decreasing ($\frac{dy}{dx} < 0$), and check what happens to $y$ as $x \to \infty$ or $x \to -\infty$ (as well as any finite $x$ values where the denominator vanishes, indicating vertical asymptotes).

---

### Example 3: Loop Area and Total Area of $a^2 y^2 = x^2 (a^2 - x^2)$ (Medium)

Find the area of one loop as well as the whole area of the curve $a^2 y^2 = x^2 (a^2 - x^2)$, where $a > 0$.

**Idea / Strategy:** Trace the curve using symmetry, domain, and $x$-intercepts to see that it forms two symmetric closed loops, then integrate $y$ over $[0, a]$ for the upper half of one loop.

1. **Curve Tracing:**
   - **Symmetry:** All powers of $x$ and $y$ are even, so the curve is symmetrical about both the $x$-axis and the $y$-axis.
   - **Domain:** Rewriting gives $y^2 = \frac{x^2(a^2 - x^2)}{a^2}$. Since $y^2 \ge 0$, we must have $a^2 - x^2 \ge 0$, so $-a \le x \le a$.
   - **Intercepts:** Setting $y = 0$ gives $x^2(a^2 - x^2) = 0 \implies x = 0, -a, a$. Thus, the curve cuts the $x$-axis at $(0, 0)$, $(-a, 0)$, and $(a, 0)$. Setting $x = 0$ gives $y = 0$.
   - **Horizontal tangents (First Quadrant):** Taking $y = \frac{x}{a}\sqrt{a^2 - x^2}$ for $x \in [0, a]$:

     

$$
\frac{dy}{dx} = \frac{1}{a}\left(\sqrt{a^2 - x^2} - \frac{x^2}{\sqrt{a^2 - x^2}}\right) = \frac{a^2 - 2x^2}{a\sqrt{a^2 - x^2}}
$$

     Setting $\frac{dy}{dx} = 0$ gives $x = \frac{a}{\sqrt{2}}$, where the loop reaches its maximum height.

2. **Area of one loop:**
   The right loop lies between $x = 0$ and $x = a$, and is symmetric about the $x$-axis:

   

$$
\text{Area of a loop} = 2 \int_0^a y\,dx = 2 \int_0^a \frac{x}{a}\sqrt{a^2 - x^2}\,dx
$$

   Multiply and divide by $-1$ to form $-2x\,dx$ inside the integral:

   

$$
\text{Area of a loop} = -\frac{1}{a} \int_0^a \sqrt{a^2 - x^2}(-2x)\,dx
$$

   Let $u = a^2 - x^2$, so $du = -2x\,dx$. Integrating gives:

   

$$
\text{Area of a loop} = -\frac{1}{a} \left[ \frac{2}{3}(a^2 - x^2)^{3/2} \right]_0^a = -\frac{1}{a}\left(0 - \frac{2}{3}a^3\right) = \frac{2a^2}{3}\text{ sq. units}
$$

3. **Whole area of the curve:**
   Because the curve is also symmetric about the $y$-axis, there are two identical loops (one on $[0, a]$ and one on $[-a, 0]$):

   

$$
\text{Total area} = 2 \times \frac{2a^2}{3} = \frac{4a^2}{3}\text{ sq. units}
$$

### Example 4: Area Between $x^2 y^2 = a^2 (y^2 - x^2)$ and Its Asymptotes (JEE Level)

Find the whole area included between the curve $x^2 y^2 = a^2 (y^2 - x^2)$ ($a > 0$) and its asymptotes.

**Idea / Strategy:** Isolate $y^2$ to determine the domain and vertical asymptotes, use four-quadrant symmetry to set up the integral in the first quadrant, and evaluate using substitution.

1. **Curve Tracing:**
   - **Symmetry:** All powers of $x$ and $y$ are even, so the curve is symmetrical about both the $x$-axis and the $y$-axis (all four quadrants).
   - **Solve for $y^2$:**

     

$$
x^2 y^2 = a^2 y^2 - a^2 x^2 \implies y^2(a^2 - x^2) = a^2 x^2 \implies y^2 = \frac{a^2 x^2}{a^2 - x^2}
$$

   - **Domain:** For $y$ to be real and defined, we require $a^2 - x^2 > 0$, which means $-a < x < a$.
   - **Intercepts:** Setting $x = 0$ gives $y = 0$, and setting $y = 0$ gives $x = 0$. The curve passes through the origin $(0, 0)$.
   - **Asymptotes and behavior:** As $x \to a^-$ or $x \to -a^+$, the denominator $a^2 - x^2 \to 0^+$, so $y \to \pm\infty$. Therefore, $x = a$ and $x = -a$ are the vertical asymptotes of the curve.
   - **Monotonicity in Quadrant I:** For $0 < x < a$, $y = \frac{ax}{\sqrt{a^2 - x^2}}$ is strictly increasing from $0$ to $+\infty$.

2. **Set up the area integral:**
   By symmetry across all four quadrants, the whole area between the curve and its asymptotes $x = \pm a$ is $4$ times the area in the first quadrant:

   

$$
\text{Total area} = 4 \int_0^a y\,dx = 4 \int_0^a \frac{ax}{\sqrt{a^2 - x^2}}\,dx
$$

3. **Evaluate the integral:**
   Using $\frac{d}{dx}\left(-\sqrt{a^2 - x^2}\right) = \frac{x}{\sqrt{a^2 - x^2}}$:

   

$$
\text{Total area} = 4a \left[ -\sqrt{a^2 - x^2} \right]_0^a
$$

   Taking the limit as $x \to a^-$ at the upper bound:

   

$$
\text{Total area} = 4a \left( 0 - (-\sqrt{a^2}) \right) = 4a(a) = 4a^2\text{ sq. units}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Area between two parabolas | $A = \frac{16ab}{3}$ | $y^2 = 4ax$ and $x^2 = 4by$ with $a > 0, b > 0$ |
| Symmetry about $x$-axis | $F(x, -y) = F(x, y)$ | All powers of $y$ are even |
| Symmetry about $y$-axis | $F(-x, y) = F(x, y)$ | All powers of $x$ are even |
| Symmetry about both axes | $F(\pm x, \pm y) = F(x, y)$ | All powers of both $x$ and $y$ are even |
| Symmetry about $y = x$ | $F(y, x) = F(x, y)$ | Equation unchanged on swapping $x$ and $y$ |
| Symmetry in opposite quadrants | $F(-x, -y) = F(x, y)$ | Equation unchanged on negating both $x$ and $y$ |
| Loop / Total area of $a^2 y^2 = x^2(a^2 - x^2)$ | $\text{One loop} = \frac{2a^2}{3}$, $\text{Total} = \frac{4a^2}{3}$ | $a > 0$, $x \in [-a, a]$ |
| Area between $x^2 y^2 = a^2(y^2 - x^2)$ and asymptotes | $\text{Total} = 4a^2$ | $a > 0$, asymptotes $x = \pm a$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Confusing loop area with total area**
   - **Wrong:** Reporting $\frac{2a^2}{3}$ as the whole area of $a^2 y^2 = x^2(a^2 - x^2)$.
   - **Right:** $\frac{2a^2}{3}$ is the area of **one** loop ($x \in [0, a]$). Because the curve has even powers of $x$, there is a second identical loop on $[-a, 0]$, making the total area $\frac{4a^2}{3}$.

2. **Trap: Forgetting to double across the $x$-axis when a curve is symmetric about both axes**
   - **Wrong:** Computing $\int_0^a \frac{x}{a}\sqrt{a^2 - x^2}\,dx = \frac{a^2}{3}$ as the area of one loop.
   - **Right:** That integral only covers the **first quadrant** (upper half of the right loop). You must multiply by $2$ for one loop ($\frac{2a^2}{3}$) and by $4$ for the whole curve ($\frac{4a^2}{3}$).

3. **Trap: Misidentifying $a$ and $b$ in $y^2 = 4ax$ and $x^2 = 4by$**
   - **Wrong:** Seeing $y^2 = \frac{1}{4}x$ and $x^2 = 4y$ and plugging $a = \frac{1}{4}$ instead of $4a = \frac{1}{4}$.
   - **Right:** Always equate the coefficient of $x$ to $4a$ (giving $a = \frac{1}{16}$) and the coefficient of $y$ to $4b$ (giving $b = 1$) before using $\frac{16ab}{3}$.

---

## Quick Check (Try It Yourself)

1. **Find the area bounded by the parabolas $y^2 = 8x$ and $x^2 = 12y$.**

<details>
<summary>Show Answer & Explanation</summary>

Compare with $y^2 = 4ax$ and $x^2 = 4by$:
- $4a = 8 \implies a = 2$
- $4b = 12 \implies b = 3$

Using the standard area formula:

$$A = \frac{16ab}{3} = \frac{16 \times 2 \times 3}{3} = 32\text{ sq. units}$$

</details>

2. **Determine all symmetries of the curve $x^2 y^2 = a^2 (y^2 - x^2)$ ($a > 0$), and state its vertical asymptotes.**

<details>
<summary>Show Answer & Explanation</summary>

- **Symmetry:** Only even powers of $x$ and $y$ appear ($x^2$ and $y^2$), so the curve is symmetrical about **both the $x$-axis and the $y$-axis** (and also in opposite quadrants). Swapping $x$ and $y$ changes $y^2 - x^2$ to $x^2 - y^2$, so it is **not** symmetrical about $y = x$.
- **Asymptotes:** Solving for $y^2$ gives $y^2 = \frac{a^2 x^2}{a^2 - x^2}$. The denominator vanishes when $a^2 - x^2 = 0$, so the vertical asymptotes are $x = a$ and $x = -a$.

</details>

3. **Find the total area enclosed by the curve $4 y^2 = x^2 (4 - x^2)$.**

<details>
<summary>Show Answer & Explanation</summary>

Compare $4 y^2 = x^2 (4 - x^2)$ with $a^2 y^2 = x^2 (a^2 - x^2)$:
Here $a^2 = 4 \implies a = 2$.

Using the derived result for total area $\frac{4a^2}{3}$:

$$
\text{Total area} = \frac{4(2^2)}{3} = \frac{16}{3}\text{ sq. units}
$$

</details>

