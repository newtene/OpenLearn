## Introduction

Exponential and logarithmic functions appear everywhere in calculus and JEE Mathematics from compound interest and radioactive decay to solving differential equations. When these functions appear inside limits, they frequently create indeterminate forms like $\frac{0}{0}$ and $1^\infty$ where direct substitution fails.

Think of the $1^\infty$ form as a tug-of-war: the base is trying to pull the expression toward $1$ (since $1$ raised to any finite power is $1$), while the exponent is trying to blow it up to $\infty$ or crush it to $0$. Standard limits give us the exact tools to resolve this tug-of-war cleanly.

**Prerequisites:**
- Basic limit laws (sum, difference, product, quotient, and continuity of $\ln x$)
- Trigonometric limits: $\lim_{x \to 0} \frac{\sin x}{x} = 1$, $\lim_{x \to 0} \frac{\tan x}{x} = 1$, and $1 - \cos x = 2\sin^2\left(\frac{x}{2}\right)$
- Logarithm properties, especially the change-of-base identity $\log_b a = \frac{1}{\log_a b}$

---

## Standard Exponential Limits

### The General Exponential Limit

When $x$ is very close to $0$, the curve $y = a^x$ (for $a > 0$) passes through $(0, 1)$. The ratio $\frac{a^x - 1}{x}$ measures the slope of the secant line connecting $(0, 1)$ and $(x, a^x)$. As $x \to 0$, this slope approaches the instantaneous rate of change of $a^x$ at $x = 0$, which is $\ln a$:

$$
\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a \quad (a > 0)
$$

**Step-by-step derivation (using series expansion):**
From the standard exponential series expansion for $a > 0$:

$$
a^x = 1 + \frac{x \ln a}{1!} + \frac{x^2 (\ln a)^2}{2!} + \frac{x^3 (\ln a)^3}{3!} + \dots
$$

Subtracting $1$ from both sides and dividing by $x$ (for $x \neq 0$):

$$
\frac{a^x - 1}{x} = \ln a + \frac{x (\ln a)^2}{2!} + \frac{x^2 (\ln a)^3}{3!} + \dots
$$

Taking the limit as $x \to 0$, every term containing $x$ vanishes, leaving:

$$
\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a
$$

### The Natural Exponential Limit ($a = e$)

Setting $a = e$ in the formula above gives the most frequently used exponential limit in calculus, since $\ln e = 1$:

![Graph of y = e^x with its tangent line y = x + 1 at the point (0, 1)](assets/exp-tangent-at-zero.webp)
*Figure: The curve y = e^x and its tangent line y = x + 1 at (0, 1), illustrating that the slope at x = 0 is 1.*

$$
\lim_{x \to 0} \frac{e^x - 1}{x} = 1
$$

Geometrically, this means the tangent line to $y = e^x$ at $(0, 1)$ has a slope of exactly $1$ (the line $y = x + 1$).

### Generalized Form

The variable in the limit does not have to be $x$ alone. If any expression $f(x)$ approaches $0$ as $x \to c$, we can substitute $y = f(x)$ (with $y \to 0$):

$$
\text{If } \lim_{x \to c} f(x) = 0, \quad \text{then} \quad \lim_{x \to c} \frac{a^{f(x)} - 1}{f(x)} = \ln a \quad (a > 0)
$$

And in particular, for $a = e$:

$$
\lim_{x \to c} \frac{e^{f(x)} - 1}{f(x)} = 1 \quad \text{whenever } \lim_{x \to c} f(x) = 0
$$

### Example 1: Evaluating an Exponential Limit with Trigonometric Functions (Medium)

Evaluate:

$$
\lim_{x \to 0} \frac{e^{\tan x} - e^x}{\tan x - x}
$$

**Idea / Strategy:** Direct substitution at $x = 0$ gives $\frac{e^0 - e^0}{0 - 0} = \frac{0}{0}$. To match the standard form $\frac{e^y - 1}{y}$, factor out $e^x$ from the numerator so the exponent becomes $\tan x - x$, matching the denominator.

**Solution:**
1. Factor $e^x$ out of the numerator:

$$
\lim_{x \to 0} \frac{e^{\tan x} - e^x}{\tan x - x} = \lim_{x \to 0} \frac{e^x \left(e^{\tan x - x} - 1\right)}{\tan x - x}
$$

2. Let $y = \tan x - x$. Notice that as $x \to 0$, $\tan x \to 0$ and $x \to 0$, so $y \to 0$. Also, $\tan x - x \neq 0$ in a punctured neighborhood of $0$.
3. Split the limit using the product rule:

$$
= \left(\lim_{x \to 0} e^x\right) \cdot \left(\lim_{y \to 0} \frac{e^y - 1}{y}\right)
$$

4. Evaluate each part: $\lim_{x \to 0} e^x = e^0 = 1$, and $\lim_{y \to 0} \frac{e^y - 1}{y} = 1$.

$$
= 1 \times 1 = 1
$$

---

## Euler's Number and Logarithmic Limits

### The Definition of $e$ as a Limit

Consider the expression $(1 + x)^{1/x}$ as $x \to 0$. The base $1 + x$ approaches $1$, while the exponent $\frac{1}{x}$ grows without bound ($\pm \infty$). This is the classic $1^\infty$ indeterminate form, and its limiting value defines Euler's number $e \approx 2.71828$:

$$
\lim_{x \to 0} (1 + x)^{1/x} = e = \lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x
$$

Notice the two equivalent forms: substituting $t = \frac{1}{x}$ converts $x \to \infty$ (with $t \to 0^+$) directly into the $t \to 0$ form.

**Key condition:** The base $(1 + \text{something})$ and the exponent $\frac{1}{\text{something}}$ must depend on the **exact same approaching-zero quantity**.

**Generalized Form:**

$$
\text{If } \lim_{x \to c} f(x) = 0, \quad \text{then} \quad \lim_{x \to c} \left(1 + f(x)\right)^{1/f(x)} = e
$$

### Example 2: Using Logarithm Identities to Match the $(1 + f(x))^{1/f(x)}$ Form (Medium)

Evaluate:

$$
\lim_{x \to 1} (\log_3 3x)^{\log_x 3}
$$

**Idea / Strategy:** At $x = 1$, the base is $\log_3 3 = 1$ and the exponent is $\log_1 3 \to \infty$, giving a $1^\infty$ form. Split $\log_3(3x)$ into $1 + \log_3 x$ and rewrite the exponent using the change-of-base formula $\log_b a = \frac{1}{\log_a b}$.

**Solution:**
1. Check domain: for $\log_3(3x)$ and $\log_x 3$ to be defined near $x = 1$, we need $x > 0$ and $x \neq 1$, which holds in a punctured neighborhood of $1$.
2. Expand the base using $\log_3(3x) = \log_3 3 + \log_3 x = 1 + \log_3 x$:

$$
\lim_{x \to 1} (\log_3 3x)^{\log_x 3} = \lim_{x \to 1} (1 + \log_3 x)^{\log_x 3}
$$

3. Apply the change-of-base identity $\log_x 3 = \frac{1}{\log_3 x}$:

$$
= \lim_{x \to 1} (1 + \log_3 x)^{1/\log_3 x}
$$

4. Let $f(x) = \log_3 x$. As $x \to 1$, $f(x) \to \log_3 1 = 0$. By the generalized $e$-limit:

$$
= e
$$

### The Standard Logarithmic Limit

When $x$ is close to $0$, $\ln(1 + x)$ behaves almost identically to $x$:

![Graphs of y = e^x and its inverse y = ln(x)](assets/ln-and-exp-graphs.webp)
*Figure: The natural exponential function e^x and its inverse ln(x), symmetric across y = x.*

$$
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1
$$

**Step-by-step derivation:**
Using the power rule of logarithms and the continuity of $\ln(t)$ at $t = e$:

$$
\lim_{x \to 0} \frac{\ln(1 + x)}{x} = \lim_{x \to 0} \ln\left((1 + x)^{1/x}\right) = \ln\left(\lim_{x \to 0} (1 + x)^{1/x}\right) = \ln(e) = 1
$$

**Generalized Form:** If $\lim_{x \to c} f(x) = 0$, then:

$$
\lim_{x \to c} \frac{\ln(1 + f(x))}{f(x)} = 1
$$

### Example 3: Combining Logarithmic and Trigonometric Limits (Medium)

Evaluate:

$$
\lim_{x \to 0} \frac{x \ln(1 + 2\tan x)}{1 - \cos x}
$$

**Idea / Strategy:** Direct substitution yields $\frac{0}{0}$. Balance the $\ln(1 + 2\tan x)$ term by multiplying and dividing by $2\tan x$, and pair $1 - \cos x$ with $x^2$ using $\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \frac{1}{2}$.

**Solution:**
1. Multiply and divide by $2\tan x$ (valid for $x \neq 0$ near $0$):

$$
\lim_{x \to 0} \frac{x \ln(1 + 2\tan x)}{1 - \cos x} = \lim_{x \to 0} \left[\frac{\ln(1 + 2\tan x)}{2\tan x} \cdot \frac{2x \tan x}{1 - \cos x}\right]
$$

2. Divide numerator and denominator of the second fraction by $x^2$:

$$
= \lim_{x \to 0} \left[\frac{\ln(1 + 2\tan x)}{2\tan x} \cdot \frac{2 \cdot \frac{\tan x}{x}}{\frac{1 - \cos x}{x^2}}\right]
$$

3. Recall that $1 - \cos x = 2\sin^2\left(\frac{x}{2}\right)$, so:

$$
\lim_{x \to 0} \frac{1 - \cos x}{x^2} = \lim_{x \to 0} \frac{2\sin^2(x/2)}{4(x/2)^2} = \frac{1}{2}
$$

4. Since $2\tan x \to 0$ as $x \to 0$, $\lim_{x \to 0} \frac{\ln(1 + 2\tan x)}{2\tan x} = 1$ and $\lim_{x \to 0} \frac{\tan x}{x} = 1$:

$$
= 1 \times \frac{2 \times 1}{\frac{1}{2}} = 4
$$

---

## Evaluating $1^\infty$ Indeterminate Forms

### The Master $1^\infty$ Formula

Suppose we need to evaluate $\lim_{x \to a} [f(x)]^{\phi(x)}$ where $\lim_{x \to a} f(x) = 1$ and $\lim_{x \to a} \phi(x) = \infty$ (or $-\infty$). Instead of manually manipulating exponents every time, we use the master $1^\infty$ formula:

$$
\text{If } \lim_{x \to a} f(x) = 1 \text{ and } \lim_{x \to a} \phi(x) = \infty, \text{ then } \lim_{x \to a} [f(x)]^{\phi(x)} = e^k
$$

where:

$$
k = \lim_{x \to a} \phi(x)[f(x) - 1]
$$

**Step-by-step derivation:**
Write $[f(x)]^{\phi(x)}$ as $e^{\phi(x) \ln f(x)}$. Since $f(x) \to 1$, let $u = f(x) - 1$, so $u \to 0$ and $f(x) = 1 + u$:

$$
\phi(x) \ln f(x) = \phi(x)[f(x) - 1] \cdot \frac{\ln(1 + (f(x) - 1))}{f(x) - 1}
$$

As $x \to a$, the second factor $\frac{\ln(1 + u)}{u} \to 1$. Therefore, the exponent approaches $k = \lim_{x \to a} \phi(x)[f(x) - 1]$, and by continuity of $e^t$, the limit is $e^k$.

```mermaid
flowchart TD
    A["Evaluate lim [f(x)]^phi(x)"] --> B{"Check lim f(x) and lim phi(x)"}
    B -->|"f(x) -> 1 and phi(x) -> +/- inf"| C["1^inf Indeterminate Form"]
    C --> D["Compute k = lim phi(x)[f(x) - 1]"]
    D --> E["Result = e^k"]
    B -->|"f(x) -> L != 1 and phi(x) -> +/- inf"| F["NOT 1^inf Form!"]
    F --> G["Evaluate L^(+/- inf) directly (0, inf, or DNE)"]
```

### Example 4: Standard $1^\infty$ Limit at Infinity (Easy)

Evaluate:

$$
\lim_{x \to \infty} \left(\frac{2x^2 - 1}{2x^2 + 3}\right)^{4x^2 + 2}
$$

**Idea / Strategy:** Check the base and exponent as $x \to \infty$. The base $\frac{2x^2 - 1}{2x^2 + 3} \to \frac{2}{2} = 1$, and the exponent $4x^2 + 2 \to \infty$. Since it is a $1^\infty$ form, apply the master formula $e^k$ with $k = \lim_{x \to \infty} \phi(x)[f(x) - 1]$.

**Solution:**
1. Identify $f(x) = \frac{2x^2 - 1}{2x^2 + 3}$ and $\phi(x) = 4x^2 + 2$.
2. Compute $f(x) - 1$:

$$
f(x) - 1 = \frac{2x^2 - 1}{2x^2 + 3} - 1 = \frac{(2x^2 - 1) - (2x^2 + 3)}{2x^2 + 3} = \frac{-4}{2x^2 + 3}
$$

3. Find $k$:

$$
k = \lim_{x \to \infty} (4x^2 + 2)\left(\frac{-4}{2x^2 + 3}\right) = \lim_{x \to \infty} \frac{-16x^2 - 8}{2x^2 + 3}
$$

4. Divide numerator and denominator by $x^2$:

$$
k = \lim_{x \to \infty} \frac{-16 - \frac{8}{x^2}}{2 + \frac{3}{x^2}} = \frac{-16}{2} = -8
$$

5. Therefore, the limit is:

$$
e^{-8}
$$

### Example 5: Recognizing a Non-$1^\infty$ Trap (Medium)

Evaluate:

$$
\lim_{x \to \infty} \left(\frac{7x^2 + 1}{5x^2 - 1}\right)^{\frac{x^5}{1 - x^3}}
$$

**Idea / Strategy:** Always verify the form before applying the $1^\infty$ formula! Check the limit of the base $f(x)$ and the exponent $\phi(x)$ separately as $x \to \infty$.

**Solution:**
1. Find the limit of the base $f(x) = \frac{7x^2 + 1}{5x^2 - 1}$:

$$
\lim_{x \to \infty} \frac{7x^2 + 1}{5x^2 - 1} = \lim_{x \to \infty} \frac{7 + \frac{1}{x^2}}{5 - \frac{1}{x^2}} = \frac{7}{5}
$$

Since $\frac{7}{5} \neq 1$, this is **not** a $1^\infty$ indeterminate form.
2. Find the limit of the exponent $\phi(x) = \frac{x^5}{1 - x^3}$:

$$
\phi(x) = \frac{x^5}{1 - x^3} = \frac{x^2}{\frac{1}{x^3} - 1}
$$

As $x \to \infty$, $x^2 \to +\infty$ and $\frac{1}{x^3} - 1 \to -1$, so:

$$
\lim_{x \to \infty} \phi(x) = -\infty
$$

3. Combine the base and exponent: a number greater than $1$ (namely $\frac{7}{5} > 1$) raised to $-\infty$ approaches $0$:

$$
\lim_{x \to \infty} [f(x)]^{\phi(x)} = \left(\frac{7}{5}\right)^{-\infty} = 0
$$

### Example 6: Splitting a $1^\infty$ Quotient into Standard Forms (JEE Level)

Evaluate:

$$
\lim_{x \to 0} \left(\frac{1 + \tan x}{1 + \sin x}\right)^{\csc x}
$$

**Idea / Strategy:** Notice that at $x = 0$, the base approaches $1$ and $\csc x \to \infty$, giving a $1^\infty$ form. We can split the fraction into $(1 + \tan x)^{\csc x}$ divided by $(1 + \sin x)^{\csc x}$ and match each to the standard $(1 + f(x))^{1/f(x)} \to e$ form.

**Solution:**
1. Rewrite the expression by distributing the exponent $\csc x$ to the numerator and denominator:

$$
\lim_{x \to 0} \left(\frac{1 + \tan x}{1 + \sin x}\right)^{\csc x} = \lim_{x \to 0} \left[(1 + \tan x)^{\csc x} \cdot \frac{1}{(1 + \sin x)^{\csc x}}\right]
$$

2. Notice that $\csc x = \frac{1}{\sin x} = \frac{1}{\tan x} \cdot \frac{\tan x}{\sin x} = \cot x \cdot \sec x$. Rewrite the numerator:

$$
= \lim_{x \to 0} \left[\left\{(1 + \tan x)^{\cot x}\right\}^{\sec x} \cdot \frac{1}{(1 + \sin x)^{\csc x}}\right]
$$

3. As $x \to 0$, $\tan x \to 0$ so $(1 + \tan x)^{1/\tan x} \to e$, and $\sec x \to \sec 0 = 1$. Similarly, $\sin x \to 0$ so $(1 + \sin x)^{1/\sin x} \to e$:

$$
= e^{\sec 0} \cdot \frac{1}{e} = e^1 \cdot \frac{1}{e} = 1
$$

*(Note: You can also verify this using the $1^\infty$ formula: $k = \lim_{x \to 0} \csc x \left(\frac{\tan x - \sin x}{1 + \sin x}\right) = \lim_{x \to 0} \frac{\sec x - 1}{1 + \sin x} = 0$, so $e^0 = 1$.)*

### Example 7: Finding Unknown Constants in a $1^\infty$ Limit (JEE Level)

If $\lim_{x \to \infty} \left(1 + \frac{a}{x} + \frac{b}{x^2}\right)^{2x} = e^2$, find the values of $a$ and $b$.

**Idea / Strategy:** As $x \to \infty$, $\frac{a}{x} + \frac{b}{x^2} \to 0$, so the base approaches $1$ and the exponent $2x \to \infty$ ($1^\infty$ form). Use the $1^\infty$ formula or rewrite the exponent to match $(1 + u)^{1/u} \to e$, then equate the resulting power of $e$ to $e^2$.

**Solution:**
1. Verify the form: $\lim_{x \to \infty} \left(1 + \frac{a}{x} + \frac{b}{x^2}\right) = 1$, and $\lim_{x \to \infty} 2x = \infty$.
2. Group the small term as $\frac{ax + b}{x^2}$ and apply the $1^\infty$ formula:

$$
k = \lim_{x \to \infty} 2x \left(\frac{a}{x} + \frac{b}{x^2}\right) = \lim_{x \to \infty} \left(2a + \frac{2b}{x}\right)
$$

3. Since $b$ is a finite real constant, $\lim_{x \to \infty} \frac{2b}{x} = 0$, regardless of the value of $b$:

$$
k = 2a + 0 = 2a
$$

4. Equate the evaluated limit $e^{2a}$ to the given value $e^2$:

$$
e^{2a} = e^2 \implies 2a = 2 \implies a = 1
$$

5. Since $b$ vanished in the limit, any real value of $b$ satisfies the equation:

$$
a = 1, \quad b \in \mathbb{R}
$$

---

## Limits of the Form $x^{2n}$ as $n \to \infty$

A classic JEE problem type asks for a function $h(x)$ defined as a limit as $n \to \infty$ containing $x^{2n}$. Because $x^{2n} = (x^2)^n$ is always non-negative, its behavior as $n \to \infty$ splits cleanly into three regimes based on $|x|$:

| Regime | Behavior of $x^{2n}$ as $n \to \infty$ | Behavior of $x^{-2n}$ as $n \to \infty$ |
| :--- | :--- | :--- |
| $|x| < 1$ | $x^{2n} \to 0$ | $x^{-2n} \to \infty$ |
| $|x| = 1$ | $x^{2n} = 1$ (for all $n$) | $x^{-2n} = 1$ |
| $|x| > 1$ | $x^{2n} \to \infty$ | $x^{-2n} \to 0$ |

### Example 8: Evaluating a Piecewise Limit Involving $x^{2n}$ (JEE Level)

Given that $f(x)$ and $g(x)$ are bounded functions, and:

$$
h(x) = \lim_{n \to \infty} \frac{x^{2n} f(x) + g(x)}{x^{2n} + 1}
$$

If $f(2) = 5$ and $g\left(\frac{1}{2}\right) = -3$, find the value of $h(2) - 2h\left(\frac{1}{2}\right)$.

**Idea / Strategy:** Determine the piecewise formula for $h(x)$ across the three cases $|x| < 1$, $|x| = 1$, and $|x| > 1$, then evaluate at $x = 2$ and $x = \frac{1}{2}$.

**Solution:**
1. **Case 1 ($|x| < 1$):** Here $x^{2n} \to 0$ as $n \to \infty$. Since $f(x)$ is bounded, $x^{2n} f(x) \to 0$:

$$
h(x) = \frac{0 + g(x)}{0 + 1} = g(x)
$$

2. **Case 2 ($|x| = 1$):** Here $x^2 = 1$, so $x^{2n} = 1$ for every $n$:

$$
h(x) = \frac{1 \cdot f(x) + g(x)}{1 + 1} = \frac{f(x) + g(x)}{2}
$$

3. **Case 3 ($|x| > 1$):** Here $x^{2n} \to \infty$. Divide numerator and denominator by $x^{2n}$:

$$
h(x) = \lim_{n \to \infty} \frac{f(x) + \frac{g(x)}{x^{2n}}}{1 + \frac{1}{x^{2n}}} = \frac{f(x) + 0}{1 + 0} = f(x)
$$

4. Now evaluate at the required points:
   - For $x = 2$: since $|2| > 1$, $h(2) = f(2) = 5$.
   - For $x = \frac{1}{2}$: since $\left|\frac{1}{2}\right| < 1$, $h\left(\frac{1}{2}\right) = g\left(\frac{1}{2}\right) = -3$.
5. Compute the final expression:

$$
h(2) - 2h\left(\frac{1}{2}\right) = 5 - 2(-3) = 5 + 6 = 11
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| General exponential limit | $\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a$ | $a > 0$ |
| Natural exponential limit | $\lim_{x \to 0} \frac{e^x - 1}{x} = 1$ | Generalized: $\frac{e^{f(x)} - 1}{f(x)} \to 1$ as $f(x) \to 0$ |
| Definition of $e$ | $\lim_{x \to 0} (1 + x)^{1/x} = e = \lim_{x \to \infty} \left(1 + \frac{1}{x}\right)^x$ | Base and exponent use the same variable |
| Standard logarithmic limit | $\lim_{x \to 0} \frac{\ln(1 + x)}{x} = 1$ | Generalized: $\frac{\ln(1 + f(x))}{f(x)} \to 1$ as $f(x) \to 0$ |
| Master $1^\infty$ formula | $\lim_{x \to a} [f(x)]^{\phi(x)} = e^{\lim_{x \to a} \phi(x)[f(x) - 1]}$ | $\lim_{x \to a} f(x) = 1$ and $\lim_{x \to a} \phi(x) = \infty$ |
| $x^{2n}$ limit ($n \to \infty$) | $\lim_{n \to \infty} \frac{x^{2n} f(x) + g(x)}{x^{2n} + 1}$ | $g(x)$ for $|x| < 1$; $\frac{f(x)+g(x)}{2}$ for $|x| = 1$; $f(x)$ for $|x| > 1$ |

---

## Common Mistakes and JEE Traps

1. **Applying the $1^\infty$ formula when the base does not approach $1$:**
   - **Wrong:** Seeing an exponent going to $\infty$ in $\lim_{x \to \infty} \left(\frac{7x^2+1}{5x^2-1}\right)^{x^5/(1-x^3)}$ and writing $e^{\lim \phi(x)[f(x)-1]}$.
   - **Right:** Check $\lim f(x)$ first! Here $f(x) \to \frac{7}{5} \neq 1$, so it is $\left(\frac{7}{5}\right)^{-\infty} = 0$, not $1^\infty$.
2. **Forgetting $\ln a$ in $\frac{a^x - 1}{x}$:**
   - **Wrong:** Writing $\lim_{x \to 0} \frac{2^x - 1}{x} = 1$.
   - **Right:** $\lim_{x \to 0} \frac{2^x - 1}{x} = \ln 2$. Only base $e$ gives $1$.
3. **Mismatched variables in $(1 + f(x))^{1/g(x)}$:**
   - **Wrong:** Assuming $\lim_{x \to 0} (1 + 3x)^{1/x} = e$.
   - **Right:** The exponent must be the reciprocal of $3x$, not $x$: $(1 + 3x)^{1/x} = \left[(1 + 3x)^{1/(3x)}\right]^3 \to e^3$.

---

## Quick Check (Try It Yourself)

1. Evaluate $\lim_{x \to 0} \frac{3^x - 1}{2x}$.

<details>
<summary>Show Answer & Explanation</summary>

Factor out $\frac{1}{2}$ and apply $\lim_{x \to 0} \frac{a^x - 1}{x} = \ln a$:

$$\lim_{x \to 0} \frac{3^x - 1}{2x} = \frac{1}{2} \lim_{x \to 0} \frac{3^x - 1}{x} = \frac{\ln 3}{2}$$

</details>

2. Evaluate $\lim_{x \to 0} \frac{\ln(1 + 5x)}{\sin 2x}$.

<details>
<summary>Show Answer & Explanation</summary>

Balance the logarithmic term with $5x$ and the sine term with $2x$:

$$\lim_{x \to 0} \frac{\ln(1 + 5x)}{\sin 2x} = \lim_{x \to 0} \left(\frac{\ln(1 + 5x)}{5x} \cdot \frac{2x}{\sin 2x} \cdot \frac{5}{2}\right) = 1 \cdot 1 \cdot \frac{5}{2} = \frac{5}{2}$$

</details>

3. Evaluate $\lim_{x \to \infty} \left(\frac{x + 3}{x - 2}\right)^{2x}$.

<details>
<summary>Show Answer & Explanation</summary>

As $x \to \infty$, the base approaches $1$ and the exponent approaches $\infty$, so this is a $1^\infty$ form. Using $e^k$ where $k = \lim_{x \to \infty} \phi(x)[f(x) - 1]$:

$$k = \lim_{x \to \infty} 2x \left(\frac{x + 3}{x - 2} - 1\right) = \lim_{x \to \infty} 2x \left(\frac{5}{x - 2}\right) = \lim_{x \to \infty} \frac{10x}{x - 2} = 10$$

Therefore, the limit is $e^{10}$.

</details>

