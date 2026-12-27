# Basic Properties and Splitting Intervals

## Introduction

When you first learn definite integration, you evaluate integrals like $\int_{a}^{b} f(x)\,dx$ by finding an antiderivative $F(x)$ and computing $F(b) - F(a)$. That works smoothly when $f(x)$ is a single, unbroken formula on $[a, b]$.

![Graph of a function y = f(x) with the region under the curve shaded between a and b](assets/integral-region.webp)
*Figure: Geometric interpretation of the definite integral as the area under y = f(x) between x = a and x = b.*

In JEE Mathematics, however, integrands rarely stay that polite. You will frequently encounter:
- **Piecewise functions** that switch formulas at a boundary point.
- **Modulus functions** like $|x - 5|$ that change sign at a root.
- **Step functions** like the greatest integer function $[x]$ or $[\cot^{-1} x]$ that jump at specific values.
- **Integrals with swapped limits** or **renamed variables** that look different on the surface but represent the exact same (or negated) algebraic area.

Think of a definite integral $\int_{a}^{b} f(x)\,dx$ as measuring the **net signed area** under the curve $y = f(x)$ from $x = a$ to $x = b$. Just as you can measure the total distance of a road trip by adding up the legs of the journey or reverse the sign if you drive backward definite integrals obey simple structural rules that let you rename variables, flip limits, and slice an interval into manageable pieces.

**Prerequisites:**
- Basic indefinite integration (antiderivatives of polynomials, trigonometric functions, and exponentials).
- The Fundamental Theorem of Calculus (Part 2): if $F'(x) = f(x)$ on $[a, b]$, then $\int_{a}^{b} f(x)\,dx = F(b) - F(a)$.
- Familiarity with the greatest integer function $[x]$ (the largest integer $\le x$) and basic inverse trigonometric ranges.

---

## Property P-1: Change of Dummy Variable

### Intuition and Formula

The value of a definite integral depends **only** on the shape of the function $f$ and the interval $[a, b]$ not on the letter you choose for the horizontal axis. Whether you label the horizontal axis $x$, $t$, or $u$, the area under the curve between $a$ and $b$ is identical. Because the variable disappears once you plug in the limits, it is called a **dummy variable**.

$$
\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(t)\,dt
$$

### Proof

Let $F$ be an antiderivative of $f$ on $[a, b]$, so $F'(x) = f(x)$ and $F'(t) = f(t)$. By the Fundamental Theorem of Calculus:

$$
\int_{a}^{b} f(x)\,dx = \Big[F(x)\Big]_{a}^{b} = F(b) - F(a)
$$

$$
\int_{a}^{b} f(t)\,dt = \Big[F(t)\Big]_{a}^{b} = F(b) - F(a)
$$

Since both expressions equal $F(b) - F(a)$, we have:

$$
\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(t)\,dt
$$

### Example 1: Evaluating an Integral via Variable Substitution and FTC

If $\frac{d}{dx} f(x) = \frac{e^{\sin x}}{x}$ for $x > 0$ and $\int_{1}^{4} \frac{2e^{\sin(x^2)}}{x}\,dx = f(k) - f(1)$, find the possible value of $k$.

**Idea / Strategy:** Make a substitution $x^2 = t$ to match the form $\frac{e^{\sin t}}{t}$, then apply Property P-1 (treating $t$ as the dummy variable) and the Fundamental Theorem of Calculus.

**Step 1: Check the domain and rewrite the integrand.**
On $[1, 2]$, $x > 0$, so $x \ne 0$ and $x^2 > 0$. Multiply numerator and denominator by $x$ to create $2x\,dx$ in the numerator and $x^2$ in the denominator:

$$
\int_{1}^{4} \frac{2e^{\sin(x^2)}}{x}\,dx = \int_{1}^{4} \frac{2x \cdot e^{\sin(x^2)}}{x^2}\,dx
$$

**Step 2: Substitute $x^2 = t$ and update the limits.**
Let $x^2 = t$. Differentiating both sides gives:

$$
2x\,dx = dt
$$

Update the limits of integration:
- When $x = 1$, $t = 1^2 = 1$.
- When $x = 4$, $t = 4^2 = 16$.

**Step 3: Evaluate using the given derivative.**

$$
\int_{1}^{16} \frac{e^{\sin t}}{t}\,dt = \int_{1}^{16} \frac{d}{dt} f(t)\,dt = \Big[f(t)\Big]_{1}^{16} = f(16) - f(1)
$$

Comparing this with $f(k) - f(1)$, we get:

$$
k = 16
$$

---

## Property P-2: Reversing the Limits of Integration

### Intuition and Formula

By sign convention, when you integrate from left to right ($a < b$), areas above the $x$-axis are positive and areas below are negative. If you reverse the direction of integration going from $b$ to $a$ every strip's width changes sign, so the entire integral is negated:

$$
\int_{a}^{b} f(x)\,dx = -\int_{b}^{a} f(x)\,dx
$$

As an immediate consequence, if $a = b$, then $\int_{a}^{a} f(x)\,dx = -\int_{a}^{a} f(x)\,dx$, which forces $\int_{a}^{a} f(x)\,dx = 0$.

### Proof

Let $F$ be an antiderivative of $f$ on the interval between $a$ and $b$. Then:

$$
\int_{a}^{b} f(x)\,dx = F(b) - F(a) = -\big(F(a) - F(b)\big) = -\int_{b}^{a} f(x)\,dx
$$

### Example 2: Comparing Integrals via Substitution and Limit-Matching

If $\int_{0}^{1} \frac{\tan^{-1} x}{x}\,dx = \lambda \int_{0}^{\pi/2} \frac{\theta}{\sin \theta}\,d\theta$, find the value of $\lambda$.

**Idea / Strategy:** Substitute $\tan^{-1} x = t$ to convert the algebraic integrand into a trigonometric one, simplify using $\sin 2t = 2\sin t \cos t$, and then substitute $2t = \theta$ to match both the integrand and the limits $[0, \pi/2]$.

**Step 1: Handle the domain at the lower limit.**
Notice that $\lim_{x \to 0^+} \frac{\tan^{-1} x}{x} = 1$, so the integrand is well-behaved at $x = 0$.

**Step 2: Substitute $\tan^{-1} x = t$.**
Let $\tan^{-1} x = t$, so $x = \tan t$ and $dx = \sec^2 t\,dt$.
Update the limits:
- When $x = 0$, $t = \tan^{-1}(0) = 0$.
- When $x = 1$, $t = \tan^{-1}(1) = \frac{\pi}{4}$.

$$
\text{LHS} = \int_{0}^{\pi/4} \frac{t}{\tan t} \sec^2 t\,dt
$$

**Step 3: Simplify the trigonometric expression.**
Write $\tan t = \frac{\sin t}{\cos t}$ and $\sec^2 t = \frac{1}{\cos^2 t}$:

$$
\text{LHS} = \int_{0}^{\pi/4} \frac{t \cos t}{\sin t} \cdot \frac{1}{\cos^2 t}\,dt = \int_{0}^{\pi/4} \frac{t}{\sin t \cos t}\,dt = \int_{0}^{\pi/4} \frac{2t}{\sin 2t}\,dt
$$

**Step 4: Substitute $2t = \theta$ to match the target limits.**
Let $2t = \theta$, so $2\,dt = d\theta \implies dt = \frac{d\theta}{2}$.
Update the limits:
- When $t = 0$, $\theta = 0$.
- When $t = \frac{\pi}{4}$, $\theta = \frac{\pi}{2}$.

$$
\text{LHS} = \int_{0}^{\pi/2} \frac{\theta}{\sin \theta} \cdot \frac{d\theta}{2} = \frac{1}{2} \int_{0}^{\pi/2} \frac{\theta}{\sin \theta}\,d\theta
$$

Comparing with $\lambda \int_{0}^{\pi/2} \frac{\theta}{\sin \theta}\,d\theta$, we obtain:

$$
\lambda = \frac{1}{2}
$$

### Example 3: Reversing Direction on Signed Areas

Suppose a curve $y = f(x)$ on $[a, b]$ has signed regions between $a < c < d < e < b$ with areas:
- From $a$ to $c$: area $5$ below the $x$-axis.
- From $c$ to $d$: area $20$ above the $x$-axis.
- From $d$ to $e$: area $7$ below the $x$-axis.
- From $e$ to $b$: area $2$ above the $x$-axis.

Find $\int_{a}^{b} f(x)\,dx$, $\int_{b}^{a} f(x)\,dx$, and $\int_{e}^{c} f(x)\,dx$.

**Idea / Strategy:** Left-to-right integrals assign $+$ to regions above the $x$-axis and $-$ to regions below. Reversing the limits negates the result (Property P-2).

**Step 1: Compute $\int_{a}^{b} f(x)\,dx$ (left to right).**

$$
\int_{a}^{b} f(x)\,dx = -5 + 20 - 7 + 2 = 10
$$

**Step 2: Apply Property P-2 for $\int_{b}^{a} f(x)\,dx$.**

$$
\int_{b}^{a} f(x)\,dx = -\int_{a}^{b} f(x)\,dx = -10
$$

(Equivalently, going right to left: $(-2) + 7 + (-20) + 5 = -10$.)

**Step 3: Compute $\int_{e}^{c} f(x)\,dx$.**
From $c$ to $e$ (left to right), $\int_{c}^{e} f(x)\,dx = 20 - 7 = 13$. Reversing the limits gives:

$$
\int_{e}^{c} f(x)\,dx = -\int_{c}^{e} f(x)\,dx = -13
$$

---

## Property P-3: Splitting the Interval of Integration

![Graph of a piecewise linear function showing distinct linear segments joined at breakpoints](assets/piecewise-linear.webp)
*Figure: A piecewise function changes its defining formula at breakpoints, requiring us to split the integration interval there.*

### Intuition and Formula

If you want to find the total signed area from $a$ to $b$, you can pause at any intermediate point $c$, find the area from $a$ to $c$, and add the area from $c$ to $b$:

$$
\int_{a}^{b} f(x)\,dx = \int_{a}^{c} f(x)\,dx + \int_{c}^{b} f(x)\,dx
$$

This property is **essential** whenever $f(x)$ is not defined by a single continuous formula on $[a, b]$. By splitting the integral at:
1. **Piecewise boundary points**,
2. **Roots of expressions inside modulus $|g(x)|$**, and
3. **Jump points of greatest integer functions $[g(x)]$**,

each sub-integral becomes continuous and elementary to evaluate!

### Proof

If $F$ is an antiderivative of $f$ on the interval containing $a$, $b$, and $c$:

$$
\int_{a}^{c} f(x)\,dx + \int_{c}^{b} f(x)\,dx = \big(F(c) - F(a)\big) + \big(F(b) - F(c)\big) = F(b) - F(a) = \int_{a}^{b} f(x)\,dx
$$

Notice that this algebraic cancellation works even if $c$ lies **outside** $[a, b]$ (provided $f$ is integrable on the extended interval), because Property P-2 automatically adjusts the sign!

### Example 4: Piecewise Polynomial Function

If $f(x) = \begin{cases} x + 3, & x < 3 \\ 3x^2 + 1, & x \ge 3 \end{cases}$, find $\int_{2}^{5} f(x)\,dx$.

**Idea / Strategy:** The formula for $f(x)$ switches at $x = 3$, which lies inside $[3, 4]$. Split the integral at $c = 3$ using Property P-3.

**Step 1: Split the interval at $x = 3$.**

$$
\int_{2}^{5} f(x)\,dx = \int_{2}^{3} f(x)\,dx + \int_{3}^{5} f(x)\,dx
$$

**Step 2: Substitute the appropriate branch on each subinterval.**
- For $x \in [2, 3)$, $f(x) = x + 3$. (At the single endpoint $x = 3$, the value does not affect the integral.)
- For $x \in [4, 5]$, $f(x) = 3x^2 + 1$.

$$
\int_{2}^{5} f(x)\,dx = \int_{2}^{3} (x + 3)\,dx + \int_{3}^{5} (3x^2 + 1)\,dx
$$

**Step 3: Integrate and evaluate.**

$$
= \left[\frac{x^2}{2} + 3x\right]_{2}^{3} + \Big[x^3 + x\Big]_{3}^{5}
$$

$$
= \left(\frac{9}{2} + 9\right) - \left(\frac{4}{2} + 6\right) + (125 + 5) - (27 + 3)
$$

$$
= \frac{9 - 4}{2} + 3(3 - 2) + (125 - 27) + (5 - 3) = \frac{5}{2} + 3 + 98 + 2 = \frac{211}{2}
$$

### Example 5: Absolute Value Function

Evaluate $\int_{2}^{8} |x - 5|\,dx$.

**Idea / Strategy:** The expression $x - 5$ changes sign at $x = 5 \in [3, 6]$. Split the integral at $c = 5$ to remove the absolute value bars.

**Step 1: Determine the sign of $x - 5$ on $[3, 6]$.**
- For $x \in [2, 5)$, $x - 5 < 0 \implies |x - 5| = -(x - 5) = -x + 5$.
- For $x \in [4, 6]$, $x - 5 \ge 0 \implies |x - 5| = x - 5$.

**Step 2: Split and integrate.**

$$
\int_{2}^{8} |x - 5|\,dx = \int_{2}^{5} (-x + 5)\,dx + \int_{5}^{8} (x - 5)\,dx
$$

$$
= \left[-\frac{x^2}{2} + 5x\right]_{2}^{5} + \left[\frac{x^2}{2} - 5x\right]_{5}^{8}
$$

$$
= \left[\left(-\frac{25}{2} + 25\right) - (-2 + 10)\right] + \left[(32 - 40) - \left(\frac{25}{2} - 25\right)\right]
$$

$$
= \left(\frac{25}{2} - 8\right) + \left(-8 + \frac{25}{2}\right) = \frac{9}{2} + \frac{9}{2} = 9
$$

### Example 6: Splitting Beyond the Interval Endpoints

Show that $\int_{0}^{2} (2x + 1)\,dx = \int_{0}^{5} (2x + 1)\,dx + \int_{5}^{2} (2x + 1)\,dx$.

**Idea / Strategy:** Verify that Property P-3 holds even when the split point $c = 5$ is outside $[3]$, because the second integral has reversed limits (Property P-2).

**Step 1: Evaluate the Left-Hand Side (LHS).**

$$
\text{LHS} = \Big[x^2 + x\Big]_{0}^{2} = (4 + 2) - 0 = 6
$$

**Step 2: Evaluate the Right-Hand Side (RHS).**

$$
\text{RHS} = \Big[x^2 + x\Big]_{0}^{5} + \Big[x^2 + x\Big]_{5}^{2} = (25 + 5 - 0) + \big((4 + 2) - (25 + 5)\big) = 30 + (6 - 30) = 6
$$

Thus $\text{LHS} = \text{RHS}$.

### Example 7: Combining Piecewise Definitions with Greatest Integer and Signum

If $f(x) = \begin{cases} 3[x] - 5\dfrac{|x|}{x}, & x \ne 0 \\ 2, & x = 0 \end{cases}$, where $[\cdot]$ denotes the greatest integer function, find $\int_{-3/2}^{2} f(x)\,dx$.

![Step graph of the greatest integer (floor) function with jumps at every integer](assets/floor-function.webp)
*Figure: The greatest integer function [x] is constant between consecutive integers and jumps at every integer.*

**Idea / Strategy:** Simplify $\frac{|x|}{x}$ separately for $x > 0$ and $x < 0$, then split $[-3/2, 2]$ at every integer point ($-1, 0, 1$) where $[x]$ jumps. Note that the isolated value $f(0) = 2$ at a single point has zero width and does not affect the integral.

**Step 1: Simplify $f(x)$ by sign of $x$.**
- For $x > 0$: $\frac{|x|}{x} = 1$, so $f(x) = 3[x] - 5$.
- For $x < 0$: $\frac{|x|}{x} = -1$, so $f(x) = 3[x] + 5$.

**Step 2: Build an interval table for $[x]$ and $f(x)$ on $[-3/2, 2]$.**

| Subinterval | Sign of $x$ | $[x]$ | $f(x)$ |
| :--- | :--- | :--- | :--- |
| $[-3/2, -1)$ | $x < 0$ | $-2$ | $3(-2) + 5 = -1$ |
| $[-1, 0)$ | $x < 0$ | $-1$ | $3(-1) + 5 = 2$ |
| $(0, 1)$ | $x > 0$ | $0$ | $3(0) - 5 = -5$ |
| $[1, 2)$ | $x > 0$ | $1$ | $3(1) - 5 = -2$ |

**Step 3: Split the integral and evaluate each constant piece.**

$$
\int_{-3/2}^{2} f(x)\,dx = \int_{-3/2}^{-1} (-1)\,dx + \int_{-1}^{0} 2\,dx + \int_{0}^{1} (-5)\,dx + \int_{1}^{2} (-2)\,dx
$$

$$
= (-1)\left(-1 - \left(-\frac{3}{2}\right)\right) + 2(0 - (-1)) + (-5)(1 - 0) + (-2)(2 - 1)
$$

$$
= (-1)\left(\frac{1}{2}\right) + 2 - 5 - 2 = -\frac{1}{2} - 5 = -\frac{11}{2}
$$

### Example 8: Greatest Integer in Exponents and Bases

Evaluate $I = \int_{1}^{2} \left(x^{[x^2]} + [x^2]^x\right)\,dx$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** On $[1, 3]$, $x^2$ ranges from $1$ to $4$. Therefore $[x^2]$ jumps whenever $x^2$ hits an integer ($2, 3, 4$), i.e., at $x = \sqrt{2}$ and $x = \sqrt{3}$. Split $[1, 3]$ at these points.

**Step 1: Identify the subintervals where $[x^2]$ is constant.**

| Subinterval for $x$ | Range of $x^2$ | $[x^2]$ | Integrand $x^{[x^2]} + [x^2]^x$ |
| :--- | :--- | :--- | :--- |
| $[1, \sqrt{2})$ | $[1, 2)$ | $1$ | $x^1 + 1^x = x + 1$ |
| $[\sqrt{2}, \sqrt{3})$ | $[2, 3)$ | $2$ | $x^2 + 2^x$ |
| $[\sqrt{3}, 2)$ | $[3, 4)$ | $3$ | $x^3 + 3^x$ |

(At the single endpoint $x = 2$, $[x^2] = 4$, which does not affect the definite integral.)

**Step 2: Split the integral and find antiderivatives.**

$$
I = \int_{1}^{\sqrt{2}} (x + 1)\,dx + \int_{\sqrt{2}}^{\sqrt{3}} (x^2 + 2^x)\,dx + \int_{\sqrt{3}}^{2} (x^3 + 3^x)\,dx
$$

Recall $\int a^x\,dx = \frac{a^x}{\log a}$ (natural logarithm). Integrating each piece:

$$
I = \left[\frac{x^2}{2} + x\right]_{1}^{\sqrt{2}} + \left[\frac{x^3}{3} + \frac{2^x}{\log 2}\right]_{\sqrt{2}}^{\sqrt{3}} + \left[\frac{x^4}{4} + \frac{3^x}{\log 3}\right]_{\sqrt{3}}^{2}
$$

**Step 3: Evaluate at the limits and combine.**
- First piece: $\left(\frac{2}{2} + \sqrt{2}\right) - \left(\frac{1}{2} + 1\right) = 1 + \sqrt{2} - \frac{3}{2} = \sqrt{2} - \frac{1}{2}$.
- Second piece: $\frac{(\sqrt{3})^3 - (\sqrt{2})^3}{3} + \frac{2^{\sqrt{3}} - 2^{\sqrt{2}}}{\log 2} = \sqrt{3} - \frac{2\sqrt{2}}{3} + \frac{1}{\log 2}(2^{\sqrt{3}} - 2^{\sqrt{2}})$.
- Third piece: $\frac{2^4 - (\sqrt{3})^4}{4} + \frac{3^2 - 3^{\sqrt{3}}}{\log 3} = \frac{16 - 9}{4} + \frac{1}{\log 3}(9 - 3^{\sqrt{3}}) = \frac{7}{4} + \frac{1}{\log 3}(9 - 3^{\sqrt{3}})$.

Adding all three pieces together ($\frac{7}{4} - \frac{1}{2} = \frac{5}{4}$ and $\sqrt{2} - \frac{2\sqrt{2}}{3} = \frac{\sqrt{2}}{3}$):

$$
I = \frac{5}{4} + \sqrt{3} + \frac{\sqrt{2}}{3} + \frac{1}{\log 2}\left(2^{\sqrt{3}} - 2^{\sqrt{2}}\right) + \frac{1}{\log 3}\left(9 - 3^{\sqrt{3}}\right)
$$

### Example 9: Greatest Integer of an Inverse Trigonometric Function

Evaluate $I = \int_{-10}^{20} \left[\cot^{-1} x\right]\,dx$, where $[\cdot]$ is the greatest integer function.

**Idea / Strategy:** Find the range of $\cot^{-1} x$ to list all possible integer values of $[\cot^{-1} x]$. Since $\cot^{-1} x$ is strictly decreasing on $\mathbb{R}$, solve the inequalities $n \le \cot^{-1} x < n + 1$ to find the exact $x$-intervals, then check which split points lie inside $[-10, 20]$.

**Step 1: Determine the possible values of $[\cot^{-1} x]$.**
For all $x \in \mathbb{R}$, $\cot^{-1} x \in (0, \pi)$, where $\pi \approx 3.14159$. Thus $\left[\cot^{-1} x\right]$ can only take the integer values $0, 1, 2, 3$.

**Step 2: Find the $x$-intervals for each integer value.**
Because $\cot^{-1} x$ is strictly decreasing on $\mathbb{R}$ (and $\cot \theta$ is strictly decreasing on $(0, \pi)$):
- $[\cot^{-1} x] = 3 \iff 3 \le \cot^{-1} x < \pi \iff x \in (-\infty, \cot 3]$.
- $[\cot^{-1} x] = 2 \iff 2 \le \cot^{-1} x < 3 \iff x \in (\cot 3, \cot 2]$.
- $[\cot^{-1} x] = 1 \iff 1 \le \cot^{-1} x < 2 \iff x \in (\cot 2, \cot 1]$.
- $[\cot^{-1} x] = 0 \iff 0 < \cot^{-1} x < 1 \iff x \in (\cot 1, \infty)$.

**Step 3: Check that the split points lie inside $[-10, 20]$.**
In radians, $0 < 1 < 2 < 3 < \pi$, so $\cot 3 < \cot 2 < \cot 1$. Specifically, $\cot 3 \approx -7.02 > -10$ and $\cot 1 \approx 0.64 < 20$. All three split points lie inside $[-10, 20]$.

**Step 4: Split the integral and evaluate.**

$$
I = \int_{-10}^{\cot 3} 3\,dx + \int_{\cot 3}^{\cot 2} 2\,dx + \int_{\cot 2}^{\cot 1} 1\,dx + \int_{\cot 1}^{20} 0\,dx
$$

$$
= 3\big(\cot 3 - (-10)\big) + 2(\cot 2 - \cot 3) + 1(\cot 1 - \cot 2) + 0
$$

$$
= 3\cot 3 + 30 + 2\cot 2 - 2\cot 3 + \cot 1 - \cot 2
$$

$$
= 30 + \cot 1 + \cot 2 + \cot 3
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Property P-1 (Dummy Variable)** | $\int_{a}^{b} f(x)\,dx = \int_{a}^{b} f(t)\,dt$ | $f$ integrable on $[a, b]$ |
| **Property P-2 (Reversing Limits)** | $\int_{a}^{b} f(x)\,dx = -\int_{b}^{a} f(x)\,dx$ | $f$ integrable on $[a, b]$ |
| **Zero-Width Integral** | $\int_{a}^{a} f(x)\,dx = 0$ | $f$ defined at $x = a$ |
| **Property P-3 (Splitting Intervals)** | $\int_{a}^{b} f(x)\,dx = \int_{a}^{c} f(x)\,dx + \int_{c}^{b} f(x)\,dx$ | $f$ integrable on interval containing $a, b, c$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to update limits during substitution:**
   - **Wrong:** Substituting $x^2 = t$ in $\int_{1}^{4} \dots\,dx$ and keeping the limits $1$ to $4$.
   - **Right:** Always transform the limits using the substitution equation ($t = 1^2 = 1$ and $t = 4^2 = 16$).

2. **Splitting $[x^2]$ at $x = 1, 2$ instead of where $x^2$ is an integer:**
   - **Wrong:** Splitting $\int_{1}^{2} x^{[x^2]}\,dx$ only at integer values of $x$.
   - **Right:** Split where the *argument* of the greatest integer function hits an integer for $[x^2]$ on $[1, 3]$, that happens at $x^2 = 2, 3$, i.e., $x = \sqrt{2}, \sqrt{3}$.

3. **Reversing inequalities carelessly for decreasing functions like $\cot^{-1} x$:**
   - **Wrong:** Writing $2 \le \cot^{-1} x < 3 \implies \cot 2 \le x < \cot 3$.
   - **Right:** Since $\cot \theta$ is *decreasing* on $(0, \pi)$, applying $\cot$ flips the inequalities: $\cot 3 < x \le \cot 2$.

4. **Thinking a single-point jump changes the integral:**
   - **Wrong:** Worrying about $f(0) = 2$ in Example 7 or endpoint values like $x = 3$ in Example 4.
   - **Right:** Changing the value of a function at finitely many isolated points does not change the definite integral, because a single vertical line has zero width.

---

## Quick Check (Try It Yourself)

### Question 1
If $\int_{1}^{5} f(x)\,dx = 8$, what is the value of $\int_{5}^{1} f(t)\,dt$?

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $-8$

By Property P-1 (dummy variable) and Property P-2 (reversing limits):

$$
\int_{5}^{1} f(t)\,dt = \int_{5}^{1} f(x)\,dx = -\int_{1}^{5} f(x)\,dx = -8
$$

</details>

### Question 2
Evaluate $\int_{0}^{3} f(x)\,dx$ where $f(x) = \begin{cases} x^2, & 0 < x < 2 \\ 3x - 4, & 2 \le x < 3 \end{cases}$.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $\frac{37}{6}$

Split the integral at $x = 2$ using Property P-3:

$$
\int_{0}^{3} f(x)\,dx = \int_{0}^{2} x^2\,dx + \int_{2}^{3} (3x - 4)\,dx = \left[\frac{x^3}{3}\right]_{0}^{2} + \left[\frac{3x^2}{2} - 4x\right]_{2}^{3}
$$

$$
= \frac{8}{3} + \left(\frac{27}{2} - 12\right) - (6 - 8) = \frac{8}{3} + \frac{3}{2} + 2 = \frac{16 + 9 + 12}{6} = \frac{37}{6}
$$

</details>

### Question 3
Evaluate $\int_{-1}^{2} x[x]\,dx$, where $[\cdot]$ denotes the greatest integer function.

<details>
<summary>Show Answer & Explanation</summary>

**Answer:** $2$

Split $[-1, 2]$ at the integer points $x = 0$ and $x = 1$:
- On $[-1, 0)$, $[x] = -1$.
- On $[0, 1)$, $[x] = 0$.
- On $[1, 2)$, $[x] = 1$.

$$\int_{-1}^{2} x[x]\,dx = \int_{-1}^{0} x(-1)\,dx + \int_{0}^{1} 0\,dx + \int_{1}^{2} x(1)\,dx$$

$$= -\left[\frac{x^2}{2}\right]_{-1}^{0} + 0 + \left[\frac{x^2}{2}\right]_{1}^{2} = -\left(0 - \frac{1}{2}\right) + \left(\frac{4}{2} - \frac{1}{2}\right) = \frac{1}{2} + \frac{3}{2} = 2$$

</details>

