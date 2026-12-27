# Relation Between Roots and Coefficients

## Introduction

When you look at a quadratic equation like $ax^2 + bx + c = 0$, finding the individual roots using the quadratic formula can be messy especially when the discriminant is not a perfect square. Yet in JEE Mathematics, you are rarely asked for the roots themselves. Instead, you are asked to find expressions like $\alpha^2 + \beta^2$, build a new equation from transformed roots, or find the range of a parameter so that the roots satisfy a given condition.

Think of the coefficients $a, b, c$ as the "DNA" of the quadratic equation, and the roots $\alpha, \beta$ as its observable behavior. The **relations between roots and coefficients** give us a direct bridge between the two: you can read off the sum and product of the roots straight from $a, b,$ and $c$ without ever solving for $x$.

**Prerequisites:** You should be comfortable with the standard form of a quadratic equation $ax^2 + bx + c = 0$ ($a \neq 0$), basic polynomial expansion, and solving simple linear and quadratic inequalities.

---

## The Discriminant and Factorized Form

Before connecting roots to coefficients, we need two foundational ideas for the general quadratic equation

$$
ax^2 + bx + c = 0, \quad a \neq 0
$$

First, the expression

$$
D \equiv b^2 - 4ac
$$

is called the **discriminant** of the quadratic equation. It governs whether the two roots $\alpha$ and $\beta$ are real and distinct ($D > 0$), real and equal ($D = 0$), or imaginary ($D < 0$).

Second, if $\alpha$ and $\beta$ are the two roots of $ax^2 + bx + c = 0$, then $(x - \alpha)$ and $(x - \beta)$ are its linear factors. Because the leading coefficient is $a$, the equation can always be written in **factorized form** as

$$
a(x - \alpha)(x - \beta) = 0
$$

Notice that $a \neq 0$ is essential here: if $a = 0$, the equation collapses to a linear equation (at most one root) rather than a quadratic equation with two roots.

### Example 1: Factoring a Quadratic Equation to Find Its Roots (Easy)

Find the roots of $x^2 + 13x + 30 = 0$ by factoring. (In a classic problem setup, a student misread the $x$-coefficient in $x^2 + px + q = 0$ as $17$ instead of $13$ and got roots $-2$ and $-15$; since $q = (-2)(-15) = 30$ was unaffected, the true equation is $x^2 + 13x + 30 = 0$.)

**Idea / Strategy:** Look for two numbers $\alpha$ and $\beta$ whose product is $30$ and whose sum is $-13$ (or equivalently, two numbers $r_1, r_2$ in $(x + r_1)(x + r_2) = 0$ that multiply to $30$ and add to $13$).

**Step 1:** Split the middle term or list factor pairs of $30$ that add to $13$: $10 \times 3 = 30$ and $10 + 3 = 13$.

**Step 2:** Write the equation in factorized form ($a = 1$):

$$
(x + 10)(x + 3) = 0
$$

**Step 3:** Set each factor equal to zero to obtain the roots:

$$
x + 10 = 0 \implies x = -10, \qquad x + 3 = 0 \implies x = -3
$$

**Domain / Edge-case check:** Here $a = 1 \neq 0$, so the equation is genuinely quadratic and has exactly two roots: $-10$ and $-3$.

---

## Sum and Product of Roots

Why compute $\alpha$ and $\beta$ separately when their sum and product sit right inside the coefficients? Let us derive the exact formulas directly from the factorized form.

![Graph of a quadratic parabola showing real roots, y-intercept, turning point, and axis of symmetry](assets/quadratic-key-values.webp)
*Figure: Visualizing a quadratic function $y = ax^2 + bx + c$ ($a > 0$): the $x$-intercepts are the roots, the $y$-intercept is $(0, c)$, and the axis of symmetry lies at the midpoint of the roots.*

**Step-by-Step Derivation:**

Start with the factorized form of $ax^2 + bx + c = 0$ ($a \neq 0$):

$$
a(x - \alpha)(x - \beta) = 0
$$

Expand the product $(x - \alpha)(x - \beta)$:

$$
a\left(x^2 - (\alpha + \beta)x + \alpha\beta\right) = 0
$$

Distribute $a$:

$$
ax^2 - a(\alpha + \beta)x + a\alpha\beta = 0
$$

This equation is identical to $ax^2 + bx + c = 0$. Comparing the coefficients of $x$ and the constant terms on both sides gives:

$$
-a(\alpha + \beta) = b \implies \alpha + \beta = -\frac{b}{a}
$$

$$
a\alpha\beta = c \implies \alpha\beta = \frac{c}{a} = \frac{\text{constant term}}{\text{coefficient of } x^2}
$$

From these two relations, we also get a very handy formula for the **positive difference of roots**, $|\alpha - \beta|$, whenever the roots are real:

$$
|\alpha - \beta| = \sqrt{(\alpha - \beta)^2} = \sqrt{(\alpha + \beta)^2 - 4\alpha\beta}
$$

### Example 2: Evaluating a Symmetric Expression Using Root Identities (Medium)

If $\alpha$ and $\beta$ are the roots of $ax^2 + bx + c = 0$ ($a \neq 0, c \neq 0$), find the value of $(a\alpha + b)^{-2} + (a\beta + b)^{-2}$.

**Idea / Strategy:** Direct substitution of the quadratic formula into $(a\alpha + b)^{-2}$ is painful. Instead, use the fact that $\alpha$ and $\beta$ satisfy the equation $ax^2 + bx + c = 0$ to simplify $a\alpha + b$ and $a\beta + b$ first, then express the result in terms of $\alpha + \beta$ and $\alpha\beta$.

**Step 1:** Since $\alpha$ is a root of $ax^2 + bx + c = 0$, we have:

$$
a\alpha^2 + b\alpha + c = 0 \implies \alpha(a\alpha + b) = -c
$$

Since $c \neq 0$, neither $\alpha$ nor $\beta$ can be $0$, so we can divide by $\alpha$:

$$
a\alpha + b = -\frac{c}{\alpha}
$$

Similarly, since $\beta$ is a root:

$$
a\beta + b = -\frac{c}{\beta}
$$

**Step 2:** Substitute these expressions into the target sum:

$$
(a\alpha + b)^{-2} + (a\beta + b)^{-2} = \left(-\frac{c}{\alpha}\right)^{-2} + \left(-\frac{c}{\beta}\right)^{-2} = \frac{\alpha^2}{c^2} + \frac{\beta^2}{c^2} = \frac{\alpha^2 + \beta^2}{c^2}
$$

**Step 3:** Rewrite $\alpha^2 + \beta^2$ using $(\alpha + \beta)^2 - 2\alpha\beta$:

$$
\frac{\alpha^2 + \beta^2}{c^2} = \frac{(\alpha + \beta)^2 - 2\alpha\beta}{c^2}
$$

**Step 4:** Substitute $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$:

$$
\frac{\left(-\frac{b}{a}\right)^2 - 2\left(\frac{c}{a}\right)}{c^2} = \frac{\frac{b^2}{a^2} - \frac{2c}{a}}{c^2} = \frac{b^2 - 2ac}{a^2 c^2}
$$

**Domain / Edge-case check:** We needed $a \neq 0$ (for a quadratic equation) and $c \neq 0$ (so that $0$ is not a root and $c^2$ in the denominator is non-zero).

### Example 3: Constraining a Coefficient Using the Difference of Roots (Medium-Hard)

If the roots of the equation $x^2 + 2ax + b = 0$ are real and distinct and they differ by at most $2m$ ($m > 0$), find the interval in which $b$ lies.

**Idea / Strategy:** "Real and distinct" means $|\alpha - \beta| > 0$ (equivalently, $D > 0$), and "differ by at most $2m$" means $|\alpha - \beta| \le 2m$. Combine both into a single double inequality $0 < |\alpha - \beta| \le 2m$ and express $|\alpha - \beta|$ using $\alpha + \beta$ and $\alpha\beta$.

**Step 1:** Read off the sum and product of roots of $x^2 + 2ax + b = 0$:

$$
\alpha + \beta = -2a, \qquad \alpha\beta = b
$$

**Step 2:** Set up the condition on the difference of roots:

$$
0 < |\alpha - \beta| \le 2m
$$

Substitute $|\alpha - \beta| = \sqrt{(\alpha + \beta)^2 - 4\alpha\beta}$:

$$
0 < \sqrt{(-2a)^2 - 4b} \le 2m
$$

**Step 3:** Since all quantities are non-negative, square all parts of the inequality:

$$
0 < 4a^2 - 4b \le 4m^2
$$

Divide throughout by $4$:

$$
0 < a^2 - b \le m^2
$$

**Step 4:** Solve for $b$ by subtracting $a^2$ and multiplying by $-1$ (reversing the inequality signs):

$$
-a^2 < -b \le m^2 - a^2 \implies a^2 - m^2 \le b < a^2
$$

Thus, $b \in [a^2 - m^2, a^2)$.

**Domain / Edge-case check:** Notice why the left endpoint is closed ($b = a^2 - m^2$ gives $|\alpha - \beta| = 2m$, which is allowed by "at most $2m$") while the right endpoint is open ($b = a^2$ gives $D = 0$, making the roots equal rather than distinct).

### Example 4: Finding Parameter Values from Inequalities on Sum and Product (JEE Level)

Find the set of all possible values of $\lambda$ for which the equation

$$
x^2 - (\lambda^2 - 5\lambda + 5)x + (2\lambda^2 - 3\lambda - 4) = 0
$$

has roots whose sum and product are both less than $1$.

**Idea / Strategy:** Translate the two conditions ("sum $< 1$" and "product $< 1$") into two separate quadratic inequalities in $\lambda$, solve each one, and then take their intersection because both must hold simultaneously.

**Step 1:** Apply the condition on the sum of roots:

$$
\alpha + \beta = \lambda^2 - 5\lambda + 5 < 1
$$

$$
\lambda^2 - 5\lambda + 4 < 0
$$

$$
(\lambda - 1)(\lambda - 4) < 0 \implies 1 < \lambda < 4
$$

**Step 2:** Apply the condition on the product of roots:

$$
\alpha\beta = 2\lambda^2 - 3\lambda - 4 < 1
$$

$$
2\lambda^2 - 3\lambda - 5 < 0
$$

Factor the quadratic: $2\lambda^2 - 5\lambda + 2\lambda - 5 < 0 \implies (2\lambda - 5)(\lambda + 1) < 0$, which gives:

$$
-1 < \lambda < \frac{5}{2}
$$

**Step 3:** Intersect the two intervals:

| Condition | Inequality | Solution Interval |
|---|---|---|
| Sum of roots $< 1$ | $(\lambda - 1)(\lambda - 4) < 0$ | $(1, 4)$ |
| Product of roots $< 1$ | $(2\lambda - 5)(\lambda + 1) < 0$ | $\left(-1, \frac{5}{2}\right)$ |
| Both conditions | Intersection | $\left(1, \frac{5}{2}\right)$ |

Therefore, $\lambda \in \left(1, \frac{5}{2}\right)$.

---

## Forming a Quadratic Equation from Given Roots

Suppose you know the roots $\alpha$ and $\beta$ (or you know their sum and product) and want to reconstruct the quadratic equation.

**Step-by-Step Derivation:**

Start with $ax^2 + bx + c = 0$ ($a \neq 0$) and divide every term by $a$:

$$
x^2 + \frac{b}{a}x + \frac{c}{a} = 0
$$

Rewrite $+\frac{b}{a}$ as $-\left(-\frac{b}{a}\right)$:

$$
x^2 - \left(-\frac{b}{a}\right)x + \frac{c}{a} = 0
$$

Substitute $\alpha + \beta = -\frac{b}{a}$ and $\alpha\beta = \frac{c}{a}$:

$$
x^2 - (\alpha + \beta)x + \alpha\beta = 0
$$

In words:

$$
x^2 - (\text{sum of the roots})x + (\text{product of the roots}) = 0
$$

### Example 5: Forming a New Equation Using Root Substitution (Medium)

If $\alpha, \beta$ are the roots of $x^2 - 3x + 5 = 0$, find the quadratic equation whose roots are $(\alpha^2 - 3\alpha + 7)$ and $(\beta^2 - 3\beta + 7)$.

**Idea / Strategy:** Look closely at the expressions $\alpha^2 - 3\alpha + 7$ and $\beta^2 - 3\beta + 7$. They share the exact same $\alpha^2 - 3\alpha$ structure as the given equation $x^2 - 3x + 5 = 0$. Use the equation itself to reduce those expressions to numbers before forming the new equation!

**Step 1:** Since $\alpha$ and $\beta$ are roots of $x^2 - 3x + 5 = 0$, substituting them into the equation gives:

$$
\alpha^2 - 3\alpha + 5 = 0 \implies \alpha^2 - 3\alpha = -5
$$

$$
\beta^2 - 3\beta + 5 = 0 \implies \beta^2 - 3\beta = -5
$$

**Step 2:** Substitute these values into the new roots:

$$
\alpha^2 - 3\alpha + 7 = -5 + 7 = 2
$$

$$
\beta^2 - 3\beta + 7 = -5 + 7 = 2
$$

So the new roots are simply $2$ and $2$.

**Step 3:** Form the quadratic equation using $x^2 - (\text{sum of roots})x + (\text{product of roots}) = 0$:

$$
\text{Sum} = 2 + 2 = 4, \qquad \text{Product} = 2 \times 2 = 4
$$

$$
x^2 - 4x + 4 = 0
$$

**Domain / Edge-case check:** Notice that $x^2 - 3x + 5 = 0$ actually has imaginary roots ($D = 9 - 20 = -11 < 0$), yet the transformed roots are both real and equal ($2$ and $2$). Because our substitution $\alpha^2 - 3\alpha = -5$ holds for complex roots just as well as real roots, the result is completely valid.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Discriminant | $D = b^2 - 4ac$ | $ax^2 + bx + c = 0$, $a \neq 0$ |
| Factorized form | $a(x - \alpha)(x - \beta) = 0$ | $\alpha, \beta$ are roots, $a \neq 0$ |
| Sum of roots | $\alpha + \beta = -\frac{b}{a}$ | $a \neq 0$ |
| Product of roots | $\alpha\beta = \frac{c}{a}$ | $a \neq 0$ |
| Difference of real roots | $\lvert\alpha - \beta\rvert = \sqrt{(\alpha + \beta)^2 - 4\alpha\beta}$ | $D \ge 0$, $a \neq 0$ |
| Forming a quadratic equation | $x^2 - (\alpha + \beta)x + \alpha\beta = 0$ | Leading coefficient normalized to $1$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
|---|---|---|
| **Sign error in sum of roots & forming equations** | Writing $\alpha + \beta = \frac{b}{a}$ or forming $x^2 + (\alpha + \beta)x + \alpha\beta = 0$. | Always keep the minus sign: $\alpha + \beta = -\frac{b}{a}$ and $x^2 - (\alpha + \beta)x + \alpha\beta = 0$. |
| **Confusing "real & distinct" with "real"** | Writing $0 \le \lvert\alpha - \beta\rvert \le 2m$ when roots must be distinct, giving a closed right endpoint $b \le a^2$. | "Distinct" strictly requires $D > 0$, so $0 < \lvert\alpha - \beta\rvert \le 2m$, giving $b < a^2$ (open on the right). |
| **Dividing by a root without checking $c \neq 0$** | Canceling $\alpha$ in $a\alpha^2 + b\alpha + c = 0$ to write $a\alpha + b = -\frac{c}{\alpha}$ when $c$ could be $0$. | Verify $c \neq 0$ first; if $c = 0$, then $0$ is a root and $a\alpha + b$ cannot be rewritten as $-\frac{c}{\alpha}$. |

---

## Quick Check (Try It Yourself)

1. If $\alpha$ and $\beta$ are the roots of $2x^2 - 5x + 3 = 0$, find the value of $\alpha^2 + \beta^2$.

<details>
<summary>Show Answer & Explanation</summary>

From $2x^2 - 5x + 3 = 0$, we have $\alpha + \beta = -\frac{-5}{2} = \frac{5}{2}$ and $\alpha\beta = \frac{3}{2}$.

Using $\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$:

$$
\alpha^2 + \beta^2 = \left(\frac{5}{2}\right)^2 - 2\left(\frac{3}{2}\right) = \frac{25}{4} - 3 = \frac{13}{4}
$$

</details>

2. Form the quadratic equation with leading coefficient $1$ whose roots are $4$ and $-7$.

<details>
<summary>Show Answer & Explanation</summary>

Here $\alpha + \beta = 4 + (-7) = -3$ and $\alpha\beta = 4 \times (-7) = -28$.

Using $x^2 - (\alpha + \beta)x + \alpha\beta = 0$:

$$
x^2 - (-3)x + (-28) = 0 \implies x^2 + 3x - 28 = 0
$$

</details>

3. If $\alpha$ and $\beta$ are the roots of $x^2 + 4x + 7 = 0$, find the quadratic equation whose roots are $\alpha^2 + 4\alpha + 10$ and $\beta^2 + 4\beta + 10$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\alpha$ and $\beta$ satisfy $x^2 + 4x + 7 = 0$, we have $\alpha^2 + 4\alpha = -7$ and $\beta^2 + 4\beta = -7$.

Therefore, both new roots equal $-7 + 10 = 3$.

Using $x^2 - (\text{sum})x + (\text{product}) = 0$ with sum $3 + 3 = 6$ and product $3 \times 3 = 9$:

$$
x^2 - 6x + 9 = 0
$$

</details>

