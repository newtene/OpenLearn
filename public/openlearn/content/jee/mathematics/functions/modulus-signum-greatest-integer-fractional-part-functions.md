# Modulus, Signum, Greatest Integer, Fractional Part, Identity, and Constant Functions

## Introduction

In JEE Mathematics, real-valued functions are often built from piecewise rules rather than a single smooth polynomial. Five foundational building blocks the **modulus function**, **signum function**, **greatest integer function**, **fractional part function**, along with the **identity** and **constant** functions appear across domain-range problems, functional equations, continuity, differentiability, and definite integration.

Think of these functions as precision tools for dissecting any real number $x$:
- **Modulus** ($|x|$) strips away the sign and measures distance from $0$.
- **Signum** ($\operatorname{sgn}(x)$) strips away the magnitude and keeps only the sign ($-1, 0,$ or $1$).
- **Greatest integer** ($[x]$) rounds $x$ down to the nearest integer at or below it, while **fractional part** ($\{x\}$) captures the leftover piece between $0$ and $1$.
- **Identity** ($I_A(x) = x$) leaves every input untouched, while **constant** ($f(x) = c$) collapses every input to a single output.

Before starting, you only need basic familiarity with real numbers ($\mathbb{R}$), integers ($I$ or $\mathbb{Z}$), interval notation, and solving linear inequalities.

## Absolute Value (Modulus) Function

The absolute value (or modulus) function $y = f(x) = |x|$ outputs the non-negative magnitude of $x$. Geometrically, $|x|$ represents the distance of $x$ from the origin on the number line.

![V-shaped graph of the absolute value function y = |x|](content/jee/mathematics/differentiability/assets/absolute-value.webp)
*Figure: The absolute value function forms a V shape with its vertex and sharp corner at the origin.*

Its piecewise definition is:

$$
y = |x| = \begin{cases} x, & \text{if } x \ge 0 \\ -x, & \text{if } x < 0 \end{cases}
$$

- **Domain:** $\mathbb{R}$ (every real number has a well-defined magnitude).
- **Range:** $[0, \infty)$ (outputs are always non-negative).
- **Graph:** For $x \ge 0$, the graph is the ray $y = x$; for $x < 0$, it is the ray $y = -x$. Together they form a symmetric V-shape with a sharp corner at the origin $(0, 0)$.

Closely related is the **reciprocal modulus function** $f(x) = \frac{1}{|x|}$:
- **Domain:** $\mathbb{R} - \{0\}$ (division by zero at $x = 0$ is undefined).
- **Range:** $\mathbb{R}^+ = (0, \infty)$ (since $|x| > 0$ for all $x \neq 0$, its reciprocal is strictly positive).

| Function | Piecewise Form | Domain | Range |
| :--- | :--- | :--- | :--- |
| $f(x) = \|x\|$ | $x$ ($x \ge 0$), $-x$ ($x < 0$) | $\mathbb{R}$ | $[0, \infty)$ |
| $f(x) = \frac{1}{\|x\|}$ | $\frac{1}{x}$ ($x > 0$), $-\frac{1}{x}$ ($x < 0$) | $\mathbb{R} - \{0\}$ | $(0, \infty)$ |

### Example 1: Piecewise Form and Range of a Sum of Moduli

Find the piecewise definition and range of $f(x) = |x + 2| + |x - 3|$.

**Idea / Strategy:** Identify the critical points where each expression inside the modulus becomes zero ($x = -2$ and $x = 3$). Split $\mathbb{R}$ into three intervals and remove the modulus signs using the sign of each linear term.

**Step 1: Locate the critical points.**
Setting $x + 2 = 0$ gives $x = -2$, and setting $x - 3 = 0$ gives $x = 3$.

**Step 2: Evaluate $f(x)$ on each interval.**

| Interval | Sign of $(x + 2)$ | Sign of $(x - 3)$ | $f(x) = \|x + 2\| + \|x - 3\|$ |
| :--- | :--- | :--- | :--- |
| $x < -2$ | Negative | Negative | $-(x + 2) - (x - 3) = -2x + 1$ |
| $-2 \le x < 3$ | Non-negative | Negative | $(x + 2) - (x - 3) = 5$ |
| $x \ge 3$ | Non-negative | Non-negative | $(x + 2) + (x - 3) = 2x - 1$ |

**Step 3: Determine the range.**
- On $[-2, 3)$, $f(x) = 5$ constantly.
- For $x < -2$, $-2x + 1 > -2(-2) + 1 = 5$, increasing without bound as $x \to -\infty$.
- For $x \ge 3$, $2x - 1 \ge 2(3) - 1 = 5$, increasing without bound as $x \to \infty$.

Therefore, the range of $f(x)$ is $[5, \infty)$.

### Example 2: Domain and Range of a Shifted Reciprocal Modulus Function

Find the domain and range of $y = 2 - \frac{4}{|x - 1|}$.

**Idea / Strategy:** Check where the denominator $|x - 1|$ vanishes to find the domain, then bound $\frac{4}{|x - 1|}$ to find the range.

**Step 1: Find the domain.**
The function is defined for all $x \in \mathbb{R}$ except where $|x - 1| = 0$, which occurs at $x = 1$.
Thus, the domain is $\mathbb{R} - \{1\}$.

**Step 2: Find the range.**
For all $x \in \mathbb{R} - \{1\}$, $|x - 1| > 0$, which implies:

$$
\frac{4}{|x - 1|} > 0
$$

Multiplying by $-1$ reverses the inequality:

$$
-\frac{4}{|x - 1|} < 0
$$

Adding $2$ to both sides gives:

$$
2 - \frac{4}{|x - 1|} < 2
$$

As $x \to 1$, $|x - 1| \to 0^+$, so $y \to -\infty$. As $|x| \to \infty$, $\frac{4}{|x - 1|} \to 0^+$, so $y \to 2^-$.
Therefore, the range is $(-\infty, 2)$.

### Example 3: Nested Modulus Function

Rewrite $f(x) = ||x - 1| - 2|$ without modulus signs on the interval $x \in [-1, 3]$ and find its minimum and maximum values on this interval.

**Idea / Strategy:** Open the inner modulus $|x - 1|$ around $x = 1$ first, then open the outer modulus around the zeros of $|x - 1| - 2$.

**Step 1: Open the inner modulus.**
- For $-1 \le x < 1$: $|x - 1| = 1 - x$, so $|x - 1| - 2 = -1 - x \le 0$. Taking the outer modulus gives $f(x) = x + 1$.
- For $1 \le x \le 3$: $|x - 1| = x - 1$, so $|x - 1| - 2 = x - 3 \le 0$. Taking the outer modulus gives $f(x) = 3 - x$.

**Step 2: Find the extrema on $[-1, 3]$.**
- At $x = -1$: $f(-1) = 0$.
- At $x = 1$: $f(1) = 2$.
- At $x = 3$: $f(3) = 0$.

Thus, on $[-1, 3]$, the minimum value is $0$ and the maximum value is $2$.

## Signum Function

The signum function, written $y = f(x) = \operatorname{sgn}(x)$, extracts the sign of a real number $x$. It is defined piecewise as:

![Graph of the signum function y = sgn(x) taking values -1, 0, and 1](content/jee/mathematics/differentiation/assets/signum-function.webp)
*Figure: Graph of the signum function y = sgn(x) with horizontal rays at y = 1 (x > 0), y = -1 (x < 0), and the point (0, 0).*

$$
y = \operatorname{sgn}(x) = \begin{cases} 1, & \text{for } x > 0 \\ 0, & \text{for } x = 0 \\ -1, & \text{for } x < 0 \end{cases}
$$

For any non-zero $x$, since $|x| = x$ when $x > 0$ and $|x| = -x$ when $x < 0$, we can write:

$$
\operatorname{sgn}(x) = \begin{cases} \dfrac{|x|}{x}, & x \neq 0 \\ 0, & x = 0 \end{cases}
$$

- **Domain:** $\mathbb{R}$.
- **Range:** $\{-1, 0, 1\}$ (only three possible output values).
- **Key Identity:** Multiplying $\operatorname{sgn}(x)$ by $x$ recovers the modulus function for all $x \in \mathbb{R}$:

$$
(\operatorname{sgn}(x))x = |x|
$$

*Proof:*
- If $x > 0$: $(\operatorname{sgn}(x))x = (1)x = x = |x|$.
- If $x = 0$: $(\operatorname{sgn}(0))\cdot 0 = 0 = |0|$.
- If $x < 0$: $(\operatorname{sgn}(x))x = (-1)x = -x = |x|$.

### Example 4: Piecewise Evaluation Using Signum

Express $f(x) = x|x| - (\tan x)\operatorname{sgn}(x)$ separately for $x > 0$, $x = 0$, and $x < 0$ (where $\tan x$ is defined), and check whether $f(x)$ is even or odd.

**Idea / Strategy:** Substitute the piecewise values of $|x|$ and $\operatorname{sgn}(x)$ for positive, zero, and negative inputs, then compare $f(-x)$ with $f(x)$.

**Step 1: Write $f(x)$ piecewise.**
- For $x > 0$: $|x| = x$ and $\operatorname{sgn}(x) = 1$, so $f(x) = x^2 - \tan x$.
- For $x = 0$: $f(0) = 0 - 0 = 0$.
- For $x < 0$: $|x| = -x$ and $\operatorname{sgn}(x) = -1$, so $f(x) = -x^2 + \tan x$.

**Step 2: Check parity.**
For $x > 0$, $-x < 0$, so:

$$
f(-x) = -(-x)^2 + \tan(-x) = -x^2 - \tan x
$$

Since $-x^2 - \tan x$ is neither equal to $f(x) = x^2 - \tan x$ nor equal to $-f(x) = -x^2 + \tan x$ in general, $f(x)$ is neither even nor odd. (Notice that $(\tan x)\operatorname{sgn}(x)$ alone is an even function, whereas $x|x|$ is an odd function!)

### Example 5: Solving a Signum Equation

Find all real values of $x$ satisfying $x^2 \operatorname{sgn}(x) - 4x = 0$.

**Idea / Strategy:** Break the problem into three mutually exclusive cases: $x > 0$, $x = 0$, and $x < 0$.

- **Case 1 ($x > 0$):** $\operatorname{sgn}(x) = 1$, so $x^2 - 4x = 0 \implies x(x - 4) = 0$. Since $x > 0$, $x = 4$ is valid.
- **Case 2 ($x = 0$):** $0^2(0) - 4(0) = 0$, so $x = 0$ is valid.
- **Case 3 ($x < 0$):** $\operatorname{sgn}(x) = -1$, so $-x^2 - 4x = 0 \implies x(x + 4) = 0$. Since $x < 0$, $x = -4$ is valid.

Therefore, the solutions are $x \in \{-4, 0, 4\}$.

## Greatest Integer (Step-Up) Function

The greatest integer function (GIF), denoted $y = f(x) = [x]$, gives the **greatest integer less than or equal to $x$**. On a number line, if $x$ is not an integer, $[x]$ is the integer immediately to the left of $x$; if $x$ is an integer, $[x] = x$.

![Step graph of the greatest integer (floor) function y = (x)](content/jee/mathematics/definite-integration/assets/floor-function.webp)
*Figure: Step-up graph of the greatest integer function y = [x] showing closed left endpoints and open right endpoints on each unit interval.*

| Interval of $x$ | $[x]$ |
| :--- | :--- |
| $[-2, -1)$ | $-2$ |
| $[-1, 0)$ | $-1$ |
| $[0, 1)$ | $0$ |
| $[1, 2)$ | $1$ |

- **Domain:** $\mathbb{R}$.
- **Range:** $I$ (the set of all integers $\mathbb{Z}$).
- **Graph:** A staircase of horizontal unit segments. Each segment is closed on the left (solid dot at $(n, n)$) and open on the right (hollow circle at $(n + 1, n)$).

### Core Properties of $[x]$

1. **Fundamental Bounds:**

$$
[x] \le x < [x] + 1 \quad \text{and} \quad x - 1 < [x] \le x \quad \text{and} \quad 0 \le x - [x] < 1
$$

*Derivation:* By definition, $[x]$ is the largest integer $\le x$, so $[x] \le x$ and the very next integer $[x] + 1$ must be strictly greater than $x$. Subtracting $[x]$ from $[x] \le x < [x] + 1$ gives $0 \le x - [x] < 1$; rearranging $x < [x] + 1$ gives $x - 1 < [x]$.

2. **Integer Shift Property:** If $m$ is an integer, then:

$$
[x + m] = [x] + m
$$

*Derivation:* From $[x] \le x < [x] + 1$, add the integer $m$ to all parts: $[x] + m \le x + m < ([x] + m) + 1$. Since $[x] + m$ is an integer, it must be $[x + m]$.

3. **Sum of $[x]$ and $[-x]$:**

$$
[x] + [-x] = \begin{cases} 0, & \text{if } x \in I \\ -1, & \text{if } x \notin I \end{cases}
$$

*Derivation:* If $x = n \in I$, then $[x] + [-x] = n + (-n) = 0$. If $x = n + f$ where $n \in I$ and $0 < f < 1$, then $[x] = n$ and $-x = -n - f = (-n - 1) + (1 - f)$ with $0 < 1 - f < 1$, so $[-x] = -n - 1$. Adding gives $[x] + [-x] = n + (-n - 1) = -1$.

### Example 6: Solving Simultaneous Equations with $[x]$

If $y = 2[x] + 3$ and $y = 3[x - 2] + 5$, find $[x + y]$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Use the integer shift property $[x - 2] = [x] - 2$ to solve for $[x]$, then find $y$ and bound $x + y$.

**Step 1: Simplify the second equation.**
Since $2$ is an integer, $[x - 2] = [x] - 2$. Substituting this gives:

$$
y = 3([x] - 2) + 5 = 3[x] - 6 + 5 = 3[x] - 1
$$

**Step 2: Equate the two expressions for $y$.**

$$
3[x] - 1 = 2[x] + 3 \implies [x] = 4
$$

**Step 3: Bound $x$ and find $y$.**
From $[x] = 4$, we have $4 \le x < 5$. Also:

$$
y = 2(4) + 3 = 11
$$

**Step 4: Find $[x + y]$.**
Adding $11$ to the inequality $4 \le x < 5$ gives:

$$
15 \le x + y < 16
$$

Therefore, $[x + y] = 15$.

### Example 7: Greatest Integer Series Summation

Find the value of $\left[\frac{1}{2}\right] + \left[\frac{1}{2} + \frac{1}{1000}\right] + \dots + \left[\frac{1}{2} + \frac{2946}{1000}\right]$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Group consecutive terms whose argument $\frac{1}{2} + \frac{k}{1000}$ lies in the same unit interval $[n, n+1)$, because every term in that group evaluates to the exact same integer $n$.

**Step 1: Identify the transition indices.**
For the general term $\left[\frac{1}{2} + \frac{k}{1000}\right]$ with $k \in \{0, 1, \dots, 2946\}$:
- **Value $0$:** $0 \le \frac{1}{2} + \frac{k}{1000} < 1 \iff 0 \le k \le 499$ (count: $499 - 0 + 1 = 500$ terms).
- **Value $1$:** $1 \le \frac{1}{2} + \frac{k}{1000} < 2 \iff 500 \le k \le 1499$ (count: $1499 - 500 + 1 = 1000$ terms).
- **Value $2$:** $2 \le \frac{1}{2} + \frac{k}{1000} < 3 \iff 1500 \le k \le 2499$ (count: $2499 - 1500 + 1 = 1000$ terms).
- **Value $3$:** $3 \le \frac{1}{2} + \frac{k}{1000} < 4 \iff 2500 \le k \le 2946$ (count: $2946 - 2500 + 1 = 447$ terms).

**Step 2: Sum the grouped values.**

$$
\text{Sum} = 0(500) + 1(1000) + 2(1000) + 3(447) = 0 + 1000 + 2000 + 1341 = 4341
$$

### Example 8: Using $[x]$ Bounds in a Parity Condition

If $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^5 + \sin 3x + \left[\frac{5\cos^2 x + 7}{p}\right]$ is an odd function, find the set of possible values of $p$ (where $p > 0$ and $[\cdot]$ denotes the greatest integer function).

**Idea / Strategy:** Since $x^5 + \sin 3x$ is already odd and $\frac{5\cos^2 x + 7}{p}$ is an even term inside $[\cdot]$, the greatest integer term must vanish identically for all $x \in \mathbb{R}$.

**Step 1: Apply the odd function condition $f(-x) = -f(x)$.**
Note that $(-x)^5 + \sin(-3x) = -(x^5 + \sin 3x)$, while $\cos^2(-x) = \cos^2 x$. Thus:

$$
f(x) + f(-x) = 2\left[\frac{5\cos^2 x + 7}{p}\right] = 0 \implies \left[\frac{5\cos^2 x + 7}{p}\right] = 0 \quad \forall x \in \mathbb{R}
$$

**Step 2: Convert the GIF equation to an inequality.**
For $[u] = 0$, we need $0 \le u < 1$:

$$
0 \le \frac{5\cos^2 x + 7}{p} < 1 \quad \forall x \in \mathbb{R}
$$

Since $0 \le \cos^2 x \le 1$, the numerator $5\cos^2 x + 7$ takes values in $[1, 2]$. For the fraction to remain strictly less than $1$ for all $x \in \mathbb{R}$ (with $p > 0$), $p$ must exceed the maximum value of the numerator:

$$
p > 12 \implies p \in (12, \infty)
$$

## Fractional Part Function

The fractional part function is defined as:

![Periodic sawtooth graph of the fractional part function](assets/fractional-part-graph.webp)
*Figure: The fractional part function is periodic with period 1 and takes values in the half-open interval from 0 to 1.*

$$
g(x) = \{x\} = x - [x]
$$

For example:
- $\{2.1\} = 2.1 - [2.1] = 2.1 - 2 = 0.1$
- $\{-3.7\} = -3.7 - [-3.7] = -3.7 - (-4) = 0.3$

Notice that $\{x\}$ is always non-negative even for negative numbers!

| Interval of $x$ | $[x]$ | $\{x\} = x - [x]$ |
| :--- | :--- | :--- |
| $[-2, -1)$ | $-2$ | $x + 2$ |
| $[-1, 0)$ | $-1$ | $x + 1$ |
| $[0, 1)$ | $0$ | $x$ |
| $[1, 2)$ | $1$ | $x - 1$ |

- **Domain:** $\mathbb{R}$.
- **Range:** $[0, 1)$.
- **Period:** $1$ (the graph repeats every $1$ unit, forming a sawtooth pattern of slope-$1$ segments from $y = 0$ up to $y = 1$).

### Core Properties of $\{x\}$

1. $0 \le \{x\} < 1$ for all $x \in \mathbb{R}$ (with $\{x\} = 0 \iff x \in I$).
2. $\{[x]\} = [\{x\}] = 0$ (since $[x]$ is an integer, its fractional part is $0$; since $0 \le \{x\} < 1$, its greatest integer is $0$).
3. $\{\{x\}\} = \{x\}$ (since $\{x\} \in [0, 1)$, taking its fractional part again leaves it unchanged).
4. $\{x + m\} = \{x\}$ for any integer $m \in I$ (follows from $(x + m) - [x + m] = x + m - ([x] + m) = x - [x]$).
5. $\{x\} + \{-x\} = \begin{cases} 1, & x \notin I \\ 0, & x \in I \end{cases}$ (follows from $(x - [x]) + (-x - [-x]) = -([x] + [-x])$).

### Example 9: Solving an Equation with $|x|$, $[x]$, and $\{x\}$

Solve the equation $|2x - 1| = 3[x] + 2\{x\}$, where $[\cdot]$ denotes the greatest integer function and $\{\cdot\}$ denotes the fractional part function.

**Idea / Strategy:** First split by the modulus condition $2x - 1 \le 0$ vs. $2x - 1 > 0$. Then write $x = [x] + \{x\}$ and use $0 \le \{x\} < 1$ to trap the integer $[x]$.

**Case 1: $2x - 1 \le 0$, i.e., $x \le \frac{1}{2}$.**
Here $|2x - 1| = 1 - 2x$, so the equation becomes:

$$
1 - 2x = 3[x] + 2\{x\}
$$

Substitute $x = [x] + \{x\}$:

$$
1 - 2[x] - 2\{x\} = 3[x] + 2\{x\} \implies 1 - 5[x] = 4\{x\} \implies \{x\} = \frac{1 - 5[x]}{4}
$$

Since $0 \le \{x\} < 1$:

$$
0 \le \frac{1 - 5[x]}{4} < 1 \implies 0 \le 1 - 5[x] < 4 \implies -3 < 5[x] \le 1 \implies -\frac{3}{5} < [x] \le \frac{1}{5}
$$

The only integer in $\left(-\frac{3}{5}, \frac{1}{5}\right]$ is $[x] = 0$. Substituting $[x] = 0$ gives:

$$
\{x\} = \frac{1 - 0}{4} = \frac{1}{4} \implies x = 0 + \frac{1}{4} = \frac{1}{4}
$$

Check the case condition: $\frac{1}{4} \le \frac{1}{2}$, so $x = \frac{1}{4}$ is valid.

**Case 2: $2x - 1 > 0$, i.e., $x > \frac{1}{2}$.**
Here $|2x - 1| = 2x - 1$, so:

$$
2x - 1 = 3[x] + 2\{x\} \implies 2[x] + 2\{x\} - 1 = 3[x] + 2\{x\} \implies [x] = -1
$$

Thus $-1 \le x < 0$, which contradicts $x > \frac{1}{2}$. No solution arises in this case.

Therefore, $x = \frac{1}{4}$ is the only solution.

### Example 10: Domain Involving Fractional Part

Find the domain of the function $f(x) = \frac{1}{\sqrt{x - [x]}}$, where $[\cdot]$ represents the greatest integer function.

**Idea / Strategy:** Rewrite $x - [x]$ as $\{x\}$ and enforce both the square-root condition ($\ge 0$) and the non-zero denominator condition ($\neq 0$).

**Step 1: Simplify the expression under the radical.**
By definition, $x - [x] = \{x\}$, so:

$$
f(x) = \frac{1}{\sqrt{\{x\}}}
$$

**Step 2: Apply domain restrictions.**
For $\frac{1}{\sqrt{\{x\}}}$ to be real and defined, we require $\{x\} > 0$.
Since $0 \le \{x\} < 1$ for all $x \in \mathbb{R}$, $\{x\} > 0$ holds everywhere except where $\{x\} = 0$.
We know $\{x\} = 0$ if and only if $x$ is an integer ($x \in \mathbb{Z}$).

Therefore, the domain of $f(x)$ is $\mathbb{R} - \mathbb{Z}$.

## Identity Function and Constant Function

### Identity Function

The function $f: A \to A$ defined by:

$$
f(x) = x \quad \forall x \in A
$$

is called the **identity function** on $A$ and is denoted by $I_A$.

- **Domain:** $A$ (for $I_{\mathbb{R}}$, domain is $\mathbb{R}$).
- **Range:** $A$ (for $I_{\mathbb{R}}$, range is $\mathbb{R}$).
- **Key Property:** The identity function defined on $\mathbb{R}$ is a **bijection** (both one-one and onto). Its graph is the straight line $y = x$ passing through $(0, 0)$ and $(1, 1)$ at a $45^\circ$ angle to the positive $x$-axis.

### Constant Function

A function $f: A \to B$ is called a **constant function** if every element of $A$ has the same $f$-image in $B$:

$$
f(x) = c \quad \forall x \in A, \text{ where } c \in B
$$

- **Domain:** $A$.
- **Range:** $\{c\}$ (a **singleton** set).
- **Graph:** A horizontal line $y = c$ passing through $(0, c)$.

### Example 11: Recognizing a Constant Function via Trigonometry

Simplify $f(x) = \cos x \cos(x + 2) - \cos^2(x + 1)$ and identify its graph and range.

**Idea / Strategy:** Use product-to-sum and double-angle trigonometric identities to eliminate $x$.

**Step 1: Apply $2\cos A \cos B = \cos(A + B) + \cos(A - B)$ and $2\cos^2 \theta = 1 + \cos 2\theta$.**

$$
f(x) = \frac{1}{2}\big[\cos(2x + 2) + \cos 2\big] - \frac{1}{2}\big[\cos(2x + 2) + 1\big]
$$

**Step 2: Cancel the $x$-dependent terms.**

$$
f(x) = \frac{1}{2}\cos 2 - \frac{1}{2}
$$

Since $\frac{1}{2}\cos 2 - \frac{1}{2}$ is a negative constant independent of $x$, $f(x)$ is a **constant function** whose graph is a horizontal line below the $x$-axis, and its range is the singleton $\left\{\frac{1}{2}\cos 2 - \frac{1}{2}\right\}$.

### Example 12: Maximum Value Using Odd Symmetry Plus a Constant

If $f(x) = ax^7 + bx^3 + cx - 5$, where $a, b, c$ are real constants, and $f(-7) = 7$, find the maximum value of $|f(7) + 17\cos x|$.

**Idea / Strategy:** Notice that $ax^7 + bx^3 + cx$ is an odd polynomial shifted by the constant $-5$. Relate $f(-x)$ to $f(x)$ to find $f(7)$ without knowing $a, b,$ or $c$.

**Step 1: Express $f(-x)$ in terms of $f(x)$.**
Since $f(x) + 5 = ax^7 + bx^3 + cx$, replacing $x$ by $-x$ gives:

$$f(-x) = -\big(ax^7 + bx^3 + cx\big) - 5 = -\big(f(x) + 5\big) - 5 = -f(x) - 10$$

**Step 2: Substitute $x = 7$.**

$$f(-7) = -f(7) - 10 \implies 7 = -f(7) - 10 \implies f(7) = -17$$

**Step 3: Bound $f(7) + 17\cos x$ and take the modulus.**

$$f(7) + 17\cos x = -17 + 17\cos x = 17(\cos x - 1)$$

Since $-1 \le \cos x \le 1$, we have $-2 \le \cos x - 1 \le 0$, so:

$$-34 \le 17(\cos x - 1) \le 0$$

Taking the absolute value gives $0 \le |f(7) + 17\cos x| \le 34$.
Therefore, the maximum value of $|f(7) + 17\cos x|$ is $34$.

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Modulus Function | $\|x\| = x$ ($x \ge 0$), $-x$ ($x < 0$) | Domain $\mathbb{R}$, Range $[0, \infty)$ |
| Reciprocal Modulus | $f(x) = \frac{1}{\|x\|}$ | Domain $\mathbb{R} - \{0\}$, Range $(0, \infty)$ |
| Signum Function | $\operatorname{sgn}(x) = \frac{\|x\|}{x}$ ($x \neq 0$), $0$ ($x = 0$) | Domain $\mathbb{R}$, Range $\{-1, 0, 1\}$ |
| Signum–Modulus Identity | $(\operatorname{sgn}(x))x = \|x\|$ | Valid for all $x \in \mathbb{R}$ |
| Greatest Integer (GIF) | $[x] \le x < [x] + 1$ and $x - 1 < [x] \le x$ | Domain $\mathbb{R}$, Range $I$ |
| GIF Integer Shift | $[x + m] = [x] + m$ | Valid for $m \in I$ |
| GIF Negative Sum | $[x] + [-x] = 0$ ($x \in I$), $-1$ ($x \notin I$) | All $x \in \mathbb{R}$ |
| Fractional Part | $\{x\} = x - [x]$, period $1$ | Domain $\mathbb{R}$, Range $[0, 1)$ |
| Fractional Shift | $\{x + m\} = \{x\}$ | Valid for $m \in I$ |
| Fractional Negative Sum | $\{x\} + \{-x\} = 0$ ($x \in I$), $1$ ($x \notin I$) | All $x \in \mathbb{R}$ |
| Identity Function | $I_A(x) = x$ | Bijection on $\mathbb{R}$ |
| Constant Function | $f(x) = c$ | Singleton range $\{c\}$ |

## Common Mistakes and JEE Traps

1. **Treating $[-3.7]$ as $-3$ and $\{-3.7\}$ as $-0.7$:**
   - **Wrong:** $[-3.7] = -3$, $\{-3.7\} = -0.7$.
   - **Right:** $[x]$ rounds *down* (to the left on the number line), so $[-3.7] = -4$ and $\{-3.7\} = -3.7 - (-4) = 0.3 \in [0, 1)$.

2. **Assuming $\operatorname{sgn}(x) = \frac{|x|}{x}$ at $x = 0$:**
   - **Wrong:** Writing $\operatorname{sgn}(x) = \frac{|x|}{x}$ for all $x \in \mathbb{R}$.
   - **Right:** $\frac{|x|}{x}$ is undefined at $x = 0$; $\operatorname{sgn}(0) = 0$ must be stated separately.

3. **Forgetting to check case conditions in modulus/GIF equations:**
   - **Wrong:** Accepting $[x] = -1$ from $2x - 1 = 3[x] + 2\{x\}$ without checking $x > \frac{1}{2}$.
   - **Right:** Always verify that any candidate solution satisfies the interval assumption of its case.

4. **Claiming $[x] + [-x] = 0$ for all real $x$:**
   - **Wrong:** Canceling $[x] + [-x]$ to $0$ for non-integers.
   - **Right:** $[x] + [-x] = 0$ only when $x$ is an integer; otherwise $[x] + [-x] = -1$.

## Quick Check (Try It Yourself)

1. Find the value of $[2.9] + [-2.9] + \{2.9\} + \{-2.9\}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $2.9 \notin I$:
- $[2.9] + [-2.9] = 2 + (-3) = -1$.
- $\{2.9\} + \{-2.9\} = 0.9 + 0.1 = 1$.

Adding them gives:

$$(-1) + 1 = 0$$

(In general, $[x] + [-x] + \{x\} + \{-x\} = x + (-x) = 0$ for all $x \in \mathbb{R}$.)

</details>

2. Find the domain of $f(x) = \frac{1}{\sqrt{[x] - x}}$.

<details>
<summary>Show Answer & Explanation</summary>

For the function to be real and defined, we need $[x] - x > 0$, i.e., $x - [x] < 0$, or $\{x\} < 0$.
However, $\{x\} \in [0, 1)$ for every $x \in \mathbb{R}$, so $\{x\} < 0$ is never satisfied.
Therefore, the domain is the empty set $\phi$.

</details>

3. If $g(x) = ax^5 + bx^3 + cx + 4$ ($a, b, c \in \mathbb{R}$) and $g(5) = 10$, find $g(-5)$.

<details>
<summary>Show Answer & Explanation</summary>

Write $g(x) - 4 = ax^5 + bx^3 + cx$, which is an odd function. Therefore:

$$g(-x) - 4 = -(g(x) - 4) \implies g(-x) + g(x) = 8$$

Putting $x = 5$:

$$g(-5) + g(5) = 8 \implies g(-5) + 10 = 8 \implies g(-5) = -2$$

</details>

