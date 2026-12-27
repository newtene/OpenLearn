# Geometrical Interpretation and Fundamental Theorem of Calculus

## Introduction

Definite integration answers one of the oldest questions in mathematics: **how do you find the exact area of a region with curved boundaries?** While geometry gives us neat formulas for triangles, rectangles, and circles, real-world curves velocity-time graphs, probability densities, and parabolic arches rarely have straight edges.

Think of a definite integral $\int_a^b f(x)\,dx$ as a **signed area accumulator**. Imagine walking along the $x$-axis from $x = a$ to $x = b$ with a counter in your hand:
- Whenever the curve $y = f(x)$ lies **above** the $x$-axis, you add that region's area to your running total.
- Whenever the curve lies **below** the $x$-axis, you subtract that region's area.

For centuries, finding this total required slicing the region into infinitely many thin rectangles and taking a limit (the "limit of a sum" method). Then came the **Fundamental Theorem of Calculus (FTC)** discovered by Isaac Barrow and developed into a systematic tool by Newton and Leibniz which revealed a remarkable bridge between **differential calculus** (slopes of tangents) and **integral calculus** (areas under curves). Instead of summing infinite rectangles, you simply find an antiderivative and subtract its values at the endpoints!

**Prerequisites:**
- Basic differentiation and standard antiderivatives (indefinite integration).
- Familiarity with continuous functions and basic coordinate geometry (areas of triangles and rectangles).

---

## Geometrical Interpretation of the Definite Integral

A definite integral is denoted by $\int_a^b f(x)\,dx$, which represents the **algebraic area** bounded by the curve $y = f(x)$, the ordinates (vertical lines) $x = a$ and $x = b$, and the $x$-axis.

![Definite integral as the area under the curve y = f(x) between x = a and x = b](content/jee/mathematics/area-under-curves/assets/area-crossing-x-axis.webp)
*Figure: Geometrical interpretation of a definite integral as the area bounded by y = f(x), the x-axis, and the ordinates x = a and x = b.*

More precisely, $\int_a^b f(x)\,dx$ represents the **algebraic sum of the areas** of the regions bounded by $y = f(x)$, the $x$-axis, $x = a$, and $x = b$:
- Regions **above** the $x$-axis enter this sum with a **plus ($+$) sign**.
- Regions **below** the $x$-axis enter this sum with a **minus ($-$) sign**.

Assuming $a < b$:
- If $f(x) > 0$ for all $x \in [a, b]$, then $\int_a^b f(x)\,dx > 0$ always.
- If $f(x) < 0$ for all $x \in [a, b]$, then $\int_a^b f(x)\,dx < 0$ always.

If the curve crosses the $x$-axis at intermediate points $c_1, c_2, c_3$ between $a$ and $b$ such that:

$$
\int_a^{c_1} f(x)\,dx = A_1 > 0, \quad \int_{c_1}^{c_2} f(x)\,dx = A_2 < 0, \quad \int_{c_2}^{c_3} f(x)\,dx = A_3 < 0, \quad \int_{c_3}^{b} f(x)\,dx = A_4 > 0
$$

then the total definite integral over $[a, b]$ is the algebraic sum:

$$
\int_a^b f(x)\,dx = A_1 + A_2 + A_3 + A_4
$$

### Sign Convention (Left-to-Right vs. Right-to-Left)

The sign of each region depends not only on whether the curve is above or below the $x$-axis, but also on the **direction of integration** (from lower limit to upper limit):

![Signed area under a curve above and below the x-axis](content/jee/mathematics/area-under-curves/assets/area-crossing-x-axis.webp)
*Figure: Definite integration counts regions above the x-axis as positive and regions below the x-axis as negative.*

| Direction of Integration | Curve Position Relative to $x$-axis | Sign Assigned to Area |
| :--- | :--- | :--- |
| **Left to right** (lower limit $<$ upper limit) | Above $x$-axis | Positive ($+$) |
| **Left to right** (lower limit $<$ upper limit) | Below $x$-axis | Negative ($-$) |
| **Right to left** (lower limit $>$ upper limit) | Above $x$-axis | Negative ($-$) |
| **Right to left** (lower limit $>$ upper limit) | Below $x$-axis | Positive ($+$) |

Notice that reversing the limits reverses the direction of travel, which flips the sign of every region matching the fundamental property $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.

### Example 1: Definite Integral of $y = x$ on $[1]$ Using Geometry

Evaluate $\int_0^2 x\,dx$ using its geometrical interpretation.

**Idea / Strategy:** Sketch $y = x$ from $x = 0$ to $x = 2$. Since $y = x \ge 0$ on $[1]$, the integral equals the positive area of the right triangle bounded by $y = x$, the $x$-axis, and $x = 2$.

1. At $x = 0$, $y = 0$; at $x = 2$, $y = 2$.
2. The region between $y = x$ and the $x$-axis on $[1]$ is a right-angled triangle with vertices $(0, 0)$, $(2, 0)$, and $(2, 2)$.
3. Its base is $2$ units and its height is $2$ units.
4. Since the region lies completely above the $x$-axis and we integrate left to right ($0$ to $2$):

$$
\int_0^2 x\,dx = \text{Area of triangle} = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} \times 2 \times 2 = 2
$$

---

### Example 2: Definite Integral of $y = x$ on $[-1, 2]$ Using Algebraic Areas

Evaluate $\int_{-1}^2 x\,dx$ using its geometrical interpretation.

**Idea / Strategy:** The line $y = x$ crosses the $x$-axis at $x = 0$. Split the region into a triangle below the $x$-axis on $[-1, 0]$ and a triangle above the $x$-axis on $[1]$, then take their algebraic sum.

1. For $x \in [-1, 0]$, $y = x \le 0$ (below the $x$-axis). The region bounded by $y = x$, the $x$-axis, and $x = -1$ is a right triangle with vertices $(0, 0)$, $(-1, 0)$, and $(-1, -1)$.
   - Base $= 1$, height $= 1$, so geometric area $= \frac{1}{2} \times 1 \times 1 = \frac{1}{2}$.
   - Because it lies below the $x$-axis and we integrate left to right, it enters with a minus sign: $-\frac{1}{2}$.
2. For $x \in [1]$, $y = x \ge 0$ (above the $x$-axis). As in Example 1, this triangle has vertices $(0, 0)$, $(2, 0)$, and $(2, 2)$.
   - Geometric area $= \frac{1}{2} \times 2 \times 2 = 2$, which enters with a plus sign: $+2$.
3. Adding the algebraic areas:

$$
\int_{-1}^2 x\,dx = -\frac{1}{2} + 2 = \frac{3}{2}
$$

---

### Example 3: Evaluating Signed-Area Integrals from a Graph

Suppose the curve $y = f(x)$ crosses the $x$-axis at $c, d, e$ between $a$ and $b$ (with $a < c < d < e < b$). The unsigned areas of the bounded regions are:
- $5$ on $[a, c]$ (below the $x$-axis)
- $20$ on $[c, d]$ (above the $x$-axis)
- $7$ on $[d, e]$ (below the $x$-axis)
- $2$ on $[e, b]$ (above the $x$-axis)

Find:
1. $\int_a^b f(x)\,dx$
2. $\int_b^a f(x)\,dx$
3. $\int_e^c f(x)\,dx$
4. $\int_a^d f(x)\,dx + \int_b^e f(x)\,dx$

**Idea / Strategy:** Apply the sign convention carefully for each integral based on whether the limits run left to right or right to left, and whether each sub-region lies above or below the $x$-axis.

1. **For $\int_a^b f(x)\,dx$** (left to right from $a$ to $b$):
   Split at $c, d, e$:

$$
\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^d f(x)\,dx + \int_d^e f(x)\,dx + \int_e^b f(x)\,dx
$$

$$
= -5 + 20 - 7 + 2 = -12 + 22 = 10
$$

2. **For $\int_b^a f(x)\,dx$** (right to left from $b$ to $a$):
   Every region reverses its sign:
   - $[e, b]$ (above $x$-axis, right to left) $\to -2$
   - $[d, e]$ (below $x$-axis, right to left) $\to +7$
   - $[c, d]$ (above $x$-axis, right to left) $\to -20$
   - $[a, c]$ (below $x$-axis, right to left) $\to +5$

$$
\int_b^a f(x)\,dx = (-2) + 7 + (-20) + 5 = -10
$$

3. **For $\int_e^c f(x)\,dx$** (right to left from $e$ to $c$):
   We traverse $[d, e]$ (below $x$-axis $\to +7$) and $[c, d]$ (above $x$-axis $\to -20$):

$$
\int_e^c f(x)\,dx = 7 + (-20) = -13
$$

4. **For $\int_a^d f(x)\,dx + \int_b^e f(x)\,dx$**:
   - $\int_a^d f(x)\,dx$ goes left to right across $[a, c]$ (below $\to -5$) and $[c, d]$ (above $\to +20$), giving $-5 + 20 = 15$.
   - $\int_b^e f(x)\,dx$ goes right to left across $[e, b]$ (above $\to -2$), giving $-2$.

$$
\int_a^d f(x)\,dx + \int_b^e f(x)\,dx = (-5 + 20) + (-2) = 13
$$

---

## Root-Existence Property of Zero Definite Integrals

**Theorem (Root Existence):**
If $\int_a^b f(x)\,dx = 0$ and $f$ is a **continuous** function on $(a, b)$ (or $[a, b]$), then the equation $f(x) = 0$ has **at least one root** lying in $(a, b)$.

**Why is this true?**
Suppose $f(x) \neq 0$ for all $x \in (a, b)$. Since $f$ is continuous, by the Intermediate Value Property it cannot change sign without hitting $0$. Thus either $f(x) > 0$ throughout $(a, b)$ (forcing $\int_a^b f(x)\,dx > 0$) or $f(x) < 0$ throughout $(a, b)$ (forcing $\int_a^b f(x)\,dx < 0$). Both contradict $\int_a^b f(x)\,dx = 0$. Therefore, $f(x)$ must equal $0$ at least once in $(a, b)$.

**Important Warning   The Converse Is NOT True:**
If $f(x) = 0$ has a root in $(a, b)$, it does **not** mean $\int_a^b f(x)\,dx = 0$. For example, $f(x) = x$ has a root at $x = 0 \in (-1, 2)$, yet $\int_{-1}^2 x\,dx = \frac{3}{2} \neq 0$.

### Example 4: Non-Negative Continuous Function with Zero Integral

If $f(x)$ is a continuous function such that $f(x) \ge 0$ for all $x \in [1, 2]$ and $\int_4^8 f(x)\,dx = 0$, find $f(6)$.

**Idea / Strategy:** A non-negative continuous function lies on or above the $x$-axis. If it were strictly positive even on a tiny subinterval of $[3, 4]$, the area over $[3, 4]$ would be strictly positive.

1. Since $f(x) \ge 0$ for all $x \in [1, 2]$, $f(x) \ge 0$ on $[3, 4]$ as well.
2. If $f(x) > 0$ at any point in $[3, 4]$, continuity ensures $f(x) > 0$ on some subinterval around that point, which would make $\int_4^8 f(x)\,dx > 0$.
3. Because $\int_4^8 f(x)\,dx = 0$, $f(x)$ cannot be strictly positive anywhere in $[3, 4]$:

$$
f(x) = 0 \quad \forall x \in [3, 4]
$$

4. Since $6 \in [3, 4]$, we conclude:

$$
f(6) = 0
$$

---

### Example 5: Proving Root Existence for a Quadratic Equation (JEE Level)

If $C_0 + \frac{C_1}{2} + \frac{C_2}{3} = 0$, show that the equation $C_2 x^2 + C_1 x + C_0 = 0$ has at least one root in $(0, 1)$.

**Idea / Strategy:** Notice that $C_0, \frac{C_1}{2}, \frac{C_2}{3}$ are the exact coefficients obtained when integrating $C_2 x^2 + C_1 x + C_0$ from $0$ to $1$.

1. Consider the definite integral of $f(x) = C_2 x^2 + C_1 x + C_0$ on $[5]$:

$$
\int_0^1 (C_2 x^2 + C_1 x + C_0)\,dx = \left[\frac{C_2 x^3}{3} + \frac{C_1 x^2}{2} + C_0 x\right]_0^1 = \frac{C_2}{3} + \frac{C_1}{2} + C_0
$$

2. We are given that $C_0 + \frac{C_1}{2} + \frac{C_2}{3} = 0$, so:

$$
\int_0^1 (C_2 x^2 + C_1 x + C_0)\,dx = 0
$$

3. Since $f(x) = C_2 x^2 + C_1 x + C_0$ is a polynomial, it is continuous everywhere, and in particular on $[5]$.
4. By the root-existence property, the graph $y = C_2 x^2 + C_1 x + C_0$ must cross or touch the $x$-axis at least once in $(0, 1)$. Hence, $C_2 x^2 + C_1 x + C_0 = 0$ has at least one root in $(0, 1)$.

---

## Fundamental Theorem of Calculus: Part 1

The Fundamental Theorem of Calculus connects **differentiation** and **integration**, showing they are inverse processes.

![Geometric illustration of the Fundamental Theorem of Calculus showing area accumulation and a thin strip](content/jee/mathematics/area-under-curves/assets/ftc-geometric.webp)
*Figure: Geometric view of the Fundamental Theorem of Calculus Part 1: the rate of change of the accumulated area equals the height of the curve.*

**Statement (FTC Part 1):**
If $f$ is continuous on $[a, b]$, then the accumulation function $g$ defined by

$$
g(x) = \int_a^x f(t)\,dt, \quad a \le x \le b
$$

is continuous on $[a, b]$ and differentiable on $(a, b)$, and

$$
g'(x) = f(x)
$$

**Intuition:** $g(x)$ measures the signed area accumulated from $a$ up to a moving right endpoint $x$. When $x$ increases by a tiny amount $h$, the area increases by a thin vertical strip of width $h$ and height approximately $f(x)$, so $\Delta g \approx f(x) \cdot h$, giving $\frac{\Delta g}{h} \approx f(x)$.

**Step-by-Step Proof (via the Mean Value Theorem for Integrals):**

1. Write the definition of the derivative of $g(x)$:

$$
g'(x) = \lim_{h \to 0} \frac{g(x+h) - g(x)}{h} = \lim_{h \to 0} \frac{1}{h}\left(\int_a^{x+h} f(t)\,dt - \int_a^x f(t)\,dt\right)
$$

2. Combine the two integrals into a single integral over the interval between $x$ and $x + h$:

$$
g'(x) = \lim_{h \to 0} \frac{1}{h} \int_x^{x+h} f(t)\,dt
$$

3. By the **Mean Value Theorem for integrals**, since $f$ is continuous, the average value $\frac{1}{h}\int_x^{x+h} f(t)\,dt$ equals $f(c)$ for some number $c$ lying between $x$ and $x + h$:

$$
\frac{1}{h} \int_x^{x+h} f(t)\,dt = f(c)
$$

4. As $h \to 0$, the point $c$ (trapped between $x$ and $x+h$) approaches $x$. Since $f$ is continuous at $x$, $\lim_{h \to 0} f(c) = f(x)$.
5. Combining these steps gives:

$$
g'(x) = \lim_{h \to 0} \frac{1}{h} \int_x^{x+h} f(t)\,dt = \lim_{h \to 0} f(c) = f(x)
$$

### Example 6: Finding Extrema of an Integral Function

Let $f(x) = \int_0^x (t - 1)(t - 2)^2\,dt$. Find the point of local minimum of $f(x)$.

**Idea / Strategy:** Use FTC Part 1 to find $f'(x)$ directly without integrating first, then use a sign chart for $f'(x)$ to locate the minimum.

1. Since the integrand $(t - 1)(t - 2)^2$ is continuous everywhere, FTC Part 1 gives:

$$
f'(x) = (x - 1)(x - 2)^2
$$

2. Set $f'(x) = 0$ to find critical points: $x = 1$ and $x = 2$.
3. Analyze the sign of $f'(x)$ across intervals (note $(x - 2)^2 \ge 0$ always):

| Interval | Sign of $(x - 1)$ | Sign of $(x - 2)^2$ | Sign of $f'(x)$ | Behavior of $f(x)$ |
| :--- | :---: | :---: | :---: | :--- |
| $(-\infty, 1)$ | $-$ | $+$ | $-$ | Decreasing |
| $(1, 2)$ | $+$ | $+$ | $+$ | Increasing |
| $(2, \infty)$ | $+$ | $+$ | $+$ | Increasing |

4. $f'(x)$ changes sign from negative to positive at $x = 1$ (and does not change sign at $x = 2$). Thus, $x = 1$ is the point of minimum.
5. Compute the minimum value $f(1)$:

$$
f(1) = \int_0^1 (t - 1)(t - 2)^2\,dt = \int_0^1 (t - 1)(t^2 - 4t + 4)\,dt = \int_0^1 (t^3 - 5t^2 + 8t - 4)\,dt
$$

$$
= \left[\frac{t^4}{4} - \frac{5t^3}{3} + 4t^2 - 4t\right]_0^1 = \frac{1}{4} - \frac{5}{3} + 4 - 4 = -\frac{17}{12}
$$

Hence, $\left(1, -\frac{17}{12}\right)$ is the point of minimum.

---

## Fundamental Theorem of Calculus: Part 2

**Statement (FTC Part 2):**
If $f$ is continuous on $[a, b]$, then

$$
\int_a^b f(x)\,dx = F(b) - F(a)
$$

where $F$ is **any antiderivative** of $f$, that is, any function such that $F'(x) = f(x)$.

**Why does this work?**
From Part 1, $g(x) = \int_a^x f(t)\,dt$ is one specific antiderivative of $f$ because $g'(x) = f(x)$. Any other antiderivative $F(x)$ differs from $g(x)$ by a constant $C$: $F(x) = g(x) + C$. Therefore,

$$
F(b) - F(a) = (g(b) + C) - (g(a) + C) = g(b) - g(a) = \int_a^b f(t)\,dt - \int_a^a f(t)\,dt = \int_a^b f(x)\,dx
$$

Notice that the arbitrary constant $C$ cancels out completely so you never need $+C$ when evaluating a definite integral! Also, the variable of integration is a **dummy variable**: $\int_a^b f(x)\,dx = \int_a^b f(t)\,dt = \int_a^b f(u)\,du$.

### Example 7: Basic Evaluation Using an Antiderivative

Evaluate $\int_1^2 2x\,dx$.

**Idea / Strategy:** Find an antiderivative $F(x)$ of $2x$ and apply FTC Part 2: $F(2) - F(1)$.

1. An antiderivative of $2x$ is $F(x) = x^2$ (since $\frac{d}{dx}(x^2) = 2x$).
2. Evaluate at the upper and lower limits:

$$
\int_1^2 2x\,dx = \left[x^2\right]_1^2 = 2^2 - 1^2 = 4 - 1 = 3
$$

---

### Example 8: Definite Integral via Substitution

Evaluate $\int_0^1 \frac{\sin^{-1} x}{\sqrt{1 - x^2}}\,dx$.

**Idea / Strategy:** Substitute $t = \sin^{-1} x$, update the limits of integration to match $t$, and apply FTC Part 2.

1. Domain check: $\frac{\sin^{-1} x}{\sqrt{1 - x^2}}$ is continuous on $[0, 1)$ (improper at $x = 1$, where the substitution regularizes it).
2. Let $\sin^{-1} x = t$. Differentiating gives $\frac{dx}{\sqrt{1 - x^2}} = dt$.
3. Change the limits:
   - When $x = 0$, $t = \sin^{-1}(0) = 0$.
   - When $x = 1$, $t = \sin^{-1}(1) = \frac{\pi}{2}$.
4. Rewrite and evaluate using FTC Part 2:

$$
\int_0^1 \frac{\sin^{-1} x}{\sqrt{1 - x^2}}\,dx = \int_0^{\pi/2} t\,dt = \left[\frac{t^2}{2}\right]_0^{\pi/2} = \frac{(\pi/2)^2}{2} - 0 = \frac{\pi^2}{8}
$$

---

### Example 9: Using FTC Part 2 with a Given Derivative (JEE Level)

If $\frac{d}{dx}f(x) = \frac{e^{\sin x}}{x}$ for $x > 0$, and $\int_1^4 \frac{2e^{\sin(x^2)}}{x}\,dx = f(k) - f(1)$, find the value of $k$.

**Idea / Strategy:** Substitute $t = x^2$ so the integrand transforms into $\frac{e^{\sin t}}{t} = f'(t)$, then apply FTC Part 2 directly.

1. Multiply numerator and denominator by $x$ to match the derivative of $x^2$:

$$
\int_1^4 \frac{2e^{\sin(x^2)}}{x}\,dx = \int_1^4 \frac{2x e^{\sin(x^2)}}{x^2}\,dx
$$

2. Let $x^2 = t$, so $2x\,dx = dt$.
3. Update the limits:
   - At $x = 1$, $t = 1^2 = 1$.
   - At $x = 4$, $t = 4^2 = 16$.
4. Substitute into the integral:

$$
\int_1^{16} \frac{e^{\sin t}}{t}\,dt = \int_1^{16} \frac{d}{dt}f(t)\,dt
$$

5. By FTC Part 2:

$$
\int_1^{16} f'(t)\,dt = f(16) - f(1)
$$

Comparing with $f(k) - f(1)$, we get $k = 16$.

---

## Quick Formula Summary

| Concept | Formula / Statement | Condition / Domain |
| :--- | :--- | :--- |
| **Geometrical Interpretation** | $\int_a^b f(x)\,dx = \sum (\text{signed areas})$ | $a < b$: above $x$-axis is $+$, below is $-$ |
| **Reversing Limits** | $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$ | Reverses sign of every region |
| **Root Existence** | $\int_a^b f(x)\,dx = 0 \implies f(c) = 0$ for some $c \in (a, b)$ | $f$ continuous on $(a, b)$; converse is **false** |
| **FTC Part 1** | $g(x) = \int_a^x f(t)\,dt \implies g'(x) = f(x)$ | $f$ continuous on $[a, b]$, $x \in (a, b)$ |
| **FTC Part 2** | $\int_a^b f(x)\,dx = F(b) - F(a)$ | $f$ continuous on $[a, b]$, $F' = f$ |

---

## Common Mistakes and JEE Traps

1. **Confusing Total Geometric Area with Definite Integral**
   - **Wrong:** Thinking $\int_{-1}^2 x\,dx$ equals the sum of positive triangle areas $\frac{1}{2} + 2 = \frac{5}{2}$.
   - **Right:** A definite integral gives the **algebraic (signed)** area: $-\frac{1}{2} + 2 = \frac{3}{2}$. Only $\int_{-1}^2 |x|\,dx$ gives the total geometric area $\frac{5}{2}$.

2. **Assuming the Converse of the Root-Existence Property**
   - **Wrong:** Claiming that if $f(x) = 0$ has a root in $(a, b)$, then $\int_a^b f(x)\,dx = 0$.
   - **Right:** $\int_a^b f(x)\,dx = 0$ (for continuous $f$) guarantees a root in $(a, b)$, but having a root in $(a, b)$ does **not** force the integral to be $0$.

3. **Forgetting to Reverse Signs When Integrating Right-to-Left**
   - **Wrong:** Evaluating $\int_e^c f(x)\,dx$ with the same signs as $\int_c^e f(x)\,dx$.
   - **Right:** When the lower limit is greater than the upper limit ($e > c$), areas above the $x$-axis count as **negative** and areas below count as **positive**.

4. **Forgetting to Change Limits During Substitution in FTC Part 2**
   - **Wrong:** Writing $\int_0^1 \frac{\sin^{-1} x}{\sqrt{1-x^2}}\,dx = \int_0^1 t\,dt = \frac{1}{2}$.
   - **Right:** Always transform the limits to the new variable ($x=0 \implies t=0$, $x=1 \implies t=\frac{\pi}{2}$) before applying $F(b) - F(a)$.

---

## Quick Check (Try It Yourself)

### Question 1
Using geometry, evaluate $\int_{-2}^4 x\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

For $x \in [-2, 0]$, $y = x \le 0$ forms a triangle below the $x$-axis of base $2$ and height $2$, with area $\frac{1}{2}(2)(2) = 2$, which enters as $-2$.

For $x \in [3]$, $y = x \ge 0$ forms a triangle above the $x$-axis of base $4$ and height $4$, with area $\frac{1}{2}(4)(4) = 8$, which enters as $+8$.

$$
\int_{-2}^4 x\,dx = -2 + 8 = 6
$$

</details>

### Question 2
Let $g(x) = \int_2^x (t^2 - 9)\,dt$. Find $g'(x)$ and the value(s) of $x$ where $g'(x) = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Since $f(t) = t^2 - 9$ is continuous everywhere, by FTC Part 1:

$$
g'(x) = x^2 - 9
$$

Setting $g'(x) = 0$ gives $x^2 - 9 = 0$, so $x = 3$ or $x = -3$.

</details>

### Question 3
Evaluate $\int_0^{\ln 2} \frac{e^x}{1 + e^x}\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

Let $1 + e^x = t$, so $e^x\,dx = dt$.

Change limits:
- At $x = 0$, $t = 1 + e^0 = 2$.
- At $x = \ln 2$, $t = 1 + e^{\ln 2} = 1 + 2 = 3$.

Applying FTC Part 2:

$$\int_0^{\ln 2} \frac{e^x}{1 + e^x}\,dx = \int_2^3 \frac{dt}{t} = \left[\ln|t|\right]_2^3 = \ln 3 - \ln 2 = \ln\left(\frac{3}{2}\right)$$

</details>

