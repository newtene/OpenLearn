# Nature of Roots and Conjugate Pairs

## Introduction

When you look at a quadratic equation $ax^2 + bx + c = 0$, you do not always need to solve it completely just to know *what kind* of answers it has. Are the solutions two distinct real numbers? Do they collapse into a single repeated value? Or do they leave the real number line altogether and become complex numbers?

Think of the **discriminant** $D = b^2 - 4ac$ as a diagnostic scanner for a quadratic equation. Before you invest time factoring or computing roots, $D$ tells you immediately whether the equation has real, rational, irrational, or imaginary roots and whether those roots must appear in **conjugate pairs**. In JEE Main and Advanced, this idea is tested constantly through parameter problems, triangle inequalities, perfect-square conditions, and even higher-degree polynomials.

**Prerequisites:** You should be comfortable with the standard form of a quadratic equation $ax^2 + bx + c = 0$ ($a \neq 0$), basic algebraic identities, and elementary properties of complex numbers ($i = \sqrt{-1}$).

---

## The Quadratic Formula and the Discriminant

Consider the general quadratic equation with real coefficients:

![Graphs of quadratic polynomials illustrating positive, zero, and negative discriminants](assets/quadratic-discriminant-cases.webp)
*Figure: Geometric interpretation of the discriminant D: two x-intercepts when D > 0, one tangent point when D = 0, and no real x-intercepts when D < 0.*

$$
ax^2 + bx + c = 0, \quad a, b, c \in \mathbb{R}, \quad a \neq 0
$$

### Step-by-Step Derivation of the Quadratic Formula

Start by dividing the entire equation by $a$ (valid since $a \neq 0$):

$$
x^2 + \frac{b}{a}x + \frac{c}{a} = 0
$$

Complete the square by adding and subtracting $\left(\frac{b}{2a}\right)^2$:

$$
\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2} + \frac{c}{a} = 0
$$

$$
\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}
$$

Let $D = b^2 - 4ac$ denote the **discriminant**. Taking the square root on both sides gives the quadratic formula:

$$
x = \frac{-b \pm \sqrt{D}}{2a}
$$

### Three Cases for Real Coefficients ($a, b, c \in \mathbb{R}, a \neq 0$)

Because $a$ and $b$ are real, the nature of the two roots depends entirely on the sign of $D$ inside $\sqrt{D}$:

1. **If $D > 0$:** $\sqrt{D}$ is a non-zero real number, so the two roots $\frac{-b + \sqrt{D}}{2a}$ and $\frac{-b - \sqrt{D}}{2a}$ are **real and distinct (unequal)**.
2. **If $D = 0$:** $\sqrt{D} = 0$, so both roots equal $-\frac{b}{2a}$. The roots are **real and coincident (equal)**, and the quadratic expression $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2$ is a perfect square (up to the leading factor $a$).
3. **If $D < 0$:** $\sqrt{D} = i\sqrt{-D}$ is purely imaginary, so the roots are **imaginary (non-real complex)**.

| Discriminant ($D = b^2 - 4ac$) | Nature of Roots ($a, b, c \in \mathbb{R}$) | Graphical Meaning ($y = ax^2 + bx + c$) |
| :--- | :--- | :--- |
| $D > 0$ | Real and distinct | Parabola cuts the $x$-axis at two distinct points |
| $D = 0$ | Real and coincident (equal) | Parabola touches the $x$-axis at one point (vertex) |
| $D < 0$ | Imaginary (complex conjugates) | Parabola does not intersect the $x$-axis |

```mermaid
flowchart TD
    A["Quadratic ax^2 + bx + c = 0 (a != 0, real coefficients)"] --> B["Compute D = b^2 - 4ac"]
    B -->|"D > 0"| C["Real and distinct roots"]
    B -->|"D = 0"| D["Real and equal roots (-b / 2a)"]
    B -->|"D < 0"| E["Imaginary roots (conjugate pair p + iq, p - iq)"]
```

### Example 1: Finding a Parameter for Equal Roots (Easy)

Find the values of $m$ for which the equation $(1 + m)x^2 - 2(1 + 3m)x + (1 + 8m) = 0$ has equal roots.

**Idea / Strategy:** A quadratic equation has equal roots if and only if its discriminant $D = 0$ (while ensuring the leading coefficient is non-zero so the equation remains quadratic).

Let $A = 1 + m$, $B = -2(1 + 3m)$, and $C = 1 + 8m$. First, note the domain check for a quadratic equation: $1 + m \neq 0$, so $m \neq -1$.

Set the discriminant $D = B^2 - 4AC = 0$:

$$
[-2(1 + 3m)]^2 - 4(1 + m)(1 + 8m) = 0
$$

$$
4(1 + 3m)^2 - 4(1 + m)(1 + 8m) = 0
$$

Divide both sides by $4$ and expand:

$$
(1 + 6m + 9m^2) - (1 + 9m + 8m^2) = 0
$$

$$
m^2 - 3m = 0
$$

$$
m(m - 3) = 0 \implies m = 0 \text{ or } m = 3
$$

Both $m = 0$ and $m = 3$ satisfy $m \neq -1$. Therefore, the required values are $m = 0, 3$.

### Example 2: Condition for a Quadratic Expression to Be a Perfect Square (Medium)

Show that the expression $x^2 + 2(a + b + c)x + 3(bc + ca + ab)$ will be a perfect square if $a = b = c$.

**Idea / Strategy:** A monic quadratic expression $x^2 + Bx + C$ is a perfect square if and only if the discriminant of the corresponding equation $x^2 + Bx + C = 0$ is zero.

Set $D = 0$ for $x^2 + 2(a + b + c)x + 3(bc + ca + ab) = 0$:

$$
4(a + b + c)^2 - 4(1)\cdot 3(bc + ca + ab) = 0
$$

Wait let us write the product without middle-dots:

$$
4(a + b + c)^2 - 4(3)(bc + ca + ab) = 0
$$

Divide through by $4$:

$$
(a + b + c)^2 - 3(ab + bc + ca) = 0
$$

Expand $(a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca)$:

$$
a^2 + b^2 + c^2 - ab - bc - ca = 0
$$

Multiply and divide by $2$ to rewrite as a sum of squares:

$$
\frac{1}{2}\left[(a - b)^2 + (b - c)^2 + (c - a)^2\right] = 0
$$

Since $a, b, c$ are real numbers, each squared term is non-negative. Their sum can be zero if and only if each term is zero:

$$
a - b = 0, \quad b - c = 0, \quad c - a = 0 \implies a = b = c
$$

Hence, the expression is a perfect square when $a = b = c$.

### Example 3: Real Roots Combined with the Triangle Inequality (JEE Level)

Find the set of all real values of $\lambda$ such that the roots of the equation

$$
x^2 + 2(a + b + c)x + 3\lambda(ab + bc + ca) = 0
$$

are always real for any choice of $a, b, c$, where $a, b, c$ represent the sides of a scalene triangle.

**Idea / Strategy:** First use the triangle inequality on $a, b, c$ to bound the ratio $\frac{(a + b + c)^2}{ab + bc + ca}$, and then apply $D \ge 0$ to find the values of $\lambda$ that work for *every* scalene triangle.

In any triangle with sides $a, b, c$, the sum of any two sides exceeds the third:

$$
a + b > c, \quad b + c > a, \quad c + a > b
$$

Rearranging gives:

$$
c - a < b, \quad a - b < c, \quad b - c < a
$$

Note that for a scalene triangle, $a, b, c$ are all distinct, and in fact $|c - a| < b$, $|a - b| < c$, $|b - c| < a$. Squaring each inequality and adding all three:

$$
(c - a)^2 + (a - b)^2 + (b - c)^2 < a^2 + b^2 + c^2
$$

Expand the left-hand side:

$$
2(a^2 + b^2 + c^2) - 2(ab + bc + ca) < a^2 + b^2 + c^2
$$

$$
a^2 + b^2 + c^2 - 2(ab + bc + ca) < 0
$$

Add $4(ab + bc + ca)$ to both sides so the left-hand side becomes $(a + b + c)^2$:

$$
(a + b + c)^2 - 4(ab + bc + ca) < 0
$$

Since $a, b, c > 0$, we have $ab + bc + ca > 0$, so dividing gives:

$$
\frac{(a + b + c)^2}{ab + bc + ca} < 4
$$

Now apply the condition for real roots ($D \ge 0$) to the given quadratic:

$$
4(a + b + c)^2 - 4(3\lambda)(ab + bc + ca) \ge 0
$$

$$
\frac{(a + b + c)^2}{ab + bc + ca} \ge 3\lambda
$$

For the roots to be real for *any* scalene triangle, $3\lambda$ must be less than or equal to the expression $\frac{(a + b + c)^2}{ab + bc + ca}$, which can get arbitrarily close to $4$ (and is always strictly less than $4$). Thus:

$$
3\lambda \le \frac{(a + b + c)^2}{ab + bc + ca} < 4 \implies \lambda < \frac{4}{3}
$$

Wait: could $\lambda = \frac{4}{3}$ work? No, because if $\lambda = \frac{4}{3}$, then $3\lambda = 4 > \frac{(a + b + c)^2}{ab + bc + ca}$, which would make $D < 0$ for every scalene triangle! Therefore, the required set of real values is:

$$
\lambda \in \left(-\infty, \frac{4}{3}\right)
$$

### Example 4: At Least One Real Root in a Dual-Quadratic System (JEE Level)

Let $p, q, r, s \in \mathbb{R}$ and consider the two quadratic equations $x^2 + px + q = 0$ and $x^2 + rx + s = 0$ such that $2(q + s) = pr$. Show that at least one of the equations has real roots.

**Idea / Strategy:** When two equations are linked by a relation among their coefficients, examine the **sum** of their discriminants $D_1 + D_2$. If $D_1 + D_2 \ge 0$, they cannot both be negative.

Write the discriminants of the two equations:

$$
D_1 = p^2 - 4q
$$

$$
D_2 = r^2 - 4s
$$

Add $D_1$ and $D_2$:

$$
D_1 + D_2 = p^2 + r^2 - 4(q + s)
$$

Substitute $2(q + s) = pr$, which means $4(q + s) = 2pr$:

$$
D_1 + D_2 = p^2 + r^2 - 2pr = (p - r)^2
$$

Since $p, r \in \mathbb{R}$, we have $(p - r)^2 \ge 0$, so:

$$
D_1 + D_2 \ge 0
$$

If both equations had imaginary roots, then both $D_1 < 0$ and $D_2 < 0$, which would force $D_1 + D_2 < 0$, a contradiction. Hence, at least one of $D_1$ or $D_2$ must be non-negative, meaning at least one of the equations has real roots.

---

## Rational Coefficients and Irrational Conjugate Pairs

Now suppose the coefficients are not just real, but **rational**:

$$
ax^2 + bx + c = 0, \quad a, b, c \in \mathbb{Q}, \quad a \neq 0
$$

In the quadratic formula $x = \frac{-b}{2a} \pm \frac{\sqrt{D}}{2a}$, the term $-\frac{b}{2a}$ is always rational. Therefore, whether the roots are rational or irrational depends entirely on $\sqrt{D}$:

1. **If $D$ is a perfect square** (of a rational number, or an integer square when $a, b, c \in \mathbb{Z}$), then $\sqrt{D} \in \mathbb{Q}$, so **both roots are rational**.
2. **If $D > 0$ is not a perfect square**, then $\sqrt{D}$ is irrational. Writing $p = -\frac{b}{2a} \in \mathbb{Q}$ and $\sqrt{q} = \frac{\sqrt{D}}{2a}$ (where $\sqrt{q}$ is irrational), the two roots are:

$$
\alpha = p + \sqrt{q} \quad \text{and} \quad \beta = p - \sqrt{q}
$$

In other words, when all coefficients are rational, **irrational roots always occur in conjugate pairs**: if $p + \sqrt{q}$ is one root (with $p \in \mathbb{Q}$ and $\sqrt{q}$ irrational), then $p - \sqrt{q}$ must be the other root.

### Example 5: Forming a Rational-Coefficient Quadratic from One Irrational Root (Easy)

If the coefficients of a quadratic equation are rational and the coefficient of $x^2$ is $1$, find the equation one of whose roots is $\sqrt{2} - 1$.

**Idea / Strategy:** First separate the given root into its rational part $p$ and irrational part $\sqrt{q}$. Then use the conjugate root theorem for rational coefficients to find the second root.

Rewrite the given root with the rational part first:

$$
\alpha = -1 + \sqrt{2}
$$

Since the coefficients of the quadratic equation are rational, irrational roots occur in conjugate pairs. Thus, the other root is:

$$
\beta = -1 - \sqrt{2}
$$

Using $(x - \alpha)(x - \beta) = 0$:

$$
\left(x - (-1 + \sqrt{2})\right)\left(x - (-1 - \sqrt{2})\right) = 0
$$

$$
[(x + 1) - \sqrt{2}][(x + 1) + \sqrt{2}] = 0
$$

$$
(x + 1)^2 - (\sqrt{2})^2 = 0
$$

$$
x^2 + 2x + 1 - 2 = 0 \implies x^2 + 2x - 1 = 0
$$

### Example 6: Integral Roots via Perfect-Square Discriminant (Medium)

Find all the integral values of $a$ for which the quadratic equation $(x - a)(x - 10) + 1 = 0$ has integral roots.

**Idea / Strategy:** Since every integer is rational, integral roots require $D$ to be a perfect square. Express $D$ by completing the square in $a$ and use the difference of two squares.

Expand the given equation:

$$
x^2 - (a + 10)x + 10a + 1 = 0
$$

Compute the discriminant $D$:

$$
D = (a + 10)^2 - 4(10a + 1) = a^2 + 20a + 100 - 40a - 4 = a^2 - 20a + 96
$$

Complete the square in $a$:

$$
D = (a - 10)^2 - 100 + 96 = (a - 10)^2 - 4
$$

Rearrange this as:

$$
(a - 10)^2 - D = 4
$$

Since $a$ is an integer, $(a - 10)^2$ is a perfect square of an integer. For the quadratic to have integral (hence rational) roots, $D$ must also be a perfect square of an integer. The only two perfect squares whose difference is $4$ are $4$ and $0$ (since consecutive squares $0, 1, 4, 9, 16, \dots$ have differences $1, 3, 5, 7, \dots$, and $4 - 0 = 4$).

Therefore:

$$
(a - 10)^2 = 4 \quad \text{and} \quad D = 0
$$

$$
a - 10 = \pm 2 \implies a = 12 \text{ or } a = 8
$$

Checking both values:
- If $a = 8$: $x^2 - 18x + 81 = 0 \implies (x - 9)^2 = 0 \implies x = 9 \in \mathbb{Z}$.
- If $a = 12$: $x^2 - 22x + 121 = 0 \implies (x - 11)^2 = 0 \implies x = 11 \in \mathbb{Z}$.

Thus, the integral values of $a$ are $a = 8, 12$.

---

## Imaginary Roots and Complex Conjugate Pairs

When $a, b, c \in \mathbb{R}$ ($a \neq 0$) and $D < 0$, the quadratic formula gives:

![Complex number and its complex conjugate reflected across the real axis in the complex plane](assets/complex-conjugate-plane.webp)
*Figure: A complex number and its conjugate are reflections of each other across the real axis.*

$$
x = \frac{-b}{2a} \pm i\frac{\sqrt{-D}}{2a}
$$

Setting $p = -\frac{b}{2a} \in \mathbb{R}$ and $q = \frac{\sqrt{-D}}{2a} \in \mathbb{R}$ ($q \neq 0$), the two roots are $p + iq$ and $p - iq$.

This gives a fundamental rule for equations with real coefficients: **if $p + iq$ ($p, q \in \mathbb{R}$) is one root of a quadratic equation with real coefficients, then its complex conjugate $p - iq$ must be the other root (and vice versa).**

More generally, for *any* polynomial equation $f(x) = 0$ of degree $n$ with all real coefficients, if $\alpha + i\beta$ is a root, then $\alpha - i\beta$ is also a root. Because non-real roots always come in pairs, **every polynomial with real coefficients has an even number of imaginary roots**.

### Example 7: Counting Real Roots of a Biquadratic Equation (JEE Level)

If the coefficients of a biquadratic equation are all distinct and belong to the set $\{-9, -5, 3, 4, 7\}$, determine the minimum number of real roots the equation must have (specifically, show it has at least two real roots).

**Idea / Strategy:** Sum all five elements in the coefficient set to test whether $x = 1$ is a root, then use the fact that imaginary roots of a real-coefficient polynomial occur in conjugate pairs.

Let the biquadratic equation be:

$$
ax^4 + bx^3 + cx^2 + dx + e = 0
$$

where $a, b, c, d, e$ are the five distinct numbers from $\{-9, -5, 3, 4, 7\}$ in some order. Regardless of the order, their sum is:

$$
a + b + c + d + e = (-9) + (-5) + 3 + 4 + 7 = 0
$$

Substituting $x = 1$ into the equation gives $a(1)^4 + b(1)^3 + c(1)^2 + d(1) + e = a + b + c + d + e = 0$. Hence, $x = 1$ is definitely a real root.

Now consider all $4$ roots of this degree-$4$ polynomial with real coefficients:
- Imaginary roots must occur in complex conjugate pairs, so the number of imaginary roots must be even ($0, 2,$ or $4$).
- Since $x = 1$ is already one real root, the equation cannot have $4$ imaginary roots.
- Therefore, there are at most $2$ imaginary roots, which guarantees **at least two real roots**.

---

## Quick Formula Summary

| Concept | Formula / Condition | Condition / Domain |
| :--- | :--- | :--- |
| Quadratic formula | $x = \frac{-b \pm \sqrt{D}}{2a}$, where $D = b^2 - 4ac$ | $a \neq 0$ |
| Real and distinct roots | $D > 0$ | $a, b, c \in \mathbb{R}, a \neq 0$ |
| Real and equal roots (perfect square) | $D = 0$ (both roots equal $-\frac{b}{2a}$) | $a, b, c \in \mathbb{R}, a \neq 0$ |
| Imaginary roots | $D < 0$ | $a, b, c \in \mathbb{R}, a \neq 0$ |
| Complex conjugate pairs | Roots are $p + iq$ and $p - iq$ | $a, b, c \in \mathbb{R}$ ($p, q \in \mathbb{R}$) |
| Rational roots | $D$ is a perfect square of a rational number | $a, b, c \in \mathbb{Q}, a \neq 0$ |
| Irrational conjugate pairs | Roots are $p + \sqrt{q}$ and $p - \sqrt{q}$ | $a, b, c \in \mathbb{Q}$ ($p \in \mathbb{Q}$, $\sqrt{q}$ irrational) |

---

## Common Mistakes and JEE Traps

1. **Forgetting to check $a \neq 0$ when setting $D = 0$:**
   - **Wrong:** Setting $D = 0$ on $(k - 1)x^2 + 2kx + k = 0$ and blindly accepting $k = 1$ if it appears.
   - **Right:** Always check that the leading coefficient is non-zero; if the leading coefficient becomes $0$, the equation drops to linear (at most one root) or a contradiction/identity.

2. **Assuming irrational roots pair up when coefficients are NOT rational:**
   - **Wrong:** Concluding that if $2 + \sqrt{3}$ is a root of $x^2 + bx + c = 0$, then $2 - \sqrt{3}$ must also be a root, even when $b$ or $c$ is irrational.
   - **Right:** Irrational conjugate pairing ($p \pm \sqrt{q}$) holds **only** when all coefficients $a, b, c$ are rational ($a, b, c \in \mathbb{Q}$). Similarly, complex conjugate pairing ($p \pm iq$) requires real coefficients ($a, b, c \in \mathbb{R}$).

3. **Writing the irrational conjugate of $\sqrt{2} - 1$ with the wrong sign:**
   - **Wrong:** Taking the conjugate of $\sqrt{2} - 1$ as $\sqrt{2} + 1$.
   - **Right:** Always write the rational part first: $-1 + \sqrt{2}$, and negate the *irrational* part to get $-1 - \sqrt{2}$.

---

## Quick Check (Try It Yourself)

1. Find the value of $k$ for which the quadratic equation $kx^2 + 6x + 1 = 0$ has real and equal roots.

<details>
<summary>Show Answer & Explanation</summary>

For the equation to be quadratic, $k \neq 0$. For real and equal roots, set the discriminant $D = 0$:

$$D = 6^2 - 4(k)(1) = 36 - 4k = 0 \implies k = 9$$

Since $9 \neq 0$, the required value is $k = 9$.

</details>

2. Find the monic quadratic equation with rational coefficients if one of its roots is $2 - \sqrt{5}$.

<details>
<summary>Show Answer & Explanation</summary>

Since the coefficients are rational, the irrational roots occur in conjugate pairs. The other root is $2 + \sqrt{5}$.

- Sum of roots: $(2 - \sqrt{5}) + (2 + \sqrt{5}) = 4$
- Product of roots: $(2 - \sqrt{5})(2 + \sqrt{5}) = 4 - 5 = -1$

Thus, the monic quadratic equation is:

$$x^2 - 4x - 1 = 0$$

</details>

3. If $1 + 2i$ is a root of $x^2 + px + q = 0$, where $p, q \in \mathbb{R}$, find the value of $p + q$.

<details>
<summary>Show Answer & Explanation</summary>

Since $p, q \in \mathbb{R}$, imaginary roots occur in complex conjugate pairs, so the other root is $1 - 2i$.

- Sum of roots: $-p = (1 + 2i) + (1 - 2i) = 2 \implies p = -2$
- Product of roots: $q = (1 + 2i)(1 - 2i) = 1^2 - (2i)^2 = 1 + 4 = 5$

Therefore, $p + q = -2 + 5 = 3$.

</details>

