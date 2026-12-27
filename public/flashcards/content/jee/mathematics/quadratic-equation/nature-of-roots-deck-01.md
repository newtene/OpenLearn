---
deckId: "jee-mathematics-quadratic-equation-nature-of-roots-deck-01"
lessonId: "jee-mathematics-quadratic-equation-nature-of-roots"
title: "Nature of Roots and Discriminant Analysis"
subject: "Mathematics"
chapter: "Quadratic Equation"
description: "Covers discriminant cases, equal roots parameters, perfect squares, triangle inequalities, and dual-quadratic systems."
cardCount: 20
---

# Nature of Roots and Discriminant Analysis

Covers discriminant cases, equal roots parameters, perfect squares, triangle inequalities, and dual-quadratic systems.

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** discriminant, quadratic-roots, real-coefficients
- **Source:** The Quadratic Formula and the Discriminant
- **Asset:** assets/quadratic-discriminant-cases.webp

**Front:**
What is the discriminant $D$ of the quadratic equation $ax^2 + bx + c = 0$ ($a, b, c \in \mathbb{R}, a \neq 0$), and what does its sign signify about the parabola $y = ax^2 + bx + c$?

**Hint:**
Think about the expression under the square root in the quadratic formula and how the parabola interacts with the $x$-axis.

**Solution:**
**Answer:** $D = b^2 - 4ac$. If $D > 0$, the parabola cuts the $x$-axis at two points; if $D = 0$, it touches at one vertex; if $D < 0$, it does not intersect the $x$-axis.

- Discriminant formula: $D = b^2 - 4ac$.
- $D > 0$: Two distinct real roots.
- $D = 0$: Two equal (coincident) real roots.
- $D < 0$: Two imaginary (complex conjugate) roots.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** quadratic-formula, roots, coefficients
- **Source:** Step-by-Step Derivation of the Quadratic Formula

**Front:**
State the quadratic formula for the roots of $ax^2 + bx + c = 0$ ($a \neq 0$) and give the initial algebraic steps used in completing the square to derive it.

**Hint:**
Begin by dividing the entire equation by the leading coefficient $a$, then shift the constant term and add the square of half the coefficient of $x$.

**Solution:**
**Answer:** $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Derived by dividing by $a$ to get $x^2 + \frac{b}{a}x + \frac{c}{a} = 0$, completing the square to yield $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$.

- Step 1: Divide by $a$: $x^2 + \frac{b}{a}x = -\frac{c}{a}$.
- Step 2: Add $\left(\frac{b}{2a}\right)^2$: $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$.
- Step 3: Take square roots to obtain $x = \frac{-b \pm \sqrt{D}}{2a}$.

## Card 3
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** derivation, completing-the-square, discriminant
- **Source:** Step-by-Step Derivation of the Quadratic Formula

**Front:**
Show how completing the square on $ax^2 + bx + c = 0$ ($a \neq 0$) directly produces the numerator term $\sqrt{b^2 - 4ac}$ under the square root.

**Hint:**
Combine fractions under a common denominator $4a^2$ after adding $\left(\frac{b}{2a}\right)^2$.

**Solution:**
**Answer:** Completing the square gives $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a} = \frac{b^2 - 4ac}{4a^2}$.

- Start with $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2}{4a^2} - \frac{c}{a}$.
- Find a common denominator: $\frac{b^2 - 4ac}{4a^2}$.
- Taking the square root places the numerator $\sqrt{b^2 - 4ac}$ over $2a$.

## Card 4
- **Type:** application
- **Difficulty:** medium
- **Tags:** equal-roots, parameters, discriminant
- **Source:** Example 1: Finding a Parameter for Equal Roots (Easy)

**Front:**
Find all values of $m$ for which the equation $(1 + m)x^2 - 2(1 + 3m)x + (1 + 8m) = 0$ has equal roots, accounting for the domain constraint on the leading coefficient.

**Hint:**
Set the discriminant $D = 0$ and remember that the leading coefficient $1 + m$ cannot be zero.

**Solution:**
**Answer:** $m = 0$ and $m = 3$.

- Domain check: $1 + m \neq 0 \implies m \neq -1$.
- Discriminant $D = [-2(1 + 3m)]^2 - 4(1 + m)(1 + 8m) = 0$.
- Simplifies to $m^2 - 3m = 0 \implies m(m - 3) = 0$, giving $m = 0, 3$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** perfect-square, discriminant, algebra
- **Source:** Example 2: Condition for a Quadratic Expression to Be a Perfect Square (Medium)

**Front:**
What condition on $a, b, c$ makes the quadratic expression $x^2 + 2(a + b + c)x + 3(bc + ca + ab)$ a perfect square of a linear binomial?

**Hint:**
Set the discriminant of the corresponding quadratic equation to zero, then express the resulting relation as a sum of squares.

**Solution:**
**Answer:** $a = b = c$.

- Set $D = 0$: $4(a + b + c)^2 - 12(bc + ca + ab) = 0$.
- Expands to $a^2 + b^2 + c^2 - ab - bc - ca = 0$.
- Rewrites as $\frac{1}{2}[(a - b)^2 + (b - c)^2 + (c - a)^2] = 0$, forcing $a = b = c$.

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** roots, rational-coefficients, irrational-coefficients, comparison
- **Source:** Rational Coefficients and Irrational Conjugate Pairs

**Front:**
Compare the requirements for irrational roots vs. complex roots to occur in conjugate pairs in quadratic equations.

**Hint:**
Check what coefficient domain ($\mathbb{Q}$ vs. $\mathbb{R}$) is required for each type of conjugate pairing.

**Solution:**
**Answer:** Irrational conjugate pairs ($p \pm \sqrt{q}$) require rational coefficients ($a, b, c \in \mathbb{Q}$), whereas complex conjugate pairs ($p \pm iq$) require real coefficients ($a, b, c \in \mathbb{R}$).

- Irrational roots: $a, b, c \in \mathbb{Q}$ ensures $p = -b/(2a)$ is rational and $\sqrt{D}/(2a)$ has an irrational radical conjugate.
- Complex roots: $a, b, c \in \mathbb{R}$ ensures real $p$ and purely imaginary $iq$ parts.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** irrational-roots, monic-quadratic, conjugate-pairs
- **Source:** Example 5: Forming a Rational-Coefficient Quadratic from One Irrational Root (Easy)

**Front:**
Find the monic quadratic equation with rational coefficients one of whose roots is $\alpha = \sqrt{2} - 1$.

**Hint:**
Write the root in the standard rational-first form $-1 + \sqrt{2}$, identify its irrational conjugate, and use $(x - \alpha)(x - \beta) = 0$.

**Solution:**
**Answer:** $x^2 + 2x - 1 = 0$.

- Given root: $\alpha = -1 + \sqrt{2}$. Since coefficients are rational, the other root is $\beta = -1 - \sqrt{2}$.
- Sum of roots: $-1 + \sqrt{2} - 1 - \sqrt{2} = -2$.
- Product of roots: $(-1)^2 - (\sqrt{2})^2 = 1 - 2 = -1$. Equation is $x^2 - (\text{sum})x + \text{prod} = 0 \implies x^2 + 2x - 1 = 0$.

## Card 8
- **Type:** application
- **Difficulty:** hard
- **Tags:** integral-roots, perfect-square, difference-of-squares
- **Source:** Example 6: Integral Roots via Perfect-Square Discriminant (Medium)

**Front:**
Find all integral values of $a$ for which the quadratic equation $(x - a)(x - 10) + 1 = 0$ has integral roots.

**Hint:**
Expand into $x^2 - (a + 10)x + 10a + 1 = 0$, compute $D$, complete the square in $a$, and use the difference of two squares.

**Solution:**
**Answer:** $a = 8$ and $a = 12$.

- Discriminant: $D = (a - 10)^2 - 4$.
- For integral roots, $D$ must be a square of an integer, so $(a - 10)^2 - D = 4$.
- The only integer squares differing by $4$ are $4$ and $0$, giving $(a - 10)^2 = 4 \implies a = 8, 12$.

## Card 9
- **Type:** definition
- **Difficulty:** easy
- **Tags:** complex-roots, conjugate-pairs, real-coefficients
- **Source:** Imaginary Roots and Complex Conjugate Pairs

**Front:**
What does the Complex Conjugate Root Theorem state for a polynomial equation $ax^2 + bx + c = 0$ with real coefficients when $D < 0$?

**Hint:**
If one root involves an imaginary unit $+iq$, what must the other root involve?

**Solution:**
**Answer:** If $p + iq$ ($p, q \in \mathbb{R}$, $q \neq 0$) is a root of an equation with real coefficients, then its complex conjugate $p - iq$ is also a root.

- Imaginary roots of real-coefficient polynomials never appear alone.
- They always occur in conjugate pairs.
- Hence, real-coefficient polynomials have an even number of imaginary roots.

## Card 10
- **Type:** application
- **Difficulty:** hard
- **Tags:** biquadratic-equation, real-roots, complex-conjugates
- **Source:** Example 7: Counting Real Roots of a Biquadratic Equation (JEE Level)

**Front:**
If the coefficients of a biquadratic equation are distinct elements from $\{-9, -5, 3, 4, 7\}$, what is the minimum number of real roots it must possess?

**Hint:**
Sum the coefficients to check if $x = 1$ is a root, then use the fact that imaginary roots occur in pairs.

**Solution:**
**Answer:** At least 2 real roots.

- Sum of coefficients: $(-9) + (-5) + 3 + 4 + 7 = 0$, so $x = 1$ is a real root.
- A biquadratic equation has 4 roots total. Imaginary roots occur in pairs ($0, 2,$ or $4$).
- Since $x = 1$ is real, the number of imaginary roots cannot be 4; it is at most 2, leaving at least 2 real roots.

## Card 11
- **Type:** application
- **Difficulty:** hard
- **Tags:** triangle-inequality, discriminant, parameters
- **Source:** Example 3: Real Roots Combined with the Triangle Inequality (JEE Level)

**Front:**
For a scalene triangle with sides $a, b, c$, find the range of $\lambda$ for which roots of $x^2 + 2(a + b + c)x + 3\lambda(ab + bc + ca) = 0$ are real.

**Hint:**
Use the triangle inequalities $|c-a| < b$, etc., to bound $\frac{(a+b+c)^2}{ab+bc+ca} < 4$, then apply $D \ge 0$.

**Solution:**
**Answer:** $\lambda \in \left(-\infty, \frac{4}{3}\right)$.

- Triangle inequality sum gives $(a + b + c)^2 < 4(ab + bc + ca)$, so $\frac{(a+b+c)^2}{ab+bc+ca} < 4$.
- Real roots condition $D \ge 0$ gives $3\lambda \le \frac{(a+b+c)^2}{ab+bc+ca}$.
- Combining gives $3\lambda < 4 \implies \lambda < \frac{4}{3}$.

## Card 12
- **Type:** application
- **Difficulty:** hard
- **Tags:** dual-quadratic, discriminants, sum-of-squares
- **Source:** Example 4: At Least One Real Root in a Dual-Quadratic System (JEE Level)

**Front:**
Let $p, q, r, s \in \mathbb{R}$ such that $2(q + s) = pr$. Prove that at least one of the quadratic equations $x^2 + px + q = 0$ and $x^2 + rx + s = 0$ has real roots.

**Hint:**
Examine the sum of their discriminants $D_1 + D_2$ and use the given relation.

**Solution:**
**Answer:** $D_1 + D_2 = (p - r)^2 \ge 0$, proving they cannot both be negative.

- Discriminants sum: $D_1 + D_2 = p^2 + r^2 - 4(q + s) = p^2 + r^2 - 2pr = (p - r)^2 \ge 0$.
- If both had imaginary roots, $D_1 < 0$ and $D_2 < 0 \implies D_1 + D_2 < 0$, a contradiction.
- Thus at least one has $D \ge 0$ (real roots).

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** leading-coefficient, equal-roots, trap
- **Source:** Common Mistakes and JEE Traps

**Front:**
Why is it dangerous to blindly set $D = 0$ on $(k - 1)x^2 + 2kx + k = 0$ without checking the leading coefficient?

**Hint:**
What happens to the equation if $k = 1$?

**Solution:**
**Answer:** If $k = 1$, the leading coefficient becomes zero, turning the equation linear ($2x + 1 = 0$) rather than quadratic.

- Always check that the leading coefficient is non-zero ($a \neq 0$).
- If $a = 0$, the definition of a quadratic equation fails, and it has at most one root.

## Card 14
- **Type:** trap
- **Difficulty:** medium
- **Tags:** irrational-conjugates, coefficient-domain, trap
- **Source:** Common Mistakes and JEE Traps

**Front:**
If $2 + \sqrt{3}$ is a root of $x^2 + bx + c = 0$, can we automatically conclude that $2 - \sqrt{3}$ is the other root? Explain.

**Hint:**
What specific condition must the coefficients $b$ and $c$ satisfy for irrational roots to occur in conjugate pairs?

**Solution:**
**Answer:** No, only if $b, c \in \mathbb{Q}$ (rational coefficients). If coefficients are irrational, irrational roots do not necessarily pair up.

- Irrational conjugate pairing ($p \pm \sqrt{q}$) requires rational coefficients.
- Always verify coefficient domains before applying conjugate root properties.

## Card 15
- **Type:** trap
- **Difficulty:** easy
- **Tags:** conjugate-signs, radicals, trap
- **Source:** Common Mistakes and JEE Traps

**Front:**
What is the correct irrational conjugate of $\sqrt{2} - 1$? Explain the common mistake students make.

**Hint:**
Always rearrange the terms so the rational part comes first before negating the irrational part.

**Solution:**
**Answer:** $-1 - \sqrt{2}$. Students often incorrectly negate the wrong term or write $\sqrt{2} + 1$.

- Write $\sqrt{2} - 1$ as $-1 + \sqrt{2}$ (rational part first).
- Negate the irrational part $\sqrt{2}$ to get $-1 - \sqrt{2}$.

## Card 16
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** graph, discriminant, parabola, geometry
- **Source:** Three Cases for Real Coefficients ($a, b, c \in \mathbb{R}, a \neq 0$)
- **Asset:** assets/quadratic-discriminant-cases.webp

**Front:**
Based on the graphical interpretation of the discriminant, how many times does the parabola $y = ax^2 + bx + c$ intersect the $x$-axis when $D = 0$?

**Hint:**
Refer to the discriminant summary table where $D = 0$.

**Solution:**
**Answer:** Exactly once (the parabola touches the $x$-axis at its vertex).

- $D > 0$: 2 distinct $x$-intercepts.
- $D = 0$: 1 tangent point ($x$-intercept at vertex $-\frac{b}{2a}$).
- $D < 0$: 0 real $x$-intercepts.

## Card 17
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** quiz-insight, discriminant, equal-roots
- **Source:** Quick Check (Try It Yourself) / Quiz

**Front:**
For what value of $k$ does the equation $kx^2 + 6x + 1 = 0$ have real and equal roots?

**Hint:**
Ensure $k \neq 0$ and set $D = 36 - 4k(1) = 0$.

**Solution:**
**Answer:** $k = 9$.

- Set $D = 6^2 - 4(k)(1) = 0$.
- $36 - 4k = 0 \implies 4k = 36 \implies k = 9$.
- Since $9 \neq 0$, it is a valid quadratic equation.

## Card 18
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-insight, irrational-roots, monic-quadratic
- **Source:** Quick Check (Try It Yourself) / Quiz

**Front:**
Find the monic quadratic equation with rational coefficients if one of its roots is $2 - \sqrt{5}$.

**Hint:**
Use the irrational conjugate $2 + \sqrt{5}$ to find the sum and product of the roots.

**Solution:**
**Answer:** $x^2 - 4x - 1 = 0$.

- Sum of roots: $(2 - \sqrt{5}) + (2 + \sqrt{5}) = 4$.
- Product of roots: $(2 - \sqrt{5})(2 + \sqrt{5}) = 4 - 5 = -1$.
- Equation: $x^2 - 4x - 1 = 0$.

## Card 19
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quiz-insight, complex-roots, real-coefficients
- **Source:** Quick Check (Try It Yourself) / Quiz

**Front:**
If $1 + 2i$ is a root of $x^2 + px + q = 0$ where $p, q \in \mathbb{R}$, what is the value of $p + q$?

**Hint:**
Use the complex conjugate $1 - 2i$ as the second root, then find $p$ ($-\text{sum}$) and $q$ ($\text{product}$).

**Solution:**
**Answer:** $p + q = 3$.

- Sum of roots = $-p = (1 + 2i) + (1 - 2i) = 2 \implies p = -2$.
- Product of roots = $q = (1 + 2i)(1 - 2i) = 1^2 - (2i)^2 = 1 + 4 = 5$.
- $p + q = -2 + 5 = 3$.

## Card 20
- **Type:** quiz
- **Difficulty:** hard
- **Tags:** quiz-insight, discriminant-sum, dual-quadratic
- **Source:** OpenLearn Quiz / Example 4

**Front:**
If $p, q, r, s \in \mathbb{R}$ satisfy $2(q + s) = pr$, why is it impossible for *both* quadratic equations $x^2 + px + q = 0$ and $x^2 + rx + s = 0$ to have imaginary roots?

**Hint:**
Sum their discriminants $D_1 + D_2$ and express it in terms of $(p - r)^2$.

**Solution:**
**Answer:** Because the sum of their discriminants $D_1 + D_2 = (p - r)^2 \ge 0$, they cannot both be strictly negative.

- $D_1 + D_2 = p^2 + r^2 - 4(q + s) = p^2 + r^2 - 2pr = (p - r)^2 \ge 0$.
- If both had imaginary roots, both discriminants would be negative, making their sum negative—contradicting $(p - r)^2 \ge 0$.
