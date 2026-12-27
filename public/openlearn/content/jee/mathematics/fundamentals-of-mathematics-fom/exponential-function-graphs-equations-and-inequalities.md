## Introduction

Exponential functions model any quantity that grows or shrinks by a constant percentage over equal steps from compound interest and radioactive decay to population growth. In JEE Mathematics, exponential equations and inequalities appear both as standalone problems and hidden inside logarithmic, trigonometric, and calculus questions.

To get the most out of this lesson, you should be comfortable with:
- Basic laws of exponents ($a^m \cdot a^n = a^{m+n}$, $a^{-m} = \frac{1}{a^m}$, $(a^m)^n = a^{mn}$)
- The definition of a logarithm ($\log_a N = x \iff a^x = N$ for $a > 0, a \neq 1, N > 0$) and the change-of-base formula
- Solving quadratic equations and rational inequalities (wavy curve / sign-chart method)

---

## Graph, Domain, and Range of $y = a^x$

An **exponential function** is defined as $y = a^x$, where the base $a$ satisfies $a > 0$ and $a \neq 1$. (We exclude $a = 1$ because $1^x = 1$ is just a constant horizontal line, and we exclude $a \le 0$ because fractional powers like $(-2)^{1/2}$ are not real numbers.)

![Graph of the exponential function y = e^x passing through (0, 1) and (1, e)](assets/exp-graph.webp)
*Figure: Graph of y = e^x (a > 1), showing strict increase, domain R, range (0, infinity), and the y-intercept at (0, 1).*

**Intuition:**
- Regardless of the base $a$, substituting $x = 0$ gives $y = a^0 = 1$. Therefore, **every exponential curve $y = a^x$ passes through $(0, 1)$**.
- Raising a positive number $a$ to any real power $x$ always produces a **strictly positive** result. It can get arbitrarily close to $0$, or arbitrarily large, but it can never reach $0$ or become negative.
- Thus, for all $a > 0, a \neq 1$:
  - **Domain:** $x \in \mathbb{R}$ (all real numbers)
  - **Range:** $y \in (0, \infty)$

The shape of the graph splits into two opposite behaviors depending on whether the base $a$ is greater than $1$ or between $0$ and $1$:

| Property | Case 1: $a > 1$ (e.g., $y = 2^x, e^x$) | Case 2: $0 < a < 1$ (e.g., $y = (1/2)^x$) |
| :--- | :--- | :--- |
| **Monotonicity** | Strictly **increasing** | Strictly **decreasing** |
| **Key point** | Passes through $(0, 1)$ | Passes through $(0, 1)$ |
| **Behavior as $x \to +\infty$** | $a^x \to +\infty$ | $a^x \to 0^+$ |
| **Behavior as $x \to -\infty$** | $a^x \to 0^+$ | $a^x \to +\infty$ |
| **Comparing $a^{x_1}$ and $a^{x_2}$** | $x_1 < x_2 \iff a^{x_1} < a^{x_2}$ | $x_1 < x_2 \iff a^{x_1} > a^{x_2}$ |

Because $y = a^x$ is strictly monotonic in both cases, it is a **one-to-one** function:

$$
a^u = a^v \iff u = v \quad (a > 0, a \neq 1)
$$

### Example 1: Using Monotonicity to Compare Exponential Values

Compare $\left(\frac{3}{4}\right)^{-2}$ and $\left(\frac{3}{4}\right)^{3}$, and also compare $2^{\sqrt{5}}$ and $2^{2}$.

**Idea / Strategy:** Identify whether the base $a$ satisfies $a > 1$ (order preserved) or $0 < a < 1$ (order reversed), then compare the exponents.

**Step 1:** For $\left(\frac{3}{4}\right)^{-2}$ and $\left(\frac{3}{4}\right)^{3}$, the base is $a = \frac{3}{4}$, which satisfies $0 < a < 1$.
Since $-2 < 3$ and the function $y = \left(\frac{3}{4}\right)^x$ is strictly decreasing, the inequality reverses:

$$
\left(\frac{3}{4}\right)^{-2} > \left(\frac{3}{4}\right)^{3}
$$

**Step 2:** For $2^{\sqrt{5}}$ and $2^2$, the base is $a = 2 > 1$.
Since $\sqrt{5} > \sqrt{4} = 2$ and $y = 2^x$ is strictly increasing, the inequality is preserved:

$$
2^{\sqrt{5}} > 2^2
$$

---

## Solving Exponential Equations

To solve an exponential equation, we typically either:
1. Reduce both sides to the **same base** and equate exponents using $a^u = a^v \iff u = v$, **or**
2. **Take logarithms** on both sides when different prime bases cannot be merged into one.

A classic JEE trap occurs when an equation has products of different bases, such as $3^{f(x)} \cdot 2^{g(x)} = 3^p \cdot 2^q$. Setting $f(x) = p$ and $g(x) = q$ can find *a* root, but it **loses other roots** because $3^p \cdot 2^q$ can equal $3^r \cdot 2^s$ even when $p \neq r$ and $q \neq s$ (for example, $3^1 \cdot 2^1 = 3^2 \cdot 2^{\log_2(2/3)}$).

### Example 2: Solving an Equation with Mixed Bases (Avoiding Root Loss)

Solve the equation:

$$
3^x \cdot 8^{\frac{x}{x+2}} = 6
$$

**Idea / Strategy:** Note the domain restriction $x \neq -2$ first. Instead of guessing by equating exponents of $3$ and $2$ (which only gives $x = 1$ and misses the second root), take $\log_{10}$ on both sides to convert the equation into a quadratic, then use Vieta's theorem.

**Step 1: Check the domain.**
The exponent $\frac{x}{x+2}$ is defined if and only if $x + 2 \neq 0$, so $x \neq -2$.

**Step 2: Rewrite and see why equating exponents is incomplete.**
Rewriting $8 = 2^3$ and $6 = 3^1 \cdot 2^1$:

$$
3^x \cdot 2^{\frac{3x}{x+2}} = 3^1 \cdot 2^1
$$

By inspection, setting $x = 1$ and $\frac{3x}{x+2} = 1$ gives $x_1 = 1$, which indeed satisfies the equation. However, equating exponents is only sufficient, not necessary other combinations of exponents can produce the same product $6$.

**Step 3: Take $\log_{10}$ on both sides.**
Since both sides are strictly positive:

$$
\log_{10}\left(3^x \cdot 2^{\frac{3x}{x+2}}\right) = \log_{10} 6
$$

$$
x \log_{10} 3 + \frac{3x}{x+2} \log_{10} 2 = \log_{10} 6
$$

**Step 4: Clear the denominator and form a quadratic.**
Multiply both sides by $(x+2)$ (valid since $x \neq -2$):

$$
x(x+2)\log_{10} 3 + 3x\log_{10} 2 = (x+2)\log_{10} 6
$$

$$
x^2 \log_{10} 3 + x\left(3\log_{10} 2 + 2\log_{10} 3 - \log_{10} 6\right) - 2\log_{10} 6 = 0
$$

**Step 5: Apply Vieta's theorem to find the second root.**
We already know $x_1 = 1$ is a root of this quadratic. By Vieta's product-of-roots formula:

$$
x_1 x_2 = \frac{-2\log_{10} 6}{\log_{10} 3}
$$

Since $x_1 = 1$ and $\frac{\log_{10} 6}{\log_{10} 3} = \log_3 6$ by the change-of-base formula:

$$
x_2 = -2\log_3 6
$$

**Step 6: Verify against the domain.**
Since $\log_3 6 > \log_3 3 = 1$, we have $x_2 = -2\log_3 6 < -2$, so $x_2 \neq -2$. Both roots are valid.

**Answer:** $x_1 = 1$ and $x_2 = -2\log_3 6$.

### Example 3: Solving a Coupled Exponential System

Solve the system of equations:

$$
2^{y-x}(x+y) = 1
$$

$$
(x+y)^{x-y} = 2
$$

**Idea / Strategy:** Express $(x+y)$ in terms of $2^{x-y}$ from the first equation, substitute into the second equation to collapse the system into a single equation in $(x-y)$, and check the domain condition $x+y > 0$.

**Step 1: Identify the domain.**
Because $(x+y)$ is the base of an exponential expression in the second equation (and $2^{y-x} > 0$ in the first), we require:

$$
x + y > 0
$$

**Step 2: Isolate $(x+y)$ from the first equation.**

$$
x + y = \frac{1}{2^{y-x}} = 2^{x-y}
$$

**Step 3: Substitute into the second equation.**

$$
\left(2^{x-y}\right)^{x-y} = 2^1
$$

$$
2^{(x-y)^2} = 2^1
$$

Since the base $2 > 0$ and $2 \neq 1$, equate the exponents:

$$
(x-y)^2 = 1 \implies x - y = 1 \quad \text{or} \quad x - y = -1
$$

**Step 4: Solve each resulting linear system.**

- **Case 1:** $x - y = 1$. Then $x + y = 2^1 = 2$.
  Adding the two equations gives $2x = 3 \implies x = \frac{3}{2}$, and $y = 2 - \frac{3}{2} = \frac{1}{2}$.
  Domain check: $x + y = 2 > 0$. Valid.

- **Case 2:** $x - y = -1$. Then $x + y = 2^{-1} = \frac{1}{2}$.
  Adding the two equations gives $2x = -\frac{1}{2} \implies x = -\frac{1}{4}$, and $y = \frac{1}{2} - \left(-\frac{1}{4}\right) = \frac{3}{4}$.
  Domain check: $x + y = \frac{1}{2} > 0$. Valid.

**Answer:** $(x, y) = \left(\frac{3}{2}, \frac{1}{2}\right)$ and $\left(-\frac{1}{4}, \frac{3}{4}\right)$.

---

## Solving Exponential Inequalities

Because $y = a^x$ is strictly increasing for $a > 1$ and strictly decreasing for $0 < a < 1$, the inequality rule for $b > 0$ is:

$$
a^{f(x)} > b \implies \begin{cases} f(x) > \log_a b & \text{when } a > 1 \quad (\text{sign preserved}) \\ f(x) < \log_a b & \text{when } 0 < a < 1 \quad (\text{sign reversed}) \end{cases}
$$

More generally, when comparing two powers with the **same base** $a$:

$$
a^{f(x)} > a^{g(x)} \implies \begin{cases} f(x) > g(x) & \text{when } a > 1 \\ f(x) < g(x) & \text{when } 0 < a < 1 \end{cases}
$$

Notice also: if $b \le 0$, then $a^{f(x)} > b$ is automatically true for every $x$ in the domain of $f(x)$, because $a^{f(x)} > 0$ always.

### Example 4: Exponential Inequality with a Rational Exponent

Solve for $x$:

$$
2^{x+2} > \left(\frac{1}{4}\right)^{\frac{1}{x}}
$$

**Idea / Strategy:** Note $x \neq 0$, rewrite $\frac{1}{4}$ as $2^{-2}$, drop the base $2 > 1$ while keeping the inequality sign, and solve the resulting rational inequality without cross-multiplying by $x$.

**Step 1: Domain check.**
The exponent $\frac{1}{x}$ requires $x \neq 0$.

**Step 2: Convert both sides to base $2$.**

$$
2^{x+2} > \left(2^{-2}\right)^{\frac{1}{x}} = 2^{-\frac{2}{x}}
$$

**Step 3: Compare exponents.**
Since the base $2 > 1$, the inequality sign is retained:

$$
x + 2 > -\frac{2}{x}
$$

**Step 4: Solve the rational inequality.**
Bring all terms to one side (never multiply both sides by $x$, since the sign of $x$ is unknown):

$$
x + 2 + \frac{2}{x} > 0
$$

$$
\frac{x^2 + 2x + 2}{x} > 0
$$

Complete the square in the numerator:

$$
x^2 + 2x + 2 = (x + 1)^2 + 1
$$

Since $(x+1)^2 \ge 0$, the numerator $(x+1)^2 + 1 \ge 1 > 0$ for all $x \in \mathbb{R}$. Therefore, the sign of the fraction depends entirely on the denominator $x$:

$$
\frac{(x+1)^2 + 1}{x} > 0 \iff x > 0
$$

**Answer:** $x \in (0, \infty)$.

### Example 5: Fractional Base and Radical-Exponential Inequality

Solve for $x$:

$$
(1.25)^{1-x} < (0.64)^{2(1+\sqrt{x})}
$$

**Idea / Strategy:** Convert the decimals $1.25$ and $0.64$ into fractions with a common base $\frac{4}{5}$, reverse the inequality sign because $0 < \frac{4}{5} < 1$, and solve the resulting radical inequality while enforcing the positivity condition before squaring.

**Step 1: Domain check.**
The term $\sqrt{x}$ requires $x \ge 0$.

**Step 2: Rewrite decimals as powers of $\frac{4}{5}$.**
Note that $1.25 = \frac{5}{4} = \left(\frac{4}{5}\right)^{-1}$ and $0.64 = \frac{64}{100} = \frac{16}{25} = \left(\frac{4}{5}\right)^2$.
Substituting these into the inequality:

$$
\left(\frac{5}{4}\right)^{1-x} < \left(\frac{16}{25}\right)^{2(1+\sqrt{x})}
$$

$$
\left(\frac{4}{5}\right)^{x-1} < \left(\frac{4}{5}\right)^{4(1+\sqrt{x})}
$$

**Step 3: Reverse the inequality sign.**
Since the base satisfies $0 < \frac{4}{5} < 1$, the inequality reverses when we compare exponents:

$$
x - 1 > 4(1 + \sqrt{x})
$$

$$
x - 5 > 4\sqrt{x}
$$

$$
\frac{x - 5}{4} > \sqrt{x}
$$

**Step 4: Enforce the sign condition before squaring.**
Since $\sqrt{x} \ge 0$, the left-hand side $\frac{x-5}{4}$ must be strictly positive:

$$
\frac{x - 5}{4} > 0 \implies x > 5 \quad \text{--- (i)}
$$

**Step 5: Square both sides (valid since both sides are non-negative for $x > 5$).**

$$
\frac{(x - 5)^2}{16} > x
$$

$$
\frac{(x - 5)^2}{16} - x > 0
$$

$$
x^2 - 10x + 25 - 16x > 0
$$

$$
x^2 - 26x + 25 > 0
$$

$$
(x - 25)(x - 1) > 0
$$

By the wavy curve method, this holds for:

$$
x \in (-\infty, 1) \cup (25, \infty) \quad \text{--- (ii)}
$$

**Step 6: Intersect conditions (i), (ii), and the domain $x \ge 0$.**

$$
\{x > 5\} \cap \big((-\infty, 1) \cup (25, \infty)\big) \cap \{x \ge 0\} = (25, \infty)
$$

**Answer:** $x \in (25, \infty)$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| **Exponential Function** | $y = a^x$, passes through $(0, 1)$ | $a > 0, a \neq 1$; Domain $\mathbb{R}$, Range $(0, \infty)$ |
| **One-to-One Property** | $a^u = a^v \iff u = v$ | $a > 0, a \neq 1$ |
| **Inequality ($a > 1$)** | $a^{f(x)} > b \iff f(x) > \log_a b$ | $a > 1, b > 0$ (sign preserved) |
| **Inequality ($0 < a < 1$)** | $a^{f(x)} > b \iff f(x) < \log_a b$ | $0 < a < 1, b > 0$ (sign reversed) |
| **Trivial Inequality** | $a^{f(x)} > b$ holds for all $x$ in domain of $f$ | $a > 0, a \neq 1$ and $b \le 0$ |

---

## Common Mistakes and JEE Traps

1. **Equating exponents across mixed bases loses roots.**
   - **Wrong:** From $3^x \cdot 2^{\frac{3x}{x+2}} = 3^1 \cdot 2^1$, concluding $x = 1$ is the only solution.
   - **Right:** Take $\log$ on both sides to form a full algebraic equation; $x = 1$ is one root, and Vieta's theorem reveals the second root $x_2 = -2\log_3 6$.

2. **Forgetting to flip the inequality when $0 < a < 1$.**
   - **Wrong:** $(0.8)^{x-1} < (0.8)^3 \implies x - 1 < 3$.
   - **Right:** Since $0 < 0.8 < 1$, the function is decreasing, so $x - 1 > 3 \implies x > 4$.

3. **Squaring a radical inequality without checking signs.**
   - **Wrong:** From $\frac{x-5}{4} > \sqrt{x}$, immediately squaring to get $(x-5)^2 > 16x$ and keeping $x \in [0, 1) \cup (25, \infty)$.
   - **Right:** Since $\sqrt{x} \ge 0$, you must first enforce $\frac{x-5}{4} > 0 \implies x > 5$, which eliminates $[0, 1)$ and leaves only $(25, \infty)$.

4. **Cross-multiplying by a variable in an inequality.**
   - **Wrong:** From $x + 2 > -\frac{2}{x}$, multiplying by $x$ to write $x^2 + 2x > -2$.
   - **Right:** Move everything to one side to get $\frac{x^2 + 2x + 2}{x} > 0$, then analyze the sign of numerator and denominator.

---

## Quick Check (Try It Yourself)

1. Solve for $x$: $\left(\frac{1}{3}\right)^{x^2 - 2x} \ge \frac{1}{27}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $\frac{1}{27} = \left(\frac{1}{3}\right)^3$. Since the base $\frac{1}{3}$ satisfies $0 < \frac{1}{3} < 1$, the inequality sign reverses:

$$x^2 - 2x \le 3 \implies x^2 - 2x - 3 \le 0 \implies (x - 3)(x + 1) \le 0$$

Thus, $x \in [-1, 3]$.

</details>

2. Solve for $x$: $5^{x+1} > \left(\frac{1}{25}\right)^{\frac{1}{x}}$.

<details>
<summary>Show Answer & Explanation</summary>

Domain: $x \neq 0$. Rewrite $\left(\frac{1}{25}\right)^{\frac{1}{x}} = 5^{-\frac{2}{x}}$. Since base $5 > 1$, the inequality sign is preserved:

$$x + 1 > -\frac{2}{x} \implies \frac{x^2 + x + 2}{x} > 0$$

Since $x^2 + x + 2 = \left(x + \frac{1}{2}\right)^2 + \frac{7}{4} > 0$ for all $x \in \mathbb{R}$, the fraction is positive if and only if $x > 0$. Thus, $x \in (0, \infty)$.

</details>

3. Find all real roots of $2^x \cdot 9^{\frac{x}{x+1}} = 6$.

<details>
<summary>Show Answer & Explanation</summary>

Domain: $x \neq -1$. By inspection, $x_1 = 1$ satisfies $2^1 \cdot 9^{1/2} = 2 \cdot 3 = 6$. Taking $\log_{10}$ on both sides:

$$x\log_{10} 2 + \frac{2x}{x+1}\log_{10} 3 = \log_{10} 6$$

Multiplying by $(x+1)$:

$$x^2 \log_{10} 2 + x(\log_{10} 2 + 2\log_{10} 3 - \log_{10} 6) - \log_{10} 6 = 0$$

By Vieta's theorem, $x_1 x_2 = \frac{-\log_{10} 6}{\log_{10} 2} = -\log_2 6$. Since $x_1 = 1$, we get $x_2 = -\log_2 6$ (which is not $-1$).

Thus, the roots are $x = 1$ and $x = -\log_2 6$.

</details>

