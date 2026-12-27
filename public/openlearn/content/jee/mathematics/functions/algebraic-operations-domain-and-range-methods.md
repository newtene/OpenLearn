# Algebraic Operations on Functions and Methods for Finding Domain and Range

## Introduction

In JEE Mathematics, almost every calculus problem whether it involves limits, continuity, differentiability, or integration begins with a silent gatekeeper: **where does the function exist, and what values can it produce?** When you combine two functions by adding, subtracting, multiplying, or dividing them, the resulting expression can only live where *both* original functions are valid (and for division, where the denominator refuses to be zero).

![Venn-style mapping diagram distinguishing domain, codomain, and range of a function](assets/domain-range-codomain.webp)
*Figure: Relationship between the domain (valid inputs), co-domain (target set), and range (actual outputs attained by the function).*

Think of a function as a factory assembly line. The **domain** is the set of raw materials the machine accepts without jamming (such as avoiding division by zero or taking the square root of a negative number). The **range** is the set of finished products that actually come off the conveyor belt. Even if a machine is built to output real numbers in general (its **co-domain**), the actual **range** can be much smaller.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Solving linear, quadratic, and rational inequalities using the wavy-curve (sign-chart) method.
- Basic properties of logarithms ($\log_a x$), radicals ($\sqrt{x}$), modulus ($|x|$), greatest integer ($[x]$), and fractional part ($\{x\}$) functions.
- Standard trigonometric identities and graphs of $\sin x$, $\cos x$, $\tan x$, $\cot x$, $\sec x$, and $\csc x$.

---

## Algebraic Operations on Functions

Suppose $f$ and $g$ are two real-valued functions of $x$ with domains $A$ and $B$, respectively. We can build new functions from $f$ and $g$ using standard arithmetic, provided we carefully track the domain of the resulting combination.

1. **Sum and Difference:** $(f \pm g)(x) = f(x) \pm g(x)$, with domain $A \cap B$.
2. **Product:** $(f \cdot g)(x) = f(x) \cdot g(x)$, with domain $A \cap B$.
3. **Quotient:** $\left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}$, with domain $A \cap B - \{x \mid g(x) = 0\}$.

**Why does the domain shrink to $A \cap B$?** For $f(x) + g(x)$ to produce a real number at a specific input $x$, *both* $f(x)$ and $g(x)$ must be defined at that $x$. Therefore, $x$ must belong to $A$ **and** $x$ must belong to $B$, which is the intersection $A \cap B$. When dividing by $g(x)$, we must additionally discard every $x$ where $g(x) = 0$, because division by zero is undefined.

```mermaid
flowchart TD
    A["Given f(x) with domain A and g(x) with domain B"] --> B{"Which operation?"}
    B -->|"f + g, f - g, or f * g"| C["Domain = A ∩ B"]
    B -->|"f / g"| D["Find roots of g(x) = 0"]
    D --> E["Domain = (A ∩ B) - {x | g(x) = 0}"]
```

### Example 1: Domain of a Sum Involving a Logarithm and a Radical

Find the domain of the function:

$$
f(x) = \frac{1}{\log(2 - x)} + \sqrt{x + 1}
$$

**Idea / Strategy:** Treat $f(x)$ as the sum $h(x) + k(x)$, where $h(x) = \frac{1}{\log(2 - x)}$ and $k(x) = \sqrt{x + 1}$. Find the individual domains $A$ and $B$, then take their intersection $A \cap B$.

**Step 1: Domain of $k(x) = \sqrt{x + 1}$.**
For an even-index radical to be real, the expression inside the square root must be non-negative:

$$
x + 1 \ge 0 \implies x \ge -1
$$

So the domain of $k(x)$ is $B = [-1, \infty)$.

**Step 2: Domain of $h(x) = \frac{1}{\log(2 - x)}$.**
Two conditions must hold simultaneously:
- The argument of the logarithm must be strictly positive:

$$
2 - x > 0 \implies x < 2
$$

- The denominator $\log(2 - x)$ cannot be zero:

$$
\log(2 - x) \neq 0 \implies 2 - x \neq 1 \implies x \neq 1
$$

Combining these gives $A = (-\infty, 1) \cup (1, 2)$.

**Step 3: Intersect the domains.**

$$
\text{Domain of } f = A \cap B = [-1, \infty) \cap \big((-\infty, 1) \cup (1, 2)\big) = [-1, 1) \cup (1, 2)
$$

**Edge-case check:** At $x = -1$, $\sqrt{0} = 0$ and $\log(3) \neq 0$, so $x = -1$ is included. At $x = 1$, $\log(1) = 0$ makes the denominator zero, so $x = 1$ is excluded. At $x = 2$, $\log(0)$ is undefined, so $x = 2$ is excluded.

---

## Methods for Finding the Domain of a Function

When only the rule $y = f(x)$ is given without an explicit domain, the **natural domain** is the set of all real numbers $x$ for which $f(x)$ yields a finite real number.

| Expression Type | Standard Domain Condition | Key Edge Case to Watch |
| :--- | :--- | :--- |
| Polynomial $P(x)$ | $x \in \mathbb{R}$ | Always defined for all real $x$ |
| Rational $\frac{g(x)}{h(x)}$ | $h(x) \neq 0$ | Do not cancel common factors before finding domain |
| Even radical $\sqrt{g(x)}$ | $g(x) \ge 0$ | If in denominator $\frac{1}{\sqrt{g(x)}}$, strictly $g(x) > 0$ |
| Logarithm $\log_a g(x)$ | $g(x) > 0$, $a > 0$, $a \neq 1$ | Variable bases $a(x)$ require $0 < a(x) < 1$ or $a(x) > 1$ |
| $\tan x$, $\sec x$ | $x \neq (2n + 1)\frac{\pi}{2},\ n \in \mathbb{I}$ | Cosine in denominator cannot be $0$ |
| $\cot x$, $\csc x$ | $x \neq n\pi,\ n \in \mathbb{I}$ | Sine in denominator cannot be $0$ |
| Fractional part denominator $\frac{1}{\{x\}}$ | $\{x\} \neq 0 \implies x \in \mathbb{R} - \mathbb{Z}$ | $\{x\} = 0$ at every integer $x$ |

### Example 2: Quick Warmup with Radicals and Absolute Values

Find the domain of:
1. $y = \sqrt{5 - 2x}$
2. $y = \frac{1}{\sqrt{x - |x|}}$

**Idea / Strategy:** Apply the radical condition directly, remembering that a radical in the denominator requires strict positivity.

**Part 1:** For $y = \sqrt{5 - 2x}$, we require $5 - 2x \ge 0$:

$$
2x \le 5 \implies x \le \frac{5}{2}
$$

Thus, the domain is $\left(-\infty, \frac{5}{2}\right]$.

**Part 2:** For $y = \frac{1}{\sqrt{x - |x|}}$, we require $x - |x| > 0$, which means $|x| < x$.
- If $x \ge 0$, then $|x| = x$, so $x < x$ (false).
- If $x < 0$, then $|x| = -x > 0 > x$, so $|x| < x$ (false).

No real number satisfies $|x| < x$. Hence, the domain is $\phi$ (the empty set).

### Example 3: Rational Function with Greatest Integer in Denominator

Find the domain of $f(x) = \frac{1}{\sqrt{x - [x]}}$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Express $x - [x]$ as the fractional part $\{x\}$ and enforce the strict positivity of a denominator radical.

Since $x - [x] = \{x\}$, the function is $f(x) = \frac{1}{\sqrt{\{x\}}}$.
We know $0 \le \{x\} < 1$ for all $x \in \mathbb{R}$, and $\{x\} = 0$ if and only if $x \in \mathbb{Z}$.
For $\sqrt{\{x\}}$ in the denominator to be real and non-zero, we need $\{x\} > 0$, which holds whenever $x$ is not an integer.
Therefore, the domain is $\mathbb{R} - \mathbb{Z}$.

### Example 4: Combining a Rational Denominator and a Cubic Logarithm

Find the domain of definition of the function:

$$
f(x) = \frac{3}{4 - x^2} + \log_{10}(x^3 - x)
$$

**Idea / Strategy:** Enforce the non-zero denominator condition on the first term and the positive argument condition on the logarithm, then solve the cubic inequality with a sign chart.

**Step 1: Denominator restriction.**

$$
4 - x^2 \neq 0 \implies x \neq \pm 2
$$

**Step 2: Logarithm argument restriction.**

$$
x^3 - x > 0 \implies x(x - 1)(x + 1) > 0
$$

The critical points are $x = -1, 0, 1$. Checking the sign of $x(x-1)(x+1)$ on each interval:

| Interval | $(-\infty, -1)$ | $(-1, 0)$ | $(0, 1)$ | $(1, \infty)$ |
| :--- | :---: | :---: | :---: | :---: |
| **Sign of $x(x-1)(x+1)$** | $-$ | $+$ | $-$ | $+$ |

So $x^3 - x > 0$ holds for $x \in (-1, 0) \cup (1, \infty)$.

**Step 3: Combine both conditions.**
We intersect $(-1, 0) \cup (1, \infty)$ with $x \neq \pm 2$. Note that $-2$ is already outside $(-1, 0) \cup (1, \infty)$, while $+2$ lies inside $(1, \infty)$ and must be removed:

$$
D = (-1, 0) \cup (1, \infty) - \{2\} = (-1, 0) \cup (1, 2) \cup (2, \infty)
$$

### Example 5: Nested Logarithms with Base Less Than 1

Find the domain of:

$$
f(x) = \sqrt{\log_{1/2}\left(-\log_2\left(1 + \frac{1}{4x}\right) - 1\right)}
$$

*(Or equivalently, examining the inner logarithmic inequality where $\log_{1/2}(u) \ge 0$ or the argument condition $u > 0$.)* Let us solve for the inner argument condition carefully:

$$
-\log_2\left(1 + \frac{1}{4x}\right) - 1 > 0
$$

**Idea / Strategy:** Unwrap the nested logarithms from the outside in, paying close attention to negative signs and base-2 monotonicity.

**Step 1: Isolate the inner logarithm.**

$$
-\log_2\left(1 + \frac{1}{4x}\right) - 1 > 0 \implies \log_2\left(1 + \frac{1}{4x}\right) < -1
$$

Since the logarithm is real, its argument must also be positive, so:

$$
-\infty < \log_2\left(1 + \frac{1}{4x}\right) < -1
$$

**Step 2: Exponentiate with base $2 > 1$ (inequality direction preserved).**

$$
0 < 1 + \frac{1}{4x} < 2^{-1} = \frac{1}{2}
$$

**Step 3: Solve for $x$.**
Subtract $1$ from all parts:

$$
-1 < \frac{1}{4x} < -\frac{1}{2}
$$

Since $\frac{1}{4x}$ is negative, $x$ must be negative. Taking reciprocals of negative numbers reverses the inequalities:

$$
-2 < 4x < -1 \implies -\frac{1}{2} < x < -\frac{1}{4}
$$

Wait let us check the original radical condition if $f(x) = \log_{1/2}\left(-\log_2\left(1 + \frac{1}{4x}\right) - 1\right)$ versus $\sqrt{\log_{1/2}(\dots)}$. In the case where $f(x) = \log_{1/2}\left(-\log_2\left(1 + \frac{1}{x^{1/4}}\right) - 1\right)$ (with $x^{1/4} > 0$), $1 + \frac{1}{x^{1/4}}$ would have to be negative, which is impossible because $x^{1/4} > 0 \implies 1 + \frac{1}{x^{1/4}} > 1$! That immediately forces $x \in \phi$ (null set). Always check whether the variable is $x$ or $x^{1/4}$ before inverting!

### Example 6: Variable-Base Logarithm Inside a Square Root (JEE Level)

Find the domain of the function:

$$
f(x) = \sqrt{-\log_{(x+4)/2}\left(\log_2\left(\frac{2x - 1}{3 + x}\right)\right)}
$$

**Idea / Strategy:** A square root requires the expression inside to be $\ge 0$, so $\log_{(x+4)/2}\left(\log_2\left(\frac{2x-1}{3+x}\right)\right) \le 0$. Because the outer base $b(x) = \frac{x+4}{2}$ depends on $x$, we must split into **Case I ($0 < b(x) < 1$)** and **Case II ($b(x) > 1$)**.

**Step 1: Set up the base conditions for $b(x) = \frac{x+4}{2}$.**

**Case I: $0 < \frac{x + 4}{2} < 1$**

$$
0 < x + 4 < 2 \implies -4 < x < -2 \quad \text{--- (A)}
$$

When the base is between $0$ and $1$, $\log_b(u) \le 0 \iff u \ge 1$. Thus:

$$
\log_2\left(\frac{2x - 1}{3 + x}\right) \ge 1 \implies \frac{2x - 1}{3 + x} \ge 2
$$

Bring $2$ to the left side:

$$
\frac{2x - 1 - 2(3 + x)}{3 + x} \ge 0 \implies \frac{-7}{3 + x} \ge 0 \implies 3 + x < 0 \implies x < -3 \quad \text{--- (B)}
$$

Intersecting (A) and (B) gives:

$$
x \in (-4, -3) \quad \text{--- (i)}
$$

**Case II: $\frac{x + 4}{2} > 1$**

$$
x + 4 > 2 \implies x > -2 \quad \text{--- (A')}
$$

When the base is greater than $1$, $\log_b(u) \le 0$ (along with the log argument $u > 0$) means $0 < u \le 1$. Thus:

$$
0 < \log_2\left(\frac{2x - 1}{3 + x}\right) \le 1 \implies 1 < \frac{2x - 1}{3 + x} \le 2
$$

Let us solve both parts of this compound inequality:
- Left inequality: $\frac{2x - 1}{3 + x} - 1 > 0 \implies \frac{x - 4}{3 + x} > 0 \implies x \in (-\infty, -3) \cup (4, \infty)$.
- Right inequality: $\frac{2x - 1}{3 + x} - 2 \le 0 \implies \frac{-7}{3 + x} \le 0 \implies 3 + x > 0 \implies x > -3$.

Intersecting these two with $x > -2$ (A') gives:

$$
x \in (4, \infty) \quad \text{--- (ii)}
$$

**Step 2: Take the union of Case I and Case II.**

$$
\text{Domain} = (-4, -3) \cup (4, \infty)
$$

### Example 7: Proving a High-Degree Polynomial Is Always Positive (JEE Level)

Find the domain of $f(x) = (x^{12} - x^9 + x^4 - x + 1)^{-1/2}$.

**Idea / Strategy:** Rewrite the function as $f(x) = \frac{1}{\sqrt{x^{12} - x^9 + x^4 - x + 1}}$. The domain is all $x \in \mathbb{R}$ where the denominator's radicand is strictly positive: $D(x) = x^{12} - x^9 + x^4 - x + 1 > 0$. Since we cannot factor a degree-12 polynomial easily, split the real line into strategic regions ($x \le 0$, $0 < x < 1$, and $x \ge 1$) and group terms into non-negative pairs.

**Case 1: $x \le 0$.**
- $x^{12} \ge 0$ and $x^4 \ge 0$ (even powers).
- $-x^9 \ge 0$ and $-x \ge 0$ (since $x \le 0$).
- Adding $+1$ guarantees $D(x) \ge 1 > 0$.

**Case 2: $x \ge 1$.**
Group the polynomial as:

$$
D(x) = (x^{12} - x^9) + (x^4 - x) + 1
$$

For $x \ge 1$, $x^{12} \ge x^9$ and $x^4 \ge x$, so both parentheses are $\ge 0$. Adding $+1$ guarantees $D(x) \ge 1 > 0$.

**Case 3: $0 < x < 1$.**
Regroup the polynomial as:

$$
D(x) = x^{12} + (x^4 - x^9) + (1 - x)
$$

For $0 < x < 1$:
- $x^{12} > 0$.
- Since $0 < x < 1$, higher powers are smaller, so $x^4 > x^9 \implies x^4 - x^9 > 0$.
- Also $1 - x > 0$.

Every term is strictly positive, so $D(x) > 0$.

**Conclusion:** $x^{12} - x^9 + x^4 - x + 1 > 0$ for all $x \in \mathbb{R}$. Thus, the domain is $(-\infty, \infty)$.

---

## Methods for Finding the Range of a Function

The **range** of $f$ is the set of all output values $y = f(x)$ as $x$ varies over the domain of $f$. Different algebraic structures call for different range-finding tools.

### Trigonometric Bounds and $a\sin x + b\cos x$

Start from known elementary bounds and apply monotonic operations step by step:
1. $\sin x, \cos x \in [-1, 1]$, whereas $\sin^2 x, \cos^2 x, |\sin x|, |\cos x| \in [1]$ (same for $\sin(ax+b)$ and $\cos(ax+b)$).
2. $\tan x, \cot x \in (-\infty, \infty)$, whereas $\tan^2 x, \cot^2 x, |\tan x|, |\cot x| \in [0, \infty)$.
3. $\sec x, \csc x \in (-\infty, -1] \cup [1, \infty)$, whereas $\sec^2 x, \csc^2 x, |\sec x|, |\csc x| \in [1, \infty)$.
4. **Linear combination of $\sin x$ and $\cos x$:** For $y = a\sin x + b\cos x$, divide and multiply by $\sqrt{a^2 + b^2}$ to write $y = \sqrt{a^2 + b^2}\sin(x + \alpha)$, where $\cos\alpha = \frac{a}{\sqrt{a^2+b^2}}$ and $\sin\alpha = \frac{b}{\sqrt{a^2+b^2}}$. Since $\sin(x+\alpha) \in [-1, 1]$, the range is:

![Graphs of sine and cosine waves bounded between -1 and 1](assets/sine-cosine-graph.webp)
*Figure: Standard sine and cosine curves oscillating within the closed interval $[-1, 1]$.*

$$
y \in \left[-\sqrt{a^2 + b^2},\ \sqrt{a^2 + b^2}\right]
$$

### Example 8: Range via Elementary Trigonometric Bounds

Find the range of the following functions:
1. $f(x) = \frac{1}{8 - 3\sin x}$
2. $f(x) = \log_2\big(2 - \log_2(16\sin^2 x + 1)\big)$

**Idea / Strategy:** Build the expression outward from the innermost trigonometric term ($\sin x$ or $\sin^2 x$), carefully checking the domain of any outer logarithm.

**Part 1:** We know $-1 \le \sin x \le 1$.
Multiply by $-3$ (reversing inequalities):

$$
-3 \le -3\sin x \le 3
$$

Add $8$:

$$
5 \le 8 - 3\sin x \le 11
$$

Since both endpoints are positive, taking reciprocals reverses the inequality:

$$
\frac{1}{11} \le \frac{1}{8 - 3\sin x} \le \frac{1}{5}
$$

So the range of $f$ is $\left[\frac{1}{11}, \frac{1}{5}\right]$.

**Part 2:** Start with $0 \le \sin^2 x \le 1$.
Multiply by $16$ and add $1$:

$$
1 \le 16\sin^2 x + 1 \le 17
$$

Take $\log_2$ (base $2 > 1$, preserves inequality):

$$
0 \le \log_2(16\sin^2 x + 1) \le \log_2 17
$$

Negate and add $2$:

$$
2 - \log_2 17 \le 2 - \log_2(16\sin^2 x + 1) \le 2
$$

Now check the outer $\log_2$ domain! Notice that $\log_2 17 > \log_2 16 = 4$, so $2 - \log_2 17 < 0$. The outer $\log_2$ only accepts strictly positive arguments, so we restrict to:

$$
0 < 2 - \log_2(16\sin^2 x + 1) \le 2
$$

Taking $\log_2$ across this valid interval:

$$
-\infty < \log_2\big(2 - \log_2(16\sin^2 x + 1)\big) \le \log_2 2 = 1
$$

Wait let us double-check that endpoint: $\log_2 2 = 1$, whereas $\log_2 4 = 2$. In the expression $f(x) = \log_2(2 - \log_2(16\sin^2 x + 1))$, when $\sin x = 0$, the argument is $2 - \log_2(1) = 2$, so $\log_2(2) = 1$, giving range $(-\infty, 1]$ (note that if the outer constant were $4$ instead of $2$, or $\log_2 2$ was $2^2$, the upper bound would be $2$; always evaluate $\log_2(2) = 1$ carefully!).

### Example 9: Reciprocal of a Cosine Expression Crossing Zero

Find the range of $f(x) = \frac{1}{2 - 3\cos x}$.

**Idea / Strategy:** When the denominator spans both negative and positive values (crossing zero), you cannot invert the inequality in one step split it into negative and positive intervals!

Since $-1 \le \cos x \le 1$, we have $-3 \le -3\cos x \le 3$, so:

$$
-1 \le 2 - 3\cos x \le 5
$$

Because $2 - 3\cos x$ cannot be zero, split into two intervals:
- When $-1 \le 2 - 3\cos x < 0$: taking reciprocals gives $\frac{1}{2 - 3\cos x} \in (-\infty, -1]$.
- When $0 < 2 - 3\cos x \le 5$: taking reciprocals gives $\frac{1}{2 - 3\cos x} \in \left[\frac{1}{5}, \infty\right)$.

Taking the union gives the range: $(-\infty, -1] \cup \left[\frac{1}{5}, \infty\right)$.

### Example 10: Simplifying a Modulus-Trigonometric Expression Piecewise

If the range of $f(x) = \big|\sin x |\cos x| + \cos x |\sin x|\big|$ is $[a, b]$, find $a + b$.

**Idea / Strategy:** Remove the inner absolute values by splitting $[0, 2\pi]$ into the four quadrants, then evaluate the simplified expression on each quadrant.

- **Quadrant I ($0 \le x < \frac{\pi}{2}$):** $\sin x \ge 0, \cos x \ge 0$, so $f(x) = |\sin x \cos x + \cos x \sin x| = |\sin 2x|$. As $0 \le 2x < \pi$, $0 \le \sin 2x \le 1$.
- **Quadrant II ($\frac{\pi}{2} \le x < \pi$):** $\sin x > 0, \cos x \le 0$, so $|\cos x| = -\cos x$ and $|\sin x| = \sin x$. Thus $f(x) = |-\sin x \cos x + \cos x \sin x| = 0$.
- **Quadrant III ($\pi \le x < \frac{3\pi}{2}$):** $\sin x \le 0, \cos x < 0$, so $f(x) = |-\sin x \cos x - \cos x \sin x| = |-\sin 2x|$. As $2\pi \le 2x < 3\pi$, $0 \le -\sin 2x \le 1$.
- **Quadrant IV ($\frac{3\pi}{2} \le x \le 2\pi$):** $\sin x \le 0, \cos x \ge 0$, so $f(x) = |\sin x \cos x - \cos x \sin x| = 0$.

Combining all four quadrants, the range is $[1]$, so $a = 0$, $b = 1$, and $a + b = 1$.

---

### Rational Functions and the Cross-Multiplication Discriminant Method ($D \ge 0$)

For rational functions:
- **Linear / Linear:** $y = \frac{ax + b}{cx + d}$ (with $ad - bc \neq 0$) has range $\mathbb{R} - \left\{\frac{a}{c}\right\}$.
- **Quadratic / Quadratic, Linear / Quadratic, or Quadratic / Linear:** Set $y = f(x)$, cross-multiply to form a quadratic in $x$:

$$A(y)x^2 + B(y)x + C(y) = 0$$

Since $x$ must be real, apply the discriminant condition:

$$D = B(y)^2 - 4A(y)C(y) \ge 0$$

**Two critical checks:**
1. **No common factor:** Check first that the numerator and denominator have **no common factor**. If they do, cancel it, note the excluded $x$-value(s), and remove the corresponding $y$-value(s) at the end (unless another $x$ in the domain produces that same $y$-value).
2. **Leading coefficient $A(y) = 0$:** When $A(y) = 0$, the equation is no longer quadratic check that specific $y$-value separately!

### Example 11: Quadratic / Quadratic with No Common Factor

Find the range of $f(x) = \frac{x^2 + x + 1}{x^2 + x - 1}$.

**Idea / Strategy:** Confirm there are no common factors between $x^2 + x + 1$ and $x^2 + x - 1$, then cross-multiply and apply $D \ge 0$.

Let $y = \frac{x^2 + x + 1}{x^2 + x - 1}$. Cross-multiplying:

$$y x^2 + y x - y = x^2 + x + 1 \implies (y - 1)x^2 + (y - 1)x - (y + 1) = 0$$

**Check $y = 1$ (where the $x^2$ coefficient vanishes):**
Substituting $y = 1$ gives $0 \cdot x^2 + 0 \cdot x - 2 = 0 \implies -2 = 0$, which is false. So $y \neq 1$.

**For $y \neq 1$:** For real $x$, we need $D \ge 0$:

$$(y - 1)^2 - 4(y - 1)(-y - 1) \ge 0$$

Factor out $(y - 1)$:

$$(y - 1)\big[(y - 1) + 4(y + 1)\big] \ge 0 \implies (y - 1)(5y + 3) \ge 0$$

Using a sign chart with critical points $y = -\frac{3}{5}$ and $y = 1$:
- $y \le -\frac{3}{5}$ or $y \ge 1$.

Since $y \neq 1$, the range is $\left(-\infty, -\frac{3}{5}\right] \cup (1, \infty)$.

### Example 12: Cubic / Cubic with a Common Factor and Domain Restriction (JEE Level)

Find the number of integers in the range of the function:

$$f(x) = \frac{x^3 + 2x^2 + 3x + 2}{x^3 + 2x^2 + 2x + 1}, \quad x \in \mathbb{R} - \{0\}$$

**Idea / Strategy:** Factor the cubic numerator and denominator to uncover any common factor, cancel it while tracking excluded $x$-values, apply $D \ge 0$, and finally remove any $y$-values that only correspond to excluded $x$-values.

**Step 1: Factor numerator and denominator.**
Notice that $x = -1$ is a root of both $x^3 + 2x^2 + 3x + 2$ and $x^3 + 2x^2 + 2x + 1$:

$$f(x) = \frac{(x^2 + x + 2)(x + 1)}{(x^2 + x + 1)(x + 1)} = \frac{x^2 + x + 2}{x^2 + x + 1}, \quad x \in \mathbb{R} - \{0, -1\}$$

**Step 2: Cross-multiply and apply $D \ge 0$.**
Let $y = \frac{x^2 + x + 2}{x^2 + x + 1}$. Cross-multiplying:

$$(y - 1)x^2 + (y - 1)x + (y - 2) = 0$$

- If $y = 1$, we get $-1 = 0$ (impossible), so $y \neq 1$.
- If $y \neq 1$, real roots require $D \ge 0$:

$$(y - 1)^2 - 4(y - 1)(y - 2) \ge 0 \implies (y - 1)\big[(y - 1) - 4(y - 2)\big] \ge 0 \implies (y - 1)(7 - 3y) \ge 0$$

Thus $1 < y \le \frac{7}{3}$.

**Step 3: Check excluded domain points $x = 0$ and $x = -1$.**
Solve $f(x) = 2$ (the value at $x = 0$):

$$\frac{x^2 + x + 2}{x^2 + x + 1} = 2 \implies x^2 + x + 2 = 2x^2 + 2x + 2 \implies x(x + 1) = 0 \implies x = 0, -1$$

Since *only* $x = 0$ and $x = -1$ produce $y = 2$, and both are excluded from the domain, $y = 2$ is never achieved!

$$\text{Range} = \left(1, \frac{7}{3}\right] - \{2\}$$

The only integer in $\left(1, \frac{7}{3}\right]$ is $2$, which is excluded. Hence, there are **$0$** integers in the range.

### Example 13: Minimum of a Parametric Quadratic

Let $f(x) = (1 + \sin^2 t)x^2 + (2\sin t)x + 1$ and let $m(t)$ be the minimum value of $f(x)$. As $t$ varies, find the range of $m(t)$.

**Idea / Strategy:** For a fixed $t$, $f(x)$ is an upward-opening parabola because $1 + \sin^2 t > 0$. Its minimum value is $-\frac{D}{4a} = c - \frac{b^2}{4a}$.

$$m(t) = 1 - \frac{4\sin^2 t}{4(1 + \sin^2 t)} = 1 - \frac{\sin^2 t}{1 + \sin^2 t} = \frac{1}{1 + \sin^2 t}$$

Since $0 \le \sin^2 t \le 1$, we have $1 \le 1 + \sin^2 t \le 2$. Taking reciprocals:

$$\frac{1}{2} \le \frac{1}{1 + \sin^2 t} \le 1$$

Thus, the range of $m(t)$ is $\left[\frac{1}{2}, 1\right]$.

---

### Algebraic Inversion, $x + \frac{1}{x}$, and Fractional Part Range

1. **The $x + \frac{1}{x}$ identity:** By AM-GM (or completing the square: $x + \frac{1}{x} - 2 = \frac{(x-1)^2}{x} \ge 0$ for $x > 0$), the range of $y = x + \frac{1}{x}$ is:
   - $[2, \infty)$ if $x > 0$,
   - $(-\infty, -2]$ if $x < 0$.
2. **Inverting for $\{x\}$:** When a function depends on $\{x\} = x - [x]$, isolate $\{x\}$ in terms of $y$ and apply $0 \le \{x\} < 1$.

### Example 14: Range of a Function Involving $x - [x]$

Find the range of $f(x) = \frac{x - [x]}{1 + x - [x]}$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Replace $x - [x]$ with $\{x\}$, express $\{x\}$ in terms of $y$, and enforce $0 \le \{x\} < 1$.

Let $y = \frac{\{x\}}{1 + \{x\}}$. Note that if $\{x\} = 0$, $y = 0$. For $\{x\} \neq 0$:

$$\frac{1}{y} = \frac{1}{\{x\}} + 1 \implies \frac{1}{\{x\}} = \frac{1 - y}{y} \implies \{x\} = \frac{y}{1 - y}$$

Since $0 \le \{x\} < 1$:

$$0 \le \frac{y}{1 - y} < 1$$

- From $\frac{y}{1 - y} \ge 0$, we get $0 \le y < 1$.
- From $\frac{y}{1 - y} < 1$, we get $\frac{2y - 1}{1 - y} < 0 \implies y < \frac{1}{2}$ or $y > 1$.

Intersecting both gives $0 \le y < \frac{1}{2}$. Therefore, the range is $\left[0, \frac{1}{2}\right)$.

---

### Common-Factor Cancellation and Sectionally Continuous Functions

- If $f(x)$ is **continuous** on its entire domain $[a, b]$, its range is simply $[\min f(x), \max f(x)]$.
- If $f(x)$ is **sectionally continuous** (continuous on separate sub-intervals, or missing isolated points), its range is the **union** of $[\min f(x), \max f(x)]$ over all sub-intervals where $f(x)$ is continuous.

![Graph of a function with an open circle indicating a removable discontinuity hole](content/jee/mathematics/continuity/assets/removable-discontinuity.webp)
*Figure: A removable discontinuity (open circle): cancelling a common factor leaves a hole at the excluded x-value, removing the corresponding y-value from the range.*

### Example 15: Removable Discontinuity (Hole in a Line)

Find the range of $f(x) = \frac{x^2 - 4}{x - 2}$.

**Idea / Strategy:** Determine the domain before cancelling $(x - 2)$, then sketch or inspect the resulting line with a hole.

Here $x - 2 \neq 0 \implies x \neq 2$. For $x \neq 2$:

$$f(x) = \frac{(x - 2)(x + 2)}{x - 2} = x + 2, \quad x \neq 2$$

As $x$ takes all real values except $2$, $x + 2$ takes all real values except $2 + 2 = 4$.
Therefore, the range of $f(x)$ is $\mathbb{R} - \{4\}$.

### Example 16: Range via Calculus (Derivative Test on Open Domain)

Find the range of $y = \ln(2x - x^2)$.

**Idea / Strategy:** First find the domain, then use the first derivative $\frac{dy}{dx}$ to find the maximum and check the limiting behavior at the open endpoints.

**Step 1: Domain.**

$$2x - x^2 > 0 \implies x(2 - x) > 0 \implies x \in (0, 2)$$

**Step 2: Extrema and boundary limits.**

$$\frac{dy}{dx} = \frac{2(1 - x)}{2x - x^2} = 0 \implies x = 1$$

At $x = 1$, $f(1) = \ln(2 - 1) = \ln 1 = 0$ (this is the maximum value, since $2x - x^2 = 1 - (x-1)^2 \le 1$).
As $x \to 0^+$, $2x - x^2 \to 0^+ \implies f(0^+) \to -\infty$.
As $x \to 2^-$, $2x - x^2 \to 0^+ \implies f(2^-) \to -\infty$.
Since $\ln(2x - x^2)$ is continuous on $(0, 2)$ and attains $0$ at $x = 1$, the range is $(-\infty, 0]$.

---

### Composite and Functional-Equation Range Problems

When finding the range of a composite function $f(g(x))$, first find the **range of the inner function $g(x)$**, then feed that interval as the **domain of the outer function $f$**.

### Example 17: Composite Range Using Periodicity and Derivative (JEE Level)

If $f(x) = \frac{1}{x^2 + 1}$ and $g(x) = \sin \pi x + 8\left\{\frac{x}{2}\right\}$, where $\{\cdot\}$ denotes the fractional part function, find the range of $f(g(x))$.

**Idea / Strategy:** Both $\sin \pi x$ (period $2$) and $\left\{\frac{x}{2}\right\}$ (period $2$) are periodic with period $2$, so we only need to analyze $g(x)$ on $[0, 2)$.

For $0 \le x < 2$, $\left\{\frac{x}{2}\right\} = \frac{x}{2}$, so:

$$g(x) = \sin \pi x + 4x, \quad 0 \le x < 2$$

Differentiating to check monotonicity:

$$g'(x) = \pi \cos \pi x + 4$$

Since $\cos \pi x \ge -1$ and $4 > \pi \approx 3.14$, we have $g'(x) > 0$ for all $x \in [0, 2)$. Thus $g(x)$ is strictly increasing on $[0, 2)$!
- $g(0) = \sin 0 + 0 = 0$ (attained).
- $g(2^-) = \sin 2\pi + 4(2) = 8$ (approached, not attained).

So $g(x) \in [0, 8)$.
Now feed $u = g(x) \in [0, 8)$ into $f(u) = \frac{1}{u^2 + 1}$ (which decreases as $u \ge 0$ increases):
- At $u = 0$: $f(0) = \frac{1}{0 + 1} = 1$ (attained).
- As $u \to 8^-$: $f(u) \to \frac{1}{8^2 + 1} = \frac{1}{65}$ (not attained).

Therefore, the range of $f(g(x))$ is $\left(\frac{1}{65}, 1\right]$.

### Example 18: Comparing $f(g(x))$ and $g(f(x))$

Let $f(x) = \ln|x|$ and $g(x) = \sin x$. If $A$ is the range of $f(g(x))$ and $B$ is the range of $g(f(x))$, find $A \cup B$ and $A \cap B$.

**Idea / Strategy:** Evaluate the inner function's range (restricted to the outer function's valid domain) for each composition separately.

- **For $f(g(x)) = \ln|\sin x|$:** Since $\sin x \neq 0$ for $\ln|\sin x|$ to be defined, $|\sin x| \in (0, 1]$. Taking $\ln$ gives:

$$A = (-\infty, 0]$$

- **For $g(f(x)) = \sin(\ln|x|)$:** As $x$ varies over $\mathbb{R} - \{0\}$, $\ln|x|$ takes all real values $(-\infty, \infty)$. Thus $\sin(\ln|x|)$ covers the full sine range:

$$B = [-1, 1]$$

Therefore:

$$A \cup B = (-\infty, 1], \qquad A \cap B = [-1, 0]$$

### Example 19: Squeeze Inequality on a Discrete Domain (JEE Level)

It is given that $f(x)$ is a function defined on $\mathbb{N}$, satisfying $f(1) = 1$, and for any $x \in \mathbb{N}$, $f(x + 5) \ge f(x) + 5$ and $f(x + 1) \le f(x) + 1$. If $g(x) = f(x) + 1 - x$, find $g(2016)$.

**Idea / Strategy:** Chain the inequality $f(x + 1) \le f(x) + 1$ five times to trap $f(x + 5)$ between $f(x) + 5$ and $f(x) + 5$.

For any $x \in \mathbb{N}$:

$$f(x) + 5 \le f(x + 5) \le f(x + 4) + 1 \le f(x + 3) + 2 \le f(x + 2) + 3 \le f(x + 1) + 4 \le f(x) + 5$$

Because both ends of the chain equal $f(x) + 5$, every inequality in the chain must be an equality! In particular:

$$f(x + 1) = f(x) + 1 \quad \forall x \in \mathbb{N}$$

Given $f(1) = 1$, we get $f(2) = 2$, $f(3) = 3$, and by induction $f(n) = n$ for all $n \in \mathbb{N}$.
Hence $f(2016) = 2016$, and:

$$g(2016) = f(2016) + 1 - 2016 = 2016 + 1 - 2016 = 1$$

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| Sum / Difference / Product | $(f \pm g)(x) = f(x) \pm g(x)$, $(f \cdot g)(x) = f(x)g(x)$ | Domain $= A \cap B$ |
| Quotient | $\left(\frac{f}{g}\right)(x) = \frac{f(x)}{g(x)}$ | Domain $= A \cap B - \{x \mid g(x) = 0\}$ |
| Even Radical | $\sqrt{g(x)}$ (or $\frac{1}{\sqrt{g(x)}}$) | $g(x) \ge 0$ (or $g(x) > 0$ in denominator) |
| Logarithm | $\log_a g(x)$ | $g(x) > 0$, $a > 0$, $a \neq 1$ |
| Linear / Linear Range | $y = \frac{ax + b}{cx + d}$ | Range $= \mathbb{R} - \left\{\frac{a}{c}\right\}$ ($ad - bc \neq 0$) |
| Quadratic / Quadratic Range | Cross-multiply to $A(y)x^2 + B(y)x + C(y) = 0$ | Apply $D \ge 0$ (no common factor; check $A(y) = 0$) |
| Trig Combination Range | $y = a\sin x + b\cos x$ | Range $= \left[-\sqrt{a^2 + b^2}, \sqrt{a^2 + b^2}\right]$ |
| Reciprocal Sum Range | $y = x + \frac{1}{x}$ | $[2, \infty)$ for $x > 0$; $(-\infty, -2]$ for $x < 0$ |

---

## Common Mistakes and JEE Traps

1. **Cancelling common factors before finding domain or range:**
   - **Wrong:** Writing $f(x) = \frac{x^2 - 4}{x - 2} = x + 2$, so domain is $\mathbb{R}$ and range is $\mathbb{R}$.
   - **Right:** First note $x \neq 2$ from the original denominator, *then* simplify to $x + 2$, giving domain $\mathbb{R} - \{2\}$ and range $\mathbb{R} - \{4\}$.

2. **Forgetting to check $A(y) = 0$ in the $D \ge 0$ method:**
   - **Wrong:** Assuming $(y - 1)x^2 + (y - 1)x - (y + 1) = 0$ is always a quadratic and including $y = 1$ because $D(1) = 0$.
   - **Right:** Plug $y = 1$ directly into the equation; if it yields a contradiction like $-2 = 0$, exclude $y = 1$ from the range.

3. **Inverting an inequality that crosses zero:**
   - **Wrong:** From $-1 \le 2 - 3\cos x \le 5$, concluding $\frac{1}{5} \le \frac{1}{2 - 3\cos x} \le -1$.
   - **Right:** Split into $[-1, 0)$ and $(0, 5]$ before taking reciprocals, giving $(-\infty, -1] \cup \left[\frac{1}{5}, \infty\right)$.

4. **Ignoring the variable base condition $0 < a(x) < 1$ vs. $a(x) > 1$:**
   - **Wrong:** Assuming $\log_b(u) \le 0$ always means $0 < u \le 1$.
   - **Right:** If $0 < b < 1$, the inequality flips: $\log_b(u) \le 0 \iff u \ge 1$.

---

## Quick Check (Try It Yourself)

1. Find the domain of $f(x) = \frac{1}{\sqrt{9 - x^2}} + \log_{10}(x - 1)$.

<details>
<summary>Show Answer & Explanation</summary>

For the first term, $9 - x^2 > 0 \implies -3 < x < 3$, so $A = (-3, 3)$.

For the second term, $x - 1 > 0 \implies x > 1$, so $B = (1, \infty)$.

Intersecting $A \cap B$ gives the domain $(1, 3)$.

</details>

2. Find the range of $f(x) = \frac{1}{5 + 4\cos x}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $-1 \le \cos x \le 1$, we have $-4 \le 4\cos x \le 4$, so:

$$1 \le 5 + 4\cos x \le 9$$

Because both endpoints are positive, taking reciprocals gives:

$$\frac{1}{9} \le \frac{1}{5 + 4\cos x} \le 1$$

Thus, the range is $\left[\frac{1}{9}, 1\right]$.

</details>

3. Find the range of $f(x) = \frac{x^2 + 2x + 3}{x^2 + 2x + 2}$.

<details>
<summary>Show Answer & Explanation</summary>

Write $f(x) = 1 + \frac{1}{(x + 1)^2 + 1}$ (or cross-multiply: $(y - 1)x^2 + 2(y - 1)x + (2y - 3) = 0$).

Notice $(x + 1)^2 + 1 \in [1, \infty)$, so $\frac{1}{(x + 1)^2 + 1} \in (0, 1]$.

Adding $1$ gives the range $(1, 2]$.

</details>

