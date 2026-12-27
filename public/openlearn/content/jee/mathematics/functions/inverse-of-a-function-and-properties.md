# Inverse of a Function and Invertibility Properties

## Introduction

In mathematics and engineering, we often need to reverse a process. If a function $f$ takes an input $x$ and produces an output $y$, the **inverse function** $f^{-1}$ takes $y$ back to the original input $x$. Think of it like encoding and decoding a message: if $f$ scrambles a message, $f^{-1}$ unscrambles it without losing any information. Or imagine putting on your socks and then your shoes to undo the process, you must take off your shoes first and then your socks, which is the everyday intuition behind the reversal law for inverse compositions.

In JEE Main and JEE Advanced, inverse functions appear both as standalone algebra/calculus problems and as building blocks for inverse trigonometric functions, logarithmic-exponential relationships, and differential calculus.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Domain, co-domain, and range of a function
- One-one (injective) and onto (surjective) functions
- Composition of functions ($f \circ g$ and $g \circ f$)

---

## What Makes a Function Invertible? (The Bijection Requirement)

Not every function can be reversed to form a new function. For a function $f: A \to B$ to have an inverse $f^{-1}: B \to A$, every output $y \in B$ must correspond to **exactly one** input $x \in A$. This requires two conditions simultaneously:

![Arrow diagram of a bijection showing every element in the domain paired with a unique element in the co-domain](assets/bijection-mapping.webp)
*Figure: A bijective mapping: each input in the domain maps to a distinct output, and every element in the co-domain has a pre-image.*

1. **$f$ must be one-one (injective):** Different inputs in $A$ must produce different outputs in $B$. If $f$ were many-one (two distinct inputs $x_1 \neq x_2$ giving the same output $y$), then reversing the mapping would send $y$ to two different values, violating the definition of a function.
2. **$f$ must be onto (surjective):** Every element in the co-domain $B$ must be the image of at least one element in $A$ (that is, $\text{Range} = \text{Co-domain}$). If an element $b \in B$ had no pre-image in $A$, then $f^{-1}(b)$ would be undefined.

A function that is both one-one and onto is called a **bijection**.

**Formal Definition:**
Let $f: A \to B$ be a one-one and onto function. Then there exists a unique function $g: B \to A$ such that:

$$
f(x) = y \iff g(y) = x, \quad \forall x \in A \text{ and } y \in B
$$

Then $g$ is called the **inverse of $f$**, denoted by $f^{-1}$:

$$
g = f^{-1}: B \to A = \{(f(x), x) \mid (x, f(x)) \in f\}
$$

**Step-by-Step Method to Check Invertibility and Find $f^{-1}(x)$:**
1. **Verify one-one:** Check if $f'(x) > 0$ or $f'(x) < 0$ throughout the domain (strictly monotonic), or use the horizontal line test on the graph.
2. **Verify onto:** Find the range of $f$ on its given domain and confirm that $\text{Range} = \text{Co-domain}$.
3. **Compute $f^{-1}(x)$:** Write $y = f(x)$, solve algebraically for $x$ in terms of $y$ (using domain restrictions to choose the correct branch if a $\pm$ sign appears), and finally interchange $x$ and $y$.

### Example 1: Finding the Co-domain for Invertibility (Trigonometric Function)

Let $f: \left[-\frac{3\pi}{4}, \frac{\pi}{4}\right] \to Y$ be defined by $f(x) = \sin x + \cos x + 2\sqrt{2}$. If $f$ is an invertible function, find the set $Y$.

**Idea / Strategy:** For $f$ to be invertible, it must be onto, which means the co-domain $Y$ must equal the range of $f$ on the given domain. Rewrite $\sin x + \cos x$ as a single sine term to find its minimum and maximum values cleanly.

**Solution:**
Factor out $\sqrt{2}$ from $\sin x + \cos x$:

$$
f(x) = \sqrt{2}\left(\frac{1}{\sqrt{2}}\sin x + \frac{1}{\sqrt{2}}\cos x\right) + 2\sqrt{2} = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right) + 2\sqrt{2}
$$

Now check the argument of the sine function over the given domain $x \in \left[-\frac{3\pi}{4}, \frac{\pi}{4}\right]$:

$$
-\frac{3\pi}{4} + \frac{\pi}{4} \le x + \frac{\pi}{4} \le \frac{\pi}{4} + \frac{\pi}{4} \implies -\frac{\pi}{2} \le x + \frac{\pi}{4} \le \frac{\pi}{2}
$$

On $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\sin\theta$ is strictly increasing and spans $[-1, 1]$ (confirming $f$ is one-one). Therefore:

$$
-1 \le \sin\left(x + \frac{\pi}{4}\right) \le 1
$$

Multiply by $\sqrt{2}$ and add $2\sqrt{2}$:

$$
-\sqrt{2} + 2\sqrt{2} \le f(x) \le \sqrt{2} + 2\sqrt{2} \implies \sqrt{2} \le f(x) \le 3\sqrt{2}
$$

For $f$ to be onto (and hence invertible), $Y$ must equal the range:

$$
Y = [\sqrt{2}, 3\sqrt{2}]
$$

---

### Example 2: Parameter Condition for a Cubic Polynomial to be Invertible

Let $f: \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = \frac{x^3}{3} + \frac{x^2}{2} + ax + b$. Find the set of values of $a$ and $b$ for which $f(x)$ is invertible for all $x \in \mathbb{R}$.

**Idea / Strategy:** An odd-degree polynomial from $\mathbb{R} \to \mathbb{R}$ is always onto. For $f$ to be invertible, it only needs to be one-one, which for a differentiable function on $\mathbb{R}$ means $f'(x) \ge 0$ everywhere (or $f'(x) \le 0$ everywhere) with equality at most at isolated points.

**Solution:**
Differentiate $f(x)$ with respect to $x$:

$$
f'(x) = x^2 + x + a
$$

Since the leading coefficient of the quadratic $x^2 + x + a$ is positive ($1 > 0$), $f'(x)$ can never be $\le 0$ for all $x \in \mathbb{R}$. Thus, $f$ is strictly increasing (and hence one-one) if and only if:

$$
f'(x) \ge 0 \quad \forall x \in \mathbb{R}
$$

For an upward-opening quadratic to be non-negative everywhere, its discriminant $D$ must satisfy $D \le 0$:

$$
D = (1)^2 - 4(1)(a) \le 0 \implies 1 - 4a \le 0 \implies a \ge \frac{1}{4}
$$

Notice that the constant $b$ only shifts the graph vertically and does not affect monotonicity or the range $\mathbb{R}$, so $b$ can be any real number.

Therefore, $f$ is invertible if $a \in \left[\frac{1}{4}, \infty\right)$ and $b \in \mathbb{R}$.

---

### Example 3: Invertibility and Inverse of an Exponential Function

Let $f: \mathbb{R} \to \mathbb{R}$ be defined by $f(x) = \frac{e^x - e^{-x}}{2}$. Determine whether $f(x)$ is invertible, and if so, find $f^{-1}(x)$.

**Idea / Strategy:** Verify one-one using $f'(x) > 0$, verify onto by checking the behavior as $x \to \pm\infty$, and then solve $y = \frac{e^x - e^{-x}}{2}$ as a quadratic in $e^x$.

**Solution:**
1. **Check one-one:**
   Differentiating with respect to $x$:

   

$$
f'(x) = \frac{1}{2}\left(e^x + e^{-x}\right)
$$

   Since $e^x > 0$ and $e^{-x} > 0$ for all $x \in \mathbb{R}$, we have $f'(x) > 0$ everywhere. Hence $f(x)$ is strictly increasing, so it is **one-one**.

2. **Check onto:**
   As $x \to \infty$, $f(x) \to \infty$. As $x \to -\infty$, $f(x) \to -\infty$. Since $f(x)$ is continuous on $\mathbb{R}$, its range is $(-\infty, \infty) = \mathbb{R}$, which equals the co-domain. Hence $f(x)$ is **onto**.
   Because $f$ is both one-one and onto, it is **invertible**.

3. **Find $f^{-1}(x)$:**
   Interchange $x$ and $y$ in $y = \frac{e^x - e^{-x}}{2}$:

   

$$
\frac{e^y - e^{-y}}{2} = x \implies e^y - \frac{1}{e^y} = 2x \implies e^{2y} - 2xe^y - 1 = 0
$$

   Applying the quadratic formula for $e^y$:

   

$$
e^y = \frac{2x \pm \sqrt{4x^2 + 4}}{2} = x \pm \sqrt{1 + x^2}
$$

   Since $e^y > 0$ always, and $x - \sqrt{1 + x^2} < 0$ for all $x \in \mathbb{R}$, the negative sign is ruled out:

   

$$
e^y = x + \sqrt{1 + x^2}
$$

   Taking the natural logarithm on both sides:

   

$$
y = \ln\left(x + \sqrt{1 + x^2}\right) \implies f^{-1}(x) = \ln\left(x + \sqrt{1 + x^2}\right)
$$

---

### Example 4: Inverse of a Logarithmic Radical Function

Find the inverse of $f(x) = \log_a\left(x + \sqrt{x^2 + 1}\right)$, where $a > 1$, assuming $f$ is onto.

**Idea / Strategy:** Confirm injectivity via $f'(x) > 0$. To solve for $y$ after swapping $x$ and $y$, use the conjugate identity $\left(\sqrt{y^2 + 1} + y\right)\left(\sqrt{y^2 + 1} - y\right) = 1$ to eliminate the square root cleanly.

**Solution:**
1. **Check one-one:**
   Differentiate $f(x)$ with respect to $x$:

   

$$
f'(x) = \frac{\log_a e}{x + \sqrt{x^2 + 1}} \cdot \left(1 + \frac{x}{\sqrt{x^2 + 1}}\right) = \frac{\log_a e}{\sqrt{1 + x^2}}
$$

   Since $a > 1$, $\log_a e > 0$, so $f'(x) > 0$ for all $x \in \mathbb{R}$. Thus $f(x)$ is strictly increasing (one-one). Since it is given to be onto, $f(x)$ is invertible.

2. **Find $f^{-1}(x)$:**
   Interchange $x$ and $y$:

   

$$
\log_a\left(y + \sqrt{y^2 + 1}\right) = x \implies y + \sqrt{y^2 + 1} = a^x \quad \text{--- (i)}
$$

   Taking the reciprocal of both sides and rationalizing:

   

$$
\sqrt{y^2 + 1} - y = \frac{1}{\sqrt{y^2 + 1} + y} = a^{-x} \quad \text{--- (ii)}
$$

   Subtracting equation (ii) from equation (i):

   

$$
2y = a^x - a^{-x} \implies y = \frac{1}{2}\left(a^x - a^{-x}\right)
$$

   Therefore, $f^{-1}(x) = \frac{1}{2}\left(a^x - a^{-x}\right)$.

---

### Example 5: Inverse of a Logarithmic-Quadratic Function on a Restricted Domain

Find the inverse of $f(x) = \ln(x^2 + 3x + 1)$ for $x \in [1, 2]$, assuming $f$ is onto.

**Idea / Strategy:** On $[1, 2]$, check the sign of $f'(x)$ to confirm $f$ is strictly monotonic. When solving the resulting quadratic for $y$, use the fact that $y$ lies in the original domain $[1, 2]$ to select the valid root.

**Solution:**
1. **Check one-one:**
   Differentiate $f(x)$:

   

$$
f'(x) = \frac{2x + 3}{x^2 + 3x + 1}
$$

   For all $x \in [1, 2]$, both numerator $2x + 3 > 0$ and denominator $x^2 + 3x + 1 > 0$, so $f'(x) > 0$. Thus $f$ is strictly increasing (one-one). Given that $f$ is onto, it is invertible.

2. **Find $f^{-1}(x)$:**
   Interchange $x$ and $y$:

   

$$
x = \ln(y^2 + 3y + 1) \implies y^2 + 3y + 1 = e^x \implies y^2 + 3y + (1 - e^x) = 0
$$

   Solving the quadratic for $y$:

   

$$
y = \frac{-3 \pm \sqrt{9 - 4(1 - e^x)}}{2} = \frac{-3 \pm \sqrt{5 + 4e^x}}{2}
$$

   Since $y$ represents the original input, $y \in [1, 2]$ must be positive. The negative sign gives $\frac{-3 - \sqrt{5 + 4e^x}}{2} < 0$, which is invalid. Choosing the positive sign:

   

$$
f^{-1}(x) = \frac{-3 + \sqrt{5 + 4e^x}}{2}
$$

---

### Example 6: Inverse of a Rational Function on a Restricted Domain (JEE Level)

Let $f: [-\sqrt{2} + 1, \sqrt{2} + 1] \to \left[\frac{-\sqrt{2} + 1}{2}, \frac{\sqrt{2} + 1}{2}\right]$ be defined by $f(x) = \frac{1 - x}{1 + x^2}$. If

$$
f^{-1}(x) = \begin{cases} \dfrac{-1 + \lambda\sqrt{4x - 4x^2 + 1}}{2x}, & x \neq 0 \\ \mu, & x = 0 \end{cases}
$$

find the value of $\lambda + \mu$.

**Idea / Strategy:** Differentiate $f(x)$ to confirm it is monotonic on $[1 - \sqrt{2}, 1 + \sqrt{2}]$. Solve $\frac{1 - x}{1 + x^2} = y$ as a quadratic in $x$, handle $y = 0$ separately (since dividing by $2y$ fails at $y = 0$), and match the sign $\lambda$ using a test point in the domain.

**Solution:**
1. **Check invertibility:**
   Differentiate $f(x)$:

   

$$
f'(x) = \frac{(1 + x^2)(-1) - (1 - x)(2x)}{(1 + x^2)^2} = \frac{x^2 - 2x - 1}{(1 + x^2)^2}
$$

   Setting $f'(x) = 0$ gives $x^2 - 2x - 1 = 0 \implies x = 1 \pm \sqrt{2}$.
   Between its two roots $1 - \sqrt{2}$ and $1 + \sqrt{2}$, the upward-opening quadratic $x^2 - 2x - 1$ is $\le 0$. Thus $f'(x) \le 0$ on $[-\sqrt{2} + 1, \sqrt{2} + 1]$, meaning $f$ is strictly decreasing (one-one) and attains its range $\left[f(1 + \sqrt{2}), f(1 - \sqrt{2})\right] = \left[\frac{-\sqrt{2}+1}{2}, \frac{\sqrt{2}+1}{2}\right]$, which equals the co-domain. Hence $f$ is bijective.

2. **Solve for $x$ in terms of $y$:**
   Set $y = \frac{1 - x}{1 + x^2}$:

   

$$
x^2 y + x + (y - 1) = 0
$$

   - **Case $y = 0$:** Directly from $f(x) = \frac{1 - x}{1 + x^2} = 0$, we get $x = 1$ (which lies in $[1 - \sqrt{2}, 1 + \sqrt{2}]$). Thus $f^{-1}(0) = 1$, so $\mu = 1$.
   - **Case $y \neq 0$:** Using the quadratic formula:

     

$$
x = \frac{-1 \pm \sqrt{1 - 4y(y - 1)}}{2y} = \frac{-1 \pm \sqrt{4y - 4y^2 + 1}}{2y}
$$

   To determine whether the sign is $+$ or $-$, check a point in the domain: at $x = 1$, $y = 0$; at $x = 0$, $y = 1$. Plugging $y = 1$ into the formula:

   

$$
x = \frac{-1 \pm \sqrt{4(1) - 4(1)^2 + 1}}{2(1)} = \frac{-1 \pm 1}{2}
$$

   For this to give $x = 0$, we must choose the $+$ sign. Replacing $y$ with $x$:

   

$$
f^{-1}(x) = \begin{cases} \dfrac{-1 + \sqrt{4x - 4x^2 + 1}}{2x}, & x \neq 0 \\ 1, & x = 0 \end{cases}
$$

Comparing with the given expression, $\lambda = 1$ and $\mu = 1$, so $\lambda + \mu = 2$.

---

## Core Properties of Inverse Functions

1. **Uniqueness of Inverse:**
   The inverse of a bijection $f: A \to B$ is unique.
   *Proof:* Suppose $g_1, g_2: B \to A$ are both inverses of $f$. For any $y \in B$, let $g_1(y) = x_1$ and $g_2(y) = x_2$. By definition of inverse, $f(x_1) = y$ and $f(x_2) = y$, so $f(x_1) = f(x_2)$. Since $f$ is one-one, $x_1 = x_2$, hence $g_1(y) = g_2(y)$ for all $y \in B$.

2. **Composition with Inverse & Self-Inverse Functions:**
   If $f: A \to B$ is a bijection and $g: B \to A$ is its inverse ($g = f^{-1}$), then:

   

$$
f \circ g = I_B \quad \text{and} \quad g \circ f = I_A
$$

   where $I_A(x) = x$ ($\forall x \in A$) and $I_B(y) = y$ ($\forall y \in B$) are the identity functions on $A$ and $B$.
   In particular, if $f \circ f = I$, then $f(f(x)) = x$, which means $f$ is the **inverse of itself** ($f = f^{-1}$).

3. **Inverse of a Bijection is a Bijection:**
   If $f: A \to B$ is a bijection, then $f^{-1}: B \to A$ is also a bijection, and $(f^{-1})^{-1} = f$.

4. **Reversal Law for Composition:**
   If $f: A \to B$ and $g: B \to C$ are two bijections, then $g \circ f: A \to C$ is also a bijection, and its inverse is:

   

$$
(g \circ f)^{-1} = f^{-1} \circ g^{-1}
$$

   *Proof:* To verify that $f^{-1} \circ g^{-1}$ is the inverse of $g \circ f$, compose them using associativity of function composition:

   

$$
(f^{-1} \circ g^{-1}) \circ (g \circ f) = f^{-1} \circ (g^{-1} \circ g) \circ f = f^{-1} \circ I_B \circ f = f^{-1} \circ f = I_A
$$

   Similarly, $(g \circ f) \circ (f^{-1} \circ g^{-1}) = g \circ (f \circ f^{-1}) \circ g^{-1} = g \circ I_B \circ g^{-1} = I_C$. By uniqueness of the inverse, $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.

### Example 7: Finding a Self-Inverse Parameter

Let $f(x) = \frac{\alpha x}{x + 1}$, $x \neq -1$. For what value of $\alpha$ is $f(f(x)) = x$?

**Idea / Strategy:** The condition $f(f(x)) = x$ means $f$ is self-inverse ($f = f^{-1}$). Compute $f(f(x))$ explicitly, equate it to $x$, and compare coefficients of like powers of $x$.

**Solution:**
Substitute $f(x)$ into itself:

$$
f(f(x)) = \frac{\alpha \left(\frac{\alpha x}{x + 1}\right)}{\frac{\alpha x}{x + 1} + 1} = x
$$

Multiply numerator and denominator by $(x + 1)$:

$$
\frac{\alpha^2 x}{\alpha x + x + 1} = x \implies \alpha^2 x = (\alpha + 1)x^2 + x
$$

For this identity to hold for all $x$ in the domain, compare coefficients of $x^2$ and $x$ on both sides:
- Coefficient of $x^2$: $\alpha + 1 = 0 \implies \alpha = -1$
- Coefficient of $x$: $\alpha^2 = 1 \implies \alpha = \pm 1$

Both equations are satisfied simultaneously only when $\alpha = -1$.

---

### Example 8: Statement-Based One-One Inverse Problem

Let $f$ be a one-one function with domain $\{21, 22, 23\}$ and range $\{x, y, z\}$. It is given that **exactly one** of the following three statements is true and the remaining two are false:
1. $f(21) = x$
2. $f(22) \neq x$
3. $f(23) \neq y$

Find $f^{-1}(x)$.

**Idea / Strategy:** Since $f$ is a one-one mapping between two 3-element sets, it is a bijection. Test each of the three possible cases (only Statement 1 is true, only Statement 2 is true, or only Statement 3 is true) in a truth table and check which case produces a valid one-one assignment.

**Solution:**

| Case | $f(21) = x$ | $f(22) \neq x$ | $f(23) \neq y$ | Implied Values & Check |
|---|---|---|---|---|
| **Case I** | True | False | False | $f(21) = x$, $f(22) = x$ (contradicts one-one) |
| **Case II** | False | True | False | $f(21) \neq x$, $f(22) \neq x$, $f(23) = y \implies$ no element maps to $x$ (contradicts range $= \{x, y, z\}$) |
| **Case III** | False | False | True | $f(21) \neq x$, $f(22) = x$, $f(23) \neq y$ |

In **Case III**, $f(22) = x$. Since $f(23) \neq y$ and $x$ is already taken by $22$, we must have $f(23) = z$ and $f(21) = y$. This is a valid bijection: $21 \mapsto y$, $22 \mapsto x$, $23 \mapsto z$.

Therefore, $f^{-1}(x) = 22$.

---

## Graph of an Inverse Function (Reflection About $y = x$)

Because $f(a) = b \iff f^{-1}(b) = a$, a point $(a, b)$ lies on the graph of $y = f(x)$ if and only if the point $(b, a)$ lies on the graph of $y = f^{-1}(x)$.

![Graph of a function and its inverse reflected across the line y = x](assets/inverse-reflection.webp)
*Figure: The graph of the inverse function is the mirror image of the original function across the line y = x.*

Geometrically, swapping the $x$- and $y$-coordinates of a point $(a, b)$ reflects it across the line $y = x$ (the segment joining $(a, b)$ and $(b, a)$ is bisected perpendicularly by $y = x$). Therefore, **the graph of $y = f^{-1}(x)$ is obtained by reflecting the graph of $y = f(x)$ about the line $y = x$.**

Two classic pairs of inverse graphs from elementary functions:
- **Exponential and Logarithmic:** $f(x) = a^x$ (domain $\mathbb{R}$, range $\mathbb{R}^+$) and $g(x) = \log_a x$ (domain $\mathbb{R}^+$, range $\mathbb{R}$) are mirror images of each other about $y = x$, passing through $(0, 1)$ and $(1, 0)$ respectively.
- **Sine and Arcsine:** $f: [-\pi/2, \pi/2] \to [-1, 1]$ defined by $f(x) = \sin x$ reflects across $y = x$ to give $f^{-1}: [-1, 1] \to [-\pi/2, \pi/2]$ defined by $f^{-1}(x) = \sin^{-1} x$, mapping $(\pi/2, 1)$ to $(1, \pi/2)$ and $(-\pi/2, -1)$ to $(-1, -\pi/2)$.

### Example 9: Sketching the Inverse of a Restricted Quadratic

Let $f(x) = x^2 + 2x$ for $x \ge -1$. Find $f^{-1}(x)$ and describe how its graph is obtained from the graph of $f(x)$.

![Graphs of y = x^2 (restricted to x >= 0) and its inverse y = sqrt(x) reflected about y = x](content/jee/mathematics/area-under-curves/assets/inverse-reflection-graph.webp)
*Figure: Restricting a quadratic to a monotonic branch makes it invertible; its inverse is obtained by reflecting across y = x.*

**Idea / Strategy:** Complete the square to verify $f(x)$ is strictly increasing on $[-1, \infty)$ with vertex at $(-1, -1)$, solve for $x \ge -1$ in terms of $y$, and reflect the half-parabola across $y = x$.

**Solution:**
Complete the square:

$$f(x) = (x + 1)^2 - 1, \quad x \ge -1$$

For $x \ge -1$, $f(x)$ is the right half of an upward-opening parabola with vertex at $(-1, -1)$, passing through $(0, 0)$. It is strictly increasing on $[-1, \infty)$ with range $[-1, \infty)$.

To find $f^{-1}(x)$, set $y = (x + 1)^2 - 1$:

$$(x + 1)^2 = y + 1 \implies x + 1 = \pm\sqrt{y + 1}$$

Since $x \ge -1$, we have $x + 1 \ge 0$, so we choose the $+$ sign:

$$x = -1 + \sqrt{y + 1} \implies f^{-1}(x) = -1 + \sqrt{x + 1}, \quad x \ge -1$$

Graphically, reflecting the right half of the parabola $y = (x + 1)^2 - 1$ (starting at $(-1, -1)$ and passing through $(0, 0)$) about the line $y = x$ gives the upper half of the sideways parabola $y = -1 + \sqrt{x + 1}$, which also starts at $(-1, -1)$ and passes through $(0, 0)$.

---

## Solving Equations of the Form $f(x) = f^{-1}(x)$

Geometrically, solving $f(x) = f^{-1}(x)$ means finding the $x$-coordinates where the graph of $y = f(x)$ intersects the graph of $y = f^{-1}(x)$.

Since the two curves are reflections of each other across the line $y = x$, any point where $y = f(x)$ crosses the line $y = x$ is automatically a point of intersection of $f$ and $f^{-1}$. Thus, for strictly increasing functions (and in standard JEE problems where intersections lie on $y = x$), the equation $f(x) = f^{-1}(x)$ reduces to:

$$f(x) = x$$

*(Note: If $f$ is strictly decreasing, $f(x) = f^{-1}(x)$ can also have off-diagonal solutions in symmetric pairs $(a, b)$ and $(b, a)$ where $f(a) = b$ and $f(b) = a$ with $a \neq b$, so always check whether $f$ is increasing or decreasing.)*

### Example 10: Number of Solutions of $f(x) = f^{-1}(x)$ for a Quadratic

Let $f(x) = x^2 + 2x$ for $x \ge -1$. Find the number of solutions of the equation $f(x) = f^{-1}(x)$.

**Idea / Strategy:** Since $f(x) = (x + 1)^2 - 1$ is strictly increasing on $[-1, \infty)$, all solutions of $f(x) = f^{-1}(x)$ must lie on the line $y = x$, so solve $f(x) = x$ and check that the roots lie in the domain $x \ge -1$.

**Solution:**
Because $f$ is strictly increasing on $[-1, \infty)$, $f(x) = f^{-1}(x)$ is equivalent to $f(x) = x$:

$$x^2 + 2x = x \implies x^2 + x = 0 \implies x(x + 1) = 0 \implies x = 0, -1$$

Both $x = 0$ and $x = -1$ satisfy the domain condition $x \ge -1$.

Hence, there are **2 solutions** to $f(x) = f^{-1}(x)$.

---

### Example 11: Solving a Radical-Cubic Equation Using Inverse Functions

Find the number of real solutions of the equation $x^3 + 1 = 2(2x - 1)^{1/3}$.

**Idea / Strategy:** Directly cubing both sides leads to a degree-9 polynomial. Instead, rearrange the equation so that one side is a simple function $f(x)$ and the other side is its inverse $f^{-1}(x)$, then solve $f(x) = x$.

**Solution:**
Divide both sides by $2$:

$$\frac{x^3 + 1}{2} = (2x - 1)^{1/3}$$

Let $f(x) = \frac{x^3 + 1}{2}$. Note that $f'(x) = \frac{3x^2}{2} \ge 0$ for all $x \in \mathbb{R}$, so $f: \mathbb{R} \to \mathbb{R}$ is strictly increasing and bijective. Let us find $f^{-1}(x)$:

$$y = \frac{x^3 + 1}{2} \implies x^3 = 2y - 1 \implies x = (2y - 1)^{1/3} \implies f^{-1}(x) = (2x - 1)^{1/3}$$

Thus, the given equation is exactly $f(x) = f^{-1}(x)$. Since $f$ is strictly increasing, this is equivalent to $f(x) = x$:

$$\frac{x^3 + 1}{2} = x \implies x^3 - 2x + 1 = 0$$

Notice $x = 1$ is a root ($1 - 2 + 1 = 0$). Factoring out $(x - 1)$:

$$(x - 1)(x^2 + x - 1) = 0$$

Solving $x^2 + x - 1 = 0$ gives:

$$x = \frac{-1 \pm \sqrt{5}}{2}$$

All three roots $1, \frac{-1 + \sqrt{5}}{2}, \frac{-1 - \sqrt{5}}{2}$ are real and distinct.

Hence, the equation has **3 real solutions**.

---

## Derivative of an Inverse Function

Suppose $f$ is invertible and differentiable, and let $g = f^{-1}$. We can find the derivative $g'$ at any point **without even finding an explicit formula for $g(x)$**.

Start from the fundamental inverse identity:

$$g(f(x)) = x$$

Differentiate both sides with respect to $x$ using the chain rule:

$$g'(f(x)) \cdot f'(x) = 1$$

Assuming $f'(x) \neq 0$:

$$g'(f(x)) = \frac{1}{f'(x)}$$

Equivalently, to find $g'(b)$ at a specific number $b$:
1. Solve $f(a) = b$ for the unique $a$ in the domain of $f$.
2. Compute $g'(b) = \frac{1}{f'(a)}$.

### Example 12: Finding the Derivative of an Inverse at a Point

If $y = f(x) = x^2 - 3x + 1$ for $x \ge 2$, find the value of $g'(1)$, where $g$ is the inverse of $f$.

**Idea / Strategy:** Use the inverse derivative formula $g'(f(x)) = \frac{1}{f'(x)}$ by first finding the unique $x \ge 2$ such that $f(x) = 1$. We can also verify the answer by finding $g(x)$ explicitly.

**Solution (Method 1   Using $g'(f(x)) = 1/f'(x)$):**
1. Find $x \ge 2$ such that $f(x) = 1$:

   $$x^2 - 3x + 1 = 1 \implies x(x - 3) = 0 \implies x = 0 \text{ or } x = 3$$

   Since $x \ge 2$, we reject $x = 0$ and take $x = 3$. Thus $f(3) = 1$.

2. Differentiate $f(x)$:

   $$f'(x) = 2x - 3$$

3. Apply $g'(f(x)) = \frac{1}{f'(x)}$ at $x = 3$:

   $$g'(1) = g'(f(3)) = \frac{1}{f'(3)} = \frac{1}{2(3) - 3} = \frac{1}{3}$$

**Solution (Method 2   Explicit Inverse):**
Set $y = x^2 - 3x + 1 \implies x^2 - 3x + (1 - y) = 0$:

$$x = \frac{3 \pm \sqrt{9 - 4(1 - y)}}{2} = \frac{3 \pm \sqrt{5 + 4y}}{2}$$

Since $x \ge 2$, we choose the $+$ sign:

$$g(x) = \frac{3 + \sqrt{5 + 4x}}{2}$$

Differentiating with respect to $x$:

$$g'(x) = \frac{1}{2} \cdot \frac{4}{2\sqrt{5 + 4x}} = \frac{1}{\sqrt{5 + 4x}}$$

Evaluating at $x = 1$:

$$g'(1) = \frac{1}{\sqrt{5 + 4(1)}} = \frac{1}{\sqrt{9}} = \frac{1}{3}$$

---

## Inverse of a Piecewise-Defined Function

When a function $f(x)$ is defined in pieces over different $x$-intervals, you can invert it branch by branch provided the ranges of the branches do not overlap (so the function remains one-one).

**Crucial Step:** For each branch, first find the **$y$-interval** (range) corresponding to that branch's $x$-interval. When you interchange $x$ and $y$ to write $f^{-1}(x)$, that $y$-interval becomes the new **$x$-interval** for that branch of $f^{-1}(x)$.

### Example 13: Finding the Inverse of a Three-Branch Piecewise Function

If

$$f(x) = \begin{cases} x, & x < 1 \\ x^2, & 1 \le x \le 4 \\ 8\sqrt{x}, & x > 4 \end{cases}$$

find $f^{-1}(x)$.

**Idea / Strategy:** Invert each of the three branches individually, carefully tracking the range of $y$ in each case before swapping $x$ and $y$.

**Solution:**

- **Case I ($x < 1$):**
  Here $y = x$. Since $x < 1$, we have $y < 1$.
  Solving for $x$ gives $x = y$ for $y < 1$.
  Interchanging $x$ and $y$:

  $$f^{-1}(x) = x, \quad x < 1$$

- **Case II ($1 \le x \le 4$):**
  Here $y = x^2$. As $x$ goes from $1$ to $4$, $y = x^2$ increases from $1$ to $16$, so $1 \le y \le 16$.
  Taking the square root (with $x \ge 1 > 0$): $x = \sqrt{y}$ for $1 \le y \le 16$.
  Interchanging $x$ and $y$:

  $$f^{-1}(x) = \sqrt{x}, \quad 1 \le x \le 16$$

- **Case III ($x > 4$):**
  Here $y = 8\sqrt{x}$. For $x > 4$, $\sqrt{x} > 2$, so $y > 16$.
  Squaring both sides: $y^2 = 64x \implies x = \frac{y^2}{64}$ for $y > 16$.
  Interchanging $x$ and $y$:

  $$f^{-1}(x) = \frac{x^2}{64}, \quad x > 16$$

Combining all three cases:

$$f^{-1}(x) = \begin{cases} x, & x < 1 \\ \sqrt{x}, & 1 \le x \le 16 \\ \dfrac{x^2}{64}, & x > 16 \end{cases}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Invertibility Criterion | $f(x) = y \iff f^{-1}(y) = x$ | $f: A \to B$ must be bijective (one-one and onto) |
| Cancellation Laws | $f \circ f^{-1} = I_B$ and $f^{-1} \circ f = I_A$ | $f: A \to B$ is a bijection |
| Self-Inverse Function | $f \circ f = I$ (i.e., $f(f(x)) = x$) | $f = f^{-1}$ on its domain |
| Reversal Law | $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$ | $f: A \to B$, $g: B \to C$ are bijections |
| Graph Property | $(a, b) \in f \iff (b, a) \in f^{-1}$ | Reflection across the line $y = x$ |
| Solving $f(x) = f^{-1}(x)$ | Solve $f(x) = x$ | Guaranteed to give all roots when $f$ is strictly increasing |
| Derivative of Inverse | $g'(f(x)) = \dfrac{1}{f'(x)}$ | $g = f^{-1}$, $f$ differentiable, $f'(x) \neq 0$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $f^{-1}(x)$ with $\frac{1}{f(x)}$:**
   - **Wrong:** Thinking $f^{-1}(x) = [f(x)]^{-1} = \frac{1}{f(x)}$.
   - **Right:** $f^{-1}$ denotes the inverse function under composition ($f(f^{-1}(x)) = x$), never the reciprocal $\frac{1}{f(x)}$.

2. **Choosing the Wrong $\pm$ Sign When Inverting a Quadratic:**
   - **Wrong:** Leaving $\pm$ in the inverse formula, or always picking the $+$ sign without checking the domain.
   - **Right:** Use the original domain of $x$ (for example, $x \ge 2$ in Example 12 or $x \in [1, 2]$ in Example 5) to select the unique valid sign.

3. **Forgetting to Convert $x$-Intervals to $y$-Intervals in Piecewise Inverses:**
   - **Wrong:** Keeping the original $x$-intervals (like $1 \le x \le 4$ instead of $1 \le x \le 16$) when writing $f^{-1}(x)$.
   - **Right:** The domain of each branch of $f^{-1}$ is the **range** of that branch of $f$.

4. **Assuming Invertibility Without Checking Onto / Monotonicity:**
   - **Wrong:** Inverting a formula like $f(x) = x^2$ on $\mathbb{R} \to \mathbb{R}$ directly.
   - **Right:** Always check that $f$ is strictly monotonic (one-one) and that its range equals the co-domain (onto) on the specified domain.

---

## Quick Check (Try It Yourself)

1. Let $f: [1, \infty) \to [2, \infty)$ be defined by $f(x) = x^2 - 2x + 3$. Find $f^{-1}(x)$.

<details>
<summary>Show Answer & Explanation</summary>

Complete the square:

$$f(x) = (x - 1)^2 + 2$$

For $x \ge 1$, $f$ is strictly increasing with range $[2, \infty)$, so it is a bijection. Set $y = (x - 1)^2 + 2$:

$$(x - 1)^2 = y - 2 \implies x - 1 = \pm\sqrt{y - 2}$$

Since $x \ge 1$, we have $x - 1 \ge 0$, so we pick the $+$ sign:

$$x = 1 + \sqrt{y - 2} \implies f^{-1}(x) = 1 + \sqrt{x - 2}, \quad x \ge 2$$

</details>

2. If $f(x) = x^3 + 3x + 2$ and $g = f^{-1}$, find the value of $g'(6)$.

<details>
<summary>Show Answer & Explanation</summary>

First find $a$ such that $f(a) = 6$:

$$a^3 + 3a + 2 = 6 \implies a^3 + 3a - 4 = 0$$

By inspection, $a = 1$ is a root ($1 + 3 - 4 = 0$). Since $f'(x) = 3x^2 + 3 > 0$ for all $x \in \mathbb{R}$, $f$ is strictly increasing, so $a = 1$ is the unique solution.

Using $g'(f(a)) = \frac{1}{f'(a)}$:

$$g'(6) = g'(f(1)) = \frac{1}{f'(1)} = \frac{1}{3(1)^2 + 3} = \frac{1}{6}$$

</details>

3. Find the number of real solutions of the equation $\frac{x^5 + 3}{4} = (4x - 3)^{1/5}$.

<details>
<summary>Show Answer & Explanation</summary>

Let $f(x) = \frac{x^5 + 3}{4}$. Since $f'(x) = \frac{5x^4}{4} \ge 0$ for all $x \in \mathbb{R}$, $f$ is strictly increasing and bijective on $\mathbb{R}$. Its inverse is $f^{-1}(x) = (4x - 3)^{1/5}$.

Thus the equation is $f(x) = f^{-1}(x)$. Since $f$ is strictly increasing, this reduces to $f(x) = x$:

$$\frac{x^5 + 3}{4} = x \implies x^5 - 4x + 3 = 0$$

Notice $x = 1$ is a root. Let $h(x) = x^5 - 4x + 3$; then $h'(x) = 5x^4 - 4 = 0$ at $x = \pm (4/5)^{1/4}$.
Checking the values at the critical points:
- At $x = -(4/5)^{1/4} \approx -0.946$: $h(x) > 0$.
- At $x = (4/5)^{1/4} \approx 0.946$: $h(x) = (4/5)^{5/4} - 4(4/5)^{1/4} + 3 < 0$ (since $(4/5)^{1/4}(4/5 - 4) + 3 = -\frac{16}{5}(4/5)^{1/4} + 3 < 0$).
- As $x \to -\infty$, $h(x) \to -\infty$; as $x \to +\infty$, $h(x) \to +\infty$.

By the Intermediate Value Theorem and sign changes of $h(x)$ across its turning points, $h(x) = 0$ has **3 real roots** (one negative root, one root in $(0, 1)$, and $x = 1$).

</details>

