## Introduction

Every function you will encounter in JEE Calculus whether it is a simple parabola, a rational expression with holes and asymptotes, a periodic wave, or a rapid growth curve belongs to one of five core families: **polynomial**, **algebraic**, **rational**, **trigonometric**, and **exponential/logarithmic** functions. Mastering their exact definitions, domains, ranges, and graphical symmetries gives you an instant structural map of how any expression behaves before you even differentiate or integrate it.

Think of these families as the "building blocks" of mathematics, arranged from simplest to richest. Polynomials use only addition, subtraction, and multiplication with non-negative integer powers. Rational functions add division. Algebraic functions add roots (radicals). Anything beyond those operations such as trigonometric, exponential, and logarithmic functions steps into the world of **transcendental functions**.

**Prerequisites:** Basic set notation (real numbers $\mathbb{R}$, positive reals $\mathbb{R}^+$, integers $I$ or $\mathbb{Z}$, interval notation), solving linear and quadratic inequalities, and elementary trigonometry.

```mermaid
flowchart TD
    A["All Real Functions"] --> B["Algebraic Functions"]
    A --> C["Transcendental Functions"]
    B --> D["Rational Functions g(x)/h(x)"]
    B --> E["Irrational Algebraic Functions (with radicals)"]
    D --> F["Polynomial Functions (h(x) = 1)"]
    C --> G["Trigonometric Functions"]
    C --> H["Exponential & Logarithmic Functions"]
```

---

## Polynomial Functions

A **polynomial function** is the cleanest type of function in algebra: you take a variable $x$, raise it only to non-negative integer powers, multiply by real constants, and add the terms together. Because there is no division by $x$ and no square roots, a polynomial is defined for every real number $x \in \mathbb{R}$.

### Definition and Degree

A function $f$ defined by

$$
f(x) = a_0 x^n + a_1 x^{n-1} + a_2 x^{n-2} + \dots + a_{n-1} x + a_n
$$

where $n$ is a **non-negative integer**, $a_0, a_1, a_2, \dots, a_n \in \mathbb{R}$, and $a_0 \neq 0$, is called a **polynomial function of degree $n$**.

- If $n$ is **odd**, $f(x)$ is an **odd-degree polynomial**.
- If $n$ is **even**, $f(x)$ is an **even-degree polynomial**.

### Key Properties of Polynomials

1. **Range of an odd-degree polynomial:** Always $\mathbb{R}$. As $x \to \infty$ and $x \to -\infty$, the leading term $a_0 x^n$ (with $n$ odd) drives the output to opposite infinities ($+\infty$ and $-\infty$). Since a polynomial is continuous everywhere, it hits every real number in between.
2. **Range of an even-degree polynomial:** Never $\mathbb{R}$. Because $x^n \ge 0$ for large $|x|$ when $n$ is even, both ends ($x \to \pm\infty$) go to $+\infty$ (if $a_0 > 0$) or both go to $-\infty$ (if $a_0 < 0$). Thus the function is always bounded either from below or from above.
3. **Odd linear function:** A polynomial of degree $1$ with no constant term, $f(x) = ax$ ($a \neq 0$). It satisfies $f(-x) = -f(x)$ and passes through the origin.
4. **Linear polynomial:** $f(x) = ax + b$ ($a \neq 0$), which has degree $1$.
5. **Constant polynomial:** $f(x) = c$ ($c \neq 0$) is a non-linear polynomial of **degree $0$**.
6. **Zero polynomial:** $f(x) = 0$ is a polynomial, but its **degree is not defined** (because $0 = 0 \cdot x^k$ for any $k$).

| Polynomial Type | Standard Form | Condition | Degree | Range |
| :--- | :--- | :--- | :--- | :--- |
| Zero polynomial | $f(x) = 0$ |   | Not defined | $\{0\}$ |
| Constant polynomial | $f(x) = c$ | $c \neq 0$ | $0$ | $\{c\}$ |
| Odd linear function | $f(x) = ax$ | $a \neq 0$ | $1$ | $\mathbb{R}$ |
| Linear polynomial | $f(x) = ax + b$ | $a \neq 0$ | $1$ | $\mathbb{R}$ |
| Odd-degree polynomial | $\sum_{k=0}^n a_k x^{n-k}$ | $a_0 \neq 0$, $n$ odd | $n$ | $\mathbb{R}$ |
| Even-degree polynomial | $\sum_{k=0}^n a_k x^{n-k}$ | $a_0 \neq 0$, $n$ even | $n$ | Never $\mathbb{R}$ |

### The Four Polynomials Satisfying $f(x)f(1/x) = f(x) + f(1/x)$

A classic JEE functional relation states that for all $x \neq 0$:

$$
f(x) f\left(\frac{1}{x}\right) = f(x) + f\left(\frac{1}{x}\right)
$$

There are **exactly four** types of polynomial functions satisfying this relation:

1. $f(x) = 0$
2. $f(x) = 2$
3. $f(x) = x^n + 1$, where $n$ is a positive integer
4. $f(x) = 1 - x^n$, where $n$ is a positive integer

**Step-by-step derivation:**

1. Rearrange the given equation by subtracting $f(x) + f(1/x)$ from both sides and adding $1$:

$$
f(x) f\left(\frac{1}{x}\right) - f(x) - f\left(\frac{1}{x}\right) + 1 = 1
$$

2. Factor the left-hand side:

$$
\big(f(x) - 1\big)\left(f\left(\frac{1}{x}\right) - 1\right) = 1
$$

3. Define a new polynomial $g(x) = f(x) - 1$. Then $g(x) g(1/x) = 1$.
4. **Case 1 ($g(x)$ is constant):** Let $g(x) = c$. Then $c^2 = 1 \implies c = 1$ or $c = -1$.
   - If $c = -1$, $f(x) - 1 = -1 \implies f(x) = 0$.
   - If $c = 1$, $f(x) - 1 = 1 \implies f(x) = 2$.
5. **Case 2 ($g(x)$ has degree $n \ge 1$):** Since $g(x)$ is a polynomial and $g(x) g(1/x) = 1$, $g(x)$ can have no non-zero roots (otherwise $g(1/x)$ would need a pole to cancel, impossible for a polynomial). Thus $g(x) = c x^n$, which gives $(c x^n)(c x^{-n}) = c^2 = 1 \implies c = \pm 1$.
   - If $g(x) = x^n$, then $f(x) = x^n + 1$.
   - If $g(x) = -x^n$, then $f(x) = 1 - x^n$.

### Example 1: Identifying Onto Behavior of an Odd-Degree Polynomial

Determine whether $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = -x^3 + 3x^2 - 2x + 4$ is onto or into.

**Idea / Strategy:** Check the degree of the polynomial and compare its range with the given codomain $\mathbb{R}$.

1. The highest power of $x$ is $3$ with leading coefficient $-1 \neq 0$, so $f(x)$ is a polynomial of odd degree ($n = 3$).
2. Every odd-degree polynomial has range $\mathbb{R}$.
3. Here, the codomain is also $\mathbb{R}$. Since $\text{Range} = \text{Codomain}$, the function $f(x)$ is **onto** (surjective).

### Example 2: Range of an Even-Degree Polynomial on a Restricted Interval

Find the range of the quadratic polynomial $f(x) = x^2 - 2x + 3$ for $x \in [1]$.

**Idea / Strategy:** Complete the square to locate the vertex of the parabola and evaluate at the endpoints of $[1]$.

1. Rewrite $f(x)$ by completing the square:

$$
f(x) = (x^2 - 2x + 1) + 2 = (x - 1)^2 + 2
$$

2. Since $(x - 1)^2 \ge 0$, the minimum value occurs at $x = 1 \in [1]$, giving $f(1) = 2$.
3. At the endpoints of $[1]$: $f(0) = (0 - 1)^2 + 2 = 3$ and $f(2) = (2 - 1)^2 + 2 = 3$.
4. Therefore, the range of $f(x)$ on $[1]$ is $[1, 2]$.

### Example 3: Polynomial Remainder and Linear Polynomials

Let $f(x) = x^{135} + x^{125} - x^{115} + x^5 + 1$. If $f(x)$ is divided by $x^3 - x$, the remainder is a polynomial $g(x)$. Determine $g(x)$ and classify whether $g: \mathbb{R} \to \mathbb{R}$ is one-one/many-one and onto/into.

**Idea / Strategy:** Division by a cubic $x^3 - x = x(x-1)(x+1)$ leaves a remainder of degree at most $2$. Evaluate at the roots $x = 0, 1, -1$ to solve for the coefficients.

1. Write the division algorithm identity:

$$
f(x) = (x^3 - x)Q(x) + ax^2 + bx + c
$$

where $g(x) = ax^2 + bx + c$ is the remainder.
2. Substitute $x = 0$:

$$
f(0) = 1 = 0 + c \implies c = 1
$$

3. Substitute $x = 1$:

$$
f(1) = 1 + 1 - 1 + 1 + 1 = 3 \implies a + b + c = 3
$$

4. Substitute $x = -1$:

$$
f(-1) = (-1)^{135} + (-1)^{125} - (-1)^{115} + (-1)^5 + 1 = -1 - 1 + 1 - 1 + 1 = -1 \implies a - b + c = -1
$$

5. Subtracting $a - b + c = -1$ from $a + b + c = 3$ gives $2b = 4 \implies b = 2$.
6. Substituting $b = 2$ and $c = 1$ into $a + b + c = 3$ gives $a = 0$.
7. Thus $g(x) = 2x + 1$, which is a **linear polynomial**. Since it is strictly increasing with range $\mathbb{R}$, $g(x)$ is both **one-one** and **onto**.

### Example 4: Sign Analysis of a High-Degree Polynomial (JEE Level)

Find the domain of $f(x) = (x^{12} - x^9 + x^4 - x + 1)^{-1/2}$.

**Idea / Strategy:** Rewrite as $\frac{1}{\sqrt{x^{12} - x^9 + x^4 - x + 1}}$, so we require $D_r = x^{12} - x^9 + x^4 - x + 1 > 0$. Test the sign of $D_r$ across three regions: $x \le 0$, $0 < x < 1$, and $x \ge 1$.

1. **For $x \le 0$:** Here $x^{12} \ge 0$, $-x^9 \ge 0$, $x^4 \ge 0$, $-x \ge 0$, and $+1 > 0$. Every term is non-negative and the constant is $1$, so $D_r > 0$.
2. **For $x \ge 1$:** Group the terms as $(x^{12} - x^9) + (x^4 - x) + 1$. Since $x \ge 1$, we have $x^{12} \ge x^9$ and $x^4 \ge x$, so both parentheses are $\ge 0$. Adding $1$ gives $D_r > 0$.
3. **For $0 < x < 1$:** Regroup the terms as $x^{12} + (x^4 - x^9) + (1 - x)$. Since $0 < x < 1$, higher powers are smaller, so $x^4 > x^9$ and $1 - x > 0$. All three parts are strictly positive, so $D_r > 0$.
4. Since $D_r > 0$ for all $x \in \mathbb{R}$, the domain is $(-\infty, \infty)$ or $\mathbb{R}$.

---

## Algebraic and Transcendental Functions

### Definition of an Algebraic Function

A variable $y$ is called an **algebraic function** of $x$ if it satisfies an algebraic equation of the form:

$$
P_0(x) y^n + P_1(x) y^{n-1} + \dots + P_{n-1}(x) y + P_n(x) = 0
$$

where $n$ is a positive integer and $P_0(x), P_1(x), \dots, P_n(x)$ are polynomials in $x$. For example, the implicit relation $x^3 + y^3 - 3xy = 0$ defines $y$ as an algebraic function of $x$.

Equivalently, a function $f$ is algebraic if it can be constructed using a **finite number of algebraic operations** addition, subtraction, multiplication, division, and taking radicals applied to polynomials.

Examples of algebraic functions:
- $f(x) = \sqrt{x^2 + 1}$
- $g(x) = \frac{x^4 - 16x^2}{x + \sqrt{x}} + (x - 2)\sqrt[2]{x + 1}$

**Key Classifications:**
- Every polynomial function is an algebraic function, but the converse is **not** true (e.g., $\sqrt{x^2 + 1}$ is algebraic but not a polynomial).
- A function that is **not** algebraic is called a **Transcendental Function** (such as $\sin x$, $a^x$, and $\log_a x$).

### Basic Algebraic Functions: Domains, Ranges, and Graphs

| Function | Equation | Domain | Range | Key Graphical Feature |
| :--- | :--- | :--- | :--- | :--- |
| Square function | $y = x^2$ | $\mathbb{R}$ | $\mathbb{R}^+ \cup \{0\}$ or $[0, \infty)$ | Upward parabola with vertex at $(0, 0)$, symmetric about $y$-axis |
| Reciprocal function | $y = \frac{1}{x}$ | $\mathbb{R} - \{0\}$ (or $\mathbb{R}_0$) | $\mathbb{R} - \{0\}$ | Rectangular hyperbola in Quadrants I and III, asymptotic to both axes |
| Inverse square function | $y = \frac{1}{x^2}$ | $\mathbb{R} - \{0\}$ (or $\mathbb{R}_0$) | $\mathbb{R}^+$ or $(0, \infty)$ | Symmetric about $y$-axis, lies strictly above the $x$-axis |
| Cube function | $y = x^3$ | $\mathbb{R}$ | $\mathbb{R}$ | Strictly increasing curve through $(0, 0)$, symmetric about the origin |

![Graph of the rectangular hyperbola y = 1/x showing branches in the first and third quadrants](assets/reciprocal-involution.webp)
*Figure: Graph of the reciprocal algebraic function y = 1/x, which is undefined at x = 0 and never equals y = 0.*

### Example 5: Domain of a Radical Algebraic Function

Find the domain of $y = \sqrt{5 - 2x}$.

**Idea / Strategy:** An even root requires the expression inside the radical to be non-negative.

1. Set the radicand $\ge 0$:

$$
5 - 2x \ge 0
$$

2. Solve for $x$:

$$
2x \le 5 \implies x \le \frac{5}{2}
$$

3. Therefore, the domain is $\left(-\infty, \frac{5}{2}\right]$.

### Example 6: Domain Trap with Radicals and Absolute Value

Find the domain of $y = \frac{1}{\sqrt{x - |x|}}$.

**Idea / Strategy:** Because the square root is in the denominator, the expression inside must be **strictly positive** ($> 0$), not $\ge 0$.

1. Require $x - |x| > 0$, which rearranges to $|x| < x$.
2. Recall the definition of $|x|$:
   - If $x \ge 0$, then $|x| = x$, so $|x| < x$ becomes $x < x$, which is false.
   - If $x < 0$, then $|x| = -x > 0 > x$, so $|x| < x$ is also false.
3. No real number $x$ satisfies $|x| < x$. Hence, the domain is the empty set $\phi$.

---

## Rational Functions

A **rational function** is the ratio of two polynomials, provided the denominator is not the zero polynomial:

$$
y = f(x) = \frac{g(x)}{h(x)}, \quad h(x) \neq 0
$$

where $g(x)$ and $h(x)$ are polynomials in $x$.

- **Domain:** All real numbers except where the denominator vanishes:

$$
\text{Domain} = \mathbb{R} - \{x \mid h(x) = 0\}
$$

- **Classification note:** Any rational function is automatically an algebraic function (since $h(x) y - g(x) = 0$ is a degree-$1$ algebraic equation in $y$).

### Example 7: Checking Whether Two Rational Functions Are Identical

Determine whether the following pairs of functions are identical:
(a) $f(x) = \frac{1}{x}$ and $g(x) = \frac{x}{x^2}$
(b) $f(x) = x$ and $g(x) = \frac{x^2}{x}$

**Idea / Strategy:** Two functions are identical if and only if they have the exact same domain, codomain, and output value at every point in that domain.

1. **Part (a):**
   - Domain of $f(x) = \frac{1}{x}$ is $\mathbb{R} - \{0\}$.
   - Domain of $g(x) = \frac{x}{x^2}$ is also $\mathbb{R} - \{0\}$ (since $x^2 = 0 \iff x = 0$).
   - For all $x \neq 0$, $\frac{x}{x^2} = \frac{1}{x}$. Thus $f(x)$ and $g(x)$ are **identical**.
2. **Part (b):**
   - Domain of $f(x) = x$ is $\mathbb{R}$ (defined at $x = 0$).
   - Domain of $g(x) = \frac{x^2}{x}$ is $\mathbb{R} - \{0\}$ (undefined at $x = 0$).
   - Since their domains differ at $x = 0$, $f(x)$ and $g(x)$ are **not identical**.

### Example 8: Range of a Quadratic-over-Quadratic Rational Function

Find the range of $f(x) = \frac{x^2 + x + 1}{x^2 + x - 1}$.

**Idea / Strategy:** Check for common factors between numerator and denominator (none here), cross-multiply to form a quadratic in $x$, handle the case where the $x^2$ coefficient becomes $0$, and apply the discriminant condition $D \ge 0$ for real $x$.

1. Let $y = \frac{x^2 + x + 1}{x^2 + x - 1}$. Note that $x^2 + x + 1$ and $x^2 + x - 1$ share no common factor.
2. Cross-multiply:

$$
y(x^2 + x - 1) = x^2 + x + 1
$$

$$
(y - 1)x^2 + (y - 1)x - (y + 1) = 0
$$

3. **Check $y = 1$:** Substituting $y = 1$ gives $0 \cdot x^2 + 0 \cdot x - 2 = 0 \implies -2 = 0$, which is impossible. So $y \neq 1$.
4. **For $y \neq 1$:** This is a quadratic in $x$. Since $x$ must be real, its discriminant must satisfy $D \ge 0$:

$$
D = (y - 1)^2 - 4(y - 1)(-y - 1) \ge 0
$$

$$
(y - 1)\big[(y - 1) + 4(y + 1)\big] \ge 0
$$

$$
(y - 1)(5y + 3) \ge 0
$$

5. Using a sign chart for $(y - 1)(5y + 3) \ge 0$ with critical points $y = -\frac{3}{5}$ and $y = 1$:
   - $y \le -\frac{3}{5}$ or $y \ge 1$.
6. Since $y \neq 1$, the range is $\left(-\infty, -\frac{3}{5}\right] \cup (1, \infty)$.

### Example 9: Rational Function with a Removable Discontinuity (JEE Level)

Find the number of integers in the range of $f(x) = \frac{x^3 + 2x^2 + 3x + 2}{x^3 + 2x^2 + 2x + 1}$ where $x \in \mathbb{R} - \{0\}$.

**Idea / Strategy:** Factor both cubics first! If a factor cancels, track the excluded $x$-values carefully and remove their corresponding $y$-values from the final range.

1. Notice $x = -1$ is a root of both numerator and denominator:

$$
f(x) = \frac{(x + 1)(x^2 + x + 2)}{(x + 1)(x^2 + x + 1)}, \quad x \in \mathbb{R} - \{0\}
$$

2. Cancel $(x + 1)$ while recording the restriction $x \neq -1$ (alongside $x \neq 0$):

$$
f(x) = \frac{x^2 + x + 2}{x^2 + x + 1}, \quad x \in \mathbb{R} - \{0, -1\}
$$

3. Set $y = \frac{x^2 + x + 2}{x^2 + x + 1}$ and cross-multiply:

$$
(y - 1)x^2 + (y - 1)x + (y - 2) = 0
$$

4. **Check $y = 1$:** Gives $-1 = 0$, impossible, so $y \neq 1$.
5. **For $y \neq 1$:** Require $D \ge 0$ for real $x$:

$$
(y - 1)^2 - 4(y - 1)(y - 2) \ge 0
$$

$$
(y - 1)\big[(y - 1) - 4(y - 2)\big] \ge 0 \implies (y - 1)(-3y + 7) \ge 0 \implies 1 < y \le \frac{7}{3}
$$

6. **Check excluded domain points ($x = 0, -1$):**
   If $y = 2$, then $2 = \frac{x^2 + x + 2}{x^2 + x + 1} \implies x^2 + x = 0 \implies x = 0$ or $x = -1$. Both $x$-values are excluded from the domain, so $y = 2$ can never be attained.
7. Therefore, the range is $\left(1, \frac{7}{3}\right] - \{2\}$. Since the only integer in $(1, 2.333\dots]$ is $2$ and $2$ is excluded, there are **$0$ integers** in the range.

---

## Trigonometric Functions

Trigonometric functions are **transcendental** and **periodic** their values repeat after a fixed horizontal interval called the **period**.

![Plot of y = sin(x) and y = cos(x) over one period from 0 to 2pi](assets/sine-cosine-period.webp)
*Figure: One full period (0 to 2pi) of the sine and cosine functions, both bounded in range between -1 and 1.*

| Function | Formula | Domain | Range | Period |
| :--- | :--- | :--- | :--- | :--- |
| Sine | $f(x) = \sin x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ |
| Cosine | $f(x) = \cos x$ | $\mathbb{R}$ | $[-1, 1]$ | $2\pi$ |
| Tangent | $f(x) = \tan x$ | $\mathbb{R} - \left\{x \mid x = (2n + 1)\frac{\pi}{2}, n \in I\right\}$ | $\mathbb{R}$ | $\pi$ |
| Cosecant | $f(x) = \operatorname{cosec} x$ | $\mathbb{R} - \{x \mid x = n\pi, n \in I\}$ | $\mathbb{R} - (-1, 1)$ | $2\pi$ |
| Secant | $f(x) = \sec x$ | $\mathbb{R} - \left\{x \mid x = (2n + 1)\frac{\pi}{2}, n \in I\right\}$ | $\mathbb{R} - (-1, 1)$ | $2\pi$ |
| Cotangent | $f(x) = \cot x$ | $\mathbb{R} - \{x \mid x = n\pi, n \in I\}$ | $\mathbb{R}$ | $\pi$ |

**Useful Range Observations:**
- $\sin^2 x$, $\cos^2 x$, $|\sin x|$, $|\cos x|$ have range $[3]$.
- $\tan^2 x$, $\cot^2 x$, $|\tan x|$, $|\cot x|$ have range $[0, \infty)$.
- $\sec^2 x$, $\operatorname{cosec}^2 x$, $|\sec x|$, $|\operatorname{cosec} x|$ have range $[1, \infty)$.
- $y = a \sin x + b \cos x$ has range $\left[-\sqrt{a^2 + b^2}, \sqrt{a^2 + b^2}\right]$.

### Example 10: Range of a Shifted Cosine Function

Find the range of $f(x) = 3 - \cos x$.

**Idea / Strategy:** Start from the standard bound $-1 \le \cos x \le 1$ and apply the operations step by step.

1. We know $-1 \le \cos x \le 1$ for all $x \in \mathbb{R}$.
2. Multiply by $-1$ (reversing the inequalities):

$$-1 \le -\cos x \le 1$$

3. Add $3$ to all parts:

$$2 \le 3 - \cos x \le 4$$

4. Thus, the range of $f(x)$ is $[1, 4]$.

### Example 11: Range of a Trigonometric Fraction

Find the range of $f(x) = \frac{1}{8 - 3\sin x}$.

**Idea / Strategy:** Bound the denominator $8 - 3\sin x$ first. Since it stays strictly positive, taking reciprocals simply reverses the inequality direction.

1. Since $-1 \le \sin x \le 1$, multiplying by $-3$ gives $-3 \le -3\sin x \le 3$.
2. Add $8$ to all parts:

$$5 \le 8 - 3\sin x \le 11$$

3. Because $8 - 3\sin x > 0$ everywhere, take reciprocals and reverse the inequalities:

$$\frac{1}{11} \le \frac{1}{8 - 3\sin x} \le \frac{1}{5}$$

4. Therefore, the range of $f(x)$ is $\left[\frac{1}{11}, \frac{1}{5}\right]$.

### Example 12: Piecewise Trigonometric Expression with Modulus (JEE Level)

If the range of $f(x) = \big|\sin x |\cos x| + \cos x |\sin x|\big|$ is $[a, b]$, find $a + b$.

**Idea / Strategy:** Split $[0, 2\pi]$ into quadrants to remove the inner absolute values $|\cos x|$ and $|\sin x|$, then simplify using $\sin 2x = 2\sin x \cos x$.

1. Because $f(x)$ is periodic with period $2\pi$, analyze $x \in [0, 2\pi]$:
   - **Quadrant I ($0 \le x < \frac{\pi}{2}$):** $\sin x \ge 0, \cos x > 0 \implies |\sin x \cos x + \cos x \sin x| = |\sin 2x| = \sin 2x \in [3]$.
   - **Quadrant II ($\frac{\pi}{2} \le x < \pi$):** $\sin x > 0, \cos x \le 0 \implies |\sin x (-\cos x) + \cos x \sin x| = |0| = 0$.
   - **Quadrant III ($\pi \le x < \frac{3\pi}{2}$):** $\sin x \le 0, \cos x < 0 \implies |\sin x (-\cos x) + \cos x (-\sin x)| = |- \sin 2x| \in [3]$.
   - **Quadrant IV ($\frac{3\pi}{2} \le x \le 2\pi$):** $\sin x \le 0, \cos x \ge 0 \implies |\sin x \cos x + \cos x (-\sin x)| = |0| = 0$.
2. Taking the union over all quadrants, the range of $f(x)$ is $[3]$.
3. Thus $a = 0$, $b = 1$, and $a + b = 1$.

---

## Exponential and Logarithmic Functions

![Graphs of an exponential function and its inverse logarithmic function reflected across the line y = x](assets/exp-log-symmetry.webp)
*Figure: Mirror symmetry of the exponential function and its inverse logarithmic function about the line y = x.*

### Definitions, Domains, Ranges, and Mirror Symmetry

- **Exponential function:** $f(x) = a^x$ where $a > 0$, $a \neq 1$, and $x \in \mathbb{R}$.
  - **Domain:** $\mathbb{R}$
  - **Range:** $\mathbb{R}^+$ or $(0, \infty)$
- **Logarithmic function:** The inverse of the exponential function, $g(x) = \log_a x$ ($a > 0$, $a \neq 1$).
  - **Domain:** $\mathbb{R}^+$ or $(0, \infty)$
  - **Range:** $\mathbb{R}$

Because $f(x) = a^x$ and $g(x) = \log_a x$ are **inverses of each other**, their graphs are **mirror images of each other about the line $y = x$**:

- **Case 1 ($a > 1$):** Both $a^x$ and $\log_a x$ are **strictly increasing**. $a^x$ passes through $(0, 1)$ and approaches $0$ as $x \to -\infty$; $\log_a x$ passes through $(1, 0)$ and approaches $-\infty$ as $x \to 0^+$.
- **Case 2 ($0 < a < 1$):** Both $a^x$ and $\log_a x$ are **strictly decreasing**. $a^x$ passes through $(0, 1)$ and approaches $0$ as $x \to +\infty$; $\log_a x$ passes through $(1, 0)$ and approaches $+\infty$ as $x \to 0^+$. In this case, the two curves intersect on the line $y = x$.

### Special Exponential and Logarithmic Forms

1. **$f(x) = a^{1/x}$ ($a > 0$, $a \neq 1$):**
   - **Domain:** $\mathbb{R} - \{0\}$ (since $1/x$ is undefined at $x = 0$).
   - **Range:** $\mathbb{R}^+ - \{1\}$ (since $1/x$ can take any non-zero real value, $a^{1/x}$ can take any positive value except $a^0 = 1$).
2. **$f(x) = \log_x a = \frac{1}{\log_a x}$ ($a > 0$, $a \neq 1$):**
   - **Domain:** $\mathbb{R}^+ - \{1\}$ (base $x$ must satisfy $x > 0$ and $x \neq 1$).
   - **Range:** $\mathbb{R} - \{0\}$ (since $\log_a x \in \mathbb{R} - \{0\}$, its reciprocal also spans $\mathbb{R} - \{0\}$).

### Example 13: Domain of an Implicit Exponential Equation

Find the domain of definition of the function $y(x)$ given by $2^x + 2^y = 2$.

**Idea / Strategy:** Isolate $2^y$ and use the fact that an exponential expression $2^y$ is always strictly positive.

1. Rearrange to express $2^y$ in terms of $x$:

$$2^y = 2 - 2^x$$

2. Since $2^y > 0$ for all real $y$, we must have:

$$2 - 2^x > 0 \implies 2^x < 2^1$$

3. Because the base $2 > 1$, the exponential function is strictly increasing, so we preserve the inequality direction:

$$x < 1$$

4. Therefore, the domain is $(-\infty, 1)$.

### Example 14: When Two Logarithmic Functions Are Identical

Find the interval of $x$ for which $f(x) = \log(x - 1) - \log(x - 2)$ and $g(x) = \log\left(\frac{x - 1}{x - 2}\right)$ are identical.

**Idea / Strategy:** Two functions are identical on the intersection of their domains where their formulas agree. Compute the domain of each separately.

1. **Domain of $f(x)$:** Both arguments must be positive:
   $x - 1 > 0$ and $x - 2 > 0 \implies x > 1$ and $x > 2 \implies x \in (2, \infty)$.
2. **Domain of $g(x)$:** The ratio must be positive:

$$\frac{x - 1}{x - 2} > 0 \implies x \in (-\infty, 1) \cup (2, \infty)$$

3. On $(2, \infty)$, both $x - 1 > 0$ and $x - 2 > 0$, so $\log(x - 1) - \log(x - 2) = \log\left(\frac{x - 1}{x - 2}\right)$ holds identically.
4. Hence, the two functions are identical for $x \in (2, \infty)$.

### Example 15: Combined Rational and Logarithmic Domain (JEE Level)

Find the domain of definition of $f(x) = \frac{3}{4 - x^2} + \log_{10}(x^3 - x)$.

**Idea / Strategy:** Intersect the non-zero denominator condition $4 - x^2 \neq 0$ with the positive logarithm argument condition $x^3 - x > 0$.

1. **Denominator condition:**

$$4 - x^2 \neq 0 \implies x \neq \pm 2$$

2. **Logarithm argument condition:** Factor $x^3 - x$:

$$x^3 - x = x(x - 1)(x + 1) > 0$$

3. Use a sign chart with critical points $-1, 0, 1$:
   - For $x < -1$: $(-)(-)(-) = -$
   - For $-1 < x < 0$: $(-)(-)(+) = +$
   - For $0 < x < 1$: $(+)(-)(+) = -$
   - For $x > 1$: $(+)(+)(+) = +$
   Thus $x \in (-1, 0) \cup (1, \infty)$.
4. Exclude $x = 2$ (note $x = -2$ is already outside $(-1, 0) \cup (1, \infty)$):

$$\text{Domain} = (-1, 0) \cup (1, 2) \cup (2, \infty)$$

---

## Quick Formula Summary

| Concept | Formula / Form | Condition / Domain |
| :--- | :--- | :--- |
| Polynomial of degree $n$ | $f(x) = a_0 x^n + \dots + a_n$ | $n \in \{0, 1, 2, \dots\}$, $a_0 \neq 0$; Domain $\mathbb{R}$ |
| Odd-degree polynomial range | $\text{Range} = \mathbb{R}$ | $n$ odd ($n \ge 1$) |
| Even-degree polynomial range | $\text{Range} \neq \mathbb{R}$ | $n$ even |
| Constant vs. Zero polynomial | $f(x) = c$ (deg $0$); $f(x) = 0$ (deg undefined) | $c \neq 0$ for degree $0$ |
| Functional relation $f(x)f(1/x) = f(x) + f(1/x)$ | $0$, $2$, $x^n + 1$, $1 - x^n$ | $n \in \mathbb{Z}^+$ |
| Algebraic function | $P_0(x)y^n + \dots + P_n(x) = 0$ | $P_k(x)$ are polynomials, $n \in \mathbb{Z}^+$ |
| Rational function | $f(x) = \frac{g(x)}{h(x)}$ | $g, h$ polynomials, $h(x) \neq 0$; Domain $\mathbb{R} - \{x \mid h(x) = 0\}$ |
| $\sin x$, $\cos x$ | Period $2\pi$, Range $[-1, 1]$ | Domain $\mathbb{R}$ |
| $\tan x$, $\cot x$ | Period $\pi$, Range $\mathbb{R}$ | $\tan x$: $\mathbb{R} - \{(2n+1)\frac{\pi}{2}\}$; $\cot x$: $\mathbb{R} - \{n\pi\}$ |
| $\sec x$, $\operatorname{cosec} x$ | Period $2\pi$, Range $\mathbb{R} - (-1, 1)$ | $\sec x$: $\mathbb{R} - \{(2n+1)\frac{\pi}{2}\}$; $\operatorname{cosec} x$: $\mathbb{R} - \{n\pi\}$ |
| Exponential $a^x$ | Range $\mathbb{R}^+$ | $a > 0, a \neq 1$; Domain $\mathbb{R}$ |
| Logarithmic $\log_a x$ | Range $\mathbb{R}$, mirror of $a^x$ about $y = x$ | $a > 0, a \neq 1$; Domain $\mathbb{R}^+$ |
| Special forms $a^{1/x}$ and $\log_x a$ | $a^{1/x}$: Range $\mathbb{R}^+ - \{1\}$; $\log_x a$: Range $\mathbb{R} - \{0\}$ | $a^{1/x}$: $\mathbb{R} - \{0\}$; $\log_x a$: $\mathbb{R}^+ - \{1\}$ |

---

## Common Mistakes and JEE Traps

1. **Assigning degree $0$ to the zero polynomial:**
   - **Wrong:** Saying $f(x) = 0$ has degree $0$.
   - **Right:** Only non-zero constant polynomials $f(x) = c$ ($c \neq 0$) have degree $0$. The degree of $f(x) = 0$ is **not defined**.

2. **Forgetting excluded points after canceling factors in rational functions:**
   - **Wrong:** Simplifying $f(x) = \frac{x^2}{x}$ to $f(x) = x$ and claiming its domain is $\mathbb{R}$.
   - **Right:** Always determine the domain *before* canceling common factors. Here $x \neq 0$, so $f(x) = \frac{x^2}{x}$ is not identical to $g(x) = x$, and any $y$-value corresponding to an excluded $x$ must be removed from the range.

3. **Assuming $\log(A) - \log(B)$ and $\log(A/B)$ have the same domain:**
   - **Wrong:** Treating $\log(x - 1) - \log(x - 2)$ as defined whenever $\frac{x - 1}{x - 2} > 0$.
   - **Right:** $\log(x - 1) - \log(x - 2)$ requires $x - 1 > 0$ **and** $x - 2 > 0$ separately ($x > 2$), whereas $\log\left(\frac{x - 1}{x - 2}\right)$ allows both to be negative ($x < 1$).

4. **Missing $1$ in the range of $a^{1/x}$ or domain of $\log_x a$:**
   - **Wrong:** Writing the range of $f(x) = a^{1/x}$ ($a > 0, a \neq 1$) as $(0, \infty)$.
   - **Right:** Because $1/x$ can never equal $0$, $a^{1/x}$ can never equal $a^0 = 1$, so the range is $\mathbb{R}^+ - \{1\}$.

---

## Quick Check (Try It Yourself)

**Question 1:** A polynomial $f(x)$ satisfies $f(x) f\left(\frac{1}{x}\right) = f(x) + f\left(\frac{1}{x}\right)$ for all $x \neq 0$, and $f(2) = -7$. Find $f(3)$.

<details>
<summary>Show Answer & Explanation</summary>

The four polynomial solutions to $f(x) f\left(\frac{1}{x}\right) = f(x) + f\left(\frac{1}{x}\right)$ are $0$, $2$, $x^n + 1$, and $1 - x^n$ ($n \in \mathbb{Z}^+$).

Since $f(2) = -7 < 0$, we must have $f(x) = 1 - x^n$:

$$1 - 2^n = -7 \implies 2^n = 8 \implies n = 3$$

Thus $f(x) = 1 - x^3$, and

$$f(3) = 1 - 3^3 = 1 - 27 = -26$$

</details>

**Question 2:** Find the domain and range of $f(x) = \log_x 5$.

<details>
<summary>Show Answer & Explanation</summary>

Using the property $\log_x a = \frac{1}{\log_a x}$ with $a = 5 > 0, a \neq 1$:

- **Domain:** The base $x$ must satisfy $x > 0$ and $x \neq 1$, so the domain is $\mathbb{R}^+ - \{1\}$, i.e., $(0, 1) \cup (1, \infty)$.
- **Range:** Since $\log_5 x$ takes all values in $\mathbb{R} - \{0\}$ on this domain, its reciprocal $\frac{1}{\log_5 x}$ takes all values in $\mathbb{R} - \{0\}$.

</details>

**Question 3:** Find the range of $f(x) = \frac{1}{5 + 2\cos x}$.

<details>
<summary>Show Answer & Explanation</summary>

Start with $-1 \le \cos x \le 1$:

$$-2 \le 2\cos x \le 2$$

$$3 \le 5 + 2\cos x \le 7$$

Since $5 + 2\cos x > 0$ for all $x \in \mathbb{R}$, taking reciprocals reverses the inequalities:

$$\frac{1}{7} \le \frac{1}{5 + 2\cos x} \le \frac{1}{3}$$

So the range is $\left[\frac{1}{7}, \frac{1}{3}\right]$.

</details>

