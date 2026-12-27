# Theory of Higher-Degree Equations and Newton's Formula

## Introduction

In quadratic equations, Vieta's relations ($\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$) let you compute symmetric expressions of roots without ever solving for $\alpha$ and $\beta$ explicitly. When you move to cubic, quartic, or general $n$-th degree polynomial equations, solving for individual roots becomes algebraically messy or even impossible by radicals. **Theory of Equations** extends Vieta's relations to polynomials of any degree $n$, allowing you to relate coefficients directly to symmetric combinations of roots, determine when roots must appear in conjugate pairs, and locate real roots using sign changes.

Alongside this, **Newton's Formula** turns any polynomial equation into a linear recurrence relation for power sums of its roots (such as $S_n = p\alpha^n + q\beta^n$). Instead of expanding high powers like $\alpha^{21} + \beta^{21}$, you can collapse them in two or three lines of algebra a favorite technique in recent JEE Main problems.

**Prerequisites:** Comfort with quadratic equations ($ax^2 + bx + c = 0$), Vieta's relations for quadratics, basic complex numbers ($i^2 = -1$), and algebraic identities such as $(a + b + c)^2$ and $a^3 + b^3 + c^3 - 3abc$.

---

## Vieta's Formulas for Higher-Degree Equations

![Graph of a cubic polynomial curve crossing the x-axis at three real roots](assets/cubic-polynomial-graph.webp)
*Figure: A cubic polynomial graph illustrating three real roots whose sum, pairwise products, and product are governed by Vieta's formulas.*

### Intuition and General Statement

Think of a polynomial equation of degree $n$ in two equivalent forms: the **expanded coefficient form** and the **factored root form**. Because both forms represent the exact same polynomial, matching coefficients of corresponding powers of $x$ reveals a clean, alternating-sign pattern linking the coefficients to the elementary symmetric sums of the roots.

Consider the $n$-th degree polynomial equation:

$$
f(x) = a_0 x^n + a_1 x^{n-1} + a_2 x^{n-2} + \dots + a_{n-1}x + a_n = 0 \quad (a_0 \neq 0)
$$

If $\alpha_1, \alpha_2, \alpha_3, \dots, \alpha_n$ are its $n$ roots, then:

$$
\sum \alpha_1 = \alpha_1 + \alpha_2 + \dots + \alpha_n = -\frac{a_1}{a_0}
$$

$$
\sum \alpha_1 \alpha_2 = \alpha_1\alpha_2 + \alpha_1\alpha_3 + \dots + \alpha_{n-1}\alpha_n = +\frac{a_2}{a_0}
$$

$$
\sum \alpha_1 \alpha_2 \alpha_3 = -\frac{a_3}{a_0}
$$

$$
\vdots
$$

$$
\alpha_1 \alpha_2 \alpha_3 \cdots \alpha_n = (-1)^n \frac{a_n}{a_0}
$$

### Step-by-Step Derivation

Since $\alpha_1, \alpha_2, \dots, \alpha_n$ are the $n$ roots of $f(x) = 0$ with leading coefficient $a_0 \neq 0$, we can write $f(x)$ in factored form:

$$
a_0 x^n + a_1 x^{n-1} + a_2 x^{n-2} + \dots + a_n = a_0(x - \alpha_1)(x - \alpha_2)\cdots(x - \alpha_n)
$$

Dividing both sides by $a_0$:

$$
x^n + \frac{a_1}{a_0}x^{n-1} + \frac{a_2}{a_0}x^{n-2} + \dots + \frac{a_n}{a_0} = (x - \alpha_1)(x - \alpha_2)\cdots(x - \alpha_n)
$$

When you expand the right-hand side:
- To form the $x^{n-1}$ term, you pick $x$ from $(n - 1)$ brackets and $-\alpha_i$ from $1$ bracket, giving $-\left(\sum \alpha_1\right) x^{n-1}$.
- To form the $x^{n-2}$ term, you pick $x$ from $(n - 2)$ brackets and $-\alpha_i, -\alpha_j$ from $2$ brackets, giving $+\left(\sum \alpha_1\alpha_2\right) x^{n-2}$.
- In general, to form the $x^{n-k}$ term, you pick $k$ roots with minus signs, giving $(-1)^k \left(\sum \alpha_1\alpha_2\cdots\alpha_k\right) x^{n-k}$.
- For the constant term ($k = n$), you multiply all $-\alpha_i$ together, giving $(-1)^n (\alpha_1\alpha_2\cdots\alpha_n)$.

Comparing coefficients on both sides yields Vieta's formulas:

$$
\sum \alpha_1\alpha_2\cdots\alpha_k = (-1)^k \frac{a_k}{a_0} \quad \text{for } k = 1, 2, \dots, n
$$

### Special Case: Cubic Equation

For a cubic equation $ax^3 + bx^2 + cx + d = 0$ ($a \neq 0$) with roots $\alpha, \beta, \gamma$:

$$
\alpha + \beta + \gamma = -\frac{b}{a}, \qquad \alpha\beta + \beta\gamma + \gamma\alpha = \frac{c}{a}, \qquad \alpha\beta\gamma = -\frac{d}{a}
$$

### Example 1: Finding Elementary Symmetric Sums of a Cubic (Easy)

If $2x^3 + 3x^2 + 5x + 6 = 0$ has roots $\alpha, \beta, \gamma$, find $\alpha + \beta + \gamma$, $\alpha\beta + \beta\gamma + \gamma\alpha$, and $\alpha\beta\gamma$.

**Idea / Strategy:** Compare the given cubic with the standard form $a_0 x^3 + a_1 x^2 + a_2 x + a_3 = 0$ and apply Vieta's formulas directly.

**Step 1:** Identify the coefficients:

$$
a_0 = 2, \quad a_1 = 3, \quad a_2 = 5, \quad a_3 = 6
$$

**Step 2:** Apply Vieta's formulas with alternating signs ($-, +, -$):

$$
\alpha + \beta + \gamma = -\frac{a_1}{a_0} = -\frac{3}{2}
$$

$$
\alpha\beta + \beta\gamma + \gamma\alpha = +\frac{a_2}{a_0} = \frac{5}{2}
$$

$$
\alpha\beta\gamma = -\frac{a_3}{a_0} = -\frac{6}{2} = -3
$$

### Example 2: Forming a Cubic with Transformed Roots (Medium)

If $\alpha, \beta, \gamma$ are the roots of the equation $x^3 + qx + r = 0$, find the equation whose roots are:
- (A) $\alpha + \beta, \; \beta + \gamma, \; \gamma + \alpha$
- (B) $\alpha\beta, \; \beta\gamma, \; \gamma\alpha$

**Idea / Strategy:** First extract the elementary symmetric sums of $\alpha, \beta, \gamma$ (noting that the $x^2$ term is missing, so $\alpha + \beta + \gamma = 0$). Then compute the sum, pairwise product sum, and product of the new roots to build the transformed cubic.

**Step 1:** Write Vieta's relations for $x^3 + 0x^2 + qx + r = 0$:

$$
\alpha + \beta + \gamma = 0
$$

$$
\alpha\beta + \beta\gamma + \gamma\alpha = q
$$

$$
\alpha\beta\gamma = -r
$$

**Part (A): New roots $\alpha + \beta, \; \beta + \gamma, \; \gamma + \alpha$**

1. **Sum of new roots ($S_1'$):**

$$
(\alpha + \beta) + (\beta + \gamma) + (\gamma + \alpha) = 2(\alpha + \beta + \gamma) = 2(0) = 0
$$

2. **Sum of pairwise products ($S_2'$):**

$$
(\alpha + \beta)(\beta + \gamma) + (\beta + \gamma)(\gamma + \alpha) + (\alpha + \beta)(\gamma + \alpha)
$$

Expanding or using $\alpha + \beta = -\gamma$, $\beta + \gamma = -\alpha$, $\gamma + \alpha = -\beta$:

$$
= (-\gamma)(-\alpha) + (-\alpha)(-\beta) + (-\beta)(-\gamma) = \alpha\gamma + \alpha\beta + \beta\gamma = q
$$

*(Equivalently, $(\alpha + \beta + \gamma)^2 + (\alpha\beta + \beta\gamma + \gamma\alpha) = 0 + q = q$.)*

3. **Product of new roots ($S_3'$):**

$$
(\alpha + \beta)(\beta + \gamma)(\gamma + \alpha) = (\alpha\beta + \gamma\alpha + \beta^2 + \gamma\beta)(\gamma + \alpha)
$$

$$
= \alpha\beta\gamma + \alpha^2\beta + \gamma^2\alpha + \gamma\alpha^2 + \beta^2\gamma + \alpha\beta^2 + \gamma^2\beta + \alpha\beta\gamma
$$

$$
= 2\alpha\beta\gamma + \alpha^2(\beta + \gamma) + \beta^2(\gamma + \alpha) + \gamma^2(\alpha + \beta)
$$

Since $\alpha + \beta + \gamma = 0$, we have $\beta + \gamma = -\alpha$, $\gamma + \alpha = -\beta$, and $\alpha + \beta = -\gamma$:

$$
= -2r + \alpha^2(-\alpha) + \beta^2(-\beta) + \gamma^2(-\gamma) = -2r - (\alpha^3 + \beta^3 + \gamma^3)
$$

Because $\alpha + \beta + \gamma = 0$, we have $\alpha^3 + \beta^3 + \gamma^3 = 3\alpha\beta\gamma$:

$$
= -2r - 3\alpha\beta\gamma = -2r - 3(-r) = r
$$

4. **Form the cubic equation:**

$$
x^3 - S_1' x^2 + S_2' x - S_3' = 0 \implies x^3 + qx - r = 0
$$

**Part (B): New roots $\alpha\beta, \; \beta\gamma, \; \gamma\alpha$**

1. **Sum of new roots ($S_1''$):**

$$
\alpha\beta + \beta\gamma + \gamma\alpha = q
$$

2. **Sum of pairwise products ($S_2''$):**

$$
(\alpha\beta)(\beta\gamma) + (\beta\gamma)(\gamma\alpha) + (\gamma\alpha)(\alpha\beta) = \alpha\beta^2\gamma + \beta\gamma^2\alpha + \gamma\alpha^2\beta
$$

$$
= \alpha\beta\gamma(\alpha + \beta + \gamma) = (-r)(0) = 0
$$

3. **Product of new roots ($S_3''$):**

$$
(\alpha\beta)(\beta\gamma)(\gamma\alpha) = \alpha^2\beta^2\gamma^2 = (\alpha\beta\gamma)^2 = (-r)^2 = r^2
$$

4. **Form the cubic equation:**

$$
x^3 - S_1'' x^2 + S_2'' x - S_3'' = 0 \implies x^3 - qx^2 - r^2 = 0
$$

---

## Cubic Symmetric Expressions

### Key Algebraic Identities

When working with a cubic equation $x^3 - px^2 + qx - r = 0$ whose roots are $\alpha, \beta, \gamma$, we have:

$$
\alpha + \beta + \gamma = p, \qquad \alpha\beta + \beta\gamma + \gamma\alpha = q, \qquad \alpha\beta\gamma = r
$$

Two frequently tested symmetric expressions are $\sum \alpha^3 = \alpha^3 + \beta^3 + \gamma^3$ and $\sum \alpha^2(\beta + \gamma) = \alpha^2(\beta + \gamma) + \beta^2(\alpha + \gamma) + \gamma^2(\alpha + \beta)$.

1. **For $\alpha^3 + \beta^3 + \gamma^3$:** Start from the standard identity:

$$
\alpha^3 + \beta^3 + \gamma^3 - 3\alpha\beta\gamma = (\alpha + \beta + \gamma)(\alpha^2 + \beta^2 + \gamma^2 - \alpha\beta - \beta\gamma - \gamma\alpha)
$$

Rewrite $\alpha^2 + \beta^2 + \gamma^2 = (\alpha + \beta + \gamma)^2 - 2(\alpha\beta + \beta\gamma + \gamma\alpha)$:

$$
\alpha^3 + \beta^3 + \gamma^3 = 3\alpha\beta\gamma + (\alpha + \beta + \gamma)\left\{(\alpha + \beta + \gamma)^2 - 3(\alpha\beta + \beta\gamma + \gamma\alpha)\right\}
$$

2. **For $\alpha^2(\beta + \gamma) + \beta^2(\alpha + \gamma) + \gamma^2(\alpha + \beta)$:** Use $\beta + \gamma = p - \alpha$, $\alpha + \gamma = p - \beta$, and $\alpha + \beta = p - \gamma$ to convert the mixed expression into pure power sums $\sum \alpha^2$ and $\sum \alpha^3$:

$$
\sum \alpha^2(\beta + \gamma) = p(\alpha^2 + \beta^2 + \gamma^2) - (\alpha^3 + \beta^3 + \gamma^3)
$$

### Example 3: Evaluating Cubic Symmetric Expressions (JEE Level)

If $\alpha, \beta, \gamma$ are the roots of $x^3 - px^2 + qx - r = 0$, find:
- (i) $\sum \alpha^3$
- (ii) $\alpha^2(\beta + \gamma) + \beta^2(\gamma + \alpha) + \gamma^2(\alpha + \beta)$

**Idea / Strategy:** Express both quantities in terms of the elementary symmetric sums $p = \alpha + \beta + \gamma$, $q = \alpha\beta + \beta\gamma + \gamma\alpha$, and $r = \alpha\beta\gamma$.

**Step 1:** State Vieta's relations for $x^3 - px^2 + qx - r = 0$:

$$
\alpha + \beta + \gamma = p, \qquad \alpha\beta + \beta\gamma + \gamma\alpha = q, \qquad \alpha\beta\gamma = r
$$

**Step 2 (Part i):** Substitute $p, q, r$ into the cubic power-sum identity:

$$
\alpha^3 + \beta^3 + \gamma^3 = 3\alpha\beta\gamma + (\alpha + \beta + \gamma)\left\{(\alpha + \beta + \gamma)^2 - 3(\alpha\beta + \beta\gamma + \gamma\alpha)\right\}
$$

$$
= 3r + p(p^2 - 3q) = p^3 - 3pq + 3r
$$

**Step 3 (Part ii):** Replace each two-root sum using $\alpha + \beta + \gamma = p$:

$$
\alpha^2(\beta + \gamma) + \beta^2(\alpha + \gamma) + \gamma^2(\alpha + \beta) = \alpha^2(p - \alpha) + \beta^2(p - \beta) + \gamma^2(p - \gamma)
$$

$$
= p(\alpha^2 + \beta^2 + \gamma^2) - (\alpha^3 + \beta^3 + \gamma^3)
$$

Substitute $\alpha^2 + \beta^2 + \gamma^2 = p^2 - 2q$ and the result from Part (i), $\alpha^3 + \beta^3 + \gamma^3 = p^3 - 3pq + 3r$:

$$
= p(p^2 - 2q) - (p^3 - 3pq + 3r)
$$

$$
= p^3 - 2pq - p^3 + 3pq - 3r = pq - 3r
$$

---

## Five Key Notes on Polynomial Equations

The theory of equations relies on five foundational properties that govern factors, root counts, conjugate pairings, and sign changes.

### Note 1: Factor Theorem

If $\alpha$ is a root of the equation $f(x) = 0$, then the polynomial $f(x)$ is exactly divisible by $(x - \alpha)$, or $(x - \alpha)$ is a factor of $f(x)$, and conversely.

**Why it works:** By the polynomial division algorithm, dividing $f(x)$ by $(x - \alpha)$ gives $f(x) = (x - \alpha)Q(x) + R$, where the remainder $R$ is a constant. Setting $x = \alpha$ gives $R = f(\alpha)$. Thus $f(\alpha) = 0 \iff R = 0 \iff (x - \alpha)$ divides $f(x)$ exactly.

### Note 2: Exact Number of Roots vs. Identity

Every polynomial equation of $n$-th degree ($n \ge 1$) has **exactly $n$ roots** (counted with multiplicity over $\mathbb{C}$). If an equation of apparent degree $n$ is satisfied by **more than $n$ distinct roots**, then it is an **identity** meaning every single coefficient must equal zero:

$$
a_0 = a_1 = a_2 = \dots = a_n = 0
$$

### Example 4: Finding a Parameter When an Equation Becomes an Identity (Easy)

If the equation $(\lambda^2 - 5\lambda + 6)x^2 + (\lambda^2 - 3\lambda + 2)x + (\lambda^2 - 4) = 0$ has more than two roots, find the value of $\lambda$.

**Idea / Strategy:** A quadratic equation ($n = 2$) cannot have more than two distinct roots unless it collapses into an identity ($0 \cdot x^2 + 0 \cdot x + 0 = 0$). Set all three coefficients to zero simultaneously and take the common value of $\lambda$.

**Step 1:** Equate each coefficient to zero:

$$
\lambda^2 - 5\lambda + 6 = 0 \implies (\lambda - 2)(\lambda - 3) = 0 \implies \lambda = 2, 3
$$

$$
\lambda^2 - 3\lambda + 2 = 0 \implies (\lambda - 1)(\lambda - 2) = 0 \implies \lambda = 1, 2
$$

$$
\lambda^2 - 4 = 0 \implies (\lambda - 2)(\lambda + 2) = 0 \implies \lambda = 2, -2
$$

**Step 2:** Find the common solution satisfying all three equations simultaneously:

$$
\lambda = 2
$$

### Note 3: Complex Conjugate Roots (Real Coefficients)

If the coefficients of the equation $f(x) = 0$ are **all real**, and $\alpha + i\beta$ ($\alpha, \beta \in \mathbb{R}, \; \beta \neq 0$) is a root, then its complex conjugate $\alpha - i\beta$ is also a root. That is, non-real imaginary roots occur in **conjugate pairs**.

![Complex number and its complex conjugate reflected across the real axis in the complex plane](assets/complex-conjugate-plane.webp)
*Figure: Complex conjugate pair reflected across the real axis; for polynomials with real coefficients, non-real roots always appear in such pairs.*

**Why it works:** Taking the complex conjugate of $a_0 z^n + a_1 z^{n-1} + \dots + a_n = 0$, and using $\overline{a_k} = a_k$ (since $a_k \in \mathbb{R}$) along with $\overline{z^k} = (\overline{z})^k$, we get $a_0 (\overline{z})^n + a_1 (\overline{z})^{n-1} + \dots + a_n = 0$. Therefore, $f(\overline{z}) = 0$ whenever $f(z) = 0$.

**Consequence:** Every odd-degree polynomial with real coefficients must have **at least one real root**, because non-real roots always pair up (even count).

### Note 4: Irrational Conjugate Roots (Rational Coefficients)

If the coefficients of the equation $f(x) = 0$ are **all rational**, and $\alpha + \sqrt{\beta}$ is one of its roots (where $\alpha, \beta \in \mathbb{Q}$ and $\beta$ is not the square of a rational number, so $\sqrt{\beta}$ is irrational), then $\alpha - \sqrt{\beta}$ is also a root.

**Why it works:** If $f(x)$ has rational coefficients and $f(\alpha + \sqrt{\beta}) = 0$, then dividing $f(x)$ by the rational-coefficient quadratic $(x - (\alpha + \sqrt{\beta}))(x - (\alpha - \sqrt{\beta})) = (x - \alpha)^2 - \beta$ leaves a remainder $Ax + B$ with $A, B \in \mathbb{Q}$. Substituting $x = \alpha + \sqrt{\beta}$ gives $A(\alpha + \sqrt{\beta}) + B = 0 \implies (A\alpha + B) + A\sqrt{\beta} = 0$. Since $\sqrt{\beta}$ is irrational and $A, B, \alpha \in \mathbb{Q}$, we must have $A = 0$ and $B = 0$, so $x = \alpha - \sqrt{\beta}$ is also a root.

### Example 5: Constructing an Equation from an Irrational Root (Medium)

If the coefficients of a quadratic equation are rational and the coefficient of $x^2$ is $1$, find the equation one of whose roots is $\sqrt{2} - 1$.

**Idea / Strategy:** Write the given root in standard surd form $\alpha + \sqrt{\beta} = -1 + \sqrt{2}$. Because all coefficients are rational, the conjugate $-1 - \sqrt{2}$ must be the other root.

**Step 1:** Identify both roots:

$$
r_1 = -1 + \sqrt{2}, \qquad r_2 = -1 - \sqrt{2}
$$

**Step 2:** Form the quadratic equation with leading coefficient $1$:

$$
(x - (-1 + \sqrt{2}))(x - (-1 - \sqrt{2})) = 0
$$

$$
((x + 1) - \sqrt{2})((x + 1) + \sqrt{2}) = 0
$$

$$
(x + 1)^2 - (\sqrt{2})^2 = 0 \implies x^2 + 2x + 1 - 2 = 0 \implies x^2 + 2x - 1 = 0
$$

### Note 5: Opposite-Sign Root Existence Theorem

If there are any two real numbers $a$ and $b$ ($a < b$) such that $f(a)$ and $f(b)$ have **opposite signs** (that is, $f(a) \cdot f(b) < 0$), then $f(x) = 0$ must have an **odd number of real roots** (and therefore **at least one real root**) between $a$ and $b$.

![Continuous function curve on (a, b) attaining an intermediate value between f(a) and f(b)](assets/opposite-sign-root-ivt.webp)
*Figure: Continuity ensures that when a polynomial takes opposite signs at a and b, its graph crosses the x-axis an odd number of times between them.*

**Intuition:** A polynomial $f(x)$ is continuous everywhere you can draw its graph without lifting your pen. If the curve is below the $x$-axis at $x = a$ and above the $x$-axis at $x = b$ (or vice versa), it must cross the $x$-axis an odd number of times between $a$ and $b$ (counting odd-multiplicity crossings).

| Note | Hypothesis on $f(x) = 0$ | Conclusion |
| :--- | :--- | :--- |
| **Note 1** | $\alpha$ is a root ($f(\alpha) = 0$) | $(x - \alpha)$ is a factor of $f(x)$ (and conversely) |
| **Note 2** | Degree $n \ge 1$ | Exactly $n$ roots; $> n$ distinct roots $\implies$ identity |
| **Note 3** | All coefficients $\in \mathbb{R}$, root $\alpha + i\beta$ ($\beta \neq 0$) | $\alpha - i\beta$ is also a root |
| **Note 4** | All coefficients $\in \mathbb{Q}$, root $\alpha + \sqrt{\beta}$ ($\sqrt{\beta} \notin \mathbb{Q}$) | $\alpha - \sqrt{\beta}$ is also a root |
| **Note 5** | $f(a) \cdot f(b) < 0$ for $a, b \in \mathbb{R}$ | Odd number of real roots (at least one) in $(a, b)$ |

---

## Newton's Formula in Quadratic Equations

### Intuition and Formula

Suppose $\alpha$ and $\beta$ are the roots of $ax^2 + bx + c = 0$, and you are asked to evaluate a ratio of very high powers like $\frac{\alpha^{21} + \beta^{21} + \alpha^{17} + \beta^{17}}{\alpha^{19} + \beta^{19}}$. Computing $\alpha$ and $\beta$ explicitly would be a nightmare. **Newton's Formula** turns the quadratic equation itself into a recurrence relation for any linear combination of $n$-th powers:

$$
S_n = p\alpha^n + q\beta^n \qquad (p, q \in \mathbb{C})
$$

The recurrence relation is:

$$
aS_{n+2} + bS_{n+1} + cS_n = 0
$$

### Step-by-Step Derivation

Since $\alpha$ and $\beta$ are roots of $ax^2 + bx + c = 0$, they satisfy:

$$
a\alpha^2 + b\alpha + c = 0 \qquad \text{and} \qquad a\beta^2 + b\beta + c = 0
$$

Multiply the first equation by $p\alpha^n$ and the second equation by $q\beta^n$:

$$
ap\alpha^{n+2} + bp\alpha^{n+1} + cp\alpha^n = 0 \quad \text{...(i)}
$$

$$
aq\beta^{n+2} + bq\beta^{n+1} + cq\beta^n = 0 \quad \text{...(ii)}
$$

Add equations (i) and (ii) term by term:

$$
a(p\alpha^{n+2} + q\beta^{n+2}) + b(p\alpha^{n+1} + q\beta^{n+1}) + c(p\alpha^n + q\beta^n) = 0
$$

Recognizing $S_k = p\alpha^k + q\beta^k$, this simplifies directly to:

$$
aS_{n+2} + bS_{n+1} + cS_n = 0
$$

### Extension to Cubic and Higher-Order Polynomials

The exact same multiplication-and-addition trick works for any degree!

If $\alpha, \beta, \gamma$ are the roots of the cubic equation $ax^3 + bx^2 + cx + d = 0$ and $S_n = p\alpha^n + q\beta^n + t\gamma^n$ ($p, q, t \in \mathbb{C}$), then:

$$
a\alpha^3 + b\alpha^2 + c\alpha + d = 0
$$

$$
a\beta^3 + b\beta^2 + c\beta + d = 0
$$

$$
a\gamma^3 + b\gamma^2 + c\gamma + d = 0
$$

Multiplying these three equations by $p\alpha^n$, $q\beta^n$, and $t\gamma^n$ respectively:

$$
ap\alpha^{n+3} + bp\alpha^{n+2} + cp\alpha^{n+1} + dp\alpha^n = 0 \quad \text{...(i)}
$$

$$
aq\beta^{n+3} + bq\beta^{n+2} + cq\beta^{n+1} + dq\beta^n = 0 \quad \text{...(ii)}
$$

$$
at\gamma^{n+3} + bt\gamma^{n+2} + ct\gamma^{n+1} + dt\gamma^n = 0 \quad \text{...(iii)}
$$

Adding (i), (ii), and (iii) yields:

$$
aS_{n+3} + bS_{n+2} + cS_{n+1} + dS_n = 0
$$

In general, for any $k$-th degree polynomial equation, the coefficients directly give a $k$-step linear recurrence for $S_n$.

### Example 6: High-Power Ratio via Newton's Formula (JEE Main 2023)

If $a$ and $b$ are the roots of the equation $x^2 - 7x - 1 = 0$, find the value of $\frac{a^{21} + b^{21} + a^{17} + b^{17}}{a^{19} + b^{19}}$.

**Idea / Strategy:** Define $S_n = a^n + b^n$ (setting $p = 1, q = 1$). Apply Newton's Formula to $x^2 - 7x - 1 = 0$ to express $S_{21}$ and $S_{17}$ in terms of $S_{19}$ and $S_{20}$, so that $S_{20}$ and $S_{18}$ cancel cleanly.

**Step 1:** Write Newton's recurrence for $x^2 - 7x - 1 = 0$ with $S_n = a^n + b^n$:

$$
S_{n+2} - 7S_{n+1} - S_n = 0
$$

**Step 2:** Write out the recurrence for $n = 19, 18, 17$:

$$
S_{21} - 7S_{20} - S_{19} = 0 \implies S_{21} - 7S_{20} = S_{19}
$$

$$
S_{20} - 7S_{19} - S_{18} = 0 \implies S_{18} = S_{20} - 7S_{19}
$$

$$
S_{19} - 7S_{18} - S_{17} = 0 \implies S_{17} = S_{19} - 7S_{18}
$$

**Step 3:** Substitute into the required expression $\frac{S_{21} + S_{17}}{S_{19}}$ (note $S_{19} \neq 0$ because $a$ and $b$ are real roots of opposite signs whose sum is $7 > 0$):

$$
\frac{S_{21} + S_{17}}{S_{19}} = \frac{S_{21} + (S_{19} - 7S_{18})}{S_{19}}
$$

Replace $S_{18}$ with $S_{20} - 7S_{19}$:

$$
= \frac{S_{21} + S_{19} - 7(S_{20} - 7S_{19})}{S_{19}}
$$

$$
= \frac{S_{21} + S_{19} - 7S_{20} + 49S_{19}}{S_{19}}
$$

Group $S_{21} - 7S_{20}$ together:

$$
= \frac{50S_{19} + (S_{21} - 7S_{20})}{S_{19}}
$$

Use $S_{21} - 7S_{20} = S_{19}$:

$$
= \frac{50S_{19} + S_{19}}{S_{19}} = \frac{51S_{19}}{S_{19}} = 51
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Vieta's Formulas** | $\sum \alpha_1\cdots\alpha_k = (-1)^k \frac{a_k}{a_0}$ | $f(x) = a_0 x^n + \dots + a_n = 0$, $a_0 \neq 0$ |
| **Cubic Vieta's Sums** | $\sum \alpha = -\frac{b}{a}, \; \sum \alpha\beta = \frac{c}{a}, \; \alpha\beta\gamma = -\frac{d}{a}$ | $ax^3 + bx^2 + cx + d = 0$, $a \neq 0$ |
| **Cubic Power Sum** | $\sum \alpha^3 = 3r + p(p^2 - 3q) = p^3 - 3pq + 3r$ | $x^3 - px^2 + qx - r = 0$ |
| **Cubic Mixed Sum** | $\sum \alpha^2(\beta + \gamma) = pq - 3r$ | $x^3 - px^2 + qx - r = 0$ |
| **Identity Condition** | $a_0 = a_1 = \dots = a_n = 0$ | $> n$ distinct roots for degree $n$ |
| **Complex Conjugates** | $\alpha + i\beta$ is a root $\implies \alpha - i\beta$ is a root | All coefficients $\in \mathbb{R}$ ($\alpha, \beta \in \mathbb{R}$) |
| **Irrational Conjugates** | $\alpha + \sqrt{\beta}$ is a root $\implies \alpha - \sqrt{\beta}$ is a root | All coefficients $\in \mathbb{Q}$, $\alpha, \beta \in \mathbb{Q}$, $\sqrt{\beta} \notin \mathbb{Q}$ |
| **Opposite-Sign Root** | Odd number of real roots in $(a, b)$ | $f(a) \cdot f(b) < 0$ ($a, b \in \mathbb{R}$) |
| **Newton's Formula (Quadratic)** | $aS_{n+2} + bS_{n+1} + cS_n = 0$ | $S_n = p\alpha^n + q\beta^n$; $ax^2 + bx + c = 0$ |
| **Newton's Formula (Cubic)** | $aS_{n+3} + bS_{n+2} + cS_{n+1} + dS_n = 0$ | $S_n = p\alpha^n + q\beta^n + t\gamma^n$; $ax^3 + bx^2 + cx + d = 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting alternating signs or missing terms in Vieta's formulas**
   - **Wrong:** For $x^3 + qx + r = 0$, taking $\alpha + \beta + \gamma = q$ and $\alpha\beta + \beta\gamma + \gamma\alpha = r$.
   - **Right:** Write out missing powers explicitly as $x^3 + 0x^2 + qx + r = 0$, so $\alpha + \beta + \gamma = 0$, $\alpha\beta + \beta\gamma + \gamma\alpha = q$, and $\alpha\beta\gamma = -r$.

2. **Assuming conjugate root theorems hold without checking coefficient types**
   - **Wrong:** Concluding that if $2 + i$ is a root of $f(x) = 0$, then $2 - i$ must be a root, or if $1 + \sqrt{3}$ is a root, then $1 - \sqrt{3}$ must be a root, regardless of coefficients.
   - **Right:** Complex conjugates require **all coefficients to be real**; irrational conjugates require **all coefficients to be rational** (for example, $x^2 - (2 + \sqrt{3})x + \sqrt{3} = 0$ has real but irrational coefficients, and its roots are $2$ and $\sqrt{3}$ not conjugates!).

3. **Misreading the opposite-sign condition ($f(a) \cdot f(b) < 0$)**
   - **Wrong:** Concluding there is *exactly one* real root in $(a, b)$ when $f(a) \cdot f(b) < 0$, or concluding there are *no* roots when $f(a) \cdot f(b) > 0$.
   - **Right:** $f(a) \cdot f(b) < 0$ guarantees an **odd number** of real roots (at least one, possibly $3, 5, \dots$). Conversely, $f(a) \cdot f(b) > 0$ allows an **even number** of real roots ($0, 2, 4, \dots$) in $(a, b)$.

4. **Sign errors when writing Newton's recurrence**
   - **Wrong:** For $x^2 - 7x - 1 = 0$, writing $S_{n+2} = 7S_{n+1} - S_n$.
   - **Right:** Keep all terms on the left with the exact signs of the polynomial: $S_{n+2} - 7S_{n+1} - S_n = 0 \implies S_{n+2} = 7S_{n+1} + S_n$.

---

## Quick Check (Try It Yourself)

### Question 1
If $\alpha, \beta, \gamma$ are the roots of $x^3 - 2x^2 + 3x - 4 = 0$, find the value of $\alpha^3 + \beta^3 + \gamma^3$.

<details>
<summary>Show Answer & Explanation</summary>

Compare with $x^3 - px^2 + qx - r = 0$: here $p = 2$, $q = 3$, and $r = 4$.

Using the cubic power-sum identity:

$$\alpha^3 + \beta^3 + \gamma^3 = p^3 - 3pq + 3r$$

$$= 2^3 - 3(2)(3) + 3(4) = 8 - 18 + 12 = 2$$

</details>

### Question 2
Find the value of $k$ for which the equation $(k^2 - 4)x^2 + (k^2 - k - 6)x + (k + 2) = 0$ has infinitely many roots.

<details>
<summary>Show Answer & Explanation</summary>

For a quadratic equation to have more than $2$ roots (and thus infinitely many roots), it must be an identity, so all coefficients must be zero simultaneously:

- $k^2 - 4 = 0 \implies k = 2, -2$
- $k^2 - k - 6 = 0 \implies (k - 3)(k + 2) = 0 \implies k = 3, -2$
- $k + 2 = 0 \implies k = -2$

The common value is $k = -2$.

</details>

### Question 3
If $\alpha$ and $\beta$ are the roots of $x^2 - 6x - 2 = 0$ and $S_n = \alpha^n - \beta^n$, find the value of $\frac{S_{10} - 2S_8}{2S_9}$.

<details>
<summary>Show Answer & Explanation</summary>

Note that $S_n = 1 \cdot \alpha^n + (-1) \cdot \beta^n$ fits Newton's Formula with $p = 1$ and $q = -1$.

For $x^2 - 6x - 2 = 0$, Newton's recurrence gives:

$$S_{n+2} - 6S_{n+1} - 2S_n = 0$$

Setting $n = 8$:

$$S_{10} - 6S_9 - 2S_8 = 0 \implies S_{10} - 2S_8 = 6S_9$$

Therefore:

$$\frac{S_{10} - 2S_8}{2S_9} = \frac{6S_9}{2S_9} = 3$$

</details>

