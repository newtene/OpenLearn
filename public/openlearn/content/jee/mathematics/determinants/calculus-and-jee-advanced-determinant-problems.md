# Calculus and JEE Advanced Determinant Problems

## Introduction

In JEE Main and JEE Advanced, determinants rarely appear as isolated $3 \times 3$ arithmetic exercises. Instead, examiners blend determinants with **calculus** (differentiation, integration, maxima/minima, and Taylor expansions), **trigonometry**, **complex numbers**, **sequences (A.P.)**, and **inequalities (AM-GM)**.

Think of a determinant with variable entries as a **compressed polynomial or trigonometric function**. Expanding a $3 \times 3$ determinant directly can produce a messy expression with dozens of terms, whereas applying smart **row/column operations** first collapses the determinant into a clean, factorable form just like simplifying an algebraic fraction before differentiating it.

**Prerequisites:**
- Expansion of $2 \times 2$ and $3 \times 3$ determinants
- Basic row and column operations ($R_i \to R_i + kR_j$, $C_i \to C_i + kC_j$)
- Basics of differentiation, quadratic functions (discriminant and vertex/range), trigonometric identities, and the AM-GM inequality

---

## Differentiation of Determinants and Quadratic Range Analysis

When a determinant has entries that are functions of $x$, say $f'(x)$ is given in determinant form, you have two main tools:
1. **Simplify first using row/column operations** to eliminate $x$ from two rows or two columns, leaving $x$ in only one row or column before expanding.
2. **Integrate $f'(x)$** to recover $f(x)$, use boundary conditions (like $f(0)$, $f(1)$) and extrema conditions ($f'(x_0) = 0$) to find unknown constants, and then analyze the resulting quadratic function $f(x) = ax^2 + bx + c$.

For a quadratic $f(x) = ax^2 + bx + c$ with $a > 0$:
- **Discriminant:** $D = b^2 - 4ac$. If $D < 0$, $f(x) = 0$ has **imaginary (non-real) roots**.
- **Minimum value:** Occurs at $x = -\frac{b}{2a}$ (where $f'(x) = 0$), and the minimum value is $f_{\min} = -\frac{D}{4a}$.
- **Range:** $\left[-\frac{D}{4a}, \infty\right)$.

### Example 1: Simplifying a Functional Determinant $f'(x)$ to a Linear Polynomial

Suppose $f(x)$ satisfies $f(0) = 2$, $f(1) = 1$, $f$ has a minimum value at $x = \frac{5}{2}$, and for all $x$:

$$
f'(x) = \begin{vmatrix} 2ax & 2ax - 1 & 2ax + b + 1 \\ b & b + 1 & -1 \\ 2(ax + b) & 2ax + 2b + 1 & 2ax + b \end{vmatrix}
$$

Simplify $f'(x)$ and find the value of $f(x)$ and $f(2)$.

**Idea / Strategy:** Notice that $2ax$ appears in all three entries of $R_1$ and in $C_1, C_2, C_3$ of $R_3$. Subtracting $C_3$ from $C_1$ and $C_2$ immediately cancels $2ax$ from multiple entries.

**Step 1: Apply column operations $C_1 \to C_1 - C_3$ and $C_2 \to C_2 - C_3$.**

$$
f'(x) = \begin{vmatrix} -(b+1) & -(b+2) & 2ax + b + 1 \\ b + 1 & b + 2 & -1 \\ b & b + 1 & 2ax + b \end{vmatrix}
$$

**Step 2: Apply row operations $R_1 \to R_1 + R_2$ and $R_3 \to R_3 - R_2$.**

$$
f'(x) = \begin{vmatrix} 0 & 0 & 2ax + b \\ b + 1 & b + 2 & -1 \\ -1 & -1 & 2ax + b + 1 \end{vmatrix}
$$

**Step 3: Expand along $R_1$.**

$$
f'(x) = (2ax + b)\begin{vmatrix} b+1 & b+2 \\ -1 & -1 \end{vmatrix} = (2ax + b)[-(b + 1) + (b + 2)] = 2ax + b
$$

**Step 4: Integrate $f'(x)$ and apply the given conditions.**

Integrating both sides with respect to $x$:

$$
f(x) = ax^2 + bx + c
$$

1. Using $f(0) = 2$: $c = 2$.
2. Using $f(1) = 1$: $a + b + 2 = 1 \implies a + b = -1$.
3. Since $f$ has a minimum at $x = \frac{5}{2}$, we have $f'\left(\frac{5}{2}\right) = 0$:

$$
2a\left(\frac{5}{2}\right) + b = 0 \implies 5a + b = 0
$$

Subtracting $a + b = -1$ from $5a + b = 0$:

$$
4a = 1 \implies a = \frac{1}{4}, \quad b = -\frac{5}{4}
$$

Thus, the function is:

$$
f(x) = \frac{1}{4}x^2 - \frac{5}{4}x + 2
$$

Checking $f(2)$:

$$
f(2) = \frac{1}{4}(4) - \frac{5}{4}(2) + 2 = 1 - \frac{5}{2} + 2 = \frac{1}{2}
$$

### Example 2: Finding the Nature of Roots and Range of $f(x)$

For the function $f(x) = \frac{1}{4}x^2 - \frac{5}{4}x + 2$ obtained in Example 1, determine:
1. The nature of the roots of $f(x) = 0$.
2. The range of $f(x)$ for $x \in \mathbb{R}$.

![Graph of a quadratic parabola showing the turning point, axis of symmetry, and y-intercept](content/jee/mathematics/quadratic-equation/assets/quadratic-key-values.webp)
*Figure: Key features of an upward-opening quadratic parabola: the turning point determines the global minimum and range.*

**Idea / Strategy:** Compute the discriminant $D = b^2 - 4ac$ to classify the roots, and since $a = \frac{1}{4} > 0$, use $-\frac{D}{4a}$ as the global minimum.

**Step 1: Compute the discriminant $D$.**

$$
D = b^2 - 4ac = \left(-\frac{5}{4}\right)^2 - 4\left(\frac{1}{4}\right)(2) = \frac{25}{16} - 2 = -\frac{7}{16} < 0
$$

Since $D < 0$, the equation $f(x) = 0$ has **imaginary (non-real) roots**.

**Step 2: Find the minimum value and range.**

Since $a = \frac{1}{4} > 0$, the parabola opens upward and attains its minimum value at $x = \frac{5}{2}$:

$$
f_{\min} = -\frac{D}{4a} = -\frac{-7/16}{4(1/4)} = \frac{7}{16}
$$

Therefore, the range of $f(x)$ is:

$$
\left[\frac{7}{16}, \infty\right)
$$

---

## Polynomial Coefficient Extraction and Root Sums

Determinants containing $x$ in multiple entries often represent polynomials $P(x)$. You do **not** need to expand the entire polynomial to extract a specific coefficient or analyze its roots:
- **Constant term $a_0$:** Simply substitute $x = 0$ directly into the determinant and evaluate the numerical determinant.
- **Coefficient of $x$:** Use Taylor/Maclaurin series expansions (such as $\sin x \approx x$, $\cos x \approx 1 - \frac{x^2}{2}$, $\log(1+x) \approx x$) and drop terms of degree $2$ or higher where they cannot contribute to the linear $x$ term.
- **Sum/product of roots:** Substitute $t = g(x)$ to reduce the degree of the determinant equation, solve the simpler polynomial in $t$, and then back-substitute to find all roots in $x$.

### Example 3: Constant Term of a Determinant Polynomial

If

$$
\begin{vmatrix} x & 2 & x \\ 1 & x & 6 \\ x & x & x+1 \end{vmatrix} = a_4 x^4 + a_3 x^3 + a_2 x^2 + a_1 x + a_0
$$

find the value of $a_0$.

**Idea / Strategy:** The constant term $a_0$ is simply $f(0)$. Substitute $x = 0$ before doing any expansion.

**Step 1: Substitute $x = 0$.**

$$
a_0 = \begin{vmatrix} 0 & 2 & 0 \\ 1 & 0 & 6 \\ 0 & 0 & 1 \end{vmatrix}
$$

**Step 2: Expand along $R_1$ (or $R_3$).**

$$
a_0 = -2\begin{vmatrix} 1 & 6 \\ 0 & 1 \end{vmatrix} = -2(1 - 0) = -2
$$

### Example 4: Coefficient of $x$ Using Series Expansions

Find the coefficient of $x$ in:

$$
f(x) = \begin{vmatrix} x & 1 + \sin x & \cos x \\ 1 & \log(1 + x) & 2 \\ x^2 & 1 + x^2 & 0 \end{vmatrix}
$$

**Idea / Strategy:** For $x$ near $0$, replace $\sin x$, $\cos x$, and $\log(1+x)$ with their leading Maclaurin terms up to degree $1$ (keeping track of $x^2$ only where needed), then expand to read off the $x$ coefficient.

**Step 1: Use Maclaurin expansions around $x = 0$.**

$$
\sin x = x - \frac{x^3}{6} + \cdots, \quad \cos x = 1 - \frac{x^2}{2} + \cdots, \quad \log(1+x) = x - \frac{x^2}{2} + \cdots
$$

Replacing transcendental functions with their leading terms for extracting the coefficient of $x$:

$$
\begin{vmatrix} x & 1 + x & 1 \\ 1 & x & 2 \\ x^2 & 1 & 0 \end{vmatrix}
$$

**Step 2: Expand along $R_1$.**

$$
x(0 - 2) - (1 + x)(0 - 2x^2) + 1(1 - x^3) = -2x + 2x^2 + 2x^3 + 1 - x^3
$$

Thus, the coefficient of $x$ is **$-2$**.

### Example 5: Eliminating $x$ Completely from a Linear-Entry Determinant

Evaluate the determinant:

$$
\Delta = \begin{vmatrix} x+2 & x+3 & x+5 \\ x+4 & x+6 & x+9 \\ x+8 & x+11 & x+15 \end{vmatrix}
$$

**Idea / Strategy:** Because $x$ appears with coefficient $1$ in every entry, subtracting adjacent rows eliminates $x$ from two rows immediately.

**Step 1: Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_2$.**

$$
\Delta = \begin{vmatrix} x+2 & x+3 & x+5 \\ 2 & 3 & 4 \\ 4 & 5 & 6 \end{vmatrix}
$$

**Step 2: Apply $R_1 \to R_1 - R_2$ and $R_3 \to R_3 - R_2$.**

$$
\Delta = \begin{vmatrix} x & x & x+1 \\ 2 & 3 & 4 \\ 2 & 2 & 2 \end{vmatrix} = 2\begin{vmatrix} x & x & x+1 \\ 2 & 3 & 4 \\ 1 & 1 & 1 \end{vmatrix}
$$

**Step 3: Apply $C_2 \to C_2 - C_1$ and $C_3 \to C_3 - C_2$, then expand along $R_3$.**

$$
\Delta = 2\begin{vmatrix} x & 0 & 1 \\ 2 & 1 & 1 \\ 1 & 0 & 0 \end{vmatrix} = 2 \cdot 1(0 - 1) = -2
$$

### Example 6: Sum of Other Five Roots of a Degree-6 Determinant Equation

If one of the roots of the equation

$$
\begin{vmatrix} 7 & 6 & x^2 - 13 \\ 2 & x^2 - 13 & 2 \\ x^2 - 13 & 3 & 7 \end{vmatrix} = 0
$$

is $-2$, find the sum of all other five roots.

**Idea / Strategy:** Substitute $t = x^2 - 13$ to turn the degree-6 equation in $x$ into a cubic equation in $t$.

**Step 1: Substitute $t = x^2 - 13$ and expand.**

$$
\begin{vmatrix} 7 & 6 & t \\ 2 & t & 2 \\ t & 3 & 7 \end{vmatrix} = 0
$$

Expanding along $R_1$:

$$
7(7t - 6) - 6(14 - 2t) + t(6 - t^2) = 0
$$

$$
49t - 42 - 84 + 12t + 6t - t^3 = 0 \implies t^3 - 67t + 126 = 0
$$

**Step 2: Factor the cubic using the given root.**

Since $x = -2$ (or $x = 2$) is a root, $t = (\pm 2)^2 - 13 = -9$ is a root of $t^3 - 67t + 126 = 0$. Factoring out $(t + 9)$:

$$
(t + 9)(t^2 - 9t + 14) = 0 \implies (t + 9)(t - 2)(t - 7) = 0
$$

So $t \in \{-9, 2, 7\}$.

**Step 3: Solve for $x$ and find the sum of the other five roots.**

- $x^2 - 13 = -9 \implies x^2 = 4 \implies x = \pm 2$
- $x^2 - 13 = 2 \implies x^2 = 15 \implies x = \pm \sqrt{15}$
- $x^2 - 13 = 7 \implies x^2 = 20 \implies x = \pm \sqrt{20}$

The six roots are $2, -2, \sqrt{15}, -\sqrt{15}, \sqrt{20}, -\sqrt{20}$, whose total sum is $0$. Excluding the root $-2$, the sum of the other five roots is:

$$
0 - (-2) = 2
$$

---

## Complex-Entry and Trigonometric Determinants

Determinants with complex entries ($i = \sqrt{-1}$) or trigonometric functions follow the exact same row/column rules as real determinants:
- **Complex entries:** Factor out common surds (such as $\sqrt{6}$) first, then use row operations to create zeros in $C_1$, and finally use $i$-multiplied column operations (e.g., $C_2 \to C_2 - \sqrt{2}\,i\,C_1$) to cancel imaginary terms.
- **Trigonometric entries:** Look for combinations that form $\sin^2\theta + \cos^2\theta = 1$ or $(a\cos\theta + b\sin\theta)^2$. Recall that the maximum value of $a\cos\theta + b\sin\theta$ is $\sqrt{a^2 + b^2}$, so the maximum value of $(a\cos\theta + b\sin\theta)^2$ is $a^2 + b^2$.

### Example 7: Evaluating a Complex-Entry Determinant

Evaluate:

$$
\Delta = \begin{vmatrix} \sqrt{6} & 2i & 3 + \sqrt{6} \\ \sqrt{12} & \sqrt{3} + \sqrt{8}\,i & 3\sqrt{2} + \sqrt{6}\,i \\ \sqrt{18} & \sqrt{2} + \sqrt{12}\,i & \sqrt{27} + 2i \end{vmatrix}
$$

**Idea / Strategy:** Factor $\sqrt{6}$ out of $C_1$ so the first column becomes $[1, \sqrt{2}, \sqrt{3}]^T$, then clear $C_1$ below the first row.

**Step 1: Factor $\sqrt{6}$ from $C_1$.**

Note that $\sqrt{12} = \sqrt{6}\cdot\sqrt{2}$, $\sqrt{18} = \sqrt{6}\cdot\sqrt{3}$, $\sqrt{8} = 2\sqrt{2}$, $\sqrt{12} = 2\sqrt{3}$, and $\sqrt{27} = 3\sqrt{3}$:

$$
\Delta = \sqrt{6}\begin{vmatrix} 1 & 2i & 3 + \sqrt{6} \\ \sqrt{2} & \sqrt{3} + 2\sqrt{2}\,i & 3\sqrt{2} + \sqrt{6}\,i \\ \sqrt{3} & \sqrt{2} + 2\sqrt{3}\,i & 3\sqrt{3} + 2i \end{vmatrix}
$$

**Step 2: Apply $R_2 \to R_2 - \sqrt{2}R_1$ and $R_3 \to R_3 - \sqrt{3}R_1$.**

$$
\Delta = \sqrt{6}\begin{vmatrix} 1 & 2i & 3 + \sqrt{6} \\ 0 & \sqrt{3} & \sqrt{6}\,i - 2\sqrt{3} \\ 0 & \sqrt{2} & 2i - 3\sqrt{2} \end{vmatrix} = \sqrt{6}\begin{vmatrix} \sqrt{3} & \sqrt{6}\,i - 2\sqrt{3} \\ \sqrt{2} & 2i - 3\sqrt{2} \end{vmatrix}
$$

**Step 3: Apply $C_2 \to C_2 - \sqrt{2}\,i\,C_1$ and evaluate.**

$$
\Delta = \sqrt{6}\begin{vmatrix} \sqrt{3} & -2\sqrt{3} \\ \sqrt{2} & -3\sqrt{2} \end{vmatrix} = \sqrt{6}(-3\sqrt{6} + 2\sqrt{6}) = \sqrt{6}(-\sqrt{6}) = -6
$$

### Example 8: Trigonometric Determinant Independent of $\theta$

If

$$
f(\theta) = \begin{vmatrix} \cos^2\theta & \cos\theta\sin\theta & -\sin\theta \\ \cos\theta\sin\theta & \sin^2\theta & \cos\theta \\ \sin\theta & -\cos\theta & 0 \end{vmatrix}
$$

find $f(\pi/3)$.

**Idea / Strategy:** Use $R_3$ multiplied by $\sin\theta$ and $\cos\theta$ to complete $\cos^2\theta + \sin^2\theta = 1$ along the main diagonal.

**Step 1: Apply $R_1 \to R_1 + (\sin\theta)R_3$ and $R_2 \to R_2 - (\cos\theta)R_3$.**

$$
f(\theta) = \begin{vmatrix} \cos^2\theta + \sin^2\theta & \cos\theta\sin\theta - \sin\theta\cos\theta & -\sin\theta \\ \cos\theta\sin\theta - \cos\theta\sin\theta & \sin^2\theta + \cos^2\theta & \cos\theta \\ \sin\theta & -\cos\theta & 0 \end{vmatrix} = \begin{vmatrix} 1 & 0 & -\sin\theta \\ 0 & 1 & \cos\theta \\ \sin\theta & -\cos\theta & 0 \end{vmatrix}
$$

**Step 2: Expand along $R_1$.**

$$
f(\theta) = 1(0 + \cos^2\theta) - \sin\theta(0 - \sin\theta) = \cos^2\theta + \sin^2\theta = 1
$$

Since $f(\theta) = 1$ for all $\theta$, we get $f(\pi/3) = 1$.

### Example 9: Maximum Value of a Trigonometric Determinant

Find the maximum value of:

$$
D = \begin{vmatrix} 1 & 3\cos\theta & 1 \\ \sin\theta & 1 & 3\cos\theta \\ 1 & \sin\theta & 1 \end{vmatrix}
$$

**Idea / Strategy:** Expand $D$ and group terms into a perfect square in $\cos\theta$ and $\sin\theta$.

**Step 1: Expand along $R_1$.**

$$
D = 1(1 - 3\sin\theta\cos\theta) - 3\cos\theta(\sin\theta - 3\cos\theta) + 1(\sin^2\theta - 1)
$$

$$
D = 1 - 3\sin\theta\cos\theta - 3\sin\theta\cos\theta + 9\cos^2\theta + \sin^2\theta - 1
$$

$$
D = 9\cos^2\theta - 6\sin\theta\cos\theta + \sin^2\theta = (3\cos\theta - \sin\theta)^2
$$

**Step 2: Maximize $(3\cos\theta - \sin\theta)^2$.**

For any real $\theta$, $-\sqrt{3^2 + (-1)^2} \le 3\cos\theta - \sin\theta \le \sqrt{3^2 + (-1)^2}$, i.e., $-\sqrt{10} \le 3\cos\theta - \sin\theta \le \sqrt{10}$. Squaring gives:

$$
D_{\max} = (\sqrt{10})^2 = 10
$$

---

## Arithmetic Progression (A.P.) Properties in Determinants

If three numbers $a, b, c$ are in Arithmetic Progression (A.P.), then $b - a = c - b = d$, or equivalently:

$$
a + c - 2b = 0
$$

Whenever a determinant has rows or columns whose entries are linear in $a, b, c$ (or consecutive terms of an A.P.), the operation **$R_1 \to R_1 + R_3 - 2R_2$** (or the corresponding column operation) annihilates those entries!

### Example 10: Determinant with $a, b, c$ in A.P.

If $a, b, c$ are in A.P., simplify:

$$
f(x) = \begin{vmatrix} x + a & x^2 + 1 & 1 \\ x + b & 2x^2 - 1 & 1 \\ x + c & 3x^2 - 2 & 1 \end{vmatrix}
$$

**Idea / Strategy:** Apply $R_1 \to R_1 + R_3 - 2R_2$ to exploit $a + c - 2b = 0$ and cancel the $x^2$ terms simultaneously.

**Step 1: Apply $R_1 \to R_1 + R_3 - 2R_2$.**

- Column 1: $(x + a) + (x + c) - 2(x + b) = a + c - 2b = 0$
- Column 2: $(x^2 + 1) + (3x^2 - 2) - 2(2x^2 - 1) = 4x^2 - 1 - 4x^2 + 2 = 1$
- Column 3: $1 + 1 - 2(1) = 0$

Thus:

$$
f(x) = \begin{vmatrix} 0 & 1 & 0 \\ x + b & 2x^2 - 1 & 1 \\ x + c & 3x^2 - 2 & 1 \end{vmatrix}
$$

**Step 2: Expand along $R_1$.**

$$
f(x) = -1\big[(x + b)(1) - (x + c)(1)\big] = -(b - c) = c - b = d
$$

So $f(x)$ is a constant equal to the common difference $d = b - a$ of the A.P. (independent of $x$; for instance, if $d = -2$, then $f(x) = -2$).

---

## AM-GM Inequality Applications from Determinant Equations

In JEE Advanced comprehension problems, a vanishing determinant equation often reduces after row operations and division by a non-zero product to a symmetric sum of fractions equal to a constant. Applying the **AM-GM inequality** ($\frac{A + B + C}{3} \ge (ABC)^{1/3}$ for $A, B, C > 0$) then yields a sharp upper bound on the product.

![Geometric visual proof of the AM-GM inequality using a semicircle](content/jee/mathematics/sequences-and-series/assets/am-gm-semicircle.webp)
*Figure: Geometric illustration of the AM-GM inequality: the arithmetic mean always bounds the geometric mean from above for positive quantities.*

### Example 11: Deducing a Product Bound via AM-GM from a Determinant Equation

Suppose $x > m$, $y > n$, $z > r$ ($x, y, z > 0$) satisfy:

$$
\begin{vmatrix} x & n & r \\ m & y & r \\ m & n & z \end{vmatrix} = 0
$$

1. Show that $\frac{x}{x-m} + \frac{y}{y-n} + \frac{z}{z-r} = 2$ and $\frac{m}{x-m} + \frac{n}{y-n} + \frac{r}{z-r} = -1$.
2. Deduce the upper bound on $\frac{xyz}{(x-m)(y-n)(z-r)}$ using AM-GM.

**Idea / Strategy:** Subtract adjacent rows to expose $(x - m)$, $(y - n)$, and $(z - r)$, divide by their product, and then apply AM-GM to the three positive fractions.

**Step 1: Apply $R_1 \to R_1 - R_2$ and $R_2 \to R_2 - R_3$.**

$$
\begin{vmatrix} x - m & n - y & 0 \\ 0 & y - n & r - z \\ m & n & z \end{vmatrix} = 0
$$

**Step 2: Expand along $C_1$ (or $R_1$).**

$$
(x - m)\big[(y - n)z - n(r - z)\big] + m(n - y)(r - z) = 0
$$

Since $(n - y)(r - z) = (y - n)(z - r)$ and $-(r - z) = (z - r)$:

$$
(x - m)(y - n)z + n(x - m)(z - r) + m(y - n)(z - r) = 0
$$

**Step 3: Divide throughout by $(x - m)(y - n)(z - r) \neq 0$.**

$$
\frac{z}{z - r} + \frac{n}{y - n} + \frac{m}{x - m} = 0
$$

Using $\frac{n}{y - n} = \frac{y}{y - n} - 1$ and $\frac{m}{x - m} = \frac{x}{x - m} - 1$:

$$
\frac{x}{x - m} + \frac{y}{y - n} + \frac{z}{z - r} = 2
$$

Subtracting $1$ from each term on the left (and $3$ from the right):

$$
\left(\frac{x}{x - m} - 1\right) + \left(\frac{y}{y - n} - 1\right) + \left(\frac{z}{z - r} - 1\right) = 2 - 3 = -1
$$

$$
\implies \frac{m}{x - m} + \frac{n}{y - n} + \frac{r}{z - r} = -1
$$

**Step 4: Apply AM-GM.**

Since $x > m, y > n, z > r$ and $x, y, z > 0$, each of $\frac{x}{x-m}, \frac{y}{y-n}, \frac{z}{z-r}$ is strictly positive. By AM-GM:

$$
\frac{\frac{x}{x - m} + \frac{y}{y - n} + \frac{z}{z - r}}{3} \ge \left(\frac{x}{x - m} \cdot \frac{y}{y - n} \cdot \frac{z}{z - r}\right)^{1/3}
$$

$$
\frac{2}{3} \ge \left(\frac{xyz}{(x - m)(y - n)(z - r)}\right)^{1/3}
$$

Cubing both sides gives:

$$
\frac{xyz}{(x - m)(y - n)(z - r)} \le \frac{8}{27}
$$

*(Note: If the signs of the denominators were reversed for instance, if $m > x, n > y, r > z$ with $x, y, z > 0$ the product flips sign and the bound becomes $\le -\frac{8}{27}$ or $\ge -\frac{8}{27}$ accordingly; always check the sign of each factor before applying AM-GM.)*

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Quadratic minimum & range | $f_{\min} = -\frac{D}{4a}$, Range $= \left[-\frac{D}{4a}, \infty\right)$ | $f(x) = ax^2 + bx + c$, $a > 0$, $D = b^2 - 4ac$ |
| Imaginary roots condition | $D = b^2 - 4ac < 0$ | Real coefficients $a, b, c$ ($a \neq 0$) |
| Constant term of $\Delta(x)$ | $a_0 = \Delta(0)$ | Valid for any polynomial determinant |
| Max of $(a\cos\theta + b\sin\theta)^2$ | $a^2 + b^2$ | $\theta \in \mathbb{R}$ |
| A.P. row/column test | $R_1 \to R_1 + R_3 - 2R_2$ annihilates A.P. entries | $a, b, c$ in A.P. $\iff a + c = 2b$ |
| Three-term AM-GM | $\frac{A + B + C}{3} \ge (ABC)^{1/3}$ | $A, B, C > 0$; equality when $A = B = C$ |

---

## Common Mistakes and JEE Traps

1. **Expanding a $3 \times 3$ variable determinant blindly**
   - **Wrong:** Expanding $\Delta(x)$ immediately into 6 cubic/quadratic terms and trying to simplify afterward.
   - **Right:** Always scan for row/column operations first ($C_1 - C_3$, $R_2 - R_1$, or $R_1 + R_3 - 2R_2$) to create at least two zeros in one row or column.

2. **Forgetting to check signs before applying AM-GM**
   - **Wrong:** Applying AM-GM to $\frac{m}{x-m}, \frac{n}{y-n}, \frac{r}{z-r}$ directly when $m, n, r$ can be negative or when their sum is $-1$.
   - **Right:** Apply AM-GM only to **strictly positive** terms (like $\frac{x}{x-m}, \frac{y}{y-n}, \frac{z}{z-r}$ when $x > m, y > n, z > r$ and $x, y, z > 0$).

3. **Dropping terms too early in series coefficient extraction**
   - **Wrong:** Replacing $\cos x$ with $1$ when $x^2$ terms could multiply another $1/x$ or $x$ term.
   - **Right:** Check the minimum degree of each row/column cofactor before truncating Maclaurin series.

---

## Quick Check (Try It Yourself)

**1.** If $f(x) = \begin{vmatrix} x + 1 & 2x & 3 \\ 2 & x + 2 & 1 \\ 1 & 1 & x \end{vmatrix} = a_3 x^3 + a_2 x^2 + a_1 x + a_0$, what is the value of $a_0$?

<details>
<summary>Show Answer & Explanation</summary>

Substitute $x = 0$ directly into the determinant:

$$a_0 = f(0) = \begin{vmatrix} 1 & 0 & 3 \\ 2 & 2 & 1 \\ 1 & 1 & 0 \end{vmatrix}$$

Expanding along $R_1$:

$$a_0 = 1(0 - 1) - 0 + 3(2 - 2) = -1$$

</details>

**2.** Find the maximum value of $(4\cos\theta + 3\sin\theta)^2$ for $\theta \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

The maximum value of $a\cos\theta + b\sin\theta$ is $\sqrt{a^2 + b^2} = \sqrt{4^2 + 3^2} = 5$.

Since $-5 \le 4\cos\theta + 3\sin\theta \le 5$, squaring gives a maximum value of $5^2 = 25$.

</details>

**3.** If $a, b, c$ are in A.P. with common difference $3$, what is the value of $\begin{vmatrix} x+a & x+2 & 1 \\ x+b & x+4 & 1 \\ x+c & x+6 & 1 \end{vmatrix}$?

<details>
<summary>Show Answer & Explanation</summary>

Apply $R_1 \to R_1 + R_3 - 2R_2$:
- $(x + a) + (x + c) - 2(x + b) = a + c - 2b = 0$ (since $a, b, c$ are in A.P.)
- $(x + 2) + (x + 6) - 2(x + 4) = 0$
- $1 + 1 - 2(1) = 0$

All entries of $R_1$ become $0$, so the determinant equals **$0$**.

</details>

