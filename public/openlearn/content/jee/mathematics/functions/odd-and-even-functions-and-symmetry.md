# Odd and Even Functions and Symmetry Properties

## Introduction

Have you ever folded a sheet of paper down the middle and noticed that the left half of a butterfly's wings matches the right half? Or spun a playing card $180^\circ$ around its center and seen the exact same pattern? In mathematics, **odd and even functions** capture those exact two kinds of symmetry on a graph.

For JEE Mathematics, recognizing whether a function is even or odd is a major time-saver. It lets you check graphs at a glance, simplify algebraic and logarithmic expressions, solve functional equations, and eliminate options in single-choice and multiple-choice problems without heavy calculation.

**Prerequisites:** Before starting, you should be comfortable with:
- Finding the domain of a function (especially excluding points where denominators vanish).
- Basic algebraic identities, logarithms, and trigonometric values like $\sin(-x) = -\sin x$, $\cos(-x) = \cos x$, and $\tan(-x) = -\tan x$.
- The greatest integer function $[x]$, fractional part $\{x\} = x - [x]$, and signum function $\operatorname{sgn}(x)$.

---

## 1. Definitions of Even, Odd, and Neither Functions

Before we test any formula for parity (evenness or oddness), we must check a crucial prerequisite: **domain symmetry**. A function $f(x)$ can only be even or odd if whenever $x$ belongs to its domain, $-x$ also belongs to its domain. For example, $\sqrt{x}$ has domain $[0, \infty)$, which is not symmetric around $0$, so it cannot be even or odd.

Suppose $f(x)$ has a symmetric domain (both $x$ and $-x$ are in the domain):

1. **Even Function:** If $f(-x) = f(x)$ for all $x$ in the domain, then $f$ is an **even function**. Equivalently:

$$
f(x) - f(-x) = 0
$$

2. **Odd Function:** If $f(-x) = -f(x)$ for all $x$ in the domain, then $f$ is an **odd function**. Equivalently:

$$
f(x) + f(-x) = 0
$$

3. **Neither Even nor Odd:** If $f(-x) \neq f(x)$ and $f(-x) \neq -f(x)$ for at least one $x$ in the domain, the function is **neither even nor odd**.

### Example 1: Basic Parity Check   Products, Trig Combinations, and Exponentials

Determine whether each of the following functions is even, odd, or neither:
1. $f(x) = x^2 \sin x$
2. $f(x) = \sin x - \cos x$
3. $f(x) = \frac{e^x + e^{-x}}{2}$

**Idea / Strategy:** Check that each domain is $\mathbb{R}$ (symmetric around $0$), then substitute $-x$ for $x$ and compare $f(-x)$ with $f(x)$ and $-f(x)$.

**Solution:**
1. For $f(x) = x^2 \sin x$, the domain is $\mathbb{R}$. Replacing $x$ with $-x$:

$$
f(-x) = (-x)^2 \sin(-x) = x^2 (-\sin x) = -x^2 \sin x = -f(x)
$$

Since $f(-x) = -f(x)$, $f(x)$ is an **odd function**.

2. For $f(x) = \sin x - \cos x$, the domain is $\mathbb{R}$. Replacing $x$ with $-x$:

$$
f(-x) = \sin(-x) - \cos(-x) = -\sin x - \cos x
$$

Comparing with $f(x) = \sin x - \cos x$ and $-f(x) = -\sin x + \cos x$, we see $f(-x) \neq f(x)$ and $f(-x) \neq -f(x)$ (for instance, at $x = \frac{\pi}{4}$, $f(\frac{\pi}{4}) = 0$ while $f(-\frac{\pi}{4}) = -\sqrt{2}$). Thus, $f(x)$ is **neither even nor odd**.

3. For $f(x) = \frac{e^x + e^{-x}}{2}$, the domain is $\mathbb{R}$. Replacing $x$ with $-x$:

$$
f(-x) = \frac{e^{-x} + e^{-(-x)}}{2} = \frac{e^{-x} + e^x}{2} = f(x)
$$

Since $f(-x) = f(x)$, $f(x)$ is an **even function**.

---

### Example 2: Exponential Evenness Test

Show that $f(x) = a^x + a^{-x}$ (where $a > 0$) is an even function.

**Idea / Strategy:** Substitute $-x$ into the exponent and verify that the two terms simply swap places.

**Solution:**
The domain of $f(x) = a^x + a^{-x}$ ($a > 0$) is $\mathbb{R}$, which is symmetric about $0$. Replacing $x$ with $-x$:

$$
f(-x) = a^{-x} + a^{-(-x)} = a^{-x} + a^x = a^x + a^{-x} = f(x)
$$

Therefore, $f(x) = a^x + a^{-x}$ is an **even function**.

---

### Example 3: Logarithmic Radical Oddness via Rationalization

Show that $f(x) = \log\left(x + \sqrt{x^2 + 1}\right)$ is an odd function.

**Idea / Strategy:** Directly substituting $-x$ gives $\log\left(-x + \sqrt{x^2+1}\right)$, which does not immediately look like $-\log\left(x + \sqrt{x^2+1}\right)$. Rationalize the expression inside the logarithm using the conjugate $\sqrt{x^2+1} + x$.

**Solution:**
First check the domain: since $\sqrt{x^2 + 1} > |x| \ge -x$ for all $x \in \mathbb{R}$, we have $x + \sqrt{x^2 + 1} > 0$ everywhere. So the domain is $\mathbb{R}$.

Now compute $f(-x)$:

$$
f(-x) = \log\left(-x + \sqrt{(-x)^2 + 1}\right) = \log\left(\sqrt{x^2 + 1} - x\right)
$$

Multiply and divide inside the logarithm by $\sqrt{x^2 + 1} + x$:

$$
f(-x) = \log\left(\frac{\left(\sqrt{x^2 + 1} - x\right)\left(\sqrt{x^2 + 1} + x\right)}{\sqrt{x^2 + 1} + x}\right)
$$

Using $(A - B)(A + B) = A^2 - B^2$:

$$
f(-x) = \log\left(\frac{(x^2 + 1) - x^2}{x + \sqrt{x^2 + 1}}\right) = \log\left(\frac{1}{x + \sqrt{x^2 + 1}}\right) = -\log\left(x + \sqrt{x^2 + 1}\right) = -f(x)
$$

Equivalently, $f(x) + f(-x) = 0$. Hence, $f(x)$ is an **odd function**.

---

### Example 4: Algebraic Manipulation with Exponential Fractions

Identify whether $f(x) = \frac{x}{e^x - 1} + \frac{x}{2} + 1$ is odd, even, or neither.

**Idea / Strategy:** First check the domain ($e^x - 1 \neq 0 \implies x \neq 0$). When substituting $-x$, clear the negative exponent $e^{-x}$ by multiplying numerator and denominator by $e^x$, then split $e^x$ as $(e^x - 1) + 1$ to recover the original expression.

**Solution:**
The denominator $e^x - 1$ is zero only at $x = 0$, so the domain is $\mathbb{R} \setminus \{0\}$, which is symmetric around $0$.

Substitute $-x$ for $x$:

$$
f(-x) = \frac{-x}{e^{-x} - 1} - \frac{x}{2} + 1
$$

Multiply the numerator and denominator of the first term by $e^x$:

$$
f(-x) = \frac{-x e^x}{e^x(e^{-x} - 1)} - \frac{x}{2} + 1 = \frac{-x e^x}{1 - e^x} - \frac{x}{2} + 1 = \frac{x e^x}{e^x - 1} - \frac{x}{2} + 1
$$

Rewrite $e^x$ in the numerator as $(e^x - 1) + 1$:

$$
f(-x) = \frac{x(e^x - 1 + 1)}{e^x - 1} - \frac{x}{2} + 1 = x + \frac{x}{e^x - 1} - \frac{x}{2} + 1
$$

Combine $x - \frac{x}{2} = \frac{x}{2}$:

$$
f(-x) = \frac{x}{e^x - 1} + \frac{x}{2} + 1 = f(x)
$$

Since $f(-x) = f(x)$ for all $x \in \mathbb{R} \setminus \{0\}$, $f(x)$ is an **even function**.

---

## 2. Graphical Symmetry: $y$-Axis, Origin, and Line $x = a$

Parity has a direct geometric meaning on the coordinate plane:

![Graph of f(x) = x^3 + 1 showing neither y-axis nor origin symmetry](assets/neither-function-x3-plus-1.webp)
*Figure: Graph of f(x) = x^3 + 1, which is neither even nor odd because it lacks both y-axis and origin symmetry.*

![Graph of f(x) = x^3 showing symmetry about the origin](content/jee/mathematics/definite-integration/assets/odd-function-x3.webp)
*Figure: Graph of the odd function f(x) = x^3, symmetric about the origin.*

![Graph of f(x) = x^2 showing symmetry about the y-axis](content/jee/mathematics/definite-integration/assets/even-function-x2.webp)
*Figure: Graph of the even function f(x) = x^2, symmetric about the y-axis.*

- **Even Function ($y$-axis symmetry):** If $(x, y)$ lies on the graph of $y = f(x)$, then $(-x, y)$ also lies on the graph because $f(-x) = f(x)$. Thus, **every even function is symmetric about the $y$-axis** (the $y$-axis acts like a mirror). A classic example is $f(x) = x^2$.
- **Odd Function (origin symmetry):** If $(x, y)$ lies on the graph of $y = f(x)$, then $(-x, -y)$ also lies on the graph because $f(-x) = -f(x)$. Thus, **every odd function is symmetric about the origin** (rotating the graph by $180^\circ$ around $(0,0)$ leaves it unchanged). A classic example is $f(x) = x^3$.
- **Neither:** If a function lacks both symmetries, like $f(x) = x^3 + 1$, it is neither even nor odd.

**Symmetry About a Vertical Line $x = a$:**
What if a graph is symmetric about a vertical line other than the $y$-axis ($x = 0$)?
If $f(a + x) = f(a - x)$ for all $x$ such that $a \pm x$ is in the domain, then moving $x$ units to the right of $a$ gives the same $y$-value as moving $x$ units to the left of $a$. Therefore, **the graph of $f(x)$ is symmetric about the line $x = a$**. (Setting $a = 0$ gives $f(x) = f(-x)$, which is the special case of an even function symmetric about $x = 0$.)

### Example 5: Piecewise Parity Check Across Intervals

Determine the parity of the piecewise function:

$$
f(x) = \begin{cases} x^2 \sin\left(\frac{\pi x}{2}\right), & |x| < 1 \\ x|x|, & |x| \ge 1 \end{cases}
$$

**Idea / Strategy:** Check whether each interval condition ($|x| < 1$ and $|x| \ge 1$) is preserved when $x$ is replaced by $-x$. Because $|-x| = |x|$, both intervals map to themselves, so we can test $f(-x)$ directly on each branch.

**Solution:**
The domain of $f(x)$ is $\mathbb{R}$, which is symmetric about $0$. Since $|-x| = |x|$:

- **Case 1 ($|x| < 1$):** Here $|-x| < 1$, so $-x$ uses the first branch:

$$
f(-x) = (-x)^2 \sin\left(\frac{\pi(-x)}{2}\right) = x^2 \left(-\sin\left(\frac{\pi x}{2}\right)\right) = -x^2 \sin\left(\frac{\pi x}{2}\right) = -f(x)
$$

- **Case 2 ($|x| \ge 1$):** Here $|-x| \ge 1$, so $-x$ uses the second branch:

$$
f(-x) = (-x)|-x| = -x|x| = -f(x)
$$

In both cases, $f(-x) = -f(x)$. Therefore, $f(x)$ is an **odd function**.

---

## 3. Essential Properties and Edge Cases

These four properties appear frequently in JEE theory and conceptual questions:

1. **The Only Both-Even-and-Odd Function on $\mathbb{R}$:**
   Suppose $f(x)$ is both even and odd on $\mathbb{R}$. Then $f(-x) = f(x)$ and $f(-x) = -f(x)$, so $f(x) = -f(x) \implies 2f(x) = 0 \implies f(x) = 0$ for all $x \in \mathbb{R}$. Thus, **$f(x) = 0$ is the only function defined on the entire number line $\mathbb{R}$ that is both even and odd at the same time**.

2. **Constant Functions:**
   Let $f(x) = c$ for all $x \in \mathbb{R}$. Then $f(-x) = c = f(x)$. Hence, **every constant function is an even function**.

3. **Inverse of an Even Function:**
   If $f$ is an even function on a symmetric domain containing at least one non-zero $x$, then $f(-x) = f(x)$ even though $-x \neq x$. That means $f$ is many-one (not injective). Since a function must be one-one to have an inverse, **the inverse of an even function is not defined** (unless its domain is restricted to $\{0\}$ or a non-symmetric subset).

4. **Value at Zero for Odd Functions:**
   If $f(x)$ is an odd function and is defined at $x = 0$, substituting $x = 0$ into $f(-x) = -f(x)$ gives $f(0) = -f(0) \implies 2f(0) = 0 \implies f(0) = 0$. Thus, **if $f(x)$ is odd and defined at $x = 0$, then $f(0) = 0$**.

### Example 6: Using Functional Equations to Determine Parity

Identify whether a function $f: \mathbb{R} \to \mathbb{R}$ satisfying $f(x + y) = f(x) + f(y)$ for all $x, y \in \mathbb{R}$ is odd, even, or neither.

**Idea / Strategy:** To relate $f(-x)$ to $f(x)$, first find $f(0)$ by setting $x = y = 0$, then set $y = -x$.

**Solution:**
Step 1: Put $x = 0$ and $y = 0$ into the functional equation:

$$
f(0 + 0) = f(0) + f(0) \implies f(0) = 2f(0) \implies f(0) = 0
$$

Step 2: Put $y = -x$ into the functional equation:

$$
f(x + (-x)) = f(x) + f(-x) \implies f(0) = f(x) + f(-x)
$$

Since $f(0) = 0$:

$$
f(x) + f(-x) = 0 \implies f(-x) = -f(x)
$$

Hence, $f(x)$ is an **odd function**.

---

## 4. Odd-Even Decomposition of a Function

Every function $f(x)$ whose domain is symmetric (whenever $x$ is in the domain, $-x$ is also in the domain) can be uniquely written as the sum of an even function and an odd function:

$$
f(x) = \underbrace{\frac{f(x) + f(-x)}{2}}_{\text{Even part}} + \underbrace{\frac{f(x) - f(-x)}{2}}_{\text{Odd part}}
$$

**Proof:**
- Adding the two parts gives $\frac{f(x) + f(-x) + f(x) - f(-x)}{2} = \frac{2f(x)}{2} = f(x)$.
- Let $E(x) = \frac{f(x) + f(-x)}{2}$. Then $E(-x) = \frac{f(-x) + f(x)}{2} = E(x)$, so $E(x)$ is even.
- Let $O(x) = \frac{f(x) - f(-x)}{2}$. Then $O(-x) = \frac{f(-x) - f(x)}{2} = -\frac{f(x) - f(-x)}{2} = -O(x)$, so $O(x)$ is odd.

Notice how this connects to **parametric odd/even problems**: if a function is given to be odd, its even part must vanish identically ($\frac{f(x)+f(-x)}{2} = 0$); if it is given to be even, its odd part must vanish identically ($\frac{f(x)-f(-x)}{2} = 0$).

### Example 7: Parametric Greatest Integer Condition for an Odd Function

If $f: \mathbb{R} \to \mathbb{R}$ defined by $f(x) = x^5 + \sin^3 x + \left[\frac{5\cos^2 x + 7}{p}\right]$ (where $[\cdot]$ denotes the greatest integer function) is an odd function, find the set of all possible values of $p$.

**Idea / Strategy:** Use the odd-function condition $f(x) + f(-x) = 0$. The odd terms $x^5$ and $\sin^3 x$ cancel out, forcing the greatest integer term (which is even because $\cos(-x) = \cos x$) to equal $0$ for all $x \in \mathbb{R}$.

**Solution:**
Since $f(x)$ is odd, $f(x) + f(-x) = 0$ for all $x \in \mathbb{R}$:

$$
\left(x^5 + \sin^3 x + \left[\frac{5\cos^2 x + 7}{p}\right]\right) + \left((-x)^5 + \sin^3(-x) + \left[\frac{5\cos^2(-x) + 7}{p}\right]\right) = 0
$$

Since $(-x)^5 = -x^5$, $\sin^3(-x) = -\sin^3 x$, and $\cos^2(-x) = \cos^2 x$, this simplifies to:

$$
2\left[\frac{5\cos^2 x + 7}{p}\right] = 0 \implies \left[\frac{5\cos^2 x + 7}{p}\right] = 0 \quad \forall x \in \mathbb{R}
$$

By definition of the greatest integer function, $[t] = 0 \iff 0 \le t < 1$:

$$
0 \le \frac{5\cos^2 x + 7}{p} < 1 \quad \forall x \in \mathbb{R}
$$

Since $0 \le \cos^2 x \le 1$, the numerator satisfies $7 \le 5\cos^2 x + 7 \le 12$ (always positive). Therefore, $p$ must be positive, and the inequality holds for all $x \in \mathbb{R}$ if and only if $p$ is strictly greater than the maximum value of the numerator:

$$
p > \max(5\cos^2 x + 7) = 12 \implies p \in (12, \infty)
$$

---

### Example 8: Parametric Greatest Integer Condition on a Bounded Domain

If $f: [-2, 2] \to \mathbb{R}$ where $f(x) = x^3 + \tan x + \left[\frac{x^2 + 1}{P}\right]$ (where $[\cdot]$ denotes the greatest integer function) is an odd function, find the condition on the parameter $P$.

**Idea / Strategy:** Apply $f(x) + f(-x) = 0$ on the symmetric domain $[-2, 2]$. The odd terms $x^3 + \tan x$ cancel, leaving the greatest integer term equal to $0$ over $[-2, 2]$.

**Solution:**
First note that $f(-x) = (-x)^3 + \tan(-x) + \left[\frac{(-x)^2 + 1}{P}\right] = -x^3 - \tan x + \left[\frac{x^2 + 1}{P}\right]$.

Since $f(x)$ is odd, $f(x) + f(-x) = 0$:

$$
2\left[\frac{x^2 + 1}{P}\right] = 0 \implies \left[\frac{x^2 + 1}{P}\right] = 0 \implies 0 \le \frac{x^2 + 1}{P} < 1
$$

Since $x \in [-2, 2]$, we have $0 \le x^2 \le 4$, so $1 \le x^2 + 1 \le 5$. Because $x^2 + 1 > 0$, we must have $P > 0$, and the fraction stays strictly less than $1$ on $[-2, 2]$ if and only if its maximum value is less than $1$:

$$
\frac{5}{P} < 1 \implies P > 5
$$

*(Note: At $x = \pm \frac{\pi}{2} \in [-2, 2]$, $\tan x$ is undefined, so the condition applies at all points in $[-2, 2]$ where $f$ is defined.)*

---

## 5. Parity Algebra: Sum, Difference, Product, Quotient, and Composition

When combining two functions $f(x)$ and $g(x)$ on a common symmetric domain (and assuming $g(x) \neq 0$ for quotients), their parity follows predictable rules:

| $f(x)$ | $g(x)$ | $f(x) + g(x)$ | $f(x) - g(x)$ | $f(x) \cdot g(x)$ | $f(x) / g(x)$ | $(g \circ f)(x)$ | $(f \circ g)(x)$ |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **odd** | **odd** | odd | odd | even | even | odd | odd |
| **even** | **even** | even | even | even | even | even | even |
| **odd** | **even** | neither | neither | odd | odd | even | even |
| **even** | **odd** | neither | neither | odd | odd | even | even |

*(Note: In the "neither" cases above, this assumes $f$ and $g$ are not identically zero.)*

**Why does this work?**
- **Product/Quotient:** $(-1) \times (-1) = +1$ (odd $\times$ odd = even), $(+1) \times (+1) = +1$ (even $\times$ even = even), and $(-1) \times (+1) = -1$ (odd $\times$ even = odd).
- **Composition:** For $(g \circ f)(x) = g(f(x))$, if $f$ is even, then $g(f(-x)) = g(f(x))$, so the result is **always even** regardless of whether $g$ is even or odd! If $f$ is odd and $g$ is even, $g(f(-x)) = g(-f(x)) = g(f(x))$ (even). Only when **both** $f$ and $g$ are odd do we get $g(f(-x)) = g(-f(x)) = -g(f(x))$ (odd).

### Example 9: Parity of a Composite Exponential-Quadratic Function

If $f(x) = 2017^x + 2017^{-x}$ and $g(x) = x^2 - 1$, determine whether $g(f(x))$ is even, odd, neither, or periodic.

**Idea / Strategy:** Both $f(x)$ and $g(x)$ are even functions, so by the composition table, $g(f(x))$ must be even. We can also verify this directly by expanding $g(f(x))$.

**Solution:**
Compute $g(f(x))$ explicitly:

$$
g(f(x)) = (f(x))^2 - 1 = (2017^x + 2017^{-x})^2 - 1
$$

$$
g(f(x)) = 2017^{2x} + 2017^{-2x} + 2 - 1 = 2017^{2x} + 2017^{-2x} + 1
$$

Replacing $x$ with $-x$:

$$
g(f(-x)) = 2017^{-2x} + 2017^{2x} + 1 = g(f(x))
$$

Also note $g(f(x)) \ge 3$ and is not periodic. Therefore, $g(f(x))$ is an **even function**.

---

### Example 10: Eliminating Odd Terms Using GIF and Fractional Part Parameters

Let $f(x) = ([a]^2 - 5[a] + 4)x^3 - (6\{a\}^2 - 5\{a\} + 1)x - (\tan x)\operatorname{sgn}(x)$ be an even function for all $x$ in its domain (where $[\cdot]$ denotes the greatest integer function and $\{\cdot\}$ denotes the fractional part function). Find the sum of all possible values of $3a$.

**Idea / Strategy:** First check the parity of $(\tan x)\operatorname{sgn}(x)$: both $\tan x$ and $\operatorname{sgn}(x)$ are odd, so their product is even. For the entire function $f(x)$ to be even, the odd-power terms ($x^3$ and $x$) must vanish, which gives quadratic equations in $[a]$ and $\{a\}$.

**Solution:**
Let us inspect $f(x)$ for $x > 0$ and $x < 0$ (or apply $f(x) - f(-x) = 0$ directly):
- For $x > 0$, $\operatorname{sgn}(x) = 1$, so the last term is $-\tan x$.
- For $x < 0$, $\operatorname{sgn}(x) = -1$, so the last term is $+\tan x = -\tan(-x)$.

Thus, $(\tan x)\operatorname{sgn}(x)$ is already an even function. Applying $f(x) - f(-x) = 0$:

$$
2([a]^2 - 5[a] + 4)x^3 - 2(6\{a\}^2 - 5\{a\} + 1)x = 0
$$

For this identity to hold for all $x$, the coefficients of $x^3$ and $x$ must each be zero:

1. $[a]^2 - 5[a] + 4 = 0 \implies ([a] - 1)([a] - 4) = 0 \implies [a] = 1 \text{ or } [a] = 4$.
2. $6\{a\}^2 - 5\{a\} + 1 = 0 \implies (2\{a\} - 1)(3\{a\} - 1) = 0 \implies \{a\} = \frac{1}{2} \text{ or } \{a\} = \frac{1}{3}$.

Both $\frac{1}{2}$ and $\frac{1}{3}$ lie in $[0, 1)$, so all combinations with $[a] \in \{1, 4\}$ are valid. Since $a = [a] + \{a\}$, the possible values of $a$ are:

$$
1 + \frac{1}{2} = \frac{3}{2}, \quad 4 + \frac{1}{2} = \frac{9}{2}, \quad 1 + \frac{1}{3} = \frac{4}{3}, \quad 4 + \frac{1}{3} = \frac{13}{3}
$$

Sum of all possible values of $a$:

$$
\frac{3}{2} + \frac{9}{2} + \frac{4}{3} + \frac{13}{3} = 6 + \frac{17}{3} = \frac{35}{3}
$$

Therefore, the sum of all possible values of $3a$ is:

$$
3 \times \frac{35}{3} = 35
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Even function** | $f(-x) = f(x)$ or $f(x) - f(-x) = 0$ | $x \in D \implies -x \in D$ |
| **Odd function** | $f(-x) = -f(x)$ or $f(x) + f(-x) = 0$ | $x \in D \implies -x \in D$ |
| **Odd function at $0$** | $f(0) = 0$ | $f$ is odd and $0 \in D$ |
| **Symmetry about $x = a$** | $f(a + x) = f(a - x)$ | $a \pm x \in D$ |
| **Odd-even decomposition** | $f(x) = \frac{f(x) + f(-x)}{2} + \frac{f(x) - f(-x)}{2}$ | $x \in D \implies -x \in D$ |
| **Both even and odd** | $f(x) = 0$ | Only function on $\mathbb{R}$ |
| **Constant function** | $f(x) = c$ is even | $x \in \mathbb{R}$ |
| **Inverse of even function** | Not defined | On any symmetric domain with $x \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Ignoring Domain Symmetry**
   - **Wrong:** Saying $f(x) = \sqrt{x^2}$ is even on $[0, \infty)$ without checking the domain, or calling $f(x) = \log x$ neither because $\log(-x)$ looks different, when $-x$ is not even in the domain $(0, \infty)$.
   - **Right:** Always verify first that $x \in D \implies -x \in D$. If the domain is not symmetric about $0$, the function cannot be even or odd.

2. **Assuming $f(0) = 0$ Guarantees an Odd Function**
   - **Wrong:** Thinking that because $f(0) = 0$ (e.g., $f(x) = x^2$), the function must be odd.
   - **Right:** $f(0) = 0$ is a *necessary* condition for an odd function defined at $0$, not a *sufficient* one. You must still check $f(-x) = -f(x)$ for all $x$ in the domain.

3. **Thinking Composition of Odd and Even Is Odd**
   - **Wrong:** Assuming $g(f(x))$ is odd when $f$ is odd and $g$ is even (confusing composition with multiplication).
   - **Right:** In composition, if **either** the inner or outer function is even, the composite function is **even**. Only (odd) $\circ$ (odd) gives an odd function.

---

## Quick Check (Try It Yourself)

**Question 1:** If $f(x)$ is an even function and $g(x)$ is an odd function (both defined on $\mathbb{R}$ and non-zero), what is the parity of $h(x) = f(g(x)) + g(x) \cdot f(x)$?

<details>
<summary>Show Answer & Explanation</summary>

The function $h(x)$ is **neither even nor odd**.

- Since $f$ is even and $g$ is odd, $f(g(-x)) = f(-g(x)) = f(g(x))$, so $f(g(x))$ is **even**.
- Since $g$ is odd and $f$ is even, their product $g(x) \cdot f(x)$ is **odd**.
- The sum of an even function and an odd function (both non-zero) is **neither even nor odd**.

</details>

**Question 2:** Find the even part and the odd part of $f(x) = e^x$.

<details>
<summary>Show Answer & Explanation</summary>

Using the odd-even decomposition formula $f(x) = \frac{f(x) + f(-x)}{2} + \frac{f(x) - f(-x)}{2}$:

- **Even part:** $\frac{e^x + e^{-x}}{2}$
- **Odd part:** $\frac{e^x - e^{-x}}{2}$

</details>

**Question 3:** If $f: [-3, 3] \to \mathbb{R}$ given by $f(x) = x^5 + \sin x + \left[\frac{x^2 + 2}{k}\right]$ is an odd function (where $[\cdot]$ is the greatest integer function), find the range of $k$.

<details>
<summary>Show Answer & Explanation</summary>

Since $x^5 + \sin x$ is odd, $f(x) + f(-x) = 0$ gives:

$$2\left[\frac{x^2 + 2}{k}\right] = 0 \implies 0 \le \frac{x^2 + 2}{k} < 1 \quad \forall x \in [-3, 3]$$

On $[-3, 3]$, $2 \le x^2 + 2 \le 11$. For $\frac{x^2 + 2}{k} < 1$ to hold for all $x \in [-3, 3]$, we need $k > 11$, so $k \in (11, \infty)$.

</details>

